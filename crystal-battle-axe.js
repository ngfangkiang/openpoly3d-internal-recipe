// Asset: crystal_battle_axe | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Chunky vinyl_chibi crystal battle axe with split cheek aperture, spinning core_pivot gem,
// faceted crystal blades (double_bit / single_pick), dual leather grips, and skinned pommel tassel.

export const meta = {
    id: 'crystal_battle_axe',
    name: 'Crystal Battle Axe',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.72, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_melee', 'two_handed_optional', 'energy_core'],
    sceneTags: ['weapon', 'axe', 'battle_axe', 'crystal', 'arcane', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'epic', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        haftLength: { type: 'number', group: 'proportion', default: 1.12, min: 0.92, max: 1.32, step: 0.05 },
        headSpan: { type: 'number', group: 'proportion', default: 0.50, min: 0.38, max: 0.64, step: 0.04 },
        headStyle: { type: 'select', group: 'structure', default: 'double_bit', options: ['double_bit', 'single_pick'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Amethyst Twin Cleaver',
            values: { rarity: 'epic', accentColor: '', haftLength: 1.12, headSpan: 0.50, headStyle: 'double_bit', nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Frost Crystal Halberd',
            values: { rarity: 'rare', accentColor: '', haftLength: 0.92, headSpan: 0.38, headStyle: 'single_pick', nightMode: false, scale: 0.88 }
        },
        grand_max: {
            label: 'Solar Prism Greataxe',
            values: { rarity: 'legendary', accentColor: '', haftLength: 1.32, headSpan: 0.64, headStyle: 'double_bit', nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Astral Rift Cleaver',
            values: { rarity: 'epic', accentColor: '#00E5FF', haftLength: 1.16, headSpan: 0.52, headStyle: 'double_bit', nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Crimson Bearded War-Pick',
            values: { rarity: 'legendary', accentColor: '#FF3B6B', haftLength: 1.08, headSpan: 0.56, headStyle: 'single_pick', nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['crystal_rune_shield', 'arcane_crystal_staff', 'crystal_guardian_knight', 'enchanted_anvil_station'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeGroup, makeMat, makeMesh, makeBonePivot, mountPivotAtLocal,
        inferEquipmentRoleProfile, buildSculptedWeaponGrip, wrapRibbonOnSurface,
        makeLatheProfile, makeBeveledExtrude, makeDiamondBlade, makeRoundedBox,
        makeFaceted, makeSkinnedTube, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket,
        addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'epic');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const haftLength = clamp(options.haftLength, 0.92, 1.32, 1.12);
    const headSpan = clamp(options.headSpan, 0.38, 0.64, 0.50);
    const headStyle = pick(options.headStyle, ['double_bit', 'single_pick'], 'double_bit');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ rarity, accentColor, haftLength, headSpan, headStyle, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity });

    const PALETTES = {
        rare: {
            crystal: '#4CC9F0',
            crystalDeep: '#2A7FBD',
            trim: '#B8C4D0',
            dark: '#333B48',
            haft: '#6E4726',
            grip: '#4A3222',
            tassel: '#2F6FD6',
            glow: '#00E5FF'
        },
        epic: {
            crystal: '#9D6BFF',
            crystalDeep: '#5C38A8',
            trim: '#C8B8DC',
            dark: '#2B2638',
            haft: '#5C3A28',
            grip: '#3E2836',
            tassel: '#A348E8',
            glow: '#D47AFF'
        },
        legendary: {
            crystal: '#FF6B8B',
            crystalDeep: '#B8294F',
            trim: '#D4A24C',
            dark: '#2D2A32',
            haft: '#6B4226',
            grip: '#5A3A22',
            tassel: '#C93B4B',
            glow: '#FF9E2C'
        }
    };
    const pal = PALETTES[rarity] || PALETTES.epic;
    const glowHex = resolveHex(accentColor, pal.glow);

    const haftLenS = haftLength * S;
    const headSpanS = headSpan * S;
    const bladeHVal = (0.31 + (headSpan - 0.38) * 0.36) * S;
    const headYVal = haftLenS * 0.41;
    const haftBotYVal = -haftLenS * 0.36;
    const spireLenVal = 0.21 * S;

    const L = strictLayout({
        S,
        haftLen: haftLenS,
        haftBotY: haftBotYVal,
        headY: headYVal,
        headSpan: headSpanS,
        halfSpan: headSpanS * 0.5,
        bladeH: bladeHVal,
        bladeThickX: 0.044 * S,
        inlayThickX: 0.058 * S,
        cheekThickX: 0.082 * S,
        bossThickX: 0.098 * S,
        rShaft: 0.022 * S,
        rGrip: 0.026 * S,
        rPommel: 0.046 * S,
        rRivet: 0.011 * S,
        rCore: 0.042 * S,
        gripLen: 0.24 * S,
        offhandY: -haftLenS * 0.22,
        spireBaseY: headYVal + bladeHVal * 0.34,
        spireLen: spireLenVal,
        tipY: headYVal + bladeHVal * 0.34 + spireLenVal,
        isDoubleBit: headStyle === 'double_bit' ? 1 : 0
    });

    const matCrystal = makeMat('mat_axe_crystal', 'glass_clear', {
        color: pal.crystal,
        roughness: 0.12,
        metalness: 0.18,
        hdrMetalness: 0.32,
        clearcoat: 0.85,
        clearcoatRoughness: 0.10,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 0.22 : 0.05,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.05,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 0.22,
        nightUseAccent: true
    });
    const matCrystalDeep = makeMat('mat_axe_crystal_deep', 'stone_mineral', {
        color: pal.crystalDeep,
        roughness: 0.18,
        metalness: 0.22,
        hdrMetalness: 0.36,
        clearcoat: 0.65,
        clearcoatRoughness: 0.14
    });
    const matTrim = makeMat('mat_axe_trim', 'metal_hardware', {
        color: pal.trim,
        roughness: 0.25,
        metalness: 0.56,
        hdrMetalness: 0.90
    });
    const matDark = makeMat('mat_axe_dark', 'metal_hardware', {
        color: pal.dark,
        roughness: 0.40,
        metalness: 0.50,
        hdrMetalness: 0.82
    });
    const matHaft = makeMat('mat_axe_haft', 'wood_natural', {
        color: pal.haft,
        roughness: 0.72,
        metalness: 0.04,
        microKind: 'wood'
    });
    const matGrip = makeMat('mat_axe_grip', 'secondary_trim', {
        color: pal.grip,
        roughness: 0.76,
        metalness: 0.03,
        microKind: 'leather'
    });
    const matTassel = makeMat('mat_axe_tassel', 'cloth_accent', {
        color: pal.tassel,
        roughness: 0.84,
        metalness: 0.02,
        microKind: 'cloth_fold'
    });
    const matGem = makeMat('mat_axe_gem', 'emissive_core', {
        color: glowHex,
        roughness: 0.08,
        metalness: 0.10,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.50 : 0.42,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.42,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.50,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.epic;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_axe_crystal) {
            matByName.mat_axe_crystal.color.set(p.crystal);
            setDayEmissive(matByName.mat_axe_crystal, g, 0.05);
            setNightEmissive(matByName.mat_axe_crystal, g, 0.22);
        }
        if (matByName.mat_axe_crystal_deep) matByName.mat_axe_crystal_deep.color.set(p.crystalDeep);
        if (matByName.mat_axe_trim) matByName.mat_axe_trim.color.set(p.trim);
        if (matByName.mat_axe_dark) matByName.mat_axe_dark.color.set(p.dark);
        if (matByName.mat_axe_haft) matByName.mat_axe_haft.color.set(p.haft);
        if (matByName.mat_axe_grip) matByName.mat_axe_grip.color.set(p.grip);
        if (matByName.mat_axe_tassel) matByName.mat_axe_tassel.color.set(p.tassel);
        if (matByName.mat_axe_gem) {
            matByName.mat_axe_gem.color.set(g);
            setDayEmissive(matByName.mat_axe_gem, g, 0.42);
            setNightEmissive(matByName.mat_axe_gem, g, 1.50);
        }
    });

    const haftGroup = markNamedPart(makeGroup('axe_haft_assembly'));
    animGroup.add(haftGroup);

    const shaftTopY = L.headY - 0.06 * S;
    const shaftGeo = makeLatheProfile([
        [0, L.haftBotY - 0.015 * S],
        [L.rShaft * 0.92, L.haftBotY - 0.015 * S],
        [L.rShaft * 1.02, L.offhandY - 0.08 * S],
        [L.rShaft * 0.94, L.offhandY],
        [L.rShaft * 1.04, L.offhandY + 0.09 * S],
        [L.rShaft * 0.96, -0.04 * S],
        [L.rShaft * 1.06, 0.14 * S],
        [L.rShaft * 1.18, shaftTopY - 0.06 * S],
        [L.rShaft * 1.34, shaftTopY],
        [0, shaftTopY]
    ], 14);
    haftGroup.add(markNamedPart(makeMesh('axe_haft_shaft', shaftGeo, matHaft)));
    shaftGeo.dispose();

    const gripRes = buildSculptedWeaponGrip({ grip: matGrip, metal: matTrim, gem: matGem }, {
        scale: S, length: L.gripLen, radius: L.rGrip, wrapStyle: 'leather_spiral', name: 'axe_primary_grip'
    });
    haftGroup.add(markNamedPart(gripRes.group));

    const offWrapGeo = wrapRibbonOnSurface(L.rShaft * 1.03, L.offhandY - 0.095 * S, L.offhandY + 0.095 * S, {
        turns: 5.5, samples: 44, thickness: 0.008 * S, width: 0.022 * S, embed: 0.002 * S, profile: 'strap'
    });
    haftGroup.add(markNamedPart(makeMesh('axe_offhand_wrap', offWrapGeo, matGrip)));
    offWrapGeo.dispose();

    const upperBandY = gripRes.topY + (shaftTopY - gripRes.topY) * 0.45;
    const upperBandGeo = makeLatheProfile([
        [0, upperBandY - 0.028 * S],
        [L.rShaft * 1.38, upperBandY - 0.024 * S],
        [L.rShaft * 1.52, upperBandY],
        [L.rShaft * 1.38, upperBandY + 0.024 * S],
        [0, upperBandY + 0.028 * S]
    ], 12);
    haftGroup.add(makeMesh('axe_shaft_collar_mid', upperBandGeo, matTrim));
    upperBandGeo.dispose();

    const pommelGeo = makeLatheProfile([
        [0, L.haftBotY - 0.098 * S],
        [L.rPommel * 0.46, L.haftBotY - 0.092 * S],
        [L.rPommel * 1.06, L.haftBotY - 0.056 * S],
        [L.rPommel * 1.12, L.haftBotY - 0.026 * S],
        [L.rShaft * 1.48, L.haftBotY + 0.008 * S],
        [L.rShaft * 1.24, L.haftBotY + 0.032 * S],
        [0, L.haftBotY + 0.032 * S]
    ], 12);
    haftGroup.add(markNamedPart(makeMesh('axe_pommel_cap', pommelGeo, matTrim)));
    pommelGeo.dispose();

    const pommelGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.024 * S, 0)), 0.14);
    const pommelGem = makeMesh('axe_pommel_crystal', pommelGemGeo, matCrystal);
    pommelGem.scale.set(1.0, 1.35, 1.0);
    pommelGem.position.set(0, L.haftBotY - 0.098 * S, 0);
    haftGroup.add(pommelGem);
    pommelGemGeo.dispose();

    const headGroup = markNamedPart(makeGroup('axe_head_assembly'));
    animGroup.add(headGroup);

    const lowerCollarY = L.headY - 0.115 * S;
    const lowerBossGeo = bakeConvexEdgeHighlight(makeRoundedBox(
        L.bossThickX, 0.112 * S, 0.128 * S, 0.016 * S, 2, 2.45
    ), 0.12);
    const lowerBoss = markNamedPart(makeMesh('axe_cheek_boss_lower', lowerBossGeo, matDark));
    lowerBoss.position.set(0, lowerCollarY, 0);
    headGroup.add(lowerBoss);
    lowerBossGeo.dispose();

    const throatFlangeGeo = makeLatheProfile([
        [0, lowerCollarY - 0.072 * S],
        [L.rShaft * 1.45, lowerCollarY - 0.068 * S],
        [L.rShaft * 2.15, lowerCollarY - 0.044 * S],
        [L.rShaft * 2.25, lowerCollarY - 0.022 * S],
        [0, lowerCollarY - 0.018 * S]
    ], 12);
    headGroup.add(makeMesh('axe_throat_flange', throatFlangeGeo, matTrim));
    throatFlangeGeo.dispose();

    const upperBridgeY = L.headY + 0.108 * S;
    const upperBridgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(
        L.cheekThickX, 0.074 * S, 0.132 * S, 0.014 * S, 2, 2.45
    ), 0.12);
    const upperBridge = markNamedPart(makeMesh('axe_cheek_bridge_upper', upperBridgeGeo, matTrim));
    upperBridge.position.set(0, upperBridgeY, 0);
    headGroup.add(upperBridge);
    upperBridgeGeo.dispose();

    const pillarGeo = bakeConvexEdgeHighlight(makeRoundedBox(
        L.cheekThickX * 0.92, 0.165 * S, 0.042 * S, 0.009 * S, 2, 2.45
    ), 0.12);
    for (const sz of [-1, 1]) {
        const pillar = makeMesh(`axe_aperture_pillar_${sz > 0 ? 'f' : 'b'}`, pillarGeo, matDark);
        pillar.position.set(0, L.headY - 0.004 * S, sz * 0.056 * S);
        headGroup.add(pillar);
    }
    pillarGeo.dispose();

    const frontSpan = L.isDoubleBit ? L.halfSpan : L.halfSpan * 1.14;
    const frontDrop = L.isDoubleBit ? L.bladeH * 0.52 : L.bladeH * 0.64;
    const frontRise = L.bladeH * 0.52;

    const frontBladePts = [
        [0.044 * S, -L.bladeH * 0.26],
        [frontSpan * 0.44, -frontDrop * 0.72],
        [frontSpan * 0.78, -frontDrop],
        [frontSpan * 0.96, -frontDrop * 0.48],
        [frontSpan, 0.01 * S],
        [frontSpan * 0.94, frontRise * 0.56],
        [frontSpan * 0.74, frontRise],
        [frontSpan * 0.42, frontRise * 0.68],
        [0.044 * S, L.bladeH * 0.28]
    ];
    const frontBladeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(frontBladePts, L.bladeThickX, 0.014 * S, {
        axis: 'x', cornerRadius: 0.012 * S, bevelSegments: 2
    }), 0.16);
    const frontBlade = markNamedPart(makeMesh('axe_crystal_blade_front', frontBladeGeo, matCrystal));
    frontBlade.position.set(0, L.headY, 0);
    headGroup.add(frontBlade);
    frontBladeGeo.dispose();

    const frontInlayPts = [
        [0.048 * S, -L.bladeH * 0.20],
        [frontSpan * 0.46, -frontDrop * 0.52],
        [frontSpan * 0.68, -frontDrop * 0.26],
        [frontSpan * 0.72, 0.01 * S],
        [frontSpan * 0.66, frontRise * 0.34],
        [frontSpan * 0.44, frontRise * 0.48],
        [0.048 * S, L.bladeH * 0.22]
    ];
    const frontInlayGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(frontInlayPts, L.inlayThickX, 0.008 * S, {
        axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 2
    }), 0.14);
    const frontInlay = makeMesh('axe_crystal_inlay_front', frontInlayGeo, matCrystalDeep);
    frontInlay.position.set(0, L.headY, 0);
    headGroup.add(frontInlay);
    frontInlayGeo.dispose();

    const frontClampPts = [
        [0.036 * S, -L.bladeH * 0.30],
        [frontSpan * 0.34, -L.bladeH * 0.36],
        [frontSpan * 0.44, -L.bladeH * 0.14],
        [frontSpan * 0.38, 0],
        [frontSpan * 0.44, L.bladeH * 0.16],
        [frontSpan * 0.32, L.bladeH * 0.36],
        [0.036 * S, L.bladeH * 0.30]
    ];
    const frontClampGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(frontClampPts, L.cheekThickX, 0.009 * S, {
        axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 2
    }), 0.14);
    const frontClamp = markNamedPart(makeMesh('axe_cheek_clamp_front', frontClampGeo, matTrim));
    frontClamp.position.set(0, L.headY, 0);
    headGroup.add(frontClamp);
    frontClampGeo.dispose();

    if (L.isDoubleBit) {
        const rearBladePts = frontBladePts.slice().reverse().map(([u, v]) => [-u, v]);
        const rearBladeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(rearBladePts, L.bladeThickX, 0.014 * S, {
            axis: 'x', cornerRadius: 0.012 * S, bevelSegments: 2
        }), 0.16);
        const rearBlade = markNamedPart(makeMesh('axe_crystal_blade_rear', rearBladeGeo, matCrystal));
        rearBlade.position.set(0, L.headY, 0);
        headGroup.add(rearBlade);
        rearBladeGeo.dispose();

        const rearInlayPts = frontInlayPts.slice().reverse().map(([u, v]) => [-u, v]);
        const rearInlayGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(rearInlayPts, L.inlayThickX, 0.008 * S, {
            axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 2
        }), 0.14);
        const rearInlay = makeMesh('axe_crystal_inlay_rear', rearInlayGeo, matCrystalDeep);
        rearInlay.position.set(0, L.headY, 0);
        headGroup.add(rearInlay);
        rearInlayGeo.dispose();

        const rearClampPts = frontClampPts.slice().reverse().map(([u, v]) => [-u, v]);
        const rearClampGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(rearClampPts, L.cheekThickX, 0.009 * S, {
            axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 2
        }), 0.14);
        const rearClamp = markNamedPart(makeMesh('axe_cheek_clamp_rear', rearClampGeo, matTrim));
        rearClamp.position.set(0, L.headY, 0);
        headGroup.add(rearClamp);
        rearClampGeo.dispose();
    } else {
        const pickSpan = L.halfSpan * 0.92;
        const pickPts = [
            [-0.042 * S, L.bladeH * 0.24],
            [-pickSpan * 0.56, L.bladeH * 0.20],
            [-pickSpan, -L.bladeH * 0.06],
            [-pickSpan * 0.62, -L.bladeH * 0.08],
            [-0.042 * S, -L.bladeH * 0.18]
        ];
        const pickGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(pickPts, L.bladeThickX * 0.92, 0.011 * S, {
            axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 2
        }), 0.16);
        const pickMesh = markNamedPart(makeMesh('axe_crystal_warpick', pickGeo, matCrystal));
        pickMesh.position.set(0, L.headY, 0);
        headGroup.add(pickMesh);
        pickGeo.dispose();

        const pickSocketGeo = bakeConvexEdgeHighlight(makeRoundedBox(
            L.cheekThickX * 1.02, 0.135 * S, 0.095 * S, 0.014 * S, 2, 2.45
        ), 0.13);
        const pickSocket = markNamedPart(makeMesh('axe_warpick_socket', pickSocketGeo, matTrim));
        pickSocket.position.set(0, L.headY + 0.015 * S, -0.072 * S);
        headGroup.add(pickSocket);
        pickSocketGeo.dispose();
    }

    const shardGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.ConeGeometry(0.022 * S, 0.105 * S, 5)), 0.15);
    const shardSpecs = [
        { name: 'axe_shard_top_f', pos: [0, L.headY + 0.135 * S, 0.062 * S], rot: [0.46, 0, 0], sc: 1.0 },
        { name: 'axe_shard_top_b', pos: [0, L.headY + 0.135 * S, -0.062 * S], rot: [-0.46, 0, 0], sc: L.isDoubleBit ? 1.0 : 0.82 },
        { name: 'axe_shard_bot_f', pos: [0, L.headY - 0.118 * S, 0.068 * S], rot: [2.52, 0, 0], sc: 0.88 },
        { name: 'axe_shard_bot_b', pos: [0, L.headY - 0.118 * S, -0.068 * S], rot: [-2.52, 0, 0], sc: L.isDoubleBit ? 0.88 : 0.72 }
    ];
    for (const sh of shardSpecs) {
        const shard = makeMesh(sh.name, shardGeo, matCrystal);
        shard.position.set(sh.pos[0], sh.pos[1], sh.pos[2]);
        shard.rotation.set(sh.rot[0], sh.rot[1], sh.rot[2]);
        shard.scale.setScalar(sh.sc);
        headGroup.add(shard);
    }
    shardGeo.dispose();

    const spireCollarGeo = makeLatheProfile([
        [0, L.spireBaseY - 0.018 * S],
        [0.044 * S, L.spireBaseY - 0.014 * S],
        [0.052 * S, L.spireBaseY + 0.008 * S],
        [0.036 * S, L.spireBaseY + 0.024 * S],
        [0, L.spireBaseY + 0.024 * S]
    ], 10);
    headGroup.add(makeMesh('axe_spire_collar', spireCollarGeo, matTrim));
    spireCollarGeo.dispose();

    const spireGeo = bakeConvexEdgeHighlight(makeDiamondBlade(
        L.spireLen, 0.066 * S, 0.078 * S, 0.042 * S, 0.34
    ), 0.16);
    const spireMesh = markNamedPart(makeMesh('axe_crystal_spire', spireGeo, matCrystal));
    spireMesh.position.set(0, L.spireBaseY + 0.012 * S, 0);
    headGroup.add(spireMesh);
    spireGeo.dispose();

    const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
    const rivetZPositions = L.isDoubleBit ? [-0.095 * S, 0.095 * S] : [-0.078 * S, 0.095 * S];
    for (const sx of [-1, 1]) {
        for (const [zi, rz] of rivetZPositions.entries()) {
            for (const [yi, ry] of [L.headY + 0.062 * S, L.headY - 0.062 * S].entries()) {
                const riv = makeMesh(`axe_cheek_rivet_${sx > 0 ? 'l' : 'r'}_${zi}_${yi}`, rivetGeo, matDark);
                riv.position.set(sx * (L.cheekThickX * 0.50), ry, rz);
                headGroup.add(riv);
            }
        }
    }
    rivetGeo.dispose();

    const crestMat = makeCanvasDecal('mat_axe_runic_crest', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.dark;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.trim;
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(12, 12, w - 24, h - 24);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 8;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.14);
        ctx2d.lineTo(w * 0.78, h * 0.50);
        ctx2d.lineTo(w * 0.5, h * 0.86);
        ctx2d.lineTo(w * 0.22, h * 0.50);
        ctx2d.closePath();
        ctx2d.stroke();
        ctx2d.fillStyle = glowHex;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.28);
        ctx2d.lineTo(w * 0.64, h * 0.50);
        ctx2d.lineTo(w * 0.5, h * 0.72);
        ctx2d.lineTo(w * 0.36, h * 0.50);
        ctx2d.closePath();
        ctx2d.fill();
    }, {
        width: 256, height: 256, roughness: 0.24, metalness: 0.32,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.85, nightUseAccent: true
    });
    mountSurfaceDecal('axe_boss_crest_l', lowerBoss, crestMat, [0.072 * S, 0.072 * S], { face: '+x', surfaceOffset: 0.0045 * S, parent: headGroup });
    mountSurfaceDecal('axe_boss_crest_r', lowerBoss, crestMat, [0.072 * S, 0.072 * S], { face: '-x', surfaceOffset: 0.0045 * S, parent: headGroup });

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.headY - 0.004 * S, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 18, spinAxis: 'y', bobAmpMeters: 0.004 * S, bobHz: 1.2 }
    }));
    const coreGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rCore, 0)), 0.18);
    const coreGemMesh = makeMesh('axe_energy_core_gem', coreGemGeo, matGem, false);
    coreGemMesh.scale.set(0.88, 1.32, 0.88);
    corePivot.add(coreGemMesh);
    coreGemGeo.dispose();

    const ringPivot = markNamedPart(mountPivotAtLocal('ring_1_pivot', animGroup, [0, L.headY - 0.004 * S, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['x'],
        idleMotion: { spinRpm: 14, spinAxis: 'x', bobAmpMeters: 0, bobHz: 0 }
    }));
    const haloRingGeo = new THREE.TorusGeometry(L.rCore * 1.38, 0.006 * S, 6, 18);
    const haloRingMesh = makeMesh('axe_core_orbit_ring', haloRingGeo, matTrim, false);
    haloRingMesh.rotation.y = Math.PI * 0.5;
    ringPivot.add(haloRingMesh);
    haloRingGeo.dispose();

    if (roleProfile.enableTasselOrPlume) {
        const ringGeo = new THREE.TorusGeometry(0.022 * S, 0.006 * S, 6, 12);
        const pommelRing = makeMesh('axe_pommel_ring', ringGeo, matTrim);
        pommelRing.position.set(0, L.haftBotY - 0.124 * S, 0);
        haftGroup.add(pommelRing);
        ringGeo.dispose();

        const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [0, L.haftBotY - 0.130 * S, 0], {
            role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'],
            limitsDeg: { x: [-45, 45], z: [-45, 45] }
        }));
        const tassel = makeSkinnedTube('axe_pommel_tassel', [
            [0, 0, 0], [0.008 * S, -0.068 * S, -0.010 * S], [0.015 * S, -0.142 * S, -0.016 * S]
        ], [0.016 * S, 0.024 * S, 0.008 * S], matTassel, {
            boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'ribbon', aspect: 0.24
        });
        for (const b of tassel.bones) {
            registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-35, 35], z: [-35, 35] } });
        }
    }

    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('grip_offhand', animGroup, [0, L.offhandY, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('tip_fx', animGroup, [0, L.tipY, 0], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });

    addAutoCollider(haftGroup, { name: 'col_axe_haft', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'equipment' });
    addAutoCollider(headGroup, { name: 'col_axe_head', type: 'box', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'locked',
        rigMetrics: {}
    });
}