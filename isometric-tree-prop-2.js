// Asset: isometric_tree_prop | Pack: nature | OpenPoly3D V1.0 Recipe
// Vinyl-Chibi Isometric Diorama Tree with Flared Branching Trunk, Cloud-Puff Canopy, & Asymmetric Trail Accents

export const meta = {
    id: 'isometric_tree_prop',
    name: 'Isometric Tree Prop',
    pack: 'nature',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.2, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['nature_prop', 'isometric_diorama', 'night_lantern', 'equippable_sockets'],
    sceneTags: ['tree', 'isometric', 'nature', 'forest', 'diorama', 'foliage', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        season: { type: 'select', group: 'style', default: 'spring_meadow', options: ['spring_meadow', 'autumn_amber', 'sakura_blossom', 'winter_frost'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        trunkHeight: { type: 'number', group: 'proportion', default: 3.1, min: 2.3, max: 4.1, step: 0.3 },
        foliageSpread: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 },
        canopyTiers: { type: 'number', group: 'structure', default: 4, min: 3, max: 5, step: 1 },
        hasLanternAndMushrooms: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Spring Meadow Tree',
            values: { season: 'spring_meadow', accentColor: '', trunkHeight: 3.1, foliageSpread: 1.0, canopyTiers: 4, hasLanternAndMushrooms: true, nightMode: false }
        },
        compact_min: {
            label: 'Frost Sapling',
            values: { season: 'winter_frost', accentColor: '', trunkHeight: 2.3, foliageSpread: 0.8, canopyTiers: 3, hasLanternAndMushrooms: false, nightMode: false }
        },
        grand_max: {
            label: 'Grand Autumn Oak',
            values: { season: 'autumn_amber', accentColor: '', trunkHeight: 4.1, foliageSpread: 1.25, canopyTiers: 5, hasLanternAndMushrooms: true, nightMode: false }
        },
        night_or_state: {
            label: 'Lantern Lit Sakura',
            values: { season: 'sakura_blossom', accentColor: '#FF9E2C', trunkHeight: 3.4, foliageSpread: 1.05, canopyTiers: 4, hasLanternAndMushrooms: true, nightMode: true }
        },
        alt_silhouette: {
            label: 'Wide Bare Amber',
            values: { season: 'autumn_amber', accentColor: '#00E5FF', trunkHeight: 2.9, foliageSpread: 1.15, canopyTiers: 5, hasLanternAndMushrooms: false, nightMode: false }
        }
    },
    relatedAssets: ['isometric_moss_boulder', 'isometric_wooden_bridge', 'isometric_forest_shrine', 'isometric_camp_lantern'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        seed, rand, clamp, clampInt, pick, resolveHex, strictLayout,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeSmoothBlob, makeLatheProfile,
        makeBranchingTree, makeGroundFoliageClump, makeFoliageAlphaTexture,
        makeStrutBetween, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addCollider, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const season = pick(options.season, ['spring_meadow', 'autumn_amber', 'sakura_blossom', 'winter_frost'], 'spring_meadow');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const trunkHeight = clamp(options.trunkHeight, 2.3, 4.1, 3.1);
    const foliageSpread = clamp(options.foliageSpread, 0.8, 1.25, 1.0);
    const canopyTiers = clampInt(options.canopyTiers, 3, 5, 4);
    const hasLanternAndMushrooms = options.hasLanternAndMushrooms !== undefined ? Boolean(options.hasLanternAndMushrooms) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ season, accentColor, trunkHeight, foliageSpread, canopyTiers, hasLanternAndMushrooms, nightMode });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, season
    });

    const PALETTES = {
        spring_meadow: {
            soil: '#6A4D38', turf: '#56A846', stone: '#7A828E', bark: '#6E4726', wood: '#9C6B3F',
            leafMain: '#429B44', leafLight: '#72C452', fruit: '#E04B4B', cap: '#D9434E', glow: '#FF9E2C'
        },
        autumn_amber: {
            soil: '#5E4230', turf: '#8C9B3E', stone: '#787B82', bark: '#5C3A21', wood: '#8E5E35',
            leafMain: '#D86A28', leafLight: '#F2A23A', fruit: '#F5C445', cap: '#C95A2B', glow: '#FF9E2C'
        },
        sakura_blossom: {
            soil: '#664B3D', turf: '#63AD54', stone: '#858B96', bark: '#5B4036', wood: '#966948',
            leafMain: '#F28CB1', leafLight: '#FFC2D9', fruit: '#FFF6E5', cap: '#E86A8D', glow: '#FFB85C'
        },
        winter_frost: {
            soil: '#5A5F6A', turf: '#DDEAF5', stone: '#7C8796', bark: '#52443C', wood: '#7D634E',
            leafMain: '#387A62', leafLight: '#E8F3FA', fruit: '#45B8E8', cap: '#5293C7', glow: '#00E5FF'
        }
    };
    const pal = PALETTES[season] || PALETTES.spring_meadow;
    const glowHex = resolveHex(accentColor, pal.glow);

    const hScale = trunkHeight / 3.1;
    const plinthBaseW = 2.65 * Math.sqrt(foliageSpread);
    const plinthBaseD = 2.65 * Math.sqrt(foliageSpread);
    const soilH = 0.24;
    const turfH = 0.14;
    const turfTopY = soilH + turfH - 0.02;

    const L = strictLayout({
        hScale,
        spread: foliageSpread,
        canopyTiers,
        hasLanternAndMushrooms,
        plinthW: plinthBaseW,
        plinthD: plinthBaseD,
        soilH,
        turfH,
        turfTopY,
        trunkH: trunkHeight,
        rTrunkBase: 0.30 * Math.sqrt(hScale),
        rCanopyMain: 1.08 * foliageSpread,
        canopyBaseY: turfTopY + trunkHeight * 0.78,
        canopyTopY: turfTopY + trunkHeight * 0.78 + 1.55 * foliageSpread
    });

    const matSoil = makeMat('mat_tree_soil', 'stone_mineral', {
        color: pal.soil, roughness: 0.90, metalness: 0.02, weathering: roleProfile.weatheringPreset || 'subtle'
    });
    const matTurf = makeMat('mat_tree_turf', 'primary_surface', {
        color: pal.turf, roughness: 0.84, metalness: 0.02, aoMode: 'warm', aoBottom: 0.68
    });
    const matStone = makeMat('mat_tree_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.02
    });
    const matBark = makeMat('mat_tree_bark', 'wood_natural', {
        color: pal.bark, roughness: 0.88, metalness: 0.02, microKind: 'bark', aoMode: 'warm', aoBottom: 0.56
    });
    const matWood = makeMat('mat_tree_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.72, metalness: 0.03
    });
    const matLeafMain = makeMat('mat_tree_leaf_main', 'primary_surface', {
        color: pal.leafMain, roughness: 0.78, metalness: 0.02, aoMode: 'warm', aoBottom: 0.62, aoTop: 1.06
    });
    const matLeafLight = makeMat('mat_tree_leaf_light', 'secondary_trim', {
        color: pal.leafLight, roughness: 0.74, metalness: 0.02, aoMode: 'warm', aoBottom: 0.72, aoTop: 1.08
    });
    const matFruit = makeMat('mat_tree_fruit', 'cloth_accent', {
        color: pal.fruit, roughness: 0.14, metalness: 0.08, surfaceFinish: 'glossy'
    });
    const matCap = makeMat('mat_mushroom_cap', 'cloth_accent', {
        color: pal.cap, roughness: 0.18, metalness: 0.06, surfaceFinish: 'glossy'
    });
    const matStem = makeMat('mat_mushroom_stem', 'organic_skin', {
        color: '#FFF6E5', roughness: 0.48, metalness: 0.02
    });
    const matBrass = makeMat('mat_lantern_brass', 'metal_hardware', {
        color: '#D4A24C', roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88
    });
    const matIron = makeMat('mat_lantern_iron', 'metal_hardware', {
        color: '#3A414A', roughness: 0.30, metalness: 0.56, hdrMetalness: 0.86
    });
    const matGlow = makeMat('mat_lantern_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.20,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.20,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    const grassAlphaTex = makeFoliageAlphaTexture('grass_tuft', {
        size: 256, seed: seed + 17, baseColor: pal.turf, tipColor: pal.leafLight
    });
    const matClump = makeMat('mat_ground_clump', 'primary_surface', {
        color: '#FFFFFF', map: grassAlphaTex, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.82, metalness: 0.02, aoBottom: 0.48
    });

    const signDecalMat = makeCanvasDecal('mat_trail_sign_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#8C5E36';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#D4A24C';
        ctx2d.lineWidth = 14;
        ctx2d.strokeRect(20, 20, w - 40, h - 40);
        ctx2d.fillStyle = '#FFF6E5';
        ctx2d.beginPath();
        ctx2d.arc(w * 0.26, h * 0.5, 42, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.fillStyle = pal.leafMain;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.26, h * 0.5, 28, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.fillStyle = '#FFF6E5';
        ctx2d.font = 'bold 58px sans-serif';
        ctx2d.textAlign = 'left';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('GROVE', w * 0.40, h * 0.38, w * 0.52);
        ctx2d.font = 'bold 42px sans-serif';
        ctx2d.fillStyle = '#F2C97D';
        ctx2d.fillText('TRAIL ->', w * 0.40, h * 0.66, w * 0.52);
    }, { width: 512, height: 256, roughness: 0.52, metalness: 0.06, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.season] || PALETTES.spring_meadow;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_tree_soil) matByName.mat_tree_soil.color.set(p.soil);
        if (matByName.mat_tree_turf) matByName.mat_tree_turf.color.set(p.turf);
        if (matByName.mat_tree_stone) matByName.mat_tree_stone.color.set(p.stone);
        if (matByName.mat_tree_bark) matByName.mat_tree_bark.color.set(p.bark);
        if (matByName.mat_tree_wood) matByName.mat_tree_wood.color.set(p.wood);
        if (matByName.mat_tree_leaf_main) matByName.mat_tree_leaf_main.color.set(p.leafMain);
        if (matByName.mat_tree_leaf_light) matByName.mat_tree_leaf_light.color.set(p.leafLight);
        if (matByName.mat_tree_fruit) matByName.mat_tree_fruit.color.set(p.fruit);
        if (matByName.mat_mushroom_cap) matByName.mat_mushroom_cap.color.set(p.cap);
        if (matByName.mat_lantern_glow) {
            matByName.mat_lantern_glow.color.set(g);
            setDayEmissive(matByName.mat_lantern_glow, g, 0.20);
            setNightEmissive(matByName.mat_lantern_glow, g, 1.55);
        }
    });

    // 1. Stepped Isometric Diorama Plinth (soil base + overhanging mossy turf cap)
    const soilPlinth = markNamedPart(makeMesh(
        'tree_plinth_soil',
        bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.soilH, L.plinthD, 0.14, 2, 2.35, 1.05)),
        matSoil
    ));
    soilPlinth.position.set(0, L.soilH * 0.5, 0);
    animGroup.add(soilPlinth);

    const turfCap = markNamedPart(makeMesh(
        'tree_plinth_turf',
        makeRoundedBox(L.plinthW + 0.12, L.turfH, L.plinthD + 0.12, 0.08, 2, 2.45, 0.96),
        matTurf
    ));
    turfCap.position.set(0, L.soilH + L.turfH * 0.5 - 0.02, 0);
    animGroup.add(turfCap);

    // Clamped decorative plinth pebbles
    const pebbleDefs = [
        [1, -0.78, 0.68, 0.16, 1.25, 0.68, 1.05],
        [2, 0.84, -0.62, 0.18, 1.30, 0.62, 1.12],
        [3, -0.66, -0.76, 0.14, 1.15, 0.72, 1.10],
        [4, 0.52, 0.82, 0.13, 1.20, 0.64, 0.95]
    ];
    for (const [idx, px, pz, rPebble, sx, sy, sz] of pebbleDefs) {
        const clampedX = Math.max(-(L.plinthW * 0.44), Math.min(L.plinthW * 0.44, px * Math.sqrt(L.spread)));
        const clampedZ = Math.max(-(L.plinthD * 0.44), Math.min(L.plinthD * 0.44, pz * Math.sqrt(L.spread)));
        const pebbleGeo = makeSmoothBlob(rPebble, { wSeg: 10, hSeg: 8, amp: 0.12, scaleX: sx, scaleY: sy, scaleZ: sz, seed: seed + idx * 13 });
        const pebble = makeMesh(`plinth_pebble_${idx}`, pebbleGeo, matStone);
        pebble.position.set(clampedX, L.turfTopY + rPebble * sy * 0.45, clampedZ);
        pebble.rotation.y = (rand() - 0.5) * Math.PI;
        animGroup.add(pebble);
    }

    // 2. Branching Vinyl Trunk with 1.65x Root Flare
    const tree = makeBranchingTree('tree_branching_trunk', matBark, {
        trunkHeight: L.trunkH,
        baseRadius: L.rTrunkBase,
        rootFlare: 1.65,
        branchCount: 5,
        subBranches: 2,
        lean: 0.07,
        seed: seed + 5
    });
    tree.group.position.set(0, L.turfTopY - 0.04, 0);
    markNamedPart(tree.trunkMesh);
    animGroup.add(tree.group);

    // Root moss cushions hugging base flare
    for (const [mi, mx, mz, rMoss] of [[1, -0.26, 0.24, 0.22], [2, 0.28, -0.22, 0.20]]) {
        const mossGeo = makeSmoothBlob(rMoss, { wSeg: 10, hSeg: 8, amp: 0.14, scaleX: 1.35, scaleY: 0.58, scaleZ: 1.15, seed: seed + 40 + mi });
        const moss = makeMesh(`root_moss_${mi}`, mossGeo, matTurf);
        moss.position.set(mx, L.turfTopY + 0.05, mz);
        moss.rotation.y = mi * 1.1;
        animGroup.add(moss);
    }

    // 3. Layered Cloud-Puff Vinyl Canopy (3-5 plump tiers + sunlit crown puffs)
    const canopyCenterY = L.turfTopY - 0.04 + tree.canopyCenter[1];
    const baseCanopySlots = [
        { pos: [0, canopyCenterY + 0.22 * L.spread, 0], r: 1.06 * L.spread, sx: 1.18, sy: 0.84, sz: 1.16, mat: matLeafMain },
        { pos: [0.68 * L.spread, canopyCenterY - 0.12 * L.spread, 0.46 * L.spread], r: 0.78 * L.spread, sx: 1.15, sy: 0.80, sz: 1.10, mat: matLeafMain },
        { pos: [-0.72 * L.spread, canopyCenterY - 0.06 * L.spread, 0.36 * L.spread], r: 0.82 * L.spread, sx: 1.12, sy: 0.82, sz: 1.14, mat: matLeafLight },
        { pos: [0.18 * L.spread, canopyCenterY - 0.10 * L.spread, -0.76 * L.spread], r: 0.84 * L.spread, sx: 1.16, sy: 0.80, sz: 1.12, mat: matLeafMain },
        { pos: [-0.52 * L.spread, canopyCenterY + 0.32 * L.spread, -0.44 * L.spread], r: 0.72 * L.spread, sx: 1.14, sy: 0.86, sz: 1.10, mat: matLeafLight }
    ];

    for (let i = 0; i < L.canopyTiers; i++) {
        const slot = baseCanopySlots[i];
        const puffGeo = makeSmoothBlob(slot.r, {
            wSeg: 14, hSeg: 10, amp: 0.11, freq: 2.2,
            scaleX: slot.sx, scaleY: slot.sy, scaleZ: slot.sz, seed: seed + 100 + i * 19
        });
        const puff = markNamedPart(makeMesh(`canopy_puff_${i + 1}`, puffGeo, slot.mat));
        puff.position.set(slot.pos[0], slot.pos[1], slot.pos[2]);
        animGroup.add(puff);
    }

    // Sunlit crown cap + back/side secondary tufts for 4-view silhouette richness
    const crownCapGeo = makeSmoothBlob(0.74 * L.spread, {
        wSeg: 14, hSeg: 10, amp: 0.10, scaleX: 1.20, scaleY: 0.76, scaleZ: 1.15, seed: seed + 188
    });
    const crownCap = markNamedPart(makeMesh('canopy_crown_highlight', crownCapGeo, matLeafLight));
    crownCap.position.set(0.14 * L.spread, canopyCenterY + 0.68 * L.spread, 0.08 * L.spread);
    animGroup.add(crownCap);

    const lowerRimGeo = makeSmoothBlob(0.56 * L.spread, {
        wSeg: 12, hSeg: 8, amp: 0.11, scaleX: 1.24, scaleY: 0.72, scaleZ: 1.12, seed: seed + 205
    });
    const lowerRim = makeMesh('canopy_back_tuft', lowerRimGeo, matLeafLight);
    lowerRim.position.set(0.62 * L.spread, canopyCenterY + 0.18 * L.spread, -0.48 * L.spread);
    animGroup.add(lowerRim);

    // Glossy seasonal berries / blossoms embedded across front, back & crown
    const berryGeo = makeSmoothBlob(0.11 * Math.sqrt(L.spread), { wSeg: 10, hSeg: 8, amp: 0.06, scaleX: 1.0, scaleY: 0.94, scaleZ: 1.0, seed: seed + 240 });
    const berryCoords = [
        [0.82 * L.spread, canopyCenterY - 0.16 * L.spread, 0.88 * L.spread],
        [-0.78 * L.spread, canopyCenterY + 0.04 * L.spread, 0.82 * L.spread],
        [0.24 * L.spread, canopyCenterY + 0.56 * L.spread, 0.64 * L.spread],
        [-0.36 * L.spread, canopyCenterY - 0.12 * L.spread, -0.96 * L.spread],
        [0.74 * L.spread, canopyCenterY + 0.22 * L.spread, -0.66 * L.spread],
        [-0.18 * L.spread, canopyCenterY + 0.92 * L.spread, -0.14 * L.spread]
    ];
    for (let bi = 0; bi < berryCoords.length; bi++) {
        const b = makeMesh(`canopy_berry_${bi + 1}`, berryGeo, matFruit);
        b.position.set(berryCoords[bi][0], berryCoords[bi][1], berryCoords[bi][2]);
        animGroup.add(b);
    }
    berryGeo.dispose();

    // 4. Grounded Understory Grass Clumps
    const clumpPositions = [
        [0.76, 0.24, 0.36, 0.34],
        [-0.48, 0.76, 0.32, 0.30],
        [-0.74, -0.34, 0.38, 0.35]
    ];
    for (let ci = 0; ci < clumpPositions.length; ci++) {
        const [cx, cz, cw, ch] = clumpPositions[ci];
        const clump = makeGroundFoliageClump(`ground_grass_clump_${ci + 1}`, matClump, {
            blades: 5, width: cw, height: ch, tiltDeg: 18, shadow: true
        });
        clump.position.set(
            Math.max(-(L.plinthW * 0.42), Math.min(L.plinthW * 0.42, cx * Math.sqrt(L.spread))),
            L.turfTopY - 0.02,
            Math.max(-(L.plinthD * 0.42), Math.min(L.plinthD * 0.42, cz * Math.sqrt(L.spread)))
        );
        clump.rotation.y = ci * 1.35;
        animGroup.add(clump);
    }

    // 5. Hero Asymmetric Accents: Hanging Brass Lantern, Toadstool Cluster & Trail Signpost
    const hookX = 0.78 * L.spread;
    const hookY = L.turfTopY + L.trunkH * 0.62;
    const hookZ = 0.34 * L.spread;

    if (L.hasLanternAndMushrooms) {
        // Side bough bridging trunk to lantern hook
        makeStrutBetween(
            'lantern_bough_arm',
            [0.08, L.turfTopY + L.trunkH * 0.52, 0.04],
            [hookX + 0.06, hookY + 0.02, hookZ + 0.02],
            [0.085, 0.048],
            matBark,
            { parent: animGroup, embed: 0.05 }
        );

        // Iron hanger chain
        const lanternTopY = hookY - 0.24;
        makeStrutBetween(
            'lantern_chain_link',
            [hookX, hookY + 0.02, hookZ],
            [hookX, lanternTopY + 0.02, hookZ],
            0.014,
            matIron,
            { parent: animGroup, embed: 0.025 }
        );

        // Watertight lathed brass lantern cap + base + glowing amber core
        const capGeo = makeLatheProfile([
            [0, 0.14], [0.05, 0.13], [0.15, 0.04], [0.16, 0.0], [0, 0.0]
        ], 14);
        const lanternCap = markNamedPart(makeMesh('hanging_lantern_cap', capGeo, matBrass));
        lanternCap.position.set(hookX, lanternTopY - 0.12, hookZ);
        animGroup.add(lanternCap);

        const coreGeo = makeLatheProfile([
            [0, 0.0], [0.10, 0.0], [0.12, 0.10], [0.10, 0.22], [0, 0.22]
        ], 14);
        const lanternCore = markNamedPart(makeMesh('hanging_lantern_core', coreGeo, matGlow, false));
        lanternCore.position.set(hookX, lanternTopY - 0.33, hookZ);
        animGroup.add(lanternCore);

        const baseGeo = makeLatheProfile([
            [0, 0.0], [0.06, 0.02], [0.13, 0.06], [0.13, 0.09], [0, 0.09]
        ], 14);
        const lanternBase = makeMesh('hanging_lantern_base', baseGeo, matBrass);
        lanternBase.position.set(hookX, lanternTopY - 0.40, hookZ);
        animGroup.add(lanternBase);

        // Stylized Toadstool Mushroom Cluster on left-front root flare
        const mushDefs = [
            [1, -0.56, 0.46, 0.22, 0.18, 0.055],
            [2, -0.74, 0.30, 0.15, 0.13, 0.042],
            [3, -0.44, 0.62, 0.13, 0.11, 0.038]
        ];
        for (const [mi, mx, mz, mH, rCap, rStem] of mushDefs) {
            const safeX = Math.max(-(L.plinthW * 0.42), Math.min(L.plinthW * 0.42, mx * Math.sqrt(L.spread)));
            const safeZ = Math.max(-(L.plinthD * 0.42), Math.min(L.plinthD * 0.42, mz * Math.sqrt(L.spread)));
            const stemGeo = makeLatheProfile([
                [0, 0], [rStem * 1.25, 0], [rStem * 0.92, mH * 0.55], [rStem * 0.85, mH], [0, mH]
            ], 10);
            const stem = makeMesh(`toadstool_stem_${mi}`, stemGeo, matStem);
            stem.position.set(safeX, L.turfTopY - 0.02, safeZ);
            const capBlob = makeSmoothBlob(rCap, { wSeg: 12, hSeg: 8, amp: 0.08, scaleX: 1.15, scaleY: 0.68, scaleZ: 1.15, seed: seed + 300 + mi });
            const cap = makeMesh(`toadstool_cap_${mi}`, capBlob, matCap);
            cap.position.set(safeX, L.turfTopY + mH - 0.01, safeZ);
            cap.rotation.set((rand() - 0.5) * 0.14, mi * 0.8, (rand() - 0.5) * 0.14);
            animGroup.add(stem, cap);
        }

        // Wooden Trail Signpost + 512px Decal Plaque on front-right plinth
        const signX = Math.min(L.plinthW * 0.36, 0.72 * Math.sqrt(L.spread));
        const signZ = Math.min(L.plinthD * 0.36, 0.72 * Math.sqrt(L.spread));
        const signPost = markNamedPart(makeMesh(
            'trail_sign_post',
            bakeConvexEdgeHighlight(makeRoundedBox(0.11, 0.78, 0.11, 0.022, 2, 2.4)),
            matWood
        ));
        signPost.position.set(signX, L.turfTopY + 0.36, signZ);
        signPost.rotation.set(0.03, -0.28, -0.04);
        animGroup.add(signPost);

        const signBoard = markNamedPart(makeMesh(
            'trail_sign_board',
            bakeConvexEdgeHighlight(makeRoundedBox(0.56, 0.28, 0.075, 0.018, 2, 2.45)),
            matWood
        ));
        signBoard.position.set(signX, L.turfTopY + 0.60, signZ + 0.04);
        signBoard.rotation.set(0.02, -0.28, 0.03);
        animGroup.add(signBoard);

        mountSurfaceDecal('trail_sign_face', signBoard, signDecalMat, [0.48, 0.22], {
            face: '+z', surfaceOffset: 0.0045, parent: animGroup
        });
    }

    // 6. Standard Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [0, L.turfTopY, L.plinthD * 0.42], [0, 0, 0], {
        accepts: ['prop_small', 'pickup']
    });
    addSocket('canopy_top', animGroup, [0, canopyCenterY + 1.25 * L.spread, 0], [0, 0, 0], {
        accepts: ['vfx_status', 'prop_small']
    });
    addSocket('branch_hang', animGroup, [hookX, hookY - 0.06, hookZ], [0, 0, 0], {
        accepts: ['prop_small', 'vfx_status']
    });

    addAutoCollider([soilPlinth, turfCap], { name: 'col_tree_plinth', type: 'box', parentNode: animGroup, layer: 'terrain' });
    addCollider({
        name: 'col_tree_trunk',
        type: 'capsule',
        parentNode: animGroup,
        center: [0, L.turfTopY + L.trunkH * 0.45, 0],
        radius: L.rTrunkBase * 1.15,
        height: L.trunkH * 0.9,
        axis: 'y',
        layer: 'foliage'
    });
    addCollider({
        name: 'col_tree_canopy',
        type: 'sphere',
        parentNode: animGroup,
        center: [0, canopyCenterY + 0.15 * L.spread, 0],
        radius: 1.35 * L.spread,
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