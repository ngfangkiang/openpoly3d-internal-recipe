// Asset: spiked_bat | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Chunky vinyl-chibi post-apocalyptic spiked baseball bat with bolted steel bands,
// swappable spike/wire/sawblade hardware, localized core cell, and skinned wrist lanyard.

export const meta = {
    id: 'spiked_bat',
    name: 'Spiked Slugger Bat',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.60, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_melee', 'two_handed_optional', 'energy_core'],
    sceneTags: ['weapon', 'bat', 'club', 'spiked', 'post_apocalyptic', 'survivor', 'dwarf_veteran', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        finishStyle: { type: 'select', group: 'style', default: 'survivor_oak', options: ['survivor_oak', 'wasteland_char', 'neon_raider'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        batLength: { type: 'number', group: 'proportion', default: 0.94, min: 0.78, max: 1.10, step: 0.08 },
        barrelWidth: { type: 'number', group: 'proportion', default: 0.112, min: 0.092, max: 0.132, step: 0.008 },
        spikeStyle: { type: 'select', group: 'structure', default: 'nails_and_wire', options: ['nails_and_wire', 'heavy_spikes', 'sawblade_crown'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Survivor Slugger', values: { finishStyle: 'survivor_oak', accentColor: '', batLength: 0.94, barrelWidth: 0.112, spikeStyle: 'nails_and_wire', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Spike Club', values: { finishStyle: 'survivor_oak', accentColor: '', batLength: 0.78, barrelWidth: 0.092, spikeStyle: 'heavy_spikes', nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Heavy Saw-Breaker', values: { finishStyle: 'wasteland_char', accentColor: '', batLength: 1.10, barrelWidth: 0.132, spikeStyle: 'sawblade_crown', nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Neon Raider Night', values: { finishStyle: 'neon_raider', accentColor: '#00E5FF', batLength: 0.96, barrelWidth: 0.116, spikeStyle: 'nails_and_wire', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Wasteland Buzzsaw', values: { finishStyle: 'wasteland_char', accentColor: '#FF9E2C', batLength: 0.86, barrelWidth: 0.124, spikeStyle: 'sawblade_crown', nightMode: false, scale: 1.02 } }
    },
    relatedAssets: ['rusty_crowbar', 'scrap_riot_shield', 'wasteland_scavenger', 'survivor_medkit'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, smooth01, strictLayout,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal,
        inferEquipmentRoleProfile, buildSculptedWeaponGrip,
        makeLatheProfile, makeRoundedBox, makeBeveledExtrude, makeCogPoints,
        makeFaceted, makeSkinnedTube, wrapRibbonOnSurface,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket,
        addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const finishStyle = pick(options.finishStyle, ['survivor_oak', 'wasteland_char', 'neon_raider'], 'survivor_oak');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const batLength = clamp(options.batLength, 0.78, 1.10, 0.94);
    const barrelWidth = clamp(options.barrelWidth, 0.092, 0.132, 0.112);
    const spikeStyle = pick(options.spikeStyle, ['nails_and_wire', 'heavy_spikes', 'sawblade_crown'], 'nails_and_wire');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ finishStyle, accentColor, batLength, barrelWidth, spikeStyle, nightMode, scale: S });

    inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity: 'epic' });

    const PALETTES = {
        survivor_oak: { wood: '#9C6B3F', grip: '#4E3422', iron: '#434B56', steel: '#B6C2CE', brass: '#D4A24C', strap: '#B83A3A', glow: '#FF9E2C' },
        wasteland_char: { wood: '#5C4332', grip: '#2F2724', iron: '#353B42', steel: '#9AA4B0', brass: '#C48A3B', strap: '#6E4B32', glow: '#FF6B2C' },
        neon_raider: { wood: '#3A4152', grip: '#252A36', iron: '#2B313C', steel: '#C8D6E5', brass: '#D8A84E', strap: '#D93860', glow: '#00E5FF' }
    };
    const pal = PALETTES[finishStyle] || PALETTES.survivor_oak;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        gripLen: 0.27 * S,
        rGrip: 0.024 * S,
        rNeck: 0.027 * S,
        rBarrel: barrelWidth * 0.5 * S,
        barrelLen: (batLength - 0.14) * S,
        bandThick: 0.008 * S,
        spikeBaseLen: (spikeStyle === 'heavy_spikes' ? 0.082 : 0.068) * S,
        rSpikeBase: (spikeStyle === 'heavy_spikes' ? 0.015 : 0.011) * S,
        sawRadius: (barrelWidth * 0.92) * S
    });

    const matWood = makeMat('mat_bat_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.72, metalness: 0.03, microKind: 'wood', weathering: 'subtle'
    });
    const matGrip = makeMat('mat_bat_grip', 'secondary_trim', {
        color: pal.grip, roughness: 0.76, metalness: 0.04, microKind: 'leather'
    });
    const matIron = makeMat('mat_bat_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86, weathering: 'subtle'
    });
    const matSteel = makeMat('mat_bat_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
    });
    const matBrass = makeMat('mat_bat_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
    });
    const matStrap = makeMat('mat_bat_strap', 'cloth_accent', {
        color: pal.strap, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matGlow = makeMat('mat_bat_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.14,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.finishStyle] || PALETTES.survivor_oak;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_bat_wood) matByName.mat_bat_wood.color.set(p.wood);
        if (matByName.mat_bat_grip) matByName.mat_bat_grip.color.set(p.grip);
        if (matByName.mat_bat_iron) matByName.mat_bat_iron.color.set(p.iron);
        if (matByName.mat_bat_steel) matByName.mat_bat_steel.color.set(p.steel);
        if (matByName.mat_bat_brass) matByName.mat_bat_brass.color.set(p.brass);
        if (matByName.mat_bat_strap) matByName.mat_bat_strap.color.set(p.strap);
        if (matByName.mat_bat_glow) {
            matByName.mat_bat_glow.color.set(g);
            setDayEmissive(matByName.mat_bat_glow, g, 0.28);
            setNightEmissive(matByName.mat_bat_glow, g, 1.45);
        }
    });

    const gripRes = buildSculptedWeaponGrip({ grip: matGrip, metal: matIron, gem: matGlow }, {
        scale: S, length: L.gripLen, radius: L.rGrip, wrapStyle: 'leather_spiral'
    });
    animGroup.add(markNamedPart(gripRes.group));

    const yStart = gripRes.topY - 0.018 * S;
    const yTop = gripRes.topY + L.barrelLen;
    const spanY = yTop - yStart;

    const evalBatRadius = (yVal) => {
        const t = clamp((yVal - yStart) / spanY, 0, 1, 0);
        if (t < 0.08) return L.rNeck;
        if (t < 0.68) {
            const u = smooth01((t - 0.08) / 0.60);
            return L.rNeck + (L.rBarrel - L.rNeck) * (0.25 * u + 0.75 * u * u);
        }
        if (t < 0.92) {
            const u = (t - 0.68) / 0.24;
            return L.rBarrel * (1.0 + 0.045 * Math.sin(u * Math.PI));
        }
        const u = clamp((t - 0.92) / 0.08, 0, 1, 1);
        return L.rBarrel * Math.max(0.54, Math.cos(u * Math.PI * 0.44));
    };

    const lathePairs = [[0, yStart]];
    const stations = 20;
    for (let i = 0; i <= stations; i++) {
        const yy = yStart + (spanY * i) / stations;
        lathePairs.push([evalBatRadius(yy), yy]);
    }
    lathePairs.push([L.rBarrel * 0.34, yTop - 0.008 * S]);
    lathePairs.push([0, yTop - 0.010 * S]);
    const batGeo = makeLatheProfile(lathePairs, 20, null, 35);
    const batMesh = markNamedPart(makeMesh('bat_wood_barrel', batGeo, matWood));
    animGroup.add(batMesh);
    batGeo.dispose();

    const chokeY = gripRes.topY + 0.014 * S;
    const rChoke = L.rNeck + 0.018 * S;
    const chokeGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.022 * S], [rChoke * 0.86, -0.022 * S], [rChoke, -0.010 * S],
        [rChoke, 0.012 * S], [rChoke * 0.84, 0.024 * S], [0, 0.024 * S]
    ], 16, null, 28), 0.12);
    const chokeCollar = markNamedPart(makeMesh('bat_choke_collar', chokeGeo, matIron));
    chokeCollar.position.set(0, chokeY, 0);
    animGroup.add(chokeCollar);
    chokeGeo.dispose();

    const rivetGeo = new THREE.SphereGeometry(0.008 * S, 8, 6);
    for (let i = 0; i < 4; i++) {
        const ang = (i * Math.PI) / 2 + Math.PI * 0.25;
        const riv = makeMesh(`choke_rivet_${i}`, rivetGeo, matBrass);
        riv.position.set(Math.cos(ang) * (rChoke - 0.002 * S), chokeY, Math.sin(ang) * (rChoke - 0.002 * S));
        animGroup.add(riv);
    }

    const addBarrelBand = (name, yCenter, height, matBand, hasClampLug) => {
        const rBot = evalBatRadius(yCenter - height * 0.5) + L.bandThick;
        const rMid = evalBatRadius(yCenter) + L.bandThick * 1.25;
        const rTop = evalBatRadius(yCenter + height * 0.5) + L.bandThick;
        const bGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, -height * 0.5], [rBot, -height * 0.5], [rMid, 0], [rTop, height * 0.5], [0, height * 0.5]
        ], 18, null, 28), 0.12);
        const band = markNamedPart(makeMesh(name, bGeo, matBand));
        band.position.set(0, yCenter, 0);
        animGroup.add(band);
        bGeo.dispose();

        if (hasClampLug) {
            const lugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, height * 0.78, 0.036 * S, 0.006 * S, 2, 2.4));
            const lug = makeMesh(`${name}_lug`, lugGeo, matBrass);
            lug.position.set(rMid + 0.004 * S, yCenter, 0);
            animGroup.add(lug);
            lugGeo.dispose();

            for (const sz of [-1, 1]) {
                const bolt = makeMesh(`${name}_bolt_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matSteel);
                bolt.position.set(rMid + 0.015 * S, yCenter, sz * 0.011 * S);
                animGroup.add(bolt);
            }
        }
        return rMid;
    };

    const yBandBot = yStart + spanY * 0.44;
    const yBandTop = yStart + spanY * 0.87;
    addBarrelBand('bat_lower_band', yBandBot, 0.044 * S, matIron, true);
    const rUpperBand = addBarrelBand('bat_upper_band', yBandTop, 0.052 * S, matIron, true);

    const endCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rBarrel * 0.72, 0], [L.rBarrel * 0.66, 0.016 * S], [L.rBarrel * 0.34, 0.022 * S], [0, 0.022 * S]
    ], 16, null, 28), 0.14);
    const endCap = markNamedPart(makeMesh('bat_end_cap', endCapGeo, matBrass));
    endCap.position.set(0, yTop - 0.014 * S, 0);
    animGroup.add(endCap);
    endCapGeo.dispose();

    const decalMat = makeCanvasDecal('mat_bat_brand_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.iron;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = pal.brass;
        ctx2d.fillRect(0, 0, w, h * 0.16);
        ctx2d.fillRect(0, h * 0.84, w, h * 0.16);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 8;
        ctx2d.strokeRect(12, 12, w - 24, h - 24);
        ctx2d.fillStyle = '#FFF6E5';
        ctx2d.font = 'bold 54px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('SLUGGER', w * 0.5, h * 0.5, w * 0.84);
    }, { width: 256, height: 128, roughness: 0.42, metalness: 0.18 });
    mountSurfaceDecal('bat_barrel_decal', batMesh, decalMat, [0.064 * S, 0.118 * S], {
        face: '+x', offsetUV: [0, -spanY * 0.18], surfaceOffset: 0.0045 * S, conformToSurface: 'auto', parent: animGroup
    });

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [-(rUpperBand + 0.010 * S), yBandTop, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['x'],
        idleMotion: { spinRpm: 14, spinAxis: 'x', bobAmpMeters: 0, bobHz: 0 }
    }));
    const cageGeo = new THREE.TorusGeometry(0.022 * S, 0.005 * S, 6, 12);
    const cageMesh = makeMesh('bat_core_cage', cageGeo, matBrass);
    cageMesh.rotation.y = Math.PI * 0.5;
    cageMesh.position.set(-(rUpperBand + 0.008 * S), yBandTop, 0);
    animGroup.add(cageMesh);
    cageGeo.dispose();

    const coreGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.018 * S, 0)));
    corePivot.add(makeMesh('bat_core_gem', coreGemGeo, matGlow, false));
    coreGemGeo.dispose();

    const upVec = new THREE.Vector3(0, 1, 0);
    const tmpDir = new THREE.Vector3();
    const tmpQuat = new THREE.Quaternion();

    const spikeGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, 0], [L.rSpikeBase, 0], [L.rSpikeBase * 0.72, L.spikeBaseLen * 0.36],
        [L.rSpikeBase * 0.28, L.spikeBaseLen * 0.78], [0, L.spikeBaseLen]
    ], 6, null, 20)), 0.16);
    const washerGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rSpikeBase * 2.5, 0.010 * S, L.rSpikeBase * 2.5, 0.003 * S, 2, 2.3));

    const mountRadialSpike = (idx, yPos, angRad, lenScale = 1.0) => {
        const tiltY = (rand() - 0.5) * 0.09;
        const rSurf = evalBatRadius(yPos);
        tmpDir.set(Math.cos(angRad), tiltY, Math.sin(angRad)).normalize();
        tmpQuat.setFromUnitVectors(upVec, tmpDir);

        const embed = 0.016 * S;
        const sp = makeMesh(`bat_spike_${idx}`, spikeGeo, matSteel);
        sp.position.set(tmpDir.x * (rSurf - embed), yPos + tmpDir.y * (rSurf - embed), tmpDir.z * (rSurf - embed));
        sp.quaternion.copy(tmpQuat);
        sp.scale.set(1, lenScale, 1);
        animGroup.add(sp);

        const wsh = makeMesh(`bat_spike_washer_${idx}`, washerGeo, matIron);
        wsh.position.set(tmpDir.x * (rSurf + 0.001 * S), yPos + tmpDir.y * (rSurf + 0.001 * S), tmpDir.z * (rSurf + 0.001 * S));
        wsh.quaternion.copy(tmpQuat);
        animGroup.add(wsh);
    };

    if (spikeStyle === 'nails_and_wire') {
        const rings = [0.54, 0.64, 0.74, 0.81];
        let sIdx = 0;
        for (const [rIdx, frac] of rings.entries()) {
            const yRing = yStart + spanY * frac;
            const count = rIdx % 2 === 0 ? 3 : 4;
            for (let k = 0; k < count; k++) {
                const ang = (k / count) * Math.PI * 2 + rIdx * 0.58;
                mountRadialSpike(sIdx++, yRing, ang, 0.92 + rand() * 0.22);
            }
        }
        const wireGeoA = wrapRibbonOnSurface((y) => evalBatRadius(y) + 0.005 * S, yStart + spanY * 0.50, yStart + spanY * 0.83, {
            turns: 3.5, samples: 44, thickness: 0.006 * S, width: 0.006 * S, startDeg: 15, profile: 'round'
        });
        animGroup.add(markNamedPart(makeMesh('bat_barbed_wire_a', wireGeoA, matSteel)));
        wireGeoA.dispose();

        const wireGeoB = wrapRibbonOnSurface((y) => evalBatRadius(y) + 0.007 * S, yStart + spanY * 0.53, yStart + spanY * 0.80, {
            turns: 2.5, samples: 34, thickness: 0.005 * S, width: 0.005 * S, startDeg: 195, profile: 'round'
        });
        animGroup.add(makeMesh('bat_barbed_wire_b', wireGeoB, matIron));
        wireGeoB.dispose();
    } else if (spikeStyle === 'heavy_spikes') {
        const rings = [0.53, 0.65, 0.77];
        let sIdx = 0;
        for (const [rIdx, frac] of rings.entries()) {
            const yRing = yStart + spanY * frac;
            for (let k = 0; k < 4; k++) {
                const ang = (k * Math.PI) / 2 + (rIdx % 2) * (Math.PI * 0.25);
                mountRadialSpike(sIdx++, yRing, ang, 1.08 + (rIdx === 1 ? 0.14 : 0));
            }
        }
        const crownSpike = markNamedPart(makeMesh('bat_crown_spike', spikeGeo, matSteel));
        crownSpike.position.set(0, yTop - 0.004 * S, 0);
        crownSpike.scale.set(1.25, 1.15, 1.25);
        animGroup.add(crownSpike);
    } else {
        const sawPts = makeCogPoints(12, L.sawRadius, L.sawRadius * 0.78, 0.45);
        const sawGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(sawPts, 0.012 * S, 0.003 * S, {
            axis: 'x', bevelSegments: 2, cornerRadius: 0.002 * S
        }), 0.16);
        const sawBlade = markNamedPart(makeMesh('bat_sawblade_crown', sawGeo, matSteel));
        sawBlade.position.set(0, yStart + spanY * 0.72, L.rBarrel * 0.48);
        animGroup.add(sawBlade);
        sawGeo.dispose();

        const cheekGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, 0.16 * S, 0.072 * S, 0.006 * S, 2, 2.4));
        for (const sx of [-1, 1]) {
            const cheek = makeMesh(`bat_saw_cheek_${sx > 0 ? 'l' : 'r'}`, cheekGeo, matIron);
            cheek.position.set(sx * (L.rBarrel * 0.62), yStart + spanY * 0.72, L.rBarrel * 0.22);
            animGroup.add(cheek);
        }
        cheekGeo.dispose();

        const lowerFrac = [0.54, 0.63];
        let sIdx = 0;
        for (const [rIdx, frac] of lowerFrac.entries()) {
            const yRing = yStart + spanY * frac;
            for (const ang of [Math.PI * 0.75, Math.PI, Math.PI * 1.25]) {
                mountRadialSpike(sIdx++, yRing, ang + rIdx * 0.18, 0.95);
            }
        }
    }

    spikeGeo.dispose();
    washerGeo.dispose();
    rivetGeo.dispose();

    const ringGeo = new THREE.TorusGeometry(0.020 * S, 0.0055 * S, 6, 12);
    const pommelRing = makeMesh('weapon_pommel_ring', ringGeo, matBrass);
    pommelRing.position.set(0, gripRes.pommelBottomY - 0.010 * S, 0);
    animGroup.add(pommelRing);
    ringGeo.dispose();

    const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [0, gripRes.pommelBottomY - 0.016 * S, 0], {
        role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-45, 45], z: [-45, 45] }
    }));
    const strap = makeSkinnedTube('weapon_wrist_strap', [
        [0, 0, 0], [0.010 * S, -0.065 * S, -0.012 * S], [0.016 * S, -0.135 * S, -0.018 * S]
    ], [0.014 * S, 0.018 * S, 0.008 * S], matStrap, {
        boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'ribbon', aspect: 0.25
    });
    for (const b of strap.bones) {
        registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-35, 35], z: [-35, 35] } });
    }

    const tipY = spikeStyle === 'heavy_spikes' ? yTop + L.spikeBaseLen * 1.15 : yTop + 0.012 * S;
    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('grip_offhand', animGroup, [0, -0.088 * S, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('tip_fx', animGroup, [0, tipY, 0], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addAutoCollider(animGroup, { name: 'col_weapon_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}