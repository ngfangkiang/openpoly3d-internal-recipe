// Asset: three_axis_motorized_gimbal | Pack: factory_pack | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16C_precision_machinery | Rig: rotary_mechanism (Yaw -> Roll -> Pitch)
// 3-axis brushless motorized stabilizer with tripod/dock base, OLED console, and optional cinema payload.

export const meta = {
    id: 'three_axis_motorized_gimbal',
    name: 'Three-Axis Motorized Gimbal',
    pack: 'factory_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.45, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'three_axis_stabilizer', 'camera_mount'],
    sceneTags: ['gimbal', 'stabilizer', 'motorized', 'robotics', 'camera', 'machinery', 'studio'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'obsidian_pro', options: ['obsidian_pro', 'titanium_studio', 'hazard_industrial'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        armSpan: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 },
        hasTripodBase: { type: 'boolean', group: 'structure', default: true },
        hasCinemaPayload: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Obsidian Pro Cinema Rig',
            values: { colorway: 'obsidian_pro', accentColor: '', armSpan: 1.0, hasTripodBase: true, hasCinemaPayload: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Desk Bare Cradle',
            values: { colorway: 'titanium_studio', accentColor: '', armSpan: 0.85, hasTripodBase: false, hasCinemaPayload: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Heavy Payload Studio Rig',
            values: { colorway: 'hazard_industrial', accentColor: '', armSpan: 1.2, hasTripodBase: true, hasCinemaPayload: true, nightMode: false, scale: 1.2 }
        },
        night_or_state: {
            label: 'Night Telemetry Active',
            values: { colorway: 'obsidian_pro', accentColor: '#00E5FF', armSpan: 1.05, hasTripodBase: true, hasCinemaPayload: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Titanium Open Gimbal',
            values: { colorway: 'titanium_studio', accentColor: '#FF9E2C', armSpan: 1.1, hasTripodBase: true, hasCinemaPayload: false, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['studio_cinema_camera_rig', 'motorized_camera_slider', 'broadcast_teleprompter_stand', 'industrial_pan_tilt_turret'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeStrutBetween,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['obsidian_pro', 'titanium_studio', 'hazard_industrial'], 'obsidian_pro');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const armSpan = clamp(options.armSpan, 0.85, 1.2, 1.0);
    const hasTripodBase = options.hasTripodBase !== undefined ? Boolean(options.hasTripodBase) : true;
    const hasCinemaPayload = options.hasCinemaPayload !== undefined ? Boolean(options.hasCinemaPayload) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, armSpan, hasTripodBase, hasCinemaPayload, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: '16C_precision_machinery', rigClass: 'rotary_mechanism',
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        obsidian_pro: { arm: '#2A2F38', motor: '#8E99A8', accent: '#D6453D', grip: '#1D2026', copper: '#C87A3A', glow: '#00E5FF' },
        titanium_studio: { arm: '#4A5362', motor: '#C6D0DC', accent: '#D4A24C', grip: '#252930', copper: '#D48A46', glow: '#3FB950' },
        hazard_industrial: { arm: '#333942', motor: '#9BA6B4', accent: '#E59B28', grip: '#1E2126', copper: '#C26D2E', glow: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.obsidian_pro;
    const glowHex = resolveHex(accentColor, pal.glow);
    const accentHex = resolveHex(accentColor, pal.accent);

    const baseLift = hasTripodBase ? 0.24 * S : 0.11 * S;
    const L = strictLayout({
        S,
        armSpan,
        hasTripodBase,
        hasCinemaPayload,
        baseLift,
        rFootSpan: 0.34 * S,
        rDock: 0.21 * S,
        handleH: 0.34 * S,
        handleW: 0.105 * S,
        handleD: 0.112 * S,
        handleBotY: baseLift,
        handleTopY: baseLift + 0.34 * S,
        yawY: baseLift + 0.405 * S,
        rYaw: 0.082 * S,
        rRoll: 0.074 * S,
        rPitch: 0.068 * S,
        rollRelY: 0.215 * S * armSpan,
        rollRelZ: -0.225 * S * armSpan,
        pitchArmX: 0.215 * S * armSpan,
        pitchRelY: 0.045 * S * armSpan,
        pitchRelZ: 0.225 * S * armSpan,
        cradleDropY: -0.072 * S,
        rLens: 0.056 * S
    });

    const matArm = makeMat('mat_gimbal_arm', 'primary_surface', {
        color: pal.arm, roughness: 0.42, metalness: 0.42, hdrMetalness: 0.72, microKind: 'carbon_weave'
    });
    const matMotorYaw = makeMat('mat_gimbal_motor_yaw', 'metal_hardware', {
        color: pal.motor, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.90, aoAxis: 'radial_y', microKind: 'metal'
    });
    const matMotorRoll = makeMat('mat_gimbal_motor_roll', 'metal_hardware', {
        color: pal.motor, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.90, aoAxis: 'radial_z', microKind: 'metal'
    });
    const matMotorPitch = makeMat('mat_gimbal_motor_pitch', 'metal_hardware', {
        color: pal.motor, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.90, aoAxis: 'radial_x', microKind: 'metal'
    });
    const matAccent = makeMat('mat_gimbal_accent', 'secondary_trim', {
        color: accentHex, roughness: 0.26, metalness: 0.52, hdrMetalness: 0.86
    });
    const matCopper = makeMat('mat_gimbal_copper', 'metal_hardware', {
        color: pal.copper, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.90
    });
    const matGrip = makeMat('mat_gimbal_grip', 'stone_mineral', {
        color: pal.grip, roughness: 0.86, metalness: 0.02, microKind: 'knurled_grip'
    });
    const matRubber = makeMat('mat_gimbal_rubber', 'stone_mineral', {
        color: '#17191E', roughness: 0.88, metalness: 0.02, microKind: 'rubber'
    });
    const matLensGlass = makeMat('mat_gimbal_lens_glass', 'glass_clear', {
        color: '#5CC4F4', roughness: 0.08, metalness: 0.14, transparent: true, opacity: 0.55, depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_gimbal_led', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35, nightEmissive: glowHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });

    const matOled = makeCanvasDecal('mat_gimbal_oled', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#0D1219';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(8, 8, w - 16, h - 16);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 28px monospace';
        ctx2d.fillText('3-AXIS LOCK', 22, 46, w - 44);
        ctx2d.fillStyle = '#E6EDF3';
        ctx2d.font = 'bold 24px monospace';
        ctx2d.fillText('YAW  +0.0', 22, 96, w - 44);
        ctx2d.fillText('ROLL +0.0', 22, 134, w - 44);
        ctx2d.fillText('PTCH +0.0', 22, 172, w - 44);
        ctx2d.fillStyle = '#253140';
        ctx2d.fillRect(22, 200, w - 44, 28);
        ctx2d.fillStyle = '#3FB950';
        ctx2d.fillRect(26, 204, (w - 52) * 0.86, 20);
    }, {
        width: 256, height: 256, transparent: false, roughness: 0.14,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.32, nightEmissive: glowHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.obsidian_pro;
        const g = rHex(applied.accentColor, p.glow);
        const a = rHex(applied.accentColor, p.accent);
        if (matByName.mat_gimbal_arm) matByName.mat_gimbal_arm.color.set(p.arm);
        if (matByName.mat_gimbal_motor_yaw) matByName.mat_gimbal_motor_yaw.color.set(p.motor);
        if (matByName.mat_gimbal_motor_roll) matByName.mat_gimbal_motor_roll.color.set(p.motor);
        if (matByName.mat_gimbal_motor_pitch) matByName.mat_gimbal_motor_pitch.color.set(p.motor);
        if (matByName.mat_gimbal_accent) matByName.mat_gimbal_accent.color.set(a);
        if (matByName.mat_gimbal_grip) matByName.mat_gimbal_grip.color.set(p.grip);
        if (matByName.mat_gimbal_copper) matByName.mat_gimbal_copper.color.set(p.copper);
        if (matByName.mat_gimbal_led) {
            matByName.mat_gimbal_led.color.set(g);
            setDayEmissive(matByName.mat_gimbal_led, g, 0.35);
            setNightEmissive(matByName.mat_gimbal_led, g, 1.65);
        }
        if (matByName.mat_gimbal_oled) {
            setDayEmissive(matByName.mat_gimbal_oled, g, 0.32);
            setNightEmissive(matByName.mat_gimbal_oled, g, 1.35);
        }
    });

    // ---- 1. Base Assembly (Tripod Legs or Weighted Studio Dock) ----
    if (L.hasTripodBase) {
        const hubGeo = makeLatheProfile([
            [0, 0], [0.068 * S, 0], [0.074 * S, 0.02 * S], [0.072 * S, 0.08 * S], [0.056 * S, 0.11 * S], [0, 0.11 * S]
        ], 16);
        const tripodHub = markNamedPart(makeMesh('gimbal_tripod_hub', hubGeo, matArm));
        tripodHub.position.set(0, L.baseLift - 0.095 * S, 0);
        animGroup.add(tripodHub);
        hubGeo.dispose();

        const footGeo = makeLatheProfile([
            [0, 0], [0.036 * S, 0], [0.038 * S, 0.018 * S], [0.026 * S, 0.034 * S], [0, 0.034 * S]
        ], 12);
        const legAngles = [Math.PI / 3, -Math.PI / 3, Math.PI];
        for (let i = 0; i < legAngles.length; i++) {
            const ang = legAngles[i];
            const fx = Math.sin(ang) * L.rFootSpan;
            const fz = Math.cos(ang) * L.rFootSpan;
            const hx = Math.sin(ang) * 0.052 * S;
            const hz = Math.cos(ang) * 0.052 * S;

            const foot = makeMesh(`gimbal_tripod_foot_${i + 1}`, footGeo, matRubber);
            foot.position.set(fx, 0, fz);
            animGroup.add(foot);

            makeStrutBetween(
                `gimbal_tripod_leg_${i + 1}`,
                [hx, L.baseLift - 0.045 * S, hz],
                [fx, 0.022 * S, fz],
                [0.022 * S, 0.016 * S],
                matArm,
                { embed: 0.018 * S, radialSeg: 10, parent: animGroup }
            );

            makeStrutBetween(
                `gimbal_tripod_brace_${i + 1}`,
                [0, L.baseLift - 0.082 * S, 0],
                [fx * 0.56, L.baseLift * 0.42, fz * 0.56],
                [0.011 * S, 0.010 * S],
                matMotorYaw,
                { embed: 0.014 * S, radialSeg: 8, parent: animGroup }
            );
        }
        footGeo.dispose();
    } else {
        const dockGeo = makeLatheProfile([
            [0, 0], [L.rDock, 0], [L.rDock, 0.024 * S], [L.rDock * 0.88, 0.055 * S],
            [0.072 * S, 0.082 * S], [0.068 * S, 0.12 * S], [0, 0.12 * S]
        ], 20);
        const dockMesh = markNamedPart(makeMesh('gimbal_desk_dock', bakeConvexEdgeHighlight(dockGeo), matArm));
        dockMesh.position.set(0, 0, 0);
        animGroup.add(dockMesh);
        dockGeo.dispose();

        const dockRingGeo = new THREE.TorusGeometry(L.rDock * 0.90, 0.008 * S, 8, 24);
        dockRingGeo.rotateX(Math.PI * 0.5);
        const dockRing = makeMesh('gimbal_dock_trim_ring', dockRingGeo, matAccent);
        dockRing.position.set(0, 0.052 * S, 0);
        animGroup.add(dockRing);
        dockRingGeo.dispose();
    }

    // ---- 2. Ergonomic Battery Handle & Control Console ----
    const handleCore = markNamedPart(makeMesh(
        'gimbal_handle_body',
        bakeConvexEdgeHighlight(makeRoundedBox(L.handleW, L.handleH, L.handleD, 0.024 * S, 2, roleProfile.smoothness, 1.08)),
        matArm
    ));
    handleCore.position.set(0, L.handleBotY + L.handleH * 0.5, 0);
    animGroup.add(handleCore);

    const gripWrap = makeMesh(
        'gimbal_handle_grip',
        makeRoundedBox(L.handleW * 1.07, L.handleH * 0.56, L.handleD * 1.07, 0.022 * S, 2, 2.5),
        matGrip
    );
    gripWrap.position.set(0, L.handleBotY + L.handleH * 0.34, -0.004 * S);
    animGroup.add(gripWrap);

    const consoleBezel = markNamedPart(makeMesh(
        'gimbal_control_console',
        makeRoundedBox(L.handleW * 0.82, 0.125 * S, 0.024 * S, 0.008 * S, 1, 2.5),
        matGrip
    ));
    consoleBezel.position.set(0, L.handleTopY - 0.088 * S, L.handleD * 0.5 + 0.006 * S);
    animGroup.add(consoleBezel);

    const oledBacking = makeMesh(
        'gimbal_oled_screen_frame',
        makeRoundedBox(L.handleW * 0.66, 0.058 * S, 0.012 * S, 0.004 * S, 1, 2.6),
        matArm
    );
    oledBacking.position.set(0, L.handleTopY - 0.054 * S, L.handleD * 0.5 + 0.016 * S);
    animGroup.add(oledBacking);

    mountSurfaceDecal('gimbal_oled_display', oledBacking, matOled, [L.handleW * 0.58, 0.050 * S], {
        face: '+z', surfaceOffset: 0.004 * S, parent: animGroup
    });

    const joyStem = makeMesh('gimbal_joystick_stem', makeLatheProfile([
        [0, 0], [0.014 * S, 0], [0.009 * S, 0.014 * S], [0.017 * S, 0.020 * S], [0.015 * S, 0.026 * S], [0, 0.026 * S]
    ], 12), matGrip);
    joyStem.rotation.x = Math.PI * 0.5;
    joyStem.position.set(0, L.handleTopY - 0.114 * S, L.handleD * 0.5 + 0.014 * S);
    animGroup.add(joyStem);

    const btnGeo = makeLatheProfile([[0, 0], [0.009 * S, 0], [0.009 * S, 0.010 * S], [0, 0.010 * S]], 10);
    btnGeo.rotateX(Math.PI * 0.5);
    const recBtn = makeMesh('gimbal_record_button', btnGeo, matAccent);
    recBtn.position.set(0.026 * S, L.handleTopY - 0.116 * S, L.handleD * 0.5 + 0.014 * S);
    const modeBtn = makeMesh('gimbal_mode_button', btnGeo, matMotorYaw);
    modeBtn.position.set(-0.026 * S, L.handleTopY - 0.116 * S, L.handleD * 0.5 + 0.014 * S);
    animGroup.add(recBtn, modeBtn);
    btnGeo.dispose();

    // Rear trigger & battery LED bar (back_34 detail)
    const triggerPaddle = makeMesh(
        'gimbal_rear_trigger',
        makeRoundedBox(0.032 * S, 0.058 * S, 0.028 * S, 0.008 * S, 1, 2.5),
        matAccent
    );
    triggerPaddle.position.set(0, L.handleTopY - 0.082 * S, -L.handleD * 0.5 - 0.008 * S);
    animGroup.add(triggerPaddle);

    const ledBar = makeMesh(
        'gimbal_battery_led_bar',
        makeRoundedBox(0.044 * S, 0.010 * S, 0.010 * S, 0.003 * S, 1, 2.6),
        matGlow,
        false
    );
    ledBar.position.set(0, L.handleTopY - 0.036 * S, -L.handleD * 0.5 - 0.004 * S);
    animGroup.add(ledBar);

    // Asymmetric Macro Focal Accent: Side Focus Wheel on +X & Rosette Mount on -X
    const wheelBoss = makeMesh('gimbal_focus_wheel_boss', makeLatheProfile([
        [0, 0], [0.022 * S, 0], [0.022 * S, 0.036 * S], [0, 0.036 * S]
    ], 12), matArm);
    wheelBoss.rotation.z = -Math.PI * 0.5;
    wheelBoss.position.set(L.handleW * 0.44, L.handleTopY - 0.072 * S, 0);
    animGroup.add(wheelBoss);

    const focusWheel = markNamedPart(makeMesh('gimbal_side_focus_wheel', makeLatheProfile([
        [0, -0.016 * S], [0.038 * S, -0.016 * S], [0.042 * S, -0.010 * S],
        [0.042 * S, 0.010 * S], [0.038 * S, 0.016 * S], [0, 0.016 * S]
    ], 16), matGrip));
    focusWheel.rotation.z = -Math.PI * 0.5;
    focusWheel.position.set(L.handleW * 0.5 + 0.032 * S, L.handleTopY - 0.072 * S, 0);
    animGroup.add(focusWheel);

    const focusRing = makeMesh('gimbal_focus_wheel_ring', new THREE.TorusGeometry(0.036 * S, 0.005 * S, 8, 16), matAccent);
    focusRing.rotation.y = Math.PI * 0.5;
    focusRing.position.set(L.handleW * 0.5 + 0.046 * S, L.handleTopY - 0.072 * S, 0);
    animGroup.add(focusRing);

    const rosetteMount = makeMesh('gimbal_rosette_mount_r', makeLatheProfile([
        [0, 0], [0.026 * S, 0], [0.026 * S, 0.020 * S], [0.018 * S, 0.024 * S], [0, 0.024 * S]
    ], 12), matMotorYaw);
    rosetteMount.rotation.z = Math.PI * 0.5;
    rosetteMount.position.set(-L.handleW * 0.46, L.handleTopY - 0.072 * S, 0);
    animGroup.add(rosetteMount);

    // Top Handle Collar bridging into Yaw Motor
    const topCollar = makeMesh('gimbal_yaw_neck_collar', makeLatheProfile([
        [0, 0], [0.056 * S, 0], [0.062 * S, 0.025 * S], [0.058 * S, 0.068 * S], [0, 0.068 * S]
    ], 16), matArm);
    topCollar.position.set(0, L.handleTopY - 0.016 * S, 0);
    animGroup.add(topCollar);

    // ---- 3. AXIS 1: Yaw Motor & L-Arm (turret_yaw_pivot, Y-axis) ----
    const yawPivot = markNamedPart(mountPivotAtLocal('turret_yaw_pivot', animGroup, [0, L.yawY, 0], {
        role: 'gimbal_yaw', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 5, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));

    const yawDrumGeo = makeLatheProfile([
        [0, -0.036 * S], [L.rYaw * 0.92, -0.036 * S], [L.rYaw, -0.028 * S],
        [L.rYaw, 0.026 * S], [L.rYaw * 0.90, 0.036 * S], [0, 0.036 * S]
    ], 18);
    yawPivot.add(markNamedPart(makeMesh('gimbal_yaw_motor_drum', yawDrumGeo, matMotorYaw)));
    yawDrumGeo.dispose();

    const yawCopperRing = makeMesh('gimbal_yaw_stator_coil', new THREE.TorusGeometry(L.rYaw * 0.96, 0.008 * S, 8, 20), matCopper);
    yawCopperRing.rotation.x = Math.PI * 0.5;
    yawCopperRing.position.set(0, -0.004 * S, 0);
    yawPivot.add(yawCopperRing);

    const yawAccentRing = makeMesh('gimbal_yaw_accent_collar', new THREE.TorusGeometry(L.rYaw * 0.92, 0.007 * S, 8, 20), matAccent);
    yawAccentRing.rotation.x = Math.PI * 0.5;
    yawAccentRing.position.set(0, 0.030 * S, 0);
    yawPivot.add(yawAccentRing);

    const yawStatusLed = makeMesh('gimbal_yaw_status_led', makeRoundedBox(0.024 * S, 0.009 * S, 0.012 * S, 0.003 * S, 1, 2.6), matGlow, false);
    yawStatusLed.position.set(0, 0.012 * S, L.rYaw + 0.002 * S);
    yawPivot.add(yawStatusLed);

    // Swept Yaw Arm (horizontal aft beam + vertical rear riser to Roll Motor)
    const yawBeamLen = Math.abs(L.rollRelZ) + 0.03 * S;
    const yawAftBeam = markNamedPart(makeMesh(
        'gimbal_yaw_aft_arm',
        bakeConvexEdgeHighlight(makeRoundedBox(0.064 * S, 0.044 * S, yawBeamLen, 0.012 * S, 2, 2.5)),
        matArm
    ));
    yawAftBeam.position.set(0, 0.006 * S, L.rollRelZ * 0.5);
    yawPivot.add(yawAftBeam);

    const yawRiser = makeMesh(
        'gimbal_yaw_vertical_riser',
        bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, L.rollRelY + 0.04 * S, 0.052 * S, 0.014 * S, 2, 2.5)),
        matArm
    );
    yawRiser.position.set(0, L.rollRelY * 0.5, L.rollRelZ - 0.014 * S);
    yawPivot.add(yawRiser);

    const yawLockKnob = makeMesh('gimbal_yaw_lock_knob', makeLatheProfile([
        [0, 0], [0.022 * S, 0], [0.024 * S, 0.018 * S], [0.016 * S, 0.026 * S], [0, 0.026 * S]
    ], 12), matAccent);
    yawLockKnob.rotation.z = -Math.PI * 0.5;
    yawLockKnob.position.set(0.032 * S, L.rollRelY * 0.45, L.rollRelZ - 0.014 * S);
    yawPivot.add(yawLockKnob);

    // ---- 4. AXIS 2: Roll Motor & Lateral Arm (ring_outer_pivot, Z-axis) ----
    const rollPivot = markNamedPart(mountPivotAtLocal('ring_outer_pivot', yawPivot, [0, L.rollRelY, L.rollRelZ], {
        role: 'gimbal_roll', order: 'XYZ', axes: ['z'],
        limitsDeg: { z: [-45, 45] }
    }));

    const rollDrumGeo = makeLatheProfile([
        [0, -0.038 * S], [L.rRoll * 0.90, -0.038 * S], [L.rRoll, -0.028 * S],
        [L.rRoll, 0.028 * S], [L.rRoll * 0.90, 0.038 * S], [0, 0.038 * S]
    ], 18);
    rollDrumGeo.rotateX(Math.PI * 0.5);
    rollPivot.add(markNamedPart(makeMesh('gimbal_roll_motor_drum', rollDrumGeo, matMotorRoll)));
    rollDrumGeo.dispose();

    const rollCopperRing = makeMesh('gimbal_roll_stator_coil', new THREE.TorusGeometry(L.rRoll * 0.95, 0.007 * S, 8, 20), matCopper);
    rollCopperRing.position.set(0, 0, -0.006 * S);
    rollPivot.add(rollCopperRing);

    const rollAccentRing = makeMesh('gimbal_roll_accent_collar', new THREE.TorusGeometry(L.rRoll * 0.91, 0.007 * S, 8, 20), matAccent);
    rollAccentRing.position.set(0, 0, 0.030 * S);
    rollPivot.add(rollAccentRing);

    // Lateral Roll Arm (+X) + Forward Pitch Extension (+Z)
    const rollLatBeam = markNamedPart(makeMesh(
        'gimbal_roll_lateral_arm',
        bakeConvexEdgeHighlight(makeRoundedBox(L.pitchArmX + 0.04 * S, 0.048 * S, 0.046 * S, 0.012 * S, 2, 2.5)),
        matArm
    ));
    rollLatBeam.position.set(L.pitchArmX * 0.5, L.pitchRelY * 0.35, 0.014 * S);
    rollPivot.add(rollLatBeam);

    const rollFwdBeam = makeMesh(
        'gimbal_roll_forward_arm',
        bakeConvexEdgeHighlight(makeRoundedBox(0.046 * S, 0.052 * S, L.pitchRelZ + 0.04 * S, 0.012 * S, 2, 2.5)),
        matArm
    );
    rollFwdBeam.position.set(L.pitchArmX, L.pitchRelY, L.pitchRelZ * 0.5 + 0.006 * S);
    rollPivot.add(rollFwdBeam);

    const rollClampKnob = makeMesh('gimbal_roll_balance_knob', makeLatheProfile([
        [0, 0], [0.020 * S, 0], [0.022 * S, 0.016 * S], [0.014 * S, 0.024 * S], [0, 0.024 * S]
    ], 12), matAccent);
    rollClampKnob.position.set(L.pitchArmX * 0.55, L.pitchRelY * 0.35 + 0.022 * S, 0.014 * S);
    rollPivot.add(rollClampKnob);

    // Braided internal power conduit along Roll Arm
    const cableGeo = makeTaperedTube([
        [0.03 * S, -0.02 * S, 0.032 * S],
        [L.pitchArmX * 0.55, -0.012 * S, 0.040 * S],
        [L.pitchArmX - 0.024 * S, L.pitchRelY - 0.012 * S, L.pitchRelZ * 0.52],
        [L.pitchArmX - 0.022 * S, L.pitchRelY, L.pitchRelZ - 0.015 * S]
    ], 0.009 * S, 16, 8, { capEnds: true });
    rollPivot.add(makeMesh('gimbal_roll_power_cable', cableGeo, matGrip));
    cableGeo.dispose();

    // Pitch Motor Stator mounted on outer end of Roll Arm
    const pitchStatorGeo = makeLatheProfile([
        [0, -0.026 * S], [L.rPitch * 0.90, -0.026 * S], [L.rPitch, -0.018 * S],
        [L.rPitch, 0.022 * S], [L.rPitch * 0.88, 0.030 * S], [0, 0.030 * S]
    ], 18);
    pitchStatorGeo.rotateZ(-Math.PI * 0.5);
    const pitchStator = makeMesh('gimbal_pitch_motor_stator', pitchStatorGeo, matArm);
    pitchStator.position.set(L.pitchArmX + 0.016 * S, L.pitchRelY, L.pitchRelZ);
    rollPivot.add(pitchStator);
    pitchStatorGeo.dispose();

    // ---- 5. AXIS 3: Pitch Motor Rotor & Camera Cradle (ring_inner_pivot, X-axis) ----
    const pitchPivot = markNamedPart(mountPivotAtLocal('ring_inner_pivot', rollPivot, [0, L.pitchRelY, L.pitchRelZ], {
        role: 'gimbal_pitch', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [-95, 135] }
    }));

    const pitchRotorGeo = makeLatheProfile([
        [0, -0.028 * S], [L.rPitch * 0.92, -0.028 * S], [L.rPitch * 0.98, -0.016 * S],
        [L.rPitch * 0.98, 0.016 * S], [L.rPitch * 0.88, 0.024 * S], [0, 0.024 * S]
    ], 18);
    pitchRotorGeo.rotateZ(-Math.PI * 0.5);
    const pitchRotor = markNamedPart(makeMesh('gimbal_pitch_motor_rotor', pitchRotorGeo, matMotorPitch));
    pitchRotor.position.set(L.pitchArmX - 0.026 * S, 0, 0);
    pitchPivot.add(pitchRotor);
    pitchRotorGeo.dispose();

    const pitchAccentRing = makeMesh('gimbal_pitch_accent_collar', new THREE.TorusGeometry(L.rPitch * 0.94, 0.007 * S, 8, 20), matAccent);
    pitchAccentRing.rotation.y = Math.PI * 0.5;
    pitchAccentRing.position.set(L.pitchArmX - 0.006 * S, 0, 0);
    pitchPivot.add(pitchAccentRing);

    // Pitch L-Bracket Cradle connecting Pitch Rotor to Centered Quick-Release Plate
    const cradleSideLen = Math.abs(L.cradleDropY) + 0.02 * S;
    const pitchSideArm = makeMesh(
        'gimbal_pitch_side_bracket',
        bakeConvexEdgeHighlight(makeRoundedBox(0.034 * S, cradleSideLen, 0.056 * S, 0.008 * S, 1, 2.5)),
        matArm
    );
    pitchSideArm.position.set(L.pitchArmX - 0.036 * S, L.cradleDropY * 0.5, 0);
    pitchPivot.add(pitchSideArm);

    const traySpanW = L.pitchArmX + 0.08 * S;
    const pitchBaseBar = markNamedPart(makeMesh(
        'gimbal_cradle_crossbar',
        bakeConvexEdgeHighlight(makeRoundedBox(traySpanW, 0.026 * S, 0.072 * S, 0.007 * S, 1, 2.5)),
        matArm
    ));
    pitchBaseBar.position.set(L.pitchArmX * 0.5 - 0.052 * S, L.cradleDropY, 0);
    pitchPivot.add(pitchBaseBar);

    // Quick-Release Arca-Swiss Sled & Locking Lever
    const qrPlate = markNamedPart(makeMesh(
        'gimbal_quick_release_plate',
        bakeConvexEdgeHighlight(makeRoundedBox(0.115 * S, 0.024 * S, 0.145 * S, 0.006 * S, 1, 2.5)),
        matMotorPitch
    ));
    qrPlate.position.set(0, L.cradleDropY + 0.022 * S, 0.006 * S);
    pitchPivot.add(qrPlate);

    const qrLever = makeMesh('gimbal_qr_lock_lever', makeRoundedBox(0.024 * S, 0.016 * S, 0.056 * S, 0.004 * S, 1, 2.5), matAccent);
    qrLever.position.set(-0.064 * S, L.cradleDropY + 0.022 * S, 0.020 * S);
    pitchPivot.add(qrLever);

    // Counterweight Discs on -X Side for Authentic Balance
    const cwGeo = makeLatheProfile([
        [0, 0], [0.032 * S, 0], [0.032 * S, 0.022 * S], [0.024 * S, 0.028 * S], [0, 0.028 * S]
    ], 14);
    cwGeo.rotateZ(Math.PI * 0.5);
    const counterweight = makeMesh('gimbal_balance_counterweight', cwGeo, matCopper);
    counterweight.position.set(-0.088 * S, L.cradleDropY, 0);
    pitchPivot.add(counterweight);
    cwGeo.dispose();

    // ---- 6. Optional Cinema Camera Payload vs. Exposed Calibration Cradle ----
    if (L.hasCinemaPayload) {
        const camBody = markNamedPart(makeMesh(
            'gimbal_cinema_camera_body',
            bakeConvexEdgeHighlight(makeRoundedBox(0.142 * S, 0.118 * S, 0.132 * S, 0.016 * S, 2, 2.5)),
            matGrip
        ));
        camBody.position.set(0, L.cradleDropY + 0.090 * S, -0.004 * S);
        pitchPivot.add(camBody);

        const camRearRecess = makeMesh(
            'gimbal_camera_rear_screen',
            makeRecessedPanel(0.105 * S, 0.072 * S, 0.016 * S, 0.010 * S, 0.008 * S, 0.003 * S, { upAxis: '-z' }),
            matArm
        );
        camRearRecess.position.set(0, L.cradleDropY + 0.092 * S, -0.072 * S);
        pitchPivot.add(camRearRecess);

        const lensBarrelGeo = makeLatheProfile([
            [0, 0], [L.rLens * 1.05, 0], [L.rLens * 1.05, 0.024 * S],
            [L.rLens * 0.94, 0.028 * S], [L.rLens * 0.94, 0.086 * S],
            [L.rLens * 1.06, 0.092 * S], [L.rLens * 1.06, 0.114 * S],
            [L.rLens * 0.84, 0.114 * S], [L.rLens * 0.80, 0.094 * S], [0, 0.094 * S]
        ], 18);
        lensBarrelGeo.rotateX(Math.PI * 0.5);
        const lensBarrel = markNamedPart(makeMesh('gimbal_cinema_lens_barrel', lensBarrelGeo, matArm));
        lensBarrel.position.set(0, L.cradleDropY + 0.090 * S, 0.056 * S);
        pitchPivot.add(lensBarrel);
        lensBarrelGeo.dispose();

        const lensFocusRing = makeMesh('gimbal_lens_focus_ring', new THREE.TorusGeometry(L.rLens * 0.98, 0.009 * S, 8, 20), matAccent);
        lensFocusRing.position.set(0, L.cradleDropY + 0.090 * S, 0.108 * S);
        pitchPivot.add(lensFocusRing);

        const lensGlassGeo = new THREE.SphereGeometry(L.rLens * 0.78, 16, 10, 0, Math.PI * 2, 0, Math.PI * 0.42);
        lensGlassGeo.rotateX(Math.PI * 0.5);
        const lensGlass = makeMesh('gimbal_lens_front_glass', lensGlassGeo, matLensGlass, false);
        lensGlass.position.set(0, L.cradleDropY + 0.090 * S, 0.132 * S);
        pitchPivot.add(lensGlass);
        lensGlassGeo.dispose();

        const tallyHousing = makeMesh('gimbal_tally_light_housing', makeRoundedBox(0.052 * S, 0.024 * S, 0.044 * S, 0.006 * S, 1, 2.5), matArm);
        tallyHousing.position.set(0, L.cradleDropY + 0.158 * S, 0.012 * S);
        pitchPivot.add(tallyHousing);

        const tallyLed = makeMesh('gimbal_tally_status_led', makeRoundedBox(0.032 * S, 0.010 * S, 0.010 * S, 0.003 * S, 1, 2.6), matGlow, false);
        tallyLed.position.set(0, L.cradleDropY + 0.160 * S, 0.034 * S);
        pitchPivot.add(tallyLed);
    } else {
        const mountBoltGeo = makeLatheProfile([
            [0, 0], [0.016 * S, 0], [0.016 * S, 0.008 * S], [0.009 * S, 0.008 * S], [0.009 * S, 0.024 * S], [0, 0.024 * S]
        ], 12);
        const mountBolt = makeMesh('gimbal_camera_mount_screw', mountBoltGeo, matCopper);
        mountBolt.position.set(0, L.cradleDropY + 0.032 * S, 0.010 * S);
        pitchPivot.add(mountBolt);
        mountBoltGeo.dispose();

        const padGeo = makeRoundedBox(0.092 * S, 0.008 * S, 0.036 * S, 0.002 * S, 1, 2.5);
        for (const sz of [-1, 1]) {
            const pad = makeMesh(`gimbal_qr_rubber_pad_${sz > 0 ? 'f' : 'b'}`, padGeo, matRubber);
            pad.position.set(0, L.cradleDropY + 0.036 * S, 0.006 * S + sz * 0.042 * S);
            pitchPivot.add(pad);
        }
        padGeo.dispose();
    }

    // ---- 7. Standard Sockets & Analytical Colliders ----
    const muzzleZ = L.hasCinemaPayload ? 0.172 * S : 0.082 * S;
    const muzzleY = L.hasCinemaPayload ? L.cradleDropY + 0.090 * S : L.cradleDropY + 0.042 * S;
    addSocket('turret_muzzle', pitchPivot, [0, muzzleY, muzzleZ], [0, 0, 0], { accepts: ['vfx_muzzle', 'prop_small'] });
    addSocket('top_stack', pitchPivot, [0, L.cradleDropY + (L.hasCinemaPayload ? 0.172 * S : 0.048 * S), 0.006 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('port_a', animGroup, [L.handleW * 0.5 + 0.052 * S, L.handleTopY - 0.072 * S, 0], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port', 'prop_small'] });
    addSocket('port_b', animGroup, [-L.handleW * 0.5 - 0.024 * S, L.handleTopY - 0.072 * S, 0], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port', 'prop_small'] });

    addAutoCollider([handleCore, consoleBezel], { name: 'col_gimbal_handle_base', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider(pitchPivot, { name: 'col_gimbal_head_cage', type: 'box', parentNode: pitchPivot, layer: 'mechanism' });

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