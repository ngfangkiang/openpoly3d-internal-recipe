// Asset: stone_castle_wall | Pack: dungeon_module | OpenPoly3D V1.0 Recipe
// Modular 2.000m fortified stone castle wall with crenellated/machicolated battlements, recessed arrow slit, rear timber allure walkway, and heraldic fixtures.
// Strict 2.0m grid lock (flatAxes: ['x'], all trims <= 0.996m) with continuous world-height AO gradient (aoYRange).

export const meta = {
    id: 'stone_castle_wall',
    name: 'Stone Castle Wall',
    pack: 'dungeon_module',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'tiling_wall', 'fortification_cover'],
    sceneTags: ['castle', 'wall', 'stone', 'medieval', 'fortress', 'modular', 'dungeon', 'battlement'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'granite_fortress', options: ['granite_fortress', 'sandstone_citadel', 'mossy_bastion'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wallHeight: { type: 'number', group: 'proportion', default: 3.0, min: 2.6, max: 3.4, step: 0.2 },
        topTrimStyle: { type: 'select', group: 'structure', default: 'crenellated', options: ['crenellated', 'machicolated', 'flat_parapet'] },
        hasWallFixture: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Granite Crenellated Wall', values: { colorway: 'granite_fortress', accentColor: '', wallHeight: 3.0, topTrimStyle: 'crenellated', hasWallFixture: true, nightMode: false } },
        compact_min: { label: 'Low Flat Parapet', values: { colorway: 'granite_fortress', accentColor: '', wallHeight: 2.6, topTrimStyle: 'flat_parapet', hasWallFixture: false, nightMode: false } },
        grand_max: { label: 'Tall Machicolated Citadel', values: { colorway: 'sandstone_citadel', accentColor: '', wallHeight: 3.4, topTrimStyle: 'machicolated', hasWallFixture: true, nightMode: false } },
        night_or_state: { label: 'Torchlit Night Watch', values: { colorway: 'granite_fortress', accentColor: '#FF9E2C', wallHeight: 3.2, topTrimStyle: 'crenellated', hasWallFixture: true, nightMode: true } },
        alt_silhouette: { label: 'Mossy Bastion Rampart', values: { colorway: 'mossy_bastion', accentColor: '#2F6FD6', wallHeight: 2.8, topTrimStyle: 'machicolated', hasWallFixture: false, nightMode: false } }
    },
    relatedAssets: ['stone_castle_corner_tower', 'medieval_portcullis_gate', 'wooden_siege_ladder', 'castle_wall_brazier'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeStrutBetween,
        makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeSubdividedSheet,
        makeLatheProfile, makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['granite_fortress', 'sandstone_citadel', 'mossy_bastion'], 'granite_fortress');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wallHeight = clamp(options.wallHeight, 2.6, 3.4, 3.0);
    const topTrimStyle = pick(options.topTrimStyle, ['crenellated', 'machicolated', 'flat_parapet'], 'crenellated');
    const hasWallFixture = options.hasWallFixture !== undefined ? Boolean(options.hasWallFixture) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, wallHeight, topTrimStyle, hasWallFixture, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        granite_fortress: {
            stone: '#7A828E', trim: '#565E6B', mortar: '#404652',
            wood: '#7E5432', iron: '#383F48', brass: '#D4A24C',
            banner: '#C93B4B', flame: '#FF9E2C'
        },
        sandstone_citadel: {
            stone: '#C6AA7E', trim: '#967B55', mortar: '#6F5A3E',
            wood: '#6E4726', iron: '#3A3E46', brass: '#DEB156',
            banner: '#2F6FD6', flame: '#FF9E2C'
        },
        mossy_bastion: {
            stone: '#66736A', trim: '#4A574F', mortar: '#353F39',
            wood: '#5C432D', iron: '#2F363D', brass: '#C79B4B',
            banner: '#3B8C5A', flame: '#FF9E2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.granite_fortress;
    const bannerHex = resolveHex(accentColor, pal.banner);
    const flameHex = resolveHex(accentColor, pal.flame);

    const L = strictLayout({
        wallW: 2.0,
        wallH: wallHeight,
        wallD: 0.42,
        dadoH: 0.48,
        corniceH: 0.16,
        battlementH: topTrimStyle === 'flat_parapet' ? 0.24 : 0.44,
        shaftTopY: wallHeight - (topTrimStyle === 'flat_parapet' ? 0.24 : 0.44) - 0.16,
        corniceTopY: wallHeight - (topTrimStyle === 'flat_parapet' ? 0.24 : 0.44),
        slitW: 0.42,
        slitH: 0.94,
        slitCenterY: 0.48 + (wallHeight - 0.60 - 0.48) * 0.48,
        pilasterX: 0.72,
        pilasterW: 0.24,
        walkwayY: wallHeight - (topTrimStyle === 'flat_parapet' ? 0.24 : 0.44) - 0.30,
        walkwayD: 0.34,
        smooth: roleProfile.smoothness || 2.5
    });

    const matStone = makeMat('mat_castle_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.02,
        aoYRange: [0, L.wallH], weathering: roleProfile.weatheringPreset
    });
    const matTrim = makeMat('mat_castle_trim', 'stone_mineral', {
        color: pal.trim, roughness: 0.84, metalness: 0.04,
        aoYRange: [0, L.wallH], weathering: roleProfile.weatheringPreset
    });
    const matRecess = makeMat('mat_castle_recess', 'stone_mineral', {
        color: pal.mortar, roughness: 0.90, metalness: 0.02,
        aoYRange: [0, L.wallH]
    });
    const matWood = makeMat('mat_castle_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.74, metalness: 0.02
    });
    const matIron = makeMat('mat_castle_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88
    });
    const matBrass = makeMat('mat_castle_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.58, hdrMetalness: 0.90
    });
    const matCloth = makeMat('mat_castle_banner', 'cloth_accent', {
        color: bannerHex, roughness: 0.80, metalness: 0.02,
        microKind: 'cloth_fold', side: THREE.DoubleSide
    });
    const matFlame = makeMat('mat_castle_flame', 'emissive_core', {
        color: flameHex, roughness: 0.12, metalness: 0.05,
        emissive: flameHex, emissiveIntensity: nightMode ? 1.55 : 0.30,
        dayEmissive: flameHex, dayEmissiveIntensity: 0.30,
        nightEmissive: flameHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });
    const matSlitGlow = makeMat('mat_slit_glow', 'emissive_core', {
        color: '#2B2420', roughness: 0.45, metalness: 0.04,
        emissive: flameHex, emissiveIntensity: nightMode ? 1.15 : 0.0,
        dayEmissive: '#000000', dayEmissiveIntensity: 0.0,
        nightEmissive: flameHex, nightEmissiveIntensity: 1.15,
        nightUseAccent: true
    });

    const matShieldCrest = makeCanvasDecal('mat_castle_crest', (ctx, w, h) => {
        drawCivilizationMotif(ctx, w, h, 'medieval_heraldry', {
            bgColor: bannerHex,
            primaryColor: pal.brass,
            accentColor: '#FFF6E5',
            transparentBg: false
        });
    }, {
        size: 256,
        roughness: 0.46,
        metalness: 0.18,
        transparent: false
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.granite_fortress;
        const bHex = rHex(applied.accentColor, p.banner);
        const fHex = rHex(applied.accentColor, p.flame);
        if (matByName.mat_castle_stone) matByName.mat_castle_stone.color.set(p.stone);
        if (matByName.mat_castle_trim) matByName.mat_castle_trim.color.set(p.trim);
        if (matByName.mat_castle_recess) matByName.mat_castle_recess.color.set(p.mortar);
        if (matByName.mat_castle_wood) matByName.mat_castle_wood.color.set(p.wood);
        if (matByName.mat_castle_iron) matByName.mat_castle_iron.color.set(p.iron);
        if (matByName.mat_castle_brass) matByName.mat_castle_brass.color.set(p.brass);
        if (matByName.mat_castle_banner) matByName.mat_castle_banner.color.set(bHex);
        if (matByName.mat_castle_flame) {
            matByName.mat_castle_flame.color.set(fHex);
            setDayEmissive(matByName.mat_castle_flame, fHex, 0.30);
            setNightEmissive(matByName.mat_castle_flame, fHex, 1.55);
        }
        if (matByName.mat_slit_glow) {
            setDayEmissive(matByName.mat_slit_glow, '#000000', 0.0);
            setNightEmissive(matByName.mat_slit_glow, fHex, 1.15);
        }
    });

    // 1. Primary 3-Tier Masonry Massing (Mating Flush at x = +/-1.000m, Zero Vertical Overlap)
    const dadoBase = markNamedPart(makeMesh(
        'wall_dado_base',
        makeRoundedBox(L.wallW, L.dadoH, L.wallD + 0.072, 0.012, { segments: 1, smoothness: L.smooth, flatAxes: ['x'] }),
        matTrim
    ));
    dadoBase.position.set(0, L.dadoH * 0.5, 0);
    animGroup.add(dadoBase);

    const shaftH = L.shaftTopY - L.dadoH;
    const coreShaft = markNamedPart(makeMesh(
        'wall_core_shaft',
        makeRoundedBox(L.wallW, shaftH, L.wallD, 0.012, { segments: 1, smoothness: L.smooth, flatAxes: ['x'] }),
        matStone
    ));
    coreShaft.position.set(0, L.dadoH + shaftH * 0.5, 0);
    animGroup.add(coreShaft);

    const corniceBand = markNamedPart(makeMesh(
        'wall_cornice_band',
        makeRoundedBox(L.wallW, L.corniceH, L.wallD + 0.084, 0.014, { segments: 1, smoothness: L.smooth, flatAxes: ['x'] }),
        matTrim
    ));
    corniceBand.position.set(0, L.shaftTopY + L.corniceH * 0.5, 0);
    animGroup.add(corniceBand);

    // Sloped plinth battering ledges (strictly inset |x| <= 0.994m)
    const batterCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.wallW - 0.012, 0.056, 0.052, 0.010, { segments: 1, smoothness: 2.5, taper: 0.72 }));
    for (const [tag, zSign] of [['front', 1], ['back', -1]]) {
        const cap = makeMesh(`wall_dado_cap_${tag}`, batterCapGeo, matTrim);
        cap.position.set(0, L.dadoH + 0.024, zSign * (L.wallD * 0.5 + 0.016));
        animGroup.add(cap);
    }
    batterCapGeo.dispose();

    // 2. Flanking Engaged Stone Buttress Pilasters (+Z Front Facade)
    const pilasterH = shaftH - 0.06;
    const pilasterGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pilasterW, pilasterH, 0.072, 0.014, 1, 2.6));
    const pilasterCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pilasterW + 0.044, 0.072, 0.096, 0.012, 1, 2.6));
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const pilaster = markNamedPart(makeMesh(`wall_pilaster_${tag}`, pilasterGeo, matTrim));
        pilaster.position.set(sgn * L.pilasterX, L.dadoH + pilasterH * 0.5 + 0.02, L.wallD * 0.5 + 0.022);
        animGroup.add(pilaster);

        const pCap = makeMesh(`wall_pilaster_cap_${tag}`, pilasterCapGeo, matTrim);
        pCap.position.set(sgn * L.pilasterX, L.shaftTopY - 0.036, L.wallD * 0.5 + 0.032);
        animGroup.add(pCap);
    }
    pilasterGeo.dispose();
    pilasterCapGeo.dispose();

    // 3. Central Recessed Arrow-Slit Embrasure (+Z Front)
    const embrasure = markNamedPart(makeMesh(
        'wall_arrow_slit_frame',
        makeRecessedPanel(L.slitW, L.slitH, 0.12, 0.078, 0.088, 0.010, { upAxis: '+z' }),
        matTrim
    ));
    embrasure.position.set(0, L.slitCenterY, L.wallD * 0.5 + 0.044);
    animGroup.add(embrasure);

    const slitCore = makeMesh(
        'wall_arrow_slit_core',
        makeRoundedBox(0.11, L.slitH - 0.20, 0.024, 0.006, 1, 2.4),
        matSlitGlow,
        false
    );
    slitCore.position.set(0, L.slitCenterY, L.wallD * 0.5 + 0.024);
    animGroup.add(slitCore);

    const slitSill = makeMesh(
        'wall_arrow_slit_sill',
        bakeConvexEdgeHighlight(makeRoundedBox(L.slitW + 0.06, 0.064, 0.14, 0.010, 1, 2.6)),
        matTrim
    );
    slitSill.position.set(0, L.slitCenterY - L.slitH * 0.5 - 0.024, L.wallD * 0.5 + 0.056);
    animGroup.add(slitSill);

    const keystoneGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        [[-0.085, 0.095], [0.085, 0.095], [0.058, -0.085], [-0.058, -0.085]],
        0.13,
        0.010,
        { axis: 'z', cornerRadius: 0.010 }
    ));
    const keystone = markNamedPart(makeMesh('wall_slit_keystone', keystoneGeo, matTrim));
    keystone.position.set(0, L.slitCenterY + L.slitH * 0.5 + 0.018, L.wallD * 0.5 + 0.054);
    animGroup.add(keystone);
    keystoneGeo.dispose();

    const barVertGeo = makeRoundedBox(0.018, L.slitH - 0.18, 0.018, 0.004, 1, 2.4);
    for (const [idx, bx] of [[1, -0.052], [2, 0.052]]) {
        const vBar = makeMesh(`slit_grate_v_${idx}`, barVertGeo, matIron);
        vBar.position.set(bx, L.slitCenterY, L.wallD * 0.5 + 0.052);
        animGroup.add(vBar);
    }
    barVertGeo.dispose();

    const hBar = makeMesh(
        'slit_grate_h',
        makeRoundedBox(L.slitW - 0.14, 0.020, 0.020, 0.004, 1, 2.4),
        matIron
    );
    hBar.position.set(0, L.slitCenterY + 0.06, L.wallD * 0.5 + 0.064);
    animGroup.add(hBar);

    // 4. Anti-Tiling Protruding Ashlar Relief Stones (Front & Back, strictly |x| <= 0.84m)
    const ashlarSpecs = [
        [-0.44, L.dadoH + 0.28, L.wallD * 0.5 + 0.008, 0.24, 0.14],
        [0.42, L.dadoH + 0.58, L.wallD * 0.5 + 0.008, 0.22, 0.13],
        [-0.38, L.shaftTopY - 0.24, L.wallD * 0.5 + 0.008, 0.26, 0.14],
        [0.44, L.shaftTopY - 0.34, L.wallD * 0.5 + 0.008, 0.20, 0.13],
        [-0.56, L.dadoH + 0.44, -(L.wallD * 0.5 + 0.008), 0.26, 0.15],
        [0.54, L.dadoH + 0.88, -(L.wallD * 0.5 + 0.008), 0.24, 0.14]
    ];
    for (let i = 0; i < ashlarSpecs.length; i++) {
        const [ax, ay, az, aw, ah] = ashlarSpecs[i];
        const block = makeMesh(
            `wall_ashlar_${i + 1}`,
            bakeConvexEdgeHighlight(makeRoundedBox(aw, ah, 0.032, 0.008, 1, 2.4)),
            i % 2 === 0 ? matTrim : matStone
        );
        block.position.set(ax, ay, az);
        block.rotation.z = (rand() - 0.5) * 0.045;
        animGroup.add(block);
    }

    // 5. Rear Interior Facade (-Z): Ground Vaulted Niche + Timber Allure Walkway
    const rearNiche = markNamedPart(makeMesh(
        'rear_arch_niche',
        makeRecessedPanel(0.76, 1.04, 0.10, 0.085, 0.068, 0.010, { upAxis: '-z' }),
        matRecess
    ));
    rearNiche.position.set(0, L.dadoH + 0.54, -(L.wallD * 0.5 + 0.036));
    animGroup.add(rearNiche);

    const corbelPts = [
        [0.0, 0.0],
        [L.walkwayD, 0.0],
        [L.walkwayD, -0.09],
        [0.12, -0.26],
        [0.0, -0.26]
    ];
    const woodCorbelGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(corbelPts, 0.11, 0.008, { axis: 'x', cornerRadius: 0.008 }));
    for (const [ci, cx] of [[1, -0.66], [2, 0.0], [3, 0.66]]) {
        const corbel = makeMesh(`walkway_corbel_${ci}`, woodCorbelGeo, matWood);
        corbel.rotation.y = Math.PI;
        corbel.position.set(cx, L.walkwayY, -(L.wallD * 0.5 - 0.02));
        animGroup.add(corbel);
    }
    woodCorbelGeo.dispose();

    const plankGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.wallW - 0.012, 0.054, L.walkwayD * 0.46, 0.008, 1, 2.4));
    for (const [pi, pzOff] of [[1, 0.09], [2, 0.25]]) {
        const plank = markNamedPart(makeMesh(`walkway_plank_${pi}`, plankGeo, matWood));
        plank.position.set(0, L.walkwayY + 0.024, -(L.wallD * 0.5 + pzOff));
        animGroup.add(plank);
    }
    plankGeo.dispose();

    const boltGeo = makeRoundedBox(0.032, 0.024, 0.032, 0.006, 1, 2.4);
    for (const [bi, bx, bz] of [
        [1, -0.66, -(L.wallD * 0.5 + 0.09)],
        [2, 0.66, -(L.wallD * 0.5 + 0.09)],
        [3, -0.66, -(L.wallD * 0.5 + 0.25)],
        [4, 0.66, -(L.wallD * 0.5 + 0.25)]
    ]) {
        const bolt = makeMesh(`walkway_bolt_${bi}`, boltGeo, matIron);
        bolt.position.set(bx, L.walkwayY + 0.052, bz);
        animGroup.add(bolt);
    }
    boltGeo.dispose();

    // 6. Top Battlement Structure (3 Distinct Silhouettes, Strictly |x| <= 0.994m)
    const parapetBaseY = L.corniceTopY;
    if (topTrimStyle === 'crenellated') {
        const merlonH = L.battlementH - 0.07;
        const merlonGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.46, merlonH, 0.22, 0.012, 1, 2.6));
        const merlonCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.51, 0.072, 0.26, 0.012, { segments: 1, smoothness: 2.6, taper: 0.86 }));
        for (const [mi, mx] of [[1, -0.66], [2, 0.0], [3, 0.66]]) {
            const merlon = markNamedPart(makeMesh(`battlement_merlon_${mi}`, merlonGeo, matStone));
            merlon.position.set(mx, parapetBaseY + merlonH * 0.5, L.wallD * 0.5 - 0.09);
            animGroup.add(merlon);

            const mCap = makeMesh(`battlement_merlon_cap_${mi}`, merlonCapGeo, matTrim);
            mCap.position.set(mx, parapetBaseY + merlonH + 0.034, L.wallD * 0.5 - 0.09);
            animGroup.add(mCap);
        }
        merlonGeo.dispose();
        merlonCapGeo.dispose();

        const crenelSill = makeMesh(
            'battlement_crenel_sill',
            makeRoundedBox(L.wallW - 0.012, 0.075, 0.18, 0.010, 1, 2.5),
            matTrim
        );
        crenelSill.position.set(0, parapetBaseY + 0.036, L.wallD * 0.5 - 0.09);
        animGroup.add(crenelSill);

        const rearCurb = makeMesh(
            'battlement_rear_curb',
            makeRoundedBox(L.wallW - 0.012, 0.14, 0.12, 0.010, 1, 2.5),
            matTrim
        );
        rearCurb.position.set(0, parapetBaseY + 0.068, -(L.wallD * 0.5 - 0.06));
        animGroup.add(rearCurb);
    } else if (topTrimStyle === 'machicolated') {
        const stoneCorbelPts = [
            [0.0, 0.0],
            [0.14, 0.0],
            [0.14, -0.08],
            [0.09, -0.14],
            [0.09, -0.22],
            [0.0, -0.28]
        ];
        const stoneCorbelGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(stoneCorbelPts, 0.14, 0.008, { axis: 'x', cornerRadius: 0.008 }));
        for (const [ci, cx] of [[1, -0.74], [2, -0.25], [3, 0.25], [4, 0.74]]) {
            const corbel = makeMesh(`machicolation_corbel_${ci}`, stoneCorbelGeo, matTrim);
            corbel.position.set(cx, L.shaftTopY + 0.02, L.wallD * 0.5 - 0.01);
            animGroup.add(corbel);
        }
        stoneCorbelGeo.dispose();

        const hoardingBase = markNamedPart(makeMesh(
            'machicolation_parapet',
            makeRoundedBox(L.wallW - 0.012, 0.16, 0.26, 0.012, 1, 2.5),
            matStone
        ));
        hoardingBase.position.set(0, parapetBaseY + 0.078, L.wallD * 0.5 + 0.02);
        animGroup.add(hoardingBase);

        const wideMerlonH = L.battlementH - 0.22;
        const wideMerlonGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.72, wideMerlonH, 0.24, 0.012, 1, 2.6));
        const wideCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.76, 0.072, 0.28, 0.012, { segments: 1, smoothness: 2.6, taper: 0.88 }));
        for (const [mi, mx] of [[1, -0.50], [2, 0.50]]) {
            const merlon = markNamedPart(makeMesh(`machicolation_merlon_${mi}`, wideMerlonGeo, matStone));
            merlon.position.set(mx, parapetBaseY + 0.155 + wideMerlonH * 0.5, L.wallD * 0.5 + 0.02);
            animGroup.add(merlon);

            const cap = makeMesh(`machicolation_cap_${mi}`, wideCapGeo, matTrim);
            cap.position.set(mx, parapetBaseY + 0.155 + wideMerlonH + 0.032, L.wallD * 0.5 + 0.02);
            animGroup.add(cap);
        }
        wideMerlonGeo.dispose();
        wideCapGeo.dispose();
    } else {
        const parapetWall = markNamedPart(makeMesh(
            'parapet_coping_wall',
            makeRoundedBox(L.wallW - 0.012, L.battlementH - 0.06, L.wallD - 0.04, 0.012, 1, 2.5),
            matStone
        ));
        parapetWall.position.set(0, parapetBaseY + (L.battlementH - 0.06) * 0.5, 0);
        animGroup.add(parapetWall);

        const copingCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.60, 0.068, L.wallD + 0.02, 0.012, { segments: 1, smoothness: 2.6, taper: 0.88 }));
        for (const [ci, cx] of [[1, -0.64], [2, 0.0], [3, 0.64]]) {
            const cap = makeMesh(`parapet_coping_cap_${ci}`, copingCapGeo, matTrim);
            cap.position.set(cx, parapetBaseY + L.battlementH - 0.034, 0);
            animGroup.add(cap);
        }
        copingCapGeo.dispose();

        const spoutGeo = makeLatheProfile([[0, 0], [0.036, 0], [0.036, 0.09], [0.026, 0.11], [0, 0.11]], 10);
        for (const [si, sx] of [[1, -0.42], [2, 0.42]]) {
            const spout = makeMesh(`parapet_drain_spout_${si}`, spoutGeo, matIron);
            spout.rotation.x = Math.PI * 0.5;
            spout.position.set(sx, L.shaftTopY + L.corniceH * 0.5, L.wallD * 0.5 + 0.03);
            animGroup.add(spout);
        }
        spoutGeo.dispose();
    }

    // 7. Tertiary Hero Fixtures: Twin Iron Sconces + Heraldic Shield & Asymmetric Pennant Banner
    if (hasWallFixture) {
        const sconceY = L.dadoH + Math.min(1.18, shaftH * 0.56);
        const cupGeo = makeLatheProfile([[0, 0], [0.028, 0.01], [0.058, 0.09], [0.064, 0.11], [0.046, 0.11], [0, 0.04]], 10);
        const torchShaftGeo = makeLatheProfile([[0, 0], [0.018, 0], [0.024, 0.24], [0, 0.24]], 8);
        const flameGeo = makeFaceted(new THREE.OctahedronGeometry(0.058, 0));

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const sx = sgn * L.pilasterX;
            const plateZ = L.wallD * 0.5 + 0.062;

            const backplate = makeMesh(`sconce_plate_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.088, 0.18, 0.022, 0.008, 1, 2.5)), matIron);
            backplate.position.set(sx, sconceY, plateZ);
            animGroup.add(backplate);

            makeStrutBetween(
                `sconce_arm_${tag}`,
                [sx, sconceY - 0.03, plateZ],
                [sx, sconceY + 0.04, plateZ + 0.12],
                [0.014, 0.012],
                matIron,
                { embed: 0.015, radialSeg: 8, parent: animGroup }
            );

            const torchShaft = makeMesh(`sconce_torch_shaft_${tag}`, torchShaftGeo, matWood);
            torchShaft.position.set(sx, sconceY - 0.09, plateZ + 0.12);
            torchShaft.rotation.x = 0.14;
            animGroup.add(torchShaft);

            const cup = markNamedPart(makeMesh(`sconce_cup_${tag}`, cupGeo, matIron));
            cup.position.set(sx, sconceY + 0.06, plateZ + 0.132);
            animGroup.add(cup);

            const flame = makeMesh(`sconce_flame_${tag}`, flameGeo, matFlame, false);
            flame.scale.set(0.82, 1.38, 0.82);
            flame.position.set(sx, sconceY + 0.21, plateZ + 0.136);
            animGroup.add(flame);
        }
        cupGeo.dispose();
        torchShaftGeo.dispose();
        flameGeo.dispose();

        // Heraldic Heater Shield mounted above the arrow slit (with procedural heraldry decal)
        const shieldPts = [
            [-0.14, 0.17],
            [0.14, 0.17],
            [0.14, -0.02],
            [0.09, -0.12],
            [0.0, -0.18],
            [-0.09, -0.12],
            [-0.14, -0.02]
        ];
        const shieldY = Math.min(L.shaftTopY - 0.22, L.slitCenterY + L.slitH * 0.5 + 0.28);
        const shieldMesh = markNamedPart(makeMesh(
            'wall_heraldic_shield',
            bakeConvexEdgeHighlight(makeBeveledExtrude(shieldPts, 0.036, 0.008, { axis: 'z', cornerRadius: 0.012 })),
            matIron
        ));
        shieldMesh.position.set(0, shieldY, L.wallD * 0.5 + 0.026);
        animGroup.add(shieldMesh);

        mountSurfaceDecal('wall_shield_crest_decal', shieldMesh, matShieldCrest, [0.22, 0.26], {
            face: '+z',
            shape: 'rect',
            surfaceOffset: 0.0045,
            conformToSurface: 'auto',
            clampToHost: true
        });

        // Asymmetric Hanging Medieval Cloth Pennant on Right-Side Upper Bay (Hero Asymmetry)
        const bannerX = 0.44;
        const bannerTopY = L.shaftTopY - 0.12;
        const bannerZ = L.wallD * 0.5 + 0.042;
        const rod = markNamedPart(makeMesh(
            'banner_crossbar',
            makeRoundedBox(0.32, 0.024, 0.024, 0.006, 1, 2.4),
            matBrass
        ));
        rod.position.set(bannerX, bannerTopY, bannerZ);
        animGroup.add(rod);

        const finialGeo = makeLatheProfile([[0, 0], [0.022, 0.016], [0.012, 0.044], [0, 0.056]], 8);
        for (const sgn of [-1, 1]) {
            const finial = makeMesh(`banner_finial_${sgn > 0 ? 'l' : 'r'}`, finialGeo, matBrass);
            finial.rotation.z = sgn > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
            finial.position.set(bannerX + sgn * 0.155, bannerTopY, bannerZ);
            animGroup.add(finial);
        }
        finialGeo.dispose();

        const pennantGeo = makeSubdividedSheet(0.24, 0.72, 0.012, {
            segX: 6,
            segY: 10,
            topWidthRatio: 1.0,
            bottomWidthRatio: 0.76,
            curveZ: 0.028,
            pleatAmp: 0.014,
            pleatCount: 2,
            centered: false
        });
        const pennant = markNamedPart(makeMesh('wall_heraldic_banner', pennantGeo, matCloth));
        pennant.position.set(bannerX, bannerTopY - 0.01, bannerZ + 0.004);
        pennant.receiveShadow = false;
        animGroup.add(pennant);
    }

    // 8. Modular Snap Sockets & Analytical Collider
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('wall_mount', animGroup, [0, L.dadoH + 1.0, L.wallD * 0.5 + 0.04], [0, 0, 0], { accepts: ['prop_small'] });
    addSocket('top_stack', animGroup, [0, L.wallH, 0], [0, 0, 0], { accepts: ['prop_small', 'modular_wall'] });
    addAutoCollider(animGroup, { name: 'col_castle_wall', type: 'box', parentNode: animGroup, layer: 'architecture' });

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