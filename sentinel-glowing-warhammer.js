// Asset: sentinel_glowing_warhammer | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Chunky vinyl-chibi Sentinel two-handed warhammer with open glowing energy-core chamber,
// rotating gimbal containment ring, configurable breaker head, and skinned pommel tassel.

export const meta = {
    id: 'sentinel_glowing_warhammer',
    name: 'Sentinel Glowing Warhammer',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.72, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_melee', 'two_handed_optional', 'energy_core'],
    sceneTags: ['weapon', 'warhammer', 'hammer', 'sentinel', 'paladin', 'glowing', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'legendary', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        shaftLength: { type: 'number', group: 'proportion', default: 0.72, min: 0.54, max: 0.90, step: 0.06 },
        headStyle: { type: 'select', group: 'structure', default: 'sentinel_bastion', options: ['twin_maul', 'war_pick', 'sentinel_bastion'] },
        hasPommelTassel: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.20, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Sentinel Bastion Maul',
            values: { rarity: 'legendary', accentColor: '', shaftLength: 0.72, headStyle: 'sentinel_bastion', hasPommelTassel: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Vanguard War Hammer',
            values: { rarity: 'rare', accentColor: '', shaftLength: 0.54, headStyle: 'twin_maul', hasPommelTassel: false, nightMode: false, scale: 0.88 }
        },
        grand_max: {
            label: 'Titan Relic Greatmaul',
            values: { rarity: 'legendary', accentColor: '', shaftLength: 0.90, headStyle: 'sentinel_bastion', hasPommelTassel: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Aether Night Sentinel',
            values: { rarity: 'epic', accentColor: '#00E5FF', shaftLength: 0.78, headStyle: 'sentinel_bastion', hasPommelTassel: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Siege Breaker Pick',
            values: { rarity: 'epic', accentColor: '#FF9E2C', shaftLength: 0.66, headStyle: 'war_pick', hasPommelTassel: false, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['golden_aegis_greatsword', 'aegis_kite_shield', 'sentinel_paladin_knight', 'golden_aegis_wings'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal,
        inferEquipmentRoleProfile, buildSculptedWeaponGrip,
        makeBeveledExtrude, makeRoundedBox, makeLatheProfile, makeRecessedPanel,
        makeFaceted, makeSkinnedTube, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerJoint, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'legendary');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const shaftLength = clamp(options.shaftLength, 0.54, 0.90, 0.72);
    const headStyle = pick(options.headStyle, ['twin_maul', 'war_pick', 'sentinel_bastion'], 'sentinel_bastion');
    const hasPommelTassel = options.hasPommelTassel !== undefined ? Boolean(options.hasPommelTassel) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.20, 1.0);

    setAppliedOptions({ rarity, accentColor, shaftLength, headStyle, hasPommelTassel, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity });

    const PALETTES = {
        rare: { armor: '#C2CEDB', trim: '#8A96A6', core: '#2E3440', grip: '#4A3222', wood: '#6E4726', tassel: '#2F6FD6', glow: '#38B6FF' },
        epic: { armor: '#B6C2D6', trim: '#75629E', core: '#232732', grip: '#3A2838', wood: '#5A3A28', tassel: '#A371F7', glow: '#B76CFF' },
        legendary: { armor: '#D8E2EC', trim: '#D4A24C', core: '#2A303A', grip: '#5A3A22', wood: '#6E4726', tassel: '#C93B4B', glow: '#00E5FF' }
    };
    const pal = PALETTES[rarity] || PALETTES.legendary;
    const glowHex = resolveHex(accentColor, pal.glow);

    const isBastion = headStyle === 'sentinel_bastion';
    const isPick = headStyle === 'war_pick';

    const L = strictLayout({
        S,
        gripLen: 0.24 * S,
        rGrip: 0.025 * S,
        rHaft: 0.023 * S,
        lowerHaftLen: 0.24 * S,
        upperHaftLen: shaftLength * S,
        headThickX: (isBastion ? 0.195 : 0.175) * S,
        headHalfH: (isBastion ? 0.145 : 0.128) * S,
        chamberHalfZ: 0.068 * S,
        chamberHalfH: 0.068 * S,
        bridgeH: 0.056 * S,
        frontBlockLen: (isBastion ? 0.155 : 0.135) * S,
        rearBlockLen: (isPick ? 0.175 : (isBastion ? 0.145 : 0.130)) * S,
        rGem: 0.044 * S,
        rRing: 0.054 * S,
        rRivet: 0.012 * S
    });

    const matArmor = makeMat('mat_wpn_armor', 'primary_surface', {
        color: pal.armor, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, weathering: roleProfile.weatheringPreset
    });
    const matTrim = makeMat('mat_wpn_trim', 'metal_hardware', {
        color: pal.trim, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.86
    });
    const matCore = makeMat('mat_wpn_core', 'metal_hardware', {
        color: pal.core, roughness: 0.42, metalness: 0.50, hdrMetalness: 0.80
    });
    const matGrip = makeMat('mat_wpn_grip', 'secondary_trim', {
        color: pal.grip, roughness: 0.74, metalness: 0.04, microKind: 'leather'
    });
    const matWood = makeMat('mat_wpn_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.72, metalness: 0.04, microKind: 'wood'
    });
    const matTassel = makeMat('mat_wpn_tassel', 'cloth_accent', {
        color: pal.tassel, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matGlow = makeMat('mat_wpn_glow', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.14,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.45,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.45,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.legendary;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_wpn_armor) matByName.mat_wpn_armor.color.set(p.armor);
        if (matByName.mat_wpn_trim) matByName.mat_wpn_trim.color.set(p.trim);
        if (matByName.mat_wpn_core) matByName.mat_wpn_core.color.set(p.core);
        if (matByName.mat_wpn_grip) matByName.mat_wpn_grip.color.set(p.grip);
        if (matByName.mat_wpn_wood) matByName.mat_wpn_wood.color.set(p.wood);
        if (matByName.mat_wpn_tassel) matByName.mat_wpn_tassel.color.set(p.tassel);
        if (matByName.mat_wpn_glow) {
            matByName.mat_wpn_glow.color.set(g);
            setDayEmissive(matByName.mat_wpn_glow, g, 0.45);
            setNightEmissive(matByName.mat_wpn_glow, g, 1.55);
        }
    });

    // 1. Primary sculpted grip strictly centered at [0, 0, 0]
    const gripRes = buildSculptedWeaponGrip({ grip: matGrip, metal: matTrim, gem: matGlow }, {
        scale: S, length: L.gripLen, radius: L.rGrip, wrapStyle: 'leather_spiral'
    });
    animGroup.add(markNamedPart(gripRes.group));

    // 2. Lower two-handed extension haft & heavy counterweight pommel
    const lowerTopY = gripRes.pommelBottomY + 0.018 * S;
    const lowerBotY = lowerTopY - L.lowerHaftLen;
    const lowerHaftGeo = makeLatheProfile([
        [0, lowerBotY], [L.rHaft * 1.18, lowerBotY],
        [L.rHaft * 1.05, lowerBotY + 0.03 * S], [L.rHaft * 0.94, lowerTopY - 0.03 * S],
        [L.rHaft * 1.12, lowerTopY], [0, lowerTopY]
    ], 12);
    animGroup.add(markNamedPart(makeMesh('weapon_lower_haft', lowerHaftGeo, matWood)));
    lowerHaftGeo.dispose();

    const pommelTopY = lowerBotY + 0.016 * S;
    const pommelEndY = lowerBotY - 0.072 * S;
    const pommelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, pommelEndY], [0.022 * S, pommelEndY + 0.008 * S],
        [0.044 * S, pommelEndY + 0.032 * S], [0.046 * S, pommelEndY + 0.056 * S],
        [0.032 * S, pommelTopY], [0, pommelTopY]
    ], 8), 0.12);
    animGroup.add(markNamedPart(makeMesh('weapon_pommel_counterweight', pommelGeo, matTrim)));
    pommelGeo.dispose();

    const offhandBandGeo = makeLatheProfile([
        [0, lowerBotY + 0.04 * S], [L.rHaft * 1.24, lowerBotY + 0.04 * S],
        [L.rHaft * 1.28, lowerBotY + 0.058 * S], [L.rHaft * 1.24, lowerBotY + 0.076 * S],
        [0, lowerBotY + 0.076 * S]
    ], 10);
    animGroup.add(makeMesh('weapon_offhand_ferrule', offhandBandGeo, matCore));
    offhandBandGeo.dispose();

    // 3. Upper reinforced haft & Sentinel neck collar
    const upperBotY = gripRes.topY - 0.018 * S;
    const headY = upperBotY + L.upperHaftLen;
    const lowerBridgeBotY = headY - L.chamberHalfH - L.bridgeH;
    const upperShaftTopY = lowerBridgeBotY + 0.026 * S;

    const upperHaftGeo = makeLatheProfile([
        [0, upperBotY], [L.rHaft * 1.15, upperBotY],
        [L.rHaft * 1.02, upperBotY + 0.06 * S], [L.rHaft * 1.14, upperShaftTopY - 0.09 * S],
        [L.rHaft * 1.48, upperShaftTopY], [0, upperShaftTopY]
    ], 12);
    animGroup.add(markNamedPart(makeMesh('weapon_upper_haft', upperHaftGeo, matCore)));
    upperHaftGeo.dispose();

    const midCollarY = upperBotY + (upperShaftTopY - upperBotY) * 0.44;
    const midCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, midCollarY - 0.028 * S], [L.rHaft * 1.38, midCollarY - 0.022 * S],
        [L.rHaft * 1.52, midCollarY], [L.rHaft * 1.38, midCollarY + 0.022 * S],
        [0, midCollarY + 0.028 * S]
    ], 8), 0.10);
    animGroup.add(makeMesh('weapon_haft_collar_mid', midCollarGeo, matTrim));
    midCollarGeo.dispose();

    const neckCollarY = lowerBridgeBotY - 0.026 * S;
    const neckCollarW = L.headThickX * 0.64;
    const neckCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(neckCollarW, 0.092 * S, 0.135 * S, 0.016 * S, 2, 2.5, 1.18), 0.12);
    const neckCollar = markNamedPart(makeMesh('weapon_neck_collar', neckCollarGeo, matTrim));
    neckCollar.position.set(0, neckCollarY, 0);
    animGroup.add(neckCollar);
    neckCollarGeo.dispose();

    // Circular Sentinel crest decals on both +X and -X neck collar medallions
    const crestMat = makeCanvasDecal('mat_wpn_sentinel_crest', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        const cx = w * 0.5;
        const cy = h * 0.5;
        ctx2d.fillStyle = pal.core;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.46, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.strokeStyle = pal.trim;
        ctx2d.lineWidth = 14;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.41, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.fillStyle = glowHex;
        ctx2d.beginPath();
        ctx2d.moveTo(cx, h * 0.16);
        ctx2d.lineTo(w * 0.72, cy);
        ctx2d.lineTo(cx, h * 0.84);
        ctx2d.lineTo(w * 0.28, cy);
        ctx2d.closePath();
        ctx2d.fill();
        ctx2d.fillStyle = '#FFFFFF';
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.08, 0, Math.PI * 2);
        ctx2d.fill();
    }, { width: 256, height: 256, roughness: 0.24, metalness: 0.30, clipCircle: true });
    mountSurfaceDecal('weapon_crest_l', neckCollar, crestMat, [0.068 * S, 0.068 * S], { face: '+x', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup });
    mountSurfaceDecal('weapon_crest_r', neckCollar, crestMat, [0.068 * S, 0.068 * S], { face: '-x', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup });

    // 4. Open-Chamber Hammer Frame (Lower Bridge + Upper Arch around central glowing core)
    const bridgeZSpan = L.chamberHalfZ * 2.0 + 0.092 * S;
    const lowerBridgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.headThickX * 0.88, L.bridgeH, bridgeZSpan, 0.014 * S, 2, 2.5), 0.12);
    const lowerBridge = markNamedPart(makeMesh('weapon_head_lower_bridge', lowerBridgeGeo, matCore));
    lowerBridge.position.set(0, headY - L.chamberHalfH - L.bridgeH * 0.5 + 0.004 * S, 0);
    animGroup.add(lowerBridge);
    lowerBridgeGeo.dispose();

    const upperBridgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.headThickX * 0.88, L.bridgeH, bridgeZSpan, 0.014 * S, 2, 2.5), 0.12);
    const upperBridge = markNamedPart(makeMesh('weapon_head_upper_bridge', upperBridgeGeo, matCore));
    upperBridge.position.set(0, headY + L.chamberHalfH + L.bridgeH * 0.5 - 0.004 * S, 0);
    animGroup.add(upperBridge);
    upperBridgeGeo.dispose();

    // Gilded upper & lower clamp straps wrapping the chamber frame
    for (const sy of [-1, 1]) {
        const bandGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.headThickX * 0.96, 0.026 * S, bridgeZSpan * 0.72, 0.008 * S, 2, 2.4), 0.12);
        const band = makeMesh(`weapon_chamber_strap_${sy > 0 ? 'top' : 'bot'}`, bandGeo, matTrim);
        band.position.set(0, headY + sy * (L.chamberHalfH + L.bridgeH * 0.56), 0);
        animGroup.add(band);
        bandGeo.dispose();
    }

    // 5. Heavy Forward (+Z) Striking Anvil Block & Recessed Strike Plate
    const frontZ0 = L.chamberHalfZ - 0.008 * S;
    const frontZ1 = frontZ0 + L.frontBlockLen;
    const frontH0 = L.headHalfH * 0.88;
    const frontH1 = L.headHalfH * 1.06;
    const frontBlockGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [frontZ0, -frontH0], [frontZ1, -frontH1],
        [frontZ1 + 0.016 * S, -frontH1 * 0.72], [frontZ1 + 0.016 * S, frontH1 * 0.72],
        [frontZ1, frontH1], [frontZ0, frontH0]
    ], L.headThickX, 0.014 * S, { axis: 'x', cornerRadius: 0.012 * S, bevelSegments: 2 }), 0.15);
    const frontBlock = markNamedPart(makeMesh('weapon_front_anvil', frontBlockGeo, matArmor));
    frontBlock.position.set(0, headY, 0);
    animGroup.add(frontBlock);
    frontBlockGeo.dispose();

    const plateD = 0.030 * S;
    const strikePlateGeo = bakeConvexEdgeHighlight(makeRecessedPanel(
        L.headThickX * 0.84, frontH1 * 1.56, plateD, 0.018 * S, 0.010 * S, 0.004 * S, { face: '+z' }
    ), 0.14);
    const strikePlate = markNamedPart(makeMesh('weapon_front_strike_plate', strikePlateGeo, matTrim));
    strikePlate.position.set(0, headY, frontZ1 + 0.016 * S + plateD * 0.5 - 0.008 * S);
    animGroup.add(strikePlate);
    strikePlateGeo.dispose();

    // Glowing impact glyph inlay centered inside the recessed front strike plate
    const frontRuneGeo = makeRoundedBox(L.headThickX * 0.34, frontH1 * 0.56, 0.012 * S, 0.004 * S, 2, 2.3);
    const frontRune = makeMesh('weapon_front_rune_core', frontRuneGeo, matGlow, false);
    frontRune.position.set(0, headY, frontZ1 + 0.016 * S + plateD - 0.012 * S);
    animGroup.add(frontRune);
    frontRuneGeo.dispose();

    // 6. Rear (-Z) Head Variant (twin_maul | war_pick | sentinel_bastion)
    const rearZ0 = -L.chamberHalfZ + 0.008 * S;
    const rearZ1 = rearZ0 - L.rearBlockLen;
    if (isPick) {
        const pickGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
            [rearZ0, -frontH0 * 0.90], [rearZ0 - L.rearBlockLen * 0.38, -frontH0 * 0.52],
            [rearZ1 - 0.024 * S, -0.026 * S], [rearZ1 - 0.016 * S, 0.018 * S],
            [rearZ0 - L.rearBlockLen * 0.45, frontH0 * 0.72], [rearZ0, frontH0 * 0.92]
        ], L.headThickX * 0.62, 0.014 * S, { axis: 'x', cornerRadius: 0.010 * S, bevelSegments: 2 }), 0.16);
        const pickMesh = markNamedPart(makeMesh('weapon_rear_war_pick', pickGeo, matArmor));
        pickMesh.position.set(0, headY, 0);
        animGroup.add(pickMesh);
        pickGeo.dispose();

        const pickRidgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.headThickX * 0.78, frontH0 * 1.48, 0.056 * S, 0.012 * S, 2, 2.4), 0.12);
        const pickRidge = makeMesh('weapon_rear_pick_collar', pickRidgeGeo, matTrim);
        pickRidge.position.set(0, headY, rearZ0 - 0.022 * S);
        animGroup.add(pickRidge);
        pickRidgeGeo.dispose();
    } else {
        const rearH1 = isBastion ? frontH1 * 0.98 : frontH1 * 0.94;
        const rearBlockGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
            [rearZ0, -frontH0], [rearZ1, -rearH1],
            [rearZ1 - 0.014 * S, -rearH1 * 0.70], [rearZ1 - 0.014 * S, rearH1 * 0.70],
            [rearZ1, rearH1], [rearZ0, frontH0]
        ], L.headThickX * (isBastion ? 0.96 : 0.92), 0.014 * S, { axis: 'x', cornerRadius: 0.012 * S, bevelSegments: 2 }), 0.15);
        const rearBlock = markNamedPart(makeMesh('weapon_rear_anvil', rearBlockGeo, matArmor));
        rearBlock.position.set(0, headY, 0);
        animGroup.add(rearBlock);
        rearBlockGeo.dispose();

        const rearPlateGeo = bakeConvexEdgeHighlight(makeRecessedPanel(
            L.headThickX * 0.78, rearH1 * 1.48, plateD, 0.016 * S, 0.010 * S, 0.004 * S, { face: '-z' }
        ), 0.14);
        const rearPlate = markNamedPart(makeMesh('weapon_rear_strike_plate', rearPlateGeo, matTrim));
        rearPlate.position.set(0, headY, rearZ1 - 0.014 * S - plateD * 0.5 + 0.008 * S);
        animGroup.add(rearPlate);
        rearPlateGeo.dispose();
    }

    // 7. Recessed Cheek Armor Bays, Glowing Rune Channels & Oversized Rivets (+X / -X)
    const cheekD = 0.030 * S;
    const cheekCenterZ = frontZ0 + L.frontBlockLen * 0.48;
    const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
    for (const sx of [-1, 1]) {
        const sideTag = sx > 0 ? 'l' : 'r';
        const cheekGeo = bakeConvexEdgeHighlight(makeRecessedPanel(
            cheekD, frontH0 * 1.38, L.frontBlockLen * 0.72, 0.014 * S, 0.010 * S, 0.004 * S, { face: sx > 0 ? '+x' : '-x' }
        ), 0.12);
        const cheek = makeMesh(`weapon_cheek_bay_${sideTag}`, cheekGeo, matTrim);
        cheek.position.set(sx * (L.headThickX * 0.5 + cheekD * 0.5 - 0.008 * S), headY, cheekCenterZ);
        animGroup.add(cheek);
        cheekGeo.dispose();

        const runeBarGeo = makeRoundedBox(0.012 * S, frontH0 * 0.76, 0.022 * S, 0.004 * S, 2, 2.3);
        const runeBar = makeMesh(`weapon_cheek_rune_${sideTag}`, runeBarGeo, matGlow, false);
        runeBar.position.set(sx * (L.headThickX * 0.5 + cheekD - 0.012 * S), headY, cheekCenterZ);
        animGroup.add(runeBar);
        runeBarGeo.dispose();

        for (const sy of [-1, 1]) {
            const rivF = makeMesh(`weapon_rivet_f_${sideTag}_${sy > 0 ? 't' : 'b'}`, rivetGeo, matArmor);
            rivF.position.set(sx * (L.headThickX * 0.5 + 0.006 * S), headY + sy * (frontH0 * 0.62), frontZ1 - 0.016 * S);
            animGroup.add(rivF);
            if (!isPick) {
                const rivB = makeMesh(`weapon_rivet_b_${sideTag}_${sy > 0 ? 't' : 'b'}`, rivetGeo, matArmor);
                rivB.position.set(sx * (L.headThickX * 0.48 + 0.006 * S), headY + sy * (frontH0 * 0.60), rearZ1 + 0.018 * S);
                animGroup.add(rivB);
            }
        }
    }
    rivetGeo.dispose();

    // 8. Sentinel Bastion Sculpted Shoulder Wings (Structure variant detail)
    if (isBastion) {
        for (const sz of [-1, 1]) {
            const wingGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
                [0, 0], [sz * 0.088 * S, 0.036 * S], [sz * 0.064 * S, 0.094 * S], [0, 0.068 * S]
            ], L.headThickX * 0.56, 0.010 * S, { axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 2 }), 0.14);
            const wing = makeMesh(`weapon_bastion_wing_${sz > 0 ? 'f' : 'b'}`, wingGeo, matTrim);
            wing.position.set(0, headY - L.chamberHalfH - L.bridgeH - 0.022 * S, sz * (L.chamberHalfZ * 0.72));
            animGroup.add(wing);
            wingGeo.dispose();
        }
    }

    // 9. Top Sentinel Crown Pedestal & Apex Finial Spire (+Y)
    const crownBaseY = headY + L.chamberHalfH + L.bridgeH - 0.012 * S;
    const crownPedGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.086 * S, 0], [0.086 * S, 0], [0.056 * S, 0.054 * S], [-0.056 * S, 0.054 * S]
    ], L.headThickX * 0.64, 0.010 * S, { axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 2 }), 0.14);
    const crownPed = markNamedPart(makeMesh('weapon_crown_pedestal', crownPedGeo, matTrim));
    crownPed.position.set(0, crownBaseY, 0);
    animGroup.add(crownPed);
    crownPedGeo.dispose();

    const spireBaseY = crownBaseY + 0.044 * S;
    const spireH = (isBastion ? 0.135 : 0.095) * S;
    const spireGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [0.038 * S, 0.008 * S], [0.026 * S, spireH * 0.35],
        [0.014 * S, spireH * 0.76], [0, spireH]
    ], 6), 0.15);
    const spire = markNamedPart(makeMesh('weapon_crown_spire', spireGeo, matArmor));
    spire.position.set(0, spireBaseY, 0);
    animGroup.add(spire);
    spireGeo.dispose();

    const tipTopY = spireBaseY + spireH;

    // 10. Open-Chamber Glowing Energy Core (core_pivot) & Containment Ring (ring_1_pivot)
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, headY, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 22, spinAxis: 'y', bobAmpMeters: 0.006 * S, bobHz: 1.2 }
    }));
    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rGem, 0)), 0.16);
    const gemMesh = makeMesh('weapon_core_gem', gemGeo, matGlow, false);
    gemMesh.userData.allowFloat = true;
    corePivot.add(gemMesh);
    gemGeo.dispose();

    const ringPivot = markNamedPart(mountPivotAtLocal('ring_1_pivot', animGroup, [0, headY, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['x', 'y'],
        idleMotion: { spinRpm: -16, spinAxis: 'x', bobAmpMeters: 0, bobHz: 0 }
    }));
    const ringGeo = new THREE.TorusGeometry(L.rRing, 0.009 * S, 8, 18);
    const ringMesh = makeMesh('weapon_core_ring', ringGeo, matTrim);
    ringMesh.userData.allowFloat = true;
    ringPivot.add(ringMesh);
    ringGeo.dispose();

    // 11. Optional Skinned Pommel Sentinel Tassel (<= 0.16 m)
    if (hasPommelTassel) {
        const ringPommelGeo = new THREE.TorusGeometry(0.022 * S, 0.006 * S, 6, 12);
        const pommelRing = makeMesh('weapon_pommel_ring', ringPommelGeo, matTrim);
        pommelRing.position.set(0, pommelEndY - 0.012 * S, 0);
        animGroup.add(pommelRing);
        ringPommelGeo.dispose();

        const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [0, pommelEndY - 0.018 * S, 0], {
            role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-45, 45], z: [-45, 45] }
        }));
        const tassel = makeSkinnedTube('weapon_tassel', [
            [0, 0, 0], [0.008 * S, -0.068 * S, -0.010 * S], [0.014 * S, -0.140 * S, -0.016 * S]
        ], [0.016 * S, 0.026 * S, 0.010 * S], matTassel, {
            boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'ribbon', aspect: 0.22
        });
        for (const b of tassel.bones) {
            registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-35, 35], z: [-35, 35] } });
        }
    }

    // 12. Sockets & Analytical Physics Colliders
    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('grip_offhand', animGroup, [0, lowerBotY + 0.10 * S, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('tip_fx', animGroup, [0, tipTopY, 0], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail', 'vfx_impact'] });

    addAutoCollider([lowerBridge, upperBridge, frontBlock, crownPed, spire], {
        name: 'col_warhammer_head', type: 'box', parentNode: animGroup, layer: 'equipment'
    });
    addAutoCollider([gripRes.group, neckCollar], {
        name: 'col_warhammer_haft', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'equipment'
    });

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