// Asset: scifi_corridor_corner | Pack: modular_building_kit | OpenPoly3D V1.0 Recipe
// 2m-grid 90-degree modular sci-fi corridor corner with chamfered bulkhead, recessed bays, curved conduits, and ceiling canopy.
export const meta = {
    id: 'scifi_corridor_corner',
    name: 'Modular Sci-Fi Corridor Corner',
    pack: 'modular_building_kit',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'corridor_corner_90', 'tiling_wall'],
    sceneTags: ['scifi', 'corridor', 'corner', 'modular', 'spaceship', 'station', 'bulkhead'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'orbital_white', options: ['orbital_white', 'titanium_bulkhead', 'mars_outpost'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wallHeight: { type: 'number', group: 'proportion', default: 3.0, min: 2.6, max: 3.4, step: 0.2 },
        hasCeilingCanopy: { type: 'boolean', group: 'structure', default: true },
        hasConduitPipes: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Orbital Station Corner', values: { colorway: 'orbital_white', accentColor: '', wallHeight: 3.0, hasCeilingCanopy: true, hasConduitPipes: true, nightMode: false } },
        compact_min: { label: 'Open Low Deck Corner', values: { colorway: 'orbital_white', accentColor: '', wallHeight: 2.6, hasCeilingCanopy: false, hasConduitPipes: false, nightMode: false } },
        grand_max: { label: 'Heavy Starship Bulkhead', values: { colorway: 'titanium_bulkhead', accentColor: '', wallHeight: 3.4, hasCeilingCanopy: true, hasConduitPipes: true, nightMode: false } },
        night_or_state: { label: 'Red-Alert / Night Shift', values: { colorway: 'titanium_bulkhead', accentColor: '#00E5FF', wallHeight: 3.0, hasCeilingCanopy: true, hasConduitPipes: false, nightMode: true } },
        alt_silhouette: { label: 'Mars Outpost Open Pipe', values: { colorway: 'mars_outpost', accentColor: '#FF9E2C', wallHeight: 3.2, hasCeilingCanopy: false, hasConduitPipes: true, nightMode: false } }
    },
    relatedAssets: ['scifi_corridor_straight', 'scifi_airlock_door', 'scifi_corridor_t_junction', 'scifi_wall_terminal'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeCanvasDecal, mountSurfaceDecal,
        makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeTaperedTube,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['orbital_white', 'titanium_bulkhead', 'mars_outpost'], 'orbital_white');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wallHeight = clamp(options.wallHeight, 2.6, 3.4, 3.0);
    const hasCeilingCanopy = options.hasCeilingCanopy !== undefined ? Boolean(options.hasCeilingCanopy) : true;
    const hasConduitPipes = options.hasConduitPipes !== undefined ? Boolean(options.hasConduitPipes) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, wallHeight, hasCeilingCanopy, hasConduitPipes, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        orbital_white: {
            hull: '#DDE4EC', trim: '#4B5563', deck: '#303742',
            metal: '#9BA7B6', pipe: '#D4A24C', hazard: '#F59E0B',
            led: '#00E5FF', glass: '#8FD3F4'
        },
        titanium_bulkhead: {
            hull: '#5E6876', trim: '#383F4B', deck: '#292F38',
            metal: '#AEB9C6', pipe: '#C88D44', hazard: '#EAB308',
            led: '#FF9E2C', glass: '#7CC6E8'
        },
        mars_outpost: {
            hull: '#D4C4AE', trim: '#8A4832', deck: '#2E3239',
            metal: '#7D8794', pipe: '#C99642', hazard: '#F59E0B',
            led: '#22D3A6', glass: '#8AD8C8'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.orbital_white;
    const ledHex = resolveHex(accentColor, pal.led);

    const L = strictLayout({
        tileW: 2.0,
        tileD: 2.0,
        wallH: wallHeight,
        floorH: 0.14,
        wallOuter: 0.94,
        wallInner: 0.70,
        wallT: 0.24,
        dadoH: 0.56,
        corniceH: 0.24,
        hasCeilingCanopy,
        hasConduitPipes
    });

    const matHull = makeMat('mat_corridor_hull', 'primary_surface', {
        color: pal.hull, roughness: 0.50, metalness: 0.10,
        microTexture: true, microKind: 'panel_lines', aoYRange: [0, L.wallH]
    });
    const matTrim = makeMat('mat_corridor_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.68, metalness: 0.14,
        aoYRange: [0, L.wallH]
    });
    const matDeck = makeMat('mat_corridor_deck', 'stone_mineral', {
        color: pal.deck, roughness: 0.88, metalness: 0.04,
        microTexture: true, microKind: 'rubber'
    });
    const matMetal = makeMat('mat_corridor_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88,
        aoYRange: [0, L.wallH]
    });
    const matPipe = makeMat('mat_corridor_pipe', 'metal_hardware', {
        color: pal.pipe, roughness: 0.26, metalness: 0.58, hdrMetalness: 0.90
    });
    const matHazard = makeMat('mat_corridor_hazard', 'secondary_trim', {
        color: pal.hazard, roughness: 0.56, metalness: 0.08
    });
    const matGlass = makeMat('mat_corridor_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.10, metalness: 0.15,
        transparent: true, opacity: 0.42, depthWrite: false
    });
    const matLed = makeMat('mat_corridor_led', 'emissive_core', {
        color: ledHex, roughness: 0.14, metalness: 0.05,
        emissive: ledHex, emissiveIntensity: nightMode ? 1.85 : 0.45,
        dayEmissive: ledHex, dayEmissiveIntensity: 0.45,
        nightEmissive: ledHex, nightEmissiveIntensity: 1.85,
        nightUseAccent: true
    });

    const matSectorDecal = makeCanvasDecal('mat_sector_decal', (ctx, w, h) => {
        ctx.fillStyle = '#1E2530';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#00E5FF';
        ctx.lineWidth = 8;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = '#F59E0B';
        ctx.fillRect(24, 24, 18, h - 48);
        ctx.fillStyle = '#EAF2FA';
        ctx.font = 'bold 64px monospace';
        ctx.fillText('SEC-04', 60, 104, w - 90);
        ctx.fillStyle = '#00E5FF';
        ctx.font = 'bold 34px monospace';
        ctx.fillText('AIRLOCK B  >>', 60, 166, w - 90);
        ctx.fillStyle = '#94A3B8';
        for (let i = 0; i < 12; i++) {
            const bw = (i % 3 === 0) ? 14 : 7;
            ctx.fillRect(60 + i * 24, 192, bw, 28);
        }
    }, {
        width: 512, height: 256, roughness: 0.32, metalness: 0.10, transparent: false,
        dayEmissive: '#103040', dayEmissiveIntensity: 0.25,
        nightEmissive: ledHex, nightEmissiveIntensity: 0.75, nightUseAccent: true
    });

    const matHullDecal = makeCanvasDecal('mat_hull_stencil', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#F59E0B';
        ctx.fillRect(20, 26, w - 40, 16);
        ctx.fillStyle = '#E2E8F0';
        ctx.font = 'bold 74px monospace';
        ctx.fillText('MOD-C90', 26, 134, w - 52);
        ctx.fillStyle = '#94A3B8';
        ctx.font = 'bold 36px monospace';
        ctx.fillText('HULL FRAME // 04', 28, 196, w - 56);
    }, { width: 512, height: 256, roughness: 0.62, metalness: 0.06, transparent: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.orbital_white;
        const lHex = rHex(applied.accentColor, p.led);
        if (matByName.mat_corridor_hull) matByName.mat_corridor_hull.color.set(p.hull);
        if (matByName.mat_corridor_trim) matByName.mat_corridor_trim.color.set(p.trim);
        if (matByName.mat_corridor_deck) matByName.mat_corridor_deck.color.set(p.deck);
        if (matByName.mat_corridor_metal) matByName.mat_corridor_metal.color.set(p.metal);
        if (matByName.mat_corridor_pipe) matByName.mat_corridor_pipe.color.set(p.pipe);
        if (matByName.mat_corridor_hazard) matByName.mat_corridor_hazard.color.set(p.hazard);
        if (matByName.mat_corridor_glass) matByName.mat_corridor_glass.color.set(p.glass);
        if (matByName.mat_corridor_led) {
            matByName.mat_corridor_led.color.set(lHex);
            setDayEmissive(matByName.mat_corridor_led, lHex, 0.45);
            setNightEmissive(matByName.mat_corridor_led, lHex, 1.85);
        }
        if (matByName.mat_sector_decal) {
            setNightEmissive(matByName.mat_sector_decal, lHex, 0.75);
        }
    });

    const smooth = roleProfile.smoothness || 2.4;
    const upperWallH = L.wallH - L.floorH;

    // 1. Primary 2.000m x 2.000m Floor Deck Slab (flat mating edges on X & Z)
    const deckBase = markNamedPart(makeMesh(
        'deck_base_slab',
        makeRoundedBox(L.tileW, L.floorH, L.tileD, 0.008, { segments: 1, smoothness: smooth, flatAxes: ['x', 'z'] }),
        matDeck
    ));
    deckBase.position.set(0, L.floorH * 0.5, 0);
    animGroup.add(deckBase);

    // Raised metallic deck grating plates + recessed floor guide strips
    const deckPlateCenter = markNamedPart(makeMesh('deck_grate_center', bakeConvexEdgeHighlight(makeRoundedBox(0.92, 0.026, 0.92, 0.008, 1, 2.4)), matMetal));
    deckPlateCenter.position.set(0.14, L.floorH + 0.005, 0.14);
    animGroup.add(deckPlateCenter);

    const deckPlateEast = makeMesh('deck_grate_east', makeRoundedBox(0.34, 0.024, 0.86, 0.006, 1, 2.4), matTrim);
    deckPlateEast.position.set(0.80, L.floorH + 0.004, 0.14);
    const deckPlateSouth = makeMesh('deck_grate_south', makeRoundedBox(0.86, 0.024, 0.34, 0.006, 1, 2.4), matTrim);
    deckPlateSouth.position.set(0.14, L.floorH + 0.004, 0.80);
    animGroup.add(deckPlateEast, deckPlateSouth);

    const slatGeoX = makeRoundedBox(0.76, 0.014, 0.055, 0.004, 1, 2.4);
    for (let i = 0; i < 4; i++) {
        const slat = makeMesh(`deck_tread_${i + 1}`, slatGeoX, matTrim);
        slat.position.set(0.14, L.floorH + 0.018, -0.16 + i * 0.20);
        animGroup.add(slat);
    }
    slatGeoX.dispose();

    const floorLedX = makeMesh('floor_guide_led_x', makeRoundedBox(1.18, 0.014, 0.042, 0.004, 1, 2.4), matLed, false);
    floorLedX.position.set(0.34, L.floorH + 0.007, -0.44);
    const floorLedZ = makeMesh('floor_guide_led_z', makeRoundedBox(0.042, 0.014, 1.18, 0.004, 1, 2.4), matLed, false);
    floorLedZ.position.set(-0.44, L.floorH + 0.007, 0.34);
    animGroup.add(floorLedX, floorLedZ);

    // 2. Primary Outer L-Walls (-Z back bulkhead & -X side bulkhead, zero overlap)
    const backWallW = 1.94;
    const wallBack = markNamedPart(makeMesh(
        'wall_back_bulkhead',
        makeRoundedBox(backWallW, upperWallH, L.wallT, 0.010, { segments: 1, smoothness: smooth, flatAxes: ['x', 'z'] }),
        matHull
    ));
    wallBack.position.set(1.0 - backWallW * 0.5, L.floorH + upperWallH * 0.5, -L.wallOuter + L.wallT * 0.5);
    animGroup.add(wallBack);

    const sideWallD = 1.70;
    const wallSide = markNamedPart(makeMesh(
        'wall_side_bulkhead',
        makeRoundedBox(L.wallT, upperWallH, sideWallD, 0.010, { segments: 1, smoothness: smooth, flatAxes: ['x', 'z'] }),
        matHull
    ));
    wallSide.position.set(-L.wallOuter + L.wallT * 0.5, L.floorH + upperWallH * 0.5, 1.0 - sideWallD * 0.5);
    animGroup.add(wallSide);

    // 3. Chamfered 45-Degree Inner Corner Bulkhead Pillar + Recessed Status Console
    const cornerPillar = markNamedPart(makeMesh(
        'corner_chamfer_pillar',
        bakeConvexEdgeHighlight(makeRoundedBox(0.58, upperWallH - 0.02, 0.22, 0.016, 2, 2.5)),
        matTrim
    ));
    cornerPillar.position.set(-0.62, L.floorH + upperWallH * 0.5, -0.62);
    cornerPillar.rotation.y = Math.PI * 0.25;
    animGroup.add(cornerPillar);

    const cornerConsole = markNamedPart(makeMesh(
        'corner_status_console',
        makeRecessedPanel(0.40, 0.62, 0.08, 0.045, 0.045, 0.008, { face: '+z' }),
        matMetal
    ));
    cornerConsole.position.set(-0.54, 1.46, -0.54);
    cornerConsole.rotation.y = Math.PI * 0.25;
    animGroup.add(cornerConsole);

    const cornerScreen = makeMesh('corner_screen_plate', makeRoundedBox(0.30, 0.18, 0.024, 0.004, 1, 2.4), matTrim);
    cornerScreen.position.set(-0.53, 1.54, -0.53);
    cornerScreen.rotation.y = Math.PI * 0.25;
    animGroup.add(cornerScreen);
    mountSurfaceDecal('decal_sector_sign', cornerScreen, matSectorDecal, [0.27, 0.14], {
        face: '+z', surfaceOffset: 0.0045, conformToSurface: false
    });

    const cornerLedBar = makeMesh('corner_led_bar', makeRoundedBox(0.048, upperWallH * 0.36, 0.026, 0.006, 1, 2.4), matLed, false);
    cornerLedBar.position.set(-0.525, L.wallH - 0.72, -0.525);
    cornerLedBar.rotation.y = Math.PI * 0.25;
    animGroup.add(cornerLedBar);

    // 4. 3-Tier Interior Architecture (Dado + Recessed Bays + Rib Arches + Cornice)
    const dadoBack = makeMesh('dado_back_kickplate', makeRoundedBox(1.42, L.dadoH, 0.056, 0.010, 1, 2.5), matTrim);
    dadoBack.position.set(0.24, L.floorH + L.dadoH * 0.5, -L.wallInner + 0.020);
    const dadoSide = makeMesh('dado_side_kickplate', makeRoundedBox(0.056, L.dadoH, 1.42, 0.010, 1, 2.5), matTrim);
    dadoSide.position.set(-L.wallInner + 0.020, L.floorH + L.dadoH * 0.5, 0.24);
    animGroup.add(dadoBack, dadoSide);

    const bayBack = markNamedPart(makeMesh(
        'bay_back_recessed',
        makeRecessedPanel(1.04, 1.14, 0.088, 0.068, 0.052, 0.010, { face: '+z' }),
        matHull
    ));
    bayBack.position.set(0.26, 1.44, -L.wallInner + 0.044);
    animGroup.add(bayBack);

    const baySide = markNamedPart(makeMesh(
        'bay_side_recessed',
        makeRecessedPanel(0.088, 1.14, 1.04, 0.068, 0.052, 0.010, { upAxis: '+x' }),
        matHull
    ));
    baySide.position.set(-L.wallInner + 0.044, 1.44, 0.26);
    animGroup.add(baySide);

    // Inset horizontal louver fins inside both recessed bays
    const louverBackGeo = makeRoundedBox(0.84, 0.036, 0.028, 0.004, 1, 2.4);
    const louverSideGeo = makeRoundedBox(0.028, 0.036, 0.84, 0.004, 1, 2.4);
    for (let i = 0; i < 3; i++) {
        const ly = 1.16 + i * 0.26;
        const lb = makeMesh(`bay_back_louver_${i + 1}`, louverBackGeo, matMetal);
        lb.position.set(0.26, ly, -L.wallInner + 0.048);
        const ls = makeMesh(`bay_side_louver_${i + 1}`, louverSideGeo, matMetal);
        ls.position.set(-L.wallInner + 0.048, ly, 0.26);
        animGroup.add(lb, ls);
    }
    louverBackGeo.dispose();
    louverSideGeo.dispose();

    // Sculpted chamfered bulkhead ribs (2 on back wall, 2 on side wall, strictly inside [-0.96, +0.96])
    const ribPts = [
        [0, 0], [0.16, 0], [0.16, 0.42], [0.11, 0.56],
        [0.11, upperWallH - 0.52], [0.18, upperWallH - 0.34], [0.18, upperWallH], [0, upperWallH]
    ];
    const ribGeoBack = bakeConvexEdgeHighlight(makeBeveledExtrude(ribPts, 0.13, 0.012, { axis: 'x', cornerRadius: 0.010 }));
    for (const [idx, rx] of [-0.28, 0.88].entries()) {
        const rib = markNamedPart(makeMesh(`bulkhead_rib_back_${idx + 1}`, ribGeoBack, matMetal));
        rib.position.set(rx, L.floorH, -L.wallInner);
        animGroup.add(rib);
    }
    ribGeoBack.dispose();

    const ribGeoSide = bakeConvexEdgeHighlight(makeBeveledExtrude(ribPts, 0.13, 0.012, { axis: 'z', cornerRadius: 0.010 }));
    for (const [idx, rz] of [-0.28, 0.88].entries()) {
        const rib = markNamedPart(makeMesh(`bulkhead_rib_side_${idx + 1}`, ribGeoSide, matMetal));
        rib.position.set(-L.wallInner, L.floorH, rz);
        animGroup.add(rib);
    }
    ribGeoSide.dispose();

    // Upper cornice headers + recessed LED light bars
    const corniceBack = markNamedPart(makeMesh('cornice_back_beam', makeRoundedBox(1.48, L.corniceH, 0.11, 0.012, 1, 2.5), matTrim));
    corniceBack.position.set(0.24, L.wallH - L.corniceH * 0.5, -L.wallInner + 0.048);
    const corniceSide = markNamedPart(makeMesh('cornice_side_beam', makeRoundedBox(0.11, L.corniceH, 1.48, 0.012, 1, 2.5), matTrim));
    corniceSide.position.set(-L.wallInner + 0.048, L.wallH - L.corniceH * 0.5, 0.24);
    animGroup.add(corniceBack, corniceSide);

    const ledY = L.wallH - L.corniceH - 0.055;
    const ledBack = makeMesh('led_strip_back', makeRoundedBox(1.06, 0.042, 0.030, 0.005, 1, 2.4), matLed, false);
    ledBack.position.set(0.26, ledY, -L.wallInner + 0.022);
    const ledSide = makeMesh('led_strip_side', makeRoundedBox(0.030, 0.042, 1.06, 0.005, 1, 2.4), matLed, false);
    ledSide.position.set(-L.wallInner + 0.022, ledY, 0.26);
    animGroup.add(ledBack, ledSide);

    // 5. Inner Corner Stanchion / Armored Bumper Bollard (+X, +Z inner turn anchor)
    const bollardBase = markNamedPart(makeMesh('inner_corner_bollard', bakeConvexEdgeHighlight(makeRoundedBox(0.32, 0.44, 0.32, 0.022, 2, 2.4)), matTrim));
    bollardBase.position.set(0.81, L.floorH + 0.21, 0.81);
    const bollardHazard = makeMesh('inner_corner_hazard_band', makeRoundedBox(0.34, 0.075, 0.34, 0.012, 1, 2.4), matHazard);
    bollardHazard.position.set(0.81, L.floorH + 0.30, 0.81);
    const bollardCap = makeMesh('inner_corner_cap', makeRoundedBox(0.24, 0.055, 0.24, 0.014, 1, 2.4), matMetal);
    bollardCap.position.set(0.81, L.floorH + 0.44, 0.81);
    const bollardBeacon = makeMesh('inner_corner_beacon', makeRoundedBox(0.14, 0.028, 0.14, 0.008, 1, 2.4), matLed, false);
    bollardBeacon.position.set(0.81, L.floorH + 0.475, 0.81);
    animGroup.add(bollardBase, bollardHazard, bollardCap, bollardBeacon);

    // 6. Back-3/4 Exterior Hull Armor & Buttresses (strictly inside [-0.996, +0.996])
    const extCornerPost = markNamedPart(makeMesh('ext_corner_armor_post', bakeConvexEdgeHighlight(makeRoundedBox(0.11, upperWallH - 0.02, 0.11, 0.012, 1, 2.4)), matTrim));
    extCornerPost.position.set(-0.935, L.floorH + upperWallH * 0.5, -0.935);
    animGroup.add(extCornerPost);

    const extRibGeoZ = makeRoundedBox(0.14, upperWallH - 0.16, 0.046, 0.008, 1, 2.4);
    for (const [idx, rx] of [-0.36, 0.46].entries()) {
        const er = makeMesh(`ext_back_buttress_${idx + 1}`, extRibGeoZ, matMetal);
        er.position.set(rx, L.floorH + upperWallH * 0.5, -L.wallOuter - 0.020);
        animGroup.add(er);
    }
    extRibGeoZ.dispose();

    const extRibGeoX = makeRoundedBox(0.046, upperWallH - 0.16, 0.14, 0.008, 1, 2.4);
    for (const [idx, rz] of [-0.36, 0.46].entries()) {
        const er = makeMesh(`ext_side_buttress_${idx + 1}`, extRibGeoX, matMetal);
        er.position.set(-L.wallOuter - 0.020, L.floorH + upperWallH * 0.5, rz);
        animGroup.add(er);
    }
    extRibGeoX.dispose();

    mountSurfaceDecal('decal_hull_back', wallBack, matHullDecal, [0.68, 0.34], {
        face: '-z', surfaceOffset: 0.0045, offsetUV: [0.06, 0.20]
    });

    // 7. Structure Knob 1: Overhead Ceiling Canopy & Corner Light Fixture
    if (L.hasCeilingCanopy) {
        const ceilY = L.wallH - 0.08;
        const ceilBack = markNamedPart(makeMesh('ceiling_canopy_back', makeRoundedBox(1.88, 0.14, 0.72, 0.012, 1, 2.5), matTrim));
        ceilBack.position.set(0.04, ceilY, -0.58);
        const ceilSide = markNamedPart(makeMesh('ceiling_canopy_side', makeRoundedBox(0.72, 0.14, 1.16, 0.012, 1, 2.5), matTrim));
        ceilSide.position.set(-0.58, ceilY, 0.36);
        const ceilDiag = makeMesh('ceiling_diag_beam', bakeConvexEdgeHighlight(makeRoundedBox(1.26, 0.11, 0.18, 0.012, 1, 2.5)), matMetal);
        ceilDiag.position.set(-0.08, L.wallH - 0.14, -0.08);
        ceilDiag.rotation.y = Math.PI * 0.25;
        const ceilLightHousing = makeMesh('ceiling_light_housing', makeRoundedBox(0.68, 0.048, 0.18, 0.010, 1, 2.4), matTrim);
        ceilLightHousing.position.set(-0.18, L.wallH - 0.18, -0.18);
        ceilLightHousing.rotation.y = Math.PI * 0.25;
        const ceilLightLens = makeMesh('ceiling_light_lens', makeRoundedBox(0.56, 0.024, 0.11, 0.006, 1, 2.4), matGlass, false);
        ceilLightLens.position.set(-0.18, L.wallH - 0.206, -0.18);
        ceilLightLens.rotation.y = Math.PI * 0.25;
        const ceilLightCore = makeMesh('ceiling_light_core', makeRoundedBox(0.50, 0.018, 0.075, 0.004, 1, 2.4), matLed, false);
        ceilLightCore.position.set(-0.18, L.wallH - 0.194, -0.18);
        ceilLightCore.rotation.y = Math.PI * 0.25;
        animGroup.add(ceilBack, ceilSide, ceilDiag, ceilLightHousing, ceilLightLens, ceilLightCore);
    }

    // 8. Structure Knob 2: Curved 90-Degree Corner Coolant & Power Conduit Pipes
    if (L.hasConduitPipes) {
        const pipeY1 = L.wallH - L.corniceH - 0.24;
        const pipeY2 = pipeY1 - 0.12;
        const makeCornerPipePts = (py, inset) => [
            [0.92, py, -L.wallInner + inset],
            [-0.22, py, -L.wallInner + inset],
            [-0.46, py, -0.58],
            [-0.58, py, -0.46],
            [-L.wallInner + inset, py, -0.22],
            [-L.wallInner + inset, py, 0.92]
        ];
        const rPipeMain = 0.036;
        const rPipeSub = 0.024;
        const pipeUpper = markNamedPart(makeMesh('conduit_pipe_upper', makeTaperedTube(makeCornerPipePts(pipeY1, 0.065), rPipeMain, 24, 8), matPipe));
        const pipeLower = markNamedPart(makeMesh('conduit_pipe_lower', makeTaperedTube(makeCornerPipePts(pipeY2, 0.058), rPipeSub, 24, 8), matMetal));
        animGroup.add(pipeUpper, pipeLower);

        const clampGeoZ = makeRoundedBox(0.055, 0.20, 0.095, 0.008, 1, 2.4);
        for (const [idx, cx] of [0.02, 0.62].entries()) {
            const cl = makeMesh(`conduit_clamp_back_${idx + 1}`, clampGeoZ, matTrim);
            cl.position.set(cx, (pipeY1 + pipeY2) * 0.5, -L.wallInner + 0.048);
            animGroup.add(cl);
        }
        clampGeoZ.dispose();

        const clampGeoX = makeRoundedBox(0.095, 0.20, 0.055, 0.008, 1, 2.4);
        for (const [idx, cz] of [0.02, 0.62].entries()) {
            const cl = makeMesh(`conduit_clamp_side_${idx + 1}`, clampGeoX, matTrim);
            cl.position.set(-L.wallInner + 0.048, (pipeY1 + pipeY2) * 0.5, cz);
            animGroup.add(cl);
        }
        clampGeoX.dispose();

        const extPipe = makeMesh('ext_hull_conduit', makeTaperedTube([
            [-0.82, 0.68, -L.wallOuter - 0.026],
            [0.82, 0.68, -L.wallOuter - 0.026]
        ], 0.024, 10, 8), matPipe);
        animGroup.add(extPipe);
    }

    // 9. Standard Modular Sockets & Walkable L-Corridor Colliders (3 boxes)
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('front_entry', animGroup, [0, 0, 1.0], [0, 0, 0], { accepts: ['modular_wall'] });
    addSocket('wall_mount', animGroup, [-0.50, 1.46, -0.50], [0, Math.PI * 0.25, 0], { accepts: ['prop_small', 'vfx_status'] });

    addAutoCollider(deckBase, { name: 'col_corridor_deck', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(wallBack, { name: 'col_corridor_wall_back', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(wallSide, { name: 'col_corridor_wall_side', type: 'box', parentNode: animGroup, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}