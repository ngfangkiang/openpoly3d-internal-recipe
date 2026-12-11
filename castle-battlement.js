// Asset: castle_battlement | Pack: modular_building_kit | OpenPoly3D V1.0 Recipe
// 2.0m grid-locked medieval castle battlement with machicolations, merlons, rear timber allure, arrow-slit & brazier.

export const meta = {
    id: 'castle_battlement',
    name: 'Castle Battlement',
    pack: 'modular_building_kit',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'tiling_wall', 'defensive_parapet'],
    sceneTags: ['castle', 'battlement', 'crenellation', 'medieval', 'wall', 'fortress', 'modular'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'fortress_granite', options: ['fortress_granite', 'royal_limestone', 'obsidian_citadel'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wallHeight: { type: 'number', group: 'proportion', default: 3.0, min: 2.6, max: 3.6, step: 0.2 },
        merlonCount: { type: 'number', group: 'structure', default: 3, min: 2, max: 4, step: 1 },
        hasArrowSlitAndBanner: { type: 'boolean', group: 'structure', default: true },
        hasBrazier: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Fortress Battlement', values: { colorway: 'fortress_granite', accentColor: '', wallHeight: 3.0, merlonCount: 3, hasArrowSlitAndBanner: true, hasBrazier: true, nightMode: false } },
        compact_min: { label: 'Low Curtain Wall', values: { colorway: 'fortress_granite', accentColor: '', wallHeight: 2.6, merlonCount: 2, hasArrowSlitAndBanner: false, hasBrazier: false, nightMode: false } },
        grand_max: { label: 'Royal High Rampart', values: { colorway: 'royal_limestone', accentColor: '', wallHeight: 3.6, merlonCount: 4, hasArrowSlitAndBanner: true, hasBrazier: true, nightMode: false } },
        night_or_state: { label: 'Citadel Night Watch', values: { colorway: 'obsidian_citadel', accentColor: '#FF9E2C', wallHeight: 3.0, merlonCount: 3, hasArrowSlitAndBanner: false, hasBrazier: true, nightMode: true } },
        alt_silhouette: { label: 'Wide Embrasure Keep', values: { colorway: 'royal_limestone', accentColor: '#2F6FD6', wallHeight: 3.2, merlonCount: 2, hasArrowSlitAndBanner: true, hasBrazier: false, nightMode: false } }
    },
    relatedAssets: ['castle_corner_turret', 'castle_gatehouse_arch', 'castle_wooden_hoarding', 'castle_wall_staircase'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeStrutBetween,
        makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile,
        makeSubdividedSheet, makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, markNamedPart, addSocket, addCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['fortress_granite', 'royal_limestone', 'obsidian_citadel'], 'fortress_granite');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wallHeight = clamp(options.wallHeight, 2.6, 3.6, 3.0);
    const merlonCount = clampInt(options.merlonCount, 2, 4, 3);
    const hasArrowSlitAndBanner = options.hasArrowSlitAndBanner !== undefined ? Boolean(options.hasArrowSlitAndBanner) : true;
    const hasBrazier = options.hasBrazier !== undefined ? Boolean(options.hasBrazier) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, wallHeight, merlonCount, hasArrowSlitAndBanner, hasBrazier, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        fortress_granite: { stone: '#78818D', trim: '#59616E', wood: '#7E5431', cloth: '#B83242', iron: '#363D47', brass: '#D4A24C', ember: '#FF9E2C' },
        royal_limestone: { stone: '#C9BEA8', trim: '#9C907B', wood: '#8C5E35', cloth: '#2F6FD6', iron: '#3E4550', brass: '#DFB054', ember: '#FF9E2C' },
        obsidian_citadel: { stone: '#4B525E', trim: '#343A44', wood: '#573B26', cloth: '#8B2635', iron: '#2A3038', brass: '#C7923E', ember: '#FF6B2B' }
    };
    const pal = PALETTES[colorway] || PALETTES.fortress_granite;
    const clothHex = resolveHex(accentColor, pal.cloth);
    const emberHex = resolveHex(accentColor, pal.ember);

    const merlonH = 0.54;
    const capH = 0.11;
    const parapetH = 0.46;
    const corniceH = 0.16;
    const totalH = wallHeight + merlonH;
    const parapetTopY = wallHeight;
    const parapetBaseY = parapetTopY - parapetH;

    const L = strictLayout({
        wallW: 2.0,
        wallH: wallHeight,
        totalH,
        wallD: 0.42,
        dadoH: 0.56,
        ledgeH: 0.08,
        corniceH,
        parapetH,
        parapetBaseY,
        parapetTopY,
        parapetD: 0.24,
        parapetZ: 0.13,
        merlonH,
        capH,
        merlonCount,
        deckY: parapetBaseY - 0.04,
        deckThick: 0.09,
        deckD: 0.56
    });

    const matStone = makeMat('mat_castle_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.02, aoYRange: [0, L.totalH]
    });
    const matTrim = makeMat('mat_castle_trim', 'stone_mineral', {
        color: pal.trim, roughness: 0.84, metalness: 0.04, aoYRange: [0, L.totalH]
    });
    const matWood = makeMat('mat_castle_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.74, metalness: 0.02
    });
    const matCloth = makeMat('mat_castle_banner', 'cloth_accent', {
        color: clothHex, roughness: 0.82, metalness: 0.02, microTexture: true, microKind: 'cloth_fold'
    });
    const matIron = makeMat('mat_castle_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88
    });
    const matBrass = makeMat('mat_castle_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.58, hdrMetalness: 0.90
    });
    const matSlitDark = makeMat('mat_castle_slit_void', 'secondary_trim', {
        color: '#1E2229', roughness: 0.92, metalness: 0.02
    });
    const matEmber = makeMat('mat_castle_ember', 'emissive_core', {
        color: emberHex, roughness: 0.14, metalness: 0.05,
        emissive: emberHex, emissiveIntensity: nightMode ? 1.55 : 0.35,
        dayEmissive: emberHex, dayEmissiveIntensity: 0.35,
        nightEmissive: emberHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const matHeraldryDecal = makeCanvasDecal('mat_castle_heraldry', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'medieval_heraldry', {
            bgColor: pal.trim, primaryColor: clothHex, accentColor: pal.brass, transparentBg: false
        });
    }, { width: 256, height: 256, roughness: 0.62, metalness: 0.12, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.fortress_granite;
        const cHex = rHex(applied.accentColor, p.cloth);
        const eHex = rHex(applied.accentColor, p.ember);
        if (matByName.mat_castle_stone) matByName.mat_castle_stone.color.set(p.stone);
        if (matByName.mat_castle_trim) matByName.mat_castle_trim.color.set(p.trim);
        if (matByName.mat_castle_wood) matByName.mat_castle_wood.color.set(p.wood);
        if (matByName.mat_castle_banner) matByName.mat_castle_banner.color.set(cHex);
        if (matByName.mat_castle_iron) matByName.mat_castle_iron.color.set(p.iron);
        if (matByName.mat_castle_brass) matByName.mat_castle_brass.color.set(p.brass);
        if (matByName.mat_castle_ember) {
            matByName.mat_castle_ember.color.set(eHex);
            setDayEmissive(matByName.mat_castle_ember, eHex, 0.35);
            setNightEmissive(matByName.mat_castle_ember, eHex, 1.55);
        }
    });

    const smooth = roleProfile.smoothness || 2.4;

    // 1. Primary 2.000m Grid-Locked Structural Courses (flatAxes: ['x'] for zero V-groove seams)
    const plinth = markNamedPart(makeMesh(
        'wall_plinth_base',
        makeRoundedBox(L.wallW, L.dadoH, L.wallD + 0.10, 0.014, { segments: 1, smoothness: smooth, flatAxes: ['x'] }),
        matTrim
    ));
    plinth.position.set(0, L.dadoH * 0.5, 0);
    animGroup.add(plinth);

    const plinthLedge = markNamedPart(makeMesh(
        'wall_plinth_ledge',
        makeRoundedBox(L.wallW, L.ledgeH, L.wallD + 0.14, 0.014, { segments: 1, smoothness: smooth, flatAxes: ['x'] }),
        matTrim
    ));
    plinthLedge.position.set(0, L.dadoH + L.ledgeH * 0.5, 0);
    animGroup.add(plinthLedge);

    const shaftH = L.parapetBaseY - (L.dadoH + L.ledgeH * 0.5);
    const curtainWall = markNamedPart(makeMesh(
        'wall_curtain_main',
        makeRoundedBox(L.wallW, shaftH, L.wallD, 0.012, { segments: 1, smoothness: smooth, flatAxes: ['x'] }),
        matStone
    ));
    curtainWall.position.set(0, L.dadoH + L.ledgeH * 0.5 + shaftH * 0.5, 0);
    animGroup.add(curtainWall);

    const corniceBand = markNamedPart(makeMesh(
        'wall_cornice_band',
        makeRoundedBox(L.wallW, L.corniceH, L.wallD + 0.18, 0.016, { segments: 1, smoothness: smooth, flatAxes: ['x'] }),
        matTrim
    ));
    corniceBand.position.set(0, L.parapetBaseY - L.corniceH * 0.5, 0.04);
    animGroup.add(corniceBand);

    const breastwork = markNamedPart(makeMesh(
        'wall_parapet_breastwork',
        makeRoundedBox(L.wallW, L.parapetH + 0.02, L.parapetD, 0.014, { segments: 1, smoothness: smooth, flatAxes: ['x'] }),
        matStone
    ));
    breastwork.position.set(0, L.parapetBaseY + L.parapetH * 0.5 - 0.01, L.parapetZ);
    animGroup.add(breastwork);

    // 2. Sculpted Machicolation Corbels (strictly inboard of |x| <= 0.86m)
    const corbelPts = [[0.0, 0.0], [0.15, 0.0], [0.15, -0.09], [0.09, -0.15], [0.09, -0.23], [0.03, -0.29], [0.0, -0.32]];
    const corbelGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(corbelPts, 0.13, 0.010, { axis: 'x', cornerRadius: 0.008 }));
    const corbelXs = [-0.78, -0.26, 0.26, 0.78];
    for (let i = 0; i < corbelXs.length; i++) {
        const corbel = markNamedPart(makeMesh(`wall_corbel_${i + 1}`, corbelGeo, matTrim));
        corbel.position.set(corbelXs[i], L.parapetBaseY - L.corniceH + 0.01, L.wallD * 0.5 - 0.02);
        animGroup.add(corbel);
    }
    corbelGeo.dispose();

    // 3. Crenellations / Merlons & Pitched Coping Caps (strictly within |x| <= 0.985m)
    const cellW = L.wallW / L.merlonCount;
    const merlonW = Math.min(cellW * 0.60, 0.56);
    const bodyH = L.merlonH - L.capH + 0.02;
    const merlonGeo = bakeConvexEdgeHighlight(makeRoundedBox(merlonW, bodyH, L.parapetD - 0.02, 0.014, 2, smooth));
    const capGeo = bakeConvexEdgeHighlight(makeRoundedBox(merlonW + 0.032, L.capH, L.parapetD + 0.04, 0.016, 2, 2.2, 0.88));
    for (let i = 0; i < L.merlonCount; i++) {
        const mx = -L.wallW * 0.5 + (i + 0.5) * cellW;
        const merlon = markNamedPart(makeMesh(`merlon_block_${i + 1}`, merlonGeo, matStone));
        merlon.position.set(mx, L.parapetTopY + bodyH * 0.5 - 0.015, L.parapetZ);
        animGroup.add(merlon);

        const cap = markNamedPart(makeMesh(`merlon_cap_${i + 1}`, capGeo, matTrim));
        cap.position.set(mx, L.parapetTopY + L.merlonH - L.capH * 0.5, L.parapetZ);
        animGroup.add(cap);
    }
    merlonGeo.dispose();
    capGeo.dispose();

    // 4. Rear Timber Allure (Wall-Walk Deck, Beams, Knee Braces & Buttresses for back_34 & top_down)
    const deckCenterZ = -(L.wallD * 0.5 + L.deckD * 0.5 - 0.03);
    const allureDeck = markNamedPart(makeMesh(
        'allure_timber_deck',
        makeRoundedBox(L.wallW, L.deckThick, L.deckD, 0.012, { segments: 1, smoothness: 2.5, flatAxes: ['x'] }),
        matWood
    ));
    allureDeck.position.set(0, L.deckY - L.deckThick * 0.5, deckCenterZ);
    animGroup.add(allureDeck);

    const allureLedger = makeMesh(
        'allure_ledger_beam',
        makeRoundedBox(L.wallW, 0.11, 0.10, 0.010, { segments: 1, smoothness: 2.5, flatAxes: ['x'] }),
        matWood
    );
    allureLedger.position.set(0, L.deckY - L.deckThick - 0.045, -(L.wallD * 0.5 + 0.03));
    animGroup.add(allureLedger);

    const allureOuterBeam = makeMesh(
        'allure_outer_beam',
        makeRoundedBox(L.wallW, 0.12, 0.10, 0.010, { segments: 1, smoothness: 2.5, flatAxes: ['x'] }),
        matWood
    );
    allureOuterBeam.position.set(0, L.deckY - L.deckThick - 0.045, deckCenterZ - L.deckD * 0.5 + 0.07);
    animGroup.add(allureOuterBeam);

    const plankGeo = makeRoundedBox(1.88, 0.022, 0.13, 0.006, 1, 2.5);
    for (let i = 0; i < 3; i++) {
        const pz = deckCenterZ - 0.16 + i * 0.16;
        const plank = makeMesh(`allure_walk_plank_${i + 1}`, plankGeo, matWood);
        plank.position.set(0, L.deckY + 0.008, pz);
        animGroup.add(plank);
    }
    plankGeo.dispose();

    const braceXs = [-0.72, 0.0, 0.72];
    for (let i = 0; i < braceXs.length; i++) {
        const bx = braceXs[i];
        makeStrutBetween(
            `allure_knee_brace_${i + 1}`,
            [bx, L.deckY - 0.62, -(L.wallD * 0.5 - 0.02)],
            [bx, L.deckY - L.deckThick - 0.04, deckCenterZ - L.deckD * 0.5 + 0.08],
            [0.048, 0.044],
            matWood,
            { embed: 0.02, radialSeg: 6, parent: animGroup }
        );
    }

    const buttressH = L.deckY - L.dadoH - 0.12;
    const buttressGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.22, buttressH, 0.16, 0.012, 1, smooth));
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const buttress = markNamedPart(makeMesh(`rear_buttress_${tag}`, buttressGeo, matTrim));
        buttress.position.set(sgn * 0.72, L.dadoH + buttressH * 0.5, -(L.wallD * 0.5 + 0.06));
        animGroup.add(buttress);
    }
    buttressGeo.dispose();

    // 5. Anti-Tiling Protruding Ashlar Masonry Reliefs (4–12mm relief, inboard of |x| <= 0.82m)
    const ashlarSpecs = [
        [-0.76, L.dadoH + 0.42, L.wallD * 0.5 + 0.006, 0.28, 0.14],
        [0.74, L.dadoH + 0.92, L.wallD * 0.5 + 0.006, 0.24, 0.13],
        [-0.22, L.dadoH + 1.24, L.wallD * 0.5 + 0.006, 0.26, 0.14],
        [0.24, L.dadoH + 0.36, -(L.wallD * 0.5 + 0.006), 0.28, 0.14],
        [-0.28, L.dadoH + 0.96, -(L.wallD * 0.5 + 0.006), 0.24, 0.13]
    ];
    for (let i = 0; i < ashlarSpecs.length; i++) {
        const [ax, ay, az, aw, ah] = ashlarSpecs[i];
        const ashlar = makeMesh(`wall_ashlar_${i + 1}`, bakeConvexEdgeHighlight(makeRoundedBox(aw, ah, 0.026, 0.007, 1, smooth)), matTrim);
        ashlar.position.set(ax, ay, az);
        animGroup.add(ashlar);
    }

    // 6. Optional Arrow-Slit Embrasure, Heraldic Shield Plaque & Asymmetric Wall Banner
    if (hasArrowSlitAndBanner) {
        const slitY = L.dadoH + shaftH * 0.52;
        const slitFrame = markNamedPart(makeMesh(
            'arrow_slit_frame',
            makeRecessedPanel(0.32, 0.84, 0.10, 0.075, 0.070, 0.010, { face: '+z' }),
            matTrim
        ));
        slitFrame.position.set(-0.08, slitY, L.wallD * 0.5 + 0.036);
        animGroup.add(slitFrame);

        const slitCoreV = makeMesh('arrow_slit_core_v', makeRoundedBox(0.055, 0.62, 0.024, 0.004, 1, 2.2), matSlitDark);
        slitCoreV.position.set(-0.08, slitY, L.wallD * 0.5 + 0.022);
        const slitCoreH = makeMesh('arrow_slit_core_h', makeRoundedBox(0.18, 0.052, 0.024, 0.004, 1, 2.2), matSlitDark);
        slitCoreH.position.set(-0.08, slitY + 0.08, L.wallD * 0.5 + 0.022);
        animGroup.add(slitCoreV, slitCoreH);

        const slitLintel = makeMesh('arrow_slit_lintel', bakeConvexEdgeHighlight(makeRoundedBox(0.42, 0.10, 0.12, 0.010, 1, smooth)), matTrim);
        slitLintel.position.set(-0.08, slitY + 0.46, L.wallD * 0.5 + 0.044);
        animGroup.add(slitLintel);

        // Asymmetric heraldic shield plaque + hanging cloth banner on +X side
        const bannerX = 0.54;
        const plaqueY = L.parapetBaseY - 0.42;
        const plaque = markNamedPart(makeMesh(
            'heraldic_shield_plaque',
            bakeConvexEdgeHighlight(makeRoundedBox(0.34, 0.36, 0.055, 0.012, 2, 2.4)),
            matTrim
        ));
        plaque.position.set(bannerX, plaqueY, L.wallD * 0.5 + 0.022);
        animGroup.add(plaque);

        mountSurfaceDecal('heraldic_crest_decal', plaque, matHeraldryDecal, [0.27, 0.29], {
            face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: animGroup
        });

        const rodY = plaqueY - 0.24;
        const rodZ = L.wallD * 0.5 + 0.08;
        const bannerRod = makeMesh('banner_crossbar', makeRoundedBox(0.44, 0.028, 0.028, 0.008, 1, 2.5), matIron);
        bannerRod.position.set(bannerX, rodY, rodZ);
        animGroup.add(bannerRod);

        const finialGeo = makeLatheProfile([[0, -0.02], [0.022, -0.01], [0.024, 0.012], [0.008, 0.032], [0, 0.036]], 10);
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const brk = makeMesh(`banner_bracket_${tag}`, makeRoundedBox(0.032, 0.038, 0.11, 0.006, 1, 2.4), matIron);
            brk.position.set(bannerX + sgn * 0.17, rodY, L.wallD * 0.5 + 0.04);
            const finial = makeMesh(`banner_finial_${tag}`, finialGeo, matBrass);
            finial.rotation.z = sgn > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
            finial.position.set(bannerX + sgn * 0.22, rodY, rodZ);
            animGroup.add(brk, finial);
        }
        finialGeo.dispose();

        const bannerH = Math.min(0.88, rodY - L.dadoH - 0.16);
        const bannerGeo = makeSubdividedSheet(0.32, bannerH, 0.014, {
            segX: 6, segY: 8, topWidthRatio: 1.0, bottomWidthRatio: 0.78,
            curveZ: 0.025, pleatAmp: 0.012, pleatCount: 3, centered: false
        });
        const bannerMesh = markNamedPart(makeMesh('heraldic_wall_banner', bannerGeo, matCloth));
        bannerMesh.position.set(bannerX, rodY - 0.01, rodZ);
        animGroup.add(bannerMesh);
        bannerGeo.dispose();
    }

    // 7. Optional Iron Wall-Mounted Brazier / Cresset (asymmetric -X side)
    if (hasBrazier) {
        const bx = -0.62;
        const by = L.parapetBaseY - 0.34;
        const bz = L.wallD * 0.5 + 0.17;

        const backplate = makeMesh('brazier_wall_plate', makeRoundedBox(0.11, 0.24, 0.032, 0.008, 1, 2.5), matIron);
        backplate.position.set(bx, by - 0.06, L.wallD * 0.5 + 0.012);
        animGroup.add(backplate);

        makeStrutBetween(
            'brazier_arm_upper',
            [bx, by + 0.02, L.wallD * 0.5 + 0.01],
            [bx, by + 0.02, bz],
            [0.018, 0.016],
            matIron,
            { embed: 0.015, radialSeg: 6, parent: animGroup }
        );
        makeStrutBetween(
            'brazier_arm_brace',
            [bx, by - 0.15, L.wallD * 0.5 + 0.01],
            [bx, by - 0.02, bz - 0.03],
            [0.015, 0.014],
            matIron,
            { embed: 0.015, radialSeg: 6, parent: animGroup }
        );

        const bowlGeo = makeLatheProfile([
            [0.0, -0.05], [0.055, -0.045], [0.095, 0.01], [0.115, 0.06],
            [0.102, 0.065], [0.082, 0.015], [0.0, 0.008]
        ], 12);
        const bowl = markNamedPart(makeMesh('brazier_iron_bowl', bowlGeo, matIron));
        bowl.position.set(bx, by + 0.05, bz);
        animGroup.add(bowl);
        bowlGeo.dispose();

        const rimGeo = new THREE.TorusGeometry(0.112, 0.012, 6, 14);
        const rim = makeMesh('brazier_iron_rim', rimGeo, matIron);
        rim.rotation.x = Math.PI * 0.5;
        rim.position.set(bx, by + 0.125, bz);
        animGroup.add(rim);
        rimGeo.dispose();

        const rCage = 0.105;
        for (let i = 0; i < 4; i++) {
            const ang = (i / 4) * Math.PI * 2 + Math.PI * 0.25;
            const rib = makeMesh(`brazier_cage_rib_${i + 1}`, makeRoundedBox(0.018, 0.11, 0.018, 0.004, 1, 2.2), matIron);
            rib.position.set(bx + Math.cos(ang) * rCage, by + 0.105, bz + Math.sin(ang) * rCage);
            animGroup.add(rib);
        }

        const emberGeo = makeFaceted(new THREE.OctahedronGeometry(0.072, 1));
        emberGeo.scale(1.0, 1.25, 1.0);
        const emberCore = markNamedPart(makeMesh('brazier_ember_core', emberGeo, matEmber, false));
        emberCore.position.set(bx, by + 0.135, bz);
        animGroup.add(emberCore);
        emberGeo.dispose();
    }

    // 8. Modular Snap Sockets & Analytical Colliders
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('wall_mount', animGroup, [0, L.parapetBaseY + 0.28, L.parapetZ + L.parapetD * 0.5], [0, 0, 0], { accepts: ['prop_small'] });

    addCollider({
        name: 'col_wall_main',
        type: 'box',
        parentNode: animGroup,
        center: [0, L.totalH * 0.5, 0.02],
        halfExtents: [L.wallW * 0.5, L.totalH * 0.5, (L.wallD + 0.16) * 0.5],
        layer: 'architecture'
    });
    addCollider({
        name: 'col_allure_walkway',
        type: 'box',
        parentNode: animGroup,
        center: [0, L.deckY - L.deckThick * 0.5, deckCenterZ],
        halfExtents: [L.wallW * 0.5, L.deckThick * 0.5, L.deckD * 0.5],
        layer: 'architecture'
    });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}