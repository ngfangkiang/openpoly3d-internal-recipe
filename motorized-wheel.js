// Asset: motorized_wheel | Pack: factory_pack | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16C_precision_machinery | Rig: rotary_mechanism (X-axis hub drive + coaxial pinion)
// Features: Parametric spokes/tire width, removable safety fender, disc brake, torque gauge, night beacon

export const meta = {
    id: 'motorized_wheel',
    name: 'Motorized Hub Drive Wheel',
    pack: 'factory_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.95, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'pipe_ports'],
    sceneTags: ['wheel', 'motor', 'drive', 'robotics', 'factory', 'machinery', 'industrial'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'industrial_amber', options: ['industrial_amber', 'robotics_cobalt', 'stealth_carbon'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        spokeCount: { type: 'number', group: 'proportion', default: 6, min: 4, max: 8, step: 1 },
        tireWidth: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.25, step: 0.05 },
        hasFender: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Industrial Amber Drive',
            values: { colorway: 'industrial_amber', accentColor: '', spokeCount: 6, tireWidth: 1.0, hasFender: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Open-Top 4-Spoke',
            values: { colorway: 'stealth_carbon', accentColor: '', spokeCount: 4, tireWidth: 0.85, hasFender: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Heavy Cobalt 8-Spoke',
            values: { colorway: 'robotics_cobalt', accentColor: '', spokeCount: 8, tireWidth: 1.25, hasFender: true, nightMode: false, scale: 1.18 }
        },
        night_or_state: {
            label: 'Night Active Telemetry',
            values: { colorway: 'robotics_cobalt', accentColor: '#00E5FF', spokeCount: 6, tireWidth: 1.05, hasFender: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Exposed Wide-Tire Unit',
            values: { colorway: 'industrial_amber', accentColor: '#FF9E2C', spokeCount: 5, tireWidth: 1.15, hasFender: false, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['hydraulic_press_unit', 'conveyor_roller_module', 'industrial_servo_arm', 'heavy_battery_pack'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeStrutBetween,
        makeRoundedBox, makeCogPoints, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['industrial_amber', 'robotics_cobalt', 'stealth_carbon'], 'industrial_amber');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const spokeCount = clampInt(options.spokeCount, 4, 8, 6);
    const tireWidth = clamp(options.tireWidth, 0.85, 1.25, 1.0);
    const hasFender = options.hasFender !== undefined ? Boolean(options.hasFender) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, spokeCount, tireWidth, hasFender, nightMode, scale: S });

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
        industrial_amber: { frame: '#D4922A', housing: '#38404A', alloy: '#C4CFD9', brass: '#D4A24C', tire: '#252930', base: '#2C313A', glow: '#FF9E2C' },
        robotics_cobalt: { frame: '#2F6FD6', housing: '#343C48', alloy: '#D2DCE6', brass: '#B8C4D0', tire: '#23272E', base: '#282D36', glow: '#00E5FF' },
        stealth_carbon: { frame: '#48505C', housing: '#2B3038', alloy: '#AEB8C4', brass: '#C98A3C', tire: '#1F2329', base: '#23272F', glow: '#FF3B6B' }
    };
    const pal = PALETTES[colorway] || PALETTES.industrial_amber;
    const glowHex = resolveHex(accentColor, pal.glow);

    const tireHalfW = 0.13 * tireWidth * S;
    const rTire = 0.41 * S;
    const rTreadOuter = rTire + 0.024 * S;
    const baseH = 0.12 * S;
    const axleY = baseH + rTreadOuter + 0.048 * S;
    const forkX = tireHalfW + 0.115 * S;
    const L = strictLayout({
        S,
        tireHalfW,
        rimHalfW: tireHalfW * 0.78,
        rTire,
        rTreadOuter,
        rRim: 0.275 * S,
        rHub: 0.135 * S,
        rDisc: 0.215 * S,
        rMotor: 0.145 * S,
        rPinion: 0.088 * S,
        rFender: rTreadOuter + 0.044 * S,
        baseH,
        baseW: (forkX + 0.28 * S) * 2,
        baseD: 0.92 * S,
        axleY,
        forkX,
        discX: tireHalfW + 0.042 * S,
        motorLen: 0.24 * S,
        smoothness: roleProfile.smoothness || 2.45
    });

    const matTire = makeMat('mat_mw_tire', 'primary_surface', {
        color: pal.tire, roughness: 0.88, metalness: 0.04, microKind: 'rubber', aoAxis: 'radial_x'
    });
    const matFrame = makeMat('mat_mw_frame', 'secondary_trim', {
        color: pal.frame, roughness: 0.42, metalness: 0.26, hdrMetalness: 0.46, microKind: 'panel_lines'
    });
    const matHousing = makeMat('mat_mw_housing', 'metal_hardware', {
        color: pal.housing, roughness: 0.40, metalness: 0.50, hdrMetalness: 0.84, microKind: 'metal'
    });
    const matAlloy = makeMat('mat_mw_alloy', 'metal_hardware', {
        color: pal.alloy, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_x'
    });
    const matBrass = makeMat('mat_mw_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, aoAxis: 'radial_x'
    });
    const matBase = makeMat('mat_mw_base', 'stone_mineral', {
        color: pal.base, roughness: 0.90, metalness: 0.03
    });
    const matGlow = makeMat('mat_mw_beacon', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.30,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.30,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.industrial_amber;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_mw_frame) matByName.mat_mw_frame.color.set(p.frame);
        if (matByName.mat_mw_housing) matByName.mat_mw_housing.color.set(p.housing);
        if (matByName.mat_mw_alloy) matByName.mat_mw_alloy.color.set(p.alloy);
        if (matByName.mat_mw_brass) matByName.mat_mw_brass.color.set(p.brass);
        if (matByName.mat_mw_tire) matByName.mat_mw_tire.color.set(p.tire);
        if (matByName.mat_mw_base) matByName.mat_mw_base.color.set(p.base);
        if (matByName.mat_mw_beacon) {
            matByName.mat_mw_beacon.color.set(g);
            setDayEmissive(matByName.mat_mw_beacon, g, 0.30);
            setNightEmissive(matByName.mat_mw_beacon, g, 1.55);
        }
    });

    // ---- 1. Heavy Mounting Base Plinth & Anchors ----
    const basePlinth = markNamedPart(makeMesh(
        'mw_base_plinth',
        bakeConvexEdgeHighlight(makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.026 * S, 2, L.smoothness)),
        matBase
    ));
    basePlinth.position.set(0, L.baseH * 0.5, 0);
    animGroup.add(basePlinth);

    const railGeo = makeRoundedBox(L.baseW - 0.08 * S, 0.036 * S, 0.14 * S, 0.010 * S, 1, 2.5);
    for (const sz of [-1, 1]) {
        const rail = makeMesh(`mw_base_rail_${sz > 0 ? 'f' : 'b'}`, railGeo, matHousing);
        rail.position.set(0, L.baseH + 0.012 * S, sz * (L.baseD * 0.36));
        animGroup.add(rail);
    }
    railGeo.dispose();

    const boltGeo = makeRoundedBox(0.048 * S, 0.030 * S, 0.048 * S, 0.008 * S, 1, 2.6);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const bolt = makeMesh(`mw_base_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matBrass);
            bolt.position.set(sx * (L.baseW * 0.43), L.baseH + 0.014 * S, sz * (L.baseD * 0.36));
            animGroup.add(bolt);
        }
    }
    boltGeo.dispose();

    // ---- 2. Twin Structural Fork Uprights, Bearing Blocks & Axle Shaft ----
    const forkH = L.axleY - L.baseH + 0.04 * S;
    const forkGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.072 * S, forkH, 0.22 * S, 0.018 * S, 2, L.smoothness, 0.72));
    const bearingGeo = makeLatheProfile([
        [0, -0.052 * S], [0.095 * S, -0.052 * S], [0.105 * S, -0.032 * S],
        [0.105 * S, 0.032 * S], [0.095 * S, 0.052 * S], [0, 0.052 * S]
    ], 16);
    bearingGeo.rotateZ(Math.PI * 0.5);

    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const fork = markNamedPart(makeMesh(`mw_fork_upright_${tag}`, forkGeo, matFrame));
        fork.position.set(sx * L.forkX, L.baseH + forkH * 0.5 - 0.015 * S, 0);
        animGroup.add(fork);

        const bearing = markNamedPart(makeMesh(`mw_bearing_block_${tag}`, bearingGeo, matHousing));
        bearing.position.set(sx * L.forkX, L.axleY, 0);
        animGroup.add(bearing);

        for (const sz of [-1, 1]) {
            makeStrutBetween(
                `mw_fork_brace_${tag}_${sz > 0 ? 'f' : 'b'}`,
                [sx * L.forkX, L.baseH + 0.02 * S, sz * (L.baseD * 0.36)],
                [sx * L.forkX, L.axleY - 0.04 * S, sz * 0.06 * S],
                [0.026 * S, 0.022 * S],
                matHousing,
                { embed: 0.018 * S, radialSeg: 10, parent: animGroup }
            );
        }
    }
    forkGeo.dispose();
    bearingGeo.dispose();

    const axleLen = L.forkX * 2 + 0.14 * S;
    const axleGeo = makeLatheProfile([
        [0, -axleLen * 0.5], [0.042 * S, -axleLen * 0.5], [0.042 * S, axleLen * 0.5], [0, axleLen * 0.5]
    ], 14);
    axleGeo.rotateZ(Math.PI * 0.5);
    const axleShaft = markNamedPart(makeMesh('mw_main_axle_shaft', axleGeo, matAlloy));
    axleShaft.position.set(0, L.axleY, 0);
    animGroup.add(axleShaft);
    axleGeo.dispose();

    // ---- 3. Asymmetric Right-Side (-X) Brushless Drive Motor & Gearbox Pod ----
    const motorStartX = -(L.forkX + 0.02 * S);
    const motorCenterX = motorStartX - L.motorLen * 0.5;
    const motorGeo = makeLatheProfile([
        [0, -L.motorLen * 0.5],
        [L.rMotor * 0.86, -L.motorLen * 0.5],
        [L.rMotor, -L.motorLen * 0.40],
        [L.rMotor, L.motorLen * 0.42],
        [L.rMotor * 0.88, L.motorLen * 0.5],
        [0, L.motorLen * 0.5]
    ], 18);
    motorGeo.rotateZ(Math.PI * 0.5);
    const motorPod = markNamedPart(makeMesh('mw_drive_motor_pod', motorGeo, matHousing));
    motorPod.position.set(motorCenterX, L.axleY, 0);
    animGroup.add(motorPod);
    motorGeo.dispose();

    const finGeo = makeRoundedBox(L.motorLen * 0.72, 0.018 * S, 0.026 * S, 0.004 * S, 1, 2.5);
    for (let i = 0; i < 6; i++) {
        const ang = (i / 6) * Math.PI * 2 + Math.PI / 6;
        const fin = makeMesh(`mw_motor_fin_${i + 1}`, finGeo, matAlloy);
        fin.position.set(
            motorCenterX,
            L.axleY + Math.sin(ang) * (L.rMotor + 0.006 * S),
            Math.cos(ang) * (L.rMotor + 0.006 * S)
        );
        fin.rotation.x = -ang;
        animGroup.add(fin);
    }
    finGeo.dispose();

    const jBox = markNamedPart(makeMesh(
        'mw_motor_junction_box',
        bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.14 * S, 0.18 * S, 0.016 * S, 2, L.smoothness)),
        matFrame
    ));
    jBox.position.set(motorCenterX, L.baseH + 0.07 * S, -0.22 * S);
    animGroup.add(jBox);

    const conduitGeo = makeTaperedTube([
        [motorCenterX, L.axleY - L.rMotor * 0.65, -0.05 * S],
        [motorCenterX - 0.03 * S, L.axleY - L.rMotor * 1.15, -0.14 * S],
        [motorCenterX - 0.01 * S, L.baseH + 0.14 * S, -0.20 * S],
        [motorCenterX, L.baseH + 0.09 * S, -0.22 * S]
    ], 0.022 * S, 12, 8);
    animGroup.add(makeMesh('mw_power_conduit', conduitGeo, matTire));
    conduitGeo.dispose();

    const portFlangeGeo = makeLatheProfile([
        [0.032 * S, 0], [0.068 * S, 0], [0.068 * S, 0.022 * S],
        [0.048 * S, 0.022 * S], [0.048 * S, 0.085 * S], [0.032 * S, 0.085 * S]
    ], 12);
    const portA = makeMesh('mw_port_a_flange', portFlangeGeo, matBrass);
    portA.rotation.z = Math.PI * 0.5;
    portA.position.set(motorCenterX - 0.06 * S, L.baseH + 0.07 * S, -0.22 * S);
    animGroup.add(portA);

    // Coaxial High-Speed Pinion / Cooling Fan on Outboard Right Motor Shaft
    const gearPivot = markNamedPart(mountPivotAtLocal('gear_pivot', animGroup, [motorStartX - L.motorLen - 0.022 * S, L.axleY, 0], {
        role: 'motor_pinion', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [-360, 360] },
        idleMotion: { spinRpm: 72, spinAxis: 'x', bobAmpMeters: 0, bobHz: 0 }
    }));
    const pinionGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeCogPoints(10, L.rPinion, L.rPinion * 0.76, 0.45), 0.042 * S, 0.006 * S, { axis: 'x', bevelSegments: 1 }));
    gearPivot.add(markNamedPart(makeMesh('mw_motor_pinion_gear', pinionGeo, matBrass)));
    pinionGeo.dispose();
    const pinionCapGeo = makeLatheProfile([[0, -0.028 * S], [0.036 * S, -0.028 * S], [0.032 * S, 0.028 * S], [0, 0.028 * S]], 12);
    pinionCapGeo.rotateZ(Math.PI * 0.5);
    gearPivot.add(makeMesh('mw_motor_pinion_cap', pinionCapGeo, matHousing));
    pinionCapGeo.dispose();

    // ---- 4. Asymmetric Left-Side (+X) Hydraulic Brake Caliper & Torque Gauge ----
    const caliperY = L.axleY + L.rDisc * 0.34;
    const caliperZ = -L.rDisc * 0.78;
    const caliperBody = markNamedPart(makeMesh(
        'mw_brake_caliper',
        bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.135 * S, 0.115 * S, 0.016 * S, 2, L.smoothness)),
        matFrame
    ));
    caliperBody.position.set(L.discX, caliperY, caliperZ);
    animGroup.add(caliperBody);

    makeStrutBetween(
        'mw_caliper_mount_arm',
        [L.forkX, L.axleY + 0.03 * S, -0.05 * S],
        [L.discX + 0.02 * S, caliperY, caliperZ + 0.02 * S],
        [0.024 * S, 0.020 * S],
        matHousing,
        { embed: 0.016 * S, radialSeg: 8, parent: animGroup }
    );

    const gaugePodX = L.forkX + 0.11 * S;
    const gaugePodY = L.axleY + 0.02 * S;
    const gaugePodZ = 0.08 * S;
    const gaugeBodyGeo = makeLatheProfile([
        [0, -0.036 * S], [0.095 * S, -0.036 * S], [0.098 * S, 0.026 * S], [0.086 * S, 0.036 * S], [0, 0.036 * S]
    ], 16);
    gaugeBodyGeo.rotateX(Math.PI * 0.5);
    const gaugeBody = markNamedPart(makeMesh('mw_torque_gauge_body', gaugeBodyGeo, matHousing));
    gaugeBody.position.set(gaugePodX, gaugePodY, gaugePodZ);
    animGroup.add(gaugeBody);
    gaugeBodyGeo.dispose();

    makeStrutBetween(
        'mw_gauge_bracket',
        [L.forkX + 0.02 * S, L.axleY, 0.02 * S],
        [gaugePodX, gaugePodY, gaugePodZ - 0.02 * S],
        0.020 * S,
        matHousing,
        { embed: 0.016 * S, radialSeg: 8, parent: animGroup }
    );

    const gaugeRimGeo = new THREE.TorusGeometry(0.088 * S, 0.011 * S, 8, 18);
    const gaugeRim = makeMesh('mw_torque_gauge_rim', gaugeRimGeo, matBrass);
    gaugeRim.position.set(gaugePodX, gaugePodY, gaugePodZ + 0.034 * S);
    animGroup.add(gaugeRim);
    gaugeRimGeo.dispose();

    const matGauge = makeCanvasDecal('mat_mw_gauge', (ctx2d, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        ctx2d.fillStyle = '#151A22';
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.48, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 8;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.42, Math.PI * 0.75, Math.PI * 2.25);
        ctx2d.stroke();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.42, Math.PI * 1.85, Math.PI * 2.25);
        ctx2d.stroke();
        ctx2d.fillStyle = '#DCE4EC';
        ctx2d.font = 'bold 28px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('Nm', cx, cy + 56, w * 0.45);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.moveTo(cx, cy);
        ctx2d.lineTo(cx + w * 0.24, cy - h * 0.22);
        ctx2d.stroke();
        ctx2d.fillStyle = '#DCE4EC';
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, 12, 0, Math.PI * 2);
        ctx2d.fill();
    }, {
        width: 256, height: 256, clipCircle: true,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
    });
    mountSurfaceDecal('mw_torque_gauge_dial', gaugeBody, matGauge, [0.155 * S, 0.155 * S], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    const portB = makeMesh('mw_port_b_flange', portFlangeGeo, matBrass);
    portB.rotation.z = -Math.PI * 0.5;
    portB.position.set(L.forkX + 0.03 * S, L.baseH + 0.09 * S, -0.18 * S);
    animGroup.add(portB);
    portFlangeGeo.dispose();

    // ---- 5. Spinning Motorized Wheel Assembly (rotor_pivot, X-axis roll) ----
    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, L.axleY, 0], {
        role: 'wheel_drive', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [-360, 360] },
        idleMotion: { spinRpm: 24, spinAxis: 'x', bobAmpMeters: 0, bobHz: 0 }
    }));

    const tw = L.tireHalfW;
    const tireGeo = makeLatheProfile([
        [L.rRim - 0.012 * S, -tw * 0.84],
        [L.rRim + 0.035 * S, -tw],
        [L.rTire - 0.035 * S, -tw * 0.98],
        [L.rTire, -tw * 0.78],
        [L.rTire + 0.008 * S, 0],
        [L.rTire, tw * 0.78],
        [L.rTire - 0.035 * S, tw * 0.98],
        [L.rRim + 0.035 * S, tw],
        [L.rRim - 0.012 * S, tw * 0.84],
        [L.rRim - 0.012 * S, -tw * 0.84]
    ], 24);
    tireGeo.rotateZ(Math.PI * 0.5);
    rotorPivot.add(markNamedPart(makeMesh('mw_tire_carcass', tireGeo, matTire)));
    tireGeo.dispose();

    const treadCount = 12;
    const treadGeo = makeRoundedBox(tw * 1.48, 0.036 * S, 0.072 * S, 0.008 * S, 1, 2.5);
    for (let i = 0; i < treadCount; i++) {
        const ang = (i / treadCount) * Math.PI * 2;
        const lug = makeMesh(`mw_tire_tread_${i + 1}`, treadGeo, matTire);
        const rMid = L.rTire + 0.008 * S;
        lug.position.set(0, Math.sin(ang) * rMid, Math.cos(ang) * rMid);
        lug.rotation.x = -ang;
        rotorPivot.add(lug);
    }
    treadGeo.dispose();

    const rimGeo = makeLatheProfile([
        [L.rRim - 0.036 * S, -L.rimHalfW],
        [L.rRim + 0.008 * S, -L.rimHalfW],
        [L.rRim + 0.008 * S, -L.rimHalfW + 0.024 * S],
        [L.rRim - 0.012 * S, -L.rimHalfW + 0.034 * S],
        [L.rRim - 0.012 * S, L.rimHalfW - 0.034 * S],
        [L.rRim + 0.008 * S, L.rimHalfW - 0.024 * S],
        [L.rRim + 0.008 * S, L.rimHalfW],
        [L.rRim - 0.036 * S, L.rimHalfW],
        [L.rRim - 0.036 * S, -L.rimHalfW]
    ], 20);
    rimGeo.rotateZ(Math.PI * 0.5);
    rotorPivot.add(markNamedPart(makeMesh('mw_alloy_rim', rimGeo, matAlloy)));
    rimGeo.dispose();

    const lipGeo = new THREE.TorusGeometry(L.rRim - 0.010 * S, 0.014 * S, 8, 22);
    lipGeo.rotateY(Math.PI * 0.5);
    for (const sx of [-1, 1]) {
        const lip = makeMesh(`mw_rim_lip_${sx > 0 ? 'l' : 'r'}`, lipGeo, matBrass);
        lip.position.set(sx * (L.rimHalfW - 0.006 * S), 0, 0);
        rotorPivot.add(lip);
    }
    lipGeo.dispose();

    // Central Hub Motor Stator Drum + Accent Ring + Hub Bolts
    const hubGeo = makeLatheProfile([
        [0, -L.rimHalfW * 0.92],
        [L.rHub, -L.rimHalfW * 0.92],
        [L.rHub + 0.012 * S, -L.rimHalfW * 0.65],
        [L.rHub + 0.012 * S, L.rimHalfW * 0.65],
        [L.rHub, L.rimHalfW * 0.92],
        [0, L.rimHalfW * 0.92]
    ], 18);
    hubGeo.rotateZ(Math.PI * 0.5);
    rotorPivot.add(markNamedPart(makeMesh('mw_hub_stator_drum', hubGeo, matHousing)));
    hubGeo.dispose();

    const hubRingGeo = new THREE.TorusGeometry(L.rHub * 0.72, 0.010 * S, 8, 18);
    hubRingGeo.rotateY(Math.PI * 0.5);
    for (const sx of [-1, 1]) {
        const ring = makeMesh(`mw_hub_led_ring_${sx > 0 ? 'l' : 'r'}`, hubRingGeo, matGlow, false);
        ring.position.set(sx * (L.rimHalfW * 0.92 + 0.004 * S), 0, 0);
        rotorPivot.add(ring);
    }
    hubRingGeo.dispose();

    const hubBoltGeo = makeRoundedBox(0.022 * S, 0.024 * S, 0.024 * S, 0.005 * S, 1, 2.5);
    for (let b = 0; b < 6; b++) {
        const ang = (b / 6) * Math.PI * 2;
        const rB = L.rHub * 0.50;
        const hb = makeMesh(`mw_hub_bolt_${b + 1}`, hubBoltGeo, matBrass);
        hb.position.set(L.rimHalfW * 0.92 + 0.006 * S, Math.sin(ang) * rB, Math.cos(ang) * rB);
        rotorPivot.add(hb);
    }
    hubBoltGeo.dispose();

    // Parametric Spokes (4-8)
    const spokeLen = L.rRim - L.rHub + 0.024 * S;
    const spokeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rimHalfW * 0.62, spokeLen, 0.048 * S, 0.010 * S, 1, 2.5));
    for (let i = 0; i < spokeCount; i++) {
        const ang = (i / spokeCount) * Math.PI * 2;
        const rMid = (L.rHub + L.rRim) * 0.5 - 0.006 * S;
        const spoke = makeMesh(`mw_wheel_spoke_${i + 1}`, spokeGeo, matAlloy);
        spoke.position.set(0, Math.sin(ang) * rMid, Math.cos(ang) * rMid);
        spoke.rotation.x = Math.PI * 0.5 - ang;
        rotorPivot.add(spoke);
    }
    spokeGeo.dispose();

    // Slotted Brake Rotor Disc (+X side, aligned with static caliper)
    const discGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeCogPoints(16, L.rDisc, L.rDisc * 0.93, 0.55), 0.020 * S, 0.004 * S, { axis: 'x', bevelSegments: 1 }));
    const brakeDisc = markNamedPart(makeMesh('mw_brake_rotor_disc', discGeo, matAlloy));
    brakeDisc.position.set(L.discX, 0, 0);
    rotorPivot.add(brakeDisc);
    discGeo.dispose();

    // ---- 6. Optional Safety Fender Guard (Structure Knob: hasFender) & Status Beacon ----
    const beaconBaseGeo = makeLatheProfile([[0.055 * S, 0], [0.055 * S, 0.032 * S], [0.042 * S, 0.048 * S], [0, 0.048 * S]], 12);
    const beaconDomeGeo = new THREE.SphereGeometry(0.046 * S, 12, 8);

    if (hasFender) {
        const arcPts = [];
        const arcSegs = 10;
        for (let i = 0; i <= arcSegs; i++) {
            const t = i / arcSegs;
            const ang = -Math.PI * 0.42 + t * Math.PI * 0.84;
            arcPts.push([0, L.axleY + Math.cos(ang) * L.rFender, Math.sin(ang) * L.rFender]);
        }
        const fenderGeo = makeTaperedTube(arcPts, 0.034 * S, 16, 10, {
            profile: 'rect',
            aspect: (L.tireHalfW * 2.28) / (0.068 * S),
            normalHint: [1, 0, 0]
        });
        const fenderMesh = markNamedPart(makeMesh('mw_safety_fender', fenderGeo, matFrame));
        animGroup.add(fenderMesh);
        fenderGeo.dispose();

        for (const sx of [-1, 1]) {
            const tag = sx > 0 ? 'l' : 'r';
            for (const sz of [-1, 1]) {
                const ang = sz * Math.PI * 0.32;
                makeStrutBetween(
                    `mw_fender_stay_${tag}_${sz > 0 ? 'f' : 'b'}`,
                    [sx * L.forkX, L.axleY + 0.04 * S, sz * 0.06 * S],
                    [sx * (L.tireHalfW * 1.05), L.axleY + Math.cos(ang) * L.rFender, Math.sin(ang) * L.rFender],
                    0.015 * S,
                    matHousing,
                    { embed: 0.016 * S, radialSeg: 8, parent: animGroup }
                );
            }
        }

        const beaconBase = makeMesh('mw_beacon_base', beaconBaseGeo, matHousing);
        beaconBase.position.set(0, L.axleY + L.rFender + 0.028 * S, 0);
        const beaconDome = markNamedPart(makeMesh('mw_status_beacon', beaconDomeGeo, matGlow, false));
        beaconDome.position.set(0, L.axleY + L.rFender + 0.082 * S, 0);
        animGroup.add(beaconBase, beaconDome);
    } else {
        const beaconBase = makeMesh('mw_beacon_base', beaconBaseGeo, matHousing);
        beaconBase.position.set(motorCenterX, L.baseH + 0.136 * S, -0.22 * S);
        const beaconDome = markNamedPart(makeMesh('mw_status_beacon', beaconDomeGeo, matGlow, false));
        beaconDome.position.set(motorCenterX, L.baseH + 0.190 * S, -0.22 * S);
        animGroup.add(beaconBase, beaconDome);
    }
    beaconBaseGeo.dispose();
    beaconDomeGeo.dispose();

    // ---- 7. Standard Industrial Sockets & Analytical Collider ----
    addSocket('port_a', animGroup, [motorCenterX - 0.145 * S, L.baseH + 0.07 * S, -0.22 * S], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [L.forkX + 0.115 * S, L.baseH + 0.09 * S, -0.18 * S], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addAutoCollider(animGroup, { name: 'col_motorized_wheel_main', type: 'box', parentNode: animGroup, layer: 'mechanism' });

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