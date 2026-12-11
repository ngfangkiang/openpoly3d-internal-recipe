// Asset: factory_robotic_arm | Pack: factory_pack | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16C_precision_machinery | Rig: rotary_mechanism (nested 5-axis arm + telescoping pistons)

export const meta = {
    id: 'factory_robotic_arm',
    name: 'Factory Robotic Arm',
    pack: 'factory_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.25, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'articulated_arm', 'claw_gripper'],
    sceneTags: ['robotic_arm', 'factory', 'assembly', 'machinery', 'industrial', 'hydraulic'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'safety_orange', options: ['safety_orange', 'caterpillar_yellow', 'cleanroom_white'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        armReach: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 },
        toolHead: { type: 'select', group: 'structure', default: 'claw_gripper', options: ['claw_gripper', 'arc_welder'] },
        hasSafetyBeacon: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Safety Orange Gripper', values: { colorway: 'safety_orange', accentColor: '', armReach: 1.0, toolHead: 'claw_gripper', hasSafetyBeacon: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Assembly Cell', values: { colorway: 'cleanroom_white', accentColor: '', armReach: 0.85, toolHead: 'claw_gripper', hasSafetyBeacon: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Heavy Long-Reach Loader', values: { colorway: 'caterpillar_yellow', accentColor: '', armReach: 1.18, toolHead: 'claw_gripper', hasSafetyBeacon: true, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Night Shift Arc Welder', values: { colorway: 'safety_orange', accentColor: '#00E5FF', armReach: 1.05, toolHead: 'arc_welder', hasSafetyBeacon: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Cleanroom Precision Welder', values: { colorway: 'cleanroom_white', accentColor: '#FF9E2C', armReach: 1.10, toolHead: 'arc_welder', hasSafetyBeacon: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['factory_conveyor_belt', 'factory_control_console', 'factory_hydraulic_press', 'factory_pallet_jack'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeCogPoints, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
        buildTelescopingPiston,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['safety_orange', 'caterpillar_yellow', 'cleanroom_white'], 'safety_orange');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const armReach = clamp(options.armReach, 0.85, 1.2, 1.0);
    const toolHead = pick(options.toolHead, ['claw_gripper', 'arc_welder'], 'claw_gripper');
    const hasSafetyBeacon = options.hasSafetyBeacon !== undefined ? Boolean(options.hasSafetyBeacon) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, armReach, toolHead, hasSafetyBeacon, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        safety_orange: { housing: '#E06422', iron: '#2C323B', base: '#242830', glow: '#FF9E2C', stencil: '#1B1F26' },
        caterpillar_yellow: { housing: '#E2AC22', iron: '#2A2F36', base: '#22262C', glow: '#FF3B6B', stencil: '#181B20' },
        cleanroom_white: { housing: '#DCE4EC', iron: '#3A4350', base: '#2A303A', glow: '#00E5FF', stencil: '#253040' }
    };
    const pal = PALETTES[colorway] || PALETTES.safety_orange;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        reach: armReach,
        baseW: 1.22 * S,
        baseH: 0.20 * S,
        baseD: 1.22 * S,
        pedH: 0.26 * S,
        turretY: 0.46 * S,
        rSlew: 0.38 * S,
        rTurret: 0.34 * S,
        shoulderOffY: 0.36 * S,
        shoulderOffZ: 0.12 * S,
        rShoulder: 0.16 * S,
        upperLen: 0.94 * S * armReach,
        rElbow: 0.14 * S,
        forearmLen: 0.82 * S * armReach,
        rWrist: 0.095 * S,
        wristLen: 0.22 * S,
        toolTipY: (toolHead === 'claw_gripper' ? 0.38 : 0.42) * S
    });

    const smooth = roleProfile.smoothness || 2.5;
    const matHousing = makeMat('mat_arm_housing', 'primary_surface', {
        color: pal.housing, roughness: 0.36, metalness: 0.28, hdrMetalness: 0.48, microKind: 'panel_lines'
    });
    const matIron = makeMat('mat_arm_iron', 'secondary_trim', {
        color: pal.iron, roughness: 0.44, metalness: 0.48, hdrMetalness: 0.78, microKind: 'metal'
    });
    const matBase = makeMat('mat_arm_base', 'stone_mineral', {
        color: pal.base, roughness: 0.88, metalness: 0.04
    });
    const matChrome = makeMat('mat_arm_chrome', 'metal_hardware', {
        color: '#C4D0DC', roughness: 0.20, metalness: 0.58, hdrMetalness: 0.92
    });
    const matSlewGear = makeMat('mat_arm_slew_gear', 'metal_hardware', {
        color: '#B8C4D0', roughness: 0.22, metalness: 0.58, hdrMetalness: 0.90, aoAxis: 'radial_y'
    });
    const matDrumX = makeMat('mat_arm_drum_x', 'metal_hardware', {
        color: '#424A56', roughness: 0.34, metalness: 0.54, hdrMetalness: 0.84, aoAxis: 'radial_x'
    });
    const matRotorZ = makeMat('mat_arm_rotor_z', 'metal_hardware', {
        color: '#D4A24C', roughness: 0.24, metalness: 0.56, hdrMetalness: 0.88, aoAxis: 'radial_z'
    });
    const matBrass = makeMat('mat_arm_brass', 'metal_hardware', {
        color: '#D4A24C', roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88
    });
    const matRubber = makeMat('mat_arm_rubber', 'secondary_trim', {
        color: '#20242A', roughness: 0.84, metalness: 0.04, microKind: 'rubber'
    });
    const matGlow = makeMat('mat_arm_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.30,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.30,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const matStencil = makeCanvasDecal('mat_arm_stencil', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.fillStyle = '#1E222A';
        ctx2d.fillRect(8, 8, w - 16, h - 16);
        ctx2d.fillStyle = '#F2B705';
        for (let i = -h; i < w + h; i += 44) {
            ctx2d.beginPath();
            ctx2d.moveTo(i, h - 14);
            ctx2d.lineTo(i + 22, h - 14);
            ctx2d.lineTo(i + 48, h - 54);
            ctx2d.lineTo(i + 26, h - 54);
            ctx2d.closePath();
            ctx2d.fill();
        }
        ctx2d.fillStyle = '#F0F4F8';
        ctx2d.font = 'bold 46px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('OP-600R', w * 0.5, 68, w - 32);
        ctx2d.fillStyle = '#B8C4D0';
        ctx2d.font = 'bold 22px sans-serif';
        ctx2d.fillText('CAUTION: AUTO SWEEP', w * 0.5, 108, w - 32);
    }, { width: 384, height: 192, roughness: 0.42, metalness: 0.10 });

    const matGauge = makeCanvasDecal('mat_arm_gauge', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#161A22';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.strokeStyle = '#E06422';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.34, -Math.PI * 0.35, Math.PI * 0.15);
        ctx2d.stroke();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.5);
        ctx2d.lineTo(w * 0.74, h * 0.28);
        ctx2d.stroke();
        ctx2d.fillStyle = '#DCE4EC';
        ctx2d.font = 'bold 24px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('BAR', w * 0.5, h * 0.78, w * 0.5);
    }, {
        width: 256, height: 256, clipCircle: true,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.20,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.safety_orange;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_arm_housing) matByName.mat_arm_housing.color.set(p.housing);
        if (matByName.mat_arm_iron) matByName.mat_arm_iron.color.set(p.iron);
        if (matByName.mat_arm_base) matByName.mat_arm_base.color.set(p.base);
        if (matByName.mat_arm_glow) {
            matByName.mat_arm_glow.color.set(g);
            setDayEmissive(matByName.mat_arm_glow, g, 0.30);
            setNightEmissive(matByName.mat_arm_glow, g, 1.55);
        }
        if (matByName.mat_arm_gauge) {
            setDayEmissive(matByName.mat_arm_gauge, g, 0.20);
            setNightEmissive(matByName.mat_arm_gauge, g, 1.15);
        }
    });

    // ---- 1. Static Anchor Plinth, Pedestal & Low Rear Junction Box (strictly below turretY) ----
    const basePlinth = markNamedPart(makeMesh(
        'arm_base_plinth',
        bakeConvexEdgeHighlight(makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.035 * S, 2, smooth)),
        matBase
    ));
    basePlinth.position.set(0, L.baseH * 0.5, 0);
    animGroup.add(basePlinth);

    const boltGeo = makeRoundedBox(0.068 * S, 0.044 * S, 0.068 * S, 0.012 * S, 1, 2.5);
    const padGeo = makeRoundedBox(0.20 * S, 0.048 * S, 0.20 * S, 0.014 * S, 1, 2.4);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const pad = makeMesh(`arm_anchor_pad_${tag}`, padGeo, matIron);
            pad.position.set(sx * L.baseW * 0.40, L.baseH + 0.016 * S, sz * L.baseD * 0.40);
            const bolt = makeMesh(`arm_anchor_bolt_${tag}`, boltGeo, matBrass);
            bolt.position.set(sx * L.baseW * 0.40, L.baseH + 0.048 * S, sz * L.baseD * 0.40);
            animGroup.add(pad, bolt);
        }
    }
    boltGeo.dispose();
    padGeo.dispose();

    const pedGeo = makeLatheProfile([
        [0, 0],
        [0.44 * S, 0],
        [0.44 * S, 0.05 * S],
        [0.37 * S, 0.08 * S],
        [0.35 * S, L.pedH - 0.04 * S],
        [0.40 * S, L.pedH],
        [0, L.pedH]
    ], 18);
    const pedestal = markNamedPart(makeMesh('arm_pedestal_column', pedGeo, matIron));
    pedestal.position.set(0, L.baseH - 0.015 * S, 0);
    animGroup.add(pedestal);
    pedGeo.dispose();

    const slewGearGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        makeCogPoints(18, L.rSlew, L.rSlew * 0.87, 0.48),
        0.055 * S, 0.008 * S, { axis: 'y', bevelSegments: 1 }
    ));
    const slewGear = markNamedPart(makeMesh('arm_slew_ring_gear', slewGearGeo, matSlewGear));
    slewGear.position.set(0, L.turretY - 0.025 * S, 0);
    animGroup.add(slewGear);
    slewGearGeo.dispose();

    const jBox = markNamedPart(makeMesh(
        'arm_power_junction_box',
        bakeConvexEdgeHighlight(makeRoundedBox(0.46 * S, 0.21 * S, 0.24 * S, 0.024 * S, 2, smooth)),
        matIron
    ));
    jBox.position.set(0, L.baseH + 0.095 * S, -L.baseD * 0.39);
    animGroup.add(jBox);

    const portFlangeGeo = makeLatheProfile([
        [0, 0], [0.068 * S, 0], [0.068 * S, 0.024 * S],
        [0.048 * S, 0.024 * S], [0.048 * S, 0.09 * S], [0, 0.09 * S]
    ], 12);
    for (const sgn of [-1, 1]) {
        const flange = makeMesh(`arm_pipe_port_${sgn > 0 ? 'l' : 'r'}`, portFlangeGeo, matBrass);
        flange.rotation.z = -sgn * Math.PI * 0.5;
        flange.position.set(sgn * 0.225 * S, L.baseH + 0.10 * S, -L.baseD * 0.39);
        animGroup.add(flange);
    }
    portFlangeGeo.dispose();

    // ---- 2. Axis 1: Turret Yaw Pivot (360 deg continuous slew) ----
    const turretYawPivot = markNamedPart(mountPivotAtLocal('turret_yaw_pivot', animGroup, [0, L.turretY, 0], {
        role: 'turret_yaw', order: 'XYZ', axes: ['y'], limitsDeg: { y: [-360, 360] }
    }));

    const turretDeckGeo = makeLatheProfile([
        [0, 0], [L.rTurret, 0], [L.rTurret + 0.02 * S, 0.06 * S],
        [L.rTurret, 0.14 * S], [0, 0.14 * S]
    ], 18);
    const turretDeck = markNamedPart(makeMesh('arm_turret_deck', turretDeckGeo, matHousing));
    turretYawPivot.add(turretDeck);
    turretDeckGeo.dispose();

    const turretCarriage = markNamedPart(makeMesh(
        'arm_turret_carriage',
        bakeConvexEdgeHighlight(makeRoundedBox(0.62 * S, 0.22 * S, 0.72 * S, 0.036 * S, 2, smooth)),
        matHousing
    ));
    turretCarriage.position.set(0, 0.18 * S, -0.04 * S);
    turretYawPivot.add(turretCarriage);

    const cheekGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.34 * S, 0.34 * S, 0.024 * S, 2, smooth));
    for (const sgn of [-1, 1]) {
        const cheek = makeMesh(`arm_shoulder_cheek_${sgn > 0 ? 'l' : 'r'}`, cheekGeo, matIron);
        cheek.position.set(sgn * 0.22 * S, 0.29 * S, L.shoulderOffZ);
        turretYawPivot.add(cheek);
    }
    cheekGeo.dispose();

    const counterweight = markNamedPart(makeMesh(
        'arm_rear_servo_pack',
        bakeConvexEdgeHighlight(makeRoundedBox(0.54 * S, 0.34 * S, 0.36 * S, 0.032 * S, 2, smooth)),
        matIron
    ));
    counterweight.position.set(0, 0.26 * S, -0.34 * S);
    turretYawPivot.add(counterweight);

    const finGeo = makeRoundedBox(0.42 * S, 0.024 * S, 0.26 * S, 0.006 * S, 1, 2.5);
    for (let i = 0; i < 3; i++) {
        const fin = makeMesh(`arm_servo_fin_${i + 1}`, finGeo, matHousing);
        fin.position.set(0, 0.44 * S + i * 0.034 * S, -0.34 * S);
        turretYawPivot.add(fin);
    }
    finGeo.dispose();

    // Centered continuous cooling flywheel on rear of servo pack (radial_z AO, <= 8% eccentricity)
    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', turretYawPivot, [0, 0.26 * S, -0.535 * S], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['z'],
        limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: 24, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const flywheelGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        makeCogPoints(10, 0.125 * S, 0.095 * S, 0.45),
        0.044 * S, 0.006 * S, { axis: 'z', bevelSegments: 1 }
    ));
    rotorPivot.add(markNamedPart(makeMesh('arm_cooling_flywheel', flywheelGeo, matRotorZ)));
    flywheelGeo.dispose();
    const rotorHubGeo = makeLatheProfile([[0, -0.035 * S], [0.045 * S, -0.035 * S], [0.045 * S, 0.035 * S], [0, 0.035 * S]], 10);
    rotorHubGeo.rotateX(Math.PI * 0.5);
    rotorPivot.add(makeMesh('arm_flywheel_hub', rotorHubGeo, matChrome));
    rotorHubGeo.dispose();

    // Circular pressure gauge dial on +X flank of counterweight (macro asymmetry + clipped circle decal)
    const gaugeBodyGeo = makeLatheProfile([[0, 0], [0.092 * S, 0], [0.092 * S, 0.036 * S], [0.082 * S, 0.042 * S], [0, 0.042 * S]], 16);
    gaugeBodyGeo.rotateZ(-Math.PI * 0.5);
    const gaugeBody = makeMesh('arm_pressure_gauge_housing', gaugeBodyGeo, matBrass);
    gaugeBody.position.set(0.265 * S, 0.27 * S, -0.34 * S);
    turretYawPivot.add(gaugeBody);
    gaugeBodyGeo.dispose();
    mountSurfaceDecal('arm_pressure_gauge_dial', gaugeBody, matGauge, [0.148 * S, 0.148 * S], {
        face: '+x', shape: 'circle', surfaceOffset: 0.0045 * S, parent: turretYawPivot
    });

    if (hasSafetyBeacon) {
        const mast = makeMesh('arm_beacon_mast', makeRoundedBox(0.052 * S, 0.24 * S, 0.052 * S, 0.012 * S, 1, 2.4), matIron);
        mast.position.set(-0.21 * S, 0.52 * S, -0.40 * S);
        const beaconCollarGeo = makeLatheProfile([[0, 0], [0.062 * S, 0], [0.062 * S, 0.032 * S], [0.048 * S, 0.048 * S], [0, 0.048 * S]], 12);
        const beaconCollar = makeMesh('arm_beacon_collar', beaconCollarGeo, matBrass);
        beaconCollar.position.set(-0.21 * S, 0.62 * S, -0.40 * S);
        beaconCollarGeo.dispose();
        const beaconDomeGeo = makeLatheProfile([[0, 0], [0.052 * S, 0], [0.052 * S, 0.068 * S], [0.036 * S, 0.096 * S], [0, 0.105 * S]], 12);
        const beaconDome = markNamedPart(makeMesh('arm_status_beacon', beaconDomeGeo, matGlow, false));
        beaconDome.position.set(-0.21 * S, 0.66 * S, -0.40 * S);
        beaconDomeGeo.dispose();
        turretYawPivot.add(mast, beaconCollar, beaconDome);
    }

    // ---- 3. Axis 2: Shoulder Pitch Pivot (Nested under Turret Yaw) ----
    const shoulderPivot = markNamedPart(mountPivotAtLocal('shoulder_pivot', turretYawPivot, [0, L.shoulderOffY, L.shoulderOffZ], {
        role: 'arm_shoulder', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-55, 45] }
    }));
    const shoulderOffset = makeOffsetGroup(shoulderPivot, 'shoulder_offset', { rot: [-0.30, 0, 0] });

    const shDrumGeo = makeLatheProfile([
        [0, -0.29 * S], [L.rShoulder * 0.86, -0.29 * S], [L.rShoulder, -0.24 * S],
        [L.rShoulder, 0.24 * S], [L.rShoulder * 0.86, 0.29 * S], [0, 0.29 * S]
    ], 16);
    shDrumGeo.rotateZ(-Math.PI * 0.5);
    const shDrum = markNamedPart(makeMesh('arm_shoulder_drum', shDrumGeo, matDrumX));
    shoulderOffset.add(shDrum);
    shDrumGeo.dispose();

    const shCapGeo = makeLatheProfile([[0, 0], [0.11 * S, 0], [0.11 * S, 0.045 * S], [0.08 * S, 0.06 * S], [0, 0.06 * S]], 12);
    for (const sgn of [-1, 1]) {
        const cap = makeMesh(`arm_shoulder_cap_${sgn > 0 ? 'l' : 'r'}`, shCapGeo, matBrass);
        cap.rotation.z = -sgn * Math.PI * 0.5;
        cap.position.set(sgn * 0.28 * S, 0, 0);
        shoulderOffset.add(cap);
    }
    shCapGeo.dispose();

    const upperArmShell = markNamedPart(makeMesh(
        'arm_upper_boom',
        bakeConvexEdgeHighlight(makeRoundedBox(0.25 * S, L.upperLen, 0.28 * S, 0.036 * S, 2, smooth, 0.86)),
        matHousing
    ));
    upperArmShell.position.set(0, L.upperLen * 0.5, 0);
    shoulderOffset.add(upperArmShell);

    const upperRibGeo = makeRoundedBox(0.036 * S, L.upperLen * 0.66, 0.14 * S, 0.010 * S, 1, 2.5);
    for (const sgn of [-1, 1]) {
        const rib = makeMesh(`arm_upper_rib_${sgn > 0 ? 'l' : 'r'}`, upperRibGeo, matIron);
        rib.position.set(sgn * 0.125 * S, L.upperLen * 0.46, 0);
        shoulderOffset.add(rib);
    }
    upperRibGeo.dispose();

    mountSurfaceDecal('arm_hazard_stencil_f', upperArmShell, matStencil, [0.20 * S, 0.10 * S], {
        face: '+z', offsetUV: [0, 0.08 * S], surfaceOffset: 0.0045 * S, parent: shoulderOffset
    });
    mountSurfaceDecal('arm_hazard_stencil_b', upperArmShell, matStencil, [0.20 * S, 0.10 * S], {
        face: '-z', offsetUV: [0, 0.08 * S], surfaceOffset: 0.0045 * S, parent: shoulderOffset
    });

    buildTelescopingPiston(
        'piston_shoulder',
        turretYawPivot, [0, 0.24 * S, -0.18 * S],
        shoulderOffset, [0, L.upperLen * 0.42, -0.13 * S],
        [0.044 * S, 0.024 * S],
        { cylinder: matIron, rod: matChrome },
        { maxStrokeRatio: 1.50 }
    );

    // ---- 4. Axis 3: Elbow Pitch Pivot (Nested under Shoulder Offset) ----
    const elbowPivot = markNamedPart(mountPivotAtLocal('elbow_pivot', shoulderOffset, [0, L.upperLen, 0], {
        role: 'arm_elbow', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-40, 115] }
    }));
    const elbowOffset = makeOffsetGroup(elbowPivot, 'elbow_offset', { rot: [1.18, 0, 0] });

    const elDrumGeo = makeLatheProfile([
        [0, -0.21 * S], [L.rElbow * 0.88, -0.21 * S], [L.rElbow, -0.16 * S],
        [L.rElbow, 0.16 * S], [L.rElbow * 0.88, 0.21 * S], [0, 0.21 * S]
    ], 16);
    elDrumGeo.rotateZ(-Math.PI * 0.5);
    const elDrum = markNamedPart(makeMesh('arm_elbow_drum', elDrumGeo, matDrumX));
    elbowOffset.add(elDrum);
    elDrumGeo.dispose();

    const elMotorGeo = makeLatheProfile([
        [0, -0.24 * S], [0.10 * S, -0.24 * S], [0.115 * S, -0.20 * S],
        [0.115 * S, 0], [0, 0]
    ], 14);
    const elMotor = markNamedPart(makeMesh('arm_elbow_motor_can', elMotorGeo, matIron));
    elbowOffset.add(elMotor);
    elMotorGeo.dispose();

    const forearmShell = markNamedPart(makeMesh(
        'arm_forearm_boom',
        bakeConvexEdgeHighlight(makeRoundedBox(0.20 * S, L.forearmLen, 0.22 * S, 0.032 * S, 2, smooth, 0.78)),
        matHousing
    ));
    forearmShell.position.set(0, L.forearmLen * 0.5, 0);
    elbowOffset.add(forearmShell);

    const cablePts = [
        [0.115 * S, -0.10 * S, -0.06 * S],
        [0.145 * S, L.forearmLen * 0.22, -0.11 * S],
        [0.135 * S, L.forearmLen * 0.58, -0.10 * S],
        [0.095 * S, L.forearmLen * 0.92, -0.05 * S]
    ];
    const cableGeo = makeTaperedTube(cablePts, [0.026 * S, 0.024 * S, 0.024 * S, 0.022 * S], 14, 8);
    const cableLoom = markNamedPart(makeMesh('arm_forearm_cable_loom', cableGeo, matRubber));
    elbowOffset.add(cableLoom);
    cableGeo.dispose();

    const clampGeo = makeRoundedBox(0.065 * S, 0.05 * S, 0.065 * S, 0.010 * S, 1, 2.4);
    for (const frac of [0.30, 0.68]) {
        const cl = makeMesh(`arm_cable_clamp_${Math.round(frac * 100)}`, clampGeo, matBrass);
        cl.position.set(0.115 * S, L.forearmLen * frac, -0.08 * S);
        elbowOffset.add(cl);
    }
    clampGeo.dispose();

    buildTelescopingPiston(
        'piston_elbow',
        shoulderOffset, [0, L.upperLen * 0.60, 0.14 * S],
        elbowOffset, [0, L.forearmLen * 0.32, 0.11 * S],
        [0.036 * S, 0.020 * S],
        { cylinder: matIron, rod: matChrome },
        { maxStrokeRatio: 1.55 }
    );

    // ---- 5. Axis 4 & 5: Wrist Pitch -> Wrist Roll -> Modular End-Effector ----
    const wristPitchPivot = markNamedPart(mountPivotAtLocal('wrist_pitch_pivot', elbowOffset, [0, L.forearmLen, 0], {
        role: 'arm_wrist_pitch', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-95, 95] }
    }));
    const wristPitchOffset = makeOffsetGroup(wristPitchPivot, 'wrist_pitch_offset', { rot: [0.58, 0, 0] });

    const wrDrumGeo = makeLatheProfile([
        [0, -0.135 * S], [L.rWrist, -0.135 * S], [L.rWrist, 0.135 * S], [0, 0.135 * S]
    ], 14);
    wrDrumGeo.rotateZ(-Math.PI * 0.5);
    wristPitchOffset.add(markNamedPart(makeMesh('arm_wrist_clevis_drum', wrDrumGeo, matDrumX)));
    wrDrumGeo.dispose();

    const wrNeck = makeMesh(
        'arm_wrist_housing',
        bakeConvexEdgeHighlight(makeRoundedBox(0.15 * S, L.wristLen, 0.15 * S, 0.024 * S, 2, smooth)),
        matIron
    );
    wrNeck.position.set(0, L.wristLen * 0.5, 0);
    wristPitchOffset.add(wrNeck);

    const wristRollPivot = markNamedPart(mountPivotAtLocal('wrist_roll_pivot', wristPitchOffset, [0, L.wristLen, 0], {
        role: 'arm_wrist_roll', order: 'XYZ', axes: ['y'], limitsDeg: { y: [-360, 360] }
    }));

    const toolFlangeGeo = makeLatheProfile([
        [0, -0.015 * S], [0.105 * S, -0.015 * S], [0.105 * S, 0.032 * S],
        [0.088 * S, 0.055 * S], [0, 0.055 * S]
    ], 14);
    wristRollPivot.add(markNamedPart(makeMesh('arm_tool_flange', toolFlangeGeo, matSlewGear)));
    toolFlangeGeo.dispose();

    if (toolHead === 'claw_gripper') {
        const actuatorBlock = markNamedPart(makeMesh(
            'arm_gripper_actuator',
            bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.11 * S, 0.13 * S, 0.020 * S, 2, smooth)),
            matHousing
        ));
        actuatorBlock.position.set(0, 0.095 * S, 0);
        wristRollPivot.add(actuatorBlock);

        const sensorDot = makeMesh('arm_gripper_laser_sensor', new THREE.SphereGeometry(0.024 * S, 10, 8), matGlow, false);
        sensorDot.position.set(0, 0.155 * S, 0);
        wristRollPivot.add(sensorDot);

        const jawProfile = [
            [-0.024 * S, 0],
            [0.028 * S, 0],
            [0.042 * S, 0.13 * S],
            [0.018 * S, 0.25 * S],
            [-0.018 * S, 0.25 * S],
            [-0.008 * S, 0.13 * S]
        ];
        const jawGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(jawProfile, 0.056 * S, 0.007 * S, { axis: 'z', bevelSegments: 1 }));
        const gripPadGeo = makeRoundedBox(0.022 * S, 0.12 * S, 0.064 * S, 0.005 * S, 1, 2.4);

        for (const sgn of [-1, 1]) {
            const side = sgn > 0 ? 'l' : 'r';
            const clawPivot = markNamedPart(mountPivotAtLocal(`claw_${side}_pivot`, wristRollPivot, [sgn * 0.085 * S, 0.135 * S, 0], {
                role: 'gripper_jaw', order: 'XYZ', axes: ['z'],
                limitsDeg: { z: sgn > 0 ? [-32, 16] : [-16, 32] }
            }));
            const clawOff = makeOffsetGroup(clawPivot, `claw_${side}_offset`, { rot: [0, 0, -sgn * 0.18] });
            const jaw = makeMesh(`arm_claw_jaw_${side}`, jawGeo, matChrome);
            if (sgn < 0) jaw.rotation.y = Math.PI;
            const pad = makeMesh(`arm_claw_pad_${side}`, gripPadGeo, matRubber);
            pad.position.set(-sgn * 0.012 * S, 0.185 * S, 0);
            clawOff.add(jaw, pad);
        }
        jawGeo.dispose();
        gripPadGeo.dispose();
    } else {
        const weldBodyGeo = makeLatheProfile([
            [0, 0], [0.095 * S, 0], [0.095 * S, 0.16 * S],
            [0.068 * S, 0.22 * S], [0.068 * S, 0.30 * S],
            [0.032 * S, 0.38 * S], [0, 0.38 * S]
        ], 14);
        const weldBody = markNamedPart(makeMesh('arm_welder_torch_body', weldBodyGeo, matIron));
        weldBody.position.set(0, 0.04 * S, 0);
        wristRollPivot.add(weldBody);
        weldBodyGeo.dispose();

        const nozzleGeo = makeLatheProfile([
            [0, 0], [0.046 * S, 0], [0.036 * S, 0.09 * S], [0.020 * S, 0.11 * S], [0, 0.11 * S]
        ], 12);
        const nozzle = markNamedPart(makeMesh('arm_welder_copper_nozzle', nozzleGeo, matBrass));
        nozzle.position.set(0, 0.30 * S, 0);
        wristRollPivot.add(nozzle);
        nozzleGeo.dispose();

        const arcTip = markNamedPart(makeMesh('arm_welder_plasma_tip', new THREE.SphereGeometry(0.026 * S, 10, 8), matGlow, false));
        arcTip.position.set(0, 0.415 * S, 0);
        wristRollPivot.add(arcTip);

        const gasCanGeo = makeLatheProfile([
            [0, 0], [0.034 * S, 0], [0.034 * S, 0.15 * S], [0.022 * S, 0.175 * S], [0, 0.175 * S]
        ], 10);
        for (const sgn of [-1, 1]) {
            const can = makeMesh(`arm_welder_gas_can_${sgn > 0 ? 'l' : 'r'}`, gasCanGeo, matHousing);
            can.position.set(sgn * 0.105 * S, 0.06 * S, 0);
            wristRollPivot.add(can);
        }
        gasCanGeo.dispose();

        const heatShield = makeMesh(
            'arm_welder_heat_shield',
            bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.022 * S, 0.14 * S, 0.006 * S, 1, 2.4)),
            matChrome
        );
        heatShield.position.set(0, 0.26 * S, 0.02 * S);
        wristRollPivot.add(heatShield);
    }

    // ---- 6. Sockets & Analytical Colliders ----
    addSocket('port_a', animGroup, [-0.31 * S, L.baseH + 0.10 * S, -L.baseD * 0.39], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [0.31 * S, L.baseH + 0.10 * S, -L.baseD * 0.39], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('claw_tip', wristRollPivot, [0, L.toolTipY, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup', 'vfx_muzzle'] });

    addAutoCollider([basePlinth, pedestal, jBox], { name: 'col_arm_base', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider([turretCarriage, counterweight], { name: 'col_arm_turret', type: 'box', parentNode: turretYawPivot, layer: 'mechanism' });
    addAutoCollider(upperArmShell, { name: 'col_arm_upper', type: 'capsule', parentNode: shoulderOffset, layer: 'mechanism' });
    addAutoCollider(forearmShell, { name: 'col_arm_forearm', type: 'capsule', parentNode: elbowOffset, layer: 'mechanism' });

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