// Asset: portable_light_tower | Pack: construction | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16C_precision_machinery | Rig: rotary_mechanism | Pivot: bottom-center

export const meta = {
    id: 'portable_light_tower',
    name: 'Portable Light Tower',
    pack: 'construction',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.45, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'lighting_fixture', 'telescopic_mast'],
    sceneTags: ['construction', 'light_tower', 'floodlight', 'generator', 'machinery', 'industrial', 'trailer'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'safety_yellow', options: ['safety_yellow', 'rescue_orange', 'site_olive'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        mastExtension: { type: 'number', group: 'proportion', default: 0.65, min: 0.0, max: 1.0, step: 0.05 },
        lampCount: { type: 'number', group: 'structure', default: 4, min: 2, max: 6, step: 2 },
        hasOutriggers: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Site Safety Yellow', values: { colorway: 'safety_yellow', accentColor: '', mastExtension: 0.65, lampCount: 4, hasOutriggers: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Tow-Ready Compact', values: { colorway: 'site_olive', accentColor: '', mastExtension: 0.0, lampCount: 2, hasOutriggers: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Full-Height 6-Lamp Rig', values: { colorway: 'rescue_orange', accentColor: '', mastExtension: 1.0, lampCount: 6, hasOutriggers: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Night Shift Floodlights', values: { colorway: 'safety_yellow', accentColor: '#FFF0C2', mastExtension: 0.8, lampCount: 4, hasOutriggers: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Mobile 6-Lamp Rescue', values: { colorway: 'rescue_orange', accentColor: '#00E5FF', mastExtension: 0.45, lampCount: 6, hasOutriggers: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['diesel_site_generator', 'concrete_mixer_trailer', 'road_barrier_barricade', 'hydraulic_scissor_lift'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeGroup, makeOffsetGroup, mountPivotAtLocal,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile,
        makeStrutBetween, makeTaperedTube, wrapRibbonOnSurface,
        buildVehicleWheel, makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['safety_yellow', 'rescue_orange', 'site_olive'], 'safety_yellow');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const mastExtension = clamp(options.mastExtension, 0.0, 1.0, 0.65);
    const lampCount = clampInt(options.lampCount, 2, 6, 4);
    const hasOutriggers = options.hasOutriggers !== undefined ? Boolean(options.hasOutriggers) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, mastExtension, lampCount, hasOutriggers, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: '16C_precision_machinery', rigClass: 'rotary_mechanism',
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        safety_yellow: { body: '#E8B024', frame: '#2B313A', galv: '#C4CED8', brass: '#D4A24C', led: '#FFF4D4', strobe: '#FF9E2C' },
        rescue_orange: { body: '#E05A2B', frame: '#262B34', galv: '#CAD4DE', brass: '#D8A852', led: '#F4FAFF', strobe: '#FF3B3B' },
        site_olive: { body: '#5D6E48', frame: '#282D30', galv: '#B8C2CC', brass: '#C89B48', led: '#FFF1C8', strobe: '#FFB02E' }
    };
    const pal = PALETTES[colorway] || PALETTES.safety_yellow;
    const ledHex = resolveHex(accentColor, pal.led);
    const strobeHex = pal.strobe;

    const L = strictLayout({
        S,
        rWheel: 0.28 * S,
        tireW: 0.16 * S,
        axleZ: -0.08 * S,
        wheelX: 0.66 * S,
        frameW: 1.06 * S,
        frameH: 0.11 * S,
        frameL: 1.62 * S,
        frameY: 0.34 * S,
        frameCenterZ: -0.05 * S,
        cabW: 0.96 * S,
        cabH: 0.82 * S,
        cabD: 1.34 * S,
        cabCenterZ: -0.08 * S,
        cabBotY: 0.39 * S,
        cabTopY: 1.21 * S,
        cabFrontZ: 0.59 * S,
        cabRearZ: -0.75 * S,
        hitchZ: 1.34 * S,
        jockeyZ: 1.02 * S,
        mastZ: -0.58 * S,
        mastOuterH: 1.48 * S,
        mastBaseY: 0.42 * S,
        mastMaxStroke: 1.65 * S,
        mastSlideY: mastExtension * 1.65 * S,
        mastUpperH: 1.36 * S,
        crossbarW: (lampCount === 2 ? 0.76 : lampCount === 6 ? 1.68 : 1.24) * S,
        lampCount,
        hasOutriggers,
        smoothness: roleProfile.smoothness || 2.45
    });

    const matBody = makeMat('mat_lt_body', 'primary_surface', {
        color: pal.body, roughness: 0.36, metalness: 0.12, hdrClearcoat: 0.32,
        microKind: 'panel_lines', weathering: 'subtle'
    });
    const matFrame = makeMat('mat_lt_frame', 'secondary_trim', {
        color: pal.frame, roughness: 0.56, metalness: 0.36, hdrMetalness: 0.72,
        microKind: 'metal', weathering: 'subtle'
    });
    const matGalv = makeMat('mat_lt_galv', 'metal_hardware', {
        color: pal.galv, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matBrass = makeMat('mat_lt_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
    });
    const matRubber = makeMat('mat_lt_rubber', 'secondary_trim', {
        color: '#22262C', roughness: 0.88, metalness: 0.02, microKind: 'rubber'
    });
    const matTire = makeMat('mat_lt_tire', 'secondary_trim', {
        color: '#20242A', roughness: 0.88, metalness: 0.02, microKind: 'rubber', aoAxis: 'radial_x'
    });
    const matRim = makeMat('mat_lt_rim', 'metal_hardware', {
        color: '#A8B4C0', roughness: 0.26, metalness: 0.54, hdrMetalness: 0.86, aoAxis: 'radial_x'
    });
    const matExhaust = makeMat('mat_lt_exhaust', 'metal_hardware', {
        color: '#4E545C', roughness: 0.42, metalness: 0.48, hdrMetalness: 0.80
    });
    const matGlass = makeMat('mat_lt_glass', 'glass_clear', {
        color: '#D8EEFF', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.36, depthWrite: false
    });
    const matBeaconGlass = makeMat('mat_lt_beacon_glass', 'glass_clear', {
        color: strobeHex, roughness: 0.12, metalness: 0.10, transparent: true, opacity: 0.52, depthWrite: false
    });
    const matLedCore = makeMat('mat_lt_led_core', 'emissive_core', {
        color: ledHex, roughness: 0.14, metalness: 0.08,
        emissive: ledHex, emissiveIntensity: nightMode ? 2.15 : 0.35,
        dayEmissive: ledHex, dayEmissiveIntensity: 0.35,
        nightEmissive: ledHex, nightEmissiveIntensity: 2.15, nightUseAccent: true
    });
    const matStrobeCore = makeMat('mat_lt_strobe_core', 'emissive_core', {
        color: strobeHex, roughness: 0.14, metalness: 0.08,
        emissive: strobeHex, emissiveIntensity: nightMode ? 1.85 : 0.45,
        dayEmissive: strobeHex, dayEmissiveIntensity: 0.45,
        nightEmissive: strobeHex, nightEmissiveIntensity: 1.85
    });
    const matEmergencyRed = makeMat('mat_lt_estop', 'cloth_accent', {
        color: '#D62828', roughness: 0.34, metalness: 0.06
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.safety_yellow;
        const g = rHex(applied.accentColor, p.led);
        if (matByName.mat_lt_body) matByName.mat_lt_body.color.set(p.body);
        if (matByName.mat_lt_frame) matByName.mat_lt_frame.color.set(p.frame);
        if (matByName.mat_lt_galv) matByName.mat_lt_galv.color.set(p.galv);
        if (matByName.mat_lt_brass) matByName.mat_lt_brass.color.set(p.brass);
        if (matByName.mat_lt_beacon_glass) matByName.mat_lt_beacon_glass.color.set(p.strobe);
        if (matByName.mat_lt_led_core) {
            matByName.mat_lt_led_core.color.set(g);
            setDayEmissive(matByName.mat_lt_led_core, g, 0.35);
            setNightEmissive(matByName.mat_lt_led_core, g, 2.15);
        }
        if (matByName.mat_lt_strobe_core) {
            matByName.mat_lt_strobe_core.color.set(p.strobe);
            setDayEmissive(matByName.mat_lt_strobe_core, p.strobe, 0.45);
            setNightEmissive(matByName.mat_lt_strobe_core, p.strobe, 1.85);
        }
    });

    // 1. Trailer Chassis, Axle, Wheels & Fenders
    const chassisGroup = makeGroup('lt_trailer_chassis');
    animGroup.add(chassisGroup);

    const mainFrame = markNamedPart(makeMesh(
        'lt_chassis_frame',
        bakeConvexEdgeHighlight(makeRoundedBox(L.frameW, L.frameH, L.frameL, 0.022 * S, 2, L.smoothness)),
        matFrame
    ));
    mainFrame.position.set(0, L.frameY, L.frameCenterZ);
    chassisGroup.add(mainFrame);

    const rearBumper = makeMesh(
        'lt_rear_bumper',
        bakeConvexEdgeHighlight(makeRoundedBox(L.frameW + 0.08 * S, 0.095 * S, 0.09 * S, 0.018 * S, 2, 2.5)),
        matFrame
    );
    rearBumper.position.set(0, L.frameY - 0.005 * S, L.frameCenterZ - L.frameL * 0.5 - 0.03 * S);
    chassisGroup.add(rearBumper);

    const axleBeam = makeStrutBetween(
        'lt_axle_beam',
        [-L.wheelX, L.rWheel, L.axleZ],
        [L.wheelX, L.rWheel, L.axleZ],
        0.036 * S, matFrame, { embed: 0.02 * S, radialSeg: 10, parent: chassisGroup }
    );
    axleBeam.name = 'lt_axle_beam';

    const fenderPts = [
        [-0.36 * S, 0.0],
        [-0.30 * S, 0.19 * S],
        [-0.14 * S, 0.27 * S],
        [0.14 * S, 0.27 * S],
        [0.30 * S, 0.19 * S],
        [0.36 * S, 0.0],
        [0.31 * S, 0.0],
        [0.26 * S, 0.15 * S],
        [0.12 * S, 0.22 * S],
        [-0.12 * S, 0.22 * S],
        [-0.26 * S, 0.15 * S],
        [-0.31 * S, 0.0]
    ];
    const fenderGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(fenderPts, L.tireW + 0.06 * S, 0.012 * S, { axis: 'x', bevelSegments: 1 }));

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const wheelPivot = markNamedPart(mountPivotAtLocal(`wheel_${side}_pivot`, chassisGroup, [sgn * L.wheelX, L.rWheel, L.axleZ], {
            role: 'wheel_roll', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-360, 360] }
        }));
        buildVehicleWheel(`lt_wheel_${side}`, wheelPivot, {
            scale: S, wheelR: L.rWheel, tireW: L.tireW, side, spokeCount: 5
        }, { tire: matTire, rim: matRim, rotor: matExhaust, caliper: matBrass });

        const springBracket = makeStrutBetween(
            `lt_suspension_${side}`,
            [sgn * (L.frameW * 0.44), L.frameY - 0.02 * S, L.axleZ],
            [sgn * (L.wheelX - 0.12 * S), L.rWheel, L.axleZ],
            0.026 * S, matFrame, { embed: 0.02 * S, radialSeg: 8, parent: chassisGroup }
        );
        springBracket.name = `lt_suspension_${side}`;

        const fender = makeMesh(`lt_fender_${side}`, fenderGeo, matFrame);
        fender.position.set(sgn * L.wheelX, L.rWheel + 0.10 * S, L.axleZ);
        chassisGroup.add(fender);

        const tailReflector = makeMesh(`lt_rear_reflector_${side}`, makeRoundedBox(0.14 * S, 0.055 * S, 0.028 * S, 0.008 * S, 1, 2.4), matEmergencyRed);
        tailReflector.position.set(sgn * (L.frameW * 0.36), L.frameY, L.frameCenterZ - L.frameL * 0.5 - 0.075 * S);
        chassisGroup.add(tailReflector);
    }
    fenderGeo.dispose();

    // 2. Front A-Frame Tow Tongue, Hitch Coupler & Jockey Jack
    for (const sgn of [-1, 1]) {
        makeStrutBetween(
            `lt_tow_arm_${sgn > 0 ? 'l' : 'r'}`,
            [sgn * 0.34 * S, L.frameY, L.frameCenterZ + L.frameL * 0.48],
            [0, L.frameY, L.hitchZ - 0.08 * S],
            0.036 * S, matFrame, { embed: 0.03 * S, radialSeg: 8, parent: chassisGroup }
        );
    }
    const hitchHead = markNamedPart(makeMesh('lt_hitch_coupler', bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.095 * S, 0.22 * S, 0.018 * S, 2, 2.5)), matGalv));
    hitchHead.position.set(0, L.frameY + 0.01 * S, L.hitchZ);
    chassisGroup.add(hitchHead);

    const hitchLatch = makeMesh('lt_hitch_latch', makeRoundedBox(0.06 * S, 0.07 * S, 0.05 * S, 0.01 * S, 1, 2.5), matBrass);
    hitchLatch.position.set(0, L.frameY + 0.075 * S, L.hitchZ - 0.02 * S);
    chassisGroup.add(hitchLatch);

    const jockeyOuter = makeMesh('lt_jockey_tube', makeLatheProfile([[0, 0], [0.032 * S, 0], [0.032 * S, 0.44 * S], [0, 0.44 * S]], 10), matGalv);
    jockeyOuter.position.set(0, 0.04 * S, L.jockeyZ);
    const jockeyFoot = makeMesh('lt_jockey_foot', bakeConvexEdgeHighlight(makeRoundedBox(0.13 * S, 0.042 * S, 0.13 * S, 0.01 * S, 1, 2.4)), matRubber);
    jockeyFoot.position.set(0, 0.021 * S, L.jockeyZ);
    const jockeyHandle = makeStrutBetween('lt_jockey_crank', [0, 0.47 * S, L.jockeyZ], [0.11 * S, 0.50 * S, L.jockeyZ], 0.014 * S, matBrass, { embed: 0.01 * S, radialSeg: 8, parent: chassisGroup });
    jockeyHandle.name = 'lt_jockey_crank';
    chassisGroup.add(jockeyOuter, jockeyFoot);

    // 3. Stabilizer Outriggers (Structure Knob)
    if (L.hasOutriggers) {
        const outriggerPads = [
            { tag: 'fl', sx: 1, sz: 1, z: L.frameCenterZ + 0.62 * S },
            { tag: 'fr', sx: -1, sz: 1, z: L.frameCenterZ + 0.62 * S },
            { tag: 'rl', sx: 1, sz: -1, z: L.frameCenterZ - 0.66 * S },
            { tag: 'rr', sx: -1, sz: -1, z: L.frameCenterZ - 0.66 * S }
        ];
        const padGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.044 * S, 0.18 * S, 0.012 * S, 1, 2.5));
        const jackGeo = makeLatheProfile([[0, 0], [0.034 * S, 0], [0.034 * S, 0.46 * S], [0.042 * S, 0.46 * S], [0.042 * S, 0.52 * S], [0, 0.52 * S]], 10);

        for (const o of outriggerPads) {
            const xOuter = o.sx * 0.94 * S;
            makeStrutBetween(
                `lt_outrigger_arm_${o.tag}`,
                [o.sx * (L.frameW * 0.46), L.frameY, o.z],
                [xOuter, L.frameY, o.z],
                0.034 * S, matFrame, { embed: 0.03 * S, radialSeg: 8, parent: chassisGroup }
            );
            const jack = makeMesh(`lt_outrigger_jack_${o.tag}`, jackGeo, matGalv);
            jack.position.set(xOuter, 0.04 * S, o.z);
            const foot = makeMesh(`lt_outrigger_pad_${o.tag}`, padGeo, matRubber);
            foot.position.set(xOuter, 0.022 * S, o.z);
            const knob = makeMesh(`lt_outrigger_handle_${o.tag}`, makeRoundedBox(0.10 * S, 0.024 * S, 0.024 * S, 0.006 * S, 1, 2.5), matBrass);
            knob.position.set(xOuter, 0.57 * S, o.z);
            chassisGroup.add(jack, foot, knob);
        }
        padGeo.dispose();
        jackGeo.dispose();
    }

    // 4. Generator Cabinet, Recessed Vents, Exhaust, Winch & Control Panel
    const cabinet = markNamedPart(makeMesh(
        'lt_generator_cabinet',
        bakeConvexEdgeHighlight(makeRoundedBox(L.cabW, L.cabH, L.cabD, 0.04 * S, 2, L.smoothness, 0.96)),
        matBody
    ));
    cabinet.position.set(0, L.cabBotY + L.cabH * 0.5, L.cabCenterZ);
    animGroup.add(cabinet);

    const roofCap = markNamedPart(makeMesh(
        'lt_cabinet_roof_cap',
        bakeConvexEdgeHighlight(makeRoundedBox(L.cabW * 0.98, 0.065 * S, L.cabD * 0.98, 0.024 * S, 2, 2.5)),
        matFrame
    ));
    roofCap.position.set(0, L.cabTopY + 0.025 * S, L.cabCenterZ);
    animGroup.add(roofCap);

    const liftEye = makeMesh('lt_lifting_eye', new THREE.TorusGeometry(0.065 * S, 0.018 * S, 8, 16), matGalv);
    liftEye.position.set(0, L.cabTopY + 0.095 * S, L.cabCenterZ + 0.14 * S);
    animGroup.add(liftEye);

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const sideBay = makeMesh(
            `lt_service_bay_${side}`,
            makeRecessedPanel(0.05 * S, 0.52 * S, 0.78 * S, 0.045 * S, 0.028 * S, 0.01 * S, { upAxis: sgn > 0 ? '+x' : '-x' }),
            matBody
        );
        sideBay.position.set(sgn * (L.cabW * 0.485), L.cabBotY + 0.43 * S, L.cabCenterZ + 0.08 * S);
        animGroup.add(sideBay);

        const louverGeo = makeRoundedBox(0.026 * S, 0.026 * S, 0.62 * S, 0.006 * S, 1, 2.5);
        for (let k = 0; k < 4; k++) {
            const louver = makeMesh(`lt_louver_${side}_${k + 1}`, louverGeo, matFrame);
            louver.position.set(sgn * (L.cabW * 0.502), L.cabBotY + 0.28 * S + k * 0.085 * S, L.cabCenterZ + 0.08 * S);
            animGroup.add(louver);
        }
        louverGeo.dispose();

        const latch = makeMesh(`lt_door_latch_${side}`, makeRoundedBox(0.032 * S, 0.085 * S, 0.06 * S, 0.008 * S, 1, 2.5), matBrass);
        latch.position.set(sgn * (L.cabW * 0.51), L.cabBotY + 0.58 * S, L.cabCenterZ + 0.36 * S);
        animGroup.add(latch);
    }

    // Asymmetric Detail A: Diesel Exhaust Muffler & Curved Stack (-X side)
    const mufflerGeo = makeLatheProfile([[0, 0], [0.072 * S, 0], [0.072 * S, 0.34 * S], [0.048 * S, 0.38 * S], [0, 0.38 * S]], 12);
    const muffler = markNamedPart(makeMesh('lt_exhaust_muffler', mufflerGeo, matExhaust));
    muffler.position.set(-L.cabW * 0.54, L.cabBotY + 0.46 * S, L.cabCenterZ - 0.34 * S);
    animGroup.add(muffler);
    mufflerGeo.dispose();

    const exhaustPipe = makeMesh(
        'lt_exhaust_stack',
        makeTaperedTube([
            [-L.cabW * 0.54, L.cabBotY + 0.80 * S, L.cabCenterZ - 0.34 * S],
            [-L.cabW * 0.54, L.cabTopY + 0.28 * S, L.cabCenterZ - 0.34 * S],
            [-L.cabW * 0.60, L.cabTopY + 0.38 * S, L.cabCenterZ - 0.38 * S]
        ], [0.032 * S, 0.03 * S, 0.028 * S], 12, 10),
        matExhaust
    );
    animGroup.add(exhaustPipe);
    makeStrutBetween('lt_exhaust_bracket', [-L.cabW * 0.46, L.cabBotY + 0.64 * S, L.cabCenterZ - 0.34 * S], [-L.cabW * 0.54, L.cabBotY + 0.64 * S, L.cabCenterZ - 0.34 * S], 0.02 * S, matFrame, { embed: 0.015 * S, parent: animGroup });

    // Asymmetric Detail B: Side Hand-Crank Winch & Fuel Cap (+X side)
    const fuelCap = makeMesh('lt_fuel_cap', makeLatheProfile([[0, 0], [0.055 * S, 0], [0.055 * S, 0.045 * S], [0, 0.045 * S]], 12), matBrass);
    fuelCap.position.set(L.cabW * 0.32, L.cabTopY + 0.05 * S, L.cabCenterZ + 0.42 * S);
    animGroup.add(fuelCap);

    const winchPivot = markNamedPart(mountPivotAtLocal('winch_pivot', animGroup, [L.cabW * 0.53, L.cabBotY + 0.56 * S, L.mastZ + 0.14 * S], {
        role: 'winch_crank', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-360, 360] }
    }));
    const winchDrumGeo = makeLatheProfile([[0, -0.055 * S], [0.085 * S, -0.055 * S], [0.085 * S, -0.04 * S], [0.052 * S, -0.04 * S], [0.052 * S, 0.04 * S], [0.085 * S, 0.04 * S], [0.085 * S, 0.055 * S], [0, 0.055 * S]], 12);
    winchDrumGeo.rotateZ(-Math.PI * 0.5);
    winchPivot.add(makeMesh('lt_winch_drum', winchDrumGeo, matGalv));
    winchDrumGeo.dispose();
    makeStrutBetween('lt_winch_arm', [0.04 * S, 0, 0], [0.04 * S, 0.16 * S, 0.02 * S], 0.015 * S, matFrame, { embed: 0.01 * S, parent: winchPivot });
    const winchGrip = makeMesh('lt_winch_grip', makeLatheProfile([[0, 0], [0.018 * S, 0], [0.018 * S, 0.09 * S], [0, 0.09 * S]], 10), matRubber);
    winchGrip.rotation.z = -Math.PI * 0.5;
    winchGrip.position.set(0.04 * S, 0.16 * S, 0.02 * S);
    winchPivot.add(winchGrip);

    // Asymmetric Detail C: Rotating Amber Strobe Beacon on Cabinet Roof (+X front corner, outside mast sweep)
    const beaconX = 0.30 * S;
    const beaconZ = L.cabFrontZ - 0.18 * S;
    const beaconBase = makeMesh('lt_strobe_base', makeLatheProfile([[0, 0], [0.072 * S, 0], [0.072 * S, 0.04 * S], [0.058 * S, 0.055 * S], [0, 0.055 * S]], 12), matFrame);
    beaconBase.position.set(beaconX, L.cabTopY + 0.05 * S, beaconZ);
    animGroup.add(beaconBase);

    const strobePivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [beaconX, L.cabTopY + 0.135 * S, beaconZ], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['y'], limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 48, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const strobeReflector = makeMesh('lt_strobe_reflector', makeRoundedBox(0.055 * S, 0.068 * S, 0.032 * S, 0.008 * S, 1, 2.4), matStrobeCore, false);
    strobePivot.add(strobeReflector);

    const beaconDomeGeo = makeLatheProfile([[0, 0], [0.058 * S, 0], [0.056 * S, 0.08 * S], [0.042 * S, 0.115 * S], [0, 0.125 * S]], 14);
    const beaconDome = makeMesh('lt_strobe_dome', beaconDomeGeo, matBeaconGlass, false);
    beaconDome.position.set(beaconX, L.cabTopY + 0.095 * S, beaconZ);
    animGroup.add(beaconDome);
    beaconDomeGeo.dispose();

    // 5. Decals: Front Hazard Apron (+Z) & Rear Control Panel (-Z)
    const matHazardDecal = makeCanvasDecal('mat_lt_hazard_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1B1F26';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = '#F2B705';
        const stripe = 44;
        for (let x = -h; x < w + h; x += stripe * 2) {
            ctx2d.beginPath();
            ctx2d.moveTo(x, h);
            ctx2d.lineTo(x + stripe, h);
            ctx2d.lineTo(x + stripe + h * 0.65, 0);
            ctx2d.lineTo(x + h * 0.65, 0);
            ctx2d.closePath();
            ctx2d.fill();
        }
        ctx2d.fillStyle = '#161A22';
        ctx2d.fillRect(w * 0.24, h * 0.22, w * 0.52, h * 0.56);
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(w * 0.24, h * 0.22, w * 0.52, h * 0.56);
        ctx2d.fillStyle = '#FFF6E5';
        ctx2d.font = 'bold 42px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('LT-4000', w * 0.5, h * 0.5, w * 0.44);
    }, { width: 512, height: 192, transparent: false, roughness: 0.42 });

    mountSurfaceDecal('lt_front_hazard_plate', cabinet, matHazardDecal, [0.72 * S, 0.26 * S], {
        face: '+z', offsetUV: [0, -0.06 * S], surfaceOffset: 0.005 * S, parent: animGroup
    });

    const matControlDecal = makeCanvasDecal('mat_lt_control_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#181D26';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#4A5568';
        ctx2d.lineWidth = 8;
        ctx2d.strokeRect(8, 8, w - 16, h - 16);
        for (let i = 0; i < 2; i++) {
            const cx = w * (0.24 + i * 0.26);
            const cy = h * 0.44;
            ctx2d.fillStyle = '#0F131A';
            ctx2d.beginPath(); ctx2d.arc(cx, cy, 48, 0, Math.PI * 2); ctx2d.fill();
            ctx2d.strokeStyle = '#DCE4EC';
            ctx2d.lineWidth = 5;
            ctx2d.stroke();
            ctx2d.strokeStyle = '#FF9E2C';
            ctx2d.lineWidth = 6;
            ctx2d.beginPath(); ctx2d.moveTo(cx, cy); ctx2d.lineTo(cx + 26, cy - 22); ctx2d.stroke();
        }
        ctx2d.fillStyle = '#2B3442';
        ctx2d.fillRect(w * 0.68, h * 0.22, w * 0.22, h * 0.46);
        for (let b = 0; b < 3; b++) {
            ctx2d.fillStyle = b === 0 ? '#3FB950' : '#00E5FF';
            ctx2d.fillRect(w * 0.72, h * (0.28 + b * 0.13), w * 0.14, h * 0.07);
        }
        ctx2d.fillStyle = '#DCE4EC';
        ctx2d.font = 'bold 26px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('GENERATOR CONTROL', w * 0.5, h * 0.86, w * 0.84);
    }, {
        width: 512, height: 256, transparent: false, roughness: 0.32,
        dayEmissive: '#3FB950', dayEmissiveIntensity: 0.18,
        nightEmissive: '#3FB950', nightEmissiveIntensity: 1.05
    });

    const controlHousing = markNamedPart(makeMesh(
        'lt_control_panel_bay',
        makeRecessedPanel(0.56 * S, 0.32 * S, 0.06 * S, 0.036 * S, 0.026 * S, 0.008 * S, { upAxis: '-z' }),
        matFrame
    ));
    controlHousing.position.set(0, L.cabBotY + 0.46 * S, L.cabRearZ - 0.022 * S);
    animGroup.add(controlHousing);

    mountSurfaceDecal('lt_control_panel_screen', controlHousing, matControlDecal, [0.46 * S, 0.23 * S], {
        face: '-z', surfaceOffset: 0.005 * S, insideRecess: true, recessDepth: 0.022 * S, parent: animGroup
    });

    const eStop = makeMesh('lt_emergency_stop', makeLatheProfile([[0, 0], [0.032 * S, 0], [0.032 * S, 0.028 * S], [0.042 * S, 0.032 * S], [0.042 * S, 0.052 * S], [0, 0.056 * S]], 12), matEmergencyRed);
    eStop.rotation.x = -Math.PI * 0.5;
    eStop.position.set(0.34 * S, L.cabBotY + 0.50 * S, L.cabRearZ - 0.005 * S);
    animGroup.add(eStop);

    for (const sgn of [-1, 1]) {
        const outlet = makeMesh(`lt_ac_outlet_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.095 * S, 0.095 * S, 0.042 * S, 0.012 * S, 1, 2.5), matBrass);
        outlet.position.set(sgn * 0.22 * S, L.cabBotY + 0.20 * S, L.cabRearZ - 0.015 * S);
        animGroup.add(outlet);
    }

    // 6. Multi-Stage Telescoping Vertical Mast (Prismatic Slide)
    const mastCollar = markNamedPart(makeMesh(
        'lt_mast_base_collar',
        bakeConvexEdgeHighlight(makeRoundedBox(0.28 * S, 0.24 * S, 0.28 * S, 0.024 * S, 2, 2.5)),
        matFrame
    ));
    mastCollar.position.set(0, L.cabTopY + 0.08 * S, L.mastZ);
    animGroup.add(mastCollar);

    const mastOuter = markNamedPart(makeMesh(
        'lt_mast_outer_stage',
        bakeConvexEdgeHighlight(makeRoundedBox(0.155 * S, L.mastOuterH, 0.155 * S, 0.016 * S, 2, 2.6)),
        matGalv
    ));
    mastOuter.position.set(0, L.mastBaseY + L.mastOuterH * 0.5, L.mastZ);
    animGroup.add(mastOuter);

    const mastClamp = makeMesh('lt_mast_lock_clamp', makeRoundedBox(0.20 * S, 0.08 * S, 0.20 * S, 0.014 * S, 1, 2.5), matFrame);
    mastClamp.position.set(0, L.mastBaseY + L.mastOuterH - 0.04 * S, L.mastZ);
    animGroup.add(mastClamp);

    const mastExtendPivot = markNamedPart(mountPivotAtLocal('mast_extend_pivot', animGroup, [0, L.mastBaseY + L.mastOuterH * 0.55, L.mastZ], {
        role: 'telescopic_mast', kind: 'prismatic_slide', axes: ['y'],
        limitsMeters: { y: [0, L.mastMaxStroke] }, defaultOpenRatio: mastExtension
    }));
    const mastExtendOffset = makeOffsetGroup(mastExtendPivot, 'mast_extend_offset', { pos: [0, L.mastSlideY, 0] });

    const mastMidH = 0.96 * S;
    const mastMid = makeMesh(
        'lt_mast_mid_stage',
        bakeConvexEdgeHighlight(makeRoundedBox(0.115 * S, mastMidH, 0.115 * S, 0.012 * S, 2, 2.6)),
        matGalv
    );
    mastMid.position.set(0, mastMidH * 0.42, 0);
    mastExtendOffset.add(mastMid);

    const mastUpper = markNamedPart(makeMesh(
        'lt_mast_upper_stage',
        bakeConvexEdgeHighlight(makeRoundedBox(0.082 * S, L.mastUpperH, 0.082 * S, 0.01 * S, 2, 2.6)),
        matGalv
    ));
    mastUpper.position.set(0, mastMidH * 0.42 + L.mastUpperH * 0.36, 0);
    mastExtendOffset.add(mastUpper);

    const mastTopLocalY = mastMidH * 0.42 + L.mastUpperH * 0.86;
    const coiledCable = makeMesh(
        'lt_mast_power_coil',
        wrapRibbonOnSurface(0.084 * S, 0.12 * S, mastTopLocalY - 0.08 * S, {
            turns: 7, samples: 84, thickness: 0.018 * S, width: 0.018 * S, embed: 0.0, profile: 'round'
        }),
        matRubber
    );
    mastExtendOffset.add(coiledCable);

    // 7. Rotating Turret Head & Tilting Floodlight Crossbar
    const turretYawPivot = markNamedPart(mountPivotAtLocal('turret_yaw_pivot', mastExtendOffset, [0, mastTopLocalY, 0], {
        role: 'turret_yaw', order: 'YXZ', axes: ['y'], limitsDeg: { y: [-360, 360] }
    }));

    const slewCollar = makeMesh('lt_head_slew_collar', makeLatheProfile([[0, -0.05 * S], [0.095 * S, -0.05 * S], [0.095 * S, 0.05 * S], [0, 0.05 * S]], 14), matFrame);
    turretYawPivot.add(slewCollar);

    const yokeBase = makeMesh('lt_head_yoke_base', makeRoundedBox(0.28 * S, 0.048 * S, 0.12 * S, 0.01 * S, 1, 2.5), matFrame);
    yokeBase.position.set(0, 0.065 * S, 0);
    turretYawPivot.add(yokeBase);

    for (const sgn of [-1, 1]) {
        const cheek = makeMesh(`lt_head_yoke_cheek_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.042 * S, 0.15 * S, 0.10 * S, 0.01 * S, 1, 2.5), matFrame);
        cheek.position.set(sgn * 0.12 * S, 0.135 * S, 0);
        turretYawPivot.add(cheek);
    }

    const lampPitchPivot = markNamedPart(mountPivotAtLocal('barrel_pitch_pivot', turretYawPivot, [0, 0.18 * S, 0], {
        role: 'lamp_pitch', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-40, 45] }
    }));
    const lampAimOffset = makeOffsetGroup(lampPitchPivot, 'lamp_aim_offset', { rot: [0.22, 0, 0] });

    const crossbar = markNamedPart(makeMesh(
        'lt_lamp_crossbar',
        bakeConvexEdgeHighlight(makeRoundedBox(L.crossbarW, 0.072 * S, 0.072 * S, 0.014 * S, 2, 2.6)),
        matGalv
    ));
    lampAimOffset.add(crossbar);

    const junctionBox = makeMesh('lt_head_junction_box', makeRoundedBox(0.18 * S, 0.12 * S, 0.11 * S, 0.016 * S, 1, 2.5), matFrame);
    junctionBox.position.set(0, -0.02 * S, -0.055 * S);
    lampAimOffset.add(junctionBox);

    const podW = 0.30 * S;
    const podH = 0.22 * S;
    const podD = 0.13 * S;
    const podShellGeo = bakeConvexEdgeHighlight(makeRoundedBox(podW, podH, podD, 0.022 * S, 2, 2.45));
    const podBezelGeo = makeRecessedPanel(podW * 0.94, podH * 0.92, 0.048 * S, 0.026 * S, 0.028 * S, 0.008 * S, { upAxis: '+z' });
    const ledPlateGeo = makeRoundedBox(podW * 0.74, podH * 0.70, 0.018 * S, 0.006 * S, 1, 2.4);
    const glassPlateGeo = makeRoundedBox(podW * 0.80, podH * 0.76, 0.012 * S, 0.004 * S, 1, 2.4);
    const finGeo = makeRoundedBox(0.016 * S, podH * 0.72, 0.032 * S, 0.004 * S, 1, 2.5);
    const bracketGeo = makeRoundedBox(0.044 * S, 0.095 * S, 0.044 * S, 0.008 * S, 1, 2.5);

    const span = L.crossbarW - 0.32 * S;
    for (let i = 0; i < L.lampCount; i++) {
        const u = L.lampCount === 1 ? 0.5 : i / (L.lampCount - 1);
        const xPod = (u - 0.5) * span;
        const podGroup = makeGroup(`lt_floodlight_pod_${i + 1}`);
        podGroup.position.set(xPod, 0.155 * S, 0.02 * S);
        podGroup.rotation.y = (u - 0.5) * -0.26;
        lampAimOffset.add(podGroup);

        const stem = makeMesh(`lt_lamp_stem_${i + 1}`, bracketGeo, matFrame);
        stem.position.set(0, -0.115 * S, -0.02 * S);
        const shell = makeMesh(`lt_lamp_housing_${i + 1}`, podShellGeo, matBody);
        const bezel = makeMesh(`lt_lamp_bezel_${i + 1}`, podBezelGeo, matFrame);
        bezel.position.set(0, 0, podD * 0.5 + 0.006 * S);
        const ledCore = makeMesh(`lt_lamp_led_${i + 1}`, ledPlateGeo, matLedCore, false);
        ledCore.position.set(0, 0, podD * 0.5 + 0.012 * S);
        const glass = makeMesh(`lt_lamp_glass_${i + 1}`, glassPlateGeo, matGlass, false);
        glass.position.set(0, 0, podD * 0.5 + 0.032 * S);
        podGroup.add(stem, shell, bezel, ledCore, glass);

        for (let f = -1; f <= 1; f++) {
            const fin = makeMesh(`lt_lamp_fin_${i + 1}_${f + 2}`, finGeo, matFrame);
            fin.position.set(f * 0.075 * S, 0, -podD * 0.5 - 0.01 * S);
            podGroup.add(fin);
        }
    }

    podShellGeo.dispose();
    podBezelGeo.dispose();
    ledPlateGeo.dispose();
    glassPlateGeo.dispose();
    finGeo.dispose();
    bracketGeo.dispose();

    // 8. Standard Sockets & Analytical Colliders
    addSocket('turret_muzzle', lampAimOffset, [0, 0.155 * S, 0.15 * S], [0, 0, 0], { accepts: ['vfx_muzzle'] });
    addSocket('port_a', animGroup, [-0.22 * S, L.cabBotY + 0.20 * S, L.cabRearZ - 0.04 * S], [0, Math.PI, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [0.22 * S, L.cabBotY + 0.20 * S, L.cabRearZ - 0.04 * S], [0, Math.PI, 0], { accepts: ['pipe_port'] });

    addAutoCollider([chassisGroup, cabinet, roofCap], { name: 'col_trailer_body', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider([mastOuter, mastExtendOffset], { name: 'col_mast_column', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider(lampAimOffset, { name: 'col_lamp_head', type: 'box', parentNode: lampAimOffset, layer: 'mechanism' });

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