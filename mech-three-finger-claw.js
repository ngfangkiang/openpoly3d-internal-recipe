// Asset: mech_three_finger_claw | Pack: factory_pack | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16C_precision_machinery | Rig: rotary_mechanism (nested 3-finger claw)
export const meta = {
    id: 'mech_three_finger_claw',
    name: 'Mech Three-Finger Claw',
    pack: 'factory_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.15, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'articulated_claw', 'pipe_ports'],
    sceneTags: ['mech', 'claw', 'robotic_arm', 'manipulator', 'factory', 'industrial', 'hydraulic'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'hazard_yellow', options: ['hazard_yellow', 'tactical_gunmetal', 'crimson_titan'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        clawOpen: { type: 'number', group: 'proportion', default: 0.45, min: 0.0, max: 1.0, step: 0.05 },
        clawLength: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.25, step: 0.05 },
        hasArmorShroud: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Hazard Industrial Claw', values: { colorway: 'hazard_yellow', accentColor: '', clawOpen: 0.45, clawLength: 1.0, hasArmorShroud: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Clenched Claw', values: { colorway: 'tactical_gunmetal', accentColor: '', clawOpen: 0.10, clawLength: 0.85, hasArmorShroud: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Heavy Wide-Grip Titan', values: { colorway: 'crimson_titan', accentColor: '', clawOpen: 0.85, clawLength: 1.25, hasArmorShroud: true, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Night Active Grapple', values: { colorway: 'hazard_yellow', accentColor: '#00E5FF', clawOpen: 0.55, clawLength: 1.05, hasArmorShroud: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Stripped Frame Claw', values: { colorway: 'tactical_gunmetal', accentColor: '#FF9E2C', clawOpen: 0.70, clawLength: 1.15, hasArmorShroud: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['heavy_hydraulic_press', 'articulated_welding_arm', 'mech_cargo_crane_gantry', 'industrial_power_conduit'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeGroup, makeMat, makeMesh, makeOffsetGroup, mountPivotAtLocal,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile, makeStrutBetween,
        buildTelescopingPiston, makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        inferHeroMechVehicleRoleProfile, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['hazard_yellow', 'tactical_gunmetal', 'crimson_titan'], 'hazard_yellow');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const clawOpen = clamp(options.clawOpen, 0.0, 1.0, 0.45);
    const clawLength = clamp(options.clawLength, 0.85, 1.25, 1.0);
    const hasArmorShroud = options.hasArmorShroud !== undefined ? Boolean(options.hasArmorShroud) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, clawOpen, clawLength, hasArmorShroud, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: '16C_precision_machinery', rigClass: 'rotary_mechanism',
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        hazard_yellow: { armor: '#E5A823', trim: '#2E343E', frame: '#3A414A', brass: '#D4A24C', base: '#252932', glow: '#00E5FF' },
        tactical_gunmetal: { armor: '#525E6B', trim: '#2A3038', frame: '#363D46', brass: '#B8C4D0', base: '#22262E', glow: '#FF9E2C' },
        crimson_titan: { armor: '#B8333D', trim: '#2C2F36', frame: '#3D434D', brass: '#D8A94F', base: '#23272F', glow: '#FF3B6B' }
    };
    const pal = PALETTES[colorway] || PALETTES.hazard_yellow;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        clawOpen,
        clawLength,
        hasArmorShroud,
        baseW: 1.28 * S,
        baseH: 0.18 * S,
        baseD: 1.28 * S,
        slewY: 0.36 * S,
        rSlew: 0.46 * S,
        shoulderY: 0.44 * S,
        shoulderZ: 0.04 * S,
        upperArmLen: 0.78 * S,
        forearmLen: 0.68 * S,
        rWrist: 0.18 * S,
        rPalm: 0.22 * S,
        rKnuckle: 0.175 * S,
        proxLen: 0.28 * S * clawLength,
        distLen: 0.26 * S * clawLength,
        rGauge: 0.095 * S
    });

    const sm = roleProfile.smoothness || 2.45;
    const matBase = makeMat('mat_claw_base', 'stone_mineral', { color: pal.base, roughness: 0.88, metalness: 0.04 });
    const matRubber = makeMat('mat_claw_rubber', 'secondary_trim', { color: '#242830', roughness: 0.86, metalness: 0.02, microKind: 'rubber' });
    const matArmor = makeMat('mat_claw_armor', 'primary_surface', { color: pal.armor, roughness: 0.42, metalness: 0.32, hdrMetalness: 0.56, microKind: 'panel_lines' });
    const matFrame = makeMat('mat_claw_frame', 'metal_hardware', { color: pal.frame, roughness: 0.38, metalness: 0.52, hdrMetalness: 0.84, microKind: 'panel_lines' });
    const matTrim = makeMat('mat_claw_trim', 'secondary_trim', { color: pal.trim, roughness: 0.48, metalness: 0.38, hdrMetalness: 0.65 });
    const matRotor = makeMat('mat_claw_rotor', 'metal_hardware', { color: pal.brass, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_y' });
    const matChrome = makeMat('mat_claw_chrome', 'metal_hardware', { color: '#DCE4EC', roughness: 0.18, metalness: 0.58, hdrMetalness: 0.92 });
    const matGlow = makeMat('mat_claw_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.30,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.30,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const matGauge = makeCanvasDecal('mat_claw_gauge', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#141921';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.41, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.strokeStyle = '#FF9E2C';
        ctx2d.lineWidth = 8;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.32, Math.PI * 0.8, Math.PI * 1.9);
        ctx2d.stroke();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.5);
        ctx2d.lineTo(w * 0.74, h * 0.30);
        ctx2d.stroke();
        ctx2d.fillStyle = '#DCE4EC';
        ctx2d.font = 'bold 28px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('BAR', w * 0.5, h * 0.78, w * 0.55);
    }, { width: 256, height: 256, clipCircle: true, dayEmissive: glowHex, dayEmissiveIntensity: 0.20, nightEmissive: glowHex, nightEmissiveIntensity: 1.15 });

    const matStencil = makeCanvasDecal('mat_claw_stencil', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.fillStyle = '#181C24';
        ctx2d.fillRect(8, 8, w - 16, h - 16);
        ctx2d.fillStyle = '#E5A823';
        for (let i = -2; i < 8; i++) {
            ctx2d.beginPath();
            ctx2d.moveTo(i * 44, 8);
            ctx2d.lineTo(i * 44 + 22, 8);
            ctx2d.lineTo(i * 44 - 6, 44);
            ctx2d.lineTo(i * 44 - 28, 44);
            ctx2d.closePath();
            ctx2d.fill();
        }
        ctx2d.fillStyle = '#EEF5FB';
        ctx2d.font = 'bold 42px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('CLAW-03', w * 0.5, h * 0.68, w * 0.82);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 24px sans-serif';
        ctx2d.fillText('HYDRAULIC GRIP', w * 0.5, h * 0.88, w * 0.82);
    }, { width: 256, height: 160, dayEmissive: glowHex, dayEmissiveIntensity: 0.12, nightEmissive: glowHex, nightEmissiveIntensity: 0.85 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.hazard_yellow;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_claw_armor) matByName.mat_claw_armor.color.set(p.armor);
        if (matByName.mat_claw_frame) matByName.mat_claw_frame.color.set(p.frame);
        if (matByName.mat_claw_trim) matByName.mat_claw_trim.color.set(p.trim);
        if (matByName.mat_claw_rotor) matByName.mat_claw_rotor.color.set(p.brass);
        if (matByName.mat_claw_base) matByName.mat_claw_base.color.set(p.base);
        if (matByName.mat_claw_glow) {
            matByName.mat_claw_glow.color.set(g);
            setDayEmissive(matByName.mat_claw_glow, g, 0.30);
            setNightEmissive(matByName.mat_claw_glow, g, 1.55);
        }
    });

    // ---- 1. Static Pedestal Base & Slew Ring Housing ----
    const basePlinth = markNamedPart(makeMesh('claw_base_plinth', makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.04 * S, 2, sm), matBase));
    basePlinth.position.set(0, L.baseH * 0.5, 0);
    animGroup.add(basePlinth);

    const slewHousingGeo = makeLatheProfile([
        [0, 0],
        [L.rSlew * 1.12, 0],
        [L.rSlew * 1.12, 0.045 * S],
        [L.rSlew * 1.02, 0.075 * S],
        [L.rSlew * 0.96, 0.16 * S],
        [L.rSlew * 0.88, 0.20 * S],
        [0, 0.20 * S]
    ], 20);
    const slewHousing = markNamedPart(makeMesh('claw_slew_housing', slewHousingGeo, matFrame));
    slewHousing.position.set(0, L.baseH - 0.015 * S, 0);
    animGroup.add(slewHousing);
    slewHousingGeo.dispose();

    const boltGeo = makeLatheProfile([[0, 0], [0.042 * S, 0], [0.042 * S, 0.032 * S], [0.028 * S, 0.042 * S], [0, 0.042 * S]], 6);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const bolt = makeMesh(`claw_base_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matChrome);
            bolt.position.set(sx * (L.baseW * 0.41), L.baseH - 0.008 * S, sz * (L.baseD * 0.41));
            animGroup.add(bolt);
        }
    }
    boltGeo.dispose();

    const flangeGeo = makeLatheProfile([[0, 0], [0.075 * S, 0], [0.075 * S, 0.03 * S], [0.055 * S, 0.03 * S], [0.055 * S, 0.09 * S], [0, 0.09 * S]], 12);
    for (const sgn of [-1, 1]) {
        const port = makeMesh(`claw_pipe_port_${sgn > 0 ? 'l' : 'r'}`, flangeGeo, matFrame);
        port.rotation.z = -sgn * Math.PI * 0.5;
        port.position.set(sgn * (L.baseW * 0.5 - 0.02 * S), L.baseH * 0.52, 0);
        animGroup.add(port);
    }
    flangeGeo.dispose();

    // ---- 2. Level 1: Turret Yaw Carriage (360° Slew) ----
    const turretYaw = markNamedPart(mountPivotAtLocal('turret_yaw_pivot', animGroup, [0, L.slewY, 0], {
        role: 'turret_yaw', order: 'XYZ', axes: ['y'], limitsDeg: { y: [-360, 360] }
    }));

    const slewRingGeo = makeLatheProfile([
        [0, -0.02 * S], [0.40 * S, -0.02 * S], [0.42 * S, 0.03 * S],
        [0.42 * S, 0.09 * S], [0.38 * S, 0.13 * S], [0, 0.13 * S]
    ], 20);
    const slewRing = makeMesh('claw_slew_ring', slewRingGeo, matRotor);
    turretYaw.add(slewRing);
    slewRingGeo.dispose();

    const turretBody = markNamedPart(makeMesh('claw_turret_carriage', bakeConvexEdgeHighlight(makeRoundedBox(0.64 * S, 0.30 * S, 0.62 * S, 0.036 * S, 2, sm)), matArmor));
    turretBody.position.set(0, 0.25 * S, -0.04 * S);
    turretYaw.add(turretBody);

    const cheekGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.20 * S, 0], [0.22 * S, 0], [0.16 * S, 0.26 * S], [0.06 * S, 0.32 * S], [-0.14 * S, 0.28 * S]
    ], 0.08 * S, 0.012 * S, { axis: 'x', bevelSegments: 2 }));
    for (const sgn of [-1, 1]) {
        const cheek = makeMesh(`claw_trunnion_cheek_${sgn > 0 ? 'l' : 'r'}`, cheekGeo, matFrame);
        cheek.position.set(sgn * 0.23 * S, 0.22 * S, 0.02 * S);
        turretYaw.add(cheek);
    }
    cheekGeo.dispose();

    const rearCounterweight = makeMesh('claw_rear_counterweight', makeRoundedBox(0.56 * S, 0.24 * S, 0.18 * S, 0.03 * S, 2, sm), matTrim);
    rearCounterweight.position.set(0, 0.25 * S, -0.38 * S);
    turretYaw.add(rearCounterweight);

    const finGeo = makeRoundedBox(0.42 * S, 0.026 * S, 0.05 * S, 0.006 * S, 1, 2.5);
    for (let f = 0; f < 4; f++) {
        const fin = makeMesh(`claw_rear_fin_${f + 1}`, finGeo, matFrame);
        fin.position.set(0, 0.17 * S + f * 0.052 * S, -0.47 * S);
        turretYaw.add(fin);
    }
    finGeo.dispose();

    // Hero Asymmetry (Left +X): Hydraulic Accumulator & Circular Pressure Gauge
    const accumGeo = makeLatheProfile([
        [0, 0], [0.085 * S, 0], [0.095 * S, 0.03 * S], [0.095 * S, 0.25 * S], [0.065 * S, 0.29 * S], [0, 0.29 * S]
    ], 14);
    const accumulator = markNamedPart(makeMesh('claw_hydraulic_accumulator', accumGeo, matTrim));
    accumulator.position.set(0.37 * S, 0.13 * S, -0.10 * S);
    turretYaw.add(accumulator);
    accumGeo.dispose();

    const gaugePodGeo = makeLatheProfile([
        [0, -0.02 * S], [L.rGauge * 1.08, -0.02 * S], [L.rGauge * 1.08, 0.035 * S], [L.rGauge * 0.96, 0.045 * S], [0, 0.045 * S]
    ], 16);
    gaugePodGeo.rotateZ(-Math.PI * 0.5);
    const gaugePod = makeMesh('claw_gauge_housing', gaugePodGeo, matFrame);
    gaugePod.position.set(0.32 * S, 0.28 * S, 0.12 * S);
    turretYaw.add(gaugePod);
    gaugePodGeo.dispose();
    const dialDiam = L.rGauge * 1.72;
    mountSurfaceDecal('claw_pressure_dial', gaugePod, matGauge, [dialDiam, dialDiam], {
        face: '+x', shape: 'circle', surfaceOffset: 0.0045 * S, parent: turretYaw
    });

    // Hero Asymmetry (Right -X): Status Beacon Mast & Stencil Plate
    const beaconMast = makeMesh('claw_beacon_mast', makeLatheProfile([[0, 0], [0.04 * S, 0], [0.032 * S, 0.16 * S], [0.05 * S, 0.18 * S], [0, 0.18 * S]], 10), matFrame);
    beaconMast.position.set(-0.26 * S, 0.39 * S, -0.22 * S);
    const beaconLamp = makeMesh('claw_status_beacon', new THREE.SphereGeometry(0.052 * S, 10, 8), matGlow, false);
    beaconLamp.position.set(-0.26 * S, 0.59 * S, -0.22 * S);
    turretYaw.add(beaconMast, beaconLamp);

    mountSurfaceDecal('claw_turret_stencil', turretBody, matStencil, [0.34 * S, 0.20 * S], {
        face: '-x', surfaceOffset: 0.0045 * S, parent: turretYaw
    });

    // ---- 3. Level 2: Shoulder Boom (Nested Child of Turret Yaw) ----
    const boomPivot = markNamedPart(mountPivotAtLocal('boom_pivot', turretYaw, [0, L.shoulderY, L.shoulderZ], {
        role: 'boom_pitch', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-40, 35] }
    }));
    const boomOffset = makeOffsetGroup(boomPivot, 'boom_offset', { rot: [-0.32, 0, 0] });

    const axleGeo = makeLatheProfile([
        [0, -0.29 * S], [0.11 * S, -0.29 * S], [0.13 * S, -0.24 * S],
        [0.13 * S, 0.24 * S], [0.11 * S, 0.29 * S], [0, 0.29 * S]
    ], 16);
    axleGeo.rotateZ(-Math.PI * 0.5);
    boomOffset.add(makeMesh('claw_shoulder_axle', axleGeo, matChrome));
    axleGeo.dispose();

    const upperArmCore = markNamedPart(makeMesh('claw_upper_arm_core', bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, L.upperArmLen, 0.26 * S, 0.03 * S, { segments: 2, smoothness: sm, taper: 0.88 })), matArmor));
    upperArmCore.position.set(0, L.upperArmLen * 0.5, 0);
    boomOffset.add(upperArmCore);

    for (const sgn of [-1, 1]) {
        const vent = makeMesh(`claw_boom_vent_${sgn > 0 ? 'l' : 'r'}`, makeRecessedPanel(0.04 * S, 0.34 * S, 0.14 * S, 0.022 * S, 0.018 * S, 0.006 * S, { upAxis: sgn > 0 ? '+x' : '-x' }), matFrame);
        vent.position.set(sgn * 0.155 * S, L.upperArmLen * 0.48, 0);
        boomOffset.add(vent);
    }

    const boomSpine = makeMesh('claw_boom_rear_spine', makeRoundedBox(0.14 * S, L.upperArmLen * 0.82, 0.09 * S, 0.016 * S, 2, sm), matTrim);
    boomSpine.position.set(0, L.upperArmLen * 0.48, -0.14 * S);
    boomOffset.add(boomSpine);

    // Hydraulic Actuator 1: Turret Carriage -> Upper Boom
    buildTelescopingPiston('boom_piston', turretYaw, [0, 0.24 * S, 0.26 * S], boomOffset, [0, 0.44 * S, 0.13 * S], [0.042 * S, 0.024 * S], {
        cylinder: matFrame, rod: matChrome
    }, { embed: 0.025 * S });

    // ---- 4. Level 3: Forearm Assembly (Nested Child of Upper Boom) ----
    const forearmPivot = markNamedPart(mountPivotAtLocal('forearm_pivot', boomOffset, [0, L.upperArmLen, 0], {
        role: 'elbow_pitch', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-50, 75] }
    }));
    const forearmOffset = makeOffsetGroup(forearmPivot, 'forearm_offset', { rot: [1.42, 0, 0] });

    const elbowDrumGeo = makeLatheProfile([
        [0, -0.20 * S], [0.13 * S, -0.20 * S], [0.15 * S, -0.15 * S],
        [0.15 * S, 0.15 * S], [0.13 * S, 0.20 * S], [0, 0.20 * S]
    ], 16);
    elbowDrumGeo.rotateZ(-Math.PI * 0.5);
    forearmOffset.add(markNamedPart(makeMesh('claw_elbow_drum', elbowDrumGeo, matFrame)));
    elbowDrumGeo.dispose();

    const forearmBody = markNamedPart(makeMesh('claw_forearm_housing', bakeConvexEdgeHighlight(makeRoundedBox(0.30 * S, L.forearmLen, 0.28 * S, 0.032 * S, { segments: 2, smoothness: sm, taper: 0.86 })), matFrame));
    forearmBody.position.set(0, L.forearmLen * 0.5, 0);
    forearmOffset.add(forearmBody);

    if (L.hasArmorShroud) {
        const shroud = markNamedPart(makeMesh('claw_forearm_shroud', bakeConvexEdgeHighlight(makeRoundedBox(0.35 * S, L.forearmLen * 0.72, 0.11 * S, 0.024 * S, { segments: 2, smoothness: sm, taper: 0.90 })), matArmor));
        shroud.position.set(0, L.forearmLen * 0.52, 0.135 * S);
        forearmOffset.add(shroud);

        for (const sgn of [-1, 1]) {
            const rail = makeMesh(`claw_forearm_rail_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.05 * S, L.forearmLen * 0.64, 0.07 * S, 0.012 * S, 1, 2.5), matTrim);
            rail.position.set(sgn * 0.17 * S, L.forearmLen * 0.50, 0.03 * S);
            forearmOffset.add(rail);
        }
        mountSurfaceDecal('claw_shroud_stencil', shroud, matStencil, [0.24 * S, 0.14 * S], {
            face: '+z', surfaceOffset: 0.0045 * S, parent: forearmOffset
        });
    }

    // Hydraulic Actuator 2: Upper Boom -> Forearm
    buildTelescopingPiston('elbow_piston', boomOffset, [0, 0.40 * S, -0.16 * S], forearmOffset, [0, 0.26 * S, -0.15 * S], [0.036 * S, 0.020 * S], {
        cylinder: matArmor, rod: matChrome
    }, { embed: 0.022 * S });

    // ---- 5. Level 4: Wrist Roll Rotor & 3-Lobed Palm Hub ----
    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', forearmOffset, [0, L.forearmLen, 0], {
        role: 'wrist_roll', order: 'XYZ', axes: ['y'], limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 10, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));

    const wristCollarGeo = makeLatheProfile([
        [0, -0.04 * S], [L.rWrist * 0.96, -0.04 * S], [L.rWrist * 1.08, 0.02 * S],
        [L.rWrist * 1.08, 0.08 * S], [L.rWrist * 0.98, 0.11 * S], [0, 0.11 * S]
    ], 18);
    rotorPivot.add(markNamedPart(makeMesh('claw_wrist_collar', wristCollarGeo, matRotor)));
    wristCollarGeo.dispose();

    const palmHubGeo = makeLatheProfile([
        [0, 0.09 * S], [L.rPalm * 0.95, 0.09 * S], [L.rPalm * 1.05, 0.14 * S],
        [L.rPalm * 1.02, 0.21 * S], [L.rPalm * 0.84, 0.25 * S], [0, 0.25 * S]
    ], 18);
    rotorPivot.add(markNamedPart(makeMesh('claw_palm_hub', palmHubGeo, matFrame)));
    palmHubGeo.dispose();

    // Central Grapple Energy Core (Standard core_pivot)
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', rotorPivot, [0, 0.25 * S, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'], limitsDeg: { y: [-360, 360] }
    }));
    const emitterRingGeo = makeLatheProfile([
        [0, -0.015 * S], [0.095 * S, -0.015 * S], [0.105 * S, 0.02 * S], [0.075 * S, 0.032 * S], [0, 0.032 * S]
    ], 14);
    corePivot.add(makeMesh('claw_core_bezel', emitterRingGeo, matTrim));
    emitterRingGeo.dispose();
    const coreLens = makeMesh('claw_core_lens', new THREE.SphereGeometry(0.068 * S, 12, 8), matGlow, false);
    coreLens.scale.set(1, 0.55, 1);
    coreLens.position.set(0, 0.025 * S, 0);
    corePivot.add(coreLens);

    // ---- 6. Level 5: Three Articulated Mech Fingers (120° Radial Symmetry) ----
    const openRad = -0.16 + L.clawOpen * 0.66;
    const proxProfile = [
        [-0.048 * S, -0.02 * S],
        [0.056 * S, -0.02 * S],
        [0.064 * S, L.proxLen * 0.45],
        [0.048 * S, L.proxLen + 0.02 * S],
        [-0.038 * S, L.proxLen + 0.02 * S],
        [-0.052 * S, L.proxLen * 0.50]
    ];
    const proxGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(proxProfile, 0.072 * S, 0.010 * S, { axis: 'x', bevelSegments: 2 }));

    const distProfile = [
        [-0.036 * S, -0.02 * S],
        [0.044 * S, -0.02 * S],
        [0.032 * S, L.distLen * 0.55],
        [-0.018 * S, L.distLen],
        [-0.042 * S, L.distLen * 0.72],
        [-0.034 * S, L.distLen * 0.56],
        [-0.046 * S, L.distLen * 0.42],
        [-0.034 * S, L.distLen * 0.24]
    ];
    const distGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(distProfile, 0.058 * S, 0.008 * S, { axis: 'x', bevelSegments: 2 }));

    const pinGeo = makeLatheProfile([[0, -0.054 * S], [0.032 * S, -0.054 * S], [0.032 * S, 0.054 * S], [0, 0.054 * S]], 10);
    pinGeo.rotateZ(-Math.PI * 0.5);

    const bossGeo = makeRoundedBox(0.115 * S, 0.095 * S, 0.11 * S, 0.016 * S, 1, 2.5);
    const padGeo = makeRoundedBox(0.050 * S, L.distLen * 0.58, 0.024 * S, 0.006 * S, 1, 2.4);
    const fingerGuardGeo = makeRoundedBox(0.088 * S, L.proxLen * 0.68, 0.036 * S, 0.009 * S, 1, 2.5);

    for (let i = 0; i < 3; i++) {
        const idx = i + 1;
        const ang = i * ((Math.PI * 2) / 3);
        const mount = makeGroup(`claw_finger_${idx}_mount`);
        mount.position.set(Math.sin(ang) * L.rKnuckle, 0.20 * S, Math.cos(ang) * L.rKnuckle);
        mount.rotation.y = ang;
        rotorPivot.add(mount);

        const boss = makeMesh(`claw_knuckle_boss_${idx}`, bossGeo, matTrim);
        boss.position.set(0, -0.01 * S, -0.02 * S);
        mount.add(boss);

        const fingerPivot = markNamedPart(mountPivotAtLocal(`claw_finger_${idx}_pivot`, mount, [0, 0.02 * S, 0.015 * S], {
            role: 'claw_jaw', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-28, 52] }
        }));
        const fingerOffset = makeOffsetGroup(fingerPivot, `claw_finger_${idx}_offset`, { rot: [openRad, 0, 0] });

        fingerOffset.add(makeMesh(`claw_finger_${idx}_base_pin`, pinGeo, matChrome));
        fingerOffset.add(markNamedPart(makeMesh(`claw_finger_${idx}_proximal`, proxGeo, matFrame)));

        makeStrutBetween(`claw_finger_${idx}_link_rod`, [0, 0.03 * S, 0.068 * S], [0, L.proxLen - 0.02 * S, 0.058 * S], 0.014 * S, matChrome, { embed: 0.015 * S, parent: fingerOffset });

        if (L.hasArmorShroud) {
            const guard = makeMesh(`claw_finger_${idx}_armor`, fingerGuardGeo, matArmor);
            guard.position.set(0, L.proxLen * 0.52, 0.058 * S);
            fingerOffset.add(guard);
        }

        const midJoint = makeGroup(`claw_finger_${idx}_distal_frame`);
        midJoint.position.set(0, L.proxLen, 0.008 * S);
        midJoint.rotation.x = -0.74;
        fingerOffset.add(midJoint);

        midJoint.add(makeMesh(`claw_finger_${idx}_mid_pin`, pinGeo, matRotor));
        midJoint.add(markNamedPart(makeMesh(`claw_finger_${idx}_talon`, distGeo, matArmor)));

        const gripPad = makeMesh(`claw_finger_${idx}_grip_pad`, padGeo, matRubber);
        gripPad.position.set(0, L.distLen * 0.44, -0.042 * S);
        midJoint.add(gripPad);

        const tipDiode = makeMesh(`claw_finger_${idx}_diode`, new THREE.SphereGeometry(0.016 * S, 8, 6), matGlow, false);
        tipDiode.position.set(0, L.distLen * 0.80, -0.032 * S);
        midJoint.add(tipDiode);
    }

    proxGeo.dispose();
    distGeo.dispose();
    pinGeo.dispose();
    bossGeo.dispose();
    padGeo.dispose();
    fingerGuardGeo.dispose();

    // ---- 7. Sockets & Analytical Colliders ----
    addSocket('claw_tip', rotorPivot, [0, 0.24 * S + (L.proxLen + L.distLen) * 0.65, 0], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    addSocket('port_a', animGroup, [-L.baseW * 0.55, L.baseH * 0.52, 0], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [L.baseW * 0.55, L.baseH * 0.52, 0], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });

    addAutoCollider(basePlinth, { name: 'col_claw_base', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider(turretBody, { name: 'col_claw_turret', type: 'box', parentNode: turretYaw, layer: 'mechanism' });
    addAutoCollider(rotorPivot, { name: 'col_claw_head', type: 'capsule', parentNode: rotorPivot, axis: 'y', layer: 'mechanism' });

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