// Asset: seated_leg_press | Pack: gym_fitness | OpenPoly3D V1.0 Recipe
// Commercial selectorized seated leg press with prismatic sled carriage, dynamic weight stack & telemetry console.

export const meta = {
    id: 'seated_leg_press',
    name: 'Seated Leg Press',
    pack: 'gym_fitness',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.15, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['gym_machine', 'seated_exercise', 'prismatic_sled', 'weight_stack'],
    sceneTags: ['gym', 'fitness', 'leg_press', 'workout', 'strength', 'machine', 'industrial', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'obsidian_crimson', options: ['obsidian_crimson', 'titanium_cobalt', 'studio_volt'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        frameLength: { type: 'number', group: 'proportion', default: 1.75, min: 1.55, max: 1.95, step: 0.10 },
        weightPlates: { type: 'integer', group: 'structure', default: 10, min: 6, max: 14, step: 2 },
        hasDigitalConsole: { type: 'boolean', group: 'structure', default: true },
        pressExtension: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Obsidian Crimson Pro',
            values: { colorway: 'obsidian_crimson', accentColor: '', frameLength: 1.75, weightPlates: 10, hasDigitalConsole: true, pressExtension: 0.0, nightMode: false }
        },
        compact_min: {
            label: 'Compact Home Press',
            values: { colorway: 'titanium_cobalt', accentColor: '', frameLength: 1.55, weightPlates: 6, hasDigitalConsole: false, pressExtension: 0.0, nightMode: false }
        },
        grand_max: {
            label: 'Heavy Load Extended',
            values: { colorway: 'studio_volt', accentColor: '', frameLength: 1.95, weightPlates: 14, hasDigitalConsole: true, pressExtension: 0.8, nightMode: false }
        },
        night_or_state: {
            label: 'Night Club Gym',
            values: { colorway: 'obsidian_crimson', accentColor: '#FF3B6B', frameLength: 1.75, weightPlates: 12, hasDigitalConsole: true, pressExtension: 0.4, nightMode: true }
        },
        alt_silhouette: {
            label: 'Minimalist Commercial',
            values: { colorway: 'titanium_cobalt', accentColor: '#00E5FF', frameLength: 1.85, weightPlates: 8, hasDigitalConsole: false, pressExtension: 0.2, nightMode: false }
        }
    },
    relatedAssets: ['commercial_treadmill', 'adjustable_weight_bench', 'cable_crossover_tower', 'hex_dumbbell_rack'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, addCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['obsidian_crimson', 'titanium_cobalt', 'studio_volt'], 'obsidian_crimson');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const frameLength = clamp(options.frameLength, 1.55, 1.95, 1.75);
    const weightPlates = clampInt(options.weightPlates, 6, 14, 10);
    const hasDigitalConsole = options.hasDigitalConsole !== undefined ? Boolean(options.hasDigitalConsole) : true;
    const pressExtension = clamp(options.pressExtension, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, frameLength, weightPlates, hasDigitalConsole, pressExtension, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        obsidian_crimson: { frame: '#2E343E', shroud: '#464E5C', cushion: '#342B30', accent: '#C93B4B', glow: '#FF3B6B', chrome: '#C2CDD8', iron: '#3A414A', rubber: '#23272E' },
        titanium_cobalt: { frame: '#8A96A6', shroud: '#485466', cushion: '#253244', accent: '#2F6FD6', glow: '#00E5FF', chrome: '#CFD8E3', iron: '#363E4A', rubber: '#22262E' },
        studio_volt: { frame: '#363D47', shroud: '#525964', cushion: '#2A3038', accent: '#D4A24C', glow: '#FF9E2C', chrome: '#B8C4D0', iron: '#323842', rubber: '#20242A' }
    };
    const pal = PALETTES[colorway] || PALETTES.obsidian_crimson;
    const glowHex = resolveHex(accentColor, pal.glow);

    const halfL = frameLength * 0.5;
    const L = strictLayout({
        frameLength,
        halfL,
        zRear: -halfL,
        zFront: halfL,
        seatX: -0.18,
        towerX: 0.44,
        zTower: 0.06,
        zSeat: -halfL + 0.50,
        zBackPost: -halfL + 0.18,
        zRailRear: -halfL + 0.34,
        zRailFront: halfL - 0.14,
        zFootRest: halfL - 0.46,
        sledStroke: 0.26,
        seatTopY: 0.46,
        railY: 0.22,
        baseBeamY: 0.08,
        towerH: 1.56,
        towerW: 0.40,
        towerD: 0.46,
        plateH: 0.040,
        plateGap: 0.006,
        stackStroke: 0.22,
        weightPlates,
        rRail: 0.020,
        rGuideRod: 0.014,
        rPulley: 0.062,
        rGrip: 0.022,
        rBolt: 0.012
    });

    const sm = roleProfile.smoothness || 2.5;
    const matFrame = makeMat('mat_frame_steel', 'primary_surface', {
        color: pal.frame, roughness: 0.38, metalness: 0.42, hdrMetalness: 0.72, weathering: 'subtle'
    });
    const matShroud = makeMat('mat_shroud_panel', 'secondary_trim', {
        color: pal.shroud, roughness: 0.56, metalness: 0.28, microKind: 'panel_lines'
    });
    const matChrome = makeMat('mat_chrome_rail', 'metal_hardware', {
        color: pal.chrome, roughness: 0.20, metalness: 0.58, hdrMetalness: 0.92
    });
    const matIron = makeMat('mat_weight_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.48, metalness: 0.46, hdrMetalness: 0.78
    });
    const matCushion = makeMat('mat_cushion_leather', 'cloth_accent', {
        color: pal.cushion, roughness: 0.72, metalness: 0.02, microKind: 'leather'
    });
    const matRubber = makeMat('mat_rubber_grip', 'secondary_trim', {
        color: pal.rubber, roughness: 0.88, metalness: 0.02, microKind: 'rubber'
    });
    const matAccent = makeMat('mat_accent_paint', 'cloth_accent', {
        color: pal.accent, roughness: 0.34, metalness: 0.22
    });
    const matGlass = makeMat('mat_console_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.15, transparent: true, opacity: 0.32, depthWrite: false
    });
    const matGlow = makeMat('mat_led_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const matDecalPlacard = makeCanvasDecal('mat_decal_placard', (ctx, w, h) => {
        ctx.fillStyle = '#1C2129';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = pal.accent;
        ctx.lineWidth = 10;
        ctx.strokeRect(12, 12, w - 24, h - 24);
        ctx.fillStyle = pal.accent;
        ctx.fillRect(24, 24, w - 48, 66);
        ctx.fillStyle = '#FFF6E5';
        ctx.font = 'bold 34px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('SEATED LEG PRESS', w * 0.5, 68, w - 68);
        ctx.fillStyle = '#DCE4EE';
        ctx.font = 'bold 24px sans-serif';
        ctx.textAlign = 'left';
        ctx.fillText('1. ADJUST SEAT & SELECT LOAD', 38, 138, w - 76);
        ctx.fillText('2. PLACE FEET ON TREAD PLATE', 38, 178, w - 76);
        ctx.fillText('3. EXTEND LEGS SMOOTHLY', 38, 218, w - 76);
        ctx.strokeStyle = '#6D7A8C';
        ctx.lineWidth = 4;
        ctx.strokeRect(38, 250, w - 76, 168);
        ctx.fillStyle = '#28303D';
        ctx.fillRect(42, 254, w - 84, 160);
        ctx.strokeStyle = '#E2E9F2';
        ctx.lineWidth = 8;
        ctx.beginPath();
        ctx.moveTo(110, 388);
        ctx.lineTo(150, 315);
        ctx.lineTo(250, 315);
        ctx.lineTo(310, 360);
        ctx.stroke();
        ctx.fillStyle = pal.accent;
        ctx.beginPath();
        ctx.arc(140, 290, 20, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#8FD3F4';
        ctx.fillRect(340, 286, 98, 92);
        ctx.fillStyle = '#1C2129';
        ctx.font = 'bold 24px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('QUADS', 389, 326, 86);
        ctx.fillText('GLUTES', 389, 358, 86);
        ctx.fillStyle = '#9BA8B8';
        ctx.font = 'bold 20px sans-serif';
        ctx.fillText('MAX LOAD 220 KG / 485 LB', w * 0.5, 466, w - 72);
    }, { width: 512, height: 512, roughness: 0.42, metalness: 0.06, transparent: false });

    const matDecalConsole = makeCanvasDecal('mat_decal_console', (ctx, w, h) => {
        ctx.fillStyle = '#11161E';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = glowHex;
        ctx.lineWidth = 8;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = glowHex;
        ctx.font = 'bold 26px monospace';
        ctx.textAlign = 'left';
        ctx.fillText('LEG PRESS // TELEMETRY', 30, 54, w - 60);
        ctx.fillStyle = '#E8F2FF';
        ctx.font = 'bold 72px monospace';
        ctx.fillText('12', 36, 154, 150);
        ctx.fillText(`${weightPlates * 15}`, 230, 154, 240);
        ctx.fillStyle = '#8FA4BC';
        ctx.font = 'bold 24px sans-serif';
        ctx.fillText('REPS', 38, 192, 140);
        ctx.fillText('LOAD (KG)', 232, 192, 220);
        ctx.fillStyle = '#1D2736';
        ctx.fillRect(30, 222, w - 60, 48);
        ctx.fillStyle = glowHex;
        ctx.fillRect(34, 226, (w - 68) * (0.45 + pressExtension * 0.5), 40);
        ctx.fillStyle = '#DCE6F2';
        ctx.font = 'bold 24px monospace';
        ctx.fillText('TIME 01:42   PACE 2.1s', 34, 314, w - 68);
    }, {
        width: 512, height: 356, roughness: 0.24, metalness: 0.04, transparent: false,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.25 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.obsidian_crimson;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_frame_steel) matByName.mat_frame_steel.color.set(p.frame);
        if (matByName.mat_shroud_panel) matByName.mat_shroud_panel.color.set(p.shroud);
        if (matByName.mat_cushion_leather) matByName.mat_cushion_leather.color.set(p.cushion);
        if (matByName.mat_accent_paint) matByName.mat_accent_paint.color.set(p.accent);
        if (matByName.mat_chrome_rail) matByName.mat_chrome_rail.color.set(p.chrome);
        if (matByName.mat_led_glow) {
            matByName.mat_led_glow.color.set(g);
            setDayEmissive(matByName.mat_led_glow, g, 0.22);
            setNightEmissive(matByName.mat_led_glow, g, 1.45);
        }
        if (matByName.mat_decal_console) {
            setDayEmissive(matByName.mat_decal_console, g, 0.35);
            setNightEmissive(matByName.mat_decal_console, g, 1.25);
        }
    });

    const addFootBoot = (name, x, z) => {
        const boot = makeMesh(name, makeRoundedBox(0.11, 0.042, 0.13, 0.012, 2, sm), matRubber);
        boot.position.set(x, 0.021, z);
        animGroup.add(boot);
    };

    const footPts = [
        ['foot_chassis_fl', L.seatX + 0.24, L.zFront - 0.11],
        ['foot_chassis_fr', L.seatX - 0.24, L.zFront - 0.11],
        ['foot_chassis_rl', L.seatX + 0.24, L.zRear + 0.11],
        ['foot_chassis_rr', L.seatX - 0.24, L.zRear + 0.11],
        ['foot_tower_f', L.towerX + 0.16, L.zTower + 0.20],
        ['foot_tower_r', L.towerX + 0.16, L.zTower - 0.20]
    ];
    for (const [fName, fx, fz] of footPts) addFootBoot(fName, fx, fz);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const spineBeam = markNamedPart(makeMesh(
            `chassis_spine_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.072, 0.082, L.frameLength - 0.16, 0.014, 2, sm)),
            matFrame
        ));
        spineBeam.position.set(L.seatX + sgn * 0.18, L.baseBeamY, 0);
        animGroup.add(spineBeam);
    }

    const frontCross = makeMesh('chassis_cross_front', bakeConvexEdgeHighlight(makeRoundedBox(0.58, 0.076, 0.086, 0.014, 2, sm)), matFrame);
    frontCross.position.set(L.seatX, L.baseBeamY, L.zFront - 0.11);
    const rearCross = makeMesh('chassis_cross_rear', bakeConvexEdgeHighlight(makeRoundedBox(0.58, 0.076, 0.086, 0.014, 2, sm)), matFrame);
    rearCross.position.set(L.seatX, L.baseBeamY, L.zRear + 0.11);
    animGroup.add(frontCross, rearCross);

    const bridgeSpanX = (L.towerX + 0.18) - (L.seatX + 0.16);
    const bridgeMidX = ((L.seatX + 0.16) + (L.towerX + 0.18)) * 0.5;
    for (const sz of [-1, 1]) {
        const bridge = makeMesh(
            `chassis_tower_bridge_${sz > 0 ? 'f' : 'r'}`,
            bakeConvexEdgeHighlight(makeRoundedBox(bridgeSpanX, 0.074, 0.078, 0.012, 2, sm)),
            matFrame
        );
        bridge.position.set(bridgeMidX, L.baseBeamY, L.zTower + sz * 0.20);
        animGroup.add(bridge);
    }

    const gussetPts = [[0, 0], [0.14, 0], [0, 0.14]];
    const gussetGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(gussetPts, 0.018, 0.004, { axis: 'z', cornerRadius: 0.012 }));
    const boltGeo = makeLatheProfile([[0, 0], [L.rBolt, 0], [L.rBolt, 0.012], [L.rBolt * 0.65, 0.018], [0, 0.018]], 8);
    for (const sgn of [-1, 1]) {
        const g = makeMesh(`chassis_gusset_${sgn > 0 ? 'f' : 'r'}`, gussetGeo, matShroud);
        g.position.set(L.towerX - 0.16, L.baseBeamY + 0.025, L.zTower + sgn * 0.20);
        animGroup.add(g);
    }

    const seatPost = markNamedPart(makeMesh('seat_pedestal_post', bakeConvexEdgeHighlight(makeRoundedBox(0.11, 0.30, 0.14, 0.016, 2, sm)), matFrame));
    seatPost.position.set(L.seatX, 0.22, L.zSeat);
    const seatCarrier = makeMesh('seat_carrier_frame', makeRoundedBox(0.40, 0.048, 0.38, 0.012, 2, sm), matShroud);
    seatCarrier.position.set(L.seatX, 0.365, L.zSeat);
    const seatAdjustPin = makeMesh('seat_adjust_knob', boltGeo, matAccent);
    seatAdjustPin.rotation.z = Math.PI * 0.5;
    seatAdjustPin.scale.set(2.0, 2.2, 2.0);
    seatAdjustPin.position.set(L.seatX - 0.20, 0.365, L.zSeat + 0.06);
    animGroup.add(seatPost, seatCarrier, seatAdjustPin);

    const seatCushion = markNamedPart(makeMesh('seat_cushion_pad', makeRoundedBox(0.46, 0.086, 0.42, 0.032, 3, 2.2), matCushion));
    seatCushion.position.set(L.seatX, L.seatTopY - 0.043, L.zSeat);
    const seatTrimStripe = makeMesh('seat_accent_piping', makeRoundedBox(0.47, 0.016, 0.43, 0.007, 1, 2.6), matAccent);
    seatTrimStripe.position.set(L.seatX, L.seatTopY - 0.082, L.zSeat);
    animGroup.add(seatCushion, seatTrimStripe);

    const backTilt = -0.30;
    const backMidZ = L.zSeat - 0.26;
    const backMidY = 0.72;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        makeStrutBetween(`backrest_upright_${tag}`, [L.seatX + sgn * 0.14, L.baseBeamY + 0.02, L.zBackPost], [L.seatX + sgn * 0.14, 0.94, L.zBackPost - 0.06], 0.028, matFrame, { parent: animGroup, embed: 0.02 });
        makeStrutBetween(`backrest_brace_${tag}`, [L.seatX + sgn * 0.14, 0.36, L.zSeat - 0.14], [L.seatX + sgn * 0.14, 0.78, L.zBackPost - 0.04], 0.020, matFrame, { parent: animGroup, embed: 0.02 });
    }

    const backShell = markNamedPart(makeMesh('backrest_rear_shroud', makeRecessedPanel(0.40, 0.56, 0.048, 0.036, 0.020, 0.008, { upAxis: '-z' }), matShroud));
    backShell.position.set(L.seatX, backMidY, backMidZ - 0.048);
    backShell.rotation.x = backTilt;
    const backPad = markNamedPart(makeMesh('backrest_cushion_pad', makeRoundedBox(0.44, 0.58, 0.088, 0.034, 3, 2.2), matCushion));
    backPad.position.set(L.seatX, backMidY + 0.01, backMidZ + 0.01);
    backPad.rotation.x = backTilt;
    const lumbarPad = makeMesh('backrest_lumbar_bolster', makeRoundedBox(0.42, 0.14, 0.098, 0.038, 2, 2.2), matCushion);
    lumbarPad.position.set(L.seatX, backMidY - 0.14, backMidZ + 0.068);
    lumbarPad.rotation.x = backTilt;
    const headRest = makeMesh('backrest_headrest_pad', makeRoundedBox(0.28, 0.15, 0.078, 0.032, 2, 2.2), matCushion);
    headRest.position.set(L.seatX, backMidY + 0.36, backMidZ - 0.105);
    headRest.rotation.x = backTilt * 0.85;
    animGroup.add(backShell, backPad, lumbarPad, headRest);

    const gripGeo = makeLatheProfile([[0, 0], [L.rGrip * 0.88, 0], [L.rGrip, 0.02], [L.rGrip, 0.22], [L.rGrip * 0.88, 0.24], [0, 0.24]], 10);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const hx = L.seatX + sgn * 0.29;
        makeStrutBetween(`handle_stem_${tag}`, [L.seatX + sgn * 0.18, 0.36, L.zSeat + 0.02], [hx, 0.44, L.zSeat + 0.02], 0.016, matFrame, { parent: animGroup, embed: 0.015 });
        const grip = markNamedPart(makeMesh(`side_grip_${tag}`, gripGeo, matRubber));
        grip.rotation.x = Math.PI * 0.5;
        grip.position.set(hx, 0.44, L.zSeat - 0.08);
        const cap = makeMesh(`side_grip_cap_${tag}`, boltGeo, matChrome);
        cap.rotation.x = Math.PI * 0.5;
        cap.scale.set(1.6, 1.0, 1.6);
        cap.position.set(hx, 0.44, L.zSeat + 0.16);
        animGroup.add(grip, cap);
    }

    const leverPivot = markNamedPart(mountPivotAtLocal('lever_safety_pivot', animGroup, [L.seatX - 0.25, 0.35, L.zSeat + 0.14], {
        role: 'safety_lever', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [-35, 15] }, defaultOpenRatio: pressExtension
    }));
    const leverOff = makeOffsetGroup(leverPivot, 'lever_safety_offset', { rot: [-pressExtension * 0.45, 0, 0] });
    makeStrutBetween('safety_lever_arm', [0, 0, 0], [-0.03, 0.14, 0.08], 0.011, matChrome, { parent: leverOff, embed: 0.01 });
    const leverKnob = makeMesh('safety_lever_knob', new THREE.SphereGeometry(0.028, 10, 8), matAccent);
    leverKnob.position.set(-0.03, 0.15, 0.085);
    leverOff.add(leverKnob);

    const railLen = L.zRailFront - L.zRailRear;
    const railMidZ = (L.zRailFront + L.zRailRear) * 0.5;
    const railBlockRear = makeMesh('rail_endblock_rear', bakeConvexEdgeHighlight(makeRoundedBox(0.42, 0.15, 0.07, 0.012, 2, sm)), matFrame);
    railBlockRear.position.set(L.seatX, L.railY - 0.04, L.zRailRear);
    const railBlockFront = makeMesh('rail_endblock_front', bakeConvexEdgeHighlight(makeRoundedBox(0.42, 0.17, 0.08, 0.014, 2, sm)), matFrame);
    railBlockFront.position.set(L.seatX, L.railY - 0.03, L.zRailFront);
    animGroup.add(railBlockRear, railBlockFront);

    const railGeo = makeLatheProfile([[0, 0], [L.rRail, 0], [L.rRail, railLen], [0, railLen]], 12);
    const bumperGeo = makeLatheProfile([[0, 0], [0.034, 0], [0.032, 0.036], [0, 0.036]], 10);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const rx = L.seatX + sgn * 0.14;
        const rail = markNamedPart(makeMesh(`guide_rail_${tag}`, railGeo, matChrome));
        rail.rotation.x = Math.PI * 0.5;
        rail.position.set(rx, L.railY, L.zRailRear);
        const bumpF = makeMesh(`rail_bumper_f_${tag}`, bumperGeo, matRubber);
        bumpF.rotation.x = Math.PI * 0.5;
        bumpF.position.set(rx, L.railY, L.zRailFront - 0.07);
        const bumpR = makeMesh(`rail_bumper_r_${tag}`, bumperGeo, matRubber);
        bumpR.rotation.x = Math.PI * 0.5;
        bumpR.position.set(rx, L.railY, L.zRailRear + 0.03);
        animGroup.add(rail, bumpF, bumpR);
    }

    const sledPivot = markNamedPart(mountPivotAtLocal('sled_carriage_pivot', animGroup, [L.seatX, L.railY, L.zFootRest], {
        role: 'drawer_slide', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [0, L.sledStroke] }, defaultOpenRatio: pressExtension
    }));
    const sledSlideOff = makeOffsetGroup(sledPivot, 'sled_slide_offset', { pos: [0, 0, pressExtension * L.sledStroke] });

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const bx = sgn * 0.14;
        const bearing = makeMesh(`sled_bearing_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.088, 0.092, 0.22, 0.016, 2, sm)), matShroud);
        bearing.position.set(bx, 0, 0);
        sledSlideOff.add(bearing);
        makeStrutBetween(`sled_riser_${tag}`, [bx, 0.03, 0.04], [bx * 1.12, 0.36, 0.08], 0.026, matFrame, { parent: sledSlideOff, embed: 0.02 });
        makeStrutBetween(`sled_brace_${tag}`, [bx, 0.03, -0.07], [bx * 1.12, 0.26, 0.05], 0.020, matFrame, { parent: sledSlideOff, embed: 0.02 });
    }
    const sledBridge = makeMesh('sled_cross_bridge', makeRoundedBox(0.36, 0.064, 0.14, 0.012, 2, sm), matFrame);
    sledBridge.position.set(0, 0.04, 0);
    sledSlideOff.add(sledBridge);

    const footTilt = 0.26;
    const footPlateBack = markNamedPart(makeMesh('footplate_steel_back', bakeConvexEdgeHighlight(makeRoundedBox(0.58, 0.44, 0.044, 0.016, 2, sm)), matFrame));
    footPlateBack.position.set(0, 0.38, 0.05);
    footPlateBack.rotation.x = footTilt;
    const footTread = markNamedPart(makeMesh('footplate_rubber_tread', makeRoundedBox(0.52, 0.38, 0.020, 0.008, 1, 2.6), matRubber));
    footTread.position.set(0, 0.388, 0.022);
    footTread.rotation.x = footTilt;
    sledSlideOff.add(footPlateBack, footTread);

    for (let i = 0; i < 5; i++) {
        const dy = -0.13 + i * 0.065;
        const rib = makeMesh(`footplate_rib_${i + 1}`, makeRoundedBox(0.46, 0.016, 0.012, 0.004, 1, 2.6), matShroud);
        rib.position.set(0, 0.39 + dy * Math.cos(footTilt), 0.012 + dy * Math.sin(footTilt));
        rib.rotation.x = footTilt;
        sledSlideOff.add(rib);
    }
    const calfBar = makeMesh('footplate_calf_lip', makeRoundedBox(0.56, 0.038, 0.056, 0.010, 2, sm), matAccent);
    calfBar.position.set(0, 0.18, -0.025);
    calfBar.rotation.x = footTilt;
    sledSlideOff.add(calfBar);

    const towerBase = makeMesh('tower_base_plinth', bakeConvexEdgeHighlight(makeRoundedBox(L.towerW, 0.072, L.towerD + 0.06, 0.014, 2, sm)), matFrame);
    towerBase.position.set(L.towerX, L.baseBeamY, L.zTower);
    const towerCrown = markNamedPart(makeMesh('tower_top_crown', bakeConvexEdgeHighlight(makeRoundedBox(L.towerW + 0.04, 0.095, L.towerD + 0.08, 0.018, 2, sm)), matFrame));
    towerCrown.position.set(L.towerX, L.towerH, L.zTower);
    const towerLedStrip = makeMesh('tower_crown_led', makeRoundedBox(L.towerW + 0.05, 0.018, 0.024, 0.006, 1, 2.6), matGlow, false);
    towerLedStrip.position.set(L.towerX, L.towerH + 0.01, L.zTower + L.towerD * 0.5 + 0.036);
    animGroup.add(towerBase, towerCrown, towerLedStrip);

    for (const sz of [-1, 1]) {
        const col = markNamedPart(makeMesh(`tower_column_${sz > 0 ? 'f' : 'r'}`, bakeConvexEdgeHighlight(makeRoundedBox(0.086, L.towerH - 0.08, 0.086, 0.016, 2, sm)), matFrame));
        col.position.set(L.towerX, L.towerH * 0.5 + 0.02, L.zTower + sz * (L.towerD * 0.5 - 0.02));
        animGroup.add(col);
    }

    const outerShroud = markNamedPart(makeMesh(
        'tower_outer_shroud',
        makeRecessedPanel(0.042, L.towerH - 0.24, L.towerD - 0.04, 0.036, 0.018, 0.008, { upAxis: '+x' }),
        matShroud
    ));
    outerShroud.position.set(L.towerX + L.towerW * 0.5 - 0.02, L.towerH * 0.5 + 0.04, L.zTower);

    const rearShroud = makeMesh(
        'tower_rear_shroud',
        makeRecessedPanel(L.towerW - 0.06, L.towerH - 0.24, 0.042, 0.032, 0.018, 0.008, { upAxis: '-z' }),
        matShroud
    );
    rearShroud.position.set(L.towerX, L.towerH * 0.5 + 0.04, L.zTower - L.towerD * 0.5 + 0.01);

    const placardPanel = markNamedPart(makeMesh(
        'tower_front_placard_board',
        bakeConvexEdgeHighlight(makeRoundedBox(L.towerW - 0.04, 0.42, 0.032, 0.010, 2, sm)),
        matShroud
    ));
    placardPanel.position.set(L.towerX, L.towerH - 0.30, L.zTower + L.towerD * 0.5 + 0.028);
    animGroup.add(outerShroud, rearShroud, placardPanel);

    mountSurfaceDecal('decal_leg_press_placard', placardPanel, matDecalPlacard, [L.towerW - 0.08, 0.36], {
        face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto'
    });

    const guideGeo = makeLatheProfile([[0, 0], [L.rGuideRod, 0], [L.rGuideRod, L.towerH - 0.14], [0, L.towerH - 0.14]], 10);
    for (const sz of [-1, 1]) {
        const rod = makeMesh(`tower_guide_rod_${sz > 0 ? 'f' : 'r'}`, guideGeo, matChrome);
        rod.position.set(L.towerX, 0.11, L.zTower + sz * 0.105);
        animGroup.add(rod);
    }

    const plateStepY = L.plateH + L.plateGap;
    const baseStackY = 0.14;
    const activeCount = Math.max(3, Math.floor(L.weightPlates * 0.6));
    const staticCount = L.weightPlates - activeCount;

    for (let i = 0; i < staticCount; i++) {
        const py = baseStackY + i * plateStepY;
        const plate = makeMesh(`weight_plate_static_${i + 1}`, makeRoundedBox(0.28, L.plateH, 0.14, 0.008, 1, 2.6), matIron);
        plate.position.set(L.towerX, py, L.zTower);
        animGroup.add(plate);
    }

    const activeBaseY = baseStackY + staticCount * plateStepY;
    const stackPivot = markNamedPart(mountPivotAtLocal('weight_stack_pivot', animGroup, [L.towerX, activeBaseY, L.zTower], {
        role: 'weight_stack_slide', kind: 'prismatic_slide', axes: ['y'],
        limitsMeters: { y: [0, L.stackStroke] }, defaultOpenRatio: pressExtension
    }));
    const stackOff = makeOffsetGroup(stackPivot, 'weight_stack_offset', { pos: [0, pressExtension * L.stackStroke, 0] });

    for (let i = 0; i < activeCount; i++) {
        const py = i * plateStepY;
        const isTop = i === activeCount - 1;
        const plate = makeMesh(`weight_plate_active_${i + 1}`, makeRoundedBox(0.28, L.plateH, 0.14, 0.008, 1, 2.6), isTop ? matShroud : matIron);
        plate.position.set(0, py, 0);
        stackOff.add(plate);
    }
    const selectorPin = makeMesh('weight_selector_pin', makeRoundedBox(0.08, 0.022, 0.026, 0.008, 1, 2.6), matAccent);
    selectorPin.position.set(-0.155, 0, 0);
    const stemH = 0.12;
    const stackStem = makeMesh('weight_stack_stem', makeRoundedBox(0.036, stemH, 0.036, 0.006, 1, 2.6), matChrome);
    stackStem.position.set(0, (activeCount - 1) * plateStepY + stemH * 0.5 + 0.01, 0);
    stackOff.add(selectorPin, stackStem);

    const pulleyGeo = makeLatheProfile([
        [0, -0.016], [L.rPulley, -0.016], [L.rPulley, -0.008], [L.rPulley * 0.80, 0],
        [L.rPulley, 0.008], [L.rPulley, 0.016], [0, 0.016]
    ], 14);
    const addPulley = (name, pos, rotZ) => {
        const wheel = makeMesh(name, pulleyGeo, matChrome);
        wheel.rotation.z = rotZ;
        wheel.position.set(pos[0], pos[1], pos[2]);
        const hub = makeMesh(`${name}_hub`, boltGeo, matAccent);
        hub.rotation.z = rotZ;
        hub.position.set(pos[0], pos[1], pos[2]);
        animGroup.add(wheel, hub);
    };
    const pTop = [L.towerX, L.towerH - 0.10, L.zTower];
    const pBotTower = [L.towerX - 0.16, L.railY, L.zTower];
    const pMidSled = [L.seatX + 0.14, L.railY, L.zTower];
    addPulley('pulley_crown', pTop, Math.PI * 0.5);
    addPulley('pulley_tower_low', pBotTower, 0);
    addPulley('pulley_chassis_mid', pMidSled, 0);

    const stackTopY = activeBaseY + pressExtension * L.stackStroke + (activeCount - 1) * plateStepY + stemH;
    makeStrutBetween('cable_vertical_lift', [L.towerX, stackTopY, L.zTower], [pTop[0], pTop[1] - 0.02, pTop[2]], 0.006, matRubber, { parent: animGroup, embed: 0.01 });
    makeStrutBetween('cable_tower_drop', [pTop[0] - 0.05, pTop[1] - 0.02, pTop[2]], [pBotTower[0], pBotTower[1] + 0.03, pBotTower[2]], 0.006, matRubber, { parent: animGroup, embed: 0.01 });
    makeStrutBetween('cable_cross_transfer', [pBotTower[0], pBotTower[1], pBotTower[2]], [pMidSled[0], pMidSled[1], pMidSled[2]], 0.006, matRubber, { parent: animGroup, embed: 0.01 });
    makeStrutBetween('cable_sled_drive', [pMidSled[0], pMidSled[1], pMidSled[2]], [L.seatX + 0.12, L.railY, L.zFootRest + pressExtension * L.sledStroke], 0.006, matRubber, { parent: animGroup, embed: 0.01 });

    if (hasDigitalConsole) {
        const cx = L.towerX - 0.24;
        const cy = 1.18;
        const cz = L.zTower + 0.24;
        makeStrutBetween('console_mount_arm', [L.towerX - 0.02, 1.10, L.zTower + 0.18], [cx, cy, cz], 0.018, matFrame, { parent: animGroup, embed: 0.02 });
        const consoleBody = markNamedPart(makeMesh('digital_console_housing', bakeConvexEdgeHighlight(makeRoundedBox(0.28, 0.20, 0.044, 0.014, 2, sm)), matFrame));
        consoleBody.position.set(cx, cy, cz);
        consoleBody.rotation.set(-0.22, -0.58, 0);
        const consoleGlass = makeMesh('digital_console_glass', makeRoundedBox(0.23, 0.15, 0.008, 0.004, 1, 2.6), matGlass, false);
        consoleGlass.position.set(cx - 0.015, cy + 0.005, cz + 0.022);
        consoleGlass.rotation.set(-0.22, -0.58, 0);
        animGroup.add(consoleBody, consoleGlass);

        mountSurfaceDecal('decal_console_screen', consoleBody, matDecalConsole, [0.22, 0.145], {
            face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto'
        });

        const cupX = L.towerX + L.towerW * 0.5 + 0.065;
        const cupY = 0.92;
        makeStrutBetween('bottle_holder_bracket', [L.towerX + L.towerW * 0.5 - 0.02, cupY, L.zTower + 0.12], [cupX, cupY, L.zTower + 0.12], 0.012, matChrome, { parent: animGroup, embed: 0.015 });
        const cupGeo = makeLatheProfile([[0, 0], [0.052, 0], [0.058, 0.13], [0.048, 0.13], [0.044, 0.014], [0, 0.014]], 12);
        const cupMesh = markNamedPart(makeMesh('tower_bottle_caddy', cupGeo, matShroud));
        cupMesh.position.set(cupX, cupY - 0.065, L.zTower + 0.12);
        animGroup.add(cupMesh);
        cupGeo.dispose();

        addSocket('cup_slot', animGroup, [cupX, cupY - 0.04, L.zTower + 0.12], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    }

    gussetGeo.dispose();
    boltGeo.dispose();
    gripGeo.dispose();
    railGeo.dispose();
    bumperGeo.dispose();
    guideGeo.dispose();
    pulleyGeo.dispose();

    addSocket('seat_point', animGroup, [L.seatX, L.seatTopY, L.zSeat], [0, 0, 0], { accepts: ['character_rider', 'prop_small'] });
    addSocket('top_stack', animGroup, [L.towerX, L.towerH + 0.048, L.zTower], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('interior_socket', sledSlideOff, [0, 0.36, -0.02], [0, Math.PI, 0], { accepts: ['character_foot_ik', 'prop_small'] });

    addCollider({
        name: 'col_chassis_main', type: 'box', parentNode: animGroup,
        center: [L.seatX, 0.54, 0], halfExtents: [0.34, 0.54, L.halfL], layer: 'prop'
    });
    addCollider({
        name: 'col_weight_tower', type: 'box', parentNode: animGroup,
        center: [L.towerX, L.towerH * 0.5 + 0.03, L.zTower], halfExtents: [0.24, L.towerH * 0.5 + 0.03, 0.28], layer: 'prop'
    });
    addAutoCollider(sledSlideOff, { name: 'col_footplate_sled', type: 'box', parentNode: sledSlideOff, layer: 'mechanism' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}