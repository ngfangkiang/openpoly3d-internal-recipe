// Asset: isometric_grass_block | Pack: modular_terrain | OpenPoly3D V1.0 Recipe
// 2x2m grid-locked vinyl chibi isometric grass block with stratified soil/bedrock, scalloped turf lip, wildflowers, and firefly lantern.

export const meta = {
    id: 'isometric_grass_block',
    name: 'Isometric Grass Block',
    pack: 'modular_terrain',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.42, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_terrain_tile', 'night_lantern', 'stackable_surface', 'equippable_sockets'],
    sceneTags: ['isometric', 'grass', 'block', 'terrain', 'tile', 'diorama', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 28, fillRatio: 0.72 },
    parameters: {
        season: { type: 'select', group: 'style', default: 'spring_meadow', options: ['spring_meadow', 'autumn_amber', 'frost_tundra'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        blockHeight: { type: 'number', group: 'proportion', default: 1.2, min: 0.8, max: 1.6, step: 0.2 },
        turfOverhang: { type: 'number', group: 'proportion', default: 0.24, min: 0.16, max: 0.34, step: 0.06 },
        hasSteppingStonesAndFlowers: { type: 'boolean', group: 'structure', default: true },
        hasCornerBoulders: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Spring Meadow Block',
            values: { season: 'spring_meadow', accentColor: '', blockHeight: 1.2, turfOverhang: 0.24, hasSteppingStonesAndFlowers: true, hasCornerBoulders: true, nightMode: false }
        },
        compact_min: {
            label: 'Low Bare Turf Tile',
            values: { season: 'spring_meadow', accentColor: '', blockHeight: 0.8, turfOverhang: 0.16, hasSteppingStonesAndFlowers: false, hasCornerBoulders: false, nightMode: false }
        },
        grand_max: {
            label: 'Tall Autumn Cliff Block',
            values: { season: 'autumn_amber', accentColor: '', blockHeight: 1.6, turfOverhang: 0.34, hasSteppingStonesAndFlowers: true, hasCornerBoulders: true, nightMode: false }
        },
        night_or_state: {
            label: 'Firefly Lantern Dusk',
            values: { season: 'spring_meadow', accentColor: '#00E5FF', blockHeight: 1.2, turfOverhang: 0.28, hasSteppingStonesAndFlowers: true, hasCornerBoulders: true, nightMode: true }
        },
        alt_silhouette: {
            label: 'Frost Tundra Path',
            values: { season: 'frost_tundra', accentColor: '#7BE8FF', blockHeight: 1.4, turfOverhang: 0.22, hasSteppingStonesAndFlowers: true, hasCornerBoulders: false, nightMode: false }
        }
    },
    relatedAssets: ['isometric_water_stream_block', 'isometric_stone_cliff_block', 'isometric_wooden_bridge_tile', 'isometric_pine_grove_tile'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeSmoothBlob, makeLatheProfile,
        makeTaperedTube, makeImplicitBlob, makeFaceted, bakeConvexEdgeHighlight,
        makeStrutBetween, makeGroundFoliageClump, makeFoliageAlphaTexture,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const season = pick(options.season, ['spring_meadow', 'autumn_amber', 'frost_tundra'], 'spring_meadow');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const blockHeight = clamp(options.blockHeight, 0.8, 1.6, 1.2);
    const turfOverhang = clamp(options.turfOverhang, 0.16, 0.34, 0.24);
    const hasSteppingStonesAndFlowers = options.hasSteppingStonesAndFlowers !== undefined ? Boolean(options.hasSteppingStonesAndFlowers) : true;
    const hasCornerBoulders = options.hasCornerBoulders !== undefined ? Boolean(options.hasCornerBoulders) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({
        season, accentColor, blockHeight, turfOverhang,
        hasSteppingStonesAndFlowers, hasCornerBoulders, nightMode
    });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, season
    });

    const PALETTES = {
        spring_meadow: {
            grass: '#56A846', grassLight: '#73C45B', soil: '#8A5A36', humus: '#684226',
            bedrock: '#6E7784', stone: '#8B94A0', wood: '#7C512E', flower: '#FF7B89',
            mushroom: '#D9434F', mineral: '#D4A24C', glow: '#FFBE42'
        },
        autumn_amber: {
            grass: '#C88438', grassLight: '#DFA24B', soil: '#7B4A2D', humus: '#5B3520',
            bedrock: '#676B75', stone: '#858382', wood: '#6A4224', flower: '#F2C14E',
            mushroom: '#C45A2C', mineral: '#C98F42', glow: '#FF9E2C'
        },
        frost_tundra: {
            grass: '#DCE9F2', grassLight: '#EEF6FC', soil: '#6D6560', humus: '#524D4A',
            bedrock: '#5F6E7E', stone: '#8A9BAA', wood: '#665344', flower: '#7CC7F5',
            mushroom: '#5E88C7', mineral: '#8FD3F4', glow: '#7BE8FF'
        }
    };
    const pal = PALETTES[season] || PALETTES.spring_meadow;
    const glowHex = resolveHex(accentColor, pal.glow);

    const bedrockRatio = 0.26;
    const turfH = turfOverhang;
    const bedrockH = Math.max(0.18, (blockHeight - turfH) * bedrockRatio);
    const soilH = Math.max(0.28, blockHeight - turfH - bedrockH + 0.04);

    const L = strictLayout({
        blockW: 2.0,
        blockD: 2.0,
        totalH: blockHeight,
        turfH,
        turfBotY: blockHeight - turfH,
        bedrockW: 1.936,
        bedrockD: 1.936,
        bedrockH,
        soilW: 1.964,
        soilD: 1.964,
        soilH,
        soilBotY: bedrockH - 0.02,
        humusW: 1.98,
        humusD: 1.98,
        humusH: 0.09,
        hasSteppingStonesAndFlowers,
        hasCornerBoulders
    });

    const aoRange = [0, L.totalH];
    const matBedrock = makeMat('mat_block_bedrock', 'stone_mineral', {
        color: pal.bedrock, roughness: 0.90, metalness: 0.02, microKind: 'stone', aoYRange: aoRange
    });
    const matSoil = makeMat('mat_block_soil', 'primary_surface', {
        color: pal.soil, roughness: 0.88, metalness: 0.02, microKind: 'stone', aoYRange: aoRange
    });
    const matHumus = makeMat('mat_block_humus', 'secondary_trim', {
        color: pal.humus, roughness: 0.86, metalness: 0.02, aoYRange: aoRange
    });
    const matGrass = makeMat('mat_block_grass', 'primary_surface', {
        color: pal.grass, roughness: 0.78, metalness: 0.02, aoYRange: aoRange
    });
    const matGrassLight = makeMat('mat_block_grass_mound', 'secondary_trim', {
        color: pal.grassLight, roughness: 0.76, metalness: 0.02, aoYRange: aoRange
    });
    const matStone = makeMat('mat_block_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.84, metalness: 0.03, microKind: 'stone'
    });
    const matWood = makeMat('mat_block_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.72, metalness: 0.03, microKind: 'bark'
    });
    const matMineral = makeMat('mat_block_mineral', 'metal_hardware', {
        color: pal.mineral, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
    });
    const matFlower = makeMat('mat_block_flower', 'cloth_accent', {
        color: pal.flower, roughness: 0.44, metalness: 0.04
    });
    const matMushroomCap = makeMat('mat_block_mushroom_cap', 'cloth_accent', {
        color: pal.mushroom, roughness: 0.40, metalness: 0.04
    });
    const matCream = makeMat('mat_block_cream', 'organic_skin', {
        color: '#FFF4E0', roughness: 0.52, metalness: 0.02
    });
    const matGlow = makeMat('mat_block_lantern_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.20,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.20,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    const tuftTex = makeFoliageAlphaTexture('grass_tuft', {
        size: 128, baseColor: pal.grass, tipColor: pal.grassLight
    });
    const matGrassTuft = makeMat('mat_block_grass_tuft', 'primary_surface', {
        color: '#FFFFFF', map: tuftTex, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.74, metalness: 0.02, aoBottom: 0.52
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.season] || PALETTES.spring_meadow;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_block_bedrock) matByName.mat_block_bedrock.color.set(p.bedrock);
        if (matByName.mat_block_soil) matByName.mat_block_soil.color.set(p.soil);
        if (matByName.mat_block_humus) matByName.mat_block_humus.color.set(p.humus);
        if (matByName.mat_block_grass) matByName.mat_block_grass.color.set(p.grass);
        if (matByName.mat_block_grass_mound) matByName.mat_block_grass_mound.color.set(p.grassLight);
        if (matByName.mat_block_stone) matByName.mat_block_stone.color.set(p.stone);
        if (matByName.mat_block_wood) matByName.mat_block_wood.color.set(p.wood);
        if (matByName.mat_block_mineral) matByName.mat_block_mineral.color.set(p.mineral);
        if (matByName.mat_block_flower) matByName.mat_block_flower.color.set(p.flower);
        if (matByName.mat_block_mushroom_cap) matByName.mat_block_mushroom_cap.color.set(p.mushroom);
        if (matByName.mat_block_lantern_glow) {
            matByName.mat_block_lantern_glow.color.set(g);
            setDayEmissive(matByName.mat_block_lantern_glow, g, 0.20);
            setNightEmissive(matByName.mat_block_lantern_glow, g, 1.55);
        }
    });

    const smoothVal = roleProfile.smoothness || 2.4;

    const bedrockMesh = markNamedPart(makeMesh(
        'block_bedrock_base',
        makeRoundedBox(L.bedrockW, L.bedrockH, L.bedrockD, 0.04, 2, smoothVal),
        matBedrock
    ));
    bedrockMesh.position.set(0, L.bedrockH * 0.5, 0);
    animGroup.add(bedrockMesh);

    const soilMesh = markNamedPart(makeMesh(
        'block_soil_stratum',
        makeRoundedBox(L.soilW, L.soilH, L.soilD, 0.045, 2, smoothVal),
        matSoil
    ));
    soilMesh.position.set(0, L.soilBotY + L.soilH * 0.5, 0);
    animGroup.add(soilMesh);

    const humusMesh = makeMesh(
        'block_humus_rim',
        makeRoundedBox(L.humusW, L.humusH, L.humusD, 0.032, 2, smoothVal),
        matHumus
    );
    humusMesh.position.set(0, L.turfBotY - L.humusH * 0.32, 0);
    animGroup.add(humusMesh);

    const turfMesh = markNamedPart(makeMesh(
        'block_grass_turf_cap',
        makeRoundedBox(L.blockW, L.turfH, L.blockD, 0.055, 2, 2.35),
        matGrass
    ));
    turfMesh.position.set(0, L.turfBotY + L.turfH * 0.5, 0);
    animGroup.add(turfMesh);

    const dripConfigs = [
        { offset: -0.58, w: 0.44, drop: 0.11 },
        { offset: 0.02, w: 0.52, drop: 0.14 },
        { offset: 0.58, w: 0.42, drop: 0.09 }
    ];
    const sideDefs = [
        { tag: 'f', axis: 'z', sgn: 1 },
        { tag: 'b', axis: 'z', sgn: -1 },
        { tag: 'l', axis: 'x', sgn: 1 },
        { tag: 'r', axis: 'x', sgn: -1 }
    ];
    for (const sDef of sideDefs) {
        for (const [idx, cfg] of dripConfigs.entries()) {
            const dropScale = Math.min(cfg.drop, L.soilH * 0.42);
            const lobeH = dropScale + 0.085;
            const lobeThick = 0.068;
            const wX = sDef.axis === 'z' ? cfg.w : lobeThick;
            const wZ = sDef.axis === 'z' ? lobeThick : cfg.w;
            const dripMesh = makeMesh(
                `turf_drip_${sDef.tag}_${idx + 1}`,
                makeRoundedBox(wX, lobeH, wZ, 0.028, 2, 2.3),
                matGrass
            );
            const jitter = (rand() - 0.5) * 0.04;
            const edgeCoord = sDef.sgn * (0.992 - lobeThick * 0.5);
            const px = sDef.axis === 'z' ? cfg.offset + jitter : edgeCoord;
            const pz = sDef.axis === 'z' ? edgeCoord : cfg.offset + jitter;
            dripMesh.position.set(px, L.turfBotY + 0.065 - lobeH * 0.5, pz);
            animGroup.add(dripMesh);
        }
    }

    const pebbleSpec = [
        { name: 'soil_pebble_f', pos: [-0.36, L.soilBotY + L.soilH * 0.42, 0.945], r: 0.085 },
        { name: 'soil_pebble_b', pos: [0.42, L.soilBotY + L.soilH * 0.36, -0.945], r: 0.092 },
        { name: 'soil_pebble_l', pos: [0.945, L.soilBotY + L.soilH * 0.50, 0.28], r: 0.082 },
        { name: 'soil_pebble_r', pos: [-0.945, L.soilBotY + L.soilH * 0.38, -0.34], r: 0.088 }
    ];
    for (const p of pebbleSpec) {
        const pGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(p.r, {
            wSeg: 8, hSeg: 6, amp: 0.14, scaleX: 1.15, scaleY: 0.78, scaleZ: 0.92, seed: Math.floor(rand() * 999)
        })), 0.10);
        const pMesh = makeMesh(p.name, pGeo, matStone);
        pMesh.position.set(p.pos[0], p.pos[1], p.pos[2]);
        pMesh.rotation.set((rand() - 0.5) * 0.25, rand() * Math.PI, (rand() - 0.5) * 0.25);
        animGroup.add(pMesh);
    }

    const mineralSpec = [
        { name: 'bedrock_mineral_f', pos: [0.44, L.bedrockH * 0.48, 0.935] },
        { name: 'bedrock_mineral_r', pos: [-0.935, L.bedrockH * 0.52, 0.38] }
    ];
    for (const m of mineralSpec) {
        const mGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(0.068, {
            wSeg: 7, hSeg: 5, amp: 0.18, scaleX: 1.3, scaleY: 0.72, scaleZ: 0.9, seed: Math.floor(rand() * 999)
        })), 0.14);
        const mMesh = makeMesh(m.name, mGeo, matMineral);
        mMesh.position.set(m.pos[0], m.pos[1], m.pos[2]);
        animGroup.add(mMesh);
    }

    const rootY = L.turfBotY - 0.06;
    const rootF = makeMesh(
        'soil_root_f',
        makeTaperedTube([[0.18, rootY, 0.90], [0.24, rootY - 0.12, 0.975], [0.34, rootY - 0.20, 0.968]], [0.028, 0.020, 0.010], 10, 7),
        matWood
    );
    const rootB = makeMesh(
        'soil_root_b',
        makeTaperedTube([[-0.22, rootY, -0.90], [-0.30, rootY - 0.13, -0.975], [-0.38, rootY - 0.22, -0.965]], [0.026, 0.018, 0.010], 10, 7),
        matWood
    );
    animGroup.add(rootF, rootB);

    const mound1 = makeMesh(
        'turf_mound_1',
        makeSmoothBlob(0.38, { wSeg: 12, hSeg: 8, amp: 0.08, scaleX: 1.25, scaleY: 0.24, scaleZ: 1.15, seed: 11 }),
        matGrassLight
    );
    mound1.position.set(-0.34, L.totalH - 0.018, -0.30);
    const mound2 = makeMesh(
        'turf_mound_2',
        makeSmoothBlob(0.32, { wSeg: 12, hSeg: 8, amp: 0.09, scaleX: 1.18, scaleY: 0.22, scaleZ: 1.28, seed: 27 }),
        matGrassLight
    );
    mound2.position.set(0.42, L.totalH - 0.016, 0.36);
    animGroup.add(mound1, mound2);

    const cloverMat = makeCanvasDecal('mat_turf_clover_decal', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        const patches = [
            [0.24, 0.28, 0.14], [0.74, 0.26, 0.11], [0.68, 0.72, 0.13], [0.28, 0.74, 0.10]
        ];
        for (const [ux, uy, ur] of patches) {
            const grd = ctx2d.createRadialGradient(ux * w, uy * h, 4, ux * w, uy * h, ur * w);
            grd.addColorStop(0, 'rgba(255, 255, 255, 0.16)');
            grd.addColorStop(1, 'rgba(255, 255, 255, 0.0)');
            ctx2d.fillStyle = grd;
            ctx2d.beginPath();
            ctx2d.arc(ux * w, uy * h, ur * w, 0, Math.PI * 2);
            ctx2d.fill();
        }
        ctx2d.fillStyle = 'rgba(255, 250, 220, 0.34)';
        const dots = [[0.22, 0.26], [0.26, 0.30], [0.72, 0.24], [0.69, 0.70], [0.30, 0.75], [0.64, 0.74]];
        for (const [dx, dy] of dots) {
            ctx2d.beginPath();
            ctx2d.arc(dx * w, dy * h, 7, 0, Math.PI * 2);
            ctx2d.fill();
        }
    }, { width: 512, height: 512, roughness: 0.80, metalness: 0.0 });
    mountSurfaceDecal('turf_clover_decal', turfMesh, cloverMat, [1.56, 1.56], {
        face: '+y', surfaceOffset: 0.0045, parent: animGroup
    });

    const tuftCoords = [
        [0.64, -0.58, 0.22, 0.20],
        [-0.68, 0.56, 0.24, 0.22],
        [0.58, 0.64, 0.20, 0.18],
        [-0.18, -0.70, 0.21, 0.19]
    ];
    for (const [ti, [tx, tz, tw, th]] of tuftCoords.entries()) {
        const tuft = makeGroundFoliageClump(`grass_tuft_${ti + 1}`, matGrassTuft, {
            blades: 5, width: tw, height: th, tiltDeg: 18
        });
        tuft.position.set(tx, L.totalH - 0.015, tz);
        tuft.rotation.y = rand() * Math.PI * 2;
        animGroup.add(tuft);
    }

    if (L.hasSteppingStonesAndFlowers) {
        const stepDefs = [
            { x: -0.34, z: 0.58, w: 0.36, d: 0.28, ry: 0.22 },
            { x: 0.06, z: 0.18, w: 0.42, d: 0.32, ry: -0.18 },
            { x: 0.44, z: -0.18, w: 0.34, d: 0.26, ry: 0.30 }
        ];
        for (const [si, st] of stepDefs.entries()) {
            const slab = markNamedPart(makeMesh(
                `stepping_stone_${si + 1}`,
                bakeConvexEdgeHighlight(makeRoundedBox(st.w, 0.075, st.d, 0.024, 2, 2.3), 0.08),
                matStone
            ));
            slab.position.set(st.x, L.totalH + 0.016, st.z);
            slab.rotation.set((rand() - 0.5) * 0.05, st.ry, (rand() - 0.5) * 0.05);
            animGroup.add(slab);
        }

        const flowerDefs = [
            { x: 0.62, z: 0.26, h: 0.18, rPetal: 0.058 },
            { x: 0.48, z: 0.42, h: 0.14, rPetal: 0.048 },
            { x: -0.58, z: 0.22, h: 0.16, rPetal: 0.052 }
        ];
        for (const [fi, fl] of flowerDefs.entries()) {
            const stem = makeMesh(
                `wildflower_stem_${fi + 1}`,
                makeTaperedTube([[0, -0.02, 0], [0.012, fl.h * 0.55, 0.008], [0.006, fl.h, 0.012]], [0.012, 0.010, 0.008], 8, 6),
                matGrass
            );
            stem.position.set(fl.x, L.totalH, fl.z);
            const petals = makeMesh(
                `wildflower_head_${fi + 1}`,
                makeSmoothBlob(fl.rPetal, { wSeg: 10, hSeg: 7, amp: 0.18, scaleX: 1.15, scaleY: 0.52, scaleZ: 1.15, seed: 50 + fi * 13 }),
                matFlower
            );
            petals.position.set(fl.x + 0.006, L.totalH + fl.h, fl.z + 0.012);
            const center = makeMesh(
                `wildflower_center_${fi + 1}`,
                makeSmoothBlob(fl.rPetal * 0.44, { wSeg: 8, hSeg: 6, amp: 0.06, scaleX: 1.0, scaleY: 0.7, scaleZ: 1.0 }),
                matGlow,
                false
            );
            center.position.set(fl.x + 0.006, L.totalH + fl.h + 0.018, fl.z + 0.012);
            animGroup.add(stem, petals, center);
        }

        const stalkGeo = makeLatheProfile([[0, 0], [0.032, 0], [0.026, 0.05], [0.020, 0.10], [0.024, 0.12], [0, 0.12]], 10);
        const capGeo = makeLatheProfile([[0, 0], [0.056, 0.006], [0.072, 0.024], [0.064, 0.054], [0.034, 0.074], [0, 0.080]], 12);
        const mushDefs = [
            { x: -0.14, z: -0.52, sc: 1.0, tiltZ: 0.10 },
            { x: 0.02, z: -0.60, sc: 0.72, tiltZ: -0.14 }
        ];
        for (const [mi, mu] of mushDefs.entries()) {
            const stGeo = stalkGeo.clone().scale(mu.sc, mu.sc, mu.sc);
            const cpGeo = capGeo.clone().scale(mu.sc, mu.sc, mu.sc);
            const stMesh = makeMesh(`toadstool_stalk_${mi + 1}`, stGeo, matCream);
            stMesh.position.set(mu.x, L.totalH - 0.015, mu.z);
            stMesh.rotation.z = mu.tiltZ;
            const cpMesh = makeMesh(`toadstool_cap_${mi + 1}`, cpGeo, matMushroomCap);
            cpMesh.position.set(mu.x - Math.sin(mu.tiltZ) * 0.105 * mu.sc, L.totalH - 0.015 + Math.cos(mu.tiltZ) * 0.105 * mu.sc, mu.z);
            cpMesh.rotation.z = mu.tiltZ;
            animGroup.add(stMesh, cpMesh);
        }
        stalkGeo.dispose();
        capGeo.dispose();
    }

    let heroBoulderMesh = null;
    if (L.hasCornerBoulders) {
        const boulderGeo = bakeConvexEdgeHighlight(makeFaceted(makeImplicitBlob([
            { op: 'add', pos: [0, 0.15, 0], r: [0.26, 0.19, 0.24] },
            { op: 'add', pos: [0.16, 0.09, 0.10], r: [0.15, 0.13, 0.14] },
            { op: 'sub', pos: [-0.14, 0.22, 0.14], r: 0.09 }
        ], { resolution: 14, blend: 0.06, noiseAmp: 0.015, seed: 42 })), 0.12);
        heroBoulderMesh = markNamedPart(makeMesh('corner_hero_boulder', boulderGeo, matStone));
        heroBoulderMesh.position.set(-0.56, L.totalH - 0.03, -0.54);
        animGroup.add(heroBoulderMesh);

        const rockA = makeMesh(
            'corner_rock_small_1',
            bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(0.12, { wSeg: 8, hSeg: 6, amp: 0.15, scaleX: 1.2, scaleY: 0.75, scaleZ: 1.0, seed: 71 })), 0.10),
            matStone
        );
        rockA.position.set(-0.74, L.totalH + 0.03, -0.22);
        const rockB = makeMesh(
            'corner_rock_small_2',
            bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(0.095, { wSeg: 8, hSeg: 6, amp: 0.14, scaleX: 1.1, scaleY: 0.8, scaleZ: 1.15, seed: 83 })), 0.10),
            matStone
        );
        rockB.position.set(-0.24, L.totalH + 0.025, -0.72);
        animGroup.add(rockA, rockB);

        const postX = -0.56;
        const postZ = -0.14;
        const postH = 0.62;
        const postMesh = markNamedPart(makeMesh(
            'trail_lantern_post',
            makeTaperedTube([[0, -0.04, 0], [0.01, postH * 0.55, 0.01], [0.02, postH, 0.02]], [0.042, 0.036, 0.030], 10, 8),
            matWood
        ));
        postMesh.position.set(postX, L.totalH, postZ);
        animGroup.add(postMesh);

        const armEndX = postX + 0.24;
        const armY = L.totalH + postH - 0.06;
        makeStrutBetween('trail_lantern_arm', [postX + 0.01, armY, postZ + 0.02], [armEndX, armY + 0.02, postZ + 0.02], 0.022, matWood, { parent: animGroup, embed: 0.02 });
        makeStrutBetween('trail_lantern_chain', [armEndX - 0.02, armY + 0.01, postZ + 0.02], [armEndX - 0.02, armY - 0.10, postZ + 0.02], 0.010, matMineral, { parent: animGroup, embed: 0.015 });

        const lanternCap = makeMesh(
            'trail_lantern_cap',
            makeLatheProfile([[0, 0], [0.088, 0], [0.072, 0.04], [0.022, 0.072], [0, 0.078]], 8),
            matMineral
        );
        lanternCap.position.set(armEndX - 0.02, armY - 0.16, postZ + 0.02);
        const lanternCore = markNamedPart(makeMesh(
            'trail_lantern_core',
            makeRoundedBox(0.11, 0.14, 0.11, 0.022, 2, 2.3),
            matGlow,
            false
        ));
        lanternCore.position.set(armEndX - 0.02, armY - 0.22, postZ + 0.02);
        const lanternBase = makeMesh(
            'trail_lantern_base',
            makeRoundedBox(0.135, 0.032, 0.135, 0.01, 2, 2.4),
            matMineral
        );
        lanternBase.position.set(armEndX - 0.02, armY - 0.30, postZ + 0.02);
        animGroup.add(lanternCap, lanternCore, lanternBase);
    }

    addSocket('tile_center', animGroup, [0, L.totalH, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup', 'vfx_status'] });
    addSocket('front_entry', animGroup, [0, L.totalH, 0.95], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['prop_small'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['prop_small'] });

    addAutoCollider([bedrockMesh, soilMesh, turfMesh], { name: 'col_grass_block_terrain', type: 'box', parentNode: animGroup, layer: 'terrain' });
    if (heroBoulderMesh) {
        addAutoCollider(heroBoulderMesh, { name: 'col_corner_boulder', type: 'box', parentNode: animGroup, layer: 'terrain' });
    }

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