// Asset: modular_desert_sand_dune | Pack: modular_terrain | OpenPoly3D V1.0 Recipe
export const meta = {
    id: 'modular_desert_sand_dune',
    name: 'Modular Desert Sand Dune',
    pack: 'modular_terrain',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'tiling_terrain', 'desert_biome', 'night_beacon'],
    sceneTags: ['desert', 'sand_dune', 'modular_terrain', 'arid', 'sandstone', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'sahara_gold', options: ['sahara_gold', 'red_mesa', 'moonlit_erg'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        duneHeight: { type: 'number', group: 'proportion', default: 0.60, min: 0.34, max: 0.86, step: 0.13 },
        ridgeSweep: { type: 'number', group: 'proportion', default: 0.55, min: 0.25, max: 0.85, step: 0.15 },
        hasWaystoneAndScrub: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Sahara Waystone Dune', values: { colorway: 'sahara_gold', accentColor: '', duneHeight: 0.60, ridgeSweep: 0.55, hasWaystoneAndScrub: true, nightMode: false } },
        compact_min: { label: 'Low Bare Sandbank', values: { colorway: 'sahara_gold', accentColor: '', duneHeight: 0.34, ridgeSweep: 0.25, hasWaystoneAndScrub: false, nightMode: false } },
        grand_max: { label: 'High Red Mesa Dune', values: { colorway: 'red_mesa', accentColor: '', duneHeight: 0.86, ridgeSweep: 0.85, hasWaystoneAndScrub: true, nightMode: false } },
        night_or_state: { label: 'Moonlit Waystone Erg', values: { colorway: 'moonlit_erg', accentColor: '#00E5FF', duneHeight: 0.73, ridgeSweep: 0.70, hasWaystoneAndScrub: true, nightMode: true } },
        alt_silhouette: { label: 'Swept Windward Drift', values: { colorway: 'red_mesa', accentColor: '#FF9E2C', duneHeight: 0.47, ridgeSweep: 0.70, hasWaystoneAndScrub: false, nightMode: false } }
    },
    relatedAssets: ['desert_oasis_palm_cluster', 'sandstone_ruin_arch_tile', 'caravan_merchant_tent', 'ancient_desert_obelisk'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeGroup,
        makeRoundedBox, makeLoftSurface, makeTaperedTube, makeSmoothBlob,
        makeImplicitBlob, makeLatheProfile, makeFaceted,
        makeGroundFoliageClump, makeFoliageAlphaTexture,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, markNamedPart,
        addSocket, addCollider, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['sahara_gold', 'red_mesa', 'moonlit_erg'], 'sahara_gold');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const duneHeight = clamp(options.duneHeight, 0.34, 0.86, 0.60);
    const ridgeSweep = clamp(options.ridgeSweep, 0.25, 0.85, 0.55);
    const hasWaystoneAndScrub = options.hasWaystoneAndScrub !== undefined ? Boolean(options.hasWaystoneAndScrub) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, duneHeight, ridgeSweep, hasWaystoneAndScrub, nightMode });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        sahara_gold: {
            sand: '#E4C181', sandDeep: '#C99E5C', stone: '#B6895B', hardpan: '#9B724B',
            clay: '#B85D3B', cactus: '#4B8E52', flower: '#FF7A59', scrubBase: '#8D7B46', scrubTip: '#C9B26B',
            brass: '#D4A24C', beacon: '#FF9E2C'
        },
        red_mesa: {
            sand: '#D99364', sandDeep: '#B86E45', stone: '#9B5439', hardpan: '#7D412C',
            clay: '#C86D4A', cactus: '#457F4C', flower: '#FFD166', scrubBase: '#7D663E', scrubTip: '#B69358',
            brass: '#CFA052', beacon: '#FF9E2C'
        },
        moonlit_erg: {
            sand: '#C9BEA8', sandDeep: '#9E9689', stone: '#767986', hardpan: '#585C68',
            clay: '#8F6A58', cactus: '#3F7260', flower: '#8FD3F4', scrubBase: '#5E6658', scrubTip: '#8E9985',
            brass: '#B8A06A', beacon: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.sahara_gold;
    const beaconHex = resolveHex(accentColor, pal.beacon);

    const L = strictLayout({
        tileSize: 2.0,
        baseH: 0.16,
        sandCapH: 0.12,
        edgeTopY: 0.268,
        duneH: duneHeight,
        sweep: ridgeSweep,
        maxFeatureR: 0.88,
        waystoneX: -0.52,
        waystoneZ: -0.34,
        outcropX: 0.54,
        outcropZ: -0.44,
        cactusX: -0.56,
        cactusZ: 0.44,
        jarX: 0.36,
        jarZ: 0.50
    });

    const matHardpan = makeMat('mat_dune_hardpan', 'stone_mineral', {
        color: pal.hardpan, roughness: 0.91, metalness: 0.02, microKind: 'stone', aoYRange: [0, L.edgeTopY]
    });
    const matSand = makeMat('mat_dune_sand', 'primary_surface', {
        color: pal.sand, roughness: 0.89, metalness: 0.02, aoMode: 'warm',
        weathering: roleProfile.weatheringPreset || 'subtle', aoYRange: [0, L.edgeTopY + L.duneH]
    });
    const matSandCrest = makeMat('mat_dune_sand_crest', 'primary_surface', {
        color: pal.sandDeep, roughness: 0.87, metalness: 0.02, aoMode: 'warm',
        aoYRange: [0, L.edgeTopY + L.duneH]
    });
    const matSandstone = makeMat('mat_dune_sandstone', 'stone_mineral', {
        color: pal.stone, roughness: 0.85, metalness: 0.03, microKind: 'stone',
        weathering: roleProfile.weatheringPreset || 'subtle'
    });
    const matTerracotta = makeMat('mat_dune_terracotta', 'secondary_trim', {
        color: pal.clay, roughness: 0.58, metalness: 0.04, microKind: 'cork'
    });
    const matCactus = makeMat('mat_dune_cactus', 'organic_skin', {
        color: pal.cactus, roughness: 0.46, metalness: 0.03, aoMode: 'warm'
    });
    const matFlower = makeMat('mat_dune_flower', 'cloth_accent', {
        color: pal.flower, roughness: 0.42, metalness: 0.04
    });
    const matBrass = makeMat('mat_dune_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const scrubTex = makeFoliageAlphaTexture('grass_tuft', {
        size: 256, baseColor: pal.scrubBase, tipColor: pal.scrubTip
    });
    const matScrub = makeMat('mat_dune_scrub', 'cloth_accent', {
        color: '#FFFFFF', map: scrubTex, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.82, metalness: 0.02, aoBottom: 0.52
    });
    const matBeacon = makeMat('mat_dune_beacon', 'emissive_core', {
        color: beaconHex, roughness: 0.14, metalness: 0.12,
        emissive: beaconHex, emissiveIntensity: nightMode ? 1.55 : 0.24,
        dayEmissive: beaconHex, dayEmissiveIntensity: 0.24,
        nightEmissive: beaconHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.sahara_gold;
        const b = rHex(applied.accentColor, p.beacon);
        if (matByName.mat_dune_hardpan) matByName.mat_dune_hardpan.color.set(p.hardpan);
        if (matByName.mat_dune_sand) matByName.mat_dune_sand.color.set(p.sand);
        if (matByName.mat_dune_sand_crest) matByName.mat_dune_sand_crest.color.set(p.sandDeep);
        if (matByName.mat_dune_sandstone) matByName.mat_dune_sandstone.color.set(p.stone);
        if (matByName.mat_dune_terracotta) matByName.mat_dune_terracotta.color.set(p.clay);
        if (matByName.mat_dune_cactus) matByName.mat_dune_cactus.color.set(p.cactus);
        if (matByName.mat_dune_flower) matByName.mat_dune_flower.color.set(p.flower);
        if (matByName.mat_dune_brass) matByName.mat_dune_brass.color.set(p.brass);
        if (matByName.mat_dune_beacon) {
            matByName.mat_dune_beacon.color.set(b);
            setDayEmissive(matByName.mat_dune_beacon, b, 0.24);
            setNightEmissive(matByName.mat_dune_beacon, b, 1.55);
        }
    });

    // 1. Seamless 2.000m x 2.000m flat-mating hardpan base & sand blanket
    const baseSlab = markNamedPart(makeMesh(
        'dune_base_slab',
        makeRoundedBox(L.tileSize, L.baseH, L.tileSize, 0.014, { segments: 1, smoothness: 2.5, flatAxes: ['x', 'z'] }),
        matHardpan
    ));
    baseSlab.position.set(0, L.baseH * 0.5, 0);
    animGroup.add(baseSlab);

    const sandBlanket = markNamedPart(makeMesh(
        'dune_sand_blanket',
        makeRoundedBox(L.tileSize, L.sandCapH, L.tileSize, 0.018, { segments: 2, smoothness: 2.45, flatAxes: ['x', 'z'] }),
        matSand
    ));
    sandBlanket.position.set(0, L.baseH - 0.012 + L.sandCapH * 0.5, 0);
    animGroup.add(sandBlanket);

    // 2. Sculpted wind-swept primary & secondary barchan crescent dune ridges (strictly within ±0.88m)
    const crestSpanX = 0.62 + L.sweep * 0.22;
    const crestArcZ = 0.14 + L.sweep * 0.14;
    const crestPath = [
        [-crestSpanX, L.edgeTopY - 0.03, crestArcZ],
        [-crestSpanX * 0.52, L.edgeTopY + L.duneH * 0.44, -0.02],
        [0.02, L.edgeTopY + L.duneH * 0.68, -0.14],
        [crestSpanX * 0.54, L.edgeTopY + L.duneH * 0.42, 0.02],
        [crestSpanX, L.edgeTopY - 0.03, crestArcZ + 0.06]
    ];
    const duneProfile = [
        [-1.0, -0.35], [-0.55, 0.22], [-0.08, 0.85], [0.12, 0.96],
        [0.42, 0.46], [0.95, -0.35], [0.0, -0.45]
    ];
    const crestMainGeo = makeLoftSurface(crestPath, [
        { t: 0.0, profile: duneProfile, scaleX: 0.18, scaleY: 0.14 },
        { t: 0.25, profile: duneProfile, scaleX: 0.34, scaleY: L.duneH * 0.56 },
        { t: 0.52, profile: duneProfile, scaleX: 0.42, scaleY: L.duneH * 0.72 },
        { t: 0.78, profile: duneProfile, scaleX: 0.32, scaleY: L.duneH * 0.50 },
        { t: 1.0, profile: duneProfile, scaleX: 0.16, scaleY: 0.12 }
    ], { tubularSeg: 18, radialSeg: 12, normalHint: [0, 0, 1], binormalHint: [0, 1, 0], smoothCapNormals: true });
    const crestMain = markNamedPart(makeMesh('dune_crest_main', crestMainGeo, matSand));
    animGroup.add(crestMain);

    const secSpanX = 0.44 + L.sweep * 0.18;
    const secPath = [
        [-secSpanX * 0.85, L.edgeTopY - 0.03, 0.42],
        [-0.08, L.edgeTopY + L.duneH * 0.30, 0.30],
        [secSpanX * 0.88, L.edgeTopY - 0.03, 0.48]
    ];
    const crestSecGeo = makeLoftSurface(secPath, [
        { t: 0.0, profile: duneProfile, scaleX: 0.15, scaleY: 0.10 },
        { t: 0.5, profile: duneProfile, scaleX: 0.30, scaleY: L.duneH * 0.42 },
        { t: 1.0, profile: duneProfile, scaleX: 0.14, scaleY: 0.10 }
    ], { tubularSeg: 12, radialSeg: 10, normalHint: [0, 0, 1], binormalHint: [0, 1, 0], smoothCapNormals: true });
    const crestSec = markNamedPart(makeMesh('dune_crest_secondary', crestSecGeo, matSandCrest));
    animGroup.add(crestSec);

    // Sculpted layered sand swells for organic diorama softness
    const swellSpecs = [
        { name: 'dune_swell_l', r: 0.36, pos: [-0.46, L.edgeTopY + 0.02, 0.06], sx: 1.15, sy: 0.36 + L.duneH * 0.25, sz: 0.92 },
        { name: 'dune_swell_r', r: 0.34, pos: [0.46, L.edgeTopY + 0.01, 0.18], sx: 1.10, sy: 0.34 + L.duneH * 0.22, sz: 0.95 },
        { name: 'dune_swell_back', r: 0.38, pos: [-0.05, L.edgeTopY + 0.03, -0.46], sx: 1.25, sy: 0.38 + L.duneH * 0.28, sz: 0.84 }
    ];
    for (const sw of swellSpecs) {
        const sMesh = makeMesh(sw.name, makeSmoothBlob(sw.r, {
            wSeg: 12, hSeg: 8, amp: 0.07, freq: 2.2, scaleX: sw.sx, scaleY: sw.sy, scaleZ: sw.sz, seed: Math.floor(rand() * 999)
        }), matSand);
        sMesh.position.set(sw.pos[0], sw.pos[1], sw.pos[2]);
        animGroup.add(sMesh);
    }

    // Wind-carved sand ripples across windward & leeward slopes
    const rippleSpecs = [
        [[-0.56, L.edgeTopY + 0.05, 0.64], [-0.14, L.edgeTopY + 0.07, 0.56], [0.24, L.edgeTopY + 0.05, 0.62]],
        [[-0.64, L.edgeTopY + 0.04, 0.78], [-0.22, L.edgeTopY + 0.06, 0.72], [0.16, L.edgeTopY + 0.04, 0.76]],
        [[-0.36, L.edgeTopY + L.duneH * 0.26, 0.22], [0.06, L.edgeTopY + L.duneH * 0.34, 0.14], [0.42, L.edgeTopY + L.duneH * 0.20, 0.22]],
        [[-0.42, L.edgeTopY + L.duneH * 0.22, -0.58], [0.02, L.edgeTopY + L.duneH * 0.26, -0.64], [0.38, L.edgeTopY + L.duneH * 0.18, -0.56]],
        [[0.22, L.edgeTopY + 0.05, 0.74], [0.50, L.edgeTopY + 0.06, 0.68], [0.72, L.edgeTopY + 0.04, 0.74]]
    ];
    for (let i = 0; i < rippleSpecs.length; i++) {
        const rGeo = makeTaperedTube(rippleSpecs[i], [0.016, 0.042, 0.016], 10, 6, {
            profile: 'd_trim', aspect: 0.32, normalHint: [0, 1, 0]
        });
        const rMesh = makeMesh(`dune_ripple_${i + 1}`, rGeo, matSandCrest);
        animGroup.add(rMesh);
    }

    // 3. Wind-eroded porous sandstone outcrop & stratified rock scatter (asymmetric right-rear anchor)
    const outcropScale = 0.85 + L.sweep * 0.32;
    const outcropGeo = makeFaceted(makeImplicitBlob([
        { op: 'add', pos: [0, 0.10, 0], r: [0.28 * outcropScale, 0.18 * outcropScale, 0.22 * outcropScale] },
        { op: 'add', pos: [0.12 * outcropScale, 0.24 * outcropScale, -0.04], r: [0.18 * outcropScale, 0.16 * outcropScale, 0.16 * outcropScale] },
        { op: 'add', pos: [-0.14 * outcropScale, 0.14 * outcropScale, 0.08], r: [0.16 * outcropScale, 0.12 * outcropScale, 0.15 * outcropScale] },
        { op: 'sub', pos: [0.02, 0.16 * outcropScale, 0.15 * outcropScale], r: 0.10 * outcropScale }
    ], { resolution: 18, blend: 0.08, noiseAmp: 0.025, noiseFreq: 4.5, seed: 41 }));
    const outcropMain = markNamedPart(makeMesh('sandstone_outcrop_main', bakeConvexEdgeHighlight(outcropGeo, 0.08), matSandstone));
    outcropMain.position.set(L.outcropX, L.edgeTopY + 0.02, L.outcropZ);
    outcropMain.rotation.y = -0.38;
    animGroup.add(outcropMain);

    const ledge1 = makeMesh('sandstone_ledge_1', bakeConvexEdgeHighlight(makeRoundedBox(0.32 * outcropScale, 0.09, 0.24 * outcropScale, 0.022, 2, 2.3, 0.88)), matSandstone);
    ledge1.position.set(L.outcropX - 0.16, L.edgeTopY + 0.04, L.outcropZ + 0.16);
    ledge1.rotation.set(0.05, 0.42, -0.06);
    const ledge2 = makeMesh('sandstone_ledge_2', bakeConvexEdgeHighlight(makeRoundedBox(0.24 * outcropScale, 0.07, 0.18 * outcropScale, 0.018, 2, 2.3, 0.86)), matHardpan);
    ledge2.position.set(L.outcropX + 0.14, L.edgeTopY + 0.02, L.outcropZ + 0.22);
    ledge2.rotation.set(-0.04, -0.28, 0.05);
    animGroup.add(ledge1, ledge2);

    const pebbleCoords = [
        [0.68, L.edgeTopY + 0.02, -0.14, 0.075],
        [0.32, L.edgeTopY + 0.03, -0.68, 0.068],
        [-0.72, L.edgeTopY + 0.02, 0.12, 0.062],
        [-0.22, L.edgeTopY + 0.03, 0.68, 0.058]
    ];
    for (let i = 0; i < pebbleCoords.length; i++) {
        const pc = pebbleCoords[i];
        const peb = makeMesh(`sandstone_pebble_${i + 1}`, makeSmoothBlob(pc[3], {
            wSeg: 8, hSeg: 6, amp: 0.14, scaleX: 1.25, scaleY: 0.62, scaleZ: 1.05, seed: 100 + i * 17
        }), i % 2 === 0 ? matSandstone : matHardpan);
        peb.position.set(pc[0], pc[1], pc[2]);
        peb.rotation.set((rand() - 0.5) * 0.12, rand() * Math.PI, (rand() - 0.5) * 0.12);
        animGroup.add(peb);
    }

    // Grounded dry desert grass tufts (present on all variants for micro silhouette breakup)
    const tuftPositions = [
        [L.outcropX - 0.24, L.edgeTopY + 0.01, L.outcropZ + 0.26, 0.22],
        [-0.34, L.edgeTopY + 0.01, 0.66, 0.18]
    ];
    for (let i = 0; i < tuftPositions.length; i++) {
        const tp = tuftPositions[i];
        const tuft = makeGroundFoliageClump(`desert_scrub_tuft_${i + 1}`, matScrub, {
            blades: 7, width: tp[3], height: tp[3] * 1.15, tiltDeg: 26, shadow: true
        });
        tuft.position.set(tp[0], tp[1], tp[2]);
        tuft.rotation.y = i * 1.35 + 0.4;
        animGroup.add(tuft);
    }

    // 4. Optional Structure: Desert Hieroglyph Waystone, Buried Amphora & Stylized Vinyl Cactus
    let waystoneObelisk = null;
    if (hasWaystoneAndScrub) {
        const wsBaseY = L.edgeTopY + 0.02;
        const wsPlinth = markNamedPart(makeMesh(
            'waystone_plinth',
            bakeConvexEdgeHighlight(makeRoundedBox(0.42, 0.14, 0.42, 0.024, 2, 2.4, 0.90)),
            matHardpan
        ));
        wsPlinth.position.set(L.waystoneX, wsBaseY + 0.06, L.waystoneZ);
        wsPlinth.rotation.y = 0.24;
        animGroup.add(wsPlinth);

        const obeliskH = 0.68 + L.duneH * 0.34;
        waystoneObelisk = markNamedPart(makeMesh(
            'waystone_obelisk',
            bakeConvexEdgeHighlight(makeRoundedBox(0.28, obeliskH, 0.28, 0.024, 2, 2.45, 0.78)),
            matSandstone
        ));
        waystoneObelisk.position.set(L.waystoneX, wsBaseY + 0.11 + obeliskH * 0.5, L.waystoneZ);
        waystoneObelisk.rotation.y = 0.24;
        animGroup.add(waystoneObelisk);

        const collarY = wsBaseY + 0.11 + obeliskH - 0.06;
        const brassCollar = makeMesh(
            'waystone_brass_collar',
            bakeConvexEdgeHighlight(makeRoundedBox(0.26, 0.075, 0.26, 0.014, 2, 2.5)),
            matBrass
        );
        brassCollar.position.set(L.waystoneX, collarY, L.waystoneZ);
        brassCollar.rotation.y = 0.24;
        animGroup.add(brassCollar);

        const capGeo = makeFaceted(makeLatheProfile([
            [0, 0], [0.16, 0], [0.145, 0.04], [0.06, 0.14], [0, 0.18]
        ], 4, null, 28));
        const waystoneCap = markNamedPart(makeMesh('waystone_cap_pyramid', capGeo, matSandstone));
        waystoneCap.position.set(L.waystoneX, collarY + 0.03, L.waystoneZ);
        waystoneCap.rotation.y = 0.24 + Math.PI * 0.25;
        animGroup.add(waystoneCap);

        // Beacon core crystal mounted in a brass sun-ring finial (<= 10% accent emissive)
        const beaconCoreGroup = markNamedPart(makeGroup('beacon_core'));
        beaconCoreGroup.position.set(L.waystoneX, collarY + 0.24, L.waystoneZ);
        beaconCoreGroup.rotation.y = 0.24;
        animGroup.add(beaconCoreGroup);

        const finialRingGeo = new THREE.TorusGeometry(0.088, 0.016, 6, 16);
        const finialRing = makeMesh('waystone_lantern_frame', finialRingGeo, matBrass);
        beaconCoreGroup.add(finialRing);
        finialRingGeo.dispose();

        const finialPost = makeMesh('waystone_finial_stem', makeRoundedBox(0.036, 0.08, 0.036, 0.008, 1, 2.5), matBrass);
        finialPost.position.set(0, -0.07, 0);
        beaconCoreGroup.add(finialPost);

        const rCrystal = 0.048;
        const crystalGeo = makeFaceted(new THREE.OctahedronGeometry(rCrystal, 0));
        const crystalMesh = markNamedPart(makeMesh('waystone_beacon_core', crystalGeo, matBeacon, false));
        crystalMesh.scale.set(0.85, 1.35, 0.85);
        beaconCoreGroup.add(crystalMesh);
        crystalGeo.dispose();

        // 512px Desert Hieroglyph Civilization Motif decal on unobstructed front face of obelisk
        const hieroMat = makeCanvasDecal('mat_waystone_hieroglyph', (ctx2d, w, h) => {
            drawCivilizationMotif(ctx2d, w, h, 'arid_hieroglyph', {
                bgColor: pal.hardpan, primaryColor: pal.brass, accentColor: beaconHex
            });
        }, {
            width: 512, height: 512, roughness: 0.42, metalness: 0.14,
            dayEmissive: beaconHex, dayEmissiveIntensity: 0.08,
            nightEmissive: beaconHex, nightEmissiveIntensity: 0.75,
            nightUseAccent: true
        });
        mountSurfaceDecal('waystone_hieroglyph_decal', waystoneObelisk, hieroMat, [0.16, 0.28], {
            face: '+z', offsetUV: [0, 0.02], surfaceOffset: 0.005, conformToSurface: 'auto', parent: animGroup
        });

        // Half-buried terracotta desert amphora jar (watertight lathe profile)
        const jarGroup = makeGroup('amphora_jar_group');
        jarGroup.position.set(L.jarX, L.edgeTopY + 0.06, L.jarZ);
        jarGroup.rotation.set(0.62, -0.55, 0.34);
        animGroup.add(jarGroup);

        const rJar = 0.115;
        const jarGeo = makeLatheProfile([
            [0, 0.0], [0.048, 0.005], [0.095, 0.075], [rJar, 0.16],
            [0.092, 0.24], [0.052, 0.295], [0.068, 0.335], [0.056, 0.345],
            [0.042, 0.31], [0, 0.30]
        ], 14, null, 45);
        const jarMesh = markNamedPart(makeMesh('amphora_jar_body', jarGeo, matTerracotta));
        jarGroup.add(jarMesh);

        for (const sgn of [-1, 1]) {
            const hGeo = makeTaperedTube([
                [sgn * 0.052, 0.30, 0],
                [sgn * 0.125, 0.26, 0],
                [sgn * 0.105, 0.18, 0]
            ], [0.015, 0.017, 0.015], 8, 6);
            const hMesh = makeMesh(`amphora_jar_handle_${sgn > 0 ? 'l' : 'r'}`, hGeo, matTerracotta);
            jarGroup.add(hMesh);
        }

        // Stylized chunky vinyl-chibi desert saguaro cactus
        const cactusGroup = makeGroup('desert_cactus_group');
        cactusGroup.position.set(L.cactusX, L.edgeTopY + 0.01, L.cactusZ);
        cactusGroup.rotation.y = 0.48;
        animGroup.add(cactusGroup);

        const rCactus = 0.088;
        const cactusStemGeo = makeLatheProfile([
            [0, 0.0], [rCactus * 0.92, 0.01], [rCactus, 0.14], [rCactus * 0.96, 0.36],
            [rCactus * 0.78, 0.43], [0, 0.46]
        ], 10, null, 35);
        const cactusStem = markNamedPart(makeMesh('cactus_stem_main', cactusStemGeo, matCactus));
        cactusGroup.add(cactusStem);

        const armLGeo = makeTaperedTube([
            [0.05, 0.18, 0], [0.16, 0.20, 0.01], [0.18, 0.32, 0.01]
        ], [0.052, 0.056, 0.048], 10, 8);
        const armL = makeMesh('cactus_arm_l', armLGeo, matCactus);
        const armRGeo = makeTaperedTube([
            [-0.05, 0.24, 0], [-0.15, 0.26, -0.01], [-0.16, 0.37, -0.01]
        ], [0.046, 0.050, 0.042], 10, 8);
        const armR = makeMesh('cactus_arm_r', armRGeo, matCactus);
        const flowerBud = makeMesh('cactus_flower_bud', makeSmoothBlob(0.036, {
            wSeg: 8, hSeg: 6, amp: 0.15, scaleX: 1.1, scaleY: 0.85, scaleZ: 1.1, seed: 77
        }), matFlower);
        flowerBud.position.set(0.01, 0.47, 0.01);
        cactusGroup.add(armL, armR, flowerBud);
    }

    // 5. Standard Sockets & Analytical Colliders
    addSocket('tile_center', animGroup, [0, L.edgeTopY + L.duneH * 0.66, -0.10], [0, 0, 0], { accepts: ['prop_small', 'pickup', 'vfx_status'] });
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['prop_small'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['prop_small'] });
    addSocket('front_entry', animGroup, [0, L.edgeTopY, 1.0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addCollider({
        name: 'col_dune_base', type: 'box', parentNode: animGroup,
        center: [0, L.edgeTopY * 0.5, 0], halfExtents: [1.0, L.edgeTopY * 0.5, 1.0], layer: 'terrain'
    });
    addAutoCollider([crestMain, crestSec], { name: 'col_dune_crest', type: 'box', parentNode: animGroup, layer: 'terrain' });
    addAutoCollider(outcropMain, { name: 'col_sandstone_outcrop', type: 'box', parentNode: animGroup, layer: 'terrain' });
    if (waystoneObelisk) {
        addAutoCollider(waystoneObelisk, { name: 'col_waystone', type: 'box', parentNode: animGroup, layer: 'architecture' });
    }

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}