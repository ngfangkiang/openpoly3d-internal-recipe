// Asset: arc_welder_machine | Pack: factory_pack | OpenPoly3D V1.0 Recipe
// Blueprint: Wheeled industrial arc welder cart with spinning rear cooling turbine,
// optional side wire-feed spool & rear shielding gas cylinder with pressure gauge.

export const meta = {
    id: 'arc_welder_machine',
    name: 'Industrial Arc Welder Machine',
    pack: 'factory_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.95, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'pipe_ports', 'workshop_tool_dock'],
    sceneTags: ['welder', 'arc_welder', 'factory', 'machinery', 'workshop', 'industrial'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'workshop_blue', options: ['workshop_blue', 'hazard_amber', 'crimson_forge'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        coolingBlades: { type: 'number', group: 'proportion', default: 6, min: 4, max: 8, step: 2 },
        hasGasCylinder: { type: 'boolean', group: 'structure', default: true },
        hasCableReel: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Workshop Pro Welder',
            values: { colorway: 'workshop_blue', accentColor: '', coolingBlades: 6, hasGasCylinder: true, hasCableReel: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Portable Unit',
            values: { colorway: 'hazard_amber', accentColor: '', coolingBlades: 4, hasGasCylinder: false, hasCableReel: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Heavy Shipyard Rig',
            values: { colorway: 'crimson_forge', accentColor: '', coolingBlades: 8, hasGasCylinder: true, hasCableReel: true, nightMode: false, scale: 1.18 }
        },
        night_or_state: {
            label: 'Night Shift Active Arc',
            values: { colorway: 'workshop_blue', accentColor: '#00E5FF', coolingBlades: 6, hasGasCylinder: true, hasCableReel: true, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Stick Welder Spool Rig',
            values: { colorway: 'hazard_amber', accentColor: '#FF9E2C', coolingBlades: 8, hasGasCylinder: false, hasCableReel: true, nightMode: false, scale: 0.95 }
        }
    },
    relatedAssets: ['industrial_hydraulic_press', 'overhead_gantry_crane', 'plasma_cutting_table', 'heavy_air_compressor'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeGroup, mountPivotAtLocal, makeStrutBetween,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeBeveledExtrude, makeTaperedTube,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['workshop_blue', 'hazard_amber', 'crimson_forge'], 'workshop_blue');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const coolingBlades = clampInt(options.coolingBlades, 4, 8, 6);
    const hasGasCylinder = options.hasGasCylinder !== undefined ? Boolean(options.hasGasCylinder) : true;
    const hasCableReel = options.hasCableReel !== undefined ? Boolean(options.hasCableReel) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, coolingBlades, hasGasCylinder, hasCableReel, nightMode, scale: S });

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
        workshop_blue: { body: '#2B62A8', frame: '#323842', brass: '#D4A24C', cyl: '#2F7D5B', glow: '#00E5FF', copper: '#C97542' },
        hazard_amber: { body: '#D98A2B', frame: '#2E333B', brass: '#D4A24C', cyl: '#3A5F8A', glow: '#FF9E2C', copper: '#C97542' },
        crimson_forge: { body: '#B53844', frame: '#2B3038', brass: '#D8AD58', cyl: '#465466', glow: '#FF3B6B', copper: '#C97542' }
    };
    const pal = PALETTES[colorway] || PALETTES.workshop_blue;
    const glowHex = resolveHex(accentColor, pal.glow);

    const deckY = 0.21 * S;
    const deckH = 0.065 * S;
    const deckTopY = deckY + deckH * 0.5;
    const cabH = 0.68 * S;
    const cabBotY = deckTopY - 0.015 * S;
    const cabZ = 0.10 * S;
    const cabD = 0.66 * S;

    const L = strictLayout({
        S,
        rWheelRear: 0.16 * S,
        rWheelFront: 0.095 * S,
        cartW: 0.70 * S,
        cartD: 1.12 * S,
        deckY,
        deckH,
        deckTopY,
        cabW: 0.56 * S,
        cabH,
        cabD,
        cabZ,
        cabBotY,
        cabMidY: cabBotY + cabH * 0.5,
        cabTopY: cabBotY + cabH,
        cabFrontZ: cabZ + cabD * 0.5,
        cabRearZ: cabZ - cabD * 0.5,
        rFan: 0.165 * S,
        rSpool: 0.165 * S,
        rCyl: 0.095 * S,
        cylH: 0.74 * S,
        rGauge: 0.046 * S,
        smooth: roleProfile.smoothness || 2.45
    });

    const matBody = makeMat('mat_welder_body', 'primary_surface', {
        color: pal.body, roughness: 0.36, metalness: 0.42, hdrMetalness: 0.72, microKind: 'panel_lines'
    });
    const matFrame = makeMat('mat_welder_frame', 'secondary_trim', {
        color: pal.frame, roughness: 0.52, metalness: 0.38, hdrMetalness: 0.68, microKind: 'metal'
    });
    const matBrass = makeMat('mat_welder_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
    });
    const matSteel = makeMat('mat_welder_steel', 'metal_hardware', {
        color: '#B8C4D0', roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matFanBlade = makeMat('mat_welder_fan', 'metal_hardware', {
        color: '#C6D1DC', roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, aoAxis: 'radial_z'
    });
    const matSpool = makeMat('mat_welder_spool', 'metal_hardware', {
        color: pal.copper, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88, aoAxis: 'radial_x'
    });
    const matRubber = makeMat('mat_welder_rubber', 'secondary_trim', {
        color: '#23272E', roughness: 0.88, metalness: 0.02, microKind: 'rubber'
    });
    const matWheelRubber = makeMat('mat_welder_wheel', 'secondary_trim', {
        color: '#23272E', roughness: 0.88, metalness: 0.02, microKind: 'rubber', aoAxis: 'radial_x'
    });
    const matCyl = makeMat('mat_welder_cyl', 'cloth_accent', {
        color: pal.cyl, roughness: 0.30, metalness: 0.34, hdrMetalness: 0.60
    });
    const matGlow = makeMat('mat_welder_beacon', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.60 : 0.30,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.30,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.60,
        nightUseAccent: true
    });
    const matLedGreen = makeMat('mat_welder_led_green', 'emissive_core', {
        color: '#3FB950', roughness: 0.14, metalness: 0.06,
        emissive: '#3FB950', emissiveIntensity: nightMode ? 1.35 : 0.35,
        dayEmissive: '#3FB950', dayEmissiveIntensity: 0.35,
        nightEmissive: '#3FB950', nightEmissiveIntensity: 1.35
    });
    const matLedAmber = makeMat('mat_welder_led_amber', 'emissive_core', {
        color: '#FF9E2C', roughness: 0.14, metalness: 0.06,
        emissive: '#FF9E2C', emissiveIntensity: nightMode ? 1.35 : 0.28,
        dayEmissive: '#FF9E2C', dayEmissiveIntensity: 0.28,
        nightEmissive: '#FF9E2C', nightEmissiveIntensity: 1.35
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.workshop_blue;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_welder_body) matByName.mat_welder_body.color.set(p.body);
        if (matByName.mat_welder_frame) matByName.mat_welder_frame.color.set(p.frame);
        if (matByName.mat_welder_brass) matByName.mat_welder_brass.color.set(p.brass);
        if (matByName.mat_welder_cyl) matByName.mat_welder_cyl.color.set(p.cyl);
        if (matByName.mat_welder_beacon) {
            matByName.mat_welder_beacon.color.set(g);
            setDayEmissive(matByName.mat_welder_beacon, g, 0.30);
            setNightEmissive(matByName.mat_welder_beacon, g, 1.60);
        }
    });

    // ---- 1. Wheeled Cart Chassis & Running Gear ----
    const cartDeck = markNamedPart(makeMesh(
        'welder_cart_deck',
        bakeConvexEdgeHighlight(makeRoundedBox(L.cartW, L.deckH, L.cartD, 0.018 * S, 2, L.smooth)),
        matFrame
    ));
    cartDeck.position.set(0, L.deckY, 0);
    animGroup.add(cartDeck);

    const frontBumper = makeMesh(
        'welder_front_bumper',
        makeRoundedBox(L.cartW * 0.86, 0.048 * S, 0.055 * S, 0.014 * S, 2, L.smooth),
        matRubber
    );
    frontBumper.position.set(0, L.deckY, L.cartD * 0.5 + 0.015 * S);
    animGroup.add(frontBumper);

    const rearAxle = makeStrutBetween(
        'welder_rear_axle',
        [-(L.cartW * 0.5 + 0.065 * S), L.rWheelRear, -0.34 * S],
        [L.cartW * 0.5 + 0.065 * S, L.rWheelRear, -0.34 * S],
        0.022 * S,
        matSteel,
        { embed: 0.01 * S, radialSeg: 10, parent: animGroup }
    );
    void rearAxle;

    const rearWheelGeo = makeLatheProfile([
        [0, -0.042 * S], [L.rWheelRear * 0.82, -0.042 * S], [L.rWheelRear, -0.030 * S],
        [L.rWheelRear, 0.030 * S], [L.rWheelRear * 0.82, 0.042 * S], [0, 0.042 * S]
    ], 18);
    rearWheelGeo.rotateZ(-Math.PI * 0.5);
    const rearHubGeo = makeLatheProfile([
        [0, -0.048 * S], [L.rWheelRear * 0.50, -0.048 * S], [L.rWheelRear * 0.54, -0.036 * S],
        [L.rWheelRear * 0.54, 0.036 * S], [L.rWheelRear * 0.50, 0.048 * S], [0, 0.048 * S]
    ], 14);
    rearHubGeo.rotateZ(-Math.PI * 0.5);

    const bracketRearH = (L.deckY - L.rWheelRear) + 0.024 * S;
    const bracketRearGeo = makeRoundedBox(0.05 * S, bracketRearH, 0.09 * S, 0.010 * S, 1, 2.5);
    for (const sgn of [-1, 1]) {
        const sideTag = sgn > 0 ? 'l' : 'r';
        const wx = sgn * (L.cartW * 0.5 + 0.055 * S);
        const wheel = makeMesh(`welder_rear_wheel_${sideTag}`, rearWheelGeo, matWheelRubber);
        wheel.position.set(wx, L.rWheelRear, -0.34 * S);
        const hub = makeMesh(`welder_rear_hub_${sideTag}`, rearHubGeo, matSteel);
        hub.position.set(wx, L.rWheelRear, -0.34 * S);
        const brk = makeMesh(`welder_rear_bracket_${sideTag}`, bracketRearGeo, matFrame);
        brk.position.set(sgn * (L.cartW * 0.36), (L.rWheelRear + L.deckY) * 0.5, -0.34 * S);
        animGroup.add(wheel, hub, brk);
    }
    rearWheelGeo.dispose();
    rearHubGeo.dispose();
    bracketRearGeo.dispose();

    const frontWheelGeo = makeLatheProfile([
        [0, -0.028 * S], [L.rWheelFront * 0.80, -0.028 * S], [L.rWheelFront, -0.018 * S],
        [L.rWheelFront, 0.018 * S], [L.rWheelFront * 0.80, 0.028 * S], [0, 0.028 * S]
    ], 14);
    frontWheelGeo.rotateZ(-Math.PI * 0.5);
    const casterForkH = (L.deckY - L.rWheelFront) + 0.024 * S;
    const casterForkGeo = makeRoundedBox(0.078 * S, casterForkH, 0.072 * S, 0.010 * S, 1, 2.5);
    for (const sgn of [-1, 1]) {
        const sideTag = sgn > 0 ? 'l' : 'r';
        const fx = sgn * (L.cartW * 0.33);
        const fWheel = makeMesh(`welder_front_wheel_${sideTag}`, frontWheelGeo, matWheelRubber);
        fWheel.position.set(fx, L.rWheelFront, 0.36 * S);
        const fork = makeMesh(`welder_front_fork_${sideTag}`, casterForkGeo, matSteel);
        fork.position.set(fx, (L.rWheelFront + L.deckY) * 0.5 + 0.01 * S, 0.36 * S);
        animGroup.add(fWheel, fork);
    }
    frontWheelGeo.dispose();
    casterForkGeo.dispose();

    // ---- 2. Main Welder Power Cabinet & Top Utility Hood ----
    const cabinet = markNamedPart(makeMesh(
        'welder_main_cabinet',
        bakeConvexEdgeHighlight(makeRoundedBox(L.cabW, L.cabH, L.cabD, 0.042 * S, 2, L.smooth)),
        matBody
    ));
    cabinet.position.set(0, L.cabMidY, L.cabZ);
    animGroup.add(cabinet);

    const topHood = markNamedPart(makeMesh(
        'welder_top_hood',
        bakeConvexEdgeHighlight(makeRoundedBox(L.cabW + 0.036 * S, 0.068 * S, L.cabD + 0.032 * S, 0.020 * S, 2, L.smooth)),
        matFrame
    ));
    topHood.position.set(0, L.cabTopY + 0.018 * S, L.cabZ);
    animGroup.add(topHood);

    const topTray = makeMesh(
        'welder_top_tool_tray',
        makeRecessedPanel(0.36 * S, 0.038 * S, 0.34 * S, 0.024 * S, 0.020 * S, 0.008 * S, { upAxis: '+y' }),
        matFrame
    );
    topTray.position.set(0.05 * S, L.cabTopY + 0.058 * S, L.cabZ + 0.06 * S);
    animGroup.add(topTray);

    const bumperGeo = makeRoundedBox(0.075 * S, 0.075 * S, 0.075 * S, 0.018 * S, 1, 2.5);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const cb = makeMesh(`welder_corner_bumper_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, bumperGeo, matRubber);
            cb.position.set(sx * (L.cabW * 0.5 + 0.004 * S), L.cabTopY + 0.016 * S, L.cabZ + sz * (L.cabD * 0.5 + 0.004 * S));
            animGroup.add(cb);
        }
    }
    bumperGeo.dispose();

    // Tubular steel push-handle rails rising from rear-top of cabinet
    for (const sgn of [-1, 1]) {
        const railGeo = makeTaperedTube([
            [sgn * 0.22 * S, L.cabTopY + 0.02 * S, L.cabRearZ + 0.08 * S],
            [sgn * 0.22 * S, L.cabTopY + 0.14 * S, L.cabRearZ - 0.04 * S],
            [sgn * 0.22 * S, L.cabTopY + 0.18 * S, L.cabRearZ - 0.16 * S]
        ], 0.018 * S, 10, 10);
        animGroup.add(makeMesh(`welder_handle_rail_${sgn > 0 ? 'l' : 'r'}`, railGeo, matSteel));
    }
    const handleGrip = makeStrutBetween(
        'welder_handle_grip',
        [-0.22 * S, L.cabTopY + 0.18 * S, L.cabRearZ - 0.16 * S],
        [0.22 * S, L.cabTopY + 0.18 * S, L.cabRearZ - 0.16 * S],
        0.024 * S,
        matRubber,
        { embed: 0.01 * S, radialSeg: 10, parent: animGroup }
    );
    void handleGrip;

    // ---- 3. Front Control Console (+Z Hero Face) ----
    const frontBezel = markNamedPart(makeMesh(
        'welder_front_bezel',
        makeRecessedPanel(0.46 * S, 0.44 * S, 0.056 * S, 0.028 * S, 0.024 * S, 0.008 * S, { upAxis: '+z' }),
        matFrame
    ));
    frontBezel.position.set(0, L.cabMidY + 0.06 * S, L.cabFrontZ + 0.022 * S);
    animGroup.add(frontBezel);

    const lcdHost = makeMesh(
        'welder_lcd_host',
        makeRoundedBox(0.34 * S, 0.145 * S, 0.018 * S, 0.006 * S, 1, 2.5),
        matFrame
    );
    lcdHost.position.set(0, L.cabMidY + 0.165 * S, L.cabFrontZ + 0.031 * S);
    animGroup.add(lcdHost);

    const matLcd = makeCanvasDecal('mat_welder_lcd', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#0D151E';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#1E3A52';
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(8, 8, w - 16, h - 16);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 92px monospace';
        ctx2d.textAlign = 'left';
        ctx2d.fillText('240A', 28, 118, 250);
        ctx2d.fillStyle = '#FF9E2C';
        ctx2d.font = 'bold 58px monospace';
        ctx2d.textAlign = 'right';
        ctx2d.fillText('28.4V', w - 28, 96, 180);
        ctx2d.fillStyle = '#3FB950';
        ctx2d.font = 'bold 34px sans-serif';
        ctx2d.textAlign = 'left';
        ctx2d.fillText('ARC READY', 30, 198, 220);
        for (let b = 0; b < 8; b++) {
            ctx2d.fillStyle = b < 6 ? glowHex : '#1E3A52';
            ctx2d.fillRect(268 + b * 26, 158, 18, 44);
        }
    }, {
        width: 512, height: 256, transparent: false, roughness: 0.14, metalness: 0.08,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });
    mountSurfaceDecal('welder_lcd_decal', lcdHost, matLcd, [0.315 * S, 0.125 * S], {
        face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    // Rotary amperage & voltage control knobs
    const mainDialGeo = makeLatheProfile([
        [0, 0], [0.056 * S, 0], [0.056 * S, 0.022 * S], [0.044 * S, 0.036 * S], [0, 0.036 * S]
    ], 14);
    mainDialGeo.rotateX(Math.PI * 0.5);
    const mainDial = makeMesh('welder_amp_dial', mainDialGeo, matRubber);
    mainDial.position.set(-0.11 * S, L.cabMidY - 0.025 * S, L.cabFrontZ + 0.024 * S);
    const dialPointer = makeMesh('welder_amp_pointer', makeRoundedBox(0.012 * S, 0.044 * S, 0.014 * S, 0.003 * S, 1, 2.5), matBrass);
    dialPointer.position.set(-0.11 * S, L.cabMidY - 0.012 * S, L.cabFrontZ + 0.058 * S);
    animGroup.add(mainDial, dialPointer);
    mainDialGeo.dispose();

    const smallKnobGeo = makeLatheProfile([
        [0, 0], [0.032 * S, 0], [0.032 * S, 0.018 * S], [0.025 * S, 0.028 * S], [0, 0.028 * S]
    ], 12);
    smallKnobGeo.rotateX(Math.PI * 0.5);
    for (const [idx, kx] of [0.04 * S, 0.14 * S].entries()) {
        const knob = makeMesh(`welder_sub_knob_${idx + 1}`, smallKnobGeo, matBrass);
        knob.position.set(kx, L.cabMidY - 0.035 * S, L.cabFrontZ + 0.024 * S);
        animGroup.add(knob);
    }
    smallKnobGeo.dispose();

    const ledGeo = new THREE.SphereGeometry(0.013 * S, 10, 8);
    const ledSpecs = [
        { name: 'welder_led_power', x: 0.02 * S, mat: matLedGreen },
        { name: 'welder_led_thermal', x: 0.08 * S, mat: matLedAmber },
        { name: 'welder_led_arc', x: 0.14 * S, mat: matGlow }
    ];
    for (const ls of ledSpecs) {
        const led = makeMesh(ls.name, ledGeo, ls.mat, false);
        led.position.set(ls.x, L.cabMidY + 0.045 * S, L.cabFrontZ + 0.030 * S);
        animGroup.add(led);
    }
    ledGeo.dispose();

    // Heavy-duty brass Dinse terminal sockets (+ and -) + rubber boots
    const dinseGeo = makeLatheProfile([
        [0, 0], [0.038 * S, 0], [0.038 * S, 0.022 * S], [0.026 * S, 0.034 * S], [0.022 * S, 0.068 * S], [0, 0.068 * S]
    ], 12);
    dinseGeo.rotateX(Math.PI * 0.5);
    for (const [idx, sx] of [-1, 1].entries()) {
        const dinse = makeMesh(`welder_dinse_terminal_${idx + 1}`, dinseGeo, matBrass);
        dinse.position.set(sx * 0.16 * S, L.cabBotY + 0.095 * S, L.cabFrontZ - 0.004 * S);
        animGroup.add(dinse);
    }
    dinseGeo.dispose();

    const matSpecPlate = makeCanvasDecal('mat_welder_spec_plate', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.fillStyle = '#1B2028';
        ctx2d.fillRect(6, 6, w - 12, h - 12);
        ctx2d.fillStyle = '#E5A924';
        for (let i = -2; i < 14; i++) {
            ctx2d.beginPath();
            ctx2d.moveTo(i * 44, h - 26);
            ctx2d.lineTo(i * 44 + 22, h - 26);
            ctx2d.lineTo(i * 44 + 8, h - 6);
            ctx2d.lineTo(i * 44 - 14, h - 6);
            ctx2d.closePath();
            ctx2d.fill();
        }
        ctx2d.fillStyle = '#F0F4F8';
        ctx2d.font = 'bold 42px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('ARC-250 PRO', w * 0.5, 58, w - 40);
        ctx2d.fillStyle = '#E5A924';
        ctx2d.font = 'bold 24px monospace';
        ctx2d.fillText('HIGH VOLTAGE', w * 0.5, 92, w - 40);
    }, { width: 512, height: 128, transparent: true, alphaTest: 0.35, roughness: 0.42, metalness: 0.25 });
    mountSurfaceDecal('welder_spec_plate_decal', cabinet, matSpecPlate, [0.22 * S, 0.068 * S], {
        face: '+z', offsetUV: [0, -0.245 * S], surfaceOffset: 0.005 * S, parent: animGroup
    });

    // ---- 4. Rear Cooling Turbine Fan (rotary_mechanism: rotor_pivot) ----
    const shroudGeo = makeLatheProfile([
        [L.rFan * 0.96, 0], [L.rFan * 1.14, 0], [L.rFan * 1.14, 0.065 * S], [L.rFan * 0.96, 0.065 * S], [L.rFan * 0.96, 0]
    ], 20);
    shroudGeo.rotateX(-Math.PI * 0.5);
    const fanShroud = markNamedPart(makeMesh('welder_fan_shroud', shroudGeo, matFrame));
    fanShroud.position.set(0, L.cabMidY, L.cabRearZ + 0.012 * S);
    animGroup.add(fanShroud);
    shroudGeo.dispose();

    const grilleRingGeo = new THREE.TorusGeometry(L.rFan * 0.62, 0.009 * S, 8, 18);
    const grilleRing = makeMesh('welder_fan_grille_ring', grilleRingGeo, matSteel);
    grilleRing.position.set(0, L.cabMidY, L.cabRearZ - 0.056 * S);
    animGroup.add(grilleRing);
    grilleRingGeo.dispose();

    for (let k = 0; k < 4; k++) {
        const ang = (k * Math.PI * 0.5) + Math.PI * 0.25;
        const gx = Math.cos(ang) * L.rFan * 1.05;
        const gy = Math.sin(ang) * L.rFan * 1.05;
        makeStrutBetween(
            `welder_fan_grille_bar_${k + 1}`,
            [0, L.cabMidY, L.cabRearZ - 0.056 * S],
            [gx, L.cabMidY + gy, L.cabRearZ - 0.048 * S],
            0.008 * S,
            matSteel,
            { embed: 0.006 * S, radialSeg: 6, parent: animGroup }
        );
    }

    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, L.cabMidY, L.cabRearZ - 0.022 * S], {
        role: 'cooling_fan', order: 'XYZ', axes: ['z'],
        limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: 42, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));

    const fanHubGeo = makeLatheProfile([
        [0, -0.024 * S], [0.046 * S, -0.024 * S], [0.042 * S, 0.024 * S], [0, 0.024 * S]
    ], 12);
    fanHubGeo.rotateX(Math.PI * 0.5);
    rotorPivot.add(makeMesh('welder_fan_hub', fanHubGeo, matBrass));
    fanHubGeo.dispose();

    const bladeGeo = makeBeveledExtrude([
        [-0.016 * S, 0.032 * S], [0.018 * S, 0.032 * S],
        [0.034 * S, L.rFan * 0.88], [-0.026 * S, L.rFan * 0.88]
    ], 0.010 * S, 0.003 * S, { axis: 'z', bevelSegments: 1 });
    for (let i = 0; i < coolingBlades; i++) {
        const bWrap = makeGroup(`welder_fan_blade_wrap_${i + 1}`);
        bWrap.rotation.z = (i / coolingBlades) * Math.PI * 2;
        const blade = makeMesh(`welder_fan_blade_${i + 1}`, bladeGeo, matFanBlade);
        blade.rotation.y = 0.34;
        bWrap.add(blade);
        rotorPivot.add(bWrap);
    }
    bladeGeo.dispose();

    // ---- 5. Top Status Beacon (Asymmetric -X Corner) ----
    const beaconX = -0.17 * S;
    const beaconZ = L.cabZ - 0.14 * S;
    const beaconBase = makeMesh(
        'welder_beacon_base',
        makeLatheProfile([[0, 0], [0.058 * S, 0], [0.058 * S, 0.032 * S], [0.045 * S, 0.045 * S], [0, 0.045 * S]], 12),
        matFrame
    );
    beaconBase.position.set(beaconX, L.cabTopY + 0.046 * S, beaconZ);
    const beaconDome = markNamedPart(makeMesh('welder_status_beacon', new THREE.SphereGeometry(0.046 * S, 12, 10), matGlow, false));
    beaconDome.position.set(beaconX, L.cabTopY + 0.098 * S, beaconZ);
    const cageGeo = new THREE.TorusGeometry(0.052 * S, 0.006 * S, 6, 14);
    cageGeo.rotateX(Math.PI * 0.5);
    const cageRing = makeMesh('welder_beacon_cage', cageGeo, matBrass);
    cageRing.position.set(beaconX, L.cabTopY + 0.100 * S, beaconZ);
    animGroup.add(beaconBase, beaconDome, cageRing);
    cageGeo.dispose();

    // ---- 6. Right Side (-X) Cooling Louvers, Torch Holster & Welding Lead ----
    const louverGeo = makeRoundedBox(0.026 * S, 0.022 * S, 0.24 * S, 0.006 * S, 1, 2.5);
    for (let v = 0; v < 4; v++) {
        const louver = makeMesh(`welder_side_louver_${v + 1}`, louverGeo, matFrame);
        louver.position.set(-L.cabW * 0.5 - 0.008 * S, L.cabMidY - 0.08 * S + v * 0.068 * S, L.cabZ - 0.04 * S);
        louver.rotation.z = 0.28;
        animGroup.add(louver);
    }
    louverGeo.dispose();

    const holsterX = -L.cabW * 0.5 - 0.062 * S;
    const holsterY = L.cabMidY - 0.06 * S;
    const holsterZ = L.cabZ + 0.18 * S;
    makeStrutBetween(
        'welder_holster_arm',
        [-L.cabW * 0.5 + 0.015 * S, holsterY, holsterZ],
        [holsterX, holsterY, holsterZ],
        0.016 * S,
        matFrame,
        { embed: 0.01 * S, radialSeg: 8, parent: animGroup }
    );
    const holsterCup = makeMesh(
        'welder_torch_holster',
        makeLatheProfile([[0.028 * S, 0], [0.038 * S, 0], [0.042 * S, 0.13 * S], [0.030 * S, 0.13 * S]], 12),
        matFrame
    );
    holsterCup.position.set(holsterX, holsterY - 0.065 * S, holsterZ);
    holsterCup.rotation.x = 0.16;
    animGroup.add(holsterCup);

    const torchGroup = makeGroup('welder_torch_assembly');
    torchGroup.position.set(holsterX, holsterY + 0.03 * S, holsterZ + 0.015 * S);
    torchGroup.rotation.x = 0.16;
    const torchHandle = makeMesh(
        'welder_torch_handle',
        makeLatheProfile([[0, -0.09 * S], [0.022 * S, -0.09 * S], [0.026 * S, 0.07 * S], [0.018 * S, 0.09 * S], [0, 0.09 * S]], 10),
        matRubber
    );
    const torchJaw = makeMesh('welder_torch_jaw', makeRoundedBox(0.032 * S, 0.068 * S, 0.042 * S, 0.008 * S, 1, 2.5), matBrass);
    torchJaw.position.set(0, 0.115 * S, 0.008 * S);
    const torchRod = makeMesh('welder_electrode_rod', makeRoundedBox(0.008 * S, 0.16 * S, 0.008 * S, 0.002 * S, 1, 2.4), matSteel);
    torchRod.position.set(0, 0.18 * S, 0.042 * S);
    torchRod.rotation.x = 0.55;
    torchGroup.add(torchHandle, torchJaw, torchRod);
    animGroup.add(torchGroup);

    const leadCableGeo = makeTaperedTube([
        [-0.16 * S, L.cabBotY + 0.095 * S, L.cabFrontZ + 0.055 * S],
        [-0.28 * S, L.cabBotY + 0.06 * S, L.cabFrontZ + 0.08 * S],
        [-L.cabW * 0.5 - 0.08 * S, L.cabBotY + 0.08 * S, L.cabZ + 0.24 * S],
        [holsterX, holsterY - 0.09 * S, holsterZ - 0.01 * S]
    ], 0.016 * S, 18, 8);
    animGroup.add(makeMesh('welder_lead_cable', leadCableGeo, matRubber));

    // ---- 7. Optional Side Wire-Feed / Cable Spool (hasCableReel -> gear_pivot) ----
    if (hasCableReel) {
        const spoolX = L.cabW * 0.5 + 0.095 * S;
        const spoolY = L.cabMidY + 0.03 * S;
        const spoolZ = L.cabZ + 0.04 * S;
        makeStrutBetween(
            'welder_spool_spindle',
            [L.cabW * 0.5 - 0.02 * S, spoolY, spoolZ],
            [spoolX + 0.04 * S, spoolY, spoolZ],
            0.024 * S,
            matSteel,
            { embed: 0.01 * S, radialSeg: 10, parent: animGroup }
        );

        const gearPivot = markNamedPart(mountPivotAtLocal('gear_pivot', animGroup, [spoolX, spoolY, spoolZ], {
            role: 'wire_spool', order: 'XYZ', axes: ['x'],
            limitsDeg: { x: [-360, 360] },
            idleMotion: { spinRpm: 14, spinAxis: 'x', bobAmpMeters: 0, bobHz: 0 }
        }));

        const flangeGeo = makeLatheProfile([
            [0, -0.052 * S], [L.rSpool, -0.052 * S], [L.rSpool, -0.038 * S],
            [L.rSpool * 0.78, -0.038 * S], [L.rSpool * 0.78, 0.038 * S],
            [L.rSpool, 0.038 * S], [L.rSpool, 0.052 * S], [0, 0.052 * S]
        ], 20);
        flangeGeo.rotateZ(-Math.PI * 0.5);
        gearPivot.add(markNamedPart(makeMesh('welder_wire_spool_drum', flangeGeo, matSpool)));
        flangeGeo.dispose();

        const spoolCapGeo = makeLatheProfile([
            [0, -0.062 * S], [0.044 * S, -0.062 * S], [0.044 * S, 0.062 * S], [0, 0.062 * S]
        ], 12);
        spoolCapGeo.rotateZ(-Math.PI * 0.5);
        gearPivot.add(makeMesh('welder_spool_cap', spoolCapGeo, matBrass));
        spoolCapGeo.dispose();

        const ribGeo = makeRoundedBox(0.016 * S, L.rSpool * 1.72, 0.020 * S, 0.004 * S, 1, 2.5);
        for (let r = 0; r < 3; r++) {
            const rib = makeMesh(`welder_spool_rib_${r + 1}`, ribGeo, matFrame);
            rib.position.set(0.052 * S, 0, 0);
            rib.rotation.x = (r / 3) * Math.PI;
            gearPivot.add(rib);
        }
        ribGeo.dispose();
    }

    // ---- 8. Optional Rear Shielding Gas Cylinder & Pressure Regulator (hasGasCylinder) ----
    if (hasGasCylinder) {
        const cylX = 0.20 * S;
        const cylZ = -0.42 * S;
        const cylGroup = makeGroup('welder_gas_cylinder_group');
        cylGroup.position.set(cylX, L.deckTopY - 0.01 * S, cylZ);
        animGroup.add(cylGroup);

        const cylBody = markNamedPart(makeMesh(
            'welder_gas_cylinder',
            makeLatheProfile([
                [0, 0], [L.rCyl, 0], [L.rCyl, L.cylH * 0.78],
                [L.rCyl * 0.86, L.cylH * 0.88], [L.rCyl * 0.44, L.cylH * 0.96],
                [L.rCyl * 0.34, L.cylH], [0, L.cylH]
            ], 18),
            matCyl
        ));
        cylGroup.add(cylBody);

        // Retention bracket securing cylinder to main cabinet
        makeStrutBetween(
            'welder_cyl_clamp_bar',
            [cylX, L.cabMidY - 0.06 * S, L.cabRearZ + 0.02 * S],
            [cylX, L.cabMidY - 0.06 * S, cylZ + L.rCyl * 0.85],
            0.018 * S,
            matFrame,
            { embed: 0.01 * S, radialSeg: 8, parent: animGroup }
        );
        const clampRingGeo = new THREE.TorusGeometry(L.rCyl + 0.008 * S, 0.013 * S, 8, 18);
        clampRingGeo.rotateX(Math.PI * 0.5);
        const clampRing = makeMesh('welder_cyl_clamp_ring', clampRingGeo, matFrame);
        clampRing.position.set(0, L.cabMidY - 0.06 * S - (L.deckTopY - 0.01 * S), 0);
        cylGroup.add(clampRing);
        clampRingGeo.dispose();

        // Brass valve stem, top handwheel & circular pressure gauge
        const valveStem = makeMesh(
            'welder_gas_valve_stem',
            makeLatheProfile([[0, 0], [0.026 * S, 0], [0.026 * S, 0.095 * S], [0.018 * S, 0.115 * S], [0, 0.115 * S]], 12),
            matBrass
        );
        valveStem.position.set(0, L.cylH - 0.01 * S, 0);
        cylGroup.add(valveStem);

        const handwheelGeo = new THREE.TorusGeometry(0.048 * S, 0.010 * S, 8, 16);
        handwheelGeo.rotateX(Math.PI * 0.5);
        const handwheel = makeMesh('welder_gas_handwheel', handwheelGeo, matFrame);
        handwheel.position.set(0, L.cylH + 0.105 * S, 0);
        cylGroup.add(handwheel);
        handwheelGeo.dispose();

        const gaugeBodyGeo = makeLatheProfile([
            [0, -0.018 * S], [L.rGauge, -0.018 * S], [L.rGauge, 0.018 * S], [0, 0.018 * S]
        ], 16);
        gaugeBodyGeo.rotateX(Math.PI * 0.5);
        const gaugeBody = makeMesh('welder_gas_gauge_body', gaugeBodyGeo, matBrass);
        gaugeBody.position.set(-0.048 * S, L.cylH + 0.055 * S, 0.012 * S);
        cylGroup.add(gaugeBody);
        gaugeBodyGeo.dispose();

        const matGasGauge = makeCanvasDecal('mat_welder_gas_gauge', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#F4F7FA';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = '#252A32';
            ctx2d.lineWidth = 14;
            ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.43, 0, Math.PI * 2); ctx2d.stroke();
            ctx2d.strokeStyle = '#D94343';
            ctx2d.lineWidth = 12;
            ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.34, -0.4, 0.6); ctx2d.stroke();
            ctx2d.strokeStyle = '#181C24';
            ctx2d.lineWidth = 10;
            ctx2d.beginPath(); ctx2d.moveTo(w * 0.5, h * 0.5); ctx2d.lineTo(w * 0.74, h * 0.30); ctx2d.stroke();
            ctx2d.fillStyle = '#181C24';
            ctx2d.font = 'bold 34px sans-serif';
            ctx2d.textAlign = 'center';
            ctx2d.fillText('BAR', w * 0.5, h * 0.78, w * 0.5);
        }, { width: 256, height: 256, clipCircle: true, roughness: 0.16, metalness: 0.06 });
        mountSurfaceDecal('welder_gas_gauge_face', gaugeBody, matGasGauge, [L.rGauge * 1.76, L.rGauge * 1.76], {
            face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: cylGroup
        });

        // Braided gas hose routing into rear cabinet inlet
        const gasHoseGeo = makeTaperedTube([
            [cylX - 0.03 * S, L.deckTopY + L.cylH + 0.04 * S, cylZ + 0.01 * S],
            [cylX - 0.04 * S, L.cabTopY - 0.02 * S, L.cabRearZ - 0.14 * S],
            [0.18 * S, L.cabTopY - 0.08 * S, L.cabRearZ + 0.015 * S]
        ], 0.011 * S, 14, 8);
        animGroup.add(makeMesh('welder_gas_hose', gasHoseGeo, matRubber));
        addAutoCollider(cylGroup, { name: 'col_welder_gas_cylinder', type: 'capsule', parentNode: animGroup, layer: 'mechanism' });
    }

    // ---- 9. Sockets & Primary Collider ----
    addSocket('port_a', animGroup, [0.18 * S, L.cabTopY - 0.08 * S, L.cabRearZ], [0, Math.PI, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [0.16 * S, L.cabBotY + 0.095 * S, L.cabFrontZ + 0.065 * S], [0, 0, 0], { accepts: ['pipe_port'] });
    addSocket('torch_holster', animGroup, [holsterX, holsterY + 0.06 * S, holsterZ], [0, -Math.PI * 0.5, 0], { accepts: ['tool'] });
    addAutoCollider([cartDeck, cabinet, topHood], { name: 'col_welder_main', type: 'box', parentNode: animGroup, layer: 'mechanism' });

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