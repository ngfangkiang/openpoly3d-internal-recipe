// Asset: tee_pipe_joint | Pack: factory_pack | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16C_precision_machinery | Rig: rotary_mechanism | Pivot: center (locked)
// Modular 3-way flanged industrial tee pipe joint (OD 0.25m) with rotary top valve, pressure gauge & support saddle

export const meta = {
    id: 'tee_pipe_joint',
    name: 'Industrial Tee Pipe Joint',
    pack: 'factory_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.65, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['pipe_ports', 'rotary_machinery', 'pressure_valve'],
    sceneTags: ['pipe', 'tee_joint', 'plumbing', 'valve', 'factory', 'industrial', 'machinery'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'industrial_iron', options: ['industrial_iron', 'steam_brass', 'hazard_yellow', 'coolant_teal'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        flangeBolts: { type: 'number', group: 'proportion', default: 6, min: 4, max: 8, step: 2 },
        hasPressureGauge: { type: 'boolean', group: 'structure', default: true },
        hasSupportSaddle: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Industrial Cast Iron', values: { colorway: 'industrial_iron', accentColor: '', flangeBolts: 6, hasPressureGauge: true, hasSupportSaddle: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact 4-Bolt Tee', values: { colorway: 'steam_brass', accentColor: '', flangeBolts: 4, hasPressureGauge: false, hasSupportSaddle: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Heavy 8-Bolt Manifold', values: { colorway: 'hazard_yellow', accentColor: '', flangeBolts: 8, hasPressureGauge: true, hasSupportSaddle: true, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Night Coolant Line', values: { colorway: 'coolant_teal', accentColor: '#00E5FF', flangeBolts: 6, hasPressureGauge: true, hasSupportSaddle: false, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Steam Brass Bridged', values: { colorway: 'steam_brass', accentColor: '#FF9E2C', flangeBolts: 8, hasPressureGauge: false, hasSupportSaddle: true, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['elbow_pipe_joint', 'straight_flanged_pipe', 'industrial_pressure_valve', 'steam_manifold_header'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal,
        makeRoundedBox, makeLatheProfile, makeTaperedTube,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['industrial_iron', 'steam_brass', 'hazard_yellow', 'coolant_teal'], 'industrial_iron');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const flangeBolts = clampInt(options.flangeBolts, 4, 8, 6);
    const hasPressureGauge = options.hasPressureGauge !== undefined ? Boolean(options.hasPressureGauge) : true;
    const hasSupportSaddle = options.hasSupportSaddle !== undefined ? Boolean(options.hasSupportSaddle) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, flangeBolts, hasPressureGauge, hasSupportSaddle, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: '16C_precision_machinery', rigClass: 'rotary_mechanism',
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        industrial_iron: { pipe: '#4A5462', dark: '#2E343E', brass: '#D4A24C', wheel: '#C93B4B', glow: '#FF9E2C' },
        steam_brass: { pipe: '#7D5C3B', dark: '#3A2E25', brass: '#E0B25B', wheel: '#2F6FD6', glow: '#FF9E2C' },
        hazard_yellow: { pipe: '#D69E2E', dark: '#2B303A', brass: '#B8C4D0', wheel: '#C93B4B', glow: '#FF3B6B' },
        coolant_teal: { pipe: '#2E6B6B', dark: '#253138', brass: '#C8D4DE', wheel: '#D4A24C', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.industrial_iron;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        smooth: roleProfile.smoothness || 2.4,
        halfRun: 0.50 * S,
        branchLen: 0.50 * S,
        rPipe: 0.125 * S,
        rBore: 0.092 * S,
        rFlange: 0.205 * S,
        rGasket: 0.172 * S,
        rHub: 0.168 * S,
        rBoltCircle: 0.176 * S,
        flangeThick: 0.044 * S,
        valveWheelY: 0.365 * S,
        rWheel: 0.165 * S,
        rGauge: 0.082 * S,
        gaugeX: -0.295 * S,
        gaugeY: 0.22 * S,
        gaugeZ: 0.055 * S,
        saddleBotY: -0.245 * S
    });

    const matPipe = makeMat('mat_tee_pipe', 'primary_surface', {
        color: pal.pipe, roughness: 0.42, metalness: 0.44, hdrMetalness: 0.78, microKind: 'panel_lines'
    });
    const matDark = makeMat('mat_tee_dark', 'secondary_trim', {
        color: pal.dark, roughness: 0.48, metalness: 0.46, hdrMetalness: 0.80
    });
    const matBrass = makeMat('mat_tee_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matValveWheel = makeMat('mat_tee_valve_wheel', 'metal_hardware', {
        color: pal.wheel, roughness: 0.28, metalness: 0.48, hdrMetalness: 0.82, aoAxis: 'radial_y'
    });
    const matRubber = makeMat('mat_tee_rubber', 'secondary_trim', {
        color: '#22262D', roughness: 0.88, metalness: 0.02, microKind: 'rubber'
    });
    const matGlass = makeMat('mat_tee_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.34, depthWrite: false
    });
    const matGlow = makeMat('mat_tee_beacon', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.industrial_iron;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_tee_pipe) matByName.mat_tee_pipe.color.set(p.pipe);
        if (matByName.mat_tee_dark) matByName.mat_tee_dark.color.set(p.dark);
        if (matByName.mat_tee_brass) matByName.mat_tee_brass.color.set(p.brass);
        if (matByName.mat_tee_valve_wheel) matByName.mat_tee_valve_wheel.color.set(p.wheel);
        if (matByName.mat_tee_beacon) {
            matByName.mat_tee_beacon.color.set(g);
            setDayEmissive(matByName.mat_tee_beacon, g, 0.28);
            setNightEmissive(matByName.mat_tee_beacon, g, 1.55);
        }
    });

    // Primary: Central sculpted cast-iron junction hub
    const hubGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.20 * S], [L.rPipe * 1.06, -0.20 * S], [L.rHub * 0.96, -0.155 * S],
        [L.rHub, -0.09 * S], [L.rHub * 1.04, 0], [L.rHub, 0.09 * S],
        [L.rHub * 0.96, 0.155 * S], [L.rPipe * 1.06, 0.20 * S], [0, 0.20 * S]
    ], 18));
    hubGeo.rotateX(Math.PI * 0.5);
    const teeHub = markNamedPart(makeMesh('tee_center_hub', hubGeo, matPipe));
    animGroup.add(teeHub);
    hubGeo.dispose();

    // Branch collar boss on +X junction
    const branchBossGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rHub * 0.96, 0], [L.rHub * 0.98, 0.09 * S],
        [L.rHub * 0.92, 0.16 * S], [L.rPipe * 1.06, 0.21 * S], [0, 0.21 * S]
    ], 16));
    const branchBoss = markNamedPart(makeMesh('tee_branch_boss', branchBossGeo, matPipe));
    branchBoss.rotation.z = -Math.PI * 0.5;
    animGroup.add(branchBoss);
    branchBossGeo.dispose();

    // Heavy cast reinforcement gusset ribs at the tee crotches
    const ribGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.036 * S, 0.11 * S, 0.010 * S, 2, L.smooth));
    for (const sz of [-1, 1]) {
        for (const sy of [-1, 1]) {
            const rib = makeMesh(`tee_crotch_rib_${sz > 0 ? 'f' : 'b'}_${sy > 0 ? 't' : 'd'}`, ribGeo, matDark);
            rib.position.set(0.135 * S, sy * 0.068 * S, sz * 0.145 * S);
            rib.rotation.y = sz * Math.PI * 0.25;
            animGroup.add(rib);
        }
    }
    ribGeo.dispose();

    // Primary: 3 flanged pipe runs (-Z, +Z, +X) with recessed hollow bores & rubber gaskets
    const runGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0.08 * S],
        [L.rPipe, 0.08 * S],
        [L.rPipe, L.halfRun - 0.115 * S],
        [L.rPipe * 1.18, L.halfRun - 0.064 * S],
        [L.rFlange, L.halfRun - 0.056 * S],
        [L.rFlange, L.halfRun - 0.014 * S],
        [L.rFlange * 0.96, L.halfRun - 0.008 * S],
        [L.rBore, L.halfRun - 0.008 * S],
        [L.rBore, L.halfRun - 0.095 * S],
        [0, L.halfRun - 0.095 * S]
    ], 20));

    const gasketGeo = makeLatheProfile([
        [L.rBore + 0.006 * S, L.halfRun - 0.010 * S],
        [L.rGasket, L.halfRun - 0.010 * S],
        [L.rGasket, L.halfRun],
        [L.rBore + 0.006 * S, L.halfRun],
        [L.rBore + 0.006 * S, L.halfRun - 0.010 * S]
    ], 20);

    const boreLinerGeo = makeLatheProfile([
        [0, L.halfRun - 0.092 * S],
        [L.rBore - 0.004 * S, L.halfRun - 0.092 * S],
        [L.rBore - 0.004 * S, L.halfRun - 0.016 * S],
        [L.rBore - 0.014 * S, L.halfRun - 0.016 * S],
        [L.rBore - 0.014 * S, L.halfRun - 0.088 * S],
        [0, L.halfRun - 0.088 * S]
    ], 16);

    const runNegZ = markNamedPart(makeMesh('tee_run_neg_z', runGeo, matPipe));
    runNegZ.rotation.x = -Math.PI * 0.5;
    const gasketNegZ = makeMesh('tee_gasket_neg_z', gasketGeo, matRubber);
    gasketNegZ.rotation.x = -Math.PI * 0.5;
    const boreNegZ = makeMesh('tee_bore_neg_z', boreLinerGeo, matDark);
    boreNegZ.rotation.x = -Math.PI * 0.5;

    const runPosZ = markNamedPart(makeMesh('tee_run_pos_z', runGeo, matPipe));
    runPosZ.rotation.x = Math.PI * 0.5;
    const gasketPosZ = makeMesh('tee_gasket_pos_z', gasketGeo, matRubber);
    gasketPosZ.rotation.x = Math.PI * 0.5;
    const borePosZ = makeMesh('tee_bore_pos_z', boreLinerGeo, matDark);
    borePosZ.rotation.x = Math.PI * 0.5;

    const runPosX = markNamedPart(makeMesh('tee_branch_pos_x', runGeo, matPipe));
    runPosX.rotation.z = -Math.PI * 0.5;
    const gasketPosX = makeMesh('tee_gasket_pos_x', gasketGeo, matRubber);
    gasketPosX.rotation.z = -Math.PI * 0.5;
    const borePosX = makeMesh('tee_bore_pos_x', boreLinerGeo, matDark);
    borePosX.rotation.z = -Math.PI * 0.5;

    animGroup.add(runNegZ, gasketNegZ, boreNegZ, runPosZ, gasketPosZ, borePosZ, runPosX, gasketPosX, borePosX);
    runGeo.dispose();
    gasketGeo.dispose();
    boreLinerGeo.dispose();

    // Flange hex bolts across all 3 flanges
    const boltGeo = makeLatheProfile([
        [0, -0.040 * S], [0.018 * S, -0.040 * S], [0.018 * S, -0.022 * S],
        [0.012 * S, -0.022 * S], [0.012 * S, 0.022 * S],
        [0.018 * S, 0.022 * S], [0.018 * S, 0.040 * S], [0, 0.040 * S]
    ], 6);
    const flangeCenterDist = L.halfRun - 0.035 * S;
    for (let i = 0; i < flangeBolts; i++) {
        const ang = (i / flangeBolts) * Math.PI * 2 + Math.PI / flangeBolts;
        const c = Math.cos(ang) * L.rBoltCircle;
        const s = Math.sin(ang) * L.rBoltCircle;

        const bNegZ = makeMesh(`tee_bolt_nz_${i + 1}`, boltGeo, matBrass);
        bNegZ.rotation.x = Math.PI * 0.5;
        bNegZ.position.set(c, s, -flangeCenterDist);

        const bPosZ = makeMesh(`tee_bolt_pz_${i + 1}`, boltGeo, matBrass);
        bPosZ.rotation.x = Math.PI * 0.5;
        bPosZ.position.set(c, s, flangeCenterDist);

        const bPosX = makeMesh(`tee_bolt_px_${i + 1}`, boltGeo, matBrass);
        bPosX.rotation.z = -Math.PI * 0.5;
        bPosX.position.set(flangeCenterDist, s, c);

        animGroup.add(bNegZ, bPosZ, bPosX);
    }
    boltGeo.dispose();

    // Secondary: Top valve bonnet, packing gland & rotary handwheel (rotary_mechanism)
    const bonnetGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0.11 * S], [0.115 * S, 0.11 * S], [0.115 * S, 0.175 * S],
        [0.088 * S, 0.195 * S], [0.082 * S, 0.255 * S], [0.068 * S, 0.275 * S], [0, 0.275 * S]
    ], 14));
    const bonnet = markNamedPart(makeMesh('tee_valve_bonnet', bonnetGeo, matDark));
    animGroup.add(bonnet);
    bonnetGeo.dispose();

    const glandNutGeo = makeLatheProfile([
        [0, 0.268 * S], [0.056 * S, 0.268 * S], [0.056 * S, 0.308 * S], [0, 0.308 * S]
    ], 6);
    const glandNut = makeMesh('tee_packing_nut', glandNutGeo, matBrass);
    animGroup.add(glandNut);
    glandNutGeo.dispose();

    const stemGeo = makeLatheProfile([
        [0, 0.295 * S], [0.024 * S, 0.295 * S], [0.024 * S, L.valveWheelY + 0.015 * S], [0, L.valveWheelY + 0.015 * S]
    ], 10);
    const valveStem = makeMesh('tee_valve_stem', stemGeo, matBrass);
    animGroup.add(valveStem);
    stemGeo.dispose();

    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, L.valveWheelY, 0], {
        role: 'valve_wheel', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 12, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));

    const wheelRimGeo = new THREE.TorusGeometry(L.rWheel, 0.024 * S, 10, 20);
    wheelRimGeo.rotateX(Math.PI * 0.5);
    const wheelRim = markNamedPart(makeMesh('tee_valve_wheel_rim', wheelRimGeo, matValveWheel));
    rotorPivot.add(wheelRim);
    wheelRimGeo.dispose();

    const wheelHubGeo = makeLatheProfile([
        [0, -0.026 * S], [0.044 * S, -0.026 * S], [0.044 * S, 0.022 * S],
        [0.028 * S, 0.036 * S], [0, 0.036 * S]
    ], 12);
    const wheelHub = makeMesh('tee_valve_wheel_hub', wheelHubGeo, matBrass);
    rotorPivot.add(wheelHub);
    wheelHubGeo.dispose();

    const spokeGeo = makeRoundedBox(L.rWheel * 1.92, 0.022 * S, 0.026 * S, 0.006 * S, 1, 2.5);
    for (let sp = 0; sp < 2; sp++) {
        const spoke = makeMesh(`tee_valve_spoke_${sp + 1}`, spokeGeo, matValveWheel);
        spoke.rotation.y = sp * Math.PI * 0.5;
        rotorPivot.add(spoke);
    }
    spokeGeo.dispose();

    const gripGeo = makeRoundedBox(0.034 * S, 0.034 * S, 0.034 * S, 0.010 * S, 1, 2.5);
    for (let g = 0; g < 4; g++) {
        const a = g * Math.PI * 0.5 + Math.PI * 0.25;
        const nub = makeMesh(`tee_valve_grip_${g + 1}`, gripGeo, matDark);
        nub.position.set(Math.cos(a) * L.rWheel, 0.006 * S, Math.sin(a) * L.rWheel);
        nub.rotation.y = -a;
        rotorPivot.add(nub);
    }
    gripGeo.dispose();

    // Tertiary: Spec nameplate & flow-direction decal on front-left shoulder
    const plateHost = markNamedPart(makeMesh('tee_spec_plate', makeRoundedBox(0.16 * S, 0.072 * S, 0.022 * S, 0.006 * S, 1, 2.5), matDark));
    plateHost.position.set(0.0, 0.0, L.rHub + 0.002 * S);
    animGroup.add(plateHost);

    const matSpecDecal = makeCanvasDecal('mat_tee_spec_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1E232B';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#D4A24C';
        ctx2d.lineWidth = 8;
        ctx2d.strokeRect(8, 8, w - 16, h - 16);
        ctx2d.fillStyle = '#F5F7FA';
        ctx2d.font = 'bold 42px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('DN250 · 16 BAR', w * 0.5, h * 0.36, w - 36);
        ctx2d.fillStyle = glowHex;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.22, h * 0.72);
        ctx2d.lineTo(w * 0.68, h * 0.72);
        ctx2d.lineTo(w * 0.68, h * 0.60);
        ctx2d.lineTo(w * 0.84, h * 0.76);
        ctx2d.lineTo(w * 0.68, h * 0.90);
        ctx2d.lineTo(w * 0.68, h * 0.78);
        ctx2d.lineTo(w * 0.22, h * 0.78);
        ctx2d.closePath();
        ctx2d.fill();
    }, { width: 256, height: 128, roughness: 0.35, metalness: 0.25 });
    mountSurfaceDecal('tee_spec_decal', plateHost, matSpecDecal, [0.145 * S, 0.062 * S], { face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup });

    // Localized status indicator beacon on rear-left shoulder (outside rotor_pivot sweep)
    const beaconMount = makeMesh('tee_beacon_mount', makeRoundedBox(0.08 * S, 0.05 * S, 0.08 * S, 0.012 * S, 1, 2.5), matDark);
    beaconMount.position.set(-0.195 * S, 0.085 * S, -0.145 * S);
    const beaconDome = makeMesh('tee_status_beacon', new THREE.SphereGeometry(0.032 * S, 10, 8), matGlow, false);
    beaconDome.position.set(-0.195 * S, 0.125 * S, -0.145 * S);
    animGroup.add(beaconMount, beaconDome);

    // Optional Structure 1: Side Pressure Gauge & Siphon Manifold (-X side, clear of wheel sweep)
    if (hasPressureGauge) {
        const siphonGeo = makeTaperedTube([
            [-L.rHub * 0.75, 0.02 * S, 0.02 * S],
            [-0.23 * S, 0.02 * S, 0.035 * S],
            [-0.295 * S, 0.09 * S, 0.055 * S],
            [L.gaugeX, L.gaugeY - L.rGauge * 0.80, L.gaugeZ]
        ], [0.022 * S, 0.018 * S, 0.016 * S, 0.018 * S], 14, 10);
        const siphonTube = markNamedPart(makeMesh('tee_gauge_siphon', siphonGeo, matBrass));
        animGroup.add(siphonTube);
        siphonGeo.dispose();

        const gaugeCaseGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, -0.036 * S], [L.rGauge * 0.88, -0.036 * S], [L.rGauge, -0.022 * S],
            [L.rGauge, 0.024 * S], [L.rGauge * 0.90, 0.032 * S], [0, 0.032 * S]
        ], 18));
        gaugeCaseGeo.rotateX(Math.PI * 0.5);
        const gaugeCase = markNamedPart(makeMesh('tee_pressure_gauge', gaugeCaseGeo, matBrass));
        gaugeCase.position.set(L.gaugeX, L.gaugeY, L.gaugeZ);
        animGroup.add(gaugeCase);
        gaugeCaseGeo.dispose();

        const matGaugeDial = makeCanvasDecal('mat_tee_gauge_dial', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#F4EFE4';
            ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.48, 0, Math.PI * 2); ctx2d.fill();
            ctx2d.strokeStyle = '#22262D';
            ctx2d.lineWidth = 10;
            ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.44, 0, Math.PI * 2); ctx2d.stroke();
            ctx2d.strokeStyle = '#C93B4B';
            ctx2d.lineWidth = 14;
            ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.34, -Math.PI * 0.15, Math.PI * 0.25); ctx2d.stroke();
            for (let t = 0; t <= 8; t++) {
                const a = Math.PI * 0.75 + (t / 8) * Math.PI * 1.5;
                ctx2d.strokeStyle = '#22262D';
                ctx2d.lineWidth = t % 2 === 0 ? 7 : 4;
                ctx2d.beginPath();
                ctx2d.moveTo(w * 0.5 + Math.cos(a) * w * 0.28, h * 0.5 + Math.sin(a) * h * 0.28);
                ctx2d.lineTo(w * 0.5 + Math.cos(a) * w * 0.39, h * 0.5 + Math.sin(a) * h * 0.39);
                ctx2d.stroke();
            }
            ctx2d.fillStyle = '#22262D';
            ctx2d.font = 'bold 28px sans-serif';
            ctx2d.textAlign = 'center';
            ctx2d.fillText('PSI', w * 0.5, h * 0.72, w * 0.45);
            ctx2d.strokeStyle = '#C93B4B';
            ctx2d.lineWidth = 10;
            ctx2d.beginPath();
            ctx2d.moveTo(w * 0.5, h * 0.5);
            ctx2d.lineTo(w * 0.74, h * 0.30);
            ctx2d.stroke();
            ctx2d.fillStyle = '#22262D';
            ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, 14, 0, Math.PI * 2); ctx2d.fill();
        }, {
            width: 256, height: 256, clipCircle: true,
            dayEmissive: glowHex, dayEmissiveIntensity: 0.12,
            nightEmissive: glowHex, nightEmissiveIntensity: 0.95, nightUseAccent: true
        });
        mountSurfaceDecal('tee_gauge_dial', gaugeCase, matGaugeDial, [L.rGauge * 1.62, L.rGauge * 1.62], {
            face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
        });

        const lensGeo = makeLatheProfile([
            [0, 0], [L.rGauge * 0.84, 0], [L.rGauge * 0.84, 0.008 * S], [0, 0.016 * S]
        ], 16);
        lensGeo.rotateX(Math.PI * 0.5);
        const gaugeLens = makeMesh('tee_gauge_lens', lensGeo, matGlass, false);
        gaugeLens.position.set(L.gaugeX, L.gaugeY, L.gaugeZ + 0.036 * S);
        animGroup.add(gaugeLens);
        lensGeo.dispose();

        const gaugeNut = makeMesh('tee_gauge_union_nut', makeLatheProfile([[0, 0], [0.030 * S, 0], [0.030 * S, 0.034 * S], [0, 0.034 * S]], 6), matBrass);
        gaugeNut.position.set(L.gaugeX, L.gaugeY - L.rGauge - 0.022 * S, L.gaugeZ);
        animGroup.add(gaugeNut);
    }

    // Optional Structure 2: Heavy Rubber-Lined Bottom Support Saddle & Anchor Foot
    if (hasSupportSaddle) {
        const footPlate = markNamedPart(makeMesh('tee_saddle_foot', bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.038 * S, 0.38 * S, 0.010 * S, 2, L.smooth)), matDark));
        footPlate.position.set(0, L.saddleBotY + 0.019 * S, 0);
        animGroup.add(footPlate);

        const rubberPad = makeMesh('tee_saddle_rubber_pad', makeRoundedBox(0.24 * S, 0.055 * S, 0.28 * S, 0.012 * S, 1, 2.4), matRubber);
        rubberPad.position.set(0, -L.rHub + 0.006 * S, 0);
        animGroup.add(rubberPad);

        const webGeo = makeRoundedBox(0.20 * S, 0.095 * S, 0.036 * S, 0.008 * S, 1, 2.5);
        for (const sz of [-1, 1]) {
            const web = makeMesh(`tee_saddle_web_${sz > 0 ? 'f' : 'b'}`, webGeo, matDark);
            web.position.set(0, L.saddleBotY + 0.072 * S, sz * 0.115 * S);
            animGroup.add(web);
        }
        webGeo.dispose();

        const anchorGeo = makeRoundedBox(0.038 * S, 0.026 * S, 0.038 * S, 0.006 * S, 1, 2.5);
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const anchor = makeMesh(`tee_saddle_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, anchorGeo, matBrass);
                anchor.position.set(sx * 0.115 * S, L.saddleBotY + 0.046 * S, sz * 0.145 * S);
                animGroup.add(anchor);
            }
        }
        anchorGeo.dispose();
    }

    // Standard Sockets (3 modular pipe ports)
    addSocket('port_a', animGroup, [0, 0, -L.halfRun], [0, Math.PI, 0], { accepts: ['pipe_port'], provides: 'pipe_port' });
    addSocket('port_b', animGroup, [0, 0, L.halfRun], [0, 0, 0], { accepts: ['pipe_port'], provides: 'pipe_port' });
    addSocket('port_c', animGroup, [L.branchLen, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'], provides: 'pipe_port' });

    // Analytical Physics Colliders (3 envelopes)
    addAutoCollider([teeHub, runNegZ, runPosZ], { name: 'col_pipe_main_run', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider([runPosX], { name: 'col_pipe_branch_x', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider([bonnet, rotorPivot], { name: 'col_valve_assembly', type: 'capsule', parentNode: animGroup, layer: 'mechanism' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        subArchetype: meta.subArchetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'locked',
        rigMetrics: {}
    });
}