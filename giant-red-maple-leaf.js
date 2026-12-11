// Asset: giant_red_maple_leaf | Pack: nature | OpenPoly3D V1.0 Recipe
// Sculpted 5-lobe giant autumn maple leaf diorama on a mossy stone plinth with raised 3D veins, curved petiole, morning dewdrops, and asymmetric woodland mushroom cluster.
export const meta = {
    id: 'giant_red_maple_leaf',
    name: 'Giant Red Maple Leaf',
    pack: 'nature',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.8, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['nature_landmark', 'night_glow', 'equippable_sockets'],
    sceneTags: ['nature', 'maple', 'leaf', 'autumn', 'foliage', 'forest', 'diorama', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'crimson_autumn', options: ['crimson_autumn', 'amber_gold', 'scarlet_frost'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        leafSpan: { type: 'number', group: 'proportion', default: 2.2, min: 1.7, max: 2.8, step: 0.1 },
        hasWoodlandCluster: { type: 'boolean', group: 'structure', default: true },
        hasDewdrops: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Crimson Autumn Hero', values: { colorway: 'crimson_autumn', accentColor: '', leafSpan: 2.2, hasWoodlandCluster: true, hasDewdrops: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Minimal Leaf Specimen', values: { colorway: 'crimson_autumn', accentColor: '', leafSpan: 1.7, hasWoodlandCluster: false, hasDewdrops: false, nightMode: false, scale: 0.8 } },
        grand_max: { label: 'Grand Golden Canopy', values: { colorway: 'amber_gold', accentColor: '', leafSpan: 2.8, hasWoodlandCluster: true, hasDewdrops: true, nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Moonlit Dew & Spores', values: { colorway: 'scarlet_frost', accentColor: '#FF9E2C', leafSpan: 2.3, hasWoodlandCluster: true, hasDewdrops: true, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Dewy Amber Fan', values: { colorway: 'amber_gold', accentColor: '#FF9E2C', leafSpan: 2.5, hasWoodlandCluster: false, hasDewdrops: true, nightMode: false, scale: 0.95 } }
    },
    relatedAssets: ['autumn_maple_tree', 'mossy_forest_boulder', 'glowing_mushroom_cluster', 'wooden_trail_signpost'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeGroup, makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude,
        makeLatheProfile, makeTaperedTube, makeSmoothBlob, makeFaceted,
        makeGroundFoliageClump, makeFoliageAlphaTexture, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['crimson_autumn', 'amber_gold', 'scarlet_frost'], 'crimson_autumn');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const leafSpan = clamp(options.leafSpan, 1.7, 2.8, 2.2);
    const hasWoodlandCluster = options.hasWoodlandCluster !== undefined ? Boolean(options.hasWoodlandCluster) : true;
    const hasDewdrops = options.hasDewdrops !== undefined ? Boolean(options.hasDewdrops) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, leafSpan, hasWoodlandCluster, hasDewdrops, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        crimson_autumn: {
            leaf: '#C9323B', vein: '#E07A38', stem: '#6E4126', moss: '#4E8C3E',
            stone: '#737B85', cap: '#D9533B', cream: '#F5E9D3', dew: '#BCEEFF', glow: '#FF9E2C'
        },
        amber_gold: {
            leaf: '#D96B27', vein: '#F2B84B', stem: '#6A4424', moss: '#5E8A36',
            stone: '#7C7A74', cap: '#C94436', cream: '#F7ECD8', dew: '#D6F4FF', glow: '#FFB833'
        },
        scarlet_frost: {
            leaf: '#B3243C', vein: '#E88B96', stem: '#573933', moss: '#3B6E5C',
            stone: '#6B7787', cap: '#B83B5E', cream: '#EFEAF4', dew: '#C4F0FF', glow: '#FF9E2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.crimson_autumn;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        plinthW: Math.max(1.85, leafSpan * 0.88) * S,
        plinthH: 0.22 * S,
        plinthD: Math.max(1.55, leafSpan * 0.72) * S,
        leafW: leafSpan * S,
        leafH: leafSpan * 0.96 * S,
        bladeDepth: 0.072 * S,
        bladeBevel: 0.022 * S,
        leafBaseY: (0.22 + 0.56) * S,
        leafBaseZ: -0.06 * S,
        tiltRad: 0.36,
        rStemBase: 0.062 * S,
        rStemMid: 0.046 * S,
        rStemTop: 0.052 * S,
        hasWoodlandCluster,
        hasDewdrops
    });

    const matStone = makeMat('mat_maple_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.02, microKind: 'stone', weathering: roleProfile.weatheringPreset
    });
    const matMoss = makeMat('mat_maple_moss', 'primary_surface', {
        color: pal.moss, roughness: 0.86, metalness: 0.02, aoMode: 'warm', aoBottom: 0.58, aoTop: 1.04
    });
    const matWood = makeMat('mat_maple_stem', 'wood_natural', {
        color: pal.stem, roughness: 0.74, metalness: 0.02, microKind: 'bark'
    });
    const matLeaf = makeMat('mat_maple_leaf', 'primary_surface', {
        color: pal.leaf, roughness: 0.44, metalness: 0.04, clearcoat: 0.18, clearcoatRoughness: 0.36,
        aoMode: 'warm', aoBottom: 0.68, aoTop: 1.08
    });
    const matVein = makeMat('mat_maple_vein', 'secondary_trim', {
        color: pal.vein, roughness: 0.56, metalness: 0.04, aoMode: 'warm'
    });
    const matCap = makeMat('mat_maple_shroom_cap', 'cloth_accent', {
        color: pal.cap, roughness: 0.42, metalness: 0.03
    });
    const matCream = makeMat('mat_maple_shroom_stem', 'organic_skin', {
        color: pal.cream, roughness: 0.64, metalness: 0.02
    });
    const matBrass = makeMat('mat_maple_brass', 'metal_hardware', {
        color: '#D4A24C', roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
    });
    const matDew = makeMat('mat_maple_dew', 'glass_clear', {
        color: pal.dew, roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.82, depthWrite: false
    });
    const matGlow = makeMat('mat_maple_glow', 'emissive_core', {
        color: glowHex, roughness: 0.16, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.18,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.crimson_autumn;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_maple_leaf) matByName.mat_maple_leaf.color.set(p.leaf);
        if (matByName.mat_maple_vein) matByName.mat_maple_vein.color.set(p.vein);
        if (matByName.mat_maple_stem) matByName.mat_maple_stem.color.set(p.stem);
        if (matByName.mat_maple_moss) matByName.mat_maple_moss.color.set(p.moss);
        if (matByName.mat_maple_stone) matByName.mat_maple_stone.color.set(p.stone);
        if (matByName.mat_maple_shroom_cap) matByName.mat_maple_shroom_cap.color.set(p.cap);
        if (matByName.mat_maple_shroom_stem) matByName.mat_maple_shroom_stem.color.set(p.cream);
        if (matByName.mat_maple_dew) matByName.mat_maple_dew.color.set(p.dew);
        if (matByName.mat_maple_glow) {
            matByName.mat_maple_glow.color.set(g);
            setDayEmissive(matByName.mat_maple_glow, g, 0.18);
            setNightEmissive(matByName.mat_maple_glow, g, 1.45);
        }
    });

    // 1. Grounded Miniature Stone Plinth & Mossy Woodland Mound
    const plinth = markNamedPart(makeMesh('maple_plinth_base', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.07 * S, 2, 2.45, 0.94), matStone));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const plinthRim = makeMesh('maple_plinth_rim', makeRoundedBox(L.plinthW - 0.10 * S, 0.065 * S, L.plinthD - 0.10 * S, 0.03 * S, 2, 2.4), matStone);
    plinthRim.position.set(0, L.plinthH + 0.018 * S, 0);
    animGroup.add(plinthRim);

    const mossGeo = makeSmoothBlob(0.72 * S, {
        wSeg: 14, hSeg: 10, amp: 0.07, freq: 2.4,
        scaleX: (L.plinthW * 0.44) / (0.72 * S),
        scaleY: 0.24,
        scaleZ: (L.plinthD * 0.43) / (0.72 * S),
        seed: 11
    });
    const mossMound = markNamedPart(makeMesh('maple_moss_mound', mossGeo, matMoss));
    mossMound.position.set(0, L.plinthH + 0.08 * S, 0);
    animGroup.add(mossMound);

    const maxPropX = L.plinthW * 0.42;
    const maxPropZ = L.plinthD * 0.40;
    const rockSpecs = [
        { name: 'maple_rock_1', rRock: 0.19 * S, x: -0.46 * S, z: 0.26 * S, sx: 1.3, sy: 0.72, sz: 1.05, ry: 0.4, seed: 21 },
        { name: 'maple_rock_2', rRock: 0.15 * S, x: 0.52 * S, z: -0.28 * S, sx: 1.2, sy: 0.68, sz: 1.1, ry: -0.7, seed: 37 },
        { name: 'maple_rock_3', rRock: 0.13 * S, x: -0.34 * S, z: -0.34 * S, sx: 1.15, sy: 0.64, sz: 0.95, ry: 1.1, seed: 53 }
    ];
    for (const rk of rockSpecs) {
        const rawRock = makeSmoothBlob(rk.rRock, { wSeg: 8, hSeg: 6, amp: 0.16, scaleX: rk.sx, scaleY: rk.sy, scaleZ: rk.sz, seed: rk.seed });
        const rockMesh = makeMesh(rk.name, bakeConvexEdgeHighlight(makeFaceted(rawRock), 0.14), matStone);
        rockMesh.position.set(
            clamp(rk.x, -maxPropX + rk.rRock, maxPropX - rk.rRock, 0),
            L.plinthH + rk.rRock * rk.sy * 0.52,
            clamp(rk.z, -maxPropZ + rk.rRock, maxPropZ - rk.rRock, 0)
        );
        rockMesh.rotation.set(0.04, rk.ry, -0.05);
        animGroup.add(rockMesh);
    }

    // 2. Curved Woody Petiole Stem & Grounded Root Pad
    const stemPts = [
        [0, L.plinthH + 0.02 * S, L.leafBaseZ + 0.18 * S],
        [0.02 * S, L.plinthH + 0.24 * S, L.leafBaseZ + 0.13 * S],
        [0.01 * S, L.leafBaseY - 0.16 * S, L.leafBaseZ + 0.05 * S],
        [0, L.leafBaseY + 0.06 * S, L.leafBaseZ - 0.02 * S]
    ];
    const stemGeo = makeTaperedTube(stemPts, [L.rStemBase, L.rStemMid, L.rStemMid * 0.92, L.rStemTop], 14, 10, { capEnds: true });
    const stemMesh = markNamedPart(makeMesh('maple_petiole_stem', stemGeo, matWood));
    animGroup.add(stemMesh);

    const rootPadGeo = makeLatheProfile([
        [0, 0], [L.rStemBase * 1.95, 0], [L.rStemBase * 1.65, 0.05 * S],
        [L.rStemBase * 1.15, 0.11 * S], [0, 0.12 * S]
    ], 12);
    const rootPad = makeMesh('maple_stem_root_pad', rootPadGeo, matWood);
    rootPad.position.set(0, L.plinthH + 0.03 * S, L.leafBaseZ + 0.18 * S);
    animGroup.add(rootPad);

    // 3. Sculpted 5-Lobe Giant Red Maple Leaf Assembly (Local XY plane, Z thickness)
    const leafGroup = makeGroup('maple_leaf_assembly');
    leafGroup.position.set(0, L.leafBaseY, L.leafBaseZ);
    leafGroup.rotation.set(-L.tiltRad, 0.06, -0.04);
    animGroup.add(leafGroup);

    const normContour = [
        [0.00, 0.00],
        [0.06, -0.05], [0.18, -0.11], [0.24, -0.04], [0.35, -0.02], [0.27, 0.09], [0.21, 0.16],
        [0.34, 0.22], [0.30, 0.30], [0.45, 0.38], [0.40, 0.44], [0.50, 0.56], [0.36, 0.58], [0.31, 0.63], [0.22, 0.56],
        [0.23, 0.72], [0.16, 0.74], [0.14, 0.86], [0.08, 0.86], [0.00, 1.00],
        [-0.08, 0.86], [-0.14, 0.86], [-0.16, 0.74], [-0.23, 0.72],
        [-0.22, 0.56], [-0.31, 0.63], [-0.36, 0.58], [-0.50, 0.56], [-0.40, 0.44], [-0.45, 0.38], [-0.30, 0.30], [-0.34, 0.22],
        [-0.21, 0.16], [-0.27, 0.09], [-0.35, -0.02], [-0.24, -0.04], [-0.18, -0.11], [-0.06, -0.05]
    ];
    const bladePts = normContour.map(([nx, ny]) => [nx * L.leafW, ny * L.leafH]);
    const bladeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(bladePts, L.bladeDepth, L.bladeBevel, {
        axis: 'z', cornerRadius: 0.014 * S, cornerSegments: 2, bevelSegments: 2, smoothBevel: true
    }), 0.16);
    const bladeMesh = markNamedPart(makeMesh('maple_leaf_blade', bladeGeo, matLeaf));
    leafGroup.add(bladeMesh);

    const stemCollarGeo = makeSmoothBlob(0.068 * S, { wSeg: 10, hSeg: 8, amp: 0.06, scaleX: 1.25, scaleY: 1.05, scaleZ: 0.95, seed: 7 });
    const stemCollar = markNamedPart(makeMesh('maple_stem_collar', stemCollarGeo, matWood));
    stemCollar.position.set(0, 0.03 * L.leafH, 0.012 * S);
    leafGroup.add(stemCollar);

    const backBoss = makeMesh('maple_back_rib_collar', makeSmoothBlob(0.072 * S, { wSeg: 10, hSeg: 8, amp: 0.05, scaleX: 1.35, scaleY: 1.1, scaleZ: 0.85, seed: 9 }), matVein);
    backBoss.position.set(0, 0.04 * L.leafH, -L.bladeDepth * 0.48);
    leafGroup.add(backBoss);

    // 4. Sculpted 3D Primary & Secondary Palmate Veins (Front & Back for 4-View Polish)
    const primaryVeinPaths = [
        { tag: 'center', pts: [[0, 0.03 * L.leafH], [0, 0.48 * L.leafH], [0, 0.90 * L.leafH]], r0: 0.028 * S, r1: 0.008 * S },
        { tag: 'ur', pts: [[0, 0.04 * L.leafH], [0.22 * L.leafW, 0.29 * L.leafH], [0.43 * L.leafW, 0.51 * L.leafH]], r0: 0.024 * S, r1: 0.007 * S },
        { tag: 'ul', pts: [[0, 0.04 * L.leafH], [-0.22 * L.leafW, 0.29 * L.leafH], [-0.43 * L.leafW, 0.51 * L.leafH]], r0: 0.024 * S, r1: 0.007 * S },
        { tag: 'lr', pts: [[0, 0.03 * L.leafH], [0.15 * L.leafW, 0.02 * L.leafH], [0.29 * L.leafW, -0.01 * L.leafH]], r0: 0.020 * S, r1: 0.007 * S },
        { tag: 'll', pts: [[0, 0.03 * L.leafH], [-0.15 * L.leafW, 0.02 * L.leafH], [-0.29 * L.leafW, -0.01 * L.leafH]], r0: 0.020 * S, r1: 0.007 * S }
    ];
    for (const v of primaryVeinPaths) {
        const zFront = L.bladeDepth * 0.48;
        const zBack = -L.bladeDepth * 0.48;
        const fPts = v.pts.map(([x, y]) => [x, y, zFront]);
        const bPts = v.pts.map(([x, y]) => [x, y, zBack]);
        const fMesh = makeMesh(`maple_vein_${v.tag}_f`, makeTaperedTube(fPts, [v.r0, (v.r0 + v.r1) * 0.52, v.r1], 10, 7, { capEnds: true }), matVein);
        const bMesh = makeMesh(`maple_vein_${v.tag}_b`, makeTaperedTube(bPts, [v.r0 * 1.15, (v.r0 + v.r1) * 0.58, v.r1 * 1.1], 10, 7, { capEnds: true }), matVein);
        leafGroup.add(fMesh, bMesh);
    }

    const subVeinSpecs = [
        { name: 'maple_subvein_1', pts: [[0, 0.44 * L.leafH, L.bladeDepth * 0.48], [0.09 * L.leafW, 0.56 * L.leafH, L.bladeDepth * 0.48], [0.16 * L.leafW, 0.66 * L.leafH, L.bladeDepth * 0.48]] },
        { name: 'maple_subvein_2', pts: [[0, 0.44 * L.leafH, L.bladeDepth * 0.48], [-0.09 * L.leafW, 0.56 * L.leafH, L.bladeDepth * 0.48], [-0.16 * L.leafW, 0.66 * L.leafH, L.bladeDepth * 0.48]] },
        { name: 'maple_subvein_3', pts: [[0.20 * L.leafW, 0.27 * L.leafH, L.bladeDepth * 0.48], [0.30 * L.leafW, 0.33 * L.leafH, L.bladeDepth * 0.48], [0.38 * L.leafW, 0.37 * L.leafH, L.bladeDepth * 0.48]] },
        { name: 'maple_subvein_4', pts: [[-0.20 * L.leafW, 0.27 * L.leafH, L.bladeDepth * 0.48], [-0.30 * L.leafW, 0.33 * L.leafH, L.bladeDepth * 0.48], [-0.38 * L.leafW, 0.37 * L.leafH, L.bladeDepth * 0.48]] }
    ];
    for (const sv of subVeinSpecs) {
        const svMesh = makeMesh(sv.name, makeTaperedTube(sv.pts, [0.015 * S, 0.010 * S, 0.006 * S], 8, 6, { capEnds: true }), matVein);
        leafGroup.add(svMesh);
    }

    // 5. Optional Glossy Morning Dewdrops & Glowing Spore Beads
    if (hasDewdrops) {
        const dewSpecs = [
            { name: 'maple_dewdrop_1', x: -0.18 * L.leafW, y: 0.46 * L.leafH, rDew: 0.056 * S },
            { name: 'maple_dewdrop_2', x: 0.07 * L.leafW, y: 0.72 * L.leafH, rDew: 0.044 * S },
            { name: 'maple_dewdrop_3', x: 0.28 * L.leafW, y: 0.42 * L.leafH, rDew: 0.038 * S }
        ];
        for (const d of dewSpecs) {
            const dewMesh = makeMesh(d.name, makeSmoothBlob(d.rDew, { wSeg: 12, hSeg: 10, amp: 0.04, scaleX: 1.0, scaleY: 1.18, scaleZ: 0.72, seed: 61 }), matDew, false);
            dewMesh.position.set(d.x, d.y, L.bladeDepth * 0.5 + d.rDew * 0.32);
            leafGroup.add(dewMesh);
        }

        const orbSpecs = [
            { name: 'maple_night_orb_1', x: 0.32 * S, y: L.plinthH + 0.16 * S, z: 0.34 * S, rOrb: 0.038 * S },
            { name: 'maple_night_orb_2', x: -0.26 * S, y: L.plinthH + 0.15 * S, z: 0.38 * S, rOrb: 0.032 * S }
        ];
        for (const orb of orbSpecs) {
            const orbMesh = makeMesh(orb.name, makeSmoothBlob(orb.rOrb, { wSeg: 10, hSeg: 8, amp: 0.03, seed: 73 }), matGlow, false);
            orbMesh.position.set(
                clamp(orb.x, -maxPropX + orb.rOrb, maxPropX - orb.rOrb, 0),
                orb.y,
                clamp(orb.z, -maxPropZ + orb.rOrb, maxPropZ - orb.rOrb, 0)
            );
            animGroup.add(orbMesh);
        }
    }

    // 6. Optional Asymmetric Woodland Cluster (Mushrooms, Mini Fallen Leaves, Grass Tufts, Botanical Plaque)
    if (hasWoodlandCluster) {
        const shroomSpecs = [
            { tag: '1', x: 0.48 * S, z: 0.24 * S, h: 0.30 * S, rCap: 0.16 * S, tiltZ: -0.10 },
            { tag: '2', x: 0.64 * S, z: 0.08 * S, h: 0.21 * S, rCap: 0.115 * S, tiltZ: -0.16 },
            { tag: '3', x: 0.36 * S, z: 0.38 * S, h: 0.17 * S, rCap: 0.095 * S, tiltZ: 0.08 }
        ];
        for (const sh of shroomSpecs) {
            const sx = clamp(sh.x, -maxPropX + sh.rCap, maxPropX - sh.rCap, 0);
            const sz = clamp(sh.z, -maxPropZ + sh.rCap, maxPropZ - sh.rCap, 0);
            const shGroup = makeGroup(`maple_shroom_${sh.tag}`);
            shGroup.position.set(sx, L.plinthH + 0.08 * S, sz);
            shGroup.rotation.z = sh.tiltZ;
            animGroup.add(shGroup);

            const stGeo = makeLatheProfile([
                [0, 0], [sh.rCap * 0.42, 0], [sh.rCap * 0.32, sh.h * 0.45],
                [sh.rCap * 0.26, sh.h * 0.92], [0, sh.h * 0.95]
            ], 10);
            const stMesh = makeMesh(`maple_shroom_stem_${sh.tag}`, stGeo, matCream);
            shGroup.add(stMesh);

            const gillGeo = makeLatheProfile([
                [0, sh.h * 0.80], [sh.rCap * 0.78, sh.h * 0.84], [sh.rCap * 0.42, sh.h * 0.94], [0, sh.h * 0.96]
            ], 12);
            const gillMesh = makeMesh(`maple_shroom_gill_${sh.tag}`, gillGeo, matGlow, false);
            shGroup.add(gillMesh);

            const capGeo = makeLatheProfile([
                [0, sh.h * 0.86], [sh.rCap * 1.02, sh.h * 0.86], [sh.rCap * 0.94, sh.h * 1.02],
                [sh.rCap * 0.62, sh.h * 1.24], [sh.rCap * 0.24, sh.h * 1.34], [0, sh.h * 1.36]
            ], 14);
            const capMesh = makeMesh(`maple_shroom_cap_${sh.tag}`, capGeo, matCap);
            shGroup.add(capMesh);
        }

        const miniBladePts = normContour.map(([nx, ny]) => [nx * 0.42 * S, ny * 0.40 * S]);
        const miniLeafGeo = makeBeveledExtrude(miniBladePts, 0.018 * S, 0.006 * S, { axis: 'z', cornerRadius: 0.005 * S, bevelSegments: 1 });
        for (const [mi, mx, mz, ry, rx] of [
            [1, -0.44 * S, 0.42 * S, 0.55, -1.28],
            [2, 0.14 * S, -0.36 * S, -0.82, -1.34]
        ]) {
            const ml = makeMesh(`maple_mini_leaf_${mi}`, miniLeafGeo, matVein);
            ml.position.set(
                clamp(mx, -maxPropX + 0.18 * S, maxPropX - 0.18 * S, 0),
                L.plinthH + 0.15 * S,
                clamp(mz, -maxPropZ + 0.18 * S, maxPropZ - 0.18 * S, 0)
            );
            ml.rotation.set(rx, ry, 0.12);
            animGroup.add(ml);
        }
        miniLeafGeo.dispose();

        const grassTex = makeFoliageAlphaTexture('grass_tuft', { size: 256, seed: 19, baseColor: '#3A7030', tipColor: '#76B84C' });
        const matGrassCard = makeMat('mat_maple_grass_card', 'primary_surface', {
            color: '#FFFFFF', map: grassTex, alphaTest: 0.35, roughness: 0.82, metalness: 0.0,
            side: THREE.DoubleSide, aoBottom: 0.48, aoTop: 1.04
        });
        for (const [gi, gx, gz] of [[1, -0.58 * S, -0.06 * S], [2, 0.58 * S, -0.08 * S]]) {
            const tuft = makeGroundFoliageClump(`maple_grass_tuft_${gi}`, matGrassCard, { blades: 5, width: 0.26 * S, height: 0.24 * S, tiltDeg: 18 });
            tuft.position.set(
                clamp(gx, -maxPropX + 0.12 * S, maxPropX - 0.12 * S, 0),
                L.plinthH + 0.08 * S,
                clamp(gz, -maxPropZ + 0.12 * S, maxPropZ - 0.12 * S, 0)
            );
            animGroup.add(tuft);
        }

        const plaqueX = clamp(-0.56 * S, -maxPropX + 0.20 * S, maxPropX - 0.20 * S, -0.4 * S);
        const plaqueZ = clamp(0.46 * S, -maxPropZ + 0.14 * S, maxPropZ - 0.14 * S, 0.35 * S);
        const plaquePost = makeMesh('maple_marker_post', makeRoundedBox(0.08 * S, 0.32 * S, 0.08 * S, 0.015 * S, 1, 2.5), matWood);
        plaquePost.position.set(plaqueX, L.plinthH + 0.18 * S, plaqueZ - 0.04 * S);
        animGroup.add(plaquePost);

        const plaqueMesh = markNamedPart(makeMesh('maple_marker_plaque', makeRoundedBox(0.40 * S, 0.26 * S, 0.065 * S, 0.016 * S, 2, 2.5), matWood));
        plaqueMesh.position.set(plaqueX, L.plinthH + 0.32 * S, plaqueZ);
        plaqueMesh.rotation.set(-0.22, 0.24, 0);
        animGroup.add(plaqueMesh);

        const plaqueStudGeo = makeRoundedBox(0.024 * S, 0.024 * S, 0.024 * S, 0.006 * S, 1, 2.5);
        for (const sx of [-0.15 * S, 0.15 * S]) {
            const stud = makeMesh(`maple_plaque_stud_${sx > 0 ? 'l' : 'r'}`, plaqueStudGeo, matBrass);
            stud.position.set(sx, 0.085 * S, 0.032 * S);
            plaqueMesh.add(stud);
        }
        plaqueStudGeo.dispose();

        const plaqueDecalMat = makeCanvasDecal('mat_maple_plaque_decal', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#57361E';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = '#E5B95C';
            ctx2d.lineWidth = 14;
            ctx2d.strokeRect(20, 20, w - 40, h - 40);
            ctx2d.fillStyle = '#F7E7C8';
            ctx2d.font = 'bold 54px Georgia, serif';
            ctx2d.textAlign = 'center';
            ctx2d.textBaseline = 'middle';
            ctx2d.fillText('ACER RUBRUM', w * 0.5, h * 0.42, w - 84);
            ctx2d.fillStyle = '#E07A38';
            ctx2d.font = 'bold 34px sans-serif';
            ctx2d.fillText('AUTUMN GROVE', w * 0.5, h * 0.68, w - 84);
        }, { width: 512, height: 320, roughness: 0.42, metalness: 0.12 });
        mountSurfaceDecal('maple_plaque_label', plaqueMesh, plaqueDecalMat, [0.34 * S, 0.21 * S], {
            face: '+z', surfaceOffset: 0.005 * S, parent: plaqueMesh
        });
    }

    // 7. Standard Static Diorama Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [0, L.plinthH, L.plinthD * 0.5 + 0.15 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('tile_center', animGroup, [0, L.plinthH + 0.14 * S, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('leaf_perch', leafGroup, [0, L.leafH * 0.55, L.bladeDepth * 0.5 + 0.02 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addAutoCollider(plinth, { name: 'col_maple_plinth', type: 'box', parentNode: animGroup, layer: 'terrain' });
    addAutoCollider(leafGroup, { name: 'col_maple_blade', type: 'box', parentNode: animGroup, layer: 'foliage' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}