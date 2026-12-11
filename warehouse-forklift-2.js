// Asset: warehouse_forklift | Pack: warehouse_logistics | OpenPoly3D V1.0 Recipe
// Archetype: hero_vehicle_mech | Sub-Archetype: 16A_wheeled_aircraft | RigClass: wheeled_vehicle

export const meta = {
    id: 'warehouse_forklift',
    name: 'Industrial Warehouse Forklift',
    pack: 'warehouse_logistics',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.8, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['driveable_vehicle', 'lifting_mast', 'tilting_mast'],
    sceneTags: ['vehicle', 'forklift', 'warehouse', 'industrial', 'utility'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'safety_orange', options: ['safety_orange', 'hazard_yellow', 'industrial_gray'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        mastHeight: { type: 'number', group: 'proportion', default: 2.2, min: 1.8, max: 3.2, step: 0.2 },
        liftAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.1 },
        tiltAmount: { type: 'number', group: 'state', default: 0.0, min: -0.5, max: 0.5, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Safety Orange Standard', values: { colorway: 'safety_orange', accentColor: '', mastHeight: 2.2, liftAmount: 0.0, tiltAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Electric Yellow', values: { colorway: 'hazard_yellow', accentColor: '', mastHeight: 1.8, liftAmount: 0.0, tiltAmount: 0.0, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand High-Lift Gray', values: { colorway: 'industrial_gray', accentColor: '', mastHeight: 3.2, liftAmount: 1.0, tiltAmount: 0.2, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Night Shift Hazard', values: { colorway: 'hazard_yellow', accentColor: '#00E5FF', mastHeight: 2.4, liftAmount: 0.5, tiltAmount: -0.2, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Warehouse Work Horse', values: { colorway: 'safety_orange', accentColor: '#FF9E2C', mastHeight: 2.8, liftAmount: 0.8, tiltAmount: 0.4, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['warehouse_pallet_rack', 'wooden_cargo_pallet', 'industrial_barrel_drum', 'logistic_delivery_truck'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, mountPivotAtLocal, makeWheelWellChassis,
        buildVehicleWheel, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
        makeStrutBetween, buildTelescopingPiston, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['safety_orange', 'hazard_yellow', 'industrial_gray'], 'safety_orange');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const mastHeight = clamp(options.mastHeight, 1.8, 3.2, 2.2);
    const liftAmount = clamp(options.liftAmount, 0.0, 1.0, 0.0);
    const tiltAmount = clamp(options.tiltAmount, -0.5, 0.5, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, mastHeight, liftAmount, tiltAmount, nightMode, scale: S });

    const PALETTES = {
        safety_orange: { body: '#F45D01', structural: '#1A1C20', rims: '#2A2D34', safety: '#FFBE0B', light: '#00E5FF' },
        hazard_yellow: { body: '#FFC80A', structural: '#15171C', rims: '#202226', safety: '#D62246', light: '#00E5FF' },
        industrial_gray: { body: '#6B717E', structural: '#22252C', rims: '#4E5360', safety: '#E15A17', light: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.safety_orange;
    const lightHex = resolveHex(accentColor, pal.light);

    const L = strictLayout({
        S,
        length: 3.10 * S,
        width: 1.35 * S,
        height: 2.15 * S,
        groundClearance: 0.16 * S,
        rWheelFront: 0.35 * S,
        rWheelRear: 0.28 * S,
        tireWFront: 0.26 * S,
        tireWRear: 0.22 * S,
        frontAxleZ: 0.90 * S,
        rearAxleZ: -0.92 * S,
        trackHalfW: 0.52 * S,
        mastHeight: mastHeight * S,
        liftDistance: (mastHeight - 0.5) * liftAmount * S,
        tiltDegrees: tiltAmount * 12 // Map tiltAmount to [-6, 6] degrees
    });

    // PBR Roughness & Metalness Ladder Compliant Materials
    const matBody = makeMat('mat_fork_body', 'primary_surface', { color: pal.body, roughness: 0.35, metalness: 0.10, hdrClearcoat: 0.60 });
    const matMast = makeMat('mat_fork_mast', 'secondary_trim', { color: pal.structural, roughness: 0.45, metalness: 0.40 });
    const matForkProngs = makeMat('mat_fork_prongs', 'metal_hardware', { color: '#828C96', roughness: 0.28, metalness: 0.58, hdrMetalness: 0.90 });
    const matTire = makeMat('mat_fork_tire', 'secondary_trim', { color: '#181A1D', roughness: 0.88, metalness: 0.02, microKind: 'rubber', aoAxis: 'radial_x' });
    const matRim = makeMat('mat_fork_rim', 'metal_hardware', { color: pal.rims, roughness: 0.32, metalness: 0.50, aoAxis: 'radial_x' });
    const matHardware = makeMat('mat_fork_hardware', 'metal_hardware', { color: '#B3C0CD', roughness: 0.25, metalness: 0.56, hdrMetalness: 0.92 });
    const matHeavyCast = makeMat('mat_fork_cast', 'stone_mineral', { color: '#3A3F47', roughness: 0.72, metalness: 0.15 });
    const matPistonStem = makeMat('mat_fork_chrome', 'metal_hardware', { color: '#E1E9F0', roughness: 0.12, metalness: 0.60, hdrMetalness: 0.96 });
    const matGlass = makeMat('mat_fork_glass', 'glass_clear', { color: '#B2E2F5', roughness: 0.10, metalness: 0.20, transparent: true, opacity: 0.45, side: THREE.FrontSide, depthWrite: false });
    
    const matBeacon = makeMat('mat_fork_beacon', 'emissive_core', {
        color: '#FF6B00', roughness: 0.15, metalness: 0.05,
        emissive: '#FF6B00', emissiveIntensity: nightMode ? 2.0 : 0.4,
        dayEmissive: '#FF6B00', dayEmissiveIntensity: 0.4, nightEmissive: '#FF6B00', nightEmissiveIntensity: 2.0
    });
    const matWorkLight = makeMat('mat_fork_light', 'emissive_core', {
        color: lightHex, roughness: 0.15, metalness: 0.05,
        emissive: lightHex, emissiveIntensity: nightMode ? 2.5 : 0.2,
        dayEmissive: lightHex, dayEmissiveIntensity: 0.2, nightEmissive: lightHex, nightEmissiveIntensity: 2.5, nightUseAccent: true
    });
    const matRearLight = makeMat('mat_fork_rearlight', 'emissive_core', {
        color: '#D62246', roughness: 0.15, metalness: 0.05,
        emissive: '#D62246', emissiveIntensity: nightMode ? 1.5 : 0.1,
        dayEmissive: '#D62246', dayEmissiveIntensity: 0.1, nightEmissive: '#D62246', nightEmissiveIntensity: 1.5
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.safety_orange;
        const lx = rHex(applied.accentColor, p.light);
        if (matByName.mat_fork_body) matByName.mat_fork_body.color.set(p.body);
        if (matByName.mat_fork_rim) matByName.mat_fork_rim.color.set(p.rims);
        if (matByName.mat_fork_light) {
            matByName.mat_fork_light.color.set(lx);
            setDayEmissive(matByName.mat_fork_light, lx, 0.2);
            setNightEmissive(matByName.mat_fork_light, lx, 2.5);
        }
    });

    // Root Chassis Setup
    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, 0, 0], {
        role: 'vehicle_chassis', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-4, 4], z: [-4, 4] }
    }));

    // Chassis geometry with custom wheel well cuts for dual-diameter axles
    const chassisGeo = makeWheelWellChassis({
        length: L.length * 0.95, width: L.width, groundClearance: L.groundClearance, beltlineY: L.height * 0.45,
        axles: [
            { z: L.frontAxleZ, wheelRadius: L.rWheelFront, clearance: 0.04 * S, tireWidth: L.tireWFront },
            { z: L.rearAxleZ, wheelRadius: L.rWheelRear, clearance: 0.04 * S, tireWidth: L.tireWRear }
        ]
    });
    const mainChassis = makeMesh('fork_main_chassis', chassisGeo, matBody);
    chassisPivot.add(mainChassis);
    chassisGeo.dispose();

    // Heavy Counterweight Block on the rear
    const counterweight = makeMesh('rear_counterweight', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.98, L.height * 0.42, 0.65 * S, 0.06 * S, 3, 2.3)), matHeavyCast);
    counterweight.position.set(0, L.groundClearance + L.height * 0.21, L.rearAxleZ - 0.35 * S);
    chassisPivot.add(counterweight);

    // Roll Cage / Cabin Canopy Structure
    const cageColHalfW = L.width * 0.45;
    const cageLength = L.length * 0.45;
    const cageCenterZ = -0.15 * S;
    const cageTopY = L.height;
    const cageBotY = L.height * 0.40;

    // Roof Panel
    const roofPanel = makeMesh('cabin_roof_cover', makeRoundedBox(L.width * 0.92, 0.05 * S, cageLength * 1.05, 0.02 * S, 2, 2.5), matBody);
    roofPanel.position.set(0, cageTopY, cageCenterZ);
    chassisPivot.add(roofPanel);

    // Glass panel window inserts (Front & Roof skylight protection)
    const frontWindshield = makeMesh('front_windshield', makeRoundedBox(L.width * 0.86, L.height * 0.48, 0.015 * S, 0.005 * S, 1, 2.0), matGlass, false);
    frontWindshield.position.set(0, L.height * 0.72, cageCenterZ + cageLength * 0.48);
    frontWindshield.rotation.x = -Math.PI * 0.08;
    chassisPivot.add(frontWindshield);

    // Roll cage vertical structural posts using solid bridge sweeps
    const pillars = [
        [-cageColHalfW, cageCenterZ + cageLength * 0.5],
        [cageColHalfW, cageCenterZ + cageLength * 0.5],
        [-cageColHalfW, cageCenterZ - cageLength * 0.5],
        [cageColHalfW, cageCenterZ - cageLength * 0.5]
    ];
    pillars.forEach(([pX, pZ], i) => {
        makeStrutBetween(`roll_pillar_${i}`, [pX, cageBotY, pZ], [pX, cageTopY, pZ], 0.038 * S, matMast, { parent: chassisPivot });
    });
    // Cross beams on roll cage
    makeStrutBetween('cage_beam_front_top', [-cageColHalfW, cageTopY, cageCenterZ + cageLength * 0.5], [cageColHalfW, cageTopY, cageCenterZ + cageLength * 0.5], 0.032 * S, matMast, { parent: chassisPivot });
    makeStrutBetween('cage_beam_rear_top', [-cageColHalfW, cageTopY, cageCenterZ - cageLength * 0.5], [cageColHalfW, cageTopY, cageCenterZ - cageLength * 0.5], 0.032 * S, matMast, { parent: chassisPivot });

    // Interior / Cabin Elements
    const interior = makeGroup('fork_cabin_interior');
    chassisPivot.add(interior);

    // Driver Seat
    const driverSeat = makeMesh('driver_seat', bakeConvexEdgeHighlight(makeRoundedBox(0.48 * S, 0.54 * S, 0.46 * S, 0.04 * S, 2, 2.5)), matMast);
    driverSeat.position.set(0, L.groundClearance + 0.50 * S, cageCenterZ);
    interior.add(driverSeat);

    // Steering column and wheel
    const steerCol = makeMesh('steer_column', makeRoundedBox(0.06 * S, 0.45 * S, 0.06 * S, 0.01 * S, 1, 2.5), matMast);
    steerCol.rotation.x = Math.PI * 0.18;
    steerCol.position.set(0, L.groundClearance + 0.68 * S, cageCenterZ + cageLength * 0.35);
    const steerWheelGeo = new THREE.TorusGeometry(0.16 * S, 0.02 * S, 6, 16);
    steerWheelGeo.rotateX(Math.PI * 0.5);
    const steerWheel = makeMesh('steer_wheel', steerWheelGeo, matRim);
    steerWheel.position.set(0, L.groundClearance + 0.88 * S, cageCenterZ + cageLength * 0.28);
    steerWheel.rotation.x = -Math.PI * 0.18;
    interior.add(steerCol, steerWheel);
    steerWheelGeo.dispose();

    // Control Levers for hydraulic mast
    for (let i = 0; i < 3; i++) {
        const leverX = 0.24 * S + i * 0.05 * S;
        const leverShaft = makeMesh(`lever_shaft_${i}`, makeRoundedBox(0.01 * S, 0.18 * S, 0.01 * S, 0.002 * S), matHardware);
        leverShaft.position.set(leverX, L.groundClearance + 0.65 * S, cageCenterZ + 0.15 * S);
        leverShaft.rotation.x = -0.15 + i * 0.1;
        const leverKnob = makeMesh(`lever_knob_${i}`, makeRoundedBox(0.025 * S, 0.025 * S, 0.025 * S, 0.005 * S), matHeavyCast);
        leverKnob.position.set(leverX, L.groundClearance + 0.74 * S, cageCenterZ + 0.13 * S);
        interior.add(leverShaft, leverKnob);
    }

    // Interactive Mast & Fork Assembly (Hinged at base, Sliding Carriage)
    // base_mast_pivot hosts the tilt mechanism
    const mastBaseY = L.groundClearance + 0.08 * S;
    const mastBaseZ = L.length * 0.48;
    const mastPivot = mountPivotAtLocal('base_mast_pivot', chassisPivot, [0, mastBaseY, mastBaseZ], {
        role: 'mast_tilt', axes: ['x'], limitsDeg: { x: [-L.tiltDegrees, L.tiltDegrees] }
    });

    // Outer Mast Columns
    const outerMastHalfW = L.width * 0.32;
    const outerColumnL = makeMesh('outer_mast_column_l', makeRoundedBox(0.06 * S, L.mastHeight, 0.08 * S, 0.01 * S, 1, 2.5), matMast);
    outerColumnL.position.set(-outerMastHalfW, L.mastHeight * 0.5 - 0.08 * S, 0);
    const outerColumnR = makeMesh('outer_mast_column_r', makeRoundedBox(0.06 * S, L.mastHeight, 0.08 * S, 0.01 * S, 1, 2.5), matMast);
    outerColumnR.position.set(outerMastHalfW, L.mastHeight * 0.5 - 0.08 * S, 0);
    mastPivot.add(outerColumnL, outerColumnR);

    // Cross braces on outer mast
    const mastBraceBottom = makeMesh('mast_brace_bottom', makeRoundedBox(outerMastHalfW * 2, 0.08 * S, 0.04 * S, 0.008 * S, 1, 2.5), matMast);
    mastBraceBottom.position.set(0, 0.10 * S, 0);
    const mastBraceTop = makeMesh('mast_brace_top', makeRoundedBox(outerMastHalfW * 2, 0.08 * S, 0.04 * S, 0.008 * S, 1, 2.5), matMast);
    mastBraceTop.position.set(0, L.mastHeight - 0.12 * S, 0);
    mastPivot.add(mastBraceBottom, mastBraceTop);

    // Inner sliding mast - moves up with liftAmount
    const innerMastPivot = mountPivotAtLocal('inner_mast_pivot', mastPivot, [0, L.liftDistance * 0.5, 0.01 * S], {
        role: 'mast_lift_stage', axes: ['y'], limitsMeters: { y: [0, L.liftDistance * 0.5] }
    });
    const innerMastHalfW = outerMastHalfW - 0.055 * S;
    const innerColumnL = makeMesh('inner_mast_column_l', makeRoundedBox(0.04 * S, L.mastHeight * 0.95, 0.06 * S, 0.008 * S, 1, 2.5), matHardware);
    innerColumnL.position.set(-innerMastHalfW, L.mastHeight * 0.48, 0);
    const innerColumnR = makeMesh('inner_mast_column_r', makeRoundedBox(0.04 * S, L.mastHeight * 0.95, 0.06 * S, 0.008 * S, 1, 2.5), matHardware);
    innerColumnR.position.set(innerMastHalfW, L.mastHeight * 0.48, 0);
    innerMastPivot.add(innerColumnL, innerColumnR);

    // Carriage assembly (hosts the prongs) - slides on the inner mast up to liftDistance
    const carriagePivot = mountPivotAtLocal('carriage_pivot', innerMastPivot, [0, L.liftDistance * 0.5, 0.01 * S], {
        role: 'fork_carriage', axes: ['y'], limitsMeters: { y: [0, L.liftDistance * 0.5] }
    });
    const carriageFrame = makeMesh('carriage_frame', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.82, 0.48 * S, 0.04 * S, 0.01 * S, 1, 2.5)), matMast);
    carriageFrame.position.set(0, 0.24 * S, 0);
    carriagePivot.add(carriageFrame);

    // Fork prongs
    const prongW = 0.12 * S;
    const prongThick = 0.03 * S;
    const prongH = 0.54 * S;
    const prongFlatL = 1.05 * S;

    for (const [side, sgn] of [['l', -1], ['r', 1]]) {
        const prongOffset = 0.26 * S * sgn;
        const verticalBar = makeMesh(`prong_vertical_${side}`, makeRoundedBox(prongW, prongH, prongThick, 0.006 * S, 1, 2.5), matForkProngs);
        verticalBar.position.set(prongOffset, 0.22 * S, 0.025 * S);
        
        const flatProng = makeMesh(`prong_flat_${side}`, makeRoundedBox(prongW, prongThick * 0.8, prongFlatL, 0.004 * S, 1, 2.5), matForkProngs);
        flatProng.position.set(prongOffset, prongThick * 0.4, 0.025 * S + prongFlatL * 0.5);
        carriagePivot.add(verticalBar, flatProng);
    }

    // Hydraulic Pistons
    // Tilt cylinders spanning from main chassis to base_mast_pivot
    const pistonL_A = [-L.width * 0.35, L.groundClearance + 0.32 * S, L.length * 0.10];
    const pistonL_B = [-outerMastHalfW, 0.65 * S, 0.0];
    const pistonR_A = [L.width * 0.35, L.groundClearance + 0.32 * S, L.length * 0.10];
    const pistonR_B = [outerMastHalfW, 0.65 * S, 0.0];

    buildTelescopingPiston('tilt_piston_l', chassisPivot, pistonL_A, mastPivot, pistonL_B, [0.035 * S, 0.022 * S], { cylinder: matMast, rod: matPistonStem }, { shadow: true });
    buildTelescopingPiston('tilt_piston_r', chassisPivot, pistonR_A, mastPivot, pistonR_B, [0.035 * S, 0.022 * S], { cylinder: matMast, rod: matPistonStem }, { shadow: true });

    // Center Lift Cylinder (mounted inside/behind the mast columns)
    const liftCylA = [0, 0.12 * S, -0.04 * S];
    const liftCylB = [0, L.mastHeight * 0.92, -0.04 * S];
    buildTelescopingPiston('mast_lift_piston', mastPivot, liftCylA, innerMastPivot, liftCylB, [0.045 * S, 0.028 * S], { cylinder: matMast, rod: matPistonStem }, { shadow: true });

    // Lighting (Industrial utility worklights + orange flashing beacon)
    // Orange beacon light on roof
    const beaconBase = makeMesh('beacon_base', makeRoundedBox(0.12 * S, 0.04 * S, 0.12 * S, 0.01 * S, 1, 2.5), matMast);
    beaconBase.position.set(0, cageTopY + 0.02 * S, cageCenterZ - cageLength * 0.40);
    const beaconLens = makeMesh('beacon_lens', makeRoundedBox(0.08 * S, 0.08 * S, 0.08 * S, 0.02 * S, 1, 2.5), matBeacon, false);
    beaconLens.position.set(0, cageTopY + 0.08 * S, cageCenterZ - cageLength * 0.40);
    chassisPivot.add(beaconBase, beaconLens);

    // Front headlights / floodlights on rollcage top corners
    for (const [side, sgn] of [['l', -1], ['r', 1]]) {
        const lightY = cageTopY - 0.08 * S;
        const lightZ = cageCenterZ + cageLength * 0.52;
        const lightX = cageColHalfW * sgn;

        const lightHousing = makeMesh(`worklight_housing_${side}`, makeRoundedBox(0.14 * S, 0.14 * S, 0.08 * S, 0.015 * S, 1, 2.5), matMast);
        lightHousing.position.set(lightX, lightY, lightZ);
        const lightLens = makeMesh(`worklight_lens_${side}`, makeRoundedBox(0.10 * S, 0.10 * S, 0.02 * S, 0.005 * S, 1, 2.5), matWorkLight, false);
        lightLens.position.set(lightX, lightY, lightZ + 0.04 * S);
        chassisPivot.add(lightHousing, lightLens);
    }

    // Rear safety tail lights
    for (const [side, sgn] of [['l', -1], ['r', 1]]) {
        const rLightY = L.groundClearance + L.height * 0.38;
        const rLightZ = L.rearAxleZ - 0.68 * S;
        const rLightX = L.width * 0.42 * sgn;

        const rLightLens = makeMesh(`taillight_lens_${side}`, makeRoundedBox(0.12 * S, 0.05 * S, 0.015 * S, 0.005 * S, 1, 2.5), matRearLight, false);
        rLightLens.position.set(rLightX, rLightY, rLightZ);
        chassisPivot.add(rLightLens);
    }

    // Dual-diameter axle & wheel config
    // Front Axle (Drive & Load Bearing - Large Wheels)
    makeStrutBetween('front_axle_shaft', [-L.trackHalfW, L.rWheelFront, L.frontAxleZ], [L.trackHalfW, L.rWheelFront, L.frontAxleZ], 0.05 * S, matMast, { parent: chassisPivot });
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const wPivot = mountPivotAtLocal(`wheel_fl${side}_pivot`, chassisPivot, [sgn * L.trackHalfW, L.rWheelFront, L.frontAxleZ], {
            role: 'wheel_roll', axes: ['x'], limitsDeg: { x: [-360, 360] }
        });
        buildVehicleWheel(`wheel_fl${side}`, wPivot, { scale: S, wheelR: L.rWheelFront, tireW: L.tireWFront, side }, { tire: matTire, rim: matRim });
    }

    // Rear Axle (Steering - Small Wheels)
    makeStrutBetween('rear_axle_shaft', [-L.trackHalfW * 0.85, L.rWheelRear, L.rearAxleZ], [L.trackHalfW * 0.85, L.rWheelRear, L.rearAxleZ], 0.04 * S, matMast, { parent: chassisPivot });
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        // Rear steering pivot
        const steerPivot = mountPivotAtLocal(`steer_rl${side}_pivot`, chassisPivot, [sgn * L.trackHalfW * 0.85, L.rWheelRear, L.rearAxleZ], {
            role: 'wheel_steer', axes: ['y'], limitsDeg: { y: [-40, 40] }
        });
        const wPivot = mountPivotAtLocal(`wheel_rl${side}_pivot`, steerPivot, [0, 0, 0], {
            role: 'wheel_roll', axes: ['x'], limitsDeg: { x: [-360, 360] }
        });
        buildVehicleWheel(`wheel_rl${side}`, wPivot, { scale: S, wheelR: L.rWheelRear, tireW: L.tireWRear, side }, { tire: matTire, rim: matRim });
    }

    // Sockets & Colliders
    addSocket('driver_seat', chassisPivot, [0, L.groundClearance + 0.64 * S, cageCenterZ], [0, 0, 0], { accepts: ['character_driver'] });
    addSocket('fork_cargo_load', carriagePivot, [0, prongThick, prongFlatL * 0.5], [0, 0, 0], { accepts: ['pickup'] });

    addAutoCollider(chassisPivot, { name: 'col_fork_body', type: 'box', parentNode: chassisPivot, layer: 'vehicle' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        subArchetype: meta.subArchetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'auto-bottom',
        rigMetrics: {
            wheelRadius: Number(L.rWheelFront.toFixed(4)),
            wheelbase: Number((L.frontAxleZ - L.rearAxleZ).toFixed(4)),
            mastHeight: Number(L.mastHeight.toFixed(4))
        }
    });
}