// Asset: tire_balancing_machine | Pack: factory_pack | OpenPoly3D V1.0 Recipe
// Blueprint: Commercial automotive wheel balancer with spinning X-axis spindle/wheel, articulated safety hood, recessed weight tray, and diagnostic console.
// Rig: rotary_mechanism (rotor_pivot X-spin + optional hood_pivot X-hinge), sockets port_a / port_b, 2 analytical colliders.

export const meta = {
    id: 'tire_balancing_machine',
    name: 'Tire Balancing Machine',
    pack: 'factory_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.05, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'pipe_ports'],
    sceneTags: ['tire', 'balancer', 'garage', 'automotive', 'machinery', 'factory', 'workshop'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'shop_red', options: ['shop_red', 'garage_blue', 'hazard_yellow'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wheelSize: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.2, step: 0.1 },
        hasWheelHood: { type: 'boolean', group: 'structure', default: true },
        hasMonitorTower: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Pro Shop Red Balancer', values: { colorway: 'shop_red', accentColor: '', wheelSize: 1.0, hasWheelHood: true, hasMonitorTower: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Bench Unit', values: { colorway: 'garage_blue', accentColor: '', wheelSize: 0.8, hasWheelHood: false, hasMonitorTower: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Heavy SUV Balancer', values: { colorway: 'hazard_yellow', accentColor: '', wheelSize: 1.2, hasWheelHood: true, hasMonitorTower: true, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Night Shift Active', values: { colorway: 'shop_red', accentColor: '#00E5FF', wheelSize: 1.0, hasWheelHood: true, hasMonitorTower: true, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Open-Spindle Blue Tower', values: { colorway: 'garage_blue', accentColor: '#FF9E2C', wheelSize: 1.1, hasWheelHood: false, hasMonitorTower: true, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['hydraulic_car_lift', 'pneumatic_tire_changer', 'rolling_mechanic_tool_chest', 'workshop_air_compressor'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeOffsetGroup, mountPivotAtLocal,
        makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['shop_red', 'garage_blue', 'hazard_yellow'], 'shop_red');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wheelSize = clamp(options.wheelSize, 0.8, 1.2, 1.0);
    const hasWheelHood = options.hasWheelHood !== undefined ? Boolean(options.hasWheelHood) : true;
    const hasMonitorTower = options.hasMonitorTower !== undefined ? Boolean(options.hasMonitorTower) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, wheelSize, hasWheelHood, hasMonitorTower, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        shop_red: { body: '#C93B4B', dark: '#2B313B', hood: '#3A414A', accent: '#FF9E2C', glow: '#00E5FF' },
        garage_blue: { body: '#2F6FD6', dark: '#262C36', hood: '#363E4A', accent: '#FF9E2C', glow: '#3FB950' },
        hazard_yellow: { body: '#E0A82E', dark: '#252A33', hood: '#333944', accent: '#C93B4B', glow: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.shop_red;
    const glowHex = resolveHex(accentColor, pal.glow);

    const cabX = -0.22 * S;
    const footH = 0.032 * S;
    const baseH = 0.085 * S;
    const cabW = 0.72 * S;
    const cabH = 0.82 * S;
    const cabD = 0.58 * S;
    const cabBotY = footH + baseH - 0.008 * S;
    const cabTopY = cabBotY + cabH;
    const axleY = cabBotY + 0.52 * S;
    const axleZ = 0.04 * S;
    const rWheel = 0.305 * S * wheelSize;
    const tireW = 0.205 * S * (0.88 + 0.12 * wheelSize);
    const wheelX = cabX + cabW * 0.5 + 0.25 * S;

    const L = strictLayout({
        S, wheelSize, hasWheelHood, hasMonitorTower,
        cabX, footH, baseW: 0.80 * S, baseH, baseD: 0.66 * S,
        cabW, cabH, cabD, cabBotY, cabTopY,
        axleY, axleZ, wheelX, rWheel, rRim: rWheel * 0.60, tireW, rShaft: 0.028 * S,
        hoodHingeX: cabX + cabW * 0.5 - 0.02 * S,
        hoodHingeY: axleY + 0.04 * S,
        hoodHingeZ: -cabD * 0.5 - 0.055 * S,
        rHoodIn: rWheel + 0.052 * S,
        rHoodOut: rWheel + 0.080 * S,
        hoodW: tireW + 0.11 * S
    });

    const sm = roleProfile.smoothness || 2.45;
    const matBody = makeMat('mat_bal_body', 'primary_surface', {
        color: pal.body, roughness: 0.34, metalness: 0.18, hdrMetalness: 0.38, clearcoat: 0.25, microKind: 'panel_lines'
    });
    const matDark = makeMat('mat_bal_dark', 'secondary_trim', {
        color: pal.dark, roughness: 0.50, metalness: 0.26, hdrMetalness: 0.54, microKind: 'panel_lines'
    });
    const matHood = makeMat('mat_bal_hood', 'secondary_trim', {
        color: pal.hood, roughness: 0.44, metalness: 0.20, hdrMetalness: 0.42
    });
    const matSteel = makeMat('mat_bal_steel', 'metal_hardware', {
        color: '#C8D2DC', roughness: 0.20, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_x'
    });
    const matRim = makeMat('mat_bal_rim', 'metal_hardware', {
        color: '#DCE4EC', roughness: 0.22, metalness: 0.56, hdrMetalness: 0.90, aoAxis: 'radial_x'
    });
    const matTire = makeMat('mat_bal_tire', 'secondary_trim', {
        color: '#252930', roughness: 0.88, metalness: 0.02, microKind: 'rubber', aoAxis: 'radial_x'
    });
    const matAccent = makeMat('mat_bal_accent', 'secondary_trim', {
        color: pal.accent, roughness: 0.40, metalness: 0.08
    });
    const matGlow = makeMat('mat_bal_beacon', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.30,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.30,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const matScreen = makeCanvasDecal('mat_bal_screen', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#0F1622';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#2A3B55';
        ctx2d.lineWidth = 8;
        ctx2d.strokeRect(12, 12, w - 24, h - 24);
        ctx2d.fillStyle = '#182436';
        ctx2d.fillRect(26, 26, w * 0.42, h * 0.38);
        ctx2d.fillRect(w * 0.52, 26, w * 0.42, h * 0.38);
        ctx2d.fillStyle = '#FF5252';
        ctx2d.font = 'bold 74px monospace';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('05g', w * 0.27, h * 0.30, w * 0.38);
        ctx2d.fillStyle = glowHex;
        ctx2d.fillText('15g', w * 0.73, h * 0.30, w * 0.38);
        ctx2d.fillStyle = '#9FB3C8';
        ctx2d.font = 'bold 26px sans-serif';
        ctx2d.fillText('INNER', w * 0.27, h * 0.14, w * 0.36);
        ctx2d.fillText('OUTER', w * 0.73, h * 0.14, w * 0.36);
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.72, h * 0.17, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 8;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.72, h * 0.10, -0.4, 1.8);
        ctx2d.stroke();
        ctx2d.fillStyle = '#3FB950';
        ctx2d.font = 'bold 28px monospace';
        ctx2d.fillText('ALU-2  READY', w * 0.5, h * 0.94, w * 0.85);
    }, {
        width: 512, height: 384, transparent: false, roughness: 0.14, metalness: 0.08,
        dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.24,
        nightEmissive: '#FFFFFF', nightEmissiveIntensity: 1.15
    });

    const matStencil = makeCanvasDecal('mat_bal_stencil', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.fillStyle = '#1B2028';
        ctx2d.fillRect(10, 10, w - 20, h - 20);
        ctx2d.fillStyle = '#F2C14E';
        ctx2d.fillRect(10, 10, w - 20, 44);
        ctx2d.fillStyle = '#14181F';
        ctx2d.font = 'bold 28px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('CAUTION: ROTATING SHAFT', w * 0.5, 42, w - 36);
        ctx2d.fillStyle = '#DCE4EC';
        ctx2d.font = 'bold 34px monospace';
        ctx2d.fillText('WB-900 PRO', w * 0.5, 110, w - 36);
        ctx2d.fillStyle = '#8FA3B8';
        ctx2d.font = '22px monospace';
        ctx2d.fillText('MAX 24"  |  220V 50Hz', w * 0.5, 152, w - 36);
    }, { width: 384, height: 192, roughness: 0.36, metalness: 0.05 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.shop_red;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_bal_body) matByName.mat_bal_body.color.set(p.body);
        if (matByName.mat_bal_dark) matByName.mat_bal_dark.color.set(p.dark);
        if (matByName.mat_bal_hood) matByName.mat_bal_hood.color.set(p.hood);
        if (matByName.mat_bal_accent) matByName.mat_bal_accent.color.set(p.accent);
        if (matByName.mat_bal_beacon) {
            matByName.mat_bal_beacon.color.set(g);
            setDayEmissive(matByName.mat_bal_beacon, g, 0.30);
            setNightEmissive(matByName.mat_bal_beacon, g, 1.55);
        }
    });

    // 1. Base Plinth & Leveling Feet
    const footGeo = makeLatheProfile([[0, 0], [0.055 * S, 0], [0.055 * S, 0.022 * S], [0.036 * S, L.footH + 0.01 * S], [0, L.footH + 0.01 * S]], 12);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const foot = makeMesh(`bal_rubber_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matTire);
            foot.position.set(L.cabX + sx * (L.baseW * 0.40), 0, sz * (L.baseD * 0.38));
            animGroup.add(foot);
        }
    }
    footGeo.dispose();

    const baseSlab = markNamedPart(makeMesh('bal_base_plinth', bakeConvexEdgeHighlight(makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.022 * S, 2, sm)), matDark));
    baseSlab.position.set(L.cabX, L.footH + L.baseH * 0.5, 0);
    animGroup.add(baseSlab);

    const boltGeo = makeRoundedBox(0.036 * S, 0.024 * S, 0.036 * S, 0.008 * S, 1, 2.5);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const bolt = makeMesh(`bal_base_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matSteel);
            bolt.position.set(L.cabX + sx * (L.baseW * 0.44), L.footH + L.baseH + 0.008 * S, sz * (L.baseD * 0.42));
            animGroup.add(bolt);
        }
    }
    boltGeo.dispose();

    // 2. Main Sheet-Metal Cabinet
    const cabinet = markNamedPart(makeMesh('bal_main_cabinet', bakeConvexEdgeHighlight(makeRoundedBox(L.cabW, L.cabH, L.cabD, 0.034 * S, 2, sm)), matBody));
    cabinet.position.set(L.cabX, L.cabBotY + L.cabH * 0.5, 0);
    animGroup.add(cabinet);

    const doorPanel = makeMesh('bal_front_service_door', makeRecessedPanel(L.cabW * 0.76, L.cabH * 0.56, 0.034 * S, 0.028 * S, 0.016 * S, 0.006 * S, { upAxis: '+z' }), matDark);
    doorPanel.position.set(L.cabX, L.cabBotY + L.cabH * 0.36, L.cabD * 0.5 + 0.008 * S);
    animGroup.add(doorPanel);

    const doorHandle = makeMesh('bal_door_handle', makeRoundedBox(0.028 * S, 0.11 * S, 0.036 * S, 0.008 * S, 1, 2.5), matSteel);
    doorHandle.position.set(L.cabX + L.cabW * 0.28, L.cabBotY + L.cabH * 0.40, L.cabD * 0.5 + 0.032 * S);
    animGroup.add(doorHandle);

    mountSurfaceDecal('bal_front_stencil', cabinet, matStencil, [L.cabW * 0.62, 0.16 * S], {
        face: '+z', offsetUV: [0, L.cabH * 0.31], surfaceOffset: 0.005 * S, parent: animGroup
    });

    // Foot Brake Pedal (+Z bottom)
    const pedalArm = makeMesh('bal_pedal_arm', makeRoundedBox(0.044 * S, 0.032 * S, 0.16 * S, 0.008 * S, 1, 2.5), matSteel);
    pedalArm.position.set(L.cabX + 0.12 * S, L.footH + L.baseH * 0.55, L.baseD * 0.5 + 0.06 * S);
    const pedalPad = makeMesh('bal_pedal_pad', makeRoundedBox(0.11 * S, 0.026 * S, 0.085 * S, 0.009 * S, 1, 2.4), matTire);
    pedalPad.position.set(L.cabX + 0.12 * S, L.footH + L.baseH * 0.68, L.baseD * 0.5 + 0.125 * S);
    pedalPad.rotation.x = 0.24;
    animGroup.add(pedalArm, pedalPad);

    // 3. Top Recessed Counterweight Tray + Wheel Weights
    const trayW = L.cabW - 0.04 * S;
    const trayH = 0.068 * S;
    const trayD = L.cabD - 0.06 * S;
    const weightTray = markNamedPart(makeMesh('bal_weight_tray', makeRecessedPanel(trayW, trayH, trayD, 0.032 * S, 0.042 * S, 0.008 * S, { upAxis: '+y' }), matDark));
    weightTray.position.set(L.cabX, L.cabTopY + trayH * 0.5 - 0.008 * S, 0.01 * S);
    animGroup.add(weightTray);

    const divGeo = makeRoundedBox(0.016 * S, 0.038 * S, trayD * 0.46, 0.004 * S, 1, 2.4);
    for (let i = -1; i <= 1; i++) {
        const div = makeMesh(`bal_tray_divider_${i + 2}`, divGeo, matDark);
        div.position.set(L.cabX + i * 0.14 * S, L.cabTopY + 0.022 * S, 0.08 * S);
        animGroup.add(div);
    }
    divGeo.dispose();

    const wtGeo = makeRoundedBox(0.075 * S, 0.022 * S, 0.028 * S, 0.005 * S, 1, 2.4);
    for (let i = 0; i < 4; i++) {
        const wt = makeMesh(`bal_lead_weight_${i + 1}`, wtGeo, matSteel);
        wt.position.set(L.cabX - 0.21 * S + i * 0.14 * S, L.cabTopY + 0.024 * S, 0.14 * S);
        animGroup.add(wt);
    }
    wtGeo.dispose();

    // 4. Left-Side Centering Cones & Air Coupler (-X face)
    const pegGeo = makeLatheProfile([[0, 0], [0.014 * S, 0], [0.014 * S, 0.11 * S], [0, 0.11 * S]], 10);
    pegGeo.rotateZ(Math.PI * 0.5);
    const coneSizes = [0.075 * S, 0.062 * S, 0.050 * S];
    for (let i = 0; i < coneSizes.length; i++) {
        const rCone = coneSizes[i];
        const cz = -0.14 * S + i * 0.14 * S;
        const cy = L.cabBotY + 0.56 * S;
        const peg = makeMesh(`bal_cone_peg_${i + 1}`, pegGeo, matDark);
        peg.position.set(L.cabX - L.cabW * 0.5 + 0.01 * S, cy, cz);
        animGroup.add(peg);
        const cGeo = makeLatheProfile([[0, 0], [rCone, 0], [rCone, 0.018 * S], [rCone * 0.45, 0.075 * S], [0, 0.075 * S]], 14);
        cGeo.rotateZ(Math.PI * 0.5);
        const cone = makeMesh(`bal_centering_cone_${i + 1}`, cGeo, matSteel);
        cone.position.set(L.cabX - L.cabW * 0.5 - 0.015 * S, cy, cz);
        animGroup.add(cone);
        cGeo.dispose();
    }
    pegGeo.dispose();

    const sidePortGeo = makeLatheProfile([[0, 0], [0.045 * S, 0], [0.045 * S, 0.025 * S], [0.032 * S, 0.025 * S], [0.032 * S, 0.075 * S], [0, 0.075 * S]], 12);
    sidePortGeo.rotateZ(Math.PI * 0.5);
    const sidePort = makeMesh('bal_air_coupler', sidePortGeo, matSteel);
    sidePort.position.set(L.cabX - L.cabW * 0.5 + 0.01 * S, L.cabBotY + 0.24 * S, -0.10 * S);
    animGroup.add(sidePort);
    sidePortGeo.dispose();

    // 5. Rear Motor Louvers & Power Box (-Z face for back_34 polish)
    const louverGeo = makeRoundedBox(L.cabW * 0.66, 0.026 * S, 0.036 * S, 0.006 * S, 1, 2.4);
    for (let i = 0; i < 4; i++) {
        const louver = makeMesh(`bal_rear_louver_${i + 1}`, louverGeo, matDark);
        louver.position.set(L.cabX, L.cabBotY + 0.18 * S + i * 0.078 * S, -L.cabD * 0.5 - 0.008 * S);
        louver.rotation.x = 0.22;
        animGroup.add(louver);
    }
    louverGeo.dispose();

    const powerBox = makeMesh('bal_rear_power_box', makeRoundedBox(0.20 * S, 0.22 * S, 0.09 * S, 0.016 * S, 2, 2.4), matDark);
    powerBox.position.set(L.cabX - 0.14 * S, L.cabBotY + 0.62 * S, -L.cabD * 0.5 - 0.032 * S);
    animGroup.add(powerBox);

    const rearPortGeo = makeLatheProfile([[0, 0], [0.048 * S, 0], [0.048 * S, 0.024 * S], [0.032 * S, 0.024 * S], [0.032 * S, 0.072 * S], [0, 0.072 * S]], 12);
    rearPortGeo.rotateX(-Math.PI * 0.5);
    const rearPort = makeMesh('bal_rear_power_port', rearPortGeo, matSteel);
    rearPort.position.set(L.cabX - 0.14 * S, L.cabBotY + 0.58 * S, -L.cabD * 0.5 - 0.065 * S);
    animGroup.add(rearPort);
    rearPortGeo.dispose();

    // 6. Right-Side Spindle Bearing Housing & Rim-Distance Gauge Arm (+X face)
    const bossGeo = makeLatheProfile([[0, 0], [0.115 * S, 0], [0.115 * S, 0.045 * S], [0.082 * S, 0.065 * S], [0.082 * S, 0.11 * S], [0, 0.11 * S]], 16);
    bossGeo.rotateZ(-Math.PI * 0.5);
    const spindleBoss = markNamedPart(makeMesh('bal_spindle_housing', bossGeo, matDark));
    spindleBoss.position.set(L.cabX + L.cabW * 0.5 - 0.015 * S, L.axleY, L.axleZ);
    animGroup.add(spindleBoss);
    bossGeo.dispose();

    const gaugeRod = makeMesh('bal_rim_gauge_rod', makeRoundedBox(0.14 * S, 0.022 * S, 0.022 * S, 0.005 * S, 1, 2.4), matSteel);
    gaugeRod.position.set(L.cabX + L.cabW * 0.5 + 0.055 * S, L.axleY + 0.15 * S, L.axleZ + 0.12 * S);
    const gaugeTip = makeMesh('bal_rim_gauge_knob', makeRoundedBox(0.036 * S, 0.048 * S, 0.036 * S, 0.009 * S, 1, 2.4), matAccent);
    gaugeTip.position.set(L.cabX + L.cabW * 0.5 + 0.125 * S, L.axleY + 0.15 * S, L.axleZ + 0.12 * S);
    animGroup.add(gaugeRod, gaugeTip);

    // 7. Spinning Spindle Shaft & Mounted Car Wheel (rotor_pivot, X-axis spin)
    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [L.wheelX, L.axleY, L.axleZ], {
        role: 'wheel_spindle', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [-360, 360] },
        idleMotion: { spinRpm: 36, spinAxis: 'x', bobAmpMeters: 0, bobHz: 0 }
    }));

    const shaftLen = L.wheelX - (L.cabX + L.cabW * 0.5) + L.tireW * 0.5 + 0.12 * S;
    const shaftLeft = -(L.wheelX - (L.cabX + L.cabW * 0.5) + 0.02 * S);
    const shaftGeo = makeLatheProfile([
        [0, shaftLeft], [L.rShaft, shaftLeft],
        [L.rShaft, shaftLeft + shaftLen], [0, shaftLeft + shaftLen]
    ], 14);
    shaftGeo.rotateZ(-Math.PI * 0.5);
    rotorPivot.add(makeMesh('bal_spindle_shaft', shaftGeo, matSteel));
    shaftGeo.dispose();

    const hw = L.tireW * 0.5;
    const tireGeo = makeLatheProfile([
        [L.rRim * 0.96, -hw * 0.84],
        [L.rWheel * 0.88, -hw],
        [L.rWheel, -hw * 0.86],
        [L.rWheel, hw * 0.86],
        [L.rWheel * 0.88, hw],
        [L.rRim * 0.96, hw * 0.84],
        [L.rRim * 0.94, -hw * 0.84]
    ], 24);
    tireGeo.rotateZ(-Math.PI * 0.5);
    rotorPivot.add(markNamedPart(makeMesh('bal_mounted_tire', tireGeo, matTire)));
    tireGeo.dispose();

    const rimGeo = makeLatheProfile([
        [0, -hw * 0.55], [L.rRim * 0.98, -hw * 0.72], [L.rRim * 0.98, hw * 0.72],
        [L.rRim * 0.86, hw * 0.72], [L.rRim * 0.86, hw * 0.25], [L.rRim * 0.34, hw * 0.25],
        [L.rRim * 0.34, hw * 0.55], [0, hw * 0.55]
    ], 20);
    rimGeo.rotateZ(-Math.PI * 0.5);
    rotorPivot.add(markNamedPart(makeMesh('bal_alloy_rim', rimGeo, matRim)));
    rimGeo.dispose();

    const spokeGeo = makeRoundedBox(0.032 * S, L.rRim * 0.68, 0.038 * S, 0.008 * S, 1, 2.4);
    for (let i = 0; i < 5; i++) {
        const ang = (i / 5) * Math.PI * 2;
        const spoke = makeMesh(`bal_rim_spoke_${i + 1}`, spokeGeo, matRim);
        spoke.position.set(hw * 0.42, Math.cos(ang) * L.rRim * 0.48, Math.sin(ang) * L.rRim * 0.48);
        spoke.rotation.x = ang;
        rotorPivot.add(spoke);
    }
    spokeGeo.dispose();

    // Quick-Release Clamping Cup & Wing-Nut on outer spindle (+X)
    const cupGeo = makeLatheProfile([
        [0, hw * 0.48], [0.085 * S, hw * 0.48], [0.072 * S, hw * 0.48 + 0.055 * S],
        [0.044 * S, hw * 0.48 + 0.095 * S], [0, hw * 0.48 + 0.095 * S]
    ], 14);
    cupGeo.rotateZ(-Math.PI * 0.5);
    rotorPivot.add(makeMesh('bal_clamping_cup', cupGeo, matDark));
    cupGeo.dispose();

    const wingGeo = makeRoundedBox(0.032 * S, 0.16 * S, 0.030 * S, 0.009 * S, 1, 2.4);
    const wingNut = makeMesh('bal_quick_wingnut', wingGeo, matAccent);
    wingNut.position.set(hw * 0.48 + 0.088 * S, 0, 0);
    rotorPivot.add(wingNut);
    wingGeo.dispose();

    // 8. Articulated Protective Wheel Hood (hasWheelHood)
    if (L.hasWheelHood) {
        const hingeBracket = makeMesh('bal_hood_hinge_bracket', makeRoundedBox(0.14 * S, 0.14 * S, 0.11 * S, 0.018 * S, 2, 2.4), matDark);
        hingeBracket.position.set(L.hoodHingeX, L.hoodHingeY, L.hoodHingeZ + 0.025 * S);
        animGroup.add(hingeBracket);

        const hoodPivot = markNamedPart(mountPivotAtLocal('hood_pivot', animGroup, [L.hoodHingeX, L.hoodHingeY, L.hoodHingeZ], {
            role: 'safety_hood', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-72, 0] }
        }));
        const hoodOffset = makeOffsetGroup(hoodPivot, 'hood_offset', { rot: [-0.28, 0, 0] });

        const dx = L.wheelX - L.hoodHingeX;
        const dy = L.axleY - L.hoodHingeY;
        const dz = L.axleZ - L.hoodHingeZ;

        const arcPts = [];
        const arcSegs = 18;
        const a0 = 0.06 * Math.PI;
        const a1 = 1.10 * Math.PI;
        for (let i = 0; i <= arcSegs; i++) {
            const a = a0 + (a1 - a0) * (i / arcSegs);
            arcPts.push([Math.cos(a) * L.rHoodOut, Math.sin(a) * L.rHoodOut]);
        }
        for (let i = arcSegs; i >= 0; i--) {
            const a = a0 + (a1 - a0) * (i / arcSegs);
            arcPts.push([Math.cos(a) * L.rHoodIn, Math.sin(a) * L.rHoodIn]);
        }
        const hoodGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(arcPts, L.hoodW, 0.012 * S, { axis: 'x', bevelSegments: 1 }));
        const hoodShell = markNamedPart(makeMesh('bal_safety_hood', hoodGeo, matHood));
        hoodShell.position.set(dx, dy, dz);
        hoodOffset.add(hoodShell);
        hoodGeo.dispose();

        const armPts = [
            [0, 0, 0],
            [dx * 0.55, dy + L.rHoodIn * 0.10, dz * 0.25],
            [dx - L.hoodW * 0.44, dy + L.rHoodIn * 0.35, dz - L.rHoodIn * 0.82]
        ];
        const hoodArm = makeMesh('bal_hood_pivot_arm', makeTaperedTube(armPts, 0.026 * S, 12, 10), matSteel);
        hoodOffset.add(hoodArm);

        const hoodHandle = makeMesh('bal_hood_handle', makeRoundedBox(L.hoodW * 0.55, 0.026 * S, 0.042 * S, 0.008 * S, 1, 2.4), matAccent);
        hoodHandle.position.set(dx, dy + Math.sin(a0 + 0.08) * (L.rHoodOut + 0.018 * S), dz + Math.cos(a0 + 0.08) * (L.rHoodOut + 0.018 * S));
        hoodOffset.add(hoodHandle);
    }

    // 9. Diagnostic Monitor Tower vs Compact Integrated LED Pod (hasMonitorTower)
    if (L.hasMonitorTower) {
        const colX = L.cabX - 0.14 * S;
        const colZ = -0.15 * S;
        const colH = 0.46 * S;
        const colGeo = makeLatheProfile([[0, 0], [0.068 * S, 0], [0.068 * S, 0.03 * S], [0.038 * S, 0.045 * S], [0.038 * S, colH], [0, colH]], 14);
        const colMesh = markNamedPart(makeMesh('bal_monitor_column', colGeo, matDark));
        colMesh.position.set(colX, L.cabTopY + 0.015 * S, colZ);
        animGroup.add(colMesh);
        colGeo.dispose();

        const monBody = markNamedPart(makeMesh('bal_monitor_housing', bakeConvexEdgeHighlight(makeRoundedBox(0.46 * S, 0.34 * S, 0.11 * S, 0.024 * S, 2, sm)), matDark));
        monBody.position.set(colX + 0.04 * S, L.cabTopY + colH + 0.14 * S, colZ + 0.02 * S);
        monBody.rotation.x = -0.18;
        animGroup.add(monBody);

        mountSurfaceDecal('bal_monitor_screen', monBody, matScreen, [0.39 * S, 0.25 * S], {
            face: '+z', offsetUV: [0, 0.02 * S], surfaceOffset: 0.005 * S, parent: animGroup
        });

        const btnColors = ['#3FB950', '#FF3B6B', '#FF9E2C'];
        const btnGeo = makeRoundedBox(0.042 * S, 0.024 * S, 0.020 * S, 0.005 * S, 1, 2.4);
        for (let i = 0; i < btnColors.length; i++) {
            const btn = makeMesh(`bal_console_btn_${i + 1}`, btnGeo, i === 2 ? matAccent : matSteel);
            btn.position.set(colX - 0.06 * S + i * 0.095 * S, L.cabTopY + colH + 0.015 * S, colZ + 0.092 * S);
            btn.rotation.x = -0.18;
            animGroup.add(btn);
        }
        btnGeo.dispose();

        const beaconBase = makeMesh('bal_beacon_base', makeLatheProfile([[0, 0], [0.042 * S, 0], [0.042 * S, 0.028 * S], [0.030 * S, 0.042 * S], [0, 0.042 * S]], 10), matDark);
        beaconBase.position.set(colX + 0.18 * S, L.cabTopY + colH + 0.30 * S, colZ - 0.01 * S);
        const beaconDome = makeMesh('bal_status_beacon', new THREE.SphereGeometry(0.038 * S, 10, 8), matGlow, false);
        beaconDome.position.set(colX + 0.18 * S, L.cabTopY + colH + 0.345 * S, colZ - 0.01 * S);
        animGroup.add(beaconBase, beaconDome);
    } else {
        const compactPod = markNamedPart(makeMesh('bal_compact_console', bakeConvexEdgeHighlight(makeRoundedBox(0.46 * S, 0.16 * S, 0.18 * S, 0.022 * S, 2, sm)), matDark));
        compactPod.position.set(L.cabX, L.cabTopY + 0.095 * S, -0.14 * S);
        compactPod.rotation.x = -0.35;
        animGroup.add(compactPod);

        mountSurfaceDecal('bal_compact_screen', compactPod, matScreen, [0.36 * S, 0.11 * S], {
            face: '+z', offsetUV: [0, 0], surfaceOffset: 0.005 * S, parent: animGroup
        });

        const ledDot = makeMesh('bal_status_beacon', new THREE.SphereGeometry(0.028 * S, 10, 8), matGlow, false);
        ledDot.position.set(L.cabX + 0.18 * S, L.cabTopY + 0.185 * S, -0.18 * S);
        animGroup.add(ledDot);
    }

    // 10. Sockets & Colliders
    addSocket('port_a', animGroup, [L.cabX - 0.14 * S, L.cabBotY + 0.58 * S, -L.cabD * 0.5 - 0.135 * S], [0, Math.PI, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [L.cabX - L.cabW * 0.5 - 0.065 * S, L.cabBotY + 0.24 * S, -0.10 * S], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });

    addAutoCollider([baseSlab, cabinet, weightTray], { name: 'col_balancer_cabinet', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider(rotorPivot, { name: 'col_balancer_wheel', type: 'box', parentNode: animGroup, layer: 'mechanism' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}