// Asset: steel_marlinspike | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Chunky vinyl_chibi nautical steel marlinspike with forged bolster, shackle-key fin & skinned lanyard.
// Rig: handheld_showcase | Pivot: grip-center [0,0,0] | Tip: +Y | Bolster Plane: +/-Z

export const meta = {
    id: 'steel_marlinspike',
    name: 'Steel Marlinspike',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.36, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_melee', 'nautical_rigging_tool', 'lanyard_tassel'],
    sceneTags: ['tool', 'marlinspike', 'nautical', 'pirate', 'steel', 'rigging', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        finish: { type: 'select', group: 'style', default: 'forged_steel', options: ['forged_steel', 'brass_officer', 'weathered_iron'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        spikeLength: { type: 'number', group: 'proportion', default: 0.34, min: 0.24, max: 0.46, step: 0.02 },
        hasShackleSlot: { type: 'boolean', group: 'structure', default: true },
        hasLanyard: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Bosun Forged Spike', values: { finish: 'forged_steel', accentColor: '', spikeLength: 0.34, hasShackleSlot: true, hasLanyard: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Deckhand Pocket Spike', values: { finish: 'weathered_iron', accentColor: '', spikeLength: 0.24, hasShackleSlot: false, hasLanyard: false, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Admiral Rigging Spike', values: { finish: 'brass_officer', accentColor: '', spikeLength: 0.46, hasShackleSlot: true, hasLanyard: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Night Watch Compass', values: { finish: 'forged_steel', accentColor: '#00E5FF', spikeLength: 0.36, hasShackleSlot: true, hasLanyard: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Shackle-Key Rigging Tool', values: { finish: 'brass_officer', accentColor: '#FF9E2C', spikeLength: 0.30, hasShackleSlot: true, hasLanyard: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['nautical_boarding_cutlass', 'brass_deck_compass', 'coiled_rigging_rope', 'pirate_rigging_block'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal,
        inferEquipmentRoleProfile, buildSculptedWeaponGrip,
        makeLatheProfile, makeBeveledExtrude, makeRoundedBox, makeTaperedTube,
        makeFaceted, makeSkinnedTube, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket,
        addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const finish = pick(options.finish, ['forged_steel', 'brass_officer', 'weathered_iron'], 'forged_steel');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const spikeLength = clamp(options.spikeLength, 0.24, 0.46, 0.34);
    const hasShackleSlot = options.hasShackleSlot !== undefined ? Boolean(options.hasShackleSlot) : true;
    const hasLanyard = options.hasLanyard !== undefined ? Boolean(options.hasLanyard) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ finish, accentColor, spikeLength, hasShackleSlot, hasLanyard, nightMode, scale: S });

    const rarityMap = { forged_steel: 'rare', brass_officer: 'legendary', weathered_iron: 'uncommon' };
    const roleProfile = inferEquipmentRoleProfile({
        id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity: rarityMap[finish] || 'rare'
    });

    const PALETTES = {
        forged_steel: { steel: '#C2CEDB', brass: '#D4A24C', core: '#38404A', grip: '#5A3A22', rope: '#C93B4B', glow: '#00E5FF' },
        brass_officer: { steel: '#DCE4EC', brass: '#E2B456', core: '#2F3640', grip: '#4A2C1D', rope: '#2F6FD6', glow: '#FF9E2C' },
        weathered_iron: { steel: '#8E98A4', brass: '#A67C46', core: '#2A2F36', grip: '#3F2B1D', rope: '#C9A875', glow: '#FF9E2C' }
    };
    const pal = PALETTES[finish] || PALETTES.forged_steel;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        gripLen: 0.20 * S,
        rGrip: 0.025 * S,
        rPommel: 0.036 * S,
        bolsterW: 0.145 * S,
        bolsterH: 0.064 * S,
        bolsterThickX: 0.060 * S,
        spikeLen: spikeLength * S,
        rSpikeBase: 0.028 * S,
        rSpikeMid: 0.019 * S,
        rSpikeTip: 0.0075 * S,
        lanyardLen: 0.132 * S,
        hasShackleSlot: hasShackleSlot ? 1 : 0,
        hasLanyard: hasLanyard ? 1 : 0
    });

    const matSteel = makeMat('mat_spike_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92,
        microKind: 'metal', weathering: roleProfile.weatheringPreset
    });
    const matBrass = makeMat('mat_bolster_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.88,
        microKind: 'metal', weathering: 'subtle'
    });
    const matCore = makeMat('mat_core_iron', 'metal_hardware', {
        color: pal.core, roughness: 0.42, metalness: 0.50, hdrMetalness: 0.80,
        microKind: 'metal'
    });
    const matGrip = makeMat('mat_grip_wrap', 'secondary_trim', {
        color: pal.grip, roughness: 0.74, metalness: 0.04, microKind: 'knurled_grip'
    });
    const matRope = makeMat('mat_lanyard_rope', 'cloth_accent', {
        color: pal.rope, roughness: 0.86, metalness: 0.02, microKind: 'woven_basket'
    });
    const matGlow = makeMat('mat_compass_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.15,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.40 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.40, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.finish] || PALETTES.forged_steel;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_spike_steel) matByName.mat_spike_steel.color.set(p.steel);
        if (matByName.mat_bolster_brass) matByName.mat_bolster_brass.color.set(p.brass);
        if (matByName.mat_core_iron) matByName.mat_core_iron.color.set(p.core);
        if (matByName.mat_grip_wrap) matByName.mat_grip_wrap.color.set(p.grip);
        if (matByName.mat_lanyard_rope) matByName.mat_lanyard_rope.color.set(p.rope);
        if (matByName.mat_compass_glow) {
            matByName.mat_compass_glow.color.set(g);
            setDayEmissive(matByName.mat_compass_glow, g, 0.28);
            setNightEmissive(matByName.mat_compass_glow, g, 1.40);
        }
    });

    // Layer 1: Ergonomic grip, ferrules & weighted maritime pommel (centered on [0, 0, 0])
    const gripRes = buildSculptedWeaponGrip({ grip: matGrip, metal: matBrass, gem: matGlow }, {
        scale: S, length: L.gripLen, radius: L.rGrip, wrapStyle: 'leather_spiral', name: 'marlinspike_grip'
    });
    animGroup.add(markNamedPart(gripRes.group));

    const ferruleGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rGrip * 1.24, 0], [L.rGrip * 1.38, 0.008 * S],
        [L.rGrip * 1.38, 0.022 * S], [L.rGrip * 1.22, 0.030 * S], [0, 0.030 * S]
    ], 8), 0.14);
    const ferruleTop = markNamedPart(makeMesh('grip_ferrule_top', ferruleGeo, matBrass));
    ferruleTop.position.set(0, gripRes.topY - 0.016 * S, 0);
    animGroup.add(ferruleTop);

    const ferruleBot = markNamedPart(makeMesh('grip_ferrule_bot', ferruleGeo, matBrass));
    ferruleBot.position.set(0, gripRes.pommelBottomY + 0.014 * S, 0);
    animGroup.add(ferruleBot);
    ferruleGeo.dispose();

    const pinGeo = new THREE.SphereGeometry(0.0075 * S, 8, 6);
    const pinAngles = [0, Math.PI * 0.5, Math.PI, Math.PI * 1.5];
    for (const [idx, ang] of pinAngles.entries()) {
        const pin = makeMesh(`grip_brass_pin_${idx + 1}`, pinGeo, matBrass);
        pin.position.set(Math.cos(ang) * (L.rGrip * 1.30), gripRes.topY - 0.001 * S, Math.sin(ang) * (L.rGrip * 1.30));
        animGroup.add(pin);
    }

    const pommelCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.038 * S], [L.rPommel * 0.72, -0.038 * S], [L.rPommel * 1.04, -0.024 * S],
        [L.rPommel * 1.08, -0.008 * S], [L.rPommel * 0.86, 0.008 * S], [0, 0.008 * S]
    ], 12), 0.15);
    const pommelCap = markNamedPart(makeMesh('pommel_heavy_cap', pommelCapGeo, matCore));
    pommelCap.position.set(0, gripRes.pommelBottomY - 0.004 * S, 0);
    animGroup.add(pommelCap);
    pommelCapGeo.dispose();

    // Layer 2: Oversized forged bolster guard, recessed cheeks, rivets & maritime medallions
    const bolsterY = gripRes.topY + 0.034 * S;
    const hw = L.bolsterW * 0.5;
    const bolsterGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-hw, 0.010 * S], [-hw * 0.68, -0.026 * S], [0, -0.034 * S],
        [hw * 0.68, -0.026 * S], [hw, 0.010 * S], [hw * 0.84, 0.034 * S],
        [hw * 0.36, 0.026 * S], [0, 0.042 * S], [-hw * 0.36, 0.026 * S], [-hw * 0.84, 0.034 * S]
    ], L.bolsterThickX, 0.010 * S, { axis: 'x', cornerRadius: 0.010 * S, bevelSegments: 2 }), 0.15);
    const bolsterMesh = markNamedPart(makeMesh('marlinspike_bolster', bolsterGeo, matBrass));
    bolsterMesh.position.set(0, bolsterY, 0);
    animGroup.add(bolsterMesh);
    bolsterGeo.dispose();

    const shankCoreGeo = bakeConvexEdgeHighlight(makeRoundedBox(
        L.bolsterThickX * 0.88, 0.068 * S, L.rSpikeBase * 2.55, 0.012 * S, 2, 2.45, 0.84
    ), 0.12);
    const shankCore = markNamedPart(makeMesh('marlinspike_shank_core', shankCoreGeo, matCore));
    shankCore.position.set(0, bolsterY + 0.044 * S, 0);
    animGroup.add(shankCore);
    shankCoreGeo.dispose();

    const cheekGeo = bakeConvexEdgeHighlight(makeRoundedBox(
        0.014 * S, 0.048 * S, L.bolsterW * 0.62, 0.005 * S, 2, 2.5
    ), 0.12);
    const cheekL = markNamedPart(makeMesh('bolster_cheek_l', cheekGeo, matCore));
    cheekL.position.set(L.bolsterThickX * 0.46, bolsterY + 0.004 * S, 0);
    animGroup.add(cheekL);

    const cheekR = markNamedPart(makeMesh('bolster_cheek_r', cheekGeo, matCore));
    cheekR.position.set(-L.bolsterThickX * 0.46, bolsterY + 0.004 * S, 0);
    animGroup.add(cheekR);
    cheekGeo.dispose();

    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const riv = makeMesh(`bolster_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, pinGeo, matSteel);
            riv.position.set(sx * (L.bolsterThickX * 0.54), bolsterY + 0.004 * S, sz * (L.bolsterW * 0.24));
            animGroup.add(riv);
        }
    }

    const emblemMat = makeCanvasDecal('mat_decal_medallion', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'maritime_anchor', {
            bgColor: pal.core, primaryColor: pal.brass, accentColor: glowHex, transparentBg: false
        });
    }, { width: 256, height: 256, roughness: 0.30, metalness: 0.34, clipCircle: true });
    mountSurfaceDecal('bolster_emblem_l', cheekL, emblemMat, [0.038 * S, 0.038 * S], {
        face: '+x', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
    });
    mountSurfaceDecal('bolster_emblem_r', cheekR, emblemMat, [0.038 * S, 0.038 * S], {
        face: '-x', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    // Core sighting jewel on bolster crest (core_pivot)
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, bolsterY + 0.044 * S, L.rSpikeBase * 1.24], {
        role: 'energy_core', order: 'XYZ', axes: ['z'],
        idleMotion: { spinRpm: 12, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const bezelGeo = new THREE.TorusGeometry(0.015 * S, 0.0045 * S, 6, 12);
    const bezelMesh = makeMesh('bolster_sight_bezel', bezelGeo, matBrass);
    bezelMesh.position.set(0, bolsterY + 0.044 * S, L.rSpikeBase * 1.22);
    animGroup.add(bezelMesh);
    bezelGeo.dispose();

    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.012 * S, 0)), 0.16);
    corePivot.add(makeMesh('bolster_sight_gem', gemGeo, matGlow, false));
    gemGeo.dispose();

    // Layer 3: Tapered forged steel spike, longitudinal rope-splicing flutes & retaining collar
    const spikeBaseY = bolsterY + 0.068 * S;
    const neckRingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rSpikeBase * 1.28, 0], [L.rSpikeBase * 1.34, 0.008 * S],
        [L.rSpikeBase * 1.24, 0.022 * S], [L.rSpikeBase * 1.06, 0.028 * S], [0, 0.028 * S]
    ], 12), 0.14);
    const neckRing = markNamedPart(makeMesh('spike_neck_ring', neckRingGeo, matBrass));
    neckRing.position.set(0, spikeBaseY - 0.006 * S, 0);
    animGroup.add(neckRing);
    neckRingGeo.dispose();

    for (const sx of [-1, 1]) {
        const lockPin = makeMesh(`neck_pin_${sx > 0 ? 'l' : 'r'}`, pinGeo, matSteel);
        lockPin.position.set(sx * (L.rSpikeBase * 1.30), spikeBaseY + 0.006 * S, 0);
        animGroup.add(lockPin);
    }

    const spikeGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.012 * S],
        [L.rSpikeBase * 1.04, -0.012 * S],
        [L.rSpikeBase * 1.08, 0.018 * S],
        [L.rSpikeBase * 0.96, L.spikeLen * 0.18],
        [L.rSpikeMid * 1.06, L.spikeLen * 0.48],
        [L.rSpikeMid * 0.72, L.spikeLen * 0.76],
        [L.rSpikeTip * 1.35, L.spikeLen * 0.94],
        [L.rSpikeTip * 0.75, L.spikeLen * 0.985],
        [0, L.spikeLen]
    ], 12), 0.16);
    const spikeMesh = markNamedPart(makeMesh('marlinspike_main_spike', spikeGeo, matSteel));
    spikeMesh.position.set(0, spikeBaseY, 0);
    animGroup.add(spikeMesh);
    spikeGeo.dispose();

    for (const sz of [-1, 1]) {
        const fluteGeo = bakeConvexEdgeHighlight(makeTaperedTube([
            [0, spikeBaseY + 0.026 * S, sz * (L.rSpikeBase * 0.98)],
            [0, spikeBaseY + L.spikeLen * 0.36, sz * (L.rSpikeMid * 1.08)],
            [0, spikeBaseY + L.spikeLen * 0.68, sz * (L.rSpikeMid * 0.76)]
        ], [0.0085 * S, 0.0068 * S, 0.0038 * S], 10, 8, { profile: 'd_trim', capEnds: true }), 0.12);
        animGroup.add(markNamedPart(makeMesh(`spike_flute_${sz > 0 ? 'f' : 'b'}`, fluteGeo, matCore)));
        fluteGeo.dispose();
    }

    // Layer 4: Optional asymmetric shackle-key fin (+Z) & forged thumb spur (-Z)
    if (hasShackleSlot) {
        const finOuter = [
            [hw * 0.42, -0.022 * S], [hw * 1.48, -0.012 * S], [hw * 1.62, 0.014 * S],
            [hw * 1.36, 0.044 * S], [hw * 0.56, 0.048 * S], [hw * 0.38, 0.020 * S]
        ];
        const keySlotHole = [
            [hw * 0.76, 0.002 * S], [hw * 1.24, 0.004 * S],
            [hw * 1.20, 0.024 * S], [hw * 0.78, 0.024 * S]
        ];
        const finGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(finOuter, 0.024 * S, 0.005 * S, {
            axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 2, holes: [keySlotHole]
        }), 0.15);
        const shackleFin = markNamedPart(makeMesh('bolster_shackle_fin', finGeo, matSteel));
        shackleFin.position.set(0, bolsterY + 0.006 * S, 0);
        animGroup.add(shackleFin);
        finGeo.dispose();

        const spurGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
            [-hw * 0.52, -0.014 * S], [-hw * 1.28, -0.004 * S],
            [-hw * 1.18, 0.028 * S], [-hw * 0.48, 0.036 * S]
        ], 0.026 * S, 0.005 * S, { axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 2 }), 0.14);
        const thumbSpur = markNamedPart(makeMesh('bolster_thumb_spur', spurGeo, matCore));
        thumbSpur.position.set(0, bolsterY + 0.004 * S, 0);
        animGroup.add(thumbSpur);
        spurGeo.dispose();

        for (const sx of [-1, 1]) {
            const bolt = makeMesh(`shackle_fin_bolt_${sx > 0 ? 'l' : 'r'}`, pinGeo, matBrass);
            bolt.position.set(sx * 0.016 * S, bolsterY + 0.016 * S, hw * 0.62);
            animGroup.add(bolt);
        }
    }
    pinGeo.dispose();

    // Layer 5: Optional forged pommel eye-bail & skinned braided lanyard with Turk's head knot
    if (hasLanyard) {
        const bailY = gripRes.pommelBottomY - 0.044 * S;
        const bailGeo = new THREE.TorusGeometry(0.019 * S, 0.0058 * S, 6, 12);
        const bailMesh = markNamedPart(makeMesh('pommel_eye_bail', bailGeo, matSteel));
        bailMesh.position.set(0, bailY, 0);
        animGroup.add(bailMesh);
        bailGeo.dispose();

        const swivelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, -0.012 * S], [0.012 * S, -0.012 * S], [0.015 * S, 0], [0.010 * S, 0.010 * S], [0, 0.010 * S]
        ], 8), 0.12);
        const swivel = makeMesh('lanyard_swivel_collar', swivelGeo, matBrass);
        swivel.position.set(0, bailY - 0.016 * S, 0);
        animGroup.add(swivel);
        swivelGeo.dispose();

        const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [0, bailY - 0.020 * S, 0], {
            role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'],
            limitsDeg: { x: [-45, 45], z: [-45, 45] }
        }));
        const lanyard = makeSkinnedTube('marlinspike_lanyard', [
            [0, 0, 0],
            [0.010 * S, -L.lanyardLen * 0.48, -0.012 * S],
            [0.016 * S, -L.lanyardLen, -0.018 * S]
        ], [0.009 * S, 0.011 * S, 0.008 * S], matRope, {
            boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'round', radialSeg: 8
        });
        for (const b of lanyard.bones) {
            registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-35, 35], z: [-35, 35] } });
        }

        const knotGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, -0.018 * S], [0.014 * S, -0.016 * S], [0.020 * S, -0.004 * S],
            [0.019 * S, 0.008 * S], [0.011 * S, 0.016 * S], [0, 0.016 * S]
        ], 10), 0.12);
        const knotMesh = markNamedPart(makeMesh('lanyard_turks_head_knot', knotGeo, matRope));
        knotMesh.position.set(...lanyard.tipLocalPos);
        lanyard.tipBone.add(knotMesh);
        knotGeo.dispose();
    }

    const tipY = spikeBaseY + L.spikeLen;
    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('tip_fx', animGroup, [0, tipY, 0], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addAutoCollider(animGroup, { name: 'col_marlinspike_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}