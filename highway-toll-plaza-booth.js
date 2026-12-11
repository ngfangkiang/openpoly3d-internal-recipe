// Asset: highway_toll_plaza_booth | Pack: city_pack | OpenPoly3D V1.0 Recipe
// Modular 6m highway toll plaza booth with raised concrete islands, glazed attendant cabin, overhead canopy, and articulated barrier gate.

export const meta = {
    id: 'highway_toll_plaza_booth',
    name: 'Highway Toll Plaza Booth',
    pack: 'city_pack',
    archetype: 'road_track_bridge',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 6.0,
    placement: { surface: 'floor', clearanceRadius: 3.0, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_road_6m', 'tiling_surface', 'toll_barrier_gate', 'night_beacon'],
    sceneTags: ['road', 'highway', 'toll', 'booth', 'plaza', 'city', 'barrier', 'urban', 'modular'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 42, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'expressway_blue', options: ['expressway_blue', 'civic_amber', 'metro_emerald'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        canopyHeight: { type: 'number', group: 'proportion', default: 3.6, min: 3.2, max: 4.2, step: 0.2 },
        curbHeight: { type: 'number', group: 'proportion', default: 0.20, min: 0.14, max: 0.26, step: 0.03 },
        hasBarrier: { type: 'boolean', group: 'structure', default: true },
        hasCanopySignage: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Expressway Toll Lane', values: { colorway: 'expressway_blue', accentColor: '', canopyHeight: 3.6, curbHeight: 0.20, hasBarrier: true, hasCanopySignage: true, nightMode: false } },
        compact_min: { label: 'Open Low-Clearance Lane', values: { colorway: 'expressway_blue', accentColor: '', canopyHeight: 3.2, curbHeight: 0.14, hasBarrier: false, hasCanopySignage: false, nightMode: false } },
        grand_max: { label: 'High-Clearance Freight Plaza', values: { colorway: 'civic_amber', accentColor: '', canopyHeight: 4.2, curbHeight: 0.26, hasBarrier: true, hasCanopySignage: true, nightMode: false } },
        night_or_state: { label: 'Night ETC Toll Gate', values: { colorway: 'metro_emerald', accentColor: '#00E5FF', canopyHeight: 3.8, curbHeight: 0.20, hasBarrier: true, hasCanopySignage: true, nightMode: true } },
        alt_silhouette: { label: 'Amber Barrier Checkpoint', values: { colorway: 'civic_amber', accentColor: '#FF9E2C', canopyHeight: 3.4, curbHeight: 0.23, hasBarrier: true, hasCanopySignage: false, nightMode: false } }
    },
    relatedAssets: ['golden_city_asphalt_road', 'highway_overhead_gantry', 'expressway_concrete_divider', 'highway_patrol_cruiser'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        mountPivotAtLocal, makeOffsetGroup, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['expressway_blue', 'civic_amber', 'metro_emerald'], 'expressway_blue');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const canopyHeight = clamp(options.canopyHeight, 3.2, 4.2, 3.6);
    const curbHeight = clamp(options.curbHeight, 0.14, 0.26, 0.20);
    const hasBarrier = options.hasBarrier !== undefined ? Boolean(options.hasBarrier) : true;
    const hasCanopySignage = options.hasCanopySignage !== undefined ? Boolean(options.hasCanopySignage) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, canopyHeight, curbHeight, hasBarrier, hasCanopySignage, nightMode });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        expressway_blue: {
            road: '#2E333B', concrete: '#8E96A0', primary: '#2563B8', boothBody: '#DCE3EC',
            steel: '#B8C4D0', darkIron: '#363D47', hazard: '#F2B705', redStripe: '#D9383A',
            glow: '#2EE67D', warmLight: '#FFE4A8', beacon: '#FF9E2C'
        },
        civic_amber: {
            road: '#30343B', concrete: '#969288', primary: '#D97724', boothBody: '#EAE5DA',
            steel: '#B4BCC6', darkIron: '#3A3E46', hazard: '#F2C94C', redStripe: '#C93B4B',
            glow: '#FF9E2C', warmLight: '#FFE29A', beacon: '#FF9E2C'
        },
        metro_emerald: {
            road: '#262B33', concrete: '#7D888C', primary: '#1E7A5F', boothBody: '#D8E4E2',
            steel: '#AEBEC6', darkIron: '#2C343E', hazard: '#F2C14E', redStripe: '#E03E52',
            glow: '#00E5FF', warmLight: '#D8F8FF', beacon: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.expressway_blue;
    const glowHex = resolveHex(accentColor, pal.glow);
    const beaconHex = resolveHex(accentColor, pal.beacon);

    const deckH = 0.18;
    const islandH = deckH + curbHeight;
    const canopyThick = 0.44;
    const canopyCenterY = islandH + canopyHeight + canopyThick * 0.5;
    const canopyTopY = islandH + canopyHeight + canopyThick;

    const L = strictLayout({
        snap: 6.0,
        roadW: 4.4,
        deckH,
        curbH: curbHeight,
        islandH,
        boothIslandW: 1.60,
        boothIslandX: 3.00,
        guardIslandW: 0.90,
        guardIslandX: -2.65,
        boothW: 1.24,
        boothD: 2.16,
        boothH: 2.34,
        boothX: 3.00,
        canopyW: 6.96,
        canopyD: 3.40,
        canopyX: 0.35,
        canopyH: canopyHeight,
        canopyThick,
        canopyCenterY,
        canopyTopY,
        colZ: 1.36,
        barrierZ: 1.35,
        barrierX: 2.36,
        catchX: -2.30,
        smooth: roleProfile.smoothness || 2.45
    });

    const matRoad = makeMat('mat_toll_asphalt', 'stone_mineral', { color: pal.road, roughness: 0.88, metalness: 0.02 });
    const matConcrete = makeMat('mat_toll_concrete', 'stone_mineral', { color: pal.concrete, roughness: 0.84, metalness: 0.03 });
    const matPrimary = makeMat('mat_toll_primary', 'primary_surface', { color: pal.primary, roughness: 0.44, metalness: 0.08, microKind: 'panel_lines' });
    const matBoothBody = makeMat('mat_toll_booth_body', 'primary_surface', { color: pal.boothBody, roughness: 0.48, metalness: 0.06, microKind: 'panel_lines' });
    const matHazard = makeMat('mat_toll_hazard', 'secondary_trim', { color: pal.hazard, roughness: 0.50, metalness: 0.04 });
    const matRed = makeMat('mat_toll_red', 'secondary_trim', { color: pal.redStripe, roughness: 0.46, metalness: 0.04 });
    const matStripeWhite = makeMat('mat_toll_stripe_white', 'primary_surface', { color: '#F2F4F8', roughness: 0.58, metalness: 0.02 });
    const matSteel = makeMat('mat_toll_steel', 'metal_hardware', { color: pal.steel, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88 });
    const matDarkIron = makeMat('mat_toll_dark_iron', 'metal_hardware', { color: pal.darkIron, roughness: 0.36, metalness: 0.52, hdrMetalness: 0.82 });
    const matRubber = makeMat('mat_toll_rubber', 'secondary_trim', { color: '#242830', roughness: 0.86, metalness: 0.02, microKind: 'rubber' });
    const matGlass = makeMat('mat_toll_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.16, transparent: true, opacity: 0.50,
        side: THREE.FrontSide, depthWrite: false
    });
    const matGlow = makeMat('mat_toll_led_status', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.30,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.30,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matWarmLight = makeMat('mat_toll_downlight', 'emissive_core', {
        color: pal.warmLight, roughness: 0.14, metalness: 0.04,
        emissive: pal.warmLight, emissiveIntensity: nightMode ? 1.45 : 0.20,
        dayEmissive: pal.warmLight, dayEmissiveIntensity: 0.20,
        nightEmissive: pal.warmLight, nightEmissiveIntensity: 1.45
    });
    const matBeacon = makeMat('mat_toll_beacon', 'emissive_core', {
        color: beaconHex, roughness: 0.12, metalness: 0.08,
        emissive: beaconHex, emissiveIntensity: nightMode ? 1.65 : 0.35,
        dayEmissive: beaconHex, dayEmissiveIntensity: 0.35,
        nightEmissive: beaconHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.expressway_blue;
        const g = rHex(applied.accentColor, p.glow);
        const b = rHex(applied.accentColor, p.beacon);
        if (matByName.mat_toll_asphalt) matByName.mat_toll_asphalt.color.set(p.road);
        if (matByName.mat_toll_concrete) matByName.mat_toll_concrete.color.set(p.concrete);
        if (matByName.mat_toll_primary) matByName.mat_toll_primary.color.set(p.primary);
        if (matByName.mat_toll_booth_body) matByName.mat_toll_booth_body.color.set(p.boothBody);
        if (matByName.mat_toll_hazard) matByName.mat_toll_hazard.color.set(p.hazard);
        if (matByName.mat_toll_red) matByName.mat_toll_red.color.set(p.redStripe);
        if (matByName.mat_toll_steel) matByName.mat_toll_steel.color.set(p.steel);
        if (matByName.mat_toll_led_status) {
            matByName.mat_toll_led_status.color.set(g);
            setDayEmissive(matByName.mat_toll_led_status, g, 0.30);
            setNightEmissive(matByName.mat_toll_led_status, g, 1.55);
        }
        if (matByName.mat_toll_downlight) {
            matByName.mat_toll_downlight.color.set(p.warmLight);
            setDayEmissive(matByName.mat_toll_downlight, p.warmLight, 0.20);
            setNightEmissive(matByName.mat_toll_downlight, p.warmLight, 1.45);
        }
        if (matByName.mat_toll_beacon) {
            matByName.mat_toll_beacon.color.set(b);
            setDayEmissive(matByName.mat_toll_beacon, b, 0.35);
            setNightEmissive(matByName.mat_toll_beacon, b, 1.65);
        }
    });

    // ---- 1. Primary 6m Modular Asphalt Deck & Flanking Concrete Islands ----
    const roadDeck = markNamedPart(makeMesh(
        'toll_road_deck',
        makeRoundedBox(L.roadW, L.deckH, L.snap, 0.016, { segments: 1, smoothness: 2.6, flatAxes: ['z'] }),
        matRoad
    ));
    roadDeck.position.set(0, L.deckH * 0.5, 0);
    animGroup.add(roadDeck);

    const boothIsland = markNamedPart(makeMesh(
        'toll_booth_island',
        makeRoundedBox(L.boothIslandW, L.islandH, L.snap, 0.022, { segments: 1, smoothness: 2.5, flatAxes: ['z'] }),
        matConcrete
    ));
    boothIsland.position.set(L.boothIslandX, L.islandH * 0.5, 0);
    animGroup.add(boothIsland);

    const guardIsland = markNamedPart(makeMesh(
        'toll_guard_island',
        makeRoundedBox(L.guardIslandW, L.islandH, L.snap, 0.022, { segments: 1, smoothness: 2.5, flatAxes: ['z'] }),
        matConcrete
    ));
    guardIsland.position.set(L.guardIslandX, L.islandH * 0.5, 0);
    animGroup.add(guardIsland);

    // Solid raised road markings (no polygonOffset)
    const edgeLineGeo = makeRoundedBox(0.11, 0.015, L.snap - 0.02, 0.003, { segments: 1, smoothness: 2.6, flatAxes: ['z'] });
    for (const sgn of [-1, 1]) {
        const line = makeMesh(`toll_edge_line_${sgn > 0 ? 'l' : 'r'}`, edgeLineGeo, matStripeWhite);
        line.position.set(sgn * (L.roadW * 0.5 - 0.24), L.deckH + 0.0075, 0);
        animGroup.add(line);
    }
    edgeLineGeo.dispose();

    const stopBar = makeMesh('toll_stop_bar', makeRoundedBox(3.45, 0.016, 0.34, 0.004, 1, 2.6), matStripeWhite);
    stopBar.position.set(0, L.deckH + 0.008, 0.58);
    animGroup.add(stopBar);

    const loopBarXGeo = makeRoundedBox(2.20, 0.014, 0.06, 0.003, 1, 2.6);
    for (const lz of [-0.62, 0.12]) {
        const strip = makeMesh(`toll_loop_strip_${lz > 0 ? 'f' : 'b'}`, loopBarXGeo, matRubber);
        strip.position.set(0, L.deckH + 0.007, lz);
        animGroup.add(strip);
    }
    loopBarXGeo.dispose();

    const drainGeo = makeRecessedPanel(0.38, 0.05, 0.56, 0.04, 0.036, 0.006, { upAxis: '+y' });
    for (const [di, dx, dz] of [[1, -1.78, -2.05], [2, 1.78, 2.05]]) {
        const drain = makeMesh(`toll_storm_drain_${di}`, drainGeo, matDarkIron);
        drain.position.set(dx, L.deckH - 0.018, dz);
        animGroup.add(drain);
    }
    drainGeo.dispose();

    const catEyeGeo = makeRoundedBox(0.08, 0.026, 0.08, 0.006, 1, 2.6);
    for (const sgn of [-1, 1]) {
        for (const rz of [-2.2, -0.4, 1.9]) {
            const ce = makeMesh(`toll_cateye_${sgn > 0 ? 'l' : 'r'}_${rz}`, catEyeGeo, matGlow, false);
            ce.position.set(sgn * (L.roadW * 0.5 - 0.10), L.deckH + 0.013, rz);
            animGroup.add(ce);
        }
    }
    catEyeGeo.dispose();

    // Roadway painted stencil decal
    const matRoadStencil = makeCanvasDecal('mat_toll_road_stencil', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.strokeStyle = 'rgba(242, 244, 248, 0.92)';
        ctx2d.lineWidth = 14;
        ctx2d.strokeRect(24, 24, w - 48, h - 48);
        ctx2d.fillStyle = 'rgba(242, 244, 248, 0.95)';
        ctx2d.font = '900 108px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('TOLL', w * 0.5, h * 0.36, w - 80);
        ctx2d.fillStyle = pal.hazard;
        ctx2d.font = '800 64px sans-serif';
        ctx2d.fillText('SLOW', w * 0.5, h * 0.72, w - 80);
    }, { width: 512, height: 384, roughness: 0.78, metalness: 0.02 });
    mountSurfaceDecal('toll_road_stencil_decal', roadDeck, matRoadStencil, [1.85, 1.38], {
        face: '+y', offsetUV: [0, 1.55], surfaceOffset: 0.005, parent: animGroup
    });

    // Concrete hazard bullnose guards on island ends (strictly inside z in [-2.92, +2.92])
    const bullnoseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.68, 0.54, 0.62, 0.12, 2, 2.35, 0.88));
    const bumperBandGeo = makeRoundedBox(0.72, 0.14, 0.66, 0.04, 1, 2.5);
    for (const [bi, bx, bz] of [
        ['booth_f', L.boothIslandX - 0.12, 2.48],
        ['booth_b', L.boothIslandX - 0.12, -2.48],
        ['guard_f', L.guardIslandX, 2.48],
        ['guard_b', L.guardIslandX, -2.48]
    ]) {
        const bn = makeMesh(`toll_bullnose_${bi}`, bullnoseGeo, matHazard);
        bn.position.set(bx, L.islandH + 0.25, bz);
        const bb = makeMesh(`toll_bullnose_band_${bi}`, bumperBandGeo, matDarkIron);
        bb.position.set(bx, L.islandH + 0.22, bz);
        animGroup.add(bn, bb);
    }
    bullnoseGeo.dispose();
    bumperBandGeo.dispose();

    // ---- 2. Sculpted Attendant Toll Booth Cabin (+X Island) ----
    const boothGroup = animGroup;
    const boothBaseY = L.islandH - 0.02;
    const lowerH = 1.02;
    const upperH = 1.12;

    const boothLower = markNamedPart(makeMesh(
        'toll_booth_lower_hull',
        bakeConvexEdgeHighlight(makeRoundedBox(L.boothW, lowerH, L.boothD, 0.07, 2, L.smooth, 0.96)),
        matBoothBody
    ));
    boothLower.position.set(L.boothX, boothBaseY + lowerH * 0.5, 0);
    boothGroup.add(boothLower);

    const boothTrimBand = makeMesh(
        'toll_booth_waist_trim',
        makeRoundedBox(L.boothW + 0.06, 0.12, L.boothD + 0.06, 0.03, 2, 2.45),
        matPrimary
    );
    boothTrimBand.position.set(L.boothX, boothBaseY + lowerH + 0.02, 0);
    boothGroup.add(boothTrimBand);

    const glassCenterY = boothBaseY + lowerH + upperH * 0.5 + 0.02;
    const boothGlass = markNamedPart(makeMesh(
        'toll_booth_glass_shell',
        makeRoundedBox(L.boothW - 0.14, upperH - 0.06, L.boothD - 0.14, 0.05, 2, 2.5),
        matGlass,
        false
    ));
    boothGlass.position.set(L.boothX, glassCenterY, 0);
    boothGroup.add(boothGlass);

    const mullionGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11, upperH + 0.04, 0.11, 0.02, 1, 2.5));
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const m = makeMesh(`toll_booth_mullion_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, mullionGeo, matDarkIron);
            m.position.set(L.boothX + sx * (L.boothW * 0.44), glassCenterY, sz * (L.boothD * 0.44));
            boothGroup.add(m);
        }
    }
    mullionGeo.dispose();

    const boothRoofCap = markNamedPart(makeMesh(
        'toll_booth_roof_cap',
        bakeConvexEdgeHighlight(makeRoundedBox(L.boothW + 0.16, 0.22, L.boothD + 0.16, 0.06, 2, 2.35, 0.90)),
        matPrimary
    ));
    boothRoofCap.position.set(L.boothX, boothBaseY + lowerH + upperH + 0.11, 0);
    boothGroup.add(boothRoofCap);

    // Recessed attendant service window (-X lane-facing) + transaction counter shelf
    const serviceWin = markNamedPart(makeMesh(
        'toll_service_window',
        makeRecessedPanel(0.18, 0.88, 1.06, 0.08, 0.11, 0.018, { upAxis: '-x' }),
        matSteel
    ));
    serviceWin.position.set(L.boothX - L.boothW * 0.5 - 0.02, glassCenterY - 0.04, 0);
    boothGroup.add(serviceWin);

    const counterShelf = makeMesh(
        'toll_counter_shelf',
        bakeConvexEdgeHighlight(makeRoundedBox(0.28, 0.07, 1.12, 0.018, 2, 2.4)),
        matSteel
    );
    counterShelf.position.set(L.boothX - L.boothW * 0.5 - 0.10, boothBaseY + lowerH + 0.08, 0);
    boothGroup.add(counterShelf);

    // Interior desk, POS terminal & warm ceiling luminaire (visible through tinted glass)
    const interiorDesk = makeMesh('toll_interior_desk', makeRoundedBox(0.46, 0.08, 1.48, 0.02, 1, 2.5), matDarkIron);
    interiorDesk.position.set(L.boothX - 0.24, boothBaseY + lowerH + 0.04, 0);
    const posMonitor = makeMesh('toll_pos_monitor', makeRoundedBox(0.12, 0.34, 0.42, 0.02, 1, 2.5), matDarkIron);
    posMonitor.position.set(L.boothX - 0.18, boothBaseY + lowerH + 0.28, -0.34);
    posMonitor.rotation.y = 0.28;
    const posScreen = makeMesh('toll_pos_screen', makeRoundedBox(0.03, 0.24, 0.34, 0.008, 1, 2.6), matGlow, false);
    posScreen.position.set(L.boothX - 0.12, boothBaseY + lowerH + 0.28, -0.34);
    posScreen.rotation.y = 0.28;
    const interiorLamp = makeMesh('toll_interior_lamp', makeRoundedBox(0.42, 0.06, 0.88, 0.015, 1, 2.5), matWarmLight, false);
    interiorLamp.position.set(L.boothX, boothBaseY + lowerH + upperH - 0.04, 0);
    boothGroup.add(interiorDesk, posMonitor, posScreen, interiorLamp);

    // Rear attendant access door (+X outer wall for back-3/4 detail)
    const rearDoor = markNamedPart(makeMesh(
        'toll_booth_rear_door',
        makeRecessedPanel(0.16, 1.82, 0.84, 0.08, 0.10, 0.016, { upAxis: '+x' }),
        matSteel
    ));
    rearDoor.position.set(L.boothX + L.boothW * 0.5 + 0.01, boothBaseY + 0.94, -0.18);
    boothGroup.add(rearDoor);

    // Asymmetric rooftop HVAC unit on booth cap
    const hvacBox = makeMesh('toll_booth_hvac', bakeConvexEdgeHighlight(makeRoundedBox(0.58, 0.30, 0.68, 0.04, 2, 2.4)), matSteel);
    hvacBox.position.set(L.boothX + 0.14, boothBaseY + lowerH + upperH + 0.34, -0.46);
    const hvacVent = makeMesh('toll_booth_hvac_vent', makeRecessedPanel(0.08, 0.18, 0.44, 0.03, 0.04, 0.008, { upAxis: '+x' }), matDarkIron);
    hvacVent.position.set(L.boothX + 0.43, boothBaseY + lowerH + upperH + 0.34, -0.46);
    boothGroup.add(hvacBox, hvacVent);

    // ---- 3. Automated RFID / Card Kiosk (-X Guard Island) ----
    const kioskBaseY = L.islandH - 0.02;
    const kioskBody = markNamedPart(makeMesh(
        'toll_auto_kiosk',
        bakeConvexEdgeHighlight(makeRoundedBox(0.54, 1.48, 0.64, 0.06, 2, 2.4, 0.94)),
        matPrimary
    ));
    kioskBody.position.set(L.guardIslandX + 0.06, kioskBaseY + 0.74, -0.35);
    const kioskScreen = makeMesh(
        'toll_kiosk_screen_bay',
        makeRecessedPanel(0.14, 0.56, 0.44, 0.05, 0.08, 0.012, { upAxis: '+x' }),
        matDarkIron
    );
    kioskScreen.position.set(L.guardIslandX + 0.32, kioskBaseY + 1.04, -0.35);
    const kioskGlow = makeMesh('toll_kiosk_display', makeRoundedBox(0.03, 0.38, 0.30, 0.008, 1, 2.6), matGlow, false);
    kioskGlow.position.set(L.guardIslandX + 0.34, kioskBaseY + 1.04, -0.35);
    const kioskHood = makeMesh('toll_kiosk_hood', makeRoundedBox(0.32, 0.07, 0.68, 0.02, 1, 2.4), matSteel);
    kioskHood.position.set(L.guardIslandX + 0.24, kioskBaseY + 1.46, -0.35);
    kioskHood.rotation.z = -0.22;
    animGroup.add(kioskBody, kioskScreen, kioskGlow, kioskHood);

    // ---- 4. Overhead Toll Plaza Canopy & Structural Steel Columns ----
    const colH = L.canopyH + 0.08;
    const colGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.26, colH, 0.26, 0.04, 2, 2.45));
    const basePlateGeo = makeRoundedBox(0.42, 0.08, 0.42, 0.02, 1, 2.5);
    const colCoords = [
        ['l_f', L.boothIslandX + 0.05, L.colZ],
        ['l_b', L.boothIslandX + 0.05, -L.colZ],
        ['r_f', L.guardIslandX, L.colZ],
        ['r_b', L.guardIslandX, -L.colZ]
    ];
    for (const [tag, cx, cz] of colCoords) {
        const col = markNamedPart(makeMesh(`toll_canopy_col_${tag}`, colGeo, matSteel));
        col.position.set(cx, L.islandH + colH * 0.5 - 0.04, cz);
        const plate = makeMesh(`toll_col_baseplate_${tag}`, basePlateGeo, matDarkIron);
        plate.position.set(cx, L.islandH + 0.03, cz);
        animGroup.add(col, plate);

        const dirX = cx > 0 ? -1 : 1;
        makeStrutBetween(
            `toll_col_brace_${tag}`,
            [cx + dirX * 0.10, L.islandH + L.canopyH - 0.68, cz],
            [cx + dirX * 0.72, L.islandH + L.canopyH + 0.02, cz],
            0.055,
            matDarkIron,
            { parent: animGroup, embed: 0.03 }
        );
    }
    colGeo.dispose();
    basePlateGeo.dispose();

    const canopyDeck = markNamedPart(makeMesh(
        'toll_canopy_deck',
        bakeConvexEdgeHighlight(makeRoundedBox(L.canopyW, L.canopyThick, L.canopyD, 0.08, 2, L.smooth)),
        matBoothBody
    ));
    canopyDeck.position.set(L.canopyX, L.canopyCenterY, 0);
    animGroup.add(canopyDeck);

    // Outer color fascia band (stepped outward +0.05m X/Z and inset -0.06m Y to prevent Z-fighting)
    const canopyFascia = markNamedPart(makeMesh(
        'toll_canopy_fascia',
        bakeConvexEdgeHighlight(makeRoundedBox(L.canopyW + 0.10, L.canopyThick - 0.10, L.canopyD + 0.10, 0.06, 2, 2.4)),
        matPrimary
    ));
    canopyFascia.position.set(L.canopyX, L.canopyCenterY, 0);
    animGroup.add(canopyFascia);

    // Underside LED downlight bays
    const downlightGeo = makeRoundedBox(1.55, 0.06, 0.52, 0.015, 1, 2.5);
    for (const dz of [-0.72, 0.72]) {
        const dl = makeMesh(`toll_canopy_downlight_${dz > 0 ? 'f' : 'b'}`, downlightGeo, matWarmLight, false);
        dl.position.set(0, L.islandH + L.canopyH - 0.02, dz);
        animGroup.add(dl);
    }
    downlightGeo.dispose();

    // Rooftop details for top_down richness: longitudinal ribs, solar panel, junction box
    const roofRibGeo = makeRoundedBox(L.canopyW - 0.45, 0.09, 0.16, 0.025, 1, 2.5);
    for (const rz of [-1.18, 0, 1.18]) {
        const rib = makeMesh(`toll_roof_rib_${rz}`, roofRibGeo, matSteel);
        rib.position.set(L.canopyX, L.canopyTopY + 0.035, rz);
        animGroup.add(rib);
    }
    roofRibGeo.dispose();

    const solarPanel = makeMesh('toll_roof_solar_panel', bakeConvexEdgeHighlight(makeRoundedBox(1.95, 0.07, 1.05, 0.02, 1, 2.5)), matDarkIron);
    solarPanel.position.set(-0.85, L.canopyTopY + 0.18, -0.35);
    solarPanel.rotation.x = 0.18;
    const solarStand = makeMesh('toll_solar_stand', makeRoundedBox(1.45, 0.16, 0.52, 0.02, 1, 2.5), matSteel);
    solarStand.position.set(-0.85, L.canopyTopY + 0.06, -0.35);
    const roofJunction = makeMesh('toll_roof_junction_box', makeRoundedBox(0.62, 0.24, 0.54, 0.04, 1, 2.5), matSteel);
    roofJunction.position.set(1.95, L.canopyTopY + 0.10, -0.62);
    animGroup.add(solarPanel, solarStand, roofJunction);

    // ---- 5. Structure Knob 1: Articulated Toll Barrier Gate & Crash Bollards ----
    if (hasBarrier) {
        const gateBaseY = L.islandH - 0.02;
        const gateCab = markNamedPart(makeMesh(
            'toll_barrier_cabinet',
            bakeConvexEdgeHighlight(makeRoundedBox(0.46, 1.12, 0.46, 0.05, 2, 2.4)),
            matHazard
        ));
        gateCab.position.set(L.barrierX, gateBaseY + 0.56, L.barrierZ);
        const gateCap = makeMesh('toll_barrier_cap', makeRoundedBox(0.50, 0.10, 0.50, 0.03, 1, 2.5), matDarkIron);
        gateCap.position.set(L.barrierX, gateBaseY + 1.14, L.barrierZ);
        animGroup.add(gateCab, gateCap);

        const barrierPivot = mountPivotAtLocal(
            'barrier_arm_pivot',
            animGroup,
            [L.barrierX - 0.04, gateBaseY + 0.88, L.barrierZ],
            { role: 'barrier_gate', kind: 'rigid_pivot', order: 'XYZ', axes: ['z'], limitsDeg: { z: [-85, 0] } }
        );
        const armHost = makeOffsetGroup(barrierPivot, 'barrier_arm_offset', { rot: [0, 0, 0], pos: [0, 0, 0] });

        const hubPts = [[0, -0.14], [0.15, -0.14], [0.16, 0.14], [0, 0.14]];
        const hubGeo = makeLatheProfile(hubPts, 12);
        hubGeo.rotateX(Math.PI * 0.5);
        const hubMesh = makeMesh('toll_barrier_hub', hubGeo, matDarkIron);
        armHost.add(hubMesh);
        hubGeo.dispose();

        const armLen = (L.barrierX - 0.04) - L.catchX;
        const boomCore = markNamedPart(makeMesh(
            'toll_barrier_boom',
            makeRoundedBox(armLen, 0.095, 0.065, 0.016, 1, 2.5),
            matStripeWhite
        ));
        boomCore.position.set(-armLen * 0.5, 0, 0);
        armHost.add(boomCore);

        const stripeGeo = makeRoundedBox(0.36, 0.108, 0.078, 0.012, 1, 2.5);
        for (let si = 0; si < 5; si++) {
            const sx = -0.45 - si * 0.88;
            if (sx > -armLen + 0.18) {
                const st = makeMesh(`toll_barrier_stripe_${si + 1}`, stripeGeo, matRed);
                st.position.set(sx, 0, 0);
                armHost.add(st);
            }
        }
        stripeGeo.dispose();

        const boomLed = makeMesh('toll_barrier_led_strip', makeRoundedBox(armLen - 0.35, 0.024, 0.032, 0.006, 1, 2.6), matBeacon, false);
        boomLed.position.set(-armLen * 0.5, -0.056, 0);
        armHost.add(boomLed);

        const counterWt = makeMesh('toll_barrier_counterweight', bakeConvexEdgeHighlight(makeRoundedBox(0.42, 0.16, 0.14, 0.03, 1, 2.5)), matDarkIron);
        counterWt.position.set(0.34, 0, 0);
        armHost.add(counterWt);

        // Opposite-side barrier catch post
        const catchPost = makeMesh('toll_barrier_catch_post', bakeConvexEdgeHighlight(makeRoundedBox(0.14, 0.84, 0.14, 0.02, 1, 2.5)), matSteel);
        catchPost.position.set(L.catchX, gateBaseY + 0.42, L.barrierZ);
        const catchCradle = makeMesh('toll_barrier_catch_cradle', makeRoundedBox(0.18, 0.10, 0.18, 0.02, 1, 2.5), matRubber);
        catchCradle.position.set(L.catchX, gateBaseY + 0.82, L.barrierZ);
        animGroup.add(catchPost, catchCradle);

        // Island approach crash bollards
        const rBollard = 0.085;
        const bollardPts = [[0, 0], [rBollard, 0], [rBollard, 0.72], [rBollard * 0.72, 0.80], [0, 0.82]];
        const bollardGeo = makeLatheProfile(bollardPts, 10);
        for (const [bi, bx, bz] of [
            [1, L.boothIslandX - 0.52, 2.74],
            [2, L.boothIslandX - 0.52, -2.74],
            [3, L.guardIslandX + 0.28, 2.74],
            [4, L.guardIslandX + 0.28, -2.74]
        ]) {
            const bol = makeMesh(`toll_bollard_${bi}`, bollardGeo, matHazard);
            bol.position.set(bx, L.islandH - 0.02, bz);
            animGroup.add(bol);
        }
        bollardGeo.dispose();
    }

    // ---- 6. Structure Knob 2: Overhead Canopy Signage, LED Lane Matrix & Roof Beacon ----
    if (hasCanopySignage) {
        const matTollSign = makeCanvasDecal('mat_toll_gantry_sign', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#18202C';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = pal.hazard;
            ctx2d.lineWidth = 10;
            ctx2d.strokeRect(10, 10, w - 20, h - 20);
            ctx2d.fillStyle = '#FFFFFF';
            ctx2d.font = '900 58px sans-serif';
            ctx2d.textAlign = 'center';
            ctx2d.textBaseline = 'middle';
            ctx2d.fillText('LANE 01  ·  ETC / CASH', w * 0.5, h * 0.52, w - 56);
        }, {
            width: 512, height: 144, roughness: 0.34, metalness: 0.12,
            dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.16,
            nightEmissive: '#FFFFFF', nightEmissiveIntensity: 0.85
        });

        const signBoxGeo = bakeConvexEdgeHighlight(makeRoundedBox(3.10, 0.74, 0.16, 0.03, 1, 2.5));
        const ledBayGeoF = makeRecessedPanel(0.68, 0.62, 0.18, 0.06, 0.10, 0.015, { upAxis: '+z' });
        const ledBayGeoB = makeRecessedPanel(0.68, 0.62, 0.18, 0.06, 0.10, 0.015, { upAxis: '-z' });
        const ledArrowGeo = makeRoundedBox(0.42, 0.38, 0.03, 0.008, 1, 2.6);

        for (const sz of [1, -1]) {
            const tag = sz > 0 ? 'f' : 'b';
            const signZ = sz * (L.canopyD * 0.5 + 0.10);
            const signBox = markNamedPart(makeMesh(`toll_sign_box_${tag}`, signBoxGeo, matDarkIron));
            signBox.position.set(-0.35, L.canopyCenterY + 0.24, signZ);
            animGroup.add(signBox);

            mountSurfaceDecal(`toll_sign_decal_${tag}`, signBox, matTollSign, [2.88, 0.60], {
                face: sz > 0 ? '+z' : '-z', surfaceOffset: 0.008, parent: animGroup
            });

            const ledBay = makeMesh(`toll_lane_led_bay_${tag}`, sz > 0 ? ledBayGeoF : ledBayGeoB, matDarkIron);
            ledBay.position.set(1.78, L.canopyCenterY + 0.22, signZ);
            const ledFace = makeMesh(`toll_lane_led_face_${tag}`, ledArrowGeo, matGlow, false);
            ledFace.position.set(1.78, L.canopyCenterY + 0.22, signZ + sz * 0.03);
            animGroup.add(ledBay, ledFace);
        }
        signBoxGeo.dispose();
        ledBayGeoF.dispose();
        ledBayGeoB.dispose();
        ledArrowGeo.dispose();

        // Overhead ETC / RFID antenna bar suspended beneath front canopy lip
        const etcPod = markNamedPart(makeMesh('toll_etc_sensor_pod', bakeConvexEdgeHighlight(makeRoundedBox(1.18, 0.22, 0.34, 0.04, 2, 2.4)), matSteel));
        etcPod.position.set(0, L.islandH + L.canopyH - 0.34, 1.32);
        const etcLens = makeMesh('toll_etc_sensor_lens', makeRoundedBox(0.86, 0.06, 0.12, 0.015, 1, 2.5), matGlow, false);
        etcLens.position.set(0, L.islandH + L.canopyH - 0.44, 1.38);
        animGroup.add(etcPod, etcLens);
        for (const sx of [-0.42, 0.42]) {
            makeStrutBetween(
                `toll_etc_strut_${sx > 0 ? 'l' : 'r'}`,
                [sx, L.islandH + L.canopyH + 0.04, 1.32],
                [sx, L.islandH + L.canopyH - 0.28, 1.32],
                0.032,
                matDarkIron,
                { parent: animGroup, embed: 0.03 }
            );
        }

        // Asymmetric rooftop communications mast & strobe beacon (+X corner)
        const mastX = L.boothIslandX + 0.28;
        const mastZ = 0.86;
        const mastPole = makeMesh('toll_roof_comm_mast', makeRoundedBox(0.10, 1.12, 0.10, 0.02, 1, 2.5), matSteel);
        mastPole.position.set(mastX, L.canopyTopY + 0.54, mastZ);
        const rBeacon = 0.14;
        const beaconDome = markNamedPart(makeMesh('toll_roof_beacon_dome', new THREE.SphereGeometry(rBeacon, 10, 8), matBeacon, false));
        beaconDome.position.set(mastX, L.canopyTopY + 1.14, mastZ);
        const dishPod = makeMesh('toll_roof_antenna_pod', makeRoundedBox(0.32, 0.24, 0.12, 0.03, 1, 2.4), matBoothBody);
        dishPod.position.set(mastX - 0.14, L.canopyTopY + 0.78, mastZ);
        animGroup.add(mastPole, beaconDome, dishPod);
    }

    // ---- 7. Standard Sockets & Analytical Colliders ----
    addSocket('entry_port', animGroup, [0, L.deckH, -L.snap * 0.5], [0, Math.PI, 0], { accepts: ['road_port'] });
    addSocket('exit_port', animGroup, [0, L.deckH, L.snap * 0.5], [0, 0, 0], { accepts: ['road_port'] });
    addSocket('roof_mount', animGroup, [L.canopyX, L.canopyTopY + 0.06, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addAutoCollider([roadDeck, boothIsland, guardIsland], { name: 'col_toll_deck', type: 'box', parentNode: animGroup, layer: 'terrain' });
    addAutoCollider([boothLower, boothGlass, boothRoofCap], { name: 'col_toll_booth', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider([canopyDeck, canopyFascia], { name: 'col_toll_canopy', type: 'box', parentNode: animGroup, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}