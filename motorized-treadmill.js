// Asset: motorized_treadmill | Pack: gym_fitness | OpenPoly3D V1.0 Recipe
// Archetype: ergonomic_furniture | Rig: hinge_mechanism | Proportions: commercial_fitness

export const meta = {
    id: 'motorized_treadmill',
    name: 'Motorized Treadmill',
    pack: 'gym_fitness',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.05, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['cardio_running', 'foldable_deck', 'telemetry_console', 'openable_cubby'],
    sceneTags: ['treadmill', 'gym', 'fitness', 'cardio', 'machine', 'equipment', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'stealth_carbon', options: ['stealth_carbon', 'studio_silver', 'volt_athletic'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        deckLength: { type: 'number', group: 'proportion', default: 1.65, min: 1.45, max: 1.85, step: 0.10 },
        hasTabletRack: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Stealth Pro Treadmill', values: { colorway: 'stealth_carbon', accentColor: '', deckLength: 1.65, hasTabletRack: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Home Runner', values: { colorway: 'studio_silver', accentColor: '', deckLength: 1.45, hasTabletRack: false, openAmount: 0.0, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Folded Volt Club', values: { colorway: 'volt_athletic', accentColor: '', deckLength: 1.85, hasTabletRack: true, openAmount: 0.8, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Night Cardio Session', values: { colorway: 'stealth_carbon', accentColor: '#00E5FF', deckLength: 1.65, hasTabletRack: true, openAmount: 0.0, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Folded Space Saver', values: { colorway: 'studio_silver', accentColor: '#FF9E2C', deckLength: 1.55, hasTabletRack: false, openAmount: 1.0, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['adjustable_weight_bench', 'dumbbell_rack_station', 'stationary_spin_bike', 'gym_locker_bank'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeGroup, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile,
        makeTaperedTube, makeStrutBetween, buildTelescopingPiston,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['stealth_carbon', 'studio_silver', 'volt_athletic'], 'stealth_carbon');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const deckLength = clamp(options.deckLength, 1.45, 1.85, 1.65);
    const hasTabletRack = options.hasTabletRack !== undefined ? Boolean(options.hasTabletRack) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, deckLength, hasTabletRack, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        stealth_carbon: { frame: '#2E343E', shroud: '#3F4754', accent: '#E64545', belt: '#24282F', foam: '#30353D', chrome: '#B8C4D0', glow: '#00E5FF' },
        studio_silver: { frame: '#555E6B', shroud: '#D6DCE3', accent: '#2F6FD6', belt: '#2A2E35', foam: '#353B45', chrome: '#C8D2DC', glow: '#38BDF8' },
        volt_athletic: { frame: '#272C35', shroud: '#383F4B', accent: '#B8E62E', belt: '#22262C', foam: '#2D323A', chrome: '#BCC8D4', glow: '#B8E62E' }
    };
    const pal = PALETTES[colorway] || PALETTES.stealth_carbon;
    const accentHex = resolveHex(accentColor, pal.accent);
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        totalL: deckLength * S,
        halfL: deckLength * 0.5 * S,
        frameW: 0.84 * S,
        mastX: 0.375 * S,
        baseRailH: 0.068 * S,
        baseRailW: 0.062 * S,
        footH: 0.034 * S,
        rFoot: 0.032 * S,
        rWheel: 0.034 * S,
        hoodD: 0.40 * S,
        hoodH: 0.21 * S,
        hoodW: 0.72 * S,
        deckHingeZ: -deckLength * 0.5 * S + 0.42 * S,
        deckHingeY: 0.125 * S,
        deckRunL: (deckLength - 0.44) * S,
        deckW: 0.65 * S,
        beltW: 0.49 * S,
        deckThick: 0.068 * S,
        rRoller: 0.028 * S,
        mastBotZ: -deckLength * 0.5 * S + 0.24 * S,
        mastTopZ: -deckLength * 0.5 * S + 0.36 * S,
        consoleY: 1.24 * S,
        consoleW: 0.78 * S,
        consoleH: 0.32 * S,
        consoleD: 0.14 * S,
        railY: 0.99 * S,
        railLenZ: 0.52 * S,
        rRail: 0.022 * S,
        rPiston: 0.018 * S,
        foldRad: openAmount * (62 * Math.PI / 180),
        lidOpenRad: openAmount * (48 * Math.PI / 180),
        hasTabletRack
    });

    const matFrame = makeMat('mat_tread_frame', 'primary_surface', {
        color: pal.frame, roughness: 0.44, metalness: 0.36, hdrMetalness: 0.68,
        microKind: roleProfile.primaryMicroKind || 'metal', weathering: roleProfile.weatheringPreset
    });
    const matShroud = makeMat('mat_tread_shroud', 'secondary_trim', {
        color: pal.shroud, roughness: 0.34, metalness: 0.08, surfaceFinish: 'satin'
    });
    const matBelt = makeMat('mat_tread_belt', 'secondary_trim', {
        color: pal.belt, roughness: 0.88, metalness: 0.02, microKind: 'rubber'
    });
    const matFoam = makeMat('mat_tread_foam', 'cloth_accent', {
        color: pal.foam, roughness: 0.84, metalness: 0.02, microKind: 'knurled_grip'
    });
    const matChrome = makeMat('mat_tread_chrome', 'metal_hardware', {
        color: pal.chrome, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.90
    });
    const matAccent = makeMat('mat_tread_accent', 'secondary_trim', {
        color: accentHex, roughness: 0.38, metalness: 0.12
    });
    const matGlass = makeMat('mat_tread_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.15,
        transparent: true, opacity: 0.24, depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_tread_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const matScreenUI = makeCanvasDecal('mat_tread_screen_ui', (ctx, w, h) => {
        ctx.fillStyle = '#0D131D';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#1E2A3B';
        ctx.lineWidth = 3;
        ctx.strokeRect(8, 8, w - 16, h - 16);

        ctx.fillStyle = '#152030';
        ctx.fillRect(18, 18, 150, 96);
        ctx.fillRect(182, 18, 148, 96);
        ctx.fillRect(344, 18, 150, 96);

        ctx.fillStyle = '#7C93B0';
        ctx.font = 'bold 16px sans-serif';
        ctx.fillText('SPEED km/h', 28, 42, 130);
        ctx.fillText('INCLINE %', 194, 42, 128);
        ctx.fillText('HEART BPM', 356, 42, 130);

        ctx.fillStyle = '#00E5FF';
        ctx.font = 'bold 46px monospace';
        ctx.fillText('12.4', 28, 96, 130);
        ctx.fillStyle = '#FF9E2C';
        ctx.fillText('6.0', 198, 96, 120);
        ctx.fillStyle = '#FF4D6D';
        ctx.fillText('148', 358, 96, 126);

        ctx.fillStyle = '#141E2D';
        ctx.fillRect(18, 128, w - 36, 110);
        const bars = [24, 38, 52, 64, 78, 88, 72, 82, 92, 68, 56, 42, 60, 76, 84, 50];
        for (let i = 0; i < bars.length; i++) {
            const bx = 30 + i * 28;
            const bh = bars[i] * 0.85;
            ctx.fillStyle = i < 10 ? '#00E5FF' : '#2D4159';
            ctx.fillRect(bx, 224 - bh, 20, bh);
        }
        ctx.fillStyle = '#B8CBE0';
        ctx.font = 'bold 14px sans-serif';
        ctx.fillText('INTERVAL PRO  |  DIST 4.82 KM  |  CAL 362', 30, 148, w - 60);
    }, {
        width: 512, height: 256, roughness: 0.16, metalness: 0.05, transparent: false,
        emissive: '#FFFFFF', emissiveIntensity: nightMode ? 0.95 : 0.25,
        dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.25,
        nightEmissive: '#FFFFFF', nightEmissiveIntensity: 0.95
    });

    const matBeltDecal = makeCanvasDecal('mat_tread_belt_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = 'rgba(220, 232, 245, 0.34)';
        ctx.lineWidth = 6;
        ctx.beginPath();
        ctx.moveTo(w * 0.5, 24);
        ctx.lineTo(w * 0.5, h - 24);
        ctx.stroke();
        ctx.strokeStyle = 'rgba(235, 244, 255, 0.42)';
        ctx.lineWidth = 10;
        for (let i = 0; i < 4; i++) {
            const cy = 78 + i * 110;
            ctx.beginPath();
            ctx.moveTo(w * 0.24, cy + 28);
            ctx.lineTo(w * 0.5, cy);
            ctx.lineTo(w * 0.76, cy + 28);
            ctx.stroke();
        }
        ctx.fillStyle = 'rgba(255, 195, 65, 0.72)';
        ctx.fillRect(16, 16, w - 32, 10);
        ctx.fillRect(16, h - 26, w - 32, 10);
    }, { width: 256, height: 512, roughness: 0.85, metalness: 0.02, alphaTest: 0.25 });

    const matSpecPlate = makeCanvasDecal('mat_tread_spec_plate', (ctx, w, h) => {
        ctx.fillStyle = '#1A1F28';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#9AA8B8';
        ctx.lineWidth = 4;
        ctx.strokeRect(6, 6, w - 12, h - 12);
        ctx.fillStyle = '#F0C445';
        ctx.fillRect(16, 16, 56, 26);
        ctx.fillStyle = '#14181F';
        ctx.font = 'bold 15px sans-serif';
        ctx.fillText('3.5HP', 21, 35, 48);
        ctx.fillStyle = '#DCE6F2';
        ctx.font = 'bold 17px sans-serif';
        ctx.fillText('OP-T900 MOTOR', 82, 36, 160);
        ctx.fillStyle = '#9BA8B8';
        ctx.font = '13px monospace';
        ctx.fillText('220V~ 50/60Hz MAX 180KG', 16, 68, w - 32);
        ctx.fillText('ISO-20957 CLASS S PRO', 16, 94, w - 32);
    }, { width: 256, height: 128, roughness: 0.36, metalness: 0.25, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.stealth_carbon;
        const aHex = rHex(applied.accentColor, p.accent);
        const gHex = rHex(applied.accentColor, p.glow);
        if (matByName.mat_tread_frame) matByName.mat_tread_frame.color.set(p.frame);
        if (matByName.mat_tread_shroud) matByName.mat_tread_shroud.color.set(p.shroud);
        if (matByName.mat_tread_accent) matByName.mat_tread_accent.color.set(aHex);
        if (matByName.mat_tread_glow) {
            matByName.mat_tread_glow.color.set(gHex);
            setDayEmissive(matByName.mat_tread_glow, gHex, 0.28);
            setNightEmissive(matByName.mat_tread_glow, gHex, 1.45);
        }
        if (matByName.mat_tread_screen_ui) {
            setDayEmissive(matByName.mat_tread_screen_ui, '#FFFFFF', 0.25);
            setNightEmissive(matByName.mat_tread_screen_ui, '#FFFFFF', 0.95);
        }
    });

    // 1. Stationary Base Frame, Stabilizers, Transport Casters & Motor Hood
    const baseGroup = makeGroup('tread_base_assembly');
    animGroup.add(baseGroup);

    const baseRailL = L.hoodD + 0.44 * S;
    const baseRailCenterZ = -L.halfL + baseRailL * 0.5 + 0.02 * S;
    const baseRailY = L.footH + L.baseRailH * 0.5;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const rail = markNamedPart(makeMesh(`base_rail_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(L.baseRailW, L.baseRailH, baseRailL, 0.014 * S, 2, 2.5)), matFrame));
        rail.position.set(sgn * L.mastX, baseRailY, baseRailCenterZ);
        baseGroup.add(rail);
    }

    const frontCrossbar = makeMesh('base_crossbar_front', makeRoundedBox(L.frameW, L.baseRailH * 0.88, 0.068 * S, 0.014 * S, 2, 2.5), matFrame);
    frontCrossbar.position.set(0, baseRailY, -L.halfL + 0.055 * S);
    const pivotCrossbar = makeMesh('base_crossbar_hinge', makeRoundedBox(L.frameW - 0.04 * S, L.baseRailH * 0.84, 0.062 * S, 0.012 * S, 2, 2.5), matFrame);
    pivotCrossbar.position.set(0, baseRailY, L.deckHingeZ);
    const rearStabBar = makeMesh('base_crossbar_mid', makeRoundedBox(L.frameW - 0.04 * S, L.baseRailH * 0.78, 0.056 * S, 0.012 * S, 2, 2.5), matFrame);
    rearStabBar.position.set(0, baseRailY, L.deckHingeZ + 0.36 * S);
    baseGroup.add(frontCrossbar, pivotCrossbar, rearStabBar);

    const footGeo = makeLatheProfile([[0, 0], [L.rFoot, 0], [L.rFoot * 0.92, L.footH * 0.65], [L.rFoot * 0.72, L.footH + 0.012 * S], [0, L.footH + 0.012 * S]], 12);
    const footCoords = [
        [-L.mastX, -L.halfL + 0.07 * S, 'r_f'], [L.mastX, -L.halfL + 0.07 * S, 'l_f'],
        [-L.mastX, L.deckHingeZ + 0.35 * S, 'r_m'], [L.mastX, L.deckHingeZ + 0.35 * S, 'l_m']
    ];
    for (const [fx, fz, tag] of footCoords) {
        const foot = makeMesh(`base_foot_${tag}`, footGeo, matBelt);
        foot.position.set(fx, 0, fz);
        baseGroup.add(foot);
    }
    footGeo.dispose();

    const casterGeo = makeLatheProfile([[0, -0.016 * S], [L.rWheel, -0.016 * S], [L.rWheel, 0.016 * S], [0, 0.016 * S]], 12);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const wheel = makeMesh(`transport_wheel_${tag}`, casterGeo, matFoam);
        wheel.rotation.z = Math.PI * 0.5;
        wheel.position.set(sgn * (L.mastX - 0.08 * S), L.rWheel + 0.008 * S, -L.halfL + 0.032 * S);
        baseGroup.add(wheel);
    }
    casterGeo.dispose();

    // Sculpted Motor Hood with Top Louver Bay & Rear Power Panel
    const hoodZCenter = -L.halfL + L.hoodD * 0.5 + 0.03 * S;
    const hoodPts = [
        [-L.hoodD * 0.48, 0],
        [L.hoodD * 0.48, 0],
        [L.hoodD * 0.46, L.hoodH * 0.78],
        [L.hoodD * 0.22, L.hoodH],
        [-L.hoodD * 0.32, L.hoodH * 0.96],
        [-L.hoodD * 0.48, L.hoodH * 0.62]
    ];
    const hoodGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(hoodPts, L.hoodW, 0.016 * S, { axis: 'x', cornerRadius: 0.022 * S, bevelSegments: 2 }));
    const motorHood = markNamedPart(makeMesh('motor_hood_shroud', hoodGeo, matShroud));
    motorHood.position.set(0, L.footH + 0.028 * S, hoodZCenter);
    baseGroup.add(motorHood);

    const hoodTopBay = makeMesh('motor_hood_vent_bay', makeRecessedPanel(L.hoodW * 0.62, 0.028 * S, L.hoodD * 0.44, 0.020 * S, 0.016 * S, 0.005 * S, { upAxis: '+y' }), matFrame);
    hoodTopBay.position.set(0, L.footH + 0.028 * S + L.hoodH - 0.006 * S, hoodZCenter + 0.01 * S);
    baseGroup.add(hoodTopBay);
    for (let i = 0; i < 4; i++) {
        const slat = makeMesh(`hood_louver_${i + 1}`, makeRoundedBox(L.hoodW * 0.54, 0.009 * S, 0.018 * S, 0.003 * S, 1, 2.5), matChrome);
        slat.position.set(0, L.footH + 0.028 * S + L.hoodH + 0.004 * S, hoodZCenter - 0.048 * S + i * 0.036 * S);
        slat.rotation.x = 0.26;
        baseGroup.add(slat);
    }

    const hoodStripe = makeMesh('motor_hood_accent_trim', makeRoundedBox(L.hoodW + 0.014 * S, 0.024 * S, 0.09 * S, 0.008 * S, 1, 2.6), matAccent);
    hoodStripe.position.set(0, L.footH + 0.028 * S + L.hoodH * 0.54, hoodZCenter + 0.06 * S);
    baseGroup.add(hoodStripe);

    // Rear (-Z) Service Panel, Power Rocker & Spec Plate (back_34 detail)
    const rearPowerBay = markNamedPart(makeMesh('rear_power_panel', makeRecessedPanel(0.28 * S, 0.11 * S, 0.026 * S, 0.014 * S, 0.014 * S, 0.004 * S, { upAxis: '-z' }), matFrame));
    rearPowerBay.position.set(-0.14 * S, L.footH + 0.095 * S, -L.halfL + 0.032 * S);
    const powerSwitch = makeMesh('rear_power_switch', makeRoundedBox(0.036 * S, 0.026 * S, 0.018 * S, 0.004 * S, 1, 2.5), matAccent);
    powerSwitch.position.set(-0.20 * S, L.footH + 0.095 * S, -L.halfL + 0.022 * S);
    const acInlet = makeMesh('rear_ac_inlet', makeRoundedBox(0.046 * S, 0.032 * S, 0.016 * S, 0.004 * S, 1, 2.5), matBelt);
    acInlet.position.set(-0.12 * S, L.footH + 0.095 * S, -L.halfL + 0.024 * S);
    const breakerBtn = makeMesh('rear_breaker_btn', makeLatheProfile([[0, 0], [0.011 * S, 0], [0.011 * S, 0.016 * S], [0, 0.016 * S]], 8), matChrome);
    breakerBtn.rotation.x = -Math.PI * 0.5;
    breakerBtn.position.set(-0.055 * S, L.footH + 0.095 * S, -L.halfL + 0.028 * S);
    const specPlateHost = makeMesh('rear_spec_plate', makeRoundedBox(0.20 * S, 0.10 * S, 0.016 * S, 0.004 * S, 1, 2.5), matFrame);
    specPlateHost.position.set(0.16 * S, L.footH + 0.095 * S, -L.halfL + 0.030 * S);
    baseGroup.add(rearPowerBay, powerSwitch, acInlet, breakerBtn, specPlateHost);
    mountSurfaceDecal('rear_spec_decal', specPlateHost, matSpecPlate, [0.185 * S, 0.088 * S], { face: '-z', surfaceOffset: 0.0045, conformToSurface: 'auto' });

    // 2. Twin Upright Masts, Side Handrails & Telemetry Console
    const consoleGroup = makeGroup('tread_upright_console_assembly');
    animGroup.add(consoleGroup);

    const boltGeo = makeLatheProfile([[0, 0], [0.012 * S, 0], [0.012 * S, 0.014 * S], [0, 0.014 * S]], 6);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const mastPts = [
            [sgn * L.mastX, baseRailY, L.mastBotZ],
            [sgn * L.mastX, L.consoleY * 0.52, (L.mastBotZ + L.mastTopZ) * 0.52],
            [sgn * L.mastX, L.consoleY - 0.04 * S, L.mastTopZ]
        ];
        const mastGeo = makeTaperedTube(mastPts, [0.044 * S, 0.040 * S, 0.036 * S], 14, 12, { profile: 'rect', aspect: 1.55, squareness: 0.72, normalHint: [0, 0, 1] });
        const mast = markNamedPart(makeMesh(`upright_mast_${tag}`, mastGeo, matFrame));
        const gusset = makeMesh(`mast_gusset_${tag}`, makeRoundedBox(0.078 * S, 0.14 * S, 0.13 * S, 0.014 * S, 2, 2.5), matShroud);
        gusset.position.set(sgn * L.mastX, baseRailY + 0.06 * S, L.mastBotZ + 0.01 * S);
        const bolt = makeMesh(`mast_bolt_${tag}`, boltGeo, matChrome);
        bolt.rotation.z = -sgn * Math.PI * 0.5;
        bolt.position.set(sgn * (L.mastX + 0.036 * S), baseRailY + 0.07 * S, L.mastBotZ + 0.01 * S);
        consoleGroup.add(mast, gusset, bolt);

        // Swept Ergonomic Handrails + Knurled Foam Grip + Chrome Pulse Plate
        const railPts = [
            [sgn * L.mastX, L.railY + 0.04 * S, L.mastTopZ - 0.02 * S],
            [sgn * (L.mastX + 0.012 * S), L.railY, L.mastTopZ + L.railLenZ * 0.35],
            [sgn * (L.mastX + 0.012 * S), L.railY - 0.02 * S, L.mastTopZ + L.railLenZ * 0.82],
            [sgn * L.mastX, L.railY - 0.07 * S, L.mastTopZ + L.railLenZ]
        ];
        const railCore = markNamedPart(makeMesh(`handrail_core_${tag}`, makeTaperedTube(railPts, L.rRail, 14, 10), matFrame));
        const gripPts = [
            [sgn * (L.mastX + 0.012 * S), L.railY - 0.004 * S, L.mastTopZ + L.railLenZ * 0.24],
            [sgn * (L.mastX + 0.012 * S), L.railY - 0.018 * S, L.mastTopZ + L.railLenZ * 0.78]
        ];
        const gripMesh = makeMesh(`handrail_grip_${tag}`, makeTaperedTube(gripPts, L.rRail * 1.24, 10, 10), matFoam);
        const pulseSensor = makeMesh(`handrail_pulse_sensor_${tag}`, makeRoundedBox(0.038 * S, 0.012 * S, 0.14 * S, 0.005 * S, 1, 2.5), matChrome);
        pulseSensor.position.set(sgn * (L.mastX + 0.012 * S), L.railY + L.rRail * 1.15 - 0.012 * S, L.mastTopZ + L.railLenZ * 0.56);
        const railBracket = makeStrutBetween(`handrail_brace_${tag}`, [sgn * L.mastX, L.railY - 0.16 * S, L.mastTopZ - 0.02 * S], [sgn * (L.mastX + 0.010 * S), L.railY - 0.015 * S, L.mastTopZ + L.railLenZ * 0.42], 0.014 * S, matFrame, { parent: consoleGroup, embed: 0.016 * S });
        consoleGroup.add(railCore, gripMesh, pulseSensor, railBracket);
    }
    boltGeo.dispose();

    makeStrutBetween('upright_crossbar_low', [-L.mastX, L.consoleY * 0.46, (L.mastBotZ + L.mastTopZ) * 0.5], [L.mastX, L.consoleY * 0.46, (L.mastBotZ + L.mastTopZ) * 0.5], 0.020 * S, matFrame, { parent: consoleGroup, embed: 0.02 * S });

    // Tilted Console Head Unit
    const consoleTilt = makeGroup('console_head_tilt');
    consoleTilt.position.set(0, L.consoleY, L.mastTopZ + 0.04 * S);
    consoleTilt.rotation.x = -0.52;
    consoleGroup.add(consoleTilt);

    const consoleBody = markNamedPart(makeMesh('console_main_housing', bakeConvexEdgeHighlight(makeRoundedBox(L.consoleW, L.consoleH, L.consoleD, 0.026 * S, 2, 2.5)), matShroud));
    const consoleSpineBack = makeMesh('console_rear_spine', makeRoundedBox(L.consoleW * 0.72, L.consoleH * 0.74, 0.045 * S, 0.016 * S, 2, 2.5), matFrame);
    consoleSpineBack.position.set(0, 0.01 * S, -L.consoleD * 0.5 - 0.012 * S);
    consoleTilt.add(consoleBody, consoleSpineBack);

    const screenBay = markNamedPart(makeMesh('console_screen_bay', makeRecessedPanel(L.consoleW * 0.62, L.consoleH * 0.68, 0.036 * S, 0.020 * S, 0.022 * S, 0.006 * S, { upAxis: '+z' }), matFrame));
    screenBay.position.set(0, 0.024 * S, L.consoleD * 0.5 + 0.006 * S);
    const screenBacking = makeMesh('console_screen_backing', makeRoundedBox(L.consoleW * 0.56, L.consoleH * 0.56, 0.010 * S, 0.004 * S, 1, 2.5), matBelt);
    screenBacking.position.set(0, 0.024 * S, L.consoleD * 0.5 + 0.011 * S);
    const screenGlass = makeMesh('console_screen_glass', makeRoundedBox(L.consoleW * 0.58, L.consoleH * 0.58, 0.006 * S, 0.003 * S, 1, 2.5), matGlass, false);
    screenGlass.position.set(0, 0.024 * S, L.consoleD * 0.5 + 0.022 * S);
    consoleTilt.add(screenBay, screenBacking, screenGlass);
    mountSurfaceDecal('console_telemetry_decal', screenBacking, matScreenUI, [L.consoleW * 0.54, L.consoleH * 0.54], { face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto' });

    const ledStripConsole = makeMesh('console_status_led', makeRoundedBox(L.consoleW * 0.52, 0.012 * S, 0.012 * S, 0.004 * S, 1, 2.6), matGlow, false);
    ledStripConsole.position.set(0, -L.consoleH * 0.34, L.consoleD * 0.5 + 0.008 * S);
    consoleTilt.add(ledStripConsole);

    // Quick-Control Button Pods & Magnetic Safety Key
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const pod = makeMesh(`console_button_pod_${tag}`, makeRoundedBox(0.095 * S, L.consoleH * 0.64, 0.022 * S, 0.008 * S, 1, 2.5), matFrame);
        pod.position.set(sgn * (L.consoleW * 0.40), 0.015 * S, L.consoleD * 0.5 + 0.008 * S);
        consoleTilt.add(pod);
        for (let b = 0; b < 3; b++) {
            const btnMat = b === 0 ? matAccent : (b === 1 ? matGlow : matChrome);
            const btn = makeMesh(`console_btn_${tag}_${b + 1}`, makeRoundedBox(0.056 * S, 0.032 * S, 0.014 * S, 0.005 * S, 1, 2.5), btnMat);
            btn.position.set(sgn * (L.consoleW * 0.40), 0.072 * S - b * 0.056 * S, L.consoleD * 0.5 + 0.019 * S);
            consoleTilt.add(btn);
        }
    }

    const safetyKey = markNamedPart(makeMesh('console_safety_key', makeRoundedBox(0.044 * S, 0.044 * S, 0.018 * S, 0.008 * S, 1, 2.5), matAccent));
    safetyKey.position.set(0, -L.consoleH * 0.44, L.consoleD * 0.5 + 0.012 * S);
    const lanyardPts = [
        [0, -L.consoleH * 0.46, L.consoleD * 0.5 + 0.016 * S],
        [0.025 * S, -L.consoleH * 0.60, L.consoleD * 0.5 + 0.045 * S],
        [-0.015 * S, -L.consoleH * 0.74, L.consoleD * 0.5 + 0.025 * S]
    ];
    const safetyLanyard = makeMesh('console_safety_lanyard', makeTaperedTube(lanyardPts, 0.005 * S, 10, 6), matAccent);
    consoleTilt.add(safetyKey, safetyLanyard);

    // Hinged Console Storage Cubby + lid_pivot (Z <= baseCenter.z)
    const cubbyW = 0.24 * S, cubbyD = 0.11 * S, cubbyH = 0.062 * S;
    const cubbyBox = markNamedPart(makeMesh('console_cubby_bay', makeRecessedPanel(cubbyW, cubbyH, cubbyD, 0.014 * S, cubbyH * 0.78, 0.005 * S, { upAxis: '+y' }), matFrame));
    cubbyBox.position.set(0, L.consoleY + 0.135 * S, L.mastTopZ - 0.035 * S);
    consoleGroup.add(cubbyBox);

    const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', consoleGroup, [0, L.consoleY + 0.168 * S, L.mastTopZ - 0.085 * S], {
        role: 'cubby_lid', kind: 'rigid_pivot', axes: ['x'],
        limitsDeg: { x: [-75, 0] }, defaultOpenRatio: openAmount
    }));
    const lidOff = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-L.lidOpenRad, 0, 0] });
    const cubbyLid = makeMesh('console_cubby_lid', bakeConvexEdgeHighlight(makeRoundedBox(cubbyW + 0.012 * S, 0.018 * S, cubbyD + 0.012 * S, 0.006 * S, 2, 2.5)), matShroud);
    cubbyLid.position.set(0, 0.009 * S, cubbyD * 0.5);
    const lidTab = makeMesh('console_cubby_tab', makeRoundedBox(0.068 * S, 0.010 * S, 0.018 * S, 0.003 * S, 1, 2.5), matChrome);
    lidTab.position.set(0, 0.012 * S, cubbyD + 0.008 * S);
    lidOff.add(cubbyLid, lidTab);

    // Optional Structure Knob: Tablet/Media Rack, Dual Bottle Cages & Rear Towel Bar
    if (L.hasTabletRack) {
        const rackBase = markNamedPart(makeMesh('tablet_rack_shelf', makeRoundedBox(0.32 * S, 0.022 * S, 0.068 * S, 0.008 * S, 1, 2.5), matFrame));
        rackBase.position.set(0, L.consoleH * 0.5 + 0.018 * S, 0.015 * S);
        const rackLip = makeMesh('tablet_rack_lip', makeRoundedBox(0.32 * S, 0.026 * S, 0.014 * S, 0.004 * S, 1, 2.5), matAccent);
        rackLip.position.set(0, L.consoleH * 0.5 + 0.032 * S, 0.044 * S);
        const rackBack = makeMesh('tablet_rack_backstop', makeRoundedBox(0.28 * S, 0.14 * S, 0.016 * S, 0.006 * S, 1, 2.5), matShroud);
        rackBack.position.set(0, L.consoleH * 0.5 + 0.082 * S, -0.016 * S);
        rackBack.rotation.x = -0.14;
        consoleTilt.add(rackBase, rackLip, rackBack);

        const cupGeo = makeLatheProfile([
            [0, 0], [0.042 * S, 0], [0.046 * S, 0.095 * S],
            [0.038 * S, 0.095 * S], [0.034 * S, 0.014 * S], [0, 0.014 * S]
        ], 12);
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const cup = markNamedPart(makeMesh(`bottle_holder_${tag}`, cupGeo, matFrame));
            cup.position.set(sgn * (L.mastX + 0.062 * S), L.consoleY - 0.12 * S, L.mastTopZ + 0.02 * S);
            const cupBridge = makeStrutBetween(`bottle_bridge_${tag}`, [sgn * L.mastX, L.consoleY - 0.09 * S, L.mastTopZ + 0.01 * S], [sgn * (L.mastX + 0.056 * S), L.consoleY - 0.09 * S, L.mastTopZ + 0.02 * S], 0.012 * S, matChrome, { parent: consoleGroup, embed: 0.014 * S });
            consoleGroup.add(cup, cupBridge);
        }
        cupGeo.dispose();

        const towelY = L.consoleY - 0.28 * S;
        const towelZ = L.mastTopZ - 0.09 * S;
        makeStrutBetween('rear_towel_bar', [-L.mastX + 0.03 * S, towelY, towelZ], [L.mastX - 0.03 * S, towelY, towelZ], 0.011 * S, matChrome, { parent: consoleGroup, embed: 0.01 * S });
        for (const sgn of [-1, 1]) {
            makeStrutBetween(`rear_towel_arm_${sgn > 0 ? 'l' : 'r'}`, [sgn * (L.mastX - 0.02 * S), towelY, L.mastTopZ - 0.01 * S], [sgn * (L.mastX - 0.03 * S), towelY, towelZ], 0.010 * S, matFrame, { parent: consoleGroup, embed: 0.014 * S });
        }
    }

    // 3. Foldable Running Deck Assembly (deck_pivot + deck_fold_offset + Soft-Drop Hydraulic Piston)
    const deckPivot = markNamedPart(mountPivotAtLocal('deck_pivot', animGroup, [0, L.deckHingeY, L.deckHingeZ], {
        role: 'deck_fold', kind: 'rigid_pivot', axes: ['x'],
        limitsDeg: { x: [-65, 0] }, defaultOpenRatio: openAmount
    }));
    const deckOff = makeOffsetGroup(deckPivot, 'deck_fold_offset', { rot: [-L.foldRad, 0, 0] });

    const deckPlaten = markNamedPart(makeMesh('running_deck_platen', bakeConvexEdgeHighlight(makeRoundedBox(L.deckW, L.deckThick, L.deckRunL, 0.014 * S, 2, 2.5)), matFrame));
    deckPlaten.position.set(0, 0, L.deckRunL * 0.5);
    const beltMesh = markNamedPart(makeMesh('running_belt_surface', makeRoundedBox(L.beltW, 0.016 * S, L.deckRunL - 0.08 * S, 0.006 * S, 1, 2.6), matBelt));
    beltMesh.position.set(0, L.deckThick * 0.5 + 0.006 * S, L.deckRunL * 0.5);
    deckOff.add(deckPlaten, beltMesh);
    mountSurfaceDecal('running_belt_chevrons', beltMesh, matBeltDecal, [L.beltW * 0.84, (L.deckRunL - 0.16 * S) * 0.86], { face: '+y', surfaceOffset: 0.0045, conformToSurface: 'auto' });

    const railSideW = (L.deckW - L.beltW) * 0.46;
    const cushionGeo = makeLatheProfile([[0, 0], [0.028 * S, 0], [0.032 * S, 0.026 * S], [0.026 * S, 0.056 * S], [0, 0.056 * S]], 10);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const sx = sgn * (L.beltW * 0.5 + railSideW * 0.5 + 0.006 * S);
        const footplate = makeMesh(`deck_footplate_${tag}`, makeRoundedBox(railSideW, 0.018 * S, L.deckRunL - 0.06 * S, 0.006 * S, 1, 2.5), matFoam);
        footplate.position.set(sx, L.deckThick * 0.5 + 0.009 * S, L.deckRunL * 0.5);
        const sideLed = makeMesh(`deck_led_strip_${tag}`, makeRoundedBox(0.010 * S, 0.012 * S, L.deckRunL * 0.68, 0.003 * S, 1, 2.5), matGlow, false);
        sideLed.position.set(sgn * (L.deckW * 0.5 + 0.004 * S), 0, L.deckRunL * 0.5);
        const endCap = makeMesh(`deck_endcap_${tag}`, makeRoundedBox(railSideW + 0.016 * S, L.deckThick + 0.014 * S, 0.078 * S, 0.012 * S, 2, 2.5), matShroud);
        endCap.position.set(sx, 0.004 * S, L.deckRunL - 0.024 * S);
        deckOff.add(footplate, sideLed, endCap);

        for (const [ci, cz] of [[1, L.deckRunL * 0.56], [2, L.deckRunL - 0.10 * S]]) {
            const puck = makeMesh(`deck_shock_puck_${tag}_${ci}`, cushionGeo, matAccent);
            puck.position.set(sx, -L.deckHingeY, cz);
            deckOff.add(puck);
        }
    }
    cushionGeo.dispose();

    const rollerGeo = makeLatheProfile([[0, -L.beltW * 0.52], [L.rRoller, -L.beltW * 0.52], [L.rRoller, L.beltW * 0.52], [0, L.beltW * 0.52]], 12);
    for (const [rTag, rz] of [['front', 0.045 * S], ['rear', L.deckRunL - 0.045 * S]]) {
        const roller = markNamedPart(makeMesh(`deck_roller_${rTag}`, rollerGeo, matChrome));
        roller.rotation.z = Math.PI * 0.5;
        roller.position.set(0, 0.004 * S, rz);
        deckOff.add(roller);
    }
    rollerGeo.dispose();

    // Coupled Soft-Drop Hydraulic Lift Strut (animGroup -> deckOff)
    buildTelescopingPiston(
        'deck_lift_piston',
        animGroup, [0, baseRailY + 0.012 * S, L.deckHingeZ + 0.36 * S],
        deckOff, [0, -L.deckThick * 0.42, L.deckRunL * 0.56],
        [L.rPiston, L.rPiston * 0.58],
        { cylinder: matFrame, rod: matChrome },
        { embed: 0.018 * S, maxStrokeRatio: 2.4 }
    );

    // 4. Sockets & Analytical Colliders
    addSocket('interior_socket', cubbyBox, [0, 0.012 * S, 0], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    addSocket('top_stack', deckOff, [0, L.deckThick * 0.5 + 0.016 * S, L.deckRunL * 0.52], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('cup_slot', consoleGroup, [L.mastX + 0.062 * S, L.consoleY - 0.08 * S, L.mastTopZ + 0.02 * S], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });

    addAutoCollider(baseGroup, { name: 'col_treadmill_base', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider(consoleGroup, { name: 'col_treadmill_console', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider(deckOff, { name: 'col_treadmill_deck', type: 'box', parentNode: deckOff, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}