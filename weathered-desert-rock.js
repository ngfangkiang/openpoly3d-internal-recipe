// Asset: weathered_desert_rock | Pack: arid_desert | OpenPoly3D V1.0 Recipe
// Sculpted wind-carved sandstone hoodoo outcrop with stratified caprock, petroglyph tablet, desert flora & amber crystal veins.

export const meta = {
    id: 'weathered_desert_rock',
    name: 'Weathered Desert Rock',
    pack: 'arid_desert',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.45, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['biome_scatter', 'cover_obstacle', 'night_bioluminescence'],
    sceneTags: ['rock', 'desert', 'sandstone', 'boulder', 'arid', 'outcrop', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'red_mesa', options: ['red_mesa', 'golden_dune', 'obsidian_badlands'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        rockHeight: { type: 'number', group: 'proportion', default: 1.15, min: 0.85, max: 1.45, step: 0.1 },
        hasDesertFlora: { type: 'boolean', group: 'structure', default: true },
        hasCrystalVeins: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.75, max: 1.35, step: 0.1 }
    },
    presets: {
        default_hero: {
            label: 'Red Mesa Hoodoo',
            values: { colorway: 'red_mesa', accentColor: '', rockHeight: 1.15, hasDesertFlora: true, hasCrystalVeins: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Low Dune Boulder',
            values: { colorway: 'golden_dune', accentColor: '', rockHeight: 0.85, hasDesertFlora: false, hasCrystalVeins: false, nightMode: false, scale: 0.75 }
        },
        grand_max: {
            label: 'Grand Canyon Spire',
            values: { colorway: 'red_mesa', accentColor: '#FF9E2C', rockHeight: 1.45, hasDesertFlora: true, hasCrystalVeins: true, nightMode: false, scale: 1.35 }
        },
        night_or_state: {
            label: 'Moonlit Badlands Vein',
            values: { colorway: 'obsidian_badlands', accentColor: '#00E5FF', rockHeight: 1.25, hasDesertFlora: false, hasCrystalVeins: true, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Cactus Oasis Outcrop',
            values: { colorway: 'golden_dune', accentColor: '#FF9E2C', rockHeight: 0.95, hasDesertFlora: true, hasCrystalVeins: false, nightMode: false, scale: 1.15 }
        }
    },
    relatedAssets: ['desert_saguaro_cactus', 'sandstone_ruin_arch', 'arid_oasis_palm', 'desert_nomad_tent'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, rand, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeSmoothBlob,
        makeImplicitBlob, makeLatheProfile, makeTaperedTube, makeFaceted,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['red_mesa', 'golden_dune', 'obsidian_badlands'], 'red_mesa');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const rockHeight = clamp(options.rockHeight, 0.85, 1.45, 1.15);
    const hasDesertFlora = options.hasDesertFlora !== undefined ? Boolean(options.hasDesertFlora) : true;
    const hasCrystalVeins = options.hasCrystalVeins !== undefined ? Boolean(options.hasCrystalVeins) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.75, 1.35, 1.0);

    setAppliedOptions({ colorway, accentColor, rockHeight, hasDesertFlora, hasCrystalVeins, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        red_mesa: {
            stone: '#C97046', strata: '#8E472D', sand: '#E2C285',
            cactus: '#4B9452', bloom: '#F06478', wood: '#8A6B4F', glow: '#FF9E2C'
        },
        golden_dune: {
            stone: '#D6A463', strata: '#A6723B', sand: '#E8CFA0',
            cactus: '#569E4E', bloom: '#FF7D54', wood: '#967754', glow: '#FFB838'
        },
        obsidian_badlands: {
            stone: '#6B666B', strata: '#47434B', sand: '#C4B39A',
            cactus: '#427A58', bloom: '#E85D75', wood: '#6E5A49', glow: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.red_mesa;
    const glowHex = resolveHex(accentColor, pal.glow);

    const H = rockHeight * S;
    const L = strictLayout({
        S,
        H,
        baseW: 2.35 * S,
        baseH: 0.22 * S,
        baseD: 2.05 * S,
        coreBotY: 0.14 * S,
        waistY: H * 0.56,
        capY: H * 0.96,
        capW: 1.46 * S,
        capH: 0.28 * S,
        capD: 1.18 * S,
        capTopY: H * 0.96 + 0.14 * S,
        ledgeY: H * 0.44,
        tabletY: 0.42 * S,
        tabletX: 0.34 * S,
        tabletZ: 0.56 * S
    });

    const matStone = makeMat('mat_rock_sandstone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.02,
        microKind: 'stone', weathering: roleProfile.weatheringPreset || 'subtle'
    });
    const matStrata = makeMat('mat_rock_strata', 'stone_mineral', {
        color: pal.strata, roughness: 0.84, metalness: 0.04,
        microKind: 'stone', weathering: 'subtle'
    });
    const matSand = makeMat('mat_desert_sand', 'primary_surface', {
        color: pal.sand, roughness: 0.91, metalness: 0.0,
        microKind: 'stone', aoBottom: 0.72, aoTop: 1.0
    });
    const matCactus = makeMat('mat_cactus_green', 'organic_skin', {
        color: pal.cactus, roughness: 0.44, metalness: 0.02,
        surfaceFinish: 'satin'
    });
    const matBloom = makeMat('mat_cactus_bloom', 'cloth_accent', {
        color: pal.bloom, roughness: 0.36, metalness: 0.04
    });
    const matWood = makeMat('mat_dry_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.76, metalness: 0.02,
        microKind: 'bark'
    });
    const matBrass = makeMat('mat_relic_brass', 'metal_hardware', {
        color: '#D4A24C', roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
    });
    const matCrystal = makeMat('mat_desert_crystal', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.18,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.24,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.24,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.red_mesa;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_rock_sandstone) matByName.mat_rock_sandstone.color.set(p.stone);
        if (matByName.mat_rock_strata) matByName.mat_rock_strata.color.set(p.strata);
        if (matByName.mat_desert_sand) matByName.mat_desert_sand.color.set(p.sand);
        if (matByName.mat_cactus_green) matByName.mat_cactus_green.color.set(p.cactus);
        if (matByName.mat_cactus_bloom) matByName.mat_cactus_bloom.color.set(p.bloom);
        if (matByName.mat_dry_wood) matByName.mat_dry_wood.color.set(p.wood);
        if (matByName.mat_desert_crystal) {
            matByName.mat_desert_crystal.color.set(g);
            setDayEmissive(matByName.mat_desert_crystal, g, 0.24);
            setNightEmissive(matByName.mat_desert_crystal, g, 1.55);
        }
    });

    // 1. Sculpted Wind-Swept Sand Drift Plinth (bottom seated cleanly at y = 0)
    const sandPlinth = markNamedPart(makeMesh(
        'desert_sand_plinth',
        makeRoundedBox(L.baseW, L.baseH, L.baseD, L.baseH * 0.44, 2, 2.35, 0.86),
        matSand
    ));
    sandPlinth.position.set(0, L.baseH * 0.5, 0);
    animGroup.add(sandPlinth);

    const driftGeo = makeSmoothBlob(0.42 * S, { wSeg: 12, hSeg: 8, amp: 0.08, scaleX: 1.65, scaleY: 0.34, scaleZ: 1.15, seed: 11 });
    for (const [idx, dx, dz, ry] of [
        [1, -0.58 * S, 0.38 * S, 0.35],
        [2, 0.62 * S, -0.34 * S, -0.45]
    ]) {
        const drift = makeMesh(`sand_drift_${idx}`, driftGeo, matSand);
        drift.position.set(dx, L.baseH * 0.65, dz);
        drift.rotation.y = ry;
        animGroup.add(drift);
    }
    driftGeo.dispose();

    // 2. Primary Hero Mass: Wind-Carved Sandstone Hoodoo Monolith (makeImplicitBlob with wind-eroded hollows)
    const monolithGeo = bakeConvexEdgeHighlight(makeImplicitBlob([
        { op: 'add', a: [-0.18 * S, L.coreBotY + 0.14 * S, 0.06 * S], b: [0.24 * S, L.coreBotY + 0.22 * S, -0.05 * S], r: 0.56 * S },
        { op: 'add', a: [0.06 * S, L.coreBotY + 0.26 * S, 0.02 * S], b: [-0.04 * S, L.waistY, -0.04 * S], r: 0.42 * S },
        { op: 'add', a: [-0.12 * S, L.waistY + 0.08 * S, -0.02 * S], b: [0.22 * S, L.capY - 0.12 * S, 0.04 * S], r: 0.46 * S },
        { op: 'add', pos: [0.36 * S, L.coreBotY + 0.30 * S, 0.24 * S], r: 0.36 * S },
        { op: 'add', pos: [-0.34 * S, L.coreBotY + 0.26 * S, -0.22 * S], r: 0.38 * S },
        { op: 'sub', pos: [-0.36 * S, L.waistY - 0.04 * S, 0.36 * S], r: 0.30 * S },
        { op: 'sub', pos: [0.38 * S, L.waistY + 0.04 * S, -0.34 * S], r: 0.28 * S }
    ], { resolution: 26, blend: 0.14 * S, noiseAmp: 0.026 * S, noiseFreq: 3.1, creaseAO: 0.22, seed: 42 }));
    const monolith = markNamedPart(makeMesh('hoodoo_monolith_core', monolithGeo, matStone));
    animGroup.add(monolith);

    // 3. Stratified Caprock & Sedimentary Ledges (stepped clearly with zero coplanar overlap)
    const capRock = markNamedPart(makeMesh(
        'sandstone_caprock_top',
        bakeConvexEdgeHighlight(makeRoundedBox(L.capW, L.capH, L.capD, 0.07 * S, 2, 2.35, 1.06)),
        matStrata
    ));
    capRock.position.set(0.06 * S, L.capY, 0.02 * S);
    capRock.rotation.set(0.03, 0.14, -0.045);
    animGroup.add(capRock);

    const capCrown = makeMesh(
        'sandstone_caprock_crown',
        bakeConvexEdgeHighlight(makeRoundedBox(L.capW * 0.72, 0.16 * S, L.capD * 0.74, 0.05 * S, 2, 2.4, 0.88)),
        matStone
    );
    capCrown.position.set(0.02 * S, L.capY + L.capH * 0.56, -0.04 * S);
    capCrown.rotation.set(0.02, 0.18, -0.03);
    animGroup.add(capCrown);

    const midStrata = markNamedPart(makeMesh(
        'sandstone_strata_band_mid',
        bakeConvexEdgeHighlight(makeRoundedBox(1.18 * S, 0.20 * S, 0.96 * S, 0.055 * S, 2, 2.4, 0.94)),
        matStrata
    ));
    midStrata.position.set(0.04 * S, L.ledgeY, -0.02 * S);
    midStrata.rotation.set(-0.02, -0.10, 0.025);
    animGroup.add(midStrata);

    const rearShelf = makeMesh(
        'sandstone_rear_shelf',
        bakeConvexEdgeHighlight(makeRoundedBox(0.92 * S, 0.24 * S, 0.68 * S, 0.05 * S, 2, 2.35, 0.90)),
        matStrata
    );
    rearShelf.position.set(-0.22 * S, L.coreBotY + 0.34 * S, -0.44 * S);
    rearShelf.rotation.set(0.04, 0.22, -0.03);
    animGroup.add(rearShelf);

    // 4. Flanking Sandstone Boulder Cluster (non-overlapping grounded footprints)
    const boulderSpecs = [
        ['boulder_front_right', 0.66 * S, 0.34 * S, 0.42 * S, 0.32 * S, 1.18, 0.86, 1.05, 0.42, matStrata, 21],
        ['boulder_front_left', -0.68 * S, 0.28 * S, 0.36 * S, 0.27 * S, 1.24, 0.78, 1.10, -0.55, matStone, 33],
        ['boulder_rear_right', 0.58 * S, 0.32 * S, -0.52 * S, 0.30 * S, 1.12, 0.92, 1.16, 1.15, matStone, 47],
        ['boulder_rear_left', -0.62 * S, 0.36 * S, -0.46 * S, 0.34 * S, 1.20, 0.88, 1.02, -0.82, matStrata, 59]
    ];
    for (const [bName, bx, by, bz, rB, sx, sy, sz, ry, bMat, bSeed] of boulderSpecs) {
        const bGeo = bakeConvexEdgeHighlight(makeSmoothBlob(rB, {
            wSeg: 12, hSeg: 10, amp: 0.11, freq: 2.2, scaleX: sx, scaleY: sy, scaleZ: sz, seed: bSeed
        }));
        const bMesh = markNamedPart(makeMesh(bName, bGeo, bMat));
        bMesh.position.set(bx, by, bz);
        bMesh.rotation.set((rand() - 0.5) * 0.08, ry, (rand() - 0.5) * 0.08);
        animGroup.add(bMesh);
    }

    // 5. Recessed Desert Petroglyph Plaque + 512px Civilization Motif Decal
    const tabletFrame = markNamedPart(makeMesh(
        'desert_petroglyph_tablet',
        makeRecessedPanel(0.42 * S, 0.46 * S, 0.12 * S, 0.05 * S, 0.045 * S, 0.015 * S),
        matStrata
    ));
    tabletFrame.position.set(L.tabletX, L.tabletY, L.tabletZ);
    tabletFrame.rotation.set(-0.08, 0.32, 0.02);
    animGroup.add(tabletFrame);

    const glyphMat = makeCanvasDecal('mat_desert_petroglyph', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'arid_hieroglyph', {
            bgColor: pal.strata, primaryColor: '#E8C589', accentColor: glowHex
        });
    }, { width: 512, height: 512, roughness: 0.72, metalness: 0.08 });
    mountSurfaceDecal('desert_petroglyph_decal', tabletFrame, glyphMat, [0.28 * S, 0.32 * S], {
        face: '+z', insideRecess: true, recessDepth: 0.045 * S, surfaceOffset: 0.005 * S, parent: animGroup
    });

    // 6. Scattered Ground Pebbles (360° base detail)
    const pebbleGeo = makeSmoothBlob(0.085 * S, { wSeg: 8, hSeg: 6, amp: 0.12, scaleX: 1.35, scaleY: 0.62, scaleZ: 1.1, seed: 73 });
    const pebbleCoords = [
        [-0.32 * S, 0.78 * S, 1.0, 0.2],
        [0.14 * S, 0.82 * S, 0.85, 1.1],
        [0.88 * S, 0.06 * S, 1.15, -0.6],
        [-0.90 * S, -0.08 * S, 0.92, 0.8],
        [0.08 * S, -0.80 * S, 1.05, 2.1],
        [-0.42 * S, -0.74 * S, 0.78, -1.4]
    ];
    for (const [idx, [px, pz, pScale, pry]] of pebbleCoords.entries()) {
        const peb = makeMesh(`desert_pebble_${idx + 1}`, pebbleGeo, idx % 2 === 0 ? matStone : matStrata);
        peb.position.set(px, L.baseH + 0.015 * S, pz);
        peb.scale.setScalar(pScale);
        peb.rotation.y = pry;
        animGroup.add(peb);
    }
    pebbleGeo.dispose();

    // 7. Optional Structure Knob 1: Desert Prickly-Pear Cactus & Sun-Bleached Driftwood (Hero Asymmetry)
    if (hasDesertFlora) {
        const cX = -0.50 * S, cZ = 0.56 * S, cY = L.baseH + 0.14 * S;
        const padMain = markNamedPart(makeMesh(
            'cactus_pad_main',
            makeSmoothBlob(0.16 * S, { wSeg: 12, hSeg: 10, amp: 0.05, scaleX: 0.88, scaleY: 1.35, scaleZ: 0.46, seed: 81 }),
            matCactus
        ));
        padMain.position.set(cX, cY, cZ);
        padMain.rotation.set(0.06, 0.42, 0.08);
        animGroup.add(padMain);

        const padL = makeMesh(
            'cactus_pad_left',
            makeSmoothBlob(0.125 * S, { wSeg: 10, hSeg: 8, amp: 0.05, scaleX: 0.85, scaleY: 1.25, scaleZ: 0.44, seed: 82 }),
            matCactus
        );
        padL.position.set(cX - 0.14 * S, cY + 0.18 * S, cZ + 0.04 * S);
        padL.rotation.set(0.08, 0.35, 0.48);
        animGroup.add(padL);

        const padR = makeMesh(
            'cactus_pad_right',
            makeSmoothBlob(0.11 * S, { wSeg: 10, hSeg: 8, amp: 0.05, scaleX: 0.82, scaleY: 1.18, scaleZ: 0.42, seed: 83 }),
            matCactus
        );
        padR.position.set(cX + 0.12 * S, cY + 0.14 * S, cZ - 0.04 * S);
        padR.rotation.set(-0.06, 0.52, -0.44);
        animGroup.add(padR);

        const bloomGeo = makeLatheProfile([
            [0, 0], [0.032 * S, 0.015 * S], [0.052 * S, 0.055 * S], [0.038 * S, 0.075 * S], [0, 0.058 * S]
        ], 10);
        const bloom1 = makeMesh('cactus_bloom_1', bloomGeo, matBloom);
        bloom1.position.set(cX - 0.19 * S, cY + 0.31 * S, cZ + 0.05 * S);
        bloom1.rotation.z = 0.28;
        const bloom2 = makeMesh('cactus_bloom_2', bloomGeo, matBloom);
        bloom2.position.set(cX + 0.16 * S, cY + 0.25 * S, cZ - 0.05 * S);
        bloom2.rotation.z = -0.32;
        animGroup.add(bloom1, bloom2);
        bloomGeo.dispose();

        const driftBranch = markNamedPart(makeMesh(
            'desert_driftwood_branch',
            makeTaperedTube([
                [0.26 * S, L.baseH + 0.04 * S, -0.48 * S],
                [0.44 * S, L.baseH + 0.14 * S, -0.62 * S],
                [0.64 * S, L.baseH + 0.26 * S, -0.56 * S],
                [0.78 * S, L.baseH + 0.34 * S, -0.66 * S]
            ], [0.058 * S, 0.046 * S, 0.032 * S, 0.014 * S], 12, 8),
            matWood
        ));
        animGroup.add(driftBranch);

        const driftTwig = makeMesh(
            'desert_driftwood_twig',
            makeTaperedTube([
                [0.46 * S, L.baseH + 0.15 * S, -0.60 * S],
                [0.52 * S, L.baseH + 0.28 * S, -0.74 * S],
                [0.60 * S, L.baseH + 0.35 * S, -0.78 * S]
            ], [0.030 * S, 0.020 * S, 0.010 * S], 8, 6),
            matWood
        );
        animGroup.add(driftTwig);
    }

    // 8. Optional Structure Knob 2: Desert Sun-Amber Crystal Veins & Brass Wayfinder Ring
    if (hasCrystalVeins) {
        const crystalSpecs = [
            ['desert_crystal_main', -0.26 * S, L.waistY - 0.16 * S, 0.24 * S, 0.068 * S, 0.34 * S, 0.38, 0.25, 0.34],
            ['desert_crystal_sub_1', -0.34 * S, L.waistY - 0.20 * S, 0.16 * S, 0.050 * S, 0.24 * S, 0.24, 0.72, 0.62],
            ['desert_crystal_sub_2', -0.18 * S, L.waistY - 0.22 * S, 0.30 * S, 0.046 * S, 0.21 * S, 0.56, -0.18, 0.14],
            ['desert_crystal_rear_1', 0.26 * S, L.waistY - 0.06 * S, -0.24 * S, 0.056 * S, 0.26 * S, -0.34, 0.45, -0.38],
            ['desert_crystal_rear_2', 0.34 * S, L.waistY - 0.10 * S, -0.18 * S, 0.042 * S, 0.19 * S, -0.18, -0.62, -0.58]
        ];
        for (const [cName, cx, cy, cz, rCry, hCry, rx, ry, rz] of crystalSpecs) {
            const rawCry = makeLatheProfile([
                [0, 0], [rCry * 0.85, 0.02 * S], [rCry, hCry * 0.66], [0, hCry]
            ], 6);
            const cryGeo = bakeConvexEdgeHighlight(makeFaceted(rawCry));
            const cryMesh = markNamedPart(makeMesh(cName, cryGeo, matCrystal));
            cryMesh.position.set(cx, cy, cz);
            cryMesh.rotation.set(rx, ry, rz);
            animGroup.add(cryMesh);
        }

        const ringGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0], [0.14 * S, 0], [0.15 * S, 0.03 * S], [0.14 * S, 0.06 * S], [0, 0.06 * S]
        ], 16));
        const cairnRing = markNamedPart(makeMesh('relic_wayfinder_disc', ringGeo, matBrass));
        cairnRing.position.set(-0.24 * S, L.coreBotY + 0.45 * S, -0.46 * S);
        cairnRing.rotation.set(0.04, 0.22, -0.03);
        animGroup.add(cairnRing);

        const cairnFinial = makeMesh(
            'relic_wayfinder_pin',
            bakeConvexEdgeHighlight(makeLatheProfile([
                [0, 0], [0.042 * S, 0.02 * S], [0.028 * S, 0.12 * S], [0.050 * S, 0.16 * S], [0, 0.22 * S]
            ], 12)),
            matBrass
        );
        cairnFinial.position.set(-0.24 * S, L.coreBotY + 0.49 * S, -0.46 * S);
        cairnFinial.rotation.set(0.04, 0.22, -0.03);
        animGroup.add(cairnFinial);
    }

    // 9. Standard Sockets & Analytical Colliders
    addSocket('top_stack', animGroup, [0.04 * S, L.capTopY + 0.14 * S, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('front_entry', animGroup, [0, L.baseH, L.baseD * 0.44], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addAutoCollider([monolith, capRock, capCrown, midStrata], { name: 'col_rock_outcrop', type: 'box', parentNode: animGroup, layer: 'terrain' });
    addAutoCollider(sandPlinth, { name: 'col_rock_base', type: 'box', parentNode: animGroup, layer: 'terrain' });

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