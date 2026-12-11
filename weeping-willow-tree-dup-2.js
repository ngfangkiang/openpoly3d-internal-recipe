// Asset: weeping_willow_tree | Pack: nature | OpenPoly3D V1.0 Recipe
// Blueprint: Vinyl-chibi weeping willow diorama with flared branching trunk, layered cloud-puff crown,
// cascading ribbon frond curtains, recessed pond plinth, and optional hanging brass lantern + trail plaque.

export const meta = {
    id: 'weeping_willow_tree',
    name: 'Weeping Willow Tree',
    pack: 'nature',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.1, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['hero_foliage', 'ambient_lantern', 'equippable_sockets'],
    sceneTags: ['tree', 'willow', 'weeping_willow', 'nature', 'foliage', 'forest', 'pond', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        season: { type: 'select', group: 'style', default: 'spring_jade', options: ['spring_jade', 'autumn_gold', 'moonlit_teal'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        trunkHeight: { type: 'number', group: 'proportion', default: 3.4, min: 2.6, max: 4.4, step: 0.3 },
        canopySpread: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 },
        hasLanternAndStones: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Spring Jade Willow',
            values: { season: 'spring_jade', accentColor: '', trunkHeight: 3.4, canopySpread: 1.0, hasLanternAndStones: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Young Sapling Willow',
            values: { season: 'spring_jade', accentColor: '', trunkHeight: 2.6, canopySpread: 0.8, hasLanternAndStones: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Ancient Golden Willow',
            values: { season: 'autumn_gold', accentColor: '', trunkHeight: 4.4, canopySpread: 1.25, hasLanternAndStones: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Moonlit Lantern Willow',
            values: { season: 'moonlit_teal', accentColor: '#FF9E2C', trunkHeight: 3.5, canopySpread: 1.05, hasLanternAndStones: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Wild Riverbank Willow',
            values: { season: 'autumn_gold', accentColor: '#FFBE42', trunkHeight: 3.8, canopySpread: 1.15, hasLanternAndStones: false, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['mossy_pond_bridge', 'stone_garden_lantern', 'wooden_park_bench', 'lily_pad_cluster'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, lodSeg,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeBeveledExtrude,
        makeSmoothBlob, makeTaperedTube, makeBranchingTree, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const season = pick(options.season, ['spring_jade', 'autumn_gold', 'moonlit_teal'], 'spring_jade');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const trunkHeight = clamp(options.trunkHeight, 2.6, 4.4, 3.4);
    const canopySpread = clamp(options.canopySpread, 0.8, 1.25, 1.0);
    const hasLanternAndStones = options.hasLanternAndStones !== undefined ? Boolean(options.hasLanternAndStones) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ season, accentColor, trunkHeight, canopySpread, hasLanternAndStones, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        season
    });

    const PALETTES = {
        spring_jade: {
            bark: '#6E4F35',
            leafMain: '#56A846',
            leafTip: '#8BD158',
            leafDeep: '#2E6F40',
            grass: '#5EA846',
            earth: '#7A634C',
            stone: '#7C8590',
            water: '#4EA8C8',
            mushroom: '#F4C6A8',
            glow: '#FF9E2C'
        },
        autumn_gold: {
            bark: '#5E4029',
            leafMain: '#D99430',
            leafTip: '#F2C14E',
            leafDeep: '#9E5824',
            grass: '#8A8E3E',
            earth: '#755B44',
            stone: '#7B7E84',
            water: '#528FA8',
            mushroom: '#E89B72',
            glow: '#FFAE38'
        },
        moonlit_teal: {
            bark: '#4B444E',
            leafMain: '#388C84',
            leafTip: '#64C8B8',
            leafDeep: '#21545A',
            grass: '#366E64',
            earth: '#585662',
            stone: '#6B7485',
            water: '#2F6F96',
            mushroom: '#A8E0D4',
            glow: '#FF9E2C'
        }
    };
    const pal = PALETTES[season] || PALETTES.spring_jade;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        rPlinth: 2.35 * S,
        plinthH: 0.22 * S,
        turfH: 0.14 * S,
        plinthTopY: 0.34 * S,
        trunkH: trunkHeight * S,
        rTrunk: 0.34 * S,
        spread: canopySpread * S,
        pondX: 0.88 * S,
        pondZ: 0.72 * S,
        rPond: 0.78 * S,
        hasLanternAndStones: hasLanternAndStones ? 1 : 0
    });

    const matBark = makeMat('mat_willow_bark', 'wood_natural', {
        color: pal.bark,
        roughness: 0.88,
        metalness: 0.02,
        microKind: 'bark',
        weathering: roleProfile.weatheringPreset || 'subtle'
    });
    const matLeafMain = makeMat('mat_willow_leaf_main', 'primary_surface', {
        color: pal.leafMain,
        roughness: 0.64,
        metalness: 0.02,
        aoBottom: 0.62,
        aoTop: 1.06
    });
    const matLeafTip = makeMat('mat_willow_leaf_tip', 'secondary_trim', {
        color: pal.leafTip,
        roughness: 0.56,
        metalness: 0.02,
        aoBottom: 0.70,
        aoTop: 1.08
    });
    const matLeafDeep = makeMat('mat_willow_leaf_deep', 'primary_surface', {
        color: pal.leafDeep,
        roughness: 0.72,
        metalness: 0.02,
        aoBottom: 0.55,
        aoTop: 1.02
    });
    const matEarth = makeMat('mat_willow_earth', 'stone_mineral', {
        color: pal.earth,
        roughness: 0.90,
        metalness: 0.02
    });
    const matGrass = makeMat('mat_willow_grass', 'primary_surface', {
        color: pal.grass,
        roughness: 0.84,
        metalness: 0.02
    });
    const matStone = makeMat('mat_willow_stone', 'stone_mineral', {
        color: pal.stone,
        roughness: 0.86,
        metalness: 0.03
    });
    const matWater = makeMat('mat_willow_water', 'glass_clear', {
        color: pal.water,
        roughness: 0.12,
        metalness: 0.12,
        hdrClearcoat: 0.85,
        hdrClearcoatRoughness: 0.08
    });
    const matBrass = makeMat('mat_willow_brass', 'metal_hardware', {
        color: '#D4A24C',
        roughness: 0.28,
        metalness: 0.56,
        hdrMetalness: 0.88
    });
    const matDarkIron = makeMat('mat_willow_iron', 'metal_hardware', {
        color: '#3A414A',
        roughness: 0.34,
        metalness: 0.54,
        hdrMetalness: 0.85
    });
    const matWoodSign = makeMat('mat_willow_wood_sign', 'wood_natural', {
        color: '#9C6B3F',
        roughness: 0.74,
        metalness: 0.03
    });
    const matMushroom = makeMat('mat_willow_mushroom', 'organic_skin', {
        color: pal.mushroom,
        roughness: 0.44,
        metalness: 0.04
    });
    const matCream = makeMat('mat_willow_cream', 'secondary_trim', {
        color: '#FFF6E5',
        roughness: 0.52,
        metalness: 0.02
    });
    const matLanternGlow = makeMat('mat_willow_lantern_glow', 'emissive_core', {
        color: glowHex,
        roughness: 0.16,
        metalness: 0.04,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.55 : 0.22,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.season] || PALETTES.spring_jade;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_willow_bark) matByName.mat_willow_bark.color.set(p.bark);
        if (matByName.mat_willow_leaf_main) matByName.mat_willow_leaf_main.color.set(p.leafMain);
        if (matByName.mat_willow_leaf_tip) matByName.mat_willow_leaf_tip.color.set(p.leafTip);
        if (matByName.mat_willow_leaf_deep) matByName.mat_willow_leaf_deep.color.set(p.leafDeep);
        if (matByName.mat_willow_grass) matByName.mat_willow_grass.color.set(p.grass);
        if (matByName.mat_willow_earth) matByName.mat_willow_earth.color.set(p.earth);
        if (matByName.mat_willow_stone) matByName.mat_willow_stone.color.set(p.stone);
        if (matByName.mat_willow_water) matByName.mat_willow_water.color.set(p.water);
        if (matByName.mat_willow_mushroom) matByName.mat_willow_mushroom.color.set(p.mushroom);
        if (matByName.mat_willow_lantern_glow) {
            matByName.mat_willow_lantern_glow.color.set(g);
            setDayEmissive(matByName.mat_willow_lantern_glow, g, 0.22);
            setNightEmissive(matByName.mat_willow_lantern_glow, g, 1.55);
        }
    });

    // 1. Stepped Miniature Diorama Plinth (Earth Base + Plush Grass Mound)
    const plinthSeg = lodSeg(24, 12);
    const plinthGeo = makeLatheProfile([
        [0, 0],
        [L.rPlinth * 0.94, 0],
        [L.rPlinth, L.plinthH * 0.28],
        [L.rPlinth * 0.99, L.plinthH * 0.82],
        [L.rPlinth * 0.93, L.plinthH],
        [0, L.plinthH]
    ], plinthSeg, [1.04, 1.0, 0.96]);
    const plinthBase = markNamedPart(makeMesh('willow_plinth_base', plinthGeo, matEarth));
    animGroup.add(plinthBase);

    const turfGeo = makeLatheProfile([
        [0, L.plinthH - 0.02 * S],
        [L.rPlinth * 0.90, L.plinthH - 0.02 * S],
        [L.rPlinth * 0.92, L.plinthH + L.turfH * 0.35],
        [L.rPlinth * 0.84, L.plinthTopY - 0.02 * S],
        [L.rPlinth * 0.42, L.plinthTopY + 0.04 * S],
        [0, L.plinthTopY + 0.06 * S]
    ], plinthSeg, [1.03, 1.0, 0.95]);
    const turfMound = markNamedPart(makeMesh('willow_turf_mound', turfGeo, matGrass));
    animGroup.add(turfMound);

    // 2. Asymmetric Mini-Pond Basin & Glossy Water Surface (Clamped Inside Plinth)
    const pondRimGeo = makeLatheProfile([
        [0, 0],
        [L.rPond * 1.08, 0],
        [L.rPond * 1.12, 0.05 * S],
        [L.rPond * 1.04, 0.09 * S],
        [L.rPond * 0.92, 0.08 * S],
        [L.rPond * 0.88, 0.03 * S],
        [0, 0.03 * S]
    ], lodSeg(18, 10), [1.12, 1.0, 0.86]);
    const pondRim = markNamedPart(makeMesh('willow_pond_rim', pondRimGeo, matStone));
    pondRim.position.set(L.pondX, L.plinthTopY - 0.035 * S, L.pondZ);
    pondRim.rotation.y = -0.35;
    animGroup.add(pondRim);

    const waterGeo = makeLatheProfile([
        [0, 0],
        [L.rPond * 0.94, 0],
        [L.rPond * 0.95, 0.036 * S],
        [0, 0.036 * S]
    ], lodSeg(18, 10), [1.10, 1.0, 0.84]);
    const pondWater = markNamedPart(makeMesh('willow_pond_water', waterGeo, matWater, false));
    pondWater.position.set(L.pondX, L.plinthTopY - 0.005 * S, L.pondZ);
    pondWater.rotation.y = -0.35;
    animGroup.add(pondWater);

    // 3. Flared-Root Branching Willow Trunk + Sculpted Surface Roots & Tree Hollow
    const trunkOriginX = -0.18 * S;
    const trunkOriginZ = -0.14 * S;
    const trunkBaseY = L.plinthTopY - 0.04 * S;
    const tree = makeBranchingTree('willow_trunk', matBark, {
        trunkHeight: L.trunkH,
        baseRadius: L.rTrunk,
        rootFlare: 1.65,
        branchCount: 6,
        subBranches: 2,
        lean: 0.14,
        seed: 42
    });
    tree.group.position.set(trunkOriginX, trunkBaseY, trunkOriginZ);
    markNamedPart(tree.trunkMesh);
    animGroup.add(tree.group);

    // Sculpted gnarled buttress roots radiating safely inside plinth
    const rootAngles = [0.35, 1.55, 2.75, 3.95, 5.15];
    for (let i = 0; i < rootAngles.length; i++) {
        const ang = rootAngles[i] + (rand() - 0.5) * 0.18;
        const reach = (0.92 + rand() * 0.28) * S;
        const ca = Math.cos(ang), sa = Math.sin(ang);
        const pts = [
            [trunkOriginX + ca * 0.14 * S, trunkBaseY + 0.42 * S, trunkOriginZ + sa * 0.14 * S],
            [trunkOriginX + ca * (reach * 0.48), trunkBaseY + 0.22 * S, trunkOriginZ + sa * (reach * 0.48)],
            [trunkOriginX + ca * (reach * 0.84), trunkBaseY + 0.08 * S, trunkOriginZ + sa * (reach * 0.84)],
            [trunkOriginX + ca * reach, trunkBaseY - 0.03 * S, trunkOriginZ + sa * reach]
        ];
        const rootGeo = makeTaperedTube(pts, [0.15 * S, 0.11 * S, 0.07 * S, 0.035 * S], lodSeg(10, 6), lodSeg(7, 5));
        const rootMesh = makeMesh(`willow_root_${i + 1}`, rootGeo, matBark);
        animGroup.add(rootMesh);
    }

    // Storybook bark hollow knot on front-left trunk
    const hollowY = trunkBaseY + L.trunkH * 0.34;
    const hollowRimGeo = makeLatheProfile([
        [0, 0],
        [0.14 * S, 0],
        [0.16 * S, 0.04 * S],
        [0.12 * S, 0.08 * S],
        [0, 0.06 * S]
    ], lodSeg(12, 8), [0.85, 1.0, 1.15]);
    const hollowRim = makeMesh('willow_trunk_hollow_rim', hollowRimGeo, matBark);
    hollowRim.position.set(trunkOriginX - 0.12 * S, hollowY, trunkOriginZ + L.rTrunk * 0.72);
    hollowRim.rotation.set(Math.PI * 0.48, -0.35, 0);
    animGroup.add(hollowRim);

    const hollowDarkGeo = makeSmoothBlob(0.085 * S, { wSeg: 8, hSeg: 6, amp: 0.05, scaleX: 0.85, scaleY: 1.15, scaleZ: 0.45, seed: 11 });
    const hollowDark = makeMesh('willow_trunk_hollow_core', hollowDarkGeo, matDarkIron, false);
    hollowDark.position.set(trunkOriginX - 0.14 * S, hollowY, trunkOriginZ + L.rTrunk * 0.78);
    hollowDark.rotation.y = -0.35;
    animGroup.add(hollowDark);

    // 4. Layered Vinyl Cloud-Puff Canopy Crown (Big-Medium-Small Massing)
    const crownCenterX = trunkOriginX + tree.canopyCenter[0];
    const crownCenterY = trunkBaseY + tree.canopyCenter[1] + 0.12 * S;
    const crownCenterZ = trunkOriginZ + tree.canopyCenter[2];

    const puffConfigs = [
        { name: 'willow_canopy_dome', ox: 0.0, oy: 0.46, oz: 0.0, r: 1.38, sx: 1.32, sy: 0.76, sz: 1.28, mat: matLeafMain, seed: 101 },
        { name: 'willow_canopy_front_l', ox: -0.95, oy: 0.16, oz: 0.68, r: 1.05, sx: 1.24, sy: 0.74, sz: 1.18, mat: matLeafTip, seed: 102 },
        { name: 'willow_canopy_front_r', ox: 0.92, oy: 0.12, oz: 0.64, r: 1.02, sx: 1.22, sy: 0.72, sz: 1.20, mat: matLeafMain, seed: 103 },
        { name: 'willow_canopy_back_l', ox: -0.88, oy: 0.18, oz: -0.74, r: 1.06, sx: 1.20, sy: 0.76, sz: 1.22, mat: matLeafDeep, seed: 104 },
        { name: 'willow_canopy_back_r', ox: 0.86, oy: 0.20, oz: -0.68, r: 1.00, sx: 1.18, sy: 0.74, sz: 1.16, mat: matLeafMain, seed: 105 },
        { name: 'willow_canopy_apex', ox: 0.16, oy: 0.86, oz: -0.10, r: 0.92, sx: 1.28, sy: 0.68, sz: 1.22, mat: matLeafTip, seed: 106 }
    ];

    for (const pc of puffConfigs) {
        const puffGeo = makeSmoothBlob(pc.r * L.spread, {
            wSeg: lodSeg(14, 8),
            hSeg: lodSeg(10, 6),
            amp: 0.11,
            freq: 2.3,
            scaleX: pc.sx,
            scaleY: pc.sy,
            scaleZ: pc.sz,
            seed: pc.seed
        });
        const puff = markNamedPart(makeMesh(pc.name, puffGeo, pc.mat));
        puff.position.set(
            crownCenterX + pc.ox * L.spread,
            crownCenterY + pc.oy * S,
            crownCenterZ + pc.oz * L.spread
        );
        animGroup.add(puff);
    }

    // 5. Iconic Cascading Weeping Willow Frond Curtains (Outer + Inner Layers)
    const outerFrondCount = 18;
    const crownRimY = crownCenterY + 0.18 * S;
    for (let i = 0; i < outerFrondCount; i++) {
        const az = (i / outerFrondCount) * Math.PI * 2 + (rand() - 0.5) * 0.14;
        const ca = Math.cos(az), sa = Math.sin(az);
        const rStart = (1.18 + (i % 3) * 0.18) * L.spread;
        const rFlare = rStart + (0.46 + rand() * 0.22) * L.spread;
        const drapeLen = (L.trunkH * (0.56 + (i % 4) * 0.08)) * (0.92 + rand() * 0.16);
        const startY = crownRimY + ((i % 3) - 1) * 0.16 * S;
        const swayX = -sa * (0.08 + rand() * 0.08) * S;
        const swayZ = ca * (0.08 + rand() * 0.08) * S;

        const pts = [
            [crownCenterX + ca * (rStart * 0.86), startY + 0.12 * S, crownCenterZ + sa * (rStart * 0.86)],
            [crownCenterX + ca * rFlare, startY - drapeLen * 0.24, crownCenterZ + sa * rFlare],
            [crownCenterX + ca * (rFlare + 0.08 * S) + swayX * 0.6, startY - drapeLen * 0.64, crownCenterZ + sa * (rFlare + 0.08 * S) + swayZ * 0.6],
            [crownCenterX + ca * (rFlare - 0.05 * S) + swayX, Math.max(L.plinthTopY + 0.36 * S, startY - drapeLen), crownCenterZ + sa * (rFlare - 0.05 * S) + swayZ]
        ];
        const frondMat = i % 3 === 0 ? matLeafTip : matLeafMain;
        const frondGeo = makeTaperedTube(
            pts,
            [0.095 * S, 0.125 * S, 0.092 * S, 0.028 * S],
            lodSeg(10, 6),
            lodSeg(5, 4),
            { profile: 'ribbon', aspect: 2.1, normalHint: [ca, 0.15, sa] }
        );
        const frond = makeMesh(`willow_frond_outer_${i + 1}`, frondGeo, frondMat);
        animGroup.add(frond);
    }

    // Inner shaded willow curtains for lush 360-degree depth
    const innerFrondCount = 6;
    for (let i = 0; i < innerFrondCount; i++) {
        const az = (i / innerFrondCount) * Math.PI * 2 + 0.28;
        const ca = Math.cos(az), sa = Math.sin(az);
        const rInner = 0.86 * L.spread;
        const drapeLen = L.trunkH * (0.48 + (i % 2) * 0.10);
        const startY = crownCenterY - 0.02 * S;
        const pts = [
            [crownCenterX + ca * (rInner * 0.78), startY + 0.14 * S, crownCenterZ + sa * (rInner * 0.78)],
            [crownCenterX + ca * (rInner + 0.16 * S), startY - drapeLen * 0.35, crownCenterZ + sa * (rInner + 0.16 * S)],
            [crownCenterX + ca * (rInner + 0.12 * S), Math.max(L.plinthTopY + 0.52 * S, startY - drapeLen), crownCenterZ + sa * (rInner + 0.12 * S)]
        ];
        const innerGeo = makeTaperedTube(
            pts,
            [0.085 * S, 0.105 * S, 0.030 * S],
            lodSeg(8, 5),
            lodSeg(5, 4),
            { profile: 'ribbon', aspect: 1.9, normalHint: [ca, 0.1, sa] }
        );
        animGroup.add(makeMesh(`willow_frond_inner_${i + 1}`, innerGeo, matLeafDeep));
    }

    // 6. Grounded Understory Reeds & Grass Tufts (Strictly Inside Plinth)
    const tuftSpots = [
        [L.pondX - L.rPond * 0.82, L.pondZ + L.rPond * 0.56, 0.4],
        [L.pondX + L.rPond * 0.74, L.pondZ - L.rPond * 0.58, -0.8],
        [-1.18 * S, 0.96 * S, 1.2],
        [-1.32 * S, -0.74 * S, 2.4],
        [0.42 * S, -1.28 * S, -2.1]
    ];
    for (let t = 0; t < tuftSpots.length; t++) {
        const [tx, tz, baseRot] = tuftSpots[t];
        for (let b = 0; b < 3; b++) {
            const bang = baseRot + b * 2.09;
            const bH = (0.30 + b * 0.07) * S;
            const leanR = (0.12 + b * 0.04) * S;
            const bPts = [
                [tx, L.plinthTopY - 0.03 * S, tz],
                [tx + Math.cos(bang) * leanR * 0.5, L.plinthTopY + bH * 0.55, tz + Math.sin(bang) * leanR * 0.5],
                [tx + Math.cos(bang) * leanR, L.plinthTopY + bH, tz + Math.sin(bang) * leanR]
            ];
            const bladeGeo = makeTaperedTube(bPts, [0.032 * S, 0.022 * S, 0.006 * S], 5, 4, { profile: 'ribbon', aspect: 1.8 });
            animGroup.add(makeMesh(`willow_reed_${t + 1}_${b + 1}`, bladeGeo, b === 1 ? matLeafTip : matGrass));
        }
    }

    // 7. Optional Hero Asymmetric Vignette: Hanging Brass Lantern, Pond Stones, Lily Pads, Mushrooms & Trail Sign
    if (hasLanternAndStones) {
        // Dedicated low asymmetric lantern bough on front-left (-X, +Z)
        const boughStartY = trunkBaseY + L.trunkH * 0.62;
        const lanternX = -1.24 * S;
        const lanternZ = 1.06 * S;
        const boughTipY = boughStartY + 0.14 * S;
        const boughPts = [
            [trunkOriginX, boughStartY - 0.06 * S, trunkOriginZ],
            [-0.68 * S, boughStartY + 0.16 * S, 0.44 * S],
            [lanternX, boughTipY, lanternZ]
        ];
        const boughGeo = makeTaperedTube(boughPts, [0.11 * S, 0.075 * S, 0.045 * S], lodSeg(10, 6), lodSeg(7, 5));
        animGroup.add(markNamedPart(makeMesh('willow_lantern_bough', boughGeo, matBark)));

        // Hanging chain + sculpted hexagonal-feel vinyl brass & paper lantern
        const chainTopY = boughTipY - 0.02 * S;
        const lanternTopY = boughTipY - 0.42 * S;
        makeStrutBetween('willow_lantern_chain', [lanternX, chainTopY, lanternZ], [lanternX, lanternTopY, lanternZ], 0.014 * S, matDarkIron, { parent: animGroup, embed: 0.02 * S });

        const lanternCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0],
            [0.22 * S, 0],
            [0.24 * S, 0.03 * S],
            [0.14 * S, 0.11 * S],
            [0.05 * S, 0.16 * S],
            [0, 0.18 * S]
        ], lodSeg(12, 8)));
        const lanternCap = markNamedPart(makeMesh('willow_lantern_cap', lanternCapGeo, matBrass));
        lanternCap.position.set(lanternX, lanternTopY - 0.14 * S, lanternZ);
        animGroup.add(lanternCap);

        const lanternCoreGeo = makeLatheProfile([
            [0, 0],
            [0.13 * S, 0],
            [0.16 * S, 0.14 * S],
            [0.15 * S, 0.28 * S],
            [0.12 * S, 0.34 * S],
            [0, 0.34 * S]
        ], lodSeg(12, 8));
        const lanternCore = markNamedPart(makeMesh('willow_lantern_core', lanternCoreGeo, matLanternGlow, false));
        lanternCore.position.set(lanternX, lanternTopY - 0.46 * S, lanternZ);
        animGroup.add(lanternCore);

        const lanternBaseGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0],
            [0.05 * S, 0.02 * S],
            [0.18 * S, 0.06 * S],
            [0.19 * S, 0.10 * S],
            [0, 0.10 * S]
        ], lodSeg(12, 8)));
        const lanternBase = makeMesh('willow_lantern_base', lanternBaseGeo, matBrass);
        lanternBase.position.set(lanternX, lanternTopY - 0.54 * S, lanternZ);
        animGroup.add(lanternBase);

        for (let r = 0; r < 4; r++) {
            const ra = (r / 4) * Math.PI * 2 + Math.PI * 0.25;
            const rx = lanternX + Math.cos(ra) * 0.17 * S;
            const rz = lanternZ + Math.sin(ra) * 0.17 * S;
            makeStrutBetween(`willow_lantern_rib_${r + 1}`, [rx, lanternTopY - 0.14 * S, rz], [rx, lanternTopY - 0.46 * S, rz], 0.012 * S, matDarkIron, { parent: animGroup, embed: 0.015 * S });
        }

        // Mossy river stones around pond rim (clamped inside plinth)
        const stoneSpecs = [
            { x: L.pondX - L.rPond * 0.92, z: L.pondZ - 0.18 * S, r: 0.22 * S, sx: 1.35, sy: 0.62, sz: 1.05, ry: 0.4 },
            { x: L.pondX + L.rPond * 0.48, z: L.pondZ + L.rPond * 0.72, r: 0.18 * S, sx: 1.25, sy: 0.56, sz: 1.12, ry: -0.6 },
            { x: -0.72 * S, z: 1.38 * S, r: 0.24 * S, sx: 1.40, sy: 0.48, sz: 1.15, ry: 0.2 }
        ];
        for (let si = 0; si < stoneSpecs.length; si++) {
            const st = stoneSpecs[si];
            const sGeo = makeSmoothBlob(st.r, { wSeg: 10, hSeg: 8, amp: 0.10, scaleX: st.sx, scaleY: st.sy, scaleZ: st.sz, seed: 200 + si });
            const sMesh = makeMesh(`willow_river_stone_${si + 1}`, sGeo, matStone);
            sMesh.position.set(st.x, L.plinthTopY + st.r * st.sy * 0.35, st.z);
            sMesh.rotation.y = st.ry;
            animGroup.add(sMesh);
        }

        // Floating lily pads on pond water
        const padPts = [];
        for (let k = 0; k <= 12; k++) {
            const a = 0.24 + (k / 12) * (Math.PI * 2 - 0.48);
            padPts.push([Math.cos(a) * 0.18 * S, Math.sin(a) * 0.18 * S]);
        }
        padPts.push([0, 0]);
        const padGeo = makeBeveledExtrude(padPts, 0.022 * S, 0.005 * S, { axis: 'y', cornerRadius: 0.01 * S });
        for (const [pi, px, pz, pry, ps] of [
            [1, L.pondX + 0.14 * S, L.pondZ + 0.10 * S, 0.6, 1.0],
            [2, L.pondX - 0.24 * S, L.pondZ - 0.12 * S, 2.3, 0.78]
        ]) {
            const pad = makeMesh(`willow_lily_pad_${pi}`, padGeo, matLeafMain);
            pad.position.set(px, L.plinthTopY + 0.036 * S, pz);
            pad.rotation.y = pry;
            pad.scale.set(ps, 1, ps);
            animGroup.add(pad);
        }
        padGeo.dispose();

        // Cluster of 3 plump vinyl root mushrooms nestled at trunk base
        const mushSpots = [
            [-0.64 * S, 0.38 * S, 0.11 * S, 0.18 * S, 0.08],
            [-0.82 * S, 0.26 * S, 0.08 * S, 0.13 * S, -0.12],
            [-0.70 * S, 0.16 * S, 0.065 * S, 0.10 * S, 0.14]
        ];
        for (let mi = 0; mi < mushSpots.length; mi++) {
            const [mx, mz, rCap, hStem, tilt] = mushSpots[mi];
            const stemGeo = makeLatheProfile([
                [0, 0],
                [rCap * 0.36, 0],
                [rCap * 0.28, hStem * 0.6],
                [rCap * 0.34, hStem],
                [0, hStem]
            ], 8);
            const stem = makeMesh(`willow_mushroom_stem_${mi + 1}`, stemGeo, matCream);
            stem.position.set(mx, L.plinthTopY - 0.02 * S, mz);
            stem.rotation.z = tilt;
            animGroup.add(stem);

            const capGeo = makeLatheProfile([
                [0, 0],
                [rCap, 0.01 * S],
                [rCap * 0.92, rCap * 0.45],
                [rCap * 0.48, rCap * 0.76],
                [0, rCap * 0.82]
            ], 10);
            const cap = makeMesh(`willow_mushroom_cap_${mi + 1}`, capGeo, matMushroom);
            cap.position.set(mx - Math.sin(tilt) * hStem * 0.85, L.plinthTopY + hStem * 0.84, mz);
            cap.rotation.z = tilt;
            animGroup.add(cap);
        }

        // Botanical garden trail marker post + 256px carved emblem decal
        const signX = -0.22 * S;
        const signZ = 1.56 * S;
        const signPost = makeMesh('willow_trail_post', makeRoundedBox(0.11 * S, 0.68 * S, 0.11 * S, 0.02 * S, 1, 2.5), matWoodSign);
        signPost.position.set(signX, L.plinthTopY + 0.30 * S, signZ);
        signPost.rotation.y = 0.18;
        animGroup.add(signPost);

        const signPlaque = markNamedPart(makeMesh('willow_trail_plaque', makeRoundedBox(0.46 * S, 0.26 * S, 0.06 * S, 0.018 * S, 2, 2.5), matWoodSign));
        signPlaque.position.set(signX, L.plinthTopY + 0.56 * S, signZ + 0.04 * S);
        signPlaque.rotation.set(-0.18, 0.18, 0);
        animGroup.add(signPlaque);

        const plaqueDecalMat = makeCanvasDecal('mat_willow_plaque_decal', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#4B321C';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = '#E2C285';
            ctx2d.lineWidth = 10;
            ctx2d.strokeRect(14, 14, w - 28, h - 28);
            ctx2d.fillStyle = '#8BD158';
            ctx2d.beginPath();
            ctx2d.arc(w * 0.24, h * 0.5, h * 0.24, 0, Math.PI * 2);
            ctx2d.fill();
            ctx2d.fillStyle = '#FFF6E5';
            ctx2d.font = 'bold 42px sans-serif';
            ctx2d.textAlign = 'left';
            ctx2d.textBaseline = 'middle';
            ctx2d.fillText('WILLOW', w * 0.42, h * 0.5, w * 0.52);
        }, { width: 512, height: 256, roughness: 0.48, metalness: 0.08 });
        mountSurfaceDecal('willow_trail_plaque_art', signPlaque, plaqueDecalMat, [0.40 * S, 0.20 * S], {
            face: '+z',
            surfaceOffset: 0.005 * S,
            conformToSurface: 'auto',
            parent: animGroup
        });
    }

    // 8. Standard Sockets & Low-Poly Analytical Colliders
    addSocket('front_entry', animGroup, [0, L.plinthTopY, L.rPlinth * 0.78], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('canopy_perch', animGroup, [crownCenterX, crownCenterY + 1.15 * S, crownCenterZ], [0, 0, 0], { accepts: ['vfx_status', 'prop_small'] });

    addCollider({
        name: 'col_willow_plinth',
        type: 'box',
        parentNode: animGroup,
        center: [0, L.plinthTopY * 0.5, 0],
        halfExtents: [L.rPlinth * 0.98, L.plinthTopY * 0.5, L.rPlinth * 0.92],
        layer: 'terrain'
    });
    addCollider({
        name: 'col_willow_trunk',
        type: 'capsule',
        parentNode: animGroup,
        center: [trunkOriginX, trunkBaseY + L.trunkH * 0.5, trunkOriginZ],
        radius: L.rTrunk * 1.15,
        height: L.trunkH,
        axis: 'y',
        layer: 'foliage'
    });
    addCollider({
        name: 'col_willow_canopy',
        type: 'sphere',
        parentNode: animGroup,
        center: [crownCenterX, crownCenterY + 0.15 * S, crownCenterZ],
        radius: 1.95 * L.spread,
        layer: 'foliage'
    });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'bottom-only',
        rigMetrics: {}
    });
}