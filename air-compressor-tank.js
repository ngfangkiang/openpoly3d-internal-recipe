// Asset: air_compressor_tank | Pack: factory_pack | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16C_precision_machinery | Rig: rotary_mechanism (flywheel + motor pulley + valve)
export const meta = {
    id: 'air_compressor_tank',
    name: 'Air Compressor Tank',
    pack: 'factory_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.05, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'pipe_ports'],
    sceneTags: ['compressor', 'tank', 'air', 'pneumatic', 'factory', 'workshop', 'machinery', 'industrial'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'workshop_red', options: ['workshop_red', 'hazard_yellow', 'cobalt_industrial'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        tankLength: { type: 'number', group: 'proportion', default: 1.12, min: 0.95, max: 1.35, step: 0.05 },
        hasHoseReel: { type: 'boolean', group: 'structure', default: true },
        hasValveWheel: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Workshop Red 150 PSI', values: { colorway: 'workshop_red', accentColor: '', tankLength: 1.12, hasHoseReel: true, hasValveWheel: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Portable Tank', values: { colorway: 'cobalt_industrial', accentColor: '', tankLength: 0.95, hasHoseReel: false, hasValveWheel: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Heavy Hazard Twin-Stage', values: { colorway: 'hazard_yellow', accentColor: '', tankLength: 1.32, hasHoseReel: true, hasValveWheel: true, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Night Shift Active Unit', values: { colorway: 'workshop_red', accentColor: '#00E5FF', tankLength: 1.15, hasHoseReel: true, hasValveWheel: false, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Clean Cobalt Manifold', values: { colorway: 'cobalt_industrial', accentColor: '#FF9E2C', tankLength: 1.05, hasHoseReel: false, hasValveWheel: true, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['pneumatic_impact_wrench', 'industrial_welding_cart', 'hydraulic_shop_press', 'factory_pipe_manifold'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal,
        makeRoundedBox, makeLatheProfile, makeTaperedTube,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['workshop_red', 'hazard_yellow', 'cobalt_industrial'], 'workshop_red');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const tankLength = clamp(options.tankLength, 0.95, 1.35, 1.12);
    const hasHoseReel = options.hasHoseReel !== undefined ? Boolean(options.hasHoseReel) : true;
    const hasValveWheel = options.hasValveWheel !== undefined ? Boolean(options.hasValveWheel) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, tankLength, hasHoseReel, hasValveWheel, nightMode, scale: S });

    inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: '16C_precision_machinery', rigClass: 'rotary_mechanism',
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        workshop_red: { tank: '#C93B3B', iron: '#3A414A', metal: '#B8C4D0', brass: '#D4A24C', copper: '#C87846', rubber: '#262A30', hose: '#E07A2F', glow: '#3FB950' },
        hazard_yellow: { tank: '#DFA32A', iron: '#343A42', metal: '#C2CCD6', brass: '#D8A950', copper: '#C27442', rubber: '#22262C', hose: '#C93B3B', glow: '#FF9E2C' },
        cobalt_industrial: { tank: '#2F6FD6', iron: '#38404A', metal: '#C6D0DA', brass: '#D4A24C', copper: '#C47644', rubber: '#24282E', hose: '#DFA32A', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.workshop_red;
    const glowHex = resolveHex(accentColor, pal.glow);

    const rWheel = 0.16 * S;
    const skidBotY = rWheel + 0.03 * S;
    const skidH = 0.055 * S;
    const skidTopY = skidBotY + skidH;
    const rTank = 0.255 * S;
    const tankHalfL = tankLength * 0.5 * S;
    const tankY = skidTopY + rTank + 0.045 * S;
    const deckY = tankY + rTank + 0.048 * S;
    const deckH = 0.044 * S;
    const deckTopY = deckY + deckH * 0.5;
    const pumpX = -0.22 * S;
    const motorX = 0.24 * S;
    const pulleyY = deckTopY + 0.185 * S;
    const flywheelZ = 0.225 * S;

    const L = strictLayout({
        S, rWheel, skidBotY, skidH, skidTopY, rTank, tankHalfL, tankY,
        deckW: Math.max(0.78 * S, tankLength * 0.68 * S), deckH, deckD: 0.36 * S, deckY, deckTopY,
        skidW: tankLength * 0.78 * S, skidD: 0.44 * S,
        wheelX: -tankHalfL * 0.58, wheelTrackHalf: 0.265 * S,
        footX: tankHalfL * 0.58, footZ: 0.165 * S,
        pumpX, motorX, pulleyY, flywheelZ,
        rFlywheel: 0.165 * S, rPulley: 0.072 * S, rMotor: 0.132 * S, rGauge: 0.056 * S, rValve: 0.068 * S,
        hasHoseReel, hasValveWheel
    });

    const matTank = makeMat('mat_comp_tank', 'primary_surface', {
        color: pal.tank, roughness: 0.34, metalness: 0.28, hdrMetalness: 0.48,
        clearcoat: 0.35, clearcoatRoughness: 0.24, microKind: 'panel_lines'
    });
    const matIron = makeMat('mat_comp_iron', 'secondary_trim', {
        color: pal.iron, roughness: 0.44, metalness: 0.48, hdrMetalness: 0.78, microKind: 'metal'
    });
    const matMachined = makeMat('mat_comp_rotary', 'metal_hardware', {
        color: pal.metal, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_z'
    });
    const matBrass = makeMat('mat_comp_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.90
    });
    const matCopper = makeMat('mat_comp_copper', 'metal_hardware', {
        color: pal.copper, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88
    });
    const matRubber = makeMat('mat_comp_rubber', 'secondary_trim', {
        color: pal.rubber, roughness: 0.88, metalness: 0.02, microKind: 'rubber'
    });
    const matHose = makeMat('mat_comp_hose', 'cloth_accent', {
        color: pal.hose, roughness: 0.52, metalness: 0.04, microKind: 'rubber'
    });
    const matGlow = makeMat('mat_comp_status', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.25,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25, nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.workshop_red;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_comp_tank) matByName.mat_comp_tank.color.set(p.tank);
        if (matByName.mat_comp_iron) matByName.mat_comp_iron.color.set(p.iron);
        if (matByName.mat_comp_rotary) matByName.mat_comp_rotary.color.set(p.metal);
        if (matByName.mat_comp_hose) matByName.mat_comp_hose.color.set(p.hose);
        if (matByName.mat_comp_status) {
            matByName.mat_comp_status.color.set(g);
            setDayEmissive(matByName.mat_comp_status, g, 0.25);
            setNightEmissive(matByName.mat_comp_status, g, 1.55);
        }
    });

    // 1. Primary Horizontal Pressurized Tank (watertight hemispherical domes + weld ribs)
    const domeL = L.rTank * 0.72;
    const cylHalf = Math.max(0.18 * S, L.tankHalfL - domeL);
    const tankProfile = [[0, -L.tankHalfL]];
    const domeSteps = 7;
    for (let i = 1; i <= domeSteps; i++) {
        const a = (i / domeSteps) * Math.PI * 0.5;
        tankProfile.push([Math.sin(a) * L.rTank, -cylHalf - Math.cos(a) * domeL]);
    }
    tankProfile.push([L.rTank * 1.022, -cylHalf + 0.015 * S], [L.rTank, -cylHalf + 0.032 * S]);
    tankProfile.push([L.rTank, cylHalf - 0.032 * S], [L.rTank * 1.022, cylHalf - 0.015 * S]);
    for (let i = 0; i < domeSteps; i++) {
        const a = (i / domeSteps) * Math.PI * 0.5;
        tankProfile.push([Math.cos(a) * L.rTank, cylHalf + Math.sin(a) * domeL]);
    }
    tankProfile.push([0, L.tankHalfL]);
    const tankGeo = makeLatheProfile(tankProfile, 24);
    const tankMesh = markNamedPart(makeMesh('comp_pressure_tank', tankGeo, matTank));
    tankMesh.rotation.z = -Math.PI * 0.5;
    tankMesh.position.set(0, L.tankY, 0);
    animGroup.add(tankMesh);
    tankGeo.dispose();

    // Front tank safety nameplate stencil
    const matPlate = makeCanvasDecal('mat_comp_nameplate', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1B2028';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#E6B84C';
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.fillStyle = '#E6B84C';
        ctx2d.fillRect(16, 16, w - 32, 44);
        ctx2d.fillStyle = '#141820';
        ctx2d.font = 'bold 28px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('HIGH PRESSURE AIR', w * 0.5, 48, w - 48);
        ctx2d.fillStyle = '#F0F4F8';
        ctx2d.font = 'bold 46px sans-serif';
        ctx2d.fillText('150 PSI · 60L', w * 0.5, 122, w - 48);
        ctx2d.fillStyle = '#A8B4C2';
        ctx2d.font = 'bold 20px sans-serif';
        ctx2d.fillText('DRAIN DAILY · OIL-LUBE', w * 0.5, 162, w - 48);
    }, { width: 384, height: 192, roughness: 0.42, metalness: 0.12 });
    mountSurfaceDecal('comp_tank_nameplate', tankMesh, matPlate, [0.34 * S, 0.16 * S], {
        face: '+z', offsetUV: [-0.14 * S, -0.02 * S], surfaceOffset: 0.005 * S, conformToSurface: 'auto', parent: animGroup
    });

    // Bottom condensate brass drain petcock
    const drainGeo = makeLatheProfile([[0, 0], [0.028 * S, 0], [0.028 * S, 0.035 * S], [0.016 * S, 0.045 * S], [0.016 * S, 0.075 * S], [0, 0.075 * S]], 10);
    const drainValve = makeMesh('comp_drain_petcock', drainGeo, matBrass);
    drainValve.rotation.x = Math.PI;
    drainValve.position.set(0, L.tankY - L.rTank + 0.012 * S, 0);
    animGroup.add(drainValve);
    drainGeo.dispose();

    // 2. Base Skid Chassis, Saddles, Rear Transport Wheels, Front Feet & Pull Handle
    const skidBase = markNamedPart(makeMesh('comp_skid_frame', bakeConvexEdgeHighlight(makeRoundedBox(L.skidW, L.skidH, L.skidD, 0.014 * S, 2, 2.5)), matIron));
    skidBase.position.set(0, L.skidBotY + L.skidH * 0.5, 0);
    animGroup.add(skidBase);

    const saddleGeo = makeRoundedBox(0.11 * S, 0.16 * S, L.rTank * 1.48, 0.016 * S, 2, 2.5);
    for (const sx of [-1, 1]) {
        const saddle = makeMesh(`comp_tank_saddle_${sx > 0 ? 'f' : 'r'}`, saddleGeo, matIron);
        saddle.position.set(sx * L.tankHalfL * 0.48, L.skidTopY + 0.065 * S, 0);
        animGroup.add(saddle);
    }
    saddleGeo.dispose();

    // Rear wheels + axle + hangers (-X end)
    const axle = makeStrutBetween('comp_rear_axle', [L.wheelX, L.rWheel, -L.wheelTrackHalf - 0.04 * S], [L.wheelX, L.rWheel, L.wheelTrackHalf + 0.04 * S], 0.022 * S, matMachined, { radialSeg: 10, parent: animGroup });
    for (const sz of [-1, 1]) {
        const hanger = makeMesh(`comp_axle_hanger_${sz > 0 ? 'l' : 'r'}`, makeRoundedBox(0.08 * S, L.skidBotY - L.rWheel + 0.04 * S, 0.045 * S, 0.008 * S, 1, 2.6), matIron);
        hanger.position.set(L.wheelX, (L.rWheel + L.skidBotY) * 0.5, sz * (L.skidD * 0.36));
        animGroup.add(hanger);

        const tireGeo = makeLatheProfile([
            [0, -0.046 * S], [L.rWheel * 0.55, -0.046 * S], [L.rWheel * 0.92, -0.044 * S], [L.rWheel, -0.028 * S],
            [L.rWheel, 0.028 * S], [L.rWheel * 0.92, 0.044 * S], [L.rWheel * 0.55, 0.046 * S], [0, 0.046 * S]
        ], 18);
        tireGeo.rotateX(Math.PI * 0.5);
        const tire = markNamedPart(makeMesh(`comp_wheel_tire_${sz > 0 ? 'l' : 'r'}`, tireGeo, matRubber));
        tire.position.set(L.wheelX, L.rWheel, sz * L.wheelTrackHalf);
        animGroup.add(tire);
        tireGeo.dispose();

        const hubGeo = makeLatheProfile([[0, -0.052 * S], [L.rWheel * 0.52, -0.052 * S], [L.rWheel * 0.52, 0.052 * S], [0, 0.052 * S]], 14);
        hubGeo.rotateX(Math.PI * 0.5);
        const hub = makeMesh(`comp_wheel_hub_${sz > 0 ? 'l' : 'r'}`, hubGeo, matMachined);
        hub.position.set(L.wheelX, L.rWheel, sz * L.wheelTrackHalf);
        animGroup.add(hub);
        hubGeo.dispose();
    }

    // Front vibration-damping rubber feet (+X end, flush on y = 0)
    const footH = L.skidBotY + 0.015 * S;
    const footGeo = makeLatheProfile([[0, 0], [0.062 * S, 0], [0.056 * S, 0.035 * S], [0.042 * S, footH], [0, footH]], 12);
    for (const sz of [-1, 1]) {
        const foot = makeMesh(`comp_rubber_foot_${sz > 0 ? 'l' : 'r'}`, footGeo, matRubber);
        foot.position.set(L.footX, 0, sz * L.footZ);
        animGroup.add(foot);
    }
    footGeo.dispose();

    // Tubular pull handle welded at +X tank end
    const handlePts = [
        [L.tankHalfL - 0.14 * S, L.tankY + L.rTank * 0.36, -0.13 * S],
        [L.tankHalfL + 0.13 * S, L.tankY + L.rTank * 0.56, -0.13 * S],
        [L.tankHalfL + 0.16 * S, L.tankY + L.rTank * 0.58, 0],
        [L.tankHalfL + 0.13 * S, L.tankY + L.rTank * 0.56, 0.13 * S],
        [L.tankHalfL - 0.14 * S, L.tankY + L.rTank * 0.36, 0.13 * S]
    ];
    const handleBar = markNamedPart(makeMesh('comp_pull_handle', makeTaperedTube(handlePts, 0.020 * S, 20, 10, { capEnds: true }), matIron));
    const handleGrip = makeMesh('comp_handle_grip', makeRoundedBox(0.052 * S, 0.052 * S, 0.19 * S, 0.018 * S, 2, 2.4), matRubber);
    handleGrip.position.set(L.tankHalfL + 0.155 * S, L.tankY + L.rTank * 0.58, 0);
    animGroup.add(handleBar, handleGrip);

    // 3. Top Mounting Deck, Electric Motor & Twin-Cylinder Compressor Pump
    const deck = markNamedPart(makeMesh('comp_motor_deck', bakeConvexEdgeHighlight(makeRoundedBox(L.deckW, L.deckH, L.deckD, 0.012 * S, 2, 2.55)), matIron));
    deck.position.set(0, L.deckY, 0);
    animGroup.add(deck);

    const riserGeo = makeRoundedBox(0.09 * S, 0.14 * S, L.deckD * 0.82, 0.014 * S, 2, 2.5);
    for (const sx of [-1, 1]) {
        const riser = makeMesh(`comp_deck_riser_${sx > 0 ? 'f' : 'r'}`, riserGeo, matIron);
        riser.position.set(sx * (L.deckW * 0.34), L.deckY - 0.06 * S, 0);
        animGroup.add(riser);
    }
    riserGeo.dispose();

    // Electric Motor (+X side of deck)
    const motorLen = 0.32 * S;
    const motorGeo = makeLatheProfile([
        [0, -motorLen * 0.5], [L.rMotor * 0.82, -motorLen * 0.5], [L.rMotor, -motorLen * 0.40],
        [L.rMotor, motorLen * 0.40], [L.rMotor * 0.82, motorLen * 0.5], [0, motorLen * 0.5]
    ], 18);
    const motorBody = markNamedPart(makeMesh('comp_electric_motor', motorGeo, matIron));
    motorBody.rotation.z = -Math.PI * 0.5;
    motorBody.position.set(L.motorX, L.pulleyY, -0.02 * S);
    animGroup.add(motorBody);
    motorGeo.dispose();

    const motorFoot = makeMesh('comp_motor_mount', makeRoundedBox(0.24 * S, 0.08 * S, 0.22 * S, 0.012 * S, 1, 2.5), matIron);
    motorFoot.position.set(L.motorX, L.deckTopY + 0.03 * S, -0.02 * S);
    const motorJBox = makeMesh('comp_motor_jbox', makeRoundedBox(0.11 * S, 0.075 * S, 0.10 * S, 0.012 * S, 2, 2.5), matIron);
    motorJBox.position.set(L.motorX + 0.02 * S, L.pulleyY + L.rMotor + 0.025 * S, -0.02 * S);
    const motorStatusLed = makeMesh('comp_power_led', new THREE.SphereGeometry(0.018 * S, 10, 8), matGlow, false);
    motorStatusLed.position.set(L.motorX + 0.02 * S, L.pulleyY + L.rMotor + 0.03 * S, 0.035 * S);
    animGroup.add(motorFoot, motorJBox, motorStatusLed);

    // Motor radial cooling fins
    const mFinGeo = makeRoundedBox(0.22 * S, 0.018 * S, 0.026 * S, 0.005 * S, 1, 2.5);
    for (let i = 0; i < 4; i++) {
        const a = -0.75 + i * 0.5;
        const mFin = makeMesh(`comp_motor_fin_${i + 1}`, mFinGeo, matIron);
        mFin.position.set(L.motorX, L.pulleyY + Math.sin(a) * L.rMotor, -0.02 * S - Math.cos(a) * L.rMotor);
        animGroup.add(mFin);
    }
    mFinGeo.dispose();

    // Compressor Pump Crankcase + Twin Finned Cylinders (-X side of deck)
    const crankcase = markNamedPart(makeMesh('comp_pump_crankcase', bakeConvexEdgeHighlight(makeRoundedBox(0.26 * S, 0.17 * S, 0.22 * S, 0.022 * S, 2, 2.5)), matIron));
    crankcase.position.set(L.pumpX, L.deckTopY + 0.095 * S, -0.02 * S);
    animGroup.add(crankcase);

    const cylProfile = [
        [0, 0], [0.056 * S, 0], [0.056 * S, 0.025 * S], [0.072 * S, 0.030 * S], [0.072 * S, 0.044 * S],
        [0.056 * S, 0.048 * S], [0.074 * S, 0.058 * S], [0.074 * S, 0.072 * S], [0.056 * S, 0.076 * S],
        [0.074 * S, 0.088 * S], [0.074 * S, 0.102 * S], [0.058 * S, 0.108 * S], [0.068 * S, 0.125 * S],
        [0.068 * S, 0.165 * S], [0, 0.165 * S]
    ];
    const cylGeo = makeLatheProfile(cylProfile, 16);
    for (const sgn of [-1, 1]) {
        const cyl = markNamedPart(makeMesh(`comp_pump_cylinder_${sgn > 0 ? 'r' : 'l'}`, cylGeo, matIron));
        cyl.position.set(L.pumpX + sgn * 0.062 * S, L.deckTopY + 0.165 * S, -0.02 * S);
        cyl.rotation.z = -sgn * 0.24;
        animGroup.add(cyl);
    }
    cylGeo.dispose();

    // Intake Air Filter Canister on left cylinder
    const filterGeo = makeLatheProfile([[0, 0], [0.052 * S, 0], [0.052 * S, 0.072 * S], [0.044 * S, 0.082 * S], [0, 0.082 * S]], 14);
    const airFilter = makeMesh('comp_intake_filter', filterGeo, matRubber);
    airFilter.rotation.z = Math.PI * 0.5;
    airFilter.position.set(L.pumpX - 0.155 * S, L.deckTopY + 0.29 * S, -0.02 * S);
    const filterNeck = makeStrutBetween('comp_filter_neck', [L.pumpX - 0.095 * S, L.deckTopY + 0.29 * S, -0.02 * S], [L.pumpX - 0.165 * S, L.deckTopY + 0.29 * S, -0.02 * S], 0.018 * S, matBrass, { radialSeg: 8, parent: animGroup });
    animGroup.add(airFilter);
    filterGeo.dispose();

    // Braided Copper Discharge Tube (pump head -> rear check-valve into tank)
    const pipePts = [
        [L.pumpX + 0.09 * S, L.deckTopY + 0.30 * S, -0.04 * S],
        [L.pumpX + 0.08 * S, L.deckTopY + 0.34 * S, -0.18 * S],
        [L.pumpX - 0.02 * S, L.deckY + 0.02 * S, -0.24 * S],
        [L.pumpX - 0.04 * S, L.tankY + L.rTank * 0.65, -L.rTank * 0.72]
    ];
    const dischargePipe = markNamedPart(makeMesh('comp_discharge_pipe', makeTaperedTube(pipePts, 0.016 * S, 18, 10, { capEnds: true }), matCopper));
    const checkValve = makeMesh('comp_check_valve', makeRoundedBox(0.068 * S, 0.068 * S, 0.072 * S, 0.012 * S, 1, 2.5), matBrass);
    checkValve.position.set(L.pumpX - 0.04 * S, L.tankY + L.rTank * 0.65, -L.rTank * 0.70);
    animGroup.add(dischargePipe, checkValve);

    // 4. Rotary Belt-Drive Assembly: Flywheel (`rotor_pivot`) + Motor Pulley (`gear_pivot`) + V-Belt
    makeStrutBetween('comp_pump_shaft', [L.pumpX, L.pulleyY, 0.06 * S], [L.pumpX, L.pulleyY, L.flywheelZ + 0.01 * S], 0.024 * S, matMachined, { radialSeg: 10, parent: animGroup });
    makeStrutBetween('comp_motor_shaft', [L.motorX, L.pulleyY, 0.08 * S], [L.motorX, L.pulleyY, L.flywheelZ + 0.01 * S], 0.018 * S, matMachined, { radialSeg: 10, parent: animGroup });

    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [L.pumpX, L.pulleyY, L.flywheelZ], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['z'],
        limitsDeg: { z: [-360, 360] }, idleMotion: { spinRpm: 42, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const rimGeo = new THREE.TorusGeometry(L.rFlywheel, 0.024 * S, 10, 24);
    rotorPivot.add(markNamedPart(makeMesh('comp_flywheel_rim', rimGeo, matMachined)));
    rimGeo.dispose();
    const fwHubGeo = makeLatheProfile([[0, -0.032 * S], [0.044 * S, -0.032 * S], [0.044 * S, 0.032 * S], [0, 0.032 * S]], 12);
    fwHubGeo.rotateX(Math.PI * 0.5);
    rotorPivot.add(makeMesh('comp_flywheel_hub', fwHubGeo, matIron));
    fwHubGeo.dispose();
    const fwSpokeGeo = makeRoundedBox(L.rFlywheel * 0.92, 0.024 * S, 0.018 * S, 0.006 * S, 1, 2.5);
    for (let i = 0; i < 5; i++) {
        const ang = (i / 5) * Math.PI * 2;
        const sp = makeMesh(`comp_flywheel_spoke_${i + 1}`, fwSpokeGeo, matMachined);
        sp.position.set(Math.cos(ang) * L.rFlywheel * 0.48, Math.sin(ang) * L.rFlywheel * 0.48, 0);
        sp.rotation.z = ang;
        rotorPivot.add(sp);
    }
    fwSpokeGeo.dispose();

    const gearPivot = markNamedPart(mountPivotAtLocal('gear_pivot', animGroup, [L.motorX, L.pulleyY, L.flywheelZ], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['z'],
        limitsDeg: { z: [-360, 360] }, idleMotion: { spinRpm: 84, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const pulGeo = makeLatheProfile([
        [0, -0.028 * S], [L.rPulley, -0.028 * S], [L.rPulley, -0.014 * S], [L.rPulley * 0.82, -0.010 * S],
        [L.rPulley * 0.82, 0.010 * S], [L.rPulley, 0.014 * S], [L.rPulley, 0.028 * S], [0, 0.028 * S]
    ], 16);
    pulGeo.rotateX(Math.PI * 0.5);
    gearPivot.add(markNamedPart(makeMesh('comp_motor_pulley', pulGeo, matMachined)));
    pulGeo.dispose();

    // Closed V-Belt wrapping flywheel & motor pulley
    const beltPts = [];
    const beltSteps = 10;
    const rBeltF = L.rFlywheel * 1.04;
    const rBeltM = L.rPulley * 1.04;
    for (let i = 0; i <= beltSteps; i++) {
        const a = Math.PI * 0.5 + (i / beltSteps) * Math.PI;
        beltPts.push([L.pumpX + Math.cos(a) * rBeltF, L.pulleyY + Math.sin(a) * rBeltF, L.flywheelZ]);
    }
    for (let i = 0; i <= beltSteps; i++) {
        const a = -Math.PI * 0.5 + (i / beltSteps) * Math.PI;
        beltPts.push([L.motorX + Math.cos(a) * rBeltM, L.pulleyY + Math.sin(a) * rBeltM, L.flywheelZ]);
    }
    const vBelt = markNamedPart(makeMesh('comp_drive_belt', makeTaperedTube(beltPts, 0.013 * S, 36, 8, { closed: true, profile: 'strap', aspect: 0.65 }), matRubber));
    animGroup.add(vBelt);

    // 5. Front Pressure Regulator Manifold + Dual Circular PSI Gauges + Optional Valve Wheel
    const manX = 0.24 * S;
    const manY = L.tankY + L.rTank * 0.34;
    const manZ = L.rTank + 0.068 * S;
    makeStrutBetween('comp_manifold_stem', [manX, manY - 0.02 * S, L.rTank - 0.04 * S], [manX, manY, manZ], 0.022 * S, matBrass, { radialSeg: 10, parent: animGroup });
    const manifold = markNamedPart(makeMesh('comp_regulator_manifold', bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.082 * S, 0.088 * S, 0.012 * S, 2, 2.5)), matBrass));
    manifold.position.set(manX, manY, manZ);
    animGroup.add(manifold);

    const matDial = makeCanvasDecal('mat_comp_psi_dial', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#F7F4EA';
        ctx2d.fillRect(0, 0, w, h);
        const cx = w * 0.5;
        const cy = h * 0.5;
        ctx2d.strokeStyle = '#1E242C';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath(); ctx2d.arc(cx, cy, w * 0.44, 0, Math.PI * 2); ctx2d.stroke();
        ctx2d.strokeStyle = '#D93838';
        ctx2d.lineWidth = 14;
        ctx2d.beginPath(); ctx2d.arc(cx, cy, w * 0.36, -0.35, 0.65); ctx2d.stroke();
        for (let t = 0; t <= 8; t++) {
            const ang = Math.PI * 0.78 + (t / 8) * Math.PI * 1.44;
            ctx2d.strokeStyle = '#1E242C';
            ctx2d.lineWidth = 6;
            ctx2d.beginPath();
            ctx2d.moveTo(cx + Math.cos(ang) * w * 0.28, cy + Math.sin(ang) * w * 0.28);
            ctx2d.lineTo(cx + Math.cos(ang) * w * 0.38, cy + Math.sin(ang) * w * 0.38);
            ctx2d.stroke();
        }
        ctx2d.fillStyle = '#1E242C';
        ctx2d.font = 'bold 30px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('PSI', cx, cy + 54, w * 0.5);
        ctx2d.strokeStyle = '#C93B3B';
        ctx2d.lineWidth = 9;
        ctx2d.beginPath(); ctx2d.moveTo(cx, cy); ctx2d.lineTo(cx + w * 0.24, cy - h * 0.18); ctx2d.stroke();
        ctx2d.fillStyle = '#1E242C';
        ctx2d.beginPath(); ctx2d.arc(cx, cy, 12, 0, Math.PI * 2); ctx2d.fill();
    }, { width: 256, height: 256, clipCircle: true, dayEmissive: '#FFF5DC', dayEmissiveIntensity: 0.12, nightEmissive: glowHex, nightEmissiveIntensity: 0.85 });

    const gaugeGeo = makeLatheProfile([
        [0, -0.022 * S], [L.rGauge * 0.92, -0.022 * S], [L.rGauge, -0.014 * S],
        [L.rGauge, 0.018 * S], [L.rGauge * 0.90, 0.024 * S], [0, 0.024 * S]
    ], 18);
    for (const [idx, gx] of [-0.058 * S, 0.058 * S].entries()) {
        const gMesh = markNamedPart(makeMesh(`comp_pressure_gauge_${idx + 1}`, gaugeGeo, matBrass));
        gMesh.rotation.x = Math.PI * 0.5;
        gMesh.position.set(manX + gx, manY + 0.078 * S, manZ + 0.012 * S);
        animGroup.add(gMesh);
        makeStrutBetween(`comp_gauge_stem_${idx + 1}`, [manX + gx, manY + 0.02 * S, manZ + 0.012 * S], [manX + gx, manY + 0.062 * S, manZ + 0.012 * S], 0.012 * S, matBrass, { radialSeg: 8, parent: animGroup });
        mountSurfaceDecal(`comp_gauge_dial_${idx + 1}`, gMesh, matDial, [L.rGauge * 1.54, L.rGauge * 1.54], {
            face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
        });
    }
    gaugeGeo.dispose();

    // Front Quick-Coupler Air Outlet Nozzle
    const couplerGeo = makeLatheProfile([[0, 0], [0.024 * S, 0], [0.024 * S, 0.032 * S], [0.030 * S, 0.036 * S], [0.030 * S, 0.062 * S], [0.016 * S, 0.072 * S], [0, 0.072 * S]], 12);
    const frontCoupler = markNamedPart(makeMesh('comp_quick_coupler', couplerGeo, matBrass));
    frontCoupler.rotation.x = Math.PI * 0.5;
    frontCoupler.position.set(manX, manY - 0.005 * S, manZ + 0.038 * S);
    animGroup.add(frontCoupler);
    couplerGeo.dispose();

    // Optional Regulator Shutoff Valve Wheel (`valve_pivot`)
    if (L.hasValveWheel) {
        const valvePivot = markNamedPart(mountPivotAtLocal('valve_pivot', animGroup, [manX + 0.135 * S, manY, manZ], {
            role: 'valve_wheel', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-360, 360] }
        }));
        makeStrutBetween('comp_valve_stem', [manX + 0.08 * S, manY, manZ], [manX + 0.138 * S, manY, manZ], 0.014 * S, matBrass, { radialSeg: 8, parent: animGroup });
        const vRimGeo = new THREE.TorusGeometry(L.rValve, 0.013 * S, 8, 16);
        vRimGeo.rotateY(Math.PI * 0.5);
        valvePivot.add(makeMesh('comp_valve_rim', vRimGeo, matTank));
        vRimGeo.dispose();
        const vSpokeGeo = makeRoundedBox(0.014 * S, L.rValve * 1.85, 0.014 * S, 0.004 * S, 1, 2.5);
        const vs1 = makeMesh('comp_valve_spoke_1', vSpokeGeo, matIron);
        const vs2 = makeMesh('comp_valve_spoke_2', vSpokeGeo, matIron);
        vs2.rotation.x = Math.PI * 0.5;
        valvePivot.add(vs1, vs2);
        vSpokeGeo.dispose();
    }

    // Optional Coiled Pneumatic Air Hose Reel (structural silhouette toggle)
    if (L.hasHoseReel) {
        const hookX = -L.tankHalfL * 0.52;
        const hookY = L.tankY + 0.04 * S;
        const hookZ = L.rTank + 0.042 * S;
        const hoseBracket = makeMesh('comp_hose_hanger', makeRoundedBox(0.055 * S, 0.11 * S, 0.11 * S, 0.010 * S, 1, 2.5), matIron);
        hoseBracket.position.set(hookX, hookY, hookZ - 0.015 * S);
        animGroup.add(hoseBracket);

        const coilPts = [];
        const turns = 3;
        const segs = 36;
        for (let i = 0; i <= segs; i++) {
            const u = i / segs;
            const ang = u * Math.PI * 2 * turns;
            coilPts.push([
                hookX + Math.cos(ang) * (0.115 * S),
                hookY - 0.105 * S + Math.sin(ang) * (0.115 * S),
                hookZ + 0.018 * S + (u - 0.5) * 0.058 * S
            ]);
        }
        const hoseCoil = markNamedPart(makeMesh('comp_air_hose_coil', makeTaperedTube(coilPts, 0.014 * S, 42, 8, { capEnds: true }), matHose));
        animGroup.add(hoseCoil);
    }

    // Standard Pipe Port Sockets + Analytical Colliders
    addSocket('port_a', animGroup, [manX, manY - 0.005 * S, manZ + 0.112 * S], [0, 0, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [L.pumpX - 0.04 * S, L.tankY + L.rTank * 0.65, -L.rTank - 0.04 * S], [0, Math.PI, 0], { accepts: ['pipe_port'] });

    addAutoCollider([skidBase, tankMesh], { name: 'col_compressor_tank', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider([deck, motorBody, crankcase], { name: 'col_compressor_pump', type: 'box', parentNode: animGroup, layer: 'mechanism' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}