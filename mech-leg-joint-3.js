// Asset: mech_leg_joint | Pack: factory_pack | OpenPoly3D V1.0 Recipe
// Blueprint: Articulated heavy mech hydraulic knee/leg actuator joint with X-axis rotary harmonic drive,
// flexing upper femur yoke, optional ballistic armor shroud, and twin coupled telescoping shock pistons.

export const meta = {
    id: 'mech_leg_joint',
    name: 'Heavy Mech Leg Joint',
    pack: 'factory_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.95, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'hydraulic_joint', 'pipe_ports'],
    sceneTags: ['mech', 'joint', 'leg', 'hydraulic', 'actuator', 'factory', 'machinery', 'industrial'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'titan_hazard', options: ['titan_hazard', 'military_olive', 'arctic_prototype'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        flexAngle: { type: 'number', group: 'proportion', default: 22, min: 0, max: 55, step: 5 },
        hasArmorShroud: { type: 'boolean', group: 'structure', default: true },
        hasAuxPistons: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Titan Hazard Actuator',
            values: { colorway: 'titan_hazard', accentColor: '', flexAngle: 22, hasArmorShroud: true, hasAuxPistons: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Stripped Core Joint',
            values: { colorway: 'military_olive', accentColor: '', flexAngle: 10, hasArmorShroud: false, hasAuxPistons: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Heavy Prototype Assembly',
            values: { colorway: 'arctic_prototype', accentColor: '', flexAngle: 35, hasArmorShroud: true, hasAuxPistons: true, nightMode: false, scale: 1.18 }
        },
        night_or_state: {
            label: 'Night Active Diagnostics',
            values: { colorway: 'titan_hazard', accentColor: '#00E5FF', flexAngle: 25, hasArmorShroud: true, hasAuxPistons: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Exposed High-Flex Rig',
            values: { colorway: 'military_olive', accentColor: '#FF9E2C', flexAngle: 45, hasArmorShroud: false, hasAuxPistons: true, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: [
        'heavy_mech_foot_pad',
        'mech_hydraulic_thigh_strut',
        'mech_shoulder_turret_pod',
        'factory_hydraulic_power_unit'
    ],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, lodSeg,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeGroup, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeCogPoints, makeBeveledExtrude, makeLatheProfile,
        makeRecessedPanel, makeTaperedTube, buildTelescopingPiston,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['titan_hazard', 'military_olive', 'arctic_prototype'], 'titan_hazard');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const flexAngle = clamp(options.flexAngle, 0, 55, 22);
    const hasArmorShroud = options.hasArmorShroud !== undefined ? Boolean(options.hasArmorShroud) : true;
    const hasAuxPistons = options.hasAuxPistons !== undefined ? Boolean(options.hasAuxPistons) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, flexAngle, hasArmorShroud, hasAuxPistons, nightMode, scale: S });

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
        titan_hazard: { armor: '#D68A2B', frame: '#363D47', gear: '#C8A252', chrome: '#CFD9E4', rubber: '#22262C', glow: '#00E5FF' },
        military_olive: { armor: '#4E6046', frame: '#32383E', gear: '#B6C0CA', chrome: '#CBD5DF', rubber: '#1F2328', glow: '#FF9E2C' },
        arctic_prototype: { armor: '#DCE4EC', frame: '#3A4350', gear: '#D4A24C', chrome: '#E2EAF2', rubber: '#252A32', glow: '#FF3B6B' }
    };
    const pal = PALETTES[colorway] || PALETTES.titan_hazard;
    const glowHex = resolveHex(accentColor, pal.glow);

    const flexRad = (flexAngle * Math.PI) / 180;
    const L = strictLayout({
        S,
        flexRad,
        padH: 0.045 * S,
        flangeW: 0.78 * S,
        flangeH: 0.11 * S,
        flangeD: 0.68 * S,
        jointY: 0.78 * S,
        clevisOffsetX: 0.255 * S,
        clevisThick: 0.105 * S,
        spineW: 0.40 * S,
        spineH: 0.46 * S,
        spineD: 0.34 * S,
        rDrum: 0.235 * S,
        rGear: 0.215 * S,
        rAxle: 0.095 * S,
        drumWidth: 0.64 * S,
        upperArmOffsetX: 0.135 * S,
        upperArmThick: 0.092 * S,
        upperLen: 0.68 * S,
        upperFlangeW: 0.62 * S,
        upperFlangeH: 0.095 * S,
        upperFlangeD: 0.56 * S,
        manifoldY: 0.42 * S,
        manifoldZ: -0.24 * S,
        portX: 0.28 * S,
        rGauge: 0.088 * S,
        rAccum: 0.085 * S,
        pistonX: 0.20 * S,
        pistonBotY: 0.24 * S,
        pistonBotZ: -0.26 * S,
        pistonTopY: 0.50 * S,
        pistonTopZ: -0.21 * S,
        rPistonCyl: 0.048 * S,
        rPistonRod: 0.026 * S
    });

    const sm = roleProfile.smoothness || 2.45;
    const matArmor = makeMat('mat_mech_armor', 'primary_surface', {
        color: pal.armor, roughness: 0.36, metalness: 0.32, hdrMetalness: 0.58,
        microKind: 'panel_lines', weathering: 'subtle'
    });
    const matFrame = makeMat('mat_mech_frame', 'secondary_trim', {
        color: pal.frame, roughness: 0.44, metalness: 0.48, hdrMetalness: 0.80,
        microKind: 'metal', weathering: 'subtle'
    });
    const matGear = makeMat('mat_mech_servo_gear', 'metal_hardware', {
        color: pal.gear, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92,
        aoAxis: 'radial_x'
    });
    const matChrome = makeMat('mat_mech_chrome', 'metal_hardware', {
        color: pal.chrome, roughness: 0.16, metalness: 0.58, hdrMetalness: 0.94
    });
    const matRubber = makeMat('mat_mech_rubber', 'secondary_trim', {
        color: pal.rubber, roughness: 0.88, metalness: 0.03,
        microKind: 'rubber'
    });
    const matGlow = makeMat('mat_mech_beacon', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.titan_hazard;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_mech_armor) matByName.mat_mech_armor.color.set(p.armor);
        if (matByName.mat_mech_frame) matByName.mat_mech_frame.color.set(p.frame);
        if (matByName.mat_mech_servo_gear) matByName.mat_mech_servo_gear.color.set(p.gear);
        if (matByName.mat_mech_chrome) matByName.mat_mech_chrome.color.set(p.chrome);
        if (matByName.mat_mech_rubber) matByName.mat_mech_rubber.color.set(p.rubber);
        if (matByName.mat_mech_beacon) {
            matByName.mat_mech_beacon.color.set(g);
            setDayEmissive(matByName.mat_mech_beacon, g, 0.28);
            setNightEmissive(matByName.mat_mech_beacon, g, 1.55);
        }
    });

    // --- 1. Lower Tibia Base Flange & Isolator Pads ---
    const padGeo = makeRoundedBox(L.flangeW * 0.42, L.padH, L.flangeD * 0.92, 0.012 * S, 2, sm);
    for (const sgn of [-1, 1]) {
        const pad = makeMesh(`mech_rubber_pad_${sgn > 0 ? 'l' : 'r'}`, padGeo, matRubber);
        pad.position.set(sgn * L.flangeW * 0.25, L.padH * 0.5, 0);
        animGroup.add(pad);
    }
    padGeo.dispose();

    const lowerFlange = markNamedPart(makeMesh(
        'mech_lower_flange',
        bakeConvexEdgeHighlight(makeRoundedBox(L.flangeW, L.flangeH, L.flangeD, 0.026 * S, 2, sm)),
        matFrame
    ));
    lowerFlange.position.set(0, L.padH + L.flangeH * 0.5 - 0.006 * S, 0);
    animGroup.add(lowerFlange);

    const boltGeo = makeLatheProfile([
        [0, 0], [0.036 * S, 0], [0.036 * S, 0.032 * S], [0.024 * S, 0.044 * S], [0, 0.044 * S]
    ], 6);
    const flangeTopY = L.padH + L.flangeH - 0.010 * S;
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const bolt = makeMesh(`mech_flange_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matChrome);
            bolt.position.set(sx * L.flangeW * 0.39, flangeTopY, sz * L.flangeD * 0.38);
            animGroup.add(bolt);
        }
    }

    // --- 2. Lower Sculpted Clevis Cheeks & Central Tibia Spine ---
    const clevisProfile = [
        [-0.25 * S, 0],
        [0.25 * S, 0],
        [0.19 * S, 0.42 * S],
        [0.14 * S, 0.72 * S],
        [0.06 * S, 0.80 * S],
        [-0.06 * S, 0.80 * S],
        [-0.14 * S, 0.72 * S],
        [-0.20 * S, 0.42 * S]
    ];
    const clevisGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(clevisProfile, L.clevisThick, 0.018 * S, {
        axis: 'x', cornerRadius: 0.035 * S, bevelSegments: 2
    }));
    const clevisBaseY = L.padH + L.flangeH * 0.72;
    for (const sgn of [-1, 1]) {
        const cheek = markNamedPart(makeMesh(`mech_lower_clevis_${sgn > 0 ? 'l' : 'r'}`, clevisGeo, matArmor));
        cheek.position.set(sgn * L.clevisOffsetX, clevisBaseY, 0);
        animGroup.add(cheek);
    }
    clevisGeo.dispose();

    const spineGeo = bakeConvexEdgeHighlight(makeRecessedPanel(L.spineW, L.spineH, L.spineD, 0.048 * S, 0.036 * S, 0.016 * S, { upAxis: '+z' }));
    const lowerSpine = markNamedPart(makeMesh('mech_lower_spine', spineGeo, matFrame));
    lowerSpine.position.set(0, L.padH + L.flangeH + L.spineH * 0.44, 0);
    animGroup.add(lowerSpine);
    spineGeo.dispose();

    const finGeo = makeRoundedBox(L.spineW * 0.82, 0.028 * S, 0.065 * S, 0.008 * S, 1, 2.5);
    for (let i = 0; i < 3; i++) {
        const fin = makeMesh(`mech_rear_cooling_fin_${i + 1}`, finGeo, matArmor);
        fin.position.set(0, L.padH + L.flangeH + (0.12 + i * 0.105) * S, -L.spineD * 0.5 - 0.022 * S);
        animGroup.add(fin);
    }
    finGeo.dispose();

    // --- 3. Rear Hydraulic Manifold, Pipe Ports, Gauge & Side Accumulator (Asymmetry) ---
    const manifold = markNamedPart(makeMesh(
        'mech_rear_manifold',
        bakeConvexEdgeHighlight(makeRoundedBox(0.36 * S, 0.24 * S, 0.16 * S, 0.022 * S, 2, sm)),
        matFrame
    ));
    manifold.position.set(0, L.manifoldY, L.manifoldZ);
    animGroup.add(manifold);

    const pipeFlangeGeo = makeLatheProfile([
        [0, 0], [0.088 * S, 0], [0.088 * S, 0.032 * S], [0.062 * S, 0.036 * S],
        [0.062 * S, 0.115 * S], [0.045 * S, 0.115 * S], [0, 0.115 * S]
    ], lodSeg(14, 10));
    for (const sgn of [-1, 1]) {
        const port = makeMesh(`mech_pipe_port_${sgn > 0 ? 'l' : 'r'}`, pipeFlangeGeo, matChrome);
        port.rotation.z = -sgn * Math.PI * 0.5;
        port.position.set(sgn * 0.175 * S, L.manifoldY, L.manifoldZ);
        animGroup.add(port);
    }
    pipeFlangeGeo.dispose();

    const gaugeHousingGeo = makeLatheProfile([
        [0, 0], [L.rGauge * 1.12, 0], [L.rGauge * 1.12, 0.042 * S], [L.rGauge * 0.98, 0.048 * S], [0, 0.048 * S]
    ], lodSeg(18, 12));
    gaugeHousingGeo.rotateX(-Math.PI * 0.5);
    const gaugeHousing = markNamedPart(makeMesh('mech_pressure_gauge_bezel', gaugeHousingGeo, matChrome));
    gaugeHousing.position.set(-0.075 * S, L.manifoldY + 0.01 * S, L.manifoldZ - 0.075 * S);
    animGroup.add(gaugeHousing);
    gaugeHousingGeo.dispose();

    const matGaugeDecal = makeCanvasDecal('mat_mech_gauge_dial', (ctx2d, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        ctx2d.fillStyle = '#151920';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.42, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.strokeStyle = '#FF9E2C';
        ctx2d.lineWidth = 12;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.34, Math.PI * 1.15, Math.PI * 1.85);
        ctx2d.stroke();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.moveTo(cx, cy);
        ctx2d.lineTo(w * 0.72, h * 0.28);
        ctx2d.stroke();
        ctx2d.fillStyle = '#DCE4EC';
        ctx2d.font = 'bold 28px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('BAR', cx, h * 0.76, w * 0.48);
    }, {
        width: 256, height: 256, clipCircle: true,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.24,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.20, nightUseAccent: true
    });
    const dialDiam = L.rGauge * 1.76;
    mountSurfaceDecal('mech_pressure_gauge_dial', gaugeHousing, matGaugeDecal, [dialDiam, dialDiam], {
        face: '-z', shape: 'circle', surfaceOffset: 0.005 * S, parent: animGroup
    });

    const beaconBase = makeMesh('mech_beacon_base', makeLatheProfile([
        [0, 0], [0.048 * S, 0], [0.048 * S, 0.028 * S], [0.036 * S, 0.040 * S], [0, 0.040 * S]
    ], 10), matFrame);
    beaconBase.position.set(0.11 * S, L.manifoldY + 0.115 * S, L.manifoldZ);
    const beaconDome = markNamedPart(makeMesh('mech_status_beacon', new THREE.SphereGeometry(0.038 * S, 10, 8), matGlow, false));
    beaconDome.position.set(0.11 * S, L.manifoldY + 0.155 * S, L.manifoldZ);
    animGroup.add(beaconBase, beaconDome);

    // Macro Asymmetry: Side Hydraulic Accumulator Canister (+X flank)
    const accumGeo = makeLatheProfile([
        [0, -0.18 * S], [L.rAccum * 0.78, -0.18 * S], [L.rAccum, -0.14 * S],
        [L.rAccum, 0.14 * S], [L.rAccum * 0.78, 0.18 * S], [0, 0.18 * S]
    ], lodSeg(16, 10));
    const accum = markNamedPart(makeMesh('mech_side_accumulator', accumGeo, matArmor));
    accum.position.set(L.clevisOffsetX + 0.12 * S, L.manifoldY + 0.04 * S, -0.04 * S);
    accum.rotation.z = -0.10;
    animGroup.add(accum);
    accumGeo.dispose();

    const accumBracket = makeMesh('mech_accum_clamp', makeRoundedBox(0.16 * S, 0.065 * S, 0.16 * S, 0.014 * S, 1, 2.4), matFrame);
    accumBracket.position.set(L.clevisOffsetX + 0.06 * S, L.manifoldY + 0.04 * S, -0.04 * S);
    animGroup.add(accumBracket);

    const accumHoseGeo = makeTaperedTube([
        [L.clevisOffsetX + 0.11 * S, L.manifoldY - 0.12 * S, -0.04 * S],
        [L.clevisOffsetX + 0.11 * S, L.manifoldY - 0.14 * S, -0.19 * S],
        [0.16 * S, L.manifoldY - 0.04 * S, L.manifoldZ]
    ], 0.022 * S, lodSeg(14, 10), 8);
    animGroup.add(makeMesh('mech_accum_hose', accumHoseGeo, matRubber));
    accumHoseGeo.dispose();

    // --- 4. Central X-Axis Continuous Rotary Harmonic Drive (`rotor_pivot`) ---
    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, L.jointY, 0], {
        role: 'servo_rotor', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [-360, 360] },
        idleMotion: { spinRpm: 14, spinAxis: 'x', bobAmpMeters: 0, bobHz: 0 }
    }));

    const cogGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeCogPoints(14, L.rGear, L.rGear * 0.80, 0.48), 0.18 * S, 0.014 * S, {
        axis: 'x', bevelSegments: 1
    }));
    rotorPivot.add(markNamedPart(makeMesh('mech_harmonic_gear', cogGeo, matGear)));
    cogGeo.dispose();

    const axleGeo = makeLatheProfile([
        [0, -L.drumWidth * 0.55], [L.rAxle, -L.drumWidth * 0.55], [L.rAxle, L.drumWidth * 0.55], [0, L.drumWidth * 0.55]
    ], lodSeg(16, 10));
    axleGeo.rotateZ(-Math.PI * 0.5);
    rotorPivot.add(makeMesh('mech_main_axle', axleGeo, matGear));
    axleGeo.dispose();

    const capGeo = makeLatheProfile([
        [0, 0], [L.rDrum * 0.74, 0], [L.rDrum * 0.78, 0.036 * S], [L.rDrum * 0.56, 0.068 * S], [0, 0.068 * S]
    ], lodSeg(18, 12));
    capGeo.rotateZ(-Math.PI * 0.5);
    const ringGeo = new THREE.TorusGeometry(L.rDrum * 0.62, 0.018 * S, 8, lodSeg(18, 12));
    ringGeo.rotateY(Math.PI * 0.5);
    for (const sgn of [-1, 1]) {
        const cap = markNamedPart(makeMesh(`mech_servo_cap_${sgn > 0 ? 'l' : 'r'}`, capGeo, matGear));
        cap.position.set(sgn * (L.clevisOffsetX + L.clevisThick * 0.5 - 0.008 * S), 0, 0);
        if (sgn < 0) cap.rotation.y = Math.PI;
        rotorPivot.add(cap);

        const ring = makeMesh(`mech_servo_ring_${sgn > 0 ? 'l' : 'r'}`, ringGeo, matGear);
        ring.position.set(sgn * (L.clevisOffsetX + L.clevisThick * 0.5 + 0.032 * S), 0, 0);
        rotorPivot.add(ring);
    }
    capGeo.dispose();
    ringGeo.dispose();

    // --- 5. Articulated Upper Femur Yoke (`knee_joint_pivot` -> `knee_flex_offset`) ---
    const kneeJointPivot = markNamedPart(mountPivotAtLocal('knee_joint_pivot', animGroup, [0, L.jointY, 0], {
        role: 'mech_knee_hinge', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [-5, 75] }
    }));
    const kneeFlexOffset = makeOffsetGroup(kneeJointPivot, 'knee_flex_offset', { rot: [L.flexRad, 0, 0] });

    const yokeHubGeo = makeLatheProfile([
        [0, -0.19 * S], [L.rDrum * 0.82, -0.19 * S], [L.rDrum * 0.88, -0.15 * S],
        [L.rDrum * 0.88, 0.15 * S], [L.rDrum * 0.82, 0.19 * S], [0, 0.19 * S]
    ], lodSeg(18, 12));
    yokeHubGeo.rotateZ(-Math.PI * 0.5);
    kneeFlexOffset.add(markNamedPart(makeMesh('mech_upper_yoke_hub', yokeHubGeo, matFrame)));
    yokeHubGeo.dispose();

    const armProfile = [
        [-0.14 * S, -0.02 * S],
        [0.14 * S, -0.02 * S],
        [0.18 * S, L.upperLen * 0.48],
        [0.21 * S, L.upperLen],
        [-0.21 * S, L.upperLen],
        [-0.17 * S, L.upperLen * 0.48]
    ];
    const upperArmGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(armProfile, L.upperArmThick, 0.016 * S, {
        axis: 'x', cornerRadius: 0.028 * S, bevelSegments: 2
    }));
    for (const sgn of [-1, 1]) {
        const arm = markNamedPart(makeMesh(`mech_upper_arm_${sgn > 0 ? 'l' : 'r'}`, upperArmGeo, matArmor));
        arm.position.set(sgn * L.upperArmOffsetX, 0, 0);
        kneeFlexOffset.add(arm);
    }
    upperArmGeo.dispose();

    const upperHousingGeo = bakeConvexEdgeHighlight(makeRecessedPanel(0.32 * S, 0.36 * S, 0.36 * S, 0.044 * S, 0.032 * S, 0.015 * S, { upAxis: '+z' }));
    const upperHousing = markNamedPart(makeMesh('mech_upper_housing', upperHousingGeo, matFrame));
    upperHousing.position.set(0, L.upperLen * 0.62, 0.015 * S);
    kneeFlexOffset.add(upperHousing);
    upperHousingGeo.dispose();

    const matStencil = makeCanvasDecal('mat_mech_serial_stencil', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1E232A';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = '#F0A52B';
        const stripeW = 36;
        for (let x = -h; x < w + h; x += stripeW * 2) {
            ctx2d.beginPath();
            ctx2d.moveTo(x, 0);
            ctx2d.lineTo(x + stripeW, 0);
            ctx2d.lineTo(x + stripeW - 44, 52);
            ctx2d.lineTo(x - 44, 52);
            ctx2d.closePath();
            ctx2d.fill();
        }
        ctx2d.fillStyle = '#E6EDF3';
        ctx2d.font = 'bold 46px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('KJ-09', w * 0.5, h * 0.58, w * 0.84);
        ctx2d.fillStyle = '#9AA6B2';
        ctx2d.font = 'bold 24px sans-serif';
        ctx2d.fillText('HYD-ACTUATOR', w * 0.5, h * 0.82, w * 0.84);
    }, { width: 256, height: 192, roughness: 0.48, metalness: 0.12 });
    mountSurfaceDecal('mech_upper_stencil', upperHousing, matStencil, [0.22 * S, 0.165 * S], {
        face: '+z', surfaceOffset: 0.005 * S, insideRecess: true, recessDepth: 0.032 * S, parent: kneeFlexOffset
    });

    const upperFlange = markNamedPart(makeMesh(
        'mech_upper_flange',
        bakeConvexEdgeHighlight(makeRoundedBox(L.upperFlangeW, L.upperFlangeH, L.upperFlangeD, 0.022 * S, 2, sm)),
        matFrame
    ));
    upperFlange.position.set(0, L.upperLen + L.upperFlangeH * 0.45, 0);
    kneeFlexOffset.add(upperFlange);

    const collarGeo = makeLatheProfile([
        [0, 0], [0.16 * S, 0], [0.16 * S, 0.032 * S], [0.125 * S, 0.064 * S], [0, 0.064 * S]
    ], lodSeg(16, 10));
    const upperCollar = markNamedPart(makeMesh('mech_upper_collar', collarGeo, matChrome));
    upperCollar.position.set(0, L.upperLen + L.upperFlangeH * 0.88, 0);
    kneeFlexOffset.add(upperCollar);
    collarGeo.dispose();

    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const uBolt = makeMesh(`mech_upper_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matChrome);
            uBolt.position.set(sx * L.upperFlangeW * 0.36, L.upperLen + L.upperFlangeH * 0.88, sz * L.upperFlangeD * 0.36);
            kneeFlexOffset.add(uBolt);
        }
    }
    boltGeo.dispose();

    // --- 6. Conditional Ballistic Knee Armor Shroud (`hasArmorShroud`) ---
    if (hasArmorShroud) {
        const armorGroup = makeGroup('mech_armor_shroud_group');
        kneeFlexOffset.add(armorGroup);

        const shieldProfile = [
            [-0.22 * S, -0.17 * S],
            [0.22 * S, -0.17 * S],
            [0.26 * S, 0.02 * S],
            [0.21 * S, 0.24 * S],
            [0.12 * S, 0.31 * S],
            [-0.12 * S, 0.31 * S],
            [-0.21 * S, 0.24 * S],
            [-0.26 * S, 0.02 * S]
        ];
        const shieldGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(shieldProfile, 0.088 * S, 0.020 * S, {
            axis: 'z', cornerRadius: 0.030 * S, bevelSegments: 2
        }));
        const shieldMesh = markNamedPart(makeMesh('mech_knee_armor_shield', shieldGeo, matArmor));
        shieldMesh.position.set(0, 0.05 * S, L.rDrum + 0.055 * S);
        shieldMesh.rotation.x = -0.14;
        armorGroup.add(shieldMesh);
        shieldGeo.dispose();

        const browMesh = makeMesh('mech_armor_brow', bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.068 * S, 0.14 * S, 0.018 * S, 2, sm)), matFrame);
        browMesh.position.set(0, 0.30 * S, L.rDrum - 0.005 * S);
        browMesh.rotation.x = -0.22;
        armorGroup.add(browMesh);

        const sensorSlit = makeMesh('mech_armor_sensor_slit', makeRoundedBox(0.16 * S, 0.026 * S, 0.036 * S, 0.008 * S, 1, 2.4), matGlow, false);
        sensorSlit.position.set(0, 0.285 * S, L.rDrum + 0.065 * S);
        sensorSlit.rotation.x = -0.18;
        armorGroup.add(sensorSlit);

        const cheekGuardGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.062 * S, 0.28 * S, 0.18 * S, 0.016 * S, 2, sm));
        for (const sgn of [-1, 1]) {
            const guard = makeMesh(`mech_armor_cheek_${sgn > 0 ? 'l' : 'r'}`, cheekGuardGeo, matArmor);
            guard.position.set(sgn * 0.245 * S, 0.06 * S, L.rDrum - 0.015 * S);
            guard.rotation.y = sgn * 0.24;
            armorGroup.add(guard);
        }
        cheekGuardGeo.dispose();

        const mountArm = makeMesh('mech_armor_bridge', makeRoundedBox(0.28 * S, 0.14 * S, 0.16 * S, 0.018 * S, 1, 2.4), matFrame);
        mountArm.position.set(0, 0.10 * S, L.rDrum - 0.04 * S);
        armorGroup.add(mountArm);
    }

    // --- 7. Conditional Twin Coupled Telescoping Shock Pistons (`hasAuxPistons`) ---
    if (hasAuxPistons) {
        const lugGeo = makeRoundedBox(0.075 * S, 0.075 * S, 0.11 * S, 0.016 * S, 1, 2.4);
        for (const sgn of [-1, 1]) {
            const sideTag = sgn > 0 ? 'l' : 'r';
            const botLug = makeMesh(`mech_piston_bot_lug_${sideTag}`, lugGeo, matFrame);
            botLug.position.set(sgn * L.pistonX, L.pistonBotY, L.pistonBotZ + 0.035 * S);
            animGroup.add(botLug);

            const topLug = makeMesh(`mech_piston_top_lug_${sideTag}`, lugGeo, matFrame);
            topLug.position.set(sgn * L.pistonX, L.pistonTopY, L.pistonTopZ + 0.035 * S);
            kneeFlexOffset.add(topLug);

            buildTelescopingPiston(
                `mech_shock_piston_${sideTag}`,
                animGroup,
                [sgn * L.pistonX, L.pistonBotY, L.pistonBotZ],
                kneeFlexOffset,
                [sgn * L.pistonX, L.pistonTopY, L.pistonTopZ],
                [L.rPistonCyl, L.rPistonRod],
                { cylinder: matArmor, rod: matChrome },
                { embed: 0.018 * S, maxStrokeRatio: 0.85 }
            );

            const hoseGeo = makeTaperedTube([
                [sgn * (L.pistonX + 0.03 * S), L.pistonBotY + 0.06 * S, L.pistonBotZ],
                [sgn * (L.pistonX + 0.095 * S), L.manifoldY + 0.06 * S, L.pistonBotZ - 0.055 * S],
                [sgn * 0.15 * S, L.manifoldY + 0.03 * S, L.manifoldZ]
            ], 0.018 * S, lodSeg(12, 8), 8);
            animGroup.add(makeMesh(`mech_hydraulic_hose_${sideTag}`, hoseGeo, matRubber));
            hoseGeo.dispose();
        }
        lugGeo.dispose();
    }

    // --- 8. Standard Sockets & Colliders ---
    addSocket('port_a', animGroup, [-L.portX, L.manifoldY, L.manifoldZ], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [L.portX, L.manifoldY, L.manifoldZ], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('top_mount', kneeFlexOffset, [0, L.upperLen + L.upperFlangeH + 0.04 * S, 0], [0, 0, 0], { accepts: ['pipe_port', 'prop_small'] });

    addAutoCollider([lowerFlange, lowerSpine, manifold], { name: 'col_mech_joint_lower', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider(kneeFlexOffset, { name: 'col_mech_joint_upper', type: 'box', parentNode: kneeFlexOffset, layer: 'mechanism' });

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