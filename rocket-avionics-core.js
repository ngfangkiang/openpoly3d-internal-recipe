// Asset: rocket_avionics_core | Pack: space_pack | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16C_precision_machinery | RigClass: rotary_mechanism
// Dual-axis gimbaled inertial guidance core, cryocooler rotor, telemetry bus & flanged umbilical ports

export const meta = {
    id: 'rocket_avionics_core',
    name: 'Rocket Avionics Core',
    pack: 'space_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.72, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'pipe_ports', 'telemetry_core'],
    sceneTags: ['rocket', 'avionics', 'gyroscope', 'space', 'machinery', 'telemetry', 'scifi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'orbital_white', options: ['orbital_white', 'titanium_gold', 'deep_space_slate'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bladeCount: { type: 'number', group: 'proportion', default: 6, min: 4, max: 8, step: 2 },
        hasTelemetryMast: { type: 'boolean', group: 'structure', default: true },
        hasShieldCage: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Orbital Flight Core', values: { colorway: 'orbital_white', accentColor: '', bladeCount: 6, hasTelemetryMast: true, hasShieldCage: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Payload IMU', values: { colorway: 'deep_space_slate', accentColor: '', bladeCount: 4, hasTelemetryMast: false, hasShieldCage: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Heavy Deep-Space Core', values: { colorway: 'titanium_gold', accentColor: '', bladeCount: 8, hasTelemetryMast: true, hasShieldCage: true, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Night Orbital Telemetry', values: { colorway: 'deep_space_slate', accentColor: '#00E5FF', bladeCount: 6, hasTelemetryMast: true, hasShieldCage: false, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Armored Gold Bus', values: { colorway: 'titanium_gold', accentColor: '#FF9E2C', bladeCount: 8, hasTelemetryMast: false, hasShieldCage: true, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['orbital_thruster_bell', 'cryo_fuel_manifold', 'lunar_comms_relay', 'launch_gantry_arm'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['orbital_white', 'titanium_gold', 'deep_space_slate'], 'orbital_white');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bladeCount = clampInt(options.bladeCount, 4, 8, 6);
    const hasTelemetryMast = options.hasTelemetryMast !== undefined ? Boolean(options.hasTelemetryMast) : true;
    const hasShieldCage = options.hasShieldCage !== undefined ? Boolean(options.hasShieldCage) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, bladeCount, hasTelemetryMast, hasShieldCage, nightMode, scale: S });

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
        orbital_white: { chassis: '#E4E9F0', frame: '#363E4A', gold: '#D9A648', steel: '#B8C4D0', rubber: '#22262E', recorder: '#E0642C', glow: '#00E5FF' },
        titanium_gold: { chassis: '#4E5766', frame: '#2B313B', gold: '#E0B24C', steel: '#C5D0DC', rubber: '#1E2229', recorder: '#D6453A', glow: '#FF9E2C' },
        deep_space_slate: { chassis: '#2F3947', frame: '#1F252F', gold: '#C89B42', steel: '#9FB0C4', rubber: '#181C22', recorder: '#E2872C', glow: '#3B9EFF' }
    };
    const pal = PALETTES[colorway] || PALETTES.orbital_white;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        footH: 0.055 * S,
        baseW: 0.96 * S,
        baseH: 0.14 * S,
        baseD: 0.96 * S,
        deckTopY: 0.18 * S,
        busW: 0.80 * S,
        busH: 0.34 * S,
        busD: 0.78 * S,
        busCenterY: 0.34 * S,
        busTopY: 0.51 * S,
        coreY: 0.86 * S,
        rOuterRing: 0.275 * S,
        rInnerRing: 0.205 * S,
        rCore: 0.105 * S,
        bulkheadBotY: 1.21 * S,
        bulkheadH: 0.13 * S,
        topDeckY: 1.34 * S,
        stanchionOff: 0.345 * S,
        rRotor: 0.165 * S,
        rShroud: 0.215 * S,
        rGauge: 0.105 * S,
        portX: 0.555 * S,
        portY: 0.34 * S,
        smooth: roleProfile.smoothness || 2.45
    });

    const matRubber = makeMat('mat_av_rubber', 'stone_mineral', {
        color: pal.rubber, roughness: 0.88, metalness: 0.04, microKind: 'rubber'
    });
    const matChassis = makeMat('mat_av_chassis', 'primary_surface', {
        color: pal.chassis, roughness: 0.42, metalness: 0.24, hdrMetalness: 0.55, microKind: 'panel_lines'
    });
    const matFrame = makeMat('mat_av_frame', 'secondary_trim', {
        color: pal.frame, roughness: 0.44, metalness: 0.48, hdrMetalness: 0.82, microKind: 'carbon_weave'
    });
    const matGoldStatic = makeMat('mat_av_gold', 'metal_hardware', {
        color: pal.gold, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
    });
    const matSteelStatic = makeMat('mat_av_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matSpinY = makeMat('mat_av_spin_y', 'metal_hardware', {
        color: pal.steel, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_y'
    });
    const matSpinX = makeMat('mat_av_spin_x', 'metal_hardware', {
        color: pal.gold, roughness: 0.20, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_x'
    });
    const matRecorder = makeMat('mat_av_recorder', 'cloth_accent', {
        color: pal.recorder, roughness: 0.50, metalness: 0.10
    });
    const matGlass = makeMat('mat_av_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.15, transparent: true, opacity: 0.30, depthWrite: false
    });
    const matGlow = makeMat('mat_av_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.60 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.60, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.orbital_white;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_av_chassis) matByName.mat_av_chassis.color.set(p.chassis);
        if (matByName.mat_av_frame) matByName.mat_av_frame.color.set(p.frame);
        if (matByName.mat_av_gold) matByName.mat_av_gold.color.set(p.gold);
        if (matByName.mat_av_steel) matByName.mat_av_steel.color.set(p.steel);
        if (matByName.mat_av_spin_y) matByName.mat_av_spin_y.color.set(p.steel);
        if (matByName.mat_av_spin_x) matByName.mat_av_spin_x.color.set(p.gold);
        if (matByName.mat_av_rubber) matByName.mat_av_rubber.color.set(p.rubber);
        if (matByName.mat_av_recorder) matByName.mat_av_recorder.color.set(p.recorder);
        if (matByName.mat_av_glow) {
            matByName.mat_av_glow.color.set(g);
            setDayEmissive(matByName.mat_av_glow, g, 0.35);
            setNightEmissive(matByName.mat_av_glow, g, 1.60);
        }
        if (matByName.mat_av_telemetry_screen) {
            setDayEmissive(matByName.mat_av_telemetry_screen, g, 0.35);
            setNightEmissive(matByName.mat_av_telemetry_screen, g, 1.35);
        }
        if (matByName.mat_av_gyro_gauge) {
            setDayEmissive(matByName.mat_av_gyro_gauge, g, 0.20);
            setNightEmissive(matByName.mat_av_gyro_gauge, g, 1.15);
        }
    });

    // 1. Vibration-Isolated Deck Plinth & Corner Shock Mounts
    const footGeo = makeLatheProfile([
        [0, 0], [0.095 * S, 0], [0.105 * S, 0.025 * S], [0.085 * S, L.footH], [0, L.footH]
    ], 12);
    const boltGeo = makeRoundedBox(0.052 * S, 0.032 * S, 0.052 * S, 0.010 * S, 1, 2.5);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const foot = makeMesh(`av_shock_foot_${tag}`, footGeo, matRubber);
            foot.position.set(sx * 0.38 * S, 0, sz * 0.38 * S);
            animGroup.add(foot);

            const bolt = makeMesh(`av_deck_bolt_${tag}`, boltGeo, matGoldStatic);
            bolt.position.set(sx * 0.41 * S, L.deckTopY + 0.012 * S, sz * 0.41 * S);
            animGroup.add(bolt);
        }
    }
    footGeo.dispose();

    const baseDeck = markNamedPart(makeMesh(
        'av_base_plinth',
        bakeConvexEdgeHighlight(makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.045 * S, 2, L.smooth)),
        matFrame
    ));
    baseDeck.position.set(0, L.footH - 0.01 * S + L.baseH * 0.5, 0);
    animGroup.add(baseDeck);

    // 2. Lower Flight Computer & Power Distribution Bus
    const lowerBus = markNamedPart(makeMesh(
        'av_flight_bus',
        bakeConvexEdgeHighlight(makeRoundedBox(L.busW, L.busH, L.busD, 0.04 * S, 2, L.smooth)),
        matChassis
    ));
    lowerBus.position.set(0, L.busCenterY, 0);
    animGroup.add(lowerBus);

    // Front Recessed Telemetry Console + 512px Attitude Display
    const panelW = 0.50 * S;
    const panelH = 0.22 * S;
    const panelD = 0.075 * S;
    const frontConsole = markNamedPart(makeMesh(
        'av_front_telemetry_bay',
        bakeConvexEdgeHighlight(makeRecessedPanel(panelW, panelH, panelD, 0.032 * S, 0.032 * S, 0.008 * S, { upAxis: '+z' })),
        matFrame
    ));
    frontConsole.position.set(0, L.busCenterY + 0.01 * S, L.busD * 0.5 + 0.015 * S);
    animGroup.add(frontConsole);

    const screenBack = makeMesh(
        'av_telemetry_backing',
        makeRoundedBox(panelW - 0.072 * S, panelH - 0.072 * S, 0.016 * S, 0.004 * S, 1, 2.4),
        matFrame
    );
    screenBack.position.set(0, L.busCenterY + 0.01 * S, L.busD * 0.5 + 0.020 * S);
    animGroup.add(screenBack);

    const matScreen = makeCanvasDecal('mat_av_telemetry_screen', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#0B131E';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#1E3A54';
        ctx2d.lineWidth = 3;
        for (let gx = 48; gx < w; gx += 48) {
            ctx2d.beginPath(); ctx2d.moveTo(gx, 14); ctx2d.lineTo(gx, h - 14); ctx2d.stroke();
        }
        for (let gy = 48; gy < h; gy += 48) {
            ctx2d.beginPath(); ctx2d.moveTo(14, gy); ctx2d.lineTo(w - 14, gy); ctx2d.stroke();
        }
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 6;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.27, h * 0.52, h * 0.30, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.14, h * 0.52); ctx2d.lineTo(w * 0.40, h * 0.52);
        ctx2d.moveTo(w * 0.27, h * 0.26); ctx2d.lineTo(w * 0.27, h * 0.78);
        ctx2d.stroke();
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 34px monospace';
        ctx2d.fillText('IMU-LOCK', w * 0.48, h * 0.36, w * 0.46);
        ctx2d.fillStyle = '#9FE8FF';
        ctx2d.font = 'bold 24px monospace';
        ctx2d.fillText('PITCH +0.02', w * 0.48, h * 0.58, w * 0.46);
        ctx2d.fillText('YAW   -0.01', w * 0.48, h * 0.78, w * 0.46);
        ctx2d.fillStyle = '#3FB950';
        ctx2d.fillRect(w * 0.48, h * 0.84, w * 0.38, 12);
    }, {
        width: 512, height: 256, transparent: false,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.35
    });
    mountSurfaceDecal('av_telemetry_display', screenBack, matScreen, [panelW - 0.08 * S, panelH - 0.08 * S], {
        face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    // Status LED Indicators flanking front console
    const ledGeo = makeRoundedBox(0.036 * S, 0.036 * S, 0.024 * S, 0.008 * S, 1, 2.4);
    for (const sx of [-1, 1]) {
        const led = makeMesh(`av_status_led_${sx > 0 ? 'l' : 'r'}`, ledGeo, matGlow, false);
        led.position.set(sx * 0.31 * S, L.busCenterY + 0.05 * S, L.busD * 0.5 + 0.008 * S);
        animGroup.add(led);
    }
    ledGeo.dispose();

    // 3. Rear Heat-Exchanger Radiator Fins & Coolant Conduits (Back-3/4 Polish)
    const finGeo = makeRoundedBox(0.030 * S, 0.25 * S, 0.075 * S, 0.006 * S, 1, 2.5);
    for (let i = -2; i <= 2; i++) {
        const fin = makeMesh(`av_radiator_fin_${i + 3}`, finGeo, matFrame);
        fin.position.set(i * 0.115 * S, L.busCenterY, -(L.busD * 0.5 + 0.026 * S));
        animGroup.add(fin);
    }
    finGeo.dispose();

    const rearHeader = makeMesh('av_radiator_header', makeRoundedBox(0.58 * S, 0.048 * S, 0.068 * S, 0.012 * S, 1, 2.5), matSteelStatic);
    rearHeader.position.set(0, L.busCenterY + 0.125 * S, -(L.busD * 0.5 + 0.024 * S));
    animGroup.add(rearHeader);

    const hosePointsL = [
        [0.24 * S, L.busCenterY + 0.12 * S, -(L.busD * 0.5 + 0.02 * S)],
        [0.34 * S, L.busCenterY + 0.22 * S, -(L.busD * 0.5 + 0.07 * S)],
        [0.34 * S, L.bulkheadBotY + 0.04 * S, -0.34 * S]
    ];
    const hosePointsR = [
        [-0.24 * S, L.busCenterY + 0.12 * S, -(L.busD * 0.5 + 0.02 * S)],
        [-0.34 * S, L.busCenterY + 0.22 * S, -(L.busD * 0.5 + 0.07 * S)],
        [-0.34 * S, L.bulkheadBotY + 0.04 * S, -0.34 * S]
    ];
    animGroup.add(makeMesh('av_rear_conduit_l', makeTaperedTube(hosePointsL, 0.022 * S, 12, 8), matRubber));
    animGroup.add(makeMesh('av_rear_conduit_r', makeTaperedTube(hosePointsR, 0.022 * S, 12, 8), matRubber));

    // 4. Side Umbilical Flanged Ports (port_a / port_b) + Flight Recorder (+X) + Gyro Dial (-X)
    const flangeGeo = makeLatheProfile([
        [0, 0], [0.105 * S, 0], [0.105 * S, 0.032 * S], [0.078 * S, 0.032 * S],
        [0.078 * S, 0.145 * S], [0.115 * S, 0.145 * S], [0.115 * S, 0.175 * S], [0, 0.175 * S]
    ], 14);
    for (const sgn of [-1, 1]) {
        const port = markNamedPart(makeMesh(`av_umbilical_port_${sgn > 0 ? 'l' : 'r'}`, flangeGeo, matSteelStatic));
        port.rotation.z = -sgn * Math.PI * 0.5;
        port.position.set(sgn * (L.busW * 0.5 - 0.015 * S), L.portY, 0);
        animGroup.add(port);
    }
    flangeGeo.dispose();

    // Left (+X) Flight Data Recorder Cassette (Macro Asymmetry)
    const recorderBox = markNamedPart(makeMesh(
        'av_flight_recorder',
        bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.19 * S, 0.26 * S, 0.018 * S, 2, 2.4)),
        matRecorder
    ));
    recorderBox.position.set(L.busW * 0.5 + 0.038 * S, L.busCenterY + 0.04 * S, 0.20 * S);
    animGroup.add(recorderBox);

    const matRecDecal = makeCanvasDecal('mat_av_recorder_label', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1B1F26';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = '#F5C43D';
        ctx2d.fillRect(0, 0, w, 34);
        ctx2d.fillRect(0, h - 34, w, 34);
        ctx2d.fillStyle = '#FFFFFF';
        ctx2d.font = 'bold 42px sans-serif';
        ctx2d.fillText('FLIGHT DATA', 22, 108, w - 44);
        ctx2d.fillStyle = '#F5C43D';
        ctx2d.font = 'bold 32px monospace';
        ctx2d.fillText('REC-04 // IMU', 22, 166, w - 44);
    }, { width: 320, height: 220, transparent: false });
    mountSurfaceDecal('av_recorder_stencil', recorderBox, matRecDecal, [0.20 * S, 0.13 * S], {
        face: '+x', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    // Right (-X) Circular Gyro-Drift Analog Gauge
    const gaugeBody = makeMesh(
        'av_gyro_gauge_bezel',
        makeLatheProfile([
            [0, 0], [L.rGauge, 0], [L.rGauge, 0.036 * S], [L.rGauge * 0.90, 0.048 * S], [0, 0.048 * S]
        ], 16),
        matGoldStatic
    );
    gaugeBody.rotation.z = Math.PI * 0.5;
    gaugeBody.position.set(-(L.busW * 0.5 - 0.008 * S), L.busCenterY + 0.04 * S, 0.21 * S);
    animGroup.add(gaugeBody);

    const matGyroDial = makeCanvasDecal('mat_av_gyro_gauge', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#121822';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2); ctx2d.stroke();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 10;
        ctx2d.beginPath(); ctx2d.moveTo(w * 0.5, h * 0.5); ctx2d.lineTo(w * 0.74, h * 0.28); ctx2d.stroke();
        ctx2d.fillStyle = '#E0B24C';
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, 16, 0, Math.PI * 2); ctx2d.fill();
    }, {
        width: 256, height: 256, clipCircle: true,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.20,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.15
    });
    mountSurfaceDecal('av_gyro_dial_face', gaugeBody, matGyroDial, [L.rGauge * 1.62, L.rGauge * 1.62], {
        face: '-x', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    // 5. Structural Stanchions & Upper Docking Bulkhead
    const upperBulkhead = markNamedPart(makeMesh(
        'av_upper_bulkhead',
        bakeConvexEdgeHighlight(makeRoundedBox(0.84 * S, L.bulkheadH, 0.84 * S, 0.045 * S, 2, L.smooth)),
        matChassis
    ));
    upperBulkhead.position.set(0, L.bulkheadBotY + L.bulkheadH * 0.5, 0);
    animGroup.add(upperBulkhead);

    const collarGeo = makeLatheProfile([
        [0, 0], [0.052 * S, 0], [0.052 * S, 0.048 * S], [0.040 * S, 0.062 * S], [0, 0.062 * S]
    ], 10);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const px = sx * L.stanchionOff;
            const pz = sz * L.stanchionOff;
            makeStrutBetween(
                `av_stanchion_${tag}`,
                [px, L.busTopY - 0.02 * S, pz],
                [px, L.bulkheadBotY + 0.02 * S, pz],
                0.032 * S,
                matFrame,
                { embed: 0.02 * S, radialSeg: 10, parent: animGroup }
            );
            const colBot = makeMesh(`av_stanchion_collar_b_${tag}`, collarGeo, matGoldStatic);
            colBot.position.set(px, L.busTopY - 0.008 * S, pz);
            animGroup.add(colBot);
            const colTop = makeMesh(`av_stanchion_collar_t_${tag}`, collarGeo, matGoldStatic);
            colTop.rotation.x = Math.PI;
            colTop.position.set(px, L.bulkheadBotY + 0.008 * S, pz);
            animGroup.add(colTop);
        }
    }
    collarGeo.dispose();

    // Optional Outer Protective Roll-Bar Cage (hasShieldCage)
    if (hasShieldCage) {
        const railGeo = makeRoundedBox(0.026 * S, 0.036 * S, 0.68 * S, 0.008 * S, 1, 2.5);
        for (const sx of [-1, 1]) {
            for (const ry of [0.70 * S, 1.02 * S]) {
                const rail = makeMesh(`av_cage_rail_${sx > 0 ? 'l' : 'r'}_${ry > 0.85 * S ? 'u' : 'd'}`, railGeo, matSteelStatic);
                rail.position.set(sx * (L.stanchionOff + 0.032 * S), ry, 0);
                animGroup.add(rail);
            }
        }
        railGeo.dispose();

        const bumperGeo = makeRoundedBox(0.72 * S, 0.042 * S, 0.042 * S, 0.012 * S, 1, 2.5);
        for (const sz of [-1, 1]) {
            const bumper = makeMesh(`av_deck_bumper_${sz > 0 ? 'f' : 'b'}`, bumperGeo, matGoldStatic);
            bumper.position.set(0, L.deckTopY + 0.022 * S, sz * (L.baseD * 0.5 - 0.025 * S));
            animGroup.add(bumper);
        }
        bumperGeo.dispose();
    }

    // 6. Dual-Axis Concentric Gimbaled IMU Core (ring_outer_pivot -> ring_inner_pivot -> core_pivot)
    const spindleBot = makeMesh(
        'av_gimbal_spindle_bot',
        makeLatheProfile([
            [0, 0], [0.068 * S, 0], [0.068 * S, 0.032 * S], [0.034 * S, 0.045 * S], [0.034 * S, 0.115 * S], [0, 0.115 * S]
        ], 12),
        matGoldStatic
    );
    spindleBot.position.set(0, L.busTopY - 0.01 * S, 0);
    animGroup.add(spindleBot);

    const spindleTop = makeMesh(
        'av_gimbal_spindle_top',
        makeLatheProfile([
            [0, 0], [0.068 * S, 0], [0.068 * S, 0.032 * S], [0.034 * S, 0.045 * S], [0.034 * S, 0.115 * S], [0, 0.115 * S]
        ], 12),
        matGoldStatic
    );
    spindleTop.rotation.x = Math.PI;
    spindleTop.position.set(0, L.bulkheadBotY + 0.01 * S, 0);
    animGroup.add(spindleTop);

    const ringOuterPivot = markNamedPart(mountPivotAtLocal('ring_outer_pivot', animGroup, [0, L.coreY, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));

    const outerRingGeo = new THREE.TorusGeometry(L.rOuterRing, 0.024 * S, 10, 28);
    ringOuterPivot.add(markNamedPart(makeMesh('av_gimbal_outer_ring', outerRingGeo, matSpinY)));
    outerRingGeo.dispose();

    const trunnionGeo = makeLatheProfile([[0, 0], [0.022 * S, 0], [0.022 * S, 0.095 * S], [0, 0.095 * S]], 10);
    for (const sgn of [-1, 1]) {
        const pinX = makeMesh(`av_outer_trunnion_${sgn > 0 ? 'l' : 'r'}`, trunnionGeo, matSpinY);
        pinX.rotation.z = sgn * Math.PI * 0.5;
        pinX.position.set(sgn * L.rOuterRing, 0, 0);
        ringOuterPivot.add(pinX);
    }

    const ringInnerPivot = markNamedPart(mountPivotAtLocal('ring_inner_pivot', ringOuterPivot, [0, 0, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [-360, 360] },
        idleMotion: { spinRpm: 24, spinAxis: 'x', bobAmpMeters: 0, bobHz: 0 }
    }));

    const innerRingGeo = new THREE.TorusGeometry(L.rInnerRing, 0.020 * S, 10, 24);
    innerRingGeo.rotateY(Math.PI * 0.5);
    ringInnerPivot.add(markNamedPart(makeMesh('av_gimbal_inner_ring', innerRingGeo, matSpinX)));
    innerRingGeo.dispose();

    for (const sgn of [-1, 1]) {
        const pinZ = makeMesh(`av_inner_trunnion_${sgn > 0 ? 'f' : 'b'}`, trunnionGeo, matSpinX);
        pinZ.rotation.x = -sgn * Math.PI * 0.5;
        pinZ.position.set(0, 0, sgn * L.rInnerRing);
        ringInnerPivot.add(pinZ);
    }
    trunnionGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', ringInnerPivot, [0, 0, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['z'],
        limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: 36, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));

    const coreSphereGeo = new THREE.SphereGeometry(L.rCore, 16, 12);
    corePivot.add(markNamedPart(makeMesh('av_quantum_imu_core', coreSphereGeo, matGlow, false)));
    coreSphereGeo.dispose();

    const coreBandGeo = new THREE.TorusGeometry(L.rCore * 1.06, 0.014 * S, 8, 20);
    corePivot.add(makeMesh('av_core_equator_band', coreBandGeo, matGoldStatic));
    coreBandGeo.dispose();

    const coreGlassGeo = new THREE.SphereGeometry(L.rCore * 1.24, 16, 12);
    corePivot.add(makeMesh('av_core_containment_glass', coreGlassGeo, matGlass, false));
    coreGlassGeo.dispose();

    // 7. Top Axial Cryocooler Shroud & Spinning Impeller (rotor_pivot)
    const shroudGeo = new THREE.TorusGeometry(L.rShroud, 0.026 * S, 10, 24);
    shroudGeo.rotateX(Math.PI * 0.5);
    const shroud = markNamedPart(makeMesh('av_cryo_shroud', shroudGeo, matFrame));
    shroud.position.set(0, L.topDeckY + 0.022 * S, 0);
    animGroup.add(shroud);
    shroudGeo.dispose();

    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, L.topDeckY + 0.026 * S, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 32, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));

    const hubGeo = makeLatheProfile([[0, -0.02 * S], [0.056 * S, -0.02 * S], [0.048 * S, 0.036 * S], [0, 0.042 * S]], 12);
    rotorPivot.add(makeMesh('av_cryo_hub', hubGeo, matSpinY));
    hubGeo.dispose();

    const bladeGeo = makeRoundedBox(0.034 * S, 0.012 * S, L.rRotor - 0.035 * S, 0.004 * S, 1, 2.5);
    for (let b = 0; b < bladeCount; b++) {
        const ang = (b / bladeCount) * Math.PI * 2;
        const blade = makeMesh(`av_cryo_blade_${b + 1}`, bladeGeo, matSpinY);
        const rMid = 0.045 * S + (L.rRotor - 0.035 * S) * 0.5;
        blade.position.set(Math.sin(ang) * rMid, 0.012 * S, Math.cos(ang) * rMid);
        blade.rotation.set(0, ang, 0.34);
        rotorPivot.add(blade);
    }
    bladeGeo.dispose();

    // Top Status Transponder Beacon (Front-Left Corner, Clear of Shroud)
    const beaconBase = makeMesh(
        'av_beacon_pedestal',
        makeLatheProfile([[0, 0], [0.062 * S, 0], [0.056 * S, 0.035 * S], [0.044 * S, 0.055 * S], [0, 0.055 * S]], 12),
        matFrame
    );
    beaconBase.position.set(0.29 * S, L.topDeckY - 0.008 * S, 0.28 * S);
    const beaconDomeGeo = new THREE.SphereGeometry(0.046 * S, 12, 10);
    const beaconDome = makeMesh('av_transponder_beacon', beaconDomeGeo, matGlow, false);
    beaconDome.position.set(0.29 * S, L.topDeckY + 0.052 * S, 0.28 * S);
    beaconDomeGeo.dispose();
    animGroup.add(beaconBase, beaconDome);

    // Top Corner Fastener Bolts
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const topBolt = makeMesh(`av_top_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matGoldStatic);
            topBolt.position.set(sx * 0.35 * S, L.topDeckY + 0.010 * S, sz * 0.35 * S);
            animGroup.add(topBolt);
        }
    }
    boltGeo.dispose();

    // 8. Optional Asymmetric Star-Tracker & S-Band Telemetry Mast (Strictly Outside Rotor Sweep)
    if (hasTelemetryMast) {
        const mx = -0.31 * S;
        const mz = -0.29 * S;
        const mastBase = makeMesh(
            'av_mast_socket',
            makeLatheProfile([[0, 0], [0.068 * S, 0], [0.056 * S, 0.05 * S], [0, 0.05 * S]], 12),
            matFrame
        );
        mastBase.position.set(mx, L.topDeckY - 0.008 * S, mz);
        animGroup.add(mastBase);

        makeStrutBetween(
            'av_telemetry_mast',
            [mx, L.topDeckY + 0.02 * S, mz],
            [mx, L.topDeckY + 0.34 * S, mz],
            [0.024 * S, 0.016 * S],
            matSteelStatic,
            { embed: 0.018 * S, radialSeg: 10, parent: animGroup }
        );

        const dishGeo = makeLatheProfile([
            [0, 0], [0.04 * S, 0.006 * S], [0.105 * S, 0.036 * S],
            [0.115 * S, 0.046 * S], [0.095 * S, 0.046 * S], [0.032 * S, 0.018 * S], [0, 0.014 * S]
        ], 16);
        const dish = markNamedPart(makeMesh('av_sband_dish', dishGeo, matGoldStatic));
        dish.position.set(mx, L.topDeckY + 0.34 * S, mz + 0.02 * S);
        dish.rotation.set(0.95, -0.35, 0);
        animGroup.add(dish);
        dishGeo.dispose();

        const feedGeo = makeLatheProfile([[0, 0], [0.014 * S, 0], [0.018 * S, 0.06 * S], [0, 0.06 * S]], 8);
        const feed = makeMesh('av_dish_feedhorn', feedGeo, matGlow, false);
        feed.position.set(mx - 0.015 * S, L.topDeckY + 0.37 * S, mz + 0.055 * S);
        feed.rotation.set(0.95, -0.35, 0);
        animGroup.add(feed);
        feedGeo.dispose();
    }

    // 9. Standard Sockets & Analytical Colliders
    addSocket('port_a', animGroup, [-L.portX, L.portY, 0], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [L.portX, L.portY, 0], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('top_mount', animGroup, [0, L.topDeckY + 0.075 * S, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addAutoCollider([baseDeck, lowerBus], { name: 'col_avionics_bus', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider([upperBulkhead, shroud], { name: 'col_avionics_upper', type: 'box', parentNode: animGroup, layer: 'mechanism' });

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