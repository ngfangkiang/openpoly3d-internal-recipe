// Asset: modular_plaster_half_timbered_corner | Pack: modular_building_kit | OpenPoly3D V1.0 Recipe
export const meta = {
    id: 'modular_plaster_half_timbered_corner',
    name: 'Modular Plaster Half-Timbered Corner',
    pack: 'modular_building_kit',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'tiling_wall', 'corner_junction'],
    sceneTags: ['medieval', 'tudor', 'half_timbered', 'plaster', 'corner', 'modular', 'village', 'cozy'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'tudor_cream', options: ['tudor_cream', 'bavarian_ochre', 'weathered_slate'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wallHeight: { type: 'number', group: 'proportion', default: 3.0, min: 2.6, max: 3.4, step: 0.2 },
        timberPattern: { type: 'select', group: 'structure', default: 'chevron_brace', options: ['classic_vertical', 'chevron_brace', 'diamond_truss'] },
        hasCornerLantern: { type: 'boolean', group: 'structure', default: true },
        hasWindowBox: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Tudor Chevron Corner', values: { colorway: 'tudor_cream', accentColor: '', wallHeight: 3.0, timberPattern: 'chevron_brace', hasCornerLantern: true, hasWindowBox: true, nightMode: false } },
        compact_min: { label: 'Low Bare Corner', values: { colorway: 'tudor_cream', accentColor: '', wallHeight: 2.6, timberPattern: 'classic_vertical', hasCornerLantern: false, hasWindowBox: false, nightMode: false } },
        grand_max: { label: 'Tall Bavarian Truss', values: { colorway: 'bavarian_ochre', accentColor: '', wallHeight: 3.4, timberPattern: 'diamond_truss', hasCornerLantern: true, hasWindowBox: true, nightMode: false } },
        night_or_state: { label: 'Lantern Lit Night', values: { colorway: 'tudor_cream', accentColor: '#FF9E2C', wallHeight: 3.0, timberPattern: 'diamond_truss', hasCornerLantern: true, hasWindowBox: false, nightMode: true } },
        alt_silhouette: { label: 'Slate Village Corner', values: { colorway: 'weathered_slate', accentColor: '#58C4FF', wallHeight: 3.2, timberPattern: 'classic_vertical', hasCornerLantern: true, hasWindowBox: true, nightMode: false } }
    },
    relatedAssets: ['modular_plaster_half_timbered_wall', 'modular_plaster_half_timbered_door', 'modular_plaster_half_timbered_window', 'modular_tudor_gable_roof'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeStrutBetween,
        makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile,
        makeTaperedTube, makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, markNamedPart, addSocket, addCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['tudor_cream', 'bavarian_ochre', 'weathered_slate'], 'tudor_cream');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wallHeight = clamp(options.wallHeight, 2.6, 3.4, 3.0);
    const timberPattern = pick(options.timberPattern, ['classic_vertical', 'chevron_brace', 'diamond_truss'], 'chevron_brace');
    const hasCornerLantern = options.hasCornerLantern !== undefined ? Boolean(options.hasCornerLantern) : true;
    const hasWindowBox = options.hasWindowBox !== undefined ? Boolean(options.hasWindowBox) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, wallHeight, timberPattern, hasCornerLantern, hasWindowBox, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: 'modular_2m_kit', sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        tudor_cream: { plaster: '#EFE5D1', timber: '#6E4726', timberDark: '#4D311B', stone: '#7C828C', iron: '#363C45', brass: '#D4A24C', foliage: '#4E9448', flower: '#D9535F', glow: '#FF9E2C' },
        bavarian_ochre: { plaster: '#E8C88C', timber: '#5C381E', timberDark: '#3E2514', stone: '#8C8478', iron: '#343840', brass: '#DCAA4E', foliage: '#428A46', flower: '#E86A42', glow: '#FFB03B' },
        weathered_slate: { plaster: '#D4D9DC', timber: '#524942', timberDark: '#38322E', stone: '#646D7A', iron: '#2F3640', brass: '#C8A055', foliage: '#3B7A54', flower: '#6D8BE0', glow: '#58C4FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.tudor_cream;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        wallW: 2.0,
        wallH: wallHeight,
        wallD: 0.34,
        sideLen: 1.38,
        dadoH: 0.52,
        corniceH: 0.24,
        shaftH: wallHeight - 0.52 - 0.24,
        girtY: 0.52 + (wallHeight - 0.52 - 0.24) * 0.50,
        sideCenterX: 0.79,
        jointX: 0.62,
        frontCenterX: -0.19,
        frontSpanW: 1.62,
        sideCenterZ: -0.52,
        winX: -0.50,
        winY: 0.52 + (wallHeight - 0.52 - 0.24) * 0.75,
        winW: 0.54,
        winH: Math.min(0.72, (wallHeight - 0.52 - 0.24) * 0.36)
    });

    const smooth = roleProfile.smoothness || 2.4;
    const matPlaster = makeMat('mat_plaster', 'primary_surface', {
        color: pal.plaster, roughness: 0.88, metalness: 0.01,
        aoYRange: [0, L.wallH], microTexture: true, microKind: 'stone'
    });
    const matTimber = makeMat('mat_timber', 'wood_natural', {
        color: pal.timber, roughness: 0.74, metalness: 0.02,
        aoYRange: [0, L.wallH], microTexture: true, microKind: 'wood'
    });
    const matTimberDark = makeMat('mat_timber_dark', 'secondary_trim', {
        color: pal.timberDark, roughness: 0.68, metalness: 0.03,
        aoYRange: [0, L.wallH], microTexture: true, microKind: 'wood'
    });
    const matStone = makeMat('mat_stone_dado', 'stone_mineral', {
        color: pal.stone, roughness: 0.90, metalness: 0.02,
        aoYRange: [0, L.wallH], microTexture: true, microKind: 'stone'
    });
    const matIron = makeMat('mat_wrought_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88
    });
    const matBrass = makeMat('mat_brass_trim', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.90
    });
    const matWindowGlass = makeMat('mat_window_glass', 'glass_clear', {
        color: '#8FBCD4', roughness: 0.12, metalness: 0.18,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.35 : 0.10,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.10,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });
    const matLanternGlow = makeMat('mat_lantern_glow', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });
    const matFoliage = makeMat('mat_box_foliage', 'cloth_accent', {
        color: pal.foliage, roughness: 0.64, metalness: 0.02
    });
    const matFlower = makeMat('mat_box_flower', 'cloth_accent', {
        color: pal.flower, roughness: 0.54, metalness: 0.02
    });

    const plaqueDecalMat = makeCanvasDecal('mat_guild_crest_decal', (ctx, w, h) => {
        drawCivilizationMotif(ctx, w, h, 'medieval_heraldry', {
            bgColor: '#3B281A', primaryColor: '#D4A24C', accentColor: '#C93B4B', transparentBg: false
        });
    }, { size: 256, roughness: 0.52, metalness: 0.12, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.tudor_cream;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_plaster) matByName.mat_plaster.color.set(p.plaster);
        if (matByName.mat_timber) matByName.mat_timber.color.set(p.timber);
        if (matByName.mat_timber_dark) matByName.mat_timber_dark.color.set(p.timberDark);
        if (matByName.mat_stone_dado) matByName.mat_stone_dado.color.set(p.stone);
        if (matByName.mat_wrought_iron) matByName.mat_wrought_iron.color.set(p.iron);
        if (matByName.mat_brass_trim) matByName.mat_brass_trim.color.set(p.brass);
        if (matByName.mat_box_foliage) matByName.mat_box_foliage.color.set(p.foliage);
        if (matByName.mat_box_flower) matByName.mat_box_flower.color.set(p.flower);
        if (matByName.mat_window_glass) {
            setDayEmissive(matByName.mat_window_glass, g, 0.10);
            setNightEmissive(matByName.mat_window_glass, g, 1.35);
        }
        if (matByName.mat_lantern_glow) {
            matByName.mat_lantern_glow.color.set(g);
            setDayEmissive(matByName.mat_lantern_glow, g, 0.35);
            setNightEmissive(matByName.mat_lantern_glow, g, 1.65);
        }
    });

    // 1. Primary Massing: Non-Overlapping Stone Dado Plinths (Exact x in [-1.000, +1.000])
    const plinthFront = markNamedPart(makeMesh('plinth_front_wing', makeRoundedBox(1.60, L.dadoH - 0.06, 0.40, 0.012, { segments: 1, smoothness: smooth, flatAxes: ['x'] }), matStone));
    plinthFront.position.set(-0.20, (L.dadoH - 0.06) * 0.5, 0.0);
    animGroup.add(plinthFront);

    const plinthSide = markNamedPart(makeMesh('plinth_side_wing', makeRoundedBox(0.40, L.dadoH - 0.06, 1.41, 0.012, { segments: 1, smoothness: smooth, flatAxes: ['x'] }), matStone));
    plinthSide.position.set(0.80, (L.dadoH - 0.06) * 0.5, -0.505);
    animGroup.add(plinthSide);

    const plinthCapFront = makeMesh('plinth_cap_front', makeRoundedBox(1.592, 0.06, 0.416, 0.010, { segments: 1, smoothness: smooth, flatAxes: ['x'] }), matStone);
    plinthCapFront.position.set(-0.204, L.dadoH - 0.03, 0.0);
    animGroup.add(plinthCapFront);

    const plinthCapSide = makeMesh('plinth_cap_side', makeRoundedBox(0.406, 0.06, 1.42, 0.010, { segments: 1, smoothness: smooth, flatAxes: ['x'] }), matStone);
    plinthCapSide.position.set(0.795, L.dadoH - 0.03, -0.505);
    animGroup.add(plinthCapSide);

    // Protruding ashlar stones along plinth for anti-tiling silhouette (strictly |x| <= 0.996)
    const ashlarData = [
        [-0.78, 0.16, 0.204, 0.24, 0.13, 0.022],
        [-0.32, 0.31, 0.204, 0.22, 0.12, 0.022],
        [0.24, 0.18, 0.204, 0.26, 0.14, 0.022],
        [0.72, 0.30, 0.204, 0.22, 0.12, 0.022],
        [-0.54, 0.22, -0.204, 0.24, 0.13, 0.022]
    ];
    for (let i = 0; i < ashlarData.length; i++) {
        const [ax, ay, az, aw, ah, ad] = ashlarData[i];
        const stoneBlock = makeMesh(`plinth_ashlar_${i + 1}`, bakeConvexEdgeHighlight(makeRoundedBox(aw, ah, ad, 0.008, 1, 2.5)), matStone);
        stoneBlock.position.set(ax, ay, az);
        animGroup.add(stoneBlock);
    }

    // 2. Main Limewashed Plaster Wall Shafts (Butt-joined at x = +0.62, zero overlap)
    const shaftMidY = L.dadoH + L.shaftH * 0.5;
    const plasterFront = markNamedPart(makeMesh('plaster_front_wing', makeRoundedBox(L.frontSpanW, L.shaftH, L.wallD, 0.008, { segments: 1, smoothness: smooth, flatAxes: ['x'] }), matPlaster));
    plasterFront.position.set(L.frontCenterX, shaftMidY, 0.0);
    animGroup.add(plasterFront);

    const plasterSide = markNamedPart(makeMesh('plaster_side_wing', makeRoundedBox(L.wallD, L.shaftH, L.sideLen, 0.008, { segments: 1, smoothness: smooth, flatAxes: ['x'] }), matPlaster));
    plasterSide.position.set(L.sideCenterX, shaftMidY, L.sideCenterZ);
    animGroup.add(plasterSide);

    // 3. Structural Half-Timbered Oak Framing (Stepped thicknesses: corner post > vert posts > horiz beams > braces)
    const cornerPost = markNamedPart(makeMesh('timber_corner_post', bakeConvexEdgeHighlight(makeRoundedBox(0.21, L.shaftH + 0.012, 0.21, 0.016, 2, 2.4)), matTimber));
    cornerPost.position.set(0.89, shaftMidY, 0.10);
    animGroup.add(cornerPost);

    const vertPostFrontGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11, L.shaftH + 0.008, L.wallD + 0.052, 0.012, 1, 2.5));
    for (const [tag, px] of [['left', -0.942], ['mid', -0.06], ['inner', 0.59]]) {
        const post = markNamedPart(makeMesh(`timber_post_front_${tag}`, vertPostFrontGeo, matTimber));
        post.position.set(px, shaftMidY, 0.0);
        animGroup.add(post);
    }
    vertPostFrontGeo.dispose();

    const vertPostSideGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.wallD + 0.052, L.shaftH + 0.008, 0.11, 0.012, 1, 2.5));
    for (const [tag, pz] of [['mid', -0.52], ['end', -1.14]]) {
        const post = markNamedPart(makeMesh(`timber_post_side_${tag}`, vertPostSideGeo, matTimber));
        post.position.set(L.sideCenterX, shaftMidY, pz);
        animGroup.add(post);
    }
    vertPostSideGeo.dispose();

    const horizFrontGeo = makeRoundedBox(1.78, 0.10, L.wallD + 0.036, 0.010, 1, 2.5);
    for (const [tag, by] of [['sill', L.dadoH + 0.05], ['girt', L.girtY], ['plate', L.wallH - L.corniceH - 0.05]]) {
        const beam = makeMesh(`timber_beam_front_${tag}`, horizFrontGeo, matTimber);
        beam.position.set(-0.104, by, 0.0);
        animGroup.add(beam);
    }
    horizFrontGeo.dispose();

    const horizSideGeo = makeRoundedBox(L.wallD + 0.036, 0.10, 1.30, 0.010, 1, 2.5);
    for (const [tag, by] of [['sill', L.dadoH + 0.05], ['girt', L.girtY], ['plate', L.wallH - L.corniceH - 0.05]]) {
        const beam = makeMesh(`timber_beam_side_${tag}`, horizSideGeo, matTimber);
        beam.position.set(L.sideCenterX, by, -0.55);
        animGroup.add(beam);
    }
    horizSideGeo.dispose();

    // 4. Timber Pattern Structure Knob (classic_vertical | chevron_brace | diamond_truss)
    const lowBotY = L.dadoH + 0.08;
    const lowTopY = L.girtY - 0.04;
    const upBotY = L.girtY + 0.04;
    const upTopY = L.wallH - L.corniceH - 0.08;

    if (timberPattern === 'classic_vertical') {
        const studGeo = makeRoundedBox(0.075, lowTopY - lowBotY, L.wallD + 0.022, 0.008, 1, 2.5);
        for (const [tag, sx] of [['l', -0.50], ['r', 0.27]]) {
            const stud = makeMesh(`timber_stud_front_${tag}`, studGeo, matTimber);
            stud.position.set(sx, (lowBotY + lowTopY) * 0.5, 0.0);
            animGroup.add(stud);
        }
        studGeo.dispose();
        const sideStud = makeMesh('timber_stud_side_low', makeRoundedBox(L.wallD + 0.022, lowTopY - lowBotY, 0.075, 0.008, 1, 2.5), matTimber);
        sideStud.position.set(L.sideCenterX, (lowBotY + lowTopY) * 0.5, -0.83);
        animGroup.add(sideStud);
    } else if (timberPattern === 'chevron_brace') {
        const bracePairs = [
            ['brace_f_l1', [-0.90, lowBotY, 0.174], [-0.50, lowTopY, 0.174]],
            ['brace_f_l2', [-0.10, lowBotY, 0.174], [-0.50, lowTopY, 0.174]],
            ['brace_f_r1', [-0.02, lowBotY, 0.174], [0.55, lowTopY, 0.174]],
            ['brace_f_u1', [-0.02, upBotY, 0.174], [0.55, upTopY, 0.174]],
            ['brace_s_1', [0.964, lowBotY, -0.02], [0.964, lowTopY, -0.48]],
            ['brace_s_2', [0.964, lowBotY, -1.10], [0.964, lowTopY, -0.56]],
            ['brace_s_u', [0.964, upBotY, -1.10], [0.964, upTopY, -0.56]]
        ];
        for (const [bName, pA, pB] of bracePairs) {
            makeStrutBetween(bName, pA, pB, 0.024, matTimber, { embed: 0.016, radialSeg: 6, parent: animGroup });
        }
    } else {
        const xBraces = [
            ['truss_f_1a', [-0.90, lowBotY, 0.174], [-0.10, lowTopY, 0.174]],
            ['truss_f_1b', [-0.10, lowBotY, 0.174], [-0.90, lowTopY, 0.174]],
            ['truss_f_2a', [-0.02, lowBotY, 0.174], [0.55, lowTopY, 0.174]],
            ['truss_f_2b', [0.55, lowBotY, 0.174], [-0.02, lowTopY, 0.174]],
            ['truss_f_3a', [-0.02, upBotY, 0.174], [0.55, upTopY, 0.174]],
            ['truss_f_3b', [0.55, upBotY, 0.174], [-0.02, upTopY, 0.174]],
            ['truss_s_1a', [0.964, lowBotY, -0.02], [0.964, lowTopY, -0.48]],
            ['truss_s_1b', [0.964, lowBotY, -0.48], [0.964, lowTopY, -0.02]],
            ['truss_s_2a', [0.964, lowBotY, -0.56], [0.964, lowTopY, -1.10]],
            ['truss_s_2b', [0.964, lowBotY, -1.10], [0.964, lowTopY, -0.56]]
        ];
        for (const [bName, pA, pB] of xBraces) {
            makeStrutBetween(bName, pA, pB, 0.022, matTimber, { embed: 0.016, radialSeg: 6, parent: animGroup });
        }
    }

    // 5. Jettied Upper Timber Cornice, Coping Cap & Carved Corbels (Strictly |x| <= 0.998 on caps)
    const corniceBotY = L.wallH - L.corniceH;
    const corniceFront = markNamedPart(makeMesh('cornice_jetty_front', makeRoundedBox(1.60, 0.17, 0.42, 0.012, { segments: 1, smoothness: smooth, flatAxes: ['x'] }), matTimberDark));
    corniceFront.position.set(-0.20, corniceBotY + 0.085, 0.02);
    animGroup.add(corniceFront);

    const corniceSide = markNamedPart(makeMesh('cornice_jetty_side', makeRoundedBox(0.398, 0.17, 1.44, 0.012, { segments: 1, smoothness: smooth, flatAxes: ['x'] }), matTimberDark));
    corniceSide.position.set(0.799, corniceBotY + 0.085, -0.49);
    animGroup.add(corniceSide);

    const copingFront = makeMesh('cornice_cap_front', makeRoundedBox(1.594, 0.07, 0.44, 0.012, { segments: 1, smoothness: smooth, flatAxes: ['x'] }), matTimber);
    copingFront.position.set(-0.201, L.wallH - 0.035, 0.02);
    animGroup.add(copingFront);

    const copingSide = makeMesh('cornice_cap_side', makeRoundedBox(0.394, 0.07, 1.46, 0.012, { segments: 1, smoothness: smooth, flatAxes: ['x'] }), matTimber);
    copingSide.position.set(0.797, L.wallH - 0.035, -0.49);
    animGroup.add(copingSide);

    const corbelPts = [[0, 0], [0.11, 0], [0.11, -0.05], [0.06, -0.10], [0.04, -0.18], [0, -0.18]];
    const corbelGeoX = bakeConvexEdgeHighlight(makeBeveledExtrude(corbelPts, 0.075, 0.008, { axis: 'x', cornerRadius: 0.008 }));
    for (const [ci, cx] of [[-0.90, 1], [-0.06, 2], [0.58, 3]]) {
        const corbel = makeMesh(`corbel_front_${cx}`, corbelGeoX, matTimberDark);
        corbel.position.set(ci, corniceBotY + 0.005, 0.165);
        animGroup.add(corbel);
    }
    corbelGeoX.dispose();

    const corbelGeoZ = bakeConvexEdgeHighlight(makeBeveledExtrude(corbelPts, 0.075, 0.008, { axis: 'z', cornerRadius: 0.008 }));
    for (const [ci, cz] of [[1, -0.52], [2, -1.10]]) {
        const corbel = makeMesh(`corbel_side_${ci}`, corbelGeoZ, matTimberDark);
        corbel.position.set(0.955, corniceBotY + 0.005, cz);
        corbel.rotation.y = Math.PI;
        animGroup.add(corbel);
    }
    corbelGeoZ.dispose();

    // 6. Wrought-Iron Corner Binding Straps & Rivets (Hero Asymmetry & Material Contrast)
    const ironStrapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.228, 0.052, 0.228, 0.008, 1, 2.6));
    for (const [si, sy] of [[1, L.dadoH + 0.22], [2, L.girtY + 0.02], [3, corniceBotY - 0.22]]) {
        const strap = makeMesh(`corner_iron_strap_${si}`, ironStrapGeo, matIron);
        strap.position.set(0.884, sy, 0.098);
        animGroup.add(strap);
    }
    ironStrapGeo.dispose();

    // 7. Recessed Leaded Mullion Window + Timber Shutters (Front Bay)
    const winFrame = markNamedPart(makeMesh('window_frame_front', makeRecessedPanel(L.winW, L.winH, 0.09, 0.052, 0.055, 0.008), matTimberDark));
    winFrame.position.set(L.winX, L.winY, 0.193);
    animGroup.add(winFrame);

    const winGlass = markNamedPart(makeMesh('window_glass_front', makeRoundedBox(L.winW - 0.10, L.winH - 0.10, 0.014, 0.003, 1, 2.5), matWindowGlass, false));
    winGlass.position.set(L.winX, L.winY, 0.192);
    animGroup.add(winGlass);

    const mullionV = makeMesh('window_mullion_v', makeRoundedBox(0.024, L.winH - 0.09, 0.020, 0.004, 1, 2.5), matIron);
    mullionV.position.set(L.winX, L.winY, 0.204);
    const mullionH = makeMesh('window_mullion_h', makeRoundedBox(L.winW - 0.09, 0.024, 0.016, 0.004, 1, 2.5), matIron);
    mullionH.position.set(L.winX, L.winY, 0.202);
    animGroup.add(mullionV, mullionH);

    const winSill = makeMesh('window_sill_ledge', bakeConvexEdgeHighlight(makeRoundedBox(L.winW + 0.08, 0.056, 0.13, 0.008, 1, 2.5)), matTimber);
    winSill.position.set(L.winX, L.winY - L.winH * 0.5 - 0.02, 0.215);
    animGroup.add(winSill);

    const shutterGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16, L.winH - 0.04, 0.032, 0.008, 1, 2.5));
    for (const sgn of [-1, 1]) {
        const shutter = makeMesh(`window_shutter_${sgn < 0 ? 'r' : 'l'}`, shutterGeo, matTimber);
        shutter.position.set(L.winX + sgn * (L.winW * 0.5 + 0.085), L.winY, 0.215);
        shutter.rotation.y = -sgn * 0.22;
        animGroup.add(shutter);
    }
    shutterGeo.dispose();

    // 8. Conditional Window Flower Box (hasWindowBox)
    if (hasWindowBox) {
        const boxY = L.winY - L.winH * 0.5 - 0.125;
        const planter = markNamedPart(makeMesh('window_flower_box', makeRecessedPanel(L.winW + 0.04, 0.14, 0.16, 0.024, 0.09, 0.008, { upAxis: '+y' }), matTimberDark));
        planter.position.set(L.winX, boxY, 0.255);
        animGroup.add(planter);

        const brkGeo = makeRoundedBox(0.032, 0.11, 0.14, 0.005, 1, 2.5);
        for (const sgn of [-1, 1]) {
            const brk = makeMesh(`flower_box_bracket_${sgn < 0 ? 'r' : 'l'}`, brkGeo, matIron);
            brk.position.set(L.winX + sgn * 0.18, boxY - 0.09, 0.225);
            animGroup.add(brk);
        }
        brkGeo.dispose();

        const foliageOffsets = [[-0.18, 0.06, 0.01, 0.075], [-0.07, 0.08, -0.01, 0.085], [0.05, 0.07, 0.02, 0.080], [0.17, 0.06, 0.0, 0.072]];
        for (let i = 0; i < foliageOffsets.length; i++) {
            const [fx, fy, fz, rLeaf] = foliageOffsets[i];
            const tuft = makeMesh(`flower_box_foliage_${i + 1}`, makeSmoothBlob(rLeaf, { wSeg: 10, hSeg: 8, amp: 0.16, seed: 31 + i }), matFoliage);
            tuft.position.set(L.winX + fx, boxY + fy, 0.255 + fz);
            animGroup.add(tuft);
        }
        for (const [bi, bx, bz] of [[1, -0.14, 0.27], [2, 0.02, 0.28], [3, 0.15, 0.26]]) {
            const bloom = makeMesh(`flower_box_bloom_${bi}`, makeSmoothBlob(0.036, { wSeg: 8, hSeg: 6, amp: 0.12, seed: 70 + bi }), matFlower);
            bloom.position.set(L.winX + bx, boxY + 0.125, bz);
            animGroup.add(bloom);
        }
    }

    // 9. Conditional Wrought-Iron Corner Lantern (Projects +Z from corner post, stays inside |x| <= 0.96)
    if (hasCornerLantern) {
        const lanX = 0.86;
        const lanY = corniceBotY - 0.36;
        const backplate = markNamedPart(makeMesh('lantern_wall_plate', bakeConvexEdgeHighlight(makeRoundedBox(0.09, 0.24, 0.024, 0.008, 1, 2.5)), matIron));
        backplate.position.set(lanX, lanY, 0.208);
        animGroup.add(backplate);

        const armPts = [[lanX, lanY + 0.07, 0.20], [lanX, lanY + 0.11, 0.30], [lanX, lanY + 0.08, 0.40], [lanX, lanY + 0.03, 0.43]];
        const armMesh = makeMesh('lantern_scroll_arm', makeTaperedTube(armPts, [0.016, 0.014, 0.012, 0.011], 10, 6), matIron);
        animGroup.add(armMesh);

        makeStrutBetween('lantern_brace_strut', [lanX, lanY - 0.07, 0.21], [lanX, lanY + 0.09, 0.35], 0.010, matIron, { embed: 0.012, radialSeg: 6, parent: animGroup });

        const ringGeo = new THREE.TorusGeometry(0.024, 0.006, 6, 12);
        const hangRing = makeMesh('lantern_hang_ring', ringGeo, matBrass);
        hangRing.position.set(lanX, lanY + 0.01, 0.43);
        animGroup.add(hangRing);
        ringGeo.dispose();

        const capLathe = makeLatheProfile([[0, 0.14], [0.026, 0.12], [0.034, 0.09], [0.095, 0.03], [0.105, 0.0], [0, 0.0]], 6);
        const lanCap = markNamedPart(makeMesh('lantern_brass_cap', bakeConvexEdgeHighlight(capLathe), matBrass));
        lanCap.position.set(lanX, lanY - 0.12, 0.43);
        animGroup.add(lanCap);
        capLathe.dispose();

        const cageLathe = makeLatheProfile([[0, -0.15], [0.056, -0.15], [0.068, -0.12], [0.088, 0.0], [0, 0.0]], 6);
        const lanBase = makeMesh('lantern_iron_base', cageLathe, matIron);
        lanBase.position.set(lanX, lanY - 0.12, 0.43);
        animGroup.add(lanBase);
        cageLathe.dispose();

        const lanCore = markNamedPart(makeMesh('lantern_flame_core', makeFaceted(new THREE.OctahedronGeometry(0.058, 0)), matLanternGlow, false));
        lanCore.position.set(lanX, lanY - 0.19, 0.43);
        animGroup.add(lanCore);
    }

    // 10. Side Return Wing Heraldic Guild Plaque + Surface Decal (Strictly x <= +0.992)
    const plaqueHost = markNamedPart(makeMesh('side_guild_plaque', bakeConvexEdgeHighlight(makeRoundedBox(0.026, 0.36, 0.30, 0.008, 1, 2.5)), matTimberDark));
    plaqueHost.position.set(0.966, L.girtY + (upTopY - upBotY) * 0.50, -0.22);
    animGroup.add(plaqueHost);
    mountSurfaceDecal('side_guild_crest_decal', plaqueHost, plaqueDecalMat, [0.24, 0.28], { face: '+x', surfaceOffset: 0.0045, conformToSurface: 'auto' });

    // 11. Interior Corner Detail (back_34 & top_down visual richness)
    const wainscotFront = makeMesh('interior_wainscot_front', makeRoundedBox(1.56, L.dadoH + 0.34, 0.036, 0.008, 1, 2.5), matTimberDark);
    wainscotFront.position.set(-0.20, (L.dadoH + 0.34) * 0.5, -0.178);
    animGroup.add(wainscotFront);

    const wainscotSide = makeMesh('interior_wainscot_side', makeRoundedBox(0.036, L.dadoH + 0.34, 1.04, 0.008, 1, 2.5), matTimberDark);
    wainscotSide.position.set(0.612, (L.dadoH + 0.34) * 0.5, -0.68);
    animGroup.add(wainscotSide);

    makeStrutBetween('interior_corner_brace', [0.58, L.girtY - 0.28, -0.17], [0.58, corniceBotY - 0.04, -0.52], 0.028, matTimber, { embed: 0.018, radialSeg: 6, parent: animGroup });

    // 12. Standard Modular & Architectural Sockets
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('window_sill', animGroup, [L.winX, L.winY - L.winH * 0.5 + 0.01, 0.25], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('wall_mount', animGroup, [0.985, L.girtY + 0.12, -0.83], [0, Math.PI * 0.5, 0], { accepts: ['prop_small', 'vfx_status'] });

    // 13. L-Shaped Analytical Colliders (Exact fit without blocking interior corner)
    addCollider({
        name: 'col_front_wing', type: 'box', parentNode: animGroup,
        center: [-0.19, L.wallH * 0.5, 0.0], halfExtents: [0.81, L.wallH * 0.5, 0.21], layer: 'architecture'
    });
    addCollider({
        name: 'col_side_wing', type: 'box', parentNode: animGroup,
        center: [0.80, L.wallH * 0.5, -0.505], halfExtents: [0.20, L.wallH * 0.5, 0.71], layer: 'architecture'
    });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}