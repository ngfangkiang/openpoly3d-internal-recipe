// Asset: sump_pump_unit | Pack: factory_pack | OpenPoly3D V1.0 Recipe
// Archetype: 16C_precision_machinery | Rig: rotary_mechanism | Pivot: bottom-center

export const meta = {
    id: 'sump_pump_unit',
    name: 'Industrial Sump Pump Unit',
    pack: 'factory_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.95, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'pipe_ports', 'status_beacon'],
    sceneTags: ['sump_pump', 'pump', 'drainage', 'factory', 'machinery', 'industrial', 'utility', 'plumbing'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'cast_iron_teal', options: ['cast_iron_teal', 'hazard_yellow', 'utility_steel'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        finCount: { type: 'number', group: 'proportion', default: 10, min: 6, max: 14, step: 2 },
        hasFloatSwitch: { type: 'boolean', group: 'structure', default: true },
        hasControlBox: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Standard Industrial Teal',
            values: { colorway: 'cast_iron_teal', accentColor: '', finCount: 10, hasFloatSwitch: true, hasControlBox: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Bare Sump Unit',
            values: { colorway: 'utility_steel', accentColor: '', finCount: 6, hasFloatSwitch: false, hasControlBox: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Heavy-Duty High-Head Rig',
            values: { colorway: 'hazard_yellow', accentColor: '', finCount: 14, hasFloatSwitch: true, hasControlBox: true, nightMode: false, scale: 1.2 }
        },
        night_or_state: {
            label: 'Night Active Pump Station',
            values: { colorway: 'cast_iron_teal', accentColor: '#00E5FF', finCount: 12, hasFloatSwitch: true, hasControlBox: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Float-Only Utility Pump',
            values: { colorway: 'hazard_yellow', accentColor: '#FF9E2C', finCount: 8, hasFloatSwitch: true, hasControlBox: false, nightMode: false, scale: 0.95 }
        }
    },
    relatedAssets: ['centrifugal_booster_pump', 'industrial_water_manifold', 'pressure_expansion_tank', 'floor_drain_grate_basin'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeGroup, mountPivotAtLocal, makeStrutBetween,
        makeRoundedBox, makeLatheProfile, makeTaperedTube, makeRecessedPanel,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['cast_iron_teal', 'hazard_yellow', 'utility_steel'], 'cast_iron_teal');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const finCount = clampInt(options.finCount, 6, 14, 10);
    const hasFloatSwitch = options.hasFloatSwitch !== undefined ? Boolean(options.hasFloatSwitch) : true;
    const hasControlBox = options.hasControlBox !== undefined ? Boolean(options.hasControlBox) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, finCount, hasFloatSwitch, hasControlBox, nightMode, scale: S });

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
        cast_iron_teal: { body: '#2B6E75', darkIron: '#363E47', brass: '#D4A24C', valve: '#C93B4B', base: '#252A32', floatCol: '#FF7A29', glow: '#00E5FF' },
        hazard_yellow: { body: '#D99B26', darkIron: '#2F353D', brass: '#B8C4D0', valve: '#C93B4B', base: '#22262E', floatCol: '#2F6FD6', glow: '#FF9E2C' },
        utility_steel: { body: '#586573', darkIron: '#323842', brass: '#D4A24C', valve: '#3B8C5A', base: '#242930', floatCol: '#FF7A29', glow: '#3FB950' }
    };
    const pal = PALETTES[colorway] || PALETTES.cast_iron_teal;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        finCount,
        hasFloatSwitch,
        hasControlBox,
        footH: 0.045 * S,
        baseW: 1.08 * S,
        baseH: 0.11 * S,
        baseD: 0.92 * S,
        baseTopY: 0.155 * S,
        rStrainer: 0.27 * S,
        strainerH: 0.21 * S,
        strainerTopY: 0.365 * S,
        rVolute: 0.34 * S,
        voluteH: 0.24 * S,
        voluteY: 0.485 * S,
        voluteTopY: 0.605 * S,
        rMotor: 0.245 * S,
        motorH: 0.56 * S,
        motorTopY: 1.165 * S,
        rRotor: 0.185 * S,
        rotorY: 1.215 * S,
        cowlTopY: 1.295 * S,
        rPipe: 0.072 * S,
        riserX: 0.45 * S,
        dischargeTopY: 1.26 * S,
        suctionPortX: 0.52 * S,
        valveY: 0.88 * S,
        rValve: 0.115 * S,
        floatX: -0.37 * S,
        floatZ: 0.29 * S,
        floatBaseY: 0.52 * S,
        rFloat: 0.088 * S,
        ctrlX: -0.44 * S,
        ctrlZ: -0.18 * S,
        ctrlY: 0.86 * S,
        ctrlW: 0.28 * S,
        ctrlH: 0.36 * S,
        ctrlD: 0.20 * S,
        rGaugeFace: 0.074 * S
    });

    const matBase = makeMat('mat_sump_base', 'stone_mineral', {
        color: pal.base, roughness: 0.88, metalness: 0.04, microKind: 'rubber'
    });
    const matBody = makeMat('mat_sump_body', 'primary_surface', {
        color: pal.body, roughness: 0.42, metalness: 0.46, hdrMetalness: 0.80, microKind: 'panel_lines'
    });
    const matDarkIron = makeMat('mat_sump_iron', 'secondary_trim', {
        color: pal.darkIron, roughness: 0.48, metalness: 0.44, hdrMetalness: 0.78, microKind: 'metal'
    });
    const matBrass = makeMat('mat_sump_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.90
    });
    const matRotor = makeMat('mat_sump_rotor', 'metal_hardware', {
        color: '#C8D2DC', roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, aoAxis: 'radial_y'
    });
    const matValveWheel = makeMat('mat_sump_valve_wheel', 'cloth_accent', {
        color: pal.valve, roughness: 0.34, metalness: 0.28, hdrMetalness: 0.52, aoAxis: 'radial_z'
    });
    const matFloat = makeMat('mat_sump_float', 'cloth_accent', {
        color: pal.floatCol, roughness: 0.36, metalness: 0.04
    });
    const matCable = makeMat('mat_sump_cable', 'secondary_trim', {
        color: '#20242B', roughness: 0.78, metalness: 0.04, microKind: 'rubber'
    });
    const matGlow = makeMat('mat_sump_beacon', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.6 : 0.32,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.32,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.6, nightUseAccent: true
    });

    const matGauge = makeCanvasDecal('mat_sump_gauge_dial', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#171C23';
        ctx2d.fillRect(0, 0, w, h);
        const cx = w * 0.5;
        const cy = h * 0.5;
        ctx2d.fillStyle = '#F3F6F9';
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.44, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.strokeStyle = '#2B323C';
        ctx2d.lineWidth = 8;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.42, 0, Math.PI * 2);
        ctx2d.stroke();
        for (let i = 0; i <= 8; i++) {
            const ang = (Math.PI * 0.75) + (i / 8) * (Math.PI * 1.5);
            const r0 = w * 0.31;
            const r1 = w * 0.39;
            ctx2d.strokeStyle = i >= 6 ? '#C93B4B' : '#252B33';
            ctx2d.lineWidth = i % 2 === 0 ? 7 : 4;
            ctx2d.beginPath();
            ctx2d.moveTo(cx + Math.cos(ang) * r0, cy + Math.sin(ang) * r0);
            ctx2d.lineTo(cx + Math.cos(ang) * r1, cy + Math.sin(ang) * r1);
            ctx2d.stroke();
        }
        ctx2d.fillStyle = '#20262E';
        ctx2d.font = 'bold 28px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('BAR', cx, cy + w * 0.24, w * 0.44);
        ctx2d.strokeStyle = '#C93B4B';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.moveTo(cx, cy);
        ctx2d.lineTo(cx + w * 0.25, cy - w * 0.16);
        ctx2d.stroke();
        ctx2d.fillStyle = '#2B323C';
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.06, 0, Math.PI * 2);
        ctx2d.fill();
    }, { width: 256, height: 256, clipCircle: true, dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.08, nightEmissive: glowHex, nightEmissiveIntensity: 0.85 });

    const matNameplate = makeCanvasDecal('mat_sump_nameplate', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#22272F';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#D4A24C';
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.fillStyle = '#F2F5F8';
        ctx2d.font = 'bold 42px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('SUMP-400', w * 0.5, h * 0.46, w * 0.82);
        ctx2d.fillStyle = '#D4A24C';
        ctx2d.font = 'bold 26px sans-serif';
        ctx2d.fillText('3.5 HP · 420 L/M', w * 0.5, h * 0.78, w * 0.82);
    }, { width: 512, height: 256, roughness: 0.32, metalness: 0.35 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.cast_iron_teal;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_sump_body) matByName.mat_sump_body.color.set(p.body);
        if (matByName.mat_sump_iron) matByName.mat_sump_iron.color.set(p.darkIron);
        if (matByName.mat_sump_brass) matByName.mat_sump_brass.color.set(p.brass);
        if (matByName.mat_sump_valve_wheel) matByName.mat_sump_valve_wheel.color.set(p.valve);
        if (matByName.mat_sump_float) matByName.mat_sump_float.color.set(p.floatCol);
        if (matByName.mat_sump_beacon) {
            matByName.mat_sump_beacon.color.set(g);
            setDayEmissive(matByName.mat_sump_beacon, g, 0.32);
            setNightEmissive(matByName.mat_sump_beacon, g, 1.6);
        }
        if (matByName.mat_sump_gauge_dial) {
            setNightEmissive(matByName.mat_sump_gauge_dial, g, 0.85);
        }
    });

    const smooth = roleProfile.smoothness || 2.5;

    // 1. Sump Plinth Base, Isolator Feet & Anchor Bolts
    const baseSlab = markNamedPart(makeMesh(
        'sump_plinth_base',
        bakeConvexEdgeHighlight(makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.028 * S, 2, smooth)),
        matBase
    ));
    baseSlab.position.set(0, L.footH + L.baseH * 0.5 - 0.008 * S, 0);
    animGroup.add(baseSlab);

    const footGeo = makeLatheProfile([
        [0, 0], [0.088 * S, 0], [0.092 * S, 0.018 * S], [0.072 * S, L.footH + 0.014 * S], [0, L.footH + 0.014 * S]
    ], 12);
    const boltGeo = makeRoundedBox(0.044 * S, 0.032 * S, 0.044 * S, 0.008 * S, 1, 2.5);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const fx = sx * (L.baseW * 0.40);
            const fz = sz * (L.baseD * 0.38);
            const foot = makeMesh(`sump_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matBase);
            foot.position.set(fx, 0, fz);
            const bolt = makeMesh(`sump_anchor_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matBrass);
            bolt.position.set(fx, L.baseTopY + 0.004 * S, fz);
            animGroup.add(foot, bolt);
        }
    }
    footGeo.dispose();
    boltGeo.dispose();

    // 2. Intake Strainer Basket & Radial Strainer Ribs
    const strainerCoreGeo = makeLatheProfile([
        [0, 0], [L.rStrainer * 1.06, 0], [L.rStrainer * 1.06, 0.035 * S],
        [L.rStrainer * 0.82, 0.045 * S], [L.rStrainer * 0.82, L.strainerH - 0.025 * S],
        [L.rStrainer * 1.04, L.strainerH - 0.015 * S], [L.rStrainer * 1.04, L.strainerH + 0.02 * S], [0, L.strainerH + 0.02 * S]
    ], 18);
    const strainerCore = markNamedPart(makeMesh('sump_intake_strainer', strainerCoreGeo, matDarkIron));
    strainerCore.position.set(0, L.baseTopY - 0.012 * S, 0);
    animGroup.add(strainerCore);
    strainerCoreGeo.dispose();

    const ribGeo = makeRoundedBox(0.034 * S, L.strainerH * 0.86, 0.048 * S, 0.008 * S, 1, 2.5);
    for (let i = 0; i < 8; i++) {
        const ang = (i / 8) * Math.PI * 2;
        const rib = makeMesh(`sump_strainer_rib_${i + 1}`, ribGeo, matBrass);
        rib.position.set(Math.sin(ang) * L.rStrainer * 0.91, L.baseTopY + L.strainerH * 0.48, Math.cos(ang) * L.rStrainer * 0.91);
        rib.rotation.y = ang;
        animGroup.add(rib);
    }
    ribGeo.dispose();

    // 3. Cast-Iron Volute Chamber & Flange Bolts
    const voluteGeo = makeLatheProfile([
        [0, 0], [L.rVolute * 0.90, 0], [L.rVolute * 1.04, 0.024 * S],
        [L.rVolute * 1.04, 0.055 * S], [L.rVolute * 0.96, 0.07 * S],
        [L.rVolute * 0.98, L.voluteH * 0.50], [L.rVolute * 0.94, L.voluteH - 0.05 * S],
        [L.rVolute * 1.02, L.voluteH - 0.035 * S], [L.rVolute * 1.02, L.voluteH + 0.015 * S], [0, L.voluteH + 0.015 * S]
    ], 22);
    const voluteBody = markNamedPart(makeMesh('sump_volute_chamber', bakeConvexEdgeHighlight(voluteGeo), matBody));
    voluteBody.position.set(0, L.strainerTopY - 0.012 * S, 0);
    animGroup.add(voluteBody);
    voluteGeo.dispose();

    const flangeBoltGeo = makeRoundedBox(0.028 * S, 0.042 * S, 0.028 * S, 0.006 * S, 1, 2.5);
    for (let i = 0; i < 6; i++) {
        const ang = (i / 6) * Math.PI * 2 + Math.PI / 6;
        const fb = makeMesh(`sump_volute_bolt_${i + 1}`, flangeBoltGeo, matBrass);
        fb.position.set(Math.sin(ang) * L.rVolute * 0.94, L.voluteTopY + 0.008 * S, Math.cos(ang) * L.rVolute * 0.94);
        animGroup.add(fb);
    }
    flangeBoltGeo.dispose();

    // 4. Suction Intake Port (-X -> port_a)
    const suctionGeo = makeLatheProfile([
        [0, 0], [L.rPipe * 1.08, 0], [L.rPipe * 1.08, 0.16 * S],
        [L.rPipe * 1.56, 0.16 * S], [L.rPipe * 1.56, 0.21 * S],
        [L.rPipe * 0.72, 0.21 * S], [L.rPipe * 0.72, 0.19 * S], [0, 0.19 * S]
    ], 16);
    const suctionPipe = markNamedPart(makeMesh('sump_suction_port', suctionGeo, matDarkIron));
    suctionPipe.rotation.z = Math.PI * 0.5;
    suctionPipe.position.set(-(L.suctionPortX - 0.21 * S), L.voluteY, 0);
    animGroup.add(suctionPipe);
    suctionGeo.dispose();

    // 5. Discharge Volute Elbow, Vertical Riser Pipe, Check-Valve & Gate Valve Wheel (+X -> port_b)
    const elbowPts = [
        [L.rVolute * 0.72, L.voluteY, 0],
        [L.riserX - 0.06 * S, L.voluteY, 0],
        [L.riserX, L.voluteY + 0.06 * S, 0],
        [L.riserX, L.dischargeTopY - 0.06 * S, 0]
    ];
    const riserTubeGeo = makeTaperedTube(elbowPts, L.rPipe, 18, 12, { capEnds: true });
    const riserPipe = markNamedPart(makeMesh('sump_discharge_riser', riserTubeGeo, matDarkIron));
    animGroup.add(riserPipe);
    riserTubeGeo.dispose();

    const checkValveGeo = makeLatheProfile([
        [0, 0], [L.rPipe * 1.52, 0], [L.rPipe * 1.52, 0.038 * S],
        [L.rPipe * 1.32, 0.048 * S], [L.rPipe * 1.32, 0.22 * S],
        [L.rPipe * 1.52, 0.23 * S], [L.rPipe * 1.52, 0.27 * S], [0, 0.27 * S]
    ], 16);
    const checkValve = markNamedPart(makeMesh('sump_check_valve', checkValveGeo, matBody));
    checkValve.position.set(L.riserX, L.valveY - 0.135 * S, 0);
    animGroup.add(checkValve);
    checkValveGeo.dispose();

    const topFlangeGeo = makeLatheProfile([
        [0, 0], [L.rPipe * 1.62, 0], [L.rPipe * 1.62, 0.045 * S],
        [L.rPipe * 0.74, 0.045 * S], [L.rPipe * 0.74, 0.025 * S], [0, 0.025 * S]
    ], 16);
    const topFlange = markNamedPart(makeMesh('sump_discharge_flange', topFlangeGeo, matBrass));
    topFlange.position.set(L.riserX, L.dischargeTopY - 0.045 * S, 0);
    animGroup.add(topFlange);
    topFlangeGeo.dispose();

    // Pipe brace strut connecting riser back to motor housing
    makeStrutBetween('sump_riser_brace', [L.rMotor * 0.85, L.valveY + 0.14 * S, 0], [L.riserX, L.valveY + 0.14 * S, 0], 0.028 * S, matDarkIron, { embed: 0.02 * S, parent: animGroup });

    // Valve stem + articulated Z-axis gate valve wheel (`gear_pivot`)
    const stemGeo = makeLatheProfile([
        [0, 0], [0.036 * S, 0], [0.036 * S, 0.06 * S], [0.024 * S, 0.06 * S], [0.024 * S, 0.15 * S], [0, 0.15 * S]
    ], 10);
    const valveStem = makeMesh('sump_valve_stem', stemGeo, matBrass);
    valveStem.rotation.x = Math.PI * 0.5;
    valveStem.position.set(L.riserX, L.valveY, L.rPipe * 1.12);
    animGroup.add(valveStem);
    stemGeo.dispose();

    const valvePivot = markNamedPart(mountPivotAtLocal('gear_pivot', animGroup, [L.riserX, L.valveY, L.rPipe * 1.12 + 0.14 * S], {
        role: 'valve_wheel', order: 'XYZ', axes: ['z'], limitsDeg: { z: [-360, 360] }
    }));
    const wheelRimGeo = new THREE.TorusGeometry(L.rValve, 0.018 * S, 8, 16);
    valvePivot.add(markNamedPart(makeMesh('sump_valve_wheel_rim', wheelRimGeo, matValveWheel)));
    wheelRimGeo.dispose();
    const wheelSpokeGeo = makeRoundedBox(L.rValve * 1.9, 0.018 * S, 0.018 * S, 0.005 * S, 1, 2.5);
    const sp1 = makeMesh('sump_valve_spoke_1', wheelSpokeGeo, matValveWheel);
    const sp2 = makeMesh('sump_valve_spoke_2', wheelSpokeGeo, matValveWheel);
    sp2.rotation.z = Math.PI * 0.5;
    valvePivot.add(sp1, sp2);
    wheelSpokeGeo.dispose();
    const wheelCapGeo = makeLatheProfile([[0, -0.022 * S], [0.032 * S, -0.022 * S], [0.032 * S, 0.022 * S], [0, 0.022 * S]], 10);
    wheelCapGeo.rotateX(Math.PI * 0.5);
    valvePivot.add(makeMesh('sump_valve_hub_cap', wheelCapGeo, matBrass));
    wheelCapGeo.dispose();

    // 6. Vertical Finned Electric Motor Housing
    const motorGeo = makeLatheProfile([
        [0, 0], [L.rMotor * 1.08, 0], [L.rMotor * 1.08, 0.05 * S],
        [L.rMotor, 0.07 * S], [L.rMotor, L.motorH - 0.07 * S],
        [L.rMotor * 1.06, L.motorH - 0.05 * S], [L.rMotor * 0.96, L.motorH], [0, L.motorH]
    ], 22);
    const motorHousing = markNamedPart(makeMesh('sump_motor_housing', bakeConvexEdgeHighlight(motorGeo), matBody));
    motorHousing.position.set(0, L.voluteTopY - 0.015 * S, 0);
    animGroup.add(motorHousing);
    motorGeo.dispose();

    const finGeo = makeRoundedBox(0.022 * S, L.motorH * 0.72, 0.052 * S, 0.006 * S, 1, 2.5);
    for (let i = 0; i < L.finCount; i++) {
        const ang = (i / L.finCount) * Math.PI * 2 + Math.PI / L.finCount;
        const fin = makeMesh(`sump_motor_fin_${i + 1}`, finGeo, matBody);
        fin.position.set(Math.sin(ang) * (L.rMotor + 0.012 * S), L.voluteTopY + L.motorH * 0.48, Math.cos(ang) * (L.rMotor + 0.012 * S));
        fin.rotation.y = ang;
        animGroup.add(fin);
    }
    finGeo.dispose();

    // Front Nameplate Boss & Decal (+Z)
    const plateBoss = markNamedPart(makeMesh('sump_nameplate_boss', makeRoundedBox(0.18 * S, 0.095 * S, 0.032 * S, 0.006 * S, 1, 2.5), matDarkIron));
    plateBoss.position.set(0, L.voluteTopY + L.motorH * 0.56, L.rMotor + 0.022 * S);
    animGroup.add(plateBoss);
    mountSurfaceDecal('sump_nameplate_decal', plateBoss, matNameplate, [0.16 * S, 0.08 * S], {
        face: '+z', surfaceOffset: 0.0045 * S, conformToSurface: 'auto', parent: animGroup
    });

    // 7. Top Cooling Fan Shroud & Articulated Impeller Rotor (`rotor_pivot`)
    const cowlRingGeo = new THREE.TorusGeometry(L.rMotor * 0.92, 0.024 * S, 8, 22);
    cowlRingGeo.rotateX(Math.PI * 0.5);
    const cowlRing = markNamedPart(makeMesh('sump_fan_cowl_ring', cowlRingGeo, matDarkIron));
    cowlRing.position.set(0, L.cowlTopY - 0.024 * S, 0);
    animGroup.add(cowlRing);
    cowlRingGeo.dispose();

    const cowlPostGeo = makeRoundedBox(0.028 * S, 0.14 * S, 0.028 * S, 0.006 * S, 1, 2.5);
    for (let i = 0; i < 4; i++) {
        const ang = (i / 4) * Math.PI * 2 + Math.PI * 0.25;
        const post = makeMesh(`sump_cowl_post_${i + 1}`, cowlPostGeo, matDarkIron);
        post.position.set(Math.sin(ang) * L.rMotor * 0.90, L.motorTopY + 0.048 * S, Math.cos(ang) * L.rMotor * 0.90);
        post.rotation.y = ang;
        animGroup.add(post);
    }
    cowlPostGeo.dispose();

    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, L.rotorY, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 42, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const rotorHubGeo = makeLatheProfile([
        [0, -0.065 * S], [0.056 * S, -0.065 * S], [0.056 * S, 0.032 * S], [0.036 * S, 0.052 * S], [0, 0.052 * S]
    ], 14);
    rotorPivot.add(markNamedPart(makeMesh('sump_rotor_hub', rotorHubGeo, matRotor)));
    rotorHubGeo.dispose();

    const bladeGeo = makeRoundedBox(0.054 * S, 0.016 * S, L.rRotor * 0.84, 0.004 * S, 1, 2.4);
    for (let i = 0; i < 6; i++) {
        const ang = (i / 6) * Math.PI * 2;
        const bladeHolder = makeGroup(`sump_blade_holder_${i + 1}`);
        bladeHolder.rotation.y = ang;
        const blade = makeMesh(`sump_rotor_blade_${i + 1}`, bladeGeo, matRotor);
        blade.position.set(0, 0, L.rRotor * 0.48);
        blade.rotation.z = 0.34;
        bladeHolder.add(blade);
        rotorPivot.add(bladeHolder);
    }
    bladeGeo.dispose();

    // Heavy Hoist Lifting Bail arching cleanly above rotor sweep
    const bailPts = [
        [-L.rMotor * 0.88, L.motorTopY - 0.02 * S, 0],
        [-L.rMotor * 0.84, L.cowlTopY + 0.14 * S, 0],
        [0, L.cowlTopY + 0.21 * S, 0],
        [L.rMotor * 0.84, L.cowlTopY + 0.14 * S, 0],
        [L.rMotor * 0.88, L.motorTopY - 0.02 * S, 0]
    ];
    const bailGeo = makeTaperedTube(bailPts, 0.024 * S, 16, 10, { capEnds: true });
    animGroup.add(markNamedPart(makeMesh('sump_lifting_bail', bailGeo, matBrass)));
    bailGeo.dispose();

    // 8. Rear Terminal Junction Box & Braided Power Cable (-Z back 3/4 detail)
    const termBox = markNamedPart(makeMesh(
        'sump_rear_terminal_box',
        makeRecessedPanel(0.19 * S, 0.20 * S, 0.11 * S, 0.022 * S, 0.018 * S, 0.008 * S, { upAxis: '-z' }),
        matDarkIron
    ));
    termBox.position.set(0, L.voluteTopY + L.motorH * 0.62, -(L.rMotor + 0.042 * S));
    animGroup.add(termBox);

    const glandGeo = makeLatheProfile([[0, 0], [0.032 * S, 0], [0.032 * S, 0.03 * S], [0.022 * S, 0.05 * S], [0, 0.05 * S]], 10);
    const cableGland = makeMesh('sump_cable_gland', glandGeo, matBrass);
    cableGland.rotation.x = Math.PI;
    cableGland.position.set(0, L.voluteTopY + L.motorH * 0.44, -(L.rMotor + 0.048 * S));
    animGroup.add(cableGland);
    glandGeo.dispose();

    const powerCordPts = [
        [0, L.voluteTopY + L.motorH * 0.41, -(L.rMotor + 0.048 * S)],
        [0.06 * S, L.voluteTopY + 0.14 * S, -(L.rMotor + 0.11 * S)],
        [0.14 * S, L.baseTopY + 0.14 * S, -(L.baseD * 0.36)],
        [0.18 * S, L.baseTopY + 0.012 * S, -(L.baseD * 0.40)]
    ];
    const cordGeo = makeTaperedTube(powerCordPts, 0.016 * S, 14, 8, { capEnds: true });
    animGroup.add(makeMesh('sump_power_cable', cordGeo, matCable));
    cordGeo.dispose();

    // 9. Optional Articulated Float Switch Assembly (Front-Left Quadrant)
    if (L.hasFloatSwitch) {
        const rodGeo = makeLatheProfile([[0, 0], [0.016 * S, 0], [0.016 * S, 0.72 * S], [0, 0.72 * S]], 10);
        const guideRod = markNamedPart(makeMesh('sump_float_guide_rod', rodGeo, matRotor));
        guideRod.position.set(L.floatX, L.baseTopY - 0.01 * S, L.floatZ);
        animGroup.add(guideRod);
        rodGeo.dispose();

        makeStrutBetween('sump_float_bracket', [-L.rMotor * 0.72, L.baseTopY + 0.68 * S, L.rMotor * 0.56], [L.floatX, L.baseTopY + 0.68 * S, L.floatZ], 0.02 * S, matDarkIron, { embed: 0.018 * S, parent: animGroup });

        const floatPivot = markNamedPart(mountPivotAtLocal('float_pivot', animGroup, [L.floatX, L.floatBaseY, L.floatZ], {
            role: 'float_switch', kind: 'prismatic_slide', order: 'XYZ', axes: ['y'],
            limitsMeters: { y: [-0.08 * S, 0.08 * S] },
            idleMotion: { spinRpm: 0, spinAxis: 'y', bobAmpMeters: 0.035 * S, bobHz: 0.85 }
        }));
        const buoyGeo = makeLatheProfile([
            [0, -0.095 * S], [0.052 * S, -0.085 * S], [L.rFloat, -0.042 * S],
            [L.rFloat * 1.04, 0], [L.rFloat, 0.042 * S], [0.052 * S, 0.085 * S], [0, 0.095 * S]
        ], 16);
        floatPivot.add(markNamedPart(makeMesh('sump_float_buoy', buoyGeo, matFloat)));
        buoyGeo.dispose();

        const stopRingGeo = new THREE.TorusGeometry(0.034 * S, 0.01 * S, 8, 12);
        stopRingGeo.rotateX(Math.PI * 0.5);
        const stopTop = makeMesh('sump_float_collar_top', stopRingGeo, matBrass);
        stopTop.position.set(0, 0.095 * S, 0);
        const stopBot = makeMesh('sump_float_collar_bot', stopRingGeo, matBrass);
        stopBot.position.set(0, -0.095 * S, 0);
        floatPivot.add(stopTop, stopBot);
        stopRingGeo.dispose();
    }

    // 10. Optional NEMA Control Box, Pressure Gauge & Status Beacon (or Compact Manifold Gauge/Beacon)
    let ctrlBoxRef = null;
    if (L.hasControlBox) {
        const postGeo = makeRoundedBox(0.068 * S, L.ctrlY - L.baseTopY + 0.04 * S, 0.068 * S, 0.012 * S, 1, 2.5);
        const stanchion = makeMesh('sump_ctrl_stanchion', postGeo, matDarkIron);
        stanchion.position.set(L.ctrlX, L.baseTopY + (L.ctrlY - L.baseTopY) * 0.5 - 0.01 * S, L.ctrlZ);
        animGroup.add(stanchion);
        postGeo.dispose();

        const ctrlBox = markNamedPart(makeMesh(
            'sump_control_cabinet',
            bakeConvexEdgeHighlight(makeRecessedPanel(L.ctrlW, L.ctrlH, L.ctrlD, 0.024 * S, 0.018 * S, 0.01 * S, { upAxis: '+z' })),
            matDarkIron
        ));
        ctrlBox.position.set(L.ctrlX, L.ctrlY, L.ctrlZ);
        animGroup.add(ctrlBox);
        ctrlBoxRef = ctrlBox;

        // Armored conduit from control box into rear terminal box
        const conduitPts = [
            [L.ctrlX + L.ctrlW * 0.42, L.ctrlY + 0.02 * S, L.ctrlZ - 0.02 * S],
            [L.ctrlX + L.ctrlW * 0.72, L.ctrlY + 0.06 * S, -(L.rMotor + 0.05 * S)],
            [-0.06 * S, L.voluteTopY + L.motorH * 0.62, -(L.rMotor + 0.045 * S)]
        ];
        const conduitGeo = makeTaperedTube(conduitPts, 0.018 * S, 12, 8, { capEnds: true });
        animGroup.add(makeMesh('sump_ctrl_conduit', conduitGeo, matBrass));
        conduitGeo.dispose();

        // Circular Pressure Gauge mounted cleanly on upper front of control box
        const gaugeDrumGeo = makeLatheProfile([
            [0, -0.028 * S], [L.rGaugeFace * 1.12, -0.028 * S],
            [L.rGaugeFace * 1.12, 0.026 * S], [L.rGaugeFace, 0.026 * S], [0, 0.026 * S]
        ], 18);
        gaugeDrumGeo.rotateX(Math.PI * 0.5);
        const gaugeDrum = markNamedPart(makeMesh('sump_pressure_gauge_body', gaugeDrumGeo, matBrass));
        gaugeDrum.position.set(L.ctrlX, L.ctrlY + 0.065 * S, L.ctrlZ + L.ctrlD * 0.5 + 0.008 * S);
        animGroup.add(gaugeDrum);
        gaugeDrumGeo.dispose();

        const dialDiam = L.rGaugeFace * 1.78;
        mountSurfaceDecal('sump_pressure_gauge_face', gaugeDrum, matGauge, [dialDiam, dialDiam], {
            face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S, conformToSurface: 'auto', parent: animGroup
        });

        // Pushbuttons below gauge
        const btnGeo = makeLatheProfile([[0, 0], [0.022 * S, 0], [0.022 * S, 0.024 * S], [0.018 * S, 0.028 * S], [0, 0.028 * S]], 10);
        btnGeo.rotateX(Math.PI * 0.5);
        const btnRun = makeMesh('sump_btn_run', btnGeo, matBrass);
        btnRun.position.set(L.ctrlX - 0.048 * S, L.ctrlY - 0.085 * S, L.ctrlZ + L.ctrlD * 0.5 - 0.008 * S);
        const btnStop = makeMesh('sump_btn_stop', btnGeo, matValveWheel);
        btnStop.position.set(L.ctrlX + 0.048 * S, L.ctrlY - 0.085 * S, L.ctrlZ + L.ctrlD * 0.5 - 0.008 * S);
        animGroup.add(btnRun, btnStop);
        btnGeo.dispose();

        // Status Beacon atop Control Box
        const beaconBaseGeo = makeLatheProfile([[0, 0], [0.056 * S, 0], [0.056 * S, 0.036 * S], [0.042 * S, 0.052 * S], [0, 0.052 * S]], 12);
        const beaconBase = makeMesh('sump_beacon_base', beaconBaseGeo, matDarkIron);
        beaconBase.position.set(L.ctrlX, L.ctrlY + L.ctrlH * 0.5 - 0.008 * S, L.ctrlZ);
        const beaconDomeGeo = makeLatheProfile([[0, 0], [0.044 * S, 0], [0.044 * S, 0.048 * S], [0.032 * S, 0.072 * S], [0, 0.082 * S]], 14);
        const beaconDome = markNamedPart(makeMesh('sump_status_beacon', beaconDomeGeo, matGlow, false));
        beaconDome.position.set(L.ctrlX, L.ctrlY + L.ctrlH * 0.5 + 0.036 * S, L.ctrlZ);
        animGroup.add(beaconBase, beaconDome);
        beaconBaseGeo.dispose();
        beaconDomeGeo.dispose();
    } else {
        // Compact Pressure Gauge & Status Beacon directly on Discharge Riser Manifold
        const gaugeDrumGeo = makeLatheProfile([
            [0, -0.026 * S], [L.rGaugeFace * 1.06, -0.026 * S],
            [L.rGaugeFace * 1.06, 0.024 * S], [L.rGaugeFace * 0.96, 0.024 * S], [0, 0.024 * S]
        ], 18);
        gaugeDrumGeo.rotateX(Math.PI * 0.5);
        const gaugeDrum = markNamedPart(makeMesh('sump_pressure_gauge_body', gaugeDrumGeo, matBrass));
        gaugeDrum.position.set(L.riserX, L.valveY + 0.21 * S, L.rPipe * 1.15);
        animGroup.add(gaugeDrum);
        gaugeDrumGeo.dispose();

        const dialDiam = L.rGaugeFace * 1.72;
        mountSurfaceDecal('sump_pressure_gauge_face', gaugeDrum, matGauge, [dialDiam, dialDiam], {
            face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S, conformToSurface: 'auto', parent: animGroup
        });

        const beaconDomeGeo = makeLatheProfile([[0, 0], [0.036 * S, 0], [0.036 * S, 0.038 * S], [0.024 * S, 0.058 * S], [0, 0.066 * S]], 12);
        const beaconDome = markNamedPart(makeMesh('sump_status_beacon', beaconDomeGeo, matGlow, false));
        beaconDome.position.set(0, L.voluteTopY + L.motorH * 0.78, -(L.rMotor + 0.042 * S));
        animGroup.add(beaconDome);
        beaconDomeGeo.dispose();
    }

    // Standard Pipe Port Sockets & Analytical Colliders
    addSocket('port_a', animGroup, [-L.suctionPortX, L.voluteY, 0], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [L.riserX, L.dischargeTopY, 0], [-Math.PI * 0.5, 0, 0], { accepts: ['pipe_port'] });

    addAutoCollider([baseSlab, strainerCore, voluteBody, motorHousing], {
        name: 'col_sump_main_body', type: 'box', parentNode: animGroup, layer: 'mechanism'
    });
    addAutoCollider([riserPipe, checkValve, topFlange], {
        name: 'col_sump_discharge_riser', type: 'capsule', parentNode: animGroup, layer: 'mechanism'
    });
    if (ctrlBoxRef) {
        addAutoCollider(ctrlBoxRef, {
            name: 'col_sump_control_box', type: 'box', parentNode: animGroup, layer: 'mechanism'
        });
    }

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