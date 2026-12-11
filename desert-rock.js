// Asset: desert_rock | Pack: arid_desert | OpenPoly3D V1.0 Recipe
// Stratified vinyl-chibi desert sandstone rock formation with wind-carved hoodoo spire,
// embedded sand mound, desert scrub, optional saguaro cactus, carved glyph stele, and quartz cluster.

export const meta = {
    id: 'desert_rock',
    name: 'Desert Sandstone Rock Formation',
    pack: 'arid_desert',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.55, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['terrain_cover', 'biome_scatter', 'night_accents', 'equippable_sockets'],
    sceneTags: ['rock', 'boulder', 'desert', 'sandstone', 'mesa', 'arid', 'nature', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'red_mesa', options: ['red_mesa', 'ochre_dune', 'sunbleached_shale'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        rockHeight: { type: 'number', group: 'proportion', default: 1.65, min: 1.15, max: 2.25, step: 0.15 },
        clusterSpread: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 },
        hasCactusAndRelic: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Red Mesa Spire',
            values: { colorway: 'red_mesa', accentColor: '', rockHeight: 1.65, clusterSpread: 1.0, hasCactusAndRelic: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Low Dune Boulder',
            values: { colorway: 'ochre_dune', accentColor: '', rockHeight: 1.15, clusterSpread: 0.85, hasCactusAndRelic: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Grand Canyon Hoodoo',
            values: { colorway: 'red_mesa', accentColor: '', rockHeight: 2.25, clusterSpread: 1.2, hasCactusAndRelic: true, nightMode: false, scale: 1.2 }
        },
        night_or_state: {
            label: 'Moonlit Quartz Outcrop',
            values: { colorway: 'sunbleached_shale', accentColor: '#FF9E2C', rockHeight: 1.8, clusterSpread: 1.05, hasCactusAndRelic: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Wide Bare Crag',
            values: { colorway: 'ochre_dune', accentColor: '#00E5FF', rockHeight: 1.45, clusterSpread: 1.15, hasCactusAndRelic: false, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['desert_saguaro_cactus', 'desert_sandstone_arch', 'desert_oasis_palm', 'desert_nomad_tent'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeSmoothBlob, makeImplicitBlob,
        makeLatheProfile, makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
        makeFoliageAlphaTexture, makeGroundFoliageClump,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['red_mesa', 'ochre_dune', 'sunbleached_shale'], 'red_mesa');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const rockHeight = clamp(options.rockHeight, 1.15, 2.25, 1.65);
    const clusterSpread = clamp(options.clusterSpread, 0.8, 1.25, 1.0);
    const hasCactusAndRelic = options.hasCactusAndRelic !== undefined ? Boolean(options.hasCactusAndRelic) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, rockHeight, clusterSpread, hasCactusAndRelic, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        red_mesa: {
            rockMain: '#B95E3D',
            rockStrata: '#D68959',
            rockDark: '#7D3E2A',
            sand: '#E2C285',
            cactus: '#4D8E4A',
            blossom: '#F26457',
            glow: '#FF9E2C'
        },
        ochre_dune: {
            rockMain: '#C78A4E',
            rockStrata: '#E3B478',
            rockDark: '#8A5B32',
            sand: '#E7CFA0',
            cactus: '#57964E',
            blossom: '#F4A63A',
            glow: '#00E5FF'
        },
        sunbleached_shale: {
            rockMain: '#A8947C',
            rockStrata: '#CFC0AA',
            rockDark: '#6E6153',
            sand: '#DDD0B8',
            cactus: '#5B8A56',
            blossom: '#E86E82',
            glow: '#FF9E2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.red_mesa;
    const glowHex = resolveHex(accentColor, pal.glow);

    const hScale = rockHeight / 1.65;
    const L = strictLayout({
        S,
        hScale,
        spread: clusterSpread,
        moundRx: 1.38 * clusterSpread * S,
        moundH: 0.26 * S,
        moundRz: 1.24 * clusterSpread * S,
        spireH: rockHeight * S,
        spireBaseY: 0.14 * S,
        strata1Y: (0.16 + rockHeight * 0.36) * S,
        strata2Y: (0.16 + rockHeight * 0.66) * S,
        capY: (0.16 + rockHeight * 0.90) * S,
        capTopY: (0.16 + rockHeight * 0.99) * S,
        rSpire: 0.56 * S,
        rButtressL: 0.44 * S,
        rButtressR: 0.38 * S,
        rCactus: 0.115 * S,
        cactusH: 0.68 * S
    });

    const matRockMain = makeMat('mat_rock_primary', 'stone_mineral', {
        color: pal.rockMain,
        roughness: 0.88,
        metalness: 0.02,
        microKind: roleProfile.primaryMicroKind || 'stone',
        weathering: 'subtle',
        aoBottom: 0.52,
        aoTop: 1.04
    });
    const matRockStrata = makeMat('mat_rock_strata', 'secondary_trim', {
        color: pal.rockStrata,
        roughness: 0.82,
        metalness: 0.03,
        microKind: 'stone',
        weathering: 'subtle',
        aoBottom: 0.58,
        aoTop: 1.05
    });
    const matRockDark = makeMat('mat_rock_dark', 'stone_mineral', {
        color: pal.rockDark,
        roughness: 0.90,
        metalness: 0.02,
        microKind: 'stone',
        aoBottom: 0.46,
        aoTop: 1.0
    });
    const matSand = makeMat('mat_desert_sand', 'primary_surface', {
        color: pal.sand,
        roughness: 0.91,
        metalness: 0.01,
        aoBottom: 0.54,
        aoTop: 1.04
    });
    const matCactus = makeMat('mat_cactus_green', 'organic_skin', {
        color: pal.cactus,
        roughness: 0.46,
        metalness: 0.02,
        aoBottom: 0.58,
        aoTop: 1.05
    });
    const matBlossom = makeMat('mat_cactus_blossom', 'cloth_accent', {
        color: pal.blossom,
        roughness: 0.26,
        metalness: 0.04
    });
    const scrubTex = makeFoliageAlphaTexture('grass_tuft', {
        size: 256,
        baseColor: '#72803E',
        tipColor: '#CCB86E'
    });
    const matScrub = makeMat('mat_desert_scrub', 'primary_surface', {
        color: '#FFFFFF',
        map: scrubTex,
        alphaTest: 0.35,
        roughness: 0.82,
        metalness: 0.01,
        side: THREE.DoubleSide,
        aoBottom: 0.48
    });
    const matQuartz = makeMat('mat_quartz_core', 'emissive_core', {
        color: glowHex,
        roughness: 0.14,
        metalness: 0.14,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.35 : 0.18,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.35,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.red_mesa;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_rock_primary) matByName.mat_rock_primary.color.set(p.rockMain);
        if (matByName.mat_rock_strata) matByName.mat_rock_strata.color.set(p.rockStrata);
        if (matByName.mat_rock_dark) matByName.mat_rock_dark.color.set(p.rockDark);
        if (matByName.mat_desert_sand) matByName.mat_desert_sand.color.set(p.sand);
        if (matByName.mat_cactus_green) matByName.mat_cactus_green.color.set(p.cactus);
        if (matByName.mat_cactus_blossom) matByName.mat_cactus_blossom.color.set(p.blossom);
        if (matByName.mat_quartz_core) {
            matByName.mat_quartz_core.color.set(g);
            setDayEmissive(matByName.mat_quartz_core, g, 0.18);
            setNightEmissive(matByName.mat_quartz_core, g, 1.35);
        }
    });

    // 1. Grounded Sand Mound & Wind-Swept Sand Ripples (all bottoms >= 0)
    const moundGeo = makeSmoothBlob(1.0, {
        wSeg: 16,
        hSeg: 10,
        amp: 0.06,
        freq: 2.2,
        scaleX: L.moundRx,
        scaleY: L.moundH * 0.52,
        scaleZ: L.moundRz,
        seed: 11
    });
    moundGeo.computeBoundingBox();
    const moundShiftY = -moundGeo.boundingBox.min.y;
    const sandMound = markNamedPart(makeMesh('desert_sand_mound', moundGeo, matSand));
    sandMound.position.set(0, moundShiftY, 0);
    animGroup.add(sandMound);

    const rippleGeo = makeSmoothBlob(1.0, {
        wSeg: 12,
        hSeg: 8,
        amp: 0.05,
        freq: 2.6,
        scaleX: 0.62 * L.spread * S,
        scaleY: 0.075 * S,
        scaleZ: 0.24 * S,
        seed: 23
    });
    rippleGeo.computeBoundingBox();
    const rippleMinY = -rippleGeo.boundingBox.min.y;
    const ripple1 = makeMesh('desert_sand_ripple_1', rippleGeo, matSand);
    ripple1.position.set(-0.34 * L.spread * S, rippleMinY + 0.03 * S, 0.68 * L.spread * S);
    ripple1.rotation.y = 0.28;
    const ripple2 = makeMesh('desert_sand_ripple_2', rippleGeo, matSand);
    ripple2.position.set(0.46 * L.spread * S, rippleMinY + 0.025 * S, -0.58 * L.spread * S);
    ripple2.rotation.y = -0.42;
    animGroup.add(ripple1, ripple2);
    rippleGeo.dispose();

    // 2. Primary Wind-Carved Sandstone Hoodoo Spire (Implicit SDF + Faceted Chiseled Stone)
    const spireRaw = makeImplicitBlob([
        { op: 'add', a: [-0.08 * S, 0.16 * S, 0.04 * S], b: [0.04 * S, L.spireH * 0.42, -0.04 * S], r: [L.rSpire * 1.12, L.rSpire * 0.86] },
        { op: 'add', a: [0.04 * S, L.spireH * 0.40, -0.04 * S], b: [0.14 * S, L.spireH * 0.86, 0.06 * S], r: [L.rSpire * 0.82, L.rSpire * 0.64] },
        { op: 'add', pos: [0.18 * S, L.spireH * 0.82, 0.14 * S], rx: 0.46 * S, ry: 0.22 * S, rz: 0.38 * S },
        { op: 'add', pos: [-0.24 * S, L.spireH * 0.34, -0.18 * S], rx: 0.42 * S, ry: 0.34 * S, rz: 0.36 * S },
        { op: 'sub', pos: [-0.42 * S, L.spireH * 0.62, 0.28 * S], r: 0.30 * S },
        { op: 'sub', pos: [0.46 * S, L.spireH * 0.44, -0.26 * S], r: 0.26 * S }
    ], { resolution: 22, blend: 0.14 * S, noiseAmp: 0.028 * S, noiseFreq: 3.1, creaseAO: 0.32, seed: 37 });
    const spireFaceted = bakeConvexEdgeHighlight(makeFaceted(spireRaw, true), 0.14);
    spireFaceted.computeBoundingBox();
    const spireMinY = spireFaceted.boundingBox.min.y;
    const heroSpire = markNamedPart(makeMesh('rock_hero_spire', spireFaceted, matRockMain));
    heroSpire.position.set(0, Math.max(L.spireBaseY, 0.06 * S - spireMinY), 0);
    animGroup.add(heroSpire);

    // 3. Chunky Stratified Sedimentary Ledges & Mesa Cap (Distinct Z-Safe Steps)
    const strata1Geo = bakeConvexEdgeHighlight(makeRoundedBox(1.16 * S, 0.22 * S, 0.96 * S, 0.06 * S, 2, 2.35, 0.92), 0.12);
    const strata1 = markNamedPart(makeMesh('rock_strata_band_1', strata1Geo, matRockStrata));
    strata1.position.set(-0.04 * S, L.strata1Y, 0.02 * S);
    strata1.rotation.set(0.03, 0.14, -0.04);
    animGroup.add(strata1);

    const strata2Geo = bakeConvexEdgeHighlight(makeRoundedBox(0.94 * S, 0.19 * S, 0.78 * S, 0.055 * S, 2, 2.35, 0.90), 0.12);
    const strata2 = markNamedPart(makeMesh('rock_strata_band_2', strata2Geo, matRockDark));
    strata2.position.set(0.08 * S, L.strata2Y, -0.02 * S);
    strata2.rotation.set(-0.025, -0.18, 0.035);
    animGroup.add(strata2);

    const capGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.88 * S, 0.20 * S, 0.72 * S, 0.06 * S, 2, 2.4, 0.94), 0.14);
    const strataCap = markNamedPart(makeMesh('rock_strata_cap', capGeo, matRockStrata));
    strataCap.position.set(0.14 * S, L.capY, 0.06 * S);
    strataCap.rotation.set(0.02, 0.08, -0.025);
    animGroup.add(strataCap);

    // 4. Secondary Asymmetric Supporting Boulders (Front-Left, Back-Right, Rear Shelf)
    const buttressLRaw = makeSmoothBlob(L.rButtressL, {
        wSeg: 10, hSeg: 8, amp: 0.14, freq: 2.5, scaleX: 1.24, scaleY: 0.92, scaleZ: 1.06, seed: 51
    });
    const buttressLGeo = bakeConvexEdgeHighlight(makeFaceted(buttressLRaw, true), 0.13);
    buttressLGeo.computeBoundingBox();
    const buttressL = markNamedPart(makeMesh('rock_buttress_l', buttressLGeo, matRockDark));
    buttressL.position.set(-0.58 * L.spread * S, 0.05 * S - buttressLGeo.boundingBox.min.y, 0.34 * L.spread * S);
    buttressL.rotation.set(0.06, 0.42, -0.08);
    animGroup.add(buttressL);

    const buttressRRaw = makeSmoothBlob(L.rButtressR, {
        wSeg: 10, hSeg: 8, amp: 0.15, freq: 2.7, scaleX: 1.15, scaleY: 1.08, scaleZ: 0.95, seed: 63
    });
    const buttressRGeo = bakeConvexEdgeHighlight(makeFaceted(buttressRRaw, true), 0.13);
    buttressRGeo.computeBoundingBox();
    const buttressR = markNamedPart(makeMesh('rock_buttress_r', buttressRGeo, matRockMain));
    buttressR.position.set(0.56 * L.spread * S, 0.05 * S - buttressRGeo.boundingBox.min.y, -0.32 * L.spread * S);
    buttressR.rotation.set(-0.05, -0.55, 0.06);
    animGroup.add(buttressR);

    const shelfGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.76 * S, 0.46 * S, 0.54 * S, 0.06 * S, 2, 2.3, 0.86), 0.12);
    const backShelf = markNamedPart(makeMesh('rock_shelf_back', shelfGeo, matRockStrata));
    backShelf.position.set(-0.22 * L.spread * S, 0.28 * S, -0.54 * L.spread * S);
    backShelf.rotation.set(-0.14, 0.22, 0.05);
    animGroup.add(backShelf);

    // 5. Embedded Glossy Quartz Geode Seam (Always-On Mineral Contrast + Night Accent)
    const shardProfile = [
        [0, 0],
        [0.055 * S, 0.02 * S],
        [0.072 * S, 0.16 * S],
        [0.048 * S, 0.28 * S],
        [0, 0.36 * S]
    ];
    const shardBaseGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile(shardProfile, 6), true), 0.16);
    const geodeNodule = markNamedPart(makeMesh('rock_mineral_vein', shardBaseGeo, matQuartz));
    geodeNodule.position.set(0.26 * S, L.strata1Y + 0.04 * S, 0.38 * S);
    geodeNodule.rotation.set(0.58, 0.35, -0.32);
    geodeNodule.scale.set(0.78, 0.72, 0.78);
    animGroup.add(geodeNodule);

    // 6. Grounded Cobbles & Pebbles (Non-Overlapping Polar Coordinates)
    const pebbleSpecs = [
        [1, 0.74, 0.52, 0.14, 1.3, 0.72, 1.0, 71],
        [2, -0.82, -0.18, 0.16, 1.15, 0.68, 1.2, 79],
        [3, 0.18, 0.84, 0.12, 1.25, 0.64, 0.95, 83],
        [4, -0.32, -0.84, 0.13, 1.1, 0.76, 1.15, 89]
    ];
    for (const [idx, px, pz, rPeb, sx, sy, sz, pSeed] of pebbleSpecs) {
        const pebRaw = makeSmoothBlob(rPeb * S, {
            wSeg: 8, hSeg: 6, amp: 0.14, freq: 2.4, scaleX: sx, scaleY: sy, scaleZ: sz, seed: pSeed
        });
        const pebGeo = bakeConvexEdgeHighlight(makeFaceted(pebRaw, true), 0.10);
        pebGeo.computeBoundingBox();
        const pebMat = idx % 2 === 0 ? matRockDark : matRockStrata;
        const peb = makeMesh(`rock_pebble_${idx}`, pebGeo, pebMat);
        peb.position.set(px * L.spread * S, 0.04 * S - pebGeo.boundingBox.min.y, pz * L.spread * S);
        peb.rotation.set((rand() - 0.5) * 0.16, rand() * Math.PI * 2, (rand() - 0.5) * 0.16);
        animGroup.add(peb);
    }

    // 7. Grounded Desert Scrub Clumps (Alpha-Cutout MASK Foliage)
    const scrub1 = markNamedPart(makeGroundFoliageClump('desert_scrub_1', matScrub, {
        blades: 7, width: 0.24 * S, height: 0.28 * S, tiltDeg: 28
    }));
    scrub1.position.set(-0.46 * L.spread * S, 0.10 * S, 0.72 * L.spread * S);
    const scrub2 = makeGroundFoliageClump('desert_scrub_2', matScrub, {
        blades: 6, width: 0.22 * S, height: 0.24 * S, tiltDeg: 24
    });
    scrub2.position.set(0.72 * L.spread * S, 0.09 * S, -0.02 * L.spread * S);
    scrub2.rotation.y = 1.4;
    animGroup.add(scrub1, scrub2);

    // 8. Conditional Hero Asymmetry: Vinyl Saguaro Cactus, Carved Glyph Stele & Quartz Cluster
    if (hasCactusAndRelic) {
        const cacX = 0.62 * L.spread * S;
        const cacZ = 0.42 * L.spread * S;
        const cacBaseY = 0.08 * S;
        const cactusProfile = [
            [0, 0],
            [L.rCactus * 0.88, 0.02 * S],
            [L.rCactus * 1.04, L.cactusH * 0.25],
            [L.rCactus * 1.08, L.cactusH * 0.68],
            [L.rCactus * 0.92, L.cactusH * 0.90],
            [L.rCactus * 0.52, L.cactusH * 0.98],
            [0, L.cactusH]
        ];
        const cactusTrunk = markNamedPart(makeMesh('cactus_trunk', makeLatheProfile(cactusProfile, 12), matCactus));
        cactusTrunk.position.set(cacX, cacBaseY, cacZ);
        animGroup.add(cactusTrunk);

        const armLGeo = makeTaperedTube([
            [0, L.cactusH * 0.42, 0],
            [0.14 * S, L.cactusH * 0.44, 0.02 * S],
            [0.21 * S, L.cactusH * 0.54, 0.03 * S],
            [0.21 * S, L.cactusH * 0.78, 0.03 * S]
        ], [L.rCactus * 0.68, L.rCactus * 0.64, L.rCactus * 0.62, L.rCactus * 0.52], 12, 10, { capEnds: true });
        const armL = makeMesh('cactus_arm_l', armLGeo, matCactus);
        armL.position.set(cacX, cacBaseY, cacZ);

        const armRGeo = makeTaperedTube([
            [0, L.cactusH * 0.54, 0],
            [-0.12 * S, L.cactusH * 0.56, -0.02 * S],
            [-0.18 * S, L.cactusH * 0.66, -0.03 * S],
            [-0.18 * S, L.cactusH * 0.84, -0.03 * S]
        ], [L.rCactus * 0.62, L.rCactus * 0.58, L.rCactus * 0.54, L.rCactus * 0.46], 12, 10, { capEnds: true });
        const armR = makeMesh('cactus_arm_r', armRGeo, matCactus);
        armR.position.set(cacX, cacBaseY, cacZ);

        const blossomGeo = makeSmoothBlob(0.065 * S, { wSeg: 10, hSeg: 8, amp: 0.16, freq: 3.5, scaleY: 0.72, seed: 97 });
        const cactusBlossom = makeMesh('cactus_blossom', blossomGeo, matBlossom);
        cactusBlossom.position.set(cacX, cacBaseY + L.cactusH + 0.02 * S, cacZ);
        animGroup.add(armL, armR, cactusBlossom);

        // Carved Sandstone Glyph Stele + 512px Civilization Motif Decal
        const tabletW = 0.36 * S, tabletH = 0.56 * S, tabletD = 0.12 * S;
        const tabletGeo = bakeConvexEdgeHighlight(makeRoundedBox(tabletW, tabletH, tabletD, 0.025 * S, 2, 2.4, 0.92), 0.12);
        const relicTablet = markNamedPart(makeMesh('relic_tablet_slab', tabletGeo, matRockStrata));
        relicTablet.position.set(-0.34 * L.spread * S, 0.34 * S, 0.56 * L.spread * S);
        relicTablet.rotation.set(-0.18, 0.24, 0.06);
        animGroup.add(relicTablet);

        const glyphMat = makeCanvasDecal('mat_glyph_decal', (ctx2d, w, h) => {
            drawCivilizationMotif(ctx2d, w, h, 'arid_hieroglyph', {
                bgColor: pal.rockDark,
                primaryColor: '#F3D299',
                accentColor: glowHex
            });
        }, { width: 512, height: 512, roughness: 0.44, metalness: 0.08 });
        mountSurfaceDecal('relic_glyph_decal', relicTablet, glyphMat, [tabletW * 0.74, tabletH * 0.74], {
            face: '+z',
            surfaceOffset: 0.0055 * S,
            conformToSurface: 'auto',
            parent: animGroup
        });

        // Glowing Quartz Crystal Cluster emerging from shaded fissure
        const qBaseX = 0.44 * L.spread * S;
        const qBaseZ = -0.14 * L.spread * S;
        const quartzSpecs = [
            [1, 0, 0.30 * S, 0, 0.14, 0.2, -0.26, 1.0, 1.15, 1.0],
            [2, 0.08 * S, 0.26 * S, 0.07 * S, 0.34, 0.8, -0.42, 0.76, 0.85, 0.76],
            [3, -0.07 * S, 0.27 * S, -0.06 * S, -0.24, -0.6, 0.28, 0.68, 0.78, 0.68]
        ];
        for (const [qi, qx, qy, qz, rx, ry, rz, sx, sy, sz] of quartzSpecs) {
            const qMesh = makeMesh(`quartz_crystal_${qi}`, shardBaseGeo, matQuartz);
            qMesh.position.set(qBaseX + qx, qy, qBaseZ + qz);
            qMesh.rotation.set(rx, ry, rz);
            qMesh.scale.set(sx, sy, sz);
            animGroup.add(qMesh);
        }
    }
    shardBaseGeo.dispose();

    // 9. Standard Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [0, 0.08 * S, L.moundRz + 0.10 * S], [0, 0, 0], {
        accepts: ['prop_small', 'vfx_status']
    });
    addSocket('top_stack', animGroup, [0.14 * S, L.capTopY, 0.06 * S], [0, 0, 0], {
        accepts: ['prop_small', 'pickup', 'vfx_status']
    });

    addAutoCollider([heroSpire, strata1, strata2, strataCap, buttressL, buttressR, backShelf], {
        name: 'col_rock_main',
        type: 'box',
        parentNode: animGroup,
        layer: 'terrain'
    });
    addAutoCollider(sandMound, {
        name: 'col_rock_base',
        type: 'box',
        parentNode: animGroup,
        layer: 'terrain'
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