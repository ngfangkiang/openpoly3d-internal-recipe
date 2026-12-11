// Asset: indoor_cycling_bike | Pack: gym_fitness | OpenPoly3D V1.0 Recipe
export const meta = {
    id: 'indoor_cycling_bike',
    name: 'Indoor Cycling Bike',
    pack: 'gym_fitness',
    archetype: 'ergonomic_furniture',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.65, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['gym_equipment', 'exercise_bike', 'ergonomic_seating'],
    sceneTags: ['gym', 'fitness', 'bike', 'cardio', 'workout', 'ergonomic', 'furniture'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 42, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'stealth_obsidian', options: ['stealth_obsidian', 'neon_pulse', 'chrono_silver'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        seatHeightRatio: { type: 'number', group: 'proportion', default: 0.50, min: 0.0, max: 1.0, step: 0.10 },
        handlebarReachRatio: { type: 'number', group: 'proportion', default: 0.50, min: 0.0, max: 1.0, step: 0.10 },
        hasWaterBottle: { type: 'boolean', group: 'structure', default: true },
        pedalRotation: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 360.0, step: 15.0 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Stealth Obsidian Bike', values: { colorway: 'stealth_obsidian', accentColor: '', seatHeightRatio: 0.50, handlebarReachRatio: 0.50, hasWaterBottle: true, pedalRotation: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Cardio Fit', values: { colorway: 'chrono_silver', accentColor: '', seatHeightRatio: 0.10, handlebarReachRatio: 0.20, hasWaterBottle: false, pedalRotation: 45.0, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Grand Athlete Frame', values: { colorway: 'neon_pulse', accentColor: '', seatHeightRatio: 0.90, handlebarReachRatio: 0.80, hasWaterBottle: true, pedalRotation: 180.0, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Midnight Sprint Studio', values: { colorway: 'stealth_obsidian', accentColor: '#FF3B6B', seatHeightRatio: 0.60, handlebarReachRatio: 0.60, hasWaterBottle: true, pedalRotation: 120.0, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Aerodynamic Racing Setup', values: { colorway: 'chrono_silver', accentColor: '#00E5FF', seatHeightRatio: 0.80, handlebarReachRatio: 0.90, hasWaterBottle: true, pedalRotation: 270.0, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['indoor_treadmill', 'dumbbell_rack_heavy', 'gym_punching_bag', 'recovery_massage_gun'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeStrutBetween,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    // 1. Parameter parsing & initialization
    const colorway = pick(options.colorway, ['stealth_obsidian', 'neon_pulse', 'chrono_silver'], 'stealth_obsidian');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const seatHeightRatio = clamp(options.seatHeightRatio, 0.0, 1.0, 0.50);
    const handlebarReachRatio = clamp(options.handlebarReachRatio, 0.0, 1.0, 0.50);
    const hasWaterBottle = options.hasWaterBottle !== undefined ? Boolean(options.hasWaterBottle) : true;
    const pedalRotation = clamp(options.pedalRotation, 0.0, 360.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, seatHeightRatio, handlebarReachRatio, hasWaterBottle, pedalRotation, nightMode, scale: S });

    // Color palettes definition (60-30-10 Rule)
    const PALETTES = {
        stealth_obsidian: { primary: '#24272C', accent: '#C93B4B', metal: '#4A5260', seat: '#16171A', glow: '#FF3B6B' },
        neon_pulse: { primary: '#1B1E22', accent: '#56A846', metal: '#E2C285', seat: '#2A2E35', glow: '#00E5FF' },
        chrono_silver: { primary: '#B8C4D0', accent: '#2F6FD6', metal: '#3A414A', seat: '#1E2229', glow: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.stealth_obsidian;
    const glowHex = resolveHex(accentColor, pal.glow);

    // 2. Strict Layout dimensions mapping real-world ergonomics
    const L = strictLayout({
        S,
        // Base feet frame
        baseW: 0.52 * S,
        baseL: 1.15 * S,
        baseH: 0.05 * S,
        // Flywheel
        flywheelR: 0.22 * S,
        flywheelW: 0.04 * S,
        flywheelX: 0.0 * S,
        flywheelY: 0.32 * S,
        flywheelZ: 0.36 * S,
        // Seat post (adjustable)
        seatMinY: 0.72 * S,
        seatMaxY: 0.94 * S,
        seatZ: -0.28 * S,
        seatAngleRad: -Math.PI / 8, // tilted slightly backwards
        // Handlebars (adjustable)
        handlebarMinY: 0.82 * S,
        handlebarMaxY: 1.02 * S,
        handlebarZ: 0.34 * S,
        // Bottom Bracket & Pedals
        bbY: 0.25 * S,
        bbZ: -0.06 * S,
        crankLength: 0.16 * S
    });

    // Resolve adjustable heights based on ratios
    const curSeatY = L.seatMinY + (L.seatMaxY - L.seatMinY) * seatHeightRatio;
    // Adjustable handlebar reach & height
    const curHandlebarY = L.handlebarMinY + (L.handlebarMaxY - L.handlebarMinY) * handlebarReachRatio * 0.7;
    const curHandlebarZ = L.handlebarZ + 0.12 * S * handlebarReachRatio;

    // 3. Materials
    const matPrimary = makeMat('mat_bike_primary', 'primary_surface', { color: pal.primary, roughness: 0.44, metalness: 0.06 });
    const matAccent = makeMat('mat_bike_accent', 'secondary_trim', { color: pal.accent, roughness: 0.35, metalness: 0.04 });
    const matMetal = makeMat('mat_bike_metal', 'metal_hardware', { color: pal.metal, roughness: 0.28, metalness: 0.55, hdrMetalness: 0.88 });
    const matSeat = makeMat('mat_bike_seat', 'cloth_accent', { color: pal.seat, roughness: 0.76, metalness: 0.02, microKind: 'leather' });
    const matSlickGrip = makeMat('mat_bike_grip', 'secondary_trim', { color: '#111215', roughness: 0.85, metalness: 0.01, microKind: 'rubber' });
    const matFlywheelMetal = makeMat('mat_bike_flywheel', 'metal_hardware', { color: '#7A828E', roughness: 0.18, metalness: 0.58, hdrMetalness: 0.92 });
    const matGlow = makeMat('mat_bike_glow', 'emissive_core', {
        color: glowHex, roughness: 0.15, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.60 : 0.30,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.30, nightEmissive: glowHex, nightEmissiveIntensity: 1.60, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.stealth_obsidian;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_bike_primary) matByName.mat_bike_primary.color.set(p.primary);
        if (matByName.mat_bike_accent) matByName.mat_bike_accent.color.set(p.accent);
        if (matByName.mat_bike_metal) matByName.mat_bike_metal.color.set(p.metal);
        if (matByName.mat_bike_seat) matByName.mat_bike_seat.color.set(p.seat);
        if (matByName.mat_bike_glow) {
            matByName.mat_bike_glow.color.set(g);
            setDayEmissive(matByName.mat_bike_glow, g, 0.30);
            setNightEmissive(matByName.mat_bike_glow, g, 1.60);
        }
    });

    // 4. Geometry Generation & Hierarchy Assemblies

    // --- BASE STRUCTURE & FEET STABILIZERS ---
    const stabilizerFront = makeMesh('bike_stabilizer_front', makeRoundedBox(L.baseW, L.baseH * 1.2, 0.07 * S, 0.012 * S, 2, 2.5), matPrimary);
    stabilizerFront.position.set(0, L.baseH * 0.6, L.baseL * 0.5);
    const stabilizerRear = makeMesh('bike_stabilizer_rear', makeRoundedBox(L.baseW * 0.9, L.baseH * 1.2, 0.07 * S, 0.012 * S, 2, 2.5), matPrimary);
    stabilizerRear.position.set(0, L.baseH * 0.6, -L.baseL * 0.5);
    animGroup.add(stabilizerFront, stabilizerRear);

    // End caps & leveling feet for stabilizers
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const isF = sz > 0;
            const tag = `${sx > 0 ? 'l' : 'r'}_${isF ? 'f' : 'b'}`;
            const footX = sx * (isF ? L.baseW * 0.44 : L.baseW * 0.38);
            const footZ = sz * L.baseL * 0.5;

            const baseCap = makeMesh(`bike_leveling_cap_${tag}`, makeRoundedBox(0.048 * S, 0.02 * S, 0.076 * S, 0.005 * S, 1, 2.2), matSlickGrip);
            baseCap.position.set(footX, L.baseH * 1.2 + 0.01 * S, footZ);
            const levelFoot = makeMesh(`bike_leveling_pad_${tag}`, makeRoundedBox(0.04 * S, 0.015 * S, 0.04 * S, 0.004 * S, 1, 2.2), matSlickGrip);
            levelFoot.position.set(footX, 0.007 * S, footZ);
            animGroup.add(baseCap, levelFoot);
        }
    }

    // Central Longitudinal Frame Rail (Ground spine connecting front and back stabilizer)
    const spineRail = makeMesh('bike_frame_spine', makeRoundedBox(0.06 * S, 0.04 * S, L.baseL - 0.12 * S, 0.008 * S, 1, 2.5), matPrimary);
    spineRail.position.set(0, L.baseH * 0.5, 0);
    animGroup.add(spineRail);

    // --- MAIN FRAMEWORK V-SHAPE (Triangular Spine) ---
    // Bottom bracket shell housing the crank axis
    const bbShellGeo = makeLatheProfile([[0.032 * S, 0], [0.032 * S, 0.11 * S], [0, 0.11 * S]], 12);
    const bbShell = makeMesh('bike_bottom_bracket_shell', bbShellGeo, matPrimary);
    bbShell.rotation.z = Math.PI / 2;
    bbShell.position.set(-0.055 * S, L.bbY, L.bbZ);
    animGroup.add(bbShell);
    bbShellGeo.dispose();

    // Structural struts connecting stabilizers, BB, flywheels, and seat
    // 1. Rear Stay Frame: Back stabilizer to Bottom Bracket
    makeStrutBetween('bike_frame_stay_rear', [0, L.baseH, -L.baseL * 0.44], [0, L.bbY, L.bbZ], [0.03 * S, 0.035 * S], matPrimary, { parent: animGroup });
    // 2. Main Seat Tube: Bottom Bracket up to Seat Collar
    const collarY = curSeatY - 0.10 * S;
    const collarZ = L.seatZ + (collarY - curSeatY) * Math.tan(L.seatAngleRad);
    makeStrutBetween('bike_frame_seat_tube', [0, L.bbY, L.bbZ], [0, collarY, collarZ], [0.038 * S, 0.04 * S], matPrimary, { parent: animGroup });
    // 3. Diagonal Down Tube: Seat Collar down to Flywheel hub / front frame intersection
    makeStrutBetween('bike_frame_down_tube', [0, collarY, collarZ], [0, L.flywheelY, L.flywheelZ * 0.85], [0.036 * S, 0.032 * S], matPrimary, { parent: animGroup });
    // 4. Front Fork (Holds Flywheel axle)
    makeStrutBetween('bike_frame_fork_l', [L.flywheelW * 0.7, L.flywheelY, L.flywheelZ], [L.flywheelW * 1.5, L.baseH, L.baseL * 0.45], [0.02 * S, 0.025 * S], matPrimary, { parent: animGroup });
    makeStrutBetween('bike_frame_fork_r', [-L.flywheelW * 0.7, L.flywheelY, L.flywheelZ], [-L.flywheelW * 1.5, L.baseH, L.baseL * 0.45], [0.02 * S, 0.025 * S], matPrimary, { parent: animGroup });

    // --- RECESSED FLYWHEEL WITH CHROME RIM ---
    // Outer Wheel Rim
    const flyGeoOuter = makeLatheProfile([[L.flywheelR * 0.94, -L.flywheelW * 0.5], [L.flywheelR, -L.flywheelW * 0.3], [L.flywheelR, L.flywheelW * 0.3], [L.flywheelR * 0.94, L.flywheelW * 0.5]], 16);
    const flywheelRim = makeMesh('bike_flywheel_rim', flyGeoOuter, matFlywheelMetal);
    flywheelRim.rotation.y = Math.PI / 2;
    flywheelRim.position.set(L.flywheelX, L.flywheelY, L.flywheelZ);
    animGroup.add(flywheelRim);
    flyGeoOuter.dispose();

    // Flywheel Inner Hub disc
    const flyGeoInner = makeLatheProfile([[0.04 * S, 0], [L.flywheelR * 0.94, 0], [L.flywheelR * 0.94, 0.005 * S], [0.04 * S, 0.015 * S], [0, 0.015 * S]], 16);
    const flywheelInner = makeMesh('bike_flywheel_inner_disc', flyGeoInner, matPrimary);
    flywheelInner.rotation.y = Math.PI / 2;
    flywheelInner.position.set(L.flywheelX, L.flywheelY, L.flywheelZ);
    animGroup.add(flywheelInner);
    flyGeoInner.dispose();

    // Flywheel accent stripes (LED glowing rings)
    const ringGeo = makeLatheProfile([[L.flywheelR * 0.52, 0.006 * S], [L.flywheelR * 0.56, 0], [L.flywheelR * 0.56, 0.004 * S], [L.flywheelR * 0.52, 0.009 * S]], 14);
    const ringL = makeMesh('bike_glow_ring_l', ringGeo, matGlow);
    ringL.rotation.y = Math.PI / 2;
    ringL.position.set(L.flywheelX + 0.012 * S, L.flywheelY, L.flywheelZ);
    const ringR = makeMesh('bike_glow_ring_r', ringGeo, matGlow);
    ringR.rotation.y = -Math.PI / 2;
    ringR.position.set(L.flywheelX - 0.012 * S, L.flywheelY, L.flywheelZ);
    animGroup.add(ringL, ringR);
    ringGeo.dispose();

    // Hub center caps
    const flyHubGeo = makeLatheProfile([[0, 0], [0.038 * S, 0], [0.045 * S, 0.015 * S], [0, 0.015 * S]], 12);
    const hubL = makeMesh('bike_flywheel_hub_l', flyHubGeo, matMetal);
    hubL.rotation.y = Math.PI / 2;
    hubL.position.set(L.flywheelX + L.flywheelW * 0.6, L.flywheelY, L.flywheelZ);
    const hubR = makeMesh('bike_flywheel_hub_r', flyHubGeo, matMetal);
    hubR.rotation.y = -Math.PI / 2;
    hubR.position.set(L.flywheelX - L.flywheelW * 0.6, L.flywheelY, L.flywheelZ);
    animGroup.add(hubL, hubR);
    flyHubGeo.dispose();

    // Sweat guard & shroud surrounding top of the flywheel
    const shroudGeo = makeRoundedBox(0.07 * S, 0.12 * S, L.flywheelR * 1.5, 0.015 * S, 2, 2.4);
    const flywheelShroud = makeMesh('bike_flywheel_sweat_shroud', shroudGeo, matPrimary);
    flywheelShroud.rotation.x = -Math.PI / 10;
    flywheelShroud.position.set(0, L.flywheelY + L.flywheelR * 0.52, L.flywheelZ - 0.02 * S);
    animGroup.add(flywheelShroud);

    // Resistance knob mounted above flywheel shroud
    const knobPost = makeMesh('bike_resistance_post', makeRoundedBox(0.02 * S, 0.08 * S, 0.02 * S, 0.003 * S, 1, 2.0), matMetal);
    knobPost.position.set(0, L.flywheelY + L.flywheelR * 1.05, L.flywheelZ - 0.12 * S);
    knobPost.rotation.x = -Math.PI / 6;
    const knobGeo = makeLatheProfile([[0.016 * S, 0], [0.024 * S, 0.012 * S], [0.024 * S, 0.024 * S], [0.012 * S, 0.03 * S], [0, 0.03 * S]], 10);
    const knob = makeMesh('bike_resistance_knob', knobGeo, matAccent);
    knob.position.set(0, L.flywheelY + L.flywheelR * 1.08, L.flywheelZ - 0.14 * S);
    knob.rotation.x = -Math.PI / 6;
    animGroup.add(knobPost, knob);
    knobGeo.dispose();

    // --- SEAT POST & ANATOMICAL RACING SADDLE ---
    // Adjustable inner seat post
    const seatPost = makeMesh('bike_seat_post_adjustable', makeRoundedBox(0.042 * S, 0.28 * S, 0.032 * S, 0.006 * S, 1, 2.2), matMetal);
    seatPost.rotation.x = L.seatAngleRad;
    seatPost.position.set(0, curSeatY - 0.12 * S, L.seatZ + (curSeatY - 0.12 * S - curSeatY) * Math.tan(L.seatAngleRad));
    animGroup.add(seatPost);

    // Anatomical racing saddle (sculpted using multiple beveled sheets)
    const saddleGroup = makeGroup('bike_saddle_assembly');
    saddleGroup.position.set(0, curSeatY, L.seatZ + (curSeatY - curSeatY) * Math.tan(L.seatAngleRad));

    const seatBase = makeMesh('bike_saddle_base', makeRoundedBox(0.18 * S, 0.03 * S, 0.26 * S, 0.012 * S, 2, 2.4), matSeat);
    seatBase.position.set(0, 0, 0);
    const seatNose = makeMesh('bike_saddle_nose', makeRoundedBox(0.06 * S, 0.028 * S, 0.18 * S, 0.008 * S, 1, 2.2), matSeat);
    seatNose.position.set(0, 0.005 * S, 0.10 * S);
    const seatBackTrim = makeMesh('bike_saddle_back_trim', makeRoundedBox(0.19 * S, 0.02 * S, 0.06 * S, 0.005 * S, 1, 2.2), matAccent);
    seatBackTrim.position.set(0, -0.01 * S, -0.11 * S);

    saddleGroup.add(seatBase, seatNose, seatBackTrim);
    animGroup.add(saddleGroup);

    // --- ADJUSTABLE HANDLEBARS & TELEMETRY CONSOLE ---
    // Steer tube / front post
    const handlebarPost = makeMesh('bike_handlebar_post', makeRoundedBox(0.046 * S, 0.32 * S, 0.034 * S, 0.006 * S, 1, 2.2), matMetal);
    handlebarPost.rotation.x = Math.PI / 12; // forward tilt
    handlebarPost.position.set(0, curHandlebarY - 0.12 * S, curHandlebarZ - (curHandlebarY - 0.12 * S - curHandlebarY) * Math.tan(Math.PI / 12));
    animGroup.add(handlebarPost);

    // Multi-grip Aerodynamic Handlebar (constructed with makeStrutBetween and rounded sweeps)
    const handleGroup = makeGroup('bike_handlebar_assembly');
    handleGroup.position.set(0, curHandlebarY, curHandlebarZ);
    handleGroup.rotation.x = Math.PI / 12;

    // Cross beam handlebar frame
    const crossBeam = makeMesh('bike_handlebar_cross', makeRoundedBox(0.38 * S, 0.026 * S, 0.026 * S, 0.006 * S, 1, 2.2), matSlickGrip);
    crossBeam.position.set(0, 0, 0);
    handleGroup.add(crossBeam);

    // Left and right loop horns for aero racing postures
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const lx = sx * 0.16 * S;
        // Bullhorn loops running forward
        makeStrutBetween(`bike_handle_horn_${tag}_1`, [lx, 0, 0], [lx, 0.06 * S, 0.15 * S], 0.014 * S, matSlickGrip, { parent: handleGroup });
        // Connecting loop tips
        makeStrutBetween(`bike_handle_horn_${tag}_2`, [lx, 0.06 * S, 0.15 * S], [lx - sx * 0.06 * S, 0.08 * S, 0.18 * S], 0.012 * S, matSlickGrip, { parent: handleGroup });
    }

    // Telemetry Console / Tablet Screen mounted center-front
    const consoleMount = makeMesh('bike_console_mount', makeRoundedBox(0.06 * S, 0.08 * S, 0.02 * S, 0.005 * S, 1, 2.0), matMetal);
    consoleMount.position.set(0, 0.04 * S, 0.03 * S);
    const consoleHousing = makeMesh('bike_console_housing', makeRoundedBox(0.18 * S, 0.13 * S, 0.016 * S, 0.006 * S, 2, 2.3), matPrimary);
    consoleHousing.position.set(0, 0.10 * S, 0.05 * S);
    consoleHousing.rotation.x = -Math.PI / 8; // Tilted towards rider face

    // Screen emissive telemetry face
    const consoleScreen = makeMesh('bike_console_screen', makeRoundedBox(0.165 * S, 0.115 * S, 0.004 * S, 0.002 * S, 1, 2.1), matGlow, false);
    consoleScreen.position.set(0, 0.10 * S, 0.062 * S);
    consoleScreen.rotation.x = -Math.PI / 8;

    handleGroup.add(consoleMount, consoleHousing, consoleScreen);
    animGroup.add(handleGroup);

    // Optional structure: Water Bottle & Cage on Down Tube
    if (hasWaterBottle) {
        const cageGroup = makeGroup('bike_water_bottle_cage');
        cageGroup.position.set(0, L.flywheelY + 0.18 * S, L.flywheelZ * 0.3);
        cageGroup.rotation.x = -Math.PI / 3;

        const cage = makeMesh('bike_bottle_cage', makeRecessedPanel(0.062 * S, 0.12 * S, 0.062 * S, 0.004 * S, 0.055 * S, 0.002 * S, { upAxis: '+y' }), matAccent);
        const bottle = makeMesh('bike_bottle_plastic', makeRoundedBox(0.055 * S, 0.16 * S, 0.055 * S, 0.015 * S, 1, 2.2), matMetal);
        bottle.position.set(0, 0.03 * S, 0);

        cageGroup.add(cage, bottle);
        animGroup.add(cageGroup);
    }

    // --- ROTARY DRIVE-TRAIN SYSTEM (Pedals & Cranks) ---
    // Create Rotary pivot joint registered as 'rotary_mechanism'
    const drivePivot = markNamedPart(mountPivotAtLocal('pedal_drive_pivot', animGroup, [0, L.bbY, L.bbZ], {
        role: 'crank_drive', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [0, 360] }
    }));
    // Apply initial rotary angle preview into crank offset
    const driveOff = makeOffsetGroup(drivePivot, 'pedal_drive_offset', { rot: [pedalRotation * Math.PI / 180, 0, 0] });

    // Center spindle
    const bbSpindleGeo = makeLatheProfile([[0.012 * S, 0], [0.012 * S, 0.16 * S], [0, 0.16 * S]], 10);
    const bbSpindle = makeMesh('bike_bottom_bracket_spindle', bbSpindleGeo, matMetal);
    bbSpindle.rotation.z = Math.PI / 2;
    bbSpindle.position.set(-0.08 * S, 0, 0);
    driveOff.add(bbSpindle);
    bbSpindleGeo.dispose();

    // Left Crank Arm & Left Pedal
    const crankArmL = makeMesh('bike_crank_arm_l', makeRoundedBox(0.024 * S, L.crankLength + 0.02 * S, 0.014 * S, 0.004 * S, 1, 2.1), matMetal);
    crankArmL.position.set(0.07 * S, L.crankLength * 0.44, 0);
    const pedalSpindleL = makeMesh('bike_pedal_spindle_l', makeRoundedBox(0.012 * S, 0.012 * S, 0.04 * S, 0.002 * S, 1, 2.0), matMetal);
    pedalSpindleL.position.set(0.085 * S, L.crankLength * 0.88, 0);
    const pedalBlockL = makeMesh('bike_pedal_block_l', makeRoundedBox(0.08 * S, 0.02 * S, 0.07 * S, 0.005 * S, 1, 2.2), matSlickGrip);
    pedalBlockL.position.set(0.125 * S, L.crankLength * 0.88, 0);
    driveOff.add(crankArmL, pedalSpindleL, pedalBlockL);

    // Right Crank Arm & Right Pedal (Opposite 180 degrees phase angle)
    const crankArmR = makeMesh('bike_crank_arm_r', makeRoundedBox(0.024 * S, L.crankLength + 0.02 * S, 0.014 * S, 0.004 * S, 1, 2.1), matMetal);
    crankArmR.rotation.x = Math.PI; // Phase shift 180 degrees
    crankArmR.position.set(-0.07 * S, -L.crankLength * 0.44, 0);
    const pedalSpindleR = makeMesh('bike_pedal_spindle_r', makeRoundedBox(0.012 * S, 0.012 * S, 0.04 * S, 0.002 * S, 1, 2.0), matMetal);
    pedalSpindleR.rotation.x = Math.PI;
    pedalSpindleR.position.set(-0.085 * S, -L.crankLength * 0.88, 0);
    const pedalBlockR = makeMesh('bike_pedal_block_r', makeRoundedBox(0.08 * S, 0.02 * S, 0.07 * S, 0.005 * S, 1, 2.2), matSlickGrip);
    pedalBlockR.rotation.x = Math.PI;
    pedalBlockR.position.set(-0.125 * S, -L.crankLength * 0.88, 0);
    driveOff.add(crankArmR, pedalSpindleR, pedalBlockR);

    // 5. Sockets & Colliders
    addSocket('seat_point', animGroup, [0, curSeatY + 0.02 * S, L.seatZ], [0, 0, 0], { accepts: ['prop_small', 'character'] });
    addSocket('handlebar_center', handleGroup, [0, 0.12 * S, 0.05 * S], [0, 0, 0], { accepts: ['pickup'] });
    addAutoCollider(animGroup, { name: 'col_bike_main', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}