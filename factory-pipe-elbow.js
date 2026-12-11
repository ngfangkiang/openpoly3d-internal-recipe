// Asset: factory_pipe_elbow | Pack: factory_pack | OpenPoly3D V1.0 Recipe
// 90-degree flanged industrial pipe elbow (OD 0.25m) with rotary shutoff valve, pressure gauge pod, and saddle bracket.
// Rig: rotary_mechanism (rotor_pivot) | Sockets: port_a (-Z), port_b (+X) | Align: locked (center pivot).

export const meta = {
    id: 'factory_pipe_elbow',
    name: 'Factory Pipe Elbow',
    pack: 'factory_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.72, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['pipe_ports', 'rotary_machinery', 'modular_piping'],
    sceneTags: ['factory', 'pipe', 'elbow', 'flange', 'valve', 'industrial', 'machinery'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'hazard_yellow', options: ['hazard_yellow', 'factory_steel', 'copper_steam'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        flangeBolts: { type: 'number', group: 'proportion', default: 6, min: 4, max: 8, step: 2 },
        hasValveWheel: { type: 'boolean', group: 'structure', default: true },
        hasGaugePod: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Hazard Yellow Elbow', values: { colorway: 'hazard_yellow', accentColor: '', flangeBolts: 6, hasValveWheel: true, hasGaugePod: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Bare Elbow', values: { colorway: 'factory_steel', accentColor: '', flangeBolts: 4, hasValveWheel: false, hasGaugePod: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Heavy 8-Bolt Steam Elbow', values: { colorway: 'copper_steam', accentColor: '', flangeBolts: 8, hasValveWheel: true, hasGaugePod: true, nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Night Active Telemetry', values: { colorway: 'hazard_yellow', accentColor: '#00E5FF', flangeBolts: 6, hasValveWheel: true, hasGaugePod: true, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Steel Inline Actuator', values: { colorway: 'factory_steel', accentColor: '#FF9E2C', flangeBolts: 6, hasValveWheel: false, hasGaugePod: true, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['factory_pipe_straight', 'factory_pipe_tee', 'factory_pressure_tank', 'factory_steam_manifold'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, lodSeg,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal,
        makeRoundedBox, makeLatheProfile, makeTaperedTube,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['hazard_yellow', 'factory_steel', 'copper_steam'], 'hazard_yellow');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const flangeBolts = clampInt(options.flangeBolts, 4, 8, 6);
    const hasValveWheel = options.hasValveWheel !== undefined ? Boolean(options.hasValveWheel) : true;
    const hasGaugePod = options.hasGaugePod !== undefined ? Boolean(options.hasGaugePod) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, flangeBolts, hasValveWheel, hasGaugePod, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: '16C_precision_machinery', rigClass: 'rotary_mechanism',
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        hazard_yellow: { pipe: '#D89B2B', flange: '#3A414A', brass: '#D4A24C', wheel: '#C93B4B', rubber: '#262A30', glow: '#FF9E2C' },
        factory_steel: { pipe: '#6C7A89', flange: '#343B44', brass: '#B8C4D0', wheel: '#2F6FD6', rubber: '#24282E', glow: '#00E5FF' },
        copper_steam: { pipe: '#A85D3B', flange: '#3E3632', brass: '#D9AE5B', wheel: '#3B8C5A', rubber: '#252322', glow: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.hazard_yellow;
    const glowHex = resolveHex(accentColor, pal.glow);

    const bendR = 0.42 * S;
    const stubLen = 0.14 * S;
    const midOff = bendR * (1 - Math.SQRT1_2);

    const L = strictLayout({
        S,
        rPipe: 0.125 * S,
        rFlange: 0.195 * S,
        rBoltCircle: 0.162 * S,
        rWheel: 0.165 * S,
        rGauge: 0.086 * S,
        flangeThick: 0.064 * S,
        bendR,
        stubLen,
        armLen: bendR + stubLen,
        midX: midOff,
        midZ: -midOff,
        valvePivotY: 0.125 * S + 0.168 * S,
        saddleY: -0.125 * S - 0.068 * S,
        flangeBolts,
        hasValveWheel,
        hasGaugePod
    });

    const matPipe = makeMat('mat_pipe_body', 'primary_surface', {
        color: pal.pipe, roughness: 0.44, metalness: 0.40, hdrMetalness: 0.72,
        microKind: 'panel_lines', weathering: roleProfile.weatheringPreset || 'subtle'
    });
    const matFlange = makeMat('mat_pipe_flange', 'metal_hardware', {
        color: pal.flange, roughness: 0.38, metalness: 0.54, hdrMetalness: 0.86,
        weathering: roleProfile.weatheringPreset || 'subtle'
    });
    const matBrass = makeMat('mat_pipe_brass', 'secondary_trim', {
        color: pal.brass, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
    });
    const matWheel = makeMat('mat_pipe_wheel', 'secondary_trim', {
        color: pal.wheel, roughness: 0.28, metalness: 0.42, hdrMetalness: 0.74, aoAxis: 'radial_y'
    });
    const matWheelHub = makeMat('mat_pipe_wheel_hub', 'metal_hardware', {
        color: pal.flange, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88, aoAxis: 'radial_y'
    });
    const matRubber = makeMat('mat_pipe_rubber', 'stone_mineral', {
        color: pal.rubber, roughness: 0.88, metalness: 0.02, microKind: 'rubber'
    });
    const matBore = makeMat('mat_pipe_bore', 'primary_surface', {
        color: '#12151A', roughness: 0.92, metalness: 0.02
    });
    const matGlass = makeMat('mat_pipe_glass', 'glass_clear', {
        color: '#9AD8F5', roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.34, depthWrite: false
    });
    const matGlow = makeMat('mat_pipe_beacon', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.hazard_yellow;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_pipe_body) matByName.mat_pipe_body.color.set(p.pipe);
        if (matByName.mat_pipe_flange) matByName.mat_pipe_flange.color.set(p.flange);
        if (matByName.mat_pipe_brass) matByName.mat_pipe_brass.color.set(p.brass);
        if (matByName.mat_pipe_wheel) matByName.mat_pipe_wheel.color.set(p.wheel);
        if (matByName.mat_pipe_wheel_hub) matByName.mat_pipe_wheel_hub.color.set(p.flange);
        if (matByName.mat_pipe_rubber) matByName.mat_pipe_rubber.color.set(p.rubber);
        if (matByName.mat_pipe_beacon) {
            matByName.mat_pipe_beacon.color.set(g);
            setDayEmissive(matByName.mat_pipe_beacon, g, 0.28);
            setNightEmissive(matByName.mat_pipe_beacon, g, 1.55);
        }
    });

    // Primary 90-degree swept pipe elbow (Port A: -Z -> Port B: +X)
    const elbowPts = [[0, 0, -L.armLen + 0.025 * S]];
    const arcSteps = 12;
    for (let i = 0; i <= arcSteps; i++) {
        const theta = Math.PI - (i / arcSteps) * (Math.PI * 0.5);
        elbowPts.push([L.bendR + L.bendR * Math.cos(theta), 0, -L.bendR + L.bendR * Math.sin(theta)]);
    }
    elbowPts.push([L.armLen - 0.025 * S, 0, 0]);

    const pipeGeo = makeTaperedTube(elbowPts, L.rPipe, {
        tubularSeg: lodSeg(28, 16), radialSeg: lodSeg(18, 12), profile: 'round', capEnds: true
    });
    const pipeBody = markNamedPart(makeMesh('pipe_elbow_body', pipeGeo, matPipe));
    animGroup.add(pipeBody);
    pipeGeo.dispose();

    // Sculpted reinforcement collars along the elbow (mid apex + both ends)
    const collarMidGeo = new THREE.TorusGeometry(L.rPipe + 0.010 * S, 0.022 * S, 8, lodSeg(20, 12));
    const collarMid = markNamedPart(makeMesh('pipe_weld_collar_mid', collarMidGeo, matBrass));
    collarMid.position.set(L.midX, 0, L.midZ);
    collarMid.rotation.y = Math.PI * 0.25;
    animGroup.add(collarMid);
    collarMidGeo.dispose();

    const collarEndGeo = new THREE.TorusGeometry(L.rPipe + 0.008 * S, 0.018 * S, 8, lodSeg(18, 12));
    const collarA = makeMesh('pipe_weld_collar_a', collarEndGeo, matFlange);
    collarA.position.set(0, 0, -L.bendR);
    const collarB = makeMesh('pipe_weld_collar_b', collarEndGeo, matFlange);
    collarB.position.set(L.bendR, 0, 0);
    collarB.rotation.y = Math.PI * 0.5;
    animGroup.add(collarA, collarB);
    collarEndGeo.dispose();

    // Heavy bolted end flanges (Port A at -Z, Port B at +X)
    const flangeGeo = makeLatheProfile([
        [0, 0],
        [L.rPipe * 1.18, 0],
        [L.rPipe * 1.18, 0.018 * S],
        [L.rFlange, 0.018 * S],
        [L.rFlange, 0.054 * S],
        [L.rPipe * 1.12, 0.054 * S],
        [L.rPipe * 1.12, L.flangeThick],
        [0, L.flangeThick]
    ], lodSeg(20, 12));
    const flangeA = markNamedPart(makeMesh('pipe_flange_a', flangeGeo, matFlange));
    flangeA.rotation.x = -Math.PI * 0.5;
    flangeA.position.set(0, 0, -L.armLen + L.flangeThick);
    const flangeB = markNamedPart(makeMesh('pipe_flange_b', flangeGeo, matFlange));
    flangeB.rotation.z = -Math.PI * 0.5;
    flangeB.position.set(L.armLen - L.flangeThick, 0, 0);
    animGroup.add(flangeA, flangeB);
    flangeGeo.dispose();

    // Rubber sealing gaskets & dark hollow pipe bore recesses
    const gasketGeo = new THREE.TorusGeometry(L.rPipe * 0.96, 0.011 * S, 8, lodSeg(18, 12));
    const gasketA = makeMesh('pipe_gasket_a', gasketGeo, matRubber);
    gasketA.position.set(0, 0, -L.armLen - 0.002 * S);
    const gasketB = makeMesh('pipe_gasket_b', gasketGeo, matRubber);
    gasketB.rotation.y = Math.PI * 0.5;
    gasketB.position.set(L.armLen + 0.002 * S, 0, 0);
    animGroup.add(gasketA, gasketB);
    gasketGeo.dispose();

    const boreGeo = makeLatheProfile([
        [0, 0], [L.rPipe * 0.78, 0], [L.rPipe * 0.78, 0.008 * S], [0, 0.008 * S]
    ], lodSeg(16, 10));
    const boreA = makeMesh('pipe_bore_a', boreGeo, matBore, false);
    boreA.rotation.x = -Math.PI * 0.5;
    boreA.position.set(0, 0, -L.armLen + 0.002 * S);
    const boreB = makeMesh('pipe_bore_b', boreGeo, matBore, false);
    boreB.rotation.z = -Math.PI * 0.5;
    boreB.position.set(L.armLen - 0.002 * S, 0, 0);
    animGroup.add(boreA, boreB);
    boreGeo.dispose();

    // Parameterized chunky hex flange bolts around both ports
    const boltGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.028 * S], [0.017 * S, -0.028 * S], [0.017 * S, 0.028 * S], [0, 0.028 * S]
    ], 6));
    for (let i = 0; i < L.flangeBolts; i++) {
        const ang = (i / L.flangeBolts) * Math.PI * 2 + Math.PI / L.flangeBolts;
        const c = Math.cos(ang) * L.rBoltCircle;
        const s = Math.sin(ang) * L.rBoltCircle;

        const boltA = makeMesh(`flange_bolt_a_${i + 1}`, boltGeo, matBrass);
        boltA.rotation.x = Math.PI * 0.5;
        boltA.position.set(c, s, -L.armLen + 0.036 * S);
        animGroup.add(boltA);

        const boltB = makeMesh(`flange_bolt_b_${i + 1}`, boltGeo, matBrass);
        boltB.rotation.z = Math.PI * 0.5;
        boltB.position.set(L.armLen - 0.036 * S, s, c);
        animGroup.add(boltB);
    }
    boltGeo.dispose();

    // Lower structural saddle clamp, twin gusset ribs & matte rubber isolator foot
    const saddleBase = markNamedPart(makeMesh('pipe_saddle_bracket', bakeConvexEdgeHighlight(makeRoundedBox(0.28 * S, 0.11 * S, 0.22 * S, 0.016 * S, 2, 2.5)), matFlange));
    saddleBase.position.set(L.midX, L.saddleY, L.midZ);
    animGroup.add(saddleBase);

    const rubberPad = makeMesh('pipe_rubber_isolator', makeRoundedBox(0.31 * S, 0.028 * S, 0.25 * S, 0.008 * S, 1, 2.5), matRubber);
    rubberPad.position.set(L.midX, L.saddleY - 0.064 * S, L.midZ);
    animGroup.add(rubberPad);

    const gussetGeo = makeRoundedBox(0.034 * S, 0.12 * S, 0.18 * S, 0.008 * S, 1, 2.5);
    for (const [gi, gx] of [[-1, -0.095 * S], [1, 0.095 * S]]) {
        const gusset = makeMesh(`pipe_saddle_gusset_${gi < 0 ? 'r' : 'l'}`, gussetGeo, matFlange);
        gusset.position.set(L.midX + gx, L.saddleY + 0.055 * S, L.midZ);
        animGroup.add(gusset);
    }
    gussetGeo.dispose();

    // Flow-direction & pressure-rating stencil plate on front of saddle bracket
    const flowPlate = markNamedPart(makeMesh('pipe_flow_plate', makeRoundedBox(0.22 * S, 0.084 * S, 0.018 * S, 0.005 * S, 1, 2.6), matFlange));
    flowPlate.position.set(L.midX, L.saddleY, L.midZ + 0.114 * S);
    animGroup.add(flowPlate);

    const matFlowDecal = makeCanvasDecal('mat_pipe_flow_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1C2026';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = '#E5A92E';
        ctx2d.fillRect(0, 0, w, 16);
        ctx2d.fillRect(0, h - 16, w, 16);
        ctx2d.fillStyle = '#F2F5F8';
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.14, h * 0.38);
        ctx2d.lineTo(w * 0.64, h * 0.38);
        ctx2d.lineTo(w * 0.64, h * 0.24);
        ctx2d.lineTo(w * 0.86, h * 0.50);
        ctx2d.lineTo(w * 0.64, h * 0.76);
        ctx2d.lineTo(w * 0.64, h * 0.62);
        ctx2d.lineTo(w * 0.14, h * 0.62);
        ctx2d.closePath();
        ctx2d.fill();
        ctx2d.fillStyle = '#181C22';
        ctx2d.font = 'bold 26px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('PN16', w * 0.40, h * 0.51, w * 0.42);
    }, { width: 256, height: 128, roughness: 0.45, metalness: 0.12 });
    mountSurfaceDecal('pipe_flow_decal', flowPlate, matFlowDecal, [0.195 * S, 0.068 * S], {
        face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    // Asymmetric brass drain/bleed valve cock on back-right flank (adds back-3/4 silhouette detail)
    const drainBodyGeo = makeLatheProfile([
        [0, 0], [0.036 * S, 0], [0.036 * S, 0.025 * S], [0.026 * S, 0.035 * S], [0.026 * S, 0.075 * S], [0, 0.075 * S]
    ], 10);
    const drainBody = markNamedPart(makeMesh('pipe_drain_cock', drainBodyGeo, matBrass));
    drainBody.rotation.z = Math.PI * 0.5;
    drainBody.position.set(-L.rPipe + 0.015 * S, -0.02 * S, -L.bendR + 0.02 * S);
    animGroup.add(drainBody);
    drainBodyGeo.dispose();

    const drainLever = makeMesh('pipe_drain_lever', makeRoundedBox(0.020 * S, 0.076 * S, 0.018 * S, 0.005 * S, 1, 2.6), matWheel);
    drainLever.position.set(-L.rPipe - 0.052 * S, 0.008 * S, -L.bendR + 0.02 * S);
    animGroup.add(drainLever);

    // Top valve bonnet & rotary control spindle (rotor_pivot)
    const bonnetGeo = makeLatheProfile([
        [0, 0],
        [0.095 * S, 0],
        [0.095 * S, 0.042 * S],
        [0.064 * S, 0.062 * S],
        [0.058 * S, 0.118 * S],
        [0.072 * S, 0.126 * S],
        [0.072 * S, 0.148 * S],
        [0, 0.148 * S]
    ], lodSeg(16, 10));
    const valveBonnet = markNamedPart(makeMesh('valve_bonnet_housing', bonnetGeo, matFlange));
    valveBonnet.position.set(L.midX, L.rPipe - 0.024 * S, L.midZ);
    animGroup.add(valveBonnet);
    bonnetGeo.dispose();

    const packingNutGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [0.044 * S, 0], [0.044 * S, 0.034 * S], [0, 0.034 * S]
    ], 6));
    const packingNut = makeMesh('valve_packing_nut', packingNutGeo, matBrass);
    packingNut.position.set(L.midX, L.rPipe + 0.122 * S, L.midZ);
    animGroup.add(packingNut);
    packingNutGeo.dispose();

    const valvePivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [L.midX, L.valvePivotY, L.midZ], {
        role: 'valve_wheel', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 10, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));

    const stemHubGeo = makeLatheProfile([
        [0, -0.028 * S], [0.034 * S, -0.028 * S], [0.038 * S, 0.018 * S], [0.024 * S, 0.032 * S], [0, 0.032 * S]
    ], 12);
    valvePivot.add(markNamedPart(makeMesh('valve_stem_hub', stemHubGeo, matWheelHub)));
    stemHubGeo.dispose();

    const stemCapGeo = makeLatheProfile([
        [0, 0.026 * S], [0.020 * S, 0.026 * S], [0.020 * S, 0.044 * S], [0, 0.044 * S]
    ], 6);
    valvePivot.add(makeMesh('valve_stem_nut', stemCapGeo, matWheel));
    stemCapGeo.dispose();

    if (L.hasValveWheel) {
        const rimGeo = new THREE.TorusGeometry(L.rWheel, 0.023 * S, 10, lodSeg(22, 14));
        rimGeo.rotateX(Math.PI * 0.5);
        valvePivot.add(markNamedPart(makeMesh('valve_wheel_rim', rimGeo, matWheel)));
        rimGeo.dispose();

        const spokeGeo = makeRoundedBox(L.rWheel * 1.92, 0.022 * S, 0.026 * S, 0.006 * S, 1, 2.6);
        const sp1 = makeMesh('valve_wheel_spoke_1', spokeGeo, matWheelHub);
        const sp2 = makeMesh('valve_wheel_spoke_2', spokeGeo, matWheelHub);
        sp2.rotation.y = Math.PI * 0.5;
        valvePivot.add(sp1, sp2);
        spokeGeo.dispose();

        const handleGeo = makeLatheProfile([
            [0, 0], [0.018 * S, 0], [0.022 * S, 0.045 * S], [0.016 * S, 0.068 * S], [0, 0.068 * S]
        ], 10);
        const wheelHandle = makeMesh('valve_wheel_handle', handleGeo, matWheelHub);
        wheelHandle.position.set(L.rWheel, 0.016 * S, 0);
        valvePivot.add(wheelHandle);
        handleGeo.dispose();
    }

    // Optional front-facing pressure gauge pod & status beacon
    if (L.hasGaugePod) {
        const gX = L.midX - 0.072 * S;
        const gY = 0.036 * S;
        const gZ = L.midZ + 0.195 * S;

        const stalkGeo = makeLatheProfile([
            [0, 0], [0.024 * S, 0], [0.024 * S, 0.105 * S], [0.034 * S, 0.115 * S], [0, 0.115 * S]
        ], 10);
        stalkGeo.rotateX(Math.PI * 0.5);
        const gaugeStalk = makeMesh('gauge_stalk', stalkGeo, matBrass);
        gaugeStalk.position.set(gX, gY, L.midZ + 0.078 * S);
        animGroup.add(gaugeStalk);
        stalkGeo.dispose();

        const housingGeo = makeLatheProfile([
            [0, -0.026 * S], [L.rGauge, -0.026 * S], [L.rGauge, 0.026 * S], [0, 0.026 * S]
        ], lodSeg(18, 12));
        housingGeo.rotateX(Math.PI * 0.5);
        const gaugeHousing = markNamedPart(makeMesh('gauge_housing', housingGeo, matFlange));
        gaugeHousing.position.set(gX, gY, gZ);
        animGroup.add(gaugeHousing);
        housingGeo.dispose();

        const bezelGeo = new THREE.TorusGeometry(L.rGauge * 0.96, 0.011 * S, 8, lodSeg(18, 12));
        const gaugeBezel = makeMesh('gauge_bezel', bezelGeo, matBrass);
        gaugeBezel.position.set(gX, gY, gZ + 0.026 * S);
        animGroup.add(gaugeBezel);
        bezelGeo.dispose();

        const matGaugeDial = makeCanvasDecal('mat_pipe_gauge_dial', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#F2EFE6';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = '#242A32';
            ctx2d.lineWidth = 10;
            ctx2d.beginPath();
            ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, Math.PI * 0.75, Math.PI * 2.25);
            ctx2d.stroke();
            ctx2d.strokeStyle = '#D93B3B';
            ctx2d.lineWidth = 12;
            ctx2d.beginPath();
            ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, Math.PI * 1.85, Math.PI * 2.25);
            ctx2d.stroke();
            ctx2d.strokeStyle = '#1A1E24';
            ctx2d.lineWidth = 10;
            ctx2d.beginPath();
            ctx2d.moveTo(w * 0.5, h * 0.5);
            ctx2d.lineTo(w * 0.74, h * 0.30);
            ctx2d.stroke();
            ctx2d.fillStyle = '#1A1E24';
            ctx2d.beginPath();
            ctx2d.arc(w * 0.5, h * 0.5, 16, 0, Math.PI * 2);
            ctx2d.fill();
            ctx2d.font = 'bold 28px sans-serif';
            ctx2d.textAlign = 'center';
            ctx2d.fillText('BAR', w * 0.5, h * 0.78, w * 0.5);
        }, {
            width: 256, height: 256, clipCircle: true,
            dayEmissive: glowHex, dayEmissiveIntensity: 0.12,
            nightEmissive: glowHex, nightEmissiveIntensity: 0.85, nightUseAccent: true
        });
        mountSurfaceDecal('gauge_dial_decal', gaugeHousing, matGaugeDial, [L.rGauge * 1.66, L.rGauge * 1.66], {
            face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
        });

        const lensGeo = new THREE.SphereGeometry(L.rGauge * 0.88, 14, 8, 0, Math.PI * 2, 0, Math.PI * 0.35);
        lensGeo.rotateX(Math.PI * 0.5);
        const gaugeGlass = makeMesh('gauge_glass_lens', lensGeo, matGlass, false);
        gaugeGlass.position.set(gX, gY, gZ - 0.018 * S);
        animGroup.add(gaugeGlass);
        lensGeo.dispose();

        const beaconBaseGeo = makeLatheProfile([
            [0, 0], [0.032 * S, 0], [0.032 * S, 0.022 * S], [0.024 * S, 0.032 * S], [0, 0.032 * S]
        ], 10);
        const beaconBase = makeMesh('pipe_beacon_base', beaconBaseGeo, matFlange);
        beaconBase.position.set(gX, gY + L.rGauge - 0.006 * S, gZ);
        const beaconDome = markNamedPart(makeMesh('pipe_status_beacon', new THREE.SphereGeometry(0.026 * S, 10, 8), matGlow, false));
        beaconDome.position.set(gX, gY + L.rGauge + 0.034 * S, gZ);
        animGroup.add(beaconBase, beaconDome);
        beaconBaseGeo.dispose();
    }

    // Standard pipe_port sockets at exact flange faces (-Z and +X)
    addSocket('port_a', animGroup, [0, 0, -L.armLen], [0, Math.PI, 0], { accepts: ['pipe_port'], provides: 'pipe_port' });
    addSocket('port_b', animGroup, [L.armLen, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'], provides: 'pipe_port' });

    // Analytical physics colliders
    addAutoCollider([pipeBody, flangeA, flangeB, saddleBase], { name: 'col_pipe_elbow_body', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    if (L.hasValveWheel) {
        addAutoCollider(valvePivot, { name: 'col_pipe_valve_wheel', type: 'box', parentNode: valvePivot, layer: 'mechanism' });
    }

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, subArchetype: meta.subArchetype,
        rigClass: meta.rigClass, pivot: meta.pivot, shading: meta.shading,
        alignMode: 'locked', rigMetrics: {}
    });
}