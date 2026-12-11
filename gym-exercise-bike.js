// Asset: gym_exercise_bike | Pack: gym_fitness | OpenPoly3D V1.0 Recipe
// Archetype: ergonomic_furniture | Rig: hinge_mechanism | Pro Indoor Spin Bike

export const meta = {
    id: 'gym_exercise_bike',
    name: 'Gym Exercise Bike',
    pack: 'gym_fitness',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.78, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['cardio_station', 'seating_ergonomic', 'rotary_flywheel', 'adjustable_seat'],
    sceneTags: ['gym', 'fitness', 'exercise_bike', 'spin_bike', 'cardio', 'equipment', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'obsidian_volt', options: ['obsidian_volt', 'crimson_carbon', 'arctic_cobalt'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        frameLength: { type: 'number', group: 'proportion', default: 1.18, min: 1.04, max: 1.32, step: 0.07 },
        hasConsoleScreen: { type: 'boolean', group: 'structure', default: true },
        seatHeightRatio: { type: 'number', group: 'state', default: 0.35, min: 0.0, max: 1.0, step: 0.25 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Obsidian Volt Studio', values: { colorway: 'obsidian_volt', accentColor: '', frameLength: 1.18, hasConsoleScreen: true, seatHeightRatio: 0.35, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Home Spin', values: { colorway: 'arctic_cobalt', accentColor: '', frameLength: 1.04, hasConsoleScreen: false, seatHeightRatio: 0.0, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Pro Telemetry Racer', values: { colorway: 'crimson_carbon', accentColor: '', frameLength: 1.32, hasConsoleScreen: true, seatHeightRatio: 1.0, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Night Club Ride', values: { colorway: 'obsidian_volt', accentColor: '#00E5FF', frameLength: 1.25, hasConsoleScreen: true, seatHeightRatio: 0.5, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Purist Track Frame', values: { colorway: 'crimson_carbon', accentColor: '#FF9E2C', frameLength: 1.18, hasConsoleScreen: false, seatHeightRatio: 0.75, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['gym_weight_bench', 'gym_dumbbell_rack', 'gym_treadmill_pro', 'gym_kettlebell_set'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeGroup, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile,
        makeTaperedTube, makeLoftSurface, makeStrutBetween, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['obsidian_volt', 'crimson_carbon', 'arctic_cobalt'], 'obsidian_volt');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const frameLength = clamp(options.frameLength, 1.04, 1.32, 1.18);
    const hasConsoleScreen = options.hasConsoleScreen !== undefined ? Boolean(options.hasConsoleScreen) : true;
    const seatHeightRatio = clamp(options.seatHeightRatio, 0.0, 1.0, 0.35);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, frameLength, hasConsoleScreen, seatHeightRatio, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        obsidian_volt: { frame: '#262C36', shroud: '#3A4250', chrome: '#C4D0DC', rubber: '#1F2329', saddle: '#2C313A', accent: '#B8F228', glow: '#B8F228', bottle: '#5CE1E6' },
        crimson_carbon: { frame: '#2B2F38', shroud: '#444B58', chrome: '#BCC8D4', rubber: '#1E2126', saddle: '#342A2C', accent: '#E03C4B', glow: '#FF4B5C', bottle: '#FF8A65' },
        arctic_cobalt: { frame: '#DCE3EC', shroud: '#4A5568', chrome: '#B8C6D4', rubber: '#252B33', saddle: '#2E3642', accent: '#2F6FD6', glow: '#00E5FF', bottle: '#7DD3FC' }
    };
    const pal = PALETTES[colorway] || PALETTES.obsidian_volt;
    const accentHex = resolveHex(accentColor, pal.accent);
    const glowHex = resolveHex(accentColor, pal.glow);

    const frameL = frameLength * S;
    const L = strictLayout({
        S,
        frameL,
        baseW: 0.56 * S,
        stabBarH: 0.048 * S,
        stabBarD: 0.068 * S,
        footH: 0.028 * S,
        footX: 0.23 * S,
        frontStabZ: frameL * 0.43,
        rearStabZ: frameL * 0.41,
        spineY: 0.054 * S,
        bbZ: -frameL * 0.07,
        bbY: 0.34 * S,
        flyZ: frameL * 0.33,
        flyY: 0.43 * S,
        rFlywheel: 0.215 * S,
        flyThick: 0.046 * S,
        forkHalfW: 0.068 * S,
        headBotZ: frameL * 0.27,
        headTopZ: frameL * 0.34,
        headTopY: 0.79 * S,
        seatTopZ: -frameL * 0.25,
        seatTopY: 0.72 * S,
        seatStroke: 0.14 * S,
        stemTopZ: frameL * 0.36,
        stemTopY: 0.96 * S,
        crankLen: 0.155 * S,
        leverY: 0.65 * S,
        leverZ: frameL * 0.13,
        conW: 0.30 * S,
        conH: 0.21 * S,
        conD: 0.032 * S,
        smooth: roleProfile.smoothness || 2.5
    });

    const matFrame = makeMat('mat_bike_frame', 'primary_surface', {
        color: pal.frame, roughness: 0.42, metalness: 0.34, hdrMetalness: 0.62, weathering: 'subtle'
    });
    const matShroud = makeMat('mat_bike_shroud', 'secondary_trim', {
        color: pal.shroud, roughness: 0.58, metalness: 0.14, microKind: 'panel_lines'
    });
    const matChrome = makeMat('mat_bike_chrome', 'metal_hardware', {
        color: pal.chrome, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.90
    });
    const matRubber = makeMat('mat_bike_rubber', 'secondary_trim', {
        color: pal.rubber, roughness: 0.88, metalness: 0.02, microKind: 'rubber'
    });
    const matSaddle = makeMat('mat_bike_saddle', 'cloth_accent', {
        color: pal.saddle, roughness: 0.74, metalness: 0.02, microKind: 'leather'
    });
    const matAccent = makeMat('mat_bike_accent', 'secondary_trim', {
        color: accentHex, roughness: 0.32, metalness: 0.20, hdrMetalness: 0.45
    });
    const matGlass = makeMat('mat_bike_glass', 'glass_clear', {
        color: '#9BE4FF', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.30, depthWrite: false
    });
    const matBottle = makeMat('mat_bike_bottle', 'glass_clear', {
        color: pal.bottle, roughness: 0.16, metalness: 0.08, transparent: true, opacity: 0.58, depthWrite: false
    });
    const matGlow = makeMat('mat_bike_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const matConsoleUI = makeCanvasDecal('mat_bike_console_ui', (ctx, w, h) => {
        ctx.fillStyle = '#0D131D';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#1E2D42';
        ctx.lineWidth = 4;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        // RPM gauge arc
        ctx.beginPath();
        ctx.arc(w * 0.30, h * 0.54, h * 0.28, Math.PI * 0.80, Math.PI * 2.20);
        ctx.strokeStyle = '#24344C';
        ctx.lineWidth = 18;
        ctx.lineCap = 'round';
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(w * 0.30, h * 0.54, h * 0.28, Math.PI * 0.80, Math.PI * 1.85);
        ctx.strokeStyle = glowHex;
        ctx.lineWidth = 18;
        ctx.stroke();
        ctx.fillStyle = '#FFFFFF';
        ctx.font = 'bold 58px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('94', w * 0.30, h * 0.58, w * 0.32);
        ctx.fillStyle = '#8EA6C2';
        ctx.font = 'bold 20px sans-serif';
        ctx.fillText('RPM', w * 0.30, h * 0.70, w * 0.26);
        // Telemetry cards on right
        const metrics = [
            { label: 'OUTPUT', val: '248 W', y: 0.26, col: glowHex },
            { label: 'HEART RATE', val: '156 BPM', y: 0.52, col: '#FF5C77' },
            { label: 'DISTANCE', val: '14.6 KM', y: 0.78, col: '#60D5FF' }
        ];
        ctx.textAlign = 'left';
        for (const m of metrics) {
            ctx.fillStyle = '#162030';
            ctx.fillRect(w * 0.56, h * (m.y - 0.11), w * 0.37, h * 0.20);
            ctx.fillStyle = m.col;
            ctx.fillRect(w * 0.56, h * (m.y - 0.11), 8, h * 0.20);
            ctx.fillStyle = '#8EA6C2';
            ctx.font = 'bold 16px sans-serif';
            ctx.fillText(m.label, w * 0.60, h * (m.y - 0.03), w * 0.30);
            ctx.fillStyle = '#F4F8FC';
            ctx.font = 'bold 30px sans-serif';
            ctx.fillText(m.val, w * 0.60, h * (m.y + 0.06), w * 0.30);
        }
    }, {
        width: 512, height: 384, transparent: false, roughness: 0.16, metalness: 0.06,
        emissive: '#FFFFFF', emissiveIntensity: nightMode ? 1.15 : 0.35,
        dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.35,
        nightEmissive: '#FFFFFF', nightEmissiveIntensity: 1.15
    });

    const matFrameBadge = makeCanvasDecal('mat_bike_badge', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#19202B';
        ctx.fillRect(8, 12, w - 16, h - 24);
        ctx.fillStyle = accentHex;
        ctx.fillRect(8, 12, 22, h - 24);
        ctx.fillStyle = '#F4F8FC';
        ctx.font = 'bold 46px sans-serif';
        ctx.textAlign = 'left';
        ctx.fillText('VELO PRO-X', 48, h * 0.64, w - 72);
    }, { width: 512, height: 128, roughness: 0.36, metalness: 0.18 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.obsidian_volt;
        const aHex = rHex(applied.accentColor, p.accent);
        const gHex = rHex(applied.accentColor, p.glow);
        if (matByName.mat_bike_frame) matByName.mat_bike_frame.color.set(p.frame);
        if (matByName.mat_bike_shroud) matByName.mat_bike_shroud.color.set(p.shroud);
        if (matByName.mat_bike_chrome) matByName.mat_bike_chrome.color.set(p.chrome);
        if (matByName.mat_bike_saddle) matByName.mat_bike_saddle.color.set(p.saddle);
        if (matByName.mat_bike_accent) matByName.mat_bike_accent.color.set(aHex);
        if (matByName.mat_bike_bottle) matByName.mat_bike_bottle.color.set(p.bottle);
        if (matByName.mat_bike_glow) {
            matByName.mat_bike_glow.color.set(gHex);
            setDayEmissive(matByName.mat_bike_glow, gHex, 0.28);
            setNightEmissive(matByName.mat_bike_glow, gHex, 1.55);
        }
        if (matByName.mat_bike_console_ui) {
            setDayEmissive(matByName.mat_bike_console_ui, '#FFFFFF', 0.35);
            setNightEmissive(matByName.mat_bike_console_ui, '#FFFFFF', 1.15);
        }
    });

    // ---- 1. Base Stabilizers, Leveling Feet & Transport Rollers ----
    const stabBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW, L.stabBarH, L.stabBarD, 0.016 * S, 2, L.smooth));
    const frontStab = markNamedPart(makeMesh('bike_stabilizer_front', stabBarGeo, matFrame));
    frontStab.position.set(0, L.footH + L.stabBarH * 0.5 - 0.004 * S, L.frontStabZ);
    const rearStab = markNamedPart(makeMesh('bike_stabilizer_rear', stabBarGeo, matFrame));
    rearStab.position.set(0, L.footH + L.stabBarH * 0.5 - 0.004 * S, -L.rearStabZ);
    animGroup.add(frontStab, rearStab);
    stabBarGeo.dispose();

    const footGeo = makeLatheProfile([[0, 0], [0.036 * S, 0], [0.038 * S, 0.010 * S], [0.028 * S, L.footH], [0, L.footH]], 12);
    const capGeo = makeRoundedBox(0.026 * S, L.stabBarH + 0.008 * S, L.stabBarD + 0.008 * S, 0.010 * S, 2, 2.4);
    for (const [zIdx, zPos] of [L.frontStabZ, -L.rearStabZ].entries()) {
        const zTag = zIdx === 0 ? 'f' : 'r';
        for (const sx of [-1, 1]) {
            const sTag = sx > 0 ? 'l' : 'r';
            const foot = makeMesh(`bike_foot_${zTag}_${sTag}`, footGeo, matRubber);
            foot.position.set(sx * L.footX, 0, zPos);
            const endCap = makeMesh(`bike_stab_cap_${zTag}_${sTag}`, capGeo, matRubber);
            endCap.position.set(sx * (L.baseW * 0.5 - 0.006 * S), L.footH + L.stabBarH * 0.5 - 0.004 * S, zPos);
            animGroup.add(foot, endCap);
        }
    }
    footGeo.dispose(); capGeo.dispose();

    const rRoller = 0.026 * S;
    const rollerGeo = makeLatheProfile([[0, -0.014 * S], [rRoller, -0.014 * S], [rRoller, 0.014 * S], [0, 0.014 * S]], 12);
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const bracket = makeMesh(`bike_roller_bracket_${tag}`, makeRoundedBox(0.038 * S, 0.034 * S, 0.052 * S, 0.006 * S, 1, 2.5), matChrome);
        bracket.position.set(sx * 0.16 * S, 0.044 * S, L.frontStabZ + 0.032 * S);
        const roller = makeMesh(`bike_transport_roller_${tag}`, rollerGeo, matRubber);
        roller.rotation.z = Math.PI * 0.5;
        roller.position.set(sx * 0.16 * S, 0.034 * S, L.frontStabZ + 0.048 * S);
        animGroup.add(bracket, roller);
    }
    rollerGeo.dispose();

    const spineLen = L.frontStabZ + L.rearStabZ - 0.02 * S;
    const spineMesh = markNamedPart(makeMesh('bike_base_spine', bakeConvexEdgeHighlight(makeRoundedBox(0.092 * S, 0.054 * S, spineLen, 0.014 * S, 2, L.smooth)), matFrame));
    spineMesh.position.set(0, L.spineY, (L.frontStabZ - L.rearStabZ) * 0.5);
    animGroup.add(spineMesh);

    // ---- 2. Main Sculpted Hydroformed Chassis Frame ----
    makeStrutBetween('bike_rear_stay', [0, L.spineY + 0.01 * S, -L.rearStabZ + 0.06 * S], [0, L.bbY, L.bbZ], [0.034 * S, 0.038 * S], matFrame, { parent: animGroup, embed: 0.02 * S });
    makeStrutBetween('bike_front_downtube', [0, L.spineY + 0.01 * S, L.frontStabZ - 0.10 * S], [0, L.bbY, L.bbZ], [0.038 * S, 0.040 * S], matFrame, { parent: animGroup, embed: 0.02 * S });
    makeStrutBetween('bike_head_tube', [0, L.spineY + 0.01 * S, L.headBotZ], [0, L.headTopY, L.headTopZ], [0.042 * S, 0.036 * S], matFrame, { parent: animGroup, embed: 0.02 * S });
    makeStrutBetween('bike_seat_tube', [0, L.bbY, L.bbZ], [0, L.seatTopY, L.seatTopZ], [0.038 * S, 0.034 * S], matFrame, { parent: animGroup, embed: 0.02 * S });
    makeStrutBetween('bike_top_tube', [0, 0.62 * S, L.bbZ - 0.14 * S], [0, 0.71 * S, L.headTopZ - 0.02 * S], [0.032 * S, 0.034 * S], matFrame, { parent: animGroup, embed: 0.025 * S });

    // Bolted gusset plates & bottom bracket housing
    const bbHousing = markNamedPart(makeMesh('bike_bb_housing', makeLatheProfile([[0, -0.066 * S], [0.044 * S, -0.066 * S], [0.044 * S, 0.066 * S], [0, 0.066 * S]], 14), matShroud));
    bbHousing.rotation.z = Math.PI * 0.5;
    bbHousing.position.set(0, L.bbY, L.bbZ);
    animGroup.add(bbHousing);

    const gusset = makeMesh('bike_frame_gusset', bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.11 * S, 0.13 * S, 0.014 * S, 2, 2.5)), matAccent);
    gusset.position.set(0, 0.65 * S, L.headTopZ - 0.06 * S);
    animGroup.add(gusset);

    // Twin front flywheel fork arms + lower triangle stays
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        makeStrutBetween(`bike_fork_upper_${tag}`, [sx * 0.034 * S, 0.62 * S, L.headBotZ + 0.04 * S], [sx * L.forkHalfW, L.flyY, L.flyZ], [0.022 * S, 0.018 * S], matFrame, { parent: animGroup, embed: 0.018 * S });
        makeStrutBetween(`bike_fork_lower_${tag}`, [sx * 0.034 * S, L.spineY + 0.01 * S, L.frontStabZ - 0.06 * S], [sx * L.forkHalfW, L.flyY, L.flyZ], [0.020 * S, 0.017 * S], matFrame, { parent: animGroup, embed: 0.018 * S });
        const dropHub = makeMesh(`bike_fork_hub_${tag}`, makeRoundedBox(0.022 * S, 0.054 * S, 0.054 * S, 0.008 * S, 2, 2.5), matChrome);
        dropHub.position.set(sx * (L.forkHalfW + 0.004 * S), L.flyY, L.flyZ);
        animGroup.add(dropHub);
    }

    // ---- 3. Belt-Drive Chain Guard & Side Accent Badge ----
    const guardPts = [
        [L.bbZ - 0.085 * S, L.bbY - 0.078 * S],
        [L.bbZ - 0.015 * S, L.bbY - 0.105 * S],
        [L.flyZ + 0.038 * S, L.flyY - 0.062 * S],
        [L.flyZ + 0.062 * S, L.flyY + 0.002 * S],
        [L.flyZ + 0.028 * S, L.flyY + 0.064 * S],
        [L.bbZ + 0.010 * S, L.bbY + 0.106 * S],
        [L.bbZ - 0.088 * S, L.bbY + 0.072 * S],
        [L.bbZ - 0.110 * S, L.bbY - 0.004 * S]
    ];
    const beltGuard = markNamedPart(makeMesh('bike_belt_guard', bakeConvexEdgeHighlight(makeBeveledExtrude(guardPts, 0.044 * S, 0.010 * S, { axis: 'x', cornerRadius: 0.035 * S, bevelSegments: 2 })), matShroud));
    beltGuard.position.set(-0.056 * S, 0, 0);
    animGroup.add(beltGuard);

    mountSurfaceDecal('bike_brand_badge', beltGuard, matFrameBadge, [0.22 * S, 0.055 * S], {
        face: '-x', surfaceOffset: 0.0045, conformToSurface: 'auto', offsetUV: [0.02 * S, 0.01 * S]
    });

    // Localized LED status strip along belt guard edge
    const ledStrip = markNamedPart(makeMesh('bike_status_led', makeRoundedBox(0.012 * S, 0.018 * S, 0.24 * S, 0.005 * S, 1, 2.5), matGlow, false));
    ledStrip.position.set(-0.076 * S, (L.bbY + L.flyY) * 0.5 + 0.045 * S, (L.bbZ + L.flyZ) * 0.5);
    ledStrip.rotation.x = -0.18;
    animGroup.add(ledStrip);

    // ---- 4. Heavy Weighted Flywheel (flywheel_pivot) ----
    const flywheelPivot = markNamedPart(mountPivotAtLocal('flywheel_pivot', animGroup, [0, L.flyY, L.flyZ], {
        role: 'flywheel_spin', kind: 'rigid_pivot', axes: ['x'],
        limitsDeg: { x: [-360, 360] }, idleMotion: { spinRpm: 48, spinAxis: 'x' }
    }));
    const flyHalf = L.flyThick * 0.5;
    const rHub = 0.058 * S;
    const flyGeo = makeLatheProfile([
        [0, -flyHalf], [rHub, -flyHalf], [rHub, -flyHalf * 0.55],
        [L.rFlywheel * 0.78, -flyHalf * 0.55], [L.rFlywheel * 0.80, -flyHalf],
        [L.rFlywheel * 0.96, -flyHalf], [L.rFlywheel, -flyHalf * 0.72],
        [L.rFlywheel, flyHalf * 0.72], [L.rFlywheel * 0.96, flyHalf],
        [L.rFlywheel * 0.80, flyHalf], [L.rFlywheel * 0.78, flyHalf * 0.55],
        [rHub, flyHalf * 0.55], [rHub, flyHalf], [0, flyHalf]
    ], 28);
    const flyMesh = markNamedPart(makeMesh('bike_flywheel_disc', flyGeo, matChrome));
    flyMesh.rotation.z = Math.PI * 0.5;
    flywheelPivot.add(flyMesh);
    flyGeo.dispose();

    const flyAccentGeo = makeLatheProfile([
        [L.rFlywheel * 0.77, -flyHalf * 0.68], [L.rFlywheel * 0.83, -flyHalf * 0.68],
        [L.rFlywheel * 0.83, flyHalf * 0.68], [L.rFlywheel * 0.77, flyHalf * 0.68],
        [L.rFlywheel * 0.77, -flyHalf * 0.68]
    ], 24);
    const flyAccent = makeMesh('bike_flywheel_stripe', flyAccentGeo, matAccent);
    flyAccent.rotation.z = Math.PI * 0.5;
    flywheelPivot.add(flyAccent);
    flyAccentGeo.dispose();

    const flyAxle = makeMesh('bike_flywheel_axle', makeLatheProfile([[0, -L.forkHalfW - 0.012 * S], [0.018 * S, -L.forkHalfW - 0.012 * S], [0.018 * S, L.forkHalfW + 0.012 * S], [0, L.forkHalfW + 0.012 * S]], 10), matShroud);
    flyAxle.rotation.z = Math.PI * 0.5;
    flywheelPivot.add(flyAxle);

    // Magnetic brake caliper arch straddling top of flywheel
    const brakeArch = makeMesh('bike_brake_caliper', bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.056 * S, 0.082 * S, 0.012 * S, 2, 2.4)), matShroud);
    brakeArch.position.set(0, L.flyY + L.rFlywheel + 0.018 * S, L.flyZ - 0.05 * S);
    brakeArch.rotation.x = 0.35;
    animGroup.add(brakeArch);

    // ---- 5. Resistance Tension Lever & Emergency Brake Knob (lever_pivot) ----
    const leverAngle = (seatHeightRatio - 0.5) * 0.42;
    const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [0, L.leverY, L.leverZ], {
        role: 'resistance_lever', kind: 'rigid_pivot', axes: ['x'],
        limitsDeg: { x: [-35, 35] }, defaultOpenRatio: seatHeightRatio
    }));
    const leverOff = makeOffsetGroup(leverPivot, 'lever_offset', { rot: [leverAngle, 0, 0] });
    const leverCollar = makeMesh('bike_lever_collar', makeRoundedBox(0.068 * S, 0.052 * S, 0.068 * S, 0.012 * S, 2, 2.5), matShroud);
    const rKnob = 0.032 * S;
    const knobGeo = makeLatheProfile([[0, 0], [0.014 * S, 0], [0.014 * S, 0.048 * S], [rKnob, 0.054 * S], [rKnob, 0.086 * S], [rKnob * 0.82, 0.094 * S], [0, 0.094 * S]], 14);
    const brakeKnob = markNamedPart(makeMesh('bike_resistance_knob', knobGeo, matAccent));
    brakeKnob.position.set(0, 0.018 * S, 0);
    const leverArm = makeMesh('bike_resistance_lever_arm', makeRoundedBox(0.016 * S, 0.022 * S, 0.088 * S, 0.005 * S, 1, 2.5), matChrome);
    leverArm.position.set(0.036 * S, 0.012 * S, -0.028 * S);
    leverOff.add(leverCollar, brakeKnob, leverArm);
    knobGeo.dispose();

    // ---- 6. Bottom Bracket Crankset & Caged Pedals (crank_pivot) ----
    const crankPivot = markNamedPart(mountPivotAtLocal('crank_pivot', animGroup, [0, L.bbY, L.bbZ], {
        role: 'crank_spin', kind: 'rigid_pivot', axes: ['x'],
        limitsDeg: { x: [-360, 360] }, idleMotion: { spinRpm: 60, spinAxis: 'x' }
    }));
    const crankSpindle = makeMesh('bike_crank_spindle', makeLatheProfile([[0, -0.105 * S], [0.018 * S, -0.105 * S], [0.018 * S, 0.105 * S], [0, 0.105 * S]], 10), matChrome);
    crankSpindle.rotation.z = Math.PI * 0.5;
    crankPivot.add(crankSpindle);

    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const armDir = sx > 0 ? -1 : 1; // 180-deg opposed crank arms
        const armX = sx * 0.098 * S;
        const armEndY = armDir * L.crankLen * 0.94;
        const armEndZ = armDir * L.crankLen * 0.34;
        makeStrutBetween(`bike_crank_arm_${tag}`, [armX, 0, 0], [armX, armEndY, armEndZ], [0.017 * S, 0.013 * S], matChrome, { parent: crankPivot, embed: 0.010 * S });
        const pedalAxle = makeMesh(`bike_pedal_axle_${tag}`, makeLatheProfile([[0, 0], [0.009 * S, 0], [0.009 * S, 0.072 * S], [0, 0.072 * S]], 8), matChrome);
        pedalAxle.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
        pedalAxle.position.set(armX, armEndY, armEndZ);
        const pedalX = armX + sx * 0.068 * S;
        const pedalPlat = markNamedPart(makeMesh(`bike_pedal_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.098 * S, 0.024 * S, 0.125 * S, 0.007 * S, 2, 2.5)), matRubber));
        pedalPlat.position.set(pedalX, armEndY, armEndZ);
        const cagePts = [
            [pedalX - 0.036 * S, armEndY + 0.006 * S, armEndZ + 0.015 * S],
            [pedalX - 0.032 * S, armEndY + 0.048 * S, armEndZ + 0.032 * S],
            [pedalX, armEndY + 0.056 * S, armEndZ + 0.040 * S],
            [pedalX + 0.032 * S, armEndY + 0.048 * S, armEndZ + 0.032 * S],
            [pedalX + 0.036 * S, armEndY + 0.006 * S, armEndZ + 0.015 * S]
        ];
        const toeCage = makeMesh(`bike_pedal_cage_${tag}`, makeTaperedTube(cagePts, 0.007 * S, 10, 6, { profile: 'strap', aspect: 1.8 }), matAccent);
        crankPivot.add(pedalAxle, pedalPlat, toeCage);
    }

    // ---- 7. Telescoping Seat Post & Sculpted Ergonomic Saddle (seat_post_pivot) ----
    const seatCollar = makeMesh('bike_seat_collar', makeRoundedBox(0.072 * S, 0.052 * S, 0.078 * S, 0.012 * S, 2, 2.5), matShroud);
    seatCollar.position.set(0, L.seatTopY, L.seatTopZ);
    const seatPin = makeMesh('bike_seat_lock_pin', makeRoundedBox(0.026 * S, 0.026 * S, 0.064 * S, 0.008 * S, 1, 2.5), matAccent);
    seatPin.position.set(0, L.seatTopY, L.seatTopZ - 0.048 * S);
    animGroup.add(seatCollar, seatPin);

    const seatPostPivot = markNamedPart(mountPivotAtLocal('seat_post_pivot', animGroup, [0, L.seatTopY, L.seatTopZ], {
        role: 'seat_height_slide', kind: 'prismatic_slide', axes: ['y'],
        limitsMeters: { y: [0, L.seatStroke] }, defaultOpenRatio: seatHeightRatio
    }));
    const seatPostOff = makeOffsetGroup(seatPostPivot, 'seat_post_offset', { pos: [0, seatHeightRatio * L.seatStroke, 0] });

    const postStem = markNamedPart(makeMesh('bike_seat_post_stem', makeRoundedBox(0.038 * S, 0.30 * S, 0.052 * S, 0.008 * S, 2, 2.5), matChrome));
    postStem.position.set(0, 0.01 * S, 0);
    const sliderRail = makeMesh('bike_saddle_slider', makeRoundedBox(0.048 * S, 0.034 * S, 0.16 * S, 0.008 * S, 2, 2.5), matShroud);
    sliderRail.position.set(0, 0.165 * S, 0.015 * S);
    seatPostOff.add(postStem, sliderRail);

    // Ergonomic sculpted gel saddle via makeLoftSurface (wide rear -> tapered nose +Z)
    const saddlePath = [[0, 0.205 * S, -0.105 * S], [0, 0.198 * S, -0.025 * S], [0, 0.196 * S, 0.055 * S], [0, 0.202 * S, 0.135 * S]];
    const saddleStations = [
        { t: 0.0, profile: 'd_trim', scaleX: 0.034 * S, scaleY: 0.095 * S },
        { t: 0.35, profile: 'd_trim', scaleX: 0.032 * S, scaleY: 0.088 * S },
        { t: 0.72, profile: 'd_trim', scaleX: 0.026 * S, scaleY: 0.042 * S },
        { t: 1.0, profile: 'd_trim', scaleX: 0.020 * S, scaleY: 0.024 * S }
    ];
    const saddleMesh = markNamedPart(makeMesh('bike_ergo_saddle', makeLoftSurface(saddlePath, saddleStations, {
        tubularSeg: 14, radialSeg: 14, normalHint: [0, 1, 0], binormalHint: [1, 0, 0], smoothCapNormals: true
    }), matSaddle));
    const saddleTrim = makeMesh('bike_saddle_stripe', makeRoundedBox(0.022 * S, 0.012 * S, 0.16 * S, 0.005 * S, 1, 2.5), matAccent);
    saddleTrim.position.set(0, 0.214 * S, 0.005 * S);
    seatPostOff.add(saddleMesh, saddleTrim);

    // Rear saddle-post twin mini-dumbbell cradle (back 3/4 focal polish)
    const rackBar = makeMesh('bike_rear_weight_rack', makeRoundedBox(0.19 * S, 0.028 * S, 0.044 * S, 0.008 * S, 2, 2.5), matShroud);
    rackBar.position.set(0, 0.08 * S, -0.048 * S);
    seatPostOff.add(rackBar);
    const rWeight = 0.028 * S;
    const dbGeo = makeLatheProfile([
        [0, -0.075 * S], [rWeight, -0.075 * S], [rWeight, -0.040 * S],
        [0.012 * S, -0.038 * S], [0.012 * S, 0.038 * S],
        [rWeight, 0.040 * S], [rWeight, 0.075 * S], [0, 0.075 * S]
    ], 6);
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const db = makeMesh(`bike_mini_dumbbell_${tag}`, dbGeo, matAccent);
        db.position.set(sx * 0.078 * S, 0.08 * S, -0.056 * S);
        db.rotation.set(0.12, 0, sx * 0.08);
        seatPostOff.add(db);
    }
    dbGeo.dispose();

    // ---- 8. Handlebar Stem, Multi-Grip Bullhorns & Optional Telemetry Console ----
    const headCollar = makeMesh('bike_head_collar', makeRoundedBox(0.076 * S, 0.052 * S, 0.078 * S, 0.012 * S, 2, 2.5), matShroud);
    headCollar.position.set(0, L.headTopY, L.headTopZ);
    const headPin = makeMesh('bike_head_lock_pin', makeRoundedBox(0.026 * S, 0.026 * S, 0.064 * S, 0.008 * S, 1, 2.5), matAccent);
    headPin.position.set(0, L.headTopY, L.headTopZ + 0.048 * S);
    animGroup.add(headCollar, headPin);

    makeStrutBetween('bike_handlebar_stem', [0, L.headTopY - 0.03 * S, L.headTopZ], [0, L.stemTopY, L.stemTopZ], 0.022 * S, matChrome, { parent: animGroup, embed: 0.015 * S });
    const stemClamp = markNamedPart(makeMesh('bike_stem_clamp', bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.044 * S, 0.068 * S, 0.012 * S, 2, 2.5)), matShroud));
    stemClamp.position.set(0, L.stemTopY, L.stemTopZ);
    animGroup.add(stemClamp);

    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const barPts = [
            [sx * 0.04 * S, L.stemTopY, L.stemTopZ],
            [sx * 0.16 * S, L.stemTopY + 0.01 * S, L.stemTopZ - 0.01 * S],
            [sx * 0.22 * S, L.stemTopY + 0.02 * S, L.stemTopZ + 0.05 * S],
            [sx * 0.21 * S, L.stemTopY + 0.06 * S, L.stemTopZ + 0.13 * S],
            [sx * 0.13 * S, L.stemTopY + 0.08 * S, L.stemTopZ + 0.15 * S]
        ];
        const barMesh = markNamedPart(makeMesh(`bike_bullhorn_${tag}`, makeTaperedTube(barPts, [0.016 * S, 0.018 * S, 0.019 * S, 0.018 * S, 0.016 * S], 18, 10), matRubber));
        const endPlug = makeMesh(`bike_bar_plug_${tag}`, makeRoundedBox(0.024 * S, 0.024 * S, 0.024 * S, 0.008 * S, 1, 2.4), matAccent);
        endPlug.position.set(sx * 0.125 * S, L.stemTopY + 0.08 * S, L.stemTopZ + 0.15 * S);
        animGroup.add(barMesh, endPlug);
    }

    // Side water bottle cage & sport bottle (+X left side for hero asymmetry)
    const cageX = 0.068 * S, cageY = 0.44 * S, cageZ = L.frontStabZ - 0.18 * S;
    const cageGroup = makeGroup('bike_bottle_cage_group');
    cageGroup.position.set(cageX, cageY, cageZ);
    cageGroup.rotation.x = 0.28;
    const cageBack = makeMesh('bike_bottle_cage', makeRoundedBox(0.048 * S, 0.15 * S, 0.068 * S, 0.012 * S, 2, 2.5), matChrome);
    const rBottle = 0.036 * S;
    const bottleGeo = makeLatheProfile([
        [0, -0.095 * S], [rBottle, -0.095 * S], [rBottle, 0.035 * S],
        [rBottle * 0.82, 0.068 * S], [rBottle * 0.88, 0.098 * S], [0, 0.098 * S]
    ], 14);
    const bottleMesh = markNamedPart(makeMesh('bike_sport_bottle', bottleGeo, matBottle));
    bottleMesh.position.set(0.018 * S, 0.025 * S, 0);
    const bottleCap = makeMesh('bike_bottle_cap', makeLatheProfile([[0, 0], [rBottle * 0.86, 0], [rBottle * 0.72, 0.032 * S], [0.012 * S, 0.034 * S], [0.012 * S, 0.052 * S], [0, 0.052 * S]], 12), matRubber);
    bottleCap.position.set(0.018 * S, 0.120 * S, 0);
    cageGroup.add(cageBack, bottleMesh, bottleCap);
    animGroup.add(cageGroup);
    bottleGeo.dispose();

    // Optional Telemetry Console Screen (structure knob)
    if (hasConsoleScreen) {
        makeStrutBetween('bike_console_mast', [0, L.stemTopY + 0.01 * S, L.stemTopZ + 0.01 * S], [0, L.stemTopY + 0.13 * S, L.stemTopZ + 0.07 * S], 0.016 * S, matChrome, { parent: animGroup, embed: 0.012 * S });
        const consoleGroup = makeGroup('bike_console_group');
        consoleGroup.position.set(0, L.stemTopY + 0.17 * S, L.stemTopZ + 0.085 * S);
        consoleGroup.rotation.x = 0.48;
        const conBezel = markNamedPart(makeMesh('bike_console_bezel', bakeConvexEdgeHighlight(makeRecessedPanel(L.conW, L.conH, L.conD, 0.016 * S, 0.012 * S, 0.008 * S, { face: '-z' })), matFrame));
        consoleGroup.add(conBezel);
        mountSurfaceDecal('bike_console_screen', conBezel, matConsoleUI, [L.conW - 0.036 * S, L.conH - 0.036 * S], {
            face: '-z', insideRecess: true, recessDepth: 0.010 * S, surfaceOffset: 0.002
        });
        const conGlass = makeMesh('bike_console_glass', makeRoundedBox(L.conW - 0.030 * S, L.conH - 0.030 * S, 0.004 * S, 0.002 * S, 1, 2.5), matGlass, false);
        conGlass.position.set(0, 0, -L.conD * 0.5 + 0.005 * S);
        const conRearFin = makeMesh('bike_console_rear_vent', makeRoundedBox(L.conW * 0.55, L.conH * 0.42, 0.018 * S, 0.006 * S, 1, 2.5), matShroud);
        conRearFin.position.set(0, 0, L.conD * 0.5 + 0.006 * S);
        const conPowerLed = makeMesh('bike_console_led', makeRoundedBox(0.036 * S, 0.008 * S, 0.006 * S, 0.002 * S, 1, 2.4), matGlow, false);
        conPowerLed.position.set(0, -L.conH * 0.5 + 0.010 * S, -L.conD * 0.5 - 0.002 * S);
        consoleGroup.add(conGlass, conRearFin, conPowerLed);
        animGroup.add(consoleGroup);
    }

    // ---- 9. Standard Sockets & Analytical Colliders ----
    addSocket('seat_point', seatPostOff, [0, 0.225 * S, 0], [0, 0, 0], { accepts: ['character_rider'] });
    addSocket('cup_slot', animGroup, [cageX + 0.018 * S, cageY + 0.08 * S, cageZ], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('monitor_slot', animGroup, [0, L.stemTopY + 0.14 * S, L.stemTopZ + 0.07 * S], [0, Math.PI, 0], { accepts: ['prop_small'] });

    addAutoCollider([frontStab, rearStab, spineMesh, beltGuard], { name: 'col_bike_chassis', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider([seatPostOff, stemClamp], { name: 'col_bike_upper', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}