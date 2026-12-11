// Asset: modular_timber_wall_corner | Pack: modular_building_kit | OpenPoly3D V1.0 Recipe
// 90-degree 2.000m grid-locked Tudor half-timbered plaster & stone wall corner with recessed leaded windows, corner ironwork, and optional cottage lantern.
// Rig: static_diorama | 2.000m seamless X/Z grid-lock | Dual-wing analytical L-colliders | Shared world-height AO gradient.

export const meta = {
    id: 'modular_timber_wall_corner',
    name: 'Modular Timber Wall Corner',
    pack: 'modular_building_kit',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'tiling_wall', 'corner_junction'],
    sceneTags: ['timber', 'wall', 'corner', 'modular', 'tudor', 'cottage', 'medieval'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'tudor_oak', options: ['tudor_oak', 'nordic_pine', 'charred_cedar'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wallHeight: { type: 'number', group: 'proportion', default: 3.0, min: 2.6, max: 3.4, step: 0.2 },
        topTrimStyle: { type: 'select', group: 'structure', default: 'timber_eave', options: ['timber_eave', 'battlement_beam', 'plaster_molding'] },
        hasCornerLantern: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Tudor Oak Eave Corner',
            values: { colorway: 'tudor_oak', accentColor: '', wallHeight: 3.0, topTrimStyle: 'timber_eave', hasCornerLantern: true, nightMode: false }
        },
        compact_min: {
            label: 'Compact Pine Molding',
            values: { colorway: 'nordic_pine', accentColor: '', wallHeight: 2.6, topTrimStyle: 'plaster_molding', hasCornerLantern: false, nightMode: false }
        },
        grand_max: {
            label: 'Tall Timber Battlement',
            values: { colorway: 'tudor_oak', accentColor: '#D4A24C', wallHeight: 3.4, topTrimStyle: 'battlement_beam', hasCornerLantern: true, nightMode: false }
        },
        night_or_state: {
            label: 'Charred Cedar Night',
            values: { colorway: 'charred_cedar', accentColor: '#FF9E2C', wallHeight: 3.0, topTrimStyle: 'battlement_beam', hasCornerLantern: true, nightMode: true }
        },
        alt_silhouette: {
            label: 'Nordic Fortified Corner',
            values: { colorway: 'nordic_pine', accentColor: '#3FB950', wallHeight: 2.8, topTrimStyle: 'battlement_beam', hasCornerLantern: false, nightMode: false }
        }
    },
    relatedAssets: [
        'modular_timber_wall_straight',
        'modular_timber_wall_doorway',
        'modular_timber_roof_eave',
        'medieval_cottage_lantern'
    ],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeStrutBetween,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeFaceted,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, markNamedPart,
        addSocket, addCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['tudor_oak', 'nordic_pine', 'charred_cedar'], 'tudor_oak');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wallHeight = clamp(options.wallHeight, 2.6, 3.4, 3.0);
    const topTrimStyle = pick(options.topTrimStyle, ['timber_eave', 'battlement_beam', 'plaster_molding'], 'timber_eave');
    const hasCornerLantern = options.hasCornerLantern !== undefined ? Boolean(options.hasCornerLantern) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, wallHeight, topTrimStyle, hasCornerLantern, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        tudor_oak: {
            plaster: '#EAE0CE',
            stone: '#7A808A',
            stoneDark: '#5A606A',
            timber: '#8A5A32',
            timberDark: '#5B391E',
            iron: '#363C45',
            glass: '#B8D8E8',
            glow: '#FF9E2C'
        },
        nordic_pine: {
            plaster: '#E4E2DA',
            stone: '#6E7782',
            stoneDark: '#4F5761',
            timber: '#B27C47',
            timberDark: '#7C5129',
            iron: '#323842',
            glass: '#A9D6E5',
            glow: '#FFB347'
        },
        charred_cedar: {
            plaster: '#D8CFC2',
            stone: '#5E636B',
            stoneDark: '#42474F',
            timber: '#4E392B',
            timberDark: '#33241A',
            iron: '#2B3038',
            glass: '#9EC5D8',
            glow: '#FF9E2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.tudor_oak;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        wallW: 2.0,
        wallH: wallHeight,
        wallD: 0.32,
        cornerAxis: 0.78,
        dadoH: 0.48,
        corniceH: 0.24,
        midRailY: 1.44,
        winCenterY: 1.66,
        winACenterX: -0.22,
        winBCenterZ: -0.22,
        postSize: 0.28,
        postCenter: 0.84,
        smoothness: roleProfile.smoothness || 2.45
    });

    const shaftH = L.wallH - L.dadoH - L.corniceH;
    const shaftMidY = L.dadoH + shaftH * 0.5;
    const topBeamY = L.wallH - L.corniceH - 0.055;

    const matPlaster = makeMat('mat_timber_plaster', 'primary_surface', {
        color: pal.plaster, roughness: 0.88, metalness: 0.01,
        aoYRange: [0, L.wallH], microTexture: true, microKind: 'stone'
    });
    const matStone = makeMat('mat_timber_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.86, metalness: 0.02,
        aoYRange: [0, L.wallH], microTexture: true, microKind: 'stone'
    });
    const matStoneDark = makeMat('mat_timber_stone_trim', 'stone_mineral', {
        color: pal.stoneDark, roughness: 0.84, metalness: 0.03,
        aoYRange: [0, L.wallH], microTexture: true, microKind: 'stone'
    });
    const matTimber = makeMat('mat_timber_oak', 'wood_natural', {
        color: pal.timber, roughness: 0.72, metalness: 0.03,
        aoYRange: [0, L.wallH], microTexture: true, microKind: 'wood'
    });
    const matTimberDark = makeMat('mat_timber_dark', 'secondary_trim', {
        color: pal.timberDark, roughness: 0.66, metalness: 0.04,
        aoYRange: [0, L.wallH], microTexture: true, microKind: 'wood'
    });
    const matIron = makeMat('mat_timber_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88
    });
    const matGlass = makeMat('mat_timber_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.14, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.15 : 0.08,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.08,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
    });
    const matFlame = makeMat('mat_timber_lantern_core', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });

    const matPlaqueDecal = makeCanvasDecal('mat_timber_guild_plaque', (ctx, w, h) => {
        drawCivilizationMotif(ctx, w, h, 'medieval_heraldry', {
            bgColor: '#4E321B',
            primaryColor: '#D4A24C',
            accentColor: '#EAE0CE',
            transparentBg: false
        });
    }, {
        width: 256, height: 256, roughness: 0.58, metalness: 0.12, transparent: false
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.tudor_oak;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_timber_plaster) matByName.mat_timber_plaster.color.set(p.plaster);
        if (matByName.mat_timber_stone) matByName.mat_timber_stone.color.set(p.stone);
        if (matByName.mat_timber_stone_trim) matByName.mat_timber_stone_trim.color.set(p.stoneDark);
        if (matByName.mat_timber_oak) matByName.mat_timber_oak.color.set(p.timber);
        if (matByName.mat_timber_dark) matByName.mat_timber_dark.color.set(p.timberDark);
        if (matByName.mat_timber_iron) matByName.mat_timber_iron.color.set(p.iron);
        if (matByName.mat_timber_glass) {
            matByName.mat_timber_glass.color.set(p.glass);
            setDayEmissive(matByName.mat_timber_glass, g, 0.08);
            setNightEmissive(matByName.mat_timber_glass, g, 1.15);
        }
        if (matByName.mat_timber_lantern_core) {
            matByName.mat_timber_lantern_core.color.set(g);
            setDayEmissive(matByName.mat_timber_lantern_core, g, 0.35);
            setNightEmissive(matByName.mat_timber_lantern_core, g, 1.65);
        }
    });

    // --- 1. TIER 1: STONE DADO FOUNDATION (Zero-Overlap L-Joint, Exact 2.000m Span) ---
    const dadoWingA = markNamedPart(makeMesh(
        'stone_dado_wing_a',
        makeRoundedBox(1.58, L.dadoH, 0.38, 0.012, { segments: 1, smoothness: L.smoothness, flatAxes: ['x'] }),
        matStone
    ));
    dadoWingA.position.set(-0.21, L.dadoH * 0.5, L.cornerAxis);
    animGroup.add(dadoWingA);

    const dadoWingB = markNamedPart(makeMesh(
        'stone_dado_wing_b',
        makeRoundedBox(0.38, L.dadoH, 1.58, 0.012, { segments: 1, smoothness: L.smoothness, flatAxes: ['z'] }),
        matStone
    ));
    dadoWingB.position.set(L.cornerAxis, L.dadoH * 0.5, -0.21);
    animGroup.add(dadoWingB);

    const dadoCorner = markNamedPart(makeMesh(
        'stone_dado_corner_plinth',
        bakeConvexEdgeHighlight(makeRoundedBox(0.418, L.dadoH + 0.02, 0.418, 0.014, 1, L.smoothness)),
        matStoneDark
    ));
    dadoCorner.position.set(0.789, (L.dadoH + 0.02) * 0.5, 0.789);
    animGroup.add(dadoCorner);

    // Water-table stone cap ledges
    const capA = makeMesh(
        'stone_dado_cap_a',
        makeRoundedBox(1.58, 0.055, 0.40, 0.010, { segments: 1, smoothness: 2.5, flatAxes: ['x'] }),
        matStoneDark
    );
    capA.position.set(-0.21, L.dadoH + 0.012, L.cornerAxis);
    animGroup.add(capA);

    const capB = makeMesh(
        'stone_dado_cap_b',
        makeRoundedBox(0.40, 0.055, 1.58, 0.010, { segments: 1, smoothness: 2.5, flatAxes: ['z'] }),
        matStoneDark
    );
    capB.position.set(L.cornerAxis, L.dadoH + 0.012, -0.21);
    animGroup.add(capB);

    // Deterministic relief ashlar cobbles (strictly inboard of mating edges & <= 0.996)
    const cobbleGeo = makeRoundedBox(0.24, 0.13, 0.026, 0.008, 1, 2.4);
    const cobbleA = [[-0.68, 0.18, 0.968], [-0.14, 0.31, 0.968], [0.34, 0.16, 0.968]];
    for (let i = 0; i < cobbleA.length; i++) {
        const c = makeMesh(`stone_cobble_a_${i + 1}`, cobbleGeo, matStoneDark);
        c.position.set(cobbleA[i][0], cobbleA[i][1], cobbleA[i][2]);
        c.rotation.z = (rand() - 0.5) * 0.04;
        animGroup.add(c);
    }
    const cobbleBGeo = makeRoundedBox(0.026, 0.13, 0.24, 0.008, 1, 2.4);
    const cobbleB = [[0.968, 0.20, -0.66], [0.968, 0.32, -0.10], [0.968, 0.17, 0.32]];
    for (let i = 0; i < cobbleB.length; i++) {
        const c = makeMesh(`stone_cobble_b_${i + 1}`, cobbleBGeo, matStoneDark);
        c.position.set(cobbleB[i][0], cobbleB[i][1], cobbleB[i][2]);
        c.rotation.x = (rand() - 0.5) * 0.04;
        animGroup.add(c);
    }
    cobbleGeo.dispose();
    cobbleBGeo.dispose();

    // --- 2. TIER 2: PLASTER WALL SHAFTS & HEAVY CORNER TIMBER POST ---
    const shaftA = markNamedPart(makeMesh(
        'plaster_shaft_wing_a',
        makeRoundedBox(1.94, shaftH, L.wallD, 0.010, { segments: 1, smoothness: L.smoothness, flatAxes: ['x'] }),
        matPlaster
    ));
    shaftA.position.set(-0.03, shaftMidY, L.cornerAxis);
    animGroup.add(shaftA);

    const shaftB = markNamedPart(makeMesh(
        'plaster_shaft_wing_b',
        makeRoundedBox(L.wallD, shaftH, 1.62, 0.010, { segments: 1, smoothness: L.smoothness, flatAxes: ['z'] }),
        matPlaster
    ));
    shaftB.position.set(L.cornerAxis, shaftMidY, -0.19);
    animGroup.add(shaftB);

    const cornerPost = markNamedPart(makeMesh(
        'timber_corner_post',
        bakeConvexEdgeHighlight(makeRoundedBox(L.postSize, shaftH + 0.04, L.postSize, 0.016, 2, L.smoothness)),
        matTimber
    ));
    cornerPost.position.set(L.postCenter, shaftMidY, L.postCenter);
    animGroup.add(cornerPost);

    // Forged iron corner L-straps & chunky rivets
    const strapH = 0.068;
    const strapYs = [L.dadoH + 0.24, L.midRailY, topBeamY - 0.14];
    const strapGeoX = bakeConvexEdgeHighlight(makeRoundedBox(0.30, strapH, 0.022, 0.005, 1, 2.6));
    const strapGeoZ = bakeConvexEdgeHighlight(makeRoundedBox(0.022, strapH, 0.30, 0.005, 1, 2.6));
    const rivetGeo = new THREE.SphereGeometry(0.014, 8, 6);
    for (let i = 0; i < strapYs.length; i++) {
        const sy = strapYs[i];
        const sx = makeMesh(`iron_corner_strap_a_${i + 1}`, strapGeoX, matIron);
        sx.position.set(0.84, sy, 0.985);
        animGroup.add(sx);
        const sz = makeMesh(`iron_corner_strap_b_${i + 1}`, strapGeoZ, matIron);
        sz.position.set(0.985, sy, 0.84);
        animGroup.add(sz);
        for (const rx of [0.74, 0.93]) {
            const rv = makeMesh(`iron_rivet_a_${i + 1}_${rx > 0.8 ? 'r' : 'l'}`, rivetGeo, matIron);
            rv.position.set(rx, sy, 0.996);
            animGroup.add(rv);
        }
        for (const rz of [0.74, 0.93]) {
            const rv = makeMesh(`iron_rivet_b_${i + 1}_${rz > 0.8 ? 'f' : 'b'}`, rivetGeo, matIron);
            rv.position.set(0.996, sy, rz);
            animGroup.add(rv);
        }
    }
    strapGeoX.dispose();
    strapGeoZ.dispose();
    rivetGeo.dispose();

    // --- 3. HALF-TIMBERED FRAMING (Exterior + Interior on Both Wings) ---
    const beamH = 0.105;
    const hBeamA = makeRoundedBox(1.708, beamH, 0.044, 0.008, 1, 2.5);
    const hBeamB = makeRoundedBox(0.044, beamH, 1.708, 0.008, 1, 2.5);
    const railYs = [L.dadoH + 0.06, L.midRailY, topBeamY];

    for (let i = 0; i < railYs.length; i++) {
        const ry = railYs[i];
        const baExt = makeMesh(`timber_beam_a_ext_${i + 1}`, hBeamA, matTimber);
        baExt.position.set(-0.144, ry, 0.945);
        animGroup.add(baExt);

        const baInt = makeMesh(`timber_beam_a_int_${i + 1}`, hBeamA, matTimberDark);
        baInt.position.set(-0.144, ry, 0.615);
        animGroup.add(baInt);

        const bbExt = makeMesh(`timber_beam_b_ext_${i + 1}`, hBeamB, matTimber);
        bbExt.position.set(0.945, ry, -0.144);
        animGroup.add(bbExt);

        const bbInt = makeMesh(`timber_beam_b_int_${i + 1}`, hBeamB, matTimberDark);
        bbInt.position.set(0.615, ry, -0.144);
        animGroup.add(bbInt);
    }
    hBeamA.dispose();
    hBeamB.dispose();

    // Vertical timber studs (0.036m thick -> 8mm stepped relief from horizontal beams, zero Z-fighting)
    const studGeoA = makeRoundedBox(0.095, shaftH - 0.04, 0.036, 0.007, 1, 2.5);
    const studGeoB = makeRoundedBox(0.036, shaftH - 0.04, 0.095, 0.007, 1, 2.5);
    for (const [idx, sx] of [-0.92, 0.28].entries()) {
        const saExt = makeMesh(`timber_stud_a_ext_${idx + 1}`, studGeoA, matTimber);
        saExt.position.set(sx, shaftMidY, 0.942);
        animGroup.add(saExt);

        const saInt = makeMesh(`timber_stud_a_int_${idx + 1}`, studGeoA, matTimberDark);
        saInt.position.set(sx, shaftMidY, 0.618);
        animGroup.add(saInt);
    }
    for (const [idx, sz] of [-0.92, 0.28].entries()) {
        const sbExt = makeMesh(`timber_stud_b_ext_${idx + 1}`, studGeoB, matTimber);
        sbExt.position.set(0.942, shaftMidY, sz);
        animGroup.add(sbExt);

        const sbInt = makeMesh(`timber_stud_b_int_${idx + 1}`, studGeoB, matTimberDark);
        sbInt.position.set(0.618, shaftMidY, sz);
        animGroup.add(sbInt);
    }
    studGeoA.dispose();
    studGeoB.dispose();

    // Tudor diagonal timber braces (lower bay exterior + interior)
    const braceBotY = L.dadoH + 0.09;
    const braceTopY = L.midRailY - 0.04;
    makeStrutBetween('timber_brace_a_ext_1', [-0.89, braceBotY, 0.942], [-0.46, braceTopY, 0.942], 0.036, matTimber, { parent: animGroup, embed: 0.02, radialSeg: 4 });
    makeStrutBetween('timber_brace_a_ext_2', [0.25, braceBotY, 0.942], [0.68, braceTopY, 0.942], 0.036, matTimber, { parent: animGroup, embed: 0.02, radialSeg: 4 });
    makeStrutBetween('timber_brace_b_ext_1', [0.942, braceBotY, -0.89], [0.942, braceTopY, -0.46], 0.036, matTimber, { parent: animGroup, embed: 0.02, radialSeg: 4 });
    makeStrutBetween('timber_brace_b_ext_2', [0.942, braceBotY, 0.25], [0.942, braceTopY, 0.68], 0.036, matTimber, { parent: animGroup, embed: 0.02, radialSeg: 4 });

    // Interior corner heavy knee-brace + wainscoting shelf + stoneware jug (back_34 hero polish)
    const innerPost = markNamedPart(makeMesh(
        'timber_inner_corner_post',
        makeRoundedBox(0.14, shaftH + 0.02, 0.14, 0.012, 1, 2.5),
        matTimberDark
    ));
    innerPost.position.set(0.62, shaftMidY, 0.62);
    animGroup.add(innerPost);

    makeStrutBetween('timber_inner_knee_a', [0.56, topBeamY - 0.44, 0.60], [0.16, topBeamY - 0.02, 0.60], 0.042, matTimberDark, { parent: animGroup, embed: 0.025, radialSeg: 4 });
    makeStrutBetween('timber_inner_knee_b', [0.60, topBeamY - 0.44, 0.56], [0.60, topBeamY - 0.02, 0.16], 0.042, matTimberDark, { parent: animGroup, embed: 0.025, radialSeg: 4 });

    const shelfMesh = markNamedPart(makeMesh(
        'interior_peg_shelf',
        makeRoundedBox(0.68, 0.045, 0.18, 0.008, 1, 2.5),
        matTimber
    ));
    shelfMesh.position.set(-0.22, 1.12, 0.53);
    animGroup.add(shelfMesh);

    for (const [idx, bx] of [-0.46, 0.02].entries()) {
        makeStrutBetween(`interior_shelf_corbel_${idx + 1}`, [bx, 0.96, 0.61], [bx, 1.11, 0.47], 0.024, matTimberDark, { parent: animGroup, embed: 0.015, radialSeg: 4 });
    }

    const jugGeo = makeLatheProfile([
        [0, 0], [0.055, 0], [0.072, 0.06], [0.068, 0.13], [0.036, 0.18], [0.044, 0.22], [0.038, 0.23], [0, 0.225]
    ], 12);
    const jugMesh = makeMesh('interior_stoneware_jug', jugGeo, matStoneDark);
    jugMesh.position.set(-0.34, 1.14, 0.52);
    animGroup.add(jugMesh);
    jugGeo.dispose();

    // --- 4. RECESSED LEADED-GLASS CASEMENT WINDOWS (Wing A +Z & Wing B +X) ---
    const winFrameA = markNamedPart(makeMesh(
        'window_frame_wing_a',
        makeRecessedPanel(0.76, 0.86, 0.12, 0.068, 0.07, 0.010),
        matTimberDark
    ));
    winFrameA.position.set(L.winACenterX, L.winCenterY, 0.965);
    animGroup.add(winFrameA);

    const winGlassA = markNamedPart(makeMesh(
        'window_glass_wing_a',
        makeRoundedBox(0.61, 0.71, 0.014, 0.003, 1, 2.2),
        matGlass
    ));
    winGlassA.position.set(L.winACenterX, L.winCenterY, 0.962);
    animGroup.add(winGlassA);

    const mullionAV = makeMesh('window_mullion_a_v', makeRoundedBox(0.034, 0.72, 0.022, 0.005, 1, 2.4), matTimberDark);
    mullionAV.position.set(L.winACenterX, L.winCenterY, 0.978);
    const mullionAH = makeMesh('window_mullion_a_h', makeRoundedBox(0.62, 0.034, 0.020, 0.005, 1, 2.4), matTimberDark);
    mullionAH.position.set(L.winACenterX, L.winCenterY + 0.04, 0.980);
    animGroup.add(mullionAV, mullionAH);

    const winSillA = makeMesh(
        'window_sill_wing_a',
        bakeConvexEdgeHighlight(makeRoundedBox(0.86, 0.075, 0.18, 0.012, 1, 2.5)),
        matTimber
    );
    winSillA.position.set(L.winACenterX, L.winCenterY - 0.45, 0.99);
    animGroup.add(winSillA);

    // Wing A flanking shutters
    const shutterGeoA = makeRoundedBox(0.24, 0.82, 0.036, 0.008, 1, 2.5);
    for (const sgn of [-1, 1]) {
        const tag = sgn < 0 ? 'l' : 'r';
        const sh = makeMesh(`window_shutter_a_${tag}`, shutterGeoA, matTimber);
        sh.position.set(L.winACenterX + sgn * 0.51, L.winCenterY, 0.968);
        animGroup.add(sh);
    }
    shutterGeoA.dispose();

    // Wing B Exterior Window (+X face, strictly <= 0.998 in X)
    const winFrameB = markNamedPart(makeMesh(
        'window_frame_wing_b',
        makeRecessedPanel(0.10, 0.84, 0.72, 0.062, 0.05, 0.009, { upAxis: '+x' }),
        matTimberDark
    ));
    winFrameB.position.set(0.948, L.winCenterY, L.winBCenterZ);
    animGroup.add(winFrameB);

    const winGlassB = markNamedPart(makeMesh(
        'window_glass_wing_b',
        makeRoundedBox(0.012, 0.70, 0.58, 0.003, 1, 2.2),
        matGlass
    ));
    winGlassB.position.set(0.956, L.winCenterY, L.winBCenterZ);
    animGroup.add(winGlassB);

    const mullionBV = makeMesh('window_mullion_b_v', makeRoundedBox(0.020, 0.71, 0.034, 0.005, 1, 2.4), matTimberDark);
    mullionBV.position.set(0.970, L.winCenterY, L.winBCenterZ);
    const mullionBH = makeMesh('window_mullion_b_h', makeRoundedBox(0.018, 0.034, 0.59, 0.005, 1, 2.4), matTimberDark);
    mullionBH.position.set(0.972, L.winCenterY + 0.04, L.winBCenterZ);
    animGroup.add(mullionBV, mullionBH);

    const winSillB = makeMesh(
        'window_sill_wing_b',
        bakeConvexEdgeHighlight(makeRoundedBox(0.11, 0.072, 0.82, 0.011, 1, 2.5)),
        matTimber
    );
    winSillB.position.set(0.942, L.winCenterY - 0.44, L.winBCenterZ);
    animGroup.add(winSillB);

    // Timber Guild Crest Plaque + Decal on Wing A upper pier
    const plaqueHost = markNamedPart(makeMesh(
        'guild_crest_plaque',
        bakeConvexEdgeHighlight(makeRoundedBox(0.32, 0.36, 0.036, 0.010, 1, 2.5)),
        matTimberDark
    ));
    plaqueHost.position.set(0.50, 2.18, 0.958);
    animGroup.add(plaqueHost);
    mountSurfaceDecal('guild_crest_decal', plaqueHost, matPlaqueDecal, [0.25, 0.28], {
        face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: animGroup
    });

    // --- 5. TIER 3: TOP CORNICE / ROOF EAVE TRIM (`topTrimStyle` structure knob) ---
    const corniceY = L.wallH - L.corniceH * 0.5;
    const corniceA = markNamedPart(makeMesh(
        'cornice_beam_wing_a',
        makeRoundedBox(1.57, L.corniceH, 0.42, 0.014, { segments: 1, smoothness: L.smoothness, flatAxes: ['x'] }),
        matTimberDark
    ));
    corniceA.position.set(-0.215, corniceY, L.cornerAxis);
    animGroup.add(corniceA);

    const corniceB = markNamedPart(makeMesh(
        'cornice_beam_wing_b',
        makeRoundedBox(0.42, L.corniceH, 1.57, 0.014, { segments: 1, smoothness: L.smoothness, flatAxes: ['z'] }),
        matTimberDark
    ));
    corniceB.position.set(L.cornerAxis, corniceY, -0.215);
    animGroup.add(corniceB);

    const corniceCorner = markNamedPart(makeMesh(
        'cornice_corner_cap',
        bakeConvexEdgeHighlight(makeRoundedBox(0.436, L.corniceH + 0.014, 0.436, 0.016, 1, L.smoothness)),
        matTimber
    ));
    corniceCorner.position.set(0.78, corniceY + 0.007, 0.78);
    animGroup.add(corniceCorner);

    if (topTrimStyle === 'timber_eave') {
        const rafterGeoA = makeRoundedBox(0.075, 0.085, 0.52, 0.010, 1, 2.5);
        for (const [idx, rx] of [-0.78, -0.38, 0.02, 0.42].entries()) {
            const rf = makeMesh(`eave_rafter_a_${idx + 1}`, rafterGeoA, matTimber);
            rf.position.set(rx, L.wallH - 0.14, L.cornerAxis + 0.04);
            rf.rotation.x = 0.14;
            animGroup.add(rf);
        }
        rafterGeoA.dispose();

        const rafterGeoB = makeRoundedBox(0.46, 0.085, 0.075, 0.010, 1, 2.5);
        for (const [idx, rz] of [-0.78, -0.38, 0.02, 0.42].entries()) {
            const rf = makeMesh(`eave_rafter_b_${idx + 1}`, rafterGeoB, matTimber);
            rf.position.set(0.766, L.wallH - 0.14, rz);
            rf.rotation.z = -0.14;
            animGroup.add(rf);
        }
        rafterGeoB.dispose();
    } else if (topTrimStyle === 'battlement_beam') {
        const dentilGeoA = bakeConvexEdgeHighlight(makeRoundedBox(0.14, 0.16, 0.09, 0.010, 1, 2.5));
        for (const [idx, dx] of [-0.82, -0.44, -0.06, 0.32].entries()) {
            const dt = makeMesh(`battlement_corbel_a_${idx + 1}`, dentilGeoA, matTimber);
            dt.position.set(dx, L.wallH - L.corniceH - 0.07, 0.96);
            animGroup.add(dt);
        }
        dentilGeoA.dispose();

        const dentilGeoB = bakeConvexEdgeHighlight(makeRoundedBox(0.08, 0.16, 0.14, 0.010, 1, 2.5));
        for (const [idx, dz] of [-0.82, -0.44, -0.06, 0.32].entries()) {
            const dt = makeMesh(`battlement_corbel_b_${idx + 1}`, dentilGeoB, matTimber);
            dt.position.set(0.956, L.wallH - L.corniceH - 0.07, dz);
            animGroup.add(dt);
        }
        dentilGeoB.dispose();
    } else {
        const trimA = makeMesh(
            'plaster_molding_trim_a',
            makeRoundedBox(1.56, 0.055, 0.45, 0.010, { segments: 1, smoothness: 2.5, flatAxes: ['x'] }),
            matPlaster
        );
        trimA.position.set(-0.22, L.wallH - L.corniceH + 0.01, L.cornerAxis);
        animGroup.add(trimA);

        const trimB = makeMesh(
            'plaster_molding_trim_b',
            makeRoundedBox(0.45, 0.055, 1.56, 0.010, { segments: 1, smoothness: 2.5, flatAxes: ['z'] }),
            matPlaster
        );
        trimB.position.set(L.cornerAxis, L.wallH - L.corniceH + 0.01, -0.22);
        animGroup.add(trimB);
    }

    // --- 6. OPTIONAL CORNER LANTERN (`hasCornerLantern` structure knob, strictly inside X <= 0.998) ---
    if (hasCornerLantern) {
        const lx = 0.50;
        const ly = 1.72;
        const lz = 1.12;

        const wallPlate = markNamedPart(makeMesh(
            'lantern_wall_plate',
            bakeConvexEdgeHighlight(makeRoundedBox(0.085, 0.24, 0.028, 0.008, 1, 2.6)),
            matIron
        ));
        wallPlate.position.set(lx, ly + 0.14, 0.955);
        animGroup.add(wallPlate);

        makeStrutBetween('lantern_bracket_arm', [lx, ly + 0.22, 0.96], [lx, ly + 0.22, lz], 0.016, matIron, { parent: animGroup, embed: 0.01, radialSeg: 6 });
        makeStrutBetween('lantern_bracket_brace', [lx, ly + 0.05, 0.96], [lx, ly + 0.21, lz - 0.04], 0.013, matIron, { parent: animGroup, embed: 0.01, radialSeg: 6 });

        const capGeo = makeLatheProfile([
            [0, 0.09], [0.022, 0.075], [0.088, 0.015], [0.095, 0], [0, 0]
        ], 6);
        const capMesh = markNamedPart(makeMesh('lantern_hood_cap', capGeo, matIron));
        capMesh.position.set(lx, ly + 0.11, lz);
        animGroup.add(capMesh);
        capGeo.dispose();

        const baseGeo = makeLatheProfile([
            [0, -0.05], [0.018, -0.03], [0.072, 0], [0.068, 0.024], [0, 0.024]
        ], 6);
        const baseMesh = makeMesh('lantern_base_cup', baseGeo, matIron);
        baseMesh.position.set(lx, ly - 0.08, lz);
        animGroup.add(baseMesh);
        baseGeo.dispose();

        const glassCageGeo = new THREE.CylinderGeometry(0.068, 0.056, 0.17, 6);
        const glassCage = markNamedPart(makeMesh('lantern_glass_housing', glassCageGeo, matGlass));
        glassCage.position.set(lx, ly + 0.025, lz);
        animGroup.add(glassCage);
        glassCageGeo.dispose();

        const flameCore = makeMesh('lantern_flame_core', makeFaceted(new THREE.OctahedronGeometry(0.036, 0)), matFlame, false);
        flameCore.position.set(lx, ly + 0.02, lz);
        animGroup.add(flameCore);
    }

    // --- 7. SOCKETS & DUAL-WING ANALYTICAL L-COLLIDERS ---
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('wall_mount', animGroup, [0.50, 1.86, 0.96], [0, 0, 0], { accepts: ['prop_small'] });
    addSocket('window_sill', animGroup, [L.winACenterX, L.winCenterY - 0.41, 1.01], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addCollider({
        name: 'col_wall_wing_a',
        type: 'box',
        parentNode: animGroup,
        center: [0.0, L.wallH * 0.5, L.cornerAxis],
        halfExtents: [1.0, L.wallH * 0.5, 0.21],
        layer: 'architecture'
    });
    addCollider({
        name: 'col_wall_wing_b',
        type: 'box',
        parentNode: animGroup,
        center: [L.cornerAxis, L.wallH * 0.5, -0.21],
        halfExtents: [0.21, L.wallH * 0.5, 0.79],
        layer: 'architecture'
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