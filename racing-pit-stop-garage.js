// Asset: racing_pit_stop_garage | Pack: racing_pack | OpenPoly3D V1.0 Recipe
// Archetype: road_track_bridge (8.0m Modular Pit-Lane & Garage Bay) | Rig: static_diorama
// Features: Open garage bay, cantilevered pit canopy, telemetry rig, tire rack, apex kerbs & night LEDs

export const meta = {
    id: 'racing_pit_stop_garage',
    name: 'Racing Pit Stop Garage',
    pack: 'racing_pack',
    archetype: 'road_track_bridge',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 8.0,
    placement: { surface: 'floor', clearanceRadius: 4.0, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_road_8m', 'tiling_surface', 'pit_stop_service', 'night_lighting'],
    sceneTags: ['racing', 'pit_stop', 'garage', 'motorsport', 'track', 'modular', 'paddock'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 42, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'scuderia_red', options: ['scuderia_red', 'apex_cobalt', 'stealth_lime'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bayHeight: { type: 'number', group: 'proportion', default: 3.3, min: 3.0, max: 3.9, step: 0.3 },
        kerbSegments: { type: 'number', group: 'structure', default: 8, min: 6, max: 10, step: 2 },
        hasPitWallAndBoom: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Scuderia Pit Bay', values: { colorway: 'scuderia_red', accentColor: '', bayHeight: 3.3, kerbSegments: 8, hasPitWallAndBoom: true, nightMode: false } },
        compact_min: { label: 'Club Open Pit', values: { colorway: 'scuderia_red', accentColor: '', bayHeight: 3.0, kerbSegments: 6, hasPitWallAndBoom: false, nightMode: false } },
        grand_max: { label: 'Grand Prix Garage', values: { colorway: 'apex_cobalt', accentColor: '', bayHeight: 3.9, kerbSegments: 10, hasPitWallAndBoom: true, nightMode: false } },
        night_or_state: { label: 'Endurance Night Pit', values: { colorway: 'stealth_lime', accentColor: '#00E5FF', bayHeight: 3.6, kerbSegments: 8, hasPitWallAndBoom: true, nightMode: true } },
        alt_silhouette: { label: 'Open Apron Paddock', values: { colorway: 'apex_cobalt', accentColor: '#FF9E2C', bayHeight: 3.6, kerbSegments: 8, hasPitWallAndBoom: false, nightMode: false } }
    },
    relatedAssets: ['racing_formula_car', 'trackside_start_gantry', 'pit_crew_mechanic_vinyl', 'golden_city_asphalt_road'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['scuderia_red', 'apex_cobalt', 'stealth_lime'], 'scuderia_red');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bayHeight = clamp(options.bayHeight, 3.0, 3.9, 3.3);
    const kerbSegments = clampInt(options.kerbSegments, 6, 10, 8);
    const hasPitWallAndBoom = options.hasPitWallAndBoom !== undefined ? Boolean(options.hasPitWallAndBoom) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, bayHeight, kerbSegments, hasPitWallAndBoom, nightMode });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: 'road_track_bridge', sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        scuderia_red: { primary: '#C93B4B', secondary: '#EFEAE0', dark: '#2E333B', asphalt: '#2A2E35', floor: '#58606C', steel: '#B8C4D0', kerbA: '#D6383E', kerbB: '#F2EFE9', glow: '#FF9E2C', teamTag: 'APEX PIT 01' },
        apex_cobalt: { primary: '#2F6FD6', secondary: '#EEF4FA', dark: '#262C36', asphalt: '#282C34', floor: '#515B69', steel: '#C2CDD9', kerbA: '#2F6FD6', kerbB: '#F2EFE9', glow: '#00E5FF', teamTag: 'APEX PIT 02' },
        stealth_lime: { primary: '#3B8C5A', secondary: '#E5EDE8', dark: '#22272E', asphalt: '#252930', floor: '#47505A', steel: '#AAB6C2', kerbA: '#7AC943', kerbB: '#2E333B', glow: '#00E5FF', teamTag: 'APEX PIT 03' }
    };
    const pal = PALETTES[colorway] || PALETTES.scuderia_red;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        snap: 8.0,
        deckH: 0.20,
        floorH: 0.26,
        curbH: 0.16,
        asphaltW: 3.80,
        asphaltX: 1.50,
        pitLaneCenterX: 1.65,
        garageFloorW: 3.60,
        garageFloorX: -2.20,
        outerCurbW: 0.60,
        outerCurbX: 3.70,
        bayH: bayHeight,
        wallBackX: -3.72,
        wallThick: 0.36,
        bayFrontX: -0.62,
        bayDepthZ: 7.00,
        canopyFrontX: 1.56,
        canopyThick: 0.24,
        kerbCount: kerbSegments,
        hasPitWallAndBoom
    });

    const matAsphalt = makeMat('mat_pit_asphalt', 'stone_mineral', { color: pal.asphalt, roughness: 0.90, metalness: 0.02, weathering: roleProfile.weatheringPreset });
    const matConcrete = makeMat('mat_pit_concrete', 'stone_mineral', { color: '#7D8490', roughness: 0.86, metalness: 0.02 });
    const matFloor = makeMat('mat_garage_floor', 'primary_surface', { color: pal.floor, roughness: 0.46, metalness: 0.06, microKind: 'panel_lines' });
    const matPrimary = makeMat('mat_team_primary', 'primary_surface', { color: pal.primary, roughness: 0.38, metalness: 0.14, microKind: 'panel_lines' });
    const matSecondary = makeMat('mat_team_secondary', 'secondary_trim', { color: pal.secondary, roughness: 0.50, metalness: 0.06 });
    const matDark = makeMat('mat_pit_dark_frame', 'secondary_trim', { color: pal.dark, roughness: 0.44, metalness: 0.36, hdrMetalness: 0.68 });
    const matSteel = makeMat('mat_pit_steel', 'metal_hardware', { color: pal.steel, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90 });
    const matRubber = makeMat('mat_pit_tire', 'secondary_trim', { color: '#24272D', roughness: 0.84, metalness: 0.03, microKind: 'rubber' });
    const matStripe = makeMat('mat_pit_stripe', 'primary_surface', { color: '#F2C94C', roughness: 0.60, metalness: 0.02 });
    const matKerbA = makeMat('mat_kerb_a', 'primary_surface', { color: pal.kerbA, roughness: 0.66, metalness: 0.03 });
    const matKerbB = makeMat('mat_kerb_b', 'secondary_trim', { color: pal.kerbB, roughness: 0.70, metalness: 0.02 });
    const matGlass = makeMat('mat_pit_glass', 'glass_clear', { color: '#8FD3F4', roughness: 0.12, metalness: 0.18, transparent: true, opacity: 0.55, depthWrite: false });
    const matGlow = makeMat('mat_pit_led', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matGreenLight = makeMat('mat_pit_go_light', 'emissive_core', {
        color: '#2EE66B', roughness: 0.14, metalness: 0.08,
        emissive: '#2EE66B', emissiveIntensity: nightMode ? 1.40 : 0.35,
        dayEmissive: '#2EE66B', dayEmissiveIntensity: 0.35,
        nightEmissive: '#2EE66B', nightEmissiveIntensity: 1.40
    });

    const matFasciaDecal = makeCanvasDecal('mat_pit_fascia_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.dark;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = pal.primary;
        ctx2d.fillRect(0, 0, w, h * 0.22);
        ctx2d.fillRect(0, h * 0.84, w, h * 0.16);
        const sq = 22;
        for (let cx = 0; cx < 4; cx++) {
            for (let cy = 0; cy < 3; cy++) {
                ctx2d.fillStyle = (cx + cy) % 2 === 0 ? '#F2EFE9' : '#22262E';
                ctx2d.fillRect(18 + cx * sq, h * 0.28 + cy * sq, sq, sq);
                ctx2d.fillRect(w - 18 - (cx + 1) * sq, h * 0.28 + cy * sq, sq, sq);
            }
        }
        ctx2d.fillStyle = '#FFFFFF';
        ctx2d.font = 'bold 54px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText(pal.teamTag, w * 0.5, h * 0.54, w * 0.58);
    }, { width: 512, height: 128, roughness: 0.36, metalness: 0.12, dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.10, nightEmissive: glowHex, nightEmissiveIntensity: 0.95 });

    const matFloorDecal = makeCanvasDecal('mat_pit_box_decal', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.strokeStyle = '#F2C94C';
        ctx2d.lineWidth = 14;
        ctx2d.strokeRect(20, 20, w - 40, h - 40);
        ctx2d.fillStyle = '#F2EFE9';
        ctx2d.font = 'bold 88px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('PIT 01', w * 0.5, h * 0.42, w - 80);
        ctx2d.fillStyle = pal.primary;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.86);
        ctx2d.lineTo(w * 0.30, h * 0.66);
        ctx2d.lineTo(w * 0.70, h * 0.66);
        ctx2d.closePath();
        ctx2d.fill();
    }, { width: 512, height: 512, roughness: 0.82, metalness: 0.02 });

    const matTelemetryDecal = makeCanvasDecal('mat_pit_telemetry_screen', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#121924';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#00E5FF';
        ctx2d.lineWidth = 5;
        ctx2d.beginPath();
        ctx2d.moveTo(20, h * 0.72);
        ctx2d.lineTo(90, h * 0.42);
        ctx2d.lineTo(170, h * 0.54);
        ctx2d.lineTo(260, h * 0.26);
        ctx2d.lineTo(360, h * 0.36);
        ctx2d.lineTo(480, h * 0.22);
        ctx2d.stroke();
        ctx2d.fillStyle = '#FF9E2C';
        for (let i = 0; i < 4; i++) {
            ctx2d.fillRect(36 + i * 116, h * 0.76, 84, 34);
        }
        ctx2d.fillStyle = '#E8F6FF';
        ctx2d.font = 'bold 28px monospace';
        ctx2d.fillText('LAP 1:18.42  TIRE 94C', 28, 42, w - 56);
    }, { width: 512, height: 256, transparent: false, roughness: 0.16, metalness: 0.05, dayEmissive: '#00E5FF', dayEmissiveIntensity: 0.42, nightEmissive: '#00E5FF', nightEmissiveIntensity: 1.30 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.scuderia_red;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_team_primary) matByName.mat_team_primary.color.set(p.primary);
        if (matByName.mat_team_secondary) matByName.mat_team_secondary.color.set(p.secondary);
        if (matByName.mat_pit_dark_frame) matByName.mat_pit_dark_frame.color.set(p.dark);
        if (matByName.mat_pit_asphalt) matByName.mat_pit_asphalt.color.set(p.asphalt);
        if (matByName.mat_garage_floor) matByName.mat_garage_floor.color.set(p.floor);
        if (matByName.mat_kerb_a) matByName.mat_kerb_a.color.set(p.kerbA);
        if (matByName.mat_kerb_b) matByName.mat_kerb_b.color.set(p.kerbB);
        if (matByName.mat_pit_led) {
            matByName.mat_pit_led.color.set(g);
            setDayEmissive(matByName.mat_pit_led, g, 0.28);
            setNightEmissive(matByName.mat_pit_led, g, 1.55);
        }
        if (matByName.mat_pit_fascia_decal) {
            setNightEmissive(matByName.mat_pit_fascia_decal, g, 0.95);
        }
    });

    // --- 1. MODULAR 8.0m DECK SLABS (FLUSH Z = ±4.0m SEAMS) ---
    const asphaltDeck = markNamedPart(makeMesh('pit_lane_asphalt', makeRoundedBox(L.asphaltW, L.deckH, L.snap, 0.015, { segments: 1, smoothness: 2.6, flatAxes: ['z'] }), matAsphalt));
    asphaltDeck.position.set(L.asphaltX, L.deckH * 0.5, 0);
    animGroup.add(asphaltDeck);

    const garageFloor = markNamedPart(makeMesh('garage_epoxy_floor', makeRoundedBox(L.garageFloorW, L.floorH, L.snap, 0.016, { segments: 1, smoothness: 2.6, flatAxes: ['z'] }), matFloor));
    garageFloor.position.set(L.garageFloorX, L.floorH * 0.5, 0);
    animGroup.add(garageFloor);

    const apronRamp = makeMesh('garage_apron_ramp', makeRoundedBox(0.24, 0.06, L.snap, 0.012, { segments: 1, smoothness: 2.5, flatAxes: ['z'] }), matConcrete);
    apronRamp.position.set(-0.32, L.deckH + 0.012, 0);
    apronRamp.rotation.z = -0.22;
    animGroup.add(apronRamp);

    const outerCurbH = L.deckH + L.curbH;
    const outerCurb = markNamedPart(makeMesh('pit_outer_curb_base', makeRoundedBox(L.outerCurbW, outerCurbH, L.snap, 0.016, { segments: 1, smoothness: 2.6, flatAxes: ['z'] }), matConcrete));
    outerCurb.position.set(L.outerCurbX, outerCurbH * 0.5, 0);
    animGroup.add(outerCurb);

    // Alternating Apex Kerb Blocks (Structure Knob)
    const kerbLen = L.snap / L.kerbCount;
    const kerbGeo = makeRoundedBox(L.outerCurbW - 0.08, 0.042, kerbLen - 0.02, 0.010, 1, 2.6);
    for (let i = 0; i < L.kerbCount; i++) {
        const kz = -L.snap * 0.5 + (i + 0.5) * kerbLen;
        const kerb = makeMesh(`apex_kerb_block_${i + 1}`, kerbGeo, i % 2 === 0 ? matKerbA : matKerbB);
        kerb.position.set(L.outerCurbX - 0.02, outerCurbH + 0.018, kz);
        animGroup.add(kerb);
    }
    kerbGeo.dispose();

    // Raised Solid Pit-Lane Markings (>= 0.016m, no polygonOffset) & Recessed Drain
    const laneLine = makeMesh('pit_lane_fast_stripe', makeRoundedBox(0.12, 0.016, L.snap - 0.04, 0.004, { segments: 1, smoothness: 2.6, flatAxes: ['z'] }), matStripe);
    laneLine.position.set(2.96, L.deckH + 0.008, 0);
    animGroup.add(laneLine);

    const boxBarGeo = makeRoundedBox(1.85, 0.016, 0.14, 0.004, 1, 2.6);
    for (const sz of [-1, 1]) {
        const bar = makeMesh(`pit_box_stop_bar_${sz > 0 ? 'f' : 'b'}`, boxBarGeo, matStripe);
        bar.position.set(1.38, L.deckH + 0.008, sz * 2.55);
        animGroup.add(bar);
    }
    boxBarGeo.dispose();

    const drainGeo = makeRecessedPanel(0.32, 0.05, 0.96, 0.04, 0.036, 0.006, { upAxis: '+y' });
    for (const dz of [-2.4, 0, 2.4]) {
        const drain = makeMesh(`pit_apron_drain_${dz}`, drainGeo, matSteel);
        drain.position.set(-0.08, L.deckH - 0.018, dz);
        animGroup.add(drain);
    }
    drainGeo.dispose();

    mountSurfaceDecal('pit_box_floor_stencil', asphaltDeck, matFloorDecal, [2.10, 2.60], {
        face: '+y', offsetUV: [-0.08, 0], surfaceOffset: 0.005, parent: animGroup
    });

    // --- 2. PIT STOP GARAGE STRUCTURE (OPEN +X BAY) ---
    const wallY = L.floorH + L.bayH * 0.5 - 0.02;
    const backWall = markNamedPart(makeMesh('garage_back_wall', makeRoundedBox(L.wallThick, L.bayH, L.bayDepthZ, 0.04, 2, 2.5), matSecondary));
    backWall.position.set(L.wallBackX, wallY, 0);
    animGroup.add(backWall);

    const backDado = makeMesh('garage_back_dado', makeRoundedBox(L.wallThick + 0.04, 0.92, L.bayDepthZ + 0.04, 0.03, 1, 2.5), matDark);
    backDado.position.set(L.wallBackX, L.floorH + 0.44, 0);
    animGroup.add(backDado);

    const sideWallW = (L.bayFrontX - L.wallBackX) + 0.14;
    const sideWallX = (L.wallBackX + L.bayFrontX) * 0.5;
    const sideWallGeo = makeRoundedBox(sideWallW, L.bayH, L.wallThick, 0.04, 2, 2.5);
    const sideTrimGeo = makeRoundedBox(sideWallW + 0.04, 0.34, L.wallThick + 0.04, 0.03, 1, 2.5);
    const frontColGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.32, L.bayH + 0.06, 0.34, 0.035, 2, 2.5));

    for (const sz of [-1, 1]) {
        const tag = sz > 0 ? 'f' : 'b';
        const sw = markNamedPart(makeMesh(`garage_side_wall_${tag}`, sideWallGeo, matSecondary));
        sw.position.set(sideWallX, wallY, sz * (L.bayDepthZ * 0.5 - L.wallThick * 0.5));
        animGroup.add(sw);

        const stripe = makeMesh(`garage_side_stripe_${tag}`, sideTrimGeo, matPrimary);
        stripe.position.set(sideWallX, L.floorH + L.bayH * 0.68, sz * (L.bayDepthZ * 0.5 - L.wallThick * 0.5));
        animGroup.add(stripe);

        const col = markNamedPart(makeMesh(`garage_front_column_${tag}`, frontColGeo, matDark));
        col.position.set(L.bayFrontX, wallY + 0.02, sz * (L.bayDepthZ * 0.5 - 0.18));
        animGroup.add(col);
    }
    sideWallGeo.dispose(); sideTrimGeo.dispose(); frontColGeo.dispose();

    // Rolled-up Sectional Shutter Header & Guide Tracks
    const shutterH = 0.52;
    const shutterHeader = markNamedPart(makeMesh('garage_roller_shutter', makeRoundedBox(0.24, shutterH, L.bayDepthZ - 0.68, 0.025, 2, 2.6), matSteel));
    shutterHeader.position.set(L.bayFrontX - 0.04, L.floorH + L.bayH - shutterH * 0.5 - 0.04, 0);
    animGroup.add(shutterHeader);

    const slatGeo = makeRoundedBox(0.03, 0.035, L.bayDepthZ - 0.72, 0.008, 1, 2.6);
    for (let si = 0; si < 3; si++) {
        const slat = makeMesh(`shutter_slat_${si + 1}`, slatGeo, matDark);
        slat.position.set(L.bayFrontX + 0.09, L.floorH + L.bayH - 0.14 - si * 0.16, 0);
        animGroup.add(slat);
    }
    slatGeo.dispose();

    // Back-3/4 Exterior Industrial Details (Service Door, HVAC Condensers, Structural Ribs)
    const backDoor = markNamedPart(makeMesh('garage_rear_service_door', makeRecessedPanel(0.18, 2.08, 1.05, 0.09, 0.11, 0.018, { upAxis: '-x' }), matDark));
    backDoor.position.set(L.wallBackX - L.wallThick * 0.5 - 0.02, L.floorH + 1.04, -1.55);
    animGroup.add(backDoor);

    const hvacGeo = makeRecessedPanel(0.28, 0.76, 0.88, 0.08, 0.16, 0.02, { upAxis: '-x' });
    for (const [hi, hz] of [[1, 0.95], [2, 2.15]]) {
        const hvac = makeMesh(`rear_hvac_unit_${hi}`, hvacGeo, matSteel);
        hvac.position.set(L.wallBackX - L.wallThick * 0.5 - 0.10, L.floorH + 1.55, hz);
        animGroup.add(hvac);
    }
    hvacGeo.dispose();

    const ribGeo = makeRoundedBox(0.10, L.bayH - 0.12, 0.16, 0.02, 1, 2.5);
    for (const rz of [-2.85, -0.35, 2.95]) {
        const rib = makeMesh(`rear_wall_rib_${rz}`, ribGeo, matDark);
        rib.position.set(L.wallBackX - L.wallThick * 0.5 - 0.03, wallY, rz);
        animGroup.add(rib);
    }
    ribGeo.dispose();

    // --- 3. ROOF DECK, CANTILEVERED PIT CANOPY & HERO ASYMMETRIC TIMING TOWER ---
    const roofY = L.floorH + L.bayH + L.canopyThick * 0.5 - 0.04;
    const mainRoofW = 3.50;
    const mainRoof = markNamedPart(makeMesh('garage_main_roof', makeRoundedBox(mainRoofW, L.canopyThick + 0.12, L.bayDepthZ + 0.36, 0.04, 2, 2.5), matDark));
    mainRoof.position.set(-2.22, roofY + 0.06, 0);
    animGroup.add(mainRoof);

    const canopyW = 2.16;
    const canopyX = -0.52 + canopyW * 0.5;
    const canopyDeck = markNamedPart(makeMesh('pit_canopy_overhang', makeRoundedBox(canopyW, L.canopyThick, L.bayDepthZ + 0.44, 0.04, 2, 2.5), matPrimary));
    canopyDeck.position.set(canopyX, roofY, 0);
    animGroup.add(canopyDeck);

    // Fascia Livery Signboard (+X Facing Pit Lane)
    const fascia = markNamedPart(makeMesh('pit_canopy_fascia', bakeConvexEdgeHighlight(makeRoundedBox(0.14, 0.62, L.bayDepthZ + 0.48, 0.025, 2, 2.5)), matDark));
    fascia.position.set(L.canopyFrontX, roofY + 0.12, 0);
    animGroup.add(fascia);

    mountSurfaceDecal('pit_fascia_livery_sign', fascia, matFasciaDecal, [L.bayDepthZ + 0.24, 0.52], {
        face: '+x', surfaceOffset: 0.008, parent: animGroup
    });

    // Structural Cantilever Diagonal Braces
    for (const sz of [-1, 1]) {
        const bz = sz * (L.bayDepthZ * 0.5 - 0.22);
        makeStrutBetween(`canopy_brace_${sz > 0 ? 'f' : 'b'}`, [L.bayFrontX + 0.06, L.floorH + L.bayH - 0.92, bz], [L.canopyFrontX - 0.22, roofY - 0.06, bz], 0.055, matSteel, { parent: animGroup, embed: 0.03 });
    }

    // Under-Canopy & Interior LED Work-Light Bars
    const ledGeo = makeRoundedBox(0.14, 0.06, 1.85, 0.015, 1, 2.5);
    for (const [lx, lz] of [[0.65, -1.85], [0.65, 1.85], [-2.05, -1.65], [-2.05, 1.65]]) {
        const led = makeMesh(`pit_led_bar_${lx}_${lz}`, ledGeo, matGlow, false);
        led.position.set(lx, roofY - L.canopyThick * 0.5 - 0.02, lz);
        animGroup.add(led);
    }
    ledGeo.dispose();

    // Pit-Exit Traffic Light Signal Pod (+Z Canopy Corner)
    const sigBox = markNamedPart(makeMesh('pit_signal_housing', makeRoundedBox(0.22, 0.48, 0.22, 0.03, 2, 2.5), matDark));
    sigBox.position.set(L.canopyFrontX + 0.04, roofY - 0.34, L.bayDepthZ * 0.5 + 0.06);
    animGroup.add(sigBox);
    const sigLensGeo = new THREE.SphereGeometry(0.065, 8, 6);
    const sigTop = makeMesh('pit_signal_amber', sigLensGeo, matGlow, false);
    sigTop.position.set(L.canopyFrontX + 0.14, roofY - 0.24, L.bayDepthZ * 0.5 + 0.06);
    const sigBot = makeMesh('pit_signal_green', sigLensGeo, matGreenLight, false);
    sigBot.position.set(L.canopyFrontX + 0.14, roofY - 0.42, L.bayDepthZ * 0.5 + 0.06);
    animGroup.add(sigTop, sigBot);
    sigLensGeo.dispose();

    // Top-Down Roof Detail + Hero Asymmetric Telemetry / Timing Tower (-Z Rear-Left Corner)
    const roofTopY = roofY + L.canopyThick * 0.5 + 0.12;
    const chiller = markNamedPart(makeMesh('roof_ac_chiller', makeRoundedBox(1.20, 0.48, 1.65, 0.05, 2, 2.5), matSteel));
    chiller.position.set(-2.35, roofTopY + 0.22, 1.55);
    animGroup.add(chiller);

    const skylightGeo = makeRoundedBox(1.05, 0.14, 1.45, 0.03, 1, 2.5);
    const skylight = makeMesh('roof_skylight_pane', skylightGeo, matGlass, false);
    skylight.position.set(-2.15, roofTopY + 0.05, -0.35);
    animGroup.add(skylight);
    skylightGeo.dispose();

    const towerBase = markNamedPart(makeMesh('roof_telemetry_pod', makeRoundedBox(1.15, 0.85, 1.25, 0.06, 2, 2.5), matPrimary));
    towerBase.position.set(-2.85, roofTopY + 0.40, -2.45);
    animGroup.add(towerBase);

    const towerWin = makeMesh('roof_telemetry_glass', makeRoundedBox(0.08, 0.36, 0.88, 0.015, 1, 2.5), matGlass, false);
    towerWin.position.set(-2.27, roofTopY + 0.48, -2.45);
    animGroup.add(towerWin);

    makeStrutBetween('telemetry_mast_pole', [-2.85, roofTopY + 0.78, -2.45], [-2.85, roofTopY + 2.05, -2.45], 0.04, matSteel, { parent: animGroup, embed: 0.03 });
    const dishGeo = makeLatheProfile([[0, 0], [0.06, 0.02], [0.24, 0.09], [0.28, 0.12], [0.24, 0.14], [0.05, 0.06], [0, 0.04]], 10);
    const dish = makeMesh('telemetry_radar_dish', dishGeo, matSecondary);
    dish.position.set(-2.78, roofTopY + 1.72, -2.45);
    dish.rotation.z = -Math.PI * 0.38;
    animGroup.add(dish);
    dishGeo.dispose();

    const mastBeacon = makeMesh('telemetry_mast_beacon', new THREE.SphereGeometry(0.09, 8, 6), matGlow, false);
    mastBeacon.position.set(-2.85, roofTopY + 2.08, -2.45);
    animGroup.add(mastBeacon);

    // --- 4. INTERIOR GARAGE BAY EQUIPMENT ---
    // Rolling Red Tool Cabinet
    const toolCab = markNamedPart(makeMesh('garage_tool_cabinet', makeRoundedBox(0.76, 1.08, 1.35, 0.04, 2, 2.5), matPrimary));
    toolCab.position.set(-3.08, L.floorH + 0.52, -1.85);
    animGroup.add(toolCab);
    const cabTop = makeMesh('tool_cabinet_top', makeRoundedBox(0.80, 0.06, 1.39, 0.015, 1, 2.5), matDark);
    cabTop.position.set(-3.08, L.floorH + 1.07, -1.85);
    animGroup.add(cabTop);

    // Telemetry Pit Workbench & Glowing Monitor
    const bench = markNamedPart(makeMesh('garage_telemetry_bench', makeRoundedBox(0.82, 0.92, 1.48, 0.035, 2, 2.5), matDark));
    bench.position.set(-3.04, L.floorH + 0.44, 0.05);
    animGroup.add(bench);
    const monitor = markNamedPart(makeMesh('garage_telemetry_monitor', makeRoundedBox(0.10, 0.56, 1.06, 0.02, 2, 2.5), matDark));
    monitor.position.set(-3.16, L.floorH + 1.24, 0.05);
    animGroup.add(monitor);
    makeStrutBetween('telemetry_monitor_stand', [-3.16, L.floorH + 0.88, 0.05], [-3.16, L.floorH + 1.00, 0.05], 0.045, matSteel, { parent: animGroup, embed: 0.02 });
    mountSurfaceDecal('telemetry_screen_ui', monitor, matTelemetryDecal, [0.96, 0.46], {
        face: '+x', surfaceOffset: 0.005, parent: animGroup
    });

    // 2-Tier Racing Tire Rack (Lean 6x10 Torus Tires)
    const rackZ = 1.92;
    const rackPostGeo = makeRoundedBox(0.08, 1.82, 0.08, 0.012, 1, 2.5);
    for (const [rx, rz] of [[-3.32, rackZ - 0.72], [-2.72, rackZ - 0.72], [-3.32, rackZ + 0.72], [-2.72, rackZ + 0.72]]) {
        const rp = makeMesh(`tire_rack_post_${rx}_${rz}`, rackPostGeo, matSteel);
        rp.position.set(rx, L.floorH + 0.89, rz);
        animGroup.add(rp);
    }
    rackPostGeo.dispose();

    const slickGeo = new THREE.TorusGeometry(0.24, 0.11, 6, 10);
    const rimGeo = new THREE.CylinderGeometry(0.15, 0.15, 0.14, 8);
    rimGeo.rotateX(Math.PI * 0.5);
    for (let tier = 0; tier < 2; tier++) {
        const ty = L.floorH + 0.46 + tier * 0.78;
        makeStrutBetween(`tire_rack_bar_${tier}_a`, [-3.28, ty - 0.20, rackZ - 0.72], [-3.28, ty - 0.20, rackZ + 0.72], 0.03, matSteel, { parent: animGroup, embed: 0.02 });
        makeStrutBetween(`tire_rack_bar_${tier}_b`, [-2.76, ty - 0.20, rackZ - 0.72], [-2.76, ty - 0.20, rackZ + 0.72], 0.03, matSteel, { parent: animGroup, embed: 0.02 });
        for (let ti = 0; ti < 4; ti++) {
            const tz = rackZ - 0.48 + ti * 0.32;
            const slick = makeMesh(`rack_slick_${tier}_${ti}`, slickGeo, matRubber);
            slick.position.set(-3.02, ty, tz);
            const rim = makeMesh(`rack_rim_${tier}_${ti}`, rimGeo, matSteel);
            rim.position.set(-3.02, ty, tz);
            animGroup.add(slick, rim);
        }
    }
    slickGeo.dispose(); rimGeo.dispose();

    // Twin Nitrogen Air-Gun Cylinders
    const tankGeo = makeLatheProfile([[0, 0], [0.13, 0], [0.14, 0.08], [0.14, 0.86], [0.10, 0.98], [0.05, 1.04], [0.05, 1.12], [0, 1.12]], 10);
    for (const [ni, nz] of [[1, -2.85], [2, -2.52]]) {
        const tank = makeMesh(`nitrogen_tank_${ni}`, tankGeo, matSteel);
        tank.position.set(-1.92, L.floorH - 0.01, nz);
        animGroup.add(tank);
    }
    tankGeo.dispose();

    // --- 5. STRUCTURE KNOB: OUTER PIT WALL, TIRE BARRIER & OVERHEAD AIR-GUN BOOM ---
    if (L.hasPitWallAndBoom) {
        const wallH = 0.86;
        const pitWall = markNamedPart(makeMesh('trackside_pit_wall', makeRoundedBox(0.24, wallH, L.snap, 0.025, { segments: 1, smoothness: 2.5, flatAxes: ['z'] }), matConcrete));
        pitWall.position.set(3.86, outerCurbH + wallH * 0.5 - 0.02, 0);
        animGroup.add(pitWall);

        const wallRail = makeMesh('pit_wall_top_rail', bakeConvexEdgeHighlight(makeRoundedBox(0.10, 0.12, L.snap, 0.015, { segments: 1, smoothness: 2.6, flatAxes: ['z'] })), matSteel);
        wallRail.position.set(3.86, outerCurbH + wallH + 0.04, 0);
        animGroup.add(wallRail);

        const barrierTireGeo = new THREE.TorusGeometry(0.20, 0.085, 6, 10);
        barrierTireGeo.rotateX(Math.PI * 0.5);
        for (const bz of [-3.25, 3.25]) {
            for (let st = 0; st < 3; st++) {
                const bt = makeMesh(`barrier_tire_${bz}_${st}`, barrierTireGeo, matRubber);
                bt.position.set(3.52, outerCurbH + 0.085 + st * 0.165, bz);
                animGroup.add(bt);
            }
        }
        barrierTireGeo.dispose();

        // Overhead Pit-Stop Air-Gun Swing Boom
        const boomY = roofY - L.canopyThick * 0.5 - 0.16;
        makeStrutBetween('pit_boom_anchor', [-0.42, boomY + 0.18, 0], [1.22, boomY, 0], 0.045, matSteel, { parent: animGroup, embed: 0.03 });
        const boomHead = markNamedPart(makeMesh('pit_boom_reel_box', makeRoundedBox(0.32, 0.22, 0.32, 0.03, 2, 2.5), matPrimary));
        boomHead.position.set(1.22, boomY - 0.06, 0);
        animGroup.add(boomHead);
        makeStrutBetween('pit_boom_air_hose', [1.22, boomY - 0.16, 0], [1.22, boomY - 0.88, 0], 0.024, matDark, { parent: animGroup, embed: 0.02 });
    }

    // --- 6. SOCKETS & ANALYTICAL COLLIDERS ---
    addSocket('entry_port', animGroup, [L.pitLaneCenterX, L.deckH, -L.snap * 0.5], [0, Math.PI, 0], { accepts: ['road_port'] });
    addSocket('exit_port', animGroup, [L.pitLaneCenterX, L.deckH, L.snap * 0.5], [0, 0, 0], { accepts: ['road_port'] });
    addSocket('roof_mount', animGroup, [-2.20, roofTopY + 0.02, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addCollider({ name: 'col_pit_deck', type: 'box', parentNode: animGroup, center: [0, L.deckH * 0.5, 0], halfExtents: [4.0, L.deckH * 0.5, 4.0], layer: 'terrain' });
    addCollider({ name: 'col_garage_shell', type: 'box', parentNode: animGroup, center: [-2.22, L.floorH + L.bayH * 0.5, 0], halfExtents: [1.75, L.bayH * 0.5, L.bayDepthZ * 0.5], layer: 'architecture' });
    addCollider({ name: 'col_pit_canopy', type: 'box', parentNode: animGroup, center: [canopyX, roofY, 0], halfExtents: [canopyW * 0.5 + 0.08, 0.28, L.bayDepthZ * 0.5 + 0.24], layer: 'architecture' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}