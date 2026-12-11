// Asset: train_station_platform_shelter | Pack: railway_metro_pack | OpenPoly3D V1.0 Recipe
// Modular 6m heavy-rail commuter platform shelter with cantilevered steel canopy, glazed windbreak, tactile edge & station signage.
// Archetype: road_track_bridge | Rig: static_diorama | Pivot: bottom-center | GridSnap: 6.0m

export const meta = {
    id: 'train_station_platform_shelter',
    name: 'Train Station Platform Shelter',
    pack: 'railway_metro_pack',
    archetype: 'road_track_bridge',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 6.0,
    placement: { surface: 'floor', clearanceRadius: 3.0, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_road_6m', 'tiling_surface', 'night_lighting', 'commuter_seating'],
    sceneTags: ['railway', 'metro', 'train', 'station', 'platform', 'shelter', 'modular', 'transit'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 42, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'metro_steel', options: ['metro_steel', 'heritage_green', 'shinkansen_white'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        canopyHeight: { type: 'number', group: 'proportion', default: 2.85, min: 2.55, max: 3.25, step: 0.1 },
        bayCount: { type: 'number', group: 'structure', default: 3, min: 2, max: 4, step: 1 },
        hasBenchAndBoard: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Metro Steel Platform', values: { colorway: 'metro_steel', accentColor: '', canopyHeight: 2.85, bayCount: 3, hasBenchAndBoard: true, nightMode: false } },
        compact_min: { label: 'Compact Express Stop', values: { colorway: 'metro_steel', accentColor: '', canopyHeight: 2.55, bayCount: 2, hasBenchAndBoard: false, nightMode: false } },
        grand_max: { label: 'Grand Heritage Terminal', values: { colorway: 'heritage_green', accentColor: '', canopyHeight: 3.25, bayCount: 4, hasBenchAndBoard: true, nightMode: false } },
        night_or_state: { label: 'Night Shinkansen Deck', values: { colorway: 'shinkansen_white', accentColor: '#00E5FF', canopyHeight: 2.95, bayCount: 3, hasBenchAndBoard: true, nightMode: true } },
        alt_silhouette: { label: 'Open Heritage Canopy', values: { colorway: 'heritage_green', accentColor: '#FF9E2C', canopyHeight: 3.05, bayCount: 3, hasBenchAndBoard: false, nightMode: false } }
    },
    relatedAssets: ['straight_ballast_rail_track', 'metro_ticket_gate_array', 'elevated_rail_viaduct_span', 'commuter_electric_train_car'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeTaperedTube, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['metro_steel', 'heritage_green', 'shinkansen_white'], 'metro_steel');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const canopyHeight = clamp(options.canopyHeight, 2.55, 3.25, 2.85);
    const bayCount = clampInt(options.bayCount, 2, 4, 3);
    const hasBenchAndBoard = options.hasBenchAndBoard !== undefined ? Boolean(options.hasBenchAndBoard) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, canopyHeight, bayCount, hasBenchAndBoard, nightMode });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        metro_steel: {
            steel: '#3E4856', roof: '#5B6778', fascia: '#2C5AA0', concrete: '#9DA4AE',
            coping: '#C6CCD4', ballast: '#5E636B', wood: '#9C6B3F', tactile: '#F2C12E',
            darkMetal: '#2E343D', glass: '#8FD3F4', glow: '#FF9E2C', signBg: '#1C3B70'
        },
        heritage_green: {
            steel: '#2B4C3B', roof: '#3D5E4C', fascia: '#D4A24C', concrete: '#A39C90',
            coping: '#C9C1B4', ballast: '#5D5A54', wood: '#86552E', tactile: '#EAB932',
            darkMetal: '#2B302E', glass: '#A2D9CE', glow: '#FFBE42', signBg: '#1F3A2C'
        },
        shinkansen_white: {
            steel: '#C8D0D8', roof: '#E4E9EE', fascia: '#2667C9', concrete: '#AEB5BE',
            coping: '#D7DCE2', ballast: '#646A73', wood: '#B07B4B', tactile: '#F7CA2A',
            darkMetal: '#39424E', glass: '#9AE0F7', glow: '#00E5FF', signBg: '#18428A'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.metro_steel;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        snap: 6.0,
        foundW: 4.60, foundH: 0.14,
        deckW: 3.70, deckH: 0.37, deckX: -0.35, deckTopY: 0.50,
        copingW: 0.36, copingH: 0.09, copingX: 1.48,
        tactileW: 0.28, tactileH: 0.018, tactileX: 1.10,
        curbW: 0.48, curbH: 0.14, curbX: -1.94, curbTopY: 0.63,
        colX: -1.62, colSpanZ: 5.10,
        canopyH: canopyHeight,
        roofTilt: 0.09,
        roofW: 3.52, roofH: 0.13, roofX: -0.22,
        roofMidY: 0.50 + canopyHeight,
        benchX: -1.16,
        bayCount
    });

    const matConcrete = makeMat('mat_plat_concrete', 'stone_mineral', { color: pal.concrete, roughness: 0.88, metalness: 0.02, weathering: roleProfile.weatheringPreset });
    const matCoping = makeMat('mat_plat_coping', 'stone_mineral', { color: pal.coping, roughness: 0.82, metalness: 0.03 });
    const matBallast = makeMat('mat_plat_ballast', 'stone_mineral', { color: pal.ballast, roughness: 0.91, metalness: 0.02 });
    const matTactile = makeMat('mat_plat_tactile', 'primary_surface', { color: pal.tactile, roughness: 0.68, metalness: 0.02 });
    const matSteel = makeMat('mat_shelter_steel', 'metal_hardware', { color: pal.steel, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88 });
    const matRoof = makeMat('mat_shelter_roof', 'primary_surface', { color: pal.roof, roughness: 0.44, metalness: 0.14, microKind: 'panel_lines' });
    const matFascia = makeMat('mat_shelter_fascia', 'secondary_trim', { color: pal.fascia, roughness: 0.40, metalness: 0.20 });
    const matDarkMetal = makeMat('mat_shelter_dark_metal', 'metal_hardware', { color: pal.darkMetal, roughness: 0.34, metalness: 0.52, hdrMetalness: 0.84 });
    const matWood = makeMat('mat_shelter_wood', 'wood_natural', { color: pal.wood, roughness: 0.72, metalness: 0.02 });
    const matGlass = makeMat('mat_shelter_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.38, depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_shelter_led', 'emissive_core', {
        color: glowHex, roughness: 0.16, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.18,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.metro_steel;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_plat_concrete) matByName.mat_plat_concrete.color.set(p.concrete);
        if (matByName.mat_plat_coping) matByName.mat_plat_coping.color.set(p.coping);
        if (matByName.mat_plat_ballast) matByName.mat_plat_ballast.color.set(p.ballast);
        if (matByName.mat_plat_tactile) matByName.mat_plat_tactile.color.set(p.tactile);
        if (matByName.mat_shelter_steel) matByName.mat_shelter_steel.color.set(p.steel);
        if (matByName.mat_shelter_roof) matByName.mat_shelter_roof.color.set(p.roof);
        if (matByName.mat_shelter_fascia) matByName.mat_shelter_fascia.color.set(p.fascia);
        if (matByName.mat_shelter_dark_metal) matByName.mat_shelter_dark_metal.color.set(p.darkMetal);
        if (matByName.mat_shelter_wood) matByName.mat_shelter_wood.color.set(p.wood);
        if (matByName.mat_shelter_glass) matByName.mat_shelter_glass.color.set(p.glass);
        if (matByName.mat_shelter_led) {
            matByName.mat_shelter_led.color.set(g);
            setDayEmissive(matByName.mat_shelter_led, g, 0.18);
            setNightEmissive(matByName.mat_shelter_led, g, 1.45);
        }
    });

    // 1. 3-Layer Stepped Modular 6.0m Platform Deck (flatAxes: ['z'] for flush end-to-end snap)
    const foundSlab = markNamedPart(makeMesh(
        'platform_foundation_slab',
        makeRoundedBox(L.foundW, L.foundH, L.snap, 0.015, { segments: 1, smoothness: 2.5, flatAxes: ['z'] }),
        matBallast
    ));
    foundSlab.position.set(0, L.foundH * 0.5, 0);
    animGroup.add(foundSlab);

    const deckSlab = markNamedPart(makeMesh(
        'platform_main_deck',
        makeRoundedBox(L.deckW, L.deckH, L.snap, 0.02, { segments: 1, smoothness: 2.5, flatAxes: ['z'] }),
        matConcrete
    ));
    deckSlab.position.set(L.deckX, L.deckTopY - L.deckH * 0.5, 0);
    animGroup.add(deckSlab);

    const copingEdge = markNamedPart(makeMesh(
        'platform_coping_edge',
        makeRoundedBox(L.copingW, L.copingH, L.snap, 0.016, { segments: 1, smoothness: 2.4, flatAxes: ['z'] }),
        matCoping
    ));
    copingEdge.position.set(L.copingX, L.deckTopY - 0.02, 0);
    animGroup.add(copingEdge);

    const rearCurb = markNamedPart(makeMesh(
        'platform_rear_curb',
        makeRoundedBox(L.curbW, L.curbH, L.snap, 0.018, { segments: 1, smoothness: 2.4, flatAxes: ['z'] }),
        matCoping
    ));
    rearCurb.position.set(L.curbX, L.curbTopY - L.curbH * 0.5, 0);
    animGroup.add(rearCurb);

    // Raised solid tactile warning strip (>= 0.018m, no polygonOffset)
    const tactileStrip = markNamedPart(makeMesh(
        'platform_tactile_strip',
        makeRoundedBox(L.tactileW, L.tactileH, L.snap, 0.004, { segments: 1, smoothness: 2.6, flatAxes: ['z'] }),
        matTactile
    ));
    tactileStrip.position.set(L.tactileX, L.deckTopY + L.tactileH * 0.5, 0);
    animGroup.add(tactileStrip);

    const tactileRibGeo = makeRoundedBox(0.20, 0.010, 0.06, 0.003, 1, 2.6);
    const ribCount = L.bayCount * 4;
    for (let i = 0; i < ribCount; i++) {
        const rz = -L.snap * 0.5 + (i + 0.5) * (L.snap / ribCount);
        const rib = makeMesh(`tactile_rib_${i + 1}`, tactileRibGeo, matTactile);
        rib.position.set(L.tactileX, L.deckTopY + L.tactileH + 0.004, rz);
        animGroup.add(rib);
    }
    tactileRibGeo.dispose();

    // Trackside ballast apron & recessed cast-iron drainage grates
    const trackApron = makeMesh(
        'platform_trackside_apron',
        makeRoundedBox(0.72, 0.08, L.snap, 0.012, { segments: 1, smoothness: 2.5, flatAxes: ['z'] }),
        matBallast
    );
    trackApron.position.set(1.90, L.foundH + 0.03, 0);
    animGroup.add(trackApron);

    const drainGeo = makeRecessedPanel(0.32, 0.055, 0.48, 0.04, 0.035, 0.006, { upAxis: '+y' });
    for (const [di, dz] of [[-1.55, 1], [1.55, 2]]) {
        const drain = markNamedPart(makeMesh(`trackside_drain_${dz}`, drainGeo, matDarkMetal));
        drain.position.set(1.92, L.foundH + 0.065, di);
        animGroup.add(drain);
    }
    drainGeo.dispose();

    // Platform edge warning LED studs
    const studGeo = makeRoundedBox(0.07, 0.022, 0.14, 0.006, 1, 2.6);
    for (const sz of [-2.2, -0.75, 0.75, 2.2]) {
        const stud = makeMesh(`platform_edge_stud_${sz}`, studGeo, matGlow, false);
        stud.position.set(L.copingX + 0.09, L.deckTopY + 0.028, sz);
        animGroup.add(stud);
    }
    studGeo.dispose();

    // 2. Cantilevered Steel Columns, Baseplates, Roof Ribs & Knee Braces
    const colPositionsZ = [];
    for (let i = 0; i <= L.bayCount; i++) {
        colPositionsZ.push(-L.colSpanZ * 0.5 + (i / L.bayCount) * L.colSpanZ);
    }

    const colTopYAtCol = L.roofMidY + (L.colX - L.roofX) * Math.sin(L.roofTilt) - 0.04;
    const colH = colTopYAtCol - (L.curbTopY - 0.02);
    const colGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18, colH, 0.18, 0.025, 2, 2.4));
    const basePlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.34, 0.08, 0.34, 0.016, 1, 2.5));
    const armGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.roofW - 0.14, 0.15, 0.14, 0.02, 1, 2.5));

    for (let i = 0; i < colPositionsZ.length; i++) {
        const cz = colPositionsZ[i];
        const bp = makeMesh(`shelter_col_base_${i + 1}`, basePlateGeo, matDarkMetal);
        bp.position.set(L.colX, L.curbTopY + 0.02, cz);
        animGroup.add(bp);

        const col = markNamedPart(makeMesh(`shelter_column_${i + 1}`, colGeo, matSteel));
        col.position.set(L.colX, (L.curbTopY - 0.02) + colH * 0.5, cz);
        animGroup.add(col);

        const arm = makeMesh(`shelter_cantilever_arm_${i + 1}`, armGeo, matSteel);
        arm.position.set(L.roofX, L.roofMidY - 0.11, cz);
        arm.rotation.z = L.roofTilt;
        animGroup.add(arm);

        const armYAtBrace = (L.roofMidY - 0.11) + (L.colX + 0.96 - L.roofX) * Math.sin(L.roofTilt);
        makeStrutBetween(
            `shelter_knee_brace_${i + 1}`,
            [L.colX + 0.05, colTopYAtCol - 0.72, cz],
            [L.colX + 0.96, armYAtBrace, cz],
            0.036,
            matDarkMetal,
            { parent: animGroup, embed: 0.03, radialSeg: 8 }
        );
    }
    colGeo.dispose(); basePlateGeo.dispose(); armGeo.dispose();

    // 3. Rear Glazed Windbreak Screen Wall (Framed Bays + Kick Panel + Transom)
    const dadoRail = markNamedPart(makeMesh(
        'windbreak_dado_rail',
        makeRoundedBox(0.10, 0.34, L.colSpanZ + 0.12, 0.016, 1, 2.5),
        matSteel
    ));
    dadoRail.position.set(L.colX - 0.02, L.curbTopY + 0.24, 0);
    animGroup.add(dadoRail);

    const transomY = colTopYAtCol - 0.36;
    const transomRail = makeMesh(
        'windbreak_transom_rail',
        makeRoundedBox(0.11, 0.10, L.colSpanZ + 0.12, 0.015, 1, 2.5),
        matSteel
    );
    transomRail.position.set(L.colX - 0.02, transomY, 0);
    animGroup.add(transomRail);

    const baySpanZ = L.colSpanZ / L.bayCount;
    const paneW = baySpanZ - 0.22;
    const paneH = transomY - (L.curbTopY + 0.40);
    const paneCenterY = (L.curbTopY + 0.40) + paneH * 0.5;
    const glassPaneGeo = makeRoundedBox(0.028, paneH, paneW, 0.006, 1, 2.6);
    const midBarGeo = makeRoundedBox(0.055, 0.05, paneW + 0.06, 0.008, 1, 2.6);

    for (let i = 0; i < L.bayCount; i++) {
        const bz = (colPositionsZ[i] + colPositionsZ[i + 1]) * 0.5;
        const pane = makeMesh(`windbreak_glass_${i + 1}`, glassPaneGeo, matGlass, false);
        pane.position.set(L.colX - 0.02, paneCenterY, bz);
        animGroup.add(pane);

        const midBar = makeMesh(`windbreak_safety_bar_${i + 1}`, midBarGeo, matFascia);
        midBar.position.set(L.colX + 0.02, L.curbTopY + 0.88, bz);
        animGroup.add(midBar);
    }
    glassPaneGeo.dispose(); midBarGeo.dispose();

    // 4. Sweeping Tilted Canopy Roof, Skylight Clerestory, Fascia & Rear Rain Gutter
    const roofSlab = markNamedPart(makeMesh(
        'canopy_roof_slab',
        makeRoundedBox(L.roofW, L.roofH, L.snap, 0.025, { segments: 1, smoothness: 2.5, flatAxes: ['z'] }),
        matRoof
    ));
    roofSlab.position.set(L.roofX, L.roofMidY, 0);
    roofSlab.rotation.z = L.roofTilt;
    animGroup.add(roofSlab);

    const roofSeamGeo = makeRoundedBox(L.roofW - 0.18, 0.045, 0.06, 0.01, 1, 2.6);
    for (let i = 0; i < colPositionsZ.length; i++) {
        const seam = makeMesh(`canopy_roof_seam_${i + 1}`, roofSeamGeo, matDarkMetal);
        seam.position.set(L.roofX - Math.sin(L.roofTilt) * 0.08, L.roofMidY + Math.cos(L.roofTilt) * 0.08, colPositionsZ[i]);
        seam.rotation.z = L.roofTilt;
        animGroup.add(seam);
    }
    roofSeamGeo.dispose();

    // Front and rear full-length fascia beams (flatAxes: ['z'])
    const frontEdgeX = L.roofX + (L.roofW * 0.5) * Math.cos(L.roofTilt);
    const frontEdgeY = L.roofMidY + (L.roofW * 0.5) * Math.sin(L.roofTilt);
    const frontFascia = markNamedPart(makeMesh(
        'canopy_fascia_front',
        makeRoundedBox(0.11, 0.22, L.snap, 0.016, { segments: 1, smoothness: 2.4, flatAxes: ['z'] }),
        matFascia
    ));
    frontFascia.position.set(frontEdgeX + 0.02, frontEdgeY - 0.02, 0);
    frontFascia.rotation.z = L.roofTilt;
    animGroup.add(frontFascia);

    const rearEdgeX = L.roofX - (L.roofW * 0.5) * Math.cos(L.roofTilt);
    const rearEdgeY = L.roofMidY - (L.roofW * 0.5) * Math.sin(L.roofTilt);
    const rearFascia = makeMesh(
        'canopy_fascia_rear',
        makeRoundedBox(0.10, 0.20, L.snap, 0.015, { segments: 1, smoothness: 2.4, flatAxes: ['z'] }),
        matSteel
    );
    rearFascia.position.set(rearEdgeX - 0.02, rearEdgeY - 0.01, 0);
    rearFascia.rotation.z = L.roofTilt;
    animGroup.add(rearFascia);

    // Central raised skylight clerestory strip (top-down visual interest)
    const skyFrame = markNamedPart(makeMesh(
        'canopy_skylight_frame',
        makeRecessedPanel(0.92, 0.10, L.colSpanZ - 0.20, 0.09, 0.06, 0.012, { upAxis: '+y' }),
        matSteel
    ));
    skyFrame.position.set(L.roofX - Math.sin(L.roofTilt) * 0.09, L.roofMidY + Math.cos(L.roofTilt) * 0.09, 0);
    skyFrame.rotation.z = L.roofTilt;
    animGroup.add(skyFrame);

    const skyGlass = makeMesh(
        'canopy_skylight_glass',
        makeRoundedBox(0.72, 0.03, L.colSpanZ - 0.42, 0.006, 1, 2.6),
        matGlass,
        false
    );
    skyGlass.position.set(L.roofX - Math.sin(L.roofTilt) * 0.11, L.roofMidY + Math.cos(L.roofTilt) * 0.11, 0);
    skyGlass.rotation.z = L.roofTilt;
    animGroup.add(skyGlass);

    // Rear rain gutter & asymmetric downspout pipe (Hero Asymmetry)
    const gutter = makeMesh(
        'canopy_rain_gutter',
        makeRoundedBox(0.14, 0.11, L.snap, 0.016, { segments: 1, smoothness: 2.5, flatAxes: ['z'] }),
        matDarkMetal
    );
    gutter.position.set(rearEdgeX - 0.12, rearEdgeY - 0.06, 0);
    animGroup.add(gutter);

    const rPipe = 0.042;
    const pipeZ = -L.colSpanZ * 0.5 - 0.14;
    const pipeGeo = makeTaperedTube([
        [rearEdgeX - 0.12, rearEdgeY - 0.08, pipeZ],
        [rearEdgeX - 0.08, rearEdgeY - 0.28, pipeZ],
        [L.colX - 0.22, L.curbTopY + 0.14, pipeZ],
        [L.colX - 0.16, L.curbTopY - 0.01, pipeZ]
    ], rPipe, 10, 8);
    const downspout = markNamedPart(makeMesh('shelter_downspout_pipe', pipeGeo, matDarkMetal));
    animGroup.add(downspout);

    // Under-canopy recessed LED strip light fixtures
    const lampHousingGeo = makeRoundedBox(0.24, 0.06, 1.05, 0.012, 1, 2.5);
    const lampLensGeo = makeRoundedBox(0.16, 0.025, 0.92, 0.006, 1, 2.6);
    for (let i = 0; i < L.bayCount; i++) {
        const lz = (colPositionsZ[i] + colPositionsZ[i + 1]) * 0.5;
        const lampX = L.roofX + 0.35;
        const lampY = L.roofMidY + 0.35 * Math.sin(L.roofTilt) - 0.09;
        const housing = makeMesh(`canopy_lamp_housing_${i + 1}`, lampHousingGeo, matDarkMetal);
        housing.position.set(lampX, lampY, lz);
        housing.rotation.z = L.roofTilt;
        const lens = makeMesh(`canopy_lamp_lens_${i + 1}`, lampLensGeo, matGlow, false);
        lens.position.set(lampX + Math.sin(L.roofTilt) * 0.03, lampY - Math.cos(L.roofTilt) * 0.03, lz);
        lens.rotation.z = L.roofTilt;
        animGroup.add(housing, lens);
    }
    lampHousingGeo.dispose(); lampLensGeo.dispose();

    // 5. Suspended Double-Sided Station Name Signboard & Rear Route Map Light-Box
    const signX = L.roofX + 0.85;
    const signTopY = L.roofMidY + 0.85 * Math.sin(L.roofTilt) - 0.06;
    const signY = signTopY - 0.42;
    const signBoard = markNamedPart(makeMesh(
        'station_sign_board',
        bakeConvexEdgeHighlight(makeRoundedBox(0.11, 0.38, 1.56, 0.02, 1, 2.5)),
        matDarkMetal
    ));
    signBoard.position.set(signX, signY, 0);
    animGroup.add(signBoard);

    for (const sz of [-0.56, 0.56]) {
        makeStrutBetween(`station_sign_rod_${sz > 0 ? 'f' : 'b'}`, [signX, signTopY, sz], [signX, signY + 0.16, sz], 0.018, matSteel, { parent: animGroup, embed: 0.02, radialSeg: 8 });
    }

    const signDecalMat = makeCanvasDecal('mat_station_sign_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.signBg;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = pal.tactile;
        ctx2d.fillRect(0, h - 22, w, 22);
        ctx2d.fillStyle = '#FFFFFF';
        ctx2d.font = 'bold 54px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('CENTRAL STATION', w * 0.5, h * 0.36, w - 40);
        ctx2d.fillStyle = '#CFE3FF';
        ctx2d.font = 'bold 28px sans-serif';
        ctx2d.fillText('PLATFORM 1  •  NORTHBOUND', w * 0.5, h * 0.68, w - 40);
    }, { width: 512, height: 160, roughness: 0.32, metalness: 0.08, transparent: false });

    mountSurfaceDecal('station_sign_face_front', signBoard, signDecalMat, [1.44, 0.30], { face: '+x', surfaceOffset: 0.005, parent: animGroup });
    mountSurfaceDecal('station_sign_face_back', signBoard, signDecalMat, [1.44, 0.30], { face: '-x', surfaceOffset: 0.005, parent: animGroup });

    // Back-wall Route Map & Timetable Light-Box (details both front_34 & back_34)
    const mapZ = -L.colSpanZ * 0.5 + baySpanZ * 0.5;
    const mapBox = markNamedPart(makeMesh(
        'route_map_lightbox',
        makeRoundedBox(0.16, 0.88, 1.04, 0.02, 1, 2.5),
        matDarkMetal
    ));
    mapBox.position.set(L.colX - 0.02, L.curbTopY + 1.18, mapZ);
    animGroup.add(mapBox);

    const routeMapMat = makeCanvasDecal('mat_route_map_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#F4F7FA';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = pal.signBg;
        ctx2d.fillRect(0, 0, w, 64);
        ctx2d.fillStyle = '#FFFFFF';
        ctx2d.font = 'bold 30px sans-serif';
        ctx2d.textAlign = 'left';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('METRO NETWORK MAP', 24, 34, w - 48);
        const lines = [
            ['#2C5AA0', 130, [60, 160, 260, 360, 452]],
            ['#C93B4B', 220, [90, 210, 330, 440]],
            ['#2E8B57', 310, [75, 185, 295, 415]]
        ];
        for (const [colHex, ly, stops] of lines) {
            ctx2d.strokeStyle = colHex;
            ctx2d.lineWidth = 10;
            ctx2d.beginPath();
            ctx2d.moveTo(stops[0], ly);
            ctx2d.lineTo(stops[stops.length - 1], ly);
            ctx2d.stroke();
            for (const sx of stops) {
                ctx2d.fillStyle = '#FFFFFF';
                ctx2d.beginPath();
                ctx2d.arc(sx, ly, 11, 0, Math.PI * 2);
                ctx2d.fill();
                ctx2d.lineWidth = 4;
                ctx2d.stroke();
            }
        }
        ctx2d.fillStyle = '#334155';
        ctx2d.font = 'bold 20px sans-serif';
        ctx2d.fillText('FIRST TRAIN 05:30  |  LAST TRAIN 00:15', 24, h - 34, w - 48);
    }, {
        width: 512, height: 420, roughness: 0.24, metalness: 0.04, transparent: false,
        emissive: '#FFFFFF', emissiveIntensity: nightMode ? 0.55 : 0.08,
        dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.08,
        nightEmissive: '#FFFFFF', nightEmissiveIntensity: 0.55
    });

    mountSurfaceDecal('route_map_face_front', mapBox, routeMapMat, [0.92, 0.76], { face: '+x', surfaceOffset: 0.005, parent: animGroup });
    mountSurfaceDecal('route_map_face_back', mapBox, routeMapMat, [0.92, 0.76], { face: '-x', surfaceOffset: 0.005, parent: animGroup });

    // 6. Optional Commuter Bench, Overhead LED Departure Board, Ticket Validator & Recycling Bin
    if (hasBenchAndBoard) {
        const benchLen = 1.88;
        const benchSeatY = L.deckTopY + 0.44;
        for (const sl of [-0.14, 0, 0.14]) {
            const slat = makeMesh(`bench_seat_slat_${sl}`, makeRoundedBox(0.11, 0.045, benchLen, 0.012, 1, 2.5), matWood);
            slat.position.set(L.benchX + sl, benchSeatY, 0);
            animGroup.add(slat);
        }
        for (const bl of [0.22, 0.40]) {
            const backSlat = makeMesh(`bench_back_slat_${bl}`, makeRoundedBox(0.045, 0.13, benchLen, 0.012, 1, 2.5), matWood);
            backSlat.position.set(L.benchX - 0.24, benchSeatY + bl, 0);
            backSlat.rotation.z = 0.14;
            animGroup.add(backSlat);
        }
        const legGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.42, 0.46, 0.07, 0.014, 1, 2.5));
        const armRestGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.44, 0.055, 0.06, 0.014, 1, 2.5));
        for (const lz of [-0.74, 0, 0.74]) {
            const leg = makeMesh(`bench_frame_leg_${lz}`, legGeo, matDarkMetal);
            leg.position.set(L.benchX - 0.02, L.deckTopY + 0.22, lz);
            animGroup.add(leg);
            if (lz !== 0) {
                const armR = makeMesh(`bench_armrest_${lz > 0 ? 'f' : 'b'}`, armRestGeo, matDarkMetal);
                armR.position.set(L.benchX - 0.02, benchSeatY + 0.18, lz);
                animGroup.add(armR);
                makeStrutBetween(`bench_back_post_${lz > 0 ? 'f' : 'b'}`, [L.benchX - 0.21, benchSeatY, lz], [L.benchX - 0.26, benchSeatY + 0.44, lz], 0.022, matDarkMetal, { parent: animGroup, embed: 0.02, radialSeg: 8 });
            }
        }
        legGeo.dispose(); armRestGeo.dispose();

        // Overhead Digital LED Departure Board
        const ledZ = 1.65;
        const ledX = L.roofX + 0.62;
        const ledTopY = L.roofMidY + 0.62 * Math.sin(L.roofTilt) - 0.06;
        const ledY = ledTopY - 0.46;
        const ledBox = markNamedPart(makeMesh(
            'departure_led_box',
            bakeConvexEdgeHighlight(makeRoundedBox(0.16, 0.34, 1.18, 0.02, 1, 2.5)),
            matDarkMetal
        ));
        ledBox.position.set(ledX, ledY, ledZ);
        animGroup.add(ledBox);
        for (const dz of [-0.42, 0.42]) {
            makeStrutBetween(`led_board_hanger_${dz > 0 ? 'f' : 'b'}`, [ledX, ledTopY, ledZ + dz], [ledX, ledY + 0.15, ledZ + dz], 0.018, matSteel, { parent: animGroup, embed: 0.02, radialSeg: 8 });
        }

        const ledDecalMat = makeCanvasDecal('mat_departure_led_decal', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#11161D';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = '#2A3442';
            ctx2d.lineWidth = 6;
            ctx2d.strokeRect(4, 4, w - 8, h - 8);
            ctx2d.fillStyle = glowHex;
            ctx2d.font = 'bold 34px monospace';
            ctx2d.textAlign = 'left';
            ctx2d.textBaseline = 'middle';
            ctx2d.fillText('08:15  EXPRESS     2 MIN', 24, h * 0.34, w - 48);
            ctx2d.fillStyle = '#8FE3B5';
            ctx2d.font = 'bold 30px monospace';
            ctx2d.fillText('08:22  LOCAL       9 MIN', 24, h * 0.70, w - 48);
        }, {
            width: 512, height: 150, roughness: 0.22, metalness: 0.05, transparent: false,
            emissive: '#FFFFFF', emissiveIntensity: nightMode ? 1.15 : 0.45,
            dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.45,
            nightEmissive: '#FFFFFF', nightEmissiveIntensity: 1.15
        });
        mountSurfaceDecal('departure_led_front', ledBox, ledDecalMat, [1.08, 0.26], { face: '+x', surfaceOffset: 0.005, parent: animGroup });
        mountSurfaceDecal('departure_led_back', ledBox, ledDecalMat, [1.08, 0.26], { face: '-x', surfaceOffset: 0.005, parent: animGroup });

        // Asymmetric Transit Card Validator Pedestal & Recycling Bin (+Z end)
        const valZ = 2.05;
        const valPost = markNamedPart(makeMesh('card_validator_post', makeRoundedBox(0.22, 1.06, 0.22, 0.03, 2, 2.4), matFascia));
        valPost.position.set(L.benchX + 0.16, L.deckTopY + 0.51, valZ);
        const valHead = makeMesh('card_validator_head', makeRoundedBox(0.28, 0.12, 0.26, 0.02, 1, 2.5), matDarkMetal);
        valHead.position.set(L.benchX + 0.20, L.deckTopY + 1.06, valZ);
        valHead.rotation.z = -0.35;
        const valPad = makeMesh('card_validator_pad', makeRoundedBox(0.16, 0.03, 0.16, 0.008, 1, 2.6), matGlow, false);
        valPad.position.set(L.benchX + 0.22, L.deckTopY + 1.12, valZ);
        valPad.rotation.z = -0.35;
        animGroup.add(valPost, valHead, valPad);

        const binZ = -2.05;
        const trashBin = markNamedPart(makeMesh('platform_recycling_bin', makeRoundedBox(0.42, 0.86, 0.44, 0.04, 2, 2.4), matSteel));
        trashBin.position.set(L.benchX + 0.05, L.deckTopY + 0.41, binZ);
        const binLid = makeMesh('platform_recycling_lid', makeRecessedPanel(0.44, 0.12, 0.46, 0.08, 0.07, 0.015, { upAxis: '+y' }), matDarkMetal);
        binLid.position.set(L.benchX + 0.05, L.deckTopY + 0.86, binZ);
        animGroup.add(trashBin, binLid);
    }

    // 7. Standard Sockets & Analytical Colliders
    addSocket('entry_port', animGroup, [0, L.deckTopY, -L.snap * 0.5], [0, Math.PI, 0], { accepts: ['road_port'] });
    addSocket('exit_port', animGroup, [0, L.deckTopY, L.snap * 0.5], [0, 0, 0], { accepts: ['road_port'] });
    addSocket('seat_point_1', animGroup, [L.benchX + 0.08, L.deckTopY + 0.46, -0.45], [0, Math.PI * 0.5, 0], { accepts: ['character_rider'] });
    addSocket('seat_point_2', animGroup, [L.benchX + 0.08, L.deckTopY + 0.46, 0.45], [0, Math.PI * 0.5, 0], { accepts: ['character_rider'] });

    addCollider({
        name: 'col_platform_deck', type: 'box', parentNode: animGroup,
        center: [0, L.deckTopY * 0.5, 0], halfExtents: [L.foundW * 0.5, L.deckTopY * 0.5, L.snap * 0.5], layer: 'terrain'
    });
    addCollider({
        name: 'col_shelter_backwall', type: 'box', parentNode: animGroup,
        center: [L.colX - 0.02, L.deckTopY + L.canopyH * 0.5, 0], halfExtents: [0.16, L.canopyH * 0.5, L.colSpanZ * 0.5], layer: 'architecture'
    });
    addCollider({
        name: 'col_shelter_canopy', type: 'box', parentNode: animGroup,
        center: [L.roofX, L.roofMidY, 0], rot: [0, 0, L.roofTilt],
        halfExtents: [L.roofW * 0.5, 0.14, L.snap * 0.5], layer: 'architecture'
    });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}