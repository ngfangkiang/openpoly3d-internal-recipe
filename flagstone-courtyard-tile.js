// Asset: flagstone_courtyard_tile | Pack: modular_building_kit | OpenPoly3D V1.0 Recipe
// Blueprint: 2.0m x 2.0m top-center locked modular courtyard tile with dressed ashlar flagstones,
// recessed mortar bed, selectable central drain grate or compass medallion, corner brass hardware & moss tufts.

export const meta = {
    id: 'flagstone_courtyard_tile',
    name: 'Flagstone Courtyard Tile',
    pack: 'modular_building_kit',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'top-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: {
        surface: 'floor',
        clearanceRadius: 1.0,
        canStackOnTop: true,
        defaultForwardAxis: '+Z',
        upAxis: '+Y'
    },
    affordances: ['modular_2m_snap', 'tiling_floor', 'walkable_courtyard', 'drain_grate'],
    sceneTags: ['courtyard', 'flagstone', 'floor', 'tile', 'modular', 'medieval', 'plaza'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 42, fillRatio: 0.72 },
    parameters: {
        colorway: {
            type: 'select',
            group: 'style',
            default: 'limestone_plaza',
            options: ['limestone_plaza', 'slate_keep', 'terracotta_villa']
        },
        accentColor: { type: 'color', group: 'style', default: '' },
        slabDepth: { type: 'number', group: 'proportion', default: 0.22, min: 0.16, max: 0.30, step: 0.02 },
        flagstoneRelief: { type: 'number', group: 'proportion', default: 0.014, min: 0.008, max: 0.022, step: 0.002 },
        centerFeature: {
            type: 'select',
            group: 'structure',
            default: 'iron_drain',
            options: ['iron_drain', 'compass_medallion', 'cobble_only']
        },
        hasMossAndBorder: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Limestone Drain Courtyard',
            values: {
                colorway: 'limestone_plaza',
                accentColor: '',
                slabDepth: 0.22,
                flagstoneRelief: 0.014,
                centerFeature: 'iron_drain',
                hasMossAndBorder: true,
                nightMode: false
            }
        },
        compact_min: {
            label: 'Slim Bare Flagstone',
            values: {
                colorway: 'limestone_plaza',
                accentColor: '',
                slabDepth: 0.16,
                flagstoneRelief: 0.008,
                centerFeature: 'cobble_only',
                hasMossAndBorder: false,
                nightMode: false
            }
        },
        grand_max: {
            label: 'Terracotta Compass Plaza',
            values: {
                colorway: 'terracotta_villa',
                accentColor: '',
                slabDepth: 0.30,
                flagstoneRelief: 0.022,
                centerFeature: 'compass_medallion',
                hasMossAndBorder: true,
                nightMode: false
            }
        },
        night_or_state: {
            label: 'Lit Slate Keep Night',
            values: {
                colorway: 'slate_keep',
                accentColor: '#FF9E2C',
                slabDepth: 0.24,
                flagstoneRelief: 0.016,
                centerFeature: 'iron_drain',
                hasMossAndBorder: true,
                nightMode: true
            }
        },
        alt_silhouette: {
            label: 'Arcane Slate Medallion',
            values: {
                colorway: 'slate_keep',
                accentColor: '#00E5FF',
                slabDepth: 0.20,
                flagstoneRelief: 0.018,
                centerFeature: 'compass_medallion',
                hasMossAndBorder: false,
                nightMode: false
            }
        }
    },
    relatedAssets: [
        'courtyard_balustrade_wall',
        'courtyard_stone_archway',
        'courtyard_lantern_bollard',
        'courtyard_tiered_fountain'
    ],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeRecessedPanel,
        makeSmoothBlob, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        bakeConvexEdgeHighlight, inferSpatialPropRoleProfile,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['limestone_plaza', 'slate_keep', 'terracotta_villa'], 'limestone_plaza');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const slabDepth = clamp(options.slabDepth, 0.16, 0.30, 0.22);
    const flagstoneRelief = clamp(options.flagstoneRelief, 0.008, 0.022, 0.014);
    const centerFeature = pick(options.centerFeature, ['iron_drain', 'compass_medallion', 'cobble_only'], 'iron_drain');
    const hasMossAndBorder = options.hasMossAndBorder !== undefined ? Boolean(options.hasMossAndBorder) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({
        colorway,
        accentColor,
        slabDepth,
        flagstoneRelief,
        centerFeature,
        hasMossAndBorder,
        nightMode
    });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        limestone_plaza: {
            stoneA: '#B8B0A0',
            stoneB: '#9E9687',
            curb: '#867F72',
            mortar: '#5A564E',
            iron: '#3A414A',
            brass: '#D4A24C',
            moss: '#4F7A42',
            glow: '#FF9E2C'
        },
        slate_keep: {
            stoneA: '#707986',
            stoneB: '#5D6673',
            curb: '#4C535F',
            mortar: '#343942',
            iron: '#2E343C',
            brass: '#C9A45A',
            moss: '#3E6E4A',
            glow: '#00E5FF'
        },
        terracotta_villa: {
            stoneA: '#C68E6B',
            stoneB: '#B07B5B',
            curb: '#9A8876',
            mortar: '#6A584C',
            iron: '#3E3A38',
            brass: '#D9A74A',
            moss: '#5B8444',
            glow: '#FF9E2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.limestone_plaza;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        tileSpan: 2.0,
        insetSpan: 1.992,
        slabDepth,
        flagstoneRelief,
        mortarBedH: slabDepth - flagstoneRelief,
        stoneEmbed: 0.024,
        stoneH: flagstoneRelief + 0.024,
        centerBaySpan: 0.62,
        curbThick: 0.065,
        rMedallion: 0.24,
        rBolt: 0.018,
        smoothness: Math.min(Math.max(roleProfile.smoothness || 2.4, 2.2), 2.6)
    });

    const matStoneA = makeMat('mat_tile_stone_a', 'stone_mineral', {
        color: pal.stoneA,
        roughness: 0.88,
        metalness: 0.02,
        aoYRange: [-L.slabDepth, 0],
        weathering: 'subtle'
    });
    const matStoneB = makeMat('mat_tile_stone_b', 'stone_mineral', {
        color: pal.stoneB,
        roughness: 0.85,
        metalness: 0.03,
        aoYRange: [-L.slabDepth, 0],
        weathering: 'subtle'
    });
    const matCurb = makeMat('mat_tile_curb', 'stone_mineral', {
        color: pal.curb,
        roughness: 0.86,
        metalness: 0.03,
        aoYRange: [-L.slabDepth, 0]
    });
    const matMortar = makeMat('mat_tile_mortar', 'stone_mineral', {
        color: pal.mortar,
        roughness: 0.92,
        metalness: 0.0,
        aoYRange: [-L.slabDepth, 0]
    });
    const matIron = makeMat('mat_tile_iron', 'metal_hardware', {
        color: pal.iron,
        roughness: 0.30,
        metalness: 0.56,
        hdrMetalness: 0.88
    });
    const matBrass = makeMat('mat_tile_brass', 'metal_hardware', {
        color: pal.brass,
        roughness: 0.25,
        metalness: 0.58,
        hdrMetalness: 0.90
    });
    const matMoss = makeMat('mat_tile_moss', 'secondary_trim', {
        color: pal.moss,
        roughness: 0.86,
        metalness: 0.0,
        microTexture: true,
        microKind: 'bark'
    });
    const matGlow = makeMat('mat_tile_glow', 'emissive_core', {
        color: glowHex,
        roughness: 0.14,
        metalness: 0.12,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.45 : 0.18,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    const matCompassDecal = makeCanvasDecal('mat_tile_compass_decal', (ctx, w, h) => {
        drawCivilizationMotif(ctx, w, h, 'maritime_compass', {
            bgColor: pal.curb,
            primaryColor: pal.brass,
            accentColor: '#FFF6E5',
            transparentBg: false
        });
    }, {
        size: 256,
        roughness: 0.42,
        metalness: 0.38,
        clipCircle: true,
        transparent: true,
        alphaTest: 0.35
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.limestone_plaza;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_tile_stone_a) matByName.mat_tile_stone_a.color.set(p.stoneA);
        if (matByName.mat_tile_stone_b) matByName.mat_tile_stone_b.color.set(p.stoneB);
        if (matByName.mat_tile_curb) matByName.mat_tile_curb.color.set(p.curb);
        if (matByName.mat_tile_mortar) matByName.mat_tile_mortar.color.set(p.mortar);
        if (matByName.mat_tile_iron) matByName.mat_tile_iron.color.set(p.iron);
        if (matByName.mat_tile_brass) matByName.mat_tile_brass.color.set(p.brass);
        if (matByName.mat_tile_moss) matByName.mat_tile_moss.color.set(p.moss);
        if (matByName.mat_tile_glow) {
            matByName.mat_tile_glow.color.set(g);
            setDayEmissive(matByName.mat_tile_glow, g, 0.18);
            setNightEmissive(matByName.mat_tile_glow, g, 1.45);
        }
    });

    // Primary: 2.000m x 2.000m flush-mating structural mortar bed + recessed under-plinth
    const mortarBedGeo = makeRoundedBox(
        L.tileSpan,
        L.mortarBedH,
        L.tileSpan,
        0.008,
        { segments: 1, smoothness: L.smoothness, flatAxes: ['x', 'z'] }
    );
    const mortarBed = markNamedPart(makeMesh('tile_mortar_bed', mortarBedGeo, matMortar));
    mortarBed.position.set(0, -L.flagstoneRelief - L.mortarBedH * 0.5, 0);
    animGroup.add(mortarBed);
    mortarBedGeo.dispose();

    const subPlinthH = Math.max(0.048, L.mortarBedH * 0.34);
    const subPlinthGeo = makeRoundedBox(L.insetSpan - 0.02, subPlinthH, L.insetSpan - 0.02, 0.010, { segments: 1, smoothness: 2.5 });
    const subPlinth = markNamedPart(makeMesh('tile_sub_plinth', subPlinthGeo, matCurb));
    subPlinth.position.set(0, -L.slabDepth + subPlinthH * 0.5, 0);
    animGroup.add(subPlinth);
    subPlinthGeo.dispose();

    // Secondary: 4 recessed side cornice bands inset within +-0.996m for clean 4-view slab profile
    const sideBandH = Math.max(0.036, L.mortarBedH * 0.24);
    const sideBandY = -L.flagstoneRelief - sideBandH * 0.65;
    const sideBandGeoX = makeRoundedBox(1.88, sideBandH, 0.018, 0.005, 1, 2.5);
    const sideBandGeoZ = makeRoundedBox(0.018, sideBandH, 1.88, 0.005, 1, 2.5);
    const sideBandN = makeMesh('tile_edge_trim_n', sideBandGeoX, matCurb);
    sideBandN.position.set(0, sideBandY, -0.985);
    const sideBandS = makeMesh('tile_edge_trim_s', sideBandGeoX, matCurb);
    sideBandS.position.set(0, sideBandY, 0.985);
    const sideBandE = makeMesh('tile_edge_trim_e', sideBandGeoZ, matCurb);
    sideBandE.position.set(0.985, sideBandY, 0);
    const sideBandW = makeMesh('tile_edge_trim_w', sideBandGeoZ, matCurb);
    sideBandW.position.set(-0.985, sideBandY, 0);
    animGroup.add(sideBandN, sideBandS, sideBandE, sideBandW);
    sideBandGeoX.dispose();
    sideBandGeoZ.dispose();

    // Primary Paving: 16 dressed ashlar flagstones arranged around the central 0.62m bay
    // Strictly bounded within |x|, |z| <= 0.994m so mating faces remain Z-fight free
    const stoneSpecs = [
        // 4 large corner slabs
        { name: 'flagstone_nw', x: -0.665, z: -0.665, w: 0.63, d: 0.63, alt: false },
        { name: 'flagstone_ne', x: 0.665, z: -0.665, w: 0.63, d: 0.63, alt: true },
        { name: 'flagstone_sw', x: -0.665, z: 0.665, w: 0.63, d: 0.63, alt: true },
        { name: 'flagstone_se', x: 0.665, z: 0.665, w: 0.63, d: 0.63, alt: false },
        // 8 outer stretcher pavers (2 per edge)
        { name: 'flagstone_n1', x: -0.165, z: -0.815, w: 0.30, d: 0.33, alt: true },
        { name: 'flagstone_n2', x: 0.165, z: -0.815, w: 0.30, d: 0.33, alt: false },
        { name: 'flagstone_s1', x: -0.165, z: 0.815, w: 0.30, d: 0.33, alt: false },
        { name: 'flagstone_s2', x: 0.165, z: 0.815, w: 0.30, d: 0.33, alt: true },
        { name: 'flagstone_w1', x: -0.815, z: -0.165, w: 0.33, d: 0.30, alt: true },
        { name: 'flagstone_w2', x: -0.815, z: 0.165, w: 0.33, d: 0.30, alt: false },
        { name: 'flagstone_e1', x: 0.815, z: -0.165, w: 0.33, d: 0.30, alt: false },
        { name: 'flagstone_e2', x: 0.815, z: 0.165, w: 0.33, d: 0.30, alt: true },
        // 4 inner framing curb stones around the central bay
        { name: 'flagstone_inner_n', x: 0.0, z: -0.475, w: 0.62, d: 0.28, alt: false },
        { name: 'flagstone_inner_s', x: 0.0, z: 0.475, w: 0.62, d: 0.28, alt: true },
        { name: 'flagstone_inner_w', x: -0.475, z: 0.0, w: 0.28, d: 0.62, alt: true },
        { name: 'flagstone_inner_e', x: 0.475, z: 0.0, w: 0.28, d: 0.62, alt: false }
    ];

    for (let i = 0; i < stoneSpecs.length; i++) {
        const s = stoneSpecs[i];
        const yJitter = (rand() - 0.5) * 0.0024;
        const tiltX = (rand() - 0.5) * 0.016;
        const tiltZ = (rand() - 0.5) * 0.016;
        const bevelR = Math.min(0.012, L.flagstoneRelief * 0.72);
        const geo = bakeConvexEdgeHighlight(makeRoundedBox(s.w, L.stoneH, s.d, bevelR, 1, L.smoothness));
        const stone = makeMesh(s.name, geo, s.alt ? matStoneB : matStoneA);
        stone.position.set(s.x, -L.stoneH * 0.5 + yJitter, s.z);
        stone.rotation.set(tiltX, 0, tiltZ);
        if (i < 4) markNamedPart(stone);
        animGroup.add(stone);
        geo.dispose();
    }

    // Center Bay Structure: Iron Drain Grate vs Compass Medallion vs Dressed Cobble
    if (centerFeature === 'iron_drain') {
        const basinH = 0.068;
        const drainCurb = markNamedPart(makeMesh(
            'center_drain_curb',
            makeRecessedPanel(L.centerBaySpan, basinH, L.centerBaySpan, L.curbThick, 0.048, 0.008, { upAxis: '+y' }),
            matCurb
        ));
        drainCurb.position.set(0, -basinH * 0.5 - 0.001, 0);
        animGroup.add(drainCurb);

        const grateSpan = L.centerBaySpan - L.curbThick * 2 - 0.012;
        const grateFrame = markNamedPart(makeMesh(
            'drain_grate_frame',
            makeRecessedPanel(grateSpan, 0.026, grateSpan, 0.036, 0.020, 0.005, { upAxis: '+y', omitBack: true }),
            matIron
        ));
        grateFrame.position.set(0, -0.016, 0);
        animGroup.add(grateFrame);

        const barCount = 5;
        const barSpan = grateSpan - 0.048;
        const barGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024, 0.018, barSpan, 0.004, 1, 2.5));
        for (let i = 0; i < barCount; i++) {
            const bx = -barSpan * 0.38 + (i / (barCount - 1)) * (barSpan * 0.76);
            const bar = makeMesh(`drain_bar_${i + 1}`, barGeo, matIron);
            bar.position.set(bx, -0.013, 0);
            animGroup.add(bar);
        }
        barGeo.dispose();

        const crossGeo = makeRoundedBox(barSpan, 0.014, 0.020, 0.004, 1, 2.5);
        for (const [ci, cz] of [[1, -0.10], [2, 0.10]]) {
            const cross = makeMesh(`drain_cross_${ci}`, crossGeo, matIron);
            cross.position.set(0, -0.021, cz);
            animGroup.add(cross);
        }
        crossGeo.dispose();

        const boltGeo = makeLatheProfile(
            [[0, 0], [L.rBolt, 0], [L.rBolt, 0.008], [L.rBolt * 0.65, 0.014], [0, 0.014]],
            6
        );
        const bOff = grateSpan * 0.5 - 0.022;
        for (const [bi, bx, bz] of [[1, -bOff, -bOff], [2, bOff, -bOff], [3, -bOff, bOff], [4, bOff, bOff]]) {
            const bolt = makeMesh(`drain_bolt_${bi}`, boltGeo, matBrass);
            bolt.position.set(bx, -0.006, bz);
            animGroup.add(bolt);
        }
        boltGeo.dispose();
    } else if (centerFeature === 'compass_medallion') {
        const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.centerBaySpan, L.stoneH, L.centerBaySpan, 0.012, 1, L.smoothness));
        const plinth = markNamedPart(makeMesh('center_medallion_plinth', plinthGeo, matCurb));
        plinth.position.set(0, -L.stoneH * 0.5, 0);
        animGroup.add(plinth);
        plinthGeo.dispose();

        const bezelGeo = makeLatheProfile([
            [0, 0],
            [L.rMedallion + 0.028, 0],
            [L.rMedallion + 0.028, 0.014],
            [L.rMedallion + 0.012, 0.020],
            [L.rMedallion - 0.006, 0.014],
            [0, 0.014]
        ], 16);
        const bezel = markNamedPart(makeMesh('medallion_brass_bezel', bezelGeo, matBrass));
        bezel.position.set(0, -0.014, 0);
        animGroup.add(bezel);
        bezelGeo.dispose();

        const capGeo = makeLatheProfile([
            [0, 0],
            [L.rMedallion - 0.008, 0],
            [L.rMedallion - 0.008, 0.018],
            [0, 0.018]
        ], 16);
        const capMesh = markNamedPart(makeMesh('medallion_face_cap', capGeo, matStoneA));
        capMesh.position.set(0, -0.017, 0);
        animGroup.add(capMesh);
        capGeo.dispose();

        const decalDiam = (L.rMedallion - 0.008) * 1.80;
        mountSurfaceDecal('medallion_compass_decal', capMesh, matCompassDecal, [decalDiam, decalDiam], {
            face: '+y',
            shape: 'circle',
            surfaceOffset: 0.0045
        });

        const studGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044, 0.016, 0.044, 0.006, 1, 2.5));
        const sOff = L.centerBaySpan * 0.5 - 0.056;
        for (const [si, sx, sz] of [[1, -sOff, -sOff], [2, sOff, -sOff], [3, -sOff, sOff], [4, sOff, sOff]]) {
            const stud = makeMesh(`medallion_corner_stud_${si}`, studGeo, matBrass);
            stud.position.set(sx, -0.002, sz);
            stud.rotation.y = Math.PI * 0.25;
            animGroup.add(stud);
        }
        studGeo.dispose();
    } else {
        const quadSpan = 0.29;
        const quadOff = 0.155;
        const quadGeo = bakeConvexEdgeHighlight(makeRoundedBox(quadSpan, L.stoneH, quadSpan, 0.010, 1, L.smoothness));
        const quads = [
            ['center_flagstone_1', -quadOff, -quadOff, false],
            ['center_flagstone_2', quadOff, -quadOff, true],
            ['center_flagstone_3', -quadOff, quadOff, true],
            ['center_flagstone_4', quadOff, quadOff, false]
        ];
        for (const [qName, qx, qz, qAlt] of quads) {
            const qMesh = makeMesh(qName, quadGeo, qAlt ? matStoneB : matStoneA);
            qMesh.position.set(qx, -L.stoneH * 0.5 + (rand() - 0.5) * 0.002, qz);
            animGroup.add(qMesh);
        }
        quadGeo.dispose();
    }

    // Tertiary: Corner Brass Anchors, Recessed Courtyard Guide Lights & Moss Crevice Tufts
    if (hasMossAndBorder) {
        const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.095, 0.018, 0.095, 0.006, 1, 2.5));
        const lampHousingGeo = makeLatheProfile([
            [0, 0],
            [0.046, 0],
            [0.046, 0.014],
            [0.036, 0.018],
            [0, 0.018]
        ], 10);
        const lampLensGeo = makeLatheProfile([
            [0, 0],
            [0.030, 0],
            [0.026, 0.008],
            [0, 0.010]
        ], 10);

        const cornerCoords = [
            ['nw', -0.88, -0.88],
            ['ne', 0.88, -0.88],
            ['sw', -0.88, 0.88],
            ['se', 0.88, 0.88]
        ];
        for (const [cTag, cx, cz] of cornerCoords) {
            const bracket = makeMesh(`corner_brass_anchor_${cTag}`, bracketGeo, matBrass);
            bracket.position.set(cx, -0.004, cz);
            animGroup.add(bracket);
        }

        const lightCoords = [
            ['nw', -0.44, -0.44],
            ['ne', 0.44, -0.44],
            ['sw', -0.44, 0.44],
            ['se', 0.44, 0.44]
        ];
        for (const [lTag, lx, lz] of lightCoords) {
            const housing = makeMesh(`guide_light_housing_${lTag}`, lampHousingGeo, matIron);
            housing.position.set(lx, -0.010, lz);
            const lens = makeMesh(`guide_light_lens_${lTag}`, lampLensGeo, matGlow, false);
            lens.position.set(lx, 0.004, lz);
            animGroup.add(housing, lens);
        }
        bracketGeo.dispose();
        lampHousingGeo.dispose();
        lampLensGeo.dispose();

        const mossCoords = [
            [-0.34, -0.66, 0.052, 1.35],
            [0.64, -0.34, 0.048, 1.25],
            [-0.64, 0.34, 0.056, 1.40],
            [0.34, 0.66, 0.046, 1.20]
        ];
        for (let i = 0; i < mossCoords.length; i++) {
            const [mx, mz, mr, sx] = mossCoords[i];
            const mossGeo = makeSmoothBlob(mr, {
                wSeg: 7,
                hSeg: 5,
                amp: 0.24,
                freq: 2.8,
                scaleX: sx,
                scaleY: 0.34,
                scaleZ: 0.88,
                seed: 31 + i * 19
            });
            const moss = makeMesh(`crevice_moss_tuft_${i + 1}`, mossGeo, matMoss);
            moss.position.set(mx, -L.flagstoneRelief * 0.45, mz);
            moss.rotation.y = rand() * Math.PI;
            animGroup.add(moss);
            mossGeo.dispose();
        }
    }

    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_floor', 'modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_floor', 'modular_wall'] });
    addSocket('tile_center', animGroup, [0, 0, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addAutoCollider(animGroup, {
        name: 'col_courtyard_tile',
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
        alignMode: 'locked',
        rigMetrics: {}
    });
}