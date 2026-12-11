// Asset: modular_stone_wall_straight | Pack: dungeon_module | OpenPoly3D V1.0 Recipe
// 2.0m grid-locked modular straight stone wall with 3-tier dado-shaft-cornice architecture, recessed alcoves, and optional crenellations/corbels/sconces.
// Archetype: modular_2m_kit | Rig: static_diorama | Alignment: locked

export const meta = {
    id: 'modular_stone_wall_straight',
    name: 'Modular Stone Wall Straight',
    pack: 'dungeon_module',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'tiling_wall', 'wall_mount_surface'],
    sceneTags: ['dungeon', 'stone', 'wall', 'straight', 'modular', 'medieval', 'fantasy'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'castle_granite', options: ['castle_granite', 'sandstone_keep', 'mossy_crypt'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wallHeight: { type: 'number', group: 'proportion', default: 3.0, min: 2.6, max: 3.4, step: 0.2 },
        topTrimStyle: { type: 'select', group: 'structure', default: 'crenellated', options: ['flat_cornice', 'crenellated', 'corbel_parapet'] },
        hasSconceAndBanner: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Crenellated Keep Wall', values: { colorway: 'castle_granite', accentColor: '', wallHeight: 3.0, topTrimStyle: 'crenellated', hasSconceAndBanner: true, nightMode: false } },
        compact_min: { label: 'Low Bare Stone Wall', values: { colorway: 'castle_granite', accentColor: '', wallHeight: 2.6, topTrimStyle: 'flat_cornice', hasSconceAndBanner: false, nightMode: false } },
        grand_max: { label: 'Tall Corbel Parapet', values: { colorway: 'sandstone_keep', accentColor: '', wallHeight: 3.4, topTrimStyle: 'corbel_parapet', hasSconceAndBanner: true, nightMode: false } },
        night_or_state: { label: 'Torchlit Night Rampart', values: { colorway: 'castle_granite', accentColor: '#FF9E2C', wallHeight: 3.0, topTrimStyle: 'corbel_parapet', hasSconceAndBanner: true, nightMode: true } },
        alt_silhouette: { label: 'Mossy Crypt Battlement', values: { colorway: 'mossy_crypt', accentColor: '#3FB950', wallHeight: 3.2, topTrimStyle: 'crenellated', hasSconceAndBanner: false, nightMode: false } }
    },
    relatedAssets: ['modular_stone_wall_corner', 'modular_stone_wall_arch', 'modular_stone_pillar_2m', 'modular_stone_floor_tile'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeStrutBetween,
        makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile, makeFaceted,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['castle_granite', 'sandstone_keep', 'mossy_crypt'], 'castle_granite');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wallHeight = clamp(options.wallHeight, 2.6, 3.4, 3.0);
    const topTrimStyle = pick(options.topTrimStyle, ['flat_cornice', 'crenellated', 'corbel_parapet'], 'crenellated');
    const hasSconceAndBanner = options.hasSconceAndBanner !== undefined ? Boolean(options.hasSconceAndBanner) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, wallHeight, topTrimStyle, hasSconceAndBanner, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        castle_granite: { stone: '#767F8C', trim: '#565E6B', dark: '#424854', wood: '#6E4726', iron: '#343A44', brass: '#C99A48', flame: '#FF9E2C', crestBg: '#3D4450' },
        sandstone_keep: { stone: '#C5AA80', trim: '#9A805B', dark: '#766144', wood: '#7A502C', iron: '#3A3E46', brass: '#D4A24C', flame: '#FF9E2C', crestBg: '#6B553A' },
        mossy_crypt: { stone: '#637368', trim: '#49574E', dark: '#37423B', wood: '#4F3A28', iron: '#2E343B', brass: '#A98A48', flame: '#3FB950', crestBg: '#344038' }
    };
    const pal = PALETTES[colorway] || PALETTES.castle_granite;
    const flameHex = resolveHex(accentColor, pal.flame);

    const dadoH = 0.44;
    const dadoCapH = 0.06;
    const copingH = 0.036;
    const corniceH = 0.19;
    const dadoTopY = dadoH + dadoCapH;
    const corniceBotY = wallHeight - corniceH - copingH;
    const shaftH = corniceBotY - dadoTopY;

    const L = strictLayout({
        wallW: 2.0,
        wallH: wallHeight,
        wallD: 0.34,
        dadoH,
        dadoCapH,
        dadoTopY,
        dadoD: 0.42,
        dadoCapD: 0.38,
        corniceH,
        copingH,
        corniceD: 0.42,
        corniceBotY,
        shaftH,
        pilasterX: 0.78,
        pilasterW: 0.18,
        pilasterD: 0.40,
        alcoveW: 1.06,
        alcoveH: Math.min(1.52, shaftH - 0.34),
        alcoveD: 0.072,
        alcoveRecess: 0.042,
        alcoveCenterY: dadoTopY + shaftH * 0.50,
        rMedallion: 0.21,
        smoothness: roleProfile.smoothness || 2.5
    });

    const matStone = makeMat('mat_mod_stone', 'stone_mineral', {
        color: pal.stone,
        roughness: 0.88,
        metalness: 0.02,
        aoYRange: [0, L.wallH]
    });
    const matTrim = makeMat('mat_mod_trim', 'stone_mineral', {
        color: pal.trim,
        roughness: 0.84,
        metalness: 0.04,
        aoYRange: [0, L.wallH]
    });
    const matDark = makeMat('mat_mod_dark', 'stone_mineral', {
        color: pal.dark,
        roughness: 0.90,
        metalness: 0.02,
        aoYRange: [0, L.wallH]
    });
    const matWood = makeMat('mat_mod_wood', 'wood_natural', {
        color: pal.wood,
        roughness: 0.74,
        metalness: 0.02
    });
    const matIron = makeMat('mat_mod_iron', 'metal_hardware', {
        color: pal.iron,
        roughness: 0.30,
        metalness: 0.56,
        hdrMetalness: 0.88
    });
    const matBrass = makeMat('mat_mod_brass', 'metal_hardware', {
        color: pal.brass,
        roughness: 0.26,
        metalness: 0.58,
        hdrMetalness: 0.90
    });
    const matFlame = makeMat('mat_mod_flame', 'emissive_core', {
        color: flameHex,
        roughness: 0.12,
        metalness: 0.05,
        emissive: flameHex,
        emissiveIntensity: nightMode ? 1.55 : 0.32,
        dayEmissive: flameHex,
        dayEmissiveIntensity: 0.32,
        nightEmissive: flameHex,
        nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    const matCrestDecal = makeCanvasDecal('mat_wall_crest_decal', (ctx, w, h) => {
        drawCivilizationMotif(ctx, w, h, 'medieval_heraldry', {
            bgColor: pal.crestBg,
            primaryColor: pal.brass,
            accentColor: pal.stone,
            transparentBg: false
        });
    }, {
        size: 512,
        roughness: 0.72,
        metalness: 0.12,
        clipCircle: true,
        transparent: true,
        alphaTest: 0.25
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.castle_granite;
        const f = rHex(applied.accentColor, p.flame);
        if (matByName.mat_mod_stone) matByName.mat_mod_stone.color.set(p.stone);
        if (matByName.mat_mod_trim) matByName.mat_mod_trim.color.set(p.trim);
        if (matByName.mat_mod_dark) matByName.mat_mod_dark.color.set(p.dark);
        if (matByName.mat_mod_wood) matByName.mat_mod_wood.color.set(p.wood);
        if (matByName.mat_mod_brass) matByName.mat_mod_brass.color.set(p.brass);
        if (matByName.mat_mod_flame) {
            matByName.mat_mod_flame.color.set(f);
            setDayEmissive(matByName.mat_mod_flame, f, 0.32);
            setNightEmissive(matByName.mat_mod_flame, f, 1.55);
        }
    });

    // --- 1. Primary 3-Tier Seamless 2.000m Wall Structure (flatAxes: ['x'] at x = ±1.000m) ---
    const dadoBase = markNamedPart(makeMesh(
        'wall_dado_base',
        makeRoundedBox(L.wallW, L.dadoH, L.dadoD, 0.012, { segments: 1, smoothness: L.smoothness, flatAxes: ['x'] }),
        matDark
    ));
    dadoBase.position.set(0, L.dadoH * 0.5, 0);
    animGroup.add(dadoBase);

    const dadoLedge = markNamedPart(makeMesh(
        'wall_dado_ledge',
        makeRoundedBox(L.wallW, L.dadoCapH, L.dadoCapD, 0.010, { segments: 1, smoothness: L.smoothness, flatAxes: ['x'] }),
        matTrim
    ));
    dadoLedge.position.set(0, L.dadoH + L.dadoCapH * 0.5, 0);
    animGroup.add(dadoLedge);

    const wallShaft = markNamedPart(makeMesh(
        'wall_shaft_core',
        makeRoundedBox(L.wallW, L.shaftH, L.wallD, 0.010, { segments: 1, smoothness: L.smoothness, flatAxes: ['x'] }),
        matStone
    ));
    wallShaft.position.set(0, L.dadoTopY + L.shaftH * 0.5, 0);
    animGroup.add(wallShaft);

    const wallCornice = markNamedPart(makeMesh(
        'wall_cornice_band',
        makeRoundedBox(L.wallW, L.corniceH, L.corniceD, 0.014, { segments: 1, smoothness: L.smoothness, flatAxes: ['x'] }),
        matTrim
    ));
    wallCornice.position.set(0, L.corniceBotY + L.corniceH * 0.5, 0);
    animGroup.add(wallCornice);

    // Top-down coping flagstones (flush to wallH, strictly inset inside |x| <= 0.992m)
    const copingW = 0.64;
    const copingGeo = bakeConvexEdgeHighlight(makeRoundedBox(copingW, L.copingH, L.corniceD - 0.024, 0.008, 1, 2.5));
    for (const [ci, cx] of [-0.66, 0, 0.66].entries()) {
        const slab = makeMesh(`wall_coping_slab_${ci + 1}`, copingGeo, matDark);
        slab.position.set(cx, L.wallH - L.copingH * 0.5, 0);
        animGroup.add(slab);
    }
    copingGeo.dispose();

    // --- 2. Secondary Pilasters, Capitals, Recessed Front/Back Alcoves & Keystones ---
    const pilasterGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pilasterW, L.shaftH - 0.02, L.pilasterD, 0.014, 1, 2.6));
    const pilCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pilasterW + 0.044, 0.09, L.pilasterD + 0.036, 0.012, 1, 2.6));
    const pilPlinthGeo = makeRoundedBox(L.pilasterW + 0.044, 0.08, L.pilasterD + 0.036, 0.012, 1, 2.6);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const px = sgn * L.pilasterX;

        const pilaster = markNamedPart(makeMesh(`wall_pilaster_${tag}`, pilasterGeo, matTrim));
        pilaster.position.set(px, L.dadoTopY + L.shaftH * 0.5, 0);
        animGroup.add(pilaster);

        const cap = makeMesh(`pilaster_cap_${tag}`, pilCapGeo, matDark);
        cap.position.set(px, L.corniceBotY - 0.055, 0);
        animGroup.add(cap);

        const plinth = makeMesh(`pilaster_plinth_${tag}`, pilPlinthGeo, matDark);
        plinth.position.set(px, L.dadoTopY + 0.05, 0);
        animGroup.add(plinth);
    }
    pilasterGeo.dispose();
    pilCapGeo.dispose();
    pilPlinthGeo.dispose();

    // Recessed alcoves proud of wallD * 0.5 so recess back plane sits >= +0.008m outside wall surface
    const alcoveCenterZ = L.wallD * 0.5 + 0.008 + L.alcoveRecess - L.alcoveD * 0.5;
    const alcoveFront = markNamedPart(makeMesh(
        'wall_recess_alcove_f',
        makeRecessedPanel(L.alcoveW, L.alcoveH, L.alcoveD, 0.085, L.alcoveRecess, 0.012, { face: '+z' }),
        matTrim
    ));
    alcoveFront.position.set(0, L.alcoveCenterY, alcoveCenterZ);
    animGroup.add(alcoveFront);

    const alcoveBack = markNamedPart(makeMesh(
        'wall_recess_alcove_b',
        makeRecessedPanel(L.alcoveW, L.alcoveH * 0.88, L.alcoveD, 0.085, L.alcoveRecess, 0.012, { face: '-z' }),
        matTrim
    ));
    alcoveBack.position.set(0, L.alcoveCenterY, -alcoveCenterZ);
    animGroup.add(alcoveBack);

    // Sculpted trapezoidal keystones on front and back alcoves
    const keystoneGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        [[-0.10, 0.11], [0.10, 0.11], [0.068, -0.11], [-0.068, -0.11]],
        0.064,
        0.010,
        { axis: 'z', cornerRadius: 0.010 }
    ));
    const keystoneF = markNamedPart(makeMesh('wall_keystone_f', keystoneGeo, matDark));
    keystoneF.position.set(0, L.alcoveCenterY + L.alcoveH * 0.5 - 0.02, alcoveCenterZ + L.alcoveD * 0.5 - 0.014);
    animGroup.add(keystoneF);

    const keystoneB = makeMesh('wall_keystone_b', keystoneGeo, matDark);
    keystoneB.position.set(0, L.alcoveCenterY + L.alcoveH * 0.44 - 0.02, -(alcoveCenterZ + L.alcoveD * 0.5 - 0.014));
    animGroup.add(keystoneB);
    keystoneGeo.dispose();

    // Horizontal stringcourse molding bars spanning between pilasters on front & back
    const stringcourseW = L.pilasterX * 2 - L.pilasterW - 0.02;
    const stringcourseGeo = makeRoundedBox(stringcourseW, 0.056, 0.038, 0.008, 1, 2.5);
    const stringF = makeMesh('wall_stringcourse_f', stringcourseGeo, matDark);
    stringF.position.set(0, L.dadoTopY + 0.14, L.wallD * 0.5 + 0.012);
    animGroup.add(stringF);

    const stringB = makeMesh('wall_stringcourse_b', stringcourseGeo, matDark);
    stringB.position.set(0, L.dadoTopY + 0.14, -(L.wallD * 0.5 + 0.012));
    animGroup.add(stringB);
    stringcourseGeo.dispose();

    // --- 3. Tertiary Heraldic Medallion, Chiseled Ashlar Relief & Back Iron Wall Ties ---
    const alcoveBackPlaneZ = alcoveCenterZ + L.alcoveD * 0.5 - L.alcoveRecess;
    const medallionGeo = bakeConvexEdgeHighlight(new THREE.CylinderGeometry(L.rMedallion, L.rMedallion + 0.016, 0.044, 16));
    medallionGeo.rotateX(Math.PI * 0.5);
    const medallionF = markNamedPart(makeMesh('wall_medallion_f', medallionGeo, matDark));
    medallionF.position.set(0, L.alcoveCenterY + 0.08, alcoveBackPlaneZ + 0.012);
    animGroup.add(medallionF);
    medallionGeo.dispose();

    mountSurfaceDecal('wall_crest_decal_f', medallionF, matCrestDecal, [L.rMedallion * 1.72, L.rMedallion * 1.72], {
        face: '+z',
        shape: 'circle',
        surfaceOffset: 0.0045,
        conformToSurface: 'auto'
    });

    // Deterministic chiseled ashlar stone blocks inboard of |x| <= 0.88m (front + back)
    const ashlarSpecs = [
        [-0.58, L.dadoTopY + L.shaftH * 0.24, L.wallD * 0.5 + 0.006, 0.22, 0.13],
        [0.56, L.dadoTopY + L.shaftH * 0.74, L.wallD * 0.5 + 0.006, 0.20, 0.12],
        [-0.24, L.dadoTopY + L.shaftH * 0.86, L.wallD * 0.5 + 0.006, 0.24, 0.11],
        [0.26, L.dadoTopY + L.shaftH * 0.14, L.wallD * 0.5 + 0.006, 0.22, 0.11],
        [-0.88, L.dadoTopY + L.shaftH * 0.52, L.wallD * 0.5 + 0.005, 0.11, 0.15],
        [0.88, L.dadoTopY + L.shaftH * 0.44, -(L.wallD * 0.5 + 0.005), 0.11, 0.15],
        [-0.56, L.dadoTopY + L.shaftH * 0.70, -(L.wallD * 0.5 + 0.006), 0.22, 0.13],
        [0.54, L.dadoTopY + L.shaftH * 0.26, -(L.wallD * 0.5 + 0.006), 0.24, 0.12]
    ];
    for (let i = 0; i < ashlarSpecs.length; i++) {
        const [ax, ay, az, aw, ah] = ashlarSpecs[i];
        const aGeo = makeRoundedBox(aw, ah, 0.022, 0.006, 1, 2.4);
        const stone = makeMesh(`wall_ashlar_${i + 1}`, aGeo, i % 2 === 0 ? matTrim : matDark);
        stone.position.set(ax, ay, az);
        stone.rotation.z = (rand() - 0.5) * 0.05;
        animGroup.add(stone);
        aGeo.dispose();
    }

    // Back-face wrought-iron structural wall-tie plates for back_34 roughness contrast
    const tiePlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.055, 0.26, 0.026, 0.006, 1, 2.8));
    const tieBoltGeo = new THREE.CylinderGeometry(0.022, 0.022, 0.036, 8);
    tieBoltGeo.rotateX(Math.PI * 0.5);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const plate = makeMesh(`wall_iron_tie_${tag}`, tiePlateGeo, matIron);
        plate.position.set(sgn * L.pilasterX, L.alcoveCenterY + 0.18, -(L.pilasterD * 0.5 + 0.008));
        plate.rotation.z = sgn * 0.18;
        animGroup.add(plate);

        const bolt = makeMesh(`wall_iron_bolt_${tag}`, tieBoltGeo, matBrass);
        bolt.position.set(sgn * L.pilasterX, L.alcoveCenterY + 0.18, -(L.pilasterD * 0.5 + 0.016));
        animGroup.add(bolt);
    }
    tiePlateGeo.dispose();
    tieBoltGeo.dispose();

    // --- 4. Structure Knob: Top Trim Style (Crenellations or Corbel Parapet) ---
    if (topTrimStyle === 'crenellated') {
        const merlonW = 0.42;
        const merlonH = 0.30;
        const merlonD = 0.34;
        const merlonGeo = bakeConvexEdgeHighlight(makeRoundedBox(merlonW, merlonH, merlonD, 0.014, 1, 2.6));
        const merlonCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(merlonW + 0.04, 0.056, merlonD + 0.04, 0.010, 1, 2.6));
        for (const [mi, mx] of [-0.68, 0, 0.68].entries()) {
            const merlon = markNamedPart(makeMesh(`wall_merlon_${mi + 1}`, merlonGeo, matStone));
            merlon.position.set(mx, L.wallH + merlonH * 0.5 - 0.01, 0);
            animGroup.add(merlon);

            const mCap = makeMesh(`wall_merlon_cap_${mi + 1}`, merlonCapGeo, matDark);
            mCap.position.set(mx, L.wallH + merlonH + 0.018, 0);
            animGroup.add(mCap);
        }
        merlonGeo.dispose();
        merlonCapGeo.dispose();
    } else if (topTrimStyle === 'corbel_parapet') {
        const corbelGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
            [[0.0, -0.17], [0.03, -0.17], [0.10, -0.05], [0.10, 0.02], [-0.03, 0.02], [-0.03, -0.14]],
            0.095,
            0.008,
            { axis: 'x', cornerRadius: 0.008 }
        ));
        for (const [ci, cx] of [-0.76, -0.38, 0, 0.38, 0.76].entries()) {
            const corbel = markNamedPart(makeMesh(`wall_corbel_${ci + 1}`, corbelGeo, matDark));
            corbel.position.set(cx, L.corniceBotY, L.wallD * 0.5 - 0.01);
            animGroup.add(corbel);
        }
        corbelGeo.dispose();

        const parapetCurb = markNamedPart(makeMesh(
            'wall_parapet_curb',
            makeRoundedBox(L.wallW, 0.22, 0.26, 0.012, { segments: 1, smoothness: 2.6, flatAxes: ['x'] }),
            matStone
        ));
        parapetCurb.position.set(0, L.wallH + 0.10, 0.05);
        animGroup.add(parapetCurb);

        const parapetRail = makeMesh(
            'wall_parapet_rail',
            makeRoundedBox(L.wallW, 0.055, 0.31, 0.010, { segments: 1, smoothness: 2.6, flatAxes: ['x'] }),
            matDark
        );
        parapetRail.position.set(0, L.wallH + 0.235, 0.05);
        animGroup.add(parapetRail);
    }

    // --- 5. Structure Knob: Twin Torch Sconces & Forged Wall Ring ---
    if (hasSconceAndBanner) {
        const backplateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088, 0.24, 0.028, 0.008, 1, 2.7));
        const cupGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0.0],
            [0.032, 0.008],
            [0.054, 0.055],
            [0.068, 0.098],
            [0.056, 0.105],
            [0, 0.095]
        ], 10));
        const torchWoodGeo = new THREE.CylinderGeometry(0.022, 0.016, 0.22, 8);
        const flameGeo = makeFaceted(new THREE.OctahedronGeometry(0.058, 0));
        flameGeo.scale(0.82, 1.35, 0.82);

        const sconceY = Math.min(L.corniceBotY - 0.42, L.dadoTopY + L.shaftH * 0.64);
        const plateZ = L.pilasterD * 0.5 + 0.008;

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const sx = sgn * L.pilasterX;

            const plate = markNamedPart(makeMesh(`sconce_plate_${tag}`, backplateGeo, matIron));
            plate.position.set(sx, sconceY, plateZ);
            animGroup.add(plate);

            makeStrutBetween(
                `sconce_arm_${tag}`,
                [sx, sconceY - 0.04, plateZ],
                [sx, sconceY + 0.04, plateZ + 0.135],
                [0.015, 0.012],
                matIron,
                { embed: 0.012, radialSeg: 8, parent: animGroup }
            );

            const cup = makeMesh(`sconce_cup_${tag}`, cupGeo, matBrass);
            cup.position.set(sx, sconceY + 0.02, plateZ + 0.135);
            animGroup.add(cup);

            const handle = makeMesh(`sconce_torch_${tag}`, torchWoodGeo, matWood);
            handle.position.set(sx, sconceY + 0.08, plateZ + 0.135);
            animGroup.add(handle);

            const flame = markNamedPart(makeMesh(`sconce_flame_${tag}`, flameGeo, matFlame, false));
            flame.position.set(sx, sconceY + 0.24, plateZ + 0.135);
            animGroup.add(flame);
        }
        backplateGeo.dispose();
        cupGeo.dispose();
        torchWoodGeo.dispose();
        flameGeo.dispose();

        // Forged iron tie-ring mounted below the medallion inside the front alcove
        const ringBoss = makeMesh('wall_ring_boss_f', makeRoundedBox(0.09, 0.09, 0.036, 0.010, 1, 2.6), matIron);
        ringBoss.position.set(0, L.alcoveCenterY - 0.34, alcoveBackPlaneZ + 0.012);
        animGroup.add(ringBoss);

        const ringGeo = new THREE.TorusGeometry(0.056, 0.011, 6, 12);
        const wallRing = markNamedPart(makeMesh('wall_iron_ring_f', ringGeo, matIron));
        wallRing.position.set(0, L.alcoveCenterY - 0.39, alcoveBackPlaneZ + 0.034);
        wallRing.rotation.x = 0.22;
        animGroup.add(wallRing);
        ringGeo.dispose();
    }

    // --- 6. Modular 2.0m Snap Sockets & Analytical Collider ---
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('wall_mount', animGroup, [0, L.alcoveCenterY + 0.08, alcoveBackPlaneZ + 0.04], [0, 0, 0], {
        accepts: ['prop_small', 'shield', 'weapon_melee']
    });

    addAutoCollider(animGroup, { name: 'col_wall_main', type: 'box', parentNode: animGroup, layer: 'architecture' });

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