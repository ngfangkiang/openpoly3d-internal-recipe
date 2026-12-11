// Asset: hydraulic_floor_jack | Pack: factory_pack | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16C_precision_machinery | Rig: rotary_mechanism
// Low-profile 3-ton hydraulic floor jack with telescoping ram, self-leveling saddle, release valve rotor, and articulated pump handle.

export const meta = {
    id: 'hydraulic_floor_jack',
    name: 'Hydraulic Floor Jack',
    pack: 'factory_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.72, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'hydraulic_lift', 'pipe_ports'],
    sceneTags: ['hydraulic', 'floor_jack', 'garage', 'workshop', 'factory', 'machinery', 'industrial', 'tool'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'racing_red', options: ['racing_red', 'hazard_yellow', 'shop_blue', 'titanium_pro'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        liftAmount: { type: 'number', group: 'state', default: 0.35, min: 0.0, max: 1.0, step: 0.05 },
        hasPartsTray: { type: 'boolean', group: 'structure', default: true },
        hasHandleSleeve: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: '3-Ton Racing Red Jack',
            values: { colorway: 'racing_red', accentColor: '', liftAmount: 0.35, hasPartsTray: true, hasHandleSleeve: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Low-Profile Jack',
            values: { colorway: 'shop_blue', accentColor: '', liftAmount: 0.0, hasPartsTray: false, hasHandleSleeve: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Heavy Full-Lift Yellow Jack',
            values: { colorway: 'hazard_yellow', accentColor: '', liftAmount: 0.85, hasPartsTray: true, hasHandleSleeve: true, nightMode: false, scale: 1.2 }
        },
        night_or_state: {
            label: 'Night Pit-Crew Work Light',
            values: { colorway: 'titanium_pro', accentColor: '#00E5FF', liftAmount: 0.65, hasPartsTray: true, hasHandleSleeve: true, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Stripped Track-Day Jack',
            values: { colorway: 'hazard_yellow', accentColor: '#FF9E2C', liftAmount: 0.50, hasPartsTray: false, hasHandleSleeve: true, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['heavy_jack_stand_pair', 'pneumatic_impact_wrench_cart', 'hydraulic_shop_press', 'rolling_mechanic_tool_chest'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeOffsetGroup, mountPivotAtLocal, makeStrutBetween,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile,
        buildTelescopingPiston, makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['racing_red', 'hazard_yellow', 'shop_blue', 'titanium_pro'], 'racing_red');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const liftAmount = clamp(options.liftAmount, 0.0, 1.0, 0.35);
    const hasPartsTray = options.hasPartsTray !== undefined ? Boolean(options.hasPartsTray) : true;
    const hasHandleSleeve = options.hasHandleSleeve !== undefined ? Boolean(options.hasHandleSleeve) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, liftAmount, hasPartsTray, hasHandleSleeve, nightMode, scale: S });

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
        racing_red: { body: '#C93B4B', dark: '#2F353F', chrome: '#C4D0DC', brass: '#D4A24C', rubber: '#22262C', glow: '#FF9E2C' },
        hazard_yellow: { body: '#E0A82E', dark: '#2C313A', chrome: '#C0CCD8', brass: '#D4A24C', rubber: '#20242A', glow: '#00E5FF' },
        shop_blue: { body: '#2F6FD6', dark: '#303742', chrome: '#C6D2DE', brass: '#D4A24C', rubber: '#22262C', glow: '#FF9E2C' },
        titanium_pro: { body: '#525B68', dark: '#262B33', chrome: '#D0DCE8', brass: '#D4A24C', rubber: '#1F2329', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.racing_red;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        smoothness: roleProfile.smoothness || 2.45,
        plateHalfX: 0.158 * S,
        plateThick: 0.030 * S,
        zFront: 0.44 * S,
        zRear: -0.44 * S,
        zFrontAxle: 0.33 * S,
        zRearCaster: -0.34 * S,
        rFrontWheel: 0.068 * S,
        frontWheelW: 0.056 * S,
        rRearWheel: 0.046 * S,
        rearWheelW: 0.036 * S,
        casterOffsetX: 0.195 * S,
        trunnionY: 0.172 * S,
        trunnionZ: -0.14 * S,
        armLen: 0.47 * S,
        rSaddle: 0.088 * S,
        saddleThick: 0.034 * S,
        rValve: 0.056 * S,
        valveY: 0.256 * S,
        valveZ: -0.29 * S,
        handlePivotY: 0.158 * S,
        handlePivotZ: -0.38 * S,
        handleLen: 0.92 * S,
        rHandle: 0.022 * S,
        liftAngleRad: -liftAmount * (42 * Math.PI / 180),
        handleTiltRad: -(22 + liftAmount * 14) * (Math.PI / 180)
    });

    const matBody = makeMat('mat_jack_body', 'primary_surface', {
        color: pal.body, roughness: 0.36, metalness: 0.40, hdrMetalness: 0.72,
        clearcoat: 0.32, clearcoatRoughness: 0.26, microKind: 'panel_lines'
    });
    const matDark = makeMat('mat_jack_dark', 'secondary_trim', {
        color: pal.dark, roughness: 0.48, metalness: 0.46, hdrMetalness: 0.78, microKind: 'metal'
    });
    const matChrome = makeMat('mat_jack_chrome', 'metal_hardware', {
        color: pal.chrome, roughness: 0.18, metalness: 0.58, hdrMetalness: 0.92
    });
    const matWheel = makeMat('mat_jack_wheel', 'metal_hardware', {
        color: pal.dark, roughness: 0.30, metalness: 0.54, hdrMetalness: 0.86, aoAxis: 'radial_x'
    });
    const matBrass = makeMat('mat_jack_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, aoAxis: 'radial_y'
    });
    const matRubber = makeMat('mat_jack_rubber', 'secondary_trim', {
        color: pal.rubber, roughness: 0.88, metalness: 0.02, microKind: 'rubber'
    });
    const matGlow = makeMat('mat_jack_beacon', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.25,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.racing_red;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_jack_body) matByName.mat_jack_body.color.set(p.body);
        if (matByName.mat_jack_dark) matByName.mat_jack_dark.color.set(p.dark);
        if (matByName.mat_jack_chrome) matByName.mat_jack_chrome.color.set(p.chrome);
        if (matByName.mat_jack_beacon) {
            matByName.mat_jack_beacon.color.set(g);
            setDayEmissive(matByName.mat_jack_beacon, g, 0.25);
            setNightEmissive(matByName.mat_jack_beacon, g, 1.55);
        }
    });

    // 1. Primary Chassis: Twin Contoured Low-Profile Steel Side Plates
    const sideProfile = [
        [L.zRear, 0.112 * S],
        [-0.24 * S, 0.112 * S],
        [-0.18 * S, 0.046 * S],
        [L.zFront - 0.04 * S, 0.046 * S],
        [L.zFront, 0.072 * S],
        [L.zFront, 0.128 * S],
        [0.18 * S, 0.148 * S],
        [0.02 * S, 0.205 * S],
        [-0.18 * S, 0.215 * S],
        [-0.25 * S, 0.238 * S],
        [L.zRear + 0.02 * S, 0.238 * S],
        [L.zRear, 0.210 * S]
    ];
    const sidePlateGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(sideProfile, L.plateThick, 0.008 * S, {
        axis: 'x', cornerRadius: 0.014 * S, cornerSegments: 2, bevelSegments: 2
    }));
    const sidePlates = [];
    for (const sgn of [-1, 1]) {
        const plate = markNamedPart(makeMesh(`jack_side_plate_${sgn > 0 ? 'l' : 'r'}`, sidePlateGeo, matBody));
        plate.position.set(sgn * L.plateHalfX, 0, 0);
        animGroup.add(plate);
        sidePlates.push(plate);

        const rail = makeMesh(`jack_top_flange_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.044 * S, 0.018 * S, 0.34 * S, 0.006 * S, 2, L.smoothness), matDark);
        rail.position.set(sgn * (L.plateHalfX + 0.004 * S), 0.236 * S, -0.26 * S);
        animGroup.add(rail);
    }
    sidePlateGeo.dispose();

    // Side Capacity Nameplate Decals
    const matPlateDecal = makeCanvasDecal('mat_jack_nameplate', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1B1F26';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = '#E0A82E';
        for (let i = -2; i < 10; i++) {
            ctx2d.beginPath();
            ctx2d.moveTo(i * 48, 0);
            ctx2d.lineTo(i * 48 + 22, 0);
            ctx2d.lineTo(i * 48 - 10, 26);
            ctx2d.lineTo(i * 48 - 32, 26);
            ctx2d.closePath();
            ctx2d.fill();
        }
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 4;
        ctx2d.strokeRect(8, 30, w - 16, h - 38);
        ctx2d.fillStyle = '#FFFFFF';
        ctx2d.font = 'bold 42px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('3 TON PRO', w * 0.5, h * 0.56, w - 32);
        ctx2d.fillStyle = '#E0A82E';
        ctx2d.font = 'bold 20px sans-serif';
        ctx2d.fillText('LOW-PROFILE HYDRAULIC', w * 0.5, h * 0.82, w - 32);
    }, { width: 256, height: 128, roughness: 0.42, metalness: 0.15 });
    mountSurfaceDecal('jack_label_l', sidePlates[1], matPlateDecal, [0.22 * S, 0.088 * S], {
        face: '+x', offsetUV: [0.06 * S, -0.015 * S], surfaceOffset: 0.0045 * S, parent: animGroup
    });
    mountSurfaceDecal('jack_label_r', sidePlates[0], matPlateDecal, [0.22 * S, 0.088 * S], {
        face: '-x', offsetUV: [-0.06 * S, -0.015 * S], surfaceOffset: 0.0045 * S, parent: animGroup
    });

    // 2. Structural Cross-Members & Rear Hydraulic Manifold Block
    const bellyPan = markNamedPart(makeMesh('jack_belly_pan', makeRoundedBox(L.plateHalfX * 2 - 0.014 * S, 0.026 * S, 0.34 * S, 0.007 * S, 2, L.smoothness), matDark));
    bellyPan.position.set(0, 0.062 * S, 0.06 * S);
    animGroup.add(bellyPan);

    const frontTie = makeMesh('jack_front_tie_bar', makeLatheProfile([
        [0, -L.plateHalfX - 0.01 * S], [0.020 * S, -L.plateHalfX - 0.01 * S],
        [0.020 * S, L.plateHalfX + 0.01 * S], [0, L.plateHalfX + 0.01 * S]
    ], 12), matChrome);
    frontTie.rotation.z = Math.PI * 0.5;
    frontTie.position.set(0, 0.105 * S, L.zFront - 0.035 * S);
    animGroup.add(frontTie);

    const pumpBlock = markNamedPart(makeMesh('jack_hydraulic_manifold', bakeConvexEdgeHighlight(makeRoundedBox(L.plateHalfX * 1.88, 0.118 * S, 0.175 * S, 0.016 * S, 2, L.smoothness)), matDark));
    pumpBlock.position.set(0, 0.152 * S, -0.29 * S);
    animGroup.add(pumpBlock);

    const rearCarryBar = makeMesh('jack_rear_carry_bar', makeLatheProfile([
        [0, -L.plateHalfX - 0.015 * S], [0.016 * S, -L.plateHalfX - 0.015 * S],
        [0.016 * S, L.plateHalfX + 0.015 * S], [0, L.plateHalfX + 0.015 * S]
    ], 12), matChrome);
    rearCarryBar.rotation.z = Math.PI * 0.5;
    rearCarryBar.position.set(0, 0.205 * S, L.zRear + 0.032 * S);
    animGroup.add(rearCarryBar);

    // Hydraulic Quick-Connect Port Flanges (port_a / port_b)
    const portFlangeGeo = makeLatheProfile([
        [0, 0], [0.030 * S, 0], [0.030 * S, 0.016 * S],
        [0.022 * S, 0.016 * S], [0.022 * S, 0.038 * S], [0, 0.038 * S]
    ], 12);
    for (const sgn of [-1, 1]) {
        const portMesh = makeMesh(`jack_hydraulic_port_${sgn > 0 ? 'l' : 'r'}`, portFlangeGeo, matBrass);
        portMesh.rotation.z = -sgn * Math.PI * 0.5;
        portMesh.position.set(sgn * (L.plateHalfX + 0.012 * S), 0.165 * S, -0.29 * S);
        animGroup.add(portMesh);
    }
    portFlangeGeo.dispose();

    // 3. Front Heavy Steel Roller Wheels + Through-Axle
    const frontAxleHalf = L.plateHalfX + L.plateThick * 0.5 + L.frontWheelW + 0.022 * S;
    const frontAxle = makeMesh('jack_front_axle', makeLatheProfile([
        [0, -frontAxleHalf], [0.018 * S, -frontAxleHalf],
        [0.018 * S, frontAxleHalf], [0, frontAxleHalf]
    ], 12), matChrome);
    frontAxle.rotation.z = Math.PI * 0.5;
    frontAxle.position.set(0, L.rFrontWheel, L.zFrontAxle);
    animGroup.add(frontAxle);

    const fwHalf = L.frontWheelW * 0.5;
    const frontWheelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -fwHalf], [L.rFrontWheel * 0.86, -fwHalf], [L.rFrontWheel, -fwHalf + 0.008 * S],
        [L.rFrontWheel, fwHalf - 0.008 * S], [L.rFrontWheel * 0.86, fwHalf], [0, fwHalf]
    ], 18));
    frontWheelGeo.rotateZ(Math.PI * 0.5);
    const hubCapGeo = makeLatheProfile([[0, 0], [0.028 * S, 0], [0.024 * S, 0.014 * S], [0, 0.014 * S]], 10);
    for (const sgn of [-1, 1]) {
        const wx = sgn * (L.plateHalfX + L.plateThick * 0.5 + fwHalf + 0.008 * S);
        const wheel = markNamedPart(makeMesh(`jack_front_wheel_${sgn > 0 ? 'l' : 'r'}`, frontWheelGeo, matWheel));
        wheel.position.set(wx, L.rFrontWheel, L.zFrontAxle);
        animGroup.add(wheel);

        const cap = makeMesh(`jack_front_hubcap_${sgn > 0 ? 'l' : 'r'}`, hubCapGeo, matChrome);
        cap.rotation.z = -sgn * Math.PI * 0.5;
        cap.position.set(wx + sgn * (fwHalf - 0.002 * S), L.rFrontWheel, L.zFrontAxle);
        animGroup.add(cap);
    }
    frontWheelGeo.dispose();
    hubCapGeo.dispose();

    // 4. Rear Swivel Caster Assemblies (Outrigger + Swivel Collar + U-Yoke + Wheel)
    const rwHalf = L.rearWheelW * 0.5;
    const rearWheelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -rwHalf], [L.rRearWheel * 0.84, -rwHalf], [L.rRearWheel, -rwHalf + 0.006 * S],
        [L.rRearWheel, rwHalf - 0.006 * S], [L.rRearWheel * 0.84, rwHalf], [0, rwHalf]
    ], 16));
    rearWheelGeo.rotateZ(Math.PI * 0.5);
    const swivelCollarGeo = makeLatheProfile([
        [0, 0], [0.032 * S, 0], [0.032 * S, 0.022 * S], [0.024 * S, 0.030 * S], [0, 0.030 * S]
    ], 12);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const outrigger = makeMesh(`jack_caster_bracket_${tag}`, makeRoundedBox(0.088 * S, 0.024 * S, 0.095 * S, 0.006 * S, 2, L.smoothness), matBody);
        outrigger.position.set(sgn * (L.casterOffsetX - 0.015 * S), 0.122 * S, L.zRearCaster);
        animGroup.add(outrigger);

        const collar = makeMesh(`jack_caster_collar_${tag}`, swivelCollarGeo, matChrome);
        collar.position.set(sgn * L.casterOffsetX, 0.092 * S, L.zRearCaster);
        animGroup.add(collar);

        for (const fs of [-1, 1]) {
            const forkArm = makeMesh(`jack_caster_fork_${tag}_${fs > 0 ? 'o' : 'i'}`, makeRoundedBox(0.012 * S, 0.064 * S, 0.034 * S, 0.004 * S, 1, L.smoothness), matDark);
            forkArm.position.set(sgn * L.casterOffsetX + fs * (rwHalf + 0.009 * S), 0.066 * S, L.zRearCaster);
            animGroup.add(forkArm);
        }

        const rw = markNamedPart(makeMesh(`jack_rear_caster_${tag}`, rearWheelGeo, matWheel));
        rw.position.set(sgn * L.casterOffsetX, L.rRearWheel, L.zRearCaster);
        animGroup.add(rw);

        const rBolt = makeMesh(`jack_caster_axle_${tag}`, makeLatheProfile([
            [0, -(rwHalf + 0.018 * S)], [0.011 * S, -(rwHalf + 0.018 * S)],
            [0.011 * S, rwHalf + 0.018 * S], [0, rwHalf + 0.018 * S]
        ], 10), matChrome);
        rBolt.rotation.z = Math.PI * 0.5;
        rBolt.position.set(sgn * L.casterOffsetX, L.rRearWheel, L.zRearCaster);
        animGroup.add(rBolt);
    }
    rearWheelGeo.dispose();
    swivelCollarGeo.dispose();

    // 5. Release Valve Rotor (Mandatory rotary_mechanism rotor_pivot)
    const valveStem = makeMesh('jack_valve_stem', makeLatheProfile([
        [0, 0], [0.022 * S, 0], [0.018 * S, 0.052 * S], [0, 0.052 * S]
    ], 10), matChrome);
    valveStem.position.set(0, 0.205 * S, L.valveZ);
    animGroup.add(valveStem);

    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, L.valveY, L.valveZ], {
        role: 'valve_wheel', order: 'XYZ', axes: ['y'], limitsDeg: { y: [-360, 360] }
    }));
    const valveRimGeo = new THREE.TorusGeometry(L.rValve, 0.011 * S, 8, 18);
    valveRimGeo.rotateX(Math.PI * 0.5);
    rotorPivot.add(markNamedPart(makeMesh('jack_valve_wheel_rim', valveRimGeo, matBrass)));
    valveRimGeo.dispose();

    const valveSpokeGeo = makeRoundedBox(L.rValve * 1.9, 0.012 * S, 0.014 * S, 0.004 * S, 1, L.smoothness);
    for (let i = 0; i < 3; i++) {
        const sp = makeMesh(`jack_valve_spoke_${i + 1}`, valveSpokeGeo, matDark);
        sp.rotation.y = (i * Math.PI) / 3;
        rotorPivot.add(sp);
    }
    valveSpokeGeo.dispose();
    const valveCap = makeMesh('jack_valve_cap', makeLatheProfile([
        [0, -0.010 * S], [0.020 * S, -0.010 * S], [0.016 * S, 0.014 * S], [0, 0.014 * S]
    ], 10), matBrass);
    rotorPivot.add(valveCap);

    // 6. Articulated Lifting Boom Arm (lift_arm_pivot -> lift_arm_offset)
    const trunnionShaft = makeMesh('jack_arm_trunnion_shaft', makeLatheProfile([
        [0, -(L.plateHalfX + 0.024 * S)], [0.020 * S, -(L.plateHalfX + 0.024 * S)],
        [0.020 * S, L.plateHalfX + 0.024 * S], [0, L.plateHalfX + 0.024 * S]
    ], 12), matChrome);
    trunnionShaft.rotation.z = Math.PI * 0.5;
    trunnionShaft.position.set(0, L.trunnionY, L.trunnionZ);
    animGroup.add(trunnionShaft);

    const liftArmPivot = markNamedPart(mountPivotAtLocal('lift_arm_pivot', animGroup, [0, L.trunnionY, L.trunnionZ], {
        role: 'hinge_arm', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-48, 0] }, defaultOpenRatio: liftAmount
    }));
    const liftArmOffset = makeOffsetGroup(liftArmPivot, 'lift_arm_offset', { rot: [L.liftAngleRad, 0, 0] });

    const armCheekProfile = [
        [-0.048 * S, -0.042 * S],
        [0.14 * S, -0.056 * S],
        [L.armLen + 0.028 * S, -0.026 * S],
        [L.armLen + 0.032 * S, 0.026 * S],
        [0.14 * S, 0.044 * S],
        [-0.048 * S, 0.042 * S]
    ];
    const armCheekGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(armCheekProfile, 0.024 * S, 0.006 * S, {
        axis: 'x', cornerRadius: 0.012 * S, cornerSegments: 2, bevelSegments: 2
    }));
    for (const sgn of [-1, 1]) {
        const cheek = markNamedPart(makeMesh(`jack_lift_arm_${sgn > 0 ? 'l' : 'r'}`, armCheekGeo, matBody));
        cheek.position.set(sgn * 0.082 * S, 0, 0);
        liftArmOffset.add(cheek);

        makeStrutBetween(`jack_stabilizer_link_${sgn > 0 ? 'l' : 'r'}`,
            [sgn * 0.112 * S, -0.038 * S, 0.01 * S],
            [sgn * 0.112 * S, -0.018 * S, L.armLen - 0.01 * S],
            0.011 * S, matDark, { embed: 0.012 * S, radialSeg: 8, parent: liftArmOffset }
        );
    }
    armCheekGeo.dispose();

    const armSpine = makeMesh('jack_arm_spine_plate', bakeConvexEdgeHighlight(makeRoundedBox(0.148 * S, 0.024 * S, L.armLen * 0.72, 0.006 * S, 2, L.smoothness)), matDark);
    armSpine.position.set(0, 0.022 * S, L.armLen * 0.44);
    liftArmOffset.add(armSpine);

    const armClevisPin = makeMesh('jack_arm_clevis_pin', makeLatheProfile([
        [0, -0.105 * S], [0.016 * S, -0.105 * S], [0.016 * S, 0.105 * S], [0, 0.105 * S]
    ], 10), matChrome);
    armClevisPin.rotation.z = Math.PI * 0.5;
    armClevisPin.position.set(0, -0.046 * S, 0.11 * S);
    liftArmOffset.add(armClevisPin);

    // 7. Self-Leveling Lifting Saddle (saddle_pivot -> saddle_offset)
    const saddlePivot = markNamedPart(mountPivotAtLocal('saddle_pivot', liftArmOffset, [0, 0.016 * S, L.armLen], {
        role: 'leveling_saddle', order: 'XYZ', axes: ['x'], limitsDeg: { x: [0, 48] }
    }));
    const saddleOffset = makeOffsetGroup(saddlePivot, 'saddle_offset', { rot: [-L.liftAngleRad, 0, 0] });

    const saddlePin = makeMesh('jack_saddle_pin', makeLatheProfile([
        [0, -0.115 * S], [0.015 * S, -0.115 * S], [0.015 * S, 0.115 * S], [0, 0.115 * S]
    ], 10), matChrome);
    saddlePin.rotation.z = Math.PI * 0.5;
    saddleOffset.add(saddlePin);

    const saddleCup = markNamedPart(makeMesh('jack_saddle_cup', bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.018 * S], [0.036 * S, -0.018 * S], [0.038 * S, 0.014 * S],
        [L.rSaddle, 0.022 * S], [L.rSaddle, 0.022 * S + L.saddleThick],
        [L.rSaddle * 0.82, 0.022 * S + L.saddleThick], [0, 0.022 * S + L.saddleThick]
    ], 18)), matDark));
    saddleOffset.add(saddleCup);

    const lugGeo = makeRoundedBox(0.028 * S, 0.024 * S, 0.018 * S, 0.005 * S, 1, L.smoothness);
    for (let i = 0; i < 4; i++) {
        const ang = (i * Math.PI) * 0.5 + Math.PI * 0.25;
        const lug = makeMesh(`jack_saddle_lug_${i + 1}`, lugGeo, matDark);
        lug.position.set(Math.cos(ang) * (L.rSaddle * 0.84), 0.028 * S + L.saddleThick, Math.sin(ang) * (L.rSaddle * 0.84));
        lug.rotation.y = -ang;
        saddleOffset.add(lug);
    }
    lugGeo.dispose();

    const rubberPad = markNamedPart(makeMesh('jack_saddle_rubber_pad', makeLatheProfile([
        [0, 0.018 * S + L.saddleThick], [L.rSaddle * 0.82, 0.018 * S + L.saddleThick],
        [L.rSaddle * 0.78, 0.042 * S + L.saddleThick], [0, 0.042 * S + L.saddleThick]
    ], 16), matRubber));
    saddleOffset.add(rubberPad);

    // 8. Coupled Telescoping Hydraulic Ram (look_at_pair across chassis -> liftArmOffset)
    buildTelescopingPiston(
        'hydraulic_ram',
        animGroup,
        [0, 0.112 * S, -0.285 * S],
        liftArmOffset,
        [0, -0.046 * S, 0.11 * S],
        [0.038 * S, 0.021 * S],
        { cylinder: matBody, rod: matChrome },
        { embed: 0.014 * S, maxStrokeRatio: 1.65 }
    );

    // 9. Rear Articulated Pump Handle (lever_pivot -> lever_offset)
    const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [0, L.handlePivotY, L.handlePivotZ], {
        role: 'pump_lever', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-45, 25] }
    }));
    const leverOffset = makeOffsetGroup(leverPivot, 'lever_offset', { rot: [L.handleTiltRad, 0, 0] });

    const handleYoke = markNamedPart(makeMesh('jack_handle_yoke', bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.022 * S], [0.038 * S, -0.022 * S], [0.040 * S, 0.068 * S],
        [0.032 * S, 0.115 * S], [0, 0.115 * S]
    ], 14)), matDark));
    leverOffset.add(handleYoke);

    const yokeBolt = makeMesh('jack_handle_lock_bolt', makeLatheProfile([
        [0, 0], [0.014 * S, 0], [0.014 * S, 0.032 * S], [0, 0.032 * S]
    ], 8), matChrome);
    yokeBolt.rotation.x = Math.PI * 0.5;
    yokeBolt.position.set(0, 0.088 * S, -0.024 * S);
    leverOffset.add(yokeBolt);

    const lowerShaft = markNamedPart(makeMesh('jack_handle_lower_shaft', makeLatheProfile([
        [0, 0.095 * S], [L.rHandle, 0.095 * S], [L.rHandle, L.handleLen * 0.54], [0, L.handleLen * 0.54]
    ], 12), matBody));
    leverOffset.add(lowerShaft);

    const centerCollar = makeMesh('jack_handle_coupling', makeLatheProfile([
        [0, L.handleLen * 0.50], [L.rHandle * 1.38, L.handleLen * 0.50],
        [L.rHandle * 1.38, L.handleLen * 0.56], [0, L.handleLen * 0.56]
    ], 12), matChrome);
    leverOffset.add(centerCollar);

    const upperShaft = markNamedPart(makeMesh('jack_handle_upper_shaft', makeLatheProfile([
        [0, L.handleLen * 0.54], [L.rHandle * 0.92, L.handleLen * 0.54],
        [L.rHandle * 0.92, L.handleLen * 0.86], [0, L.handleLen * 0.86]
    ], 12), matChrome));
    leverOffset.add(upperShaft);

    const gripSleeve = markNamedPart(makeMesh('jack_handle_grip', makeLatheProfile([
        [0, L.handleLen * 0.82], [L.rHandle * 1.42, L.handleLen * 0.82],
        [L.rHandle * 1.46, L.handleLen * 0.98], [L.rHandle * 1.15, L.handleLen], [0, L.handleLen]
    ], 14), matRubber));
    leverOffset.add(gripSleeve);

    // 10. Optional Structure Toggle A: Magnetic Side Parts Tray + Lug Nuts (Asymmetric Left Accent)
    if (hasPartsTray) {
        const tray = markNamedPart(makeMesh('jack_magnetic_tray', makeRecessedPanel(
            0.095 * S, 0.030 * S, 0.165 * S, 0.012 * S, 0.018 * S, 0.004 * S, { upAxis: '+y' }
        ), matDark));
        tray.position.set(L.plateHalfX + 0.056 * S, 0.212 * S, -0.08 * S);
        animGroup.add(tray);

        const nutGeo = makeLatheProfile([
            [0, 0], [0.015 * S, 0], [0.015 * S, 0.016 * S], [0.011 * S, 0.020 * S], [0, 0.020 * S]
        ], 6);
        const nutOffsets = [[-0.014, -0.036], [0.016, 0.004], [-0.012, 0.038]];
        for (let i = 0; i < nutOffsets.length; i++) {
            const nut = makeMesh(`jack_tray_lug_nut_${i + 1}`, nutGeo, matChrome);
            nut.position.set(L.plateHalfX + 0.056 * S + nutOffsets[i][0] * S, 0.208 * S, -0.08 * S + nutOffsets[i][1] * S);
            animGroup.add(nut);
        }
        nutGeo.dispose();
    }

    // 11. Optional Structure Toggle B: Foam Handle Bumper + Pressure Gauge + LED Work Light
    if (hasHandleSleeve) {
        const foamBumper = markNamedPart(makeMesh('jack_handle_foam_bumper', makeLatheProfile([
            [0, 0.14 * S], [L.rHandle * 1.72, 0.14 * S], [L.rHandle * 1.72, 0.44 * S], [0, 0.44 * S]
        ], 14), matRubber));
        leverOffset.add(foamBumper);

        // Right-side Analog Pressure Gauge (Asymmetric Right Accent)
        const gaugeHousing = markNamedPart(makeMesh('jack_pressure_gauge_body', makeLatheProfile([
            [0, -0.022 * S], [0.044 * S, -0.022 * S], [0.044 * S, 0.018 * S],
            [0.038 * S, 0.022 * S], [0, 0.022 * S]
        ], 16), matBrass));
        gaugeHousing.rotation.z = Math.PI * 0.5;
        gaugeHousing.position.set(-(L.plateHalfX + 0.026 * S), 0.195 * S, -0.22 * S);
        animGroup.add(gaugeHousing);

        const matGaugeDial = makeCanvasDecal('mat_jack_gauge_dial', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#151922';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = '#DCE4EC';
            ctx2d.lineWidth = 10;
            ctx2d.beginPath();
            ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, Math.PI * 0.75, Math.PI * 2.25);
            ctx2d.stroke();
            ctx2d.strokeStyle = '#C93B4B';
            ctx2d.lineWidth = 12;
            ctx2d.beginPath();
            ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, Math.PI * 1.85, Math.PI * 2.25);
            ctx2d.stroke();
            ctx2d.strokeStyle = glowHex;
            ctx2d.lineWidth = 10;
            ctx2d.beginPath();
            ctx2d.moveTo(w * 0.5, h * 0.5);
            ctx2d.lineTo(w * 0.72, h * 0.28);
            ctx2d.stroke();
            ctx2d.fillStyle = '#FFFFFF';
            ctx2d.font = 'bold 26px sans-serif';
            ctx2d.textAlign = 'center';
            ctx2d.fillText('PSI', w * 0.5, h * 0.78, w * 0.5);
        }, {
            width: 256, height: 256, clipCircle: true,
            dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
            nightEmissive: glowHex, nightEmissiveIntensity: 1.20
        });
        mountSurfaceDecal('jack_pressure_gauge_dial', gaugeHousing, matGaugeDial, [0.068 * S, 0.068 * S], {
            face: '-x', shape: 'circle', surfaceOffset: 0.004 * S, parent: animGroup
        });

        // Front-Facing LED Work Light Beacon (Mounted on Rear Deck Facing Saddle)
        const lightPod = makeMesh('jack_worklight_housing', makeRoundedBox(0.066 * S, 0.036 * S, 0.044 * S, 0.008 * S, 2, L.smoothness), matDark);
        lightPod.position.set(-0.072 * S, 0.226 * S, -0.24 * S);
        animGroup.add(lightPod);

        const lightLens = markNamedPart(makeMesh('jack_worklight_lens', makeRoundedBox(0.050 * S, 0.022 * S, 0.012 * S, 0.004 * S, 1, L.smoothness), matGlow, false));
        lightLens.position.set(-0.072 * S, 0.226 * S, -0.217 * S);
        animGroup.add(lightLens);
    }

    // 12. Sockets & Analytical Colliders
    addSocket('port_a', animGroup, [-(L.plateHalfX + 0.050 * S), 0.165 * S, -0.29 * S], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [L.plateHalfX + 0.050 * S, 0.165 * S, -0.29 * S], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('top_stack', saddleOffset, [0, 0.042 * S + L.saddleThick, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addAutoCollider(animGroup, { name: 'col_jack_chassis', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider(leverOffset, { name: 'col_jack_handle', type: 'capsule', parentNode: leverOffset, axis: 'y', layer: 'mechanism' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        subArchetype: meta.subArchetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'bottom-only',
        rigMetrics: {}
    });
}