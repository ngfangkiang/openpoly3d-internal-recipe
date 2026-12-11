// Asset: gym_weight_bench | Pack: gym_fitness | OpenPoly3D V1.0 Recipe
export const meta = {
    id: 'gym_weight_bench',
    name: 'Pro Adjustable Weight Bench',
    pack: 'gym_fitness',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.05, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['seating_bench', 'adjustable_incline', 'barbell_rack', 'leg_developer'],
    sceneTags: ['gym', 'fitness', 'weight_bench', 'barbell', 'furniture', 'steel', 'industrial'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'iron_crimson', options: ['iron_crimson', 'volt_obsidian', 'cobalt_steel'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        rackWidth: { type: 'number', group: 'proportion', default: 1.00, min: 0.86, max: 1.14, step: 0.07 },
        hasBarbellRack: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.35, min: 0.0, max: 1.0, step: 0.15 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Crimson Incline Bench', values: { colorway: 'iron_crimson', accentColor: '', rackWidth: 1.00, hasBarbellRack: true, openAmount: 0.35, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Flat Utility Bench', values: { colorway: 'cobalt_steel', accentColor: '', rackWidth: 0.86, hasBarbellRack: false, openAmount: 0.0, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Heavy Pro Rack Max', values: { colorway: 'volt_obsidian', accentColor: '', rackWidth: 1.14, hasBarbellRack: true, openAmount: 0.85, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Night Studio Gym', values: { colorway: 'iron_crimson', accentColor: '#00E5FF', rackWidth: 1.07, hasBarbellRack: true, openAmount: 0.60, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Stealth Dumbbell Bench', values: { colorway: 'volt_obsidian', accentColor: '#FF9E2C', rackWidth: 0.93, hasBarbellRack: false, openAmount: 0.50, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['gym_dumbbell_rack', 'gym_squat_power_rack', 'gym_treadmill_pro', 'gym_kettlebell_set'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeGroup, makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, mountOnBounds,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, buildTelescopingPiston,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['iron_crimson', 'volt_obsidian', 'cobalt_steel'], 'iron_crimson');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const rackWidth = clamp(options.rackWidth, 0.86, 1.14, 1.00);
    const hasBarbellRack = options.hasBarbellRack !== undefined ? Boolean(options.hasBarbellRack) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.35);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, rackWidth, hasBarbellRack, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: 'ergonomic_furniture', sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        iron_crimson: { frame: '#2B3038', trim: '#C93B4B', pad: '#23272E', rubber: '#1C1F24', chrome: '#C4CFD9', plateA: '#C93B4B', plateB: '#2F6FD6', glow: '#FF3B6B' },
        volt_obsidian: { frame: '#24272D', trim: '#D9A726', pad: '#1E2228', rubber: '#181A1F', chrome: '#BDC8D4', plateA: '#D9A726', plateB: '#3B8C5A', glow: '#FF9E2C' },
        cobalt_steel: { frame: '#363E4A', trim: '#2F6FD6', pad: '#262C36', rubber: '#1D2128', chrome: '#C8D3DE', plateA: '#2F6FD6', plateB: '#D4A24C', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.iron_crimson;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        seatY: 0.45 * S,
        padW: 0.30 * S,
        padH: 0.068 * S,
        seatL: 0.38 * S,
        seatZ: 0.26 * S,
        backL: 0.78 * S,
        hingeZ: 0.04 * S,
        hingeY: 0.364 * S,
        spineY: 0.315 * S,
        spineRailX: 0.068 * S,
        frontFootZ: 0.50 * S,
        rearFootZ: -0.62 * S,
        footW: 0.56 * S,
        footH: 0.056 * S,
        rackHalfW: rackWidth * 0.5 * S,
        rackZ: -0.58 * S,
        rackH: 1.18 * S,
        jCupY: 1.04 * S,
        barLen: (rackWidth + 0.74) * S,
        leverY: 0.34 * S,
        leverZ: 0.56 * S,
        inclineRad: openAmount * 1.0472,
        leverRad: -openAmount * 0.32,
        hasBarbellRack: hasBarbellRack ? 1 : 0,
        smooth: roleProfile.smoothness || 2.5
    });

    const matFrame = makeMat('mat_bench_frame', 'metal_hardware', {
        color: pal.frame, roughness: 0.44, metalness: 0.48, hdrMetalness: 0.82, weathering: 'subtle'
    });
    const matTrim = makeMat('mat_bench_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.36, metalness: 0.28, hdrMetalness: 0.52
    });
    const matPad = makeMat('mat_bench_leather', 'primary_surface', {
        color: pal.pad, roughness: 0.72, metalness: 0.02, microKind: 'leather'
    });
    const matRubber = makeMat('mat_bench_rubber', 'stone_mineral', {
        color: pal.rubber, roughness: 0.86, metalness: 0.02, microKind: 'rubber'
    });
    const matChrome = makeMat('mat_bench_chrome', 'metal_hardware', {
        color: pal.chrome, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.92, microKind: 'knurled_grip'
    });
    const matPlateA = makeMat('mat_plate_heavy', 'cloth_accent', {
        color: pal.plateA, roughness: 0.78, metalness: 0.04, microKind: 'rubber'
    });
    const matPlateB = makeMat('mat_plate_mid', 'secondary_trim', {
        color: pal.plateB, roughness: 0.78, metalness: 0.04, microKind: 'rubber'
    });
    const matGlow = makeMat('mat_bench_led', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const inclineDegText = `${Math.round((L.inclineRad * 180) / Math.PI)}°`;
    const matConsoleDecal = makeCanvasDecal('mat_bench_oled', (ctx, w, h) => {
        ctx.fillStyle = '#0E1218';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = glowHex;
        ctx.lineWidth = 8;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = '#9BA8B8';
        ctx.font = 'bold 28px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('INCLINE ANGLE', w * 0.5, h * 0.30, w - 36);
        ctx.fillStyle = '#FFFFFF';
        ctx.font = 'bold 74px sans-serif';
        ctx.fillText(inclineDegText, w * 0.5, h * 0.66, w - 36);
        ctx.fillStyle = glowHex;
        ctx.fillRect(36, h * 0.78, (w - 72) * Math.max(0.12, openAmount), 18);
    }, {
        width: 256, height: 192, transparent: false, roughness: 0.14, metalness: 0.06,
        emissive: '#FFFFFF', emissiveIntensity: nightMode ? 0.95 : 0.28,
        dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.28,
        nightEmissive: '#FFFFFF', nightEmissiveIntensity: 0.95
    });

    const matBackBadge = makeCanvasDecal('mat_bench_badge', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#1E232B';
        ctx.fillRect(8, 8, w - 16, h - 16);
        ctx.strokeStyle = pal.trim;
        ctx.lineWidth = 8;
        ctx.strokeRect(14, 14, w - 28, h - 28);
        ctx.fillStyle = '#EEF5FB';
        ctx.font = 'bold 42px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('PRO-FID 450', w * 0.5, h * 0.48, w - 40);
        ctx.fillStyle = pal.trim;
        ctx.font = 'bold 24px sans-serif';
        ctx.fillText('MAX LOAD 450 KG', w * 0.5, h * 0.78, w - 40);
    }, { width: 256, height: 128, roughness: 0.34, metalness: 0.22 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.iron_crimson;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_bench_frame) matByName.mat_bench_frame.color.set(p.frame);
        if (matByName.mat_bench_trim) matByName.mat_bench_trim.color.set(p.trim);
        if (matByName.mat_bench_leather) matByName.mat_bench_leather.color.set(p.pad);
        if (matByName.mat_bench_rubber) matByName.mat_bench_rubber.color.set(p.rubber);
        if (matByName.mat_plate_heavy) matByName.mat_plate_heavy.color.set(p.plateA);
        if (matByName.mat_plate_mid) matByName.mat_plate_mid.color.set(p.plateB);
        if (matByName.mat_bench_led) {
            matByName.mat_bench_led.color.set(g);
            setDayEmissive(matByName.mat_bench_led, g, 0.22);
            setNightEmissive(matByName.mat_bench_led, g, 1.45);
        }
        if (matByName.mat_bench_oled) {
            setDayEmissive(matByName.mat_bench_oled, '#FFFFFF', 0.28);
            setNightEmissive(matByName.mat_bench_oled, '#FFFFFF', 0.95);
        }
    });

    const baseGroup = makeGroup('bench_frame_group');
    animGroup.add(baseGroup);

    const rearFootSpan = hasBarbellRack ? Math.max(L.footW, L.rackHalfW * 2 + 0.14 * S) : L.footW;
    const frontFootBar = markNamedPart(makeMesh('bench_front_stabilizer', bakeConvexEdgeHighlight(makeRoundedBox(L.footW, L.footH, 0.072 * S, 0.012 * S, 2, L.smooth)), matFrame));
    frontFootBar.position.set(0, L.footH * 0.5 + 0.012 * S, L.frontFootZ);
    const rearFootBar = markNamedPart(makeMesh('bench_rear_stabilizer', bakeConvexEdgeHighlight(makeRoundedBox(rearFootSpan, L.footH, 0.078 * S, 0.012 * S, 2, L.smooth)), matFrame));
    rearFootBar.position.set(0, L.footH * 0.5 + 0.012 * S, L.rearFootZ);
    baseGroup.add(frontFootBar, rearFootBar);

    const footCapGeo = makeRoundedBox(0.088 * S, 0.068 * S, 0.094 * S, 0.014 * S, 2, 2.3);
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const fCap = makeMesh(`bench_foot_front_${tag}`, footCapGeo, matRubber);
        fCap.position.set(sx * (L.footW * 0.5 - 0.02 * S), 0.034 * S, L.frontFootZ);
        const rCap = makeMesh(`bench_foot_rear_${tag}`, footCapGeo, matRubber);
        rCap.position.set(sx * (rearFootSpan * 0.5 - 0.02 * S), 0.034 * S, L.rearFootZ);
        baseGroup.add(fCap, rCap);
    }
    footCapGeo.dispose();

    const rWheel = 0.044 * S;
    const wheelGeo = makeLatheProfile([
        [0, -0.016 * S], [rWheel * 0.92, -0.016 * S], [rWheel, -0.011 * S],
        [rWheel, 0.011 * S], [rWheel * 0.92, 0.016 * S], [0, 0.016 * S]
    ], 14);
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const tw = makeMesh(`bench_transport_wheel_${tag}`, wheelGeo, matRubber);
        tw.rotation.z = Math.PI * 0.5;
        tw.position.set(sx * 0.18 * S, rWheel + 0.004 * S, L.rearFootZ - 0.052 * S);
        const hub = makeMesh(`bench_wheel_hub_${tag}`, makeRoundedBox(0.038 * S, 0.024 * S, 0.024 * S, 0.006 * S, 1, 2.4), matChrome);
        hub.position.set(sx * 0.18 * S, rWheel + 0.004 * S, L.rearFootZ - 0.052 * S);
        makeStrutBetween(`bench_wheel_fork_${tag}`, [sx * 0.18 * S, L.footH * 0.65, L.rearFootZ - 0.018 * S], [sx * 0.18 * S, rWheel + 0.004 * S, L.rearFootZ - 0.052 * S], 0.012 * S, matFrame, { parent: baseGroup, embed: 0.012 * S });
        baseGroup.add(tw, hub);
    }
    wheelGeo.dispose();

    const handleGrip = makeMesh('bench_front_handle', makeRoundedBox(0.16 * S, 0.024 * S, 0.024 * S, 0.010 * S, 2, 2.4), matRubber);
    handleGrip.position.set(0, 0.046 * S, L.frontFootZ + 0.088 * S);
    baseGroup.add(handleGrip);
    for (const sx of [-1, 1]) {
        makeStrutBetween(`bench_handle_arm_${sx > 0 ? 'l' : 'r'}`, [sx * 0.068 * S, 0.044 * S, L.frontFootZ + 0.024 * S], [sx * 0.068 * S, 0.046 * S, L.frontFootZ + 0.088 * S], 0.010 * S, matChrome, { parent: baseGroup, embed: 0.012 * S });
    }

    const spineLen = (L.frontFootZ - L.rearFootZ) + 0.06 * S;
    const spineMidZ = (L.frontFootZ + L.rearFootZ) * 0.5;
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const rail = markNamedPart(makeMesh(`bench_spine_rail_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.056 * S, spineLen, 0.009 * S, 2, L.smooth)), matFrame));
        rail.position.set(sx * L.spineRailX, L.spineY, spineMidZ);
        baseGroup.add(rail);

        makeStrutBetween(`bench_col_front_${tag}`, [sx * L.spineRailX, L.footH * 0.55, L.frontFootZ], [sx * L.spineRailX, L.spineY, L.frontFootZ - 0.06 * S], 0.026 * S, matFrame, { parent: baseGroup, embed: 0.018 * S });
        makeStrutBetween(`bench_col_rear_${tag}`, [sx * L.spineRailX, L.footH * 0.55, L.rearFootZ], [sx * L.spineRailX, L.spineY, L.rearFootZ + 0.07 * S], 0.026 * S, matFrame, { parent: baseGroup, embed: 0.018 * S });
    }

    const lowerTieBar = makeMesh('bench_lower_clevis_bar', makeRoundedBox(L.spineRailX * 2 + 0.05 * S, 0.042 * S, 0.056 * S, 0.008 * S, 2, 2.5), matFrame);
    lowerTieBar.position.set(0, 0.14 * S, -0.26 * S);
    baseGroup.add(lowerTieBar);
    for (const sx of [-1, 1]) {
        makeStrutBetween(`bench_clevis_brace_${sx > 0 ? 'l' : 'r'}`, [sx * L.spineRailX, 0.14 * S, -0.26 * S], [sx * L.spineRailX, L.footH * 0.55, L.rearFootZ + 0.02 * S], 0.018 * S, matFrame, { parent: baseGroup, embed: 0.015 * S });
        makeStrutBetween(`bench_clevis_up_${sx > 0 ? 'l' : 'r'}`, [sx * L.spineRailX, 0.14 * S, -0.26 * S], [sx * L.spineRailX, L.spineY, -0.26 * S], 0.016 * S, matFrame, { parent: baseGroup, embed: 0.015 * S });
    }

    const ladderBar = makeMesh('bench_incline_ladder', makeRecessedPanel(0.088 * S, 0.034 * S, 0.46 * S, 0.014 * S, 0.018 * S, 0.005 * S, { upAxis: '+y' }), matTrim);
    ladderBar.position.set(0, L.spineY + 0.014 * S, -0.30 * S);
    const ledUnderStrip = makeMesh('bench_under_led_strip', makeRoundedBox(0.032 * S, 0.012 * S, 0.54 * S, 0.004 * S, 1, 2.4), matGlow, false);
    ledUnderStrip.position.set(0, L.spineY - 0.026 * S, 0.02 * S);
    baseGroup.add(ladderBar, ledUnderStrip);

    const gussetPts = [[0, 0], [0.11 * S, 0], [0.11 * S, 0.035 * S], [0.035 * S, 0.11 * S], [0, 0.11 * S]];
    const gussetGeo = makeBeveledExtrude(gussetPts, 0.012 * S, 0.003 * S, { axis: 'x', cornerRadius: 0.008 * S });
    for (const sx of [-1, 1]) {
        const gFront = makeMesh(`bench_gusset_front_${sx > 0 ? 'l' : 'r'}`, gussetGeo, matTrim);
        gFront.position.set(sx * (L.spineRailX + 0.026 * S), L.spineY - 0.11 * S, L.frontFootZ - 0.15 * S);
        baseGroup.add(gFront);
    }
    gussetGeo.dispose();

    const seatPan = makeMesh('bench_seat_pan', makeRoundedBox(L.padW * 0.86, 0.018 * S, L.seatL * 0.88, 0.006 * S, 1, 2.5), matFrame);
    seatPan.position.set(0, L.seatY - L.padH - 0.006 * S, L.seatZ);
    const seatPad = markNamedPart(makeMesh('bench_seat_cushion', makeRoundedBox(L.padW, L.padH, L.seatL, 0.026 * S, 3, 2.25), matPad));
    seatPad.position.set(0, L.seatY - L.padH * 0.5, L.seatZ);
    const seatStripe = makeMesh('bench_seat_stripe', makeRoundedBox(0.058 * S, 0.008 * S, L.seatL * 0.84, 0.003 * S, 1, 2.4), matTrim);
    seatStripe.position.set(0, L.seatY + 0.002 * S, L.seatZ);
    baseGroup.add(seatPan, seatPad, seatStripe);

    const consoleBox = markNamedPart(makeMesh('bench_telemetry_console', bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.072 * S, 0.044 * S, 0.010 * S, 2, 2.5)), matFrame));
    consoleBox.position.set(L.spineRailX + 0.068 * S, L.spineY + 0.018 * S, 0.24 * S);
    consoleBox.rotation.set(-0.35, 0.42, 0);
    baseGroup.add(consoleBox);
    mountSurfaceDecal('bench_oled_screen', consoleBox, matConsoleDecal, [0.088 * S, 0.056 * S], { face: '+z', surfaceOffset: 0.003 * S });

    const hingeBoss = makeMesh('bench_hinge_knuckle', makeRoundedBox(L.spineRailX * 2 + 0.09 * S, 0.044 * S, 0.046 * S, 0.012 * S, 2, 2.4), matTrim);
    hingeBoss.position.set(0, L.hingeY, L.hingeZ);
    baseGroup.add(hingeBoss);

    const backrestPivot = markNamedPart(mountPivotAtLocal('backrest_pivot', animGroup, [0, L.hingeY, L.hingeZ], {
        role: 'backrest_incline', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [0, 70] }, defaultOpenRatio: openAmount
    }));
    const backrestOff = makeOffsetGroup(backrestPivot, 'backrest_incline_offset', { rot: [L.inclineRad, 0, 0] });

    const backShell = markNamedPart(makeMesh('bench_backrest_shell', makeRecessedPanel(L.padW * 0.90, 0.026 * S, L.backL * 0.94, 0.026 * S, 0.014 * S, 0.006 * S, { upAxis: '-y' }), matFrame));
    backShell.position.set(0, 0.008 * S, -L.backL * 0.5 - 0.012 * S);
    const backPad = markNamedPart(makeMesh('bench_backrest_cushion', makeRoundedBox(L.padW, L.padH, L.backL, 0.028 * S, 3, 2.25), matPad));
    backPad.position.set(0, L.padH * 0.5 + 0.018 * S, -L.backL * 0.5 - 0.012 * S);
    const backStripe = makeMesh('bench_backrest_stripe', makeRoundedBox(0.058 * S, 0.008 * S, L.backL * 0.78, 0.003 * S, 1, 2.4), matTrim);
    backStripe.position.set(0, L.padH + 0.020 * S, -L.backL * 0.5 - 0.012 * S);
    const headrestPad = makeMesh('bench_headrest_bolster', makeRoundedBox(L.padW * 0.84, 0.044 * S, 0.14 * S, 0.018 * S, 2, 2.2), matPad);
    headrestPad.position.set(0, L.padH + 0.028 * S, -L.backL + 0.08 * S);
    backrestOff.add(backShell, backPad, backStripe, headrestPad);
    mountSurfaceDecal('bench_backrest_badge', backShell, matBackBadge, [0.16 * S, 0.08 * S], { face: '-y', surfaceOffset: 0.004 * S });

    buildTelescopingPiston(
        'backrest_assist', animGroup, [0, 0.14 * S, -0.26 * S],
        backrestOff, [0, 0.004 * S, -0.28 * S], [0.018 * S, 0.011 * S],
        { cylinder: matFrame, rod: matChrome },
        { embed: 0.015 * S, maxStrokeRatio: 2.15 }
    );

    const leverBracket = makeMesh('bench_lever_mount', makeRoundedBox(0.11 * S, 0.09 * S, 0.11 * S, 0.012 * S, 2, 2.5), matFrame);
    leverBracket.position.set(0, L.leverY, L.leverZ - 0.04 * S);
    const popPinGeo = makeLatheProfile([[0, 0], [0.018 * S, 0], [0.022 * S, 0.018 * S], [0.016 * S, 0.036 * S], [0, 0.036 * S]], 10);
    const popPin = makeMesh('bench_lever_pop_pin', popPinGeo, matTrim);
    popPin.rotation.z = -Math.PI * 0.5;
    popPin.position.set(0.056 * S, L.leverY, L.leverZ - 0.04 * S);
    baseGroup.add(leverBracket, popPin);
    popPinGeo.dispose();

    const rRoller = 0.042 * S;
    const rollerGeo = makeLatheProfile([
        [0, -0.075 * S], [rRoller * 0.82, -0.075 * S], [rRoller, -0.062 * S],
        [rRoller, 0.062 * S], [rRoller * 0.82, 0.075 * S], [0, 0.075 * S]
    ], 14);
    const upperRollerBar = makeMesh('bench_thigh_roller_bar', makeRoundedBox(0.38 * S, 0.024 * S, 0.024 * S, 0.008 * S, 1, 2.4), matChrome);
    upperRollerBar.position.set(0, L.leverY + 0.048 * S, L.leverZ - 0.02 * S);
    baseGroup.add(upperRollerBar);
    for (const sx of [-1, 1]) {
        const uRoll = makeMesh(`bench_thigh_roller_${sx > 0 ? 'l' : 'r'}`, rollerGeo, matRubber);
        uRoll.rotation.z = Math.PI * 0.5;
        uRoll.position.set(sx * 0.145 * S, L.leverY + 0.048 * S, L.leverZ - 0.02 * S);
        baseGroup.add(uRoll);
    }

    const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [0, L.leverY, L.leverZ], {
        role: 'leg_developer_arm', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [-65, 0] }, defaultOpenRatio: openAmount
    }));
    const leverOff = makeOffsetGroup(leverPivot, 'lever_swing_offset', { rot: [L.leverRad, 0, 0] });
    const leverArm = markNamedPart(makeMesh('bench_leg_dev_arm', bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, 0.28 * S, 0.052 * S, 0.010 * S, 2, L.smooth)), matFrame));
    leverArm.position.set(0, -0.13 * S, 0);
    const ankleBar = makeMesh('bench_ankle_roller_bar', makeRoundedBox(0.38 * S, 0.024 * S, 0.024 * S, 0.008 * S, 1, 2.4), matChrome);
    ankleBar.position.set(0, -0.23 * S, 0.02 * S);
    const weightPegGeo = makeLatheProfile([[0, 0], [0.024 * S, 0], [0.024 * S, 0.16 * S], [0.018 * S, 0.175 * S], [0, 0.175 * S]], 12);
    const weightPeg = makeMesh('bench_leg_weight_peg', weightPegGeo, matChrome);
    weightPeg.rotation.x = Math.PI * 0.5;
    weightPeg.position.set(0, -0.21 * S, 0.02 * S);
    leverOff.add(leverArm, ankleBar, weightPeg);
    for (const sx of [-1, 1]) {
        const aRoll = makeMesh(`bench_ankle_roller_${sx > 0 ? 'l' : 'r'}`, rollerGeo, matRubber);
        aRoll.rotation.z = Math.PI * 0.5;
        aRoll.position.set(sx * 0.145 * S, -0.23 * S, 0.02 * S);
        leverOff.add(aRoll);
    }
    rollerGeo.dispose();
    weightPegGeo.dispose();

    const rackGroup = makeGroup('bench_barbell_rack_group');
    if (hasBarbellRack) {
        animGroup.add(rackGroup);
        const jCupPts = [[0, 0], [0.12 * S, 0], [0.12 * S, 0.068 * S], [0.088 * S, 0.068 * S], [0.088 * S, 0.028 * S], [0.032 * S, 0.028 * S], [0.032 * S, 0.12 * S], [0, 0.12 * S]];
        const jCupGeo = makeBeveledExtrude(jCupPts, 0.056 * S, 0.005 * S, { axis: 'x', cornerRadius: 0.006 * S });

        for (const sx of [-1, 1]) {
            const tag = sx > 0 ? 'l' : 'r';
            const ux = sx * L.rackHalfW;
            const upright = markNamedPart(makeMesh(`rack_upright_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.064 * S, L.rackH, 0.064 * S, 0.010 * S, 2, L.smooth)), matFrame));
            upright.position.set(ux, L.rackH * 0.5 + 0.02 * S, L.rackZ);
            const cap = makeMesh(`rack_upright_cap_${tag}`, makeRoundedBox(0.072 * S, 0.024 * S, 0.072 * S, 0.008 * S, 1, 2.4), matRubber);
            cap.position.set(ux, L.rackH + 0.028 * S, L.rackZ);
            const strip = makeMesh(`rack_index_strip_${tag}`, makeRecessedPanel(0.036 * S, 0.62 * S, 0.016 * S, 0.008 * S, 0.008 * S, 0.003 * S), matTrim);
            strip.position.set(ux, 0.72 * S, L.rackZ + 0.034 * S);
            const jCup = markNamedPart(makeMesh(`rack_jcup_${tag}`, jCupGeo, matTrim));
            jCup.position.set(ux, L.jCupY - 0.032 * S, L.rackZ + 0.016 * S);
            const safetyArm = makeMesh(`rack_spotter_arm_${tag}`, makeRoundedBox(0.054 * S, 0.044 * S, 0.24 * S, 0.009 * S, 2, 2.5), matRubber);
            safetyArm.position.set(ux, 0.66 * S, L.rackZ + 0.13 * S);
            makeStrutBetween(`rack_base_brace_${tag}`, [ux, 0.06 * S, L.rackZ + 0.16 * S], [ux, 0.32 * S, L.rackZ], 0.020 * S, matFrame, { parent: rackGroup, embed: 0.016 * S });
            const sideFoot = makeMesh(`rack_side_foot_${tag}`, makeRoundedBox(0.070 * S, 0.054 * S, 0.28 * S, 0.010 * S, 2, 2.5), matFrame);
            sideFoot.position.set(ux, 0.036 * S, L.rackZ + 0.07 * S);
            rackGroup.add(upright, cap, strip, jCup, safetyArm, sideFoot);
        }
        jCupGeo.dispose();

        const crossBeam = markNamedPart(makeMesh('rack_rear_crossbeam', bakeConvexEdgeHighlight(makeRoundedBox(L.rackHalfW * 2 - 0.02 * S, 0.064 * S, 0.054 * S, 0.010 * S, 2, L.smooth)), matFrame));
        crossBeam.position.set(0, 0.18 * S, L.rackZ);
        const rearPlaque = makeMesh('rack_rear_plaque', makeRoundedBox(0.24 * S, 0.095 * S, 0.016 * S, 0.005 * S, 1, 2.4), matFrame);
        mountOnBounds(rearPlaque, crossBeam, '-z', 0.002 * S, [0, 0, 0], rackGroup);
        mountSurfaceDecal('rack_spec_decal', rearPlaque, matBackBadge, [0.21 * S, 0.080 * S], { face: '-z', surfaceOffset: 0.004 * S });
        rackGroup.add(crossBeam);

        const barY = L.jCupY + 0.016 * S;
        const barZ = L.rackZ + 0.076 * S;
        const rBar = 0.016 * S;
        const rSleeve = 0.026 * S;
        const halfShaft = L.rackHalfW + 0.08 * S;
        const halfBar = L.barLen * 0.5;
        const barGeo = makeLatheProfile([
            [0, -halfBar], [rSleeve, -halfBar], [rSleeve, -halfShaft - 0.015 * S],
            [rSleeve * 1.38, -halfShaft - 0.015 * S], [rSleeve * 1.38, -halfShaft],
            [rBar, -halfShaft], [rBar, halfShaft],
            [rSleeve * 1.38, halfShaft], [rSleeve * 1.38, halfShaft + 0.015 * S],
            [rSleeve, halfShaft + 0.015 * S], [rSleeve, halfBar], [0, halfBar]
        ], 14);
        const barbellMesh = markNamedPart(makeMesh('gym_olympic_barbell', barGeo, matChrome));
        barbellMesh.rotation.z = Math.PI * 0.5;
        barbellMesh.position.set(0, barY, barZ);
        rackGroup.add(barbellMesh);
        barGeo.dispose();

        const rPlateA = 0.215 * S;
        const rPlateB = 0.170 * S;
        const plateAGeo = makeLatheProfile([
            [0, -0.024 * S], [rPlateA * 0.90, -0.024 * S], [rPlateA, -0.016 * S],
            [rPlateA, 0.016 * S], [rPlateA * 0.90, 0.024 * S], [0, 0.024 * S]
        ], 18);
        const plateBGeo = makeLatheProfile([
            [0, -0.020 * S], [rPlateB * 0.90, -0.020 * S], [rPlateB, -0.013 * S],
            [rPlateB, 0.013 * S], [rPlateB * 0.90, 0.020 * S], [0, 0.020 * S]
        ], 18);
        const collarGeo = makeLatheProfile([
            [0, -0.018 * S], [0.038 * S, -0.018 * S], [0.038 * S, 0.018 * S], [0, 0.018 * S]
        ], 12);

        for (const sx of [-1, 1]) {
            const tag = sx > 0 ? 'l' : 'r';
            const pA = markNamedPart(makeMesh(`barbell_plate_20kg_${tag}`, plateAGeo, matPlateA));
            pA.rotation.z = Math.PI * 0.5;
            pA.position.set(sx * (halfShaft + 0.044 * S), barY, barZ);
            const pB = makeMesh(`barbell_plate_10kg_${tag}`, plateBGeo, matPlateB);
            pB.rotation.z = Math.PI * 0.5;
            pB.position.set(sx * (halfShaft + 0.094 * S), barY, barZ);
            const col = makeMesh(`barbell_collar_${tag}`, collarGeo, matFrame);
            col.rotation.z = Math.PI * 0.5;
            col.position.set(sx * (halfShaft + 0.138 * S), barY, barZ);
            rackGroup.add(pA, pB, col);
        }
        plateAGeo.dispose();
        plateBGeo.dispose();
        collarGeo.dispose();
    } else {
        const hexPts = [];
        for (let i = 0; i < 6; i++) {
            const a = (i / 6) * Math.PI * 2 + Math.PI / 6;
            hexPts.push([Math.cos(a) * 0.068 * S, Math.sin(a) * 0.068 * S]);
        }
        const hexGeo = makeBeveledExtrude(hexPts, 0.056 * S, 0.008 * S, { axis: 'z', cornerRadius: 0.010 * S });
        for (const sx of [-1, 1]) {
            const tag = sx > 0 ? 'l' : 'r';
            const dx = sx * (L.footW * 0.34);
            const cradle = makeMesh(`bench_dumbbell_cradle_${tag}`, makeRecessedPanel(0.14 * S, 0.036 * S, 0.24 * S, 0.018 * S, 0.020 * S, 0.005 * S, { upAxis: '+y' }), matFrame);
            cradle.position.set(dx, 0.072 * S, L.rearFootZ + 0.14 * S);
            const dbHandle = makeMesh(`bench_dumbbell_handle_${tag}`, makeRoundedBox(0.028 * S, 0.028 * S, 0.16 * S, 0.012 * S, 2, 2.4), matChrome);
            dbHandle.position.set(dx, 0.132 * S, L.rearFootZ + 0.14 * S);
            const dbF = makeMesh(`bench_dumbbell_head_f_${tag}`, hexGeo, matRubber);
            dbF.position.set(dx, 0.132 * S, L.rearFootZ + 0.22 * S);
            const dbB = makeMesh(`bench_dumbbell_head_b_${tag}`, hexGeo, matRubber);
            dbB.position.set(dx, 0.132 * S, L.rearFootZ + 0.06 * S);
            baseGroup.add(cradle, dbHandle, dbF, dbB);
        }
        hexGeo.dispose();
    }

    addSocket('seat_point', animGroup, [0, L.seatY, L.seatZ], [0, 0, 0], { accepts: ['character_rider', 'pickup', 'prop_small'] });
    addSocket('top_stack', backrestOff, [0, L.padH + 0.020 * S, -L.backL * 0.45], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('slot_1', animGroup, [0, hasBarbellRack ? L.jCupY + 0.016 * S : L.seatY, hasBarbellRack ? L.rackZ + 0.076 * S : -0.24 * S], [0, 0, 0], { accepts: ['pickup', 'prop_small', 'vfx_status'] });

    addAutoCollider(baseGroup, { name: 'col_bench_base', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider(backrestOff, { name: 'col_bench_backrest', type: 'box', parentNode: backrestOff, layer: 'prop' });
    if (hasBarbellRack) {
        addAutoCollider(rackGroup, { name: 'col_barbell_rack', type: 'box', parentNode: animGroup, layer: 'prop' });
    }

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}