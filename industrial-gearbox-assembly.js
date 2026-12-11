// Asset: industrial_gearbox_assembly | Pack: factory_pack | OpenPoly3D V1.0 Recipe
// Dual-stage meshed spur gearbox assembly with counter-rotating rotary pivots, oil lubrication conduit, and telemetry instrumentation.
export const meta = {
    id: 'industrial_gearbox_assembly',
    name: 'Industrial Gearbox Assembly',
    pack: 'factory_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.15, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'pipe_ports', 'inspection_hatch'],
    sceneTags: ['gearbox', 'assembly', 'transmission', 'factory', 'machinery', 'industrial', 'gears'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'cast_iron_brass', options: ['cast_iron_brass', 'safety_ochre', 'cobalt_factory'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        teethCount: { type: 'number', group: 'proportion', default: 14, min: 10, max: 18, step: 2 },
        hasInspectionGuard: { type: 'boolean', group: 'structure', default: true },
        hasValveWheel: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Cast Iron & Brass Drive',
            values: { colorway: 'cast_iron_brass', accentColor: '', teethCount: 14, hasInspectionGuard: true, hasValveWheel: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Open 10T Unit',
            values: { colorway: 'safety_ochre', accentColor: '', teethCount: 10, hasInspectionGuard: false, hasValveWheel: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Heavy 18T Factory Drive',
            values: { colorway: 'cobalt_factory', accentColor: '', teethCount: 18, hasInspectionGuard: true, hasValveWheel: true, nightMode: false, scale: 1.2 }
        },
        night_or_state: {
            label: 'Night Telemetry Active',
            values: { colorway: 'cast_iron_brass', accentColor: '#00E5FF', teethCount: 14, hasInspectionGuard: true, hasValveWheel: false, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Ochre Exposed Train',
            values: { colorway: 'safety_ochre', accentColor: '#FF9E2C', teethCount: 12, hasInspectionGuard: false, hasValveWheel: true, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['industrial_hydraulic_press', 'conveyor_drive_motor', 'flanged_manifold_pipe', 'factory_control_console'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal,
        makeRoundedBox, makeCogPoints, makeBeveledExtrude, makeLatheProfile,
        makeTaperedTube, makeRecessedPanel,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['cast_iron_brass', 'safety_ochre', 'cobalt_factory'], 'cast_iron_brass');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const teethCount = clampInt(options.teethCount, 10, 18, 14);
    const hasInspectionGuard = options.hasInspectionGuard !== undefined ? Boolean(options.hasInspectionGuard) : true;
    const hasValveWheel = options.hasValveWheel !== undefined ? Boolean(options.hasValveWheel) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, teethCount, hasInspectionGuard, hasValveWheel, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        cast_iron_brass: { housing: '#3B434E', trim: '#2A3038', gear: '#D4A24C', steel: '#B8C4D0', base: '#252932', glow: '#FF9E2C' },
        safety_ochre: { housing: '#C98A2C', trim: '#343A44', gear: '#C2CCD6', steel: '#D8E0E8', base: '#23272F', glow: '#FF3B6B' },
        cobalt_factory: { housing: '#2F5685', trim: '#29323E', gear: '#D4A24C', steel: '#C0CCD8', base: '#22262E', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.cast_iron_brass;
    const glowHex = resolveHex(accentColor, pal.glow);

    const rMainGear = 0.34 * S;
    const rPinion = 0.20 * S;
    const meshDist = (rMainGear + rPinion) * 0.91;
    const meshAng = 0.38;
    const mainGearX = -0.15 * S;
    const axleY = 0.62 * S;
    const pinionX = mainGearX + Math.cos(meshAng) * meshDist;
    const pinionY = axleY + Math.sin(meshAng) * meshDist;
    const baseH = 0.16 * S;
    const sumpH = 0.42 * S;
    const flangeH = 0.065 * S;
    const upperH = 0.42 * S;
    const topDeckY = baseH + sumpH + flangeH + upperH;

    const L = strictLayout({
        S,
        teethCount,
        pinionTeeth: Math.max(8, Math.round(teethCount * 0.6)),
        baseW: 1.56 * S,
        baseH,
        baseD: 1.02 * S,
        sumpW: 1.18 * S,
        sumpH,
        sumpD: 0.68 * S,
        flangeW: 1.28 * S,
        flangeH,
        flangeD: 0.78 * S,
        upperW: 1.04 * S,
        upperH,
        upperD: 0.60 * S,
        housingZ: -0.08 * S,
        axleY,
        topDeckY,
        rMainGear,
        rPinion,
        mainGearX,
        pinionX,
        pinionY,
        gearZ: 0.36 * S,
        gearThick: 0.11 * S,
        portX: 0.74 * S,
        rGauge: 0.095 * S,
        valveX: -0.22 * S,
        valveY: topDeckY + 0.17 * S,
        valveZ: -0.06 * S
    });

    const smooth = roleProfile.smoothness || 2.45;
    const matBase = makeMat('mat_gb_base', 'stone_mineral', { color: pal.base, roughness: 0.88, metalness: 0.04 });
    const matHousing = makeMat('mat_gb_housing', 'primary_surface', {
        color: pal.housing, roughness: 0.42, metalness: 0.48, hdrMetalness: 0.82,
        microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
    });
    const matTrim = makeMat('mat_gb_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.88, microKind: 'metal'
    });
    const matGear = makeMat('mat_gb_gear', 'metal_hardware', {
        color: pal.gear, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_z'
    });
    const matSteel = makeMat('mat_gb_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, aoAxis: 'radial_z'
    });
    const matValve = makeMat('mat_gb_valve', 'metal_hardware', {
        color: pal.gear, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, aoAxis: 'radial_y'
    });
    const matBrassStatic = makeMat('mat_gb_brass_static', 'metal_hardware', {
        color: pal.gear, roughness: 0.25, metalness: 0.56, hdrMetalness: 0.90
    });
    const matGlass = makeMat('mat_gb_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.34, side: THREE.FrontSide, depthWrite: false
    });
    const matGlow = makeMat('mat_gb_beacon', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.30,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.30,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.cast_iron_brass;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_gb_housing) matByName.mat_gb_housing.color.set(p.housing);
        if (matByName.mat_gb_trim) matByName.mat_gb_trim.color.set(p.trim);
        if (matByName.mat_gb_gear) matByName.mat_gb_gear.color.set(p.gear);
        if (matByName.mat_gb_steel) matByName.mat_gb_steel.color.set(p.steel);
        if (matByName.mat_gb_valve) matByName.mat_gb_valve.color.set(p.gear);
        if (matByName.mat_gb_brass_static) matByName.mat_gb_brass_static.color.set(p.gear);
        if (matByName.mat_gb_base) matByName.mat_gb_base.color.set(p.base);
        if (matByName.mat_gb_beacon) {
            matByName.mat_gb_beacon.color.set(g);
            setDayEmissive(matByName.mat_gb_beacon, g, 0.30);
            setNightEmissive(matByName.mat_gb_beacon, g, 1.55);
        }
    });

    // Primary Massing: Concrete Plinth, Vibration Pads & Split Cast-Iron Crankcase
    const baseSlab = markNamedPart(makeMesh('gb_base_plinth', bakeConvexEdgeHighlight(makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.028 * S, 2, smooth)), matBase));
    baseSlab.position.set(0, L.baseH * 0.5, 0);
    animGroup.add(baseSlab);

    const footPadGeo = makeRoundedBox(0.22 * S, 0.045 * S, 0.22 * S, 0.012 * S, 1, 2.5);
    const boltGeo = makeLatheProfile([[0, 0], [0.036 * S, 0], [0.036 * S, 0.034 * S], [0.026 * S, 0.044 * S], [0, 0.044 * S]], 6);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const pad = makeMesh(`gb_foot_pad_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footPadGeo, matTrim);
            pad.position.set(sx * (L.baseW * 0.39), L.baseH + 0.012 * S, sz * (L.baseD * 0.36));
            const bolt = makeMesh(`gb_anchor_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matBrassStatic);
            bolt.position.set(sx * (L.baseW * 0.39), L.baseH + 0.030 * S, sz * (L.baseD * 0.36));
            animGroup.add(pad, bolt);
        }
    }
    footPadGeo.dispose();
    boltGeo.dispose();

    const sumpMesh = markNamedPart(makeMesh('gb_lower_sump', bakeConvexEdgeHighlight(makeRoundedBox(L.sumpW, L.sumpH, L.sumpD, 0.04 * S, 2, smooth)), matHousing));
    sumpMesh.position.set(0, L.baseH + L.sumpH * 0.5 - 0.01 * S, L.housingZ);
    animGroup.add(sumpMesh);

    const splitFlange = markNamedPart(makeMesh('gb_split_flange', bakeConvexEdgeHighlight(makeRoundedBox(L.flangeW, L.flangeH, L.flangeD, 0.016 * S, 2, 2.6)), matTrim));
    splitFlange.position.set(0, L.baseH + L.sumpH + L.flangeH * 0.5 - 0.015 * S, L.housingZ);
    animGroup.add(splitFlange);

    const upperHousing = markNamedPart(makeMesh('gb_upper_housing', bakeConvexEdgeHighlight(makeRoundedBox(L.upperW, L.upperH, L.upperD, 0.045 * S, 2, smooth, 0.92)), matHousing));
    upperHousing.position.set(0, L.baseH + L.sumpH + L.flangeH + L.upperH * 0.5 - 0.025 * S, L.housingZ);
    animGroup.add(upperHousing);

    const fBoltGeo = makeLatheProfile([[0, 0], [0.024 * S, 0], [0.024 * S, 0.028 * S], [0, 0.032 * S]], 6);
    for (const sx of [-0.56, 0, 0.56]) {
        for (const sz of [-1, 1]) {
            const fb = makeMesh(`gb_flange_bolt_${sx < 0 ? 'r' : sx > 0 ? 'l' : 'c'}_${sz > 0 ? 'f' : 'b'}`, fBoltGeo, matBrassStatic);
            fb.position.set(sx * S, L.baseH + L.sumpH + L.flangeH - 0.018 * S, L.housingZ + sz * (L.flangeD * 0.43));
            animGroup.add(fb);
        }
    }
    fBoltGeo.dispose();

    // Bearing Bosses & Input/Output Flanged Drive Ports
    const mainBossGeo = makeLatheProfile([
        [0, 0], [0.18 * S, 0], [0.18 * S, 0.06 * S], [0.145 * S, 0.08 * S],
        [0.145 * S, 0.19 * S], [0.095 * S, 0.20 * S], [0.095 * S, 0.25 * S], [0, 0.25 * S]
    ], 16);
    mainBossGeo.rotateX(Math.PI * 0.5);
    const mainBoss = markNamedPart(makeMesh('gb_bearing_boss_main', mainBossGeo, matTrim));
    mainBoss.position.set(L.mainGearX, L.axleY, L.housingZ + L.sumpD * 0.5 - 0.04 * S);
    animGroup.add(mainBoss);
    mainBossGeo.dispose();

    const pinionBossGeo = makeLatheProfile([
        [0, 0], [0.125 * S, 0], [0.125 * S, 0.05 * S], [0.095 * S, 0.07 * S],
        [0.095 * S, 0.20 * S], [0.068 * S, 0.21 * S], [0.068 * S, 0.27 * S], [0, 0.27 * S]
    ], 14);
    pinionBossGeo.rotateX(Math.PI * 0.5);
    const pinionBoss = markNamedPart(makeMesh('gb_bearing_boss_pinion', pinionBossGeo, matTrim));
    pinionBoss.position.set(L.pinionX, L.pinionY, L.housingZ + L.upperD * 0.5 - 0.04 * S);
    animGroup.add(pinionBoss);
    pinionBossGeo.dispose();

    const portFlangeGeo = makeLatheProfile([
        [0, 0], [0.165 * S, 0], [0.165 * S, 0.045 * S], [0.125 * S, 0.045 * S],
        [0.125 * S, 0.16 * S], [0.082 * S, 0.16 * S], [0.082 * S, 0.22 * S], [0, 0.22 * S]
    ], 16);
    for (const sgn of [-1, 1]) {
        const port = markNamedPart(makeMesh(`gb_shaft_flange_${sgn > 0 ? 'l' : 'r'}`, portFlangeGeo, matTrim));
        port.rotation.z = -sgn * Math.PI * 0.5;
        port.position.set(sgn * (L.sumpW * 0.5 - 0.03 * S), L.axleY, L.housingZ);
        animGroup.add(port);
    }
    portFlangeGeo.dispose();

    // Meshed Counter-Rotating Gear Train (Zeroed Pivots, Local [0,0,0] Meshes, radial_z AO)
    const gearPivot = markNamedPart(mountPivotAtLocal('gear_pivot', animGroup, [L.mainGearX, L.axleY, L.gearZ], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['z'],
        limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: 16, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const mainCogGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        makeCogPoints(L.teethCount, L.rMainGear, L.rMainGear * 0.80, 0.46),
        L.gearThick, 0.012 * S, { axis: 'z', bevelSegments: 1 }
    ));
    gearPivot.add(markNamedPart(makeMesh('gb_main_gear', mainCogGeo, matGear)));
    mainCogGeo.dispose();

    const mainHubGeo = makeLatheProfile([
        [0, -0.075 * S], [0.135 * S, -0.075 * S], [0.135 * S, 0.075 * S],
        [0.095 * S, 0.088 * S], [0, 0.088 * S]
    ], 16);
    mainHubGeo.rotateX(Math.PI * 0.5);
    gearPivot.add(makeMesh('gb_main_gear_hub', mainHubGeo, matTrim));
    mainHubGeo.dispose();

    const mainNutGeo = makeLatheProfile([[0, 0.075 * S], [0.062 * S, 0.075 * S], [0.062 * S, 0.112 * S], [0, 0.118 * S]], 6);
    mainNutGeo.rotateX(Math.PI * 0.5);
    gearPivot.add(makeMesh('gb_main_gear_nut', mainNutGeo, matSteel));
    mainNutGeo.dispose();

    const pinionPivot = markNamedPart(mountPivotAtLocal('pinion_gear_pivot', animGroup, [L.pinionX, L.pinionY, L.gearZ], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['z'],
        limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: -26, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const pinionCogGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        makeCogPoints(L.pinionTeeth, L.rPinion, L.rPinion * 0.76, 0.45),
        L.gearThick * 0.94, 0.010 * S, { axis: 'z', bevelSegments: 1 }
    ));
    pinionPivot.add(markNamedPart(makeMesh('gb_pinion_gear', pinionCogGeo, matSteel)));
    pinionCogGeo.dispose();

    const pinionHubGeo = makeLatheProfile([
        [0, -0.068 * S], [0.082 * S, -0.068 * S], [0.082 * S, 0.072 * S],
        [0.055 * S, 0.092 * S], [0, 0.092 * S]
    ], 12);
    pinionHubGeo.rotateX(Math.PI * 0.5);
    pinionPivot.add(makeMesh('gb_pinion_hub', pinionHubGeo, matTrim));
    pinionHubGeo.dispose();

    // Hero Asymmetry: Left Lubrication Pump & Brass Oil Feed Conduit vs Right Telemetry Box & Pressure Gauge
    const oilPump = makeMesh('gb_oil_pump_block_l', makeRoundedBox(0.18 * S, 0.22 * S, 0.24 * S, 0.02 * S, 2, 2.5), matTrim);
    oilPump.position.set(-L.sumpW * 0.5 - 0.07 * S, L.baseH + 0.14 * S, L.housingZ + 0.16 * S);
    animGroup.add(oilPump);

    const conduitGeo = makeTaperedTube([
        [-L.sumpW * 0.5 - 0.07 * S, L.baseH + 0.22 * S, L.housingZ + 0.16 * S],
        [-L.sumpW * 0.5 - 0.12 * S, L.baseH + 0.52 * S, L.housingZ + 0.18 * S],
        [-L.upperW * 0.5 - 0.08 * S, L.baseH + 0.78 * S, L.housingZ + 0.12 * S],
        [-L.upperW * 0.5 + 0.04 * S, L.baseH + 0.80 * S, L.housingZ + 0.04 * S]
    ], 0.026 * S, 16, 8);
    animGroup.add(makeMesh('gb_oil_conduit_l', conduitGeo, matBrassStatic));
    conduitGeo.dispose();

    const telemetryBox = markNamedPart(makeMesh('gb_telemetry_box_r', bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.28 * S, 0.24 * S, 0.022 * S, 2, 2.5)), matTrim));
    telemetryBox.position.set(L.upperW * 0.5 + 0.09 * S, L.baseH + L.sumpH + L.flangeH + 0.18 * S, L.housingZ + 0.02 * S);
    animGroup.add(telemetryBox);

    const beaconBaseGeo = makeLatheProfile([[0, 0], [0.068 * S, 0], [0.068 * S, 0.036 * S], [0.048 * S, 0.056 * S], [0, 0.056 * S]], 12);
    const beaconBase = makeMesh('gb_beacon_base', beaconBaseGeo, matTrim);
    beaconBase.position.set(L.upperW * 0.5 + 0.09 * S, L.baseH + L.sumpH + L.flangeH + 0.31 * S, L.housingZ + 0.02 * S);
    const beaconDomeGeo = makeLatheProfile([
        [0, 0], [0.050 * S, 0], [0.052 * S, 0.035 * S], [0.042 * S, 0.068 * S], [0.022 * S, 0.088 * S], [0, 0.094 * S]
    ], 12);
    const beaconDome = markNamedPart(makeMesh('gb_status_beacon', beaconDomeGeo, matGlow, false));
    beaconDome.position.set(L.upperW * 0.5 + 0.09 * S, L.baseH + L.sumpH + L.flangeH + 0.358 * S, L.housingZ + 0.02 * S);
    animGroup.add(beaconBase, beaconDome);
    beaconBaseGeo.dispose();
    beaconDomeGeo.dispose();

    // Circular Analog Pressure Gauge (clipCircle + shape: 'circle' <= 0.92 * flatCapDiameter)
    const gaugeHousingGeo = makeLatheProfile([
        [0, 0], [L.rGauge * 1.08, 0], [L.rGauge * 1.08, 0.075 * S], [L.rGauge * 0.98, 0.088 * S], [0, 0.088 * S]
    ], 20);
    gaugeHousingGeo.rotateX(Math.PI * 0.5);
    const gaugeHousing = markNamedPart(makeMesh('gb_gauge_housing', gaugeHousingGeo, matBrassStatic));
    gaugeHousing.position.set(L.upperW * 0.5 + 0.09 * S, L.baseH + L.sumpH + L.flangeH + 0.19 * S, L.housingZ + 0.115 * S);
    animGroup.add(gaugeHousing);
    gaugeHousingGeo.dispose();

    const matGaugeDecal = makeCanvasDecal('mat_gb_gauge_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#161B22';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
        ctx2d.stroke();
        for (let i = 0; i < 9; i++) {
            const ang = (-0.75 + i * 0.1875) * Math.PI - Math.PI * 0.5;
            ctx2d.strokeStyle = i >= 7 ? '#FF3B6B' : '#DCE4EC';
            ctx2d.lineWidth = i % 2 === 0 ? 7 : 4;
            ctx2d.beginPath();
            ctx2d.moveTo(w * 0.5 + Math.cos(ang) * w * 0.30, h * 0.5 + Math.sin(ang) * h * 0.30);
            ctx2d.lineTo(w * 0.5 + Math.cos(ang) * w * 0.39, h * 0.5 + Math.sin(ang) * h * 0.39);
            ctx2d.stroke();
        }
        ctx2d.fillStyle = '#B8C4D0';
        ctx2d.font = 'bold 26px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('BAR', w * 0.5, h * 0.78, w * 0.55);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.5);
        ctx2d.lineTo(w * 0.74, h * 0.28);
        ctx2d.stroke();
        ctx2d.fillStyle = '#D4A24C';
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.08, 0, Math.PI * 2);
        ctx2d.fill();
    }, {
        width: 256, height: 256, clipCircle: true,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.20
    });
    mountSurfaceDecal('gb_pressure_gauge_decal', gaugeHousing, matGaugeDecal, [L.rGauge * 1.70, L.rGauge * 1.70], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    // Spec & Hazard Nameplate on Unobstructed Lower-Right Sump Front Face
    const matSpecPlate = makeCanvasDecal('mat_gb_spec_plate', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1D222B';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = '#D4A24C';
        ctx2d.fillRect(0, 0, w, 24);
        ctx2d.fillRect(0, h - 24, w, 24);
        ctx2d.fillStyle = '#EEF5FB';
        ctx2d.font = 'bold 54px sans-serif';
        ctx2d.textAlign = 'left';
        ctx2d.fillText('GBX-400', 28, 92, w - 56);
        ctx2d.fillStyle = '#B8C4D0';
        ctx2d.font = 'bold 30px sans-serif';
        ctx2d.fillText('RATIO 1.67 : 1  MAX 1800 RPM', 28, 142, w - 56);
    }, { width: 512, height: 192, roughness: 0.35, metalness: 0.40 });
    mountSurfaceDecal('gb_spec_plate_decal', sumpMesh, matSpecPlate, [0.40 * S, 0.15 * S], {
        face: '+z', offsetUV: [0.33 * S, -0.04 * S], surfaceOffset: 0.0045 * S, parent: animGroup
    });

    // Back-3/4 & Top-Down Detail: Cooling Fins, Rear Service Hatch, Oil Sight Glass & Lifting Lugs
    const finGeo = makeRoundedBox(0.84 * S, 0.032 * S, 0.08 * S, 0.008 * S, 1, 2.5);
    for (let i = 0; i < 5; i++) {
        const fin = makeMesh(`gb_cooling_fin_${i + 1}`, finGeo, matTrim);
        fin.position.set(0, L.baseH + L.sumpH + L.flangeH + 0.05 * S + i * 0.075 * S, L.housingZ - L.upperD * 0.5 - 0.025 * S);
        animGroup.add(fin);
    }
    finGeo.dispose();

    const rearHatchGeo = makeRecessedPanel(0.46 * S, 0.26 * S, 0.045 * S, 0.045 * S, 0.022 * S, 0.008 * S, { upAxis: '-z' });
    const rearHatch = markNamedPart(makeMesh('gb_rear_service_hatch', rearHatchGeo, matTrim));
    rearHatch.position.set(-0.18 * S, L.baseH + L.sumpH * 0.5, L.housingZ - L.sumpD * 0.5 - 0.015 * S);
    animGroup.add(rearHatch);
    rearHatchGeo.dispose();

    const sightTubeGeo = makeLatheProfile([[0, 0], [0.028 * S, 0], [0.028 * S, 0.22 * S], [0, 0.22 * S]], 10);
    const sightTube = makeMesh('gb_oil_sight_tube', sightTubeGeo, matGlass, false);
    sightTube.position.set(0.32 * S, L.baseH + 0.10 * S, L.housingZ - L.sumpD * 0.5 - 0.038 * S);
    animGroup.add(sightTube);
    sightTubeGeo.dispose();

    const sightCapGeo = makeLatheProfile([[0, 0], [0.040 * S, 0], [0.040 * S, 0.034 * S], [0, 0.034 * S]], 8);
    for (const sy of [0.085, 0.315]) {
        const sc = makeMesh(`gb_sight_cap_${sy > 0.2 ? 'top' : 'bot'}`, sightCapGeo, matBrassStatic);
        sc.position.set(0.32 * S, L.baseH + sy * S, L.housingZ - L.sumpD * 0.5 - 0.038 * S);
        animGroup.add(sc);
    }
    sightCapGeo.dispose();

    const lugGeo = makeRoundedBox(0.08 * S, 0.095 * S, 0.055 * S, 0.018 * S, 1, 2.4);
    for (const sx of [-1, 1]) {
        const lug = makeMesh(`gb_lift_lug_${sx > 0 ? 'l' : 'r'}`, lugGeo, matTrim);
        lug.position.set(sx * 0.38 * S, L.topDeckY + 0.015 * S, L.housingZ);
        animGroup.add(lug);
    }
    lugGeo.dispose();

    const breatherGeo = makeLatheProfile([
        [0, 0], [0.052 * S, 0], [0.052 * S, 0.045 * S], [0.072 * S, 0.052 * S],
        [0.072 * S, 0.095 * S], [0.045 * S, 0.112 * S], [0, 0.112 * S]
    ], 12);
    const breather = makeMesh('gb_breather_cap', breatherGeo, matBrassStatic);
    breather.position.set(0.18 * S, L.topDeckY - 0.025 * S, L.housingZ + 0.06 * S);
    animGroup.add(breather);
    breatherGeo.dispose();

    // Structure Knob 1: Protective Tubular Gear Guard & Polycarbonate Inspection Shield
    if (hasInspectionGuard) {
        const guardRailGeo = makeTaperedTube([
            [-0.56 * S, L.baseH + 0.42 * S, L.housingZ + L.sumpD * 0.5 - 0.02 * S],
            [-0.56 * S, L.baseH + 0.42 * S, L.gearZ + 0.14 * S],
            [-0.52 * S, L.axleY + 0.38 * S, L.gearZ + 0.14 * S],
            [0.48 * S, L.pinionY + 0.25 * S, L.gearZ + 0.14 * S],
            [0.54 * S, L.baseH + 0.42 * S, L.gearZ + 0.14 * S],
            [0.54 * S, L.baseH + 0.42 * S, L.housingZ + L.sumpD * 0.5 - 0.02 * S]
        ], 0.020 * S, 24, 8);
        animGroup.add(markNamedPart(makeMesh('gb_safety_guard_rail', guardRailGeo, matTrim)));
        guardRailGeo.dispose();

        const guardShield = makeMesh('gb_inspection_shield', makeRoundedBox(0.54 * S, 0.36 * S, 0.018 * S, 0.008 * S, 1, 2.5), matGlass, false);
        guardShield.position.set(-0.08 * S, L.axleY + 0.04 * S, L.gearZ + 0.125 * S);
        animGroup.add(guardShield);

        const bracketGeo = makeRoundedBox(0.05 * S, 0.05 * S, 0.16 * S, 0.01 * S, 1, 2.5);
        for (const sx of [-0.56, 0.54]) {
            const br = makeMesh(`gb_guard_bracket_${sx > 0 ? 'l' : 'r'}`, bracketGeo, matBrassStatic);
            br.position.set(sx * S, L.baseH + 0.42 * S, L.housingZ + L.sumpD * 0.5 + 0.04 * S);
            animGroup.add(br);
        }
        bracketGeo.dispose();
    }

    // Structure Knob 2: Top Clutch / Oil-Pressure Valve Handwheel (rotor_pivot on Y axis)
    if (hasValveWheel) {
        const stemGeo = makeLatheProfile([[0, 0], [0.064 * S, 0], [0.064 * S, 0.05 * S], [0.036 * S, 0.06 * S], [0.036 * S, 0.20 * S], [0, 0.20 * S]], 12);
        const stem = makeMesh('gb_valve_stem', stemGeo, matTrim);
        stem.position.set(L.valveX, L.topDeckY - 0.03 * S, L.valveZ);
        animGroup.add(stem);
        stemGeo.dispose();

        const valvePivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [L.valveX, L.valveY, L.valveZ], {
            role: 'valve_wheel', order: 'XYZ', axes: ['y'], limitsDeg: { y: [-360, 360] }
        }));
        const rimGeo = new THREE.TorusGeometry(0.165 * S, 0.022 * S, 8, 18);
        rimGeo.rotateX(Math.PI * 0.5);
        valvePivot.add(markNamedPart(makeMesh('gb_valve_rim', rimGeo, matValve)));
        rimGeo.dispose();

        const spokeGeo = makeRoundedBox(0.31 * S, 0.022 * S, 0.024 * S, 0.006 * S, 1, 2.5);
        const sp1 = makeMesh('gb_valve_spoke_1', spokeGeo, matTrim);
        const sp2 = makeMesh('gb_valve_spoke_2', spokeGeo, matTrim);
        sp2.rotation.y = Math.PI * 0.5;
        valvePivot.add(sp1, sp2);
        spokeGeo.dispose();

        const capGeo = makeLatheProfile([[0, -0.02 * S], [0.046 * S, -0.02 * S], [0.046 * S, 0.028 * S], [0, 0.036 * S]], 10);
        valvePivot.add(makeMesh('gb_valve_cap', capGeo, matValve));
        capGeo.dispose();
    }

    // Standard Pipe/Shaft Ports & Analytical Colliders
    addSocket('port_a', animGroup, [-L.portX, L.axleY, L.housingZ], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [L.portX, L.axleY, L.housingZ], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addAutoCollider([baseSlab, sumpMesh, upperHousing], { name: 'col_gearbox_housing', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider([gearPivot, pinionPivot], { name: 'col_gearbox_train', type: 'box', parentNode: animGroup, layer: 'mechanism' });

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