// Asset: road_line_striping_machine | Pack: construction | OpenPoly3D V1.0 Recipe
// Compact self-propelled ride-on highway & municipal road line striping machine (16A_wheeled_aircraft)
// Features pressurized paint & glass-bead hoppers, ROPS canopy, side hydraulic spray boom, and hose reel.

export const meta = {
    id: 'road_line_striping_machine',
    name: 'Road Line Striping Machine',
    pack: 'construction',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.65, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['driveable_vehicle', 'road_striping', 'deployable_boom'],
    sceneTags: ['construction', 'road_striper', 'machinery', 'vehicle', 'industrial', 'municipal'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'highway_yellow', options: ['highway_yellow', 'municipal_orange', 'airport_white'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        tankCapacity: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.25, step: 0.1 },
        hasRopsCanopy: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.25 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Highway Yellow Striper', values: { colorway: 'highway_yellow', accentColor: '', tankCapacity: 1.0, hasRopsCanopy: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Open-Deck Unit', values: { colorway: 'municipal_orange', accentColor: '', tankCapacity: 0.85, hasRopsCanopy: false, openAmount: 0.0, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Heavy Highway Deployed', values: { colorway: 'highway_yellow', accentColor: '', tankCapacity: 1.25, hasRopsCanopy: true, openAmount: 1.0, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Night Airfield Striper', values: { colorway: 'airport_white', accentColor: '#FF9E2C', tankCapacity: 1.05, hasRopsCanopy: true, openAmount: 0.5, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Open-Cab Boom Extended', values: { colorway: 'municipal_orange', accentColor: '#00E5FF', tankCapacity: 1.15, hasRopsCanopy: false, openAmount: 0.75, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['asphalt_roller_compactor', 'road_work_arrow_board', 'thermoplastic_paint_kettle', 'traffic_cone_barricade_set'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeWheelWellChassis, buildVehicleWheel, buildTelescopingPiston,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['highway_yellow', 'municipal_orange', 'airport_white'], 'highway_yellow');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const tankCapacity = clamp(options.tankCapacity, 0.85, 1.25, 1.0);
    const hasRopsCanopy = options.hasRopsCanopy !== undefined ? Boolean(options.hasRopsCanopy) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, tankCapacity, hasRopsCanopy, openAmount, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        highway_yellow: { body: '#F2B705', frame: '#2B303A', rim: '#C4CED8', caliper: '#E63946', beacon: '#FF9E2C', stripe: '#1D2128' },
        municipal_orange: { body: '#E86A17', frame: '#262B33', rim: '#D0D7DF', caliper: '#F2B705', beacon: '#FF9E2C', stripe: '#EEF5FB' },
        airport_white: { body: '#EEF3F8', frame: '#323A46', rim: '#B8C4D0', caliper: '#E86A17', beacon: '#FF9E2C', stripe: '#D93829' }
    };
    const pal = PALETTES[colorway] || PALETTES.highway_yellow;
    const beaconHex = resolveHex(accentColor, pal.beacon);

    const L = strictLayout({
        S,
        length: 2.52 * S,
        width: 1.24 * S,
        groundClearance: 0.22 * S,
        deckY: 0.56 * S,
        roofY: 1.96 * S,
        rWheel: 0.25 * S,
        tireW: 0.18 * S,
        frontAxleZ: 0.80 * S,
        rearAxleZ: -0.82 * S,
        trackHalfW: 0.64 * S,
        rTank: 0.25 * tankCapacity * S,
        tankH: 0.56 * tankCapacity * S,
        rBead: 0.145 * S,
        beadH: 0.40 * S,
        rReel: 0.16 * S,
        boomReach: 0.36 * S,
        boomSlide: 0.32 * S,
        hasRopsCanopy
    });

    const sm = roleProfile.smoothness || 2.45;
    const matBody = makeMat('mat_striper_body', 'primary_surface', { color: pal.body, roughness: 0.26, metalness: 0.16, hdrClearcoat: 0.65 });
    const matFrame = makeMat('mat_striper_frame', 'secondary_trim', { color: pal.frame, roughness: 0.44, metalness: 0.46, hdrMetalness: 0.80, microKind: 'panel_lines' });
    const matTire = makeMat('mat_striper_tire', 'secondary_trim', { color: '#1F232A', roughness: 0.88, metalness: 0.02, microKind: 'rubber', aoAxis: 'radial_x' });
    const matHose = makeMat('mat_striper_hose', 'secondary_trim', { color: '#232730', roughness: 0.86, metalness: 0.02, microKind: 'rubber' });
    const matRim = makeMat('mat_striper_rim', 'metal_hardware', { color: pal.rim, roughness: 0.28, metalness: 0.52, hdrMetalness: 0.86, aoAxis: 'radial_x' });
    const matRotor = makeMat('mat_striper_rotor', 'metal_hardware', { color: '#6E7682', roughness: 0.36, metalness: 0.50, hdrMetalness: 0.82, aoAxis: 'radial_x' });
    const matCaliper = makeMat('mat_striper_caliper', 'primary_surface', { color: pal.caliper, roughness: 0.30, metalness: 0.20, aoAxis: 'radial_x' });
    const matStainless = makeMat('mat_striper_stainless', 'metal_hardware', { color: '#CFD8E2', roughness: 0.22, metalness: 0.56, hdrMetalness: 0.92 });
    const matBrass = makeMat('mat_striper_brass', 'metal_hardware', { color: '#D4A24C', roughness: 0.26, metalness: 0.54, hdrMetalness: 0.88 });
    const matSeat = makeMat('mat_striper_seat', 'cloth_accent', { color: '#2E323B', roughness: 0.76, metalness: 0.02, microKind: 'leather' });
    const matGlass = makeMat('mat_striper_glass', 'glass_clear', { color: '#9AD8F5', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.58, side: THREE.FrontSide, depthWrite: false });
    const matBeacon = makeMat('mat_striper_beacon', 'emissive_core', {
        color: beaconHex, roughness: 0.12, metalness: 0.06,
        emissive: beaconHex, emissiveIntensity: nightMode ? 1.55 : 0.32,
        dayEmissive: beaconHex, dayEmissiveIntensity: 0.32, nightEmissive: beaconHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matWorkLight = makeMat('mat_striper_worklight', 'emissive_core', {
        color: '#FFF6E5', roughness: 0.10, metalness: 0.06,
        emissive: '#FFF6E5', emissiveIntensity: nightMode ? 1.50 : 0.28,
        dayEmissive: '#FFF6E5', dayEmissiveIntensity: 0.28, nightEmissive: '#FFF6E5', nightEmissiveIntensity: 1.50, nightUseAccent: false
    });
    const matTailLight = makeMat('mat_striper_taillight', 'emissive_core', {
        color: '#FF2A3C', roughness: 0.14, metalness: 0.05,
        emissive: '#FF2A3C', emissiveIntensity: nightMode ? 1.45 : 0.25,
        dayEmissive: '#FF2A3C', dayEmissiveIntensity: 0.25, nightEmissive: '#FF2A3C', nightEmissiveIntensity: 1.45, nightUseAccent: false
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.highway_yellow;
        const bx = rHex(applied.accentColor, p.beacon);
        if (matByName.mat_striper_body) matByName.mat_striper_body.color.set(p.body);
        if (matByName.mat_striper_frame) matByName.mat_striper_frame.color.set(p.frame);
        if (matByName.mat_striper_rim) matByName.mat_striper_rim.color.set(p.rim);
        if (matByName.mat_striper_caliper) matByName.mat_striper_caliper.color.set(p.caliper);
        if (matByName.mat_striper_beacon) {
            matByName.mat_striper_beacon.color.set(bx);
            setDayEmissive(matByName.mat_striper_beacon, bx, 0.32);
            setNightEmissive(matByName.mat_striper_beacon, bx, 1.55);
        }
    });

    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, 0, 0], {
        role: 'vehicle_chassis', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-5, 5], z: [-5, 5] }
    }));

    // 1. Lower Wheel-Well Chassis & Heavy Bumpers
    const chassisGeo = makeWheelWellChassis({
        length: L.length, width: L.width, groundClearance: L.groundClearance, beltlineY: L.deckY,
        hoodSlopeDrop: 0.0, trunkSlopeDrop: 0.0,
        axles: [
            { z: L.frontAxleZ, wheelRadius: L.rWheel, clearance: 0.055 * S, tireWidth: L.tireW },
            { z: L.rearAxleZ, wheelRadius: L.rWheel, clearance: 0.055 * S, tireWidth: L.tireW }
        ]
    });
    const chassisMesh = markNamedPart(makeMesh('striper_lower_chassis', chassisGeo, matBody));
    chassisPivot.add(chassisMesh);
    chassisGeo.dispose();

    const deckTread = makeMesh('striper_deck_tread', makeRoundedBox(L.width * 0.90, 0.032 * S, L.length * 0.92, 0.010 * S, 2, sm), matFrame);
    deckTread.position.set(0, L.deckY + 0.010 * S, 0);
    const frontBumper = makeMesh('striper_front_bumper', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 1.04, 0.14 * S, 0.16 * S, 0.022 * S, 2, sm)), matFrame);
    frontBumper.position.set(0, L.groundClearance + 0.09 * S, L.length * 0.5 + 0.04 * S);
    const rearBumper = makeMesh('striper_rear_bumper', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 1.04, 0.16 * S, 0.16 * S, 0.022 * S, 2, sm)), matFrame);
    rearBumper.position.set(0, L.groundClearance + 0.10 * S, -L.length * 0.5 - 0.04 * S);
    chassisPivot.add(deckTread, frontBumper, rearBumper);

    // 2. Rear Engine & Hydraulic Pump Shroud + Louvers + Exhaust
    const engineBay = markNamedPart(makeMesh('striper_engine_housing', bakeConvexEdgeHighlight(makeRoundedBox(1.06 * S, 0.64 * S, 0.68 * S, 0.045 * S, 2, sm)), matBody));
    engineBay.position.set(0, L.deckY + 0.30 * S, -0.88 * S);
    chassisPivot.add(engineBay);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const louver = makeMesh(`engine_louver_${tag}`, makeRecessedPanel(0.06 * S, 0.30 * S, 0.42 * S, 0.024 * S, 0.032 * S, 0.008 * S, { upAxis: sgn > 0 ? '+x' : '-x' }), matFrame);
        louver.position.set(sgn * 0.525 * S, L.deckY + 0.28 * S, -0.88 * S);
        chassisPivot.add(louver);
    }
    const rearGrille = makeMesh('engine_rear_grille', makeRecessedPanel(0.72 * S, 0.28 * S, 0.06 * S, 0.024 * S, 0.032 * S, 0.008 * S, { upAxis: '-z' }), matFrame);
    rearGrille.position.set(0, L.deckY + 0.28 * S, -1.215 * S);
    chassisPivot.add(rearGrille);

    const matHazardDecal = makeCanvasDecal('mat_striper_hazard_livery', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1B1F27';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = '#F2B705';
        for (let i = -2; i < 12; i++) {
            ctx2d.beginPath();
            ctx2d.moveTo(i * 64, h);
            ctx2d.lineTo(i * 64 + 34, h);
            ctx2d.lineTo(i * 64 + 94, 0);
            ctx2d.lineTo(i * 64 + 60, 0);
            ctx2d.closePath();
            ctx2d.fill();
        }
        ctx2d.fillStyle = '#1B1F27';
        ctx2d.fillRect(w * 0.14, h * 0.28, w * 0.72, h * 0.44);
        ctx2d.fillStyle = '#FFFFFF';
        ctx2d.font = 'bold 44px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('LINE STRIPER 400', w * 0.5, h * 0.5, w * 0.66);
    }, { width: 512, height: 192, transparent: false });
    mountSurfaceDecal('striper_rear_hazard_decal', engineBay, matHazardDecal, [0.84 * S, 0.20 * S], { face: '-z', offsetUV: [0, 0.19 * S], surfaceOffset: 0.005 * S, parent: chassisPivot });

    const exhaustPipeGeo = makeTaperedTube([
        [0.36 * S, L.deckY + 0.58 * S, -1.04 * S],
        [0.42 * S, L.deckY + 0.78 * S, -1.08 * S],
        [0.44 * S, L.deckY + 1.04 * S, -1.10 * S],
        [0.48 * S, L.deckY + 1.12 * S, -1.16 * S]
    ], 0.036 * S, 14, 10);
    const exhaustPipe = markNamedPart(makeMesh('striper_exhaust_stack', exhaustPipeGeo, matStainless));
    const mufflerGeo = makeLatheProfile([[0, 0], [0.072 * S, 0.02 * S], [0.072 * S, 0.26 * S], [0, 0.28 * S]], 12);
    const muffler = makeMesh('striper_exhaust_muffler', mufflerGeo, matFrame);
    muffler.position.set(0.42 * S, L.deckY + 0.72 * S, -1.08 * S);
    chassisPivot.add(exhaustPipe, muffler);
    exhaustPipeGeo.dispose();
    mufflerGeo.dispose();

    // 3. Pressurized Main Paint Tank (Left-Front) & Glass-Bead Hopper (Right-Front)
    const tankBaseY = L.deckY - 0.015 * S;
    const tankGeo = makeLatheProfile([
        [0, 0], [L.rTank * 0.94, 0], [L.rTank, 0.04 * S], [L.rTank, L.tankH - 0.05 * S],
        [L.rTank * 1.05, L.tankH - 0.03 * S], [L.rTank * 1.05, L.tankH + 0.02 * S],
        [L.rTank * 0.88, L.tankH + 0.05 * S], [0, L.tankH + 0.06 * S]
    ], 18);
    const paintTank = markNamedPart(makeMesh('striper_paint_tank', tankGeo, matStainless));
    paintTank.position.set(0.18 * S, tankBaseY, 0.74 * S);
    chassisPivot.add(paintTank);
    tankGeo.dispose();

    const agitatorGeo = makeLatheProfile([[0, 0], [0.068 * S, 0], [0.068 * S, 0.14 * S], [0.052 * S, 0.16 * S], [0, 0.16 * S]], 12);
    const agitatorMotor = makeMesh('paint_agitator_motor', agitatorGeo, matFrame);
    agitatorMotor.position.set(0.18 * S, tankBaseY + L.tankH + 0.04 * S, 0.74 * S);
    chassisPivot.add(agitatorMotor);
    agitatorGeo.dispose();

    const latchGeo = makeRoundedBox(0.034 * S, 0.075 * S, 0.036 * S, 0.008 * S, 1, 2.5);
    for (let i = 0; i < 3; i++) {
        const ang = (i * Math.PI * 2) / 3 + 0.35;
        const latch = makeMesh(`tank_lid_latch_${i + 1}`, latchGeo, matBrass);
        latch.position.set(0.18 * S + Math.cos(ang) * (L.rTank * 1.03), tankBaseY + L.tankH - 0.01 * S, 0.74 * S + Math.sin(ang) * (L.rTank * 1.03));
        latch.rotation.y = -ang;
        chassisPivot.add(latch);
    }
    latchGeo.dispose();

    const gaugeHousingGeo = makeLatheProfile([[0, -0.025 * S], [0.068 * S, -0.025 * S], [0.068 * S, 0.025 * S], [0, 0.025 * S]], 14);
    gaugeHousingGeo.rotateX(Math.PI * 0.5);
    const gaugeHousing = makeMesh('tank_pressure_gauge_housing', gaugeHousingGeo, matBrass);
    gaugeHousing.position.set(0.18 * S, tankBaseY + L.tankH * 0.72, 0.74 * S + L.rTank + 0.018 * S);
    chassisPivot.add(gaugeHousing);
    gaugeHousingGeo.dispose();

    const matGaugeDial = makeCanvasDecal('mat_striper_pressure_gauge', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#F7F9FC';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#1E242D';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2); ctx2d.stroke();
        ctx2d.strokeStyle = '#E63946';
        ctx2d.lineWidth = 12;
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.32, -0.4, 0.6); ctx2d.stroke();
        ctx2d.strokeStyle = '#11161E';
        ctx2d.lineWidth = 8;
        ctx2d.beginPath(); ctx2d.moveTo(w * 0.5, h * 0.5); ctx2d.lineTo(w * 0.72, h * 0.28); ctx2d.stroke();
        ctx2d.fillStyle = '#1E242D';
        ctx2d.font = 'bold 28px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('PSI', w * 0.5, h * 0.78, w * 0.45);
    }, { width: 256, height: 256, clipCircle: true });
    mountSurfaceDecal('tank_pressure_gauge_dial', gaugeHousing, matGaugeDial, [0.118 * S, 0.118 * S], { face: '+z', shape: 'circle', surfaceOffset: 0.004 * S, parent: chassisPivot });

    const beadGeo = makeLatheProfile([
        [0, 0], [L.rBead * 0.45, 0], [L.rBead, 0.12 * S], [L.rBead, L.beadH],
        [L.rBead * 1.06, L.beadH + 0.02 * S], [L.rBead * 0.92, L.beadH + 0.05 * S], [0, L.beadH + 0.055 * S]
    ], 14);
    const beadHopper = markNamedPart(makeMesh('striper_bead_hopper', beadGeo, matBody));
    beadHopper.position.set(-0.36 * S, tankBaseY + 0.04 * S, 0.76 * S);
    const beadStand = makeMesh('bead_hopper_stand', makeRoundedBox(0.18 * S, 0.10 * S, 0.18 * S, 0.015 * S, 1, 2.5), matFrame);
    beadStand.position.set(-0.36 * S, tankBaseY + 0.04 * S, 0.76 * S);
    const beadSightGlass = makeMesh('bead_level_window', makeRoundedBox(0.06 * S, 0.14 * S, 0.024 * S, 0.008 * S, 1, 2.5), matGlass, false);
    beadSightGlass.position.set(-0.36 * S, tankBaseY + 0.26 * S, 0.76 * S + L.rBead + 0.004 * S);
    chassisPivot.add(beadHopper, beadStand, beadSightGlass);
    beadGeo.dispose();

    // 4. Operator Seat, Steering Column & Control Console
    const seatPedestal = makeMesh('operator_seat_pedestal', makeRoundedBox(0.24 * S, 0.24 * S, 0.24 * S, 0.02 * S, 2, sm), matFrame);
    seatPedestal.position.set(0, L.deckY + 0.11 * S, -0.16 * S);
    const seatCushion = markNamedPart(makeMesh('operator_seat_cushion', makeRoundedBox(0.46 * S, 0.10 * S, 0.42 * S, 0.032 * S, 2, sm), matSeat));
    seatCushion.position.set(0, L.deckY + 0.27 * S, -0.14 * S);
    const seatBack = makeMesh('operator_seat_backrest', makeRoundedBox(0.44 * S, 0.42 * S, 0.10 * S, 0.032 * S, 2, sm), matSeat);
    seatBack.position.set(0, L.deckY + 0.50 * S, -0.34 * S);
    seatBack.rotation.x = -0.14;
    chassisPivot.add(seatPedestal, seatCushion, seatBack);

    const armGeo = makeRoundedBox(0.065 * S, 0.055 * S, 0.30 * S, 0.018 * S, 1, 2.5);
    for (const sgn of [-1, 1]) {
        const arm = makeMesh(`operator_armrest_${sgn > 0 ? 'l' : 'r'}`, armGeo, matSeat);
        arm.position.set(sgn * 0.24 * S, L.deckY + 0.42 * S, -0.18 * S);
        chassisPivot.add(arm);
    }
    armGeo.dispose();

    const consoleBox = markNamedPart(makeMesh('operator_control_console', bakeConvexEdgeHighlight(makeRoundedBox(0.56 * S, 0.52 * S, 0.26 * S, 0.035 * S, 2, sm)), matFrame));
    consoleBox.position.set(0, L.deckY + 0.25 * S, 0.30 * S);
    chassisPivot.add(consoleBox);

    const matConsoleUI = makeCanvasDecal('mat_striper_console_ui', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#141922';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = '#00E5FF';
        ctx2d.fillRect(18, 20, w * 0.42, h * 0.52);
        ctx2d.fillStyle = '#141922';
        ctx2d.font = 'bold 24px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('2400 PSI', 18 + w * 0.21, 56, w * 0.38);
        ctx2d.fillStyle = '#3FB950';
        ctx2d.beginPath(); ctx2d.arc(w * 0.72, h * 0.42, 18, 0, Math.PI * 2); ctx2d.fill();
        ctx2d.fillStyle = '#FF9E2C';
        ctx2d.beginPath(); ctx2d.arc(w * 0.86, h * 0.42, 18, 0, Math.PI * 2); ctx2d.fill();
    }, { width: 256, height: 128, transparent: false, dayEmissive: '#00E5FF', dayEmissiveIntensity: 0.22, nightEmissive: '#00E5FF', nightEmissiveIntensity: 1.1 });
    mountSurfaceDecal('operator_console_screen', consoleBox, matConsoleUI, [0.42 * S, 0.16 * S], { face: '+y', surfaceOffset: 0.005 * S, parent: chassisPivot });

    const steerCol = makeStrutBetween('steering_column', [0, L.deckY + 0.46 * S, 0.24 * S], [0, L.deckY + 0.68 * S, 0.10 * S], 0.028 * S, matFrame, { parent: chassisPivot });
    const steerRimGeo = new THREE.TorusGeometry(0.16 * S, 0.022 * S, 8, 18);
    const steerWheel = markNamedPart(makeMesh('operator_steering_wheel', steerRimGeo, matHose));
    steerWheel.position.set(0, L.deckY + 0.69 * S, 0.09 * S);
    steerWheel.rotation.x = Math.PI * 0.34;
    const steerSpoke = makeMesh('steering_wheel_spoke', makeRoundedBox(0.30 * S, 0.028 * S, 0.028 * S, 0.008 * S, 1, 2.5), matFrame);
    steerSpoke.position.copy(steerWheel.position);
    steerSpoke.rotation.copy(steerWheel.rotation);
    chassisPivot.add(steerCol, steerWheel, steerSpoke);
    steerRimGeo.dispose();

    const leverKnobGeo = new THREE.SphereGeometry(0.026 * S, 8, 6);
    for (let i = 0; i < 2; i++) {
        const lx = -0.18 * S + i * 0.07 * S;
        makeStrutBetween(`control_lever_rod_${i + 1}`, [lx, L.deckY + 0.48 * S, 0.26 * S], [lx, L.deckY + 0.64 * S, 0.20 * S], 0.012 * S, matStainless, { parent: chassisPivot });
        const knob = makeMesh(`control_lever_knob_${i + 1}`, leverKnobGeo, i === 0 ? matCaliper : matBrass);
        knob.position.set(lx, L.deckY + 0.65 * S, 0.195 * S);
        chassisPivot.add(knob);
    }
    leverKnobGeo.dispose();

    // 5. Articulated Right-Side (-X) Hydraulic Spray-Gun Boom & Telescoping Carriage
    const boomPivot = markNamedPart(mountPivotAtLocal('boom_pivot', chassisPivot, [-0.58 * S, L.deckY - 0.04 * S, 0.34 * S], {
        role: 'boom_swing', order: 'XYZ', axes: ['z'], limitsDeg: { z: [-10, 65] }
    }));
    const boomOffset = makeOffsetGroup(boomPivot, 'boom_offset', { rot: [0, 0, (1 - openAmount) * 0.12] });

    const boomMountBracket = makeMesh('boom_chassis_bracket', makeRoundedBox(0.14 * S, 0.34 * S, 0.18 * S, 0.018 * S, 1, 2.5), matFrame);
    boomMountBracket.position.set(-0.56 * S, L.deckY + 0.10 * S, 0.34 * S);
    chassisPivot.add(boomMountBracket);

    const outerBoomTube = markNamedPart(makeMesh('spray_boom_outer_arm', bakeConvexEdgeHighlight(makeRoundedBox(L.boomReach, 0.08 * S, 0.08 * S, 0.014 * S, 2, sm)), matBody));
    outerBoomTube.position.set(-L.boomReach * 0.5, 0, 0);
    boomOffset.add(outerBoomTube);

    buildTelescopingPiston(
        'boom_lift_piston',
        chassisPivot, [-0.56 * S, L.deckY + 0.22 * S, 0.34 * S],
        boomOffset, [-0.26 * S, 0.04 * S, 0],
        [0.026 * S, 0.015 * S],
        { cylinder: matFrame, rod: matStainless }
    );

    const boomTelePivot = markNamedPart(mountPivotAtLocal('boom_tele_pivot', boomOffset, [-L.boomReach + 0.02 * S, 0, 0], {
        role: 'boom_extension', kind: 'prismatic_slide', axes: ['x'],
        limitsMeters: { x: [-L.boomSlide, 0] }, defaultOpenRatio: openAmount
    }));
    const boomTeleOffset = makeOffsetGroup(boomTelePivot, 'boom_tele_offset', { pos: [-openAmount * L.boomSlide, 0, 0] });

    const innerBoomBar = makeMesh('spray_boom_inner_bar', makeRoundedBox(0.38 * S, 0.056 * S, 0.056 * S, 0.010 * S, 1, 2.5), matStainless);
    innerBoomBar.position.set(-0.08 * S, 0, 0);
    const carriagePlate = markNamedPart(makeMesh('spray_gun_carriage', makeRoundedBox(0.24 * S, 0.12 * S, 0.26 * S, 0.016 * S, 2, sm), matFrame));
    carriagePlate.position.set(-0.26 * S, -0.06 * S, 0);
    const sprayShield = makeMesh('spray_overspray_shield', makeRoundedBox(0.28 * S, 0.03 * S, 0.28 * S, 0.008 * S, 1, 2.5), matBody);
    sprayShield.position.set(-0.26 * S, -0.14 * S, 0);
    boomTeleOffset.add(innerBoomBar, carriagePlate, sprayShield);

    const nozzleGeo = makeLatheProfile([[0, 0], [0.022 * S, 0], [0.026 * S, 0.04 * S], [0.014 * S, 0.09 * S], [0, 0.09 * S]], 10);
    for (const sz of [-0.055 * S, 0.055 * S]) {
        const gun = makeMesh(`spray_gun_nozzle_${sz > 0 ? 'f' : 'r'}`, nozzleGeo, matBrass);
        gun.rotation.x = Math.PI;
        gun.position.set(-0.26 * S, -0.14 * S, sz);
        boomTeleOffset.add(gun);
    }
    nozzleGeo.dispose();

    const boomHoseGeo = makeTaperedTube([
        [0.02 * S, 0.08 * S, 0.05 * S],
        [-0.14 * S, 0.14 * S, 0.04 * S],
        [-0.32 * S, 0.08 * S, 0.02 * S]
    ], 0.016 * S, 12, 8);
    boomOffset.add(makeMesh('boom_paint_hose', boomHoseGeo, matHose));
    boomHoseGeo.dispose();

    // 6. Front Road-Line Sight Pointer Guide Arm
    const guideBar = makeStrutBetween('front_guide_pointer_arm', [-0.46 * S, L.deckY - 0.10 * S, L.length * 0.5 - 0.04 * S], [-0.46 * S, L.deckY - 0.14 * S, L.length * 0.5 + 0.66 * S], 0.018 * S, matStainless, { parent: chassisPivot });
    const guideDrop = makeStrutBetween('front_guide_pointer_drop', [-0.46 * S, L.deckY - 0.14 * S, L.length * 0.5 + 0.65 * S], [-0.46 * S, 0.16 * S, L.length * 0.5 + 0.65 * S], 0.012 * S, matStainless, { parent: chassisPivot });
    const guideDiscGeo = makeLatheProfile([[0, -0.012 * S], [0.068 * S, -0.012 * S], [0.068 * S, 0.012 * S], [0, 0.012 * S]], 14);
    const guideDisc = markNamedPart(makeMesh('front_guide_target_disc', guideDiscGeo, matCaliper));
    guideDisc.position.set(-0.46 * S, 0.15 * S, L.length * 0.5 + 0.65 * S);
    chassisPivot.add(guideBar, guideDrop, guideDisc);
    guideDiscGeo.dispose();

    // 7. Left-Side (+X) Stencil Hose Reel & Handheld Wand (Hero Asymmetry)
    const reelBracket = makeMesh('hose_reel_bracket', makeRoundedBox(0.10 * S, 0.24 * S, 0.20 * S, 0.014 * S, 1, 2.5), matFrame);
    reelBracket.position.set(0.58 * S, L.deckY + 0.16 * S, 0.08 * S);
    const reelDrumGeo = makeLatheProfile([
        [0, -0.08 * S], [L.rReel, -0.08 * S], [L.rReel, -0.06 * S],
        [L.rReel * 0.72, -0.06 * S], [L.rReel * 0.72, 0.06 * S],
        [L.rReel, 0.06 * S], [L.rReel, 0.08 * S], [0, 0.08 * S]
    ], 16);
    reelDrumGeo.rotateZ(-Math.PI * 0.5);
    const reelDrum = markNamedPart(makeMesh('stencil_hose_reel', reelDrumGeo, matBody));
    reelDrum.position.set(0.66 * S, L.deckY + 0.18 * S, 0.08 * S);
    const coiledHoseGeo = new THREE.TorusGeometry(L.rReel * 0.80, 0.036 * S, 8, 16);
    coiledHoseGeo.rotateY(Math.PI * 0.5);
    const coiledHose = makeMesh('stencil_coiled_hose', coiledHoseGeo, matHose);
    coiledHose.position.set(0.66 * S, L.deckY + 0.18 * S, 0.08 * S);
    const wandPipe = makeStrutBetween('stencil_hand_wand', [0.60 * S, L.deckY + 0.04 * S, -0.18 * S], [0.60 * S, L.deckY + 0.52 * S, -0.22 * S], 0.014 * S, matStainless, { parent: chassisPivot });
    chassisPivot.add(reelBracket, reelDrum, coiledHose, wandPipe);
    reelDrumGeo.dispose();
    coiledHoseGeo.dispose();

    // 8. Front Headlights & Rear Taillights
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const hlBezel = makeMesh(`headlight_bezel_${tag}`, makeRecessedPanel(0.16 * S, 0.11 * S, 0.06 * S, 0.018 * S, 0.028 * S, 0.006 * S), matFrame);
        hlBezel.position.set(sgn * 0.44 * S, L.deckY - 0.11 * S, L.length * 0.5 - 0.01 * S);
        const hlLens = makeMesh(`headlight_lens_${tag}`, makeRoundedBox(0.11 * S, 0.065 * S, 0.022 * S, 0.008 * S, 1, 2.6), matWorkLight, false);
        hlLens.position.set(sgn * 0.44 * S, L.deckY - 0.11 * S, L.length * 0.5 + 0.012 * S);

        const tlBezel = makeMesh(`taillight_bezel_${tag}`, makeRecessedPanel(0.16 * S, 0.10 * S, 0.06 * S, 0.018 * S, 0.026 * S, 0.006 * S, { upAxis: '-z' }), matFrame);
        tlBezel.position.set(sgn * 0.44 * S, L.deckY - 0.10 * S, -L.length * 0.5 + 0.01 * S);
        const tlLens = makeMesh(`taillight_lens_${tag}`, makeRoundedBox(0.11 * S, 0.058 * S, 0.022 * S, 0.008 * S, 1, 2.6), matTailLight, false);
        tlLens.position.set(sgn * 0.44 * S, L.deckY - 0.10 * S, -L.length * 0.5 - 0.012 * S);
        chassisPivot.add(hlBezel, hlLens, tlBezel, tlLens);
    }

    // 9. Optional ROPS Roll Cage, Sunshade Canopy & Strobe Beacon
    if (L.hasRopsCanopy) {
        for (const sx of [-1, 1]) {
            for (const [szTag, zPos] of [['f', 0.24 * S], ['r', -0.56 * S]]) {
                makeStrutBetween(
                    `rops_pillar_${szTag}_${sx > 0 ? 'l' : 'r'}`,
                    [sx * 0.52 * S, L.deckY - 0.01 * S, zPos],
                    [sx * 0.50 * S, L.roofY - 0.02 * S, zPos],
                    0.028 * S, matFrame, { parent: chassisPivot }
                );
            }
        }
        const canopyRoof = markNamedPart(makeMesh('rops_canopy_roof', bakeConvexEdgeHighlight(makeRoundedBox(1.16 * S, 0.075 * S, 1.02 * S, 0.024 * S, 2, sm)), matBody));
        canopyRoof.position.set(0, L.roofY, -0.16 * S);
        const beaconBase = makeMesh('roof_beacon_base', makeLatheProfile([[0, 0], [0.065 * S, 0], [0.065 * S, 0.04 * S], [0.052 * S, 0.055 * S], [0, 0.055 * S]], 12), matFrame);
        beaconBase.position.set(0, L.roofY + 0.032 * S, -0.16 * S);
        const beaconDome = markNamedPart(makeMesh('roof_strobe_beacon', new THREE.SphereGeometry(0.058 * S, 12, 8), matBeacon, false));
        beaconDome.position.set(0, L.roofY + 0.115 * S, -0.16 * S);
        chassisPivot.add(canopyRoof, beaconBase, beaconDome);

        for (const sgn of [-1, 1]) {
            const lampHousing = makeMesh(`roof_worklight_housing_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.11 * S, 0.07 * S, 0.07 * S, 0.012 * S, 1, 2.5), matFrame);
            lampHousing.position.set(sgn * 0.36 * S, L.roofY + 0.05 * S, 0.28 * S);
            const lampLens = makeMesh(`roof_worklight_lens_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.08 * S, 0.045 * S, 0.02 * S, 0.006 * S, 1, 2.5), matWorkLight, false);
            lampLens.position.set(sgn * 0.36 * S, L.roofY + 0.05 * S, 0.32 * S);
            chassisPivot.add(lampHousing, lampLens);
        }
    } else {
        const rearBeaconMast = makeStrutBetween('rear_beacon_mast', [0.36 * S, L.deckY + 0.58 * S, -0.68 * S], [0.36 * S, L.deckY + 1.02 * S, -0.68 * S], 0.022 * S, matFrame, { parent: chassisPivot });
        const compactBeacon = markNamedPart(makeMesh('rear_strobe_beacon', new THREE.SphereGeometry(0.055 * S, 12, 8), matBeacon, false));
        compactBeacon.position.set(0.36 * S, L.deckY + 1.06 * S, -0.68 * S);
        chassisPivot.add(rearBeaconMast, compactBeacon);
    }

    // 10. 4-Wheel Heavy Industrial Axles, Fenders & Wheels
    const flareGeo = new THREE.TorusGeometry(L.rWheel + 0.045 * S, 0.028 * S, 6, 14, Math.PI);
    flareGeo.rotateY(Math.PI * 0.5);
    for (const [axleTag, zPos, canSteer] of [['f', L.frontAxleZ, true], ['r', L.rearAxleZ, false]]) {
        makeStrutBetween(`axle_shaft_${axleTag}`, [-L.trackHalfW, L.rWheel, zPos], [L.trackHalfW, L.rWheel, zPos], 0.036 * S, matFrame, { parent: chassisPivot });
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const flare = makeMesh(`fender_arch_${axleTag}${side}`, flareGeo, matFrame);
            flare.position.set(sgn * (L.width * 0.5 + 0.015 * S), L.rWheel, zPos);
            chassisPivot.add(flare);

            const host = canSteer
                ? mountPivotAtLocal(`steer_${axleTag}${side}_pivot`, chassisPivot, [sgn * L.trackHalfW, L.rWheel, zPos], { role: 'wheel_steer', axes: ['y'], limitsDeg: { y: [-30, 30] } })
                : chassisPivot;
            const wPivot = mountPivotAtLocal(`wheel_${axleTag}${side}_pivot`, host, canSteer ? [0, 0, 0] : [sgn * L.trackHalfW, L.rWheel, zPos], { role: 'wheel_roll', axes: ['x'], limitsDeg: { x: [-360, 360] } });
            buildVehicleWheel(`wheel_${axleTag}${side}`, wPivot, { scale: S, wheelR: L.rWheel, tireW: L.tireW, side, spokeCount: 5 }, {
                tire: matTire, rim: matRim, rotor: matRotor, caliper: matCaliper
            });
        }
    }
    flareGeo.dispose();

    // 11. Standard Sockets & Analytical Colliders
    addSocket('driver_seat', chassisPivot, [0, L.deckY + 0.32 * S, -0.14 * S], [0, 0, 0], { accepts: ['character_driver'] });
    addSocket('claw_tip', boomTeleOffset, [-0.26 * S, -0.24 * S, 0], [Math.PI * 0.5, 0, 0], { accepts: ['vfx_muzzle'] });
    addAutoCollider(chassisPivot, { name: 'col_striper_chassis', type: 'box', parentNode: chassisPivot, layer: 'vehicle' });
    addAutoCollider(boomTeleOffset, { name: 'col_striper_spray_boom', type: 'box', parentNode: boomTeleOffset, layer: 'vehicle' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only',
        rigMetrics: {
            wheelRadius: Number(L.rWheel.toFixed(4)),
            wheelbase: Number((L.frontAxleZ - L.rearAxleZ).toFixed(4))
        }
    });
}