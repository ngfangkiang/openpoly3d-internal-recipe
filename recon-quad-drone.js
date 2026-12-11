// Asset: recon_quad_drone | Pack: military_tactics | OpenPoly3D V1.0 Recipe
// Tactical quadcopter reconnaissance drone with counter-rotating rotors, ducted guards, and 2-axis EO/IR gimbal.
// Single-root chassis_pivot -> 4x rotor_*_pivot (radial_y AO) + turret_yaw_pivot -> barrel_pitch_pivot.

export const meta = {
    id: 'recon_quad_drone',
    name: 'Recon Quad Drone',
    pack: 'military_tactics',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.72, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'aerial_recon', 'optical_gimbal'],
    sceneTags: ['drone', 'quadcopter', 'recon', 'military', 'uav', 'tactical', 'surveillance'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'tactical_olive', options: ['tactical_olive', 'stealth_carbon', 'desert_recon'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        armSpan: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.25, step: 0.05 },
        bladeCount: { type: 'number', group: 'structure', default: 3, min: 2, max: 4, step: 1 },
        hasRotorGuards: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Tactical Olive Recon', values: { colorway: 'tactical_olive', accentColor: '', armSpan: 1.0, bladeCount: 3, hasRotorGuards: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Stealth Micro', values: { colorway: 'stealth_carbon', accentColor: '', armSpan: 0.85, bladeCount: 2, hasRotorGuards: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Heavy 4-Blade Desert', values: { colorway: 'desert_recon', accentColor: '', armSpan: 1.2, bladeCount: 4, hasRotorGuards: true, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Night Ops Recon', values: { colorway: 'stealth_carbon', accentColor: '#00E5FF', armSpan: 1.05, bladeCount: 3, hasRotorGuards: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Open-Rotor Speed Scout', values: { colorway: 'desert_recon', accentColor: '#FF9E2C', armSpan: 1.15, bladeCount: 2, hasRotorGuards: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['tactical_ground_station', 'autonomous_ugv_rover', 'portable_radar_tripod', 'drone_launch_pad'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal,
        makeRoundedBox, makeLoftSurface, makeLatheProfile, makeRecessedPanel, makeTaperedTube,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, addCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['tactical_olive', 'stealth_carbon', 'desert_recon'], 'tactical_olive');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const armSpan = clamp(options.armSpan, 0.85, 1.25, 1.0);
    const bladeCount = clampInt(options.bladeCount, 2, 4, 3);
    const hasRotorGuards = options.hasRotorGuards !== undefined ? Boolean(options.hasRotorGuards) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, armSpan, bladeCount, hasRotorGuards, nightMode, scale: S });

    inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        tactical_olive: { hull: '#4B5742', carbon: '#2A2F36', metal: '#8F9AA6', tip: '#FF9E2C', glow: '#00E5FF', skid: '#1F2329' },
        stealth_carbon: { hull: '#343A44', carbon: '#21252C', metal: '#A8B3BE', tip: '#FF3B6B', glow: '#00E5FF', skid: '#191D22' },
        desert_recon: { hull: '#B59B74', carbon: '#38342F', metal: '#9AA3AB', tip: '#D9532F', glow: '#FF9E2C', skid: '#24221F' }
    };
    const pal = PALETTES[colorway] || PALETTES.tactical_olive;
    const glowHex = resolveHex(accentColor, pal.glow);
    const tipHex = resolveHex(accentColor, pal.tip);

    const rRotor = 0.192 * S * Math.min(1.08, 0.88 + 0.14 * armSpan);
    const L = strictLayout({
        S,
        armSpan,
        bodyY: 0.27 * S,
        hullHalfW: 0.118 * S,
        hullHalfH: 0.062 * S,
        hullFrontZ: 0.27 * S,
        hullRearZ: -0.25 * S,
        armX: 0.34 * S * armSpan,
        armZ: 0.30 * S * armSpan,
        motorY: 0.048 * S,
        rRotor,
        rGuard: rRotor + 0.022 * S,
        rMotor: 0.042 * S,
        rGimbal: 0.056 * S,
        skidHalfW: 0.165 * S,
        skidHalfL: 0.22 * S,
        rSkid: 0.014 * S
    });

    const matHull = makeMat('mat_drone_hull', 'primary_surface', {
        color: pal.hull, roughness: 0.46, metalness: 0.12, hdrMetalness: 0.22, microKind: 'panel_lines'
    });
    const matCarbon = makeMat('mat_drone_carbon', 'secondary_trim', {
        color: pal.carbon, roughness: 0.38, metalness: 0.22, hdrMetalness: 0.34, microKind: 'carbon_weave'
    });
    const matMetal = makeMat('mat_drone_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.88
    });
    const matRotor = makeMat('mat_drone_rotor', 'secondary_trim', {
        color: pal.carbon, roughness: 0.32, metalness: 0.18, hdrMetalness: 0.28, aoAxis: 'radial_y'
    });
    const matRotorTip = makeMat('mat_drone_rotor_tip', 'cloth_accent', {
        color: tipHex, roughness: 0.36, metalness: 0.10, aoAxis: 'radial_y'
    });
    const matRubber = makeMat('mat_drone_rubber', 'secondary_trim', {
        color: pal.skid, roughness: 0.88, metalness: 0.02, microKind: 'rubber'
    });
    const matLens = makeMat('mat_drone_lens', 'glass_clear', {
        color: '#2A4F6B', roughness: 0.10, metalness: 0.22, transparent: true, opacity: 0.74, depthWrite: false
    });
    const matGlow = makeMat('mat_drone_led', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });
    const matNavRed = makeMat('mat_drone_nav_red', 'emissive_core', {
        color: '#FF3B4E', roughness: 0.14, metalness: 0.08,
        emissive: '#FF3B4E', emissiveIntensity: nightMode ? 1.55 : 0.32,
        dayEmissive: '#FF3B4E', dayEmissiveIntensity: 0.32,
        nightEmissive: '#FF3B4E', nightEmissiveIntensity: 1.55
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.tactical_olive;
        const g = rHex(applied.accentColor, p.glow);
        const t = rHex(applied.accentColor, p.tip);
        if (matByName.mat_drone_hull) matByName.mat_drone_hull.color.set(p.hull);
        if (matByName.mat_drone_carbon) matByName.mat_drone_carbon.color.set(p.carbon);
        if (matByName.mat_drone_metal) matByName.mat_drone_metal.color.set(p.metal);
        if (matByName.mat_drone_rotor) matByName.mat_drone_rotor.color.set(p.carbon);
        if (matByName.mat_drone_rotor_tip) matByName.mat_drone_rotor_tip.color.set(t);
        if (matByName.mat_drone_rubber) matByName.mat_drone_rubber.color.set(p.skid);
        if (matByName.mat_drone_led) {
            matByName.mat_drone_led.color.set(g);
            setDayEmissive(matByName.mat_drone_led, g, 0.35);
            setNightEmissive(matByName.mat_drone_led, g, 1.65);
        }
    });

    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, L.bodyY, 0], {
        role: 'chassis_root', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-25, 25], y: [-180, 180], z: [-25, 25] },
        idleMotion: { bobAmpMeters: 0.025 * S, bobHz: 0.9 }
    }));

    const makeHullCrossSection = (hw, topY, botY, chineW) => [
        [-hw * 0.58, topY],
        [hw * 0.58, topY],
        [hw, topY * 0.25],
        [chineW, botY * 0.35],
        [hw * 0.62, botY],
        [-hw * 0.62, botY],
        [-chineW, botY * 0.35],
        [-hw, topY * 0.25]
    ];
    const hullPath = [
        [0, 0, L.hullRearZ],
        [0, 0.005 * S, -0.14 * S],
        [0, 0.008 * S, 0.02 * S],
        [0, 0.002 * S, 0.18 * S],
        [0, -0.012 * S, L.hullFrontZ]
    ];
    const hullStations = [
        { t: 0.0, profile: makeHullCrossSection(0.078 * S, 0.036 * S, -0.034 * S, 0.082 * S) },
        { t: 0.24, profile: makeHullCrossSection(L.hullHalfW, 0.056 * S, -0.052 * S, L.hullHalfW * 1.05) },
        { t: 0.56, profile: makeHullCrossSection(L.hullHalfW * 1.04, 0.060 * S, -0.055 * S, L.hullHalfW * 1.08) },
        { t: 0.84, profile: makeHullCrossSection(0.092 * S, 0.044 * S, -0.044 * S, 0.096 * S) },
        { t: 1.0, profile: makeHullCrossSection(0.046 * S, 0.018 * S, -0.022 * S, 0.048 * S) }
    ];
    const hullGeo = bakeConvexEdgeHighlight(makeLoftSurface(hullPath, hullStations, {
        tubularSeg: 14, radialSeg: 8, normalHint: [1, 0, 0], binormalHint: [0, 1, 0]
    }));
    const mainHull = markNamedPart(makeMesh('drone_fuselage_hull', hullGeo, matHull));
    chassisPivot.add(mainHull);
    hullGeo.dispose();

    const carapaceGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.185 * S, 0.034 * S, 0.32 * S, 0.012 * S, 2, 2.5, 0.88));
    const carapace = markNamedPart(makeMesh('drone_dorsal_carapace', carapaceGeo, matCarbon));
    carapace.position.set(0, 0.068 * S, -0.01 * S);
    chassisPivot.add(carapace);
    carapaceGeo.dispose();

    const matTopStencil = makeCanvasDecal('mat_drone_top_stencil', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(24, 24, w - 48, h - 48);
        ctx2d.fillStyle = tipHex;
        ctx2d.fillRect(36, 40, w - 72, 26);
        ctx2d.fillStyle = '#181C22';
        ctx2d.font = 'bold 20px monospace';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('CAUTION ROTOR', w * 0.5, 60, w - 90);
        ctx2d.fillStyle = '#E8EEF5';
        ctx2d.font = 'bold 54px monospace';
        ctx2d.fillText('RCN-04', w * 0.5, h * 0.56, w - 80);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 5;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.25, h * 0.72);
        ctx2d.lineTo(w * 0.5, h * 0.84);
        ctx2d.lineTo(w * 0.75, h * 0.72);
        ctx2d.stroke();
    }, { width: 512, height: 512, roughness: 0.42, metalness: 0.05 });
    mountSurfaceDecal('drone_top_marking', carapace, matTopStencil, [0.13 * S, 0.19 * S], {
        face: '+y', offsetUV: [0, 0.02 * S], surfaceOffset: 0.0045 * S, conformToSurface: 'auto', parent: chassisPivot
    });

    const gpsGeo = makeLatheProfile([
        [0, 0], [0.036 * S, 0], [0.036 * S, 0.014 * S], [0.028 * S, 0.024 * S], [0, 0.026 * S]
    ], 14);
    const gpsPuck = markNamedPart(makeMesh('drone_gps_puck', gpsGeo, matHull));
    gpsPuck.position.set(0, 0.082 * S, 0.075 * S);
    chassisPivot.add(gpsPuck);
    gpsGeo.dispose();

    const battGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.132 * S, 0.072 * S, 0.135 * S, 0.012 * S, 2, 2.5));
    const batteryPack = markNamedPart(makeMesh('drone_rear_battery', battGeo, matCarbon));
    batteryPack.position.set(0, 0.006 * S, -0.235 * S);
    chassisPivot.add(batteryPack);
    battGeo.dispose();

    const rearGrilleGeo = makeRecessedPanel(0.098 * S, 0.036 * S, 0.016 * S, 0.010 * S, 0.008 * S, 0.003 * S, { upAxis: '-z' });
    const rearGrille = makeMesh('drone_rear_grille', rearGrilleGeo, matMetal);
    rearGrille.position.set(0, -0.008 * S, -0.305 * S);
    chassisPivot.add(rearGrille);
    rearGrilleGeo.dispose();

    const battLedGeo = makeRoundedBox(0.068 * S, 0.010 * S, 0.010 * S, 0.003 * S, 1, 2.4);
    const battLed = makeMesh('drone_battery_led', battLedGeo, matGlow, false);
    battLed.position.set(0, 0.024 * S, -0.304 * S);
    chassisPivot.add(battLed);
    battLedGeo.dispose();

    const latchGeo = makeRoundedBox(0.016 * S, 0.038 * S, 0.032 * S, 0.004 * S, 1, 2.5);
    for (const sx of [-1, 1]) {
        const latch = makeMesh(`drone_batt_latch_${sx > 0 ? 'l' : 'r'}`, latchGeo, matMetal);
        latch.position.set(sx * 0.070 * S, 0.006 * S, -0.245 * S);
        chassisPivot.add(latch);
    }
    latchGeo.dispose();

    const stereoHousingGeo = makeLatheProfile([
        [0, 0], [0.018 * S, 0], [0.018 * S, 0.022 * S], [0.014 * S, 0.026 * S], [0, 0.026 * S]
    ], 12);
    stereoHousingGeo.rotateX(Math.PI * 0.5);
    const stereoLensGeo = new THREE.SphereGeometry(0.012 * S, 10, 8);
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const pod = makeMesh(`drone_stereo_pod_${tag}`, stereoHousingGeo, matMetal);
        pod.position.set(sx * 0.044 * S, 0.002 * S, 0.242 * S);
        const lens = makeMesh(`drone_stereo_lens_${tag}`, stereoLensGeo, matLens, false);
        lens.position.set(sx * 0.044 * S, 0.002 * S, 0.265 * S);
        chassisPivot.add(pod, lens);
    }
    stereoHousingGeo.dispose();
    stereoLensGeo.dispose();

    const antCollarGeo = makeLatheProfile([
        [0, 0], [0.014 * S, 0], [0.014 * S, 0.018 * S], [0.009 * S, 0.024 * S], [0, 0.024 * S]
    ], 10);
    const antCollar = markNamedPart(makeMesh('drone_satcom_collar', antCollarGeo, matMetal));
    antCollar.position.set(-0.070 * S, 0.078 * S, -0.135 * S);
    chassisPivot.add(antCollar);
    antCollarGeo.dispose();

    const whipPts = [
        [-0.070 * S, 0.095 * S, -0.135 * S],
        [-0.072 * S, 0.155 * S, -0.148 * S],
        [-0.074 * S, 0.215 * S, -0.165 * S]
    ];
    const whipGeo = makeTaperedTube(whipPts, [0.0055 * S, 0.004 * S, 0.003 * S], 8, 8, { capEnds: true });
    const antWhip = markNamedPart(makeMesh('drone_satcom_whip', whipGeo, matRubber));
    chassisPivot.add(antWhip);
    whipGeo.dispose();

    const iffPodGeo = makeRoundedBox(0.030 * S, 0.036 * S, 0.095 * S, 0.007 * S, 1, 2.5);
    const iffPod = markNamedPart(makeMesh('drone_iff_transponder', iffPodGeo, matMetal));
    iffPod.position.set(L.hullHalfW + 0.008 * S, 0.008 * S, -0.02 * S);
    const iffLed = makeMesh('drone_iff_led', new THREE.SphereGeometry(0.007 * S, 8, 6), matGlow, false);
    iffLed.position.set(L.hullHalfW + 0.022 * S, 0.008 * S, 0.012 * S);
    chassisPivot.add(iffPod, iffLed);
    iffPodGeo.dispose();

    const motorGeo = makeLatheProfile([
        [0, -0.026 * S],
        [L.rMotor * 0.78, -0.026 * S],
        [L.rMotor, -0.016 * S],
        [L.rMotor, 0.018 * S],
        [L.rMotor * 0.86, 0.026 * S],
        [0, 0.026 * S]
    ], 16);
    const motorCollarGeo = makeLatheProfile([
        [0, -0.034 * S],
        [L.rMotor * 0.62, -0.034 * S],
        [L.rMotor * 0.72, -0.024 * S],
        [0, -0.024 * S]
    ], 12);
    const knuckleGeo = makeRoundedBox(0.052 * S, 0.044 * S, 0.056 * S, 0.009 * S, 1, 2.5);
    const hubGeo = makeLatheProfile([
        [0, -0.014 * S],
        [0.026 * S, -0.014 * S],
        [0.022 * S, 0.008 * S],
        [0.010 * S, 0.022 * S],
        [0, 0.024 * S]
    ], 12);
    const bladeLen = L.rRotor - 0.016 * S;
    const bladeGeo = makeLoftSurface(
        [[0.016 * S, 0, 0], [L.rRotor * 0.52, 0.003 * S, 0], [L.rRotor - 0.028 * S, 0.002 * S, 0]],
        [
            { t: 0.0, profile: 'airfoil', thickness: 0.006 * S, chord: 0.026 * S, twistDeg: 14 },
            { t: 0.55, profile: 'airfoil', thickness: 0.0045 * S, chord: 0.032 * S, twistDeg: 8 },
            { t: 1.0, profile: 'airfoil', thickness: 0.003 * S, chord: 0.022 * S, twistDeg: 4 }
        ],
        { tubularSeg: 6, radialSeg: 8, normalHint: [0, 1, 0], binormalHint: [0, 0, 1] }
    );
    const bladeTipGeo = makeRoundedBox(0.028 * S, 0.004 * S, 0.020 * S, 0.0015 * S, 1, 2.4);
    const guardRingGeo = new THREE.TorusGeometry(L.rGuard, 0.011 * S, 8, 28);
    guardRingGeo.rotateX(Math.PI * 0.5);

    const armConfigs = [
        { tag: 'fl', sx: 1, sz: 1, spinSign: 1, navMat: matGlow },
        { tag: 'fr', sx: -1, sz: 1, spinSign: -1, navMat: matNavRed },
        { tag: 'rl', sx: 1, sz: -1, spinSign: -1, navMat: matGlow },
        { tag: 'rr', sx: -1, sz: -1, spinSign: 1, navMat: matNavRed }
    ];

    for (let i = 0; i < armConfigs.length; i++) {
        const cfg = armConfigs[i];
        const rootPt = [cfg.sx * 0.095 * S, 0.010 * S, cfg.sz * 0.115 * S];
        const tipPt = [cfg.sx * L.armX, L.motorY, cfg.sz * L.armZ];

        const knuckle = makeMesh(`drone_arm_knuckle_${cfg.tag}`, knuckleGeo, matMetal);
        knuckle.position.set(rootPt[0], rootPt[1], rootPt[2]);
        chassisPivot.add(knuckle);

        const boom = markNamedPart(makeStrutBetween(`drone_boom_${cfg.tag}`, rootPt, tipPt, [0.020 * S, 0.015 * S], matCarbon, {
            embed: 0.022 * S, radialSeg: 10, parent: chassisPivot
        }));
        boom.castShadow = true;

        const subBrace = makeStrutBetween(
            `drone_arm_brace_${cfg.tag}`,
            [cfg.sx * 0.088 * S, -0.026 * S, cfg.sz * 0.105 * S],
            [cfg.sx * (L.armX * 0.58), L.motorY * 0.55 - 0.010 * S, cfg.sz * (L.armZ * 0.58)],
            [0.009 * S, 0.008 * S], matMetal, { embed: 0.015 * S, radialSeg: 8, parent: chassisPivot }
        );
        subBrace.castShadow = true;

        const motorPod = makeMesh(`drone_motor_${cfg.tag}`, motorGeo, matMetal);
        motorPod.position.set(tipPt[0], tipPt[1], tipPt[2]);
        const motorCap = makeMesh(`drone_motor_led_${cfg.tag}`, motorCollarGeo, cfg.navMat, false);
        motorCap.position.set(tipPt[0], tipPt[1], tipPt[2]);
        chassisPivot.add(motorPod, motorCap);

        const rotorPivot = markNamedPart(mountPivotAtLocal(`rotor_${cfg.tag}_pivot`, chassisPivot, [tipPt[0], tipPt[1] + 0.036 * S, tipPt[2]], {
            role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
            limitsDeg: { y: [-360, 360] },
            idleMotion: { spinRpm: cfg.spinSign * 360, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
        }));

        rotorPivot.add(makeMesh(`drone_rotor_hub_${cfg.tag}`, hubGeo, matRotor));
        for (let b = 0; b < bladeCount; b++) {
            const ang = (b / bladeCount) * Math.PI * 2;
            const bladeGroup = new THREE.Group();
            bladeGroup.name = `drone_blade_wrap_${cfg.tag}_${b + 1}`;
            bladeGroup.rotation.y = ang;
            const bladeMesh = makeMesh(`drone_blade_${cfg.tag}_${b + 1}`, bladeGeo, matRotor);
            const tipMesh = makeMesh(`drone_blade_tip_${cfg.tag}_${b + 1}`, bladeTipGeo, matRotorTip);
            tipMesh.position.set(bladeLen - 0.002 * S, 0.002 * S, 0);
            bladeGroup.add(bladeMesh, tipMesh);
            rotorPivot.add(bladeGroup);
        }

        if (hasRotorGuards) {
            const guardRing = makeMesh(`drone_guard_ring_${cfg.tag}`, guardRingGeo, matCarbon);
            guardRing.position.set(tipPt[0], tipPt[1] + 0.030 * S, tipPt[2]);
            chassisPivot.add(guardRing);

            const baseAng = Math.atan2(cfg.sz * L.armZ, cfg.sx * L.armX);
            for (const da of [-0.65, 0.65]) {
                const a = baseAng + da;
                const pInner = [tipPt[0] + Math.cos(a) * L.rMotor * 0.72, tipPt[1] - 0.004 * S, tipPt[2] + Math.sin(a) * L.rMotor * 0.72];
                const pOuter = [tipPt[0] + Math.cos(a) * L.rGuard, tipPt[1] + 0.030 * S, tipPt[2] + Math.sin(a) * L.rGuard];
                makeStrutBetween(`drone_guard_strut_${cfg.tag}_${da > 0 ? 'a' : 'b'}`, pInner, pOuter, 0.007 * S, matCarbon, {
                    embed: 0.012 * S, radialSeg: 6, parent: chassisPivot
                });
            }
        }

        addSocket(`thruster_fx_${i + 1}`, chassisPivot, [tipPt[0], tipPt[1] - 0.036 * S, tipPt[2]], [0, 0, 0], { accepts: ['vfx_thruster'] });
    }

    motorGeo.dispose();
    motorCollarGeo.dispose();
    knuckleGeo.dispose();
    hubGeo.dispose();
    bladeGeo.dispose();
    bladeTipGeo.dispose();
    guardRingGeo.dispose();

    const mountPlateGeo = makeRoundedBox(0.115 * S, 0.016 * S, 0.115 * S, 0.004 * S, 1, 2.5);
    const mountPlate = makeMesh('drone_gimbal_plate', mountPlateGeo, matCarbon);
    mountPlate.position.set(0, -0.064 * S, 0.065 * S);
    chassisPivot.add(mountPlate);
    mountPlateGeo.dispose();

    const damperGeo = new THREE.SphereGeometry(0.011 * S, 8, 6);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const damper = makeMesh(`drone_damper_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, damperGeo, matRubber);
            damper.position.set(sx * 0.044 * S, -0.054 * S, 0.065 * S + sz * 0.044 * S);
            chassisPivot.add(damper);
        }
    }
    damperGeo.dispose();

    const turretYaw = markNamedPart(mountPivotAtLocal('turret_yaw_pivot', chassisPivot, [0, -0.078 * S, 0.065 * S], {
        role: 'turret_yaw', order: 'YXZ', axes: ['y'], limitsDeg: { y: [-360, 360] }
    }));

    const yokeCrownGeo = makeRoundedBox(0.148 * S, 0.018 * S, 0.042 * S, 0.005 * S, 1, 2.5);
    const yokeCrown = makeMesh('drone_gimbal_yoke_top', yokeCrownGeo, matMetal);
    yokeCrown.position.set(0, -0.008 * S, 0);
    turretYaw.add(yokeCrown);
    yokeCrownGeo.dispose();

    const yokeArmGeo = makeRoundedBox(0.018 * S, 0.072 * S, 0.036 * S, 0.004 * S, 1, 2.5);
    for (const sx of [-1, 1]) {
        const arm = makeMesh(`drone_gimbal_yoke_${sx > 0 ? 'l' : 'r'}`, yokeArmGeo, matMetal);
        arm.position.set(sx * 0.066 * S, -0.040 * S, 0);
        turretYaw.add(arm);
    }
    yokeArmGeo.dispose();

    const barrelPitch = markNamedPart(mountPivotAtLocal('barrel_pitch_pivot', turretYaw, [0, -0.062 * S, 0], {
        role: 'barrel_pitch', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-15, 75] }
    }));

    const camHousingGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.106 * S, 0.092 * S, 0.104 * S, 0.022 * S, 2, 2.4));
    const camHousing = markNamedPart(makeMesh('drone_eoir_housing', camHousingGeo, matHull));
    barrelPitch.add(camHousing);
    camHousingGeo.dispose();

    const mainBarrelGeo = makeLatheProfile([
        [0, 0], [0.030 * S, 0], [0.030 * S, 0.026 * S], [0.025 * S, 0.032 * S], [0, 0.032 * S]
    ], 16);
    mainBarrelGeo.rotateX(Math.PI * 0.5);
    const mainBarrel = makeMesh('drone_eo_barrel', mainBarrelGeo, matMetal);
    mainBarrel.position.set(-0.016 * S, 0.002 * S, 0.044 * S);
    const mainGlass = makeMesh('drone_eo_glass', new THREE.SphereGeometry(0.022 * S, 12, 10), matLens, false);
    mainGlass.scale.set(1, 1, 0.45);
    mainGlass.position.set(-0.016 * S, 0.002 * S, 0.072 * S);
    barrelPitch.add(mainBarrel, mainGlass);
    mainBarrelGeo.dispose();

    const flirBarrelGeo = makeLatheProfile([
        [0, 0], [0.017 * S, 0], [0.017 * S, 0.022 * S], [0.014 * S, 0.026 * S], [0, 0.026 * S]
    ], 12);
    flirBarrelGeo.rotateX(Math.PI * 0.5);
    const flirBarrel = makeMesh('drone_flir_barrel', flirBarrelGeo, matCarbon);
    flirBarrel.position.set(0.026 * S, 0.012 * S, 0.044 * S);
    const flirLens = makeMesh('drone_flir_lens', new THREE.SphereGeometry(0.012 * S, 10, 8), matLens, false);
    flirLens.scale.set(1, 1, 0.45);
    flirLens.position.set(0.026 * S, 0.012 * S, 0.068 * S);
    const laserDot = makeMesh('drone_laser_emitter', new THREE.SphereGeometry(0.007 * S, 8, 6), matGlow, false);
    laserDot.position.set(0.026 * S, -0.020 * S, 0.054 * S);
    barrelPitch.add(flirBarrel, flirLens, laserDot);
    flirBarrelGeo.dispose();

    const footCapGeo = makeLatheProfile([
        [0, -0.018 * S], [L.rSkid * 1.25, -0.018 * S], [L.rSkid * 1.25, 0.016 * S], [0, 0.018 * S]
    ], 10);
    footCapGeo.rotateX(Math.PI * 0.5);
    for (const sx of [-1, 1]) {
        const sideTag = sx > 0 ? 'l' : 'r';
        const skidY = -L.bodyY + L.rSkid * 1.25;
        const rail = markNamedPart(makeStrutBetween(
            `drone_skid_rail_${sideTag}`,
            [sx * L.skidHalfW, skidY, -L.skidHalfL],
            [sx * L.skidHalfW, skidY, L.skidHalfL],
            L.rSkid, matCarbon, { embed: 0.008 * S, radialSeg: 10, parent: chassisPivot }
        ));
        rail.castShadow = true;

        for (const sz of [-1, 1]) {
            const legTag = sz > 0 ? 'f' : 'b';
            makeStrutBetween(
                `drone_skid_leg_${sideTag}_${legTag}`,
                [sx * 0.088 * S, -0.036 * S, sz * 0.105 * S],
                [sx * L.skidHalfW, skidY, sz * 0.135 * S],
                [0.012 * S, 0.011 * S], matCarbon, { embed: 0.016 * S, radialSeg: 8, parent: chassisPivot }
            );
            const cap = makeMesh(`drone_skid_foot_${sideTag}_${legTag}`, footCapGeo, matRubber);
            cap.position.set(sx * L.skidHalfW, skidY, sz * L.skidHalfL);
            chassisPivot.add(cap);
        }
    }
    footCapGeo.dispose();

    addSocket('turret_muzzle', barrelPitch, [0.026 * S, -0.020 * S, 0.062 * S], [0, 0, 0], { accepts: ['vfx_muzzle'] });
    addSocket('top_stack', chassisPivot, [0, 0.086 * S, -0.01 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addAutoCollider([mainHull, carapace, batteryPack], { name: 'col_drone_hull', type: 'box', parentNode: chassisPivot, layer: 'mechanism' });
    addCollider({
        name: 'col_drone_rotor_plane',
        type: 'box',
        parentNode: chassisPivot,
        center: [0, L.motorY + 0.030 * S, 0],
        halfExtents: [L.armX + L.rGuard, 0.045 * S, L.armZ + L.rGuard],
        layer: 'mechanism'
    });
    addCollider({
        name: 'col_drone_gimbal',
        type: 'sphere',
        parentNode: turretYaw,
        center: [0, -0.062 * S, 0.01 * S],
        radius: 0.072 * S,
        layer: 'mechanism'
    });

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