// Asset: mech_manipulator_arm | Pack: factory_pack | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16C_precision_machinery | Rig: rotary_mechanism (nested articulated chain)
// Actuators: 2x look_at_pair telescoping hydraulic pistons | Sockets: claw_tip, port_a, port_b

export const meta = {
    id: 'mech_manipulator_arm',
    name: 'Mech Manipulator Arm',
    pack: 'factory_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.35, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'articulated_manipulator', 'pipe_ports'],
    sceneTags: ['mech', 'manipulator', 'robotic_arm', 'factory', 'hydraulic', 'industrial', 'machinery'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'hazard_amber', options: ['hazard_amber', 'titan_cobalt', 'stealth_olive'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        boomLength: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.25, step: 0.05 },
        clawStyle: { type: 'select', group: 'structure', default: 'three_jaw', options: ['three_jaw', 'two_jaw_heavy'] },
        hasTelemetryPod: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Hazard Amber 3-Jaw',
            values: { colorway: 'hazard_amber', accentColor: '', boomLength: 1.0, clawStyle: 'three_jaw', hasTelemetryPod: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact 2-Jaw Loader',
            values: { colorway: 'stealth_olive', accentColor: '', boomLength: 0.85, clawStyle: 'two_jaw_heavy', hasTelemetryPod: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Extended Titan Reach',
            values: { colorway: 'titan_cobalt', accentColor: '', boomLength: 1.25, clawStyle: 'three_jaw', hasTelemetryPod: true, nightMode: false, scale: 1.18 }
        },
        night_or_state: {
            label: 'Night Shift Active',
            values: { colorway: 'hazard_amber', accentColor: '#00E5FF', boomLength: 1.05, clawStyle: 'three_jaw', hasTelemetryPod: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Heavy Pinch Manipulator',
            values: { colorway: 'titan_cobalt', accentColor: '#FF9E2C', boomLength: 1.1, clawStyle: 'two_jaw_heavy', hasTelemetryPod: true, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['heavy_gantry_crane', 'hydraulic_press_unit', 'automated_weld_cell', 'mech_maintenance_bay'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeOffsetGroup, mountPivotAtLocal,
        makeRoundedBox, makeCogPoints, makeBeveledExtrude, makeRecessedPanel,
        makeLatheProfile, makeTaperedTube, makeCanvasDecal, mountSurfaceDecal,
        bakeConvexEdgeHighlight, buildTelescopingPiston, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['hazard_amber', 'titan_cobalt', 'stealth_olive'], 'hazard_amber');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const boomLength = clamp(options.boomLength, 0.85, 1.25, 1.0);
    const clawStyle = pick(options.clawStyle, ['three_jaw', 'two_jaw_heavy'], 'three_jaw');
    const hasTelemetryPod = options.hasTelemetryPod !== undefined ? Boolean(options.hasTelemetryPod) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, boomLength, clawStyle, hasTelemetryPod, nightMode, scale: S });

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
        hazard_amber: { armor: '#E29828', trim: '#2E343E', iron: '#3C4450', gear: '#C6CED8', base: '#252A32', glow: '#00E5FF' },
        titan_cobalt: { armor: '#2F6FD6', trim: '#28303D', iron: '#3A4352', gear: '#D4A24C', base: '#222730', glow: '#FF9E2C' },
        stealth_olive: { armor: '#4E6B48', trim: '#262B28', iron: '#39403C', gear: '#B8C4D0', base: '#242724', glow: '#FF3B6B' }
    };
    const pal = PALETTES[colorway] || PALETTES.hazard_amber;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        boomLength,
        baseW: 1.06 * S,
        baseH: 0.24 * S,
        baseD: 1.06 * S,
        pedestalH: 0.28 * S,
        slewY: 0.52 * S,
        rSlew: 0.36 * S,
        turretH: 0.34 * S,
        shoulderLocalY: 0.32 * S,
        shoulderLocalZ: 0.08 * S,
        rShoulderDrum: 0.145 * S,
        upperLen: 1.06 * S * boomLength,
        rElbowDrum: 0.115 * S,
        forearmLen: 0.86 * S * boomLength,
        rWrist: 0.092 * S,
        wristToTipY: 0.32 * S,
        rGauge: 0.082 * S,
        pistonBaseY: 0.14 * S,
        pistonBaseZ: 0.30 * S
    });

    const matBase = makeMat('mat_arm_base', 'stone_mineral', {
        color: pal.base,
        roughness: 0.88,
        metalness: 0.04
    });
    const matArmor = makeMat('mat_arm_armor', 'primary_surface', {
        color: pal.armor,
        roughness: 0.36,
        metalness: 0.22,
        hdrMetalness: 0.42,
        microKind: 'panel_lines',
        weathering: roleProfile.weatheringPreset
    });
    const matTrim = makeMat('mat_arm_trim', 'secondary_trim', {
        color: pal.trim,
        roughness: 0.54,
        metalness: 0.18
    });
    const matDarkIron = makeMat('mat_arm_iron', 'metal_hardware', {
        color: pal.iron,
        roughness: 0.42,
        metalness: 0.50,
        hdrMetalness: 0.82
    });
    const matSlewGear = makeMat('mat_arm_slew_gear', 'metal_hardware', {
        color: pal.gear,
        roughness: 0.22,
        metalness: 0.58,
        hdrMetalness: 0.90,
        aoAxis: 'radial_y'
    });
    const matDrumSteel = makeMat('mat_arm_drum_steel', 'metal_hardware', {
        color: pal.gear,
        roughness: 0.24,
        metalness: 0.56,
        hdrMetalness: 0.88,
        aoAxis: 'radial_x'
    });
    const matChrome = makeMat('mat_arm_chrome', 'metal_hardware', {
        color: '#DCE4EC',
        roughness: 0.18,
        metalness: 0.58,
        hdrMetalness: 0.92
    });
    const matRubber = makeMat('mat_arm_rubber', 'secondary_trim', {
        color: '#22262E',
        roughness: 0.84,
        metalness: 0.04,
        microKind: 'rubber'
    });
    const matBeacon = makeMat('mat_arm_beacon', 'emissive_core', {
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

    const matHazardDecal = makeCanvasDecal('mat_arm_hazard_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1D222B';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = '#E6A62A';
        for (let i = -h; i < w + h; i += 44) {
            ctx2d.beginPath();
            ctx2d.moveTo(i, h);
            ctx2d.lineTo(i + 22, h);
            ctx2d.lineTo(i + 22 + h * 0.45, h * 0.62);
            ctx2d.lineTo(i + h * 0.45, h * 0.62);
            ctx2d.closePath();
            ctx2d.fill();
        }
        ctx2d.fillStyle = '#F2F6FA';
        ctx2d.font = 'bold 58px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('MK-07', w * 0.5, h * 0.30, w * 0.84);
    }, { width: 256, height: 128, roughness: 0.44, metalness: 0.08 });

    const matGaugeDecal = makeCanvasDecal('mat_arm_pressure_gauge', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#161B24';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.41, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.strokeStyle = '#E29828';
        ctx2d.lineWidth = 14;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.32, Math.PI * 0.85, Math.PI * 1.95);
        ctx2d.stroke();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 11;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.5);
        ctx2d.lineTo(w * 0.74, h * 0.28);
        ctx2d.stroke();
        ctx2d.fillStyle = '#DCE4EC';
        ctx2d.font = 'bold 34px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('BAR', w * 0.5, h * 0.76, w * 0.46);
    }, {
        width: 256,
        height: 256,
        clipCircle: true,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.2,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.hazard_amber;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_arm_armor) matByName.mat_arm_armor.color.set(p.armor);
        if (matByName.mat_arm_trim) matByName.mat_arm_trim.color.set(p.trim);
        if (matByName.mat_arm_iron) matByName.mat_arm_iron.color.set(p.iron);
        if (matByName.mat_arm_slew_gear) matByName.mat_arm_slew_gear.color.set(p.gear);
        if (matByName.mat_arm_drum_steel) matByName.mat_arm_drum_steel.color.set(p.gear);
        if (matByName.mat_arm_base) matByName.mat_arm_base.color.set(p.base);
        if (matByName.mat_arm_beacon) {
            matByName.mat_arm_beacon.color.set(g);
            setDayEmissive(matByName.mat_arm_beacon, g, 0.32);
            setNightEmissive(matByName.mat_arm_beacon, g, 1.55);
        }
        if (matByName.mat_arm_pressure_gauge) {
            setDayEmissive(matByName.mat_arm_pressure_gauge, g, 0.22);
            setNightEmissive(matByName.mat_arm_pressure_gauge, g, 1.2);
        }
    });

    // ---- 1. Static Industrial Base & Pedestal (All features strictly below slewY for 360° yaw clearance) ----
    const octR = L.baseW * 0.52;
    const octPts = [];
    for (let i = 0; i < 8; i++) {
        const a = (i / 8) * Math.PI * 2 + Math.PI / 8;
        octPts.push([Math.cos(a) * octR, Math.sin(a) * octR]);
    }
    const basePlinthGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(octPts, L.baseH, 0.024 * S, { axis: 'y', bevelSegments: 2 }));
    const basePlinth = markNamedPart(makeMesh('arm_base_plinth', basePlinthGeo, matBase));
    basePlinth.position.set(0, L.baseH * 0.5, 0);
    animGroup.add(basePlinth);
    basePlinthGeo.dispose();

    const pedLatheGeo = makeLatheProfile([
        [0, 0],
        [L.rSlew * 1.18, 0],
        [L.rSlew * 1.14, 0.05 * S],
        [L.rSlew * 0.96, 0.09 * S],
        [L.rSlew * 0.92, L.pedestalH - 0.03 * S],
        [L.rSlew * 1.02, L.pedestalH],
        [0, L.pedestalH]
    ], 18);
    const pedestal = markNamedPart(makeMesh('arm_pedestal_column', pedLatheGeo, matDarkIron));
    pedestal.position.set(0, L.baseH - 0.015 * S, 0);
    animGroup.add(pedestal);
    pedLatheGeo.dispose();

    const boltGeo = makeRoundedBox(0.068 * S, 0.044 * S, 0.068 * S, 0.012 * S, 1, 2.5);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const bolt = makeMesh(`arm_anchor_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matChrome);
            bolt.position.set(sx * L.baseW * 0.36, L.baseH + 0.014 * S, sz * L.baseD * 0.36);
            animGroup.add(bolt);
        }
    }
    boltGeo.dispose();

    const flangeGeo = makeLatheProfile([
        [0.06 * S, 0],
        [0.12 * S, 0],
        [0.12 * S, 0.032 * S],
        [0.088 * S, 0.032 * S],
        [0.088 * S, 0.14 * S],
        [0.06 * S, 0.14 * S]
    ], 12);
    for (const sgn of [-1, 1]) {
        const port = makeMesh(`arm_hydraulic_port_${sgn > 0 ? 'l' : 'r'}`, flangeGeo, matDarkIron);
        port.rotation.z = -sgn * Math.PI * 0.5;
        port.position.set(sgn * (L.baseW * 0.42), L.baseH * 0.58, 0);
        animGroup.add(port);
    }
    flangeGeo.dispose();

    const rearBox = makeMesh('arm_power_junction_box', makeRoundedBox(0.36 * S, 0.18 * S, 0.16 * S, 0.02 * S, 2, 2.5), matTrim);
    rearBox.position.set(0, L.baseH + 0.08 * S, -L.rSlew * 0.96);
    animGroup.add(rearBox);

    const frontBumper = makeMesh('arm_front_bumper', makeRoundedBox(0.42 * S, 0.11 * S, 0.10 * S, 0.018 * S, 2, 2.5), matArmor);
    frontBumper.position.set(0, L.baseH * 0.54, L.baseD * 0.47);
    animGroup.add(frontBumper);

    // ---- 2. Turret Yaw Assembly (turret_yaw_pivot: 360° concentric rotary ring) ----
    const turretYawPivot = markNamedPart(mountPivotAtLocal('turret_yaw_pivot', animGroup, [0, L.slewY, 0], {
        role: 'turret_yaw',
        order: 'YXZ',
        axes: ['y'],
        limitsDeg: { y: [-360, 360] }
    }));

    const slewCogGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeCogPoints(20, L.rSlew, L.rSlew * 0.87, 0.48), 0.075 * S, 0.008 * S, { axis: 'y', bevelSegments: 1 }));
    const slewRing = markNamedPart(makeMesh('arm_slew_ring_gear', slewCogGeo, matSlewGear));
    slewRing.position.set(0, 0.032 * S, 0);
    turretYawPivot.add(slewRing);
    slewCogGeo.dispose();

    const turretDeck = markNamedPart(makeMesh('arm_turret_deck', bakeConvexEdgeHighlight(makeRoundedBox(0.56 * S, 0.16 * S, 0.68 * S, 0.036 * S, 2, 2.5)), matArmor));
    turretDeck.position.set(0, 0.13 * S, -0.04 * S);
    turretYawPivot.add(turretDeck);

    const cheekPts = [
        [-0.22 * S, -0.02 * S],
        [0.24 * S, -0.02 * S],
        [0.20 * S, 0.34 * S],
        [-0.08 * S, 0.34 * S]
    ];
    const cheekGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(cheekPts, 0.075 * S, 0.014 * S, { axis: 'x', bevelSegments: 2 }));
    for (const sgn of [-1, 1]) {
        const cheek = makeMesh(`arm_shoulder_cheek_${sgn > 0 ? 'l' : 'r'}`, cheekGeo, matDarkIron);
        cheek.position.set(sgn * 0.19 * S, 0.15 * S, 0.04 * S);
        turretYawPivot.add(cheek);
    }
    cheekGeo.dispose();

    const counterWeight = markNamedPart(makeMesh('arm_counterweight', bakeConvexEdgeHighlight(makeRoundedBox(0.48 * S, 0.30 * S, 0.30 * S, 0.034 * S, 2, 2.5)), matTrim));
    counterWeight.position.set(0, 0.28 * S, -0.26 * S);
    turretYawPivot.add(counterWeight);

    const finGeo = makeRoundedBox(0.38 * S, 0.024 * S, 0.055 * S, 0.006 * S, 1, 2.6);
    for (let f = 0; f < 3; f++) {
        const fin = makeMesh(`arm_cooling_fin_${f + 1}`, finGeo, matDarkIron);
        fin.position.set(0, 0.20 * S + f * 0.072 * S, -0.42 * S);
        turretYawPivot.add(fin);
    }
    finGeo.dispose();

    if (hasTelemetryPod) {
        const podBox = markNamedPart(makeMesh('arm_telemetry_pod', bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.24 * S, 0.28 * S, 0.024 * S, 2, 2.5)), matArmor));
        podBox.position.set(0.34 * S, 0.26 * S, -0.16 * S);
        turretYawPivot.add(podBox);

        const dialBodyGeo = makeLatheProfile([
            [0, 0],
            [L.rGauge, 0],
            [L.rGauge, 0.042 * S],
            [0, 0.042 * S]
        ], 16);
        dialBodyGeo.rotateZ(-Math.PI * 0.5);
        const dialBody = makeMesh('arm_gauge_housing', dialBodyGeo, matDarkIron);
        dialBody.position.set(0.42 * S, 0.27 * S, -0.14 * S);
        turretYawPivot.add(dialBody);
        dialBodyGeo.dispose();

        const dialCapDia = L.rGauge * 2 * 0.88;
        mountSurfaceDecal('arm_pressure_gauge_face', dialBody, matGaugeDecal, [dialCapDia, dialCapDia], {
            face: '+x',
            shape: 'circle',
            surfaceOffset: 0.0045 * S,
            parent: turretYawPivot
        });

        const beaconPed = makeMesh('arm_beacon_pedestal', makeLatheProfile([[0, 0], [0.052 * S, 0], [0.042 * S, 0.04 * S], [0, 0.04 * S]], 10), matDarkIron);
        beaconPed.position.set(0.34 * S, 0.375 * S, -0.22 * S);
        const beaconDome = markNamedPart(makeMesh('arm_status_beacon', new THREE.SphereGeometry(0.046 * S, 10, 8), matBeacon, false));
        beaconDome.position.set(0.34 * S, 0.43 * S, -0.22 * S);
        const antennaMast = makeMesh('arm_comm_antenna', makeLatheProfile([[0, 0], [0.016 * S, 0], [0.009 * S, 0.24 * S], [0, 0.24 * S]], 8), matChrome);
        antennaMast.position.set(0.35 * S, 0.37 * S, -0.09 * S);
        turretYawPivot.add(beaconPed, beaconDome, antennaMast);
    }

    // ---- 3. Shoulder Boom Chain (boom_pivot -> boom_offset) ----
    const boomPivot = markNamedPart(mountPivotAtLocal('boom_pivot', turretYawPivot, [0, L.shoulderLocalY, L.shoulderLocalZ], {
        role: 'boom_pitch',
        order: 'XYZ',
        axes: ['x'],
        limitsDeg: { x: [-48, 35] }
    }));

    const shDrumGeo = makeLatheProfile([
        [0, -0.25 * S],
        [L.rShoulderDrum, -0.25 * S],
        [L.rShoulderDrum, 0.25 * S],
        [0, 0.25 * S]
    ], 16);
    shDrumGeo.rotateZ(Math.PI * 0.5);
    const shDrum = markNamedPart(makeMesh('arm_shoulder_drum', shDrumGeo, matDrumSteel));
    boomPivot.add(shDrum);
    shDrumGeo.dispose();

    const boomOffset = makeOffsetGroup(boomPivot, 'boom_offset', { rot: [-0.38, 0, 0] });

    const upperShroud = markNamedPart(makeMesh('arm_upper_boom_shroud', bakeConvexEdgeHighlight(makeRoundedBox(0.26 * S, L.upperLen * 0.94, 0.24 * S, 0.028 * S, 2, 2.5, 0.84)), matArmor));
    upperShroud.position.set(0, L.upperLen * 0.50, 0);
    boomOffset.add(upperShroud);

    const beamGeo = makeRecessedPanel(0.055 * S, L.upperLen * 0.78, 0.17 * S, 0.024 * S, 0.016 * S, 0.008 * S, { upAxis: '+x' });
    const beamL = makeMesh('arm_upper_beam_l', beamGeo, matDarkIron);
    beamL.position.set(0.132 * S, L.upperLen * 0.50, 0);
    boomOffset.add(beamL);
    beamGeo.dispose();

    const beamGeoR = makeRecessedPanel(0.055 * S, L.upperLen * 0.78, 0.17 * S, 0.024 * S, 0.016 * S, 0.008 * S, { upAxis: '-x' });
    const beamR = makeMesh('arm_upper_beam_r', beamGeoR, matDarkIron);
    beamR.position.set(-0.132 * S, L.upperLen * 0.50, 0);
    boomOffset.add(beamR);
    beamGeoR.dispose();

    mountSurfaceDecal('arm_boom_hazard_front', upperShroud, matHazardDecal, [0.19 * S, 0.10 * S], {
        face: '+z',
        offsetUV: [0, 0.08 * S],
        surfaceOffset: 0.0045 * S,
        conformToSurface: 'auto',
        parent: boomOffset
    });

    const upperCableGeo = makeTaperedTube([
        [0.10 * S, 0.08 * S, -0.10 * S],
        [0.11 * S, L.upperLen * 0.34, -0.155 * S],
        [0.10 * S, L.upperLen * 0.68, -0.145 * S],
        [0.08 * S, L.upperLen * 0.94, -0.09 * S]
    ], 0.022 * S, 12, 8);
    boomOffset.add(makeMesh('arm_upper_hyd_hose', upperCableGeo, matRubber));
    upperCableGeo.dispose();

    // Hydraulic Actuator #1: Shoulder Lift Telescoping Piston (look_at_pair)
    buildTelescopingPiston(
        'shoulder_piston',
        turretYawPivot,
        [0, L.pistonBaseY, L.pistonBaseZ],
        boomOffset,
        [0, L.upperLen * 0.44, 0.125 * S],
        [0.044 * S, 0.026 * S],
        { cylinder: matDarkIron, rod: matChrome },
        { embed: 0.02 * S, maxStrokeRatio: 0.72 }
    );

    // ---- 4. Elbow & Forearm Chain (elbow_pivot -> elbow_offset) ----
    const elbowPivot = markNamedPart(mountPivotAtLocal('elbow_pivot', boomOffset, [0, L.upperLen, 0], {
        role: 'elbow_pitch',
        order: 'XYZ',
        axes: ['x'],
        limitsDeg: { x: [-75, 65] }
    }));

    const elDrumGeo = makeLatheProfile([
        [0, -0.19 * S],
        [L.rElbowDrum, -0.19 * S],
        [L.rElbowDrum, 0.19 * S],
        [0, 0.19 * S]
    ], 14);
    elDrumGeo.rotateZ(Math.PI * 0.5);
    const elDrum = markNamedPart(makeMesh('arm_elbow_drum', elDrumGeo, matDrumSteel));
    elbowPivot.add(elDrum);
    elDrumGeo.dispose();

    const elbowOffset = makeOffsetGroup(elbowPivot, 'elbow_offset', { rot: [1.32, 0, 0] });

    const forearmBody = markNamedPart(makeMesh('arm_forearm_housing', bakeConvexEdgeHighlight(makeRoundedBox(0.20 * S, L.forearmLen * 0.92, 0.19 * S, 0.026 * S, 2, 2.5, 0.76)), matArmor));
    forearmBody.position.set(0, L.forearmLen * 0.48, 0);
    elbowOffset.add(forearmBody);

    const forearmRailGeo = makeRoundedBox(0.036 * S, L.forearmLen * 0.68, 0.048 * S, 0.008 * S, 1, 2.5);
    for (const sgn of [-1, 1]) {
        const rail = makeMesh(`arm_forearm_rail_${sgn > 0 ? 'l' : 'r'}`, forearmRailGeo, matTrim);
        rail.position.set(sgn * 0.105 * S, L.forearmLen * 0.46, 0);
        elbowOffset.add(rail);
    }
    forearmRailGeo.dispose();

    const forearmHoseGeo = makeTaperedTube([
        [-0.08 * S, 0.06 * S, -0.09 * S],
        [-0.09 * S, L.forearmLen * 0.45, -0.125 * S],
        [-0.06 * S, L.forearmLen * 0.88, -0.075 * S]
    ], 0.018 * S, 10, 8);
    elbowOffset.add(makeMesh('arm_forearm_hyd_hose', forearmHoseGeo, matRubber));
    forearmHoseGeo.dispose();

    // Hydraulic Actuator #2: Elbow Pitch Telescoping Piston (look_at_pair)
    buildTelescopingPiston(
        'elbow_piston',
        boomOffset,
        [0, L.upperLen * 0.56, -0.115 * S],
        elbowOffset,
        [0, L.forearmLen * 0.34, -0.095 * S],
        [0.036 * S, 0.021 * S],
        { cylinder: matDarkIron, rod: matChrome },
        { embed: 0.018 * S, maxStrokeRatio: 0.75 }
    );

    // ---- 5. Wrist Roll & Articulated Claw Manipulator (wrist_roll_pivot -> claw_jaw_*_pivot) ----
    const wristPivot = markNamedPart(mountPivotAtLocal('wrist_roll_pivot', elbowOffset, [0, L.forearmLen, 0], {
        role: 'wrist_roll',
        order: 'XYZ',
        axes: ['y'],
        limitsDeg: { y: [-360, 360] }
    }));

    const wristCollarGeo = makeLatheProfile([
        [0, -0.02 * S],
        [L.rWrist * 1.12, -0.02 * S],
        [L.rWrist * 1.12, 0.04 * S],
        [L.rWrist * 0.96, 0.055 * S],
        [L.rWrist * 0.96, 0.11 * S],
        [L.rWrist * 1.18, 0.125 * S],
        [L.rWrist * 1.18, 0.165 * S],
        [0, 0.165 * S]
    ], 16);
    const wristCollar = markNamedPart(makeMesh('arm_wrist_coupler', wristCollarGeo, matSlewGear));
    wristPivot.add(wristCollar);
    wristCollarGeo.dispose();

    const laserRingGeo = new THREE.TorusGeometry(L.rWrist * 0.56, 0.012 * S, 8, 16);
    laserRingGeo.rotateX(Math.PI * 0.5);
    const laserRing = makeMesh('arm_wrist_sensor_ring', laserRingGeo, matBeacon, false);
    laserRing.position.set(0, 0.168 * S, 0);
    wristPivot.add(laserRing);
    laserRingGeo.dispose();

    const jawCount = clawStyle === 'three_jaw' ? 3 : 2;
    const jawThick = clawStyle === 'three_jaw' ? 0.044 * S : 0.068 * S;
    const jawPts = [
        [-0.022 * S, 0],
        [0.036 * S, 0],
        [0.058 * S, 0.11 * S],
        [0.016 * S, 0.22 * S],
        [-0.026 * S, 0.21 * S],
        [-0.008 * S, 0.11 * S]
    ];
    const jawGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(jawPts, jawThick, 0.007 * S, { axis: 'x', bevelSegments: 1 }));
    const padGeo = makeRoundedBox(jawThick * 0.88, 0.095 * S, 0.024 * S, 0.006 * S, 1, 2.5);

    for (let j = 0; j < jawCount; j++) {
        const ang = (j / jawCount) * Math.PI * 2;
        const mountR = L.rWrist * 0.92;
        const jawBase = makeOffsetGroup(wristPivot, `arm_claw_mount_${j + 1}`, {
            rot: [0, ang, 0],
            pos: [Math.sin(ang) * mountR, 0.155 * S, Math.cos(ang) * mountR]
        });
        const jawPivot = markNamedPart(mountPivotAtLocal(`claw_jaw_${j + 1}_pivot`, jawBase, [0, 0, 0], {
            role: 'claw_jaw',
            order: 'XYZ',
            axes: ['x'],
            limitsDeg: { x: [-28, 22] }
        }));
        const jawOffset = makeOffsetGroup(jawPivot, `claw_jaw_${j + 1}_offset`, { rot: [-0.14, 0, 0] });
        const jawMesh = makeMesh(`arm_claw_finger_${j + 1}`, jawGeo, matDarkIron);
        const padMesh = makeMesh(`arm_claw_pad_${j + 1}`, padGeo, matRubber);
        padMesh.position.set(0, 0.155 * S, -0.022 * S);
        jawOffset.add(jawMesh, padMesh);
    }
    jawGeo.dispose();
    padGeo.dispose();

    // ---- 6. Sockets & Analytical Colliders ----
    addSocket('claw_tip', wristPivot, [0, L.wristToTipY, 0], [0, 0, 0], { accepts: ['pickup', 'prop_small', 'tool'] });
    addSocket('port_a', animGroup, [-L.baseW * 0.55, L.baseH * 0.58, 0], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [L.baseW * 0.55, L.baseH * 0.58, 0], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });

    addAutoCollider([basePlinth, pedestal], { name: 'col_arm_base', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider([turretDeck, counterWeight], { name: 'col_arm_turret', type: 'box', parentNode: turretYawPivot, layer: 'mechanism' });
    addAutoCollider(upperShroud, { name: 'col_arm_upper_boom', type: 'box', parentNode: boomOffset, layer: 'mechanism' });
    addAutoCollider(forearmBody, { name: 'col_arm_forearm', type: 'box', parentNode: elbowOffset, layer: 'mechanism' });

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