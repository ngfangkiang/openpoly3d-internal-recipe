// Asset: crystal_hand_axe | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Archetype: handheld_weapon | Rig: handheld_showcase | Pivot: grip-center (locked)
// 5-Layer Chunky Crystal Hand Axe: Forged Core, Faceted Crystal Blade, Sculpted Cheek Plates, Spiral Grip, Core Gem & Skinned Tassel

export const meta = {
    id: 'crystal_hand_axe',
    name: 'Crystal Hand Axe',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.45, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_melee', 'one_handed', 'energy_core'],
    sceneTags: ['weapon', 'axe', 'hand_axe', 'crystal', 'fantasy', 'dwarf_veteran', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        crystalType: { type: 'select', group: 'style', default: 'azure_quartz', options: ['azure_quartz', 'amethyst_geode', 'amber_citrine'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        haftLength: { type: 'number', group: 'proportion', default: 0.56, min: 0.44, max: 0.72, step: 0.04 },
        bladeWidth: { type: 'number', group: 'proportion', default: 0.26, min: 0.20, max: 0.34, step: 0.02 },
        backSpikeStyle: { type: 'select', group: 'structure', default: 'crystal_pick', options: ['hammer_poll', 'crystal_pick', 'twin_shards'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Azure Quartz Hatchet', values: { crystalType: 'azure_quartz', accentColor: '', haftLength: 0.56, bladeWidth: 0.26, backSpikeStyle: 'crystal_pick', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Citrine Forge Hammer-Axe', values: { crystalType: 'amber_citrine', accentColor: '', haftLength: 0.44, bladeWidth: 0.20, backSpikeStyle: 'hammer_poll', nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Amethyst Geode Cleaver', values: { crystalType: 'amethyst_geode', accentColor: '', haftLength: 0.72, bladeWidth: 0.34, backSpikeStyle: 'twin_shards', nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Luminous Frost Axe', values: { crystalType: 'azure_quartz', accentColor: '#00E5FF', haftLength: 0.58, bladeWidth: 0.28, backSpikeStyle: 'crystal_pick', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Shard-Spire Battle Hatchet', values: { crystalType: 'amethyst_geode', accentColor: '#FF3B6B', haftLength: 0.52, bladeWidth: 0.32, backSpikeStyle: 'twin_shards', nightMode: false, scale: 1.04 } }
    },
    relatedAssets: ['crystal_kite_shield', 'crystal_warhammer', 'crystal_mage_staff', 'arcane_treasure_chest'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal,
        inferEquipmentRoleProfile, buildSculptedWeaponGrip,
        makeBeveledExtrude, makeRoundedBox, makeLatheProfile, makeTaperedTube,
        makeFaceted, makeSkinnedTube, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket,
        addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const crystalType = pick(options.crystalType, ['azure_quartz', 'amethyst_geode', 'amber_citrine'], 'azure_quartz');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const haftLength = clamp(options.haftLength, 0.44, 0.72, 0.56);
    const bladeWidth = clamp(options.bladeWidth, 0.20, 0.34, 0.26);
    const backSpikeStyle = pick(options.backSpikeStyle, ['hammer_poll', 'crystal_pick', 'twin_shards'], 'crystal_pick');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ crystalType, accentColor, haftLength, bladeWidth, backSpikeStyle, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity: 'epic' });

    const PALETTES = {
        azure_quartz: {
            crystal: '#5CE1FF', crystalDeep: '#247BA0', metal: '#B8C4D0', core: '#2E3540',
            wood: '#6E4726', grip: '#4A3122', tassel: '#2F6FD6', glow: '#00E5FF'
        },
        amethyst_geode: {
            crystal: '#C77DFF', crystalDeep: '#5A189A', metal: '#D4A24C', core: '#2B2436',
            wood: '#5C3A28', grip: '#3C2838', tassel: '#9D4EDD', glow: '#FF3B6B'
        },
        amber_citrine: {
            crystal: '#FFB703', crystalDeep: '#D66800', metal: '#C8A45D', core: '#352D26',
            wood: '#7A4E2A', grip: '#5A3A22', tassel: '#C93B4B', glow: '#FF9E2C'
        }
    };
    const pal = PALETTES[crystalType] || PALETTES.azure_quartz;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        gripLen: 0.22 * S,
        rGrip: 0.024 * S,
        upperHaftLen: Math.max(0.20, haftLength - 0.22) * S,
        rHaftBot: 0.023 * S,
        rHaftTop: 0.027 * S,
        socketW: 0.072 * S,
        socketH: 0.135 * S,
        socketD: 0.095 * S,
        bladeReachZ: bladeWidth * S,
        bladeH: bladeWidth * 1.12 * S,
        bladeThickX: 0.056 * S,
        rCore: 0.028 * S,
        rRivet: 0.010 * S,
        hasTassel: backSpikeStyle !== 'hammer_poll'
    });

    const matCrystal = makeMat('mat_axe_crystal', 'primary_surface', {
        color: pal.crystal, roughness: 0.14, metalness: 0.18, hdrMetalness: 0.28,
        clearcoat: 0.72, clearcoatRoughness: 0.12
    });
    const matCrystalDeep = makeMat('mat_axe_crystal_deep', 'primary_surface', {
        color: pal.crystalDeep, roughness: 0.20, metalness: 0.14, hdrMetalness: 0.24,
        clearcoat: 0.55, clearcoatRoughness: 0.16
    });
    const matMetal = makeMat('mat_axe_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.26, metalness: 0.54, hdrMetalness: 0.88
    });
    const matCore = makeMat('mat_axe_core', 'metal_hardware', {
        color: pal.core, roughness: 0.40, metalness: 0.50, hdrMetalness: 0.82
    });
    const matWood = makeMat('mat_axe_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.72, metalness: 0.03, microKind: 'wood'
    });
    const matGrip = makeMat('mat_axe_grip', 'secondary_trim', {
        color: pal.grip, roughness: 0.76, metalness: 0.04, microKind: 'leather'
    });
    const matTassel = makeMat('mat_axe_tassel', 'cloth_accent', {
        color: pal.tassel, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matGem = makeMat('mat_axe_gem', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.50 : 0.36,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.36,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.50, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.crystalType] || PALETTES.azure_quartz;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_axe_crystal) matByName.mat_axe_crystal.color.set(p.crystal);
        if (matByName.mat_axe_crystal_deep) matByName.mat_axe_crystal_deep.color.set(p.crystalDeep);
        if (matByName.mat_axe_metal) matByName.mat_axe_metal.color.set(p.metal);
        if (matByName.mat_axe_core) matByName.mat_axe_core.color.set(p.core);
        if (matByName.mat_axe_wood) matByName.mat_axe_wood.color.set(p.wood);
        if (matByName.mat_axe_grip) matByName.mat_axe_grip.color.set(p.grip);
        if (matByName.mat_axe_tassel) matByName.mat_axe_tassel.color.set(p.tassel);
        if (matByName.mat_axe_gem) {
            matByName.mat_axe_gem.color.set(g);
            setDayEmissive(matByName.mat_axe_gem, g, 0.36);
            setNightEmissive(matByName.mat_axe_gem, g, 1.50);
        }
    });

    // 1. Ergonomic Leather-Wrapped Grip centered at [0, 0, 0]
    const gripRes = buildSculptedWeaponGrip({ grip: matGrip, metal: matMetal, gem: matGem }, {
        scale: S, length: L.gripLen, radius: L.rGrip, wrapStyle: 'leather_spiral'
    });
    animGroup.add(markNamedPart(gripRes.group));

    // 2. Sculpted Hardwood Upper Haft with Slight Ergonomic Sweep
    const haftStartY = gripRes.topY - 0.015 * S;
    const headCenterY = haftStartY + L.upperHaftLen;
    const haftTopY = headCenterY + L.socketH * 0.62;
    const haftGeo = makeTaperedTube([
        [0, haftStartY, 0],
        [0, haftStartY + L.upperHaftLen * 0.42, -0.008 * S],
        [0, headCenterY - 0.04 * S, 0.004 * S],
        [0, haftTopY, 0]
    ], [L.rHaftBot, L.rHaftBot * 1.06, L.rHaftTop * 1.08, L.rHaftTop * 0.96], 14, 12, {
        aspect: 1.24, normalHint: [0, 0, 1], capEnds: true
    });
    const upperHaft = markNamedPart(makeMesh('axe_upper_haft', haftGeo, matWood));
    animGroup.add(upperHaft);
    haftGeo.dispose();

    // Reinforcement Collar Rings on Upper Haft
    const midBandGeo = makeLatheProfile([
        [0, -0.016 * S], [L.rHaftBot * 1.22, -0.016 * S], [L.rHaftBot * 1.38, -0.006 * S],
        [L.rHaftBot * 1.38, 0.006 * S], [L.rHaftBot * 1.22, 0.016 * S], [0, 0.016 * S]
    ], 14, [1.0, 1.0, 1.24]);
    const midBand = makeMesh('axe_haft_band_mid', midBandGeo, matMetal);
    midBand.position.set(0, haftStartY + L.upperHaftLen * 0.36, -0.006 * S);
    animGroup.add(midBand);
    midBandGeo.dispose();

    const neckCollarGeo = makeLatheProfile([
        [0, -0.024 * S], [L.rHaftTop * 1.24, -0.024 * S], [L.rHaftTop * 1.56, 0.0],
        [L.rHaftTop * 1.48, 0.022 * S], [0, 0.022 * S]
    ], 14, [1.0, 1.0, 1.28]);
    const neckCollar = makeMesh('axe_haft_band_neck', neckCollarGeo, matCore);
    neckCollar.position.set(0, headCenterY - L.socketH * 0.56, 0.002 * S);
    animGroup.add(neckCollar);
    neckCollarGeo.dispose();

    const crownCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.socketW * 0.78, 0.036 * S, L.socketD * 0.88, 0.012 * S, 2, 2.4));
    const crownCap = makeMesh('axe_haft_crown_cap', crownCapGeo, matMetal);
    crownCap.position.set(0, haftTopY + 0.006 * S, 0);
    animGroup.add(crownCap);
    crownCapGeo.dispose();

    // 3. Forged Inner Socket Core & Sculpted Cheek Plates (Layer 1 & 3)
    const socketGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.socketW, L.socketH, L.socketD, 0.014 * S, 2, 2.45));
    const socketMesh = markNamedPart(makeMesh('axe_socket_core', socketGeo, matCore));
    socketMesh.position.set(0, headCenterY, 0.006 * S);
    animGroup.add(socketMesh);
    socketGeo.dispose();

    const cheekPts = [
        [-0.044 * S, -0.056 * S], [0.052 * S, -0.068 * S], [0.092 * S, -0.028 * S],
        [0.098 * S, 0.026 * S], [0.058 * S, 0.066 * S], [-0.044 * S, 0.056 * S],
        [-0.062 * S, 0.0]
    ];
    const cheekGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(cheekPts, 0.016 * S, 0.005 * S, {
        axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 2
    }), 0.14);
    const cheekL = markNamedPart(makeMesh('axe_cheek_plate_l', cheekGeo, matMetal));
    cheekL.position.set(L.socketW * 0.5 + 0.008 * S, headCenterY, 0.010 * S);
    animGroup.add(cheekL);

    const cheekR = markNamedPart(makeMesh('axe_cheek_plate_r', cheekGeo, matMetal));
    cheekR.position.set(-(L.socketW * 0.5 + 0.008 * S), headCenterY, 0.010 * S);
    animGroup.add(cheekR);
    cheekGeo.dispose();

    // Lower Beard Guard Bracket
    const beardGuardGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.012 * S, -0.048 * S], [0.068 * S, -0.072 * S], [0.088 * S, -0.044 * S],
        [0.026 * S, -0.012 * S], [-0.012 * S, -0.012 * S]
    ], L.socketW * 0.72, 0.006 * S, { axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 2 }), 0.12);
    const beardGuard = makeMesh('axe_beard_guard', beardGuardGeo, matMetal);
    beardGuard.position.set(0, headCenterY - L.socketH * 0.42, 0.020 * S);
    animGroup.add(beardGuard);
    beardGuardGeo.dispose();

    // Oversized Domed Rivets on Cheek Plates
    const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
    const rivetOffsets = [
        [0.046 * S, 0.042 * S],
        [0.046 * S, -0.044 * S],
        [-0.032 * S, 0.036 * S],
        [-0.032 * S, -0.036 * S]
    ];
    for (const sx of [-1, 1]) {
        for (const [idx, [rz, ry]] of rivetOffsets.entries()) {
            const riv = makeMesh(`axe_rivet_${sx > 0 ? 'l' : 'r'}_${idx + 1}`, rivetGeo, matCore);
            riv.position.set(sx * (L.socketW * 0.5 + 0.017 * S), headCenterY + ry, 0.010 * S + rz);
            animGroup.add(riv);
        }
    }
    rivetGeo.dispose();

    // 4. Faceted Bearded Crystal Axe Blade (+Z Cutting Edge, Layer 2)
    const bZ = L.bladeReachZ;
    const bH = L.bladeH;
    const mainBladePts = [
        [0.018 * S, -bH * 0.24],
        [bZ * 0.56, -bH * 0.44],
        [bZ * 0.92, -bH * 0.52],
        [bZ * 1.04, -bH * 0.18],
        [bZ * 1.06, bH * 0.16],
        [bZ * 0.88, bH * 0.46],
        [bZ * 0.48, bH * 0.36],
        [0.018 * S, bH * 0.22]
    ];
    const bladeMainGeo = bakeConvexEdgeHighlight(makeFaceted(makeBeveledExtrude(mainBladePts, L.bladeThickX, 0.014 * S, {
        axis: 'x', cornerRadius: 0.010 * S, bevelSegments: 2
    })), 0.18);
    const bladeMain = markNamedPart(makeMesh('axe_crystal_blade_main', bladeMainGeo, matCrystal));
    bladeMain.position.set(0, headCenterY, 0);
    animGroup.add(bladeMain);
    bladeMainGeo.dispose();

    // Inner Deep-Crystal Faceted Ridge Core (stepped proud in X on central lobe, recessed from edge)
    const innerBladePts = [
        [0.032 * S, -bH * 0.18],
        [bZ * 0.54, -bH * 0.32],
        [bZ * 0.72, -bH * 0.12],
        [bZ * 0.74, bH * 0.14],
        [bZ * 0.50, bH * 0.28],
        [0.032 * S, bH * 0.16]
    ];
    const bladeInnerGeo = bakeConvexEdgeHighlight(makeFaceted(makeBeveledExtrude(innerBladePts, L.bladeThickX * 1.24, 0.010 * S, {
        axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 2
    })), 0.16);
    const bladeInner = markNamedPart(makeMesh('axe_crystal_blade_ridge', bladeInnerGeo, matCrystalDeep));
    bladeInner.position.set(0, headCenterY, 0);
    animGroup.add(bladeInner);
    bladeInnerGeo.dispose();

    // Asymmetric Sculpted Crystal Cluster Shards sprouting from Blade Crown & Shoulders
    const crownShardGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, 0], [0.024 * S, 0.018 * S], [0.020 * S, 0.072 * S], [0, 0.115 * S]
    ], 6)));
    const crownShard = markNamedPart(makeMesh('axe_crystal_crown_shard', crownShardGeo, matCrystal));
    crownShard.position.set(0.008 * S, headCenterY + bH * 0.20, bZ * 0.36);
    crownShard.rotation.set(0.32, 0.12, -0.14);
    animGroup.add(crownShard);
    crownShardGeo.dispose();

    const sideShardGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, 0], [0.018 * S, 0.015 * S], [0.014 * S, 0.056 * S], [0, 0.088 * S]
    ], 5)));
    const shardL = makeMesh('axe_crystal_shard_l', sideShardGeo, matCrystalDeep);
    shardL.position.set(L.bladeThickX * 0.52, headCenterY + bH * 0.16, bZ * 0.24);
    shardL.rotation.set(0.45, 0.18, -0.42);
    animGroup.add(shardL);

    const shardR = makeMesh('axe_crystal_shard_r', sideShardGeo, matCrystal);
    shardR.position.set(-L.bladeThickX * 0.50, headCenterY - bH * 0.14, bZ * 0.28);
    shardR.rotation.set(2.58, -0.15, 0.38);
    animGroup.add(shardR);
    sideShardGeo.dispose();

    // 5. Rear Head Structure Knob (hammer_poll | crystal_pick | twin_shards)
    const backCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.socketW * 0.84, L.socketH * 0.64, 0.042 * S, 0.010 * S, 2, 2.4));
    const backCollar = makeMesh('axe_back_collar', backCollarGeo, matMetal);
    backCollar.position.set(0, headCenterY, -L.socketD * 0.52);
    animGroup.add(backCollar);
    backCollarGeo.dispose();

    if (backSpikeStyle === 'hammer_poll') {
        const pollGeo = bakeConvexEdgeHighlight(makeFaceted(makeRoundedBox(L.socketW * 0.96, L.socketH * 0.72, 0.072 * S, 0.012 * S, 2, 2.3)));
        const pollMesh = markNamedPart(makeMesh('axe_back_hammer_poll', pollGeo, matCore));
        pollMesh.position.set(0, headCenterY, -L.socketD * 0.52 - 0.042 * S);
        animGroup.add(pollMesh);
        pollGeo.dispose();

        const pollFaceGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.socketW * 0.74, L.socketH * 0.52, 0.022 * S, 0.006 * S, 2, 2.2));
        const pollFace = makeMesh('axe_back_hammer_face', pollFaceGeo, matMetal);
        pollFace.position.set(0, headCenterY, -L.socketD * 0.52 - 0.082 * S);
        animGroup.add(pollFace);
        pollFaceGeo.dispose();
    } else if (backSpikeStyle === 'crystal_pick') {
        const pickPts = [
            [-0.026 * S, -0.038 * S], [-0.125 * S, -0.056 * S], [-0.158 * S, -0.032 * S],
            [-0.108 * S, 0.026 * S], [-0.026 * S, 0.042 * S]
        ];
        const pickGeo = bakeConvexEdgeHighlight(makeFaceted(makeBeveledExtrude(pickPts, L.bladeThickX * 0.76, 0.010 * S, {
            axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 2
        })), 0.18);
        const pickMesh = markNamedPart(makeMesh('axe_back_crystal_pick', pickGeo, matCrystal));
        pickMesh.position.set(0, headCenterY + 0.008 * S, -L.socketD * 0.34);
        animGroup.add(pickMesh);
        pickGeo.dispose();
    } else {
        const backShardTopGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
            [0, 0], [0.024 * S, 0.020 * S], [0.018 * S, 0.095 * S], [0, 0.152 * S]
        ], 6)));
        const backShardTop = markNamedPart(makeMesh('axe_back_shard_top', backShardTopGeo, matCrystal));
        backShardTop.position.set(0, headCenterY + 0.016 * S, -L.socketD * 0.44);
        backShardTop.rotation.set(-1.18, 0, 0.06);
        animGroup.add(backShardTop);
        backShardTopGeo.dispose();

        const backShardBotGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
            [0, 0], [0.019 * S, 0.016 * S], [0.014 * S, 0.072 * S], [0, 0.118 * S]
        ], 5)));
        const backShardBot = markNamedPart(makeMesh('axe_back_shard_bot', backShardBotGeo, matCrystalDeep));
        backShardBot.position.set(-0.006 * S, headCenterY - 0.024 * S, -L.socketD * 0.44);
        backShardBot.rotation.set(-1.98, 0, -0.10);
        animGroup.add(backShardBot);
        backShardBotGeo.dispose();
    }

    // 6. Rune Crest Decal & Core Energy Gem (core_pivot)
    const runeMat = makeCanvasDecal('mat_axe_rune_decal', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.38, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.14);
        ctx2d.lineTo(w * 0.74, h * 0.5);
        ctx2d.lineTo(w * 0.5, h * 0.86);
        ctx2d.lineTo(w * 0.26, h * 0.5);
        ctx2d.closePath();
        ctx2d.stroke();
    }, {
        width: 256, height: 256, clipCircle: true, roughness: 0.20, metalness: 0.25,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
    });
    mountSurfaceDecal('axe_cheek_rune_l', cheekL, runeMat, [0.068 * S, 0.068 * S], { face: '+x', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup });
    mountSurfaceDecal('axe_cheek_rune_r', cheekR, runeMat, [0.068 * S, 0.068 * S], { face: '-x', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup });

    const bezelGeo = new THREE.TorusGeometry(L.rCore * 1.08, 0.0065 * S, 8, 16);
    for (const sx of [-1, 1]) {
        const bezel = makeMesh(`axe_core_bezel_${sx > 0 ? 'l' : 'r'}`, bezelGeo, matMetal);
        bezel.position.set(sx * (L.bladeThickX * 0.62), headCenterY, bZ * 0.36);
        bezel.rotation.y = Math.PI * 0.5;
        animGroup.add(bezel);
    }
    bezelGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, headCenterY, bZ * 0.36], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: roleProfile.enableEnergyCore ? 18 : 12, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const coreGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rCore * 1.18, 0)), 0.16);
    coreGemGeo.scale(1.48, 1.0, 1.0);
    corePivot.add(makeMesh('axe_core_crystal', coreGemGeo, matGem, false));
    coreGemGeo.dispose();

    // 7. Pommel Ring & Skinned Cloth Tassel (or Forged Counterweight Loop)
    const ringGeo = new THREE.TorusGeometry(0.020 * S, 0.0055 * S, 6, 12);
    const pommelRing = makeMesh('axe_pommel_ring', ringGeo, matMetal);
    pommelRing.position.set(0, gripRes.pommelBottomY - 0.010 * S, 0);
    animGroup.add(pommelRing);
    ringGeo.dispose();

    if (L.hasTassel) {
        const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [0, gripRes.pommelBottomY - 0.016 * S, 0], {
            role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-45, 45], z: [-45, 45] }
        }));
        const tassel = makeSkinnedTube('axe_pommel_tassel', [
            [0, 0, 0],
            [0.006 * S, -0.064 * S, -0.008 * S],
            [0.012 * S, -0.132 * S, -0.014 * S]
        ], [0.014 * S, 0.022 * S, 0.007 * S], matTassel, {
            boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'ribbon', aspect: 0.22
        });
        for (const b of tassel.bones) {
            registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-35, 35], z: [-35, 35] } });
        }
    } else {
        const capGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.022 * S, 0)));
        const pommelCrystal = makeMesh('axe_pommel_counterweight', capGeo, matCrystalDeep);
        pommelCrystal.position.set(0, gripRes.pommelBottomY - 0.022 * S, 0);
        animGroup.add(pommelCrystal);
        capGeo.dispose();
    }

    // 8. Standard Sockets & Physics Collider
    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('tip_fx', animGroup, [0, headCenterY + bH * 0.22, bZ * 1.02], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addAutoCollider(animGroup, { name: 'col_axe_main', type: 'box', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}