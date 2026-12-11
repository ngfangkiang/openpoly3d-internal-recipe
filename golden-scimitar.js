// Asset: golden_scimitar | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Blueprint: Chunky vinyl_chibi curved golden scimitar (5-layer hero anatomy, grip-center [0,0,0], +Y tip, +Z edge)
// Rig: handheld_showcase (core_pivot energy gem + skinned 3-bone pommel tassel)

export const meta = {
    id: 'golden_scimitar',
    name: 'Golden Scimitar',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.62, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_melee', 'curved_slash', 'energy_core'],
    sceneTags: ['weapon', 'sword', 'scimitar', 'arabian', 'paladin', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'legendary', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bladeLength: { type: 'number', group: 'proportion', default: 0.84, min: 0.66, max: 1.02, step: 0.06 },
        bladeCurve: { type: 'number', group: 'proportion', default: 0.22, min: 0.14, max: 0.30, step: 0.04 },
        hiltStyle: { type: 'select', group: 'structure', default: 'royal_guard', options: ['royal_guard', 'crescent_guard', 'nomad_tassel'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Sultan Golden Scimitar', values: { rarity: 'legendary', accentColor: '', bladeLength: 0.84, bladeCurve: 0.22, hiltStyle: 'royal_guard', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Desert Cutlass', values: { rarity: 'rare', accentColor: '', bladeLength: 0.66, bladeCurve: 0.14, hiltStyle: 'crescent_guard', nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Grand Shamshir', values: { rarity: 'legendary', accentColor: '', bladeLength: 1.02, bladeCurve: 0.30, hiltStyle: 'royal_guard', nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Mirage Moonblade', values: { rarity: 'epic', accentColor: '#00E5FF', bladeLength: 0.90, bladeCurve: 0.26, hiltStyle: 'nomad_tassel', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Corsair Crescent', values: { rarity: 'epic', accentColor: '#FF9E2C', bladeLength: 0.78, bladeCurve: 0.30, hiltStyle: 'crescent_guard', nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['desert_nomad_ranger', 'sultan_buckler_shield', 'arabian_magic_lamp', 'jeweled_treasure_chest'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal,
        inferEquipmentRoleProfile, buildSculptedWeaponGrip,
        makeBeveledExtrude, makeRoundedBox, makeTaperedTube, makeFaceted, makeSkinnedTube,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket,
        addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'legendary');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bladeLength = clamp(options.bladeLength, 0.66, 1.02, 0.84);
    const bladeCurve = clamp(options.bladeCurve, 0.14, 0.30, 0.22);
    const hiltStyle = pick(options.hiltStyle, ['royal_guard', 'crescent_guard', 'nomad_tassel'], 'royal_guard');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ rarity, accentColor, bladeLength, bladeCurve, hiltStyle, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity });

    const PALETTES = {
        rare: { blade: '#D8C27A', guard: '#B58938', core: '#323842', grip: '#4E3424', tassel: '#2F6FD6', glow: '#2F81F7' },
        epic: { blade: '#E4B858', guard: '#6A4C82', core: '#272B36', grip: '#3C273A', tassel: '#A371F7', glow: '#A371F7' },
        legendary: { blade: '#F2CA52', guard: '#D49B35', core: '#2E333C', grip: '#5A3620', tassel: '#C93B4B', glow: '#FF9E2C' }
    };
    const pal = PALETTES[rarity] || PALETTES.legendary;
    const glowHex = resolveHex(accentColor, pal.glow);

    const hasKnuckleBow = hiltStyle === 'royal_guard';
    const hasCrescentHorns = hiltStyle === 'crescent_guard';
    const hasPommelTassel = hiltStyle === 'royal_guard' || hiltStyle === 'nomad_tassel';

    const L = strictLayout({
        S,
        gripLen: 0.24 * S,
        rGrip: 0.025 * S,
        guardW: (hasCrescentHorns ? 0.36 : 0.30) * S,
        guardThickX: 0.066 * S,
        bladeLen: bladeLength * S,
        curveZ: bladeCurve * S,
        bladeThickX: 0.044 * S,
        spineThickX: 0.054 * S,
        rGem: 0.036 * S,
        rRivet: 0.011 * S,
        rPommelRing: 0.021 * S
    });

    const matBlade = makeMat('mat_wpn_blade', 'metal_hardware', {
        color: pal.blade, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.92,
        weathering: roleProfile.weatheringPreset
    });
    const matGuard = makeMat('mat_wpn_guard', 'metal_hardware', {
        color: pal.guard, roughness: 0.26, metalness: 0.54, hdrMetalness: 0.88
    });
    const matCore = makeMat('mat_wpn_core', 'metal_hardware', {
        color: pal.core, roughness: 0.40, metalness: 0.50, hdrMetalness: 0.82
    });
    const matGrip = makeMat('mat_wpn_grip', 'secondary_trim', {
        color: pal.grip, roughness: 0.72, metalness: 0.04, microKind: 'leather'
    });
    const matTassel = makeMat('mat_wpn_tassel', 'cloth_accent', {
        color: pal.tassel, roughness: 0.80, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matGem = makeMat('mat_wpn_gem', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.legendary;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_wpn_blade) matByName.mat_wpn_blade.color.set(p.blade);
        if (matByName.mat_wpn_guard) matByName.mat_wpn_guard.color.set(p.guard);
        if (matByName.mat_wpn_core) matByName.mat_wpn_core.color.set(p.core);
        if (matByName.mat_wpn_grip) matByName.mat_wpn_grip.color.set(p.grip);
        if (matByName.mat_wpn_tassel) matByName.mat_wpn_tassel.color.set(p.tassel);
        if (matByName.mat_wpn_gem) {
            matByName.mat_wpn_gem.color.set(g);
            setDayEmissive(matByName.mat_wpn_gem, g, 0.35);
            setNightEmissive(matByName.mat_wpn_gem, g, 1.45);
        }
    });

    // Layer 4: Ergonomic wrapped grip centered strictly at [0, 0, 0] + scimitar hooked pommel spur
    const gripRes = buildSculptedWeaponGrip({ grip: matGrip, metal: matGuard, gem: matGem }, {
        scale: S, length: L.gripLen, radius: L.rGrip, wrapStyle: 'leather_spiral'
    });
    animGroup.add(markNamedPart(gripRes.group));

    const pommelSpurGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.030 * S, 0.018 * S],
        [0.032 * S, 0.018 * S],
        [0.068 * S, -0.008 * S],
        [0.062 * S, -0.044 * S],
        [0.016 * S, -0.052 * S],
        [-0.032 * S, -0.030 * S]
    ], L.guardThickX * 0.74, 0.010 * S, { axis: 'x', cornerRadius: 0.010 * S, bevelSegments: 2 }), 0.14);
    const pommelSpur = markNamedPart(makeMesh('weapon_pommel_spur', pommelSpurGeo, matGuard));
    pommelSpur.position.set(0, gripRes.pommelBottomY + 0.010 * S, 0.008 * S);
    animGroup.add(pommelSpur);
    pommelSpurGeo.dispose();

    const pommelCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.guardThickX * 0.84, 0.032 * S, 0.072 * S, 0.010 * S, 2, 2.5));
    const pommelCollar = makeMesh('weapon_pommel_collar', pommelCollarGeo, matCore);
    pommelCollar.position.set(0, gripRes.pommelBottomY + 0.024 * S, 0.002 * S);
    animGroup.add(pommelCollar);
    pommelCollarGeo.dispose();

    const pommelGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.016 * S, 0)));
    for (const sx of [-1, 1]) {
        const pGem = makeMesh(`pommel_side_gem_${sx > 0 ? 'l' : 'r'}`, pommelGemGeo, matGem, false);
        pGem.position.set(sx * (L.guardThickX * 0.37), gripRes.pommelBottomY - 0.014 * S, 0.022 * S);
        animGroup.add(pGem);
    }
    pommelGemGeo.dispose();

    // Layer 3: Sculpted S-curved crescent crossguard + finials + optional knuckle bow
    const guardY = gripRes.topY + 0.024 * S;
    const hw = L.guardW * 0.5;
    const guardPts = hasCrescentHorns
        ? [
            [-hw, 0.078 * S], [-hw * 0.72, 0.014 * S], [-hw * 0.36, -0.032 * S], [0, -0.044 * S],
            [hw * 0.38, -0.030 * S], [hw * 0.78, 0.018 * S], [hw, 0.088 * S],
            [hw * 0.82, 0.098 * S], [hw * 0.48, 0.040 * S], [0, 0.056 * S],
            [-hw * 0.48, 0.040 * S], [-hw * 0.82, 0.092 * S]
        ]
        : [
            [-hw, -0.038 * S], [-hw * 0.58, -0.036 * S], [0, -0.042 * S],
            [hw * 0.56, -0.018 * S], [hw, 0.042 * S], [hw * 0.86, 0.068 * S],
            [hw * 0.34, 0.034 * S], [0, 0.054 * S], [-hw * 0.34, 0.034 * S],
            [-hw * 0.84, 0.012 * S]
        ];
    const guardGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(guardPts, L.guardThickX, 0.012 * S, {
        axis: 'x', cornerRadius: 0.011 * S, bevelSegments: 2
    }), 0.14);
    const guardMesh = markNamedPart(makeMesh('weapon_crossguard', guardGeo, matGuard));
    guardMesh.position.set(0, guardY, 0);
    animGroup.add(guardMesh);
    guardGeo.dispose();

    const finialGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.guardThickX * 0.76, 0.044 * S, 0.044 * S, 0.012 * S, 2, 2.5));
    const finialF = makeMesh('guard_finial_f', finialGeo, matCore);
    finialF.position.set(0, guardY + (hasCrescentHorns ? 0.084 : 0.048) * S, hw - 0.010 * S);
    animGroup.add(finialF);
    const finialB = makeMesh('guard_finial_b', finialGeo, matCore);
    finialB.position.set(0, guardY + (hasCrescentHorns ? 0.080 : -0.016) * S, -hw + 0.010 * S);
    animGroup.add(finialB);
    finialGeo.dispose();

    const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
    for (const sz of [-1, 1]) {
        for (const sx of [-1, 1]) {
            const riv = makeMesh(`guard_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBlade);
            riv.position.set(sx * (L.guardThickX * 0.50), guardY + (sz > 0 ? 0.014 : -0.004) * S, sz * (hw * 0.54));
            animGroup.add(riv);
        }
    }
    rivetGeo.dispose();

    if (hasKnuckleBow) {
        const bowPts = [
            [0, guardY + 0.036 * S, hw * 0.82],
            [0, guardY - 0.038 * S, hw * 0.88],
            [0, 0.0, hw * 0.78],
            [0, gripRes.pommelBottomY + 0.032 * S, hw * 0.62],
            [0, gripRes.pommelBottomY - 0.018 * S, 0.042 * S]
        ];
        const bowGeo = bakeConvexEdgeHighlight(makeTaperedTube(bowPts, [0.017 * S, 0.019 * S, 0.016 * S, 0.015 * S, 0.013 * S], 14, 8, {
            profile: 'd_trim', aspect: 1.25, normalHint: [0, 0, 1]
        }), 0.14);
        animGroup.add(markNamedPart(makeMesh('weapon_knuckle_bow', bowGeo, matGuard)));
        bowGeo.dispose();

        const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.038 * S, 0.026 * S, 0.036 * S, 0.008 * S, 2, 2.5));
        const bowCollarTop = makeMesh('weapon_knuckle_collar_top', collarGeo, matCore);
        bowCollarTop.position.set(0, guardY - 0.036 * S, hw * 0.87);
        animGroup.add(bowCollarTop);
        const bowCollarMid = makeMesh('weapon_knuckle_collar_mid', collarGeo, matCore);
        bowCollarMid.position.set(0, 0.0, hw * 0.78);
        animGroup.add(bowCollarMid);
        collarGeo.dispose();
    }

    // Layer 5A: Energy Core Pivot at guard center + dual side bezels
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, guardY + 0.008 * S, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 16, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rGem, 0)));
    const coreGem = makeMesh('weapon_core_gem', gemGeo, matGem, false);
    coreGem.scale.set(1.22, 1.0, 0.92);
    corePivot.add(coreGem);
    gemGeo.dispose();

    const bezelGeo = new THREE.TorusGeometry(L.rGem * 0.86, 0.007 * S, 6, 12);
    for (const sx of [-1, 1]) {
        const bezel = makeMesh(`weapon_core_bezel_${sx > 0 ? 'l' : 'r'}`, bezelGeo, matCore);
        bezel.rotation.y = Math.PI * 0.5;
        bezel.position.set(sx * (L.guardThickX * 0.50), guardY + 0.008 * S, 0);
        animGroup.add(bezel);
    }
    bezelGeo.dispose();

    // Layer 1A: Ricasso bolster + twin 256px sunburst decals on +X and -X
    const ricassoGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.guardThickX * 0.86, 0.105 * S, 0.145 * S, 0.014 * S, 2, 2.5));
    const ricasso = markNamedPart(makeMesh('weapon_ricasso', ricassoGeo, matCore));
    ricasso.position.set(0, guardY + 0.068 * S, 0.006 * S);
    animGroup.add(ricasso);
    ricassoGeo.dispose();

    const crestMat = makeCanvasDecal('mat_wpn_crest', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'desert_sunburst', {
            bgColor: pal.core, primaryColor: pal.guard, accentColor: glowHex
        });
    }, { width: 256, height: 256, roughness: 0.28, metalness: 0.30 });
    mountSurfaceDecal('weapon_ricasso_crest_l', ricasso, crestMat, [0.072 * S, 0.072 * S], {
        face: '+x', surfaceOffset: 0.0045 * S, parent: animGroup
    });
    mountSurfaceDecal('weapon_ricasso_crest_r', ricasso, crestMat, [0.072 * S, 0.072 * S], {
        face: '-x', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    // Layer 2: Chunky curved golden scimitar blade (+Y tip, +Z cutting edge, -Z swept spine)
    const bladeBaseY = guardY + 0.092 * S;
    const bLen = L.bladeLen;
    const cZ = L.curveZ;
    const bladePts = [
        [0.068 * S, 0.0],
        [0.088 * S, bLen * 0.22],
        [0.118 * S, bLen * 0.48],
        [0.132 * S - cZ * 0.25, bLen * 0.68],
        [0.095 * S - cZ * 0.58, bLen * 0.84],
        [0.018 * S - cZ * 0.86, bLen * 0.95],
        [-cZ, bLen],
        [-cZ - 0.016 * S, bLen * 0.96],
        [-0.044 * S - cZ * 0.72, bLen * 0.82],
        [-0.060 * S - cZ * 0.42, bLen * 0.62],
        [-0.062 * S - cZ * 0.16, bLen * 0.38],
        [-0.056 * S, bLen * 0.15],
        [-0.054 * S, 0.0]
    ];
    const bladeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(bladePts, L.bladeThickX, 0.011 * S, {
        axis: 'x', cornerRadius: 0.010 * S, bevelSegments: 2, creaseDeg: 32
    }), 0.16);
    const bladeMesh = markNamedPart(makeMesh('weapon_blade_main', bladeGeo, matBlade));
    bladeMesh.position.set(0, bladeBaseY, 0);
    animGroup.add(bladeMesh);
    bladeGeo.dispose();

    // Layer 1B: Dark tempered iron spine armor along back -Z curve (thicker in X for zero Z-fighting)
    const spinePts = [
        [-0.018 * S, 0.0],
        [-0.020 * S, bLen * 0.18],
        [-0.022 * S - cZ * 0.16, bLen * 0.38],
        [-0.020 * S - cZ * 0.42, bLen * 0.62],
        [-0.036 * S - cZ * 0.56, bLen * 0.72],
        [-0.068 * S - cZ * 0.44, bLen * 0.62],
        [-0.070 * S - cZ * 0.16, bLen * 0.38],
        [-0.064 * S, bLen * 0.15],
        [-0.062 * S, 0.0]
    ];
    const spineGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(spinePts, L.spineThickX, 0.008 * S, {
        axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 2
    }), 0.12);
    const spineMesh = markNamedPart(makeMesh('weapon_blade_spine', spineGeo, matCore));
    spineMesh.position.set(0, bladeBaseY, 0);
    animGroup.add(spineMesh);
    spineGeo.dispose();

    // Secondary sculpted curved fuller bars & inlaid rune gems on both +X and -X blade cheeks
    const fullerCenterZ = [
        0.008 * S,
        0.014 * S - cZ * 0.08,
        0.016 * S - cZ * 0.24,
        0.002 * S - cZ * 0.46
    ];
    const fullerY = [
        bladeBaseY + bLen * 0.08,
        bladeBaseY + bLen * 0.28,
        bladeBaseY + bLen * 0.50,
        bladeBaseY + bLen * 0.72
    ];
    const runeGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.015 * S, 0)));
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const xCheek = sx * (L.bladeThickX * 0.50 + 0.004 * S);
        const fPts = fullerY.map((fy, i) => [xCheek, fy, fullerCenterZ[i]]);
        const fGeo = bakeConvexEdgeHighlight(makeTaperedTube(fPts, [0.012 * S, 0.014 * S, 0.013 * S, 0.008 * S], 12, 6, {
            profile: 'd_trim', aspect: 0.72, normalHint: [sx, 0, 0]
        }), 0.14);
        animGroup.add(makeMesh(`weapon_fuller_bar_${tag}`, fGeo, matGuard));
        fGeo.dispose();

        if (roleProfile.enableEnergyCore || nightMode) {
            for (let i = 0; i < 3; i++) {
                const rune = makeMesh(`weapon_rune_${tag}_${i}`, runeGeo, matGem, false);
                rune.scale.set(0.65, 1.35, 0.85);
                rune.position.set(sx * (L.bladeThickX * 0.50 + 0.008 * S), fullerY[i + 1] - bLen * 0.06, (fullerCenterZ[i] + fullerCenterZ[i + 1]) * 0.5);
                animGroup.add(rune);
            }
        }
    }
    runeGeo.dispose();

    // Layer 5B: Skinned 3-bone pommel tassel (<= 0.15 m hang, anchored inside pommel ring)
    if (hasPommelTassel) {
        const pommelAnchorY = gripRes.pommelBottomY - 0.036 * S;
        const ringGeo = new THREE.TorusGeometry(L.rPommelRing, 0.006 * S, 6, 12);
        const pommelRing = makeMesh('weapon_pommel_ring', ringGeo, matGuard);
        pommelRing.position.set(0, pommelAnchorY, 0.012 * S);
        animGroup.add(pommelRing);
        ringGeo.dispose();

        const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [0, pommelAnchorY - 0.012 * S, 0.012 * S], {
            role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'],
            limitsDeg: { x: [-45, 45], z: [-45, 45] }
        }));
        const knotGeo = new THREE.SphereGeometry(0.015 * S, 8, 6);
        const knot = makeMesh('weapon_tassel_knot', knotGeo, matGuard);
        knot.position.set(0, -0.006 * S, 0);
        tasselPivot.add(knot);
        knotGeo.dispose();

        const tassel = makeSkinnedTube('weapon_tassel', [
            [0, 0, 0],
            [0.008 * S, -0.065 * S, -0.010 * S],
            [0.014 * S, -0.135 * S, -0.018 * S]
        ], [0.015 * S, 0.023 * S, 0.008 * S], matTassel, {
            boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'ribbon', aspect: 0.24
        });
        for (const b of tassel.bones) {
            registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-35, 35], z: [-35, 35] } });
        }
    }

    // Strongly-bound weapon sockets & analytical capsule collider
    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('grip_offhand', animGroup, [0, -0.085 * S, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('tip_fx', animGroup, [0, bladeBaseY + bLen, -cZ], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addAutoCollider(animGroup, { name: 'col_weapon_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}