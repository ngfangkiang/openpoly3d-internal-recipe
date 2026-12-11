// Asset: industrial_forklift | Pack: construction | OpenPoly3D V1.0 Recipe
// Counterbalance warehouse & yard forklift with articulated tilt mast, telescoping hydraulic pistons, and lifting fork carriage.

export const meta = {
    id: 'industrial_forklift',
    name: 'Industrial Forklift',
    pack: 'construction',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.95, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['driveable_vehicle', 'hydraulic_lift', 'cargo_carrier'],
    sceneTags: ['vehicle', 'forklift', 'construction', 'industrial', 'warehouse', 'heavy_equipment'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'safety_yellow', options: ['safety_yellow', 'warehouse_orange', 'electric_teal'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        forkLength: { type: 'number', group: 'proportion', default: 1.15, min: 0.9, max: 1.5, step: 0.15 },
        hasSafetyBeacon: { type: 'boolean', group: 'structure', default: true },
        liftHeight: { type: 'number', group: 'state', default: 0.12, min: 0.0, max: 1.0, step: 0.1 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Safety Yellow Yard', values: { colorway: 'safety_yellow', accentColor: '', forkLength: 1.15, hasSafetyBeacon: true, liftHeight: 0.12, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Indoor Lift', values: { colorway: 'electric_teal', accentColor: '', forkLength: 0.9, hasSafetyBeacon: false, liftHeight: 0.0, nightMode: false, scale: 0.9 } },
        grand_max: { label: 'Heavy Extended Lift', values: { colorway: 'warehouse_orange', accentColor: '', forkLength: 1.5, hasSafetyBeacon: true, liftHeight: 0.85, nightMode: false, scale: 1.1 } },
        night_or_state: { label: 'Night Shift Operations', values: { colorway: 'safety_yellow', accentColor: '#00E5FF', forkLength: 1.3, hasSafetyBeacon: true, liftHeight: 0.45, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Low-Clearance Electric', values: { colorway: 'electric_teal', accentColor: '#FF9E2C', forkLength: 1.3, hasSafetyBeacon: false, liftHeight: 0.3, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['wooden_shipping_pallet', 'industrial_cargo_crate', 'heavy_warehouse_rack', 'construction_safety_barrier'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, lodSeg,
        makeMat, makeMesh, makeOffsetGroup, mountPivotAtLocal,
        makeWheelWellChassis, buildVehicleWheel, buildTelescopingPiston,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        inferHeroMechVehicleRoleProfile, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['safety_yellow', 'warehouse_orange', 'electric_teal'], 'safety_yellow');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const forkLength = clamp(options.forkLength, 0.9, 1.5, 1.15);
    const hasSafetyBeacon = options.hasSafetyBeacon !== undefined ? Boolean(options.hasSafetyBeacon) : true;
    const liftHeight = clamp(options.liftHeight, 0.0, 1.0, 0.12);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, forkLength, hasSafetyBeacon, liftHeight, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        subArchetype: meta.subArchetype,
        rigClass: meta.rigClass,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        safety_yellow: { body: '#F2B705', counter: '#2E343D', trim: '#252A32', rim: '#D9A004', caliper: '#D9483B', beacon: '#FF9E2C', work: '#FFF6E5' },
        warehouse_orange: { body: '#E55B24', counter: '#2A2F38', trim: '#22262E', rim: '#C8CFD8', caliper: '#F2B705', beacon: '#FF9E2C', work: '#FFF6E5' },
        electric_teal: { body: '#1F9D8B', counter: '#262E38', trim: '#1F242C', rim: '#B8C4D0', caliper: '#00E5FF', beacon: '#00E5FF', work: '#E6F9FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.safety_yellow;
    const beaconHex = resolveHex(accentColor, pal.beacon);
    const workHex = resolveHex(accentColor, pal.work);

    const L = strictLayout({
        S,
        bodyLength: 2.26 * S,
        bodyWidth: 1.34 * S,
        halfW: 0.67 * S,
        groundClearance: 0.18 * S,
        floorY: 0.46 * S,
        beltlineY: 0.94 * S,
        roofY: 2.18 * S,
        rFrontWheel: 0.34 * S,
        rRearWheel: 0.28 * S,
        tireFrontW: 0.24 * S,
        tireRearW: 0.20 * S,
        frontAxleZ: 0.72 * S,
        rearAxleZ: -0.78 * S,
        trackFrontHalfW: 0.56 * S,
        trackRearHalfW: 0.52 * S,
        mastPivotY: 0.44 * S,
        mastPivotZ: 1.24 * S,
        mastHeight: 2.18 * S,
        mastHalfW: 0.34 * S,
        carriageBaseY: 0.10 * S,
        maxLiftY: 1.42 * S,
        forkLen: forkLength * S,
        forkW: 0.115 * S,
        forkThick: 0.044 * S,
        seatY: 1.04 * S,
        seatZ: -0.14 * S,
        liftY: liftHeight * 1.42 * S
    });

    const roughPaint = roleProfile?.roughnessLadder?.armorOrPaint ?? 0.32;
    const roughFrame = roleProfile?.roughnessLadder?.innerFrame ?? 0.68;
    const roughChrome = roleProfile?.roughnessLadder?.chromePiston ?? 0.22;
    const roughRubber = roleProfile?.roughnessLadder?.rubberTire ?? 0.88;

    const matBody = makeMat('mat_fl_body', 'primary_surface', { color: pal.body, roughness: roughPaint, metalness: 0.14, hdrClearcoat: 0.55 });
    const matCounter = makeMat('mat_fl_counter', 'secondary_trim', { color: pal.counter, roughness: 0.72, metalness: 0.18, microKind: 'panel_lines' });
    const matTrim = makeMat('mat_fl_trim', 'secondary_trim', { color: pal.trim, roughness: roughFrame, metalness: 0.10, microKind: 'rubber' });
    const matSteel = makeMat('mat_fl_steel', 'metal_hardware', { color: '#4B535E', roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86 });
    const matChrome = makeMat('mat_fl_chrome', 'metal_hardware', { color: '#DCE4EC', roughness: roughChrome, metalness: 0.58, hdrMetalness: 0.94 });
    const matBrass = makeMat('mat_fl_brass', 'metal_hardware', { color: '#D4A24C', roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88 });
    const matSeat = makeMat('mat_fl_seat', 'cloth_accent', { color: '#262A30', roughness: 0.78, metalness: 0.02, microKind: 'leather' });
    const matTank = makeMat('mat_fl_tank', 'primary_surface', { color: '#C6CED6', roughness: 0.36, metalness: 0.42, hdrMetalness: 0.74 });
    const matExtinguisher = makeMat('mat_fl_extinguisher', 'primary_surface', { color: '#C93B4B', roughness: 0.30, metalness: 0.12 });
    const matTire = makeMat('mat_fl_tire', 'secondary_trim', { color: '#1E2229', roughness: roughRubber, metalness: 0.02, microKind: 'rubber', aoAxis: 'radial_x' });
    const matRim = makeMat('mat_fl_rim', 'metal_hardware', { color: pal.rim, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.86, aoAxis: 'radial_x' });
    const matRotor = makeMat('mat_fl_rotor', 'metal_hardware', { color: '#6E7682', roughness: 0.34, metalness: 0.54, hdrMetalness: 0.84, aoAxis: 'radial_x' });
    const matCaliper = makeMat('mat_fl_caliper', 'primary_surface', { color: pal.caliper, roughness: 0.28, metalness: 0.20, aoAxis: 'radial_x' });
    const matGlass = makeMat('mat_fl_glass', 'glass_clear', { color: '#8FD3F4', roughness: 0.10, metalness: 0.16, transparent: true, opacity: 0.48, side: THREE.FrontSide, depthWrite: false });
    const matWorkLight = makeMat('mat_fl_worklight', 'emissive_core', {
        color: workHex, roughness: 0.12, metalness: 0.05,
        emissive: workHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: workHex, dayEmissiveIntensity: 0.28, nightEmissive: workHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matBeacon = makeMat('mat_fl_beacon', 'emissive_core', {
        color: beaconHex, roughness: 0.14, metalness: 0.06,
        emissive: beaconHex, emissiveIntensity: nightMode ? 1.65 : 0.45,
        dayEmissive: beaconHex, dayEmissiveIntensity: 0.45, nightEmissive: beaconHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });
    const matTailLight = makeMat('mat_fl_taillight', 'emissive_core', {
        color: '#FF2A3C', roughness: 0.14, metalness: 0.05,
        emissive: '#FF2A3C', emissiveIntensity: nightMode ? 1.45 : 0.22,
        dayEmissive: '#FF2A3C', dayEmissiveIntensity: 0.22, nightEmissive: '#FF2A3C', nightEmissiveIntensity: 1.45, nightUseAccent: false
    });
    const matSpotBlue = makeMat('mat_fl_spotter', 'emissive_core', {
        color: '#00E5FF', roughness: 0.14, metalness: 0.05,
        emissive: '#00E5FF', emissiveIntensity: nightMode ? 1.5 : 0.32,
        dayEmissive: '#00E5FF', dayEmissiveIntensity: 0.32, nightEmissive: '#00E5FF', nightEmissiveIntensity: 1.5, nightUseAccent: false
    });

    const matDecalChevron = makeCanvasDecal('decal_fl_chevron', (ctx, w, h) => {
        ctx.fillStyle = '#20242C';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#F2B705';
        const stripeW = w * 0.12;
        for (let i = -2; i < 10; i++) {
            ctx.beginPath();
            ctx.moveTo(i * stripeW * 2, h);
            ctx.lineTo(i * stripeW * 2 + stripeW, h);
            ctx.lineTo(i * stripeW * 2 + stripeW + h * 0.65, 0);
            ctx.lineTo(i * stripeW * 2 + h * 0.65, 0);
            ctx.closePath();
            ctx.fill();
        }
        ctx.fillStyle = '#14171C';
        ctx.fillRect(w * 0.26, h * 0.18, w * 0.48, h * 0.64);
        ctx.strokeStyle = '#F2B705';
        ctx.lineWidth = 6;
        ctx.strokeRect(w * 0.26, h * 0.18, w * 0.48, h * 0.64);
        ctx.fillStyle = '#FFF6E5';
        ctx.font = 'bold 54px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('MAX 3000 KG', w * 0.5, h * 0.52, w * 0.44);
    }, { width: 512, height: 160, roughness: 0.46, metalness: 0.06, transparent: false });

    const matDecalSide = makeCanvasDecal('decal_fl_side_badge', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#1E232B';
        ctx.fillRect(16, 18, w - 32, h - 36);
        ctx.fillStyle = '#F2B705';
        ctx.fillRect(16, 18, 22, h - 36);
        ctx.fillStyle = '#FFF6E5';
        ctx.font = 'bold 68px sans-serif';
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillText('FD-30T', 58, h * 0.42, w - 96);
        ctx.fillStyle = '#B8C4D0';
        ctx.font = 'bold 30px sans-serif';
        ctx.fillText('HYDRO-LIFT PRO', 58, h * 0.74, w - 96);
    }, { width: 512, height: 192, roughness: 0.42, metalness: 0.08 });

    const matDecalDash = makeCanvasDecal('decal_fl_dash', (ctx, w, h) => {
        ctx.fillStyle = '#12161D';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#3A4656';
        ctx.lineWidth = 8;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        const centers = [w * 0.22, w * 0.5, w * 0.78];
        const labels = ['RPM', 'HYD', 'BAT'];
        for (let i = 0; i < 3; i++) {
            ctx.beginPath();
            ctx.arc(centers[i], h * 0.48, h * 0.28, Math.PI * 0.75, Math.PI * 2.25);
            ctx.strokeStyle = i === 1 ? '#FF9E2C' : '#00E5FF';
            ctx.lineWidth = 10;
            ctx.stroke();
            ctx.fillStyle = '#EEF5FB';
            ctx.font = 'bold 28px sans-serif';
            ctx.textAlign = 'center';
            ctx.fillText(labels[i], centers[i], h * 0.84, w * 0.24);
        }
    }, {
        width: 512, height: 192, roughness: 0.22, metalness: 0.05, transparent: false,
        dayEmissive: '#00E5FF', dayEmissiveIntensity: 0.25, nightEmissive: '#00E5FF', nightEmissiveIntensity: 0.95
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.safety_yellow;
        const bx = rHex(applied.accentColor, p.beacon);
        const wx = rHex(applied.accentColor, p.work);
        if (matByName.mat_fl_body) matByName.mat_fl_body.color.set(p.body);
        if (matByName.mat_fl_counter) matByName.mat_fl_counter.color.set(p.counter);
        if (matByName.mat_fl_rim) matByName.mat_fl_rim.color.set(p.rim);
        if (matByName.mat_fl_caliper) matByName.mat_fl_caliper.color.set(p.caliper);
        if (matByName.mat_fl_beacon) {
            matByName.mat_fl_beacon.color.set(bx);
            setDayEmissive(matByName.mat_fl_beacon, bx, 0.45);
            setNightEmissive(matByName.mat_fl_beacon, bx, 1.65);
        }
        if (matByName.mat_fl_worklight) {
            matByName.mat_fl_worklight.color.set(wx);
            setDayEmissive(matByName.mat_fl_worklight, wx, 0.28);
            setNightEmissive(matByName.mat_fl_worklight, wx, 1.55);
        }
    });

    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, 0, 0], {
        role: 'vehicle_chassis', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-5, 5], z: [-5, 5] }
    }));

    const chassisGeo = makeWheelWellChassis({
        length: L.bodyLength,
        width: L.bodyWidth,
        groundClearance: L.groundClearance,
        beltlineY: L.beltlineY,
        hoodSlopeDrop: 0.08 * S,
        trunkSlopeDrop: 0.04 * S,
        hoodLength: 0.56 * S,
        trunkLength: 0.68 * S,
        cockpitCutout: { zRear: -0.44 * S, zFront: 0.56 * S, floorY: L.floorY },
        axles: [
            { z: L.frontAxleZ, wheelRadius: L.rFrontWheel, clearance: 0.055 * S, tireWidth: L.tireFrontW },
            { z: L.rearAxleZ, wheelRadius: L.rRearWheel, clearance: 0.055 * S, tireWidth: L.tireRearW }
        ]
    });
    const lowerChassisMesh = markNamedPart(makeMesh('forklift_lower_chassis', chassisGeo, matBody));
    chassisPivot.add(lowerChassisMesh);
    chassisGeo.dispose();

    const cwBlock = markNamedPart(makeMesh(
        'rear_counterweight',
        bakeConvexEdgeHighlight(makeRoundedBox(L.bodyWidth * 0.96, 0.72 * S, 0.58 * S, 0.08 * S, 3, 2.4)),
        matCounter
    ));
    cwBlock.position.set(0, L.groundClearance + 0.42 * S, -L.bodyLength * 0.5 - 0.06 * S);
    chassisPivot.add(cwBlock);

    const cwBumper = makeMesh('rear_bumper_rail', bakeConvexEdgeHighlight(makeRoundedBox(L.bodyWidth * 0.98, 0.14 * S, 0.12 * S, 0.025 * S, 2, 2.5)), matTrim);
    cwBumper.position.set(0, L.groundClearance + 0.10 * S, -L.bodyLength * 0.5 - 0.34 * S);
    const rearGrille = makeMesh('rear_radiator_grille', makeRecessedPanel(0.76 * S, 0.28 * S, 0.08 * S, 0.026 * S, 0.042 * S, 0.008 * S), matTrim);
    rearGrille.rotation.y = Math.PI;
    rearGrille.position.set(0, L.groundClearance + 0.54 * S, -L.bodyLength * 0.5 - 0.33 * S);
    const towPinGeo = makeLatheProfile([[0, 0], [0.024 * S, 0], [0.024 * S, 0.14 * S], [0.040 * S, 0.14 * S], [0.040 * S, 0.17 * S], [0, 0.17 * S]], lodSeg(10, 6));
    const towPin = makeMesh('rear_tow_pin', towPinGeo, matChrome);
    towPin.position.set(0, L.groundClearance + 0.14 * S, -L.bodyLength * 0.5 - 0.36 * S);
    towPinGeo.dispose();
    chassisPivot.add(cwBumper, rearGrille, towPin);

    mountSurfaceDecal('decal_rear_hazard', cwBlock, matDecalChevron, [0.92 * S, 0.24 * S], {
        face: '-z', surfaceOffset: 0.005 * S, offsetUV: [0, -0.14 * S], conformToSurface: 'auto', parent: chassisPivot
    });

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const sideLouver = makeMesh(
            `side_vent_panel_${tag}`,
            makeRecessedPanel(0.06 * S, 0.22 * S, 0.44 * S, 0.018 * S, 0.032 * S, 0.006 * S, { upAxis: sgn > 0 ? '+x' : '-x' }),
            matTrim
        );
        sideLouver.position.set(sgn * (L.halfW - 0.012 * S), L.groundClearance + 0.44 * S, -0.46 * S);
        const stepPlate = makeMesh(`entry_step_${tag}`, makeRoundedBox(0.14 * S, 0.032 * S, 0.42 * S, 0.008 * S, 1, 2.5), matSteel);
        stepPlate.position.set(sgn * (L.halfW - 0.02 * S), L.groundClearance + 0.14 * S, 0.08 * S);
        const badgePlate = makeMesh(`side_badge_host_${tag}`, makeRoundedBox(0.024 * S, 0.22 * S, 0.56 * S, 0.006 * S, 1, 2.5), matBody);
        badgePlate.position.set(sgn * (L.halfW + 0.004 * S), L.groundClearance + 0.56 * S, 0.08 * S);
        chassisPivot.add(sideLouver, stepPlate, badgePlate);

        mountSurfaceDecal(`decal_side_${tag}`, badgePlate, matDecalSide, [0.48 * S, 0.17 * S], {
            face: sgn > 0 ? '+x' : '-x', surfaceOffset: 0.0045 * S, conformToSurface: 'auto', parent: chassisPivot
        });

        const tlBezel = makeMesh(`taillight_bezel_${tag}`, makeRecessedPanel(0.20 * S, 0.11 * S, 0.06 * S, 0.016 * S, 0.028 * S, 0.005 * S), matTrim);
        tlBezel.rotation.y = Math.PI;
        tlBezel.position.set(sgn * 0.46 * S, L.groundClearance + 0.64 * S, -L.bodyLength * 0.5 - 0.34 * S);
        const tlLens = makeMesh(`taillight_lens_${tag}`, makeRoundedBox(0.15 * S, 0.068 * S, 0.022 * S, 0.007 * S, 1, 2.5), matTailLight, false);
        tlLens.position.set(sgn * 0.46 * S, L.groundClearance + 0.64 * S, -L.bodyLength * 0.5 - 0.365 * S);
        chassisPivot.add(tlBezel, tlLens);
    }

    const floorMat = makeMesh('cab_floor_mat', makeRoundedBox(L.bodyWidth * 0.78, 0.036 * S, 0.94 * S, 0.01 * S, 1, 2.4), matTrim);
    floorMat.position.set(0, L.floorY + 0.014 * S, 0.08 * S);
    const engineDeck = makeMesh('engine_hood_deck', bakeConvexEdgeHighlight(makeRoundedBox(L.bodyWidth * 0.84, 0.38 * S, 0.76 * S, 0.04 * S, 2, 2.4)), matBody);
    engineDeck.position.set(0, L.floorY + 0.21 * S, -0.22 * S);
    const frontCowl = makeMesh('front_dash_cowl', bakeConvexEdgeHighlight(makeRoundedBox(L.bodyWidth * 0.82, 0.56 * S, 0.36 * S, 0.045 * S, 2, 2.4)), matTrim);
    frontCowl.position.set(0, L.floorY + 0.38 * S, 0.64 * S);
    chassisPivot.add(floorMat, engineDeck, frontCowl);

    const dashScreen = makeMesh('dash_instrument_panel', makeRoundedBox(0.42 * S, 0.16 * S, 0.03 * S, 0.008 * S, 1, 2.5), matTrim);
    dashScreen.position.set(0, L.floorY + 0.64 * S, 0.50 * S);
    dashScreen.rotation.x = -0.52;
    chassisPivot.add(dashScreen);
    mountSurfaceDecal('decal_dash_screen', dashScreen, matDecalDash, [0.38 * S, 0.13 * S], {
        face: '-z', surfaceOffset: 0.0045 * S, conformToSurface: 'auto', parent: dashScreen
    });

    const steerCol = makeStrutBetween('steering_column', [0, L.floorY + 0.42 * S, 0.58 * S], [0, L.floorY + 0.82 * S, 0.34 * S], 0.036 * S, matTrim, { parent: chassisPivot });
    const steerHub = makeMesh('steering_hub', makeRoundedBox(0.08 * S, 0.05 * S, 0.08 * S, 0.018 * S, 1, 2.5), matTrim);
    steerHub.position.set(0, L.floorY + 0.84 * S, 0.32 * S);
    steerHub.rotation.x = 0.56;
    const steerRimGeo = new THREE.TorusGeometry(0.165 * S, 0.020 * S, 8, lodSeg(18, 12));
    const steerRim = makeMesh('steering_wheel_rim', steerRimGeo, matTrim);
    steerRim.position.set(0, L.floorY + 0.84 * S, 0.32 * S);
    steerRim.rotation.x = Math.PI * 0.5 + 0.56;
    steerRimGeo.dispose();
    const spinnerKnob = makeMesh('steering_spinner_knob', makeRoundedBox(0.032 * S, 0.055 * S, 0.032 * S, 0.012 * S, 1, 2.5), matBrass);
    spinnerKnob.position.set(0.13 * S, L.floorY + 0.89 * S, 0.34 * S);
    chassisPivot.add(steerHub, steerRim, spinnerKnob);
    if (steerCol) steerCol.castShadow = true;

    const leverColors = [matBody, matSteel, matExtinguisher];
    for (let i = 0; i < 3; i++) {
        const lx = -0.22 * S - i * 0.075 * S;
        makeStrutBetween(`hydraulic_lever_${i}`, [lx, L.floorY + 0.58 * S, 0.52 * S], [lx, L.floorY + 0.80 * S, 0.44 * S], 0.011 * S, matChrome, { parent: chassisPivot });
        const knob = makeMesh(`hydraulic_lever_knob_${i}`, makeRoundedBox(0.034 * S, 0.044 * S, 0.034 * S, 0.012 * S, 1, 2.4), leverColors[i]);
        knob.position.set(lx, L.floorY + 0.81 * S, 0.435 * S);
        chassisPivot.add(knob);
    }
    makeStrutBetween('parking_brake_lever', [0.34 * S, L.floorY + 0.54 * S, 0.46 * S], [0.34 * S, L.floorY + 0.74 * S, 0.36 * S], 0.013 * S, matTrim, { parent: chassisPivot });

    for (const [pIdx, px] of [[-0.14 * S], [0.06 * S]].entries()) {
        const pedal = makeMesh(`cab_pedal_${pIdx}`, makeRoundedBox(0.09 * S, 0.024 * S, 0.16 * S, 0.006 * S, 1, 2.4), matSteel);
        pedal.position.set(px[0], L.floorY + 0.06 * S, 0.44 * S);
        pedal.rotation.x = 0.42;
        chassisPivot.add(pedal);
    }

    const seatPedestal = makeMesh('seat_suspension_base', makeRoundedBox(0.36 * S, 0.16 * S, 0.38 * S, 0.02 * S, 1, 2.4), matTrim);
    seatPedestal.position.set(0, L.floorY + 0.46 * S, L.seatZ);
    const seatCushion = makeMesh('driver_seat_cushion', makeRoundedBox(0.48 * S, 0.11 * S, 0.46 * S, 0.035 * S, 2, 2.4), matSeat);
    seatCushion.position.set(0, L.seatY - 0.02 * S, L.seatZ);
    const seatBack = makeMesh('driver_seat_backrest', makeRoundedBox(0.46 * S, 0.52 * S, 0.11 * S, 0.035 * S, 2, 2.4), matSeat);
    seatBack.position.set(0, L.seatY + 0.26 * S, L.seatZ - 0.21 * S);
    seatBack.rotation.x = -0.14;
    const seatHeadrest = makeMesh('driver_seat_headrest', makeRoundedBox(0.26 * S, 0.16 * S, 0.09 * S, 0.03 * S, 2, 2.4), matSeat);
    seatHeadrest.position.set(0, L.seatY + 0.58 * S, L.seatZ - 0.25 * S);
    chassisPivot.add(seatPedestal, seatCushion, seatBack, seatHeadrest);
    for (const sgn of [-1, 1]) {
        const arm = makeMesh(`seat_armrest_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.065 * S, 0.055 * S, 0.30 * S, 0.018 * S, 1, 2.4), matSeat);
        arm.position.set(sgn * 0.26 * S, L.seatY + 0.18 * S, L.seatZ - 0.04 * S);
        chassisPivot.add(arm);
    }

    const ropsTopHalfW = 0.52 * S;
    const ropsFrontTopZ = 0.46 * S;
    const ropsRearTopZ = -0.84 * S;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        makeStrutBetween(`rops_pillar_f_${tag}`, [sgn * 0.56 * S, L.beltlineY - 0.04 * S, 0.78 * S], [sgn * ropsTopHalfW, L.roofY, ropsFrontTopZ], 0.034 * S, matTrim, { embed: 0.03 * S, parent: chassisPivot });
        makeStrutBetween(`rops_pillar_r_${tag}`, [sgn * 0.56 * S, L.beltlineY - 0.06 * S, -1.04 * S], [sgn * ropsTopHalfW, L.roofY, ropsRearTopZ], 0.036 * S, matTrim, { embed: 0.03 * S, parent: chassisPivot });
        makeStrutBetween(`rops_roof_rail_${tag}`, [sgn * ropsTopHalfW, L.roofY, ropsFrontTopZ + 0.02 * S], [sgn * ropsTopHalfW, L.roofY, ropsRearTopZ - 0.02 * S], 0.034 * S, matTrim, { embed: 0.02 * S, parent: chassisPivot });
        makeStrutBetween(`cab_grab_handle_${tag}`, [sgn * 0.58 * S, L.beltlineY + 0.18 * S, 0.72 * S], [sgn * 0.56 * S, L.beltlineY + 0.54 * S, 0.62 * S], 0.015 * S, matChrome, { embed: 0.015 * S, parent: chassisPivot });

        const wlHousing = makeMesh(`worklight_housing_${tag}`, makeRoundedBox(0.14 * S, 0.11 * S, 0.10 * S, 0.02 * S, 2, 2.4), matTrim);
        wlHousing.position.set(sgn * 0.62 * S, L.roofY - 0.24 * S, 0.58 * S);
        const wlLens = makeMesh(`worklight_lens_${tag}`, makeRoundedBox(0.11 * S, 0.075 * S, 0.024 * S, 0.008 * S, 1, 2.5), matWorkLight, false);
        wlLens.position.set(sgn * 0.62 * S, L.roofY - 0.24 * S, 0.632 * S);
        makeStrutBetween(`worklight_bracket_${tag}`, [sgn * 0.54 * S, L.roofY - 0.24 * S, 0.56 * S], [sgn * 0.60 * S, L.roofY - 0.24 * S, 0.58 * S], 0.016 * S, matSteel, { parent: chassisPivot });
        chassisPivot.add(wlHousing, wlLens);
    }

    const roofFrontBeam = makeMesh('rops_roof_front_beam', bakeConvexEdgeHighlight(makeRoundedBox(ropsTopHalfW * 2.08, 0.072 * S, 0.088 * S, 0.018 * S, 2, 2.4)), matTrim);
    roofFrontBeam.position.set(0, L.roofY, ropsFrontTopZ);
    const roofRearBeam = makeMesh('rops_roof_rear_beam', bakeConvexEdgeHighlight(makeRoundedBox(ropsTopHalfW * 2.08, 0.072 * S, 0.088 * S, 0.018 * S, 2, 2.4)), matTrim);
    roofRearBeam.position.set(0, L.roofY, ropsRearTopZ);
    chassisPivot.add(roofFrontBeam, roofRearBeam);

    for (let i = 0; i < 5; i++) {
        const sz = ropsRearTopZ + 0.22 * S + i * 0.215 * S;
        const slat = makeMesh(`rops_guard_slat_${i}`, makeRoundedBox(ropsTopHalfW * 1.92, 0.044 * S, 0.036 * S, 0.008 * S, 1, 2.4), matSteel);
        slat.position.set(0, L.roofY + 0.012 * S, sz);
        chassisPivot.add(slat);
    }

    const visorGlass = makeMesh('rops_top_rain_shield', makeRoundedBox(ropsTopHalfW * 1.88, 0.018 * S, 1.18 * S, 0.006 * S, 1, 2.5), matGlass, false);
    visorGlass.position.set(0, L.roofY + 0.048 * S, (ropsFrontTopZ + ropsRearTopZ) * 0.5);
    chassisPivot.add(visorGlass);

    const tankGeo = makeLatheProfile([
        [0, 0], [0.11 * S, 0.015 * S], [0.155 * S, 0.07 * S], [0.16 * S, 0.14 * S],
        [0.16 * S, 0.62 * S], [0.155 * S, 0.69 * S], [0.11 * S, 0.745 * S], [0, 0.76 * S]
    ], lodSeg(16, 10));
    tankGeo.rotateZ(-Math.PI * 0.5);
    const lpgTank = markNamedPart(makeMesh('lpg_propane_tank', tankGeo, matTank));
    lpgTank.position.set(-0.38 * S, L.groundClearance + 0.92 * S, -L.bodyLength * 0.5 - 0.02 * S);
    tankGeo.dispose();
    chassisPivot.add(lpgTank);

    const valveGeo = makeLatheProfile([[0, 0], [0.032 * S, 0], [0.032 * S, 0.06 * S], [0.048 * S, 0.075 * S], [0.048 * S, 0.095 * S], [0, 0.095 * S]], lodSeg(10, 6));
    valveGeo.rotateZ(-Math.PI * 0.5);
    const lpgValve = makeMesh('lpg_brass_valve', valveGeo, matBrass);
    lpgValve.position.set(0.36 * S, L.groundClearance + 0.92 * S, -L.bodyLength * 0.5 - 0.02 * S);
    valveGeo.dispose();
    chassisPivot.add(lpgValve);

    const strapGeo = new THREE.TorusGeometry(0.168 * S, 0.016 * S, 6, lodSeg(14, 10));
    strapGeo.rotateY(Math.PI * 0.5);
    for (const sx of [-0.18 * S, 0.18 * S]) {
        const strap = makeMesh(`lpg_tank_strap_${sx > 0 ? 'l' : 'r'}`, strapGeo, matTrim);
        strap.position.set(sx, L.groundClearance + 0.92 * S, -L.bodyLength * 0.5 - 0.02 * S);
        chassisPivot.add(strap);
    }
    strapGeo.dispose();

    const extGeo = makeLatheProfile([[0, 0], [0.056 * S, 0], [0.058 * S, 0.30 * S], [0.042 * S, 0.36 * S], [0.020 * S, 0.40 * S], [0, 0.40 * S]], lodSeg(12, 8));
    const fireExt = makeMesh('safety_fire_extinguisher', extGeo, matExtinguisher);
    fireExt.position.set(-0.62 * S, L.beltlineY + 0.18 * S, -0.96 * S);
    extGeo.dispose();
    chassisPivot.add(fireExt);

    const mirrorArm = makeStrutBetween('side_mirror_arm', [0.54 * S, L.roofY - 0.36 * S, 0.58 * S], [0.74 * S, L.roofY - 0.32 * S, 0.62 * S], 0.014 * S, matTrim, { parent: chassisPivot });
    const mirrorCap = makeMesh('side_mirror_housing', makeRoundedBox(0.14 * S, 0.22 * S, 0.05 * S, 0.016 * S, 1, 2.4), matTrim);
    mirrorCap.position.set(0.76 * S, L.roofY - 0.32 * S, 0.62 * S);
    if (mirrorArm) mirrorArm.castShadow = true;
    chassisPivot.add(mirrorCap);

    if (hasSafetyBeacon) {
        const beaconBase = makeMesh('safety_beacon_base', makeRoundedBox(0.14 * S, 0.055 * S, 0.14 * S, 0.02 * S, 2, 2.4), matTrim);
        beaconBase.position.set(0, L.roofY + 0.065 * S, ropsRearTopZ);
        const beaconDomeGeo = makeLatheProfile([
            [0, 0], [0.056 * S, 0], [0.058 * S, 0.08 * S], [0.046 * S, 0.13 * S], [0.020 * S, 0.155 * S], [0, 0.16 * S]
        ], lodSeg(14, 10));
        const beaconDome = markNamedPart(makeMesh('safety_beacon_dome', beaconDomeGeo, matBeacon, false));
        beaconDome.position.set(0, L.roofY + 0.09 * S, ropsRearTopZ);
        beaconDomeGeo.dispose();

        const spotHousing = makeMesh('rear_blue_spotter_housing', makeRoundedBox(0.11 * S, 0.09 * S, 0.09 * S, 0.018 * S, 1, 2.4), matTrim);
        spotHousing.position.set(0, L.roofY - 0.08 * S, ropsRearTopZ - 0.08 * S);
        spotHousing.rotation.x = 0.45;
        const spotLens = makeMesh('rear_blue_spotter_lens', makeRoundedBox(0.075 * S, 0.06 * S, 0.02 * S, 0.008 * S, 1, 2.5), matSpotBlue, false);
        spotLens.position.set(0, L.roofY - 0.105 * S, ropsRearTopZ - 0.115 * S);
        spotLens.rotation.x = 0.45;
        chassisPivot.add(beaconBase, beaconDome, spotHousing, spotLens);
    }

    const axlesSpec = [
        ['f', L.frontAxleZ, L.rFrontWheel, L.tireFrontW, L.trackFrontHalfW, true],
        ['r', L.rearAxleZ, L.rRearWheel, L.tireRearW, L.trackRearHalfW, false]
    ];
    for (const [axleTag, zPos, rAxleWheel, tireW, trackHalfW, canSteer] of axlesSpec) {
        makeStrutBetween(`axle_shaft_${axleTag}`, [-trackHalfW, rAxleWheel, zPos], [trackHalfW, rAxleWheel, zPos], 0.048 * S, matSteel, { parent: chassisPivot });
        const flareGeo = new THREE.TorusGeometry(rAxleWheel + 0.052 * S, 0.032 * S, 6, 12, Math.PI);
        flareGeo.rotateY(Math.PI * 0.5);
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const flare = makeMesh(`fender_arch_${axleTag}${side}`, flareGeo, matTrim);
            flare.position.set(sgn * (L.halfW + 0.006 * S), rAxleWheel, zPos);
            chassisPivot.add(flare);

            const host = canSteer
                ? mountPivotAtLocal(`steer_${axleTag}${side}_pivot`, chassisPivot, [sgn * trackHalfW, rAxleWheel, zPos], {
                    role: 'wheel_steer', axes: ['y'], limitsDeg: { y: [-35, 35] }
                })
                : chassisPivot;
            const wPivot = mountPivotAtLocal(`wheel_${axleTag}${side}_pivot`, host, canSteer ? [0, 0, 0] : [sgn * trackHalfW, rAxleWheel, zPos], {
                role: 'wheel_roll', axes: ['x'], limitsDeg: { x: [-360, 360] }
            });
            buildVehicleWheel(`wheel_${axleTag}${side}`, wPivot, {
                scale: S, wheelR: rAxleWheel, tireW, side, spokeCount: 6
            }, { tire: matTire, rim: matRim, rotor: matRotor, caliper: matCaliper });
        }
        flareGeo.dispose();
    }

    const mastTiltPivot = markNamedPart(mountPivotAtLocal('mast_tilt_pivot', chassisPivot, [0, L.mastPivotY, L.mastPivotZ], {
        role: 'boom_pitch', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-10, 12] }
    }));
    const mastTiltOffset = makeOffsetGroup(mastTiltPivot, 'mast_tilt_offset', { rot: [-0.04, 0, 0], pos: [0, 0, 0] });

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const outerRail = markNamedPart(makeMesh(
            `mast_outer_rail_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, L.mastHeight, 0.16 * S, 0.016 * S, 2, 2.5)),
            matTrim
        ));
        outerRail.position.set(sgn * L.mastHalfW, L.mastHeight * 0.5 - 0.14 * S, 0);
        mastTiltOffset.add(outerRail);

        const pivotBracket = makeMesh(`mast_trunnion_${tag}`, makeRoundedBox(0.12 * S, 0.18 * S, 0.22 * S, 0.018 * S, 1, 2.4), matSteel);
        pivotBracket.position.set(sgn * L.mastHalfW, 0, -0.06 * S);
        mastTiltOffset.add(pivotBracket);

        const sheaveGeo = makeLatheProfile([[0, -0.03 * S], [0.08 * S, -0.03 * S], [0.08 * S, 0.03 * S], [0, 0.03 * S]], lodSeg(12, 8));
        sheaveGeo.rotateZ(Math.PI * 0.5);
        const sheave = makeMesh(`mast_chain_sheave_${tag}`, sheaveGeo, matBrass);
        sheave.position.set(sgn * (L.mastHalfW - 0.12 * S), L.mastHeight - 0.22 * S, 0.04 * S);
        sheaveGeo.dispose();
        mastTiltOffset.add(sheave);

        makeStrutBetween(
            `mast_lift_chain_${tag}`,
            [sgn * (L.mastHalfW - 0.12 * S), 0.10 * S, 0.06 * S],
            [sgn * (L.mastHalfW - 0.12 * S), L.mastHeight - 0.22 * S, 0.06 * S],
            0.014 * S,
            matSteel,
            { parent: mastTiltOffset }
        );

        buildTelescopingPiston(
            `mast_tilt_piston_${tag}`,
            chassisPivot,
            [sgn * 0.36 * S, L.mastPivotY + 0.16 * S, L.mastPivotZ - 0.54 * S],
            mastTiltOffset,
            [sgn * 0.36 * S, 0.22 * S, -0.06 * S],
            [0.034 * S, 0.020 * S],
            { cylinder: matTrim, rod: matChrome },
            { maxStrokeRatio: 1.8 }
        );
    }

    for (const [bIdx, by] of [[0.06 * S], [L.mastHeight * 0.48], [L.mastHeight - 0.20 * S]].entries()) {
        const brace = makeMesh(`mast_cross_brace_${bIdx}`, makeRoundedBox(L.mastHalfW * 2.02, 0.095 * S, 0.075 * S, 0.014 * S, 1, 2.4), matTrim);
        brace.position.set(0, by[0], -0.03 * S);
        mastTiltOffset.add(brace);
    }

    const liftCylBarrel = makeMesh('mast_lift_cylinder', makeLatheProfile([
        [0, 0], [0.062 * S, 0], [0.062 * S, L.mastHeight * 0.72], [0.074 * S, L.mastHeight * 0.74], [0.074 * S, L.mastHeight * 0.78], [0, L.mastHeight * 0.78]
    ], lodSeg(14, 10)), matTrim);
    liftCylBarrel.position.set(0, -0.04 * S, 0.02 * S);
    const liftCylRod = makeMesh('mast_lift_ram_rod', makeLatheProfile([
        [0, 0], [0.038 * S, 0], [0.038 * S, L.mastHeight * 0.36 + L.liftY * 0.52], [0, L.mastHeight * 0.36 + L.liftY * 0.52]
    ], lodSeg(12, 8)), matChrome);
    liftCylRod.position.set(0, L.mastHeight * 0.68, 0.02 * S);
    mastTiltOffset.add(liftCylBarrel, liftCylRod);

    const carriageLiftPivot = markNamedPart(mountPivotAtLocal('carriage_lift_pivot', mastTiltOffset, [0, L.carriageBaseY, 0.14 * S], {
        role: 'elevator_slide', kind: 'prismatic_slide', axes: ['y'], limitsMeters: { y: [0, L.maxLiftY] }, slideAxis: [0, 1, 0], defaultOpenRatio: liftHeight
    }));
    const carriageLiftOffset = makeOffsetGroup(carriageLiftPivot, 'carriage_lift_offset', { rot: [0, 0, 0], pos: [0, L.liftY, 0] });

    for (const sgn of [-1, 1]) {
        const innerRail = makeMesh(`mast_inner_rail_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.072 * S, 1.05 * S, 0.095 * S, 0.012 * S, 1, 2.4), matSteel);
        innerRail.position.set(sgn * (L.mastHalfW - 0.09 * S), 0.42 * S, -0.10 * S);
        carriageLiftOffset.add(innerRail);
    }

    const carriageW = 1.06 * S;
    const barUpper = makeMesh('carriage_bar_upper', bakeConvexEdgeHighlight(makeRoundedBox(carriageW, 0.095 * S, 0.072 * S, 0.014 * S, 2, 2.4)), matTrim);
    barUpper.position.set(0, 0.24 * S, 0.01 * S);
    const barLower = makeMesh('carriage_bar_lower', bakeConvexEdgeHighlight(makeRoundedBox(carriageW, 0.095 * S, 0.072 * S, 0.014 * S, 2, 2.4)), matTrim);
    barLower.position.set(0, -0.06 * S, 0.01 * S);
    const guardTop = makeMesh('load_backrest_top', makeRoundedBox(carriageW * 0.96, 0.056 * S, 0.052 * S, 0.012 * S, 1, 2.4), matTrim);
    guardTop.position.set(0, 0.84 * S, -0.015 * S);
    carriageLiftOffset.add(barUpper, barLower, guardTop);

    for (let i = 0; i < 5; i++) {
        const gx = -0.44 * S + i * 0.22 * S;
        const slat = makeMesh(`load_backrest_slat_${i}`, makeRoundedBox(0.036 * S, 0.86 * S, 0.032 * S, 0.008 * S, 1, 2.4), matSteel);
        slat.position.set(gx, 0.42 * S, -0.015 * S);
        carriageLiftOffset.add(slat);
    }

    const forkProfile = [
        [0.0, 0.34 * S],
        [0.055 * S, 0.34 * S],
        [0.065 * S, -0.12 * S],
        [L.forkLen * 0.72, -0.13 * S],
        [L.forkLen, -0.155 * S],
        [L.forkLen, -0.175 * S],
        [0.0, -0.18 * S]
    ];
    const forkGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(forkProfile, L.forkW, 0.007 * S, { axis: 'x', cornerRadius: 0.012 * S, bevelSegments: 2 }));
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const fork = markNamedPart(makeMesh(`fork_tine_${tag}`, forkGeo, matSteel));
        fork.position.set(sgn * 0.28 * S, 0, 0.048 * S);
        const lockPin = makeMesh(`fork_lock_pin_${tag}`, makeRoundedBox(0.036 * S, 0.055 * S, 0.036 * S, 0.008 * S, 1, 2.4), matBrass);
        lockPin.position.set(sgn * 0.28 * S, 0.36 * S, 0.075 * S);
        carriageLiftOffset.add(fork, lockPin);
    }
    forkGeo.dispose();

    addSocket('driver_seat', chassisPivot, [0, L.seatY + 0.04 * S, L.seatZ], [0, 0, 0], { accepts: ['character_driver'] });
    addSocket('claw_tip', carriageLiftOffset, [0, -0.12 * S, L.forkLen * 0.52], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });

    addAutoCollider(chassisPivot, { name: 'col_forklift_chassis', type: 'box', parentNode: chassisPivot, layer: 'vehicle' });
    addAutoCollider(mastTiltOffset, { name: 'col_forklift_mast', type: 'box', parentNode: mastTiltOffset, layer: 'vehicle' });
    addAutoCollider(carriageLiftOffset, { name: 'col_forklift_forks', type: 'box', parentNode: carriageLiftOffset, layer: 'vehicle' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        subArchetype: meta.subArchetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'bottom-only',
        rigMetrics: {
            wheelRadius: Number(L.rFrontWheel.toFixed(4)),
            wheelbase: Number((L.frontAxleZ - L.rearAxleZ).toFixed(4))
        }
    });
}