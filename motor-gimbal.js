// Asset: motor_gimbal | Pack: factory_pack | OpenPoly3D V1.0 Recipe
// Blueprint: 3-Axis Industrial Servo Motor Gimbal (16C_precision_machinery / rotary_mechanism)
// Hierarchy: animGroup -> turret_yaw_pivot [Y] -> ring_outer_pivot [X] -> ring_inner_pivot [Z]

export const meta = {
    id: 'motor_gimbal',
    name: 'Motor Gimbal',
    pack: 'factory_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.72, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'pipe_ports', 'gimbal_stabilizer'],
    sceneTags: ['gimbal', 'motor', 'servo', 'machinery', 'factory', 'optics', 'industrial'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'industrial_slate', options: ['industrial_slate', 'aerospace_white', 'hazard_amber'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        armSpan: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 },
        hasSensorPayload: { type: 'boolean', group: 'structure', default: true },
        hasProtectiveCage: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Industrial 3-Axis Servo',
            values: { colorway: 'industrial_slate', accentColor: '', armSpan: 1.0, hasSensorPayload: true, hasProtectiveCage: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Bare Mount',
            values: { colorway: 'aerospace_white', accentColor: '', armSpan: 0.85, hasSensorPayload: false, hasProtectiveCage: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Heavy Wide-Span Rig',
            values: { colorway: 'hazard_amber', accentColor: '', armSpan: 1.2, hasSensorPayload: true, hasProtectiveCage: true, nightMode: false, scale: 1.18 }
        },
        night_or_state: {
            label: 'Night Active Telemetry',
            values: { colorway: 'industrial_slate', accentColor: '#00E5FF', armSpan: 1.05, hasSensorPayload: true, hasProtectiveCage: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Open Aerospace Gimbal',
            values: { colorway: 'aerospace_white', accentColor: '#FF9E2C', armSpan: 1.1, hasSensorPayload: true, hasProtectiveCage: false, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['servo_motor_drive', 'optical_lidar_turret', 'conveyor_sorter_arm', 'industrial_control_console'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal,
        makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeRecessedPanel, makeTaperedTube,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['industrial_slate', 'aerospace_white', 'hazard_amber'], 'industrial_slate');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const armSpan = clamp(options.armSpan, 0.85, 1.2, 1.0);
    const hasSensorPayload = options.hasSensorPayload !== undefined ? Boolean(options.hasSensorPayload) : true;
    const hasProtectiveCage = options.hasProtectiveCage !== undefined ? Boolean(options.hasProtectiveCage) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, armSpan, hasSensorPayload, hasProtectiveCage, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        industrial_slate: { housing: '#3F4854', trim: '#282E38', rotor: '#D4A24C', base: '#2B303A', rubber: '#1F2329', payload: '#4D5766', glow: '#00E5FF' },
        aerospace_white: { housing: '#DDE4EC', trim: '#3D4652', rotor: '#B8C4D0', base: '#343B46', rubber: '#22262E', payload: '#C8D3DF', glow: '#2F6FD6' },
        hazard_amber: { housing: '#D6922B', trim: '#2E333B', rotor: '#B8C4D0', base: '#272C34', rubber: '#1D2127', payload: '#3E4652', glow: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.industrial_slate;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        armSpan,
        footH: 0.045 * S,
        baseW: 0.90 * S,
        baseH: 0.14 * S,
        baseD: 0.82 * S,
        baseTopY: 0.175 * S,
        pedestalH: 0.34 * S,
        rPedestal: 0.23 * S,
        yawY: 0.54 * S,
        rYawMotor: 0.165 * S,
        yokeHalfW: 0.34 * S * armSpan,
        yokeBarY: 0.09 * S,
        yokeBarH: 0.082 * S,
        pitchRelY: 0.46 * S * (0.86 + 0.14 * armSpan),
        rPitchMotor: 0.095 * S,
        cradleHalfW: 0.34 * S * armSpan - 0.088 * S,
        rollArmBackZ: 0.25 * S * armSpan,
        rRollMotor: 0.088 * S,
        trayDropY: 0.135 * S,
        camW: 0.22 * S,
        camH: 0.19 * S,
        camD: 0.25 * S,
        rLens: 0.072 * S,
        rDial: 0.056 * S
    });

    const matHousing = makeMat('mat_gimbal_housing', 'primary_surface', {
        color: pal.housing, roughness: 0.36, metalness: 0.48, hdrMetalness: 0.80,
        microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
    });
    const matTrim = makeMat('mat_gimbal_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.46, metalness: 0.44, hdrMetalness: 0.72
    });
    const matBase = makeMat('mat_gimbal_base', 'stone_mineral', {
        color: pal.base, roughness: 0.64, metalness: 0.22, hdrMetalness: 0.42
    });
    const matRubber = makeMat('mat_gimbal_rubber', 'secondary_trim', {
        color: pal.rubber, roughness: 0.88, metalness: 0.02, microKind: 'rubber'
    });
    const matHardware = makeMat('mat_gimbal_hardware', 'metal_hardware', {
        color: pal.rotor, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.90
    });
    const matRotorY = makeMat('mat_gimbal_rotor_y', 'metal_hardware', {
        color: pal.rotor, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.90, aoAxis: 'radial_y'
    });
    const matRotorX = makeMat('mat_gimbal_rotor_x', 'metal_hardware', {
        color: pal.rotor, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.90, aoAxis: 'radial_x'
    });
    const matRotorZ = makeMat('mat_gimbal_rotor_z', 'metal_hardware', {
        color: pal.rotor, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.90, aoAxis: 'radial_z'
    });
    const matPayload = makeMat('mat_gimbal_payload', 'primary_surface', {
        color: pal.payload, roughness: 0.34, metalness: 0.46, hdrMetalness: 0.78, microKind: 'knurled_grip'
    });
    const matGlass = makeMat('mat_gimbal_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.18,
        transparent: true, opacity: 0.42, depthWrite: false, side: THREE.FrontSide
    });
    const matLensCore = makeMat('mat_gimbal_lens_core', 'metal_hardware', {
        color: '#172E44', roughness: 0.12, metalness: 0.54, hdrMetalness: 0.88
    });
    const matGlow = makeMat('mat_gimbal_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.32,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.32,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.industrial_slate;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_gimbal_housing) matByName.mat_gimbal_housing.color.set(p.housing);
        if (matByName.mat_gimbal_trim) matByName.mat_gimbal_trim.color.set(p.trim);
        if (matByName.mat_gimbal_base) matByName.mat_gimbal_base.color.set(p.base);
        if (matByName.mat_gimbal_payload) matByName.mat_gimbal_payload.color.set(p.payload);
        for (const k of ['mat_gimbal_hardware', 'mat_gimbal_rotor_y', 'mat_gimbal_rotor_x', 'mat_gimbal_rotor_z']) {
            if (matByName[k]) matByName[k].color.set(p.rotor);
        }
        if (matByName.mat_gimbal_glow) {
            matByName.mat_gimbal_glow.color.set(g);
            setDayEmissive(matByName.mat_gimbal_glow, g, 0.32);
            setNightEmissive(matByName.mat_gimbal_glow, g, 1.55);
        }
    });

    // ---- 1. Static Pedestal & Vibration-Isolated Base ----
    const footGeo = makeLatheProfile([
        [0, 0], [0.092 * S, 0], [0.098 * S, 0.016 * S], [0.082 * S, L.footH], [0, L.footH]
    ], 12);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const foot = makeMesh(`gimbal_foot_pad_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
            foot.position.set(sx * (L.baseW * 0.38), 0, sz * (L.baseD * 0.36));
            animGroup.add(foot);
        }
    }
    footGeo.dispose();

    const basePlate = markNamedPart(makeMesh(
        'gimbal_base_plate',
        bakeConvexEdgeHighlight(makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.028 * S, 2, 2.45)),
        matBase
    ));
    basePlate.position.set(0, L.footH + L.baseH * 0.5 - 0.010 * S, 0);
    animGroup.add(basePlate);

    const boltGeo = makeLatheProfile([
        [0, 0], [0.036 * S, 0], [0.036 * S, 0.024 * S], [0.026 * S, 0.032 * S], [0, 0.032 * S]
    ], 6);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const bolt = makeMesh(`gimbal_base_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matHardware);
            bolt.position.set(sx * (L.baseW * 0.38), L.baseTopY - 0.004 * S, sz * (L.baseD * 0.36));
            animGroup.add(bolt);
        }
    }
    boltGeo.dispose();

    const pedestalGeo = makeLatheProfile([
        [0, 0],
        [L.rPedestal * 1.18, 0],
        [L.rPedestal * 1.18, 0.055 * S],
        [L.rPedestal * 1.02, 0.085 * S],
        [L.rPedestal * 0.94, 0.25 * S],
        [L.rPedestal * 1.05, 0.28 * S],
        [L.rPedestal * 1.05, L.pedestalH],
        [0, L.pedestalH]
    ], 16);
    const pedestal = markNamedPart(makeMesh('gimbal_pedestal_column', bakeConvexEdgeHighlight(pedestalGeo), matTrim));
    pedestal.position.set(0, L.baseTopY - 0.015 * S, 0);
    animGroup.add(pedestal);
    pedestalGeo.dispose();

    const ctrlBox = markNamedPart(makeMesh(
        'gimbal_control_box',
        makeRecessedPanel(0.30 * S, 0.19 * S, 0.14 * S, 0.022 * S, 0.016 * S, 0.010 * S, { upAxis: '+z' }),
        matHousing
    ));
    ctrlBox.position.set(0, L.baseTopY + 0.13 * S, L.rPedestal * 0.88);
    animGroup.add(ctrlBox);

    const matScreen = makeCanvasDecal('mat_gimbal_screen', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#101820';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 34px monospace';
        ctx2d.fillText('3-AXIS SERVO', 24, 58, w - 48);
        ctx2d.fillStyle = '#DCE4EC';
        ctx2d.font = 'bold 26px monospace';
        ctx2d.fillText('Y:000 P:000 R:000', 24, 108, w - 48);
        ctx2d.fillStyle = '#3FB950';
        ctx2d.fillRect(24, 134, w * 0.56, 20);
        ctx2d.fillStyle = '#2A3440';
        ctx2d.fillRect(24 + w * 0.58, 134, w * 0.24, 20);
    }, {
        width: 384, height: 192, transparent: false,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.20
    });
    mountSurfaceDecal('gimbal_status_screen', ctrlBox, matScreen, [0.23 * S, 0.115 * S], {
        face: '+z', insideRecess: true, recessDepth: 0.014 * S, surfaceOffset: 0.004 * S, parent: animGroup
    });

    const dialGeo = makeLatheProfile([
        [0, 0], [L.rDial, 0], [L.rDial, 0.030 * S], [L.rDial * 0.88, 0.036 * S], [0, 0.036 * S]
    ], 14);
    dialGeo.rotateX(Math.PI * 0.5);
    const dialBody = makeMesh('gimbal_encoder_dial', dialGeo, matHardware);
    dialBody.position.set(0.24 * S, L.baseTopY + 0.13 * S, L.rPedestal * 0.72);
    animGroup.add(dialBody);
    dialGeo.dispose();

    const matDialFace = makeCanvasDecal('mat_gimbal_dial', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#181E27';
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.48, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.40, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 12;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.5);
        ctx2d.lineTo(w * 0.76, h * 0.30);
        ctx2d.stroke();
    }, {
        width: 256, height: 256, clipCircle: true,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.10
    });
    mountSurfaceDecal('gimbal_encoder_decal', dialBody, matDialFace, [L.rDial * 1.56, L.rDial * 1.56], {
        face: '+z', shape: 'circle', surfaceOffset: 0.004 * S, parent: animGroup
    });

    const finGeo = makeRoundedBox(0.32 * S, 0.024 * S, 0.068 * S, 0.006 * S, 1, 2.5);
    for (let i = 0; i < 4; i++) {
        const fin = makeMesh(`gimbal_rear_fin_${i + 1}`, finGeo, matHousing);
        fin.position.set(0, L.baseTopY + 0.065 * S + i * 0.056 * S, -(L.rPedestal + 0.012 * S));
        animGroup.add(fin);
    }
    finGeo.dispose();

    const jBox = markNamedPart(makeMesh(
        'gimbal_junction_box',
        makeRoundedBox(0.14 * S, 0.16 * S, 0.20 * S, 0.016 * S, 2, 2.4),
        matHousing
    ));
    jBox.position.set(-(L.rPedestal + 0.05 * S), L.baseTopY + 0.095 * S, -0.04 * S);
    animGroup.add(jBox);

    const cableGeo = makeTaperedTube([
        [-(L.rPedestal + 0.06 * S), L.baseTopY + 0.16 * S, -0.04 * S],
        [-(L.rPedestal + 0.14 * S), L.baseTopY + 0.25 * S, -0.10 * S],
        [-(L.rPedestal + 0.06 * S), L.baseTopY + 0.30 * S, -0.14 * S],
        [-(L.rPedestal * 0.72), L.baseTopY + 0.27 * S, -0.08 * S]
    ], 0.018 * S, 14, 8);
    animGroup.add(makeMesh('gimbal_power_cable', cableGeo, matRubber));
    cableGeo.dispose();

    const flangeGeo = makeLatheProfile([
        [0, 0], [0.068 * S, 0], [0.068 * S, 0.024 * S], [0.048 * S, 0.024 * S], [0.048 * S, 0.12 * S], [0, 0.12 * S]
    ], 12);
    for (const sgn of [-1, 1]) {
        const port = makeMesh(`gimbal_pipe_flange_${sgn > 0 ? 'l' : 'r'}`, flangeGeo, matTrim);
        port.rotation.z = -sgn * Math.PI * 0.5;
        port.position.set(sgn * (L.baseW * 0.44), L.footH + L.baseH * 0.5, 0.06 * S);
        animGroup.add(port);
    }
    flangeGeo.dispose();

    const beaconBase = makeMesh(
        'gimbal_beacon_base',
        makeLatheProfile([[0, 0], [0.042 * S, 0], [0.042 * S, 0.025 * S], [0.032 * S, 0.038 * S], [0, 0.038 * S]], 10),
        matTrim
    );
    beaconBase.position.set(0.32 * S, L.baseTopY - 0.005 * S, -0.26 * S);
    const beaconDome = makeMesh('gimbal_status_beacon', new THREE.SphereGeometry(0.034 * S, 10, 8), matGlow, false);
    beaconDome.position.set(0.32 * S, L.baseTopY + 0.044 * S, -0.26 * S);
    animGroup.add(beaconBase, beaconDome);

    // ---- 2. Axis 1: Yaw Servo & U-Yoke (turret_yaw_pivot [Y]) ----
    const turretYawPivot = markNamedPart(mountPivotAtLocal('turret_yaw_pivot', animGroup, [0, L.yawY, 0], {
        role: 'turret_yaw', order: 'YXZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 6, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));

    const yawDrumGeo = makeLatheProfile([
        [0, -0.065 * S], [L.rYawMotor * 0.92, -0.065 * S], [L.rYawMotor, -0.048 * S],
        [L.rYawMotor, 0.048 * S], [L.rYawMotor * 0.88, 0.065 * S], [0, 0.065 * S]
    ], 18);
    turretYawPivot.add(markNamedPart(makeMesh('gimbal_yaw_motor_drum', bakeConvexEdgeHighlight(yawDrumGeo), matRotorY)));
    yawDrumGeo.dispose();

    const yokeBar = markNamedPart(makeMesh(
        'gimbal_yaw_yoke_base',
        bakeConvexEdgeHighlight(makeRoundedBox(L.yokeHalfW * 2 + 0.08 * S, L.yokeBarH, 0.16 * S, 0.022 * S, 2, 2.4)),
        matHousing
    ));
    yokeBar.position.set(0, L.yokeBarY, 0);
    turretYawPivot.add(yokeBar);

    const armH = L.pitchRelY - L.yokeBarY + 0.065 * S;
    const armPts = [
        [-0.075 * S, -0.02 * S],
        [0.075 * S, -0.02 * S],
        [0.056 * S, armH],
        [-0.056 * S, armH]
    ];
    const yokeArmGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(armPts, 0.064 * S, 0.012 * S, { axis: 'x', cornerRadius: 0.022 * S, bevelSegments: 2 }));
    const collarGeo = makeLatheProfile([
        [0, -0.045 * S], [0.068 * S, -0.045 * S], [0.068 * S, 0.045 * S], [0, 0.045 * S]
    ], 14);
    collarGeo.rotateZ(Math.PI * 0.5);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const arm = markNamedPart(makeMesh(`gimbal_yoke_arm_${tag}`, yokeArmGeo, matHousing));
        arm.position.set(sgn * L.yokeHalfW, L.yokeBarY + 0.01 * S, 0);
        turretYawPivot.add(arm);

        const collar = makeMesh(`gimbal_yoke_collar_${tag}`, collarGeo, matTrim);
        collar.position.set(sgn * L.yokeHalfW, L.pitchRelY, 0);
        turretYawPivot.add(collar);

        if (hasProtectiveCage) {
            const cagePts = [
                [sgn * (L.yokeHalfW + 0.02 * S), L.yokeBarY + 0.02 * S, 0.04 * S],
                [sgn * (L.yokeHalfW + 0.11 * S), L.yokeBarY + 0.10 * S, 0.07 * S],
                [sgn * (L.yokeHalfW + 0.12 * S), L.pitchRelY - 0.02 * S, 0.05 * S],
                [sgn * (L.yokeHalfW + 0.02 * S), L.pitchRelY + 0.04 * S, 0.02 * S]
            ];
            const cageGeo = makeTaperedTube(cagePts, 0.016 * S, 14, 8);
            turretYawPivot.add(makeMesh(`gimbal_cage_guard_${tag}`, cageGeo, matTrim));
            cageGeo.dispose();

            const clampGeo = makeRoundedBox(0.05 * S, 0.044 * S, 0.08 * S, 0.008 * S, 1, 2.5);
            const clampMesh = makeMesh(`gimbal_cage_clamp_${tag}`, clampGeo, matHardware);
            clampMesh.position.set(sgn * (L.yokeHalfW + 0.03 * S), L.yokeBarY + 0.04 * S, 0.03 * S);
            turretYawPivot.add(clampMesh);
            clampGeo.dispose();
        }
    }
    yokeArmGeo.dispose();
    collarGeo.dispose();

    // ---- 3. Axis 2: Pitch Servo & Cradle (ring_outer_pivot [X]) ----
    const ringOuterPivot = markNamedPart(mountPivotAtLocal('ring_outer_pivot', turretYawPivot, [0, L.pitchRelY, 0], {
        role: 'gimbal_pitch', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [-75, 75] }
    }));

    const pitchDrumGeo = makeLatheProfile([
        [0, -0.052 * S], [L.rPitchMotor * 0.90, -0.052 * S], [L.rPitchMotor, -0.036 * S],
        [L.rPitchMotor, 0.036 * S], [L.rPitchMotor * 0.90, 0.052 * S], [0, 0.052 * S]
    ], 16);
    pitchDrumGeo.rotateZ(Math.PI * 0.5);
    const sideArmGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, 0.068 * S, L.rollArmBackZ + 0.06 * S, 0.014 * S, 2, 2.4));

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const pMotor = markNamedPart(makeMesh(`gimbal_pitch_motor_${tag}`, pitchDrumGeo, matRotorX));
        pMotor.position.set(sgn * (L.yokeHalfW - 0.048 * S), 0, 0);
        ringOuterPivot.add(pMotor);

        const sArm = makeMesh(`gimbal_pitch_side_arm_${tag}`, sideArmGeo, matTrim);
        sArm.position.set(sgn * L.cradleHalfW, 0, -L.rollArmBackZ * 0.5);
        ringOuterPivot.add(sArm);
    }
    pitchDrumGeo.dispose();
    sideArmGeo.dispose();

    const cradleBack = markNamedPart(makeMesh(
        'gimbal_pitch_cradle_back',
        bakeConvexEdgeHighlight(makeRoundedBox(L.cradleHalfW * 2 + 0.056 * S, 0.088 * S, 0.068 * S, 0.016 * S, 2, 2.4)),
        matHousing
    ));
    cradleBack.position.set(0, 0, -L.rollArmBackZ);
    ringOuterPivot.add(cradleBack);

    const counterweight = makeMesh(
        'gimbal_counterweight',
        bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.095 * S, 0.055 * S, 0.014 * S, 2, 2.4)),
        matTrim
    );
    counterweight.position.set(0, 0, -(L.rollArmBackZ + 0.052 * S));
    ringOuterPivot.add(counterweight);

    // ---- 4. Axis 3: Roll Servo & Payload Stage (ring_inner_pivot [Z]) ----
    const ringInnerPivot = markNamedPart(mountPivotAtLocal('ring_inner_pivot', ringOuterPivot, [0, 0, 0], {
        role: 'gimbal_roll', order: 'XYZ', axes: ['z'],
        limitsDeg: { z: [-45, 45] }
    }));

    const rollDrumGeo = makeLatheProfile([
        [0, -0.048 * S], [L.rRollMotor * 0.90, -0.048 * S], [L.rRollMotor, -0.032 * S],
        [L.rRollMotor, 0.032 * S], [L.rRollMotor * 0.90, 0.048 * S], [0, 0.048 * S]
    ], 16);
    rollDrumGeo.rotateX(Math.PI * 0.5);
    const rollMotor = markNamedPart(makeMesh('gimbal_roll_motor_drum', rollDrumGeo, matRotorZ));
    rollMotor.position.set(0, 0, -(L.rollArmBackZ - 0.055 * S));
    ringInnerPivot.add(rollMotor);
    rollDrumGeo.dispose();

    const rollArmV = makeMesh(
        'gimbal_roll_arm_v',
        makeRoundedBox(0.068 * S, L.trayDropY + 0.04 * S, 0.046 * S, 0.012 * S, 2, 2.4),
        matTrim
    );
    rollArmV.position.set(0, -L.trayDropY * 0.5, -(L.rollArmBackZ - 0.095 * S));
    const rollArmH = makeMesh(
        'gimbal_roll_arm_h',
        makeRoundedBox(0.072 * S, 0.042 * S, L.rollArmBackZ + 0.04 * S, 0.012 * S, 2, 2.4),
        matTrim
    );
    rollArmH.position.set(0, -L.trayDropY, -(L.rollArmBackZ * 0.42));
    ringInnerPivot.add(rollArmV, rollArmH);

    const payloadTray = markNamedPart(makeMesh(
        'gimbal_payload_tray',
        bakeConvexEdgeHighlight(makeRoundedBox(0.20 * S, 0.036 * S, 0.22 * S, 0.010 * S, 2, 2.5)),
        matHardware
    ));
    payloadTray.position.set(0, -L.trayDropY + 0.028 * S, 0.01 * S);
    ringInnerPivot.add(payloadTray);

    const lockLever = makeMesh(
        'gimbal_lock_lever',
        makeRoundedBox(0.055 * S, 0.024 * S, 0.028 * S, 0.006 * S, 1, 2.5),
        matGlow
    );
    lockLever.position.set(0.115 * S, -L.trayDropY + 0.028 * S, 0.03 * S);
    ringInnerPivot.add(lockLever);

    if (hasSensorPayload) {
        const camCenterY = -L.trayDropY + 0.038 * S + L.camH * 0.5;
        const camBody = markNamedPart(makeMesh(
            'gimbal_camera_body',
            bakeConvexEdgeHighlight(makeRoundedBox(L.camW, L.camH, L.camD, 0.022 * S, 2, 2.45)),
            matPayload
        ));
        camBody.position.set(0, camCenterY, 0.01 * S);
        ringInnerPivot.add(camBody);

        const lensGeo = makeLatheProfile([
            [0, 0], [L.rLens * 1.12, 0], [L.rLens * 1.12, 0.042 * S],
            [L.rLens * 1.02, 0.052 * S], [L.rLens * 1.02, 0.125 * S],
            [L.rLens * 1.08, 0.135 * S], [L.rLens * 1.08, 0.160 * S],
            [L.rLens * 0.86, 0.160 * S], [L.rLens * 0.86, 0.140 * S], [0, 0.140 * S]
        ], 18);
        lensGeo.rotateX(Math.PI * 0.5);
        const lensBarrel = markNamedPart(makeMesh('gimbal_main_lens_barrel', bakeConvexEdgeHighlight(lensGeo), matTrim));
        lensBarrel.position.set(0, camCenterY, 0.115 * S);
        ringInnerPivot.add(lensBarrel);
        lensGeo.dispose();

        const focusRingGeo = makeLatheProfile([
            [0, 0], [L.rLens * 1.14, 0], [L.rLens * 1.14, 0.044 * S], [0, 0.044 * S]
        ], 16);
        focusRingGeo.rotateX(Math.PI * 0.5);
        const focusRing = makeMesh('gimbal_focus_ring', focusRingGeo, matRubber);
        focusRing.position.set(0, camCenterY, 0.175 * S);
        ringInnerPivot.add(focusRing);
        focusRingGeo.dispose();

        const apertureCore = makeMesh('gimbal_lens_core', new THREE.SphereGeometry(L.rLens * 0.72, 14, 10), matLensCore);
        apertureCore.scale.set(1, 1, 0.35);
        apertureCore.position.set(0, camCenterY, 0.252 * S);
        const frontGlass = makeMesh('gimbal_lens_glass', new THREE.SphereGeometry(L.rLens * 0.82, 14, 10), matGlass, false);
        frontGlass.scale.set(1, 1, 0.32);
        frontGlass.position.set(0, camCenterY, 0.264 * S);
        ringInnerPivot.add(apertureCore, frontGlass);

        const hoodPts = [
            [-0.088 * S, -0.072 * S], [0.088 * S, -0.072 * S],
            [0.098 * S, 0.078 * S], [-0.098 * S, 0.078 * S]
        ];
        const hoodHole = [
            [-0.070 * S, -0.056 * S], [0.070 * S, -0.056 * S],
            [0.078 * S, 0.060 * S], [-0.078 * S, 0.060 * S]
        ];
        const hoodGeo = makeBeveledExtrude(hoodPts, 0.052 * S, 0.006 * S, { axis: 'z', cornerRadius: 0.016 * S, bevelSegments: 1, holes: [hoodHole] });
        const lensHood = makeMesh('gimbal_lens_hood', hoodGeo, matTrim);
        lensHood.position.set(0, camCenterY, 0.285 * S);
        ringInnerPivot.add(lensHood);
        hoodGeo.dispose();

        const auxPod = markNamedPart(makeMesh(
            'gimbal_aux_lidar_pod',
            bakeConvexEdgeHighlight(makeRoundedBox(0.078 * S, 0.066 * S, 0.13 * S, 0.014 * S, 2, 2.4)),
            matHousing
        ));
        auxPod.position.set(0.082 * S, camCenterY + L.camH * 0.5 + 0.022 * S, 0.04 * S);
        const auxGlass = makeMesh('gimbal_aux_lidar_glass', new THREE.SphereGeometry(0.022 * S, 10, 8), matGlow, false);
        auxGlass.scale.set(1, 1, 0.45);
        auxGlass.position.set(0.082 * S, camCenterY + L.camH * 0.5 + 0.022 * S, 0.104 * S);
        ringInnerPivot.add(auxPod, auxGlass);

        const tallyBar = makeMesh('gimbal_tally_bar', makeRoundedBox(0.09 * S, 0.018 * S, 0.022 * S, 0.005 * S, 1, 2.5), matGlow, false);
        tallyBar.position.set(-0.04 * S, camCenterY + L.camH * 0.5 + 0.005 * S, 0.105 * S);
        ringInnerPivot.add(tallyBar);

        const matRearLcd = makeCanvasDecal('mat_gimbal_rear_lcd', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#0E151E';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = glowHex;
            ctx2d.lineWidth = 5;
            ctx2d.strokeRect(12, 12, w - 24, h - 24);
            ctx2d.strokeStyle = '#DCE4EC';
            ctx2d.lineWidth = 4;
            ctx2d.beginPath();
            ctx2d.arc(w * 0.5, h * 0.5, h * 0.24, 0, Math.PI * 2);
            ctx2d.stroke();
            ctx2d.fillStyle = glowHex;
            ctx2d.font = 'bold 26px monospace';
            ctx2d.fillText('LOCK', 22, 46, w - 44);
        }, {
            width: 256, height: 192, transparent: false,
            dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
            nightEmissive: glowHex, nightEmissiveIntensity: 1.15
        });
        mountSurfaceDecal('gimbal_rear_lcd', camBody, matRearLcd, [0.15 * S, 0.11 * S], {
            face: '-z', surfaceOffset: 0.0045 * S, parent: ringInnerPivot
        });
    } else {
        const bossGeo = makeLatheProfile([
            [0, 0], [0.048 * S, 0], [0.048 * S, 0.022 * S], [0.020 * S, 0.022 * S], [0.020 * S, 0.052 * S], [0, 0.052 * S]
        ], 12);
        const mountBoss = makeMesh('gimbal_mount_boss', bossGeo, matTrim);
        mountBoss.position.set(0, -L.trayDropY + 0.042 * S, 0.01 * S);
        ringInnerPivot.add(mountBoss);
        bossGeo.dispose();

        const matCalib = makeCanvasDecal('mat_gimbal_calib', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#1C222B';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = glowHex;
            ctx2d.lineWidth = 8;
            ctx2d.strokeRect(14, 14, w - 28, h - 28);
            ctx2d.beginPath();
            ctx2d.moveTo(w * 0.5, 24); ctx2d.lineTo(w * 0.5, h - 24);
            ctx2d.moveTo(24, h * 0.5); ctx2d.lineTo(w - 24, h * 0.5);
            ctx2d.stroke();
        }, { width: 256, height: 256 });
        mountSurfaceDecal('gimbal_tray_calib', payloadTray, matCalib, [0.15 * S, 0.15 * S], {
            face: '+y', surfaceOffset: 0.004 * S, parent: ringInnerPivot
        });
    }

    // ---- 5. Sockets & Analytical Colliders ----
    addSocket('port_a', animGroup, [-(L.baseW * 0.44 + 0.12 * S), L.footH + L.baseH * 0.5, 0.06 * S], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [L.baseW * 0.44 + 0.12 * S, L.footH + L.baseH * 0.5, 0.06 * S], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('turret_muzzle', ringInnerPivot, [0, hasSensorPayload ? (-L.trayDropY + 0.038 * S + L.camH * 0.5) : 0, hasSensorPayload ? 0.31 * S : 0.14 * S], [0, 0, 0], { accepts: ['vfx_muzzle'] });
    addSocket('optic_rail', ringInnerPivot, [0, hasSensorPayload ? (-L.trayDropY + 0.038 * S + L.camH) : (-L.trayDropY + 0.046 * S), 0.01 * S], [0, 0, 0], { accepts: ['prop_small', 'tool'] });

    addAutoCollider([basePlate, pedestal, ctrlBox, jBox], { name: 'col_gimbal_base', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider(turretYawPivot, { name: 'col_gimbal_head', type: 'box', parentNode: turretYawPivot, layer: 'mechanism' });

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