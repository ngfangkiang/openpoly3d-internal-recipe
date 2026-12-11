// Asset: wooden_morningstar | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Chunky vinyl-chibi medieval wooden morningstar with forged iron bands, faceted spikes, recessed ember core & skinned wrist strap.

export const meta = {
    id: 'wooden_morningstar',
    name: 'Wooden Morningstar',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.56, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_melee', 'two_handed_optional', 'blunt_spiked_impact', 'energy_core'],
    sceneTags: ['weapon', 'morningstar', 'mace', 'wooden', 'medieval', 'dwarf_veteran', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        woodStyle: { type: 'select', group: 'style', default: 'oak_iron', options: ['oak_iron', 'walnut_brass', 'elder_runic'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        shaftLength: { type: 'number', group: 'proportion', default: 0.78, min: 0.58, max: 0.98, step: 0.08 },
        headRadius: { type: 'number', group: 'proportion', default: 0.115, min: 0.09, max: 0.145, step: 0.011 },
        spikeTier: { type: 'select', group: 'structure', default: 'reinforced', options: ['basic', 'reinforced', 'crowned'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Oak & Iron Morningstar', values: { woodStyle: 'oak_iron', accentColor: '', shaftLength: 0.78, headRadius: 0.115, spikeTier: 'reinforced', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Militia Spiked Club', values: { woodStyle: 'oak_iron', accentColor: '', shaftLength: 0.58, headRadius: 0.09, spikeTier: 'basic', nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Warlord Grand Flail-Mace', values: { woodStyle: 'walnut_brass', accentColor: '', shaftLength: 0.98, headRadius: 0.145, spikeTier: 'crowned', nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Runic Hearth Morningstar', values: { woodStyle: 'elder_runic', accentColor: '#FF9E2C', shaftLength: 0.82, headRadius: 0.122, spikeTier: 'crowned', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Walnut Heavy Cudgel', values: { woodStyle: 'walnut_brass', accentColor: '#00E5FF', shaftLength: 0.70, headRadius: 0.134, spikeTier: 'basic', nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['oak_buckler_shield', 'iron_banded_warhammer', 'wooden_dungeon_chest', 'golden_vinyl_ranger'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, rand, strictLayout,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal, makeStrutBetween,
        inferEquipmentRoleProfile, buildSculptedWeaponGrip,
        makeLatheProfile, makeBeveledExtrude, makeRoundedBox, makeTaperedTube, makeFaceted, makeSkinnedTube,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket,
        addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const woodStyle = pick(options.woodStyle, ['oak_iron', 'walnut_brass', 'elder_runic'], 'oak_iron');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const shaftLength = clamp(options.shaftLength, 0.58, 0.98, 0.78);
    const headRadius = clamp(options.headRadius, 0.09, 0.145, 0.115);
    const spikeTier = pick(options.spikeTier, ['basic', 'reinforced', 'crowned'], 'reinforced');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ woodStyle, accentColor, shaftLength, headRadius, spikeTier, nightMode, scale: S });

    const rarityMap = { oak_iron: 'rare', walnut_brass: 'epic', elder_runic: 'legendary' };
    const roleProfile = inferEquipmentRoleProfile({
        id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity: rarityMap[woodStyle] || 'rare'
    });

    const PALETTES = {
        oak_iron: { wood: '#9C6B3F', woodDark: '#6E4726', iron: '#3A414A', steel: '#B8C4D0', trim: '#C89B4B', leather: '#5A3A22', glow: '#FF9E2C' },
        walnut_brass: { wood: '#6E4726', woodDark: '#4B2E17', iron: '#434A54', steel: '#C4D0DC', trim: '#D4A24C', leather: '#472B1A', glow: '#F2A93B' },
        elder_runic: { wood: '#7A6855', woodDark: '#4D4238', iron: '#2F3640', steel: '#AFC0D2', trim: '#B8955A', leather: '#3C2A24', glow: '#00E5FF' }
    };
    const pal = PALETTES[woodStyle] || PALETTES.oak_iron;
    const glowHex = resolveHex(accentColor, pal.glow);

    const hasUpperLowerSpikes = spikeTier === 'reinforced' || spikeTier === 'crowned';
    const isCrowned = spikeTier === 'crowned';

    const L = strictLayout({
        S,
        gripLen: 0.25 * S,
        rGrip: 0.025 * S,
        shaftLen: shaftLength * S,
        rShaftBase: 0.026 * S,
        rShaftMid: 0.030 * S,
        rNeck: 0.042 * S,
        rHead: headRadius * S,
        headH: headRadius * 2.15 * S,
        rSpikeBase: headRadius * 0.21 * S,
        spikeLen: headRadius * 0.64 * S,
        finialLen: headRadius * (isCrowned ? 1.18 : 0.92) * S,
        cageH: (isCrowned ? 0.088 : 0.056) * S
    });

    const matWood = makeMat('mat_ms_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.74, metalness: 0.03, microKind: 'wood', weathering: roleProfile.weatheringPreset
    });
    const matWoodDark = makeMat('mat_ms_wood_dark', 'wood_natural', {
        color: pal.woodDark, roughness: 0.78, metalness: 0.03, microKind: 'wood'
    });
    const matIron = makeMat('mat_ms_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88, weathering: roleProfile.weatheringPreset
    });
    const matSteel = makeMat('mat_ms_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
    });
    const matTrim = makeMat('mat_ms_trim', 'metal_hardware', {
        color: pal.trim, roughness: 0.26, metalness: 0.54, hdrMetalness: 0.88
    });
    const matLeather = makeMat('mat_ms_leather', 'secondary_trim', {
        color: pal.leather, roughness: 0.76, metalness: 0.04, microKind: 'leather'
    });
    const matEmber = makeMat('mat_ms_ember', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.14,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.woodStyle] || PALETTES.oak_iron;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_ms_wood) matByName.mat_ms_wood.color.set(p.wood);
        if (matByName.mat_ms_wood_dark) matByName.mat_ms_wood_dark.color.set(p.woodDark);
        if (matByName.mat_ms_iron) matByName.mat_ms_iron.color.set(p.iron);
        if (matByName.mat_ms_steel) matByName.mat_ms_steel.color.set(p.steel);
        if (matByName.mat_ms_trim) matByName.mat_ms_trim.color.set(p.trim);
        if (matByName.mat_ms_leather) matByName.mat_ms_leather.color.set(p.leather);
        if (matByName.mat_ms_ember) {
            matByName.mat_ms_ember.color.set(g);
            setDayEmissive(matByName.mat_ms_ember, g, 0.28);
            setNightEmissive(matByName.mat_ms_ember, g, 1.45);
        }
    });

    // 1. Ergonomic wrapped leather grip & pommel centered at [0, 0, 0]
    const gripRes = buildSculptedWeaponGrip({ grip: matLeather, metal: matIron, gem: matTrim }, {
        scale: S, length: L.gripLen, radius: L.rGrip, wrapStyle: 'leather_spiral'
    });
    animGroup.add(markNamedPart(gripRes.group));

    // Skinned leather wrist lanyard at pommel
    const pommelRingGeo = new THREE.TorusGeometry(0.021 * S, 0.0055 * S, 6, 12);
    const pommelRing = makeMesh('weapon_pommel_ring', pommelRingGeo, matTrim);
    pommelRing.position.set(0, gripRes.pommelBottomY - 0.012 * S, 0);
    animGroup.add(pommelRing);
    pommelRingGeo.dispose();

    const strapPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [0, gripRes.pommelBottomY - 0.018 * S, 0], {
        role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-45, 45], z: [-45, 45] }
    }));
    const strap = makeSkinnedTube('weapon_wrist_strap', [
        [0, 0, 0],
        [0.010 * S, -0.062 * S, -0.012 * S],
        [0.016 * S, -0.138 * S, -0.018 * S]
    ], [0.013 * S, 0.018 * S, 0.008 * S], matLeather, {
        boneCount: 3, bonePrefix: 'tassel', parent: strapPivot, profile: 'strap', aspect: 0.28
    });
    for (const b of strap.bones) {
        registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-35, 35], z: [-35, 35] } });
    }

    // 2. Sculpted bolster handguard & tapered wooden haft
    const collarY = gripRes.topY + 0.012 * S;
    const guardGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.064 * S, -0.016 * S], [0.064 * S, -0.016 * S],
        [0.074 * S, 0.010 * S], [0.048 * S, 0.028 * S],
        [-0.048 * S, 0.028 * S], [-0.074 * S, 0.010 * S]
    ], 0.062 * S, 0.009 * S, { axis: 'x', cornerRadius: 0.010 * S, bevelSegments: 2 }), 0.14);
    const guardMesh = markNamedPart(makeMesh('weapon_bolster_guard', guardGeo, matIron));
    guardMesh.position.set(0, collarY, 0);
    animGroup.add(guardMesh);
    guardGeo.dispose();

    const shaftStartY = collarY + 0.010 * S;
    const shaftEndY = shaftStartY + L.shaftLen * 0.62;
    const shaftSpan = shaftEndY - shaftStartY;

    const shaftGeo = makeLatheProfile([
        [0, 0],
        [L.rShaftBase * 1.08, 0],
        [L.rShaftBase * 1.02, shaftSpan * 0.14],
        [L.rShaftMid * 0.96, shaftSpan * 0.36],
        [L.rShaftMid * 1.12, shaftSpan * 0.56],
        [L.rShaftMid * 1.04, shaftSpan * 0.72],
        [L.rNeck * 0.95, shaftSpan * 0.88],
        [L.rNeck * 1.12, shaftSpan],
        [0, shaftSpan]
    ], 14);
    const shaftMesh = markNamedPart(makeMesh('weapon_wood_shaft', shaftGeo, matWood));
    shaftMesh.position.set(0, shaftStartY, 0);
    animGroup.add(shaftMesh);
    shaftGeo.dispose();

    // Mid-shaft iron reinforcement band & neck ferrule
    const midBandY = shaftStartY + shaftSpan * 0.54;
    const midBandGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.026 * S],
        [L.rShaftMid * 1.24, -0.026 * S],
        [L.rShaftMid * 1.32, -0.014 * S],
        [L.rShaftMid * 1.32, 0.014 * S],
        [L.rShaftMid * 1.24, 0.026 * S],
        [0, 0.026 * S]
    ], 12), 0.12);
    const midBand = markNamedPart(makeMesh('shaft_mid_band', midBandGeo, matIron));
    midBand.position.set(0, midBandY, 0);
    animGroup.add(midBand);
    midBandGeo.dispose();

    const neckFerruleGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.032 * S],
        [L.rNeck * 1.08, -0.032 * S],
        [L.rNeck * 1.36, -0.008 * S],
        [L.rNeck * 1.48, 0.026 * S],
        [L.rNeck * 1.26, 0.042 * S],
        [0, 0.042 * S]
    ], 12), 0.14);
    const neckFerrule = markNamedPart(makeMesh('shaft_neck_ferrule', neckFerruleGeo, matTrim));
    neckFerrule.position.set(0, shaftEndY - 0.014 * S, 0);
    animGroup.add(neckFerrule);
    neckFerruleGeo.dispose();

    // Iron langets (side cheek straps reinforcing the upper wooden shaft)
    if (hasUpperLowerSpikes) {
        const langetH = shaftSpan * 0.44;
        const langetGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.012 * S, langetH, 0.024 * S, 0.004 * S, 2, 2.5), 0.12);
        for (const sx of [-1, 1]) {
            const langet = makeMesh(`shaft_langet_${sx > 0 ? 'l' : 'r'}`, langetGeo, matIron);
            langet.position.set(sx * (L.rShaftMid * 1.14), shaftEndY - langetH * 0.52, 0);
            langet.rotation.z = sx * -0.045;
            animGroup.add(langet);
        }
        langetGeo.dispose();
    }

    // Artisan guild crest plaque & decal on mid-shaft band
    const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.052 * S, 0.044 * S, 0.005 * S, 2, 2.4), 0.10);
    const plaqueMesh = markNamedPart(makeMesh('weapon_guild_plaque', plaqueGeo, matWoodDark));
    plaqueMesh.position.set(L.rShaftMid * 1.26, midBandY, 0);
    animGroup.add(plaqueMesh);
    plaqueGeo.dispose();

    const crestMat = makeCanvasDecal('mat_ms_crest', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.iron;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.trim;
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(12, 12, w - 24, h - 24);
        ctx2d.fillStyle = glowHex;
        ctx2d.beginPath();
        for (let i = 0; i < 8; i++) {
            const ang = (i * Math.PI) / 4;
            const rad = i % 2 === 0 ? w * 0.34 : w * 0.14;
            const px = w * 0.5 + Math.cos(ang) * rad;
            const py = h * 0.5 + Math.sin(ang) * rad;
            if (i === 0) ctx2d.moveTo(px, py);
            else ctx2d.lineTo(px, py);
        }
        ctx2d.closePath();
        ctx2d.fill();
    }, { width: 256, height: 256, roughness: 0.28, metalness: 0.35 });
    mountSurfaceDecal('weapon_crest_decal', plaqueMesh, crestMat, [0.036 * S, 0.042 * S], {
        face: '+x', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    // 3. Chunky ovoid wooden morningstar head + forged iron bands & vertical ribs
    const headBotY = shaftEndY - 0.012 * S;
    const headCenterY = headBotY + L.headH * 0.5;
    const headTopY = headBotY + L.headH;

    const headProfile = [];
    const headSteps = 10;
    for (let i = 0; i <= headSteps; i++) {
        const t = i / headSteps;
        const yLocal = (t - 0.5) * L.headH;
        const rProfile = i === 0 || i === headSteps
            ? 0
            : L.rHead * (0.44 + 0.56 * Math.pow(Math.sin(t * Math.PI), 0.68));
        headProfile.push([rProfile, yLocal]);
    }
    const headGeo = makeLatheProfile(headProfile, 16);
    const headMesh = markNamedPart(makeMesh('weapon_mace_head_wood', headGeo, matWood));
    headMesh.position.set(0, headCenterY, 0);
    animGroup.add(headMesh);
    headGeo.dispose();

    // Equatorial heavy forged iron hoop
    const eqBandGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.024 * S],
        [L.rHead * 1.03, -0.024 * S],
        [L.rHead * 1.09, -0.014 * S],
        [L.rHead * 1.09, 0.014 * S],
        [L.rHead * 1.03, 0.024 * S],
        [0, 0.024 * S]
    ], 16), 0.14);
    const eqBand = markNamedPart(makeMesh('head_equator_band', eqBandGeo, matIron));
    eqBand.position.set(0, headCenterY, 0);
    animGroup.add(eqBand);
    eqBandGeo.dispose();

    // Lower & upper forged cap collars
    const capGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.022 * S],
        [L.rHead * 0.72, -0.022 * S],
        [L.rHead * 0.78, -0.008 * S],
        [L.rHead * 0.66, 0.016 * S],
        [0, 0.020 * S]
    ], 12), 0.14);
    const lowerCap = markNamedPart(makeMesh('head_lower_cap', capGeo, matIron));
    lowerCap.position.set(0, headBotY + 0.022 * S, 0);
    lowerCap.rotation.z = Math.PI;
    animGroup.add(lowerCap);

    const upperCap = markNamedPart(makeMesh('head_upper_cap', capGeo, matTrim));
    upperCap.position.set(0, headTopY - 0.014 * S, 0);
    animGroup.add(upperCap);
    capGeo.dispose();

    // 4 vertical forged iron ribs hugging the wooden head curvature
    for (let i = 0; i < 4; i++) {
        const az = (i * Math.PI) * 0.5 + Math.PI * 0.25;
        const cx = Math.cos(az);
        const cz = Math.sin(az);
        const pts = [];
        for (let j = 0; j <= 6; j++) {
            const t = 0.08 + (j / 6) * 0.84;
            const yP = headBotY + t * L.headH;
            const rP = L.rHead * (0.44 + 0.56 * Math.pow(Math.sin(t * Math.PI), 0.68)) + 0.004 * S;
            pts.push([cx * rP, yP, cz * rP]);
        }
        const ribGeo = makeTaperedTube(pts, 0.013 * S, 10, 6, { profile: 'strap', aspect: 0.42, normalHint: [cx, 0, cz] });
        const rib = makeMesh(`head_iron_rib_${i}`, ribGeo, matIron);
        animGroup.add(rib);
        ribGeo.dispose();
    }

    // Domed rivets around mid-band & bolster guard
    const rivetGeo = new THREE.SphereGeometry(0.0085 * S, 7, 5);
    for (let i = 0; i < 4; i++) {
        const az = (i * Math.PI) * 0.5;
        const riv = makeMesh(`shaft_rivet_${i}`, rivetGeo, matTrim);
        riv.position.set(Math.cos(az) * L.rShaftMid * 1.32, midBandY, Math.sin(az) * L.rShaftMid * 1.32);
        animGroup.add(riv);
    }
    for (const sz of [-1, 1]) {
        const gRiv = makeMesh(`guard_rivet_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matTrim);
        gRiv.position.set(0, collarY + 0.006 * S, sz * 0.068 * S);
        animGroup.add(gRiv);
    }
    rivetGeo.dispose();

    // 4. Faceted forged spikes (equatorial + optional upper/lower rings)
    const upVec = new THREE.Vector3(0, 1, 0);
    const dirVec = new THREE.Vector3();

    const makeSpikeGeo = (baseR, len) => bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, -0.016 * S],
        [baseR * 1.24, -0.016 * S],
        [baseR * 1.24, 0.008 * S],
        [baseR * 0.90, 0.015 * S],
        [baseR * 0.44, len * 0.58],
        [0.004 * S, len * 0.96],
        [0, len]
    ], 4)), 0.16);

    const eqSpikeGeo = makeSpikeGeo(L.rSpikeBase, L.spikeLen);
    const eqCount = 8;
    for (let i = 0; i < eqCount; i++) {
        const az = (i / eqCount) * Math.PI * 2;
        const jitterEl = (rand() - 0.5) * 0.06;
        dirVec.set(Math.cos(az), Math.sin(jitterEl), Math.sin(az)).normalize();
        const spike = makeMesh(`spike_eq_${i}`, eqSpikeGeo, i % 2 === 0 ? matSteel : matIron);
        spike.position.set(
            dirVec.x * (L.rHead * 1.04),
            headCenterY + dirVec.y * (L.headH * 0.44),
            dirVec.z * (L.rHead * 1.04)
        );
        spike.quaternion.setFromUnitVectors(upVec, dirVec);
        animGroup.add(spike);
    }
    eqSpikeGeo.dispose();

    if (hasUpperLowerSpikes) {
        const secSpikeGeo = makeSpikeGeo(L.rSpikeBase * 0.86, L.spikeLen * 0.84);
        const ringCount = 6;
        for (const elSign of [-1, 1]) {
            const elRad = elSign * 0.62;
            const ringTag = elSign > 0 ? 'up' : 'lo';
            for (let i = 0; i < ringCount; i++) {
                const az = ((i + 0.5) / ringCount) * Math.PI * 2;
                const cEl = Math.cos(elRad);
                dirVec.set(cEl * Math.cos(az), Math.sin(elRad), cEl * Math.sin(az)).normalize();
                const spike = makeMesh(`spike_${ringTag}_${i}`, secSpikeGeo, matSteel);
                spike.position.set(
                    dirVec.x * (L.rHead * 0.94),
                    headCenterY + dirVec.y * (L.headH * 0.46),
                    dirVec.z * (L.rHead * 0.94)
                );
                spike.quaternion.setFromUnitVectors(upVec, dirVec);
                animGroup.add(spike);
            }
        }
        secSpikeGeo.dispose();
    }

    // 5. Iron-caged forge ember / rune core + top spear-point finial
    const cageBaseY = headTopY + 0.002 * S;
    const cageTopY = cageBaseY + L.cageH;
    const cageR = L.rHead * (isCrowned ? 0.44 : 0.34);

    for (let i = 0; i < 4; i++) {
        const az = (i * Math.PI) * 0.5;
        const pBot = [Math.cos(az) * cageR, cageBaseY - 0.010 * S, Math.sin(az) * cageR];
        const pTop = [Math.cos(az) * (cageR * 0.72), cageTopY + 0.008 * S, Math.sin(az) * (cageR * 0.72)];
        makeStrutBetween(`crown_cage_strut_${i}`, pBot, pTop, 0.0085 * S, matIron, { parent: animGroup });
    }

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, (cageBaseY + cageTopY) * 0.5, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(cageR * 0.62, 0)), 0.14);
    corePivot.add(makeMesh('weapon_core_gem', gemGeo, matEmber, false));
    gemGeo.dispose();

    const finialBaseGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.012 * S],
        [cageR * 0.94, -0.012 * S],
        [cageR * 0.84, 0.010 * S],
        [0, 0.016 * S]
    ], 8), 0.14);
    const finialBase = markNamedPart(makeMesh('weapon_finial_base', finialBaseGeo, matTrim));
    finialBase.position.set(0, cageTopY, 0);
    animGroup.add(finialBase);
    finialBaseGeo.dispose();

    const finialGeo = makeSpikeGeo(L.rSpikeBase * 1.25, L.finialLen);
    const finialMesh = markNamedPart(makeMesh('weapon_top_finial', finialGeo, matSteel));
    finialMesh.position.set(0, cageTopY + 0.008 * S, 0);
    animGroup.add(finialMesh);
    finialGeo.dispose();

    const tipY = cageTopY + 0.008 * S + L.finialLen;

    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('grip_offhand', animGroup, [0, -0.088 * S, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('tip_fx', animGroup, [0, tipY, 0], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addAutoCollider(animGroup, { name: 'col_weapon_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}