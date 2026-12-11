// Asset: ergonomic_office_chair | Pack: office_tech | OpenPoly3D V1.0 Recipe
// Archetype: ergonomic_furniture | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
    id: 'ergonomic_office_chair',
    name: 'Ergonomic Office Chair',
    pack: 'office_tech',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.42, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['seating_chair', 'swivel_recline', 'ergonomic_workstation'],
    sceneTags: ['chair', 'office', 'ergonomic', 'furniture', 'seating', 'workstation', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'graphite_chrome', options: ['graphite_chrome', 'studio_navy', 'warm_sage'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        seatWidth: { type: 'number', group: 'proportion', default: 0.50, min: 0.44, max: 0.58, step: 0.02 },
        hasHeadrest: { type: 'boolean', group: 'structure', default: true },
        reclineAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Executive Graphite', values: { colorway: 'graphite_chrome', accentColor: '', seatWidth: 0.50, hasHeadrest: true, reclineAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Task Chair', values: { colorway: 'warm_sage', accentColor: '', seatWidth: 0.44, hasHeadrest: false, reclineAmount: 0.0, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Wide Reclined Executive', values: { colorway: 'studio_navy', accentColor: '', seatWidth: 0.58, hasHeadrest: true, reclineAmount: 0.8, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Late Night Focus', values: { colorway: 'graphite_chrome', accentColor: '#00E5FF', seatWidth: 0.52, hasHeadrest: true, reclineAmount: 0.4, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Low-Back Studio Chair', values: { colorway: 'studio_navy', accentColor: '#FF9E2C', seatWidth: 0.50, hasHeadrest: false, reclineAmount: 0.2, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['golden_artisan_desk', 'standing_workstation_desk', 'studio_monitor_arm', 'office_filing_pedestal'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeCurvedPatch, makeLatheProfile, makeTaperedTube, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['graphite_chrome', 'studio_navy', 'warm_sage'], 'graphite_chrome');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const seatWidth = clamp(options.seatWidth, 0.44, 0.58, 0.50);
    const hasHeadrest = options.hasHeadrest !== undefined ? Boolean(options.hasHeadrest) : true;
    const reclineAmount = clamp(options.reclineAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, seatWidth, hasHeadrest, reclineAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        graphite_chrome: { fabric: '#3B424D', shell: '#252A32', armPad: '#2E343E', chrome: '#C4CFD9', darkMetal: '#343B46', accent: '#4C8CE5', glow: '#00E5FF' },
        studio_navy: { fabric: '#2C466B', shell: '#222A38', armPad: '#2A313D', chrome: '#BCC8D4', darkMetal: '#333A46', accent: '#D4A24C', glow: '#FF9E2C' },
        warm_sage: { fabric: '#566E5E', shell: '#3C3F3C', armPad: '#363A38', chrome: '#C8C6BE', darkMetal: '#454846', accent: '#C97B4B', glow: '#FFF0A8' }
    };
    const pal = PALETTES[colorway] || PALETTES.graphite_chrome;
    const glowHex = resolveHex(accentColor, pal.glow);
    const accentHex = resolveHex(accentColor, pal.accent);

    const L = strictLayout({
        S,
        rWheel: 0.028 * S,
        rStar: 0.305 * S,
        hubBotY: 0.068 * S,
        hubTopY: 0.142 * S,
        rHubBot: 0.044 * S,
        rHubTop: 0.036 * S,
        rSleeve: 0.027 * S,
        rPiston: 0.015 * S,
        swivelY: 0.352 * S,
        seatW: seatWidth * S,
        seatD: 0.48 * S,
        seatH: 0.068 * S,
        seatPanY: 0.056 * S,
        seatCushionY: 0.084 * S,
        seatTopLocalY: 0.118 * S,
        backW: (seatWidth - 0.03) * S,
        backH: 0.56 * S,
        backPivotY: 0.036 * S,
        backPivotZ: -0.235 * S,
        armX: (seatWidth * 0.5 + 0.042) * S,
        armTopY: 0.295 * S,
        maxReclineRad: 0.42
    });

    const smooth = roleProfile.smoothness || 2.35;
    const weather = roleProfile.weatheringPreset || 'none';

    const matFabric = makeMat('mat_chair_fabric', 'primary_surface', {
        color: pal.fabric, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold', weathering: weather
    });
    const matShell = makeMat('mat_chair_shell', 'secondary_trim', {
        color: pal.shell, roughness: 0.52, metalness: 0.06, weathering: weather
    });
    const matArmPad = makeMat('mat_chair_armpad', 'secondary_trim', {
        color: pal.armPad, roughness: 0.86, metalness: 0.02, microKind: 'rubber', weathering: weather
    });
    const matChrome = makeMat('mat_chair_chrome', 'metal_hardware', {
        color: pal.chrome, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, weathering: weather
    });
    const matDarkMetal = makeMat('mat_chair_darkmetal', 'metal_hardware', {
        color: pal.darkMetal, roughness: 0.34, metalness: 0.52, hdrMetalness: 0.84, weathering: weather
    });
    const matAccent = makeMat('mat_chair_accent', 'cloth_accent', {
        color: accentHex, roughness: 0.62, metalness: 0.06
    });
    const matGlow = makeMat('mat_chair_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.20,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.20,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    const matBadge = makeCanvasDecal('mat_chair_badge', (ctx, w, h) => {
        ctx.fillStyle = '#1E232B';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#C4CFD9';
        ctx.lineWidth = 8;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = '#E6EEF6';
        ctx.font = 'bold 42px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('ERGO-PRO', w * 0.5, h * 0.42, w - 36);
        ctx.fillStyle = '#7FA8D6';
        ctx.font = '600 22px sans-serif';
        ctx.fillText('SERIES 09', w * 0.5, h * 0.72, w - 36);
    }, { width: 256, height: 128, roughness: 0.28, metalness: 0.35, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.graphite_chrome;
        const g = rHex(applied.accentColor, p.glow);
        const a = rHex(applied.accentColor, p.accent);
        if (matByName.mat_chair_fabric) matByName.mat_chair_fabric.color.set(p.fabric);
        if (matByName.mat_chair_shell) matByName.mat_chair_shell.color.set(p.shell);
        if (matByName.mat_chair_armpad) matByName.mat_chair_armpad.color.set(p.armPad);
        if (matByName.mat_chair_chrome) matByName.mat_chair_chrome.color.set(p.chrome);
        if (matByName.mat_chair_darkmetal) matByName.mat_chair_darkmetal.color.set(p.darkMetal);
        if (matByName.mat_chair_accent) matByName.mat_chair_accent.color.set(a);
        if (matByName.mat_chair_glow) {
            matByName.mat_chair_glow.color.set(g);
            setDayEmissive(matByName.mat_chair_glow, g, 0.20);
            setNightEmissive(matByName.mat_chair_glow, g, 1.55);
        }
    });

    // 1. 5-Star Pedestal Base & Casters
    const baseGroup = markNamedPart(K.makeGroup('chair_base_assembly'));
    animGroup.add(baseGroup);

    const hubGeo = makeLatheProfile([
        [0, L.hubBotY],
        [L.rHubBot, L.hubBotY],
        [L.rHubBot * 1.06, L.hubBotY + 0.018 * S],
        [L.rHubTop, L.hubTopY - 0.008 * S],
        [L.rHubTop * 0.85, L.hubTopY],
        [0, L.hubTopY]
    ], 16);
    const hubMesh = markNamedPart(makeMesh('base_center_hub', hubGeo, matChrome));
    baseGroup.add(hubMesh);
    hubGeo.dispose();

    const sleeveGeo = makeLatheProfile([
        [0, L.hubBotY + 0.012 * S],
        [L.rSleeve, L.hubBotY + 0.012 * S],
        [L.rSleeve, 0.252 * S],
        [L.rSleeve * 0.82, 0.264 * S],
        [0, 0.264 * S]
    ], 14);
    const sleeveMesh = markNamedPart(makeMesh('gas_lift_sleeve', sleeveGeo, matDarkMetal));
    baseGroup.add(sleeveMesh);
    sleeveGeo.dispose();

    const pistonGeo = makeLatheProfile([
        [0, 0.242 * S],
        [L.rPiston, 0.242 * S],
        [L.rPiston, L.swivelY + 0.018 * S],
        [0, L.swivelY + 0.018 * S]
    ], 12);
    const pistonMesh = markNamedPart(makeMesh('gas_lift_piston', pistonGeo, matChrome));
    baseGroup.add(pistonMesh);
    pistonGeo.dispose();

    const wheelGeo = makeLatheProfile([
        [0, -0.009 * S],
        [L.rWheel * 0.86, -0.009 * S],
        [L.rWheel, -0.005 * S],
        [L.rWheel, 0.005 * S],
        [L.rWheel * 0.86, 0.009 * S],
        [0, 0.009 * S]
    ], 14);
    const tipCapGeo = makeLatheProfile([
        [0, 0.068 * S],
        [0.022 * S, 0.068 * S],
        [0.024 * S, 0.096 * S],
        [0.018 * S, 0.104 * S],
        [0, 0.104 * S]
    ], 10);
    const casterHoodGeo = makeRoundedBox(0.044 * S, 0.032 * S, 0.056 * S, 0.010 * S, 2, 2.3);

    for (let i = 0; i < 5; i++) {
        const ang = (i / 5) * Math.PI * 2 + Math.PI / 5;
        const dx = Math.sin(ang);
        const dz = Math.cos(ang);
        const tipX = dx * L.rStar;
        const tipZ = dz * L.rStar;

        makeStrutBetween(
            `star_arm_${i + 1}`,
            [dx * 0.026 * S, 0.112 * S, dz * 0.026 * S],
            [tipX, 0.086 * S, tipZ],
            [0.021 * S, 0.015 * S],
            matChrome,
            { parent: baseGroup, embed: 0.016 * S, radialSeg: 10 }
        );

        const tipCap = makeMesh(`star_tip_${i + 1}`, tipCapGeo, matShell);
        tipCap.position.set(tipX, 0, tipZ);
        baseGroup.add(tipCap);

        makeStrutBetween(
            `caster_stem_${i + 1}`,
            [tipX, L.rWheel + 0.018 * S, tipZ],
            [tipX, 0.084 * S, tipZ],
            0.008 * S,
            matDarkMetal,
            { parent: baseGroup, embed: 0.010 * S, radialSeg: 8 }
        );

        const hood = makeMesh(`caster_hood_${i + 1}`, casterHoodGeo, matShell);
        hood.position.set(tipX, L.rWheel + 0.015 * S, tipZ);
        hood.rotation.y = ang;
        baseGroup.add(hood);

        const perpX = dz;
        const perpZ = -dx;
        for (const ws of [-1, 1]) {
            const wheel = makeMesh(`caster_wheel_${i + 1}_${ws > 0 ? 'l' : 'r'}`, wheelGeo, matArmPad);
            wheel.position.set(tipX + perpX * ws * 0.015 * S, L.rWheel, tipZ + perpZ * ws * 0.015 * S);
            wheel.rotation.y = ang;
            wheel.rotation.z = Math.PI * 0.5;
            baseGroup.add(wheel);
        }
    }
    wheelGeo.dispose();
    tipCapGeo.dispose();
    casterHoodGeo.dispose();

    // 2. Swivel Assembly, Tilt Mechanism, Lever & Seat
    const swivelPivot = markNamedPart(mountPivotAtLocal('swivel_pivot', animGroup, [0, L.swivelY, 0], {
        role: 'swivel_base', kind: 'rigid_pivot', axes: ['y'],
        limitsDeg: { y: [-180, 180] }
    }));
    const swivelOff = makeOffsetGroup(swivelPivot, 'swivel_offset', { rot: [0, 0, 0] });

    const mechBox = markNamedPart(makeMesh(
        'tilt_mechanism_housing',
        bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.056 * S, 0.22 * S, 0.012 * S, 2, 2.4)),
        matDarkMetal
    ));
    mechBox.position.set(0, 0.022 * S, -0.012 * S);
    swivelOff.add(mechBox);

    const knobGeo = makeLatheProfile([
        [0, 0],
        [0.026 * S, 0],
        [0.029 * S, 0.014 * S],
        [0.026 * S, 0.044 * S],
        [0.016 * S, 0.054 * S],
        [0, 0.054 * S]
    ], 12);
    const tensionKnob = makeMesh('tilt_tension_knob', knobGeo, matArmPad);
    tensionKnob.position.set(0, -0.046 * S, 0.068 * S);
    tensionKnob.rotation.x = 0.26;
    swivelOff.add(tensionKnob);
    knobGeo.dispose();

    const mechLed = makeMesh('tilt_status_led', makeRoundedBox(0.054 * S, 0.008 * S, 0.008 * S, 0.003 * S, 1, 2.4), matGlow, false);
    mechLed.position.set(0, 0.022 * S, 0.100 * S);
    swivelOff.add(mechLed);

    // Right-side height/recline adjustment lever (-X)
    const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', swivelOff, [-0.082 * S, 0.018 * S, 0.022 * S], {
        role: 'lever_handle', kind: 'rigid_pivot', axes: ['z'],
        limitsDeg: { z: [-22, 22] }, defaultOpenRatio: reclineAmount
    }));
    const leverOff = makeOffsetGroup(leverPivot, 'lever_offset', { rot: [0, 0, reclineAmount * 0.26] });
    makeStrutBetween('lever_rod', [0.012 * S, 0, 0], [-0.148 * S, -0.006 * S, 0], 0.006 * S, matChrome, { parent: leverOff, embed: 0.008 * S, radialSeg: 8 });
    const leverPaddle = markNamedPart(makeMesh('lever_paddle', makeRoundedBox(0.062 * S, 0.014 * S, 0.036 * S, 0.005 * S, 2, 2.3), matShell));
    leverPaddle.position.set(-0.168 * S, -0.006 * S, 0);
    leverOff.add(leverPaddle);

    // Left-side tilt-lock dial rod (+X)
    makeStrutBetween('tilt_lock_rod', [0.078 * S, 0.018 * S, -0.025 * S], [0.198 * S, 0.012 * S, -0.025 * S], 0.006 * S, matChrome, { parent: swivelOff, embed: 0.008 * S, radialSeg: 8 });
    const lockDial = makeMesh('tilt_lock_dial', makeRoundedBox(0.024 * S, 0.032 * S, 0.032 * S, 0.008 * S, 2, 2.3), matShell);
    lockDial.position.set(0.205 * S, 0.012 * S, -0.025 * S);
    swivelOff.add(lockDial);

    // Seat Shell & Contoured Cushion
    const seatPan = markNamedPart(makeMesh(
        'seat_under_pan',
        makeRoundedBox(L.seatW * 0.95, 0.028 * S, L.seatD * 0.94, 0.012 * S, 2, smooth, 1.04),
        matShell
    ));
    seatPan.position.set(0, L.seatPanY, 0.005 * S);
    swivelOff.add(seatPan);

    const seatCushion = markNamedPart(makeMesh(
        'seat_cushion_main',
        makeRoundedBox(L.seatW, L.seatH, L.seatD, 0.030 * S, 3, 2.2),
        matFabric
    ));
    seatCushion.position.set(0, L.seatCushionY, 0.008 * S);
    swivelOff.add(seatCushion);

    const waterfallGeo = makeTaperedTube(
        [[-L.seatW * 0.44, L.seatCushionY - 0.006 * S, L.seatD * 0.47], [0, L.seatCushionY - 0.002 * S, L.seatD * 0.49], [L.seatW * 0.44, L.seatCushionY - 0.006 * S, L.seatD * 0.47]],
        [0.024 * S, 0.028 * S, 0.024 * S], 12, 10
    );
    const seatWaterfall = makeMesh('seat_waterfall_bolster', waterfallGeo, matFabric);
    swivelOff.add(seatWaterfall);
    waterfallGeo.dispose();

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const bolster = makeMesh(`seat_side_bolster_${tag}`, makeRoundedBox(0.052 * S, 0.036 * S, L.seatD * 0.72, 0.016 * S, 2, 2.2), matFabric);
        bolster.position.set(sgn * (L.seatW * 0.5 - 0.026 * S), L.seatCushionY + 0.022 * S, -0.022 * S);
        bolster.rotation.z = sgn * -0.18;
        swivelOff.add(bolster);

        // Armrest L-bracket + telescopic post + contoured pad
        const ax = sgn * L.armX;
        makeStrutBetween(
            `arm_under_bar_${tag}`,
            [sgn * 0.075 * S, 0.036 * S, -0.015 * S],
            [ax, 0.042 * S, -0.015 * S],
            [0.014 * S, 0.013 * S],
            matDarkMetal,
            { parent: swivelOff, embed: 0.015 * S, radialSeg: 8 }
        );
        const armLowerPost = makeMesh(`arm_post_lower_${tag}`, makeRoundedBox(0.034 * S, 0.145 * S, 0.044 * S, 0.010 * S, 2, 2.4), matChrome);
        armLowerPost.position.set(ax, 0.112 * S, -0.015 * S);
        const armUpperPost = makeMesh(`arm_post_upper_${tag}`, makeRoundedBox(0.026 * S, 0.135 * S, 0.036 * S, 0.008 * S, 2, 2.4), matShell);
        armUpperPost.position.set(ax, 0.224 * S, -0.015 * S);
        const armBtn = makeMesh(`arm_height_btn_${tag}`, makeRoundedBox(0.010 * S, 0.024 * S, 0.018 * S, 0.003 * S, 1, 2.4), matAccent);
        armBtn.position.set(ax + sgn * 0.016 * S, 0.258 * S, -0.015 * S);
        const armPad = markNamedPart(makeMesh(`arm_pad_${tag}`, makeRoundedBox(0.088 * S, 0.028 * S, 0.255 * S, 0.012 * S, 2, 2.25), matArmPad));
        armPad.position.set(ax, L.armTopY, 0.005 * S);
        swivelOff.add(armLowerPost, armUpperPost, armBtn, armPad);
    }

    // 3. Reclining Backrest, Rear Exoskeleton Spine & Optional Headrest
    const backrestPivot = markNamedPart(mountPivotAtLocal('backrest_pivot', swivelOff, [0, L.backPivotY, L.backPivotZ], {
        role: 'backrest_recline', kind: 'rigid_pivot', axes: ['x'],
        limitsDeg: { x: [-26, 0] }, defaultOpenRatio: reclineAmount
    }));
    const backrestOff = makeOffsetGroup(backrestPivot, 'backrest_recline_offset', { rot: [-reclineAmount * L.maxReclineRad, 0, 0] });

    // Sculpted rear J-spine backbone (ensures rich BACK 3/4 silhouette)
    const spineGeo = makeTaperedTube([
        [0, -0.012 * S, 0.14 * S],
        [0, -0.006 * S, -0.035 * S],
        [0, 0.085 * S, -0.072 * S],
        [0, 0.295 * S, -0.076 * S],
        [0, 0.515 * S, -0.068 * S]
    ], [0.024 * S, 0.028 * S, 0.026 * S, 0.022 * S, 0.018 * S], 18, 10, { profile: 'rect', aspect: 1.35, squareness: 0.65 });
    const spineMesh = markNamedPart(makeMesh('backrest_rear_spine', spineGeo, matChrome));
    backrestOff.add(spineMesh);
    spineGeo.dispose();

    // Rear Y-yoke diagonal braces & lumbar adjustment rail
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        makeStrutBetween(
            `backrest_yoke_brace_${tag}`,
            [0, 0.36 * S, -0.070 * S],
            [sgn * (L.backW * 0.42), 0.555 * S, -0.044 * S],
            [0.014 * S, 0.011 * S],
            matChrome,
            { parent: backrestOff, embed: 0.014 * S, radialSeg: 8 }
        );
        makeStrutBetween(
            `backrest_lower_brace_${tag}`,
            [0, 0.14 * S, -0.068 * S],
            [sgn * (L.backW * 0.44), 0.175 * S, -0.036 * S],
            0.011 * S,
            matDarkMetal,
            { parent: backrestOff, embed: 0.012 * S, radialSeg: 8 }
        );
    }

    // Backrest perimeter shell & contoured breathable backrest cushion
    const backCenterY = 0.385 * S;
    const backFrameOuter = markNamedPart(makeMesh(
        'backrest_outer_frame',
        makeRoundedBox(L.backW, L.backH, 0.044 * S, 0.022 * S, 3, smooth, 0.94),
        matShell
    ));
    backFrameOuter.position.set(0, backCenterY, -0.032 * S);
    backFrameOuter.rotation.x = -0.06;
    backrestOff.add(backFrameOuter);

    const backMeshPanel = markNamedPart(makeMesh(
        'backrest_mesh_cushion',
        makeCurvedPatch(L.backW * 0.90, L.backH * 0.90, 0.034 * S, 0.18, 0.06, { segX: 12, segY: 14, oval: 0.25 }),
        matFabric
    ));
    backMeshPanel.position.set(0, backCenterY, -0.008 * S);
    backMeshPanel.rotation.x = -0.06;
    backrestOff.add(backMeshPanel);

    // Adjustable Ergonomic Lumbar Support Pad & Rear Tension Rail
    const lumbarPad = markNamedPart(makeMesh(
        'lumbar_support_pad',
        makeRoundedBox(L.backW * 0.72, 0.115 * S, 0.038 * S, 0.016 * S, 2, 2.2),
        matAccent
    ));
    lumbarPad.position.set(0, 0.245 * S, 0.008 * S);
    lumbarPad.rotation.x = -0.06;
    backrestOff.add(lumbarPad);

    const lumbarRearBar = makeMesh('lumbar_rear_rail', makeRoundedBox(L.backW * 0.62, 0.032 * S, 0.022 * S, 0.008 * S, 2, 2.4), matShell);
    lumbarRearBar.position.set(0, 0.245 * S, -0.064 * S);
    backrestOff.add(lumbarRearBar);

    for (const sgn of [-1, 1]) {
        const dial = makeMesh(`lumbar_rear_dial_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.024 * S, 0.044 * S, 0.026 * S, 0.008 * S, 2, 2.3), matAccent);
        dial.position.set(sgn * L.backW * 0.28, 0.245 * S, -0.072 * S);
        backrestOff.add(dial);
    }

    // Rear Spine Brand Plaque + Surface Decal + Subtle Night LED Accent
    const badgePlate = makeMesh('rear_spine_plaque', makeRoundedBox(0.115 * S, 0.056 * S, 0.014 * S, 0.004 * S, 1, 2.5), matDarkMetal);
    badgePlate.position.set(0, 0.505 * S, -0.078 * S);
    backrestOff.add(badgePlate);
    mountSurfaceDecal('rear_brand_decal', badgePlate, matBadge, [0.102 * S, 0.046 * S], { face: '-z', surfaceOffset: 0.003, parent: backrestOff });

    const spineLed = makeMesh('rear_spine_led', makeRoundedBox(0.010 * S, 0.11 * S, 0.010 * S, 0.003 * S, 1, 2.4), matGlow, false);
    spineLed.position.set(0, 0.365 * S, -0.088 * S);
    backrestOff.add(spineLed);

    // Optional Articulated Headrest (Structure Knob)
    if (hasHeadrest) {
        const neckStemGeo = makeTaperedTube([
            [0, 0.625 * S, -0.068 * S],
            [0, 0.705 * S, -0.074 * S],
            [0, 0.768 * S, -0.046 * S]
        ], [0.015 * S, 0.013 * S, 0.012 * S], 12, 8, { profile: 'rect', aspect: 1.5, squareness: 0.6 });
        const headStem = markNamedPart(makeMesh('headrest_neck_stem', neckStemGeo, matChrome));
        backrestOff.add(headStem);
        neckStemGeo.dispose();

        const headShell = makeMesh('headrest_back_shell', makeRoundedBox(0.255 * S, 0.120 * S, 0.032 * S, 0.014 * S, 2, 2.3), matShell);
        headShell.position.set(0, 0.775 * S, -0.044 * S);
        headShell.rotation.x = 0.14;
        const headCushion = markNamedPart(makeMesh('headrest_cushion', makeRoundedBox(0.268 * S, 0.132 * S, 0.064 * S, 0.026 * S, 3, 2.2), matFabric));
        headCushion.position.set(0, 0.775 * S, -0.016 * S);
        headCushion.rotation.x = 0.14;
        backrestOff.add(headShell, headCushion);
    }

    // 4. Sockets & Analytical Colliders
    addSocket('seat_point', swivelOff, [0, L.seatTopLocalY, 0.010 * S], [0, 0, 0], {
        accepts: ['character_rider', 'character_driver', 'prop_small']
    });
    addAutoCollider(baseGroup, { name: 'col_chair_base', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider([seatPan, seatCushion], { name: 'col_chair_seat', type: 'box', parentNode: swivelOff, layer: 'prop' });
    addAutoCollider([backFrameOuter, backMeshPanel], { name: 'col_chair_backrest', type: 'box', parentNode: backrestOff, layer: 'prop' });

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