// Asset: push_wheelchair | Pack: hospital_clinic | OpenPoly3D V1.0 Recipe
// Ergonomic folding hospital push wheelchair with articulated flip-up footrests,
// transfer armrest, rolling rear push-wheels, swivel casters, rear chart pouch & optional IV pole.

export const meta = {
    id: 'push_wheelchair',
    name: 'Hospital Push Wheelchair',
    pack: 'hospital_clinic',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.65, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['seating', 'mobility_chair', 'hinged_footrest', 'rolling_wheels', 'clinical_equipment'],
    sceneTags: ['wheelchair', 'hospital', 'clinic', 'medical', 'mobility', 'chair', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'clinic_cobalt', options: ['clinic_cobalt', 'mint_care', 'charcoal_sport'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        seatWidth: { type: 'number', group: 'proportion', default: 0.46, min: 0.40, max: 0.56, step: 0.04 },
        hasIvPole: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Clinic Cobalt Wheelchair', values: { colorway: 'clinic_cobalt', accentColor: '', seatWidth: 0.46, hasIvPole: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Pediatric Mint', values: { colorway: 'mint_care', accentColor: '', seatWidth: 0.40, hasIvPole: false, openAmount: 0.0, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Wide Bariatric Transfer', values: { colorway: 'charcoal_sport', accentColor: '', seatWidth: 0.56, hasIvPole: true, openAmount: 0.8, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Night Ward Patrol', values: { colorway: 'clinic_cobalt', accentColor: '#00E5FF', seatWidth: 0.48, hasIvPole: true, openAmount: 0.4, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Charcoal Transport Fold', values: { colorway: 'charcoal_sport', accentColor: '#FF9E2C', seatWidth: 0.52, hasIvPole: false, openAmount: 1.0, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['hospital_adjustable_bed', 'medical_crash_cart', 'clinic_iv_stand', 'hospital_overbed_table'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['clinic_cobalt', 'mint_care', 'charcoal_sport'], 'clinic_cobalt');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const seatWidth = clamp(options.seatWidth, 0.40, 0.56, 0.46);
    const hasIvPole = options.hasIvPole !== undefined ? Boolean(options.hasIvPole) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, seatWidth, hasIvPole, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        clinic_cobalt: { upholstery: '#2B5EA8', frame: '#DCE4EE', chrome: '#C6D1DC', rubber: '#2C3138', accent: '#D64550', glow: '#FF5252', fluid: '#9FE8FF' },
        mint_care: { upholstery: '#3C8D7B', frame: '#EEF4F2', chrome: '#C8D4DE', rubber: '#333940', accent: '#E89B3C', glow: '#00E5FF', fluid: '#A8F5E2' },
        charcoal_sport: { upholstery: '#3A404B', frame: '#4C5666', chrome: '#B8C4D0', rubber: '#22262C', accent: '#E07A2E', glow: '#FF9E2C', fluid: '#8FD3F4' }
    };
    const pal = PALETTES[colorway] || PALETTES.clinic_cobalt;
    const glowHex = resolveHex(accentColor, pal.glow);

    const seatW = seatWidth * S;
    const frameHalfW = seatW * 0.5 + 0.022 * S;
    const rRearWheel = 0.295 * S;
    const rFrontWheel = 0.092 * S;

    const L = strictLayout({
        S,
        seatW,
        seatD: 0.42 * S,
        seatY: 0.465 * S,
        seatThick: 0.056 * S,
        seatTopY: 0.493 * S,
        frameHalfW,
        rTube: 0.014 * S,
        lowerRailY: 0.235 * S,
        rearPostZ: -0.205 * S,
        frontPostZ: 0.215 * S,
        handleY: 0.905 * S,
        handleBackZ: -0.345 * S,
        backBotY: 0.515 * S,
        backTopY: 0.885 * S,
        armY: 0.695 * S,
        rRearWheel,
        rearAxleZ: -0.175 * S,
        rearWheelX: frameHalfW + 0.056 * S,
        rPushRim: 0.242 * S,
        rFrontWheel,
        frontForkZ: 0.275 * S,
        frontWheelZ: 0.252 * S,
        footrestY: 0.128 * S,
        footrestZ: 0.415 * S,
        footPlateW: seatW * 0.37,
        footPlateD: 0.155 * S,
        ivPoleTopY: 1.38 * S
    });

    const smooth = roleProfile.smoothness || 2.35;
    const matUpholstery = makeMat('mat_chair_upholstery', 'cloth_accent', {
        color: pal.upholstery, roughness: 0.74, metalness: 0.02, microKind: 'leather', weathering: 'subtle'
    });
    const matFrame = makeMat('mat_chair_frame', 'primary_surface', {
        color: pal.frame, roughness: 0.36, metalness: 0.40, hdrMetalness: 0.72, weathering: 'subtle'
    });
    const matChrome = makeMat('mat_chair_chrome', 'metal_hardware', {
        color: pal.chrome, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.90
    });
    const matRubber = makeMat('mat_chair_rubber', 'secondary_trim', {
        color: pal.rubber, roughness: 0.86, metalness: 0.02, microKind: 'rubber'
    });
    const matTire = makeMat('mat_wheel_tire', 'secondary_trim', {
        color: pal.rubber, roughness: 0.88, metalness: 0.02, microKind: 'rubber', aoAxis: 'radial_y'
    });
    const matRim = makeMat('mat_wheel_rim', 'metal_hardware', {
        color: pal.chrome, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, aoAxis: 'radial_y'
    });
    const matAccent = makeMat('mat_chair_accent', 'secondary_trim', {
        color: pal.accent, roughness: 0.42, metalness: 0.06
    });
    const matGlass = makeMat('mat_iv_pouch', 'glass_clear', {
        color: '#E6F7FF', roughness: 0.10, metalness: 0.08,
        transparent: true, opacity: 0.36, depthWrite: false, side: THREE.FrontSide
    });
    const matFluid = makeMat('mat_iv_fluid', 'cloth_accent', {
        color: pal.fluid, roughness: 0.16, metalness: 0.04,
        emissive: pal.fluid, emissiveIntensity: 0.12
    });
    const matGlow = makeMat('mat_safety_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const matChartDecal = makeCanvasDecal('mat_patient_chart', (ctx, w, h) => {
        ctx.fillStyle = '#F7FAFC';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#2B5EA8';
        ctx.fillRect(0, 0, w, h * 0.20);
        ctx.fillStyle = '#FFFFFF';
        ctx.font = 'bold 26px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('WARD CHART', w * 0.5, h * 0.135, w * 0.86);
        ctx.fillStyle = '#D64550';
        ctx.fillRect(w * 0.12, h * 0.28, w * 0.16, h * 0.05);
        ctx.fillRect(w * 0.175, h * 0.23, w * 0.05, h * 0.15);
        ctx.fillStyle = '#334155';
        ctx.font = 'bold 20px sans-serif';
        ctx.textAlign = 'left';
        ctx.fillText('UNIT 04-B', w * 0.36, h * 0.33, w * 0.54);
        ctx.strokeStyle = '#94A3B8';
        ctx.lineWidth = 4;
        for (let i = 0; i < 5; i++) {
            const ly = h * (0.48 + i * 0.09);
            ctx.beginPath();
            ctx.moveTo(w * 0.12, ly);
            ctx.lineTo(w * (i === 4 ? 0.62 : 0.88), ly);
            ctx.stroke();
        }
        ctx.strokeStyle = '#0EA5E9';
        ctx.lineWidth = 5;
        ctx.beginPath();
        ctx.moveTo(w * 0.14, h * 0.78);
        ctx.lineTo(w * 0.30, h * 0.78);
        ctx.lineTo(w * 0.38, h * 0.66);
        ctx.lineTo(w * 0.48, h * 0.84);
        ctx.lineTo(w * 0.56, h * 0.74);
        ctx.lineTo(w * 0.84, h * 0.74);
        ctx.stroke();
    }, { width: 256, height: 256, roughness: 0.68, metalness: 0.02, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.clinic_cobalt;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_chair_upholstery) matByName.mat_chair_upholstery.color.set(p.upholstery);
        if (matByName.mat_chair_frame) matByName.mat_chair_frame.color.set(p.frame);
        if (matByName.mat_chair_chrome) matByName.mat_chair_chrome.color.set(p.chrome);
        if (matByName.mat_wheel_rim) matByName.mat_wheel_rim.color.set(p.chrome);
        if (matByName.mat_chair_rubber) matByName.mat_chair_rubber.color.set(p.rubber);
        if (matByName.mat_wheel_tire) matByName.mat_wheel_tire.color.set(p.rubber);
        if (matByName.mat_chair_accent) matByName.mat_chair_accent.color.set(p.accent);
        if (matByName.mat_iv_fluid) matByName.mat_iv_fluid.color.set(p.fluid);
        if (matByName.mat_safety_glow) {
            matByName.mat_safety_glow.color.set(g);
            setDayEmissive(matByName.mat_safety_glow, g, 0.22);
            setNightEmissive(matByName.mat_safety_glow, g, 1.55);
        }
    });

    // ---- 1. Tubular Side Frames, Push Handles & Folding X-Brace Chassis ----
    const gripGeo = makeLatheProfile([
        [0, 0], [0.017 * S, 0], [0.019 * S, 0.014 * S], [0.018 * S, 0.04 * S],
        [0.019 * S, 0.065 * S], [0.018 * S, 0.095 * S], [0.020 * S, 0.112 * S], [0, 0.118 * S]
    ], 12);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const fx = sgn * L.frameHalfW;

        const sideFrameGeo = makeTaperedTube([
            [fx, L.handleY, L.handleBackZ],
            [fx, L.handleY, L.rearPostZ - 0.03 * S],
            [fx, L.handleY - 0.03 * S, L.rearPostZ],
            [fx, L.seatY, L.rearPostZ],
            [fx, L.lowerRailY, L.rearPostZ],
            [fx, L.lowerRailY, L.frontForkZ],
            [fx, L.seatY, L.frontPostZ],
            [fx, L.seatY, L.rearPostZ]
        ], L.rTube, 32, 10, { capEnds: true });
        const sideFrame = markNamedPart(makeMesh(`frame_side_${tag}`, sideFrameGeo, matFrame));
        animGroup.add(sideFrame);

        const pushGrip = markNamedPart(makeMesh(`push_grip_${tag}`, gripGeo, matRubber));
        pushGrip.rotation.x = -Math.PI * 0.5;
        pushGrip.position.set(fx, L.handleY, L.handleBackZ + 0.095 * S);
        animGroup.add(pushGrip);

        // Skirt side guard protecting clothing from rear wheel
        const skirtGuard = makeMesh(
            `skirt_guard_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, 0.135 * S, 0.34 * S, 0.006 * S, 2, smooth)),
            matRubber
        );
        skirtGuard.position.set(fx + sgn * 0.012 * S, L.seatY + 0.075 * S, -0.02 * S);
        animGroup.add(skirtGuard);

        // Axle boss & strut bridging side frame to rear wheel hub
        const axlePlate = makeMesh(
            `rear_axle_bracket_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.028 * S, 0.078 * S, 0.078 * S, 0.010 * S, 2, smooth)),
            matChrome
        );
        axlePlate.position.set(fx, L.rRearWheel, L.rearAxleZ);
        animGroup.add(axlePlate);
        makeStrutBetween(
            `rear_axle_shaft_${tag}`,
            [fx, L.rRearWheel, L.rearAxleZ],
            [sgn * L.rearWheelX, L.rRearWheel, L.rearAxleZ],
            0.013 * S, matChrome, { parent: animGroup, embed: 0.015 * S }
        );

        // Rear axle diagonal support strut to lower rail
        makeStrutBetween(
            `rear_axle_brace_${tag}`,
            [fx, L.rRearWheel, L.rearAxleZ],
            [fx, L.lowerRailY, L.rearPostZ + 0.14 * S],
            0.010 * S, matFrame, { parent: animGroup, embed: 0.012 * S }
        );

        // Parking wheel-lock brake assembly ahead of rear tire
        const brakeZ = L.rearAxleZ + L.rRearWheel + 0.026 * S;
        const brakeClamp = makeMesh(
            `brake_clamp_${tag}`,
            makeRoundedBox(0.032 * S, 0.036 * S, 0.052 * S, 0.006 * S, 1, 2.5),
            matChrome
        );
        brakeClamp.position.set(fx + sgn * 0.014 * S, L.seatY - 0.052 * S, brakeZ);
        animGroup.add(brakeClamp);
        makeStrutBetween(
            `brake_lever_${tag}`,
            [fx + sgn * 0.022 * S, L.seatY - 0.048 * S, brakeZ],
            [fx + sgn * 0.032 * S, L.seatY + 0.068 * S, brakeZ + 0.028 * S],
            0.007 * S, matChrome, { parent: animGroup, embed: 0.010 * S }
        );
        const brakeTip = makeMesh(
            `brake_tip_${tag}`,
            makeRoundedBox(0.020 * S, 0.044 * S, 0.020 * S, 0.008 * S, 2, 2.4),
            matAccent
        );
        brakeTip.position.set(fx + sgn * 0.033 * S, L.seatY + 0.072 * S, brakeZ + 0.030 * S);
        brakeTip.rotation.x = 0.22;
        animGroup.add(brakeTip);

        // Rear anti-tipper safety bar & mini roller
        const tipperTube = makeMesh(
            `anti_tipper_arm_${tag}`,
            makeTaperedTube([
                [fx, L.lowerRailY, L.rearPostZ],
                [fx, 0.14 * S, L.rearPostZ - 0.08 * S],
                [fx, 0.058 * S, L.rearPostZ - 0.145 * S]
            ], 0.009 * S, 14, 8, { capEnds: true }),
            matChrome
        );
        const tipperWheel = makeMesh(
            `anti_tipper_roller_${tag}`,
            makeLatheProfile([
                [0, -0.012 * S], [0.024 * S, -0.012 * S], [0.026 * S, 0], [0.024 * S, 0.012 * S], [0, 0.012 * S]
            ], 12),
            matRubber
        );
        tipperWheel.rotation.z = Math.PI * 0.5;
        tipperWheel.position.set(fx, 0.052 * S, L.rearPostZ - 0.155 * S);
        animGroup.add(tipperTube, tipperWheel);
    }
    gripGeo.dispose();

    // Central Folding X-Brace Crossbars (offset in Z by 0.016*S to prevent coplanar intersection)
    for (const [idx, zOff] of [-0.075 * S, 0.075 * S].entries()) {
        const tag = idx === 0 ? 'rear' : 'front';
        makeStrutBetween(
            `xbrace_lr_${tag}`,
            [-L.frameHalfW, L.lowerRailY, zOff - 0.008 * S],
            [L.frameHalfW, L.seatY - 0.016 * S, zOff - 0.008 * S],
            0.012 * S, matChrome, { parent: animGroup, embed: 0.015 * S }
        );
        makeStrutBetween(
            `xbrace_rl_${tag}`,
            [L.frameHalfW, L.lowerRailY, zOff + 0.008 * S],
            [-L.frameHalfW, L.seatY - 0.016 * S, zOff + 0.008 * S],
            0.012 * S, matChrome, { parent: animGroup, embed: 0.015 * S }
        );
        const pivotBolt = makeMesh(
            `xbrace_bolt_${tag}`,
            makeLatheProfile([[0, -0.018 * S], [0.016 * S, -0.018 * S], [0.016 * S, 0.018 * S], [0, 0.018 * S]], 10),
            matAccent
        );
        pivotBolt.rotation.x = Math.PI * 0.5;
        pivotBolt.position.set(0, (L.lowerRailY + L.seatY - 0.016 * S) * 0.5, zOff);
        animGroup.add(pivotBolt);
    }

    // ---- 2. Ergonomic Seat Cushion, Backrest & Rear Clinical Chart Pouch ----
    const seatCushion = markNamedPart(makeMesh(
        'seat_cushion',
        makeRoundedBox(L.seatW, L.seatThick, L.seatD, 0.022 * S, 3, 2.25),
        matUpholstery
    ));
    seatCushion.position.set(0, L.seatY, 0.005 * S);
    const frontBolster = makeMesh(
        'seat_front_bolster',
        makeRoundedBox(L.seatW - 0.02 * S, 0.036 * S, 0.075 * S, 0.016 * S, 2, 2.2),
        matUpholstery
    );
    frontBolster.position.set(0, L.seatY + 0.014 * S, L.seatD * 0.5 - 0.042 * S);
    animGroup.add(seatCushion, frontBolster);

    const backH = L.backTopY - L.backBotY;
    const backMidY = (L.backTopY + L.backBotY) * 0.5;
    const backrest = markNamedPart(makeMesh(
        'backrest_cushion',
        makeRoundedBox(L.seatW, backH, 0.048 * S, 0.018 * S, 3, 2.25),
        matUpholstery
    ));
    backrest.position.set(0, backMidY, L.rearPostZ + 0.014 * S);
    backrest.rotation.x = -0.07;
    animGroup.add(backrest);

    // Backrest rear recessed chart pouch + angled patient clipboard + decal (BACK 3/4 hero detail)
    const pouchW = L.seatW * 0.72;
    const pouchH = backH * 0.52;
    const rearPouch = markNamedPart(makeMesh(
        'rear_chart_pouch',
        makeRecessedPanel(pouchW, pouchH, 0.042 * S, 0.018 * S, 0.030 * S, 0.006 * S, { upAxis: '+y' }),
        matUpholstery
    ));
    rearPouch.position.set(0, L.backBotY + pouchH * 0.55, L.rearPostZ - 0.026 * S);
    rearPouch.rotation.x = -0.07;
    animGroup.add(rearPouch);

    const chartBoard = makeMesh(
        'patient_clipboard',
        bakeConvexEdgeHighlight(makeRoundedBox(pouchW * 0.74, pouchH * 1.12, 0.012 * S, 0.004 * S, 1, 2.6)),
        matFrame
    );
    chartBoard.position.set(-0.012 * S, L.backBotY + pouchH * 0.72, L.rearPostZ - 0.030 * S);
    chartBoard.rotation.set(-0.07, 0, 0.045);
    const clipMetal = makeMesh(
        'clipboard_clip',
        makeRoundedBox(pouchW * 0.28, 0.024 * S, 0.018 * S, 0.004 * S, 1, 2.6),
        matChrome
    );
    clipMetal.position.set(0, pouchH * 0.51, -0.004 * S);
    chartBoard.add(clipMetal);
    animGroup.add(chartBoard);
    mountSurfaceDecal('patient_chart_decal', chartBoard, matChartDecal, [pouchW * 0.64, pouchH * 0.92], {
        face: '-z', surfaceOffset: 0.0045, conformToSurface: 'auto'
    });

    // Rear lower safety reflector bar + localized LED lenses
    const safetyBar = makeMesh(
        'rear_safety_bar',
        bakeConvexEdgeHighlight(makeRoundedBox(L.seatW * 0.86, 0.026 * S, 0.022 * S, 0.008 * S, 2, 2.5)),
        matRubber
    );
    safetyBar.position.set(0, L.backBotY - 0.012 * S, L.rearPostZ - 0.018 * S);
    animGroup.add(safetyBar);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const ledLens = makeMesh(
            `rear_safety_led_${tag}`,
            makeRoundedBox(0.056 * S, 0.016 * S, 0.010 * S, 0.004 * S, 1, 2.6),
            matGlow, false
        );
        ledLens.position.set(sgn * L.seatW * 0.29, L.backBotY - 0.012 * S, L.rearPostZ - 0.028 * S);
        animGroup.add(ledLens);
    }

    // ---- 3. Armrests (Articulated Flip-Up Left Transfer Armrest + Fixed Right Armrest) ----
    const armLen = 0.34 * S;
    const armPadGeo = makeRoundedBox(0.056 * S, 0.036 * S, armLen, 0.015 * S, 2, 2.3);
    const armRailGeo = makeTaperedTube([
        [0, 0, 0],
        [0, 0, armLen - 0.02 * S],
        [0, -(L.armY - L.seatY), armLen - 0.02 * S]
    ], 0.011 * S, 16, 8, { capEnds: true });

    // Left (+X) articulated transfer armrest
    const armrestLPivot = markNamedPart(mountPivotAtLocal('armrest_l_pivot', animGroup, [L.frameHalfW, L.armY, L.rearPostZ], {
        role: 'armrest_hinge', kind: 'rigid_pivot', axes: ['x'],
        limitsDeg: { x: [-85, 0] }, defaultOpenRatio: openAmount
    }));
    const armrestLOff = makeOffsetGroup(armrestLPivot, 'armrest_l_open_offset', { rot: [-openAmount * 1.25, 0, 0] });
    const armRailL = makeMesh('armrest_rail_l', armRailGeo, matChrome);
    const armPadL = markNamedPart(makeMesh('armrest_pad_l', armPadGeo, matRubber));
    armPadL.position.set(0, 0.016 * S, armLen * 0.5);
    const armLatchL = makeMesh('armrest_latch_l', makeRoundedBox(0.032 * S, 0.034 * S, 0.038 * S, 0.006 * S, 1, 2.5), matAccent);
    armLatchL.position.set(0, -0.010 * S, 0.010 * S);
    armrestLOff.add(armRailL, armPadL, armLatchL);

    // Right (-X) fixed structural armrest
    const armRailR = makeMesh('armrest_rail_r', armRailGeo, matChrome);
    armRailR.position.set(-L.frameHalfW, L.armY, L.rearPostZ);
    const armPadR = markNamedPart(makeMesh('armrest_pad_r', armPadGeo, matRubber));
    armPadR.position.set(-L.frameHalfW, L.armY + 0.016 * S, L.rearPostZ + armLen * 0.5);
    animGroup.add(armRailR, armPadR);
    armPadGeo.dispose();
    armRailGeo.dispose();

    // ---- 4. Large Rear Push Wheels (Rolling Pivots + Push Rims + 8 Spokes) ----
    const rearTireGeo = makeLatheProfile([
        [L.rRearWheel - 0.024 * S, -0.016 * S],
        [L.rRearWheel, -0.012 * S],
        [L.rRearWheel + 0.004 * S, 0],
        [L.rRearWheel, 0.012 * S],
        [L.rRearWheel - 0.024 * S, 0.016 * S],
        [L.rRearWheel - 0.028 * S, 0],
        [L.rRearWheel - 0.024 * S, -0.016 * S]
    ], 24);
    const rearRimGeo = makeLatheProfile([
        [L.rRearWheel - 0.044 * S, -0.014 * S],
        [L.rRearWheel - 0.022 * S, -0.015 * S],
        [L.rRearWheel - 0.022 * S, 0.015 * S],
        [L.rRearWheel - 0.044 * S, 0.014 * S],
        [L.rRearWheel - 0.044 * S, -0.014 * S]
    ], 24);
    const pushRimGeo = makeLatheProfile([
        [L.rPushRim - 0.010 * S, -0.008 * S],
        [L.rPushRim + 0.010 * S, -0.008 * S],
        [L.rPushRim + 0.012 * S, 0],
        [L.rPushRim + 0.010 * S, 0.008 * S],
        [L.rPushRim - 0.010 * S, 0.008 * S],
        [L.rPushRim - 0.012 * S, 0],
        [L.rPushRim - 0.010 * S, -0.008 * S]
    ], 24);
    const hubGeo = makeLatheProfile([
        [0, -0.026 * S], [0.036 * S, -0.026 * S], [0.042 * S, -0.012 * S],
        [0.042 * S, 0.014 * S], [0.032 * S, 0.028 * S], [0, 0.030 * S]
    ], 14);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const wPivot = markNamedPart(mountPivotAtLocal(`wheel_r${tag}_pivot`, animGroup, [sgn * L.rearWheelX, L.rRearWheel, L.rearAxleZ], {
            role: 'wheel_roll', kind: 'rigid_pivot', axes: ['x'], limitsDeg: { x: [-360, 360] }
        }));

        const tire = makeMesh(`rear_tire_${tag}`, rearTireGeo, matTire);
        tire.rotation.z = Math.PI * 0.5;
        const rim = makeMesh(`rear_rim_${tag}`, rearRimGeo, matRim);
        rim.rotation.z = Math.PI * 0.5;
        const pushRim = markNamedPart(makeMesh(`push_handrim_${tag}`, pushRimGeo, matRim));
        pushRim.rotation.z = Math.PI * 0.5;
        pushRim.position.x = sgn * 0.026 * S;
        const hub = makeMesh(`rear_hub_${tag}`, hubGeo, matChrome);
        hub.rotation.z = Math.PI * 0.5;
        const hubCap = makeMesh(
            `rear_hub_cap_${tag}`,
            makeLatheProfile([[0, 0], [0.022 * S, 0], [0.018 * S, 0.010 * S], [0, 0.012 * S]], 12),
            matAccent
        );
        hubCap.rotation.z = sgn > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
        hubCap.position.x = sgn * 0.028 * S;
        wPivot.add(tire, rim, pushRim, hub, hubCap);

        // 8 radial spokes + 4 push-rim standoffs
        for (let i = 0; i < 8; i++) {
            const ang = (i / 8) * Math.PI * 2;
            const sy = Math.sin(ang) * (L.rRearWheel - 0.036 * S);
            const sz = Math.cos(ang) * (L.rRearWheel - 0.036 * S);
            makeStrutBetween(`rear_spoke_${tag}_${i}`, [0, 0, 0], [0, sy, sz], 0.004 * S, matChrome, { parent: wPivot, embed: 0.008 * S, radialSeg: 6 });
            if (i % 2 === 0) {
                const py = Math.sin(ang) * L.rPushRim;
                const pz = Math.cos(ang) * L.rPushRim;
                makeStrutBetween(
                    `handrim_tab_${tag}_${i}`,
                    [sgn * 0.006 * S, py * 1.04, pz * 1.04],
                    [sgn * 0.026 * S, py, pz],
                    0.005 * S, matChrome, { parent: wPivot, embed: 0.006 * S, radialSeg: 6 }
                );
            }
        }
    }
    rearTireGeo.dispose();
    rearRimGeo.dispose();
    pushRimGeo.dispose();
    hubGeo.dispose();

    // ---- 5. Front Swivel Casters (Steer Yaw + Roll Pitch) ----
    const frontTireGeo = makeLatheProfile([
        [L.rFrontWheel - 0.022 * S, -0.015 * S],
        [L.rFrontWheel, -0.011 * S],
        [L.rFrontWheel + 0.003 * S, 0],
        [L.rFrontWheel, 0.011 * S],
        [L.rFrontWheel - 0.022 * S, 0.015 * S],
        [L.rFrontWheel - 0.022 * S, -0.015 * S]
    ], 18);
    const frontHubGeo = makeLatheProfile([
        [0, -0.014 * S], [L.rFrontWheel - 0.020 * S, -0.014 * S],
        [L.rFrontWheel - 0.020 * S, 0.014 * S], [0, 0.014 * S]
    ], 14);
    const headTubeGeo = makeLatheProfile([
        [0, -0.036 * S], [0.020 * S, -0.036 * S], [0.020 * S, 0.036 * S], [0, 0.036 * S]
    ], 12);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const fx = sgn * L.frameHalfW;
        const headTube = makeMesh(`caster_head_tube_${tag}`, headTubeGeo, matChrome);
        headTube.position.set(fx, L.lowerRailY - 0.015 * S, L.frontForkZ);
        animGroup.add(headTube);

        const casterPivot = markNamedPart(mountPivotAtLocal(`caster_f${tag}_pivot`, animGroup, [fx, L.lowerRailY - 0.048 * S, L.frontForkZ], {
            role: 'caster_swivel', kind: 'rigid_pivot', axes: ['y'], limitsDeg: { y: [-180, 180] }
        }));
        const forkCrown = makeMesh(
            `caster_crown_${tag}`,
            makeRoundedBox(0.056 * S, 0.020 * S, 0.036 * S, 0.006 * S, 1, 2.5),
            matChrome
        );
        casterPivot.add(forkCrown);

        const wheelDropY = L.rFrontWheel - (L.lowerRailY - 0.048 * S);
        const wheelTrailZ = L.frontWheelZ - L.frontForkZ;
        for (const fs of [-1, 1]) {
            makeStrutBetween(
                `caster_fork_${tag}_${fs > 0 ? 'o' : 'i'}`,
                [fs * 0.024 * S, 0, 0],
                [fs * 0.022 * S, wheelDropY, wheelTrailZ],
                0.0065 * S, matChrome, { parent: casterPivot, embed: 0.008 * S, radialSeg: 6 }
            );
        }

        const fWheelPivot = mountPivotAtLocal(`wheel_f${tag}_pivot`, casterPivot, [0, wheelDropY, wheelTrailZ], {
            role: 'wheel_roll', kind: 'rigid_pivot', axes: ['x'], limitsDeg: { x: [-360, 360] }
        });
        const fTire = makeMesh(`front_tire_${tag}`, frontTireGeo, matTire);
        fTire.rotation.z = Math.PI * 0.5;
        const fHub = makeMesh(`front_hub_${tag}`, frontHubGeo, matRim);
        fHub.rotation.z = Math.PI * 0.5;
        fWheelPivot.add(fTire, fHub);
    }
    frontTireGeo.dispose();
    frontHubGeo.dispose();
    headTubeGeo.dispose();

    // ---- 6. Front Leg Hangers, Calf Strap & Articulated Flip-Up Footrests ----
    const calfStrap = makeMesh(
        'calf_support_strap',
        makeRoundedBox(L.seatW - 0.02 * S, 0.072 * S, 0.012 * S, 0.004 * S, 1, 2.6),
        matUpholstery
    );
    calfStrap.position.set(0, 0.255 * S, 0.345 * S);
    calfStrap.rotation.x = 0.24;
    animGroup.add(calfStrap);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const fx = sgn * L.frameHalfW;
        const hangerGeo = makeTaperedTube([
            [fx, L.seatY - 0.04 * S, L.frontPostZ + 0.015 * S],
            [fx, 0.33 * S, 0.325 * S],
            [fx, L.footrestY, L.footrestZ]
        ], 0.012 * S, 16, 8, { capEnds: true });
        animGroup.add(makeMesh(`leg_hanger_${tag}`, hangerGeo, matFrame));

        const footPivot = markNamedPart(mountPivotAtLocal(`footrest_${tag}_pivot`, animGroup, [fx, L.footrestY, L.footrestZ], {
            role: 'footrest_hinge', kind: 'rigid_pivot', axes: ['z'],
            limitsDeg: sgn > 0 ? { z: [-85, 0] } : { z: [0, 85] },
            defaultOpenRatio: openAmount
        }));
        const footOff = makeOffsetGroup(footPivot, `footrest_${tag}_open_offset`, {
            rot: [0, 0, sgn > 0 ? -openAmount * 1.42 : openAmount * 1.42]
        });

        const plateCenterX = -sgn * (L.footPlateW * 0.5 + 0.008 * S);
        const plateMesh = markNamedPart(makeMesh(
            `footrest_plate_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(L.footPlateW, 0.018 * S, L.footPlateD, 0.006 * S, 2, smooth)),
            matRubber
        ));
        plateMesh.position.set(plateCenterX, 0, 0.015 * S);
        const heelStop = makeMesh(
            `footrest_heel_stop_${tag}`,
            makeRoundedBox(L.footPlateW * 0.85, 0.032 * S, 0.012 * S, 0.004 * S, 1, 2.5),
            matRubber
        );
        heelStop.position.set(plateCenterX, 0.018 * S, -L.footPlateD * 0.5 + 0.022 * S);
        const hingeCollar = makeMesh(
            `footrest_hinge_${tag}`,
            makeRoundedBox(0.026 * S, 0.026 * S, 0.042 * S, 0.006 * S, 1, 2.5),
            matChrome
        );
        footOff.add(plateMesh, heelStop, hingeCollar);
    }

    // ---- 7. Optional Hero Asymmetry: Rear-Mounted Clinical IV Pole & Saline Bag ----
    if (hasIvPole) {
        const ivX = -L.frameHalfW - 0.012 * S;
        const ivZ = L.rearPostZ - 0.036 * S;

        for (const [idx, cy] of [0.58 * S, 0.82 * S].entries()) {
            const clampMesh = makeMesh(
                `iv_bracket_${idx}`,
                makeRoundedBox(0.034 * S, 0.028 * S, 0.056 * S, 0.006 * S, 1, 2.5),
                matChrome
            );
            clampMesh.position.set(ivX + 0.006 * S, cy, L.rearPostZ - 0.018 * S);
            animGroup.add(clampMesh);
        }

        const poleLower = markNamedPart(makeMesh(
            'iv_pole_lower',
            makeLatheProfile([[0, 0.52 * S], [0.011 * S, 0.52 * S], [0.011 * S, 1.02 * S], [0, 1.02 * S]], 10),
            matChrome
        ));
        poleLower.position.set(ivX, 0, ivZ);
        const poleCollar = makeMesh(
            'iv_pole_collar',
            makeLatheProfile([[0, 0.99 * S], [0.017 * S, 0.99 * S], [0.017 * S, 1.045 * S], [0, 1.045 * S]], 12),
            matAccent
        );
        poleCollar.position.set(ivX, 0, ivZ);
        const poleUpper = makeMesh(
            'iv_pole_upper',
            makeLatheProfile([[0, 1.02 * S], [0.008 * S, 1.02 * S], [0.008 * S, L.ivPoleTopY], [0, L.ivPoleTopY]], 10),
            matChrome
        );
        poleUpper.position.set(ivX, 0, ivZ);
        animGroup.add(poleLower, poleCollar, poleUpper);

        for (const hs of [-1, 1]) {
            const hookGeo = makeTaperedTube([
                [ivX, L.ivPoleTopY - 0.01 * S, ivZ],
                [ivX + hs * 0.052 * S, L.ivPoleTopY + 0.022 * S, ivZ],
                [ivX + hs * 0.078 * S, L.ivPoleTopY - 0.015 * S, ivZ],
                [ivX + hs * 0.064 * S, L.ivPoleTopY - 0.034 * S, ivZ]
            ], 0.0045 * S, 14, 6, { capEnds: true });
            animGroup.add(makeMesh(`iv_hook_${hs > 0 ? 'l' : 'r'}`, hookGeo, matChrome));
        }

        // Saline pouch + inner fluid + drip monitor LED
        const bagX = ivX - 0.066 * S;
        const bagY = L.ivPoleTopY - 0.125 * S;
        const ivBagShell = markNamedPart(makeMesh(
            'iv_saline_bag',
            makeRoundedBox(0.088 * S, 0.145 * S, 0.034 * S, 0.014 * S, 2, 2.2),
            matGlass, false
        ));
        ivBagShell.position.set(bagX, bagY, ivZ);
        const ivFluid = makeMesh(
            'iv_saline_fluid',
            makeRoundedBox(0.074 * S, 0.095 * S, 0.022 * S, 0.010 * S, 2, 2.2),
            matFluid, false
        );
        ivFluid.position.set(bagX, bagY - 0.016 * S, ivZ);
        const ivCap = makeMesh(
            'iv_bag_port',
            makeRoundedBox(0.022 * S, 0.024 * S, 0.018 * S, 0.004 * S, 1, 2.5),
            matFrame
        );
        ivCap.position.set(bagX, bagY - 0.082 * S, ivZ);
        const ivTube = makeMesh(
            'iv_drip_tube',
            makeTaperedTube([
                [bagX, bagY - 0.090 * S, ivZ],
                [bagX + 0.022 * S, bagY - 0.19 * S, ivZ + 0.018 * S],
                [ivX, 1.02 * S, ivZ + 0.014 * S]
            ], 0.0038 * S, 14, 6, { capEnds: true }),
            matFluid
        );
        const ivStatusLed = makeMesh(
            'iv_status_led',
            makeRoundedBox(0.014 * S, 0.014 * S, 0.014 * S, 0.004 * S, 1, 2.5),
            matGlow, false
        );
        ivStatusLed.position.set(ivX, 1.018 * S, ivZ - 0.016 * S);
        animGroup.add(ivBagShell, ivFluid, ivCap, ivTube, ivStatusLed);
    }

    // ---- 8. Standard Sockets & Analytical Collider ----
    addSocket('seat_point', animGroup, [0, L.seatTopY, 0.01 * S], [0, 0, 0], {
        accepts: ['character_rider', 'prop_small', 'pickup']
    });
    addSocket('interior_socket', animGroup, [0, L.backBotY + 0.14 * S, L.rearPostZ - 0.032 * S], [0, Math.PI, 0], {
        accepts: ['prop_small', 'pickup']
    });
    addSocket('top_stack', animGroup, [0, L.seatTopY + 0.008 * S, 0.01 * S], [0, 0, 0], {
        accepts: ['prop_small', 'pickup']
    });

    addAutoCollider(animGroup, { name: 'col_wheelchair_main', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'bottom-only',
        rigMetrics: {}
    });
}