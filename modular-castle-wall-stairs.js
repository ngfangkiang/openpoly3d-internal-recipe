// Asset: modular_castle_wall_stairs | Pack: dungeon_module | OpenPoly3D V1.0 Recipe
// Archetype: modular_2m_kit | Rig: static_diorama | Grid: 2.000m locked (no scale)

export const meta = {
    id: 'modular_castle_wall_stairs',
    name: 'Modular Castle Wall Stairs',
    pack: 'dungeon_module',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'walkable_stairs', 'battlement_access', 'tiling_wall'],
    sceneTags: ['castle', 'stairs', 'wall', 'modular', 'medieval', 'battlement', 'dungeon'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 24, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'keep_granite', options: ['keep_granite', 'sandstone_citadel', 'mossy_fortress'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wallHeight: { type: 'number', group: 'proportion', default: 3.0, min: 2.6, max: 3.4, step: 0.2 },
        stepCount: { type: 'number', group: 'proportion', default: 8, min: 6, max: 10, step: 1 },
        topTrimStyle: { type: 'select', group: 'structure', default: 'crenellated', options: ['crenellated', 'corbel_parapet', 'flat_walkway'] },
        hasHandrailAndTorch: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Granite Keep Stairs',
            values: { colorway: 'keep_granite', accentColor: '', wallHeight: 3.0, stepCount: 8, topTrimStyle: 'crenellated', hasHandrailAndTorch: true, nightMode: false }
        },
        compact_min: {
            label: 'Low Bare Rampart Stairs',
            values: { colorway: 'keep_granite', accentColor: '', wallHeight: 2.6, stepCount: 6, topTrimStyle: 'flat_walkway', hasHandrailAndTorch: false, nightMode: false }
        },
        grand_max: {
            label: 'Tall Citadel Battlement',
            values: { colorway: 'sandstone_citadel', accentColor: '', wallHeight: 3.4, stepCount: 10, topTrimStyle: 'crenellated', hasHandrailAndTorch: true, nightMode: false }
        },
        night_or_state: {
            label: 'Torchlit Watch Stairs',
            values: { colorway: 'keep_granite', accentColor: '#FF9E2C', wallHeight: 3.0, stepCount: 8, topTrimStyle: 'corbel_parapet', hasHandrailAndTorch: true, nightMode: true }
        },
        alt_silhouette: {
            label: 'Mossy Fortress Parapet',
            values: { colorway: 'mossy_fortress', accentColor: '#3FB950', wallHeight: 3.2, stepCount: 9, topTrimStyle: 'corbel_parapet', hasHandrailAndTorch: false, nightMode: false }
        }
    },
    relatedAssets: [
        'modular_castle_wall_straight',
        'modular_castle_corner_tower',
        'modular_castle_gatehouse_arch',
        'modular_castle_wall_walkway'
    ],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, rand, strictLayout,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeStrutBetween,
        makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile, makeFaceted,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, markNamedPart, addSocket, addCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['keep_granite', 'sandstone_citadel', 'mossy_fortress'], 'keep_granite');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wallHeight = clamp(options.wallHeight, 2.6, 3.4, 3.0);
    const stepCount = clampInt(options.stepCount, 6, 10, 8);
    const topTrimStyle = pick(options.topTrimStyle, ['crenellated', 'corbel_parapet', 'flat_walkway'], 'crenellated');
    const hasHandrailAndTorch = options.hasHandrailAndTorch !== undefined ? Boolean(options.hasHandrailAndTorch) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, wallHeight, stepCount, topTrimStyle, hasHandrailAndTorch, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: 'modular_2m_kit',
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        keep_granite: {
            stone: '#767E8A',
            trim: '#565E6B',
            darkStone: '#454C57',
            wood: '#6E4726',
            iron: '#343A44',
            brass: '#D4A24C',
            banner: '#9E2F3D',
            flame: '#FF9E2C'
        },
        sandstone_citadel: {
            stone: '#C6AA82',
            trim: '#9A7F5A',
            darkStone: '#786246',
            wood: '#7A4F2B',
            iron: '#3B3F46',
            brass: '#DCA84E',
            banner: '#2F5FA8',
            flame: '#FF9E2C'
        },
        mossy_fortress: {
            stone: '#647269',
            trim: '#4A574F',
            darkStone: '#3B453F',
            wood: '#563D2B',
            iron: '#2E343B',
            brass: '#C59A4B',
            banner: '#3B7A52',
            flame: '#3FB950'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.keep_granite;
    const flameHex = resolveHex(accentColor, pal.flame);
    const smooth = roleProfile.smoothness || 2.55;

    const L = strictLayout({
        wallW: 2.0,
        wallH: wallHeight,
        wallD: 0.36,
        wallCenterZ: -0.52,
        wallFrontZ: -0.34,
        wallBackZ: -0.70,
        dadoH: 0.44,
        corniceH: 0.18,
        parapetH: topTrimStyle === 'flat_walkway' ? 0.24 : 0.68,
        walkwayY: wallHeight - (topTrimStyle === 'flat_walkway' ? 0.24 : 0.68),
        stairD: 0.88,
        stairCenterZ: 0.10,
        stairFrontZ: 0.54,
        stepCount,
        stepW: 2.0 / stepCount,
        spandrelD: 0.82,
        spandrelCenterZ: 0.07,
        spandrelFrontZ: 0.48
    });

    const matStone = makeMat('mat_castle_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.90, metalness: 0.02, aoYRange: [0, L.wallH]
    });
    const matTrim = makeMat('mat_castle_trim', 'stone_mineral', {
        color: pal.trim, roughness: 0.84, metalness: 0.04, aoYRange: [0, L.wallH]
    });
    const matDarkStone = makeMat('mat_castle_dark_stone', 'stone_mineral', {
        color: pal.darkStone, roughness: 0.86, metalness: 0.04, aoYRange: [0, L.wallH]
    });
    const matWood = makeMat('mat_castle_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.74, metalness: 0.02
    });
    const matIron = makeMat('mat_castle_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88
    });
    const matBrass = makeMat('mat_castle_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.90
    });
    const matFlame = makeMat('mat_castle_flame', 'emissive_core', {
        color: flameHex, roughness: 0.12, metalness: 0.05,
        emissive: flameHex, emissiveIntensity: nightMode ? 1.65 : 0.35,
        dayEmissive: flameHex, dayEmissiveIntensity: 0.35,
        nightEmissive: flameHex, nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    const matHeraldry = makeCanvasDecal('mat_castle_heraldry_decal', (ctx, w, h) => {
        drawCivilizationMotif(ctx, w, h, 'medieval_heraldry', {
            bgColor: pal.banner,
            primaryColor: pal.brass,
            accentColor: '#FFF4DC',
            transparentBg: false
        });
    }, {
        size: 256,
        roughness: 0.62,
        metalness: 0.08,
        transparent: false
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.keep_granite;
        const f = rHex(applied.accentColor, p.flame);
        if (matByName.mat_castle_stone) matByName.mat_castle_stone.color.set(p.stone);
        if (matByName.mat_castle_trim) matByName.mat_castle_trim.color.set(p.trim);
        if (matByName.mat_castle_dark_stone) matByName.mat_castle_dark_stone.color.set(p.darkStone);
        if (matByName.mat_castle_wood) matByName.mat_castle_wood.color.set(p.wood);
        if (matByName.mat_castle_iron) matByName.mat_castle_iron.color.set(p.iron);
        if (matByName.mat_castle_brass) matByName.mat_castle_brass.color.set(p.brass);
        if (matByName.mat_castle_flame) {
            matByName.mat_castle_flame.color.set(f);
            setDayEmissive(matByName.mat_castle_flame, f, 0.35);
            setNightEmissive(matByName.mat_castle_flame, f, 1.65);
        }
    });

    // 1. Primary 2.000m Curtain Wall (flatAxes: ['x'] for seamless 2m tiling)
    const wallShaftH = L.walkwayY;
    const curtainWall = markNamedPart(makeMesh(
        'curtain_wall_shaft',
        makeRoundedBox(L.wallW, wallShaftH, L.wallD, 0.012, { segments: 1, smoothness: smooth, flatAxes: ['x'] }),
        matStone
    ));
    curtainWall.position.set(0, wallShaftH * 0.5, L.wallCenterZ);
    animGroup.add(curtainWall);

    const extDado = markNamedPart(makeMesh(
        'curtain_wall_dado',
        makeRoundedBox(L.wallW, L.dadoH, L.wallD + 0.06, 0.014, { segments: 1, smoothness: smooth, flatAxes: ['x'] }),
        matTrim
    ));
    extDado.position.set(0, L.dadoH * 0.5, L.wallCenterZ - 0.015);
    animGroup.add(extDado);

    const stringCourse = markNamedPart(makeMesh(
        'curtain_wall_cornice',
        makeRoundedBox(L.wallW, L.corniceH, L.wallD + 0.10, 0.014, { segments: 1, smoothness: smooth, flatAxes: ['x'] }),
        matTrim
    ));
    stringCourse.position.set(0, L.walkwayY - L.corniceH * 0.5, L.wallCenterZ - 0.03);
    animGroup.add(stringCourse);

    // 2. Top Battlement / Parapet Structure (driven by topTrimStyle)
    const corbelGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        [[-0.08, 0.12], [0.08, 0.12], [0.06, -0.10], [-0.04, -0.10]],
        0.16, 0.010, { axis: 'z', cornerRadius: 0.010 }
    ));
    if (topTrimStyle === 'crenellated') {
        const parapetBaseH = 0.24;
        const parapetBase = markNamedPart(makeMesh(
            'battlement_parapet_base',
            makeRoundedBox(L.wallW, parapetBaseH, L.wallD - 0.04, 0.012, { segments: 1, smoothness: smooth, flatAxes: ['x'] }),
            matStone
        ));
        parapetBase.position.set(0, L.walkwayY + parapetBaseH * 0.5, L.wallCenterZ - 0.02);
        animGroup.add(parapetBase);

        const merlonH = L.parapetH - parapetBaseH - 0.07;
        const merlonW = 0.64;
        const merlonGeo = bakeConvexEdgeHighlight(makeRoundedBox(merlonW, merlonH, L.wallD - 0.05, 0.014, 2, smooth));
        const capGeo = bakeConvexEdgeHighlight(makeRoundedBox(merlonW + 0.05, 0.07, L.wallD + 0.01, 0.014, 2, smooth));
        for (const [mi, mx] of [[1, -0.54], [2, 0.54]]) {
            const merlon = markNamedPart(makeMesh(`battlement_merlon_${mi}`, merlonGeo, matStone));
            merlon.position.set(mx, L.walkwayY + parapetBaseH + merlonH * 0.5, L.wallCenterZ - 0.02);
            const cap = makeMesh(`battlement_cap_${mi}`, capGeo, matTrim);
            cap.position.set(mx, L.wallH - 0.035, L.wallCenterZ - 0.02);
            animGroup.add(merlon, cap);
        }
        merlonGeo.dispose();
        capGeo.dispose();

        for (const [ci, cx] of [[1, -0.76], [2, -0.25], [3, 0.25], [4, 0.76]]) {
            const corbel = makeMesh(`exterior_corbel_${ci}`, corbelGeo, matDarkStone);
            corbel.position.set(cx, L.walkwayY - L.corniceH - 0.08, L.wallBackZ - 0.04);
            animGroup.add(corbel);
        }
    } else if (topTrimStyle === 'corbel_parapet') {
        const parapetBodyH = L.parapetH - 0.09;
        const parapetWall = markNamedPart(makeMesh(
            'parapet_solid_wall',
            makeRoundedBox(L.wallW, parapetBodyH, L.wallD - 0.05, 0.012, { segments: 1, smoothness: smooth, flatAxes: ['x'] }),
            matStone
        ));
        parapetWall.position.set(0, L.walkwayY + parapetBodyH * 0.5, L.wallCenterZ - 0.025);
        animGroup.add(parapetWall);

        const coping = markNamedPart(makeMesh(
            'parapet_coping_cap',
            makeRoundedBox(L.wallW, 0.09, L.wallD + 0.02, 0.014, { segments: 1, smoothness: smooth, flatAxes: ['x'] }),
            matTrim
        ));
        coping.position.set(0, L.wallH - 0.045, L.wallCenterZ - 0.025);
        animGroup.add(coping);

        for (const [ci, cx] of [[1, -0.72], [2, 0.0], [3, 0.72]]) {
            const corbel = makeMesh(`parapet_corbel_${ci}`, corbelGeo, matDarkStone);
            corbel.position.set(cx, L.walkwayY - L.corniceH - 0.08, L.wallBackZ - 0.04);
            animGroup.add(corbel);
        }
    } else {
        const lowCurb = markNamedPart(makeMesh(
            'walkway_low_curb',
            makeRoundedBox(L.wallW, L.parapetH, L.wallD - 0.04, 0.014, { segments: 1, smoothness: smooth, flatAxes: ['x'] }),
            matTrim
        ));
        lowCurb.position.set(0, L.walkwayY + L.parapetH * 0.5, L.wallCenterZ - 0.02);
        animGroup.add(lowCurb);
    }
    corbelGeo.dispose();

    // 3. Exterior Back-3/4 Detail: Arrow-Slit Embrasure & Ashlar Masonry Relief
    const arrowSlitFrame = markNamedPart(makeMesh(
        'exterior_arrow_slit',
        makeRecessedPanel(0.36, 0.82, 0.08, 0.11, 0.055, 0.010, { upAxis: '-z' }),
        matDarkStone
    ));
    arrowSlitFrame.position.set(0.0, L.dadoH + (L.walkwayY - L.dadoH) * 0.52, L.wallBackZ - 0.035);
    animGroup.add(arrowSlitFrame);

    const slitCrossbar = makeMesh(
        'exterior_arrow_slit_cross',
        makeRoundedBox(0.24, 0.06, 0.024, 0.006, 1, 2.5),
        matIron
    );
    slitCrossbar.position.set(0.0, L.dadoH + (L.walkwayY - L.dadoH) * 0.56, L.wallBackZ - 0.032);
    animGroup.add(slitCrossbar);

    const ashlarGeo = makeRoundedBox(0.26, 0.14, 0.022, 0.007, 1, 2.5);
    const ashlarSpots = [
        [-0.70, L.dadoH + 0.34, L.wallBackZ - 0.008, matTrim],
        [0.68, L.dadoH + 0.62, L.wallBackZ - 0.008, matTrim],
        [-0.62, L.walkwayY - 0.42, L.wallBackZ - 0.008, matDarkStone],
        [0.64, L.walkwayY - 0.50, L.wallBackZ - 0.008, matTrim],
        [-0.68, L.walkwayY - 0.36, L.wallFrontZ + 0.008, matTrim],
        [-0.14, L.walkwayY - 0.28, L.wallFrontZ + 0.008, matDarkStone]
    ];
    for (let i = 0; i < ashlarSpots.length; i++) {
        const [ax, ay, az, amat] = ashlarSpots[i];
        const block = makeMesh(`wall_ashlar_stone_${i + 1}`, ashlarGeo, amat);
        block.position.set(ax, ay, az);
        block.rotation.z = (rand() - 0.5) * 0.03;
        animGroup.add(block);
    }
    ashlarGeo.dispose();

    // 4. Sculpted Under-Stair Stone Spandrel & Recessed Dungeon Storage Arch
    const stepRise = L.walkwayY / L.stepCount;
    const spandrelPts = [
        [-0.996, 0],
        [0.996, 0],
        [0.996, L.walkwayY - stepRise * 0.85],
        [-0.996, stepRise * 0.15]
    ];
    const spandrelGeo = makeBeveledExtrude(spandrelPts, L.spandrelD, 0.012, { axis: 'z', cornerRadius: 0.008 });
    const spandrel = markNamedPart(makeMesh('stair_spandrel_wall', spandrelGeo, matStone));
    spandrel.position.set(0, 0, L.spandrelCenterZ);
    animGroup.add(spandrel);
    spandrelGeo.dispose();

    const spandrelPlinth = makeMesh(
        'stair_spandrel_plinth',
        makeRoundedBox(1.988, 0.18, L.spandrelD + 0.04, 0.010, 1, smooth),
        matTrim
    );
    spandrelPlinth.position.set(0, 0.09, L.spandrelCenterZ + 0.01);
    animGroup.add(spandrelPlinth);

    const alcoveH = Math.min(1.02, L.walkwayY * 0.44);
    const alcoveW = 0.68;
    const alcoveX = 0.46;
    const underArch = markNamedPart(makeMesh(
        'under_stair_alcove',
        makeRecessedPanel(alcoveW, alcoveH, 0.10, 0.085, 0.065, 0.010, { upAxis: '+z' }),
        matDarkStone
    ));
    underArch.position.set(alcoveX, 0.18 + alcoveH * 0.5, L.spandrelFrontZ + 0.035);
    animGroup.add(underArch);

    const archKeystoneGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        [[-0.08, 0.09], [0.08, 0.09], [0.055, -0.09], [-0.055, -0.09]],
        0.12, 0.008, { axis: 'z', cornerRadius: 0.008 }
    ));
    const archKeystone = makeMesh('under_stair_keystone', archKeystoneGeo, matTrim);
    archKeystone.position.set(alcoveX, 0.18 + alcoveH - 0.02, L.spandrelFrontZ + 0.045);
    animGroup.add(archKeystone);
    archKeystoneGeo.dispose();

    const grateBarGeo = makeRoundedBox(0.024, alcoveH - 0.18, 0.024, 0.005, 1, 2.5);
    for (let gi = -1; gi <= 1; gi++) {
        const bar = makeMesh(`alcove_iron_bar_${gi + 2}`, grateBarGeo, matIron);
        bar.position.set(alcoveX + gi * 0.14, 0.18 + alcoveH * 0.5, L.spandrelFrontZ + 0.042);
        animGroup.add(bar);
    }
    grateBarGeo.dispose();

    const grateCross = makeMesh(
        'alcove_iron_crossbar',
        makeRoundedBox(alcoveW - 0.18, 0.028, 0.028, 0.005, 1, 2.5),
        matIron
    );
    grateCross.position.set(alcoveX, 0.18 + alcoveH * 0.5, L.spandrelFrontZ + 0.046);
    animGroup.add(grateCross);

    // 5. Individual Non-Overlapping Stone Stair Risers & Bullnose Treads
    const nosingH = 0.048;
    const riserH = Math.max(0.06, stepRise - nosingH);
    const riserGeo = makeRoundedBox(L.stepW - 0.010, riserH, L.stairD - 0.02, 0.008, 1, smooth);
    const treadGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.stepW - 0.004, nosingH, L.stairD + 0.024, 0.012, 2, smooth));

    for (let i = 0; i < L.stepCount; i++) {
        const sx = -1.0 + (i + 0.5) * L.stepW;
        const stepBotY = i * stepRise;
        const stepTopY = (i + 1) * stepRise;
        const treadMat = i % 2 === 0 ? matTrim : matStone;

        const riser = makeMesh(`stair_riser_${i + 1}`, riserGeo, matDarkStone);
        riser.position.set(sx, stepBotY + riserH * 0.5, L.stairCenterZ);
        animGroup.add(riser);

        const tread = makeMesh(`stair_tread_${i + 1}`, treadGeo, treadMat);
        tread.position.set(sx, stepTopY - nosingH * 0.5, L.stairCenterZ + 0.012);
        tread.rotation.z = (rand() - 0.5) * 0.012;
        animGroup.add(tread);
    }
    riserGeo.dispose();
    treadGeo.dispose();

    // 6. Interior Wall Heraldic Escutcheon Tablet + Canvas Decal
    const plaqueY = Math.min(L.walkwayY - 0.42, L.walkwayY * 0.56 + 0.34);
    const plaqueMesh = markNamedPart(makeMesh(
        'wall_heraldic_plaque',
        bakeConvexEdgeHighlight(makeRoundedBox(0.36, 0.44, 0.044, 0.012, 2, smooth)),
        matTrim
    ));
    plaqueMesh.position.set(-0.62, plaqueY, L.wallFrontZ + 0.020);
    animGroup.add(plaqueMesh);

    mountSurfaceDecal('wall_heraldry_crest', plaqueMesh, matHeraldry, [0.28, 0.36], {
        face: '+z',
        surfaceOffset: 0.0045,
        conformToSurface: 'auto'
    });

    // 7. Optional Forged Iron Handrail Balustrade & Wall Torch Sconce
    if (hasHandrailAndTorch) {
        const railZ = L.stairFrontZ - 0.055;
        const postH = 0.78;
        const postXs = [-0.82, 0.0, 0.82];
        const postTopPts = [];

        const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11, 0.08, 0.11, 0.010, 1, smooth));
        const finialGeo = makeLatheProfile(
            [[0, 0], [0.032, 0.005], [0.044, 0.036], [0.032, 0.068], [0.012, 0.098], [0, 0.11]],
            12
        );

        for (let pi = 0; pi < postXs.length; pi++) {
            const px = postXs[pi];
            const stepIdx = Math.min(L.stepCount - 1, Math.max(0, Math.floor((px + 1.0) / L.stepW)));
            const baseStepY = (stepIdx + 1) * stepRise;
            const postBaseY = baseStepY - 0.012;
            const postTopY = baseStepY + postH;

            const plinth = makeMesh(`handrail_plinth_${pi + 1}`, plinthGeo, matDarkStone);
            plinth.position.set(px, baseStepY + 0.028, railZ);
            animGroup.add(plinth);

            const shaft = makeStrutBetween(
                `handrail_post_${pi + 1}`,
                [px, postBaseY, railZ],
                [px, postTopY, railZ],
                [0.030, 0.024],
                matIron,
                { embed: 0.015, radialSeg: 8, parent: animGroup }
            );
            if (pi === 0) markNamedPart(shaft);

            const finial = makeMesh(`handrail_finial_${pi + 1}`, finialGeo, matBrass);
            finial.position.set(px, postTopY - 0.006, railZ);
            animGroup.add(finial);

            postTopPts.push([px, postTopY - 0.06, railZ]);
        }
        plinthGeo.dispose();
        finialGeo.dispose();

        const topRail = markNamedPart(makeStrutBetween(
            'handrail_top_bar',
            postTopPts[0],
            postTopPts[2],
            [0.024, 0.024],
            matIron,
            { embed: 0.022, radialSeg: 8, parent: animGroup }
        ));
        void topRail;

        makeStrutBetween(
            'handrail_mid_bar',
            [postTopPts[0][0], postTopPts[0][1] - 0.30, railZ],
            [postTopPts[2][0], postTopPts[2][1] - 0.30, railZ],
            [0.014, 0.014],
            matIron,
            { embed: 0.018, radialSeg: 8, parent: animGroup }
        );

        // Forged Iron Wall Torch Sconce above mid-stairs
        const torchX = 0.04;
        const torchY = L.walkwayY * 0.56 + 0.52;
        const torchZ = L.wallFrontZ + 0.02;

        const sconcePlate = markNamedPart(makeMesh(
            'wall_torch_plate',
            bakeConvexEdgeHighlight(makeRoundedBox(0.11, 0.24, 0.032, 0.008, 1, 2.6)),
            matIron
        ));
        sconcePlate.position.set(torchX, torchY, torchZ);
        animGroup.add(sconcePlate);

        makeStrutBetween(
            'wall_torch_arm',
            [torchX, torchY - 0.04, torchZ],
            [torchX, torchY + 0.06, torchZ + 0.16],
            [0.016, 0.014],
            matIron,
            { embed: 0.012, radialSeg: 8, parent: animGroup }
        );

        const torchHandle = makeStrutBetween(
            'wall_torch_handle',
            [torchX, torchY - 0.04, torchZ + 0.15],
            [torchX, torchY + 0.22, torchZ + 0.18],
            [0.022, 0.032],
            matWood,
            { embed: 0.010, radialSeg: 8, parent: animGroup }
        );
        void torchHandle;

        const torchCup = makeMesh(
            'wall_torch_cup',
            makeLatheProfile([[0, 0], [0.032, 0.005], [0.056, 0.065], [0.048, 0.075], [0, 0.075]], 10),
            matBrass
        );
        torchCup.position.set(torchX, torchY + 0.19, torchZ + 0.18);
        animGroup.add(torchCup);

        const flameMesh = markNamedPart(makeMesh(
            'wall_torch_flame',
            makeFaceted(new THREE.OctahedronGeometry(0.068, 0)),
            matFlame,
            false
        ));
        flameMesh.scale.set(0.82, 1.45, 0.82);
        flameMesh.position.set(torchX, torchY + 0.34, torchZ + 0.18);
        animGroup.add(flameMesh);
    }

    // 8. Modular 2m Grid Sockets & Analytical Physics Colliders (OBB Stair Ramp)
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('wall_mount', animGroup, [-0.62, plaqueY, L.wallFrontZ + 0.046], [0, 0, 0], { accepts: ['prop_small'] });

    addCollider({
        name: 'col_curtain_wall',
        type: 'box',
        parentNode: animGroup,
        center: [0, L.wallH * 0.5, L.wallCenterZ],
        halfExtents: [L.wallW * 0.5, L.wallH * 0.5, L.wallD * 0.5],
        layer: 'architecture'
    });

    const slopeAngle = Math.atan2(L.walkwayY, L.wallW);
    const slopeLen = Math.hypot(L.wallW, L.walkwayY);
    addCollider({
        name: 'col_stair_ramp',
        type: 'box',
        parentNode: animGroup,
        center: [0, L.walkwayY * 0.5, L.stairCenterZ],
        rot: [0, 0, slopeAngle],
        halfExtents: [slopeLen * 0.5, 0.16, L.stairD * 0.5],
        layer: 'architecture'
    });

    addCollider({
        name: 'col_stair_spandrel_base',
        type: 'box',
        parentNode: animGroup,
        center: [0.46, L.walkwayY * 0.25, L.spandrelCenterZ],
        halfExtents: [0.54, L.walkwayY * 0.25, L.spandrelD * 0.5],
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