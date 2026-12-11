// Asset: isometric_cliff_tile | Pack: modular_terrain | OpenPoly3D V1.0 Recipe
// 2m grid-locked vinyl_chibi isometric cliff tile with stratified rock, turf rim, optional waterfall/cairn & lantern pine.

export const meta = {
    id: 'isometric_cliff_tile',
    name: 'Isometric Cliff Tile',
    pack: 'modular_terrain',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_terrain_2m', 'walkable_plateau', 'night_beacon'],
    sceneTags: ['isometric', 'cliff', 'tile', 'terrain', 'modular', 'diorama', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'emerald_highland', options: ['emerald_highland', 'red_mesa', 'alpine_frost', 'obsidian_crag'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        cliffHeight: { type: 'number', group: 'proportion', default: 1.6, min: 1.0, max: 2.4, step: 0.2 },
        cliffFeature: { type: 'select', group: 'structure', default: 'waterfall_pool', options: ['waterfall_pool', 'stone_cairn', 'bare_ledge'] },
        hasPineAndLantern: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Emerald Waterfall Cliff', values: { colorway: 'emerald_highland', accentColor: '', cliffHeight: 1.6, cliffFeature: 'waterfall_pool', hasPineAndLantern: true, nightMode: false } },
        compact_min: { label: 'Low Bare Ledge', values: { colorway: 'emerald_highland', accentColor: '', cliffHeight: 1.0, cliffFeature: 'bare_ledge', hasPineAndLantern: false, nightMode: false } },
        grand_max: { label: 'Alpine Cascade Peak', values: { colorway: 'alpine_frost', accentColor: '', cliffHeight: 2.4, cliffFeature: 'waterfall_pool', hasPineAndLantern: true, nightMode: false } },
        night_or_state: { label: 'Obsidian Night Cairn', values: { colorway: 'obsidian_crag', accentColor: '#00E5FF', cliffHeight: 1.8, cliffFeature: 'stone_cairn', hasPineAndLantern: true, nightMode: true } },
        alt_silhouette: { label: 'Red Mesa Overlook', values: { colorway: 'red_mesa', accentColor: '#FF9E2C', cliffHeight: 2.0, cliffFeature: 'stone_cairn', hasPineAndLantern: false, nightMode: false } }
    },
    relatedAssets: ['isometric_cliff_corner', 'isometric_river_tile', 'isometric_stone_ramp', 'isometric_wooden_bridge'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, rand,
        inferWorldTerrainRoleProfile, makeMat, makeMesh, makeRoundedBox, makeRecessedPanel,
        makeFaceted, makeSmoothBlob, makeTaperedTube, makeStrutBetween,
        bakeConvexEdgeHighlight, makeVfxAlphaGradient, registerMaterialEffect,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['emerald_highland', 'red_mesa', 'alpine_frost', 'obsidian_crag'], 'emerald_highland');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const cliffHeight = clamp(options.cliffHeight, 1.0, 2.4, 1.6);
    const cliffFeature = pick(options.cliffFeature, ['waterfall_pool', 'stone_cairn', 'bare_ledge'], 'waterfall_pool');
    const hasPineAndLantern = options.hasPineAndLantern !== undefined ? Boolean(options.hasPineAndLantern) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, cliffHeight, cliffFeature, hasPineAndLantern, nightMode });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        emerald_highland: { bedrock: '#4E5560', rock: '#7A828E', strata: '#666E7A', turf: '#56A846', foliage: '#2E6F40', wood: '#7D512D', water: '#4EC5F1', foam: '#E9F8FF', glow: '#FF9E2C' },
        red_mesa: { bedrock: '#6D3E31', rock: '#B86644', strata: '#974F35', turf: '#C99B58', foliage: '#6B7E3E', wood: '#6E4726', water: '#4AB6C8', foam: '#F6EFE4', glow: '#FF9E2C' },
        alpine_frost: { bedrock: '#485666', rock: '#7B8A9C', strata: '#637385', turf: '#EEF5FB', foliage: '#356B63', wood: '#664834', water: '#66D4F8', foam: '#F4FAFF', glow: '#00E5FF' },
        obsidian_crag: { bedrock: '#262932', rock: '#3F4452', strata: '#313642', turf: '#4C5A4E', foliage: '#2B4B44', wood: '#543A28', water: '#38B8E0', foam: '#D8F2FF', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.emerald_highland;
    const glowHex = resolveHex(accentColor, pal.glow);

    const tileW = 2.0;
    const baseH = 0.28;
    const capH = 0.20;
    const midTotalH = Math.max(0.48, cliffHeight - baseH - capH);
    const tierCount = cliffHeight >= 2.0 ? 3 : 2;
    const tierH = midTotalH / tierCount;
    const L = strictLayout({
        tileW, halfW: tileW * 0.5, cliffH: cliffHeight,
        baseH, capH, midTotalH, tierCount, tierH,
        capBotY: cliffHeight - capH,
        smoothness: roleProfile.smoothness || 2.45
    });

    const matBedrock = makeMat('mat_cliff_bedrock', 'stone_mineral', {
        color: pal.bedrock, roughness: 0.90, metalness: 0.02, aoYRange: [0, L.cliffH], weathering: 'subtle'
    });
    const matRock = makeMat('mat_cliff_rock', 'stone_mineral', {
        color: pal.rock, roughness: 0.86, metalness: 0.03, aoYRange: [0, L.cliffH], weathering: 'subtle'
    });
    const matStrata = makeMat('mat_cliff_strata', 'stone_mineral', {
        color: pal.strata, roughness: 0.88, metalness: 0.03, aoYRange: [0, L.cliffH]
    });
    const matTurf = makeMat('mat_cliff_turf', 'primary_surface', {
        color: pal.turf, roughness: 0.82, metalness: 0.02
    });
    const matFoliage = makeMat('mat_cliff_foliage', 'primary_surface', {
        color: pal.foliage, roughness: 0.80, metalness: 0.02
    });
    const matWood = makeMat('mat_cliff_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.74, metalness: 0.02, microKind: 'bark'
    });
    const matIron = makeMat('mat_cliff_iron', 'metal_hardware', {
        color: '#3A414A', roughness: 0.28, metalness: 0.56, hdrMetalness: 0.86
    });
    const waterCaustics = makeVfxAlphaGradient('voronoi_caustics', { size: 256, wrap: 'repeat', seed: 19 });
    const matWater = makeMat('mat_cliff_water', 'glass_clear', {
        color: pal.water, roughness: 0.12, metalness: 0.08,
        map: waterCaustics, transparent: true, opacity: 0.86, depthWrite: false
    });
    registerMaterialEffect(matWater, { scrollUV: [0, 0.38] });
    const matFoam = makeMat('mat_cliff_foam', 'secondary_trim', {
        color: pal.foam, roughness: 0.42, metalness: 0.02
    });
    const matGlow = makeMat('mat_cliff_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.38,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.38, nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.emerald_highland;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_cliff_bedrock) matByName.mat_cliff_bedrock.color.set(p.bedrock);
        if (matByName.mat_cliff_rock) matByName.mat_cliff_rock.color.set(p.rock);
        if (matByName.mat_cliff_strata) matByName.mat_cliff_strata.color.set(p.strata);
        if (matByName.mat_cliff_turf) matByName.mat_cliff_turf.color.set(p.turf);
        if (matByName.mat_cliff_foliage) matByName.mat_cliff_foliage.color.set(p.foliage);
        if (matByName.mat_cliff_wood) matByName.mat_cliff_wood.color.set(p.wood);
        if (matByName.mat_cliff_water) matByName.mat_cliff_water.color.set(p.water);
        if (matByName.mat_cliff_foam) matByName.mat_cliff_foam.color.set(p.foam);
        if (matByName.mat_cliff_glow) {
            matByName.mat_cliff_glow.color.set(g);
            setDayEmissive(matByName.mat_cliff_glow, g, 0.38);
            setNightEmissive(matByName.mat_cliff_glow, g, 1.55);
        }
    });

    // Primary 1: Exact 2.000m x 2.000m grid-locked bedrock plinth with flat X/Z mating faces
    const baseGeo = makeRoundedBox(L.tileW, L.baseH, L.tileW, 0.035, { segments: 2, smoothness: L.smoothness, flatAxes: ['x', 'z'] });
    const baseMesh = markNamedPart(makeMesh('cliff_bedrock_plinth', baseGeo, matBedrock));
    baseMesh.position.set(0, L.baseH * 0.5, 0);
    animGroup.add(baseMesh);
    baseGeo.dispose();

    // Primary 2: Stratified mid cliff tiers (stepped slightly inward to avoid coplanar walls)
    for (let t = 0; t < L.tierCount; t++) {
        const inset = 0.035 + (t % 2) * 0.035 + t * 0.012;
        const wTier = L.tileW - inset * 2;
        const dTier = L.tileW - inset * 2;
        const hTier = L.tierH + 0.025;
        const yCenter = L.baseH + t * L.tierH + L.tierH * 0.5;
        const tGeo = bakeConvexEdgeHighlight(makeRoundedBox(wTier, hTier, dTier, 0.055, { segments: 2, smoothness: 2.35, taper: 0.96 }));
        const tMesh = markNamedPart(makeMesh(`cliff_strata_tier_${t + 1}`, tGeo, t % 2 === 0 ? matRock : matStrata));
        tMesh.position.set(0, yCenter, 0);
        animGroup.add(tMesh);
        tGeo.dispose();
    }

    // Primary 3: Chunky beveled top biome turf cap (kept inside 1.98m with zero overhang past 2.0m)
    const capGeo = makeRoundedBox(1.96, L.capH + 0.02, 1.96, 0.06, { segments: 2, smoothness: 2.35 });
    const capMesh = markNamedPart(makeMesh('cliff_turf_cap', capGeo, matTurf));
    capMesh.position.set(0, L.capBotY + L.capH * 0.5 - 0.01, 0);
    animGroup.add(capMesh);
    capGeo.dispose();

    // Secondary 1: Soft overhanging vinyl turf lip pillows along +Z cliff rim and flanks
    const lipGeo = makeSmoothBlob(0.18, { wSeg: 10, hSeg: 7, amp: 0.08, scaleX: 1.55, scaleY: 0.52, scaleZ: 0.95 });
    const lipCoords = [
        [-0.64, 0.80, 0.04], [-0.18, 0.82, -0.05], [0.28, 0.81, 0.06], [0.66, 0.79, -0.04],
        [0.81, 0.24, Math.PI * 0.5], [-0.81, -0.22, Math.PI * 0.5]
    ];
    for (const [idx, [lx, lz, ry]] of lipCoords.entries()) {
        if (cliffFeature === 'waterfall_pool' && Math.abs(lx) < 0.34 && lz > 0.65) continue;
        const lip = makeMesh(`cliff_turf_lip_${idx + 1}`, lipGeo, matTurf);
        lip.position.set(lx, L.cliffH - 0.08, lz);
        lip.rotation.set(0, ry, (rand() - 0.5) * 0.08);
        animGroup.add(lip);
    }
    lipGeo.dispose();

    // Secondary 2: Chiseled faceted rock outcrops embedded into +Z hero face, flanks, and -Z back
    const cragGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.DodecahedronGeometry(0.22, 0)));
    const cragSpecs = [
        [-0.64, L.baseH + L.midTotalH * 0.32, 0.81, 1.18, 1.35, 0.78, 0.15],
        [0.58, L.baseH + L.midTotalH * 0.56, 0.80, 1.25, 1.15, 0.76, -0.22],
        [-0.22, L.baseH + L.midTotalH * 0.66, 0.80, 0.95, 1.05, 0.70, 0.32],
        [0.80, L.baseH + L.midTotalH * 0.38, -0.34, 0.72, 1.30, 1.15, 0.18],
        [-0.80, L.baseH + L.midTotalH * 0.50, 0.16, 0.74, 1.22, 1.10, -0.14],
        [0.36, L.baseH + L.midTotalH * 0.44, -0.80, 1.15, 1.28, 0.72, 0.25],
        [-0.52, L.baseH + L.midTotalH * 0.30, -0.80, 1.05, 1.12, 0.70, -0.19]
    ];
    for (const [ci, [cx, cy, cz, sx, sy, sz, ry]] of cragSpecs.entries()) {
        if (cliffFeature === 'waterfall_pool' && Math.abs(cx) < 0.36 && cz > 0.65) continue;
        const crag = makeMesh(`cliff_face_crag_${ci + 1}`, cragGeo, ci % 2 === 0 ? matRock : matStrata);
        crag.position.set(cx, cy, cz);
        crag.scale.set(sx, sy, sz);
        crag.rotation.set((rand() - 0.5) * 0.14, ry, (rand() - 0.5) * 0.14);
        animGroup.add(crag);
    }
    cragGeo.dispose();

    // Secondary 3: Walkable top plateau stepping flagstones (top-down readability)
    const flagGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.32, 0.045, 0.24, 0.014, { segments: 1, smoothness: 2.5 }));
    const flagSpots = [
        [-0.14, -0.52, 0.14, 1.10, 0.95],
        [0.18, -0.22, -0.20, 0.92, 1.08],
        [-0.08, 0.16, 0.26, 1.04, 0.88],
        [0.24, 0.44, -0.12, 0.88, 0.92]
    ];
    for (const [fi, [fx, fz, ry, sx, sz]] of flagSpots.entries()) {
        if (cliffFeature === 'waterfall_pool' && Math.abs(fx) < 0.32 && fz > -0.05) continue;
        const flag = makeMesh(`cliff_flagstone_${fi + 1}`, flagGeo, fi % 2 === 0 ? matRock : matStrata);
        flag.position.set(fx, L.cliffH + 0.008, fz);
        flag.scale.set(sx, 1, sz);
        flag.rotation.y = ry;
        animGroup.add(flag);
    }
    flagGeo.dispose();

    // Structure Feature Branch: Waterfall Pool | Stone Cairn & Sign | Bare Ledge
    if (cliffFeature === 'waterfall_pool') {
        const poolRim = markNamedPart(makeMesh('cliff_spring_basin', makeRecessedPanel(0.76, 0.12, 0.86, 0.10, 0.07, 0.018, { upAxis: '+y' }), matRock));
        poolRim.position.set(0.02, L.cliffH - 0.01, 0.40);
        animGroup.add(poolRim);

        const poolWater = markNamedPart(makeMesh('cliff_pool_water', makeRoundedBox(0.54, 0.04, 0.68, 0.01, 1, 2.5), matWater, false));
        poolWater.position.set(0.02, L.cliffH + 0.022, 0.42);
        animGroup.add(poolWater);

        const fallPts = [
            [0.02, L.cliffH + 0.01, 0.72],
            [0.02, L.cliffH - 0.05, 0.87],
            [0.02, L.cliffH * 0.55, 0.91],
            [0.02, 0.08, 0.90]
        ];
        const fallGeo = makeTaperedTube(fallPts, [0.16, 0.17, 0.15, 0.19], 16, 8, {
            profile: 'ribbon', aspect: 0.24, normalHint: [0, 0, 1], capEnds: true
        });
        const fallMesh = markNamedPart(makeMesh('cliff_waterfall_cascade', fallGeo, matWater, false));
        animGroup.add(fallMesh);
        fallGeo.dispose();

        const splashGeo = makeSmoothBlob(0.11, { wSeg: 8, hSeg: 6, amp: 0.14, scaleX: 1.4, scaleY: 0.65, scaleZ: 1.1 });
        for (const [si, sx, sy, sz, sc] of [
            [1, 0.02, 0.07, 0.86, 1.15], [2, -0.15, 0.06, 0.87, 0.85], [3, 0.19, 0.06, 0.87, 0.82],
            [4, 0.02, L.cliffH - 0.02, 0.83, 0.72]
        ]) {
            const sp = makeMesh(`cliff_water_foam_${si}`, splashGeo, matFoam, false);
            sp.position.set(sx, sy, sz);
            sp.scale.setScalar(sc);
            animGroup.add(sp);
        }
        splashGeo.dispose();
    } else if (cliffFeature === 'stone_cairn') {
        const cairnSpecs = [
            [0.14, 0.12, 0.05, 0.24, 0.10, 0.22, 0.10],
            [0.14, 0.12, 0.13, 0.18, 0.08, 0.16, -0.35],
            [0.14, 0.12, 0.20, 0.12, 0.07, 0.11, 0.55],
            [0.14, 0.12, 0.26, 0.07, 0.06, 0.07, 0.20]
        ];
        for (const [ki, [kx, kz, dy, w, h, d, ry]] of cairnSpecs.entries()) {
            const stGeo = bakeConvexEdgeHighlight(makeRoundedBox(w, h, d, 0.022, 2, 2.3));
            const st = makeMesh(`cliff_cairn_stone_${ki + 1}`, stGeo, ki % 2 === 0 ? matRock : matStrata);
            st.position.set(kx, L.cliffH + dy - 0.01, kz);
            st.rotation.y = ry;
            animGroup.add(st);
            stGeo.dispose();
        }
        const signPost = markNamedPart(makeMesh('cliff_trail_post', makeRoundedBox(0.08, 0.54, 0.08, 0.016, 1, 2.5), matWood));
        signPost.position.set(-0.24, L.cliffH + 0.24, 0.36);
        const signBoard = markNamedPart(makeMesh('cliff_trail_board', makeRoundedBox(0.38, 0.24, 0.05, 0.014, 2, 2.5), matWood));
        signBoard.position.set(-0.24, L.cliffH + 0.42, 0.40);
        animGroup.add(signPost, signBoard);

        const motifMat = makeCanvasDecal('mat_cliff_trail_decal', (ctx2d, w, h) => {
            drawCivilizationMotif(ctx2d, w, h, 'maritime_compass', { bgColor: pal.wood, primaryColor: '#F2E5C6', accentColor: glowHex });
        }, { width: 512, height: 512, roughness: 0.44, metalness: 0.12 });
        mountSurfaceDecal('cliff_trail_emblem', signBoard, motifMat, [0.22, 0.18], { face: '+z', surfaceOffset: 0.006, parent: animGroup });
    }

    // Hero Asymmetric Accent: Miniature Pine Tree & Overlook Trail Lantern
    if (hasPineAndLantern) {
        const tx = -0.52, tz = -0.46;
        const trunkPts = [[tx, L.cliffH - 0.04, tz], [tx + 0.02, L.cliffH + 0.20, tz - 0.01], [tx - 0.01, L.cliffH + 0.44, tz + 0.01]];
        const trunkGeo = makeTaperedTube(trunkPts, [0.095, 0.062, 0.036], 8, 8, { capEnds: true });
        const trunkMesh = markNamedPart(makeMesh('cliff_pine_trunk', trunkGeo, matWood));
        animGroup.add(trunkMesh);
        trunkGeo.dispose();

        const puffSpecs = [
            [tx, L.cliffH + 0.40, tz, 0.28, 1.08, 0.76, 1.05],
            [tx + 0.02, L.cliffH + 0.58, tz - 0.02, 0.22, 1.02, 0.82, 1.0],
            [tx - 0.01, L.cliffH + 0.74, tz, 0.15, 0.95, 0.92, 0.95]
        ];
        for (const [pi, [px, py, pz, rPuff, sx, sy, sz]] of puffSpecs.entries()) {
            const pGeo = makeSmoothBlob(rPuff, { wSeg: 10, hSeg: 8, amp: 0.10, scaleX: sx, scaleY: sy, scaleZ: sz, seed: 31 + pi });
            const pMesh = markNamedPart(makeMesh(`cliff_pine_canopy_${pi + 1}`, pGeo, matFoliage));
            pMesh.position.set(px, py, pz);
            animGroup.add(pMesh);
            pGeo.dispose();
        }

        const lx = 0.58, lz = 0.48;
        const lPost = markNamedPart(makeMesh('cliff_lantern_post', makeRoundedBox(0.065, 0.58, 0.065, 0.014, 1, 2.5), matWood));
        lPost.position.set(lx, L.cliffH + 0.26, lz);
        animGroup.add(lPost);

        makeStrutBetween('cliff_lantern_arm', [lx, L.cliffH + 0.50, lz], [lx - 0.16, L.cliffH + 0.50, lz + 0.06], 0.016, matIron, { parent: animGroup, embed: 0.02 });
        const lCap = makeMesh('cliff_lantern_cap', makeRoundedBox(0.14, 0.04, 0.14, 0.01, 1, 2.5), matIron);
        lCap.position.set(lx - 0.14, L.cliffH + 0.46, lz + 0.05);
        const lCore = markNamedPart(makeMesh('cliff_lantern_core', makeRoundedBox(0.09, 0.11, 0.09, 0.015, 1, 2.5), matGlow, false));
        lCore.position.set(lx - 0.14, L.cliffH + 0.39, lz + 0.05);
        const lBase = makeMesh('cliff_lantern_base', makeRoundedBox(0.11, 0.03, 0.11, 0.008, 1, 2.5), matIron);
        lBase.position.set(lx - 0.14, L.cliffH + 0.33, lz + 0.05);
        animGroup.add(lCap, lCore, lBase);
    }

    // Tertiary: Grounded cliff-base scree pebbles (y >= 0, strictly inside 2.0m grid) & top grass tufts
    const pebGeo = makeFaceted(new THREE.DodecahedronGeometry(0.085, 0));
    const pebSpots = [
        [-0.78, 0.86, 1.15, 0.62, 0.90], [-0.46, 0.88, 0.95, 0.55, 0.85],
        [0.48, 0.87, 1.10, 0.58, 0.95], [0.80, 0.84, 0.90, 0.65, 1.05],
        [0.86, -0.68, 1.05, 0.56, 0.92], [-0.84, -0.72, 1.12, 0.60, 0.88]
    ];
    for (const [bi, [bx, bz, sx, sy, sz]] of pebSpots.entries()) {
        const peb = makeMesh(`cliff_base_pebble_${bi + 1}`, pebGeo, bi % 2 === 0 ? matRock : matBedrock);
        peb.position.set(bx, 0.045, bz);
        peb.scale.set(sx, sy, sz);
        peb.rotation.y = bi * 1.1;
        animGroup.add(peb);
    }
    pebGeo.dispose();

    const tuftGeo = makeSmoothBlob(0.09, { wSeg: 8, hSeg: 6, amp: 0.14, scaleX: 1.2, scaleY: 0.72, scaleZ: 1.1 });
    const tuftSpots = [[-0.64, 0.34], [0.62, -0.44], [0.46, -0.66], [-0.22, -0.70]];
    for (const [gi, [gx, gz]] of tuftSpots.entries()) {
        const tuft = makeMesh(`cliff_grass_tuft_${gi + 1}`, tuftGeo, matFoliage);
        tuft.position.set(gx, L.cliffH + 0.025, gz);
        tuft.rotation.y = gi * 1.4;
        animGroup.add(tuft);
    }
    tuftGeo.dispose();

    // Sockets & Analytical Collider
    addSocket('tile_center', animGroup, [0, L.cliffH, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['prop_small'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['prop_small'] });
    addAutoCollider(animGroup, { name: 'col_cliff_tile', type: 'box', parentNode: animGroup, layer: 'terrain' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}