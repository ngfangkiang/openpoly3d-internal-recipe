// Asset: castle_rampart | Pack: dungeon_module | OpenPoly3D V1.0 Recipe
// Blueprint: 2.000m seamless castle rampart with 3-tier masonry, arrow-slit loophole, parapet walkway,
// selectable battlement styles (classic/machicolated/shield_parapet), skinned banner, and iron brazier.

export const meta = {
    id: 'castle_rampart',
    name: 'Castle Rampart',
    pack: 'dungeon_module',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'tiling_wall', 'fortification_parapet'],
    sceneTags: ['castle', 'rampart', 'wall', 'battlement', 'modular', 'medieval', 'fortress'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'limestone_keep', options: ['limestone_keep', 'obsidian_citadel', 'mossy_fortress'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wallHeight: { type: 'number', group: 'proportion', default: 3.0, min: 2.6, max: 3.4, step: 0.2 },
        battlementStyle: { type: 'select', group: 'structure', default: 'classic_merlons', options: ['classic_merlons', 'machicolated', 'shield_parapet'] },
        hasBannerAndBrazier: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Limestone Keep Rampart',
            values: { colorway: 'limestone_keep', accentColor: '', wallHeight: 3.0, battlementStyle: 'classic_merlons', hasBannerAndBrazier: true, nightMode: false }
        },
        compact_min: {
            label: 'Low Bare Wall',
            values: { colorway: 'limestone_keep', accentColor: '', wallHeight: 2.6, battlementStyle: 'classic_merlons', hasBannerAndBrazier: false, nightMode: false }
        },
        grand_max: {
            label: 'Citadel Machicolated Wall',
            values: { colorway: 'obsidian_citadel', accentColor: '', wallHeight: 3.4, battlementStyle: 'machicolated', hasBannerAndBrazier: true, nightMode: false }
        },
        night_or_state: {
            label: 'Night Watch Brazier',
            values: { colorway: 'obsidian_citadel', accentColor: '#FF9E2C', wallHeight: 3.0, battlementStyle: 'machicolated', hasBannerAndBrazier: true, nightMode: true }
        },
        alt_silhouette: {
            label: 'Mossy Shield Hoarding',
            values: { colorway: 'mossy_fortress', accentColor: '#3B8C5A', wallHeight: 3.2, battlementStyle: 'shield_parapet', hasBannerAndBrazier: false, nightMode: false }
        }
    },
    relatedAssets: ['castle_corner_tower', 'castle_gatehouse_arch', 'castle_rampart_stairs', 'medieval_banner_stand'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, rand, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeStrutBetween, bindAutoSkinByAxis,
        makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile,
        makeSubdividedSheet, makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, drawCivilizationMotif, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['limestone_keep', 'obsidian_citadel', 'mossy_fortress'], 'limestone_keep');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wallHeight = clamp(options.wallHeight, 2.6, 3.4, 3.0);
    const battlementStyle = pick(options.battlementStyle, ['classic_merlons', 'machicolated', 'shield_parapet'], 'classic_merlons');
    const hasBannerAndBrazier = options.hasBannerAndBrazier !== undefined ? Boolean(options.hasBannerAndBrazier) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, wallHeight, battlementStyle, hasBannerAndBrazier, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        limestone_keep: { stone: '#8A8E96', trim: '#666B74', wood: '#7D5432', iron: '#383E47', brass: '#D4A24C', cloth: '#B83344', flame: '#FF9E2C' },
        obsidian_citadel: { stone: '#545B66', trim: '#3B414B', wood: '#583A24', iron: '#2C313A', brass: '#C9963E', cloth: '#2B5EA8', flame: '#FF8A1E' },
        mossy_fortress: { stone: '#6E7A70', trim: '#515D53', wood: '#6A492C', iron: '#353B42', brass: '#C8A050', cloth: '#347A4E', flame: '#F5A623' }
    };
    const pal = PALETTES[colorway] || PALETTES.limestone_keep;
    const clothHex = resolveHex(accentColor, pal.cloth);
    const flameHex = resolveHex(accentColor, pal.flame);

    const isMachicolated = battlementStyle === 'machicolated';
    const isShieldParapet = battlementStyle === 'shield_parapet';
    const parapetH = isMachicolated ? 1.04 : 0.92;
    const deckY = wallHeight - parapetH;
    const plinthH = 0.50;
    const courseH = 0.16;
    const deckThick = 0.08;
    const breastH = 0.36;
    const merlonH = isMachicolated ? 0.58 : 0.46;

    const L = strictLayout({
        wallW: 2.0,
        wallH: wallHeight,
        wallD: 0.72,
        plinthH,
        plinthD: 0.84,
        courseH,
        deckY,
        deckThick,
        mainBodyH: deckY - plinthH - courseH,
        parapetD: 0.26,
        parapetZ: isMachicolated ? 0.29 : 0.24,
        breastH,
        breastBaseY: deckY + deckThick,
        merlonH,
        merlonW: 0.56,
        merlonX: 0.52,
        sm: roleProfile.smoothness || 2.5
    });

    const matStone = makeMat('mat_rampart_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.89, metalness: 0.02, microKind: 'stone', aoYRange: [0, L.wallH]
    });
    const matTrim = makeMat('mat_rampart_trim', 'stone_mineral', {
        color: pal.trim, roughness: 0.84, metalness: 0.04, microKind: 'stone', aoYRange: [0, L.wallH]
    });
    const matWood = makeMat('mat_rampart_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.74, metalness: 0.02, microKind: 'wood'
    });
    const matCloth = makeMat('mat_rampart_cloth', 'cloth_accent', {
        color: clothHex, roughness: 0.78, metalness: 0.02, microKind: 'cloth_fold', side: THREE.DoubleSide
    });
    const matIron = makeMat('mat_rampart_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88, microKind: 'metal'
    });
    const matBrass = makeMat('mat_rampart_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matFlame = makeMat('mat_rampart_flame', 'emissive_core', {
        color: flameHex, roughness: 0.14, metalness: 0.04,
        emissive: flameHex, emissiveIntensity: nightMode ? 1.6 : 0.35,
        dayEmissive: flameHex, dayEmissiveIntensity: 0.35,
        nightEmissive: flameHex, nightEmissiveIntensity: 1.6, nightUseAccent: true
    });
    const matSlit = makeMat('mat_rampart_slit', 'emissive_core', {
        color: '#1C2026', roughness: 0.82, metalness: 0.02,
        emissive: nightMode ? flameHex : '#000000', emissiveIntensity: nightMode ? 1.35 : 0.0,
        dayEmissive: '#000000', dayEmissiveIntensity: 0.0,
        nightEmissive: flameHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });

    const matHeraldryDecal = makeCanvasDecal('mat_heraldry_decal', (ctx, w, h) => {
        drawCivilizationMotif(ctx, w, h, 'medieval_heraldry', {
            bgColor: clothHex, primaryColor: pal.brass, accentColor: '#FFF6E5'
        });
    }, { size: 256, roughness: 0.58, metalness: 0.12 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.limestone_keep;
        const cHex = rHex(applied.accentColor, p.cloth);
        const fHex = rHex(applied.accentColor, p.flame);
        if (matByName.mat_rampart_stone) matByName.mat_rampart_stone.color.set(p.stone);
        if (matByName.mat_rampart_trim) matByName.mat_rampart_trim.color.set(p.trim);
        if (matByName.mat_rampart_wood) matByName.mat_rampart_wood.color.set(p.wood);
        if (matByName.mat_rampart_iron) matByName.mat_rampart_iron.color.set(p.iron);
        if (matByName.mat_rampart_brass) matByName.mat_rampart_brass.color.set(p.brass);
        if (matByName.mat_rampart_cloth) matByName.mat_rampart_cloth.color.set(cHex);
        if (matByName.mat_rampart_flame) {
            matByName.mat_rampart_flame.color.set(fHex);
            setDayEmissive(matByName.mat_rampart_flame, fHex, 0.35);
            setNightEmissive(matByName.mat_rampart_flame, fHex, 1.6);
        }
        if (matByName.mat_rampart_slit) {
            setDayEmissive(matByName.mat_rampart_slit, '#000000', 0.0);
            setNightEmissive(matByName.mat_rampart_slit, fHex, 1.35);
        }
    });

    // ---- 1. Primary 2.000m Grid-Locked Structural Tiers (Flat X Mating Faces) ----
    const plinth = markNamedPart(makeMesh(
        'rampart_plinth_base',
        makeRoundedBox(L.wallW, L.plinthH, L.plinthD, 0.014, { segments: 1, smoothness: L.sm, flatAxes: ['x'] }),
        matTrim
    ));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const ledgeGeo = makeBeveledExtrude([[0, 0], [0.06, 0], [0.01, 0.06], [0, 0.06]], 1.98, 0.008, { axis: 'x', cornerRadius: 0.006 });
    const ledgeF = makeMesh('rampart_plinth_ledge_f', ledgeGeo, matTrim);
    ledgeF.position.set(0, L.plinthH, L.wallD * 0.5);
    const ledgeB = makeMesh('rampart_plinth_ledge_b', ledgeGeo, matTrim);
    ledgeB.rotation.y = Math.PI;
    ledgeB.position.set(0, L.plinthH, -L.wallD * 0.5);
    animGroup.add(ledgeF, ledgeB);
    ledgeGeo.dispose();

    const mainBody = markNamedPart(makeMesh(
        'rampart_main_body',
        makeRoundedBox(L.wallW, L.mainBodyH, L.wallD, 0.012, { segments: 1, smoothness: L.sm, flatAxes: ['x'] }),
        matStone
    ));
    mainBody.position.set(0, L.plinthH + L.mainBodyH * 0.5, 0);
    animGroup.add(mainBody);

    const courseD = isMachicolated ? L.wallD + 0.20 : L.wallD + 0.12;
    const courseZ = isMachicolated ? 0.04 : 0.0;
    const stringCourse = markNamedPart(makeMesh(
        'rampart_string_course',
        makeRoundedBox(L.wallW, L.courseH, courseD, 0.014, { segments: 1, smoothness: L.sm, flatAxes: ['x'] }),
        matTrim
    ));
    stringCourse.position.set(0, L.deckY - L.courseH * 0.5, courseZ);
    animGroup.add(stringCourse);

    const walkwayDeck = markNamedPart(makeMesh(
        'rampart_walkway_deck',
        makeRoundedBox(L.wallW, L.deckThick, L.wallD + 0.04, 0.010, { segments: 1, smoothness: L.sm, flatAxes: ['x'] }),
        matStone
    ));
    walkwayDeck.position.set(0, L.deckY + L.deckThick * 0.5, 0);
    animGroup.add(walkwayDeck);

    const breastwork = markNamedPart(makeMesh(
        'rampart_parapet_breastwork',
        makeRoundedBox(L.wallW, L.breastH, L.parapetD, 0.012, { segments: 1, smoothness: L.sm, flatAxes: ['x'] }),
        matStone
    ));
    breastwork.position.set(0, L.breastBaseY + L.breastH * 0.5, L.parapetZ);
    animGroup.add(breastwork);

    const rearCurb = markNamedPart(makeMesh(
        'rampart_rear_curb',
        makeRoundedBox(L.wallW, 0.14, 0.11, 0.010, { segments: 1, smoothness: L.sm, flatAxes: ['x'] }),
        matTrim
    ));
    rearCurb.position.set(0, L.breastBaseY + 0.07, -L.wallD * 0.5 + 0.055);
    animGroup.add(rearCurb);

    // ---- 2. Battlement Merlons, Capstones & Arrow Slits (Strictly Inset Inside |x| <= 0.90) ----
    const merlonBaseY = L.breastBaseY + L.breastH;
    const merlonGeo = makeRoundedBox(L.merlonW, L.merlonH, L.parapetD + 0.02, 0.014, 2, L.sm);
    const capGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.merlonW + 0.06, 0.085, L.parapetD + 0.08, 0.014, 2, L.sm));
    const slitGeo = makeRoundedBox(0.055, L.merlonH * 0.52, 0.024, 0.006, 1, 2.4);

    for (const sgn of [-1, 1]) {
        const tag = sgn < 0 ? 'r' : 'l';
        const mx = sgn * L.merlonX;
        const merlon = markNamedPart(makeMesh(`rampart_merlon_${tag}`, merlonGeo, matStone));
        merlon.position.set(mx, merlonBaseY + L.merlonH * 0.5, L.parapetZ);
        animGroup.add(merlon);

        const cap = markNamedPart(makeMesh(`rampart_merlon_cap_${tag}`, capGeo, matTrim));
        cap.position.set(mx, merlonBaseY + L.merlonH + 0.0425, L.parapetZ);
        animGroup.add(cap);

        const slit = makeMesh(`merlon_slit_${tag}`, slitGeo, matSlit);
        slit.position.set(mx, merlonBaseY + L.merlonH * 0.52, L.parapetZ + L.parapetD * 0.5 + 0.012);
        animGroup.add(slit);
    }
    merlonGeo.dispose();
    capGeo.dispose();
    slitGeo.dispose();

    // ---- 3. Structure Variant Details (battlementStyle) ----
    if (battlementStyle === 'classic_merlons') {
        const corbelGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
            [[0, 0], [0.11, 0], [0.11, 0.14], [0.05, 0.24], [0, 0.24]],
            0.14, 0.008, { axis: 'x', cornerRadius: 0.008 }
        ));
        for (const [ci, cx] of [-0.66, 0, 0.66].entries()) {
            const corbel = makeMesh(`classic_corbel_${ci + 1}`, corbelGeo, matTrim);
            corbel.rotation.x = Math.PI;
            corbel.position.set(cx, L.deckY - L.courseH, L.wallD * 0.5 - 0.01);
            animGroup.add(corbel);
        }
        corbelGeo.dispose();

        const ringGeo = new THREE.TorusGeometry(0.048, 0.011, 6, 12);
        for (const sgn of [-1, 1]) {
            const tag = sgn < 0 ? 'r' : 'l';
            const ring = makeMesh(`classic_tie_ring_${tag}`, ringGeo, matIron);
            ring.position.set(sgn * 0.52, L.breastBaseY + L.breastH * 0.5, L.parapetZ + L.parapetD * 0.5 + 0.018);
            animGroup.add(ring);
        }
        ringGeo.dispose();
    } else if (battlementStyle === 'machicolated') {
        const machCorbelGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
            [[0, 0], [0.18, 0], [0.18, 0.10], [0.12, 0.14], [0.12, 0.24], [0.06, 0.28], [0.06, 0.36], [0, 0.36]],
            0.13, 0.008, { axis: 'x', cornerRadius: 0.008 }
        ));
        for (const [mi, mx] of [-0.78, -0.39, 0, 0.39, 0.78].entries()) {
            const mc = makeMesh(`machicolation_corbel_${mi + 1}`, machCorbelGeo, matTrim);
            mc.rotation.x = Math.PI;
            mc.position.set(mx, L.deckY - L.courseH, L.wallD * 0.5 - 0.01);
            animGroup.add(mc);
        }
        machCorbelGeo.dispose();

        const finialGeo = makeLatheProfile([[0, 0], [0.055, 0], [0.062, 0.04], [0.036, 0.11], [0.048, 0.15], [0.016, 0.22], [0, 0.24]], 10);
        for (const sgn of [-1, 1]) {
            const tag = sgn < 0 ? 'r' : 'l';
            const finial = markNamedPart(makeMesh(`merlon_finial_${tag}`, finialGeo, matTrim));
            finial.position.set(sgn * L.merlonX, merlonBaseY + L.merlonH + 0.08, L.parapetZ);
            animGroup.add(finial);
        }
        finialGeo.dispose();
    } else if (battlementStyle === 'shield_parapet') {
        const beamGeo = makeRoundedBox(0.11, 0.11, 0.42, 0.010, 1, 2.4);
        for (const [bi, bx] of [-0.72, 0, 0.72].entries()) {
            const beam = makeMesh(`hoarding_beam_${bi + 1}`, beamGeo, matWood);
            beam.position.set(bx, L.deckY - L.courseH - 0.10, L.wallD * 0.5 + 0.08);
            animGroup.add(beam);
        }
        beamGeo.dispose();

        const paviseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.42, 0.54, 0.048, 0.012, 2, 2.4));
        const bossGeo = makeLatheProfile([[0, 0], [0.055, 0], [0.045, 0.025], [0, 0.038]], 10);
        const shieldPositions = [-0.76, 0, 0.76];
        for (const [si, sx] of shieldPositions.entries()) {
            const pavise = markNamedPart(makeMesh(`parapet_pavise_${si + 1}`, paviseGeo, matWood));
            pavise.position.set(sx, merlonBaseY + 0.24, L.parapetZ + L.parapetD * 0.5 + 0.06);
            pavise.rotation.x = -0.14;
            animGroup.add(pavise);

            const boss = makeMesh(`pavise_boss_${si + 1}`, bossGeo, matIron);
            boss.rotation.x = Math.PI * 0.5 - 0.14;
            boss.position.set(sx, merlonBaseY + 0.24, L.parapetZ + L.parapetD * 0.5 + 0.086);
            animGroup.add(boss);
        }
        paviseGeo.dispose();
        bossGeo.dispose();

        const duckGeo = makeRoundedBox(1.94, 0.032, 0.14, 0.006, 1, 2.4);
        for (const [di, dz] of [-0.18, -0.02].entries()) {
            const plank = makeMesh(`walkway_duckboard_${di + 1}`, duckGeo, matWood);
            plank.position.set(0, L.breastBaseY + 0.016, dz);
            animGroup.add(plank);
        }
        duckGeo.dispose();
    }

    // ---- 4. Front Loophole Alcove, Heraldic Shield & Rear Parapet Architecture ----
    const loopholeY = L.plinthH + L.mainBodyH * 0.52;
    const loopholeFrame = markNamedPart(makeMesh(
        'rampart_loophole_frame',
        makeRecessedPanel(0.36, 0.92, 0.10, 0.075, 0.065, 0.010, { upAxis: '+z' }),
        matTrim
    ));
    loopholeFrame.position.set(0, loopholeY, L.wallD * 0.5 + 0.042);
    animGroup.add(loopholeFrame);

    const loopholeCore = makeMesh('rampart_loophole_core', makeRoundedBox(0.065, 0.64, 0.022, 0.005, 1, 2.4), matSlit);
    loopholeCore.position.set(0, loopholeY, L.wallD * 0.5 + 0.038);
    animGroup.add(loopholeCore);

    const shieldPts = [[-0.14, 0.16], [0.14, 0.16], [0.14, -0.02], [0.08, -0.12], [0, -0.18], [-0.08, -0.12], [-0.14, -0.02]];
    const crestShield = markNamedPart(makeMesh(
        'rampart_crest_shield',
        bakeConvexEdgeHighlight(makeBeveledExtrude(shieldPts, 0.042, 0.008, { axis: 'z', cornerRadius: 0.010 })),
        matIron
    ));
    crestShield.position.set(0, L.breastBaseY + L.breastH * 0.52, L.parapetZ + L.parapetD * 0.5 + 0.020);
    animGroup.add(crestShield);
    mountSurfaceDecal('rampart_crest_decal', crestShield, matHeraldryDecal, [0.22, 0.25], {
        face: '+z', shape: 'rect', surfaceOffset: 0.005, conformToSurface: 'auto'
    });

    const rearNiche = markNamedPart(makeMesh(
        'rampart_rear_niche',
        makeRecessedPanel(0.84, Math.min(1.16, L.mainBodyH - 0.16), 0.12, 0.09, 0.075, 0.012, { upAxis: '-z' }),
        matTrim
    ));
    rearNiche.position.set(0, L.plinthH + L.mainBodyH * 0.48, -L.wallD * 0.5 - 0.048);
    animGroup.add(rearNiche);

    const buttressGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24, L.mainBodyH + 0.08, 0.18, 0.014, 1, L.sm, 0.86));
    for (const sgn of [-1, 1]) {
        const tag = sgn < 0 ? 'r' : 'l';
        const buttress = markNamedPart(makeMesh(`rampart_rear_buttress_${tag}`, buttressGeo, matTrim));
        buttress.position.set(sgn * 0.72, L.plinthH + (L.mainBodyH + 0.08) * 0.5, -L.wallD * 0.5 - 0.06);
        animGroup.add(buttress);
    }
    buttressGeo.dispose();

    // ---- 5. Top-Down Flagstones & Deterministic Ashlar Relief (Anti-Tiling Rhythm) ----
    const flagGeo = makeRoundedBox(0.42, 0.022, 0.34, 0.006, 1, 2.4);
    for (const [fi, fx] of [-0.72, -0.24, 0.24, 0.72].entries()) {
        const flag = makeMesh(`walkway_flagstone_${fi + 1}`, flagGeo, matTrim);
        flag.position.set(fx, L.breastBaseY + 0.011, -0.10 + (fi % 2) * 0.03);
        animGroup.add(flag);
    }
    flagGeo.dispose();

    const ashlarSpecs = [
        [-0.72, L.plinthH + 0.34, L.wallD * 0.5 + 0.010, 0.28, 0.15],
        [0.68, L.plinthH + 0.78, L.wallD * 0.5 + 0.010, 0.26, 0.14],
        [-0.58, L.plinthH + 1.12, L.wallD * 0.5 + 0.010, 0.24, 0.13],
        [0.74, L.plinthH + 0.30, L.wallD * 0.5 + 0.010, 0.22, 0.14],
        [-0.44, L.plinthH + 0.24, -L.wallD * 0.5 - 0.010, 0.24, 0.13],
        [0.42, L.plinthH + 1.04, -L.wallD * 0.5 - 0.010, 0.26, 0.14]
    ];
    for (let i = 0; i < ashlarSpecs.length; i++) {
        const [ax, ay, az, aw, ah] = ashlarSpecs[i];
        const block = makeMesh(`rampart_ashlar_${i + 1}`, makeRoundedBox(aw, ah, 0.024, 0.007, 1, 2.4), matTrim);
        block.position.set(ax, ay, az);
        block.rotation.z = (rand() - 0.5) * 0.04;
        animGroup.add(block);
    }

    // ---- 6. Asymmetric Hero Accents: Iron Wall Brazier (Left) + Skinned Banner (Right) ----
    if (hasBannerAndBrazier) {
        const brX = -0.58;
        const brY = loopholeY + 0.16;
        const brZ = L.wallD * 0.5;

        const backplate = markNamedPart(makeMesh('brazier_wall_plate', makeRoundedBox(0.11, 0.26, 0.032, 0.008, 1, 2.6), matIron));
        backplate.position.set(brX, brY, brZ + 0.010);
        animGroup.add(backplate);

        makeStrutBetween('brazier_arm_strut', [brX, brY - 0.08, brZ + 0.01], [brX, brY + 0.05, brZ + 0.19], [0.016, 0.013], matIron, { embed: 0.015, parent: animGroup });

        const bowlGeo = makeLatheProfile([
            [0, 0], [0.045, 0.01], [0.095, 0.09], [0.112, 0.13], [0.092, 0.13], [0.072, 0.07], [0, 0.055]
        ], 12);
        const bowl = markNamedPart(makeMesh('brazier_fire_bowl', bowlGeo, matIron));
        bowl.position.set(brX, brY + 0.03, brZ + 0.19);
        animGroup.add(bowl);
        bowlGeo.dispose();

        const flameCore = markNamedPart(makeMesh('brazier_flame_core', makeFaceted(new THREE.OctahedronGeometry(0.068, 0)), matFlame, false));
        flameCore.scale.set(0.95, 1.35, 0.95);
        flameCore.position.set(brX, brY + 0.19, brZ + 0.19);
        animGroup.add(flameCore);

        const bnX = 0.58;
        const bnTopY = L.deckY - L.courseH - 0.10;
        const bnZ = L.wallD * 0.5 + 0.10;

        for (const sgn of [-1, 1]) {
            makeStrutBetween(`banner_bracket_${sgn < 0 ? 'r' : 'l'}`,
                [bnX + sgn * 0.18, bnTopY, L.wallD * 0.5 - 0.01],
                [bnX + sgn * 0.18, bnTopY, bnZ],
                0.012, matIron, { embed: 0.012, parent: animGroup }
            );
        }

        const rodMesh = makeMesh('banner_crossbar', makeRoundedBox(0.50, 0.026, 0.026, 0.008, 1, 2.6), matIron);
        rodMesh.position.set(bnX, bnTopY, bnZ);
        animGroup.add(rodMesh);

        const finialTipGeo = makeLatheProfile([[0, 0], [0.020, 0.01], [0.024, 0.03], [0.008, 0.065], [0, 0.075]], 8);
        for (const sgn of [-1, 1]) {
            const tip = makeMesh(`banner_finial_${sgn < 0 ? 'r' : 'l'}`, finialTipGeo, matBrass);
            tip.rotation.z = sgn > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
            tip.position.set(bnX + sgn * 0.25, bnTopY, bnZ);
            animGroup.add(tip);
        }
        finialTipGeo.dispose();

        const bannerH = Math.min(1.08, L.mainBodyH - 0.24);
        const bannerGeo = makeSubdividedSheet(0.36, bannerH, 0.014, {
            segX: 4, segY: 8, topWidthRatio: 1.0, bottomWidthRatio: 0.78,
            curveZ: 0.028, pleatAmp: 0.012, pleatCount: 2, centered: false
        });
        const flagRig = bindAutoSkinByAxis('rampart_heraldic_banner', bannerGeo, matCloth, {
            boneCount: 3, bonePrefix: 'flag', axis: 'y', invert: true, pinRoot: true, parent: animGroup
        });
        flagRig.group.position.set(bnX, bnTopY - 0.01, bnZ + 0.012);
        flagRig.mesh.receiveShadow = false;
        markNamedPart(flagRig.mesh);
        bannerGeo.dispose();
    }

    // ---- 7. Standard Sockets & Analytical Colliders ----
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('wall_mount', animGroup, [0, loopholeY, L.wallD * 0.5 + 0.04], [0, 0, 0], { accepts: ['prop_small'] });
    addSocket('top_stack', animGroup, [0, L.breastBaseY, -0.06], [0, 0, 0], { accepts: ['prop_small', 'character_rider'] });

    addCollider({
        name: 'col_rampart_wall', type: 'box', parentNode: animGroup,
        center: [0, (L.deckY + L.deckThick) * 0.5, 0],
        halfExtents: [1.0, (L.deckY + L.deckThick) * 0.5, L.plinthD * 0.5],
        layer: 'architecture'
    });
    addCollider({
        name: 'col_rampart_parapet', type: 'box', parentNode: animGroup,
        center: [0, L.breastBaseY + (L.breastH + L.merlonH) * 0.5, L.parapetZ],
        halfExtents: [1.0, (L.breastH + L.merlonH) * 0.5, L.parapetD * 0.5 + 0.03],
        layer: 'architecture'
    });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}