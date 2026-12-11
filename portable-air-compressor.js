// Asset: portable_air_compressor | Pack: factory_pack | OpenPoly3D V1.0 Recipe
export const meta = {
    id: 'portable_air_compressor',
    name: 'Portable Air Compressor',
    pack: 'factory_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.95, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'pipe_ports'],
    sceneTags: ['compressor', 'air_compressor', 'pneumatic', 'workshop', 'factory', 'machinery', 'industrial'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'workshop_red', options: ['workshop_red', 'safety_yellow', 'industrial_blue'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        tankLength: { type: 'number', group: 'proportion', default: 1.0, min: 0.80, max: 1.25, step: 0.05 },
        hasHoseReel: { type: 'boolean', group: 'structure', default: true },
        hasRollCage: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.20, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Workshop Red 150 PSI', values: { colorway: 'workshop_red', accentColor: '', tankLength: 1.0, hasHoseReel: true, hasRollCage: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Blue Jobsite', values: { colorway: 'industrial_blue', accentColor: '', tankLength: 0.80, hasHoseReel: false, hasRollCage: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Heavy Yellow Twin-Stage', values: { colorway: 'safety_yellow', accentColor: '', tankLength: 1.25, hasHoseReel: true, hasRollCage: true, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Night Active Compressor', values: { colorway: 'workshop_red', accentColor: '#00E5FF', tankLength: 1.05, hasHoseReel: true, hasRollCage: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Open-Top Hose Rig', values: { colorway: 'safety_yellow', accentColor: '#FF9E2C', tankLength: 1.10, hasHoseReel: true, hasRollCage: false, nightMode: false, scale: 0.95 } }
    },
    relatedAssets: ['pneumatic_impact_wrench', 'industrial_welding_cart', 'workshop_tool_chest', 'portable_power_generator'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal,
        makeRoundedBox, makeCogPoints, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['workshop_red', 'safety_yellow', 'industrial_blue'], 'workshop_red');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const tankLength = clamp(options.tankLength, 0.80, 1.25, 1.0);
    const hasHoseReel = options.hasHoseReel !== undefined ? Boolean(options.hasHoseReel) : true;
    const hasRollCage = options.hasRollCage !== undefined ? Boolean(options.hasRollCage) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.20, 1.0);

    setAppliedOptions({ colorway, accentColor, tankLength, hasHoseReel, hasRollCage, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        workshop_red: { tank: '#C93B4B', trim: '#2E343E', hose: '#E86F2C', glow: '#3FB950' },
        safety_yellow: { tank: '#D9A026', trim: '#2A2F38', hose: '#D9483B', glow: '#00E5FF' },
        industrial_blue: { tank: '#2F6FD6', trim: '#323A46', hose: '#F2B134', glow: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.workshop_red;
    const glowHex = resolveHex(accentColor, pal.glow);

    const tankL = 0.88 * tankLength * S;
    const rTank = 0.205 * S;
    const rWheel = 0.145 * S;
    const tankY = 0.135 * S + rTank;
    const deckY = tankY + rTank + 0.018 * S;
    const L = strictLayout({
        S,
        tankL,
        tankHalfL: tankL * 0.5,
        rTank,
        tankY,
        rWheel,
        wheelW: 0.068 * S,
        axleZ: -tankL * 0.30,
        wheelX: rTank + 0.075 * S,
        footZ: tankL * 0.30,
        footX: 0.115 * S,
        footH: 0.052 * S,
        deckY,
        deckW: 0.34 * S,
        deckD: tankL * 0.70,
        deckH: 0.028 * S,
        rMotor: 0.115 * S,
        motorZ: -tankL * 0.14,
        motorY: deckY + 0.132 * S,
        pumpZ: tankL * 0.14,
        pumpY: deckY + 0.125 * S,
        rFlywheel: 0.135 * S,
        rPulley: 0.068 * S,
        driveX: 0.185 * S,
        rGauge: 0.052 * S,
        rHose: 0.013 * S,
        smooth: roleProfile.smoothness || 2.45
    });

    const matTank = makeMat('mat_comp_tank', 'primary_surface', {
        color: pal.tank, roughness: 0.34, metalness: 0.28, hdrMetalness: 0.55,
        clearcoat: 0.25, clearcoatRoughness: 0.32
    });
    const matIron = makeMat('mat_comp_iron', 'secondary_trim', {
        color: pal.trim, roughness: 0.44, metalness: 0.48, hdrMetalness: 0.78,
        microKind: 'panel_lines'
    });
    const matSteel = makeMat('mat_comp_steel', 'metal_hardware', {
        color: '#B8C4D0', roughness: 0.24, metalness: 0.56, hdrMetalness: 0.88
    });
    const matFlywheel = makeMat('mat_comp_flywheel', 'metal_hardware', {
        color: '#C2CDD8', roughness: 0.24, metalness: 0.56, hdrMetalness: 0.88,
        aoAxis: 'radial_x'
    });
    const matBrass = makeMat('mat_comp_brass', 'metal_hardware', {
        color: '#D4A24C', roughness: 0.22, metalness: 0.58, hdrMetalness: 0.90
    });
    const matCopper = makeMat('mat_comp_copper', 'metal_hardware', {
        color: '#C87846', roughness: 0.26, metalness: 0.56, hdrMetalness: 0.86
    });
    const matRubber = makeMat('mat_comp_rubber', 'secondary_trim', {
        color: '#23272E', roughness: 0.88, metalness: 0.02, microKind: 'rubber'
    });
    const matHose = makeMat('mat_comp_hose', 'cloth_accent', {
        color: pal.hose, roughness: 0.62, metalness: 0.04, microKind: 'rubber'
    });
    const matGlow = makeMat('mat_comp_led', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.60 : 0.32,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.32,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.60, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.workshop_red;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_comp_tank) matByName.mat_comp_tank.color.set(p.tank);
        if (matByName.mat_comp_iron) matByName.mat_comp_iron.color.set(p.trim);
        if (matByName.mat_comp_hose) matByName.mat_comp_hose.color.set(p.hose);
        if (matByName.mat_comp_led) {
            matByName.mat_comp_led.color.set(g);
            setDayEmissive(matByName.mat_comp_led, g, 0.32);
            setNightEmissive(matByName.mat_comp_led, g, 1.60);
        }
    });

    // 1. Primary Horizontal Pressure Receiver Tank (along Z)
    const domeLen = 0.11 * S;
    const cylHalf = Math.max(0.18 * S, L.tankHalfL - domeLen);
    const tankProfile = [
        [0, -L.tankHalfL],
        [L.rTank * 0.48, -L.tankHalfL + domeLen * 0.14],
        [L.rTank * 0.84, -L.tankHalfL + domeLen * 0.45],
        [L.rTank * 0.98, -cylHalf - 0.015 * S],
        [L.rTank, -cylHalf],
        [L.rTank, cylHalf],
        [L.rTank * 0.98, cylHalf + 0.015 * S],
        [L.rTank * 0.84, L.tankHalfL - domeLen * 0.45],
        [L.rTank * 0.48, L.tankHalfL - domeLen * 0.14],
        [0, L.tankHalfL]
    ];
    const tankGeo = makeLatheProfile(tankProfile, 24);
    tankGeo.rotateX(Math.PI * 0.5);
    const tankMesh = markNamedPart(makeMesh('comp_air_tank', tankGeo, matTank));
    tankMesh.position.set(0, L.tankY, 0);
    animGroup.add(tankMesh);
    tankGeo.dispose();

    const weldGeo = new THREE.TorusGeometry(L.rTank + 0.004 * S, 0.007 * S, 8, 24);
    for (const [idx, sz] of [-1, 1].entries()) {
        const weld = makeMesh(`comp_tank_weld_${idx === 0 ? 'b' : 'f'}`, weldGeo, matTank);
        weld.position.set(0, L.tankY, sz * cylHalf);
        animGroup.add(weld);
    }
    weldGeo.dispose();

    const matBadge = makeCanvasDecal('mat_comp_badge', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1E232B';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = '#E8A838';
        ctx2d.fillRect(0, 0, w, h * 0.22);
        ctx2d.fillStyle = '#181C24';
        ctx2d.font = 'bold 34px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('CAUTION 150 PSI', w * 0.5, h * 0.16, w * 0.90);
        ctx2d.fillStyle = '#EEF5FB';
        ctx2d.font = 'bold 46px sans-serif';
        ctx2d.fillText('AIR PRO V2', w * 0.5, h * 0.58, w * 0.90);
        ctx2d.fillStyle = '#B8C4D0';
        ctx2d.font = '24px sans-serif';
        ctx2d.fillText('24L PORTABLE RECEIVER', w * 0.5, h * 0.84, w * 0.90);
    }, { width: 512, height: 256, roughness: 0.42, metalness: 0.10 });
    mountSurfaceDecal('comp_tank_badge', tankMesh, matBadge, [0.28 * S, 0.14 * S], {
        face: '+x', offsetUV: [0, 0], surfaceOffset: 0.005 * S, conformToSurface: 'auto', parent: animGroup
    });

    // 2. Undercarriage: Rear Wheels, Axle, Front Rubber Feet & Drain Cock
    const axleMesh = makeStrutBetween('comp_rear_axle', [-L.wheelX, L.rWheel, L.axleZ], [L.wheelX, L.rWheel, L.axleZ], 0.016 * S, matSteel, { embed: 0.02 * S, parent: animGroup });
    markNamedPart(axleMesh);

    const tireProfile = [
        [0, -L.wheelW * 0.44],
        [L.rWheel * 0.62, -L.wheelW * 0.44],
        [L.rWheel * 0.94, -L.wheelW * 0.48],
        [L.rWheel, -L.wheelW * 0.34],
        [L.rWheel, L.wheelW * 0.34],
        [L.rWheel * 0.94, L.wheelW * 0.48],
        [L.rWheel * 0.62, L.wheelW * 0.44],
        [0, L.wheelW * 0.44]
    ];
    const tireGeo = makeLatheProfile(tireProfile, 20);
    tireGeo.rotateZ(-Math.PI * 0.5);
    const rimGeo = makeLatheProfile([
        [0, -L.wheelW * 0.48],
        [L.rWheel * 0.56, -L.wheelW * 0.48],
        [L.rWheel * 0.56, L.wheelW * 0.48],
        [0, L.wheelW * 0.48]
    ], 16);
    rimGeo.rotateZ(-Math.PI * 0.5);
    const hubCapGeo = makeLatheProfile([
        [0, 0],
        [L.rWheel * 0.22, 0],
        [L.rWheel * 0.20, 0.018 * S],
        [0, 0.022 * S]
    ], 12);

    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const tire = markNamedPart(makeMesh(`comp_wheel_tire_${tag}`, tireGeo, matRubber));
        tire.position.set(sx * L.wheelX, L.rWheel, L.axleZ);
        const rim = makeMesh(`comp_wheel_rim_${tag}`, rimGeo, matSteel);
        rim.position.set(sx * L.wheelX, L.rWheel, L.axleZ);
        const cap = makeMesh(`comp_wheel_hub_${tag}`, hubCapGeo, matBrass);
        cap.rotation.z = -sx * Math.PI * 0.5;
        cap.position.set(sx * (L.wheelX + L.wheelW * 0.45), L.rWheel, L.axleZ);
        animGroup.add(tire, rim, cap);

        makeStrutBetween(`comp_axle_bracket_${tag}`,
            [sx * (L.rTank * 0.62), L.rWheel, L.axleZ],
            [sx * (L.rTank * 0.58), L.tankY - L.rTank * 0.42, L.axleZ],
            0.020 * S, matIron, { embed: 0.02 * S, parent: animGroup }
        );
    }
    tireGeo.dispose();
    rimGeo.dispose();
    hubCapGeo.dispose();

    const footPadGeo = makeLatheProfile([
        [0, 0], [0.044 * S, 0], [0.040 * S, L.footH * 0.72], [0.030 * S, L.footH], [0, L.footH]
    ], 14);
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const pad = makeMesh(`comp_front_foot_${tag}`, footPadGeo, matRubber);
        pad.position.set(sx * L.footX, 0, L.footZ);
        animGroup.add(pad);
        makeStrutBetween(`comp_foot_strut_${tag}`,
            [sx * L.footX, L.footH * 0.75, L.footZ],
            [sx * L.footX, L.tankY - L.rTank * 0.42, L.footZ],
            0.018 * S, matIron, { embed: 0.018 * S, parent: animGroup }
        );
    }
    footPadGeo.dispose();

    const drainGeo = makeLatheProfile([
        [0, -0.042 * S], [0.014 * S, -0.042 * S], [0.016 * S, -0.022 * S], [0.011 * S, -0.022 * S], [0.011 * S, 0.012 * S], [0, 0.012 * S]
    ], 10);
    const drainValve = makeMesh('comp_drain_valve', drainGeo, matBrass);
    drainValve.position.set(0, L.tankY - L.rTank, L.tankHalfL * 0.22);
    animGroup.add(drainValve);
    drainGeo.dispose();

    // 3. Tubular Front Pull Handle with Knurled Grip
    const hBaseZ = L.tankHalfL - 0.08 * S;
    const hTipZ = L.tankHalfL + 0.24 * S;
    const hTopY = L.deckY + 0.24 * S;
    const handlePts = [
        [-0.125 * S, L.tankY + 0.06 * S, hBaseZ],
        [-0.135 * S, L.tankY + 0.14 * S, hBaseZ + 0.10 * S],
        [-0.135 * S, hTopY, hTipZ],
        [0.135 * S, hTopY, hTipZ],
        [0.135 * S, L.tankY + 0.14 * S, hBaseZ + 0.10 * S],
        [0.125 * S, L.tankY + 0.06 * S, hBaseZ]
    ];
    const handleGeo = makeTaperedTube(handlePts, 0.015 * S, 24, 10, { capEnds: true });
    animGroup.add(markNamedPart(makeMesh('comp_pull_handle', handleGeo, matIron)));
    handleGeo.dispose();

    const gripGeo = makeLatheProfile([
        [0, -0.095 * S], [0.022 * S, -0.095 * S], [0.024 * S, -0.080 * S],
        [0.024 * S, 0.080 * S], [0.022 * S, 0.095 * S], [0, 0.095 * S]
    ], 14);
    gripGeo.rotateZ(-Math.PI * 0.5);
    const handleGrip = makeMesh('comp_handle_grip', gripGeo, matRubber);
    handleGrip.position.set(0, hTopY, hTipZ);
    animGroup.add(handleGrip);
    gripGeo.dispose();

    // 4. Top Motor Saddle Plate & Mounting Cradles
    const deckMesh = markNamedPart(makeMesh('comp_motor_deck', bakeConvexEdgeHighlight(makeRoundedBox(L.deckW, L.deckH, L.deckD, 0.010 * S, 2, L.smooth)), matIron));
    deckMesh.position.set(0, L.deckY, 0);
    animGroup.add(deckMesh);

    const cradleGeo = makeRoundedBox(L.deckW * 0.86, 0.055 * S, 0.048 * S, 0.008 * S, 1, 2.5);
    for (const [idx, sz] of [-1, 1].entries()) {
        const cr = makeMesh(`comp_saddle_cradle_${idx === 0 ? 'b' : 'f'}`, cradleGeo, matIron);
        cr.position.set(0, L.deckY - 0.032 * S, sz * L.deckD * 0.34);
        animGroup.add(cr);
    }
    cradleGeo.dispose();

    // 5. Electric Drive Motor (Rear Half of Deck, oriented along X)
    const motorLen = 0.24 * S;
    const motorGeo = makeLatheProfile([
        [0, -motorLen * 0.5], [L.rMotor * 0.84, -motorLen * 0.5],
        [L.rMotor, -motorLen * 0.40], [L.rMotor, motorLen * 0.40],
        [L.rMotor * 0.84, motorLen * 0.5], [0, motorLen * 0.5]
    ], 18);
    motorGeo.rotateZ(-Math.PI * 0.5);
    const motorMesh = markNamedPart(makeMesh('comp_motor_housing', motorGeo, matTank));
    motorMesh.position.set(-0.02 * S, L.motorY, L.motorZ);
    animGroup.add(motorMesh);
    motorGeo.dispose();

    const shroudGeo = makeLatheProfile([
        [0, -0.055 * S], [L.rMotor * 0.92, -0.055 * S], [L.rMotor * 1.04, -0.035 * S],
        [L.rMotor * 1.04, 0.025 * S], [0, 0.025 * S]
    ], 16);
    shroudGeo.rotateZ(-Math.PI * 0.5);
    const motorShroud = makeMesh('comp_motor_shroud', shroudGeo, matIron);
    motorShroud.position.set(-0.02 * S - motorLen * 0.5, L.motorY, L.motorZ);
    animGroup.add(motorShroud);
    shroudGeo.dispose();

    const motorFoot = makeMesh('comp_motor_foot', makeRoundedBox(0.18 * S, 0.048 * S, 0.14 * S, 0.008 * S, 1, 2.5), matIron);
    motorFoot.position.set(-0.02 * S, L.deckY + 0.026 * S, L.motorZ);
    const jBox = makeMesh('comp_motor_jbox', makeRoundedBox(0.088 * S, 0.068 * S, 0.092 * S, 0.010 * S, 1, 2.5), matIron);
    jBox.position.set(-0.02 * S, L.motorY + L.rMotor + 0.018 * S, L.motorZ);
    animGroup.add(motorFoot, jBox);

    const mFinGeo = makeRoundedBox(motorLen * 0.68, 0.014 * S, 0.018 * S, 0.004 * S, 1, 2.6);
    for (let f = 0; f < 4; f++) {
        const ang = -0.65 + f * 0.44;
        const mFin = makeMesh(`comp_motor_fin_${f + 1}`, mFinGeo, matTank);
        mFin.position.set(-0.02 * S, L.motorY + Math.sin(ang) * (L.rMotor + 0.004 * S), L.motorZ - Math.cos(ang) * (L.rMotor + 0.004 * S));
        mFin.rotation.x = ang;
        animGroup.add(mFin);
    }
    mFinGeo.dispose();

    // 6. Cast-Iron Compressor Pump Head, Cooling Fins, Air Filter & Copper Discharge Tube
    const crankcase = markNamedPart(makeMesh('comp_pump_crankcase', bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.14 * S, 0.15 * S, 0.018 * S, 2, L.smooth)), matIron));
    crankcase.position.set(0.01 * S, L.deckY + 0.075 * S, L.pumpZ);
    animGroup.add(crankcase);

    const cylCoreGeo = makeLatheProfile([
        [0, 0], [0.056 * S, 0], [0.056 * S, 0.145 * S], [0, 0.145 * S]
    ], 14);
    const pumpCyl = makeMesh('comp_pump_cylinder', cylCoreGeo, matIron);
    pumpCyl.position.set(0.01 * S, L.deckY + 0.135 * S, L.pumpZ);
    animGroup.add(pumpCyl);
    cylCoreGeo.dispose();

    const pFinGeo = makeRoundedBox(0.145 * S, 0.014 * S, 0.145 * S, 0.006 * S, 1, 2.6);
    for (let i = 0; i < 4; i++) {
        const fin = makeMesh(`comp_pump_fin_${i + 1}`, pFinGeo, matIron);
        fin.position.set(0.01 * S, L.deckY + 0.165 * S + i * 0.028 * S, L.pumpZ);
        animGroup.add(fin);
    }
    pFinGeo.dispose();

    const pumpHead = markNamedPart(makeMesh('comp_pump_head', bakeConvexEdgeHighlight(makeRoundedBox(0.155 * S, 0.044 * S, 0.155 * S, 0.010 * S, 2, 2.5)), matSteel));
    pumpHead.position.set(0.01 * S, L.deckY + 0.285 * S, L.pumpZ);
    animGroup.add(pumpHead);

    const filterGeo = makeLatheProfile([
        [0, 0], [0.046 * S, 0], [0.046 * S, 0.058 * S], [0.040 * S, 0.064 * S], [0, 0.064 * S]
    ], 14);
    const airFilter = makeMesh('comp_air_filter', filterGeo, matRubber);
    airFilter.rotation.z = Math.PI * 0.5;
    airFilter.position.set(-0.062 * S, L.deckY + 0.285 * S, L.pumpZ);
    animGroup.add(airFilter);
    filterGeo.dispose();

    const pipePts = [
        [0.01 * S, L.deckY + 0.285 * S, L.pumpZ + 0.06 * S],
        [0.04 * S, L.deckY + 0.26 * S, L.pumpZ + 0.14 * S],
        [0.08 * S, L.deckY + 0.14 * S, L.pumpZ + 0.17 * S],
        [0.07 * S, L.tankY + L.rTank * 0.72, L.pumpZ + 0.14 * S]
    ];
    const dischargeGeo = makeTaperedTube(pipePts, 0.011 * S, 18, 8, { capEnds: true });
    animGroup.add(markNamedPart(makeMesh('comp_discharge_pipe', dischargeGeo, matCopper)));
    dischargeGeo.dispose();

    const checkGeo = makeLatheProfile([
        [0, -0.02 * S], [0.020 * S, -0.02 * S], [0.020 * S, 0.028 * S], [0, 0.028 * S]
    ], 10);
    const checkValve = makeMesh('comp_check_valve', checkGeo, matBrass);
    checkValve.position.set(0.07 * S, L.tankY + L.rTank * 0.80, L.pumpZ + 0.14 * S);
    animGroup.add(checkValve);
    checkGeo.dispose();

    // 7. Articulated Rotary Drive: Spinning Flywheel (rotor_pivot) + Motor Pulley (gear_pivot) + Belt Guard
    makeStrutBetween('comp_pump_shaft', [0.06 * S, L.pumpY, L.pumpZ], [L.driveX, L.pumpY, L.pumpZ], 0.015 * S, matSteel, { embed: 0.02 * S, parent: animGroup });
    makeStrutBetween('comp_motor_shaft', [0.06 * S, L.motorY, L.motorZ], [L.driveX, L.motorY, L.motorZ], 0.014 * S, matSteel, { embed: 0.02 * S, parent: animGroup });

    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [L.driveX, L.pumpY, L.pumpZ], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [-360, 360] },
        idleMotion: { spinRpm: 42, spinAxis: 'x', bobAmpMeters: 0, bobHz: 0 }
    }));
    const flyRimGeo = new THREE.TorusGeometry(L.rFlywheel, 0.019 * S, 10, 22);
    flyRimGeo.rotateY(Math.PI * 0.5);
    rotorPivot.add(markNamedPart(makeMesh('comp_flywheel_rim', flyRimGeo, matFlywheel)));
    flyRimGeo.dispose();

    const flyHubGeo = makeLatheProfile([
        [0, -0.026 * S], [0.036 * S, -0.026 * S], [0.036 * S, 0.026 * S], [0, 0.026 * S]
    ], 12);
    flyHubGeo.rotateZ(-Math.PI * 0.5);
    rotorPivot.add(makeMesh('comp_flywheel_hub', flyHubGeo, matFlywheel));
    flyHubGeo.dispose();

    const bladeGeo = makeRoundedBox(0.014 * S, L.rFlywheel * 1.88, 0.026 * S, 0.004 * S, 1, 2.5);
    for (let b = 0; b < 3; b++) {
        const blade = makeMesh(`comp_flywheel_blade_${b + 1}`, bladeGeo, matFlywheel);
        blade.rotation.x = (b * Math.PI) / 3;
        rotorPivot.add(blade);
    }
    bladeGeo.dispose();

    const gearPivot = markNamedPart(mountPivotAtLocal('gear_pivot', animGroup, [L.driveX, L.motorY, L.motorZ], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [-360, 360] },
        idleMotion: { spinRpm: 84, spinAxis: 'x', bobAmpMeters: 0, bobHz: 0 }
    }));
    const pulleyCogGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeCogPoints(10, L.rPulley, L.rPulley * 0.84, 0.48), 0.034 * S, 0.005 * S, { axis: 'x', bevelSegments: 1 }));
    gearPivot.add(markNamedPart(makeMesh('comp_motor_pulley', pulleyCogGeo, matFlywheel)));
    pulleyCogGeo.dispose();

    const beltPts = [
        [L.driveX, L.pumpY + L.rFlywheel * 0.96, L.pumpZ],
        [L.driveX, L.motorY + L.rPulley * 0.96, L.motorZ],
        [L.driveX, L.motorY, L.motorZ - L.rPulley * 0.98],
        [L.driveX, L.motorY - L.rPulley * 0.96, L.motorZ],
        [L.driveX, L.pumpY - L.rFlywheel * 0.96, L.pumpZ],
        [L.driveX, L.pumpY, L.pumpZ + L.rFlywheel * 0.98]
    ];
    const beltGeo = makeTaperedTube(beltPts, 0.009 * S, 28, 8, { closed: true });
    animGroup.add(makeMesh('comp_drive_belt', beltGeo, matRubber));
    beltGeo.dispose();

    const guardPts = [
        [L.driveX + 0.036 * S, L.pumpY + L.rFlywheel + 0.025 * S, L.pumpZ + 0.04 * S],
        [L.driveX + 0.036 * S, L.motorY + L.rPulley + 0.032 * S, L.motorZ - 0.05 * S],
        [L.driveX + 0.036 * S, L.motorY - L.rPulley - 0.025 * S, L.motorZ - 0.05 * S],
        [L.driveX + 0.036 * S, L.pumpY - L.rFlywheel - 0.022 * S, L.pumpZ + 0.04 * S],
        [L.driveX + 0.036 * S, L.pumpY, L.pumpZ + L.rFlywheel + 0.030 * S]
    ];
    const guardGeo = makeTaperedTube(guardPts, 0.009 * S, 26, 8, { closed: true });
    animGroup.add(markNamedPart(makeMesh('comp_belt_guard_frame', guardGeo, matIron)));
    guardGeo.dispose();
    makeStrutBetween('comp_guard_post_f', [L.deckW * 0.44, L.deckY, L.pumpZ], [L.driveX + 0.034 * S, L.pumpY - L.rFlywheel - 0.015 * S, L.pumpZ + 0.03 * S], 0.009 * S, matIron, { embed: 0.015 * S, parent: animGroup });
    makeStrutBetween('comp_guard_post_b', [L.deckW * 0.44, L.deckY, L.motorZ], [L.driveX + 0.034 * S, L.motorY - L.rPulley - 0.018 * S, L.motorZ - 0.04 * S], 0.009 * S, matIron, { embed: 0.015 * S, parent: animGroup });

    // 8. Front Control Switch Box, Regulator Manifold & Dual Circular Pressure Gauges
    const ctrlZ = L.tankHalfL - 0.12 * S;
    const ctrlY = L.tankY + L.rTank + 0.065 * S;
    const switchBox = markNamedPart(makeMesh('comp_switch_box', bakeConvexEdgeHighlight(makeRoundedBox(0.115 * S, 0.115 * S, 0.105 * S, 0.012 * S, 2, 2.5)), matIron));
    switchBox.position.set(-0.075 * S, ctrlY, ctrlZ);
    animGroup.add(switchBox);

    makeStrutBetween('comp_switch_stem', [-0.075 * S, L.tankY + L.rTank * 0.78, ctrlZ], [-0.075 * S, ctrlY - 0.04 * S, ctrlZ], 0.014 * S, matBrass, { embed: 0.018 * S, parent: animGroup });

    const leverKnob = makeMesh('comp_switch_lever', makeRoundedBox(0.022 * S, 0.044 * S, 0.022 * S, 0.006 * S, 1, 2.4), matTank);
    leverKnob.position.set(-0.075 * S, ctrlY + 0.072 * S, ctrlZ);
    const ledBezel = makeMesh('comp_status_bezel', makeLatheProfile([[0, 0], [0.018 * S, 0], [0.016 * S, 0.012 * S], [0, 0.012 * S]], 10), matSteel);
    ledBezel.rotation.x = Math.PI * 0.5;
    ledBezel.position.set(-0.075 * S, ctrlY + 0.022 * S, ctrlZ + 0.052 * S);
    const ledDome = makeMesh('comp_status_led', new THREE.SphereGeometry(0.013 * S, 10, 8), matGlow, false);
    ledDome.position.set(-0.075 * S, ctrlY + 0.022 * S, ctrlZ + 0.062 * S);
    animGroup.add(leverKnob, ledBezel, ledDome);

    const manifoldZ = ctrlZ + 0.09 * S;
    const manifoldY = ctrlY - 0.012 * S;
    const manifold = markNamedPart(makeMesh('comp_regulator_block', makeRoundedBox(0.16 * S, 0.052 * S, 0.058 * S, 0.008 * S, 1, 2.5), matBrass));
    manifold.position.set(0.025 * S, manifoldY, manifoldZ);
    animGroup.add(manifold);
    makeStrutBetween('comp_manifold_bridge', [-0.04 * S, ctrlY - 0.01 * S, ctrlZ + 0.03 * S], [0.02 * S, manifoldY, manifoldZ], 0.013 * S, matBrass, { embed: 0.016 * S, parent: animGroup });

    const regKnobGeo = makeLatheProfile([[0, 0], [0.028 * S, 0], [0.030 * S, 0.034 * S], [0.024 * S, 0.040 * S], [0, 0.040 * S]], 14);
    const regKnob = makeMesh('comp_regulator_knob', regKnobGeo, matRubber);
    regKnob.position.set(0.025 * S, manifoldY + 0.022 * S, manifoldZ);
    animGroup.add(regKnob);
    regKnobGeo.dispose();

    const gaugeBodyGeo = makeLatheProfile([
        [0, -0.022 * S], [L.rGauge * 0.96, -0.022 * S],
        [L.rGauge, -0.014 * S], [L.rGauge, 0.014 * S],
        [L.rGauge * 0.96, 0.022 * S], [0, 0.022 * S]
    ], 18);
    gaugeBodyGeo.rotateX(Math.PI * 0.5);
    const gaugeRimGeo = new THREE.TorusGeometry(L.rGauge * 0.96, 0.006 * S, 8, 18);

    const drawGauge = (title, needleFrac) => (ctx2d, w, h) => {
        ctx2d.fillStyle = '#F4F6F9';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#1E232B';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.44, Math.PI * 0.75, Math.PI * 2.25);
        ctx2d.stroke();
        ctx2d.strokeStyle = '#D9383A';
        ctx2d.lineWidth = 14;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.37, Math.PI * 1.85, Math.PI * 2.25);
        ctx2d.stroke();
        ctx2d.fillStyle = '#181C24';
        ctx2d.font = 'bold 28px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText(title, w * 0.5, h * 0.78, w * 0.60);
        const ang = Math.PI * (0.78 + needleFrac * 1.40);
        ctx2d.strokeStyle = '#C93B4B';
        ctx2d.lineWidth = 8;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.5);
        ctx2d.lineTo(w * 0.5 + Math.cos(ang) * w * 0.34, h * 0.5 + Math.sin(ang) * h * 0.34);
        ctx2d.stroke();
        ctx2d.fillStyle = '#181C24';
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.06, 0, Math.PI * 2);
        ctx2d.fill();
    };

    const matGaugeTank = makeCanvasDecal('mat_comp_gauge_tank', drawGauge('TANK PSI', 0.72), {
        width: 256, height: 256, clipCircle: true,
        dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.08,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.95, nightUseAccent: true
    });
    const matGaugeOut = makeCanvasDecal('mat_comp_gauge_out', drawGauge('OUT PSI', 0.54), {
        width: 256, height: 256, clipCircle: true,
        dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.08,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.95, nightUseAccent: true
    });

    const gaugeConfigs = [
        { tag: 'tank', x: -0.025 * S, y: manifoldY + 0.078 * S, mat: matGaugeTank },
        { tag: 'out', x: 0.082 * S, y: manifoldY + 0.078 * S, mat: matGaugeOut }
    ];
    for (const g of gaugeConfigs) {
        makeStrutBetween(`comp_gauge_stem_${g.tag}`, [g.x, manifoldY + 0.015 * S, manifoldZ], [g.x, g.y - L.rGauge * 0.85, manifoldZ], 0.009 * S, matBrass, { embed: 0.014 * S, parent: animGroup });
        const gBody = makeMesh(`comp_gauge_${g.tag}_body`, gaugeBodyGeo, matSteel);
        gBody.position.set(g.x, g.y, manifoldZ);
        const gRim = makeMesh(`comp_gauge_${g.tag}_rim`, gaugeRimGeo, matBrass);
        gRim.position.set(g.x, g.y, manifoldZ + 0.020 * S);
        animGroup.add(gBody, gRim);
        const faceD = L.rGauge * 1.72;
        mountSurfaceDecal(`comp_gauge_${g.tag}_face`, gBody, g.mat, [faceD, faceD], {
            face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S, conformToSurface: 'auto', parent: animGroup
        });
    }
    gaugeBodyGeo.dispose();
    gaugeRimGeo.dispose();

    const couplerGeo = makeLatheProfile([
        [0, 0], [0.016 * S, 0], [0.018 * S, 0.018 * S], [0.015 * S, 0.024 * S], [0.015 * S, 0.044 * S], [0, 0.044 * S]
    ], 12);
    const frontCoupler = makeMesh('comp_coupler_front', couplerGeo, matBrass);
    frontCoupler.rotation.x = Math.PI * 0.5;
    frontCoupler.position.set(0.085 * S, manifoldY, manifoldZ + 0.024 * S);
    const rearCoupler = makeMesh('comp_coupler_rear', couplerGeo, matBrass);
    rearCoupler.rotation.x = -Math.PI * 0.5;
    rearCoupler.position.set(0, L.tankY, -L.tankHalfL + 0.008 * S);
    animGroup.add(frontCoupler, rearCoupler);
    couplerGeo.dispose();

    // 9. Structure Knob 1: Optional Side Coiled Pneumatic Air Hose Reel (-X Asymmetric Hero Accent)
    if (hasHoseReel) {
        const rackX = -L.rTank - 0.036 * S;
        const rackZ = 0.04 * S;
        makeStrutBetween('comp_hose_rack_u', [-L.rTank * 0.85, L.tankY + 0.06 * S, rackZ], [rackX - 0.045 * S, L.tankY + 0.06 * S, rackZ], 0.011 * S, matIron, { embed: 0.018 * S, parent: animGroup });
        makeStrutBetween('comp_hose_rack_l', [-L.rTank * 0.85, L.tankY - 0.06 * S, rackZ], [rackX - 0.045 * S, L.tankY - 0.06 * S, rackZ], 0.011 * S, matIron, { embed: 0.018 * S, parent: animGroup });

        const coilPts = [];
        const turns = 4;
        const segs = 44;
        for (let i = 0; i <= segs; i++) {
            const t = i / segs;
            const ang = t * turns * Math.PI * 2;
            const cx = rackX - 0.008 * S - t * 0.042 * S;
            const cy = L.tankY + Math.sin(ang) * (0.115 * S);
            const cz = rackZ + Math.cos(ang) * (0.115 * S);
            coilPts.push([cx, cy, cz]);
        }
        const hoseGeo = makeTaperedTube(coilPts, L.rHose, 48, 8, { capEnds: true });
        animGroup.add(markNamedPart(makeMesh('comp_air_hose_coil', hoseGeo, matHose)));
        hoseGeo.dispose();

        const nozzleGeo = makeLatheProfile([
            [0, 0], [0.016 * S, 0], [0.016 * S, 0.045 * S], [0.008 * S, 0.065 * S], [0.006 * S, 0.11 * S], [0, 0.11 * S]
        ], 10);
        const nozzle = makeMesh('comp_air_nozzle', nozzleGeo, matBrass);
        nozzle.position.set(rackX - 0.052 * S, L.tankY + 0.04 * S, rackZ + 0.115 * S);
        animGroup.add(nozzle);
        nozzleGeo.dispose();
    }

    // 10. Structure Knob 2: Optional Tubular Protective Roll Cage
    if (hasRollCage) {
        const cageX = L.deckW * 0.56;
        const cageTopY = L.deckY + 0.365 * S;
        const cageZf = L.deckD * 0.44;
        const cageZb = -L.deckD * 0.44;
        for (const sx of [-1, 1]) {
            const tag = sx > 0 ? 'l' : 'r';
            const archPts = [
                [sx * (cageX - 0.02 * S), L.deckY, cageZb],
                [sx * cageX, cageTopY - 0.03 * S, cageZb - 0.01 * S],
                [sx * cageX, cageTopY, cageZb + 0.04 * S],
                [sx * cageX, cageTopY, cageZf - 0.04 * S],
                [sx * cageX, cageTopY - 0.03 * S, cageZf + 0.01 * S],
                [sx * (cageX - 0.02 * S), L.deckY, cageZf]
            ];
            const archGeo = makeTaperedTube(archPts, 0.014 * S, 20, 8, { capEnds: true });
            animGroup.add(markNamedPart(makeMesh(`comp_roll_cage_${tag}`, archGeo, matIron)));
            archGeo.dispose();
        }
        makeStrutBetween('comp_roll_cage_cross_f', [-cageX, cageTopY, cageZf - 0.04 * S], [cageX, cageTopY, cageZf - 0.04 * S], 0.013 * S, matIron, { embed: 0.012 * S, parent: animGroup });
        makeStrutBetween('comp_roll_cage_cross_b', [-cageX, cageTopY, cageZb + 0.04 * S], [cageX, cageTopY, cageZb + 0.04 * S], 0.013 * S, matIron, { embed: 0.012 * S, parent: animGroup });
    }

    // 11. Sockets & Analytical Colliders
    addSocket('port_a', animGroup, [0.085 * S, manifoldY, manifoldZ + 0.068 * S], [0, 0, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [0, L.tankY, -L.tankHalfL - 0.036 * S], [0, Math.PI, 0], { accepts: ['pipe_port'] });

    addAutoCollider([tankMesh, axleMesh], { name: 'col_compressor_chassis', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider([deckMesh, motorMesh, crankcase, pumpHead], { name: 'col_compressor_upper', type: 'box', parentNode: animGroup, layer: 'mechanism' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, subArchetype: meta.subArchetype,
        rigClass: meta.rigClass, pivot: meta.pivot, shading: meta.shading,
        alignMode: 'bottom-only', rigMetrics: {}
    });
}