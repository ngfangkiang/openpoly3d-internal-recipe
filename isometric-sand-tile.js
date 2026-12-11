// Asset: isometric_sand_tile | Pack: modular_terrain | OpenPoly3D V1.0 Recipe
// 2x2m grid-locked isometric desert sand tile with stratified bedrock, sculpted dunes, oasis pool, obelisk & saguaro.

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
    affordances: ['modular_terrain_tile', 'isometric_diorama', 'night_glow_accent'],
    sceneTags: ['isometric', 'sand', 'tile', 'desert', 'dune', 'oasis', 'modular', 'terrain', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 45, elevationDeg: 35, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'golden_sahara', options: ['golden_sahara', 'terracotta_mesa', 'moonlit_oasis'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        tileDepth: { type: 'number', group: 'proportion', default: 0.48, min: 0.36, max: 0.64, step: 0.04 },
        duneHeight: { type: 'number', group: 'proportion', default: 0.18, min: 0.08, max: 0.30, step: 0.02 },
        rockCount: { type: 'number', group: 'structure', default: 4, min: 2, max: 6, step: 1 },
        hasOasisAndRuins: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Golden Sahara Oasis', values: { colorway: 'golden_sahara', accentColor: '', tileDepth: 0.48, duneHeight: 0.18, rockCount: 4, hasOasisAndRuins: true, nightMode: false } },
        compact_min: { label: 'Low Flat Dunes', values: { colorway: 'golden_sahara', accentColor: '', tileDepth: 0.36, duneHeight: 0.08, rockCount: 2, hasOasisAndRuins: false, nightMode: false } },
        grand_max: { label: 'Deep Terracotta Mesa', values: { colorway: 'terracotta_mesa', accentColor: '', tileDepth: 0.64, duneHeight: 0.30, rockCount: 6, hasOasisAndRuins: true, nightMode: false } },
        night_or_state: { label: 'Moonlit Relic Oasis', values: { colorway: 'moonlit_oasis', accentColor: '#00E5FF', tileDepth: 0.48, duneHeight: 0.20, rockCount: 4, hasOasisAndRuins: true, nightMode: true } },
        alt_silhouette: { label: 'Windy Red Mesa', values: { colorway: 'terracotta_mesa', accentColor: '#FF9E2C', tileDepth: 0.56, duneHeight: 0.26, rockCount: 5, hasOasisAndRuins: false, nightMode: false } }
    },
    relatedAssets: ['isometric_oasis_water_tile', 'isometric_sandstone_cliff_tile', 'desert_palm_tree_cluster', 'ancient_sandstone_obelisk'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, rand,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeSmoothBlob,
        makeLatheProfile, makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
        makeVfxAlphaGradient, registerMaterialEffect,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['golden_sahara', 'terracotta_mesa', 'moonlit_oasis'], 'golden_sahara');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const tileDepth = clamp(options.tileDepth, 0.36, 0.64, 0.48);
    const duneHeight = clamp(options.duneHeight, 0.08, 0.30, 0.18);
    const rockCount = clampInt(options.rockCount, 2, 6, 4);
    const hasOasisAndRuins = options.hasOasisAndRuins !== undefined ? Boolean(options.hasOasisAndRuins) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, tileDepth, duneHeight, rockCount, hasOasisAndRuins, nightMode });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        golden_sahara: {
            sandTop: '#E2C285', sandDune: '#ECD19A', strata: '#C48F59', bedrock: '#7A5238',
            rock: '#A87B52', ruinStone: '#D2B27C', cactus: '#4E9A4E', flower: '#FF7A6B',
            brass: '#D4A24C', water: '#4CC9D6', glow: '#FF9E2C'
        },
        terracotta_mesa: {
            sandTop: '#D99B66', sandDune: '#E6B17E', strata: '#B25E3B', bedrock: '#6B3424',
            rock: '#944C32', ruinStone: '#C98A5B', cactus: '#5A8F4A', flower: '#FFD166',
            brass: '#D4A24C', water: '#3FA8B5', glow: '#FF9E2C'
        },
        moonlit_oasis: {
            sandTop: '#B8B4C4', sandDune: '#CFCBD9', strata: '#6D6B82', bedrock: '#3D3D52',
            rock: '#5C5B70', ruinStone: '#9E9BB0', cactus: '#3B7D6E', flower: '#FF6B9D',
            brass: '#C8A65E', water: '#2FB8D4', glow: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.golden_sahara;
    const glowHex = resolveHex(accentColor, pal.glow);

    const capH = 0.11;
    const bedrockH = tileDepth * 0.42;
    const strataH = tileDepth - capH - bedrockH + 0.016;
    const L = strictLayout({
        tileW: 2.0,
        tileD: 2.0,
        tileDepth,
        capH,
        bedrockH,
        strataH,
        topY: tileDepth,
        duneHeight,
        rockCount,
        hasOasisAndRuins,
        smoothness: roleProfile.smoothness || 2.45
    });

    const matSandTop = makeMat('mat_sand_top', 'primary_surface', { color: pal.sandTop, roughness: 0.88, metalness: 0.02, aoMode: 'warm', microKind: 'stone' });
    const matSandDune = makeMat('mat_sand_dune', 'primary_surface', { color: pal.sandDune, roughness: 0.85, metalness: 0.02, aoMode: 'warm' });
    const matStrata = makeMat('mat_strata_mid', 'stone_mineral', { color: pal.strata, roughness: 0.89, metalness: 0.02, aoMode: 'warm', aoYRange: [0, L.tileDepth] });
    const matBedrock = makeMat('mat_bedrock', 'stone_mineral', { color: pal.bedrock, roughness: 0.91, metalness: 0.02, aoMode: 'warm', aoYRange: [0, L.tileDepth] });
    const matRock = makeMat('mat_desert_rock', 'stone_mineral', { color: pal.rock, roughness: 0.86, metalness: 0.03, microKind: 'stone' });
    const matRuinStone = makeMat('mat_ruin_stone', 'stone_mineral', { color: pal.ruinStone, roughness: 0.82, metalness: 0.03, microKind: 'stone' });
    const matCactus = makeMat('mat_cactus_green', 'primary_surface', { color: pal.cactus, roughness: 0.62, metalness: 0.02 });
    const matFlower = makeMat('mat_cactus_flower', 'cloth_accent', { color: pal.flower, roughness: 0.48, metalness: 0.02 });
    const matBrass = makeMat('mat_ruin_brass', 'metal_hardware', { color: pal.brass, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88 });
    const causticsTex = makeVfxAlphaGradient('voronoi_caustics', { size: 256, wrap: 'repeat', seed: 19, colorRamp: [pal.water, '#A6F4F9', '#EEFDFD'] });
    const matWater = makeMat('mat_oasis_water', 'glass_clear', {
        color: pal.water, map: causticsTex, roughness: 0.12, metalness: 0.10,
        transparent: true, opacity: 0.86, depthWrite: false
    });
    registerMaterialEffect(matWater, { scrollUV: [0.025, 0.018] });
    const matGlow = makeMat('mat_relic_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.50 : 0.30,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.30, nightEmissive: glowHex, nightEmissiveIntensity: 1.50, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.golden_sahara;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_sand_top) matByName.mat_sand_top.color.set(p.sandTop);
        if (matByName.mat_sand_dune) matByName.mat_sand_dune.color.set(p.sandDune);
        if (matByName.mat_strata_mid) matByName.mat_strata_mid.color.set(p.strata);
        if (matByName.mat_bedrock) matByName.mat_bedrock.color.set(p.bedrock);
        if (matByName.mat_desert_rock) matByName.mat_desert_rock.color.set(p.rock);
        if (matByName.mat_ruin_stone) matByName.mat_ruin_stone.color.set(p.ruinStone);
        if (matByName.mat_cactus_green) matByName.mat_cactus_green.color.set(p.cactus);
        if (matByName.mat_cactus_flower) matByName.mat_cactus_flower.color.set(p.flower);
        if (matByName.mat_ruin_brass) matByName.mat_ruin_brass.color.set(p.brass);
        if (matByName.mat_oasis_water) matByName.mat_oasis_water.color.set(p.water);
        if (matByName.mat_relic_glow) {
            matByName.mat_relic_glow.color.set(g);
            setDayEmissive(matByName.mat_relic_glow, g, 0.30);
            setNightEmissive(matByName.mat_relic_glow, g, 1.50);
        }
    });

    const bedrockGeo = makeRoundedBox(L.tileW, L.bedrockH, L.tileD, 0.012, { segments: 1, smoothness: L.smoothness, flatAxes: ['x', 'z'] });
    const bedrockMesh = markNamedPart(makeMesh('tile_bedrock_base', bedrockGeo, matBedrock));
    bedrockMesh.position.set(0, L.bedrockH * 0.5, 0);
    animGroup.add(bedrockMesh);
    bedrockGeo.dispose();

    const strataGeo = makeRoundedBox(L.tileW - 0.016, L.strataH, L.tileD - 0.016, 0.014, { segments: 1, smoothness: L.smoothness, flatAxes: ['x', 'z'] });
    const strataMesh = markNamedPart(makeMesh('tile_strata_mid', strataGeo, matStrata));
    strataMesh.position.set(0, L.bedrockH + L.strataH * 0.5 - 0.008, 0);
    animGroup.add(strataMesh);
    strataGeo.dispose();

    const capGeo = makeRoundedBox(L.tileW, L.capH, L.tileD, 0.022, { segments: 2, smoothness: L.smoothness, flatAxes: ['x', 'z'] });
    const capMesh = markNamedPart(makeMesh('tile_sand_cap', capGeo, matSandTop));
    capMesh.position.set(0, L.topY - L.capH * 0.5, 0);
    animGroup.add(capMesh);
    capGeo.dispose();

    const sideStoneGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.26, 0.068, 0.022, 0.008, 1, 2.5));
    const strataMidY = L.bedrockH + L.strataH * 0.45;
    for (const [si, sx, sz, ry] of [
        [1, -0.42, 0.985, 0],
        [2, 0.38, -0.985, Math.PI],
        [3, 0.985, 0.34, Math.PI * 0.5],
        [4, -0.985, -0.28, -Math.PI * 0.5]
    ]) {
        const st = makeMesh(`strata_stone_accent_${si}`, sideStoneGeo, matRock);
        st.position.set(sx, strataMidY + (si % 2 === 0 ? 0.022 : -0.018), sz);
        st.rotation.y = ry;
        animGroup.add(st);
    }
    sideStoneGeo.dispose();

    const mainDuneGeo = makeSmoothBlob(0.46, {
        wSeg: 14, hSeg: 10, amp: 0.11, freq: 2.1,
        scaleX: 1.42, scaleY: L.duneHeight / 0.46, scaleZ: 0.86, seed: 11
    });
    const mainDune = markNamedPart(makeMesh('sand_dune_main', mainDuneGeo, matSandDune));
    mainDune.position.set(-0.22, L.topY - 0.028, -0.22);
    mainDune.rotation.y = 0.44;
    animGroup.add(mainDune);
    mainDuneGeo.dispose();

    const subDuneGeo = makeSmoothBlob(0.36, {
        wSeg: 12, hSeg: 8, amp: 0.10, freq: 2.4,
        scaleX: 1.28, scaleY: (L.duneHeight * 0.72) / 0.36, scaleZ: 0.78, seed: 23
    });
    const subDune = markNamedPart(makeMesh('sand_dune_secondary', subDuneGeo, matSandDune));
    subDune.position.set(0.34, L.topY - 0.026, 0.34);
    subDune.rotation.y = 0.38;
    animGroup.add(subDune);
    subDuneGeo.dispose();

    const rippleDefs = [
        [[-0.76, L.topY - 0.004, 0.62], [-0.36, L.topY + 0.004, 0.56], [0.06, L.topY - 0.002, 0.66]],
        [[-0.68, L.topY - 0.004, 0.78], [-0.28, L.topY + 0.003, 0.72], [0.14, L.topY - 0.003, 0.80]],
        [[0.08, L.topY - 0.004, -0.68], [0.42, L.topY + 0.004, -0.60], [0.74, L.topY - 0.004, -0.66]],
        [[0.18, L.topY - 0.004, -0.80], [0.50, L.topY + 0.003, -0.74], [0.78, L.topY - 0.004, -0.78]]
    ];
    for (let i = 0; i < rippleDefs.length; i++) {
        const rGeo = makeTaperedTube(rippleDefs[i], [0.010, 0.022, 0.010], 10, 6, { profile: 'd_trim', aspect: 0.45, normalHint: [0, 1, 0] });
        const rMesh = makeMesh(`sand_wind_ripple_${i + 1}`, rGeo, matSandDune, false);
        animGroup.add(rMesh);
        rGeo.dispose();
    }

    const boulderSlots = [
        [-0.68, -0.18, 0.15, 0.78, 0.92],
        [0.64, 0.14, 0.13, 0.82, 0.86],
        [0.58, -0.62, 0.12, 0.72, 1.05],
        [-0.14, 0.68, 0.11, 0.74, 0.88],
        [-0.66, 0.56, 0.10, 0.80, 0.90],
        [0.12, -0.58, 0.11, 0.68, 0.96]
    ];
    const rockBaseGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(1.0, { wSeg: 7, hSeg: 5, amp: 0.14, seed: 37 })));
    for (let i = 0; i < L.rockCount; i++) {
        const [rx, rz, rad, sy, sz] = boulderSlots[i];
        const bMesh = makeMesh(`desert_boulder_${i + 1}`, rockBaseGeo, i % 2 === 0 ? matRock : matStrata);
        bMesh.position.set(rx, L.topY + rad * sy * 0.42 - 0.02, rz);
        bMesh.scale.set(rad * 1.12, rad * sy, rad * sz);
        bMesh.rotation.set((rand() - 0.5) * 0.16, i * 1.15, (rand() - 0.5) * 0.16);
        animGroup.add(bMesh);
    }
    rockBaseGeo.dispose();

    const pebbleGeo = makeFaceted(new THREE.DodecahedronGeometry(0.052, 0));
    const pebbleSlots = [[-0.54, -0.02], [0.50, 0.04], [0.46, -0.50], [-0.02, 0.56], [-0.74, -0.34]];
    for (let p = 0; p < pebbleSlots.length; p++) {
        const peb = makeMesh(`desert_pebble_${p + 1}`, pebbleGeo, p % 2 === 0 ? matRock : matBedrock);
        peb.position.set(pebbleSlots[p][0], L.topY + 0.012, pebbleSlots[p][1]);
        peb.scale.set(1.15, 0.52, 0.88);
        peb.rotation.y = p * 1.3;
        animGroup.add(peb);
    }
    pebbleGeo.dispose();

    if (L.hasOasisAndRuins) {
        const oasisX = 0.28, oasisZ = -0.18;
        const rimPts = [];
        const holePts = [];
        for (let i = 0; i < 10; i++) {
            const ang = (i / 10) * Math.PI * 2;
            const rOuterX = 0.34 + (i % 2) * 0.03;
            const rOuterZ = 0.27 + ((i + 1) % 2) * 0.025;
            rimPts.push([Math.cos(ang) * rOuterX, Math.sin(ang) * rOuterZ]);
            holePts.push([Math.cos(ang) * (rOuterX - 0.065), Math.sin(ang) * (rOuterZ - 0.065)]);
        }
        const rimGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(rimPts, 0.075, 0.014, { axis: 'y', bevelSegments: 1, holes: [holePts] }));
        const oasisRim = markNamedPart(makeMesh('oasis_stone_rim', rimGeo, matRuinStone));
        oasisRim.position.set(oasisX, L.topY + 0.014, oasisZ);
        animGroup.add(oasisRim);
        rimGeo.dispose();

        const basinGeo = makeBeveledExtrude(holePts, 0.026, 0.004, { axis: 'y', bevelSegments: 1 });
        const oasisBasin = makeMesh('oasis_wet_basin', basinGeo, matBedrock, false);
        oasisBasin.position.set(oasisX, L.topY + 0.006, oasisZ);
        animGroup.add(oasisBasin);

        const waterSurface = markNamedPart(makeMesh('water_surface', basinGeo, matWater, false));
        waterSurface.position.set(oasisX, L.topY + 0.032, oasisZ);
        animGroup.add(waterSurface);
        basinGeo.dispose();

        const reedGeo = makeSmoothBlob(0.065, { wSeg: 8, hSeg: 6, amp: 0.14, scaleX: 1.0, scaleY: 1.45, scaleZ: 0.9, seed: 41 });
        for (const [ri, rx, rz] of [[1, oasisX + 0.28, oasisZ - 0.18], [2, oasisX - 0.24, oasisZ - 0.22]]) {
            const reed = makeMesh(`oasis_reed_tuft_${ri}`, reedGeo, matCactus);
            reed.position.set(rx, L.topY + 0.055, rz);
            reed.rotation.y = ri * 0.9;
            animGroup.add(reed);
        }
        reedGeo.dispose();

        const obX = -0.44, obZ = 0.28;
        const obPlinth = markNamedPart(makeMesh('ruin_obelisk_plinth', bakeConvexEdgeHighlight(makeRoundedBox(0.32, 0.08, 0.32, 0.014, 1, 2.5)), matRuinStone));
        obPlinth.position.set(obX, L.topY + 0.022, obZ);
        animGroup.add(obPlinth);

        const obShaftH = 0.44;
        const obShaft = markNamedPart(makeMesh('ruin_obelisk_shaft', bakeConvexEdgeHighlight(makeRoundedBox(0.20, obShaftH, 0.20, 0.016, 2, 2.5, 0.68)), matRuinStone));
        obShaft.position.set(obX, L.topY + 0.052 + obShaftH * 0.5, obZ);
        animGroup.add(obShaft);

        const obCollar = makeMesh('ruin_obelisk_collar', bakeConvexEdgeHighlight(makeRoundedBox(0.16, 0.034, 0.16, 0.008, 1, 2.6)), matBrass);
        obCollar.position.set(obX, L.topY + 0.052 + obShaftH - 0.01, obZ);
        animGroup.add(obCollar);

        const capLatheGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([[0, 0], [0.092, 0], [0.092, 0.015], [0, 0.125]], 4)));
        const obCap = markNamedPart(makeMesh('ruin_obelisk_cap', capLatheGeo, matBrass));
        obCap.position.set(obX, L.topY + 0.052 + obShaftH + 0.004, obZ);
        obCap.rotation.y = Math.PI * 0.25;
        animGroup.add(obCap);
        capLatheGeo.dispose();

        const relicGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.036, 0)));
        const relicGem = markNamedPart(makeMesh('ruin_relic_crystal', relicGeo, matGlow, false));
        relicGem.position.set(obX, L.topY + 0.052 + obShaftH * 0.68, obZ + 0.088);
        relicGem.scale.set(0.72, 1.35, 0.58);
        animGroup.add(relicGem);
        relicGeo.dispose();

        const hieroglyphMat = makeCanvasDecal('mat_sand_hieroglyph', (ctx2d, w, h) => {
            drawCivilizationMotif(ctx2d, w, h, 'arid_hieroglyph', {
                bgColor: pal.ruinStone, primaryColor: pal.brass, accentColor: pal.bedrock
            });
        }, { width: 512, height: 512, roughness: 0.42, metalness: 0.16 });
        mountSurfaceDecal('obelisk_front_glyph', obShaft, hieroglyphMat, [0.11, 0.16], {
            face: '+z', offsetUV: [0, -0.06], surfaceOffset: 0.005, conformToSurface: 'auto', parent: animGroup
        });

        const cacX = -0.52, cacZ = -0.52;
        const cacTrunkGeo = makeLatheProfile([
            [0, 0], [0.062, 0], [0.068, 0.08], [0.066, 0.26], [0.058, 0.34], [0.032, 0.37], [0, 0.38]
        ], 10);
        const cacTrunk = markNamedPart(makeMesh('desert_cactus_trunk', cacTrunkGeo, matCactus));
        cacTrunk.position.set(cacX, L.topY - 0.02, cacZ);
        animGroup.add(cacTrunk);
        cacTrunkGeo.dispose();

        const armLGeo = makeTaperedTube([
            [cacX + 0.04, L.topY + 0.14, cacZ],
            [cacX + 0.14, L.topY + 0.15, cacZ],
            [cacX + 0.15, L.topY + 0.27, cacZ]
        ], [0.034, 0.038, 0.030], 10, 8);
        const armL = makeMesh('desert_cactus_arm_l', armLGeo, matCactus);
        animGroup.add(armL);
        armLGeo.dispose();

        const armRGeo = makeTaperedTube([
            [cacX - 0.04, L.topY + 0.19, cacZ],
            [cacX - 0.13, L.topY + 0.20, cacZ],
            [cacX - 0.14, L.topY + 0.30, cacZ]
        ], [0.030, 0.034, 0.026], 10, 8);
        const armR = makeMesh('desert_cactus_arm_r', armRGeo, matCactus);
        animGroup.add(armR);
        armRGeo.dispose();

        const flowerGeo = makeSmoothBlob(0.030, { wSeg: 8, hSeg: 6, amp: 0.18, scaleX: 1.1, scaleY: 0.8, scaleZ: 1.1, seed: 53 });
        const cacFlower = makeMesh('desert_cactus_flower', flowerGeo, matFlower, false);
        cacFlower.position.set(cacX, L.topY + 0.36, cacZ);
        animGroup.add(cacFlower);
        flowerGeo.dispose();
    }

    addSocket('tile_center', animGroup, [0, L.topY, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_terrain'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_terrain'] });
    addAutoCollider([bedrockMesh, strataMesh, capMesh], { name: 'col_sand_tile_base', type: 'box', parentNode: animGroup, layer: 'terrain' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}