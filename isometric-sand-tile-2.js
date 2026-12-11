// Asset: isometric_sand_tile | Pack: modular_terrain | OpenPoly3D V1.0 Recipe
// 2m x 2m grid-locked isometric desert terrain block with stratified sandstone skirt, sculpted dunes, cactus, ruins, and desert lantern.

export const meta = {
    id: 'isometric_sand_tile',
    name: 'Isometric Sand Tile',
    pack: 'modular_terrain',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_terrain', 'isometric_tile', 'desert_biome'],
    sceneTags: ['isometric', 'sand', 'tile', 'desert', 'terrain', 'modular', 'dune', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 45, elevationDeg: 35, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'sahara_gold', options: ['sahara_gold', 'red_mesa', 'moonlit_oasis'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        tileHeight: { type: 'number', group: 'proportion', default: 0.64, min: 0.48, max: 0.88, step: 0.08 },
        rockCount: { type: 'number', group: 'structure', default: 3, min: 1, max: 5, step: 1 },
        hasRuinsAndLantern: { type: 'boolean', group: 'structure', default: true },
        hasCactusCluster: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Sahara Gold Tile', values: { colorway: 'sahara_gold', accentColor: '', tileHeight: 0.64, rockCount: 3, hasRuinsAndLantern: true, hasCactusCluster: true, nightMode: false } },
        compact_min: { label: 'Flat Dune Slab', values: { colorway: 'sahara_gold', accentColor: '', tileHeight: 0.48, rockCount: 1, hasRuinsAndLantern: false, hasCactusCluster: false, nightMode: false } },
        grand_max: { label: 'Grand Red Mesa', values: { colorway: 'red_mesa', accentColor: '', tileHeight: 0.88, rockCount: 5, hasRuinsAndLantern: true, hasCactusCluster: true, nightMode: false } },
        night_or_state: { label: 'Moonlit Oasis Night', values: { colorway: 'moonlit_oasis', accentColor: '#00E5FF', tileHeight: 0.72, rockCount: 4, hasRuinsAndLantern: true, hasCactusCluster: true, nightMode: true } },
        alt_silhouette: { label: 'Cactus Canyon Shelf', values: { colorway: 'red_mesa', accentColor: '#FF9E2C', tileHeight: 0.80, rockCount: 4, hasRuinsAndLantern: false, hasCactusCluster: true, nightMode: false } }
    },
    relatedAssets: ['isometric_oasis_tile', 'isometric_sandstone_cliff_tile', 'desert_sandstone_obelisk', 'arid_merchant_tent'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, rand,
        inferWorldTerrainRoleProfile, makeGroup, makeMat, makeMesh,
        makeRoundedBox, makeSmoothBlob, makeTaperedTube, makeLatheProfile,
        makeFaceted, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        drawCivilizationMotif, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['sahara_gold', 'red_mesa', 'moonlit_oasis'], 'sahara_gold');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const tileHeight = clamp(options.tileHeight, 0.48, 0.88, 0.64);
    const rockCount = clampInt(options.rockCount, 1, 5, 3);
    const hasRuinsAndLantern = options.hasRuinsAndLantern !== undefined ? Boolean(options.hasRuinsAndLantern) : true;
    const hasCactusCluster = options.hasCactusCluster !== undefined ? Boolean(options.hasCactusCluster) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, tileHeight, rockCount, hasRuinsAndLantern, hasCactusCluster, nightMode });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        sahara_gold: { sand: '#E6C687', sandstone: '#C48A54', bedrock: '#7A5438', rock: '#B88454', cactus: '#4E9A51', flower: '#FF7062', glaze: '#2FA3A8', brass: '#D4A24C', glow: '#FF9E2C' },
        red_mesa: { sand: '#DC9A66', sandstone: '#B05F3C', bedrock: '#6B3926', rock: '#9E5338', cactus: '#5A8F49', flower: '#FFB347', glaze: '#3B6FD6', brass: '#D4A24C', glow: '#FF9E2C' },
        moonlit_oasis: { sand: '#C8B99B', sandstone: '#7E726A', bedrock: '#4B4854', rock: '#6F6872', cactus: '#3B846B', flower: '#FF6B9D', glaze: '#2B8FA8', brass: '#B8C4D0', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.sahara_gold;
    const glowHex = resolveHex(accentColor, pal.glow);

    const bedrockH = tileHeight * 0.34;
    const stratumH = tileHeight * 0.30;
    const capH = tileHeight - bedrockH - stratumH;

    const L = strictLayout({
        tileW: 2.0,
        tileD: 2.0,
        baseH: tileHeight,
        bedrockH,
        stratumH,
        capH,
        topSurfaceY: tileHeight + 0.04,
        propBound: 0.88
    });

    const matSand = makeMat('mat_tile_sand', 'primary_surface', {
        color: pal.sand, roughness: 0.90, metalness: 0.01, microKind: 'stone', weathering: roleProfile.weatheringPreset
    });
    const matSandstone = makeMat('mat_tile_sandstone', 'stone_mineral', {
        color: pal.sandstone, roughness: 0.85, metalness: 0.02, aoYRange: [0, L.baseH]
    });
    const matBedrock = makeMat('mat_tile_bedrock', 'stone_mineral', {
        color: pal.bedrock, roughness: 0.89, metalness: 0.02, aoYRange: [0, L.baseH]
    });
    const matRock = makeMat('mat_tile_rock', 'stone_mineral', {
        color: pal.rock, roughness: 0.84, metalness: 0.03
    });
    const matCactus = makeMat('mat_tile_cactus', 'organic_skin', {
        color: pal.cactus, roughness: 0.56, metalness: 0.02
    });
    const matFlower = makeMat('mat_tile_flower', 'cloth_accent', {
        color: pal.flower, roughness: 0.44, metalness: 0.04
    });
    const matGlaze = makeMat('mat_tile_glaze', 'cloth_accent', {
        color: pal.glaze, roughness: 0.24, metalness: 0.08, clearcoat: 0.45, clearcoatRoughness: 0.18
    });
    const matBrass = makeMat('mat_tile_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
    });
    const matGlow = makeMat('mat_tile_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.30,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.30, nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.sahara_gold;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_tile_sand) matByName.mat_tile_sand.color.set(p.sand);
        if (matByName.mat_tile_sandstone) matByName.mat_tile_sandstone.color.set(p.sandstone);
        if (matByName.mat_tile_bedrock) matByName.mat_tile_bedrock.color.set(p.bedrock);
        if (matByName.mat_tile_rock) matByName.mat_tile_rock.color.set(p.rock);
        if (matByName.mat_tile_cactus) matByName.mat_tile_cactus.color.set(p.cactus);
        if (matByName.mat_tile_flower) matByName.mat_tile_flower.color.set(p.flower);
        if (matByName.mat_tile_glaze) matByName.mat_tile_glaze.color.set(p.glaze);
        if (matByName.mat_tile_brass) matByName.mat_tile_brass.color.set(p.brass);
        if (matByName.mat_tile_glow) {
            matByName.mat_tile_glow.color.set(g);
            setDayEmissive(matByName.mat_tile_glow, g, 0.30);
            setNightEmissive(matByName.mat_tile_glow, g, 1.55);
        }
    });

    const baseGroup = makeGroup('tile_base_strata');
    animGroup.add(baseGroup);

    const bedrockMesh = markNamedPart(makeMesh(
        'tile_bedrock_base',
        makeRoundedBox(L.tileW, L.bedrockH, L.tileD, 0.016, { segments: 2, smoothness: 2.5, flatAxes: ['x', 'z'] }),
        matBedrock
    ));
    bedrockMesh.position.set(0, L.bedrockH * 0.5, 0);
    baseGroup.add(bedrockMesh);

    const stratumMesh = markNamedPart(makeMesh(
        'tile_earth_stratum',
        makeRoundedBox(L.tileW - 0.024, L.stratumH, L.tileD - 0.024, 0.020, { segments: 2, smoothness: 2.4, flatAxes: ['x', 'z'] }),
        matSandstone
    ));
    stratumMesh.position.set(0, L.bedrockH + L.stratumH * 0.5, 0);
    baseGroup.add(stratumMesh);

    const sandCapMesh = markNamedPart(makeMesh(
        'tile_sand_cap',
        makeRoundedBox(L.tileW, L.capH, L.tileD, 0.028, { segments: 2, smoothness: 2.35, flatAxes: ['x', 'z'] }),
        matSand
    ));
    sandCapMesh.position.set(0, L.bedrockH + L.stratumH + L.capH * 0.5, 0);
    baseGroup.add(sandCapMesh);

    const cornerBlockGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24, L.stratumH * 0.72, 0.24, 0.024, 1, 2.5));
    for (const [ci, sx, sz] of [[1, 1, 1], [2, -1, 1], [3, 1, -1], [4, -1, -1]]) {
        const cb = makeMesh(`stratum_corner_${ci}`, cornerBlockGeo, matRock);
        cb.position.set(sx * 0.875, L.bedrockH + L.stratumH * 0.5, sz * 0.875);
        baseGroup.add(cb);
    }
    cornerBlockGeo.dispose();

    const duneMainGeo = makeSmoothBlob(0.58, { wSeg: 12, hSeg: 8, amp: 0.07, scaleX: 1.38, scaleY: 0.20, scaleZ: 1.15, seed: 11 });
    const duneMain = markNamedPart(makeMesh('sand_dune_main', duneMainGeo, matSand));
    duneMain.position.set(-0.12, L.baseH - 0.02, -0.14);
    duneMain.rotation.y = 0.35;
    animGroup.add(duneMain);
    duneMainGeo.dispose();

    const duneRearGeo = makeSmoothBlob(0.46, { wSeg: 10, hSeg: 8, amp: 0.08, scaleX: 1.25, scaleY: 0.24, scaleZ: 0.95, seed: 23 });
    const duneRear = makeMesh('sand_dune_rear', duneRearGeo, matSand);
    duneRear.position.set(0.28, L.baseH - 0.015, -0.32);
    duneRear.rotation.y = -0.45;
    animGroup.add(duneRear);
    duneRearGeo.dispose();

    const duneCrestGeo = makeSmoothBlob(0.42, { wSeg: 10, hSeg: 8, amp: 0.06, scaleX: 1.35, scaleY: 0.16, scaleZ: 0.82, seed: 37 });
    const duneCrest = makeMesh('sand_dune_crest', duneCrestGeo, matSand);
    duneCrest.position.set(0.22, L.baseH - 0.02, 0.34);
    duneCrest.rotation.y = 0.22;
    animGroup.add(duneCrest);
    duneCrestGeo.dispose();

    const rippleCoords = [
        [[-0.64, L.baseH - 0.004, 0.56], [-0.22, L.baseH + 0.014, 0.64], [0.24, L.baseH - 0.004, 0.58]],
        [[-0.70, L.baseH - 0.004, 0.22], [-0.30, L.baseH + 0.016, 0.30], [0.10, L.baseH - 0.004, 0.24]],
        [[-0.10, L.baseH - 0.004, 0.72], [0.28, L.baseH + 0.012, 0.76], [0.64, L.baseH - 0.004, 0.68]],
        [[0.26, L.baseH - 0.004, 0.04], [0.54, L.baseH + 0.012, 0.10], [0.76, L.baseH - 0.004, 0.02]]
    ];
    for (let i = 0; i < rippleCoords.length; i++) {
        const rGeo = makeTaperedTube(rippleCoords[i], [0.012, 0.028, 0.012], 10, 6, { profile: 'd_trim', normalHint: [0, 1, 0], capEnds: true });
        const rip = makeMesh(`sand_ripple_${i + 1}`, rGeo, matSand);
        animGroup.add(rip);
        rGeo.dispose();
    }

    const rockSlots = [
        [-0.56, -0.52, 0.20, 0.78, 1.15],
        [-0.30, -0.64, 0.15, 0.68, 1.05],
        [-0.68, -0.24, 0.14, 0.62, 0.95],
        [0.64, 0.42, 0.15, 0.66, 1.10],
        [-0.48, 0.58, 0.12, 0.58, 1.00]
    ];
    const rockBaseGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.DodecahedronGeometry(1.0, 0)));
    for (let i = 0; i < rockCount; i++) {
        const [rx, rz, rRad, sy, sx] = rockSlots[i];
        const bMesh = markNamedPart(makeMesh(`sand_boulder_${i + 1}`, rockBaseGeo, i % 2 === 0 ? matRock : matSandstone));
        bMesh.position.set(rx, L.baseH + rRad * sy * 0.48 - 0.02, rz);
        bMesh.scale.set(rRad * sx, rRad * sy, rRad * 0.92);
        bMesh.rotation.set((rand() - 0.5) * 0.18, i * 1.1 + rand() * 0.4, (rand() - 0.5) * 0.18);
        animGroup.add(bMesh);
    }
    rockBaseGeo.dispose();

    const pebbleGeo = makeFaceted(new THREE.DodecahedronGeometry(0.055, 0));
    const pebbleSlots = [[-0.14, 0.44], [0.46, 0.54], [-0.62, 0.12], [0.12, -0.58]];
    for (let i = 0; i < pebbleSlots.length; i++) {
        const peb = makeMesh(`sand_pebble_${i + 1}`, pebbleGeo, i % 2 === 0 ? matRock : matBedrock);
        peb.position.set(pebbleSlots[i][0], L.baseH + 0.012, pebbleSlots[i][1]);
        peb.scale.set(1.15, 0.52, 0.88);
        peb.rotation.y = i * 0.95 + rand() * 0.5;
        animGroup.add(peb);
    }
    pebbleGeo.dispose();

    const jarPairs = [
        [0.0, 0.0], [0.055, 0.0], [0.095, 0.06], [0.105, 0.13],
        [0.072, 0.20], [0.046, 0.24], [0.062, 0.28], [0.044, 0.28], [0.0, 0.25]
    ];
    const jarGeo = makeLatheProfile(jarPairs, 12);
    const jarMesh = markNamedPart(makeMesh('desert_amphora', jarGeo, matGlaze));
    jarMesh.position.set(-0.22, L.baseH - 0.015, 0.44);
    jarMesh.rotation.set(0.14, 0.35, -0.18);
    animGroup.add(jarMesh);
    jarGeo.dispose();

    const collarGeo = new THREE.TorusGeometry(0.052, 0.011, 6, 12);
    const jarCollar = makeMesh('amphora_brass_collar', collarGeo, matBrass);
    jarCollar.position.set(-0.22 - 0.036, L.baseH + 0.215, 0.44 + 0.030);
    jarCollar.rotation.set(Math.PI * 0.5 + 0.14, 0.0, -0.18);
    animGroup.add(jarCollar);
    collarGeo.dispose();

    if (hasCactusCluster) {
        const cX = -0.44;
        const cZ = 0.04;
        const cBaseY = L.baseH - 0.025;

        const trunkPts = [[cX, cBaseY, cZ], [cX, cBaseY + 0.28, cZ], [cX, cBaseY + 0.56, cZ]];
        const trunkGeo = makeTaperedTube(trunkPts, [0.072, 0.088, 0.076], 10, 10, { capEnds: true });
        const cactusTrunk = markNamedPart(makeMesh('cactus_main_trunk', trunkGeo, matCactus));
        animGroup.add(cactusTrunk);
        trunkGeo.dispose();

        const capGeo = makeSmoothBlob(0.075, { wSeg: 8, hSeg: 6, amp: 0.04, scaleX: 1.0, scaleY: 0.85, scaleZ: 1.0 });
        const cactusCap = makeMesh('cactus_crown_cap', capGeo, matCactus);
        cactusCap.position.set(cX, cBaseY + 0.56, cZ);
        animGroup.add(cactusCap);

        const armLPts = [
            [cX + 0.04, cBaseY + 0.26, cZ],
            [cX + 0.16, cBaseY + 0.28, cZ + 0.02],
            [cX + 0.19, cBaseY + 0.44, cZ + 0.02]
        ];
        const armLGeo = makeTaperedTube(armLPts, [0.050, 0.054, 0.048], 10, 8, { capEnds: true });
        const armL = markNamedPart(makeMesh('cactus_arm_l', armLGeo, matCactus));
        animGroup.add(armL);
        armLGeo.dispose();

        const armRPts = [
            [cX - 0.04, cBaseY + 0.34, cZ],
            [cX - 0.15, cBaseY + 0.36, cZ - 0.02],
            [cX - 0.17, cBaseY + 0.50, cZ - 0.02]
        ];
        const armRGeo = makeTaperedTube(armRPts, [0.044, 0.048, 0.042], 10, 8, { capEnds: true });
        const armR = markNamedPart(makeMesh('cactus_arm_r', armRGeo, matCactus));
        animGroup.add(armR);
        armRGeo.dispose();

        const budGeo = makeSmoothBlob(0.042, { wSeg: 8, hSeg: 6, amp: 0.10, scaleX: 1.1, scaleY: 0.78, scaleZ: 1.1 });
        const blossom = makeMesh('cactus_blossom', budGeo, matFlower);
        blossom.position.set(cX + 0.01, cBaseY + 0.635, cZ + 0.01);
        animGroup.add(blossom);

        const pupGeo = makeSmoothBlob(0.072, { wSeg: 8, hSeg: 6, amp: 0.05, scaleX: 0.92, scaleY: 1.35, scaleZ: 0.92 });
        const pup = makeMesh('cactus_pup_shoot', pupGeo, matCactus);
        pup.position.set(cX - 0.14, cBaseY + 0.08, cZ + 0.16);
        pup.rotation.z = 0.16;
        animGroup.add(pup);

        capGeo.dispose(); budGeo.dispose(); pupGeo.dispose();
    }

    if (hasRuinsAndLantern) {
        const rX = 0.42;
        const rZ = -0.40;
        const rBaseY = L.baseH - 0.02;

        const daisMesh = markNamedPart(makeMesh('ruin_sandstone_dais', makeRoundedBox(0.62, 0.10, 0.56, 0.018, 2, 2.5), matSandstone));
        daisMesh.position.set(rX, rBaseY + 0.05, rZ);
        animGroup.add(daisMesh);

        const steleMesh = markNamedPart(makeMesh('ruin_carved_stele', makeRoundedBox(0.32, 0.48, 0.12, 0.018, 2, 2.5, 0.92), matRock));
        steleMesh.position.set(rX - 0.08, rBaseY + 0.32, rZ - 0.08);
        animGroup.add(steleMesh);

        const motifMat = makeCanvasDecal('mat_stele_hieroglyph', (ctx2d, w, h) => {
            drawCivilizationMotif(ctx2d, w, h, 'arid_hieroglyph', {
                bgColor: pal.rock, primaryColor: pal.sand, accentColor: pal.brass
            });
        }, { width: 512, height: 512, roughness: 0.58, metalness: 0.10 });
        mountSurfaceDecal('stele_hieroglyph_decal', steleMesh, motifMat, [0.22, 0.30], {
            face: '+z', surfaceOffset: 0.005, parent: animGroup
        });

        const pillarMesh = markNamedPart(makeMesh('ruin_broken_pillar', makeRoundedBox(0.18, 0.32, 0.18, 0.022, 2, 2.5, 0.90), matSandstone));
        pillarMesh.position.set(rX + 0.18, rBaseY + 0.22, rZ + 0.08);
        pillarMesh.rotation.y = 0.25;
        animGroup.add(pillarMesh);

        const lanternX = rX + 0.18;
        const lanternZ = rZ + 0.08;
        const lanternY = rBaseY + 0.38;

        const lanternBase = makeMesh('desert_lantern_base', makeRoundedBox(0.14, 0.036, 0.14, 0.010, 1, 2.6), matBrass);
        lanternBase.position.set(lanternX, lanternY + 0.012, lanternZ);
        animGroup.add(lanternBase);

        const lanternCore = markNamedPart(makeMesh('desert_lantern_core', makeFaceted(new THREE.OctahedronGeometry(0.058, 0)), matGlow, false));
        lanternCore.position.set(lanternX, lanternY + 0.088, lanternZ);
        lanternCore.scale.set(0.88, 1.25, 0.88);
        animGroup.add(lanternCore);

        const lanternCap = makeMesh('desert_lantern_cap', makeRoundedBox(0.15, 0.038, 0.15, 0.012, 1, 2.5, 0.65), matBrass);
        lanternCap.position.set(lanternX, lanternY + 0.162, lanternZ);
        animGroup.add(lanternCap);
    }

    addSocket('tile_center', animGroup, [0, L.topSurfaceY, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_terrain'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_terrain'] });
    addSocket('front_entry', animGroup, [0, L.topSurfaceY, 1.0], [0, 0, 0], { accepts: ['modular_terrain'] });

    addAutoCollider(baseGroup, { name: 'col_tile_base', type: 'box', parentNode: animGroup, layer: 'terrain' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}