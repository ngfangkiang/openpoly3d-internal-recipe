// Asset: laboratory_robotic_arm | Pack: factory_pack | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16C_precision_machinery | Rig: rotary_mechanism | Pivot: bottom-center

export const meta = {
    id: 'laboratory_robotic_arm',
    name: 'Laboratory Robotic Arm',
    pack: 'factory_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.15, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'articulated_arm', 'precision_gripper', 'pipe_ports'],
    sceneTags: ['laboratory', 'robotic_arm', 'automation', 'precision', 'science', 'industrial'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'cleanroom_white', options: ['cleanroom_white', 'hazard_amber', 'titanium_teal'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        reachLength: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.25, step: 0.05 },
        endEffector: { type: 'select', group: 'structure', default: 'claw_gripper', options: ['claw_gripper', 'pipette_probe', 'laser_scanner'] },
        hasTelemetryConsole: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Cleanroom Precision Gripper',
            values: { colorway: 'cleanroom_white', accentColor: '', reachLength: 1.0, endEffector: 'claw_gripper', hasTelemetryConsole: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Pipette Unit',
            values: { colorway: 'titanium_teal', accentColor: '', reachLength: 0.85, endEffector: 'pipette_probe', hasTelemetryConsole: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Extended Heavy Manipulator',
            values: { colorway: 'hazard_amber', accentColor: '', reachLength: 1.25, endEffector: 'claw_gripper', hasTelemetryConsole: true, nightMode: false, scale: 1.18 }
        },
        night_or_state: {
            label: 'Night Optical Scanner',
            values: { colorway: 'cleanroom_white', accentColor: '#00E5FF', reachLength: 1.05, endEffector: 'laser_scanner', hasTelemetryConsole: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Standalone Bio-Pipette Arm',
            values: { colorway: 'titanium_teal', accentColor: '#FF9E2C', reachLength: 1.10, endEffector: 'pipette_probe', hasTelemetryConsole: false, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['lab_centrifuge_analyzer', 'cleanroom_sample_conveyor', 'cryo_specimen_incubator', 'autonomous_lab_rover'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, lodSeg,
        inferHeroMechVehicleRoleProfile,
        makeGroup, makeMat, makeMesh, makeOffsetGroup, mountPivotAtLocal,
        makeRoundedBox, makeLatheProfile, makeTaperedTube, makeRecessedPanel,
        buildTelescopingPiston, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['cleanroom_white', 'hazard_amber', 'titanium_teal'], 'cleanroom_white');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const reachLength = clamp(options.reachLength, 0.85, 1.25, 1.0);
    const endEffector = pick(options.endEffector, ['claw_gripper', 'pipette_probe', 'laser_scanner'], 'claw_gripper');
    const hasTelemetryConsole = options.hasTelemetryConsole !== undefined ? Boolean(options.hasTelemetryConsole) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, reachLength, endEffector, hasTelemetryConsole, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        subArchetype: '16C_precision_machinery',
        rigClass: 'rotary_mechanism',
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        cleanroom_white: { shell: '#E9EFF5', frame: '#343C47', trim: '#2F6FD6', chrome: '#C4D0DC', rubber: '#232830', glow: '#00E5FF' },
        hazard_amber: { shell: '#E2A634', frame: '#2E343E', trim: '#C93B4B', chrome: '#BCC8D4', rubber: '#1F242B', glow: '#FF9E2C' },
        titanium_teal: { shell: '#4E828E', frame: '#2C3440', trim: '#D4A24C', chrome: '#CAD6E0', rubber: '#22272F', glow: '#3FB950' }
    };
    const pal = PALETTES[colorway] || PALETTES.cleanroom_white;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        reachLength,
        plinthW: 0.86 * S,
        plinthH: 0.16 * S,
        plinthD: 0.86 * S,
        plinthHalfW: 0.43 * S,
        rSlew: 0.28 * S,
        slewY: 0.24 * S,
        turretH: 0.28 * S,
        yokeHalfW: 0.14 * S,
        shoulderLocalY: 0.26 * S,
        shoulderLocalZ: 0.04 * S,
        rShoulderDrum: 0.115 * S,
        upperArmLen: 0.56 * S * reachLength,
        rElbowDrum: 0.095 * S,
        forearmLen: 0.48 * S * reachLength,
        rWrist: 0.072 * S,
        toolBaseY: 0.08 * S,
        toolTipY: 0.27 * S,
        consoleX: -0.84 * S,
        consoleZ: -0.18 * S,
        consoleH: 1.02 * S,
        bevelSeg: roleProfile.bevelSegments || 2,
        smoothness: roleProfile.smoothness || 2.45
    });

    const matShell = makeMat('mat_lab_shell', 'primary_surface', {
        color: pal.shell, roughness: 0.42, metalness: 0.08, hdrClearcoat: 0.35, microKind: 'panel_lines'
    });
    const matFrame = makeMat('mat_lab_frame', 'secondary_trim', {
        color: pal.frame, roughness: 0.46, metalness: 0.48, hdrMetalness: 0.82
    });
    const matTrim = makeMat('mat_lab_trim', 'cloth_accent', {
        color: pal.trim, roughness: 0.36, metalness: 0.14
    });
    const matChrome = makeMat('mat_lab_chrome', 'metal_hardware', {
        color: pal.chrome, roughness: 0.20, metalness: 0.58, hdrMetalness: 0.92
    });
    const matRotaryY = makeMat('mat_lab_rotary_y', 'metal_hardware', {
        color: pal.chrome, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, aoAxis: 'radial_y'
    });
    const matRotaryX = makeMat('mat_lab_rotary_x', 'metal_hardware', {
        color: pal.frame, roughness: 0.26, metalness: 0.54, hdrMetalness: 0.88, aoAxis: 'radial_x'
    });
    const matRubber = makeMat('mat_lab_rubber', 'stone_mineral', {
        color: pal.rubber, roughness: 0.86, metalness: 0.04, microKind: 'rubber'
    });
    const matGlass = makeMat('mat_lab_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.15, transparent: true, opacity: 0.44, depthWrite: false
    });
    const matGlow = makeMat('mat_lab_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.32,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.32,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    const matGauge = makeCanvasDecal('mat_lab_torque_gauge', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#151A22';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 8;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.41, 0, Math.PI * 2);
        ctx2d.stroke();
        for (let i = 0; i < 9; i++) {
            const a = (Math.PI * 0.75) + (i / 8) * (Math.PI * 1.5);
            ctx2d.strokeStyle = i >= 7 ? '#FF3B6B' : '#9FB3C8';
            ctx2d.lineWidth = 5;
            ctx2d.beginPath();
            ctx2d.moveTo(w * 0.5 + Math.cos(a) * w * 0.30, h * 0.5 + Math.sin(a) * h * 0.30);
            ctx2d.lineTo(w * 0.5 + Math.cos(a) * w * 0.38, h * 0.5 + Math.sin(a) * h * 0.38);
            ctx2d.stroke();
        }
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 8;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.5);
        ctx2d.lineTo(w * 0.74, h * 0.32);
        ctx2d.stroke();
        ctx2d.fillStyle = '#DCE4EC';
        ctx2d.font = 'bold 26px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('Nm', w * 0.5, h * 0.78, w * 0.5);
    }, {
        width: 256, height: 256, clipCircle: true,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.10, nightUseAccent: true
    });

    const matBadge = makeCanvasDecal('mat_lab_serial_badge', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1E242E';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = pal.trim;
        ctx2d.fillRect(0, 0, w, h * 0.26);
        ctx2d.fillStyle = '#FFFFFF';
        ctx2d.font = 'bold 34px monospace';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('LAB-ARM 06', w * 0.5, h * 0.20, w * 0.88);
        ctx2d.fillStyle = '#DCE4EC';
        ctx2d.font = 'bold 26px monospace';
        ctx2d.fillText('ISO CLASS 5', w * 0.5, h * 0.58, w * 0.88);
        ctx2d.fillStyle = glowHex;
        ctx2d.fillRect(w * 0.12, h * 0.74, w * 0.76, h * 0.12);
    }, { width: 256, height: 128, transparent: false, roughness: 0.34 });

    const matScreen = makeCanvasDecal('mat_lab_telemetry_screen', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#0E1724';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#1E3A5F';
        ctx2d.lineWidth = 3;
        for (let g = 1; g < 6; g++) {
            ctx2d.beginPath();
            ctx2d.moveTo(w * 0.06, h * (g / 6));
            ctx2d.lineTo(w * 0.94, h * (g / 6));
            ctx2d.stroke();
        }
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 6;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.08, h * 0.62);
        ctx2d.lineTo(w * 0.26, h * 0.44);
        ctx2d.lineTo(w * 0.44, h * 0.52);
        ctx2d.lineTo(w * 0.64, h * 0.28);
        ctx2d.lineTo(w * 0.88, h * 0.36);
        ctx2d.stroke();
        ctx2d.fillStyle = '#E6F1FF';
        ctx2d.font = 'bold 36px monospace';
        ctx2d.textAlign = 'left';
        ctx2d.fillText('AXIS-6 SYNC', w * 0.08, h * 0.16, w * 0.84);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 28px monospace';
        ctx2d.fillText('TOL 0.02mm  OK', w * 0.08, h * 0.86, w * 0.84);
    }, {
        width: 512, height: 320, transparent: false, roughness: 0.16,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.cleanroom_white;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_lab_shell) matByName.mat_lab_shell.color.set(p.shell);
        if (matByName.mat_lab_frame) matByName.mat_lab_frame.color.set(p.frame);
        if (matByName.mat_lab_trim) matByName.mat_lab_trim.color.set(p.trim);
        if (matByName.mat_lab_chrome) matByName.mat_lab_chrome.color.set(p.chrome);
        if (matByName.mat_lab_rotary_y) matByName.mat_lab_rotary_y.color.set(p.chrome);
        if (matByName.mat_lab_rotary_x) matByName.mat_lab_rotary_x.color.set(p.frame);
        if (matByName.mat_lab_glow) {
            matByName.mat_lab_glow.color.set(g);
            setDayEmissive(matByName.mat_lab_glow, g, 0.32);
            setNightEmissive(matByName.mat_lab_glow, g, 1.55);
        }
        if (matByName.mat_lab_telemetry_screen) {
            setDayEmissive(matByName.mat_lab_telemetry_screen, g, 0.35);
            setNightEmissive(matByName.mat_lab_telemetry_screen, g, 1.25);
        }
        if (matByName.mat_lab_torque_gauge) {
            setDayEmissive(matByName.mat_lab_torque_gauge, g, 0.22);
            setNightEmissive(matByName.mat_lab_torque_gauge, g, 1.10);
        }
    });

    // ---- 1. Static Laboratory Pedestal & Pipe Ports ----
    const baseGroup = makeGroup('lab_base_group');
    animGroup.add(baseGroup);

    const plinth = markNamedPart(makeMesh(
        'lab_floor_plinth',
        bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.032 * S, L.bevelSeg, L.smoothness)),
        matRubber
    ));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    baseGroup.add(plinth);

    const upperDeck = markNamedPart(makeMesh(
        'lab_plinth_deck',
        bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW * 0.86, 0.055 * S, L.plinthD * 0.86, 0.018 * S, L.bevelSeg, L.smoothness)),
        matFrame
    ));
    upperDeck.position.set(0, L.plinthH + 0.022 * S, 0);
    baseGroup.add(upperDeck);

    const padGeo = makeRoundedBox(0.14 * S, 0.036 * S, 0.14 * S, 0.012 * S, 1, 2.5);
    const boltGeo = makeLatheProfile([[0, 0], [0.028 * S, 0], [0.028 * S, 0.028 * S], [0, 0.028 * S]], 6);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const footPad = makeMesh(`lab_foot_pad_${tag}`, padGeo, matFrame);
            footPad.position.set(sx * 0.35 * S, 0.018 * S, sz * 0.35 * S);
            baseGroup.add(footPad);
            const bolt = makeMesh(`lab_anchor_bolt_${tag}`, boltGeo, matChrome);
            bolt.position.set(sx * 0.35 * S, L.plinthH - 0.004 * S, sz * 0.35 * S);
            baseGroup.add(bolt);
        }
    }
    padGeo.dispose();
    boltGeo.dispose();

    const slewBaseGeo = makeLatheProfile([
        [0, 0], [L.rSlew * 1.12, 0], [L.rSlew * 1.12, 0.048 * S],
        [L.rSlew * 1.02, 0.068 * S], [0, 0.068 * S]
    ], lodSeg(20, 12));
    const slewBase = markNamedPart(makeMesh('lab_slew_pedestal', slewBaseGeo, matFrame));
    slewBase.position.set(0, L.plinthH + 0.038 * S, 0);
    baseGroup.add(slewBase);
    slewBaseGeo.dispose();

    const rearBox = makeMesh(
        'lab_rear_junction_box',
        bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.12 * S, 0.14 * S, 0.018 * S, 1, 2.5)),
        matFrame
    );
    rearBox.position.set(0, L.plinthH * 0.56, -(L.plinthD * 0.5 + 0.05 * S));
    baseGroup.add(rearBox);

    const flangeGeo = makeLatheProfile([
        [0, 0], [0.072 * S, 0], [0.072 * S, 0.028 * S],
        [0.052 * S, 0.028 * S], [0.052 * S, 0.095 * S], [0, 0.095 * S]
    ], lodSeg(14, 10));
    for (const sx of [-1, 1]) {
        const port = makeMesh(`lab_service_port_${sx > 0 ? 'l' : 'r'}`, flangeGeo, matChrome);
        port.rotation.z = -sx * Math.PI * 0.5;
        port.position.set(sx * (L.plinthHalfW - 0.012 * S), L.plinthH * 0.55, -0.12 * S);
        baseGroup.add(port);
    }
    flangeGeo.dispose();

    mountSurfaceDecal('lab_serial_plate', plinth, matBadge, [0.24 * S, 0.11 * S], {
        face: '+z', offsetUV: [0, 0], surfaceOffset: 0.005 * S, parent: baseGroup
    });

    // ---- 2. Concentric 360° Turret Yaw Pivot ----
    const turretYaw = markNamedPart(mountPivotAtLocal('turret_yaw_pivot', animGroup, [0, L.slewY, 0], {
        role: 'turret_yaw', order: 'YXZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] }
    }));

    const slewRingGeo = makeLatheProfile([
        [0, -0.015 * S], [L.rSlew, -0.015 * S], [L.rSlew, 0.055 * S],
        [L.rSlew * 0.90, 0.075 * S], [0, 0.075 * S]
    ], lodSeg(20, 12));
    turretYaw.add(markNamedPart(makeMesh('lab_slew_ring', slewRingGeo, matRotaryY)));
    slewRingGeo.dispose();

    const turretBody = markNamedPart(makeMesh(
        'lab_turret_housing',
        bakeConvexEdgeHighlight(makeRoundedBox(0.38 * S, 0.22 * S, 0.42 * S, 0.036 * S, L.bevelSeg, L.smoothness)),
        matShell
    ));
    turretBody.position.set(0, 0.155 * S, -0.03 * S);
    turretYaw.add(turretBody);

    const cheekGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.075 * S, 0.24 * S, 0.24 * S, 0.022 * S, L.bevelSeg, L.smoothness));
    for (const sx of [-1, 1]) {
        const cheek = makeMesh(`lab_shoulder_cheek_${sx > 0 ? 'l' : 'r'}`, cheekGeo, matShell);
        cheek.position.set(sx * L.yokeHalfW, L.shoulderLocalY - 0.03 * S, L.shoulderLocalZ);
        turretYaw.add(cheek);
    }
    cheekGeo.dispose();

    const counterweight = markNamedPart(makeMesh(
        'lab_rear_counterweight',
        bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.19 * S, 0.18 * S, 0.028 * S, L.bevelSeg, L.smoothness)),
        matFrame
    ));
    counterweight.position.set(0, 0.16 * S, -0.24 * S);
    turretYaw.add(counterweight);

    const finGeo = makeRoundedBox(0.26 * S, 0.022 * S, 0.045 * S, 0.006 * S, 1, 2.5);
    for (let f = 0; f < 3; f++) {
        const fin = makeMesh(`lab_rear_fin_${f + 1}`, finGeo, matChrome);
        fin.position.set(0, 0.11 * S + f * 0.048 * S, -0.335 * S);
        turretYaw.add(fin);
    }
    finGeo.dispose();

    const beaconBaseGeo = makeLatheProfile([[0, 0], [0.052 * S, 0], [0.044 * S, 0.04 * S], [0, 0.04 * S]], 12);
    const beaconBase = makeMesh('lab_beacon_collar', beaconBaseGeo, matFrame);
    beaconBase.position.set(0, 0.25 * S, -0.24 * S);
    turretYaw.add(beaconBase);
    beaconBaseGeo.dispose();

    const beaconDome = makeMesh('lab_status_beacon', new THREE.SphereGeometry(0.040 * S, 12, 10), matGlow, false);
    beaconDome.position.set(0, 0.295 * S, -0.24 * S);
    turretYaw.add(beaconDome);

    const dialPodGeo = makeLatheProfile([[0, 0], [0.068 * S, 0], [0.068 * S, 0.036 * S], [0, 0.036 * S]], 16);
    dialPodGeo.rotateZ(-Math.PI * 0.5);
    const dialPod = makeMesh('lab_torque_dial_pod', dialPodGeo, matChrome);
    dialPod.position.set(L.yokeHalfW + 0.032 * S, L.shoulderLocalY - 0.03 * S, L.shoulderLocalZ);
    turretYaw.add(dialPod);
    dialPodGeo.dispose();

    mountSurfaceDecal('lab_torque_gauge_face', dialPod, matGauge, [0.115 * S, 0.115 * S], {
        face: '+x', shape: 'circle', surfaceOffset: 0.0045 * S, parent: turretYaw
    });

    // ---- 3. Nested Articulated Arm Chain: Shoulder -> Upper Arm -> Elbow -> Forearm -> Wrist ----
    const boomPivot = markNamedPart(mountPivotAtLocal('boom_pivot', turretYaw, [0, L.shoulderLocalY, L.shoulderLocalZ], {
        role: 'arm_shoulder', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [-45, 55] }
    }));
    const boomOffset = makeOffsetGroup(boomPivot, 'boom_offset', { rot: [-0.32, 0, 0] });

    const shoulderDrumGeo = makeLatheProfile([
        [0, -0.11 * S], [L.rShoulderDrum, -0.11 * S], [L.rShoulderDrum, 0.11 * S], [0, 0.11 * S]
    ], lodSeg(18, 12));
    shoulderDrumGeo.rotateZ(Math.PI * 0.5);
    boomOffset.add(markNamedPart(makeMesh('lab_shoulder_drum', shoulderDrumGeo, matRotaryX)));
    shoulderDrumGeo.dispose();

    const upperCore = markNamedPart(makeMesh(
        'lab_upper_arm_core',
        bakeConvexEdgeHighlight(makeRoundedBox(0.15 * S, L.upperArmLen * 0.88, 0.14 * S, 0.026 * S, L.bevelSeg, L.smoothness)),
        matShell
    ));
    upperCore.position.set(0, L.upperArmLen * 0.5, 0);
    boomOffset.add(upperCore);

    const upperSparGeo = makeRoundedBox(0.034 * S, L.upperArmLen * 0.94, 0.095 * S, 0.012 * S, 1, 2.5);
    for (const sx of [-1, 1]) {
        const spar = makeMesh(`lab_upper_spar_${sx > 0 ? 'l' : 'r'}`, upperSparGeo, matFrame);
        spar.position.set(sx * 0.088 * S, L.upperArmLen * 0.5, 0);
        boomOffset.add(spar);
    }
    upperSparGeo.dispose();

    const upperStripe = makeMesh(
        'lab_upper_trim_band',
        makeRoundedBox(0.162 * S, 0.075 * S, 0.152 * S, 0.016 * S, 1, 2.5),
        matTrim
    );
    upperStripe.position.set(0, L.upperArmLen * 0.52, 0);
    boomOffset.add(upperStripe);

    buildTelescopingPiston(
        'shoulder_piston',
        turretYaw, [0, L.shoulderLocalY - 0.10 * S, L.shoulderLocalZ - 0.18 * S],
        boomOffset, [0, L.upperArmLen * 0.44, -0.085 * S],
        [0.032 * S, 0.018 * S],
        { cylinder: matFrame, rod: matChrome },
        { embed: 0.018 * S, maxStrokeRatio: 1.45 }
    );

    const elbowPivot = markNamedPart(mountPivotAtLocal('elbow_pivot', boomOffset, [0, L.upperArmLen, 0], {
        role: 'arm_elbow', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [-60, 75] }
    }));
    const elbowOffset = makeOffsetGroup(elbowPivot, 'elbow_offset', { rot: [1.28, 0, 0] });

    const elbowDrumGeo = makeLatheProfile([
        [0, -0.095 * S], [L.rElbowDrum, -0.095 * S], [L.rElbowDrum, 0.095 * S], [0, 0.095 * S]
    ], lodSeg(16, 12));
    elbowDrumGeo.rotateZ(Math.PI * 0.5);
    elbowOffset.add(markNamedPart(makeMesh('lab_elbow_drum', elbowDrumGeo, matRotaryX)));
    elbowDrumGeo.dispose();

    const elbowServoCap = makeMesh(
        'lab_elbow_servo_pod',
        bakeConvexEdgeHighlight(makeRoundedBox(0.15 * S, 0.16 * S, 0.16 * S, 0.026 * S, L.bevelSeg, L.smoothness)),
        matShell
    );
    elbowServoCap.position.set(0, -0.04 * S, -0.055 * S);
    elbowOffset.add(elbowServoCap);

    const forearmTube = markNamedPart(makeMesh(
        'lab_forearm_housing',
        bakeConvexEdgeHighlight(makeRoundedBox(0.125 * S, L.forearmLen * 0.90, 0.12 * S, 0.024 * S, L.bevelSeg, L.smoothness, 0.84)),
        matShell
    ));
    forearmTube.position.set(0, L.forearmLen * 0.5, 0);
    elbowOffset.add(forearmTube);

    const forearmTrim = makeMesh(
        'lab_forearm_trim_collar',
        makeRoundedBox(0.136 * S, 0.062 * S, 0.132 * S, 0.014 * S, 1, 2.5),
        matTrim
    );
    forearmTrim.position.set(0, L.forearmLen * 0.68, 0);
    elbowOffset.add(forearmTrim);

    const cableGeo = makeTaperedTube([
        [0, 0.04 * S, -0.08 * S],
        [0, L.forearmLen * 0.35, -0.105 * S],
        [0, L.forearmLen * 0.72, -0.085 * S],
        [0, L.forearmLen * 0.92, -0.05 * S]
    ], 0.018 * S, lodSeg(14, 10), 8);
    elbowOffset.add(makeMesh('lab_forearm_cable', cableGeo, matRubber));
    cableGeo.dispose();

    buildTelescopingPiston(
        'elbow_piston',
        boomOffset, [0, L.upperArmLen * 0.62, 0.08 * S],
        elbowOffset, [0, L.forearmLen * 0.36, 0.075 * S],
        [0.026 * S, 0.015 * S],
        { cylinder: matFrame, rod: matChrome },
        { embed: 0.016 * S, maxStrokeRatio: 1.5 }
    );

    // ---- 4. Wrist Pitch + Concentric Rotary Tool Head ----
    const wristPitchPivot = markNamedPart(mountPivotAtLocal('wrist_pitch_pivot', elbowOffset, [0, L.forearmLen, 0], {
        role: 'arm_wrist_pitch', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [-90, 90] }
    }));
    const wristOffset = makeOffsetGroup(wristPitchPivot, 'wrist_offset', { rot: [0.61, 0, 0] });

    const wristKnuckleGeo = makeLatheProfile([
        [0, -0.065 * S], [L.rWrist * 1.04, -0.065 * S], [L.rWrist * 1.04, 0.065 * S], [0, 0.065 * S]
    ], 14);
    wristKnuckleGeo.rotateZ(Math.PI * 0.5);
    wristOffset.add(makeMesh('lab_wrist_knuckle', wristKnuckleGeo, matRotaryX));
    wristKnuckleGeo.dispose();

    const wristRollPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', wristOffset, [0, L.toolBaseY, 0], {
        role: 'wrist_rotor', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 12, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));

    const flangeHeadGeo = makeLatheProfile([
        [0, -0.02 * S], [L.rWrist * 0.96, -0.02 * S], [L.rWrist * 1.06, 0.03 * S],
        [L.rWrist * 0.88, 0.075 * S], [0, 0.075 * S]
    ], lodSeg(16, 10));
    wristRollPivot.add(markNamedPart(makeMesh('lab_wrist_flange', flangeHeadGeo, matRotaryY)));
    flangeHeadGeo.dispose();

    const ringGlowGeo = new THREE.TorusGeometry(L.rWrist * 0.94, 0.010 * S, 8, 18);
    ringGlowGeo.rotateX(Math.PI * 0.5);
    const ringGlow = makeMesh('lab_wrist_status_ring', ringGlowGeo, matGlow, false);
    ringGlow.position.set(0, 0.032 * S, 0);
    wristRollPivot.add(ringGlow);
    ringGlowGeo.dispose();

    // ---- 5. Swappable Precision End Effectors (Structure Knob) ----
    if (endEffector === 'claw_gripper') {
        const railBar = makeMesh(
            'lab_gripper_rail',
            bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.048 * S, 0.072 * S, 0.012 * S, 1, 2.5)),
            matFrame
        );
        railBar.position.set(0, 0.095 * S, 0);
        wristRollPivot.add(railBar);

        const jawBaseGeo = makeRoundedBox(0.032 * S, 0.095 * S, 0.048 * S, 0.008 * S, 1, 2.5);
        const jawTipGeo = makeRoundedBox(0.026 * S, 0.088 * S, 0.040 * S, 0.007 * S, 1, 2.5);
        const jawPadGeo = makeRoundedBox(0.012 * S, 0.068 * S, 0.036 * S, 0.004 * S, 1, 2.4);

        for (const sx of [-1, 1]) {
            const tag = sx > 0 ? 'l' : 'r';
            const jawPivot = markNamedPart(mountPivotAtLocal(`jaw_${tag}_pivot`, wristRollPivot, [sx * 0.068 * S, 0.115 * S, 0], {
                role: 'gripper_jaw', kind: 'prismatic_slide', axes: ['x'],
                limitsMeters: { x: sx > 0 ? [-0.035 * S, 0.015 * S] : [-0.015 * S, 0.035 * S] }
            }));
            const jBase = makeMesh(`lab_jaw_base_${tag}`, jawBaseGeo, matChrome);
            jBase.position.set(0, 0.042 * S, 0);
            jawPivot.add(jBase);

            const jTip = makeMesh(`lab_jaw_tip_${tag}`, jawTipGeo, matFrame);
            jTip.position.set(-sx * 0.016 * S, 0.118 * S, 0);
            jTip.rotation.z = sx * 0.22;
            jawPivot.add(jTip);

            const jPad = makeMesh(`lab_jaw_pad_${tag}`, jawPadGeo, matRubber);
            jPad.position.set(-sx * 0.030 * S, 0.122 * S, 0);
            jawPivot.add(jPad);
        }
        jawBaseGeo.dispose();
        jawTipGeo.dispose();
        jawPadGeo.dispose();

        const opticLens = makeMesh('lab_gripper_optic', new THREE.SphereGeometry(0.022 * S, 10, 8), matGlass, false);
        opticLens.position.set(0, 0.122 * S, 0);
        wristRollPivot.add(opticLens);
    } else if (endEffector === 'pipette_probe') {
        const manifold = markNamedPart(makeMesh(
            'lab_pipette_manifold',
            bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.068 * S, 0.09 * S, 0.016 * S, 1, 2.5)),
            matShell
        ));
        manifold.position.set(0, 0.105 * S, 0);
        wristRollPivot.add(manifold);

        const nozzleGeo = makeLatheProfile([
            [0, 0], [0.018 * S, 0], [0.016 * S, 0.06 * S],
            [0.007 * S, 0.13 * S], [0, 0.14 * S]
        ], 10);
        const vialGeo = makeLatheProfile([[0, 0], [0.016 * S, 0], [0.016 * S, 0.065 * S], [0, 0.065 * S]], 10);
        const liquidGeo = makeLatheProfile([[0, 0], [0.011 * S, 0], [0.011 * S, 0.042 * S], [0, 0.042 * S]], 8);

        for (let i = 0; i < 4; i++) {
            const xOff = (-0.054 + i * 0.036) * S;
            const nozzle = makeMesh(`lab_pipette_tip_${i + 1}`, nozzleGeo, matChrome);
            nozzle.position.set(xOff, 0.132 * S, 0);
            wristRollPivot.add(nozzle);
            if (i === 0 || i === 3) {
                const vial = makeMesh(`lab_pipette_vial_${i + 1}`, vialGeo, matGlass, false);
                vial.position.set(xOff, 0.095 * S, 0.058 * S);
                wristRollPivot.add(vial);
                const liq = makeMesh(`lab_pipette_reagent_${i + 1}`, liquidGeo, matGlow, false);
                liq.position.set(xOff, 0.102 * S, 0.058 * S);
                wristRollPivot.add(liq);
            }
        }
        nozzleGeo.dispose();
        vialGeo.dispose();
        liquidGeo.dispose();
    } else {
        const scannerBody = markNamedPart(makeMesh(
            'lab_laser_housing',
            bakeConvexEdgeHighlight(makeRoundedBox(0.15 * S, 0.11 * S, 0.13 * S, 0.022 * S, L.bevelSeg, L.smoothness)),
            matFrame
        ));
        scannerBody.position.set(0, 0.125 * S, 0);
        wristRollPivot.add(scannerBody);

        const shroudGeo = makeRoundedBox(0.034 * S, 0.095 * S, 0.095 * S, 0.010 * S, 1, 2.5);
        for (const sx of [-1, 1]) {
            const shroud = makeMesh(`lab_laser_shroud_${sx > 0 ? 'l' : 'r'}`, shroudGeo, matShell);
            shroud.position.set(sx * 0.072 * S, 0.165 * S, 0);
            wristRollPivot.add(shroud);
        }
        shroudGeo.dispose();

        const lensRimGeo = makeLatheProfile([[0, 0], [0.044 * S, 0], [0.044 * S, 0.036 * S], [0.032 * S, 0.044 * S], [0, 0.044 * S]], 14);
        const lensRim = makeMesh('lab_laser_aperture_rim', lensRimGeo, matChrome);
        lensRim.position.set(0, 0.175 * S, 0);
        wristRollPivot.add(lensRim);
        lensRimGeo.dispose();

        const diode = makeMesh('lab_laser_diode', new THREE.SphereGeometry(0.020 * S, 10, 8), matGlow, false);
        diode.position.set(0, 0.205 * S, 0);
        wristRollPivot.add(diode);

        const lensCap = makeMesh('lab_laser_lens', new THREE.SphereGeometry(0.034 * S, 12, 8), matGlass, false);
        lensCap.position.set(0, 0.214 * S, 0);
        wristRollPivot.add(lensCap);
    }

    // ---- 6. Optional Freestanding Telemetry Console (Strictly Outside 360° Yaw Sweep) ----
    let consoleGroup = null;
    if (hasTelemetryConsole) {
        consoleGroup = makeGroup('lab_telemetry_console');
        animGroup.add(consoleGroup);

        const ductGeo = makeTaperedTube([
            [-L.plinthHalfW + 0.04 * S, 0.045 * S, -0.14 * S],
            [L.consoleX * 0.72, 0.038 * S, L.consoleZ],
            [L.consoleX, 0.045 * S, L.consoleZ]
        ], 0.032 * S, 10, 8);
        consoleGroup.add(makeMesh('lab_floor_cable_duct', ductGeo, matRubber));
        ductGeo.dispose();

        const cFoot = makeMesh(
            'lab_console_foot',
            bakeConvexEdgeHighlight(makeRoundedBox(0.30 * S, 0.06 * S, 0.30 * S, 0.018 * S, 1, 2.5)),
            matRubber
        );
        cFoot.position.set(L.consoleX, 0.03 * S, L.consoleZ);
        consoleGroup.add(cFoot);

        const cColumn = markNamedPart(makeMesh(
            'lab_console_pedestal',
            bakeConvexEdgeHighlight(makeRoundedBox(0.12 * S, L.consoleH * 0.84, 0.12 * S, 0.022 * S, L.bevelSeg, L.smoothness)),
            matShell
        ));
        cColumn.position.set(L.consoleX, L.consoleH * 0.44, L.consoleZ);
        consoleGroup.add(cColumn);

        const cHead = markNamedPart(makeMesh(
            'lab_console_monitor',
            makeRecessedPanel(0.32 * S, 0.22 * S, 0.075 * S, 0.024 * S, 0.018 * S, 0.012 * S, { upAxis: '+z' }),
            matFrame
        ));
        cHead.position.set(L.consoleX, L.consoleH * 0.90, L.consoleZ + 0.02 * S);
        cHead.rotation.set(-0.32, 0.34, 0);
        consoleGroup.add(cHead);

        mountSurfaceDecal('lab_console_screen', cHead, matScreen, [0.25 * S, 0.16 * S], {
            face: '+z', insideRecess: true, recessDepth: 0.014 * S, surfaceOffset: 0.004 * S, parent: consoleGroup
        });

        const eStopBase = makeMesh('lab_estop_collar', makeRoundedBox(0.068 * S, 0.032 * S, 0.068 * S, 0.010 * S, 1, 2.5), matTrim);
        eStopBase.position.set(L.consoleX + 0.07 * S, L.consoleH * 0.74, L.consoleZ + 0.06 * S);
        consoleGroup.add(eStopBase);

        const eStopBtn = makeMesh('lab_estop_button', new THREE.SphereGeometry(0.022 * S, 10, 8), matGlow, false);
        eStopBtn.position.set(L.consoleX + 0.07 * S, L.consoleH * 0.765, L.consoleZ + 0.06 * S);
        consoleGroup.add(eStopBtn);
    }

    // ---- 7. Standard Sockets & Analytical Colliders ----
    addSocket('claw_tip', wristRollPivot, [0, L.toolTipY, 0], [0, 0, 0], { accepts: ['pickup', 'prop_small', 'tool'], provides: 'tool' });
    addSocket('port_a', animGroup, [-(L.plinthHalfW + 0.08 * S), L.plinthH * 0.55, -0.12 * S], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [+(L.plinthHalfW + 0.08 * S), L.plinthH * 0.55, -0.12 * S], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });

    addAutoCollider(baseGroup, { name: 'col_lab_arm_base', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider(turretYaw, { name: 'col_lab_arm_turret', type: 'box', parentNode: turretYaw, layer: 'mechanism' });
    addAutoCollider(boomOffset, { name: 'col_lab_arm_upper', type: 'capsule', parentNode: boomOffset, layer: 'mechanism' });
    addAutoCollider(elbowOffset, { name: 'col_lab_arm_forearm', type: 'capsule', parentNode: elbowOffset, layer: 'mechanism' });
    if (consoleGroup) {
        addAutoCollider(consoleGroup, { name: 'col_lab_arm_console', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    }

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