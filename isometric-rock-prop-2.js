// Asset: isometric_rock_prop | Pack: ground_scatter | OpenPoly3D V1.0 Recipe
// Vinyl-chibi stylized isometric boulder cluster with strata ledges, rune waystone, moss cushions, foliage tufts, and bioluminescent crystals.
export const meta = {
    id: 'isometric_rock_prop',
    name: 'Isometric Rock Prop',
    pack: 'ground_scatter',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.05, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['biome_scatter', 'cover_prop', 'night_bioluminescence', 'equippable_sockets'],
    sceneTags: ['rock', 'boulder', 'isometric', 'prop', 'nature', 'scatter', 'moss', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        biome: { type: 'select', group: 'style', default: 'mossy_granite', options: ['mossy_granite', 'desert_sandstone', 'volcanic_basalt', 'alpine_slate'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        rockHeight: { type: 'number', group: 'proportion', default: 1.1, min: 0.7, max: 1.5, step: 0.1 },
        clusterSpread: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 },
        hasFoliageAndCrystals: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Mossy Granite Cluster', values: { biome: 'mossy_granite', accentColor: '', rockHeight: 1.1, clusterSpread: 1.0, hasFoliageAndCrystals: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Alpine Cairn', values: { biome: 'alpine_slate', accentColor: '', rockHeight: 0.7, clusterSpread: 0.8, hasFoliageAndCrystals: false, nightMode: false, scale: 0.8 } },
        grand_max: { label: 'Grand Sandstone Outcrop', values: { biome: 'desert_sandstone', accentColor: '', rockHeight: 1.5, clusterSpread: 1.25, hasFoliageAndCrystals: true, nightMode: false, scale: 1.25 } },
        night_or_state: { label: 'Glowing Basalt Spire', values: { biome: 'volcanic_basalt', accentColor: '#00E5FF', rockHeight: 1.2, clusterSpread: 1.05, hasFoliageAndCrystals: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Bare Desert Monolith', values: { biome: 'desert_sandstone', accentColor: '#FF9E2C', rockHeight: 1.3, clusterSpread: 0.9, hasFoliageAndCrystals: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['isometric_pine_tree_prop', 'isometric_mossy_log_prop', 'isometric_crystal_node_prop', 'isometric_stone_lantern_prop'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, rand, strictLayout,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeSmoothBlob,
        makeLatheProfile, makeImplicitBlob, makeFaceted, bakeConvexEdgeHighlight,
        makeGroundFoliageClump, makeFoliageAlphaTexture,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const biome = pick(options.biome, ['mossy_granite', 'desert_sandstone', 'volcanic_basalt', 'alpine_slate'], 'mossy_granite');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const rockHeight = clamp(options.rockHeight, 0.7, 1.5, 1.1);
    const clusterSpread = clamp(options.clusterSpread, 0.8, 1.25, 1.0);
    const hasFoliageAndCrystals = options.hasFoliageAndCrystals !== undefined ? Boolean(options.hasFoliageAndCrystals) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ biome, accentColor, rockHeight, clusterSpread, hasFoliageAndCrystals, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway: biome
    });

    const PALETTES = {
        mossy_granite: { stoneA: '#7A828E', stoneB: '#626A76', soil: '#6D543E', moss: '#56A846', foliageTip: '#8ED15A', mushroom: '#D9534F', crystal: '#00E5FF', motif: 'elven_filigree' },
        desert_sandstone: { stoneA: '#C98A5B', stoneB: '#A66A40', soil: '#D6B47C', moss: '#7E9A4E', foliageTip: '#A7BE65', mushroom: '#E08E45', crystal: '#FF9E2C', motif: 'arid_hieroglyph' },
        volcanic_basalt: { stoneA: '#434852', stoneB: '#2E323B', soil: '#3D3534', moss: '#4E7A48', foliageTip: '#76A65C', mushroom: '#FF6B4A', crystal: '#FF3B6B', motif: 'desert_sunburst' },
        alpine_slate: { stoneA: '#6E7A8C', stoneB: '#515B6B', soil: '#7B746D', moss: '#6CA672', foliageTip: '#B8D8C0', mushroom: '#C95B6B', crystal: '#66E3FF', motif: 'medieval_heraldry' }
    };
    const pal = PALETTES[biome] || PALETTES.mossy_granite;
    const crystalHex = resolveHex(accentColor, pal.crystal);

    const L = strictLayout({
        S,
        rockH: rockHeight * S,
        spread: clusterSpread * S,
        moundW: 1.82 * clusterSpread * S,
        moundH: 0.18 * S,
        moundD: 1.68 * clusterSpread * S,
        heroR: 0.46 * clusterSpread * S,
        secR: 0.31 * clusterSpread * S,
        tertR: 0.27 * clusterSpread * S,
        tabletW: 0.34 * S,
        tabletH: 0.44 * S,
        tabletD: 0.10 * S
    });

    const matStonePrimary = makeMat('mat_rock_primary', 'stone_mineral', {
        color: pal.stoneA, roughness: 0.88, metalness: 0.02, microKind: 'stone', weathering: roleProfile.weatheringPreset || 'subtle'
    });
    const matStoneSecondary = makeMat('mat_rock_secondary', 'stone_mineral', {
        color: pal.stoneB, roughness: 0.84, metalness: 0.04, microKind: 'stone', weathering: 'subtle'
    });
    const matSoil = makeMat('mat_rock_soil', 'stone_mineral', {
        color: pal.soil, roughness: 0.92, metalness: 0.0, aoBottom: 0.55
    });
    const matMoss = makeMat('mat_rock_moss', 'primary_surface', {
        color: pal.moss, roughness: 0.78, metalness: 0.02, aoBottom: 0.65
    });
    const matWood = makeMat('mat_rock_wood', 'wood_natural', {
        color: '#6E4726', roughness: 0.72, metalness: 0.02, microKind: 'bark'
    });
    const matMushroomCap = makeMat('mat_rock_mushroom', 'organic_skin', {
        color: pal.mushroom, roughness: 0.44, metalness: 0.04
    });
    const matMushroomStem = makeMat('mat_rock_stem', 'organic_skin', {
        color: '#FFF6E5', roughness: 0.52, metalness: 0.02
    });
    const matCrystal = makeMat('mat_rock_crystal', 'emissive_core', {
        color: crystalHex, roughness: 0.14, metalness: 0.20, hdrMetalness: 0.45,
        emissive: crystalHex, emissiveIntensity: nightMode ? 1.45 : 0.24,
        dayEmissive: crystalHex, dayEmissiveIntensity: 0.24,
        nightEmissive: crystalHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });
    const grassTex = makeFoliageAlphaTexture('grass_tuft', { baseColor: pal.moss, tipColor: pal.foliageTip, seed: 42 });
    const matFoliage = makeMat('mat_rock_foliage', 'cloth_accent', {
        color: '#FFFFFF', map: grassTex, alphaTest: 0.35, side: THREE.DoubleSide, roughness: 0.64, metalness: 0.02
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.biome] || PALETTES.mossy_granite;
        const cHex = rHex(applied.accentColor, p.crystal);
        if (matByName.mat_rock_primary) matByName.mat_rock_primary.color.set(p.stoneA);
        if (matByName.mat_rock_secondary) matByName.mat_rock_secondary.color.set(p.stoneB);
        if (matByName.mat_rock_soil) matByName.mat_rock_soil.color.set(p.soil);
        if (matByName.mat_rock_moss) matByName.mat_rock_moss.color.set(p.moss);
        if (matByName.mat_rock_mushroom) matByName.mat_rock_mushroom.color.set(p.mushroom);
        if (matByName.mat_rock_crystal) {
            matByName.mat_rock_crystal.color.set(cHex);
            setDayEmissive(matByName.mat_rock_crystal, cHex, 0.24);
            setNightEmissive(matByName.mat_rock_crystal, cHex, 1.45);
        }
    });

    const earthMound = markNamedPart(makeMesh(
        'rock_earth_mound',
        makeRoundedBox(L.moundW, L.moundH, L.moundD, 0.075 * S, 2, 2.35, 0.88),
        matSoil
    ));
    earthMound.position.set(0, L.moundH * 0.5, 0);
    animGroup.add(earthMound);

    const moundTopY = L.moundH;

    const heroRawGeo = makeImplicitBlob([
        { op: 'add', pos: [0, L.rockH * 0.34, -0.02 * S], rx: L.heroR * 1.06, ry: L.rockH * 0.42, rz: L.heroR * 0.96 },
        { op: 'add', pos: [-0.14 * L.spread, L.rockH * 0.62, -0.06 * S], rx: L.heroR * 0.78, ry: L.rockH * 0.38, rz: L.heroR * 0.72 },
        { op: 'add', pos: [0.18 * L.spread, L.rockH * 0.48, 0.12 * S], rx: L.heroR * 0.66, ry: L.rockH * 0.30, rz: L.heroR * 0.64 },
        { op: 'sub', pos: [0.34 * L.spread, L.rockH * 0.76, 0.26 * S], r: L.heroR * 0.42 }
    ], { resolution: 18, blend: 0.16 * S, noiseAmp: 0.032 * S, noiseFreq: 3.1, seed: 101 });
    const heroGeo = bakeConvexEdgeHighlight(makeFaceted(heroRawGeo), 0.14, 0.35);
    heroGeo.computeBoundingBox();
    const heroShiftY = -heroGeo.boundingBox.min.y + 0.02 * S;
    const heroTopY = heroGeo.boundingBox.max.y + heroShiftY;
    const heroRock = markNamedPart(makeMesh('rock_hero_main', heroGeo, matStonePrimary));
    heroRock.position.set(-0.06 * L.spread, heroShiftY, -0.06 * L.spread);
    animGroup.add(heroRock);

    const secRawGeo = makeImplicitBlob([
        { op: 'add', pos: [0, L.rockH * 0.24, 0], rx: L.secR * 1.12, ry: L.rockH * 0.30, rz: L.secR * 0.94 },
        { op: 'add', pos: [-0.08 * S, L.rockH * 0.40, 0.05 * S], rx: L.secR * 0.74, ry: L.rockH * 0.24, rz: L.secR * 0.72 }
    ], { resolution: 16, blend: 0.12 * S, noiseAmp: 0.026 * S, noiseFreq: 3.5, seed: 207 });
    const secGeo = bakeConvexEdgeHighlight(makeFaceted(secRawGeo), 0.14, 0.35);
    secGeo.computeBoundingBox();
    const secShiftY = -secGeo.boundingBox.min.y + 0.02 * S;
    const secTopY = secGeo.boundingBox.max.y + secShiftY;
    const secRock = markNamedPart(makeMesh('rock_secondary_left', secGeo, matStoneSecondary));
    secRock.position.set(-0.46 * L.spread, secShiftY, 0.24 * L.spread);
    secRock.rotation.y = 0.42;
    animGroup.add(secRock);

    const tertRawGeo = makeImplicitBlob([
        { op: 'add', pos: [0, L.rockH * 0.26, 0], rx: L.tertR * 1.02, ry: L.rockH * 0.34, rz: L.tertR * 0.88 },
        { op: 'add', pos: [0.06 * S, L.rockH * 0.46, -0.05 * S], rx: L.tertR * 0.68, ry: L.rockH * 0.25, rz: L.tertR * 0.64 }
    ], { resolution: 15, blend: 0.11 * S, noiseAmp: 0.024 * S, noiseFreq: 3.7, seed: 319 });
    const tertGeo = bakeConvexEdgeHighlight(makeFaceted(tertRawGeo), 0.14, 0.35);
    tertGeo.computeBoundingBox();
    const tertShiftY = -tertGeo.boundingBox.min.y + 0.02 * S;
    const tertRock = markNamedPart(makeMesh('rock_tertiary_back', tertGeo, matStonePrimary));
    tertRock.position.set(0.38 * L.spread, tertShiftY, -0.34 * L.spread);
    tertRock.rotation.y = -0.65;
    animGroup.add(tertRock);

    const stepPts = [
        [-0.26 * S, -0.18 * S], [0.22 * S, -0.22 * S], [0.30 * S, 0.04 * S],
        [0.14 * S, 0.22 * S], [-0.20 * S, 0.18 * S], [-0.30 * S, -0.02 * S]
    ];
    const stepSlab = markNamedPart(makeMesh(
        'rock_step_slab',
        bakeConvexEdgeHighlight(makeBeveledExtrude(stepPts, 0.11 * S, 0.024 * S, { axis: 'y', cornerRadius: 0.03 * S }), 0.12, 0.35),
        matStoneSecondary
    ));
    stepSlab.position.set(0.06 * L.spread, moundTopY + 0.025 * S, 0.50 * L.spread);
    stepSlab.rotation.y = 0.22;
    animGroup.add(stepSlab);

    const stratumLedge = markNamedPart(makeMesh(
        'rock_stratum_ledge',
        bakeConvexEdgeHighlight(makeRoundedBox(0.56 * L.spread, 0.18 * S, 0.44 * L.spread, 0.04 * S, 2, 2.35, 0.90), 0.12, 0.35),
        matStoneSecondary
    ));
    stratumLedge.position.set(0.34 * L.spread, moundTopY + 0.07 * S, 0.08 * L.spread);
    stratumLedge.rotation.set(0.04, -0.34, -0.06);
    animGroup.add(stratumLedge);

    const wedgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.14 * S, 0.18 * S, 0.03 * S, 1, 2.4, 0.85), 0.12, 0.35);
    const wedgeData = [
        ['rock_wedge_1', -0.22 * L.spread, moundTopY + 0.05 * S, -0.48 * L.spread, 0.38, 0.05],
        ['rock_wedge_2', -0.58 * L.spread, moundTopY + 0.04 * S, -0.18 * L.spread, -0.52, -0.04]
    ];
    for (const [wName, wx, wy, wz, wry, wrz] of wedgeData) {
        const wMesh = makeMesh(wName, wedgeGeo, matStonePrimary);
        wMesh.position.set(wx, wy, wz);
        wMesh.rotation.set(0, wry, wrz);
        animGroup.add(wMesh);
    }
    wedgeGeo.dispose();

    const pebbleCoords = [
        [0.58, 0.36, 0.095, 1.25, 0.72, 1.05],
        [0.44, 0.52, 0.072, 1.15, 0.78, 0.95],
        [-0.64, 0.44, 0.084, 1.20, 0.70, 1.10],
        [-0.52, -0.46, 0.090, 1.18, 0.76, 1.02],
        [0.14, -0.58, 0.078, 1.28, 0.72, 0.96],
        [0.64, -0.18, 0.082, 1.10, 0.74, 1.16]
    ];
    for (let i = 0; i < pebbleCoords.length; i++) {
        const [px, pz, rPebble, sx, sy, sz] = pebbleCoords[i];
        const pGeo = bakeConvexEdgeHighlight(
            makeFaceted(makeSmoothBlob(rPebble * S, { wSeg: 7, hSeg: 6, amp: 0.14, scaleX: sx, scaleY: sy, scaleZ: sz, seed: 500 + i * 17 })),
            0.12, 0.35
        );
        const pMesh = makeMesh(`rock_pebble_${i + 1}`, pGeo, i % 2 === 0 ? matStoneSecondary : matStonePrimary);
        pMesh.position.set(px * L.spread, moundTopY + rPebble * sy * 0.42 * S, pz * L.spread);
        pMesh.rotation.set((rand() - 0.5) * 0.12, rand() * Math.PI * 2, (rand() - 0.5) * 0.12);
        animGroup.add(pMesh);
    }

    const tabletPts = [
        [-L.tabletW * 0.5, 0], [L.tabletW * 0.5, 0],
        [L.tabletW * 0.44, L.tabletH * 0.76], [0, L.tabletH],
        [-L.tabletW * 0.44, L.tabletH * 0.76]
    ];
    const runeTablet = markNamedPart(makeMesh(
        'rock_rune_tablet',
        bakeConvexEdgeHighlight(makeBeveledExtrude(tabletPts, L.tabletD, 0.018 * S, { axis: 'z', cornerRadius: 0.025 * S }), 0.14, 0.35),
        matStoneSecondary
    ));
    runeTablet.position.set(0.42 * L.spread, moundTopY - 0.02 * S, 0.34 * L.spread);
    runeTablet.rotation.set(-0.10, 0.36, -0.05);
    animGroup.add(runeTablet);

    const runeDecalMat = makeCanvasDecal('mat_rock_rune_decal', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, pal.motif, {
            bgColor: pal.stoneB, primaryColor: crystalHex, accentColor: '#FFF6E5', transparentBg: true
        });
    }, { width: 512, height: 512, roughness: 0.42, metalness: 0.12, nightEmissive: crystalHex, nightEmissiveIntensity: nightMode ? 0.95 : 0.15, nightUseAccent: true });
    mountSurfaceDecal('rock_rune_emblem', runeTablet, runeDecalMat, [L.tabletW * 0.68, L.tabletW * 0.68], {
        face: '+z', surfaceOffset: 0.006 * S, offsetUV: [0, 0.02 * S], parent: animGroup
    });

    if (hasFoliageAndCrystals) {
        const mossSpecs = [
            ['rock_moss_cap_1', -0.14 * L.spread, heroTopY - 0.06 * S, -0.10 * L.spread, 0.24 * L.spread, 1.35, 0.44, 1.15, 0.08, -0.06],
            ['rock_moss_cap_2', -0.46 * L.spread, secTopY - 0.05 * S, 0.24 * L.spread, 0.19 * L.spread, 1.28, 0.42, 1.18, -0.06, 0.10],
            ['rock_moss_cap_3', 0.34 * L.spread, moundTopY + 0.15 * S, 0.08 * L.spread, 0.16 * L.spread, 1.32, 0.38, 1.10, 0.04, -0.08]
        ];
        for (let m = 0; m < mossSpecs.length; m++) {
            const [mName, mx, my, mz, rMoss, sx, sy, sz, rx, rz] = mossSpecs[m];
            const mGeo = makeSmoothBlob(rMoss, { wSeg: 10, hSeg: 8, amp: 0.12, scaleX: sx, scaleY: sy, scaleZ: sz, seed: 700 + m * 23 });
            const mMesh = markNamedPart(makeMesh(mName, mGeo, matMoss));
            mMesh.position.set(mx, my, mz);
            mMesh.rotation.set(rx, m * 1.1, rz);
            animGroup.add(mMesh);
        }

        const clumpPositions = [
            [-0.26 * L.spread, moundTopY - 0.01 * S, 0.54 * L.spread, 0.24 * S, 0.26 * S],
            [0.62 * L.spread, moundTopY - 0.01 * S, 0.04 * L.spread, 0.22 * S, 0.24 * S],
            [-0.28 * L.spread, moundTopY - 0.01 * S, -0.56 * L.spread, 0.25 * S, 0.28 * S]
        ];
        for (let c = 0; c < clumpPositions.length; c++) {
            const [cx, cy, cz, cw, ch] = clumpPositions[c];
            const clump = makeGroundFoliageClump(`rock_foliage_clump_${c + 1}`, matFoliage, { blades: 6, width: cw, height: ch, tiltDeg: 20 });
            clump.position.set(cx, cy, cz);
            clump.rotation.y = c * 2.1;
            animGroup.add(clump);
        }

        const crystalSpecs = [
            ['rock_crystal_1', 0.24 * L.spread, moundTopY + 0.14 * S, 0.18 * L.spread, 0.075 * S, 0.34 * S, 0.18, 0.25, -0.26],
            ['rock_crystal_2', 0.32 * L.spread, moundTopY + 0.12 * S, 0.10 * L.spread, 0.056 * S, 0.24 * S, -0.14, 0.80, -0.44],
            ['rock_crystal_3', 0.18 * L.spread, moundTopY + 0.13 * S, 0.26 * L.spread, 0.048 * S, 0.20 * S, 0.34, -0.35, -0.12],
            ['rock_crystal_4', -0.26 * L.spread, secTopY - 0.08 * S, 0.16 * L.spread, 0.046 * S, 0.18 * S, 0.22, -0.60, 0.32]
        ];
        for (const [kName, kx, ky, kz, rCrystal, kH, rx, ry, rz] of crystalSpecs) {
            const kLathe = makeLatheProfile([
                [0, 0],
                [rCrystal * 0.82, 0.02 * S],
                [rCrystal, kH * 0.68],
                [rCrystal * 0.45, kH * 0.88],
                [0, kH]
            ], 6);
            const kMesh = markNamedPart(makeMesh(kName, bakeConvexEdgeHighlight(makeFaceted(kLathe), 0.18, 0.35), matCrystal));
            kMesh.position.set(kx, ky, kz);
            kMesh.rotation.set(rx, ry, rz);
            animGroup.add(kMesh);
        }

        const mushroomSpecs = [
            [1, -0.60 * L.spread, moundTopY - 0.01 * S, 0.10 * L.spread, 0.062 * S, 0.11 * S, 0.10],
            [2, -0.68 * L.spread, moundTopY - 0.01 * S, 0.20 * L.spread, 0.044 * S, 0.08 * S, -0.14]
        ];
        for (const [mi, mx, my, mz, rCap, stemH, tiltZ] of mushroomSpecs) {
            const stemGeo = makeLatheProfile([[0, 0], [rCap * 0.38, 0], [rCap * 0.32, stemH * 0.6], [rCap * 0.28, stemH], [0, stemH]], 8);
            const stem = makeMesh(`rock_mushroom_stem_${mi}`, stemGeo, matMushroomStem);
            stem.position.set(mx, my, mz);
            stem.rotation.z = tiltZ;
            const capGeo = makeLatheProfile([[0, 0], [rCap * 0.96, 0.005 * S], [rCap, rCap * 0.28], [rCap * 0.68, rCap * 0.62], [0, rCap * 0.74]], 10);
            const cap = makeMesh(`rock_mushroom_cap_${mi}`, capGeo, matMushroomCap);
            cap.position.set(mx - Math.sin(tiltZ) * (stemH - 0.01 * S), my + Math.cos(tiltZ) * (stemH - 0.01 * S), mz);
            cap.rotation.z = tiltZ;
            animGroup.add(stem, cap);
        }

        const driftwood = makeMesh('rock_driftwood_root', makeRoundedBox(0.36 * S, 0.085 * S, 0.10 * S, 0.032 * S, 2, 2.35, 0.85), matWood);
        driftwood.position.set(-0.16 * L.spread, moundTopY + 0.03 * S, 0.42 * L.spread);
        driftwood.rotation.set(0.06, 0.58, -0.08);
        animGroup.add(driftwood);
    }

    addSocket('top_stack', animGroup, [-0.08 * L.spread, heroTopY - 0.02 * S, -0.06 * L.spread], [0, 0, 0], { accepts: ['prop_small', 'pickup', 'vfx_status'] });
    addSocket('front_entry', animGroup, [0.06 * L.spread, moundTopY + 0.06 * S, 0.50 * L.spread], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addAutoCollider([heroRock, secRock, tertRock], { name: 'col_rock_cluster', type: 'box', parentNode: animGroup, layer: 'terrain' });
    addAutoCollider(earthMound, { name: 'col_rock_base', type: 'box', parentNode: animGroup, layer: 'terrain' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}