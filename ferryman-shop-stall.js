// Asset: ferryman_shop_stall | Pack: pirate_cove | OpenPoly3D V1.0 Recipe
export const meta = {
    id: 'ferryman_shop_stall',
    name: 'Ferryman Shop Stall',
    pack: 'pirate_cove',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.8, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['building_exterior', 'night_windows', 'equippable_sockets'],
    sceneTags: ['stall', 'shop', 'ferryman', 'dock', 'maritime', 'harbor', 'market', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'harbor_teal', options: ['harbor_teal', 'crimson_dock', 'sunlit_ochre'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        stallWidth: { type: 'number', group: 'proportion', default: 3.4, min: 2.8, max: 4.0, step: 0.3 },
        roofStyle: { type: 'select', group: 'structure', default: 'shingle_awning', options: ['shingle_awning', 'canvas_striped'] },
        hasDockGearAndSign: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Harbor Teal Ferry Stall',
            values: { colorway: 'harbor_teal', accentColor: '', stallWidth: 3.4, roofStyle: 'shingle_awning', hasDockGearAndSign: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Pier Booth',
            values: { colorway: 'harbor_teal', accentColor: '', stallWidth: 2.8, roofStyle: 'canvas_striped', hasDockGearAndSign: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Grand Crimson Dock Stall',
            values: { colorway: 'crimson_dock', accentColor: '', stallWidth: 4.0, roofStyle: 'shingle_awning', hasDockGearAndSign: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Lantern Lit Night Ferry',
            values: { colorway: 'harbor_teal', accentColor: '#FF9E2C', stallWidth: 3.4, roofStyle: 'canvas_striped', hasDockGearAndSign: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Wide Sunlit Market Stall',
            values: { colorway: 'sunlit_ochre', accentColor: '#00E5FF', stallWidth: 3.7, roofStyle: 'shingle_awning', hasDockGearAndSign: false, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['ferryman_wooden_skiff', 'harbor_pier_lantern', 'dockside_mooring_bollard', 'maritime_cargo_crate'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeLatheProfile, makeTaperedTube, makeSubdividedSheet, makeFlaredRoof,
        evalFlaredRoofY, makeStrutBetween, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['harbor_teal', 'crimson_dock', 'sunlit_ochre'], 'harbor_teal');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const stallWidth = clamp(options.stallWidth, 2.8, 4.0, 3.4);
    const roofStyle = pick(options.roofStyle, ['shingle_awning', 'canvas_striped'], 'shingle_awning');
    const hasDockGearAndSign = options.hasDockGearAndSign !== undefined ? Boolean(options.hasDockGearAndSign) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, stallWidth, roofStyle, hasDockGearAndSign, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        harbor_teal: { plank: '#9C6B3F', darkWood: '#5E3D22', plaster: '#F0E6D4', roof: '#2E5D6B', awning: '#2A7B88', cream: '#FFF4E0', glow: '#FF9E2C' },
        crimson_dock: { plank: '#94623B', darkWood: '#56341E', plaster: '#EFE4D6', roof: '#7E3038', awning: '#B53B48', cream: '#FFF2DE', glow: '#FFAE38' },
        sunlit_ochre: { plank: '#A67546', darkWood: '#644225', plaster: '#F4EBDC', roof: '#3E5B4C', awning: '#C97B2B', cream: '#FFF6E5', glow: '#FFB83C' }
    };
    const pal = PALETTES[colorway] || PALETTES.harbor_teal;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        plinthW: (stallWidth + 1.12) * S,
        plinthH: 0.24 * S,
        plinthD: 3.55 * S,
        deckTopY: 0.285 * S,
        stallW: stallWidth * S,
        stallD: 2.05 * S,
        stallCenterZ: -0.22 * S,
        postH: 2.28 * S,
        postThick: 0.19 * S,
        counterH: 0.96 * S,
        counterD: 0.62 * S,
        roofW: (stallWidth + 0.82) * S,
        roofD: 2.98 * S,
        pitchH: 1.16 * S,
        roofThick: 0.14 * S,
        roofSag: (roleProfile.roofSag || 0.11) * S,
        awningDrop: 0.34 * S,
        awningOut: 0.72 * S,
        hasDockGearAndSign: hasDockGearAndSign ? 1 : 0
    });

    const backWallZ = L.stallCenterZ - L.stallD * 0.5;
    const frontLineZ = L.stallCenterZ + L.stallD * 0.5;
    const roofBaseY = L.deckTopY + L.postH - 0.06 * S;
    const postHalfX = L.stallW * 0.46;

    const matPlank = makeMat('mat_ferry_plank', 'wood_natural', { color: pal.plank, roughness: 0.76, metalness: 0.02, weathering: 'subtle' });
    const matDarkWood = makeMat('mat_ferry_dark_wood', 'wood_natural', { color: pal.darkWood, roughness: 0.72, metalness: 0.03, weathering: 'subtle' });
    const matPlaster = makeMat('mat_ferry_plaster', 'primary_surface', { color: pal.plaster, roughness: 0.88, metalness: 0.02 });
    const matStone = makeMat('mat_ferry_stone', 'stone_mineral', { color: '#6E7782', roughness: 0.90, metalness: 0.02 });
    const matRoof = makeMat('mat_ferry_roof', 'primary_surface', { color: pal.roof, roughness: 0.62, metalness: 0.05, microKind: 'roof_tiles' });
    const matAwning = makeMat('mat_ferry_awning', 'cloth_accent', { color: pal.awning, roughness: 0.80, metalness: 0.02, microKind: 'cloth_fold' });
    const matCream = makeMat('mat_ferry_cream', 'cloth_accent', { color: pal.cream, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold' });
    const matRope = makeMat('mat_ferry_rope', 'secondary_trim', { color: '#C9A978', roughness: 0.86, metalness: 0.02, microKind: 'woven_basket' });
    const matIron = makeMat('mat_ferry_iron', 'metal_hardware', { color: '#383F48', roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88 });
    const matBrass = makeMat('mat_ferry_brass', 'metal_hardware', { color: '#D4A24C', roughness: 0.24, metalness: 0.58, hdrMetalness: 0.90 });
    const matBuoyRed = makeMat('mat_ferry_buoy_red', 'cloth_accent', { color: '#C93B4B', roughness: 0.52, metalness: 0.04 });
    const matGlow = makeMat('mat_ferry_lantern_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.50 : 0.24,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.24,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.50, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.harbor_teal;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_ferry_plank) matByName.mat_ferry_plank.color.set(p.plank);
        if (matByName.mat_ferry_dark_wood) matByName.mat_ferry_dark_wood.color.set(p.darkWood);
        if (matByName.mat_ferry_plaster) matByName.mat_ferry_plaster.color.set(p.plaster);
        if (matByName.mat_ferry_roof) matByName.mat_ferry_roof.color.set(p.roof);
        if (matByName.mat_ferry_awning) matByName.mat_ferry_awning.color.set(p.awning);
        if (matByName.mat_ferry_cream) matByName.mat_ferry_cream.color.set(p.cream);
        if (matByName.mat_ferry_lantern_glow) {
            matByName.mat_ferry_lantern_glow.color.set(g);
            setDayEmissive(matByName.mat_ferry_lantern_glow, g, 0.24);
            setNightEmissive(matByName.mat_ferry_lantern_glow, g, 1.50);
        }
    });

    // ---- 1. Dock Pier Plinth & Boardwalk Planks ----
    const plinth = markNamedPart(makeMesh('dock_pier_plinth', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.06 * S, 2, 2.4), matStone));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const plankCount = 7;
    const plankD = (L.plinthD - 0.24 * S) / plankCount - 0.025 * S;
    const plankH = 0.06 * S;
    for (let i = 0; i < plankCount; i++) {
        const pz = -L.plinthD * 0.5 + 0.12 * S + (i + 0.5) * ((L.plinthD - 0.24 * S) / plankCount);
        const plankW = L.plinthW - 0.14 * S + (rand() - 0.5) * 0.06 * S;
        const plank = makeMesh(`dock_plank_${i + 1}`, makeRoundedBox(plankW, plankH, plankD, 0.014 * S, 1, 2.5), i % 2 === 0 ? matPlank : matDarkWood);
        plank.position.set((rand() - 0.5) * 0.02 * S, L.plinthH + plankH * 0.5 - 0.015 * S, pz);
        plank.rotation.z = (rand() - 0.5) * 0.016;
        plank.rotation.y = (rand() - 0.5) * 0.014;
        animGroup.add(plank);
    }

    const rPiling = 0.14 * S;
    const pilingGeo = makeLatheProfile([
        [0, 0], [rPiling * 1.12, 0], [rPiling * 1.04, L.plinthH * 0.7],
        [rPiling * 0.96, L.plinthH + 0.12 * S], [rPiling * 0.82, L.plinthH + 0.18 * S], [0, L.plinthH + 0.19 * S]
    ], 12);
    const pilingCorners = [
        [-1, -1, 'rb'], [1, -1, 'lb'], [-1, 1, 'rf'], [1, 1, 'lf']
    ];
    for (const [sx, sz, tag] of pilingCorners) {
        if (hasDockGearAndSign && tag === 'lf') continue;
        const pil = makeMesh(`dock_piling_${tag}`, pilingGeo, matDarkWood);
        pil.position.set(sx * (L.plinthW * 0.5 - 0.18 * S), 0, sz * (L.plinthD * 0.5 - 0.18 * S));
        animGroup.add(pil);
    }
    pilingGeo.dispose();

    const stepSlab = makeMesh('dock_front_step', makeRoundedBox(1.48 * S, 0.13 * S, 0.32 * S, 0.028 * S, 2, 2.4), matPlank);
    stepSlab.position.set(0, 0.065 * S, L.plinthD * 0.5 - 0.04 * S);
    animGroup.add(stepSlab);

    // ---- 2. Stall Frame, Back Wall & Side Half-Walls ----
    const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postThick, L.postH, L.postThick, 0.028 * S, 1, 2.5));
    const postPositions = [
        [-postHalfX, backWallZ + 0.10 * S, 'rb'],
        [postHalfX, backWallZ + 0.10 * S, 'lb'],
        [-postHalfX, frontLineZ - 0.10 * S, 'rf'],
        [postHalfX, frontLineZ - 0.10 * S, 'lf']
    ];
    for (const [px, pz, tag] of postPositions) {
        const post = markNamedPart(makeMesh(`stall_post_${tag}`, postGeo, matDarkWood));
        post.position.set(px, L.deckTopY + L.postH * 0.5 - 0.02 * S, pz);
        animGroup.add(post);
    }
    postGeo.dispose();

    const backWallH = L.postH - 0.08 * S;
    const backWall = markNamedPart(makeMesh('stall_back_wall', makeRoundedBox(L.stallW - 0.24 * S, backWallH, 0.18 * S, 0.03 * S, 2, 2.45, 0.94), matPlaster));
    backWall.position.set(0, L.deckTopY + backWallH * 0.5 - 0.01 * S, backWallZ + 0.10 * S);
    animGroup.add(backWall);

    const backDado = makeMesh('stall_back_dado', makeRoundedBox(L.stallW - 0.18 * S, 0.72 * S, 0.23 * S, 0.025 * S, 2, 2.5), matPlank);
    backDado.position.set(0, L.deckTopY + 0.36 * S - 0.01 * S, backWallZ + 0.10 * S);
    animGroup.add(backDado);

    const rearWinY = L.deckTopY + 1.44 * S;
    const rearWinFrame = markNamedPart(makeMesh('stall_rear_window', makeRecessedPanel(0.86 * S, 0.72 * S, 0.16 * S, 0.08 * S, 0.09 * S, 0.016 * S, { upAxis: '-z' }), matDarkWood));
    rearWinFrame.position.set(0, rearWinY, backWallZ - 0.03 * S);
    const rearWinGlass = makeMesh('stall_rear_window_glow', makeRoundedBox(0.66 * S, 0.52 * S, 0.04 * S, 0.01 * S, 1, 2.5), matGlow, false);
    rearWinGlass.position.set(0, rearWinY, backWallZ - 0.02 * S);
    const rearWinSill = makeMesh('stall_rear_window_sill', makeRoundedBox(0.98 * S, 0.08 * S, 0.20 * S, 0.018 * S, 1, 2.5), matPlank);
    rearWinSill.position.set(0, rearWinY - 0.38 * S, backWallZ - 0.06 * S);
    animGroup.add(rearWinFrame, rearWinGlass, rearWinSill);

    const sideWallSpan = L.stallD - 0.36 * S;
    const sideWallGeo = makeRoundedBox(0.14 * S, L.counterH - 0.04 * S, sideWallSpan, 0.022 * S, 2, 2.5);
    const sideCapGeo = makeRoundedBox(0.22 * S, 0.07 * S, sideWallSpan + 0.04 * S, 0.016 * S, 1, 2.5);
    for (const sx of [-1, 1]) {
        const sw = makeMesh(`stall_side_wall_${sx > 0 ? 'l' : 'r'}`, sideWallGeo, matPlank);
        sw.position.set(sx * postHalfX, L.deckTopY + (L.counterH - 0.04 * S) * 0.5 - 0.01 * S, L.stallCenterZ);
        const sc = makeMesh(`stall_side_cap_${sx > 0 ? 'l' : 'r'}`, sideCapGeo, matDarkWood);
        sc.position.set(sx * postHalfX, L.deckTopY + L.counterH - 0.01 * S, L.stallCenterZ);
        animGroup.add(sw, sc);
    }
    sideWallGeo.dispose(); sideCapGeo.dispose();

    const beamY = L.deckTopY + L.postH - 0.10 * S;
    const frontBeam = makeMesh('stall_front_beam', bakeConvexEdgeHighlight(makeRoundedBox(L.stallW + 0.14 * S, 0.18 * S, 0.22 * S, 0.026 * S, 2, 2.5)), matDarkWood);
    frontBeam.position.set(0, beamY, frontLineZ - 0.10 * S);
    const backBeam = makeMesh('stall_back_beam', bakeConvexEdgeHighlight(makeRoundedBox(L.stallW + 0.14 * S, 0.18 * S, 0.22 * S, 0.026 * S, 2, 2.5)), matDarkWood);
    backBeam.position.set(0, beamY, backWallZ + 0.10 * S);
    animGroup.add(frontBeam, backBeam);

    for (const sx of [-1, 1]) {
        makeStrutBetween(`front_knee_brace_${sx > 0 ? 'l' : 'r'}`,
            [sx * postHalfX, beamY - 0.42 * S, frontLineZ - 0.10 * S],
            [sx * (postHalfX - 0.42 * S), beamY, frontLineZ - 0.10 * S],
            0.042 * S, matDarkWood, { parent: animGroup, embed: 0.03 * S });
        makeStrutBetween(`side_knee_brace_${sx > 0 ? 'l' : 'r'}`,
            [sx * postHalfX, beamY - 0.40 * S, frontLineZ - 0.10 * S],
            [sx * postHalfX, beamY, frontLineZ - 0.52 * S],
            0.040 * S, matDarkWood, { parent: animGroup, embed: 0.03 * S });
    }

    // ---- 3. Front Service Counter, Plaque & Interior Wares ----
    const counterBodyW = L.stallW - 0.36 * S;
    const counterZ = frontLineZ - 0.22 * S;
    const counterBody = markNamedPart(makeMesh('stall_counter_body', makeRoundedBox(counterBodyW, L.counterH, L.counterD, 0.03 * S, 2, 2.45), matPlank));
    counterBody.position.set(0, L.deckTopY + L.counterH * 0.5 - 0.01 * S, counterZ);
    animGroup.add(counterBody);

    const counterFrontPanel = makeMesh('stall_counter_recess', makeRecessedPanel(counterBodyW - 0.24 * S, L.counterH - 0.24 * S, 0.10 * S, 0.07 * S, 0.06 * S, 0.014 * S), matDarkWood);
    counterFrontPanel.position.set(0, L.deckTopY + L.counterH * 0.5, counterZ + L.counterD * 0.5 + 0.02 * S);
    animGroup.add(counterFrontPanel);

    const counterTopY = L.deckTopY + L.counterH + 0.045 * S;
    const counterTop = markNamedPart(makeMesh('stall_counter_top', bakeConvexEdgeHighlight(makeRoundedBox(L.stallW + 0.14 * S, 0.11 * S, L.counterD + 0.24 * S, 0.028 * S, 2, 2.4)), matDarkWood));
    counterTop.position.set(0, counterTopY, counterZ + 0.06 * S);
    animGroup.add(counterTop);

    const compassDecalMat = makeCanvasDecal('mat_ferry_compass_plaque', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'maritime_compass', { bgColor: pal.darkWood, primaryColor: '#E6B84C', accentColor: pal.awning });
        ctx2d.fillStyle = '#FFF4E0';
        ctx2d.font = 'bold 42px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('FERRY FARE', w * 0.5, h * 0.90, w * 0.82);
    }, { width: 512, height: 512, roughness: 0.42, metalness: 0.14 });
    mountSurfaceDecal('counter_compass_plaque', counterFrontPanel, compassDecalMat, [0.52 * S, 0.52 * S], {
        face: '+z', insideRecess: true, surfaceOffset: 0.008 * S, parent: animGroup
    });

    // Countertop props: brass ferry bell, fare ledger, coin tray
    const counterSurfaceY = counterTopY + 0.055 * S;
    const rBell = 0.075 * S;
    const bellGeo = makeLatheProfile([
        [0, 0], [rBell, 0], [rBell * 0.96, 0.02 * S], [rBell * 0.72, 0.06 * S],
        [rBell * 0.52, 0.11 * S], [rBell * 0.22, 0.13 * S], [rBell * 0.26, 0.155 * S], [0, 0.16 * S]
    ], 14);
    const bellMesh = makeMesh('counter_brass_bell', bellGeo, matBrass);
    bellMesh.position.set(0.58 * S, counterSurfaceY - 0.008 * S, counterZ + 0.14 * S);
    animGroup.add(bellMesh);

    const ledgerCover = makeMesh('counter_fare_ledger', makeRoundedBox(0.34 * S, 0.055 * S, 0.26 * S, 0.012 * S, 1, 2.5), matBuoyRed);
    ledgerCover.position.set(-0.48 * S, counterSurfaceY + 0.02 * S, counterZ + 0.10 * S);
    ledgerCover.rotation.y = 0.22;
    const ledgerPages = makeMesh('counter_ledger_pages', makeRoundedBox(0.30 * S, 0.036 * S, 0.23 * S, 0.006 * S, 1, 2.5), matCream);
    ledgerPages.position.set(-0.47 * S, counterSurfaceY + 0.02 * S, counterZ + 0.105 * S);
    ledgerPages.rotation.y = 0.22;
    animGroup.add(ledgerCover, ledgerPages);

    // Interior back-wall display shelf & ferry supplies
    const shelfY = L.deckTopY + 1.32 * S;
    const shelfW = L.stallW * 0.62;
    const backShelf = makeMesh('interior_back_shelf', makeRoundedBox(shelfW, 0.07 * S, 0.30 * S, 0.016 * S, 1, 2.5), matPlank);
    backShelf.position.set(0, shelfY, backWallZ + 0.30 * S);
    animGroup.add(backShelf);
    for (const sx of [-1, 1]) {
        makeStrutBetween(`shelf_bracket_${sx > 0 ? 'l' : 'r'}`,
            [sx * (shelfW * 0.36), shelfY - 0.22 * S, backWallZ + 0.16 * S],
            [sx * (shelfW * 0.36), shelfY - 0.02 * S, backWallZ + 0.40 * S],
            0.024 * S, matIron, { parent: animGroup, embed: 0.02 * S });
    }

    const rFlask = 0.08 * S;
    const flaskGeo = makeLatheProfile([
        [0, 0], [rFlask * 0.88, 0], [rFlask, 0.08 * S], [rFlask * 0.85, 0.17 * S],
        [rFlask * 0.36, 0.22 * S], [rFlask * 0.42, 0.26 * S], [0, 0.27 * S]
    ], 12);
    for (const [fi, fx, fMat] of [[1, -0.46 * S, matAwning], [2, -0.24 * S, matBrass]]) {
        const fl = makeMesh(`shelf_oil_flask_${fi}`, flaskGeo, fMat);
        fl.position.set(fx, shelfY + 0.028 * S, backWallZ + 0.30 * S);
        animGroup.add(fl);
    }
    flaskGeo.dispose();

    const lockbox = makeMesh('shelf_fare_lockbox', makeRoundedBox(0.36 * S, 0.20 * S, 0.22 * S, 0.024 * S, 2, 2.5), matDarkWood);
    lockbox.position.set(0.34 * S, shelfY + 0.125 * S, backWallZ + 0.30 * S);
    const lockClasp = makeMesh('shelf_lockbox_clasp', makeRoundedBox(0.08 * S, 0.08 * S, 0.04 * S, 0.008 * S, 1, 2.5), matBrass);
    lockClasp.position.set(0.34 * S, shelfY + 0.125 * S, backWallZ + 0.41 * S);
    animGroup.add(lockbox, lockClasp);

    // ---- 4. Pitched Flared Roof, Gables & Market Awning ----
    const roofMesh = markNamedPart(makeMesh('stall_flared_roof', makeFlaredRoof(L.roofW, L.pitchH, L.roofD, L.roofThick, L.roofSag, { ridgeAxis: 'x' }), matRoof));
    roofMesh.position.set(0, roofBaseY, L.stallCenterZ);
    animGroup.add(roofMesh);

    const ridgeBeam = makeMesh('stall_ridge_beam', bakeConvexEdgeHighlight(makeRoundedBox(L.roofW + 0.16 * S, 0.18 * S, 0.20 * S, 0.036 * S, 2, 2.5)), matDarkWood);
    ridgeBeam.position.set(0, roofBaseY + L.pitchH + 0.05 * S, L.stallCenterZ);
    animGroup.add(ridgeBeam);

    const rFinial = 0.095 * S;
    const finialGeo = makeLatheProfile([
        [0, 0], [rFinial * 0.75, 0], [rFinial, 0.08 * S], [rFinial * 0.55, 0.18 * S], [rFinial * 0.18, 0.28 * S], [0, 0.30 * S]
    ], 10);
    for (const sx of [-1, 1]) {
        const fin = makeMesh(`roof_ridge_finial_${sx > 0 ? 'l' : 'r'}`, finialGeo, matBrass);
        fin.position.set(sx * (L.roofW * 0.5 + 0.02 * S), roofBaseY + L.pitchH + 0.06 * S, L.stallCenterZ);
        animGroup.add(fin);
    }
    finialGeo.dispose();

    const gHalfD = L.stallD * 0.47;
    const gablePts = [[-gHalfD, -0.02 * S]];
    for (let k = 0; k <= 8; k++) {
        const gz = -gHalfD + (k / 8) * gHalfD * 2;
        const gy = evalFlaredRoofY(postHalfX, gz, L.roofW, L.pitchH, L.roofD, L.roofSag, 'x') + 0.03 * S;
        gablePts.push([gz, gy]);
    }
    gablePts.push([gHalfD, -0.02 * S]);
    const gableGeo = makeBeveledExtrude(gablePts, 0.16 * S, 0.02 * S, { axis: 'x', cornerRadius: 0.02 * S });
    for (const sx of [-1, 1]) {
        const gMesh = makeMesh(`stall_gable_${sx > 0 ? 'l' : 'r'}`, gableGeo, matPlaster);
        gMesh.position.set(sx * (postHalfX - 0.02 * S), roofBaseY, L.stallCenterZ);
        animGroup.add(gMesh);
    }
    gableGeo.dispose();

    // Front Awning (adapts structurally to roofStyle)
    const awningSlope = Math.atan2(L.awningDrop, L.awningOut);
    const awningLen = Math.hypot(L.awningDrop, L.awningOut);
    const awningBaseY = roofBaseY + 0.06 * S;
    const awningMidZ = frontLineZ + L.awningOut * 0.5;
    const awningMidY = awningBaseY - L.awningDrop * 0.5;

    if (roofStyle === 'canvas_striped') {
        const stripeCount = 7;
        const stripeW = (L.stallW + 0.24 * S) / stripeCount;
        for (let i = 0; i < stripeCount; i++) {
            const sx = -((L.stallW + 0.24 * S) * 0.5) + (i + 0.5) * stripeW;
            const sMat = i % 2 === 0 ? matAwning : matCream;
            const stripe = makeMesh(`awning_stripe_${i + 1}`, makeRoundedBox(stripeW - 0.008 * S, 0.08 * S, awningLen, 0.018 * S, 1, 2.4), sMat);
            stripe.position.set(sx, awningMidY, awningMidZ);
            stripe.rotation.x = awningSlope;
            const tab = makeMesh(`awning_valance_${i + 1}`, makeRoundedBox(stripeW - 0.018 * S, 0.16 * S, 0.04 * S, 0.014 * S, 1, 2.4), sMat);
            tab.position.set(sx, awningBaseY - L.awningDrop - 0.07 * S, frontLineZ + L.awningOut - 0.02 * S);
            animGroup.add(stripe, tab);
        }
        const vaneMast = makeStrutBetween('roof_pennant_mast',
            [0, roofBaseY + L.pitchH + 0.06 * S, L.stallCenterZ],
            [0, roofBaseY + L.pitchH + 0.72 * S, L.stallCenterZ],
            0.026 * S, matIron, { parent: animGroup, embed: 0.04 * S });
        const pennantGeo = makeSubdividedSheet(0.56 * S, 0.24 * S, 0.024 * S, {
            segX: 8, segY: 3, topWidthRatio: 1.0, bottomWidthRatio: 0.35, curveZ: 0.08 * S, pleatAmp: 0.015 * S, pleatCount: 2
        });
        const pennant = markNamedPart(makeMesh('roof_wind_pennant', pennantGeo, matAwning));
        pennant.position.set(0.28 * S, roofBaseY + L.pitchH + 0.54 * S, L.stallCenterZ);
        animGroup.add(pennant);
    } else {
        const awningDeck = markNamedPart(makeMesh('stall_shingle_awning', makeRoundedBox(L.stallW + 0.32 * S, 0.10 * S, awningLen + 0.06 * S, 0.026 * S, 2, 2.4), matRoof));
        awningDeck.position.set(0, awningMidY, awningMidZ);
        awningDeck.rotation.x = awningSlope;
        const fasciaTrim = makeMesh('awning_fascia_trim', makeRoundedBox(L.stallW + 0.36 * S, 0.12 * S, 0.06 * S, 0.018 * S, 1, 2.5), matDarkWood);
        fasciaTrim.position.set(0, awningBaseY - L.awningDrop - 0.02 * S, frontLineZ + L.awningOut + 0.01 * S);
        animGroup.add(awningDeck, fasciaTrim);

        const dormerGeo = makeRoundedBox(0.58 * S, 0.34 * S, 0.42 * S, 0.03 * S, 2, 2.4);
        const dormerCapGeo = makeRoundedBox(0.70 * S, 0.09 * S, 0.52 * S, 0.024 * S, 2, 2.4);
        for (const sx of [-1, 1]) {
            const dx = sx * (L.stallW * 0.26);
            const dy = roofBaseY + evalFlaredRoofY(dx, 0.48 * S, L.roofW, L.pitchH, L.roofD, L.roofSag, 'x') + 0.06 * S;
            const dorm = makeMesh(`roof_vent_dormer_${sx > 0 ? 'l' : 'r'}`, dormerGeo, matDarkWood);
            dorm.position.set(dx, dy, L.stallCenterZ + 0.48 * S);
            const dCap = makeMesh(`roof_vent_cap_${sx > 0 ? 'l' : 'r'}`, dormerCapGeo, matRoof);
            dCap.position.set(dx, dy + 0.18 * S, L.stallCenterZ + 0.50 * S);
            dCap.rotation.x = 0.22;
            animGroup.add(dorm, dCap);
        }
        dormerGeo.dispose(); dormerCapGeo.dispose();
    }

    for (const sx of [-1, 1]) {
        makeStrutBetween(`awning_strut_${sx > 0 ? 'l' : 'r'}`,
            [sx * postHalfX, beamY - 0.48 * S, frontLineZ - 0.06 * S],
            [sx * postHalfX, awningBaseY - L.awningDrop + 0.02 * S, frontLineZ + L.awningOut - 0.08 * S],
            0.036 * S, matIron, { parent: animGroup, embed: 0.03 * S });
    }

    // ---- 5. Hanging Harbor Lantern (Front-Left Hero Glow) ----
    const lantX = postHalfX + 0.38 * S;
    const lantZ = frontLineZ - 0.06 * S;
    const lantHookY = beamY - 0.14 * S;
    makeStrutBetween('lantern_crane_arm', [postHalfX, lantHookY, lantZ], [lantX + 0.06 * S, lantHookY, lantZ], 0.028 * S, matIron, { parent: animGroup, embed: 0.04 * S });
    makeStrutBetween('lantern_crane_brace', [postHalfX, lantHookY - 0.30 * S, lantZ], [lantX - 0.08 * S, lantHookY, lantZ], 0.022 * S, matIron, { parent: animGroup, embed: 0.03 * S });
    makeStrutBetween('lantern_chain', [lantX, lantHookY, lantZ], [lantX, lantHookY - 0.22 * S, lantZ], 0.014 * S, matIron, { parent: animGroup, embed: 0.02 * S });

    const rLantern = 0.14 * S;
    const lantTopY = lantHookY - 0.20 * S;
    const lantCap = markNamedPart(makeMesh('harbor_lantern_cap', makeLatheProfile([
        [0, 0], [rLantern * 1.18, 0], [rLantern * 0.92, 0.06 * S], [rLantern * 0.42, 0.13 * S], [0, 0.16 * S]
    ], 12), matIron));
    lantCap.position.set(lantX, lantTopY - 0.14 * S, lantZ);
    const lantCore = markNamedPart(makeMesh('harbor_lantern_core', makeLatheProfile([
        [0, 0], [rLantern * 0.72, 0], [rLantern * 0.86, 0.12 * S], [rLantern * 0.76, 0.26 * S], [0, 0.26 * S]
    ], 12), matGlow, false));
    lantCore.position.set(lantX, lantTopY - 0.40 * S, lantZ);
    const lantBase = makeMesh('harbor_lantern_base', makeLatheProfile([
        [0, 0], [rLantern * 0.55, 0], [rLantern * 1.05, 0.05 * S], [rLantern * 0.92, 0.09 * S], [0, 0.09 * S]
    ], 12), matIron);
    lantBase.position.set(lantX, lantTopY - 0.47 * S, lantZ);
    animGroup.add(lantCap, lantCore, lantBase);

    for (let k = 0; k < 4; k++) {
        const ang = (k * Math.PI * 0.5) + Math.PI * 0.25;
        const bx = lantX + Math.cos(ang) * rLantern * 0.92;
        const bz = lantZ + Math.sin(ang) * rLantern * 0.92;
        makeStrutBetween(`lantern_cage_bar_${k + 1}`, [bx, lantTopY - 0.14 * S, bz], [bx, lantTopY - 0.40 * S, bz], 0.011 * S, matBrass, { parent: animGroup, embed: 0.015 * S });
    }

    // ---- 6. Hero Asymmetric Maritime Dock Gear & Hanging Signboard ----
    if (hasDockGearAndSign) {
        // Twin-chain hanging ferryman signboard on front-right (-X)
        const signX = -postHalfX - 0.44 * S;
        const signZ = frontLineZ - 0.06 * S;
        const signBarY = beamY - 0.16 * S;
        makeStrutBetween('sign_bracket_arm', [-postHalfX, signBarY, signZ], [signX - 0.34 * S, signBarY, signZ], 0.030 * S, matIron, { parent: animGroup, embed: 0.04 * S });
        makeStrutBetween('sign_bracket_brace', [-postHalfX, signBarY - 0.30 * S, signZ], [signX + 0.10 * S, signBarY, signZ], 0.022 * S, matIron, { parent: animGroup, embed: 0.03 * S });

        const signBoard = markNamedPart(makeMesh('ferryman_sign_board', makeRoundedBox(0.68 * S, 0.44 * S, 0.09 * S, 0.02 * S, 2, 2.5), matPlank));
        signBoard.position.set(signX, signBarY - 0.44 * S, signZ);
        animGroup.add(signBoard);

        for (const dx of [-0.20 * S, 0.20 * S]) {
            makeStrutBetween(`sign_chain_${dx > 0 ? 'l' : 'r'}`,
                [signX + dx, signBarY, signZ],
                [signX + dx, signBarY - 0.24 * S, signZ],
                0.012 * S, matIron, { parent: animGroup, embed: 0.018 * S });
        }

        const anchorSignMat = makeCanvasDecal('mat_ferry_sign_anchor', (ctx2d, w, h) => {
            drawCivilizationMotif(ctx2d, w, h, 'maritime_anchor', { bgColor: pal.plank, primaryColor: '#FFF4E0', accentColor: pal.awning });
        }, { width: 512, height: 512, roughness: 0.44, metalness: 0.12 });
        mountSurfaceDecal('sign_anchor_front', signBoard, anchorSignMat, [0.56 * S, 0.36 * S], { face: '+z', surfaceOffset: 0.005 * S, parent: animGroup });
        mountSurfaceDecal('sign_anchor_back', signBoard, anchorSignMat, [0.56 * S, 0.36 * S], { face: '-z', surfaceOffset: 0.005 * S, parent: animGroup });

        // Mooring bollard + coiled rope on front-left corner of pier plinth (strictly inside plinth)
        const bolX = L.plinthW * 0.5 - 0.32 * S;
        const bolZ = L.plinthD * 0.5 - 0.34 * S;
        const rBol = 0.145 * S;
        const bollard = markNamedPart(makeMesh('dock_mooring_bollard', makeLatheProfile([
            [0, 0], [rBol * 1.18, 0], [rBol * 1.05, 0.08 * S], [rBol * 0.92, 0.52 * S],
            [rBol * 1.16, 0.58 * S], [rBol * 1.12, 0.68 * S], [0, 0.70 * S]
        ], 14), matDarkWood));
        bollard.position.set(bolX, L.deckTopY - 0.04 * S, bolZ);
        const bolPin = makeMesh('bollard_cross_pin', makeRoundedBox(0.42 * S, 0.065 * S, 0.065 * S, 0.018 * S, 1, 2.5), matIron);
        bolPin.position.set(bolX, L.deckTopY + 0.48 * S, bolZ);
        bolPin.rotation.y = 0.45;
        animGroup.add(bollard, bolPin);

        const rCoil = 0.21 * S;
        for (let c = 0; c < 3; c++) {
            const pts = [];
            const segs = 18;
            const cy = L.deckTopY + 0.04 * S + c * 0.065 * S;
            for (let j = 0; j < segs; j++) {
                const a = (j / segs) * Math.PI * 2;
                const rr = rCoil - c * 0.014 * S;
                pts.push([bolX + Math.cos(a) * rr, cy, bolZ + Math.sin(a) * rr]);
            }
            const coilMesh = makeMesh(`mooring_rope_coil_${c + 1}`, makeTaperedTube(pts, 0.036 * S, 20, 8, { closed: true }), matRope);
            animGroup.add(coilMesh);
        }

        // Dockside wooden barrel & cargo crate on front-right deck (clamped inside plinth)
        const barX = -(L.plinthW * 0.5 - 0.46 * S);
        const barZ = L.plinthD * 0.5 - 0.50 * S;
        const rBarrel = 0.27 * S;
        const barrel = markNamedPart(makeMesh('dock_supply_barrel', makeLatheProfile([
            [0, 0], [rBarrel * 0.84, 0], [rBarrel * 0.98, 0.18 * S], [rBarrel, 0.36 * S],
            [rBarrel * 0.98, 0.54 * S], [rBarrel * 0.84, 0.72 * S], [0, 0.72 * S]
        ], 16), matPlank));
        barrel.position.set(barX, L.deckTopY - 0.015 * S, barZ);
        animGroup.add(barrel);

        for (const [hi, hy] of [[1, 0.16 * S], [2, 0.56 * S]]) {
            const hoopPts = [];
            for (let j = 0; j < 18; j++) {
                const a = (j / 18) * Math.PI * 2;
                hoopPts.push([barX + Math.cos(a) * (rBarrel * 0.99), L.deckTopY + hy, barZ + Math.sin(a) * (rBarrel * 0.99)]);
            }
            animGroup.add(makeMesh(`barrel_iron_hoop_${hi}`, makeTaperedTube(hoopPts, 0.018 * S, 18, 6, { closed: true }), matIron));
        }

        const crateX = -(L.plinthW * 0.5 - 0.42 * S);
        const crateZ = L.stallCenterZ + 0.12 * S;
        const crate = makeMesh('dock_cargo_crate', makeRoundedBox(0.54 * S, 0.48 * S, 0.54 * S, 0.03 * S, 2, 2.5), matDarkWood);
        crate.position.set(crateX, L.deckTopY + 0.23 * S, crateZ);
        crate.rotation.y = 0.18;
        animGroup.add(crate);

        // Pair of leaning wooden ferry oars against the right (-X) wall
        const paddlePts = [[-0.04 * S, 0], [-0.11 * S, 0.14 * S], [-0.10 * S, 0.58 * S], [0, 0.64 * S], [0.10 * S, 0.58 * S], [0.11 * S, 0.14 * S], [0.04 * S, 0]];
        const paddleGeo = makeBeveledExtrude(paddlePts, 0.032 * S, 0.008 * S, { axis: 'z', cornerRadius: 0.015 * S });
        for (const [oi, dz, tiltZ] of [[1, -0.34 * S, 0.18], [2, -0.14 * S, 0.15]]) {
            const oarX = -(postHalfX + 0.22 * S);
            const oarZ = L.stallCenterZ + dz;
            makeStrutBetween(`ferry_oar_shaft_${oi}`,
                [oarX - 0.12 * S, L.deckTopY - 0.01 * S, oarZ],
                [oarX + 0.16 * S, L.deckTopY + 1.82 * S, oarZ],
                0.026 * S, matPlank, { parent: animGroup, embed: 0.02 * S });
            const blade = makeMesh(`ferry_oar_blade_${oi}`, paddleGeo, matAwning);
            blade.position.set(oarX + 0.10 * S, L.deckTopY + 1.38 * S, oarZ);
            blade.rotation.set(0, Math.PI * 0.5, -tiltZ);
            animGroup.add(blade);
        }
        paddleGeo.dispose();

        // Hanging lifebuoy ring on left (+X) exterior side half-wall
        const buoyX = postHalfX + 0.13 * S;
        const buoyY = L.deckTopY + 0.52 * S;
        const buoyZ = L.stallCenterZ;
        const rBuoy = 0.24 * S;
        const buoyPts = [];
        for (let j = 0; j < 20; j++) {
            const a = (j / 20) * Math.PI * 2;
            buoyPts.push([buoyX, buoyY + Math.cos(a) * rBuoy, buoyZ + Math.sin(a) * rBuoy]);
        }
        const buoyRing = markNamedPart(makeMesh('stall_lifebuoy_ring', makeTaperedTube(buoyPts, 0.062 * S, 24, 10, { closed: true }), matCream));
        animGroup.add(buoyRing);

        const strapGeo = makeRoundedBox(0.14 * S, 0.08 * S, 0.14 * S, 0.02 * S, 1, 2.5);
        for (let s = 0; s < 4; s++) {
            const a = s * Math.PI * 0.5;
            const st = makeMesh(`lifebuoy_band_${s + 1}`, strapGeo, matBuoyRed);
            st.position.set(buoyX, buoyY + Math.cos(a) * rBuoy, buoyZ + Math.sin(a) * rBuoy);
            animGroup.add(st);
        }
        strapGeo.dispose();
        makeStrutBetween('lifebuoy_peg', [postHalfX + 0.04 * S, buoyY + rBuoy, buoyZ], [buoyX + 0.06 * S, buoyY + rBuoy, buoyZ], 0.022 * S, matIron, { parent: animGroup, embed: 0.02 * S });
    }

    // ---- 7. Sockets & Analytical Colliders ----
    addSocket('front_entry', animGroup, [0, L.deckTopY, L.plinthD * 0.5 - 0.10 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('roof_mount', animGroup, [0, roofBaseY + L.pitchH + 0.16 * S, L.stallCenterZ], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('tabletop_center', animGroup, [0, counterSurfaceY, counterZ + 0.10 * S], [0, 0, 0], { accepts: ['pickup', 'prop_small', 'tome'] });

    addAutoCollider([plinth, backWall, counterBody, counterTop], { name: 'col_stall_base', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider([roofMesh, ridgeBeam], { name: 'col_stall_roof', type: 'box', parentNode: animGroup, layer: 'architecture' });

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