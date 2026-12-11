// Asset: sump_pump_machine | Pack: factory_pack | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16C_precision_machinery | Rig: rotary_mechanism | Pivot: bottom-center
// Primary: Cast-iron strainer base, volute chamber, finned motor | Secondary: Discharge riser + check valve, float switch | Tertiary: Pressure gauge, conduit, bolts

export const meta = {
    id: 'sump_pump_machine',
    name: 'Sump Pump Machine',
    pack: 'factory_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.72, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'pipe_ports', 'float_switch'],
    sceneTags: ['sump_pump', 'pump', 'water', 'drainage', 'factory', 'machinery', 'industrial'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'industrial_teal', options: ['industrial_teal', 'hazard_yellow', 'cast_iron_red'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bladeCount: { type: 'number', group: 'proportion', default: 6, min: 4, max: 8, step: 1 },
        hasFloatSwitch: { type: 'boolean', group: 'structure', default: true },
        hasValveWheel: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Industrial Teal Pump', values: { colorway: 'industrial_teal', accentColor: '', bladeCount: 6, hasFloatSwitch: true, hasValveWheel: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Submersible Unit', values: { colorway: 'cast_iron_red', accentColor: '', bladeCount: 4, hasFloatSwitch: false, hasValveWheel: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Heavy Hazard Dewaterer', values: { colorway: 'hazard_yellow', accentColor: '', bladeCount: 8, hasFloatSwitch: true, hasValveWheel: true, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Night Active Pump', values: { colorway: 'industrial_teal', accentColor: '#00E5FF', bladeCount: 6, hasFloatSwitch: true, hasValveWheel: false, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Manual Valve Bypass Rig', values: { colorway: 'hazard_yellow', accentColor: '#FF9E2C', bladeCount: 7, hasFloatSwitch: false, hasValveWheel: true, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['industrial_centrifugal_blower', 'hydraulic_manifold_valve', 'submersible_sewage_basin', 'industrial_control_cabinet'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, lodSeg, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal,
        makeRoundedBox, makeLatheProfile, makeTaperedTube, makeRecessedPanel,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['industrial_teal', 'hazard_yellow', 'cast_iron_red'], 'industrial_teal');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bladeCount = clampInt(options.bladeCount, 4, 8, 6);
    const hasFloatSwitch = options.hasFloatSwitch !== undefined ? Boolean(options.hasFloatSwitch) : true;
    const hasValveWheel = options.hasValveWheel !== undefined ? Boolean(options.hasValveWheel) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, bladeCount, hasFloatSwitch, hasValveWheel, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: '16C_precision_machinery', rigClass: 'rotary_mechanism',
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        industrial_teal: { body: '#2B6E75', cast: '#3A414A', brass: '#D4A24C', rotor: '#B8C4D0', floatBall: '#FF7A2F', valve: '#C93B4B', glow: '#00E5FF' },
        hazard_yellow: { body: '#D99B26', cast: '#323842', brass: '#C8A45D', rotor: '#C4CDD6', floatBall: '#2F6FD6', valve: '#C93B4B', glow: '#FF9E2C' },
        cast_iron_red: { body: '#A8383B', cast: '#383D46', brass: '#D4A24C', rotor: '#B8C4D0', floatBall: '#F2C14E', valve: '#2B6E75', glow: '#FF3B6B' }
    };
    const pal = PALETTES[colorway] || PALETTES.industrial_teal;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        footH: 0.045 * S,
        baseH: 0.16 * S,
        rBase: 0.34 * S,
        rStrainer: 0.25 * S,
        voluteBotY: 0.19 * S,
        voluteH: 0.22 * S,
        rVolute: 0.31 * S,
        motorBotY: 0.40 * S,
        motorH: 0.46 * S,
        rMotor: 0.23 * S,
        capH: 0.11 * S,
        rotorY: 0.99 * S,
        rRotor: 0.175 * S,
        rGuard: 0.215 * S,
        pipeX: -0.39 * S,
        rPipe: 0.068 * S,
        riserTopY: 0.96 * S,
        valveY: 0.68 * S,
        valveZ: 0.11 * S,
        rValve: 0.115 * S,
        floatX: 0.39 * S,
        floatBotY: 0.22 * S,
        floatTopY: 0.80 * S,
        floatMidY: 0.48 * S,
        rFloat: 0.072 * S,
        rGauge: 0.072 * S,
        smoothness: roleProfile.smoothness || 2.4
    });

    const matBody = makeMat('mat_sump_body', 'primary_surface', {
        color: pal.body, roughness: 0.36, metalness: 0.24, hdrMetalness: 0.42, microKind: 'panel_lines'
    });
    const matCast = makeMat('mat_sump_cast', 'secondary_trim', {
        color: pal.cast, roughness: 0.44, metalness: 0.48, hdrMetalness: 0.82, microKind: 'metal'
    });
    const matBrass = makeMat('mat_sump_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matRotor = makeMat('mat_sump_rotor', 'metal_hardware', {
        color: pal.rotor, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_y'
    });
    const matValve = makeMat('mat_sump_valve', 'cloth_accent', {
        color: pal.valve, roughness: 0.28, metalness: 0.38, hdrMetalness: 0.65, aoAxis: 'radial_z'
    });
    const matFloat = makeMat('mat_sump_float', 'cloth_accent', {
        color: pal.floatBall, roughness: 0.32, metalness: 0.06
    });
    const matRubber = makeMat('mat_sump_rubber', 'stone_mineral', {
        color: '#252930', roughness: 0.88, metalness: 0.03, microKind: 'rubber'
    });
    const matGlow = makeMat('mat_sump_beacon', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.30,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.30,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.industrial_teal;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_sump_body) matByName.mat_sump_body.color.set(p.body);
        if (matByName.mat_sump_cast) matByName.mat_sump_cast.color.set(p.cast);
        if (matByName.mat_sump_brass) matByName.mat_sump_brass.color.set(p.brass);
        if (matByName.mat_sump_rotor) matByName.mat_sump_rotor.color.set(p.rotor);
        if (matByName.mat_sump_float) matByName.mat_sump_float.color.set(p.floatBall);
        if (matByName.mat_sump_valve) matByName.mat_sump_valve.color.set(p.valve);
        if (matByName.mat_sump_beacon) {
            matByName.mat_sump_beacon.color.set(g);
            setDayEmissive(matByName.mat_sump_beacon, g, 0.30);
            setNightEmissive(matByName.mat_sump_beacon, g, 1.65);
        }
    });

    const mainBodyNodes = [];
    const dischargeNodes = [];
    const floatNodes = [];

    // 1. Heavy Cast-Iron Strainer Base & Rubber Vibration Feet
    const footGeo = makeRoundedBox(0.11 * S, L.footH, 0.11 * S, 0.016 * S, 1, 2.5);
    for (let i = 0; i < 4; i++) {
        const ang = (i * Math.PI * 0.5) + Math.PI * 0.25;
        const foot = makeMesh(`sump_rubber_foot_${i + 1}`, footGeo, matRubber);
        foot.position.set(Math.cos(ang) * (L.rBase * 0.78), L.footH * 0.5, Math.sin(ang) * (L.rBase * 0.78));
        foot.rotation.y = -ang;
        animGroup.add(foot);
        mainBodyNodes.push(foot);
    }
    footGeo.dispose();

    const plinthGeo = makeLatheProfile([
        [0, L.footH * 0.6], [L.rBase * 0.96, L.footH * 0.6], [L.rBase, L.footH + 0.02 * S],
        [L.rBase, L.footH + 0.065 * S], [L.rBase * 0.88, L.footH + 0.08 * S], [0, L.footH + 0.08 * S]
    ], lodSeg(18, 12));
    const plinth = markNamedPart(makeMesh('sump_base_plinth', bakeConvexEdgeHighlight(plinthGeo), matCast));
    animGroup.add(plinth);
    mainBodyNodes.push(plinth);
    plinthGeo.dispose();

    const strainerCoreGeo = makeLatheProfile([
        [0, L.footH + 0.06 * S], [L.rStrainer * 0.72, L.footH + 0.06 * S],
        [L.rStrainer * 0.72, L.voluteBotY + 0.02 * S], [0, L.voluteBotY + 0.02 * S]
    ], lodSeg(14, 10));
    const strainerCore = makeMesh('sump_strainer_core', strainerCoreGeo, matRubber);
    animGroup.add(strainerCore);
    strainerCoreGeo.dispose();

    const ribGeo = makeRoundedBox(0.032 * S, L.voluteBotY - L.footH - 0.02 * S, 0.044 * S, 0.008 * S, 1, 2.5);
    for (let i = 0; i < 8; i++) {
        const ang = (i / 8) * Math.PI * 2;
        const rib = makeMesh(`sump_strainer_rib_${i + 1}`, ribGeo, matCast);
        rib.position.set(Math.cos(ang) * L.rStrainer, (L.footH + 0.06 * S + L.voluteBotY) * 0.5, Math.sin(ang) * L.rStrainer);
        rib.rotation.y = -ang;
        animGroup.add(rib);
    }
    ribGeo.dispose();

    // 2. Centrifugal Volute Pump Chamber & Bolted Flange Ring
    const voluteGeo = makeLatheProfile([
        [0, L.voluteBotY], [L.rVolute * 0.86, L.voluteBotY], [L.rVolute, L.voluteBotY + 0.04 * S],
        [L.rVolute, L.voluteBotY + L.voluteH - 0.045 * S], [L.rVolute * 1.07, L.voluteBotY + L.voluteH - 0.03 * S],
        [L.rVolute * 1.07, L.voluteBotY + L.voluteH + 0.015 * S], [L.rMotor * 1.04, L.voluteBotY + L.voluteH + 0.02 * S],
        [0, L.voluteBotY + L.voluteH + 0.02 * S]
    ], lodSeg(20, 12));
    const volute = markNamedPart(makeMesh('sump_volute_chamber', bakeConvexEdgeHighlight(voluteGeo), matCast));
    animGroup.add(volute);
    mainBodyNodes.push(volute);
    voluteGeo.dispose();

    const flangeBoltGeo = makeLatheProfile([
        [0, 0], [0.018 * S, 0], [0.018 * S, 0.026 * S], [0.013 * S, 0.032 * S], [0, 0.032 * S]
    ], 6);
    for (let i = 0; i < 6; i++) {
        const ang = (i / 6) * Math.PI * 2 + Math.PI / 6;
        const bolt = makeMesh(`sump_flange_bolt_${i + 1}`, flangeBoltGeo, matBrass);
        bolt.position.set(Math.cos(ang) * (L.rVolute * 0.96), L.voluteBotY + L.voluteH + 0.01 * S, Math.sin(ang) * (L.rVolute * 0.96));
        animGroup.add(bolt);
    }
    flangeBoltGeo.dispose();

    // Lower Volute Brass Drain Plug (+Z front-right accent)
    const drainPlugGeo = makeLatheProfile([
        [0, 0], [0.032 * S, 0], [0.032 * S, 0.035 * S], [0.022 * S, 0.045 * S], [0, 0.045 * S]
    ], 6);
    drainPlugGeo.rotateX(Math.PI * 0.5);
    const drainPlug = makeMesh('sump_drain_plug', drainPlugGeo, matBrass);
    drainPlug.position.set(0.11 * S, L.voluteBotY + 0.08 * S, L.rVolute - 0.015 * S);
    animGroup.add(drainPlug);
    drainPlugGeo.dispose();

    // Auxiliary Side Intake / Flush Port (+X side of volute -> port_a)
    const intakePortGeo = makeLatheProfile([
        [0, 0], [0.058 * S, 0], [0.058 * S, 0.11 * S], [0.088 * S, 0.11 * S],
        [0.088 * S, 0.145 * S], [0.046 * S, 0.145 * S], [0.046 * S, 0.125 * S], [0, 0.125 * S]
    ], lodSeg(14, 10));
    intakePortGeo.rotateZ(-Math.PI * 0.5);
    const intakePort = markNamedPart(makeMesh('sump_intake_port', intakePortGeo, matBrass));
    intakePort.position.set(L.rVolute - 0.03 * S, L.voluteBotY + 0.10 * S, 0);
    animGroup.add(intakePort);
    intakePortGeo.dispose();

    // 3. Vertical Finned Electric Motor Housing & Domed End-Bell Cap
    const motorGeo = makeLatheProfile([
        [0, L.motorBotY], [L.rMotor * 1.03, L.motorBotY], [L.rMotor, L.motorBotY + 0.03 * S],
        [L.rMotor, L.motorBotY + L.motorH - 0.02 * S], [L.rMotor * 1.05, L.motorBotY + L.motorH],
        [0, L.motorBotY + L.motorH]
    ], lodSeg(20, 12));
    const motorHousing = markNamedPart(makeMesh('sump_motor_housing', bakeConvexEdgeHighlight(motorGeo), matBody));
    animGroup.add(motorHousing);
    mainBodyNodes.push(motorHousing);
    motorGeo.dispose();

    const finRingGeo = makeLatheProfile([
        [L.rMotor - 0.01 * S, -0.014 * S], [L.rMotor + 0.036 * S, -0.010 * S],
        [L.rMotor + 0.036 * S, 0.010 * S], [L.rMotor - 0.01 * S, 0.014 * S]
    ], lodSeg(18, 12));
    for (let f = 0; f < 5; f++) {
        const fin = makeMesh(`sump_cooling_fin_${f + 1}`, finRingGeo, matBody);
        fin.position.set(0, L.motorBotY + 0.09 * S + f * 0.072 * S, 0);
        animGroup.add(fin);
    }
    finRingGeo.dispose();

    const capTopY = L.motorBotY + L.motorH + L.capH;
    const capGeo = makeLatheProfile([
        [0, L.motorBotY + L.motorH - 0.01 * S], [L.rMotor * 1.04, L.motorBotY + L.motorH - 0.01 * S],
        [L.rMotor * 0.98, L.motorBotY + L.motorH + 0.045 * S], [L.rMotor * 0.84, capTopY - 0.015 * S],
        [L.rMotor * 0.68, capTopY], [0, capTopY]
    ], lodSeg(18, 12));
    const motorCap = markNamedPart(makeMesh('sump_motor_cap', bakeConvexEdgeHighlight(capGeo), matCast));
    animGroup.add(motorCap);
    mainBodyNodes.push(motorCap);
    capGeo.dispose();

    // 4. Rotary Cooling Impeller / Fan (`rotor_pivot`) & Open Safety Shroud
    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, L.rotorY, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 42, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));

    const hubGeo = makeLatheProfile([
        [0, -0.035 * S], [0.056 * S, -0.035 * S], [0.056 * S, 0.028 * S],
        [0.036 * S, 0.044 * S], [0, 0.044 * S]
    ], 12);
    rotorPivot.add(markNamedPart(makeMesh('sump_rotor_hub', hubGeo, matRotor)));
    hubGeo.dispose();

    const bladeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rRotor - 0.032 * S, 0.048 * S, 0.018 * S, 0.005 * S, 1, 2.5));
    for (let b = 0; b < bladeCount; b++) {
        const ang = (b / bladeCount) * Math.PI * 2;
        const blade = makeMesh(`sump_impeller_blade_${b + 1}`, bladeGeo, matRotor);
        const rMid = (L.rRotor + 0.032 * S) * 0.5;
        blade.position.set(Math.cos(ang) * rMid, 0.002 * S, Math.sin(ang) * rMid);
        blade.rotation.set(0.32, -ang, 0);
        rotorPivot.add(blade);
    }
    bladeGeo.dispose();

    const guardRingGeo = new THREE.TorusGeometry(L.rGuard, 0.018 * S, 8, lodSeg(20, 14));
    guardRingGeo.rotateX(Math.PI * 0.5);
    const guardRing = markNamedPart(makeMesh('sump_fan_guard_ring', guardRingGeo, matCast));
    guardRing.position.set(0, L.rotorY + 0.025 * S, 0);
    animGroup.add(guardRing);
    mainBodyNodes.push(guardRing);
    guardRingGeo.dispose();

    for (let i = 0; i < 4; i++) {
        const ang = (i * Math.PI * 0.5) + Math.PI * 0.25;
        const strut = makeStrutBetween(
            `sump_guard_strut_${i + 1}`,
            [Math.cos(ang) * (L.rMotor * 0.88), capTopY - 0.03 * S, Math.sin(ang) * (L.rMotor * 0.88)],
            [Math.cos(ang) * L.rGuard, L.rotorY + 0.025 * S, Math.sin(ang) * L.rGuard],
            [0.014 * S, 0.012 * S], matCast, { embed: 0.015 * S, parent: animGroup }
        );
        mainBodyNodes.push(strut);
    }

    // Top Lifting Handle / Bail (clears rotor sweep cleanly)
    const handlePts = [
        [-L.rGuard, L.rotorY + 0.02 * S, 0],
        [-L.rGuard * 0.86, L.rotorY + 0.14 * S, 0],
        [0, L.rotorY + 0.175 * S, 0],
        [L.rGuard * 0.86, L.rotorY + 0.14 * S, 0],
        [L.rGuard, L.rotorY + 0.02 * S, 0]
    ];
    const carryHandle = markNamedPart(makeMesh('sump_carry_handle', makeTaperedTube(handlePts, 0.019 * S, lodSeg(16, 10), 8), matBrass));
    animGroup.add(carryHandle);
    mainBodyNodes.push(carryHandle);

    // 5. Front Waterproof Junction Box, Analog Pressure Gauge & Status Beacon (+Z)
    const jBoxW = 0.22 * S;
    const jBoxH = 0.24 * S;
    const jBoxD = 0.11 * S;
    const jBoxY = L.motorBotY + L.motorH * 0.54;
    const jBoxZ = L.rMotor + 0.028 * S;
    const jBox = markNamedPart(makeMesh(
        'sump_junction_box',
        bakeConvexEdgeHighlight(makeRecessedPanel(jBoxW, jBoxH, jBoxD, 0.024 * S, 0.022 * S, 0.012 * S, { upAxis: '+z' })),
        matCast
    ));
    jBox.position.set(0, jBoxY, jBoxZ);
    animGroup.add(jBox);
    mainBodyNodes.push(jBox);

    // Circular Pressure Gauge Drum + Conformal Circle Decal
    const gaugeDrumGeo = makeLatheProfile([
        [0, -0.026 * S], [L.rGauge, -0.026 * S], [L.rGauge, 0.026 * S], [0, 0.026 * S]
    ], lodSeg(16, 12));
    gaugeDrumGeo.rotateX(Math.PI * 0.5);
    const gaugeDrum = markNamedPart(makeMesh('sump_gauge_housing', gaugeDrumGeo, matBrass));
    gaugeDrum.position.set(0, jBoxY + 0.038 * S, jBoxZ + jBoxD * 0.5 + 0.008 * S);
    animGroup.add(gaugeDrum);
    gaugeDrumGeo.dispose();

    const matGaugeFace = makeCanvasDecal('mat_sump_gauge_face', (ctx2d, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        ctx2d.fillStyle = '#141922';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 8;
        ctx2d.beginPath(); ctx2d.arc(cx, cy, w * 0.42, 0, Math.PI * 2); ctx2d.stroke();
        for (let t = 0; t <= 8; t++) {
            const a = Math.PI * 0.75 + (t / 8) * Math.PI * 1.5;
            ctx2d.strokeStyle = t >= 6 ? '#FF5252' : '#B8C4D0';
            ctx2d.lineWidth = t % 2 === 0 ? 7 : 4;
            ctx2d.beginPath();
            ctx2d.moveTo(cx + Math.cos(a) * w * 0.28, cy + Math.sin(a) * h * 0.28);
            ctx2d.lineTo(cx + Math.cos(a) * w * 0.38, cy + Math.sin(a) * h * 0.38);
            ctx2d.stroke();
        }
        ctx2d.fillStyle = '#DCE4EC';
        ctx2d.font = 'bold 26px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('BAR', cx, cy + h * 0.24, w * 0.45);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 9;
        ctx2d.beginPath();
        ctx2d.moveTo(cx, cy);
        ctx2d.lineTo(cx + w * 0.24, cy - h * 0.16);
        ctx2d.stroke();
        ctx2d.fillStyle = '#D4A24C';
        ctx2d.beginPath(); ctx2d.arc(cx, cy, 14, 0, Math.PI * 2); ctx2d.fill();
    }, {
        width: 256, height: 256, clipCircle: true,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.20,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.15
    });
    mountSurfaceDecal('sump_gauge_decal', gaugeDrum, matGaugeFace, [L.rGauge * 1.76, L.rGauge * 1.76], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    // Front Status Nameplate Plaque + Decal
    const plaque = makeMesh('sump_nameplate_plaque', makeRoundedBox(0.15 * S, 0.056 * S, 0.016 * S, 0.004 * S, 1, 2.5), matCast);
    plaque.position.set(0, jBoxY - 0.068 * S, jBoxZ + jBoxD * 0.5 - 0.004 * S);
    animGroup.add(plaque);

    const matPlate = makeCanvasDecal('mat_sump_nameplate', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1E242D';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = '#E5A93B';
        ctx2d.fillRect(0, 0, w, 18);
        ctx2d.fillRect(0, h - 18, w, 18);
        ctx2d.fillStyle = '#F2F6FA';
        ctx2d.font = 'bold 42px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('SP-400', w * 0.5, h * 0.62, w * 0.84);
    }, { width: 256, height: 128, transparent: false });
    mountSurfaceDecal('sump_nameplate_decal', plaque, matPlate, [0.135 * S, 0.048 * S], {
        face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    // Status Beacon on top of Junction Box
    const beaconBase = makeMesh('sump_beacon_base', makeLatheProfile([[0, 0], [0.036 * S, 0], [0.036 * S, 0.025 * S], [0.028 * S, 0.036 * S], [0, 0.036 * S]], 10), matCast);
    beaconBase.position.set(0.055 * S, jBoxY + jBoxH * 0.5 - 0.006 * S, jBoxZ);
    const beacon = markNamedPart(makeMesh('sump_status_beacon', new THREE.SphereGeometry(0.032 * S, 10, 8), matGlow, false));
    beacon.position.set(0.055 * S, jBoxY + jBoxH * 0.5 + 0.042 * S, jBoxZ);
    animGroup.add(beaconBase, beacon);

    // 6. Back-3/4 Detail: Armored Power Conduit, Gland & Inspection Plate (-Z)
    const rearPlate = markNamedPart(makeMesh('sump_rear_inspection_plate', makeRoundedBox(0.18 * S, 0.22 * S, 0.045 * S, 0.012 * S, 1, 2.5), matCast));
    rearPlate.position.set(0, L.motorBotY + L.motorH * 0.52, -(L.rMotor + 0.012 * S));
    animGroup.add(rearPlate);

    const conduitPts = [
        [0, L.motorBotY + L.motorH * 0.72, -(L.rMotor + 0.02 * S)],
        [0.08 * S, L.motorBotY + L.motorH * 0.68, -(L.rMotor + 0.11 * S)],
        [0.14 * S, L.motorBotY + 0.14 * S, -(L.rMotor + 0.11 * S)],
        [0.12 * S, L.voluteBotY + 0.10 * S, -(L.rVolute - 0.01 * S)]
    ];
    const conduit = markNamedPart(makeMesh('sump_power_conduit', makeTaperedTube(conduitPts, 0.020 * S, lodSeg(14, 10), 8), matRubber));
    animGroup.add(conduit);

    const glandGeo = makeLatheProfile([[0, 0], [0.034 * S, 0], [0.034 * S, 0.038 * S], [0.025 * S, 0.052 * S], [0, 0.052 * S]], 8);
    glandGeo.rotateX(-Math.PI * 0.5);
    const gland = makeMesh('sump_conduit_gland', glandGeo, matBrass);
    gland.position.set(0, L.motorBotY + L.motorH * 0.72, -(L.rMotor + 0.018 * S));
    animGroup.add(gland);
    glandGeo.dispose();

    // 7. Discharge Riser Pipe, Check Valve & Flanged Outlet (-X side -> port_b)
    const elbowPts = [
        [-(L.rVolute - 0.04 * S), L.voluteBotY + 0.11 * S, 0],
        [L.pipeX + 0.03 * S, L.voluteBotY + 0.11 * S, 0],
        [L.pipeX, L.voluteBotY + 0.17 * S, 0],
        [L.pipeX, L.riserTopY - 0.06 * S, 0],
        [L.pipeX - 0.04 * S, L.riserTopY, 0],
        [L.pipeX - 0.14 * S, L.riserTopY, 0]
    ];
    const dischargePipe = markNamedPart(makeMesh('sump_discharge_riser', makeTaperedTube(elbowPts, L.rPipe, lodSeg(22, 14), lodSeg(12, 8)), matCast));
    animGroup.add(dischargePipe);
    dischargeNodes.push(dischargePipe);

    // Check Valve Body Collar on Vertical Riser
    const checkValveGeo = makeLatheProfile([
        [0, -0.095 * S], [L.rPipe * 1.48, -0.095 * S], [L.rPipe * 1.48, -0.065 * S],
        [L.rPipe * 1.32, -0.055 * S], [L.rPipe * 1.32, 0.055 * S],
        [L.rPipe * 1.48, 0.065 * S], [L.rPipe * 1.48, 0.095 * S], [0, 0.095 * S]
    ], lodSeg(14, 10));
    const checkValve = markNamedPart(makeMesh('sump_check_valve_body', checkValveGeo, matBrass));
    checkValve.position.set(L.pipeX, L.valveY, 0);
    animGroup.add(checkValve);
    dischargeNodes.push(checkValve);
    checkValveGeo.dispose();

    // Top Discharge Pipe Flange (faces -X for port_b)
    const disFlangeGeo = makeLatheProfile([
        [0, 0], [L.rPipe * 1.62, 0], [L.rPipe * 1.62, 0.036 * S],
        [L.rPipe * 1.15, 0.036 * S], [L.rPipe * 1.15, 0.065 * S], [0, 0.065 * S]
    ], lodSeg(14, 10));
    disFlangeGeo.rotateZ(Math.PI * 0.5);
    const disFlange = markNamedPart(makeMesh('sump_discharge_flange', disFlangeGeo, matBrass));
    disFlange.position.set(L.pipeX - 0.11 * S, L.riserTopY, 0);
    animGroup.add(disFlange);
    dischargeNodes.push(disFlange);
    disFlangeGeo.dispose();

    // Support Bracket tying Discharge Riser to Motor Housing
    const pipeClamp = makeStrutBetween(
        'sump_riser_brace',
        [-(L.rMotor - 0.02 * S), L.valveY, 0],
        [L.pipeX + 0.01 * S, L.valveY, 0],
        [0.026 * S, 0.026 * S], matCast, { embed: 0.015 * S, parent: animGroup }
    );
    dischargeNodes.push(pipeClamp);

    // 8. Optional Manual Shutoff Valve Wheel (`valve_pivot`, Z-axis)
    if (hasValveWheel) {
        const stem = makeStrutBetween(
            'sump_valve_stem',
            [L.pipeX, L.valveY, 0.04 * S],
            [L.pipeX, L.valveY, L.valveZ + 0.015 * S],
            [0.022 * S, 0.018 * S], matBrass, { embed: 0.01 * S, parent: animGroup }
        );
        dischargeNodes.push(stem);

        const valvePivot = markNamedPart(mountPivotAtLocal('valve_pivot', animGroup, [L.pipeX, L.valveY, L.valveZ + 0.018 * S], {
            role: 'valve_wheel', order: 'XYZ', axes: ['z'], limitsDeg: { z: [-360, 360] }
        }));
        const vRimGeo = new THREE.TorusGeometry(L.rValve, 0.018 * S, 8, lodSeg(16, 12));
        valvePivot.add(markNamedPart(makeMesh('sump_valve_rim', vRimGeo, matValve)));
        vRimGeo.dispose();
        const vSpokeGeo = makeRoundedBox(L.rValve * 1.92, 0.020 * S, 0.018 * S, 0.005 * S, 1, 2.5);
        const sp1 = makeMesh('sump_valve_spoke_1', vSpokeGeo, matValve);
        const sp2 = makeMesh('sump_valve_spoke_2', vSpokeGeo, matValve);
        sp2.rotation.z = Math.PI * 0.5;
        valvePivot.add(sp1, sp2);
        vSpokeGeo.dispose();
        const vNutGeo = makeLatheProfile([[0, -0.016 * S], [0.028 * S, -0.016 * S], [0.028 * S, 0.018 * S], [0, 0.018 * S]], 6);
        vNutGeo.rotateX(Math.PI * 0.5);
        valvePivot.add(makeMesh('sump_valve_nut', vNutGeo, matBrass));
        vNutGeo.dispose();
    }

    // 9. Optional Vertical Float Switch Assembly (`float_pivot`, prismatic Y-bobbing on +X)
    if (hasFloatSwitch) {
        const brkTop = makeStrutBetween(
            'sump_float_bracket_top',
            [L.rMotor - 0.02 * S, L.floatTopY, 0.04 * S],
            [L.floatX + 0.01 * S, L.floatTopY, 0.04 * S],
            [0.016 * S, 0.016 * S], matCast, { embed: 0.015 * S, parent: animGroup }
        );
        const brkBot = makeStrutBetween(
            'sump_float_bracket_bot',
            [L.rVolute - 0.02 * S, L.floatBotY, 0.04 * S],
            [L.floatX + 0.01 * S, L.floatBotY, 0.04 * S],
            [0.016 * S, 0.016 * S], matCast, { embed: 0.015 * S, parent: animGroup }
        );
        const guideRod = makeStrutBetween(
            'sump_float_guide_rod',
            [L.floatX, L.floatBotY - 0.01 * S, 0.04 * S],
            [L.floatX, L.floatTopY + 0.01 * S, 0.04 * S],
            [0.012 * S, 0.012 * S], matRotor, { embed: 0.01 * S, parent: animGroup }
        );
        floatNodes.push(brkTop, brkBot, guideRod);

        const floatPivot = markNamedPart(mountPivotAtLocal('float_pivot', animGroup, [L.floatX, L.floatMidY, 0.04 * S], {
            role: 'float_switch', kind: 'prismatic_slide', order: 'XYZ', axes: ['y'],
            limitsMeters: { y: [-0.10 * S, 0.10 * S] },
            idleMotion: { spinRpm: 0, spinAxis: 'y', bobAmpMeters: 0.045 * S, bobHz: 0.65 }
        }));

        const floatGeo = makeLatheProfile([
            [0, -L.rFloat * 1.15], [L.rFloat * 0.45, -L.rFloat * 1.05], [L.rFloat, -L.rFloat * 0.45],
            [L.rFloat, L.rFloat * 0.45], [L.rFloat * 0.45, L.rFloat * 1.05], [0, L.rFloat * 1.15]
        ], lodSeg(14, 10));
        const floatBall = markNamedPart(makeMesh('sump_float_ball', floatGeo, matFloat));
        floatPivot.add(floatBall);
        floatNodes.push(floatBall);
        floatGeo.dispose();

        const collarGeo = makeLatheProfile([
            [0, -L.rFloat * 1.32], [0.026 * S, -L.rFloat * 1.32],
            [0.026 * S, L.rFloat * 1.32], [0, L.rFloat * 1.32]
        ], 10);
        floatPivot.add(makeMesh('sump_float_collar', collarGeo, matBrass));
        collarGeo.dispose();
    }

    // 10. Sockets & Analytical Colliders
    addSocket('port_a', animGroup, [L.rVolute + 0.115 * S, L.voluteBotY + 0.10 * S, 0], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [L.pipeX - 0.175 * S, L.riserTopY, 0], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });

    addAutoCollider(mainBodyNodes, { name: 'col_sump_main', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider(dischargeNodes, { name: 'col_sump_discharge', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    if (hasFloatSwitch && floatNodes.length) {
        addAutoCollider(floatNodes, { name: 'col_sump_float', type: 'capsule', parentNode: animGroup, axis: 'y', layer: 'mechanism' });
    }

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}