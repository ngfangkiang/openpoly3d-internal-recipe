// Asset: urban_service_lift | Pack: factory_pack | OpenPoly3D V1.0 Recipe
// Blueprint: Hydraulic urban maintenance scissor lift with rotary strobe mast, flywheel drive, telescoping actuator, and optional outriggers/canopy.

export const meta = {
    id: 'urban_service_lift',
    name: 'Urban Service Lift',
    pack: 'factory_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.35, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'elevating_platform', 'pipe_ports'],
    sceneTags: ['urban', 'service_lift', 'scissor_lift', 'hydraulic', 'machinery', 'factory', 'maintenance', 'industrial'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'civic_yellow', options: ['civic_yellow', 'metro_teal', 'industrial_slate'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        liftHeight: { type: 'number', group: 'proportion', default: 0.35, min: 0.0, max: 1.0, step: 0.05 },
        hasOutriggers: { type: 'boolean', group: 'structure', default: true },
        hasWorkCanopy: { type: 'boolean', group: 'structure', default: false },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Civic Utility Lift',
            values: { colorway: 'civic_yellow', accentColor: '', liftHeight: 0.35, hasOutriggers: true, hasWorkCanopy: false, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Stowed Compact Lift',
            values: { colorway: 'industrial_slate', accentColor: '', liftHeight: 0.0, hasOutriggers: false, hasWorkCanopy: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Full-Height Canopy Rig',
            values: { colorway: 'metro_teal', accentColor: '', liftHeight: 0.95, hasOutriggers: true, hasWorkCanopy: true, nightMode: false, scale: 1.18 }
        },
        night_or_state: {
            label: 'Night Street Ops',
            values: { colorway: 'civic_yellow', accentColor: '#00E5FF', liftHeight: 0.55, hasOutriggers: true, hasWorkCanopy: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Elevated Metro Service',
            values: { colorway: 'metro_teal', accentColor: '#FF9E2C', liftHeight: 0.70, hasOutriggers: false, hasWorkCanopy: true, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['urban_cable_reel_winch', 'hydraulic_power_pack', 'street_utility_generator', 'industrial_fork_stacker'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, lodSeg, strictLayout,
        makeGroup, makeOffsetGroup, mountPivotAtLocal,
        makeMat, makeMesh, makeStrutBetween,
        makeRoundedBox, makeCogPoints, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        buildTelescopingPiston, inferHeroMechVehicleRoleProfile,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['civic_yellow', 'metro_teal', 'industrial_slate'], 'civic_yellow');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const liftHeight = clamp(options.liftHeight, 0.0, 1.0, 0.35);
    const hasOutriggers = options.hasOutriggers !== undefined ? Boolean(options.hasOutriggers) : true;
    const hasWorkCanopy = options.hasWorkCanopy !== undefined ? Boolean(options.hasWorkCanopy) : false;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, liftHeight, hasOutriggers, hasWorkCanopy, nightMode, scale: S });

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
        civic_yellow: { primary: '#E2A829', trim: '#3A414A', dark: '#242930', metal: '#C4CDD8', brass: '#D4A24C', rubber: '#22262C', glow: '#FF9E2C' },
        metro_teal: { primary: '#2F7D7A', trim: '#36414C', dark: '#20262E', metal: '#CBD4DE', brass: '#D9A74A', rubber: '#232830', glow: '#00E5FF' },
        industrial_slate: { primary: '#5E6B78', trim: '#343A42', dark: '#22262C', metal: '#B8C4D0', brass: '#CFA049', rubber: '#1F2329', glow: '#FF5A36' }
    };
    const pal = PALETTES[colorway] || PALETTES.civic_yellow;
    const glowHex = resolveHex(accentColor, pal.glow);

    const maxStroke = 1.15 * S;
    const liftOffset = liftHeight * maxStroke;
    const baseW = 1.32 * S;
    const baseD = 1.88 * S;
    const baseH = 0.28 * S;
    const rWheel = 0.16 * S;
    const wheelW = 0.11 * S;
    const deckYRest = rWheel + baseH + 0.36 * S;
    const deckW = 1.24 * S;
    const deckD = 1.76 * S;
    const deckH = 0.11 * S;
    const railH = 0.96 * S;

    const L = strictLayout({
        S,
        liftHeight,
        maxStroke,
        liftOffset,
        baseW,
        baseD,
        baseH,
        rWheel,
        wheelW,
        chassisY: rWheel + baseH * 0.5,
        chassisTopY: rWheel + baseH,
        deckYRest,
        deckYNow: deckYRest + liftOffset,
        deckW,
        deckD,
        deckH,
        railH,
        rPost: 0.026 * S,
        rRail: 0.020 * S,
        rGear: 0.17 * S,
        rPin: 0.032 * S,
        rBeacon: 0.075 * S,
        rGauge: 0.095 * S,
        portY: rWheel + baseH * 0.56,
        canopyH: 0.92 * S
    });

    const smoothVal = roleProfile.smoothness || 2.45;
    const matPrimary = makeMat('mat_lift_primary', 'primary_surface', {
        color: pal.primary,
        roughness: 0.42,
        metalness: 0.24,
        hdrMetalness: 0.42,
        microKind: 'panel_lines'
    });
    const matTrim = makeMat('mat_lift_trim', 'secondary_trim', {
        color: pal.trim,
        roughness: 0.56,
        metalness: 0.38,
        hdrMetalness: 0.68,
        microKind: 'metal'
    });
    const matDarkFrame = makeMat('mat_lift_frame', 'secondary_trim', {
        color: pal.dark,
        roughness: 0.62,
        metalness: 0.34,
        hdrMetalness: 0.58
    });
    const matChrome = makeMat('mat_lift_chrome', 'metal_hardware', {
        color: pal.metal,
        roughness: 0.20,
        metalness: 0.58,
        hdrMetalness: 0.92
    });
    const matGear = makeMat('mat_lift_gear', 'metal_hardware', {
        color: pal.brass,
        roughness: 0.24,
        metalness: 0.56,
        hdrMetalness: 0.90,
        aoAxis: 'radial_z'
    });
    const matRotor = makeMat('mat_lift_rotor', 'metal_hardware', {
        color: pal.brass,
        roughness: 0.22,
        metalness: 0.56,
        hdrMetalness: 0.90,
        aoAxis: 'radial_y'
    });
    const matRubber = makeMat('mat_lift_rubber', 'stone_mineral', {
        color: pal.rubber,
        roughness: 0.88,
        metalness: 0.04,
        microKind: 'rubber'
    });
    const matGlass = makeMat('mat_lift_glass', 'glass_clear', {
        color: '#E8F6FF',
        roughness: 0.10,
        metalness: 0.12,
        transparent: true,
        opacity: 0.40,
        depthWrite: false
    });
    const matGlow = makeMat('mat_lift_beacon', 'emissive_core', {
        color: glowHex,
        roughness: 0.14,
        metalness: 0.08,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.55 : 0.30,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.30,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    const matHazardDecal = makeCanvasDecal('mat_lift_hazard', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1E232B';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = '#E5AE2C';
        const stripeW = w * 0.095;
        for (let i = -3; i < 14; i++) {
            ctx2d.beginPath();
            ctx2d.moveTo(i * stripeW * 2, 0);
            ctx2d.lineTo(i * stripeW * 2 + stripeW, 0);
            ctx2d.lineTo(i * stripeW * 2 - h * 0.65 + stripeW, h);
            ctx2d.lineTo(i * stripeW * 2 - h * 0.65, h);
            ctx2d.closePath();
            ctx2d.fill();
        }
        ctx2d.fillStyle = '#14181F';
        ctx2d.fillRect(w * 0.16, h * 0.22, w * 0.68, h * 0.56);
        ctx2d.strokeStyle = '#E5AE2C';
        ctx2d.lineWidth = 4;
        ctx2d.strokeRect(w * 0.16, h * 0.22, w * 0.68, h * 0.56);
        ctx2d.fillStyle = '#F5F7FA';
        ctx2d.font = `bold ${Math.round(h * 0.28)}px sans-serif`;
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('SERVICE LIFT · 500KG', w * 0.5, h * 0.52, w * 0.62);
    }, { width: 512, height: 128, roughness: 0.45, metalness: 0.05 });

    const matGaugeDecal = makeCanvasDecal('mat_lift_gauge', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#161B22';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.41, 0, Math.PI * 2);
        ctx2d.stroke();
        for (let i = 0; i <= 8; i++) {
            const a = Math.PI * 0.75 + (i / 8) * Math.PI * 1.5;
            ctx2d.strokeStyle = i >= 7 ? '#FF4D4F' : '#B8C4D0';
            ctx2d.lineWidth = i % 2 === 0 ? 7 : 4;
            ctx2d.beginPath();
            ctx2d.moveTo(w * 0.5 + Math.cos(a) * w * 0.29, h * 0.5 + Math.sin(a) * h * 0.29);
            ctx2d.lineTo(w * 0.5 + Math.cos(a) * w * 0.37, h * 0.5 + Math.sin(a) * h * 0.37);
            ctx2d.stroke();
        }
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.5);
        ctx2d.lineTo(w * 0.72, h * 0.28);
        ctx2d.stroke();
        ctx2d.fillStyle = '#DCE4EC';
        ctx2d.font = `bold ${Math.round(h * 0.14)}px sans-serif`;
        ctx2d.textAlign = 'center';
        ctx2d.fillText('BAR', w * 0.5, h * 0.76, w * 0.36);
    }, {
        width: 256,
        height: 256,
        clipCircle: true,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.20,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.15
    });

    const matScreenDecal = makeCanvasDecal('mat_lift_screen', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#0F1720';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = `bold ${Math.round(h * 0.18)}px monospace`;
        ctx2d.textAlign = 'left';
        ctx2d.fillText('HYD OK · 185 BAR', 24, h * 0.28, w - 48);
        ctx2d.fillStyle = '#A8D8EA';
        ctx2d.font = `bold ${Math.round(h * 0.16)}px monospace`;
        ctx2d.fillText(`ELEV: ${(liftHeight * 3.8 + 1.2).toFixed(1)}M`, 24, h * 0.52, w - 48);
        for (let b = 0; b < 5; b++) {
            ctx2d.fillStyle = b < 4 ? '#3FB950' : '#2A3540';
            ctx2d.fillRect(24 + b * 40, h * 0.68, 30, h * 0.16);
        }
    }, {
        width: 256,
        height: 192,
        transparent: false,
        roughness: 0.16,
        metalness: 0.05,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.35,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.civic_yellow;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_lift_primary) matByName.mat_lift_primary.color.set(p.primary);
        if (matByName.mat_lift_trim) matByName.mat_lift_trim.color.set(p.trim);
        if (matByName.mat_lift_gear) matByName.mat_lift_gear.color.set(p.brass);
        if (matByName.mat_lift_rotor) matByName.mat_lift_rotor.color.set(p.brass);
        if (matByName.mat_lift_beacon) {
            matByName.mat_lift_beacon.color.set(g);
            setDayEmissive(matByName.mat_lift_beacon, g, 0.30);
            setNightEmissive(matByName.mat_lift_beacon, g, 1.55);
        }
        if (matByName.mat_lift_screen) {
            setDayEmissive(matByName.mat_lift_screen, g, 0.35);
            setNightEmissive(matByName.mat_lift_screen, g, 1.35);
        }
    });

    const baseGroup = makeGroup('lift_base_assembly');
    animGroup.add(baseGroup);

    const chassisGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.036 * S, 2, smoothVal));
    const chassis = markNamedPart(makeMesh('lift_base_chassis', chassisGeo, matPrimary));
    chassis.position.set(0, L.chassisY, 0);
    baseGroup.add(chassis);

    const lowerSkirt = makeMesh('lift_under_skirt', makeRoundedBox(L.baseW * 0.90, 0.10 * S, L.baseD * 0.90, 0.02 * S, 1, 2.5), matDarkFrame);
    lowerSkirt.position.set(0, L.rWheel - 0.02 * S, 0);
    baseGroup.add(lowerSkirt);

    const bumperGeo = makeRoundedBox(L.baseW * 0.94, 0.09 * S, 0.08 * S, 0.024 * S, 2, 2.5);
    const frontBumper = makeMesh('lift_bumper_front', bumperGeo, matRubber);
    frontBumper.position.set(0, L.rWheel + 0.05 * S, L.baseD * 0.5 + 0.025 * S);
    const rearBumper = makeMesh('lift_bumper_rear', bumperGeo, matRubber);
    rearBumper.position.set(0, L.rWheel + 0.05 * S, -L.baseD * 0.5 - 0.025 * S);
    baseGroup.add(frontBumper, rearBumper);
    bumperGeo.dispose();

    mountSurfaceDecal('lift_hazard_front', chassis, matHazardDecal, [L.baseW * 0.78, L.baseH * 0.56], {
        face: '+z', offsetUV: [0, 0.03 * S], surfaceOffset: 0.005 * S, parent: baseGroup
    });
    mountSurfaceDecal('lift_hazard_rear', chassis, matHazardDecal, [L.baseW * 0.78, L.baseH * 0.56], {
        face: '-z', offsetUV: [0, 0.03 * S], surfaceOffset: 0.005 * S, parent: baseGroup
    });

    const wheelSeg = lodSeg(16, 10);
    const tireGeo = makeLatheProfile([
        [0, -L.wheelW * 0.5],
        [L.rWheel * 0.86, -L.wheelW * 0.5],
        [L.rWheel, -L.wheelW * 0.36],
        [L.rWheel, L.wheelW * 0.36],
        [L.rWheel * 0.86, L.wheelW * 0.5],
        [0, L.wheelW * 0.5]
    ], wheelSeg);
    tireGeo.rotateZ(Math.PI * 0.5);
    const hubGeo = makeLatheProfile([
        [0, -L.wheelW * 0.56],
        [L.rWheel * 0.46, -L.wheelW * 0.56],
        [L.rWheel * 0.50, -L.wheelW * 0.42],
        [L.rWheel * 0.50, L.wheelW * 0.42],
        [L.rWheel * 0.46, L.wheelW * 0.56],
        [0, L.wheelW * 0.56]
    ], lodSeg(12, 8));
    hubGeo.rotateZ(Math.PI * 0.5);
    const wheelX = L.baseW * 0.46;
    const wheelZs = [L.baseD * 0.33, -L.baseD * 0.33];
    for (const [zi, wz] of wheelZs.entries()) {
        const axle = makeStrutBetween(`lift_axle_${zi === 0 ? 'f' : 'r'}`, [-wheelX, L.rWheel, wz], [wheelX, L.rWheel, wz], 0.032 * S, matTrim, { parent: baseGroup });
        axle.castShadow = true;
        for (const sx of [-1, 1]) {
            const tag = `${zi === 0 ? 'f' : 'r'}_${sx > 0 ? 'l' : 'r'}`;
            const tire = makeMesh(`lift_wheel_tire_${tag}`, tireGeo, matRubber);
            tire.position.set(sx * wheelX, L.rWheel, wz);
            const hub = makeMesh(`lift_wheel_hub_${tag}`, hubGeo, matChrome);
            hub.position.set(sx * wheelX, L.rWheel, wz);
            baseGroup.add(tire, hub);
        }
    }
    tireGeo.dispose();
    hubGeo.dispose();

    const trackRailGeo = makeRoundedBox(0.09 * S, 0.065 * S, L.baseD * 0.78, 0.012 * S, 1, 2.5);
    for (const sx of [-1, 1]) {
        const rail = makeMesh(`lift_base_track_${sx > 0 ? 'l' : 'r'}`, trackRailGeo, matDarkFrame);
        rail.position.set(sx * 0.38 * S, L.chassisTopY + 0.025 * S, 0);
        baseGroup.add(rail);
    }
    trackRailGeo.dispose();

    const powerPack = markNamedPart(makeMesh('lift_power_pack', bakeConvexEdgeHighlight(makeRoundedBox(0.76 * S, 0.36 * S, 0.34 * S, 0.03 * S, 2, smoothVal)), matTrim));
    powerPack.position.set(0, L.chassisTopY + 0.16 * S, -L.baseD * 0.37);
    baseGroup.add(powerPack);

    const finGeo = makeRoundedBox(0.58 * S, 0.024 * S, 0.045 * S, 0.006 * S, 1, 2.5);
    for (let f = 0; f < 4; f++) {
        const fin = makeMesh(`lift_cooling_fin_${f + 1}`, finGeo, matDarkFrame);
        fin.position.set(0, L.chassisTopY + 0.06 * S + f * 0.075 * S, -L.baseD * 0.37 - 0.175 * S);
        baseGroup.add(fin);
    }
    finGeo.dispose();

    const sideConsole = markNamedPart(makeMesh('lift_side_console', makeRecessedPanel(0.16 * S, 0.30 * S, 0.36 * S, 0.025 * S, 0.025 * S, 0.012 * S, { upAxis: '+x' }), matTrim));
    sideConsole.position.set(L.baseW * 0.5 + 0.06 * S, L.chassisY + 0.10 * S, 0.24 * S);
    baseGroup.add(sideConsole);
    mountSurfaceDecal('lift_control_screen', sideConsole, matScreenDecal, [0.24 * S, 0.18 * S], {
        face: '+x', insideRecess: true, recessDepth: 0.022 * S, surfaceOffset: 0.004 * S, parent: baseGroup
    });

    const eStopStem = makeMesh('lift_estop_stem', makeLatheProfile([[0, 0], [0.024 * S, 0], [0.024 * S, 0.045 * S], [0.042 * S, 0.048 * S], [0.042 * S, 0.070 * S], [0, 0.076 * S]], 12), matGlow);
    eStopStem.position.set(L.baseW * 0.5 + 0.06 * S, L.chassisY + 0.245 * S, 0.34 * S);
    baseGroup.add(eStopStem);

    const conduitGeo = makeTaperedTube([
        [L.baseW * 0.48, L.chassisY + 0.12 * S, 0.08 * S],
        [L.baseW * 0.54, L.chassisY + 0.05 * S, -0.18 * S],
        [L.baseW * 0.44, L.chassisY + 0.16 * S, -L.baseD * 0.34]
    ], 0.022 * S, lodSeg(14, 8), lodSeg(8, 6));
    baseGroup.add(makeMesh('lift_hyd_conduit', conduitGeo, matRubber));
    conduitGeo.dispose();

    const gaugeBody = makeMesh('lift_gauge_housing', makeLatheProfile([
        [0, 0],
        [L.rGauge * 1.12, 0],
        [L.rGauge * 1.12, 0.075 * S],
        [L.rGauge * 1.02, 0.088 * S],
        [0, 0.088 * S]
    ], lodSeg(14, 10)), matChrome);
    gaugeBody.rotation.z = Math.PI * 0.5;
    gaugeBody.position.set(-L.baseW * 0.5 + 0.01 * S, L.chassisY + 0.06 * S, 0.28 * S);
    baseGroup.add(gaugeBody);
    mountSurfaceDecal('lift_pressure_gauge', gaugeBody, matGaugeDecal, [L.rGauge * 1.72, L.rGauge * 1.72], {
        face: '-x', shape: 'circle', surfaceOffset: 0.0045 * S, parent: baseGroup
    });

    const gearPivot = markNamedPart(mountPivotAtLocal('gear_pivot', animGroup, [-L.baseW * 0.5 - 0.09 * S, L.chassisY + 0.05 * S, -0.26 * S], {
        role: 'vfx_spinner',
        order: 'XYZ',
        axes: ['x'],
        limitsDeg: { x: [-360, 360] },
        idleMotion: { spinRpm: 16, spinAxis: 'x', bobAmpMeters: 0, bobHz: 0 }
    }));
    const cogGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeCogPoints(12, L.rGear, L.rGear * 0.78, 0.46), 0.055 * S, 0.008 * S, { axis: 'z', bevelSegments: 1 }));
    cogGeo.rotateY(Math.PI * 0.5);
    gearPivot.add(markNamedPart(makeMesh('lift_drive_gear', cogGeo, matGear)));
    cogGeo.dispose();
    const gearAxleGeo = makeLatheProfile([[0, -0.07 * S], [0.055 * S, -0.07 * S], [0.055 * S, 0.05 * S], [0, 0.05 * S]], 10);
    gearAxleGeo.rotateZ(Math.PI * 0.5);
    gearPivot.add(makeMesh('lift_drive_gear_hub', gearAxleGeo, matTrim));
    gearAxleGeo.dispose();

    const flangeGeo = makeLatheProfile([
        [0, 0],
        [0.095 * S, 0],
        [0.095 * S, 0.03 * S],
        [0.068 * S, 0.03 * S],
        [0.068 * S, 0.13 * S],
        [0, 0.13 * S]
    ], lodSeg(12, 8));
    for (const sx of [-1, 1]) {
        const portMesh = makeMesh(`lift_hyd_port_${sx > 0 ? 'l' : 'r'}`, flangeGeo, matTrim);
        portMesh.rotation.z = -sx * Math.PI * 0.5;
        portMesh.position.set(sx * (L.baseW * 0.5 - 0.01 * S), L.portY, -0.58 * S);
        baseGroup.add(portMesh);
    }
    flangeGeo.dispose();

    if (hasOutriggers) {
        const padGeo = makeRoundedBox(0.24 * S, 0.05 * S, 0.24 * S, 0.014 * S, 1, 2.5);
        const legHousingGeo = makeRoundedBox(0.11 * S, 0.26 * S, 0.11 * S, 0.018 * S, 1, 2.5);
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
                const armStart = [sx * (L.baseW * 0.45), L.chassisY + 0.01 * S, sz * (L.baseD * 0.42)];
                const outX = sx * (L.baseW * 0.5 + 0.24 * S);
                const outZ = sz * (L.baseD * 0.46);
                makeStrutBetween(`lift_outrigger_arm_${tag}`, armStart, [outX, L.chassisY - 0.02 * S, outZ], 0.044 * S, matPrimary, { parent: baseGroup });
                const legBox = makeMesh(`lift_outrigger_jack_${tag}`, legHousingGeo, matTrim);
                legBox.position.set(outX, L.rWheel + 0.05 * S, outZ);
                const pad = makeMesh(`lift_outrigger_pad_${tag}`, padGeo, matRubber);
                pad.position.set(outX, 0.025 * S, outZ);
                baseGroup.add(legBox, pad);
            }
        }
        padGeo.dispose();
        legHousingGeo.dispose();
    }

    const platformPivot = markNamedPart(mountPivotAtLocal('platform_pivot', animGroup, [0, L.deckYRest, 0], {
        role: 'lift_platform',
        kind: 'prismatic_slide',
        axes: ['y'],
        limitsMeters: { y: [0, L.maxStroke] },
        defaultOpenRatio: liftHeight
    }));
    const platformOffset = makeOffsetGroup(platformPivot, 'platform_offset', { rot: [0, 0, 0], pos: [0, L.liftOffset, 0] });

    const yBotScissor = L.chassisTopY + 0.04 * S;
    const yTopScissor = L.deckYNow - 0.02 * S;
    const yMidScissor = (yBotScissor + yTopScissor) * 0.5;
    const zSpanHalf = 0.56 * S;
    const pinGeo = makeLatheProfile([[0, -0.055 * S], [L.rPin, -0.055 * S], [L.rPin, 0.055 * S], [0, 0.055 * S]], 10);
    pinGeo.rotateZ(Math.PI * 0.5);

    for (const sx of [-1, 1]) {
        const side = sx > 0 ? 'l' : 'r';
        const xOuter = sx * 0.42 * S;
        const xInner = sx * 0.35 * S;
        makeStrutBetween(`lift_scissor_lo_a_${side}`, [xOuter, yBotScissor, -zSpanHalf], [xOuter, yMidScissor, zSpanHalf], 0.028 * S, matDarkFrame, { parent: animGroup });
        makeStrutBetween(`lift_scissor_lo_b_${side}`, [xInner, yBotScissor, zSpanHalf], [xInner, yMidScissor, -zSpanHalf], 0.028 * S, matPrimary, { parent: animGroup });
        makeStrutBetween(`lift_scissor_hi_a_${side}`, [xOuter, yMidScissor, zSpanHalf], [xOuter, yTopScissor, -zSpanHalf], 0.028 * S, matDarkFrame, { parent: animGroup });
        makeStrutBetween(`lift_scissor_hi_b_${side}`, [xInner, yMidScissor, -zSpanHalf], [xInner, yTopScissor, zSpanHalf], 0.028 * S, matPrimary, { parent: animGroup });

        for (const [pi, py] of [(yBotScissor + yMidScissor) * 0.5, yMidScissor, (yMidScissor + yTopScissor) * 0.5].entries()) {
            const pz = pi === 1 ? zSpanHalf : 0;
            const pin = makeMesh(`lift_scissor_pin_${side}_${pi + 1}`, pinGeo, matChrome);
            pin.position.set(sx * 0.385 * S, py, pz);
            animGroup.add(pin);
            if (pi === 1) {
                const pinB = makeMesh(`lift_scissor_pin_${side}_mid_b`, pinGeo, matChrome);
                pinB.position.set(sx * 0.385 * S, py, -zSpanHalf);
                animGroup.add(pinB);
            }
        }
    }
    pinGeo.dispose();

    makeStrutBetween('lift_scissor_crossbar_f', [-0.42 * S, yMidScissor, zSpanHalf], [0.42 * S, yMidScissor, zSpanHalf], 0.026 * S, matTrim, { parent: animGroup });
    makeStrutBetween('lift_scissor_crossbar_b', [-0.42 * S, yMidScissor, -zSpanHalf], [0.42 * S, yMidScissor, -zSpanHalf], 0.026 * S, matTrim, { parent: animGroup });

    buildTelescopingPiston(
        'lift_hyd_piston',
        baseGroup,
        [0, L.chassisTopY + 0.04 * S, 0.14 * S],
        platformOffset,
        [0, -0.02 * S, -0.18 * S],
        [0.056 * S, 0.036 * S],
        { cylinder: matTrim, rod: matChrome },
        { maxStrokeRatio: 1.9, embed: 0.02 * S }
    );

    const deckPlate = markNamedPart(makeMesh('lift_platform_deck', bakeConvexEdgeHighlight(makeRoundedBox(L.deckW, L.deckH, L.deckD, 0.026 * S, 2, smoothVal)), matTrim));
    deckPlate.position.set(0, L.deckH * 0.5, 0);
    platformOffset.add(deckPlate);

    const treadMatPlate = makeMesh('lift_deck_tread', makeRoundedBox(L.deckW * 0.88, 0.024 * S, L.deckD * 0.88, 0.008 * S, 1, 2.5), matRubber);
    treadMatPlate.position.set(0, L.deckH + 0.008 * S, 0);
    platformOffset.add(treadMatPlate);

    const toeH = 0.14 * S;
    const toeSideGeo = makeRoundedBox(0.032 * S, toeH, L.deckD - 0.06 * S, 0.008 * S, 1, 2.5);
    for (const sx of [-1, 1]) {
        const toe = makeMesh(`lift_toekick_${sx > 0 ? 'l' : 'r'}`, toeSideGeo, matPrimary);
        toe.position.set(sx * (L.deckW * 0.5 - 0.03 * S), L.deckH + toeH * 0.5, 0);
        platformOffset.add(toe);
    }
    toeSideGeo.dispose();
    const toeRear = makeMesh('lift_toekick_rear', makeRoundedBox(L.deckW - 0.10 * S, toeH, 0.032 * S, 0.008 * S, 1, 2.5), matPrimary);
    toeRear.position.set(0, L.deckH + toeH * 0.5, -L.deckD * 0.5 + 0.03 * S);
    platformOffset.add(toeRear);

    const postX = L.deckW * 0.5 - 0.045 * S;
    const postZs = [L.deckD * 0.5 - 0.05 * S, 0, -L.deckD * 0.5 + 0.05 * S];
    const postBaseY = L.deckH;
    const postTopY = L.deckH + L.railH;
    const midRailY = L.deckH + L.railH * 0.52;

    for (const sx of [-1, 1]) {
        const side = sx > 0 ? 'l' : 'r';
        for (const [zi, pz] of postZs.entries()) {
            makeStrutBetween(`lift_rail_post_${side}_${zi + 1}`, [sx * postX, postBaseY, pz], [sx * postX, postTopY, pz], L.rPost, matPrimary, { parent: platformOffset });
        }
        makeStrutBetween(`lift_rail_top_${side}`, [sx * postX, postTopY, postZs[0]], [sx * postX, postTopY, postZs[2]], L.rRail, matChrome, { parent: platformOffset });
        makeStrutBetween(`lift_rail_mid_${side}`, [sx * postX, midRailY, postZs[0]], [sx * postX, midRailY, postZs[2]], L.rRail * 0.88, matPrimary, { parent: platformOffset });
    }
    makeStrutBetween('lift_rail_top_rear', [-postX, postTopY, postZs[2]], [postX, postTopY, postZs[2]], L.rRail, matChrome, { parent: platformOffset });
    makeStrutBetween('lift_rail_mid_rear', [-postX, midRailY, postZs[2]], [postX, midRailY, postZs[2]], L.rRail * 0.88, matPrimary, { parent: platformOffset });

    const gatePivot = markNamedPart(mountPivotAtLocal('gate_pivot', platformOffset, [postX, postBaseY, postZs[0]], {
        role: 'safety_gate',
        order: 'XYZ',
        axes: ['y'],
        limitsDeg: { y: [-110, 0] }
    }));
    const gateW = postX * 2 - 0.06 * S;
    makeStrutBetween('lift_gate_top', [0, L.railH - 0.03 * S, 0], [-gateW, L.railH - 0.03 * S, 0], L.rRail * 0.92, matPrimary, { parent: gatePivot });
    makeStrutBetween('lift_gate_mid', [0, L.railH * 0.52, 0], [-gateW, L.railH * 0.52, 0], L.rRail * 0.84, matPrimary, { parent: gatePivot });
    makeStrutBetween('lift_gate_latch_bar', [-gateW, 0.14 * S, 0], [-gateW, L.railH - 0.03 * S, 0], L.rRail * 0.90, matChrome, { parent: gatePivot });

    const joyBox = markNamedPart(makeMesh('lift_upper_joystick_box', makeRoundedBox(0.24 * S, 0.16 * S, 0.18 * S, 0.02 * S, 2, smoothVal), matTrim));
    joyBox.position.set(-postX + 0.14 * S, postTopY + 0.06 * S, postZs[0] - 0.08 * S);
    platformOffset.add(joyBox);
    const joyStick = makeMesh('lift_joystick_lever', makeLatheProfile([[0, 0], [0.014 * S, 0], [0.014 * S, 0.08 * S], [0.028 * S, 0.095 * S], [0.024 * S, 0.125 * S], [0, 0.13 * S]], 10), matRubber);
    joyStick.position.set(-postX + 0.14 * S, postTopY + 0.13 * S, postZs[0] - 0.08 * S);
    platformOffset.add(joyStick);

    const mastTopY = postTopY + 0.34 * S;
    makeStrutBetween('lift_beacon_mast', [-postX, postTopY - 0.04 * S, postZs[2]], [-postX, mastTopY, postZs[2]], 0.024 * S, matTrim, { parent: platformOffset });
    const beaconPedestal = makeMesh('lift_beacon_pedestal', makeLatheProfile([[0, 0], [0.085 * S, 0], [0.085 * S, 0.04 * S], [0.072 * S, 0.055 * S], [0, 0.055 * S]], 12), matTrim);
    beaconPedestal.position.set(-postX, mastTopY, postZs[2]);
    platformOffset.add(beaconPedestal);

    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', platformOffset, [-postX, mastTopY + 0.095 * S, postZs[2]], {
        role: 'vfx_spinner',
        order: 'XYZ',
        axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 48, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const reflector = makeMesh('lift_beacon_reflector', makeRoundedBox(0.055 * S, 0.075 * S, 0.028 * S, 0.008 * S, 1, 2.5), matRotor);
    rotorPivot.add(reflector);
    const strobeBulb = makeMesh('lift_beacon_core', new THREE.SphereGeometry(0.036 * S, 10, 8), matGlow, false);
    rotorPivot.add(strobeBulb);

    const beaconDome = makeMesh('lift_beacon_dome', makeLatheProfile([
        [0, 0],
        [L.rBeacon, 0],
        [L.rBeacon, 0.085 * S],
        [L.rBeacon * 0.80, 0.135 * S],
        [L.rBeacon * 0.42, 0.160 * S],
        [0, 0.166 * S]
    ], lodSeg(14, 10)), matGlass, false);
    beaconDome.position.set(-postX, mastTopY + 0.05 * S, postZs[2]);
    platformOffset.add(beaconDome);

    if (hasWorkCanopy) {
        const canopyTopY = postTopY + L.canopyH;
        for (const sx of [-1, 1]) {
            const side = sx > 0 ? 'l' : 'r';
            makeStrutBetween(`lift_canopy_post_${side}_f`, [sx * postX, postTopY, postZs[0]], [sx * postX, canopyTopY, postZs[0]], 0.022 * S, matTrim, { parent: platformOffset });
            makeStrutBetween(`lift_canopy_post_${side}_b`, [sx * postX, postTopY, postZs[2]], [sx * postX, canopyTopY, postZs[2]], 0.022 * S, matTrim, { parent: platformOffset });
        }
        const canopyRoof = markNamedPart(makeMesh('lift_canopy_roof', bakeConvexEdgeHighlight(makeRoundedBox(L.deckW + 0.06 * S, 0.055 * S, L.deckD + 0.08 * S, 0.02 * S, 2, smoothVal)), matPrimary));
        canopyRoof.position.set(0, canopyTopY + 0.02 * S, 0);
        platformOffset.add(canopyRoof);

        const lampBodyGeo = makeRoundedBox(0.16 * S, 0.085 * S, 0.09 * S, 0.016 * S, 1, 2.5);
        const lampLensGeo = makeRoundedBox(0.13 * S, 0.055 * S, 0.022 * S, 0.008 * S, 1, 2.5);
        for (const sx of [-1, 1]) {
            const tag = sx > 0 ? 'l' : 'r';
            const lamp = makeMesh(`lift_work_lamp_${tag}`, lampBodyGeo, matDarkFrame);
            lamp.position.set(sx * 0.36 * S, canopyTopY - 0.04 * S, L.deckD * 0.5 + 0.02 * S);
            const lens = makeMesh(`lift_work_lens_${tag}`, lampLensGeo, matGlow, false);
            lens.position.set(sx * 0.36 * S, canopyTopY - 0.04 * S, L.deckD * 0.5 + 0.062 * S);
            platformOffset.add(lamp, lens);
        }
        lampBodyGeo.dispose();
        lampLensGeo.dispose();
    }

    addSocket('port_a', animGroup, [-L.baseW * 0.5 - 0.13 * S, L.portY, -0.58 * S], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [L.baseW * 0.5 + 0.13 * S, L.portY, -0.58 * S], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('cargo_slot_1', platformOffset, [0, L.deckH + 0.02 * S, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup', 'tool'] });

    addAutoCollider(baseGroup, { name: 'col_lift_base', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider(platformOffset, { name: 'col_lift_platform', type: 'box', parentNode: platformOffset, layer: 'mechanism' });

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