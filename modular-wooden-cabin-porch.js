// Asset: modular_wooden_cabin_porch | Pack: modular_building_kit | OpenPoly3D V1.0 Recipe
// Blueprint: 2.000m grid-locked rustic cabin porch with stepped entry, swinging picket gate, sloped roof/pergola, and optional lantern & planter.

export const meta = {
    id: 'modular_wooden_cabin_porch',
    name: 'Modular Wooden Cabin Porch',
    pack: 'modular_building_kit',
    archetype: 'modular_2m_kit',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'openable_gate', 'tiling_porch', 'sheltered_entry'],
    sceneTags: ['cabin', 'wooden', 'porch', 'modular', 'cozy', 'timber', 'gate'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'cedar_cabin', options: ['cedar_cabin', 'pine_lodge', 'weathered_driftwood'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wallHeight: { type: 'number', group: 'proportion', default: 2.8, min: 2.4, max: 3.2, step: 0.2 },
        roofStyle: { type: 'select', group: 'structure', default: 'cedar_shingle', options: ['cedar_shingle', 'plank_board', 'timber_pergola'] },
        hasLanternAndPlanter: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Cedar Cabin Porch', values: { colorway: 'cedar_cabin', accentColor: '', wallHeight: 2.8, roofStyle: 'cedar_shingle', hasLanternAndPlanter: true, openAmount: 0.0, nightMode: false } },
        compact_min: { label: 'Low Bare Pine Porch', values: { colorway: 'pine_lodge', accentColor: '', wallHeight: 2.4, roofStyle: 'plank_board', hasLanternAndPlanter: false, openAmount: 0.0, nightMode: false } },
        grand_max: { label: 'Tall Open Cedar Porch', values: { colorway: 'cedar_cabin', accentColor: '', wallHeight: 3.2, roofStyle: 'cedar_shingle', hasLanternAndPlanter: true, openAmount: 0.8, nightMode: false } },
        night_or_state: { label: 'Lantern Lit Night Porch', values: { colorway: 'pine_lodge', accentColor: '#FF9E2C', wallHeight: 2.8, roofStyle: 'plank_board', hasLanternAndPlanter: true, openAmount: 0.4, nightMode: true } },
        alt_silhouette: { label: 'Driftwood Pergola Porch', values: { colorway: 'weathered_driftwood', accentColor: '#56A846', wallHeight: 3.0, roofStyle: 'timber_pergola', hasLanternAndPlanter: true, openAmount: 0.6, nightMode: false } }
    },
    relatedAssets: ['modular_cabin_log_wall', 'modular_cabin_window_wall', 'modular_cabin_corner_post', 'modular_cabin_chimney_wall'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, rand, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile,
        makeFaceted, makeGroundFoliageClump, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater, markNamedPart,
        addSocket, addCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['cedar_cabin', 'pine_lodge', 'weathered_driftwood'], 'cedar_cabin');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wallHeight = clamp(options.wallHeight, 2.4, 3.2, 2.8);
    const roofStyle = pick(options.roofStyle, ['cedar_shingle', 'plank_board', 'timber_pergola'], 'cedar_shingle');
    const hasLanternAndPlanter = options.hasLanternAndPlanter !== undefined ? Boolean(options.hasLanternAndPlanter) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, wallHeight, roofStyle, hasLanternAndPlanter, openAmount, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        cedar_cabin: { wood: '#9C6B3F', darkWood: '#6E4726', shingle: '#7C4B32', stone: '#7A828E', iron: '#3A414A', brass: '#D4A24C', foliage: '#4E9A44', flower: '#E85D5D', flame: '#FF9E2C' },
        pine_lodge: { wood: '#B8874E', darkWood: '#7D552D', shingle: '#604938', stone: '#868A8E', iron: '#343A42', brass: '#DCB058', foliage: '#3B8C5A', flower: '#F2B84B', flame: '#FF9E2C' },
        weathered_driftwood: { wood: '#8D857A', darkWood: '#5D564E', shingle: '#525A62', stone: '#6E7780', iron: '#2F353D', brass: '#C49A52', foliage: '#56A846', flower: '#5DA9E9', flame: '#FFB347' }
    };
    const pal = PALETTES[colorway] || PALETTES.cedar_cabin;
    const flameHex = resolveHex(accentColor, pal.flame);
    const smooth = clamp(roleProfile.smoothness, 2.2, 2.6, 2.45);

    const eaveFrontY = wallHeight - 0.34;
    const eaveRearY = wallHeight + 0.14;
    const porchD = 1.48;
    const roofRunZ = porchD + 0.36;
    const roofRiseY = eaveRearY - eaveFrontY;
    const roofSlopeRad = Math.atan2(roofRiseY, roofRunZ);
    const roofSlopeLen = Math.hypot(roofRunZ, roofRiseY);

    const L = strictLayout({
        tileW: 2.0,
        porchD,
        deckY: 0.40,
        deckThick: 0.08,
        postW: 0.14,
        postX: 0.84,
        frontPostZ: 0.56,
        rearPostZ: -0.62,
        gateHalfW: 0.48,
        railTopY: 1.24,
        railBotY: 0.54,
        eaveFrontY,
        eaveRearY,
        roofRunZ,
        roofRiseY,
        roofSlopeRad,
        roofSlopeLen,
        roofTopY: eaveRearY + 0.24,
        stepW: 1.04,
        stepD: 0.26,
        rLatch: 0.042
    });

    const matWood = makeMat('mat_porch_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.74, metalness: 0.03,
        aoYRange: [0, L.roofTopY], weathering: roleProfile.weatheringPreset
    });
    const matDarkWood = makeMat('mat_porch_dark_wood', 'wood_natural', {
        color: pal.darkWood, roughness: 0.78, metalness: 0.03,
        aoYRange: [0, L.roofTopY], weathering: roleProfile.weatheringPreset
    });
    const matShingle = makeMat('mat_porch_shingle', 'secondary_trim', {
        color: pal.shingle, roughness: 0.76, metalness: 0.02,
        microTexture: true, microKind: 'roof_tiles', aoYRange: [0, L.roofTopY]
    });
    const matStone = makeMat('mat_porch_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.89, metalness: 0.02,
        aoYRange: [0, L.roofTopY], weathering: 'subtle'
    });
    const matIron = makeMat('mat_porch_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88
    });
    const matBrass = makeMat('mat_porch_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.58, hdrMetalness: 0.90
    });
    const matGlass = makeMat('mat_porch_glass', 'glass_clear', {
        color: '#CFEFFF', roughness: 0.12, metalness: 0.14,
        transparent: true, opacity: 0.36, depthWrite: false, side: THREE.FrontSide
    });
    const matFoliage = makeMat('mat_porch_foliage', 'cloth_accent', {
        color: pal.foliage, roughness: 0.62, metalness: 0.02
    });
    const matFlower = makeMat('mat_porch_flower', 'primary_surface', {
        color: pal.flower, roughness: 0.44, metalness: 0.02
    });
    const matSoil = makeMat('mat_porch_soil', 'stone_mineral', {
        color: '#463528', roughness: 0.92, metalness: 0.0
    });
    const matFlame = makeMat('mat_porch_flame', 'emissive_core', {
        color: flameHex, roughness: 0.14, metalness: 0.04,
        emissive: flameHex, emissiveIntensity: nightMode ? 1.65 : 0.28,
        dayEmissive: flameHex, dayEmissiveIntensity: 0.28,
        nightEmissive: flameHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });

    const plaqueDecalMat = makeCanvasDecal('mat_porch_plaque_decal', (ctx, w, h) => {
        ctx.fillStyle = '#4F321B';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 10;
        ctx.strokeRect(12, 12, w - 24, h - 24);
        ctx.fillStyle = '#FFF6E5';
        ctx.font = 'bold 48px Georgia, serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('PINE RIDGE', w * 0.5, h * 0.42, w - 56);
        ctx.fillStyle = '#E2C285';
        ctx.font = 'bold 28px sans-serif';
        ctx.fillText('CABIN NO. 04', w * 0.5, h * 0.74, w - 56);
    }, { width: 512, height: 192, roughness: 0.68, metalness: 0.04 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.cedar_cabin;
        const f = rHex(applied.accentColor, p.flame);
        if (matByName.mat_porch_wood) matByName.mat_porch_wood.color.set(p.wood);
        if (matByName.mat_porch_dark_wood) matByName.mat_porch_dark_wood.color.set(p.darkWood);
        if (matByName.mat_porch_shingle) matByName.mat_porch_shingle.color.set(p.shingle);
        if (matByName.mat_porch_stone) matByName.mat_porch_stone.color.set(p.stone);
        if (matByName.mat_porch_foliage) matByName.mat_porch_foliage.color.set(p.foliage);
        if (matByName.mat_porch_flower) matByName.mat_porch_flower.color.set(p.flower);
        if (matByName.mat_porch_flame) {
            matByName.mat_porch_flame.color.set(f);
            setDayEmissive(matByName.mat_porch_flame, f, 0.28);
            setNightEmissive(matByName.mat_porch_flame, f, 1.65);
        }
    });

    // 1. Foundation Plinth, Stone Piers & Raised Timber Deck (2.000m Seamless Grid)
    const skirtH = L.deckY - L.deckThick;
    const foundationMesh = markNamedPart(makeMesh(
        'porch_foundation_skirt',
        makeRoundedBox(L.tileW, skirtH, L.porchD - 0.10, 0.012, { segments: 1, smoothness: smooth, flatAxes: ['x'] }),
        matStone
    ));
    foundationMesh.position.set(0, skirtH * 0.5, -0.04);
    animGroup.add(foundationMesh);

    const pierGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24, skirtH + 0.02, 0.24, 0.016, 2, smooth));
    const baseCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.20, 0.08, 0.20, 0.014, 1, smooth));
    for (const [tag, px, pz] of [
        ['fl', L.postX, L.frontPostZ], ['fr', -L.postX, L.frontPostZ],
        ['rl', L.postX, L.rearPostZ], ['rr', -L.postX, L.rearPostZ]
    ]) {
        const pier = makeMesh(`stone_pier_${tag}`, pierGeo, matStone);
        pier.position.set(px, (skirtH + 0.02) * 0.5, pz);
        animGroup.add(pier);

        const baseCap = makeMesh(`post_stone_base_${tag}`, baseCapGeo, matStone);
        baseCap.position.set(px, L.deckY + 0.032, pz);
        animGroup.add(baseCap);
    }
    pierGeo.dispose();
    baseCapGeo.dispose();

    const deckSlab = markNamedPart(makeMesh(
        'porch_deck_slab',
        makeRoundedBox(L.tileW, L.deckThick, L.porchD, 0.010, { segments: 1, smoothness: smooth, flatAxes: ['x'] }),
        matDarkWood
    ));
    deckSlab.position.set(0, L.deckY - L.deckThick * 0.5, -0.02);
    animGroup.add(deckSlab);

    const plankCount = 7;
    const plankD = (L.porchD - 0.08) / plankCount;
    const plankGeo = makeRoundedBox(L.tileW - 0.008, 0.024, plankD - 0.014, 0.006, 1, smooth);
    for (let i = 0; i < plankCount; i++) {
        const pz = -L.porchD * 0.5 + 0.04 + plankD * (i + 0.5) - 0.02;
        const plank = makeMesh(`deck_plank_${i + 1}`, plankGeo, i % 2 === 0 ? matWood : matDarkWood);
        plank.position.set(0, L.deckY + 0.008, pz);
        plank.rotation.z = (rand() - 0.5) * 0.006;
        animGroup.add(plank);
    }
    plankGeo.dispose();

    const rimGeo = makeRoundedBox(L.tileW, 0.10, 0.06, 0.010, { segments: 1, smoothness: smooth, flatAxes: ['x'] });
    const frontRim = markNamedPart(makeMesh('deck_front_rim', rimGeo, matDarkWood));
    frontRim.position.set(0, L.deckY - 0.05, L.porchD * 0.5 - 0.01);
    const rearRim = makeMesh('deck_rear_rim', rimGeo, matDarkWood);
    rearRim.position.set(0, L.deckY - 0.05, -L.porchD * 0.5 - 0.03);
    animGroup.add(frontRim, rearRim);
    rimGeo.dispose();

    // 2. Front Timber Entry Steps (Non-overlapping stepped slabs)
    const stepTop = markNamedPart(makeMesh('porch_step_top', makeRoundedBox(L.stepW, 0.06, L.stepD, 0.012, 2, smooth), matWood));
    stepTop.position.set(0, 0.22, L.porchD * 0.5 + L.stepD * 0.5 - 0.02);
    const stepBot = markNamedPart(makeMesh('porch_step_bot', makeRoundedBox(L.stepW + 0.08, 0.06, L.stepD, 0.012, 2, smooth), matWood));
    stepBot.position.set(0, 0.04, L.porchD * 0.5 + L.stepD * 1.44 - 0.02);
    animGroup.add(stepTop, stepBot);

    const riserTop = makeMesh('porch_riser_top', makeRoundedBox(L.stepW - 0.06, 0.16, 0.20, 0.010, 1, smooth), matStone);
    riserTop.position.set(0, 0.11, L.porchD * 0.5 + L.stepD * 0.44 - 0.02);
    animGroup.add(riserTop);

    const stringerPts = [[0, 0], [0.54, 0], [0.54, 0.09], [0.27, 0.23], [0, 0.38]];
    const stringerGeo = makeBeveledExtrude(stringerPts, 0.06, 0.008, { axis: 'x', cornerRadius: 0.01 });
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const stringer = makeMesh(`stair_stringer_${tag}`, stringerGeo, matDarkWood);
        stringer.position.set(sgn * (L.stepW * 0.5 - 0.03), 0, L.porchD * 0.5 - 0.04);
        animGroup.add(stringer);
    }
    stringerGeo.dispose();

    // 3. Structural Timber Posts, Knee Braces, Overhead Beams & Balustrade
    const frontPostH = L.eaveFrontY - L.deckY;
    const rearPostH = L.eaveRearY - L.deckY;
    const frontPostGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW, frontPostH, L.postW, 0.016, 2, smooth));
    const rearPostGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW, rearPostH, L.postW, 0.016, 2, smooth));
    const collarGeo = makeRoundedBox(L.postW + 0.036, 0.06, L.postW + 0.036, 0.010, 1, smooth);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const px = sgn * L.postX;

        const fPost = markNamedPart(makeMesh(`porch_post_f_${tag}`, frontPostGeo, matWood));
        fPost.position.set(px, L.deckY + frontPostH * 0.5, L.frontPostZ);
        animGroup.add(fPost);

        const fCollar = makeMesh(`post_collar_f_${tag}`, collarGeo, matDarkWood);
        fCollar.position.set(px, L.eaveFrontY - 0.08, L.frontPostZ);
        animGroup.add(fCollar);

        const rPost = markNamedPart(makeMesh(`porch_post_r_${tag}`, rearPostGeo, matWood));
        rPost.position.set(px, L.deckY + rearPostH * 0.5, L.rearPostZ);
        animGroup.add(rPost);

        // Diagonal knee braces from front posts to front header beam
        makeStrutBetween(
            `knee_brace_f_${tag}`,
            [px, L.eaveFrontY - 0.42, L.frontPostZ],
            [px - sgn * 0.36, L.eaveFrontY - 0.04, L.frontPostZ],
            0.036, matDarkWood, { embed: 0.025, radialSeg: 6, parent: animGroup }
        );
        // Side knee braces toward rear
        makeStrutBetween(
            `knee_brace_side_${tag}`,
            [px, L.eaveFrontY - 0.38, L.frontPostZ],
            [px, L.eaveFrontY + 0.02, L.frontPostZ - 0.34],
            0.032, matDarkWood, { embed: 0.025, radialSeg: 6, parent: animGroup }
        );
    }
    frontPostGeo.dispose();
    rearPostGeo.dispose();
    collarGeo.dispose();

    const frontHeader = markNamedPart(makeMesh(
        'porch_front_header',
        makeRoundedBox(L.tileW, 0.16, 0.18, 0.014, { segments: 1, smoothness: smooth, flatAxes: ['x'] }),
        matDarkWood
    ));
    frontHeader.position.set(0, L.eaveFrontY, L.frontPostZ);
    animGroup.add(frontHeader);

    const rearHeader = markNamedPart(makeMesh(
        'porch_rear_header',
        makeRoundedBox(L.tileW, 0.18, 0.18, 0.014, { segments: 1, smoothness: smooth, flatAxes: ['x'] }),
        matDarkWood
    ));
    rearHeader.position.set(0, L.eaveRearY, L.rearPostZ);
    animGroup.add(rearHeader);

    // Carved cabin welcome plaque mounted on front header
    const plaqueBoard = markNamedPart(makeMesh('porch_name_plaque', makeRoundedBox(0.58, 0.19, 0.028, 0.008, 1, smooth), matDarkWood));
    plaqueBoard.position.set(0, L.eaveFrontY, L.frontPostZ + 0.098);
    animGroup.add(plaqueBoard);
    mountSurfaceDecal('decal_cabin_plaque', plaqueBoard, plaqueDecalMat, [0.52, 0.155], {
        face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto'
    });

    // Flanking balustrade sections between outer front posts and gate posts
    const gatePostH = L.railTopY - L.deckY + 0.06;
    const gatePostGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.10, gatePostH, 0.10, 0.012, 1, smooth));
    const gateCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.128, 0.042, 0.128, 0.010, 1, smooth));
    const sideBaySpan = (L.postX - L.postW * 0.5) - (L.gateHalfW + 0.05);
    const sideBayMidX = (L.gateHalfW + 0.05) + sideBaySpan * 0.5;
    const topRailGeo = makeRoundedBox(sideBaySpan + 0.01, 0.062, 0.092, 0.012, 1, smooth);
    const botRailGeo = makeRoundedBox(sideBaySpan + 0.01, 0.052, 0.072, 0.010, 1, smooth);
    const balusterH = L.railTopY - L.railBotY - 0.04;
    const balusterGeo = makeRoundedBox(0.044, balusterH, 0.044, 0.008, 1, smooth);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const gpx = sgn * (L.gateHalfW + 0.05);

        const gPost = markNamedPart(makeMesh(`gate_post_${tag}`, gatePostGeo, matWood));
        gPost.position.set(gpx, L.deckY + gatePostH * 0.5, L.frontPostZ);
        animGroup.add(gPost);

        const gCap = makeMesh(`gate_post_cap_${tag}`, gateCapGeo, matDarkWood);
        gCap.position.set(gpx, L.deckY + gatePostH + 0.018, L.frontPostZ);
        animGroup.add(gCap);

        const tRail = makeMesh(`rail_top_f_${tag}`, topRailGeo, matDarkWood);
        tRail.position.set(sgn * sideBayMidX, L.railTopY, L.frontPostZ);
        const bRail = makeMesh(`rail_bot_f_${tag}`, botRailGeo, matDarkWood);
        bRail.position.set(sgn * sideBayMidX, L.railBotY, L.frontPostZ);
        animGroup.add(tRail, bRail);

        for (let bi = 0; bi < 2; bi++) {
            const bx = sgn * ((L.gateHalfW + 0.05) + sideBaySpan * ((bi + 1) / 3));
            const bal = makeMesh(`baluster_f_${tag}_${bi + 1}`, balusterGeo, matWood);
            bal.position.set(bx, (L.railTopY + L.railBotY) * 0.5, L.frontPostZ);
            animGroup.add(bal);
        }
    }
    gatePostGeo.dispose();
    gateCapGeo.dispose();
    topRailGeo.dispose();
    botRailGeo.dispose();
    balusterGeo.dispose();

    // 4. Articulated Swinging Porch Gate (hinge_mechanism: door_l_pivot)
    const gateH = L.railTopY - L.deckY - 0.08;
    const gateLeafW = L.gateHalfW * 2 - 0.03;
    const doorPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', animGroup, [-L.gateHalfW, L.deckY + 0.05, L.frontPostZ], {
        role: 'door_hinge', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-110, 0] }, defaultOpenRatio: openAmount
    }));
    const doorOff = makeOffsetGroup(doorPivot, 'door_open_offset', { rot: [0, -openAmount * 1.55, 0] });

    const stileGeo = makeRoundedBox(0.068, gateH, 0.054, 0.010, 1, smooth);
    const stileL = markNamedPart(makeMesh('gate_stile_l', stileGeo, matWood));
    stileL.position.set(0.038, gateH * 0.5, 0);
    const stileR = makeMesh('gate_stile_r', stileGeo, matWood);
    stileR.position.set(gateLeafW - 0.038, gateH * 0.5, 0);
    doorOff.add(stileL, stileR);
    stileGeo.dispose();

    const gateRailGeo = makeRoundedBox(gateLeafW - 0.06, 0.062, 0.044, 0.008, 1, smooth);
    const gateRailTop = makeMesh('gate_rail_top', gateRailGeo, matDarkWood);
    gateRailTop.position.set(gateLeafW * 0.5, gateH - 0.11, 0.008);
    const gateRailBot = makeMesh('gate_rail_bot', gateRailGeo, matDarkWood);
    gateRailBot.position.set(gateLeafW * 0.5, 0.11, 0.008);
    doorOff.add(gateRailTop, gateRailBot);
    gateRailGeo.dispose();

    const picketGeo = makeRoundedBox(0.064, gateH - 0.06, 0.028, 0.006, 1, smooth);
    for (let pi = 0; pi < 5; pi++) {
        const px = 0.14 + pi * ((gateLeafW - 0.28) / 4);
        const picket = makeMesh(`gate_picket_${pi + 1}`, picketGeo, matWood);
        picket.position.set(px, gateH * 0.5 + 0.02, -0.008);
        doorOff.add(picket);
    }
    picketGeo.dispose();

    makeStrutBetween('gate_diag_brace', [0.07, 0.14, 0.016], [gateLeafW - 0.07, gateH - 0.14, 0.016], 0.022, matDarkWood, {
        embed: 0.015, radialSeg: 6, parent: doorOff
    });

    const strapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24, 0.042, 0.062, 0.006, 1, 2.7));
    for (const [si, sy] of [[1, 0.11], [2, gateH - 0.11]]) {
        const strap = makeMesh(`gate_hinge_strap_${si}`, strapGeo, matIron);
        strap.position.set(0.11, sy, 0.004);
        doorOff.add(strap);
    }
    strapGeo.dispose();

    const latchPlate = makeMesh('gate_latch_plate', makeRoundedBox(0.06, 0.12, 0.068, 0.008, 1, smooth), matIron);
    latchPlate.position.set(gateLeafW - 0.045, gateH * 0.62, 0.004);
    const ringGeo = new THREE.TorusGeometry(L.rLatch, 0.009, 6, 12);
    const latchRing = markNamedPart(makeMesh('gate_latch_ring', ringGeo, matBrass));
    latchRing.position.set(gateLeafW - 0.045, gateH * 0.62, 0.044);
    doorOff.add(latchPlate, latchRing);
    ringGeo.dispose();

    // 5. Sloped Roof Structure (Structure Knob: cedar_shingle | plank_board | timber_pergola)
    const roofMidY = (L.eaveFrontY + L.eaveRearY) * 0.5 + 0.12;
    const roofMidZ = (L.frontPostZ + L.rearPostZ) * 0.5 + 0.06;
    const roofGroup = new THREE.Group();
    roofGroup.name = 'porch_roof_assembly';
    roofGroup.position.set(0, roofMidY, roofMidZ);
    roofGroup.rotation.x = L.roofSlopeRad;
    animGroup.add(roofGroup);

    // Exposed structural rafters (present across all roof styles)
    const rafterGeo = makeRoundedBox(0.088, 0.11, L.roofSlopeLen, 0.010, 1, smooth);
    for (const [ri, rx] of [[1, -0.84], [2, -0.28], [3, 0.28], [4, 0.84]]) {
        const rafter = makeMesh(`roof_rafter_${ri}`, rafterGeo, matDarkWood);
        rafter.position.set(rx, -0.05, 0);
        roofGroup.add(rafter);
    }
    rafterGeo.dispose();

    if (roofStyle === 'timber_pergola') {
        const purlinCount = 6;
        const purlinGeo = makeRoundedBox(L.tileW, 0.068, 0.072, 0.010, { segments: 1, smoothness: smooth, flatAxes: ['x'] });
        for (let i = 0; i < purlinCount; i++) {
            const pz = -L.roofSlopeLen * 0.44 + i * ((L.roofSlopeLen * 0.88) / (purlinCount - 1));
            const purlin = makeMesh(`pergola_purlin_${i + 1}`, purlinGeo, matWood);
            purlin.position.set(0, 0.036, pz);
            roofGroup.add(purlin);
        }
        purlinGeo.dispose();
    } else {
        const deckRoof = markNamedPart(makeMesh(
            'porch_roof_deck',
            makeRoundedBox(L.tileW, 0.056, L.roofSlopeLen, 0.008, { segments: 1, smoothness: smooth, flatAxes: ['x'] }),
            matDarkWood
        ));
        deckRoof.position.set(0, 0.026, 0);
        roofGroup.add(deckRoof);

        const fasciaGeo = makeRoundedBox(L.tileW, 0.11, 0.048, 0.010, { segments: 1, smoothness: smooth, flatAxes: ['x'] });
        const frontFascia = markNamedPart(makeMesh('roof_front_fascia', fasciaGeo, matDarkWood));
        frontFascia.position.set(0, 0.01, L.roofSlopeLen * 0.5 + 0.018);
        const rearFascia = makeMesh('roof_rear_fascia', fasciaGeo, matDarkWood);
        rearFascia.position.set(0, 0.01, -L.roofSlopeLen * 0.5 - 0.018);
        roofGroup.add(frontFascia, rearFascia);
        fasciaGeo.dispose();

        if (roofStyle === 'cedar_shingle') {
            const courses = 5;
            const courseD = (L.roofSlopeLen + 0.06) / courses;
            const shingleGeo = makeRoundedBox(L.tileW - 0.008, 0.036, courseD + 0.04, 0.008, 1, smooth);
            for (let ci = 0; ci < courses; ci++) {
                const cz = L.roofSlopeLen * 0.5 - courseD * (ci + 0.5);
                const sh = makeMesh(`roof_shingle_course_${ci + 1}`, shingleGeo, matShingle);
                sh.position.set(0, 0.068 + ci * 0.004, cz);
                sh.rotation.x = -0.055;
                roofGroup.add(sh);
            }
            shingleGeo.dispose();
        } else {
            const boardCount = 8;
            const boardW = (L.tileW - 0.016) / boardCount;
            const boardGeo = makeRoundedBox(boardW - 0.012, 0.026, L.roofSlopeLen + 0.04, 0.006, 1, smooth);
            const battenGeo = makeRoundedBox(0.032, 0.032, L.roofSlopeLen + 0.04, 0.006, 1, smooth);
            for (let bi = 0; bi < boardCount; bi++) {
                const bx = -L.tileW * 0.5 + 0.008 + boardW * (bi + 0.5);
                const board = makeMesh(`roof_plank_${bi + 1}`, boardGeo, matShingle);
                board.position.set(bx, 0.064, 0);
                roofGroup.add(board);
                if (bi < boardCount - 1) {
                    const batten = makeMesh(`roof_batten_${bi + 1}`, battenGeo, matDarkWood);
                    batten.position.set(bx + boardW * 0.5, 0.076, 0);
                    roofGroup.add(batten);
                }
            }
            boardGeo.dispose();
            battenGeo.dispose();
        }
    }

    // 6. Optional Porch Lantern (Right Post) & Flower Planter Box (Left Front Bay)
    if (hasLanternAndPlanter) {
        const lanX = L.postX - 0.14;
        const lanTopY = L.eaveFrontY - 0.24;
        const lanZ = L.frontPostZ + 0.18;

        const armBracket = markNamedPart(makeMesh('lantern_bracket', makeRoundedBox(0.24, 0.042, 0.042, 0.008, 1, smooth), matIron));
        armBracket.position.set(L.postX - 0.08, lanTopY, L.frontPostZ + 0.12);
        armBracket.rotation.y = 0.55;
        animGroup.add(armBracket);

        const hookGeo = new THREE.TorusGeometry(0.024, 0.006, 6, 10);
        const lanHook = makeMesh('lantern_hook', hookGeo, matIron);
        lanHook.position.set(lanX, lanTopY - 0.03, lanZ);
        animGroup.add(lanHook);
        hookGeo.dispose();

        const capGeo = makeLatheProfile([[0, 0.10], [0.035, 0.09], [0.105, 0.02], [0.11, 0], [0, 0]], 10);
        const lanCap = markNamedPart(makeMesh('lantern_cap', capGeo, matBrass));
        lanCap.position.set(lanX, lanTopY - 0.14, lanZ);
        animGroup.add(lanCap);
        capGeo.dispose();

        const lanGlass = makeMesh('lantern_glass', makeRoundedBox(0.13, 0.18, 0.13, 0.016, 1, smooth), matGlass, false);
        lanGlass.position.set(lanX, lanTopY - 0.23, lanZ);
        animGroup.add(lanGlass);

        const lanFlame = markNamedPart(makeMesh('lantern_flame', makeFaceted(new THREE.OctahedronGeometry(0.042, 0)), matFlame, false));
        lanFlame.position.set(lanX, lanTopY - 0.23, lanZ);
        animGroup.add(lanFlame);

        const lanBase = makeMesh('lantern_base', makeRoundedBox(0.15, 0.042, 0.15, 0.012, 1, smooth), matIron);
        lanBase.position.set(lanX, lanTopY - 0.34, lanZ);
        animGroup.add(lanBase);

        // Rustic wooden planter box on the left balustrade bay (asymmetric focal accent)
        const planX = -sideBayMidX;
        const planY = L.railBotY + 0.14;
        const planZ = L.frontPostZ + 0.13;
        const planterTrough = markNamedPart(makeMesh(
            'porch_planter_box',
            makeRecessedPanel(0.46, 0.20, 0.20, 0.032, 0.08, 0.008, { upAxis: '+y' }),
            matDarkWood
        ));
        planterTrough.position.set(planX, planY, planZ);
        animGroup.add(planterTrough);

        const soilMesh = makeMesh('planter_soil', makeRoundedBox(0.39, 0.05, 0.13, 0.008, 1, smooth), matSoil);
        soilMesh.position.set(planX, planY + 0.055, planZ);
        animGroup.add(soilMesh);

        for (const [fi, fx] of [[1, -0.10], [2, 0.0], [3, 0.10]]) {
            const clump = makeGroundFoliageClump(`planter_foliage_${fi}`, matFoliage, {
                blades: 6, width: 0.055, height: 0.14, tiltDeg: 26, shadow: true
            });
            clump.position.set(planX + fx, planY + 0.075, planZ + (fi === 2 ? 0.015 : -0.01));
            animGroup.add(clump);

            const blossom = makeMesh(`planter_flower_${fi}`, makeFaceted(new THREE.OctahedronGeometry(0.026, 0)), matFlower);
            blossom.position.set(planX + fx, planY + 0.18 + (fi % 2) * 0.025, planZ + (fi === 2 ? 0.02 : -0.01));
            animGroup.add(blossom);
        }
    }

    // 7. Mandatory 2m Snap Sockets, Gameplay Slots & Analytical Colliders
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('front_entry', animGroup, [0, L.deckY, L.porchD * 0.5 + 0.06], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('slot_1', animGroup, [-0.56, L.deckY + 0.02, -0.16], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addCollider({
        name: 'col_porch_deck', type: 'box', parentNode: animGroup,
        center: [0, L.deckY * 0.5, -0.02], halfExtents: [1.0, L.deckY * 0.5, L.porchD * 0.5], layer: 'architecture'
    });
    addCollider({
        name: 'col_porch_roof', type: 'box', parentNode: animGroup,
        center: [0, roofMidY + 0.04, roofMidZ], rot: [L.roofSlopeRad, 0, 0],
        halfExtents: [1.0, 0.11, L.roofSlopeLen * 0.5], layer: 'architecture'
    });
    addCollider({
        name: 'col_balustrade_l', type: 'box', parentNode: animGroup,
        center: [0.74, (L.deckY + L.eaveFrontY) * 0.5, 0],
        halfExtents: [0.24, (L.eaveFrontY - L.deckY) * 0.5, L.porchD * 0.45], layer: 'architecture'
    });
    addCollider({
        name: 'col_balustrade_r', type: 'box', parentNode: animGroup,
        center: [-0.74, (L.deckY + L.eaveFrontY) * 0.5, 0],
        halfExtents: [0.24, (L.eaveFrontY - L.deckY) * 0.5, L.porchD * 0.45], layer: 'architecture'
    });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}