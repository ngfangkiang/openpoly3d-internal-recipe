// Asset: gym_treadmill_unit | Pack: gym_fitness | OpenPoly3D V1.0 Recipe
// Archetype: ergonomic_furniture | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
    id: 'gym_treadmill_unit',
    name: 'Gym Treadmill Unit',
    pack: 'gym_fitness',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.05, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['cardio_treadmill', 'foldable_deck', 'telemetry_console', 'bottle_holder'],
    sceneTags: ['treadmill', 'gym', 'fitness', 'cardio', 'equipment', 'workout', 'modern'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'carbon_lime', options: ['carbon_lime', 'titanium_cyan', 'crimson_pro'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        deckLength: { type: 'number', group: 'proportion', default: 1.55, min: 1.35, max: 1.80, step: 0.05 },
        hasAccessoryPack: { type: 'boolean', group: 'structure', default: true },
        foldAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Carbon Pro Runner', values: { colorway: 'carbon_lime', accentColor: '', deckLength: 1.55, hasAccessoryPack: true, foldAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Home Unit', values: { colorway: 'titanium_cyan', accentColor: '', deckLength: 1.35, hasAccessoryPack: false, foldAmount: 0.0, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Commercial Sprint Deck', values: { colorway: 'crimson_pro', accentColor: '', deckLength: 1.80, hasAccessoryPack: true, foldAmount: 0.0, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Night Club Folded', values: { colorway: 'carbon_lime', accentColor: '#00E5FF', deckLength: 1.60, hasAccessoryPack: true, foldAmount: 0.6, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Stowed Upright Frame', values: { colorway: 'titanium_cyan', accentColor: '#FF9E2C', deckLength: 1.50, hasAccessoryPack: false, foldAmount: 0.8, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['gym_adjustable_bench', 'gym_dumbbell_rack', 'gym_stationary_bike', 'gym_power_squat_rack'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeBeveledExtrude,
        makeTaperedTube, makeStrutBetween, buildTelescopingPiston,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['carbon_lime', 'titanium_cyan', 'crimson_pro'], 'carbon_lime');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const deckLength = clamp(options.deckLength, 1.35, 1.80, 1.55);
    const hasAccessoryPack = options.hasAccessoryPack !== undefined ? Boolean(options.hasAccessoryPack) : true;
    const foldAmount = clamp(options.foldAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, deckLength, hasAccessoryPack, foldAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: 'ergonomic_furniture', sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        carbon_lime: { frame: '#2B3038', shroud: '#3A414C', trim: '#B8C4D0', belt: '#23272E', accent: '#7AE54A', towel: '#2F6FD6', bottle: '#4AC8E8' },
        titanium_cyan: { frame: '#4C5562', shroud: '#D2DAE2', trim: '#8F9BA8', belt: '#252A32', accent: '#00E5FF', towel: '#3B8C5A', bottle: '#FF9E2C' },
        crimson_pro: { frame: '#262A32', shroud: '#C93B4B', trim: '#C2CDD8', belt: '#20242A', accent: '#FF9E2C', towel: '#EEF5FB', bottle: '#3B8C5A' }
    };
    const pal = PALETTES[colorway] || PALETTES.carbon_lime;
    const accentHex = resolveHex(accentColor, pal.accent);

    const deckLen = deckLength * S;
    const deckRunL = deckLen * 0.78;
    const deckHingeZ = -deckLen * 0.28;
    const motorDepth = 0.38 * S;
    const motorCenterZ = deckHingeZ - motorDepth * 0.48;
    const mastBaseZ = deckHingeZ - 0.04 * S;

    const L = strictLayout({
        S,
        deckLen,
        deckRunL,
        deckHingeZ,
        deckW: 0.70 * S,
        beltW: 0.48 * S,
        deckThick: 0.072 * S,
        deckPivotY: 0.132 * S,
        frameHalfW: 0.425 * S,
        baseRailH: 0.078 * S,
        baseRailW: 0.068 * S,
        baseFrontZ: motorCenterZ - motorDepth * 0.46,
        baseRearZ: deckHingeZ + deckRunL * 0.58,
        motorCenterZ,
        motorDepth,
        motorW: 0.76 * S,
        motorH: 0.195 * S,
        mastBaseZ,
        consoleY: 1.24 * S,
        consoleZ: mastBaseZ - 0.11 * S,
        consoleW: 0.84 * S,
        consoleH: 0.34 * S,
        consoleD: 0.115 * S,
        handrailY: 0.94 * S,
        handrailEndZ: deckHingeZ + 0.52 * S,
        maxFoldDeg: 65,
        rFoot: 0.036 * S,
        rWheel: 0.038 * S,
        rRoller: 0.030 * S,
        rGrip: 0.024 * S,
        rBottle: 0.038 * S
    });

    const smooth = roleProfile.smoothness || 2.50;

    const matFrame = makeMat('mat_treadmill_frame', 'primary_surface', {
        color: pal.frame, roughness: 0.38, metalness: 0.48, hdrMetalness: 0.82,
        microKind: 'panel_lines', weathering: 'subtle'
    });
    const matShroud = makeMat('mat_treadmill_shroud', 'secondary_trim', {
        color: pal.shroud, roughness: 0.34, metalness: 0.18, hdrMetalness: 0.35,
        clearcoat: 0.25, clearcoatRoughness: 0.30
    });
    const matMetal = makeMat('mat_treadmill_metal', 'metal_hardware', {
        color: pal.trim, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matBelt = makeMat('mat_treadmill_belt', 'secondary_trim', {
        color: pal.belt, roughness: 0.88, metalness: 0.02, microKind: 'rubber', normalScale: 0.95
    });
    const matGrip = makeMat('mat_treadmill_grip', 'secondary_trim', {
        color: '#20242B', roughness: 0.84, metalness: 0.02, microKind: 'knurled_grip', normalScale: 0.85
    });
    const matAccent = makeMat('mat_treadmill_accent', 'emissive_core', {
        color: accentHex, roughness: 0.18, metalness: 0.10,
        emissive: accentHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
        dayEmissive: accentHex, dayEmissiveIntensity: 0.22,
        nightEmissive: accentHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });
    const matStopRed = makeMat('mat_treadmill_stop', 'cloth_accent', {
        color: '#D93848', roughness: 0.32, metalness: 0.06,
        emissive: '#FF3B4E', emissiveIntensity: nightMode ? 0.85 : 0.12,
        dayEmissive: '#FF3B4E', dayEmissiveIntensity: 0.12,
        nightEmissive: '#FF3B4E', nightEmissiveIntensity: 0.85
    });
    const matStartGreen = makeMat('mat_treadmill_start', 'cloth_accent', {
        color: '#34B864', roughness: 0.32, metalness: 0.06,
        emissive: '#3BE078', emissiveIntensity: nightMode ? 0.80 : 0.10,
        dayEmissive: '#3BE078', dayEmissiveIntensity: 0.10,
        nightEmissive: '#3BE078', nightEmissiveIntensity: 0.80
    });
    const matGlass = makeMat('mat_console_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.28, side: THREE.FrontSide, depthWrite: false
    });
    const matTowel = makeMat('mat_gym_towel', 'cloth_accent', {
        color: pal.towel, roughness: 0.86, metalness: 0.01, microKind: 'cloth_fold'
    });
    const matBottle = makeMat('mat_gym_bottle', 'glass_clear', {
        color: pal.bottle, roughness: 0.22, metalness: 0.06,
        transparent: true, opacity: 0.78, side: THREE.FrontSide, depthWrite: false
    });

    const matScreenDecal = makeCanvasDecal('mat_console_hud', (ctx, w, h) => {
        ctx.fillStyle = '#0D131C';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#1E2C3E';
        ctx.lineWidth = 4;
        ctx.strokeRect(10, 10, w - 20, h - 20);

        ctx.fillStyle = '#142030';
        ctx.fillRect(24, 24, 196, 118);
        ctx.fillRect(236, 24, 252, 118);
        ctx.fillRect(24, 156, 464, 76);

        ctx.fillStyle = '#7E96B0';
        ctx.font = 'bold 18px sans-serif';
        ctx.fillText('SPEED KM/H', 36, 50, 172);
        ctx.fillStyle = '#00E5FF';
        ctx.font = 'bold 54px sans-serif';
        ctx.fillText('10.5', 36, 116, 172);

        ctx.fillStyle = '#7E96B0';
        ctx.font = 'bold 18px sans-serif';
        ctx.fillText('INCLINE', 252, 50, 104);
        ctx.fillText('PULSE', 376, 50, 100);
        ctx.fillStyle = '#7AE54A';
        ctx.font = 'bold 40px sans-serif';
        ctx.fillText('4.0%', 252, 108, 106);
        ctx.fillStyle = '#FF5268';
        ctx.fillText('142', 376, 108, 96);

        ctx.strokeStyle = '#00E5FF';
        ctx.lineWidth = 4;
        ctx.beginPath();
        const pts = [36, 210, 90, 210, 112, 180, 134, 222, 156, 172, 178, 210, 240, 210, 266, 184, 290, 220, 314, 176, 338, 210, 474, 210];
        ctx.moveTo(pts[0], pts[1]);
        for (let i = 2; i < pts.length; i += 2) ctx.lineTo(pts[i], pts[i + 1]);
        ctx.stroke();

        ctx.fillStyle = '#D8E6F5';
        ctx.font = 'bold 18px sans-serif';
        ctx.fillText('TIME 24:15   DIST 4.28 KM   KCAL 318', 40, 182, 432);
    }, {
        width: 512, height: 256, roughness: 0.22, metalness: 0.04, transparent: false,
        emissive: '#FFFFFF', emissiveIntensity: nightMode ? 1.15 : 0.45,
        dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.45,
        nightEmissive: '#FFFFFF', nightEmissiveIntensity: 1.15
    });

    const matBeltStripe = makeCanvasDecal('mat_belt_stripe', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#E6EEF7';
        ctx.fillRect(w * 0.47, 16, w * 0.06, h - 32);
        ctx.fillStyle = '#7AE54A';
        for (let y = 40; y < h - 40; y += 64) {
            ctx.beginPath();
            ctx.moveTo(w * 0.50, y);
            ctx.lineTo(w * 0.34, y + 26);
            ctx.lineTo(w * 0.41, y + 26);
            ctx.lineTo(w * 0.50, y + 12);
            ctx.lineTo(w * 0.59, y + 26);
            ctx.lineTo(w * 0.66, y + 26);
            ctx.closePath();
            ctx.fill();
        }
    }, { width: 256, height: 512, roughness: 0.82, metalness: 0.02, alphaTest: 0.35 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.carbon_lime;
        const aHex = rHex(applied.accentColor, p.accent);
        if (matByName.mat_treadmill_frame) matByName.mat_treadmill_frame.color.set(p.frame);
        if (matByName.mat_treadmill_shroud) matByName.mat_treadmill_shroud.color.set(p.shroud);
        if (matByName.mat_treadmill_metal) matByName.mat_treadmill_metal.color.set(p.trim);
        if (matByName.mat_gym_towel) matByName.mat_gym_towel.color.set(p.towel);
        if (matByName.mat_gym_bottle) matByName.mat_gym_bottle.color.set(p.bottle);
        if (matByName.mat_treadmill_accent) {
            matByName.mat_treadmill_accent.color.set(aHex);
            setDayEmissive(matByName.mat_treadmill_accent, aHex, 0.22);
            setNightEmissive(matByName.mat_treadmill_accent, aHex, 1.45);
        }
        if (matByName.mat_console_hud) {
            setDayEmissive(matByName.mat_console_hud, '#FFFFFF', 0.45);
            setNightEmissive(matByName.mat_console_hud, '#FFFFFF', 1.15);
        }
        if (matByName.mat_treadmill_stop) {
            setDayEmissive(matByName.mat_treadmill_stop, '#FF3B4E', 0.12);
            setNightEmissive(matByName.mat_treadmill_stop, '#FF3B4E', 0.85);
        }
        if (matByName.mat_treadmill_start) {
            setDayEmissive(matByName.mat_treadmill_start, '#3BE078', 0.10);
            setNightEmissive(matByName.mat_treadmill_start, '#3BE078', 0.80);
        }
    });

    // ---- 1. Base Frame, Stabilizer Feet & Transport Wheels ----
    const baseRailLen = L.baseRearZ - L.baseFrontZ;
    const baseRailCenterZ = (L.baseFrontZ + L.baseRearZ) * 0.5;
    const baseRailY = 0.036 * S + L.baseRailH * 0.5;

    const footGeo = makeLatheProfile([
        [0, 0], [L.rFoot, 0], [L.rFoot * 0.94, 0.022 * S], [L.rFoot * 0.72, 0.044 * S], [0, 0.044 * S]
    ], 12);
    const wheelGeo = makeLatheProfile([
        [0, -0.014 * S], [L.rWheel, -0.014 * S], [L.rWheel, 0.014 * S], [0, 0.014 * S]
    ], 12);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const rx = sgn * L.frameHalfW;
        const rail = markNamedPart(makeMesh(
            `base_rail_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(L.baseRailW, L.baseRailH, baseRailLen, 0.014 * S, 2, smooth)),
            matFrame
        ));
        rail.position.set(rx, baseRailY, baseRailCenterZ);
        animGroup.add(rail);

        for (const [fz, fTag] of [[L.baseFrontZ + 0.08 * S, 'f'], [L.baseRearZ - 0.08 * S, 'b']]) {
            const foot = makeMesh(`stabilizer_foot_${tag}_${fTag}`, footGeo, matGrip);
            foot.position.set(rx, 0, fz);
            animGroup.add(foot);
        }

        const wheel = makeMesh(`transport_wheel_${tag}`, wheelGeo, matGrip);
        wheel.rotation.z = Math.PI * 0.5;
        wheel.position.set(rx - sgn * 0.042 * S, L.rWheel + 0.008 * S, L.baseFrontZ + 0.03 * S);
        animGroup.add(wheel);
    }
    footGeo.dispose();
    wheelGeo.dispose();

    const baseCrossFront = makeMesh('base_cross_front', makeRoundedBox(L.frameHalfW * 2 - 0.04 * S, 0.062 * S, 0.075 * S, 0.010 * S, 2, smooth), matFrame);
    baseCrossFront.position.set(0, baseRailY, L.baseFrontZ + 0.09 * S);
    const baseCrossMid = makeMesh('base_cross_mid', makeRoundedBox(L.frameHalfW * 2 - 0.04 * S, 0.054 * S, 0.065 * S, 0.010 * S, 2, smooth), matFrame);
    baseCrossMid.position.set(0, baseRailY, L.deckHingeZ + 0.16 * S);
    animGroup.add(baseCrossFront, baseCrossMid);

    // ---- 2. Motor Hood, Rear Cooling Grille & Gussets ----
    const motorHood = markNamedPart(makeMesh(
        'motor_hood_main',
        bakeConvexEdgeHighlight(makeRoundedBox(L.motorW, L.motorH, L.motorDepth, 0.032 * S, 2, 2.35, 0.92)),
        matShroud
    ));
    motorHood.position.set(0, 0.055 * S + L.motorH * 0.5, L.motorCenterZ);
    animGroup.add(motorHood);

    const motorTopVent = makeMesh(
        'motor_hood_vent',
        makeRecessedPanel(L.motorW * 0.62, 0.022 * S, L.motorDepth * 0.44, 0.022 * S, 0.012 * S, 0.005 * S, { upAxis: '+y' }),
        matFrame
    );
    motorTopVent.position.set(0, 0.055 * S + L.motorH + 0.004 * S, L.motorCenterZ - 0.02 * S);

    const motorStripe = makeMesh(
        'motor_hood_stripe',
        makeRoundedBox(L.motorW * 0.72, 0.014 * S, 0.024 * S, 0.005 * S, 1, 2.6),
        matAccent
    );
    motorStripe.position.set(0, 0.055 * S + L.motorH + 0.002 * S, L.motorCenterZ + L.motorDepth * 0.34);

    const motorRearGrille = markNamedPart(makeMesh(
        'motor_rear_grille',
        makeRecessedPanel(L.motorW * 0.52, L.motorH * 0.48, 0.024 * S, 0.018 * S, 0.014 * S, 0.005 * S),
        matFrame
    ));
    motorRearGrille.rotation.y = Math.PI;
    motorRearGrille.position.set(-0.06 * S, 0.055 * S + L.motorH * 0.46, L.motorCenterZ - L.motorDepth * 0.5 - 0.004 * S);

    const powerInlet = makeMesh('power_inlet_box', makeRoundedBox(0.088 * S, 0.062 * S, 0.026 * S, 0.006 * S, 1, 2.5), matFrame);
    powerInlet.position.set(0.22 * S, 0.055 * S + L.motorH * 0.44, L.motorCenterZ - L.motorDepth * 0.5 - 0.006 * S);
    const powerSwitch = makeMesh('power_switch_red', makeRoundedBox(0.026 * S, 0.032 * S, 0.016 * S, 0.004 * S, 1, 2.6), matStopRed);
    powerSwitch.position.set(0.22 * S, 0.055 * S + L.motorH * 0.44, L.motorCenterZ - L.motorDepth * 0.5 - 0.020 * S);
    animGroup.add(motorTopVent, motorStripe, motorRearGrille, powerInlet, powerSwitch);

    const gussetGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.08 * S, 0], [0.10 * S, 0], [0.04 * S, 0.24 * S], [-0.07 * S, 0.26 * S]
    ], 0.046 * S, 0.008 * S, { axis: 'x' }));
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const gusset = makeMesh(`mast_gusset_${tag}`, gussetGeo, matFrame);
        gusset.position.set(sgn * L.frameHalfW, 0.085 * S, L.mastBaseZ);
        animGroup.add(gusset);
    }
    gussetGeo.dispose();

    // ---- 3. Articulated Folding Running Deck (deck_pivot) ----
    const foldAng = foldAmount * (L.maxFoldDeg * Math.PI / 180);
    const deckPivot = markNamedPart(mountPivotAtLocal('deck_pivot', animGroup, [0, L.deckPivotY, L.deckHingeZ], {
        role: 'deck_fold', kind: 'rigid_pivot', axes: ['x'],
        limitsDeg: { x: [-L.maxFoldDeg, 0] }, defaultOpenRatio: foldAmount
    }));
    const deckOff = makeOffsetGroup(deckPivot, 'deck_fold_offset', { rot: [-foldAng, 0, 0] });

    const deckChassis = markNamedPart(makeMesh(
        'deck_chassis',
        bakeConvexEdgeHighlight(makeRoundedBox(L.deckW, L.deckThick, L.deckRunL, 0.016 * S, 2, smooth)),
        matFrame
    ));
    deckChassis.position.set(0, 0, L.deckRunL * 0.5);
    deckOff.add(deckChassis);

    const runningBelt = markNamedPart(makeMesh(
        'running_belt',
        makeRoundedBox(L.beltW, 0.018 * S, L.deckRunL - 0.05 * S, 0.006 * S, 1, 2.6),
        matBelt
    ));
    runningBelt.position.set(0, L.deckThick * 0.5 + 0.007 * S, L.deckRunL * 0.5);
    deckOff.add(runningBelt);

    mountSurfaceDecal('running_belt_decal', runningBelt, matBeltStripe, [L.beltW * 0.72, (L.deckRunL - 0.14 * S) * 0.88], {
        face: '+y', surfaceOffset: 0.0045, parent: deckOff
    });

    const sideRailW = (L.deckW - L.beltW) * 0.5 - 0.012 * S;
    const endCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, L.deckThick + 0.014 * S, 0.095 * S, 0.016 * S, 2, 2.4));
    const bumperGeo = makeLatheProfile([
        [0, 0], [0.032 * S, 0], [0.030 * S, 0.096 * S], [0, 0.096 * S]
    ], 10);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const sx = sgn * (L.beltW * 0.5 + sideRailW * 0.5 + 0.008 * S);

        const footRail = makeMesh(`footrail_${tag}`, makeRoundedBox(sideRailW, 0.022 * S, L.deckRunL - 0.06 * S, 0.007 * S, 1, 2.5), matGrip);
        footRail.position.set(sx, L.deckThick * 0.5 + 0.009 * S, L.deckRunL * 0.5);

        const ledStrip = makeMesh(`deck_led_${tag}`, makeRoundedBox(0.014 * S, 0.014 * S, L.deckRunL * 0.76, 0.004 * S, 1, 2.6), matAccent);
        ledStrip.position.set(sgn * (L.deckW * 0.5 + 0.004 * S), 0.002 * S, L.deckRunL * 0.48);

        const endCap = makeMesh(`rear_endcap_${tag}`, endCapGeo, matShroud);
        endCap.position.set(sgn * (L.deckW * 0.5 - 0.040 * S), 0.004 * S, L.deckRunL + 0.022 * S);

        const bumper = makeMesh(`deck_bumper_${tag}`, bumperGeo, matGrip);
        bumper.position.set(sgn * (L.deckW * 0.36), -L.deckPivotY, L.deckRunL - 0.09 * S);

        deckOff.add(footRail, ledStrip, endCap, bumper);
    }
    endCapGeo.dispose();
    bumperGeo.dispose();

    const rollerGeo = makeLatheProfile([
        [0, -L.beltW * 0.5], [L.rRoller, -L.beltW * 0.5], [L.rRoller, L.beltW * 0.5], [0, L.beltW * 0.5]
    ], 14);
    const rearRoller = markNamedPart(makeMesh('rear_roller_drum', rollerGeo, matMetal));
    rearRoller.rotation.z = Math.PI * 0.5;
    rearRoller.position.set(0, 0.006 * S, L.deckRunL + 0.012 * S);
    deckOff.add(rearRoller);
    rollerGeo.dispose();

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const px = sgn * (L.deckW * 0.32);
        buildTelescopingPiston(
            `deck_strut_${tag}`,
            animGroup, [px, baseRailY + 0.015 * S, L.deckHingeZ + 0.16 * S],
            deckOff, [px, -L.deckThick * 0.42, L.deckRunL * 0.40],
            [0.017 * S, 0.010 * S],
            { cylinder: matFrame, rod: matMetal },
            { embed: 0.014 * S, maxStrokeRatio: 1.95 }
        );
    }

    // ---- 4. Upright Masts, Handrails & Pulse Bar ----
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const mx = sgn * L.frameHalfW;

        const mastGeo = makeTaperedTube([
            [mx, 0.10 * S, L.mastBaseZ],
            [mx, 0.58 * S, L.mastBaseZ - 0.045 * S],
            [mx, L.consoleY - 0.04 * S, L.consoleZ]
        ], [0.040 * S, 0.036 * S, 0.032 * S], 14, 10, { profile: 'rect', aspect: 1.35, normalHint: [0, 0, 1] });
        const mast = markNamedPart(makeMesh(`upright_mast_${tag}`, mastGeo, matFrame));
        animGroup.add(mast);

        const railGeo = makeTaperedTube([
            [mx, L.handrailY, L.mastBaseZ - 0.065 * S],
            [mx, L.handrailY + 0.02 * S, L.mastBaseZ + 0.14 * S],
            [mx, L.handrailY - 0.02 * S, L.handrailEndZ],
            [mx, L.handrailY - 0.12 * S, L.handrailEndZ - 0.05 * S]
        ], [0.022 * S, 0.022 * S, 0.021 * S, 0.018 * S], 16, 10);
        const handrail = markNamedPart(makeMesh(`handrail_${tag}`, railGeo, matMetal));
        animGroup.add(handrail);

        const gripGeo = makeTaperedTube([
            [mx, L.handrailY + 0.014 * S, L.mastBaseZ + 0.18 * S],
            [mx, L.handrailY - 0.014 * S, L.handrailEndZ - 0.05 * S]
        ], [L.rGrip, L.rGrip], 8, 10);
        const grip = makeMesh(`handrail_grip_${tag}`, gripGeo, matGrip);
        animGroup.add(grip);

        const paddle = makeMesh(`thumb_paddle_${tag}`, makeRoundedBox(0.030 * S, 0.034 * S, 0.042 * S, 0.006 * S, 1, 2.5), matAccent);
        paddle.position.set(mx - sgn * 0.022 * S, L.handrailY + 0.015 * S, L.mastBaseZ + 0.24 * S);
        animGroup.add(paddle);
    }

    makeStrutBetween('mast_rear_crossbar', [-L.frameHalfW, 0.62 * S, L.mastBaseZ - 0.055 * S], [L.frameHalfW, 0.62 * S, L.mastBaseZ - 0.055 * S], 0.018 * S, matMetal, { parent: animGroup, embed: 0.02 * S });
    makeStrutBetween('pulse_grab_bar', [-L.frameHalfW, L.consoleY - 0.20 * S, L.consoleZ + 0.06 * S], [L.frameHalfW, L.consoleY - 0.20 * S, L.consoleZ + 0.06 * S], 0.018 * S, matGrip, { parent: animGroup, embed: 0.02 * S });

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const ekg = makeMesh(`ekg_plate_${tag}`, makeRoundedBox(0.11 * S, 0.040 * S, 0.042 * S, 0.008 * S, 1, 2.5), matMetal);
        ekg.position.set(sgn * 0.16 * S, L.consoleY - 0.20 * S, L.consoleZ + 0.062 * S);
        animGroup.add(ekg);
    }

    // ---- 5. Articulated Console Head (console_pivot) & 512px HUD ----
    const consolePivot = markNamedPart(mountPivotAtLocal('console_pivot', animGroup, [0, L.consoleY, L.consoleZ], {
        role: 'console_tilt', kind: 'rigid_pivot', axes: ['x'],
        limitsDeg: { x: [-15, 18] }, defaultOpenRatio: 0.0
    }));
    const consoleOff = makeOffsetGroup(consolePivot, 'console_tilt_offset', { rot: [-0.38, 0, 0] });

    const consoleHousing = markNamedPart(makeMesh(
        'console_housing',
        bakeConvexEdgeHighlight(makeRecessedPanel(L.consoleW, L.consoleH, L.consoleD, 0.045 * S, 0.028 * S, 0.014 * S)),
        matShroud
    ));
    consoleHousing.position.set(0, 0.04 * S, 0);
    consoleOff.add(consoleHousing);

    const screenW = L.consoleW - 0.16 * S;
    const screenH = L.consoleH - 0.13 * S;
    const screenPlate = makeMesh('console_screen_plate', makeRoundedBox(screenW, screenH, 0.012 * S, 0.004 * S, 1, 2.6), matFrame);
    screenPlate.position.set(0, 0.062 * S, L.consoleD * 0.5 - 0.022 * S);
    consoleOff.add(screenPlate);

    mountSurfaceDecal('console_hud_decal', screenPlate, matScreenDecal, [screenW * 0.96, screenH * 0.94], {
        face: '+z', surfaceOffset: 0.0045, parent: consoleOff
    });

    const consoleGlass = makeMesh('console_glass', makeRoundedBox(screenW + 0.01 * S, screenH + 0.01 * S, 0.006 * S, 0.003 * S, 1, 2.6), matGlass, false);
    consoleGlass.position.set(0, 0.062 * S, L.consoleD * 0.5 - 0.008 * S);
    consoleOff.add(consoleGlass);

    const btnStart = makeMesh('btn_start_green', makeRoundedBox(0.086 * S, 0.036 * S, 0.020 * S, 0.006 * S, 1, 2.6), matStartGreen);
    btnStart.position.set(-0.18 * S, -0.092 * S, L.consoleD * 0.5 - 0.002 * S);
    const btnStop = makeMesh('btn_stop_red', makeRoundedBox(0.086 * S, 0.036 * S, 0.020 * S, 0.006 * S, 1, 2.6), matStopRed);
    btnStop.position.set(0.18 * S, -0.092 * S, L.consoleD * 0.5 - 0.002 * S);
    const safetyKey = markNamedPart(makeMesh('safety_key_mag', makeRoundedBox(0.056 * S, 0.038 * S, 0.024 * S, 0.008 * S, 1, 2.5), matStopRed));
    safetyKey.position.set(0, -0.092 * S, L.consoleD * 0.5 + 0.002 * S);

    const consoleRearCover = makeMesh(
        'console_rear_cover',
        makeRecessedPanel(L.consoleW * 0.72, L.consoleH * 0.64, 0.024 * S, 0.020 * S, 0.012 * S, 0.006 * S),
        matFrame
    );
    consoleRearCover.rotation.y = Math.PI;
    consoleRearCover.position.set(0, 0.04 * S, -L.consoleD * 0.5 - 0.006 * S);

    consoleOff.add(btnStart, btnStop, safetyKey, consoleRearCover);

    // ---- 6. Toggleable Structure Pack (Water Bottle, Towel Bar & Media Ledge) ----
    if (hasAccessoryPack) {
        const cageX = L.frameHalfW + 0.052 * S;
        const cageY = 0.86 * S;
        const cageZ = L.mastBaseZ - 0.055 * S;

        const bottleCage = markNamedPart(makeMesh(
            'bottle_cage_l',
            makeRecessedPanel(0.096 * S, 0.13 * S, 0.096 * S, 0.012 * S, 0.105 * S, 0.006 * S, { upAxis: '+y' }),
            matFrame
        ));
        bottleCage.position.set(cageX, cageY, cageZ);
        makeStrutBetween('bottle_cage_bracket', [L.frameHalfW, cageY, cageZ], [cageX - 0.035 * S, cageY, cageZ], 0.012 * S, matMetal, { parent: animGroup, embed: 0.012 * S });

        const bottleGeo = makeLatheProfile([
            [0, 0], [L.rBottle, 0], [L.rBottle, 0.145 * S], [L.rBottle * 0.76, 0.175 * S], [L.rBottle * 0.58, 0.195 * S], [0, 0.195 * S]
        ], 14);
        const capGeo = makeLatheProfile([
            [0, 0], [L.rBottle * 0.62, 0], [L.rBottle * 0.58, 0.028 * S], [0.014 * S, 0.046 * S], [0, 0.046 * S]
        ], 12);
        const waterBottle = markNamedPart(makeMesh('water_bottle', bottleGeo, matBottle, false));
        waterBottle.position.set(cageX, cageY - 0.042 * S, cageZ);
        const waterCap = makeMesh('water_bottle_cap', capGeo, matFrame);
        waterCap.position.set(cageX, cageY + 0.150 * S, cageZ);
        animGroup.add(bottleCage, waterBottle, waterCap);
        bottleGeo.dispose();
        capGeo.dispose();

        const towelX = -L.frameHalfW - 0.046 * S;
        makeStrutBetween('towel_bar_arm_f', [-L.frameHalfW, 0.76 * S, L.mastBaseZ - 0.05 * S], [towelX, 0.76 * S, L.mastBaseZ - 0.05 * S], 0.010 * S, matMetal, { parent: animGroup, embed: 0.012 * S });
        makeStrutBetween('towel_bar_arm_b', [-L.frameHalfW, 0.76 * S, L.mastBaseZ + 0.18 * S], [towelX, 0.76 * S, L.mastBaseZ + 0.18 * S], 0.010 * S, matMetal, { parent: animGroup, embed: 0.012 * S });
        makeStrutBetween('towel_bar_rail', [towelX, 0.76 * S, L.mastBaseZ - 0.06 * S], [towelX, 0.76 * S, L.mastBaseZ + 0.19 * S], 0.011 * S, matMetal, { parent: animGroup, embed: 0.010 * S });

        const gymTowel = markNamedPart(makeMesh('gym_towel', makeRoundedBox(0.046 * S, 0.24 * S, 0.17 * S, 0.016 * S, 2, 2.2), matTowel));
        gymTowel.position.set(towelX - 0.004 * S, 0.66 * S, L.mastBaseZ + 0.065 * S);
        gymTowel.rotation.z = 0.05;
        animGroup.add(gymTowel);

        const mediaLedge = makeMesh('media_ledge', makeRoundedBox(0.24 * S, 0.022 * S, 0.052 * S, 0.006 * S, 1, 2.5), matFrame);
        mediaLedge.position.set(0, L.consoleH * 0.5 + 0.044 * S, 0.018 * S);
        const dockedTablet = markNamedPart(makeMesh('docked_tablet', makeRoundedBox(0.20 * S, 0.135 * S, 0.014 * S, 0.006 * S, 2, 2.6), matFrame));
        dockedTablet.position.set(0, L.consoleH * 0.5 + 0.116 * S, 0.014 * S);
        const tabletScreen = makeMesh('docked_tablet_screen', makeRoundedBox(0.182 * S, 0.118 * S, 0.004 * S, 0.002 * S, 1, 2.6), matAccent, false);
        tabletScreen.position.set(0, L.consoleH * 0.5 + 0.116 * S, 0.022 * S);
        consoleOff.add(mediaLedge, dockedTablet, tabletScreen);
    }

    // ---- 7. Standard Sockets & Colliders ----
    addSocket('tabletop_center', consoleOff, [0, L.consoleH * 0.5 + 0.05 * S, 0.015 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('cup_slot', animGroup, [L.frameHalfW + 0.052 * S, 0.86 * S, L.mastBaseZ - 0.055 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('top_stack', deckOff, [0, L.deckThick * 0.5 + 0.02 * S, L.deckRunL * 0.5], [0, 0, 0], { accepts: ['prop_small', 'pickup', 'vfx_status'] });

    addAutoCollider([motorHood, deckChassis], { name: 'col_treadmill_deck', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider(consoleHousing, { name: 'col_treadmill_console', type: 'box', parentNode: consoleOff, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}