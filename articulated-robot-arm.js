// Asset: articulated_robot_arm | Pack: factory_pack | OpenPoly3D V1.0 Recipe
// Archetype: hero_vehicle_mech (16C_precision_machinery) | Rig: rotary_mechanism
// Nested 5-axis industrial robot arm with telescoping hydraulic pistons & swappable end-effectors.

export const meta = {
    id: 'articulated_robot_arm',
    name: 'Articulated Industrial Robot Arm',
    pack: 'factory_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.25, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'robotic_arm', 'pipe_ports'],
    sceneTags: ['robot', 'arm', 'factory', 'machinery', 'industrial', 'automation', 'hydraulic'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'safety_orange', options: ['safety_orange', 'hazard_yellow', 'cleanroom_white'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        reachLength: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.25, step: 0.05 },
        endEffector: { type: 'select', group: 'structure', default: 'claw_gripper', options: ['claw_gripper', 'weld_torch', 'suction_array'] },
        hasCablePack: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Safety Orange Gripper',
            values: { colorway: 'safety_orange', accentColor: '', reachLength: 1.0, endEffector: 'claw_gripper', hasCablePack: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Cleanroom Vacuum',
            values: { colorway: 'cleanroom_white', accentColor: '', reachLength: 0.85, endEffector: 'suction_array', hasCablePack: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Heavy Extended Gripper',
            values: { colorway: 'hazard_yellow', accentColor: '', reachLength: 1.25, endEffector: 'claw_gripper', hasCablePack: true, nightMode: false, scale: 1.18 }
        },
        night_or_state: {
            label: 'Night Shift Welder',
            values: { colorway: 'safety_orange', accentColor: '#00E5FF', reachLength: 1.05, endEffector: 'weld_torch', hasCablePack: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Cleanroom Weld Arm',
            values: { colorway: 'cleanroom_white', accentColor: '#FF9E2C', reachLength: 1.1, endEffector: 'weld_torch', hasCablePack: false, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['factory_conveyor_belt', 'cnc_milling_station', 'automated_agv_pallet_bot', 'industrial_control_console'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeCogPoints, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
        buildTelescopingPiston, makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['safety_orange', 'hazard_yellow', 'cleanroom_white'], 'safety_orange');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const reachLength = clamp(options.reachLength, 0.85, 1.25, 1.0);
    const endEffector = pick(options.endEffector, ['claw_gripper', 'weld_torch', 'suction_array'], 'claw_gripper');
    const hasCablePack = options.hasCablePack !== undefined ? Boolean(options.hasCablePack) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, reachLength, endEffector, hasCablePack, nightMode, scale: S });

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
        safety_orange: { armor: '#E86A17', iron: '#343B44', steel: '#C2CCD6', slew: '#D4A24C', base: '#252A32', rubber: '#1C2026', glow: '#FF9E2C' },
        hazard_yellow: { armor: '#E6A817', iron: '#2F3640', steel: '#BCC6D0', slew: '#B8C4D0', base: '#232830', rubber: '#1A1E24', glow: '#FF3B6B' },
        cleanroom_white: { armor: '#E6EDF5', iron: '#444E5C', steel: '#D0DAE4', slew: '#8FA2B8', base: '#2B313B', rubber: '#222830', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.safety_orange;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        reachLength,
        plinthW: 1.02 * S,
        plinthH: 0.14 * S,
        plinthD: 1.02 * S,
        pedestalH: 0.32 * S,
        slewY: 0.46 * S,
        rSlew: 0.30 * S,
        turretDeckH: 0.10 * S,
        shoulderLocalY: 0.30 * S,
        shoulderLocalZ: 0.06 * S,
        rShoulder: 0.15 * S,
        upperLen: 0.84 * S * reachLength,
        rElbow: 0.125 * S,
        forearmLen: 0.74 * S * reachLength,
        rWrist: 0.088 * S,
        wristLen: 0.18 * S,
        boomRestPitch: -0.28,
        forearmRestPitch: 1.48,
        wristRestPitch: 0.36,
        rGauge: 0.095 * S,
        smoothness: roleProfile.smoothness || 2.45
    });

    const matArmor = makeMat('mat_arm_shell', 'primary_surface', {
        color: pal.armor,
        roughness: 0.38,
        metalness: 0.14,
        clearcoat: 0.35,
        clearcoatRoughness: 0.25,
        microKind: 'panel_lines'
    });
    const matIron = makeMat('mat_arm_iron', 'metal_hardware', {
        color: pal.iron,
        roughness: 0.44,
        metalness: 0.50,
        hdrMetalness: 0.84,
        microKind: 'metal'
    });
    const matSteel = makeMat('mat_arm_steel', 'metal_hardware', {
        color: pal.steel,
        roughness: 0.22,
        metalness: 0.58,
        hdrMetalness: 0.92
    });
    const matSlew = makeMat('mat_arm_slew', 'metal_hardware', {
        color: pal.slew,
        roughness: 0.24,
        metalness: 0.56,
        hdrMetalness: 0.90,
        aoAxis: 'radial_y'
    });
    const matServo = makeMat('mat_arm_servo', 'metal_hardware', {
        color: pal.iron,
        roughness: 0.28,
        metalness: 0.54,
        hdrMetalness: 0.88,
        aoAxis: 'radial_x'
    });
    const matBase = makeMat('mat_arm_plinth', 'stone_mineral', {
        color: pal.base,
        roughness: 0.88,
        metalness: 0.04
    });
    const matRubber = makeMat('mat_arm_rubber', 'secondary_trim', {
        color: pal.rubber,
        roughness: 0.86,
        metalness: 0.04,
        microKind: 'rubber'
    });
    const matGlow = makeMat('mat_arm_beacon', 'emissive_core', {
        color: glowHex,
        roughness: 0.12,
        metalness: 0.08,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.65 : 0.32,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.32,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    const matGauge = makeCanvasDecal('mat_arm_gauge', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#151921';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.41, 0, Math.PI * 2);
        ctx2d.stroke();
        for (let i = 0; i < 9; i++) {
            const ang = Math.PI * 0.78 + (i / 8) * Math.PI * 1.44;
            ctx2d.strokeStyle = i >= 7 ? '#FF3B6B' : '#DCE4EC';
            ctx2d.lineWidth = i % 2 === 0 ? 7 : 4;
            ctx2d.beginPath();
            ctx2d.moveTo(w * 0.5 + Math.cos(ang) * w * 0.29, h * 0.5 + Math.sin(ang) * w * 0.29);
            ctx2d.lineTo(w * 0.5 + Math.cos(ang) * w * 0.38, h * 0.5 + Math.sin(ang) * w * 0.38);
            ctx2d.stroke();
        }
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.5);
        ctx2d.lineTo(w * 0.74, h * 0.30);
        ctx2d.stroke();
        ctx2d.fillStyle = '#DCE4EC';
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.06, 0, Math.PI * 2);
        ctx2d.fill();
    }, {
        width: 256,
        height: 256,
        clipCircle: true,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.25
    });

    const matStencil = makeCanvasDecal('mat_arm_stencil', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.fillStyle = '#181C24';
        ctx2d.fillRect(0, 0, w, h * 0.22);
        ctx2d.fillStyle = '#F2B705';
        for (let x = -h; x < w + h; x += 48) {
            ctx2d.beginPath();
            ctx2d.moveTo(x, 0);
            ctx2d.lineTo(x + 24, 0);
            ctx2d.lineTo(x + 6, h * 0.22);
            ctx2d.lineTo(x - 18, h * 0.22);
            ctx2d.closePath();
            ctx2d.fill();
        }
        ctx2d.fillStyle = '#151921';
        ctx2d.font = 'bold 74px sans-serif';
        ctx2d.textAlign = 'left';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('K-600R', 24, h * 0.56, w - 48);
        ctx2d.font = 'bold 34px sans-serif';
        ctx2d.fillText('MAX LOAD 180 KG', 24, h * 0.84, w - 48);
    }, { width: 512, height: 256, roughness: 0.52, metalness: 0.04 });

    const matTelemetry = makeCanvasDecal('mat_arm_telemetry', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#0F1722';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#38BDF8';
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.fillStyle = '#E2E8F0';
        ctx2d.font = 'bold 32px monospace';
        ctx2d.fillText('AXIS SERVO OK', 26, 52, w - 52);
        const bars = [0.76, 0.54, 0.88, 0.62, 0.45];
        for (let i = 0; i < bars.length; i++) {
            const by = 78 + i * 32;
            ctx2d.fillStyle = '#1E293B';
            ctx2d.fillRect(26, by, w - 52, 20);
            ctx2d.fillStyle = i === 2 ? '#FF9E2C' : '#38BDF8';
            ctx2d.fillRect(26, by, (w - 52) * bars[i], 20);
        }
    }, {
        width: 256,
        height: 256,
        transparent: false,
        dayEmissive: '#38BDF8',
        dayEmissiveIntensity: 0.35,
        nightEmissive: '#38BDF8',
        nightEmissiveIntensity: 1.35
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.safety_orange;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_arm_shell) matByName.mat_arm_shell.color.set(p.armor);
        if (matByName.mat_arm_iron) matByName.mat_arm_iron.color.set(p.iron);
        if (matByName.mat_arm_steel) matByName.mat_arm_steel.color.set(p.steel);
        if (matByName.mat_arm_slew) matByName.mat_arm_slew.color.set(p.slew);
        if (matByName.mat_arm_servo) matByName.mat_arm_servo.color.set(p.iron);
        if (matByName.mat_arm_plinth) matByName.mat_arm_plinth.color.set(p.base);
        if (matByName.mat_arm_beacon) {
            matByName.mat_arm_beacon.color.set(g);
            setDayEmissive(matByName.mat_arm_beacon, g, 0.32);
            setNightEmissive(matByName.mat_arm_beacon, g, 1.65);
        }
    });

    // 1. Static Pedestal Base (all hardware strictly below L.slewY for 360-deg turret sweep clearance)
    const plinth = markNamedPart(makeMesh('arm_concrete_plinth', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.03 * S, 2, L.smoothness), matBase));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const basePlateGeo = makeLatheProfile([
        [0, 0], [0.42 * S, 0], [0.42 * S, 0.055 * S], [0.36 * S, 0.075 * S],
        [0.33 * S, 0.09 * S], [0.27 * S, 0.24 * S], [0.30 * S, 0.28 * S],
        [0.30 * S, L.pedestalH], [0, L.pedestalH]
    ], 16);
    const pedestal = markNamedPart(makeMesh('arm_pedestal_column', bakeConvexEdgeHighlight(basePlateGeo), matIron));
    pedestal.position.set(0, L.plinthH - 0.01 * S, 0);
    animGroup.add(pedestal);

    const boltGeo = makeRoundedBox(0.052 * S, 0.038 * S, 0.052 * S, 0.008 * S, 1, 2.5);
    for (let i = 0; i < 6; i++) {
        const ang = (i / 6) * Math.PI * 2 + Math.PI / 6;
        const bolt = makeMesh(`arm_anchor_bolt_${i + 1}`, boltGeo, matSteel);
        bolt.position.set(Math.cos(ang) * 0.365 * S, L.plinthH + 0.055 * S, Math.sin(ang) * 0.365 * S);
        bolt.rotation.y = -ang;
        animGroup.add(bolt);
    }
    boltGeo.dispose();

    const flangeGeo = makeLatheProfile([
        [0.055 * S, 0], [0.105 * S, 0], [0.105 * S, 0.03 * S],
        [0.082 * S, 0.03 * S], [0.082 * S, 0.14 * S], [0.055 * S, 0.14 * S]
    ], 12);
    for (const sgn of [-1, 1]) {
        const port = makeMesh(`arm_conduit_port_${sgn > 0 ? 'l' : 'r'}`, flangeGeo, matIron);
        port.rotation.z = -sgn * Math.PI * 0.5;
        port.position.set(sgn * 0.29 * S, L.plinthH + 0.15 * S, 0);
        animGroup.add(port);
    }
    flangeGeo.dispose();

    // 2. Rotating Turret Waist (`turret_yaw_pivot`, Y-axis 360-deg)
    const turretYawPivot = markNamedPart(mountPivotAtLocal('turret_yaw_pivot', animGroup, [0, L.slewY, 0], {
        role: 'turret_yaw',
        order: 'XYZ',
        axes: ['y'],
        limitsDeg: { y: [-360, 360] }
    }));

    const slewCogGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeCogPoints(20, L.rSlew, L.rSlew * 0.88, 0.48), 0.065 * S, 0.008 * S, { axis: 'y', bevelSegments: 1 }));
    const slewRing = markNamedPart(makeMesh('arm_slew_ring', slewCogGeo, matSlew));
    slewRing.position.set(0, 0.032 * S, 0);
    turretYawPivot.add(slewRing);
    slewCogGeo.dispose();

    const turretDeck = markNamedPart(makeMesh('arm_turret_deck', bakeConvexEdgeHighlight(makeRoundedBox(0.56 * S, L.turretDeckH, 0.66 * S, 0.025 * S, 2, L.smoothness)), matArmor));
    turretDeck.position.set(0, 0.06 * S + L.turretDeckH * 0.5, -0.04 * S);
    turretYawPivot.add(turretDeck);

    const cheekPts = [
        [-0.22 * S, 0], [0.22 * S, 0], [0.18 * S, 0.24 * S],
        [0.09 * S, 0.34 * S], [-0.09 * S, 0.34 * S], [-0.18 * S, 0.22 * S]
    ];
    const cheekGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(cheekPts, 0.085 * S, 0.012 * S, { axis: 'x', bevelSegments: 2 }));
    for (const sgn of [-1, 1]) {
        const cheek = markNamedPart(makeMesh(`arm_shoulder_cheek_${sgn > 0 ? 'l' : 'r'}`, cheekGeo, matArmor));
        cheek.position.set(sgn * 0.195 * S, 0.09 * S, 0.04 * S);
        turretYawPivot.add(cheek);
    }
    cheekGeo.dispose();

    const counterBlock = markNamedPart(makeMesh('arm_counterbalance', bakeConvexEdgeHighlight(makeRoundedBox(0.46 * S, 0.28 * S, 0.32 * S, 0.028 * S, 2, L.smoothness)), matIron));
    counterBlock.position.set(0, 0.24 * S, -0.26 * S);
    turretYawPivot.add(counterBlock);

    const finGeo = makeRoundedBox(0.36 * S, 0.024 * S, 0.055 * S, 0.006 * S, 1, 2.5);
    for (let f = 0; f < 3; f++) {
        const fin = makeMesh(`arm_rear_cooling_fin_${f + 1}`, finGeo, matSteel);
        fin.position.set(0, 0.16 * S + f * 0.075 * S, -0.425 * S);
        turretYawPivot.add(fin);
    }
    finGeo.dispose();

    // Circular Hydraulic Pressure Gauge mounted on turret right flank (-X)
    const gaugeBodyGeo = makeLatheProfile([
        [0, 0], [L.rGauge, 0], [L.rGauge, 0.055 * S], [L.rGauge * 0.92, 0.065 * S], [0, 0.065 * S]
    ], 16);
    gaugeBodyGeo.rotateZ(Math.PI * 0.5);
    const gaugeBody = markNamedPart(makeMesh('arm_gauge_housing', gaugeBodyGeo, matIron));
    gaugeBody.position.set(-0.22 * S, 0.25 * S, -0.24 * S);
    turretYawPivot.add(gaugeBody);

    const gaugeRimGeo = new THREE.TorusGeometry(L.rGauge * 0.92, 0.012 * S, 8, 18);
    gaugeRimGeo.rotateY(Math.PI * 0.5);
    const gaugeRim = makeMesh('arm_gauge_rim', gaugeRimGeo, matSteel);
    gaugeRim.position.set(-0.285 * S, 0.25 * S, -0.24 * S);
    turretYawPivot.add(gaugeRim);
    gaugeRimGeo.dispose();

    const gaugeDialDiam = L.rGauge * 1.72;
    mountSurfaceDecal('arm_pressure_gauge_dial', gaugeBody, matGauge, [gaugeDialDiam, gaugeDialDiam], {
        face: '-x',
        shape: 'circle',
        surfaceOffset: 0.005 * S,
        parent: turretYawPivot
    });

    // Asymmetric Status Beacon Tower on turret rear-left (+X)
    const beaconStemGeo = makeLatheProfile([[0, 0], [0.048 * S, 0], [0.036 * S, 0.11 * S], [0.042 * S, 0.13 * S], [0, 0.13 * S]], 10);
    const beaconStem = makeMesh('arm_beacon_stem', beaconStemGeo, matIron);
    beaconStem.position.set(0.18 * S, 0.37 * S, -0.31 * S);
    const beaconBulb = markNamedPart(makeMesh('arm_status_beacon', new THREE.SphereGeometry(0.044 * S, 10, 8), matGlow, false));
    beaconBulb.position.set(0.18 * S, 0.525 * S, -0.31 * S);
    turretYawPivot.add(beaconStem, beaconBulb);

    // Shoulder piston lower clevis bracket on turret rear deck
    const turretClevisPos = [0, 0.16 * S, -0.22 * S];
    const turretClevis = makeMesh('arm_shoulder_clevis_base', makeRoundedBox(0.14 * S, 0.10 * S, 0.12 * S, 0.012 * S, 1, 2.5), matIron);
    turretClevis.position.set(turretClevisPos[0], turretClevisPos[1], turretClevisPos[2]);
    turretYawPivot.add(turretClevis);

    // 3. Shoulder Pitch Joint (`boom_pivot` -> `boomHost` offset group)
    const boomPivot = markNamedPart(mountPivotAtLocal('boom_pivot', turretYawPivot, [0, L.shoulderLocalY, L.shoulderLocalZ], {
        role: 'arm_boom',
        order: 'XYZ',
        axes: ['x'],
        limitsDeg: { x: [-55, 45] }
    }));

    const shoulderDrumGeo = makeLatheProfile([
        [0, -0.25 * S], [L.rShoulder, -0.25 * S], [L.rShoulder, 0.25 * S], [0, 0.25 * S]
    ], 16);
    shoulderDrumGeo.rotateZ(Math.PI * 0.5);
    const shoulderDrum = markNamedPart(makeMesh('arm_shoulder_drum', shoulderDrumGeo, matServo));
    boomPivot.add(shoulderDrum);

    const shoulderCapGeo = makeLatheProfile([[0, 0], [L.rShoulder * 0.72, 0], [L.rShoulder * 0.64, 0.04 * S], [0, 0.04 * S]], 14);
    for (const sgn of [-1, 1]) {
        const cap = makeMesh(`arm_shoulder_cap_${sgn > 0 ? 'l' : 'r'}`, shoulderCapGeo, matSteel);
        cap.rotation.z = -sgn * Math.PI * 0.5;
        cap.position.set(sgn * 0.245 * S, 0, 0);
        boomPivot.add(cap);
    }
    shoulderCapGeo.dispose();

    const boomHost = makeOffsetGroup(boomPivot, 'boom_rest_offset', { rot: [L.boomRestPitch, 0, 0] });

    const upperSpar = markNamedPart(makeMesh('arm_upper_spar', bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, L.upperLen, 0.22 * S, 0.028 * S, 2, L.smoothness, 0.84)), matArmor));
    upperSpar.position.set(0, L.upperLen * 0.5, 0);
    boomHost.add(upperSpar);

    const upperRibGeo = makeRoundedBox(0.036 * S, L.upperLen * 0.72, 0.14 * S, 0.008 * S, 1, 2.5);
    for (const sgn of [-1, 1]) {
        const rib = makeMesh(`arm_upper_rib_${sgn > 0 ? 'l' : 'r'}`, upperRibGeo, matIron);
        rib.position.set(sgn * 0.118 * S, L.upperLen * 0.48, 0);
        boomHost.add(rib);
    }
    upperRibGeo.dispose();

    mountSurfaceDecal('arm_hazard_stencil', upperSpar, matStencil, [0.16 * S, 0.08 * S], {
        face: '+x',
        offsetUV: [0, 0.04 * S],
        surfaceOffset: 0.005 * S,
        conformToSurface: 'auto',
        parent: boomHost
    });

    const boomClevisRearPos = [0, L.upperLen * 0.48, -0.115 * S];
    const boomClevisRear = makeMesh('arm_boom_clevis_rear', makeRoundedBox(0.13 * S, 0.10 * S, 0.10 * S, 0.012 * S, 1, 2.5), matIron);
    boomClevisRear.position.set(boomClevisRearPos[0], boomClevisRearPos[1], boomClevisRearPos[2]);
    boomHost.add(boomClevisRear);

    buildTelescopingPiston(
        'shoulder_piston',
        turretYawPivot,
        turretClevisPos,
        boomHost,
        boomClevisRearPos,
        [0.044 * S, 0.026 * S],
        { cylinder: matIron, rod: matSteel },
        { embed: 0.02 * S, maxStrokeRatio: 1.45 }
    );

    const boomClevisFrontPos = [0, L.upperLen * 0.58, 0.115 * S];
    const boomClevisFront = makeMesh('arm_boom_clevis_front', makeRoundedBox(0.11 * S, 0.09 * S, 0.09 * S, 0.010 * S, 1, 2.5), matIron);
    boomClevisFront.position.set(boomClevisFrontPos[0], boomClevisFrontPos[1], boomClevisFrontPos[2]);
    boomHost.add(boomClevisFront);

    // 4. Elbow Pitch Joint (`elbow_pivot` -> `forearmHost` offset group)
    const elbowPivot = markNamedPart(mountPivotAtLocal('elbow_pivot', boomHost, [0, L.upperLen, 0], {
        role: 'arm_elbow',
        order: 'XYZ',
        axes: ['x'],
        limitsDeg: { x: [-75, 65] }
    }));

    const elbowDrumGeo = makeLatheProfile([
        [0, -0.19 * S], [L.rElbow, -0.19 * S], [L.rElbow, 0.19 * S], [0, 0.19 * S]
    ], 16);
    elbowDrumGeo.rotateZ(Math.PI * 0.5);
    const elbowDrum = markNamedPart(makeMesh('arm_elbow_drum', elbowDrumGeo, matServo));
    elbowPivot.add(elbowDrum);

    const elbowCapGeo = makeLatheProfile([[0, 0], [L.rElbow * 0.70, 0], [L.rElbow * 0.60, 0.036 * S], [0, 0.036 * S]], 12);
    for (const sgn of [-1, 1]) {
        const eCap = makeMesh(`arm_elbow_cap_${sgn > 0 ? 'l' : 'r'}`, elbowCapGeo, matSteel);
        eCap.rotation.z = -sgn * Math.PI * 0.5;
        eCap.position.set(sgn * 0.185 * S, 0, 0);
        elbowPivot.add(eCap);
    }
    elbowCapGeo.dispose();

    const forearmHost = makeOffsetGroup(elbowPivot, 'forearm_rest_offset', { rot: [L.forearmRestPitch, 0, 0] });

    const forearmHousing = markNamedPart(makeMesh('arm_forearm_housing', bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, L.forearmLen, 0.18 * S, 0.024 * S, 2, L.smoothness, 0.72)), matArmor));
    forearmHousing.position.set(0, L.forearmLen * 0.5, 0);
    forearmHost.add(forearmHousing);

    const forearmMotorPack = markNamedPart(makeMesh('arm_forearm_motor_pack', bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.22 * S, 0.19 * S, 0.022 * S, 2, L.smoothness)), matIron));
    forearmMotorPack.position.set(0, -0.08 * S, -0.04 * S);
    forearmHost.add(forearmMotorPack);

    const forearmSpine = makeMesh('arm_forearm_spine', makeRoundedBox(0.06 * S, L.forearmLen * 0.76, 0.045 * S, 0.008 * S, 1, 2.5), matSteel);
    forearmSpine.position.set(0, L.forearmLen * 0.48, -0.092 * S);
    forearmHost.add(forearmSpine);

    const forearmClevisPos = [0, L.forearmLen * 0.34, 0.095 * S];
    const forearmClevis = makeMesh('arm_forearm_clevis', makeRoundedBox(0.10 * S, 0.08 * S, 0.08 * S, 0.010 * S, 1, 2.5), matIron);
    forearmClevis.position.set(forearmClevisPos[0], forearmClevisPos[1], forearmClevisPos[2]);
    forearmHost.add(forearmClevis);

    buildTelescopingPiston(
        'elbow_piston',
        boomHost,
        boomClevisFrontPos,
        forearmHost,
        forearmClevisPos,
        [0.036 * S, 0.022 * S],
        { cylinder: matIron, rod: matSteel },
        { embed: 0.018 * S, maxStrokeRatio: 1.5 }
    );

    // 5. Wrist Pitch & Roll (`wrist_pitch_pivot` -> `wristHost` -> `wrist_roll_pivot`)
    const wristPitchPivot = markNamedPart(mountPivotAtLocal('wrist_pitch_pivot', forearmHost, [0, L.forearmLen, 0], {
        role: 'arm_wrist_pitch',
        order: 'XYZ',
        axes: ['x'],
        limitsDeg: { x: [-95, 95] }
    }));

    const wristDrumGeo = makeLatheProfile([[0, -0.115 * S], [L.rWrist, -0.115 * S], [L.rWrist, 0.115 * S], [0, 0.115 * S]], 14);
    wristDrumGeo.rotateZ(Math.PI * 0.5);
    wristPitchPivot.add(markNamedPart(makeMesh('arm_wrist_drum', wristDrumGeo, matServo)));

    const wristHost = makeOffsetGroup(wristPitchPivot, 'wrist_rest_offset', { rot: [L.wristRestPitch, 0, 0] });

    const wristYoke = makeMesh('arm_wrist_yoke', bakeConvexEdgeHighlight(makeRoundedBox(0.15 * S, L.wristLen, 0.14 * S, 0.018 * S, 2, L.smoothness)), matIron);
    wristYoke.position.set(0, L.wristLen * 0.5, 0);
    wristHost.add(wristYoke);

    const wristRollPivot = markNamedPart(mountPivotAtLocal('wrist_roll_pivot', wristHost, [0, L.wristLen, 0], {
        role: 'tool_flange_roll',
        order: 'XYZ',
        axes: ['y'],
        limitsDeg: { y: [-360, 360] }
    }));

    const flangeCollarGeo = makeLatheProfile([
        [0, 0], [0.095 * S, 0], [0.095 * S, 0.032 * S], [0.075 * S, 0.055 * S], [0, 0.055 * S]
    ], 16);
    wristRollPivot.add(markNamedPart(makeMesh('arm_tool_flange', flangeCollarGeo, matSlew)));

    // 6. Swappable End-Effectors (`claw_gripper` | `weld_torch` | `suction_array`)
    let tipOffsetY = 0.28 * S;
    if (endEffector === 'claw_gripper') {
        const palmBlock = markNamedPart(makeMesh('arm_gripper_palm', bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.075 * S, 0.12 * S, 0.014 * S, 2, L.smoothness)), matIron));
        palmBlock.position.set(0, 0.085 * S, 0);
        wristRollPivot.add(palmBlock);

        const fingerPts = [
            [0, 0], [0.048 * S, 0], [0.058 * S, 0.11 * S],
            [0.025 * S, 0.23 * S], [-0.012 * S, 0.22 * S], [0.012 * S, 0.11 * S]
        ];
        const fingerGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(fingerPts, 0.055 * S, 0.007 * S, { axis: 'z', bevelSegments: 1 }));
        const padGeo = makeRoundedBox(0.022 * S, 0.095 * S, 0.048 * S, 0.005 * S, 1, 2.5);
        for (const sgn of [-1, 1]) {
            const jaw = markNamedPart(makeMesh(`arm_gripper_jaw_${sgn > 0 ? 'l' : 'r'}`, fingerGeo, matSteel));
            jaw.position.set(sgn * 0.085 * S, 0.115 * S, 0);
            if (sgn < 0) jaw.rotation.y = Math.PI;
            wristRollPivot.add(jaw);

            const pad = makeMesh(`arm_gripper_pad_${sgn > 0 ? 'l' : 'r'}`, padGeo, matRubber);
            pad.position.set(sgn * 0.078 * S, 0.275 * S, 0);
            wristRollPivot.add(pad);
        }
        fingerGeo.dispose();
        padGeo.dispose();

        const sensorLed = makeMesh('arm_gripper_sensor', new THREE.SphereGeometry(0.022 * S, 8, 6), matGlow, false);
        sensorLed.position.set(0, 0.128 * S, 0);
        wristRollPivot.add(sensorLed);
        tipOffsetY = 0.34 * S;
    } else if (endEffector === 'weld_torch') {
        const torchBodyGeo = makeLatheProfile([
            [0, 0], [0.072 * S, 0], [0.068 * S, 0.12 * S], [0.044 * S, 0.16 * S],
            [0.036 * S, 0.27 * S], [0.024 * S, 0.31 * S], [0, 0.31 * S]
        ], 14);
        const torchBody = markNamedPart(makeMesh('arm_weld_torch_body', torchBodyGeo, matIron));
        torchBody.position.set(0, 0.045 * S, 0);
        wristRollPivot.add(torchBody);

        const shieldCupGeo = makeLatheProfile([
            [0, 0], [0.042 * S, 0], [0.034 * S, 0.065 * S], [0.020 * S, 0.065 * S], [0, 0.055 * S]
        ], 14);
        const shieldCup = markNamedPart(makeMesh('arm_weld_nozzle', shieldCupGeo, matSlew));
        shieldCup.position.set(0, 0.325 * S, 0);
        wristRollPivot.add(shieldCup);

        const arcTip = markNamedPart(makeMesh('arm_weld_arc_tip', new THREE.SphereGeometry(0.022 * S, 8, 8), matGlow, false));
        arcTip.position.set(0, 0.398 * S, 0);
        wristRollPivot.add(arcTip);

        const wireFeeder = makeMesh('arm_weld_wire_feeder', makeRoundedBox(0.07 * S, 0.11 * S, 0.08 * S, 0.012 * S, 1, 2.5), matArmor);
        wireFeeder.position.set(0, 0.13 * S, -0.075 * S);
        wristRollPivot.add(wireFeeder);
        tipOffsetY = 0.41 * S;
    } else {
        const manifold = markNamedPart(makeMesh('arm_suction_manifold', bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.048 * S, 0.32 * S, 0.012 * S, 2, L.smoothness)), matSteel));
        manifold.position.set(0, 0.075 * S, 0);
        wristRollPivot.add(manifold);

        const cupGeo = makeLatheProfile([
            [0, 0], [0.024 * S, 0], [0.024 * S, 0.035 * S], [0.052 * S, 0.085 * S], [0.046 * S, 0.095 * S], [0, 0.085 * S]
        ], 12);
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const cup = makeMesh(`arm_suction_cup_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, cupGeo, matRubber);
                cup.position.set(sx * 0.11 * S, 0.092 * S, sz * 0.11 * S);
                wristRollPivot.add(cup);
            }
        }
        cupGeo.dispose();

        const vacGauge = makeMesh('arm_vacuum_indicator', new THREE.SphereGeometry(0.024 * S, 8, 6), matGlow, false);
        vacGauge.position.set(0, 0.105 * S, 0);
        wristRollPivot.add(vacGauge);
        tipOffsetY = 0.19 * S;
    }

    // 7. Optional Cable Dress-Pack & Telemetry Cabinet (`hasCablePack`)
    if (hasCablePack) {
        const cabinet = markNamedPart(makeMesh('arm_telemetry_cabinet', bakeConvexEdgeHighlight(makeRoundedBox(0.34 * S, 0.24 * S, 0.14 * S, 0.018 * S, 2, L.smoothness)), matIron));
        cabinet.position.set(0, 0.24 * S, -0.46 * S);
        turretYawPivot.add(cabinet);

        mountSurfaceDecal('arm_telemetry_screen', cabinet, matTelemetry, [0.24 * S, 0.16 * S], {
            face: '-z',
            surfaceOffset: 0.005 * S,
            parent: turretYawPivot
        });

        const upperHosePts = [
            [-0.14 * S, 0.06 * S, -0.06 * S],
            [-0.18 * S, L.upperLen * 0.32, -0.10 * S],
            [-0.17 * S, L.upperLen * 0.68, -0.08 * S],
            [-0.13 * S, L.upperLen * 0.94, -0.04 * S]
        ];
        const upperHose = markNamedPart(makeMesh('arm_upper_dress_hose', makeTaperedTube(upperHosePts, 0.032 * S, 14, 10), matRubber));
        boomHost.add(upperHose);

        const clampGeo = makeRoundedBox(0.065 * S, 0.045 * S, 0.065 * S, 0.008 * S, 1, 2.5);
        for (const frac of [0.34, 0.68]) {
            const c = makeMesh(`arm_hose_clamp_${Math.round(frac * 100)}`, clampGeo, matSteel);
            c.position.set(-0.155 * S, L.upperLen * frac, -0.085 * S);
            boomHost.add(c);
        }
        clampGeo.dispose();

        const foreHosePts = [
            [-0.11 * S, 0.04 * S, -0.07 * S],
            [-0.14 * S, L.forearmLen * 0.45, -0.12 * S],
            [-0.10 * S, L.forearmLen * 0.88, -0.06 * S]
        ];
        const foreHose = markNamedPart(makeMesh('arm_forearm_dress_hose', makeTaperedTube(foreHosePts, 0.026 * S, 12, 8), matRubber));
        forearmHost.add(foreHose);
    }

    // 8. Standard Sockets & Analytical Colliders
    addSocket('claw_tip', wristRollPivot, [0, tipOffsetY, 0], [-Math.PI * 0.5, 0, 0], { accepts: ['tool', 'pickup', 'vfx_muzzle'] });
    addSocket('port_a', animGroup, [-0.43 * S, L.plinthH + 0.15 * S, 0], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [0.43 * S, L.plinthH + 0.15 * S, 0], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });

    addAutoCollider([plinth, pedestal], { name: 'col_arm_pedestal', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider(turretYawPivot, { name: 'col_arm_turret', type: 'box', parentNode: turretYawPivot, layer: 'mechanism' });
    addAutoCollider(boomHost, { name: 'col_arm_upper', type: 'box', parentNode: boomHost, layer: 'mechanism' });
    addAutoCollider(forearmHost, { name: 'col_arm_forearm', type: 'box', parentNode: forearmHost, layer: 'mechanism' });
    addAutoCollider(wristRollPivot, { name: 'col_arm_effector', type: 'box', parentNode: wristRollPivot, layer: 'mechanism' });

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