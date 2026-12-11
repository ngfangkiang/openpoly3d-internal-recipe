// Asset: six_axis_lab_arm | Pack: factory_pack | OpenPoly3D V1.0 Recipe
// Six-axis articulated laboratory robotic arm with telescoping hydraulic actuators & modular end-effectors.
// Rig: rotary_mechanism (nested 6-DOF parent->child chain, zeroed rest pose, radial AO, 3 colliders).

export const meta = {
    id: 'six_axis_lab_arm',
    name: 'Six-Axis Precision Lab Arm',
    pack: 'factory_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.05, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'articulated_arm', 'lab_automation'],
    sceneTags: ['robotics', 'lab', 'arm', 'six_axis', 'machinery', 'factory', 'automation'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'cleanroom_white', options: ['cleanroom_white', 'industrial_amber', 'titanium_slate'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        reachLength: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 },
        endEffector: { type: 'select', group: 'structure', default: 'precision_gripper', options: ['precision_gripper', 'pipette_probe', 'laser_scanner'] },
        hasTelemetryConsole: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Cleanroom Gripper Arm',
            values: { colorway: 'cleanroom_white', accentColor: '', reachLength: 1.0, endEffector: 'precision_gripper', hasTelemetryConsole: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Pipette Unit',
            values: { colorway: 'titanium_slate', accentColor: '', reachLength: 0.85, endEffector: 'pipette_probe', hasTelemetryConsole: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Extended Amber Manipulator',
            values: { colorway: 'industrial_amber', accentColor: '', reachLength: 1.2, endEffector: 'precision_gripper', hasTelemetryConsole: true, nightMode: false, scale: 1.18 }
        },
        night_or_state: {
            label: 'Night Laser Calibration',
            values: { colorway: 'cleanroom_white', accentColor: '#00E5FF', reachLength: 1.05, endEffector: 'laser_scanner', hasTelemetryConsole: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Amber Lab Pipette',
            values: { colorway: 'industrial_amber', accentColor: '#FF9E2C', reachLength: 1.1, endEffector: 'pipette_probe', hasTelemetryConsole: false, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['lab_centrifuge_station', 'cleanroom_conveyor_belt', 'automated_sample_rack', 'precision_laser_cutter'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeLatheProfile, makeRecessedPanel, makeTaperedTube,
        buildTelescopingPiston, makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['cleanroom_white', 'industrial_amber', 'titanium_slate'], 'cleanroom_white');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const reachLength = clamp(options.reachLength, 0.85, 1.2, 1.0);
    const endEffector = pick(options.endEffector, ['precision_gripper', 'pipette_probe', 'laser_scanner'], 'precision_gripper');
    const hasTelemetryConsole = options.hasTelemetryConsole !== undefined ? Boolean(options.hasTelemetryConsole) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, reachLength, endEffector, hasTelemetryConsole, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: '16C_precision_machinery', rigClass: 'rotary_mechanism',
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        cleanroom_white: { body: '#EAEFF4', frame: '#343B46', servo: '#B8C4D0', trim: '#252A33', glow: '#00E5FF' },
        industrial_amber: { body: '#E59A28', frame: '#2E343E', servo: '#C2CCD6', trim: '#22272F', glow: '#FF9E2C' },
        titanium_slate: { body: '#5C6776', frame: '#2A303A', servo: '#D4A24C', trim: '#1F242C', glow: '#3FB950' }
    };
    const pal = PALETTES[colorway] || PALETTES.cleanroom_white;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        reachLength,
        baseW: 1.06 * S,
        baseH: 0.14 * S,
        baseD: 1.06 * S,
        plinthH: 0.16 * S,
        slewY: 0.30 * S,
        rTurret: 0.23 * S,
        shoulderLocalY: 0.24 * S,
        shoulderFwdZ: 0.06 * S,
        rShoulder: 0.13 * S,
        upperArmLen: 0.66 * S * reachLength,
        rElbow: 0.105 * S,
        forearmBaseLen: 0.24 * S * reachLength,
        forearmTipLen: 0.34 * S * reachLength,
        rWrist: 0.072 * S,
        wristLen: 0.15 * S,
        rFlange: 0.062 * S
    });

    const matBody = makeMat('mat_arm_body', 'primary_surface', {
        color: pal.body, roughness: 0.36, metalness: 0.14, hdrMetalness: 0.26,
        clearcoat: 0.35, clearcoatRoughness: 0.22, microKind: 'panel_lines',
        weathering: roleProfile.weatheringPreset
    });
    const matFrame = makeMat('mat_arm_frame', 'secondary_trim', {
        color: pal.frame, roughness: 0.44, metalness: 0.48, hdrMetalness: 0.78
    });
    const matServoX = makeMat('mat_arm_servo_x', 'metal_hardware', {
        color: pal.servo, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.88, aoAxis: 'radial_x'
    });
    const matServoY = makeMat('mat_arm_servo_y', 'metal_hardware', {
        color: pal.servo, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.90, aoAxis: 'radial_y'
    });
    const matChrome = makeMat('mat_arm_chrome', 'metal_hardware', {
        color: '#DCE4EC', roughness: 0.18, metalness: 0.58, hdrMetalness: 0.94
    });
    const matBasePad = makeMat('mat_arm_base_pad', 'stone_mineral', {
        color: pal.trim, roughness: 0.88, metalness: 0.04, microKind: 'rubber'
    });
    const matGlass = makeMat('mat_arm_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.48, depthWrite: false
    });
    const matGlow = makeMat('mat_arm_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.cleanroom_white;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_arm_body) matByName.mat_arm_body.color.set(p.body);
        if (matByName.mat_arm_frame) matByName.mat_arm_frame.color.set(p.frame);
        if (matByName.mat_arm_servo_x) matByName.mat_arm_servo_x.color.set(p.servo);
        if (matByName.mat_arm_servo_y) matByName.mat_arm_servo_y.color.set(p.servo);
        if (matByName.mat_arm_base_pad) matByName.mat_arm_base_pad.color.set(p.trim);
        if (matByName.mat_arm_glow) {
            matByName.mat_arm_glow.color.set(g);
            setDayEmissive(matByName.mat_arm_glow, g, 0.35);
            setNightEmissive(matByName.mat_arm_glow, g, 1.55);
        }
    });

    // ---- Static Base Pedestal & Umbilical Ports ----
    const baseFootGeo = makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.035 * S, 2, 2.5);
    const baseSlab = markNamedPart(makeMesh('arm_base_slab', baseFootGeo, matBasePad));
    baseSlab.position.set(0, L.baseH * 0.5, 0);
    animGroup.add(baseSlab);
    baseFootGeo.dispose();

    const plinthGeo = makeLatheProfile([
        [0, 0], [0.33 * S, 0], [0.33 * S, 0.03 * S], [0.28 * S, 0.045 * S],
        [0.26 * S, L.plinthH - 0.02 * S], [0.24 * S, L.plinthH], [0, L.plinthH]
    ], 20);
    const basePlinth = markNamedPart(makeMesh('arm_base_plinth', bakeConvexEdgeHighlight(plinthGeo), matFrame));
    basePlinth.position.set(0, L.baseH - 0.01 * S, 0);
    animGroup.add(basePlinth);
    plinthGeo.dispose();

    const anchorBoltGeo = makeRoundedBox(0.055 * S, 0.032 * S, 0.055 * S, 0.010 * S, 1, 2.5);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const bolt = makeMesh(`arm_anchor_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, anchorBoltGeo, matChrome);
            bolt.position.set(sx * (L.baseW * 0.41), L.baseH + 0.012 * S, sz * (L.baseD * 0.41));
            animGroup.add(bolt);
        }
    }
    anchorBoltGeo.dispose();

    const umbilicalGeo = makeLatheProfile([
        [0, 0], [0.07 * S, 0], [0.07 * S, 0.025 * S], [0.052 * S, 0.025 * S], [0.052 * S, 0.095 * S], [0, 0.095 * S]
    ], 12);
    for (const sx of [-1, 1]) {
        const portMesh = makeMesh(`arm_umbilical_port_${sx > 0 ? 'l' : 'r'}`, umbilicalGeo, matFrame);
        portMesh.rotation.x = -Math.PI * 0.5;
        portMesh.position.set(sx * 0.18 * S, L.baseH * 0.62, -L.baseD * 0.47);
        animGroup.add(portMesh);
    }
    umbilicalGeo.dispose();

    if (hasTelemetryConsole) {
        const consoleStandGeo = makeRoundedBox(0.24 * S, 0.18 * S, 0.22 * S, 0.022 * S, 2, 2.5);
        const consoleStand = markNamedPart(makeMesh('arm_telemetry_console', bakeConvexEdgeHighlight(consoleStandGeo), matFrame));
        consoleStand.position.set(-0.37 * S, L.baseH + 0.08 * S, -0.35 * S);
        animGroup.add(consoleStand);
        consoleStandGeo.dispose();

        const screenBezelGeo = makeRecessedPanel(0.20 * S, 0.12 * S, 0.04 * S, 0.016 * S, 0.012 * S, 0.006 * S, { upAxis: '+z' });
        const screenBezel = makeMesh('arm_console_bezel', screenBezelGeo, matBody);
        screenBezel.position.set(-0.37 * S, L.baseH + 0.11 * S, -0.24 * S);
        animGroup.add(screenBezel);
        screenBezelGeo.dispose();

        const matTelemetry = makeCanvasDecal('mat_arm_telemetry_ui', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#0F151D';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = glowHex;
            ctx2d.lineWidth = 6;
            ctx2d.strokeRect(12, 12, w - 24, h - 24);
            ctx2d.fillStyle = glowHex;
            ctx2d.font = 'bold 44px monospace';
            ctx2d.fillText('6-DOF LAB', 32, 74, w - 64);
            ctx2d.fillStyle = '#DCE4EC';
            ctx2d.font = 'bold 28px monospace';
            ctx2d.fillText('J1..J6: LOCKED', 32, 134, w - 64);
            ctx2d.fillStyle = '#3FB950';
            ctx2d.fillRect(32, 166, w * 0.56, 26);
            ctx2d.fillStyle = '#253140';
            ctx2d.fillRect(32 + w * 0.58, 166, w * 0.24, 26);
        }, {
            width: 512, height: 256, transparent: false,
            dayEmissive: glowHex, dayEmissiveIntensity: 0.32,
            nightEmissive: glowHex, nightEmissiveIntensity: 1.25
        });
        mountSurfaceDecal('arm_console_screen', screenBezel, matTelemetry, [0.165 * S, 0.088 * S], {
            face: '+z', insideRecess: true, recessDepth: 0.011 * S, surfaceOffset: 0.004 * S, parent: animGroup
        });

        const eStopBaseGeo = makeLatheProfile([[0, 0], [0.036 * S, 0], [0.036 * S, 0.025 * S], [0.024 * S, 0.025 * S], [0.024 * S, 0.05 * S], [0, 0.05 * S]], 12);
        const eStopBase = makeMesh('arm_estop_base', eStopBaseGeo, matChrome);
        eStopBase.position.set(-0.37 * S, L.baseH + 0.165 * S, -0.35 * S);
        animGroup.add(eStopBase);
        eStopBaseGeo.dispose();

        const beaconCap = makeMesh('arm_console_beacon', new THREE.SphereGeometry(0.032 * S, 10, 8), matGlow, false);
        beaconCap.position.set(-0.37 * S, L.baseH + 0.22 * S, -0.35 * S);
        animGroup.add(beaconCap);

        const conduitGeo = makeTaperedTube([
            [-0.27 * S, L.baseH + 0.05 * S, -0.34 * S],
            [-0.22 * S, L.baseH + 0.04 * S, -0.22 * S],
            [-0.18 * S, L.baseH + 0.05 * S, -0.10 * S]
        ], 0.024 * S, 12, 8);
        animGroup.add(makeMesh('arm_console_conduit', conduitGeo, matBasePad));
        conduitGeo.dispose();
    }

    // ---- Axis 1: Turret Yaw Pivot (Y-axis 360 deg) ----
    const turretYawPivot = markNamedPart(mountPivotAtLocal('turret_yaw_pivot', animGroup, [0, L.slewY, 0], {
        role: 'turret_yaw', order: 'YXZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 4, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));

    const slewRingGeo = makeLatheProfile([
        [0, -0.015 * S], [L.rTurret + 0.02 * S, -0.015 * S], [L.rTurret + 0.02 * S, 0.045 * S],
        [L.rTurret, 0.065 * S], [0, 0.065 * S]
    ], 22);
    turretYawPivot.add(markNamedPart(makeMesh('arm_slew_ring', slewRingGeo, matServoY)));
    slewRingGeo.dispose();

    const statusHaloGeo = new THREE.TorusGeometry(L.rTurret + 0.008 * S, 0.012 * S, 8, 24);
    statusHaloGeo.rotateX(Math.PI * 0.5);
    const statusHalo = makeMesh('arm_turret_status_ring', statusHaloGeo, matGlow, false);
    statusHalo.position.set(0, 0.052 * S, 0);
    turretYawPivot.add(statusHalo);
    statusHaloGeo.dispose();

    const turretBodyGeo = makeRoundedBox(0.38 * S, 0.22 * S, 0.42 * S, 0.04 * S, 2, 2.55, 0.92);
    const turretBody = markNamedPart(makeMesh('arm_turret_housing', bakeConvexEdgeHighlight(turretBodyGeo), matBody));
    turretBody.position.set(0, 0.14 * S, -0.03 * S);
    turretYawPivot.add(turretBody);
    turretBodyGeo.dispose();

    const cheekGeo = makeRoundedBox(0.065 * S, 0.22 * S, 0.24 * S, 0.018 * S, 2, 2.5);
    for (const sx of [-1, 1]) {
        const cheek = makeMesh(`arm_shoulder_clevis_${sx > 0 ? 'l' : 'r'}`, bakeConvexEdgeHighlight(cheekGeo), matFrame);
        cheek.position.set(sx * 0.165 * S, L.shoulderLocalY - 0.02 * S, L.shoulderFwdZ - 0.01 * S);
        turretYawPivot.add(cheek);
    }
    cheekGeo.dispose();

    const counterBlockGeo = makeRoundedBox(0.28 * S, 0.16 * S, 0.16 * S, 0.022 * S, 2, 2.5);
    const counterBlock = makeMesh('arm_turret_counterweight', bakeConvexEdgeHighlight(counterBlockGeo), matFrame);
    counterBlock.position.set(0, 0.16 * S, -0.22 * S);
    turretYawPivot.add(counterBlock);
    counterBlockGeo.dispose();

    const matDial = makeCanvasDecal('mat_arm_pressure_dial', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#141922';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2); ctx2d.stroke();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 12;
        ctx2d.beginPath(); ctx2d.moveTo(w * 0.5, h * 0.5); ctx2d.lineTo(w * 0.74, h * 0.28); ctx2d.stroke();
        ctx2d.fillStyle = '#DCE4EC';
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, 16, 0, Math.PI * 2); ctx2d.fill();
    }, {
        width: 256, height: 256, clipCircle: true,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.25
    });
    const dialHousingGeo = makeLatheProfile([[0, 0], [0.068 * S, 0], [0.068 * S, 0.032 * S], [0.060 * S, 0.038 * S], [0, 0.038 * S]], 16);
    dialHousingGeo.rotateX(-Math.PI * 0.5);
    const dialHousing = makeMesh('arm_rear_gauge_cap', dialHousingGeo, matChrome);
    dialHousing.position.set(0, 0.16 * S, -0.295 * S);
    turretYawPivot.add(dialHousing);
    dialHousingGeo.dispose();
    mountSurfaceDecal('arm_rear_gauge_face', dialHousing, matDial, [0.105 * S, 0.105 * S], {
        face: '-z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: turretYawPivot
    });

    // ---- Axis 2: Shoulder Pitch Pivot (X-axis) ----
    const shoulderPitchPivot = markNamedPart(mountPivotAtLocal('shoulder_pitch_pivot', turretYawPivot, [0, L.shoulderLocalY, L.shoulderFwdZ], {
        role: 'shoulder_pitch', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-75, 65] }
    }));
    const shoulderOffset = makeOffsetGroup(shoulderPitchPivot, 'shoulder_pose_offset', { rot: [-0.26, 0, 0] });

    const shoulderDrumGeo = makeLatheProfile([
        [0, -0.19 * S], [L.rShoulder, -0.19 * S], [L.rShoulder, 0.19 * S], [0, 0.19 * S]
    ], 18);
    shoulderDrumGeo.rotateZ(Math.PI * 0.5);
    shoulderOffset.add(markNamedPart(makeMesh('arm_shoulder_drum', shoulderDrumGeo, matServoX)));
    shoulderDrumGeo.dispose();

    const upperArmGeo = makeRoundedBox(0.18 * S, L.upperArmLen + 0.06 * S, 0.19 * S, 0.036 * S, 2, 2.55, 0.86);
    const upperArmMesh = markNamedPart(makeMesh('arm_upper_boom', bakeConvexEdgeHighlight(upperArmGeo), matBody));
    upperArmMesh.position.set(0, L.upperArmLen * 0.5, 0);
    shoulderOffset.add(upperArmMesh);
    upperArmGeo.dispose();

    const upperRailGeo = makeRecessedPanel(0.032 * S, L.upperArmLen * 0.56, 0.11 * S, 0.016 * S, 0.012 * S, 0.006 * S, { upAxis: '+x' });
    const upperRailL = makeMesh('arm_upper_panel_l', upperRailGeo, matFrame);
    upperRailL.position.set(0.088 * S, L.upperArmLen * 0.50, 0);
    shoulderOffset.add(upperRailL);
    upperRailGeo.dispose();

    const upperRailGeoR = makeRecessedPanel(0.032 * S, L.upperArmLen * 0.56, 0.11 * S, 0.016 * S, 0.012 * S, 0.006 * S, { upAxis: '-x' });
    const upperRailR = makeMesh('arm_upper_panel_r', upperRailGeoR, matFrame);
    upperRailR.position.set(-0.088 * S, L.upperArmLen * 0.50, 0);
    shoulderOffset.add(upperRailR);
    upperRailGeoR.dispose();

    const matStencil = makeCanvasDecal('mat_arm_stencil', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.fillStyle = '#1B2028';
        ctx2d.fillRect(18, 24, w - 36, h - 48);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 8;
        ctx2d.strokeRect(24, 30, w - 48, h - 60);
        ctx2d.fillStyle = '#F2F6FA';
        ctx2d.font = 'bold 64px sans-serif';
        ctx2d.fillText('AX-06 LAB', 52, 134, w - 104);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 34px monospace';
        ctx2d.fillText('ISO-CLASS 5 PRECISION', 52, 190, w - 104);
    }, {
        width: 512, height: 256,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.95
    });
    mountSurfaceDecal('arm_stencil_front', upperArmMesh, matStencil, [0.13 * S, 0.07 * S], {
        face: '+z', offsetUV: [0, 0.02 * S], surfaceOffset: 0.0045 * S, parent: shoulderOffset
    });

    buildTelescopingPiston(
        'shoulder_actuator',
        turretYawPivot, [0, L.shoulderLocalY - 0.08 * S, -0.14 * S],
        shoulderOffset, [0, L.upperArmLen * 0.44, -0.095 * S],
        [0.036 * S, 0.020 * S],
        { cylinder: matFrame, rod: matChrome },
        { embed: 0.015 * S, maxStrokeRatio: 1.55 }
    );

    // ---- Axis 3: Elbow Pitch Pivot (X-axis) ----
    const elbowPitchPivot = markNamedPart(mountPivotAtLocal('elbow_pitch_pivot', shoulderOffset, [0, L.upperArmLen, 0], {
        role: 'elbow_pitch', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-110, 115] }
    }));
    const elbowOffset = makeOffsetGroup(elbowPitchPivot, 'elbow_pose_offset', { rot: [1.02, 0, 0] });

    const elbowDrumGeo = makeLatheProfile([
        [0, -0.145 * S], [L.rElbow, -0.145 * S], [L.rElbow, 0.145 * S], [0, 0.145 * S]
    ], 18);
    elbowDrumGeo.rotateZ(Math.PI * 0.5);
    elbowOffset.add(markNamedPart(makeMesh('arm_elbow_drum', elbowDrumGeo, matServoX)));
    elbowDrumGeo.dispose();

    const elbowCapGeo = makeRoundedBox(0.15 * S, 0.16 * S, 0.20 * S, 0.032 * S, 2, 2.5);
    const elbowCap = makeMesh('arm_elbow_housing', bakeConvexEdgeHighlight(elbowCapGeo), matBody);
    elbowCap.position.set(0, 0.03 * S, -0.03 * S);
    elbowOffset.add(elbowCap);
    elbowCapGeo.dispose();

    const forearmBaseGeo = makeLatheProfile([
        [0, 0], [0.092 * S, 0], [0.088 * S, L.forearmBaseLen * 0.78], [0.078 * S, L.forearmBaseLen], [0, L.forearmBaseLen]
    ], 18);
    elbowOffset.add(markNamedPart(makeMesh('arm_forearm_base', bakeConvexEdgeHighlight(forearmBaseGeo), matBody)));
    forearmBaseGeo.dispose();

    buildTelescopingPiston(
        'elbow_actuator',
        shoulderOffset, [0, L.upperArmLen * 0.62, 0.09 * S],
        elbowOffset, [0, L.forearmBaseLen * 0.85, 0.075 * S],
        [0.028 * S, 0.016 * S],
        { cylinder: matFrame, rod: matChrome },
        { embed: 0.014 * S, maxStrokeRatio: 1.65 }
    );

    // ---- Axis 4: Forearm Roll Pivot (Y-axis along forearm centerline) ----
    const forearmRollPivot = markNamedPart(mountPivotAtLocal('forearm_roll_pivot', elbowOffset, [0, L.forearmBaseLen, 0], {
        role: 'forearm_roll', order: 'XYZ', axes: ['y'], limitsDeg: { y: [-180, 180] }
    }));

    const rollCollarGeo = makeLatheProfile([
        [0, -0.015 * S], [0.082 * S, -0.015 * S], [0.082 * S, 0.045 * S], [0.072 * S, 0.06 * S], [0, 0.06 * S]
    ], 18);
    forearmRollPivot.add(markNamedPart(makeMesh('arm_forearm_roll_collar', rollCollarGeo, matServoY)));
    rollCollarGeo.dispose();

    const forearmTubeGeo = makeLatheProfile([
        [0, 0.04 * S], [0.074 * S, 0.04 * S], [0.064 * S, L.forearmTipLen - 0.06 * S], [0.056 * S, L.forearmTipLen], [0, L.forearmTipLen]
    ], 16);
    forearmRollPivot.add(markNamedPart(makeMesh('arm_forearm_tube', bakeConvexEdgeHighlight(forearmTubeGeo), matBody)));
    forearmTubeGeo.dispose();

    const wristForkGeo = makeRoundedBox(0.036 * S, 0.11 * S, 0.095 * S, 0.012 * S, 2, 2.5);
    for (const sx of [-1, 1]) {
        const fork = makeMesh(`arm_wrist_fork_${sx > 0 ? 'l' : 'r'}`, wristForkGeo, matFrame);
        fork.position.set(sx * 0.058 * S, L.forearmTipLen - 0.01 * S, 0);
        forearmRollPivot.add(fork);
    }
    wristForkGeo.dispose();

    // ---- Axis 5: Wrist Pitch Pivot (X-axis) ----
    const wristPitchPivot = markNamedPart(mountPivotAtLocal('wrist_pitch_pivot', forearmRollPivot, [0, L.forearmTipLen, 0], {
        role: 'wrist_pitch', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-120, 120] }
    }));
    const wristOffset = makeOffsetGroup(wristPitchPivot, 'wrist_pose_offset', { rot: [0.82, 0, 0] });

    const wristDrumGeo = makeLatheProfile([
        [0, -0.078 * S], [L.rWrist, -0.078 * S], [L.rWrist, 0.078 * S], [0, 0.078 * S]
    ], 16);
    wristDrumGeo.rotateZ(Math.PI * 0.5);
    wristOffset.add(markNamedPart(makeMesh('arm_wrist_drum', wristDrumGeo, matServoX)));
    wristDrumGeo.dispose();

    const wristNeckGeo = makeLatheProfile([
        [0, 0], [0.058 * S, 0], [0.054 * S, L.wristLen], [0, L.wristLen]
    ], 16);
    wristOffset.add(makeMesh('arm_wrist_neck', wristNeckGeo, matFrame));
    wristNeckGeo.dispose();

    // ---- Axis 6: Tool Roll Pivot (Y-axis continuous flange) ----
    const toolRollPivot = markNamedPart(mountPivotAtLocal('tool_roll_pivot', wristOffset, [0, L.wristLen, 0], {
        role: 'tool_roll', order: 'XYZ', axes: ['y'], limitsDeg: { y: [-360, 360] }
    }));

    const flangeGeo = makeLatheProfile([
        [0, -0.01 * S], [L.rFlange, -0.01 * S], [L.rFlange, 0.032 * S], [L.rFlange * 0.88, 0.042 * S], [0, 0.042 * S]
    ], 18);
    toolRollPivot.add(markNamedPart(makeMesh('arm_tool_flange', flangeGeo, matServoY)));
    flangeGeo.dispose();

    const toolLedGeo = new THREE.TorusGeometry(L.rFlange * 0.94, 0.008 * S, 8, 20);
    toolLedGeo.rotateX(Math.PI * 0.5);
    const toolLed = makeMesh('arm_tool_led_ring', toolLedGeo, matGlow, false);
    toolLed.position.set(0, 0.034 * S, 0);
    toolRollPivot.add(toolLed);
    toolLedGeo.dispose();

    let toolTipY = 0.24 * S;

    if (endEffector === 'precision_gripper') {
        const railHousingGeo = makeRoundedBox(0.19 * S, 0.068 * S, 0.088 * S, 0.014 * S, 2, 2.5);
        const railHousing = markNamedPart(makeMesh('arm_gripper_body', bakeConvexEdgeHighlight(railHousingGeo), matFrame));
        railHousing.position.set(0, 0.068 * S, 0);
        toolRollPivot.add(railHousing);
        railHousingGeo.dispose();

        const guideRailGeo = makeRoundedBox(0.17 * S, 0.016 * S, 0.022 * S, 0.004 * S, 1, 2.5);
        const guideRail = makeMesh('arm_gripper_rail', guideRailGeo, matChrome);
        guideRail.position.set(0, 0.104 * S, 0);
        toolRollPivot.add(guideRail);
        guideRailGeo.dispose();

        const jawBaseGeo = makeRoundedBox(0.032 * S, 0.115 * S, 0.042 * S, 0.008 * S, 2, 2.5);
        const jawPadGeo = makeRoundedBox(0.018 * S, 0.075 * S, 0.036 * S, 0.005 * S, 1, 2.5);
        for (const sx of [-1, 1]) {
            const jaw = makeMesh(`arm_gripper_jaw_${sx > 0 ? 'l' : 'r'}`, bakeConvexEdgeHighlight(jawBaseGeo), matBody);
            jaw.position.set(sx * 0.064 * S, 0.158 * S, 0);
            toolRollPivot.add(jaw);

            const pad = makeMesh(`arm_gripper_pad_${sx > 0 ? 'l' : 'r'}`, jawPadGeo, matBasePad);
            pad.position.set(sx * 0.044 * S, 0.175 * S, 0);
            toolRollPivot.add(pad);
        }
        jawBaseGeo.dispose();
        jawPadGeo.dispose();
        toolTipY = 0.22 * S;
    } else if (endEffector === 'pipette_probe') {
        const manifoldGeo = makeRoundedBox(0.11 * S, 0.075 * S, 0.11 * S, 0.018 * S, 2, 2.5);
        const manifold = markNamedPart(makeMesh('arm_pipette_manifold', bakeConvexEdgeHighlight(manifoldGeo), matFrame));
        manifold.position.set(0, 0.072 * S, 0);
        toolRollPivot.add(manifold);
        manifoldGeo.dispose();

        const barrelGeo = makeLatheProfile([
            [0, 0.10 * S], [0.036 * S, 0.10 * S], [0.036 * S, 0.22 * S], [0.018 * S, 0.25 * S], [0, 0.25 * S]
        ], 16);
        toolRollPivot.add(markNamedPart(makeMesh('arm_pipette_barrel', barrelGeo, matGlass, false)));
        barrelGeo.dispose();

        const reagentGeo = makeLatheProfile([
            [0, 0.12 * S], [0.025 * S, 0.12 * S], [0.025 * S, 0.20 * S], [0, 0.20 * S]
        ], 12);
        toolRollPivot.add(makeMesh('arm_pipette_reagent', reagentGeo, matGlow, false));
        reagentGeo.dispose();

        const needleGeo = makeLatheProfile([
            [0, 0.24 * S], [0.014 * S, 0.24 * S], [0.008 * S, 0.34 * S], [0, 0.35 * S]
        ], 12);
        toolRollPivot.add(makeMesh('arm_pipette_needle', needleGeo, matChrome));
        needleGeo.dispose();
        toolTipY = 0.35 * S;
    } else {
        const scannerHeadGeo = makeRecessedPanel(0.14 * S, 0.09 * S, 0.14 * S, 0.018 * S, 0.018 * S, 0.008 * S, { upAxis: '+y' });
        const scannerHead = markNamedPart(makeMesh('arm_laser_scanner_head', bakeConvexEdgeHighlight(scannerHeadGeo), matBody));
        scannerHead.position.set(0, 0.08 * S, 0);
        toolRollPivot.add(scannerHead);
        scannerHeadGeo.dispose();

        const lensGeo = makeLatheProfile([
            [0, 0], [0.042 * S, 0], [0.042 * S, 0.024 * S], [0.032 * S, 0.034 * S], [0, 0.034 * S]
        ], 16);
        const lensBezel = makeMesh('arm_laser_lens_bezel', lensGeo, matFrame);
        lensBezel.position.set(0, 0.115 * S, 0);
        toolRollPivot.add(lensBezel);
        lensGeo.dispose();

        const emitterLens = makeMesh('arm_laser_emitter', new THREE.SphereGeometry(0.028 * S, 12, 8), matGlow, false);
        emitterLens.position.set(0, 0.145 * S, 0);
        toolRollPivot.add(emitterLens);

        const guardGeo = makeRoundedBox(0.022 * S, 0.068 * S, 0.11 * S, 0.006 * S, 1, 2.5);
        for (const sx of [-1, 1]) {
            const guard = makeMesh(`arm_scanner_guard_${sx > 0 ? 'l' : 'r'}`, guardGeo, matFrame);
            guard.position.set(sx * 0.072 * S, 0.11 * S, 0);
            toolRollPivot.add(guard);
        }
        guardGeo.dispose();
        toolTipY = 0.175 * S;
    }

    // ---- Standard Hardware Sockets & Analytical Colliders ----
    addSocket('claw_tip', toolRollPivot, [0, toolTipY, 0], [0, 0, 0], { accepts: ['tool', 'pickup', 'vfx_muzzle'] });
    addSocket('port_a', animGroup, [0.18 * S, L.baseH * 0.62, -L.baseD * 0.56], [0, Math.PI, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [-0.18 * S, L.baseH * 0.62, -L.baseD * 0.56], [0, Math.PI, 0], { accepts: ['pipe_port'] });

    addAutoCollider([baseSlab, basePlinth, turretBody], { name: 'col_arm_base_turret', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider(upperArmMesh, { name: 'col_arm_upper_boom', type: 'capsule', parentNode: shoulderOffset, axis: 'y', layer: 'mechanism' });
    addAutoCollider(forearmRollPivot, { name: 'col_arm_forearm_wrist', type: 'capsule', parentNode: elbowOffset, axis: 'y', layer: 'mechanism' });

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