// Asset: mech_tetrapod_leg_joint | Pack: factory_pack | OpenPoly3D V1.0 Recipe
export const meta = {
    id: 'mech_tetrapod_leg_joint',
    name: 'Mech Tetrapod Leg Joint',
    pack: 'factory_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.45, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'articulated_actuator', 'pipe_ports'],
    sceneTags: ['mech', 'tetrapod', 'leg', 'joint', 'hydraulic', 'factory', 'machinery', 'industrial'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'industrial_ochre', options: ['industrial_ochre', 'tactical_slate', 'arctic_prototype'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        teethCount: { type: 'number', group: 'proportion', default: 12, min: 8, max: 16, step: 2 },
        legReach: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.18, step: 0.03 },
        hasArmorShroud: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Industrial Ochre Drive', values: { colorway: 'industrial_ochre', accentColor: '', teethCount: 12, legReach: 1.0, hasArmorShroud: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Exposed Frame 8T', values: { colorway: 'tactical_slate', accentColor: '', teethCount: 8, legReach: 0.85, hasArmorShroud: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Heavy Siege Actuator', values: { colorway: 'industrial_ochre', accentColor: '', teethCount: 16, legReach: 1.18, hasArmorShroud: true, nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Night Diagnostic Rig', values: { colorway: 'arctic_prototype', accentColor: '#00E5FF', teethCount: 12, legReach: 1.03, hasArmorShroud: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Extended Bare Linkage', values: { colorway: 'tactical_slate', accentColor: '#FF9E2C', teethCount: 14, legReach: 1.12, hasArmorShroud: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['mech_hydraulic_manifold', 'mech_tetrapod_chassis_hub', 'mech_stabilizer_foot_pad', 'mech_harmonic_gearbox'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal,
        buildMechanicalLeg, buildTelescopingPiston, makeRoundedBox, makeRecessedPanel,
        makeCogPoints, makeBeveledExtrude, makeLatheProfile, makeStrutBetween, makeTaperedTube,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['industrial_ochre', 'tactical_slate', 'arctic_prototype'], 'industrial_ochre');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const teethCount = clampInt(options.teethCount, 8, 16, 12);
    const legReach = clamp(options.legReach, 0.85, 1.18, 1.0);
    const hasArmorShroud = options.hasArmorShroud !== undefined ? Boolean(options.hasArmorShroud) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, teethCount, legReach, hasArmorShroud, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        industrial_ochre: { armor: '#D69A2D', frame: '#343B46', gear: '#D4A24C', chrome: '#C4D0DC', plinth: '#262B33', glow: '#FF9E2C' },
        tactical_slate: { armor: '#556270', frame: '#2B303A', gear: '#B8C4D0', chrome: '#CED8E2', plinth: '#20242C', glow: '#FF3B6B' },
        arctic_prototype: { armor: '#DCE4EC', frame: '#3A414A', gear: '#D4A24C', chrome: '#D6E2EE', plinth: '#282E38', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.industrial_ochre;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        baseW: 0.92 * S,
        baseH: 0.16 * S,
        baseD: 0.92 * S,
        hubY: 0.94 * S,
        hubZ: -0.34 * S,
        rGear: 0.25 * S,
        rRotor: 0.20 * S,
        rCoxa: 0.16 * S,
        rKnee: 0.17 * S,
        rDial: 0.115 * S,
        coxaZ: 0.34 * S,
        kneeY: 0.30 * S * legReach,
        kneeZ: 0.96 * S * legReach,
        footZ: 1.38 * S * legReach,
        footH: 0.14 * S
    });

    const matArmor = makeMat('mat_joint_armor', 'primary_surface', {
        color: pal.armor,
        roughness: 0.28,
        metalness: 0.24,
        microKind: 'panel_lines',
        weathering: roleProfile.weatheringPreset
    });
    const matFrame = makeMat('mat_joint_frame', 'metal_hardware', {
        color: pal.frame,
        roughness: 0.42,
        metalness: 0.52,
        hdrMetalness: 0.84,
        microKind: 'metal'
    });
    const matGearZ = makeMat('mat_joint_gear_z', 'metal_hardware', {
        color: pal.gear,
        roughness: 0.22,
        metalness: 0.58,
        hdrMetalness: 0.92,
        aoAxis: 'radial_z'
    });
    const matRotorY = makeMat('mat_joint_rotor_y', 'metal_hardware', {
        color: pal.gear,
        roughness: 0.22,
        metalness: 0.58,
        hdrMetalness: 0.92,
        aoAxis: 'radial_y'
    });
    const matChrome = makeMat('mat_joint_chrome', 'metal_hardware', {
        color: pal.chrome,
        roughness: 0.18,
        metalness: 0.58,
        hdrMetalness: 0.94
    });
    const matRubber = makeMat('mat_joint_plinth', 'stone_mineral', {
        color: pal.plinth,
        roughness: 0.88,
        metalness: 0.04,
        microKind: 'rubber'
    });
    const matGlow = makeMat('mat_joint_beacon', 'emissive_core', {
        color: glowHex,
        roughness: 0.12,
        metalness: 0.08,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.55 : 0.32,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.32,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.industrial_ochre;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_joint_armor) matByName.mat_joint_armor.color.set(p.armor);
        if (matByName.mat_joint_frame) matByName.mat_joint_frame.color.set(p.frame);
        if (matByName.mat_joint_gear_z) matByName.mat_joint_gear_z.color.set(p.gear);
        if (matByName.mat_joint_rotor_y) matByName.mat_joint_rotor_y.color.set(p.gear);
        if (matByName.mat_joint_beacon) {
            matByName.mat_joint_beacon.color.set(g);
            setDayEmissive(matByName.mat_joint_beacon, g, 0.32);
            setNightEmissive(matByName.mat_joint_beacon, g, 1.55);
        }
    });

    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, L.hubY, L.hubZ], {
        role: 'tetrapod_hub', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-6, 6], y: [-12, 12], z: [-6, 6] }
    }));

    const plinthCore = markNamedPart(makeMesh('tetrapod_base_plinth', makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.03 * S, 2, 2.5), matRubber));
    plinthCore.position.set(0, L.baseH * 0.5, L.hubZ);
    animGroup.add(plinthCore);

    const outriggerPadGeo = makeRoundedBox(0.26 * S, 0.10 * S, 0.26 * S, 0.025 * S, 2, 2.5);
    const boltGeo = makeRoundedBox(0.055 * S, 0.04 * S, 0.055 * S, 0.01 * S, 1, 2.6);
    const tetrapodAngles = [45, 135, -45, -135];
    for (let i = 0; i < tetrapodAngles.length; i++) {
        const rad = (tetrapodAngles[i] * Math.PI) / 180;
        const sx = Math.sin(rad);
        const cz = Math.cos(rad);
        const padX = sx * 0.54 * S;
        const padZ = L.hubZ + cz * 0.54 * S;
        const pad = makeMesh(`tetrapod_outrigger_pad_${i + 1}`, outriggerPadGeo, matRubber);
        pad.position.set(padX, 0.05 * S, padZ);
        pad.rotation.y = rad;
        animGroup.add(pad);

        const bolt = makeMesh(`tetrapod_anchor_bolt_${i + 1}`, boltGeo, matChrome);
        bolt.position.set(padX, 0.115 * S, padZ);
        animGroup.add(bolt);

        makeStrutBetween(
            `tetrapod_outrigger_arm_${i + 1}`,
            [sx * 0.24 * S, L.baseH * 0.85, L.hubZ + cz * 0.24 * S],
            [padX, 0.09 * S, padZ],
            [0.068 * S, 0.055 * S],
            matFrame,
            { parent: animGroup }
        );
    }
    outriggerPadGeo.dispose();
    boltGeo.dispose();

    for (const sgn of [-1, 1]) {
        makeStrutBetween(
            `stanchion_front_${sgn > 0 ? 'l' : 'r'}`,
            [sgn * 0.30 * S, L.baseH - 0.02 * S, L.hubZ + 0.22 * S],
            [sgn * 0.26 * S, L.hubY - 0.14 * S, L.hubZ + 0.06 * S],
            [0.072 * S, 0.062 * S],
            matFrame,
            { parent: animGroup }
        );
        makeStrutBetween(
            `stanchion_rear_${sgn > 0 ? 'l' : 'r'}`,
            [sgn * 0.30 * S, L.baseH - 0.02 * S, L.hubZ - 0.22 * S],
            [sgn * 0.26 * S, L.hubY - 0.14 * S, L.hubZ - 0.06 * S],
            [0.072 * S, 0.062 * S],
            matFrame,
            { parent: animGroup }
        );
    }

    const crossBeam = makeMesh('stanchion_cross_beam', bakeConvexEdgeHighlight(makeRoundedBox(0.68 * S, 0.12 * S, 0.24 * S, 0.025 * S, 2, 2.55)), matFrame);
    crossBeam.position.set(0, L.baseH + 0.32 * S, L.hubZ);
    animGroup.add(crossBeam);

    const hubHousing = markNamedPart(makeMesh('tetrapod_hub_housing', bakeConvexEdgeHighlight(makeRoundedBox(0.64 * S, 0.50 * S, 0.58 * S, 0.045 * S, 2, 2.55)), matArmor));
    chassisPivot.add(hubHousing);

    const hubLowerCradle = makeMesh('tetrapod_hub_cradle', bakeConvexEdgeHighlight(makeRoundedBox(0.68 * S, 0.16 * S, 0.52 * S, 0.03 * S, 2, 2.55)), matFrame);
    hubLowerCradle.position.set(0, -0.22 * S, 0);
    chassisPivot.add(hubLowerCradle);

    const flangeGeo = makeLatheProfile([
        [0, 0], [0.15 * S, 0], [0.15 * S, 0.04 * S], [0.115 * S, 0.04 * S],
        [0.115 * S, 0.16 * S], [0.08 * S, 0.16 * S], [0, 0.16 * S]
    ], 14);
    for (const sgn of [-1, 1]) {
        const port = makeMesh(`hydraulic_port_flange_${sgn > 0 ? 'l' : 'r'}`, flangeGeo, matFrame);
        port.rotation.z = -sgn * Math.PI * 0.5;
        port.position.set(sgn * 0.31 * S, -0.06 * S, 0.04 * S);
        chassisPivot.add(port);
    }
    flangeGeo.dispose();

    const finGeo = makeRoundedBox(0.46 * S, 0.028 * S, 0.07 * S, 0.008 * S, 1, 2.6);
    for (let f = 0; f < 3; f++) {
        const fin = makeMesh(`hub_cooling_fin_${f + 1}`, finGeo, matFrame);
        fin.position.set(0, 0.12 * S - f * 0.095 * S, -0.31 * S);
        chassisPivot.add(fin);
    }
    finGeo.dispose();

    const matStencil = makeCanvasDecal('mat_joint_stencil', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.fillStyle = '#1C212A';
        ctx2d.fillRect(16, 16, w - 32, h - 32);
        ctx2d.fillStyle = '#D4A24C';
        for (let i = 0; i < 6; i++) {
            ctx2d.fillRect(28 + i * 76, 26, 40, 22);
        }
        ctx2d.fillStyle = '#EEF5FB';
        ctx2d.font = 'bold 64px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('TP-04 JOINT', w * 0.5, h * 0.62, w - 64);
    }, { width: 512, height: 256, roughness: 0.45, metalness: 0.1 });
    mountSurfaceDecal('hub_id_stencil', hubHousing, matStencil, [0.42 * S, 0.20 * S], {
        face: '+x', offsetUV: [0, 0.08 * S], surfaceOffset: 0.0045 * S, parent: chassisPivot
    });

    const gearPivot = markNamedPart(mountPivotAtLocal('gear_pivot', chassisPivot, [0, -0.02 * S, -0.37 * S], {
        role: 'harmonic_drive_gear', order: 'XYZ', axes: ['z'],
        limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: 16, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const cogGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeCogPoints(teethCount, L.rGear, L.rGear * 0.78, 0.48), 0.09 * S, 0.012 * S, { axis: 'z', bevelSegments: 1 }));
    gearPivot.add(markNamedPart(makeMesh('harmonic_spur_gear', cogGeo, matGearZ)));
    cogGeo.dispose();
    const gearHubGeo = makeLatheProfile([[0, -0.065 * S], [0.095 * S, -0.065 * S], [0.095 * S, 0.065 * S], [0, 0.065 * S]], 14);
    gearHubGeo.rotateX(Math.PI * 0.5);
    gearPivot.add(makeMesh('harmonic_gear_hub', gearHubGeo, matFrame));
    gearHubGeo.dispose();

    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', chassisPivot, [0, 0.30 * S, 0], {
        role: 'slew_valve_rotor', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 10, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const slewBaseGeo = makeLatheProfile([[0, -0.05 * S], [L.rRotor, -0.05 * S], [L.rRotor, 0.03 * S], [L.rRotor * 0.72, 0.06 * S], [0, 0.06 * S]], 16);
    rotorPivot.add(makeMesh('slew_turret_ring', slewBaseGeo, matFrame));
    slewBaseGeo.dispose();
    const valveRimGeo = new THREE.TorusGeometry(L.rRotor * 0.78, 0.022 * S, 8, 16);
    valveRimGeo.rotateX(Math.PI * 0.5);
    const valveRim = makeMesh('slew_valve_rim', valveRimGeo, matRotorY);
    valveRim.position.set(0, 0.08 * S, 0);
    rotorPivot.add(valveRim);
    valveRimGeo.dispose();
    const spokeGeo = makeRoundedBox(L.rRotor * 1.48, 0.024 * S, 0.024 * S, 0.006 * S, 1, 2.6);
    const sp1 = makeMesh('slew_valve_spoke_1', spokeGeo, matFrame);
    sp1.position.set(0, 0.08 * S, 0);
    const sp2 = makeMesh('slew_valve_spoke_2', spokeGeo, matFrame);
    sp2.position.set(0, 0.08 * S, 0);
    sp2.rotation.y = Math.PI * 0.5;
    rotorPivot.add(sp1, sp2);
    spokeGeo.dispose();

    const accumGeo = makeLatheProfile([[0, -0.18 * S], [0.09 * S, -0.18 * S], [0.105 * S, -0.14 * S], [0.105 * S, 0.14 * S], [0.075 * S, 0.18 * S], [0, 0.18 * S]], 14);
    const accumulator = makeMesh('hydraulic_accumulator_tank', accumGeo, matFrame);
    accumulator.position.set(-0.42 * S, 0.08 * S, -0.08 * S);
    chassisPivot.add(accumulator);
    accumGeo.dispose();

    const dialGeo = makeLatheProfile([[0, -0.04 * S], [L.rDial, -0.04 * S], [L.rDial, 0.04 * S], [0, 0.04 * S]], 16);
    dialGeo.rotateX(Math.PI * 0.5);
    const dialBody = makeMesh('pressure_gauge_housing', dialGeo, matFrame);
    dialBody.position.set(-0.42 * S, 0.14 * S, 0.12 * S);
    chassisPivot.add(dialBody);
    dialGeo.dispose();

    const matGauge = makeCanvasDecal('mat_pressure_gauge', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#141820';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.strokeStyle = '#FF3B6B';
        ctx2d.lineWidth = 12;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.32, -Math.PI * 0.25, Math.PI * 0.15);
        ctx2d.stroke();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.5);
        ctx2d.lineTo(w * 0.74, h * 0.28);
        ctx2d.stroke();
    }, {
        width: 256, height: 256, clipCircle: true,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
    });
    mountSurfaceDecal('pressure_gauge_dial', dialBody, matGauge, [L.rDial * 1.65, L.rDial * 1.65], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: chassisPivot
    });

    const hoseGeo = makeTaperedTube(
        [[-0.42 * S, -0.08 * S, -0.08 * S], [-0.46 * S, -0.20 * S, 0.04 * S], [-0.30 * S, -0.18 * S, 0.16 * S], [-0.14 * S, -0.06 * S, 0.24 * S]],
        0.026 * S, 12, 8
    );
    chassisPivot.add(makeMesh('hydraulic_manifold_hose', hoseGeo, matRubber));
    hoseGeo.dispose();

    const beaconBaseGeo = makeLatheProfile([[0, 0], [0.068 * S, 0], [0.068 * S, 0.04 * S], [0.05 * S, 0.065 * S], [0, 0.065 * S]], 12);
    const beaconBase = makeMesh('status_beacon_base', beaconBaseGeo, matFrame);
    beaconBase.position.set(0.32 * S, 0.24 * S, -0.16 * S);
    const beaconOrb = makeMesh('status_beacon_orb', new THREE.SphereGeometry(0.058 * S, 12, 8), matGlow, false);
    beaconOrb.position.set(0.32 * S, 0.345 * S, -0.16 * S);
    chassisPivot.add(beaconBase, beaconOrb);
    beaconBaseGeo.dispose();

    const leg = buildMechanicalLeg('leg_main', chassisPivot, {
        coxaPos: [0, 0, L.coxaZ],
        kneePos: [0, L.kneeY, L.kneeZ],
        footPos: [0, -L.hubY + L.footH * 0.5, L.footZ],
        includeFemurPivot: true,
        includeAnklePivot: true
    });

    const coxaDrumGeo = makeLatheProfile([
        [0, -0.18 * S], [L.rCoxa, -0.18 * S], [L.rCoxa, 0.18 * S], [0, 0.18 * S]
    ], 16);
    coxaDrumGeo.rotateZ(Math.PI * 0.5);
    leg.coxaPivot.add(markNamedPart(makeMesh('coxa_gimbal_drum', coxaDrumGeo, matFrame)));
    coxaDrumGeo.dispose();

    const coxaYoke = makeMesh('coxa_clevis_yoke', bakeConvexEdgeHighlight(makeRoundedBox(0.42 * S, 0.26 * S, 0.26 * S, 0.035 * S, 2, 2.55)), matArmor);
    coxaYoke.position.set(0, 0, -0.06 * S);
    leg.coxaPivot.add(coxaYoke);

    for (const sgn of [-1, 1]) {
        makeStrutBetween(
            `femur_spar_${sgn > 0 ? 'l' : 'r'}`,
            [sgn * 0.11 * S, 0, 0],
            [sgn * 0.10 * S, leg.femurEndLocal[1], leg.femurEndLocal[2]],
            [0.058 * S, 0.050 * S],
            matFrame,
            { parent: leg.femurHost }
        );
    }

    const femurPitch = -Math.atan2(leg.femurEndLocal[1], Math.max(1e-4, leg.femurEndLocal[2]));
    const femurCenterY = leg.femurEndLocal[1] * 0.5;
    const femurCenterZ = leg.femurEndLocal[2] * 0.5;
    const femurCore = makeMesh('femur_core_brace', bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.14 * S, leg.femurLength * 0.42, 0.025 * S, 2, 2.55)), matFrame);
    femurCore.position.set(0, femurCenterY, femurCenterZ);
    femurCore.rotation.x = femurPitch;
    leg.femurHost.add(femurCore);

    if (hasArmorShroud) {
        const femurShroud = markNamedPart(makeMesh('femur_armor_shroud', bakeConvexEdgeHighlight(makeRoundedBox(0.30 * S, 0.20 * S, leg.femurLength * 0.72, 0.035 * S, 2, 2.55)), matArmor));
        femurShroud.position.set(0, femurCenterY + 0.075 * S, femurCenterZ);
        femurShroud.rotation.x = femurPitch;
        leg.femurHost.add(femurShroud);
    }

    const kneeDrumGeo = makeLatheProfile([
        [0, -0.19 * S], [L.rKnee, -0.19 * S], [L.rKnee * 0.88, -0.15 * S],
        [L.rKnee * 0.88, 0.15 * S], [L.rKnee, 0.19 * S], [0, 0.19 * S]
    ], 18);
    kneeDrumGeo.rotateZ(Math.PI * 0.5);
    leg.kneePivot.add(markNamedPart(makeMesh('knee_harmonic_drum', kneeDrumGeo, matFrame)));
    kneeDrumGeo.dispose();

    const kneeCapGeo = makeLatheProfile([[0, 0], [L.rKnee * 0.62, 0], [L.rKnee * 0.52, 0.045 * S], [0, 0.045 * S]], 14);
    for (const sgn of [-1, 1]) {
        const kCap = makeMesh(`knee_endcap_${sgn > 0 ? 'l' : 'r'}`, kneeCapGeo, matChrome);
        kCap.rotation.z = -sgn * Math.PI * 0.5;
        kCap.position.set(sgn * 0.185 * S, 0, 0);
        leg.kneePivot.add(kCap);
    }
    kneeCapGeo.dispose();

    const kneeSensor = makeMesh('knee_diagnostic_strip', makeRecessedPanel(0.14 * S, 0.07 * S, 0.08 * S, 0.015 * S, 0.03 * S, 0.008 * S), matGlow, false);
    kneeSensor.position.set(0, 0.06 * S, L.rKnee - 0.02 * S);
    leg.kneePivot.add(kneeSensor);

    if (hasArmorShroud) {
        const kneeShield = markNamedPart(makeMesh('knee_armor_guard', bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.28 * S, 0.22 * S, 0.04 * S, 2, 2.55)), matArmor));
        kneeShield.position.set(0, 0.08 * S, 0.08 * S);
        leg.kneePivot.add(kneeShield);
    }

    for (const sgn of [-1, 1]) {
        makeStrutBetween(
            `tibia_strut_${sgn > 0 ? 'l' : 'r'}`,
            [sgn * 0.095 * S, 0, 0],
            [sgn * 0.075 * S, leg.footEndLocal[1], leg.footEndLocal[2]],
            [0.052 * S, 0.042 * S],
            matFrame,
            { parent: leg.kneePivot }
        );
    }

    const tibiaTilt = Math.atan2(leg.footEndLocal[2], Math.max(1e-4, -leg.footEndLocal[1]));
    if (hasArmorShroud) {
        const tibiaGuard = markNamedPart(makeMesh('tibia_armor_guard', bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, leg.tibiaLength * 0.54, 0.18 * S, 0.03 * S, 2, 2.55)), matArmor));
        tibiaGuard.position.set(0, leg.footEndLocal[1] * 0.48, leg.footEndLocal[2] * 0.48 + 0.06 * S);
        tibiaGuard.rotation.x = -tibiaTilt;
        leg.kneePivot.add(tibiaGuard);
    }

    buildTelescopingPiston(
        'hip_actuator_piston',
        chassisPivot,
        [0, 0.22 * S, 0.24 * S],
        leg.femurHost,
        [0, leg.femurEndLocal[1] * 0.56 + 0.09 * S, leg.femurEndLocal[2] * 0.56],
        [0.046 * S, 0.026 * S],
        { cylinder: matFrame, rod: matChrome }
    );

    buildTelescopingPiston(
        'knee_actuator_piston',
        leg.femurHost,
        [0, leg.femurEndLocal[1] * 0.42 - 0.10 * S, leg.femurEndLocal[2] * 0.42],
        leg.kneePivot,
        [0, leg.footEndLocal[1] * 0.40, leg.footEndLocal[2] * 0.40 - 0.05 * S],
        [0.044 * S, 0.025 * S],
        { cylinder: matFrame, rod: matChrome }
    );

    const ankleHost = leg.anklePivot || leg.kneePivot;
    const ankleOffset = leg.anklePivot ? [0, 0, 0] : leg.footEndLocal;

    const footPad = markNamedPart(makeMesh('stabilizer_foot_pad', makeRoundedBox(0.36 * S, L.footH, 0.44 * S, 0.03 * S, 2, 2.5), matRubber));
    footPad.position.set(ankleOffset[0], ankleOffset[1], ankleOffset[2]);
    ankleHost.add(footPad);

    const ankleClevis = makeMesh('ankle_clevis_collar', bakeConvexEdgeHighlight(makeRoundedBox(0.26 * S, 0.12 * S, 0.26 * S, 0.025 * S, 2, 2.55)), matFrame);
    ankleClevis.position.set(ankleOffset[0], ankleOffset[1] + L.footH * 0.5 + 0.02 * S, ankleOffset[2]);
    ankleHost.add(ankleClevis);

    for (const sgn of [-1, 1]) {
        const toeClaw = makeMesh(`foot_toe_claw_${sgn > 0 ? 'l' : 'r'}`, bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.09 * S, 0.18 * S, 0.02 * S, 2, 2.55)), matArmor);
        toeClaw.position.set(ankleOffset[0] + sgn * 0.11 * S, ankleOffset[1] - 0.02 * S, ankleOffset[2] + 0.22 * S);
        ankleHost.add(toeClaw);
    }

    const heelSpur = makeMesh('foot_heel_spur', bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.08 * S, 0.16 * S, 0.02 * S, 2, 2.55)), matFrame);
    heelSpur.position.set(ankleOffset[0], ankleOffset[1] - 0.025 * S, ankleOffset[2] - 0.22 * S);
    ankleHost.add(heelSpur);

    addSocket('port_a', animGroup, [-0.47 * S, L.hubY - 0.06 * S, L.hubZ + 0.04 * S], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [0.47 * S, L.hubY - 0.06 * S, L.hubZ + 0.04 * S], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('claw_tip', ankleHost, [ankleOffset[0], ankleOffset[1], ankleOffset[2] + 0.30 * S], [0, 0, 0], { accepts: ['vfx_impact', 'prop_small'] });

    addAutoCollider([plinthCore, hubHousing], { name: 'col_tetrapod_hub', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider(leg.femurHost, { name: 'col_leg_femur', type: 'box', parentNode: leg.femurHost, layer: 'mechanism' });
    addAutoCollider(ankleHost, { name: 'col_leg_foot', type: 'box', parentNode: ankleHost, layer: 'mechanism' });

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