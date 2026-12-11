// Asset: isometric_grass_tile | Pack: modular_terrain | OpenPoly3D V1.0 Recipe
// Archetype: nature_structure (2.0m Grid-Locked Isometric Diorama Tile) | Rig: static_diorama
// Stratified 2x2m meadow plinth with beveled turf cap, stepping stones, wildflower tufts, and garden lantern.

export const meta = {
    id: 'isometric_grass_tile',
    name: 'Isometric Grass Tile',
    pack: 'modular_terrain',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_terrain_tile', 'grid_snap_2m', 'night_lantern'],
    sceneTags: ['isometric', 'grass', 'tile', 'terrain', 'meadow', 'modular', 'diorama', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 45, elevationDeg: 35, fillRatio: 0.72 },
    parameters: {
        season: { type: 'select', group: 'style', default: 'spring_meadow', options: ['spring_meadow', 'autumn_gold', 'mossy_highland', 'cherry_blossom'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        tileHeight: { type: 'number', group: 'proportion', default: 0.72, min: 0.48, max: 0.96, step: 0.12 },
        tuftCount: { type: 'number', group: 'structure', default: 6, min: 3, max: 9, step: 1 },
        hasStonePath: { type: 'boolean', group: 'structure', default: true },
        hasGardenLantern: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Spring Meadow Path',
            values: { season: 'spring_meadow', accentColor: '', tileHeight: 0.72, tuftCount: 6, hasStonePath: true, hasGardenLantern: true, nightMode: false }
        },
        compact_min: {
            label: 'Low Bare Turf',
            values: { season: 'spring_meadow', accentColor: '', tileHeight: 0.48, tuftCount: 3, hasStonePath: false, hasGardenLantern: false, nightMode: false }
        },
        grand_max: {
            label: 'Highland Lush Knoll',
            values: { season: 'mossy_highland', accentColor: '', tileHeight: 0.96, tuftCount: 9, hasStonePath: true, hasGardenLantern: true, nightMode: false }
        },
        night_or_state: {
            label: 'Blossom Dusk Lantern',
            values: { season: 'cherry_blossom', accentColor: '#FF9E2C', tileHeight: 0.72, tuftCount: 7, hasStonePath: true, hasGardenLantern: true, nightMode: true }
        },
        alt_silhouette: {
            label: 'Autumn Trail Post',
            values: { season: 'autumn_gold', accentColor: '#FFB74D', tileHeight: 0.84, tuftCount: 5, hasStonePath: false, hasGardenLantern: true, nightMode: false }
        }
    },
    relatedAssets: ['isometric_water_stream_tile', 'isometric_stone_cliff_tile', 'isometric_cobble_road_tile', 'isometric_oak_grove_tile'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, rand,
        inferWorldTerrainRoleProfile, makeMat, makeMesh, makeRoundedBox,
        makeSmoothBlob, makeLatheProfile, makeTaperedTube, makeStrutBetween,
        makeFaceted, bakeConvexEdgeHighlight, makeFoliageAlphaTexture,
        makeGroundFoliageClump, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const season = pick(options.season, ['spring_meadow', 'autumn_gold', 'mossy_highland', 'cherry_blossom'], 'spring_meadow');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const tileHeight = clamp(options.tileHeight, 0.48, 0.96, 0.72);
    const tuftCount = clampInt(options.tuftCount, 3, 9, 6);
    const hasStonePath = options.hasStonePath !== undefined ? Boolean(options.hasStonePath) : true;
    const hasGardenLantern = options.hasGardenLantern !== undefined ? Boolean(options.hasGardenLantern) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ season, accentColor, tileHeight, tuftCount, hasStonePath, hasGardenLantern, nightMode });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, season
    });

    const PALETTES = {
        spring_meadow: {
            turf: '#56A846', clover: '#3F8E3A', soil: '#7A5236', bedrock: '#525964',
            stone: '#8B949E', wood: '#8C5E36', petal: '#FFF6E5', core: '#FFD166',
            shroom: '#D94B4B', glow: '#FF9E2C'
        },
        autumn_gold: {
            turf: '#C48B3B', clover: '#9E622B', soil: '#6D482E', bedrock: '#4B4F58',
            stone: '#82878F', wood: '#734826', petal: '#FFE5B4', core: '#E86F3A',
            shroom: '#C95B34', glow: '#FFB74D'
        },
        mossy_highland: {
            turf: '#3D8450', clover: '#2B6842', soil: '#634A37', bedrock: '#454C56',
            stone: '#77828D', wood: '#6E4A2D', petal: '#D7F3FF', core: '#F4D35E',
            shroom: '#8E5EA2', glow: '#5CE1E6'
        },
        cherry_blossom: {
            turf: '#62B052', clover: '#489344', soil: '#7D553B', bedrock: '#595D68',
            stone: '#9198A3', wood: '#7D4E32', petal: '#FFB7C5', core: '#FFF0B3',
            shroom: '#E86A82', glow: '#FF9E2C'
        }
    };
    const pal = PALETTES[season] || PALETTES.spring_meadow;
    const glowHex = resolveHex(accentColor, pal.glow);

    const turfH = 0.16;
    const bedrockH = Math.max(0.14, tileHeight * 0.30);
    const soilH = Math.max(0.18, tileHeight - turfH - bedrockH + 0.03);
    const topY = tileHeight;
    const L = strictLayout({
        tileW: 2.0,
        tileD: 2.0,
        soilW: 1.976,
        bedrockW: 1.952,
        bedrockH,
        soilH,
        turfH,
        topY,
        knollX: -0.40,
        knollZ: -0.38,
        knollH: 0.11,
        lanternX: 0.46,
        lanternZ: -0.42
    });

    const matTurf = makeMat('mat_tile_turf', 'primary_surface', {
        color: pal.turf, roughness: 0.84, metalness: 0.02, aoMode: 'warm', aoBottom: 0.72, aoTop: 1.04
    });
    const matClover = makeMat('mat_tile_clover', 'primary_surface', {
        color: pal.clover, roughness: 0.80, metalness: 0.02, aoMode: 'warm'
    });
    const matSoil = makeMat('mat_tile_soil', 'stone_mineral', {
        color: pal.soil, roughness: 0.90, metalness: 0.02, microKind: roleProfile.primaryMicroKind || 'stone'
    });
    const matBedrock = makeMat('mat_tile_bedrock', 'stone_mineral', {
        color: pal.bedrock, roughness: 0.92, metalness: 0.02, microKind: 'stone'
    });
    const matStone = makeMat('mat_tile_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.86, metalness: 0.04, microKind: 'stone'
    });
    const matWood = makeMat('mat_tile_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.74, metalness: 0.02, microKind: 'wood'
    });
    const matBrass = makeMat('mat_tile_brass', 'metal_hardware', {
        color: '#D4A24C', roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88
    });
    const matIron = makeMat('mat_tile_iron', 'metal_hardware', {
        color: '#3A414A', roughness: 0.30, metalness: 0.56, hdrMetalness: 0.86
    });
    const matPetal = makeMat('mat_tile_petal', 'cloth_accent', {
        color: pal.petal, roughness: 0.48, metalness: 0.02
    });
    const matFlowerCore = makeMat('mat_tile_flower_core', 'secondary_trim', {
        color: pal.core, roughness: 0.42, metalness: 0.04
    });
    const matShroomCap = makeMat('mat_tile_shroom_cap', 'cloth_accent', {
        color: pal.shroom, roughness: 0.44, metalness: 0.02
    });
    const matShroomStem = makeMat('mat_tile_shroom_stem', 'organic_skin', {
        color: '#FFF6E5', roughness: 0.52, metalness: 0.02
    });
    const matGrassBlade = makeMat('mat_tile_grass_blade', 'primary_surface', {
        color: '#FFFFFF',
        map: makeFoliageAlphaTexture('grass_tuft', { size: 256, baseColor: pal.clover, tipColor: pal.turf }),
        alphaTest: 0.35,
        side: THREE.DoubleSide,
        roughness: 0.80,
        metalness: 0.02,
        aoBottom: 0.52
    });
    const matGlass = makeMat('mat_tile_lantern_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.12, metalness: 0.10, transparent: true, opacity: 0.36, depthWrite: false
    });
    const matLanternGlow = makeMat('mat_tile_lantern_core', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.25,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.season] || PALETTES.spring_meadow;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_tile_turf) matByName.mat_tile_turf.color.set(p.turf);
        if (matByName.mat_tile_clover) matByName.mat_tile_clover.color.set(p.clover);
        if (matByName.mat_tile_soil) matByName.mat_tile_soil.color.set(p.soil);
        if (matByName.mat_tile_bedrock) matByName.mat_tile_bedrock.color.set(p.bedrock);
        if (matByName.mat_tile_stone) matByName.mat_tile_stone.color.set(p.stone);
        if (matByName.mat_tile_wood) matByName.mat_tile_wood.color.set(p.wood);
        if (matByName.mat_tile_petal) matByName.mat_tile_petal.color.set(p.petal);
        if (matByName.mat_tile_flower_core) matByName.mat_tile_flower_core.color.set(p.core);
        if (matByName.mat_tile_shroom_cap) matByName.mat_tile_shroom_cap.color.set(p.shroom);
        if (matByName.mat_tile_lantern_core) {
            matByName.mat_tile_lantern_core.color.set(g);
            setDayEmissive(matByName.mat_tile_lantern_core, g, 0.25);
            setNightEmissive(matByName.mat_tile_lantern_core, g, 1.55);
        }
    });

    // Primary 3-strata 2.000m x 2.000m isometric block (stepped inward to avoid coplanar Z-fighting)
    const bedrockGeo = makeRoundedBox(L.bedrockW, L.bedrockH, L.bedrockW, 0.025, { segments: 2, smoothness: 2.35, flatAxes: ['x', 'z'] });
    const bedrockMesh = markNamedPart(makeMesh('tile_bedrock_strata', bedrockGeo, matBedrock));
    bedrockMesh.position.set(0, L.bedrockH * 0.5, 0);
    animGroup.add(bedrockMesh);
    bedrockGeo.dispose();

    const soilGeo = makeRoundedBox(L.soilW, L.soilH, L.soilW, 0.028, { segments: 2, smoothness: 2.40, flatAxes: ['x', 'z'] });
    const soilMesh = markNamedPart(makeMesh('tile_soil_strata', soilGeo, matSoil));
    soilMesh.position.set(0, L.bedrockH - 0.015 + L.soilH * 0.5, 0);
    animGroup.add(soilMesh);
    soilGeo.dispose();

    const turfGeo = makeRoundedBox(L.tileW, L.turfH, L.tileD, 0.036, { segments: 2, smoothness: 2.45, flatAxes: ['x', 'z'] });
    const turfMesh = markNamedPart(makeMesh('tile_grass_turf_cap', turfGeo, matTurf));
    turfMesh.position.set(0, L.topY - L.turfH * 0.5, 0);
    animGroup.add(turfMesh);
    turfGeo.dispose();

    // 4-sided cutaway geological pebbles embedded strictly inside [-0.996, +0.996]
    const strataPebbleGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.DodecahedronGeometry(0.055, 0)));
    const sideYMid = L.bedrockH + (L.soilH * 0.42);
    const sideHalf = L.soilW * 0.5 - 0.025;
    const sideSpecs = [
        [1, -0.46, sideYMid, sideHalf, 0], [2, 0.42, sideYMid - 0.05, sideHalf, 0.6],
        [3, 0.36, sideYMid + 0.02, -sideHalf, 1.2], [4, -0.50, sideYMid - 0.04, -sideHalf, 1.9],
        [5, sideHalf, sideYMid - 0.02, 0.38, 0.4], [6, sideHalf, sideYMid + 0.03, -0.44, 1.5],
        [7, -sideHalf, sideYMid + 0.01, -0.34, 2.2], [8, -sideHalf, sideYMid - 0.04, 0.48, 0.9]
    ];
    for (const [pi, px, py, pz, ry] of sideSpecs) {
        const peb = makeMesh(`strata_cutaway_pebble_${pi}`, strataPebbleGeo, pi % 2 === 0 ? matStone : matBedrock);
        peb.position.set(px, py, pz);
        peb.scale.set(1.15, 0.72, 0.92);
        peb.rotation.set((rand() - 0.5) * 0.3, ry, (rand() - 0.5) * 0.3);
        animGroup.add(peb);
    }
    strataPebbleGeo.dispose();

    // Corner turf knoll + mossy boulder trio (strictly inside +-0.84m)
    const knollGeo = makeSmoothBlob(0.42, { wSeg: 12, hSeg: 8, amp: 0.08, scaleX: 1.15, scaleY: 0.34, scaleZ: 1.05 });
    const knollMesh = markNamedPart(makeMesh('meadow_turf_knoll', knollGeo, matClover));
    knollMesh.position.set(L.knollX, L.topY - 0.03, L.knollZ);
    animGroup.add(knollMesh);
    knollGeo.dispose();

    const boulderGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.DodecahedronGeometry(0.16, 1)));
    const heroBoulder = markNamedPart(makeMesh('knoll_hero_boulder', boulderGeo, matStone));
    heroBoulder.position.set(L.knollX - 0.14, L.topY + 0.09, L.knollZ - 0.10);
    heroBoulder.scale.set(1.22, 0.84, 1.04);
    heroBoulder.rotation.set(0.08, 0.52, -0.06);
    animGroup.add(heroBoulder);

    const subRock1 = makeMesh('knoll_companion_rock_1', boulderGeo, matStone);
    subRock1.position.set(L.knollX + 0.08, L.topY + 0.06, L.knollZ - 0.18);
    subRock1.scale.set(0.68, 0.56, 0.64);
    subRock1.rotation.set(-0.06, 1.4, 0.10);
    animGroup.add(subRock1);

    const subRock2 = makeMesh('meadow_accent_rock_2', boulderGeo, matBedrock);
    subRock2.position.set(0.56, L.topY + 0.03, 0.52);
    subRock2.scale.set(0.62, 0.44, 0.54);
    subRock2.rotation.set(0.04, 2.3, -0.05);
    animGroup.add(subRock2);
    boulderGeo.dispose();

    // Tiny spotted toadstools tucked beside the knoll
    const stemProfile = [[0, 0], [0.022, 0.005], [0.016, 0.045], [0.018, 0.075], [0, 0.08]];
    const capProfile = [[0, 0.04], [0.056, 0.045], [0.052, 0.072], [0.030, 0.092], [0, 0.098]];
    const stemGeo = makeLatheProfile(stemProfile, 8);
    const capGeo = makeLatheProfile(capProfile, 10);
    for (const [mi, mx, mz, ms, tilt] of [
        [1, L.knollX + 0.18, L.knollZ + 0.12, 1.0, 0.12],
        [2, L.knollX + 0.27, L.knollZ + 0.04, 0.72, -0.15]
    ]) {
        const sMesh = makeMesh(`meadow_toadstool_stem_${mi}`, stemGeo, matShroomStem);
        sMesh.position.set(mx, L.topY - 0.01, mz);
        sMesh.scale.setScalar(ms);
        sMesh.rotation.z = tilt;
        const cMesh = makeMesh(`meadow_toadstool_cap_${mi}`, capGeo, matShroomCap);
        cMesh.position.set(mx - Math.sin(tilt) * 0.04 * ms, L.topY - 0.01 + 0.03 * ms, mz);
        cMesh.scale.setScalar(ms);
        cMesh.rotation.z = tilt;
        animGroup.add(sMesh, cMesh);
    }
    stemGeo.dispose();
    capGeo.dispose();

    // Optional curved flagstone stepping path
    if (hasStonePath) {
        const slabGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.DodecahedronGeometry(0.19, 1)));
        const pathNodes = [
            [-0.56, 0.62, 1.15, 0.92, 0.35],
            [-0.22, 0.30, 1.05, 0.88, -0.22],
            [0.14, 0.08, 1.18, 0.95, 0.18],
            [0.46, 0.34, 0.94, 0.82, 0.62],
            [0.64, 0.66, 0.86, 0.78, -0.40]
        ];
        for (const [idx, [sx, sz, scx, scz, ry]] of pathNodes.entries()) {
            const slab = markNamedPart(makeMesh(`stepping_flagstone_${idx + 1}`, slabGeo, matStone));
            slab.position.set(sx, L.topY - 0.008, sz);
            slab.scale.set(scx, 0.22, scz);
            slab.rotation.y = ry;
            animGroup.add(slab);
        }
        slabGeo.dispose();
    }

    // Grass tufts + wildflower clusters scattered strictly inside +-0.82m
    const tuftSpots = [
        [-0.64, 0.14], [-0.14, -0.66], [0.18, -0.58],
        [0.66, -0.06], [-0.58, -0.66], [0.06, 0.66],
        [0.68, 0.26], [-0.16, 0.68], [0.34, -0.18]
    ];
    const petalGeo = makeSmoothBlob(0.038, { wSeg: 7, hSeg: 6, amp: 0.10, scaleX: 1.18, scaleY: 0.45, scaleZ: 1.18 });
    const coreGeo = makeSmoothBlob(0.020, { wSeg: 6, hSeg: 5, amp: 0.05, scaleX: 1.0, scaleY: 0.72, scaleZ: 1.0 });
    const cloverGeo = makeSmoothBlob(0.085, { wSeg: 8, hSeg: 6, amp: 0.12, scaleX: 1.25, scaleY: 0.42, scaleZ: 1.15 });

    for (let i = 0; i < tuftCount; i++) {
        const [tx, tz] = tuftSpots[i % tuftSpots.length];
        const clump = makeGroundFoliageClump(`meadow_grass_tuft_${i + 1}`, matGrassBlade, {
            blades: 5, width: 0.18 + (i % 3) * 0.025, height: 0.15 + (i % 2) * 0.035, tiltDeg: 18
        });
        clump.position.set(tx, L.topY - 0.012, tz);
        clump.rotation.y = i * 1.15 + (rand() - 0.5) * 0.4;
        animGroup.add(clump);

        if (i % 2 === 0) {
            const clover = makeMesh(`meadow_clover_pad_${i + 1}`, cloverGeo, matClover);
            clover.position.set(tx + 0.04, L.topY + 0.008, tz - 0.03);
            clover.rotation.y = i * 0.8;
            animGroup.add(clover);
        }

        const fx = tx + (i % 2 === 0 ? -0.05 : 0.05);
        const fz = tz + (i % 2 === 0 ? 0.05 : -0.04);
        const stemH = 0.095 + (i % 3) * 0.022;
        const flowerStem = makeMesh(
            `wildflower_stem_${i + 1}`,
            makeTaperedTube([[0, -0.015, 0], [0.01, stemH * 0.55, 0.005], [0.018, stemH, 0.01]], [0.009, 0.006], 5, 5),
            matClover
        );
        flowerStem.position.set(fx, L.topY, fz);
        animGroup.add(flowerStem);

        const blossom = makeMesh(`wildflower_blossom_${i + 1}`, petalGeo, matPetal);
        blossom.position.set(fx + 0.018, L.topY + stemH, fz + 0.01);
        blossom.rotation.set((rand() - 0.5) * 0.25, i * 0.9, (rand() - 0.5) * 0.25);
        animGroup.add(blossom);

        const fCore = makeMesh(`wildflower_core_${i + 1}`, coreGeo, matFlowerCore);
        fCore.position.set(fx + 0.018, L.topY + stemH + 0.012, fz + 0.01);
        animGroup.add(fCore);
    }
    petalGeo.dispose();
    coreGeo.dispose();
    cloverGeo.dispose();

    // Optional asymmetric garden lantern & trail signpost
    if (hasGardenLantern) {
        const lx = L.lanternX;
        const lz = L.lanternZ;

        const postBase = markNamedPart(makeMesh('lantern_stone_plinth', makeRoundedBox(0.24, 0.10, 0.24, 0.02, 2, 2.4), matStone));
        postBase.position.set(lx, L.topY + 0.035, lz);
        animGroup.add(postBase);

        const postShaft = markNamedPart(makeMesh('lantern_timber_post', makeRoundedBox(0.085, 0.62, 0.085, 0.015, 2, 2.45), matWood));
        postShaft.position.set(lx, L.topY + 0.36, lz);
        animGroup.add(postShaft);

        const postCap = makeMesh('lantern_brass_finial', makeRoundedBox(0.11, 0.045, 0.11, 0.012, 2, 2.5), matBrass);
        postCap.position.set(lx, L.topY + 0.68, lz);
        animGroup.add(postCap);

        const armEndX = lx - 0.20;
        const armY = L.topY + 0.58;
        makeStrutBetween('lantern_cross_arm', [lx + 0.02, armY, lz], [armEndX - 0.02, armY, lz], 0.024, matWood, { parent: animGroup, embed: 0.02 });
        makeStrutBetween('lantern_diag_brace', [lx - 0.02, armY - 0.14, lz], [armEndX + 0.06, armY - 0.01, lz], 0.016, matIron, { parent: animGroup, embed: 0.02 });
        makeStrutBetween('lantern_hang_chain', [armEndX, armY - 0.01, lz], [armEndX, armY - 0.11, lz], 0.009, matIron, { parent: animGroup, embed: 0.015 });

        const hoodGeo = makeLatheProfile([[0, 0], [0.095, 0.005], [0.072, 0.038], [0.024, 0.065], [0, 0.078]], 10);
        const lanternHood = markNamedPart(makeMesh('lantern_brass_hood', hoodGeo, matBrass));
        lanternHood.position.set(armEndX, armY - 0.16, lz);
        animGroup.add(lanternHood);
        hoodGeo.dispose();

        const glassGeo = makeLatheProfile([[0, 0], [0.058, 0.005], [0.066, 0.06], [0.054, 0.115], [0, 0.12]], 10);
        const lanternGlass = makeMesh('lantern_glass_globe', glassGeo, matGlass, false);
        lanternGlass.position.set(armEndX, armY - 0.27, lz);
        animGroup.add(lanternGlass);
        glassGeo.dispose();

        const coreBulb = makeMesh('lantern_emissive_core', makeSmoothBlob(0.032, { wSeg: 8, hSeg: 6, amp: 0.06, scaleY: 1.25 }), matLanternGlow, false);
        coreBulb.position.set(armEndX, armY - 0.21, lz);
        animGroup.add(coreBulb);

        const baseCup = makeMesh('lantern_brass_cup', makeRoundedBox(0.10, 0.028, 0.10, 0.008, 1, 2.5), matBrass);
        baseCup.position.set(armEndX, armY - 0.28, lz);
        animGroup.add(baseCup);

        const signBoard = markNamedPart(makeMesh('trail_sign_plank', makeRoundedBox(0.30, 0.14, 0.038, 0.008, 2, 2.5), matWood));
        signBoard.position.set(lx + 0.08, L.topY + 0.42, lz + 0.055);
        signBoard.rotation.y = -0.18;
        animGroup.add(signBoard);

        const signDecalMat = makeCanvasDecal('mat_trail_sign_decal', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#5A3A22';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = '#E8C684';
            ctx2d.lineWidth = 10;
            ctx2d.strokeRect(14, 14, w - 28, h - 28);
            ctx2d.fillStyle = '#FFF6E5';
            ctx2d.font = 'bold 58px sans-serif';
            ctx2d.textAlign = 'center';
            ctx2d.textBaseline = 'middle';
            ctx2d.fillText('MEADOW ->', w * 0.5, h * 0.52, w - 48);
        }, { width: 256, height: 128, roughness: 0.56, metalness: 0.04 });
        mountSurfaceDecal('trail_sign_label', signBoard, signDecalMat, [0.24, 0.10], {
            face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: animGroup
        });
    }

    addSocket('tile_center', animGroup, [0, L.topY, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['prop_small'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['prop_small'] });
    addAutoCollider(animGroup, { name: 'col_isometric_grass_tile', type: 'box', parentNode: animGroup, layer: 'terrain' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}