// Asset: portable_generator_cart | Pack: factory_pack | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16C_precision_machinery | Rig: rotary_mechanism | Pivot: bottom-center

export const meta = {
    id: 'portable_generator_cart',
    name: 'Portable Generator Cart',
    pack: 'factory_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.72, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'pipe_ports', 'portable_power'],
    sceneTags: ['generator', 'cart', 'industrial', 'factory', 'machinery', 'power', 'construction'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'hazard_yellow', options: ['hazard_yellow', 'rescue_red', 'utility_green'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bladeCount: { type: 'number', group: 'proportion', default: 8, min: 6, max: 12, step: 2 },
        hasWorkLight: { type: 'boolean', group: 'structure', default: true },
        hasFuelCan: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Site Hazard Generator', values: { colorway: 'hazard_yellow', accentColor: '', bladeCount: 8, hasWorkLight: true, hasFuelCan: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Field Unit', values: { colorway: 'utility_green', accentColor: '', bladeCount: 6, hasWorkLight: false, hasFuelCan: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Heavy 12-Blade Rescue Rig', values: { colorway: 'rescue_red', accentColor: '', bladeCount: 12, hasWorkLight: true, hasFuelCan: true, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Night Floodlight Active', values: { colorway: 'hazard_yellow', accentColor: '#FF9E2C', bladeCount: 8, hasWorkLight: true, hasFuelCan: false, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Low-Profile Fuel Rig', values: { colorway: 'rescue_red', accentColor: '#00E5FF', bladeCount: 10, hasWorkLight: false, hasFuelCan: true, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['industrial_air_compressor', 'mobile_cable_reel_cart', 'hydraulic_scissor_lift', 'portable_floodlight_tower'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeGroup, mountPivotAtLocal, makeOffsetGroup, makeStrutBetween,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['hazard_yellow', 'rescue_red', 'utility_green'], 'hazard_yellow');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bladeCount = clampInt(options.bladeCount, 6, 12, 8);
    const hasWorkLight = options.hasWorkLight !== undefined ? Boolean(options.hasWorkLight) : true;
    const hasFuelCan = options.hasFuelCan !== undefined ? Boolean(options.hasFuelCan) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, bladeCount, hasWorkLight, hasFuelCan, nightMode, scale: S });

    inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        hazard_yellow: { primary: '#E8A825', cage: '#2B313B', engine: '#3E4550', fuelCan: '#C93B4B', glow: '#FF9E2C' },
        rescue_red: { primary: '#C93B4B', cage: '#272D36', engine: '#3B424D', fuelCan: '#E8A825', glow: '#00E5FF' },
        utility_green: { primary: '#3B8C5A', cage: '#2A3038', engine: '#404854', fuelCan: '#D95B26', glow: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.hazard_yellow;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        bladeCount,
        hasWorkLight,
        hasFuelCan,
        rWheel: 0.19 * S,
        tireW: 0.088 * S,
        wheelX: 0.365 * S,
        wheelZ: -0.25 * S,
        rAxle: 0.022 * S,
        deckW: 0.62 * S,
        deckH: 0.056 * S,
        deckD: 0.86 * S,
        deckY: 0.24 * S,
        deckTopY: 0.268 * S,
        cageHalfW: 0.295 * S,
        cageHalfD: 0.405 * S,
        cageTopY: 0.84 * S,
        rTube: 0.021 * S,
        rotorY: 0.49 * S,
        rotorZ: 0.315 * S,
        rRotor: 0.135 * S,
        rHub: 0.044 * S,
        tankW: 0.49 * S,
        tankH: 0.165 * S,
        tankD: 0.56 * S,
        tankY: 0.745 * S,
        tankZ: -0.04 * S,
        panelX: 0.265 * S,
        panelY: 0.53 * S,
        panelZ: 0.02 * S,
        handleHingeY: 0.26 * S,
        handleHingeZ: 0.415 * S,
        mastX: 0.265 * S,
        mastZ: -0.355 * S,
        mastTopY: 1.38 * S
    });

    const matPrimary = makeMat('mat_gen_primary', 'primary_surface', {
        color: pal.primary, roughness: 0.36, metalness: 0.16, hdrMetalness: 0.32, clearcoat: 0.24, microKind: 'panel_lines'
    });
    const matCage = makeMat('mat_gen_cage', 'secondary_trim', {
        color: pal.cage, roughness: 0.48, metalness: 0.38, hdrMetalness: 0.65
    });
    const matEngine = makeMat('mat_gen_engine', 'metal_hardware', {
        color: pal.engine, roughness: 0.44, metalness: 0.48, hdrMetalness: 0.78, microKind: 'panel_lines'
    });
    const matSteel = makeMat('mat_gen_steel', 'metal_hardware', {
        color: '#C2CCD6', roughness: 0.22, metalness: 0.56, hdrMetalness: 0.90
    });
    const matBrass = makeMat('mat_gen_brass', 'metal_hardware', {
        color: '#D4A24C', roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
    });
    const matRotor = makeMat('mat_gen_rotor', 'metal_hardware', {
        color: '#D4A24C', roughness: 0.22, metalness: 0.56, hdrMetalness: 0.90, aoAxis: 'radial_z'
    });
    const matTire = makeMat('mat_gen_tire', 'secondary_trim', {
        color: '#22262D', roughness: 0.88, metalness: 0.02, microKind: 'rubber', aoAxis: 'radial_x'
    });
    const matRim = makeMat('mat_gen_rim', 'metal_hardware', {
        color: '#B8C4D0', roughness: 0.26, metalness: 0.54, hdrMetalness: 0.86, aoAxis: 'radial_x'
    });
    const matRubber = makeMat('mat_gen_rubber', 'secondary_trim', {
        color: '#262A32', roughness: 0.86, metalness: 0.02, microKind: 'knurled_grip'
    });
    const matFuelCan = makeMat('mat_gen_fuelcan', 'cloth_accent', {
        color: pal.fuelCan, roughness: 0.46, metalness: 0.04
    });
    const matGlow = makeMat('mat_gen_beacon', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });
    const matLampCore = makeMat('mat_gen_lamp_core', 'emissive_core', {
        color: '#FFF6E5', roughness: 0.10, metalness: 0.06,
        emissive: '#FFF2CC', emissiveIntensity: nightMode ? 2.1 : 0.22,
        dayEmissive: '#FFF2CC', dayEmissiveIntensity: 0.22,
        nightEmissive: '#FFF2CC', nightEmissiveIntensity: 2.1
    });
    const matGlass = makeMat('mat_gen_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.14, transparent: true, opacity: 0.34, depthWrite: false
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.hazard_yellow;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_gen_primary) matByName.mat_gen_primary.color.set(p.primary);
        if (matByName.mat_gen_cage) matByName.mat_gen_cage.color.set(p.cage);
        if (matByName.mat_gen_engine) matByName.mat_gen_engine.color.set(p.engine);
        if (matByName.mat_gen_fuelcan) matByName.mat_gen_fuelcan.color.set(p.fuelCan);
        if (matByName.mat_gen_beacon) {
            matByName.mat_gen_beacon.color.set(g);
            setDayEmissive(matByName.mat_gen_beacon, g, 0.28);
            setNightEmissive(matByName.mat_gen_beacon, g, 1.65);
        }
    });

    // 1. Primary Cart Deck, Front Rubber Feet & Rear Axle Bridge
    const deck = markNamedPart(makeMesh('gen_cart_deck', bakeConvexEdgeHighlight(makeRoundedBox(L.deckW, L.deckH, L.deckD, 0.016 * S, 2, 2.55)), matCage));
    deck.position.set(0, L.deckY, 0);
    animGroup.add(deck);

    const footPadGeo = makeRoundedBox(0.11 * S, 0.042 * S, 0.11 * S, 0.012 * S, 2, 2.5);
    const footLegGeo = makeRoundedBox(0.056 * S, 0.20 * S, 0.056 * S, 0.012 * S, 1, 2.5);
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const leg = makeMesh(`gen_front_leg_${tag}`, footLegGeo, matCage);
        leg.position.set(sx * 0.225 * S, 0.135 * S, 0.315 * S);
        const pad = makeMesh(`gen_front_foot_${tag}`, footPadGeo, matRubber);
        pad.position.set(sx * 0.225 * S, 0.021 * S, 0.315 * S);
        animGroup.add(leg, pad);
    }
    footPadGeo.dispose();
    footLegGeo.dispose();

    const axleShaft = makeStrutBetween('gen_rear_axle', [-L.wheelX, L.rWheel, L.wheelZ], [L.wheelX, L.rWheel, L.wheelZ], L.rAxle, matSteel, { embed: 0.025 * S, radialSeg: 12, parent: animGroup });
    markNamedPart(axleShaft);

    const bracketGeo = makeRoundedBox(0.048 * S, 0.088 * S, 0.095 * S, 0.010 * S, 1, 2.5);
    for (const sx of [-1, 1]) {
        const brk = makeMesh(`gen_axle_bracket_${sx > 0 ? 'l' : 'r'}`, bracketGeo, matCage);
        brk.position.set(sx * 0.255 * S, 0.215 * S, L.wheelZ);
        animGroup.add(brk);
    }
    bracketGeo.dispose();

    // 2. Pneumatic Rear Wheels (Zeroed wheel_*_pivot, geometry-local radial_x AO)
    const tireLathe = makeLatheProfile([
        [0.105 * S, -L.tireW * 0.44], [0.165 * S, -L.tireW * 0.50], [L.rWheel, -L.tireW * 0.34],
        [L.rWheel, L.tireW * 0.34], [0.165 * S, L.tireW * 0.50], [0.105 * S, L.tireW * 0.44],
        [0.105 * S, -L.tireW * 0.44]
    ], 22);
    tireLathe.rotateZ(Math.PI * 0.5);
    const rimLathe = makeLatheProfile([
        [0, -L.tireW * 0.38], [0.112 * S, -L.tireW * 0.38], [0.112 * S, L.tireW * 0.38], [0, L.tireW * 0.38]
    ], 16);
    rimLathe.rotateZ(Math.PI * 0.5);
    const hubCapGeo = makeLatheProfile([
        [0, -0.056 * S], [0.042 * S, -0.056 * S], [0.042 * S, 0.056 * S], [0, 0.056 * S]
    ], 12);
    hubCapGeo.rotateZ(Math.PI * 0.5);
    const treadGeo = makeRoundedBox(L.tireW * 0.78, 0.016 * S, 0.028 * S, 0.004 * S, 1, 2.4);

    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const wPivot = markNamedPart(mountPivotAtLocal(`wheel_${tag}_pivot`, animGroup, [sx * L.wheelX, L.rWheel, L.wheelZ], {
            role: 'wheel_roll', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-360, 360] }
        }));
        wPivot.add(makeMesh(`gen_wheel_tire_${tag}`, tireLathe, matTire));
        wPivot.add(makeMesh(`gen_wheel_rim_${tag}`, rimLathe, matRim));
        wPivot.add(makeMesh(`gen_wheel_hub_${tag}`, hubCapGeo, matBrass));
        for (let t = 0; t < 10; t++) {
            const ang = (t / 10) * Math.PI * 2;
            const lug = makeMesh(`gen_wheel_lug_${tag}_${t + 1}`, treadGeo, matTire);
            lug.position.set(0, Math.cos(ang) * (L.rWheel - 0.004 * S), Math.sin(ang) * (L.rWheel - 0.004 * S));
            lug.rotation.x = ang;
            wPivot.add(lug);
        }
    }
    tireLathe.dispose();
    rimLathe.dispose();
    hubCapGeo.dispose();
    treadGeo.dispose();

    // 3. Tubular Roll-Cage Frame
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const xPos = sx * L.cageHalfW;
        const hoopGeo = makeTaperedTube([
            [xPos, L.deckY, L.cageHalfD],
            [xPos, L.cageTopY - 0.07 * S, L.cageHalfD],
            [xPos, L.cageTopY, L.cageHalfD - 0.07 * S],
            [xPos, L.cageTopY, -L.cageHalfD + 0.07 * S],
            [xPos, L.cageTopY - 0.07 * S, -L.cageHalfD],
            [xPos, L.deckY, -L.cageHalfD]
        ], L.rTube, 28, 10);
        animGroup.add(markNamedPart(makeMesh(`gen_rollcage_hoop_${tag}`, hoopGeo, matCage)));
        hoopGeo.dispose();
    }

    const crossBars = [
        ['gen_cage_top_front', [-L.cageHalfW, L.cageTopY, L.cageHalfD - 0.07 * S], [L.cageHalfW, L.cageTopY, L.cageHalfD - 0.07 * S]],
        ['gen_cage_top_rear', [-L.cageHalfW, L.cageTopY, -L.cageHalfD + 0.07 * S], [L.cageHalfW, L.cageTopY, -L.cageHalfD + 0.07 * S]],
        ['gen_cage_mid_rear', [-L.cageHalfW, 0.56 * S, -L.cageHalfD], [L.cageHalfW, 0.56 * S, -L.cageHalfD]],
        ['gen_cage_mid_front', [-L.cageHalfW, 0.67 * S, L.cageHalfD], [L.cageHalfW, 0.67 * S, L.cageHalfD]]
    ];
    for (const [bName, pA, pB] of crossBars) {
        makeStrutBetween(bName, pA, pB, L.rTube * 0.88, matCage, { embed: 0.015 * S, radialSeg: 10, parent: animGroup });
    }

    const cornerCollarGeo = makeRoundedBox(0.056 * S, 0.056 * S, 0.056 * S, 0.012 * S, 1, 2.5);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const collar = makeMesh(`gen_cage_collar_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, cornerCollarGeo, matPrimary);
            collar.position.set(sx * L.cageHalfW, L.cageTopY - 0.02 * S, sz * (L.cageHalfD - 0.045 * S));
            animGroup.add(collar);
        }
    }
    cornerCollarGeo.dispose();

    // 4. Engine Block, Finned Cylinder Head, Alternator Drum & Exhaust Muffler
    const mountGeo = makeRoundedBox(0.065 * S, 0.042 * S, 0.065 * S, 0.010 * S, 1, 2.4);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const mnt = makeMesh(`gen_vib_mount_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, mountGeo, matRubber);
            mnt.position.set(sx * 0.14 * S, L.deckTopY + 0.018 * S, sz * 0.16 * S);
            animGroup.add(mnt);
        }
    }
    mountGeo.dispose();

    const crankcase = markNamedPart(makeMesh('gen_engine_crankcase', bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.28 * S, 0.30 * S, 0.026 * S, 2, 2.5)), matEngine));
    crankcase.position.set(0, 0.43 * S, -0.09 * S);
    animGroup.add(crankcase);

    const cylGroup = makeGroup('gen_cylinder_assembly');
    cylGroup.position.set(-0.08 * S, 0.56 * S, -0.10 * S);
    cylGroup.rotation.z = 0.32;
    const cylCore = makeMesh('gen_cylinder_core', makeRoundedBox(0.15 * S, 0.18 * S, 0.16 * S, 0.018 * S, 1, 2.5), matEngine);
    cylGroup.add(cylCore);
    const finGeo = makeRoundedBox(0.19 * S, 0.016 * S, 0.20 * S, 0.005 * S, 1, 2.5);
    for (let f = 0; f < 4; f++) {
        const fin = makeMesh(`gen_cyl_fin_${f + 1}`, finGeo, matSteel);
        fin.position.set(0, -0.05 * S + f * 0.036 * S, 0);
        cylGroup.add(fin);
    }
    finGeo.dispose();
    const valveCover = makeMesh('gen_valve_cover', makeRoundedBox(0.165 * S, 0.055 * S, 0.175 * S, 0.016 * S, 2, 2.5), matSteel);
    valveCover.position.set(0, 0.105 * S, 0);
    cylGroup.add(valveCover);
    animGroup.add(cylGroup);

    const altDrumGeo = makeLatheProfile([
        [0, 0], [0.165 * S, 0], [0.175 * S, 0.03 * S], [0.175 * S, 0.24 * S], [0.16 * S, 0.27 * S], [0, 0.27 * S]
    ], 20);
    altDrumGeo.rotateX(Math.PI * 0.5);
    const altDrum = markNamedPart(makeMesh('gen_alternator_drum', bakeConvexEdgeHighlight(altDrumGeo), matEngine));
    altDrum.position.set(0, L.rotorY, 0.04 * S);
    animGroup.add(altDrum);
    altDrumGeo.dispose();

    const altBandGeo = new THREE.TorusGeometry(0.178 * S, 0.014 * S, 8, 20);
    for (const zOff of [0.11 * S, 0.22 * S]) {
        const band = makeMesh(`gen_alt_band_${zOff > 0.15 * S ? 'f' : 'r'}`, altBandGeo, matPrimary);
        band.position.set(0, L.rotorY, zOff);
        animGroup.add(band);
    }
    altBandGeo.dispose();

    // Exhaust Muffler & Curved Tailpipe (-X, -Z for back_34 richness)
    const muffler = markNamedPart(makeMesh('gen_exhaust_muffler', bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.19 * S, 0.21 * S, 0.022 * S, 2, 2.5)), matCage));
    muffler.position.set(-0.21 * S, 0.54 * S, -0.22 * S);
    animGroup.add(muffler);

    const exhaustPipeGeo = makeTaperedTube([
        [-0.21 * S, 0.56 * S, -0.31 * S],
        [-0.25 * S, 0.55 * S, -0.38 * S],
        [-0.31 * S, 0.52 * S, -0.41 * S]
    ], [0.026 * S, 0.024 * S, 0.028 * S], 12, 10);
    animGroup.add(makeMesh('gen_exhaust_pipe', exhaustPipeGeo, matSteel));
    exhaustPipeGeo.dispose();

    // 12V Starter Battery on Rear Deck (-Z)
    const battery = markNamedPart(makeMesh('gen_starter_battery', makeRoundedBox(0.24 * S, 0.15 * S, 0.15 * S, 0.016 * S, 2, 2.5), matRubber));
    battery.position.set(0.08 * S, L.deckTopY + 0.072 * S, -0.31 * S);
    animGroup.add(battery);
    const termGeo = makeRoundedBox(0.028 * S, 0.032 * S, 0.028 * S, 0.006 * S, 1, 2.4);
    const termPos = makeMesh('gen_batt_term_pos', termGeo, matFuelCan);
    termPos.position.set(0.14 * S, L.deckTopY + 0.155 * S, -0.31 * S);
    const termNeg = makeMesh('gen_batt_term_neg', termGeo, matSteel);
    termNeg.position.set(0.02 * S, L.deckTopY + 0.155 * S, -0.31 * S);
    animGroup.add(termPos, termNeg);
    termGeo.dispose();

    // 5. Concentric Spinning Cooling Fan Rotor (rotor_pivot centered at local [0, 0, 0])
    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, L.rotorY, L.rotorZ], {
        role: 'cooling_rotor', order: 'XYZ', axes: ['z'],
        limitsDeg: { z: [-360, 360] }, idleMotion: { spinRpm: 160, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const hubGeo = makeLatheProfile([
        [0, -0.026 * S], [L.rHub, -0.026 * S], [L.rHub * 0.92, 0.026 * S], [0, 0.026 * S]
    ], 14);
    hubGeo.rotateX(Math.PI * 0.5);
    rotorPivot.add(makeMesh('gen_rotor_hub', hubGeo, matRotor));
    hubGeo.dispose();

    const bladeGeo = makeRoundedBox(0.034 * S, L.rRotor * 0.76, 0.012 * S, 0.004 * S, 1, 2.4);
    for (let i = 0; i < L.bladeCount; i++) {
        const ang = (i / L.bladeCount) * Math.PI * 2;
        const bWrap = makeGroup(`gen_blade_wrap_${i + 1}`);
        bWrap.rotation.z = ang;
        const blade = makeMesh(`gen_rotor_blade_${i + 1}`, bladeGeo, matRotor);
        blade.position.set(0, L.rHub + L.rRotor * 0.33, 0);
        blade.rotation.y = 0.42;
        bWrap.add(blade);
        rotorPivot.add(bWrap);
    }
    bladeGeo.dispose();

    const rotorRingGeo = new THREE.TorusGeometry(L.rRotor * 0.96, 0.011 * S, 8, 22);
    rotorPivot.add(makeMesh('gen_rotor_ring', rotorRingGeo, matRotor));
    rotorRingGeo.dispose();

    // Protective Fan Shroud Guard (mounted on animGroup clear of spinning blades)
    const guardRingGeo = new THREE.TorusGeometry(0.168 * S, 0.012 * S, 8, 22);
    const guardRing = makeMesh('gen_fan_guard_ring', guardRingGeo, matCage);
    guardRing.position.set(0, L.rotorY, L.rotorZ + 0.042 * S);
    animGroup.add(guardRing);
    guardRingGeo.dispose();

    for (let g = 0; g < 4; g++) {
        const ang = (g / 4) * Math.PI * 2 + Math.PI * 0.25;
        const gx = Math.cos(ang) * 0.168 * S;
        const gy = L.rotorY + Math.sin(ang) * 0.168 * S;
        makeStrutBetween(`gen_fan_guard_leg_${g + 1}`, [gx, gy, L.rotorZ - 0.03 * S], [gx, gy, L.rotorZ + 0.042 * S], 0.009 * S, matCage, { embed: 0.012 * S, radialSeg: 8, parent: animGroup });
    }

    // 6. Sculpted Top Fuel Tank, Asymmetric Brass Cap & Top-Down Fuel Gauge
    const tank = markNamedPart(makeMesh('gen_fuel_tank', bakeConvexEdgeHighlight(makeRoundedBox(L.tankW, L.tankH, L.tankD, 0.036 * S, 2, 2.55)), matPrimary));
    tank.position.set(0, L.tankY, L.tankZ);
    animGroup.add(tank);

    const fuelCapGeo = makeLatheProfile([
        [0, 0], [0.056 * S, 0], [0.056 * S, 0.022 * S], [0.046 * S, 0.026 * S], [0.046 * S, 0.046 * S], [0, 0.046 * S]
    ], 14);
    const fuelCap = markNamedPart(makeMesh('gen_fuel_cap', fuelCapGeo, matBrass));
    fuelCap.position.set(0.125 * S, L.tankY + L.tankH * 0.48, L.tankZ + 0.11 * S);
    animGroup.add(fuelCap);
    fuelCapGeo.dispose();

    const fuelGaugeBezel = makeMesh('gen_fuel_gauge_bezel', makeLatheProfile([[0, 0], [0.054 * S, 0], [0.054 * S, 0.018 * S], [0, 0.018 * S]], 16), matCage);
    fuelGaugeBezel.position.set(-0.115 * S, L.tankY + L.tankH * 0.48, L.tankZ + 0.10 * S);
    animGroup.add(fuelGaugeBezel);

    const matFuelDial = makeCanvasDecal('mat_gen_fuel_dial', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#181C24';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.41, 0, Math.PI * 2); ctx2d.stroke();
        ctx2d.strokeStyle = '#E8A825';
        ctx2d.lineWidth = 14;
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.30, Math.PI * 0.85, Math.PI * 1.95); ctx2d.stroke();
        ctx2d.strokeStyle = '#FF3B6B';
        ctx2d.lineWidth = 12;
        ctx2d.beginPath(); ctx2d.moveTo(w * 0.5, h * 0.5); ctx2d.lineTo(w * 0.72, h * 0.30); ctx2d.stroke();
        ctx2d.fillStyle = '#FFFFFF';
        ctx2d.font = 'bold 42px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('F', w * 0.76, h * 0.68, w * 0.25);
        ctx2d.fillText('E', w * 0.24, h * 0.68, w * 0.25);
    }, { width: 256, height: 256, clipCircle: true });
    mountSurfaceDecal('gen_fuel_gauge_dial', fuelGaugeBezel, matFuelDial, [0.088 * S, 0.088 * S], { face: '+y', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup });

    const matHazardBanner = makeCanvasDecal('mat_gen_hazard_banner', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1E232B';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = '#E8A825';
        for (let s = -h; s < w + h; s += 56) {
            ctx2d.beginPath();
            ctx2d.moveTo(s, 0); ctx2d.lineTo(s + 26, 0);
            ctx2d.lineTo(s - 14, h * 0.28); ctx2d.lineTo(s - 40, h * 0.28);
            ctx2d.closePath(); ctx2d.fill();
        }
        ctx2d.fillStyle = '#FFF6E5';
        ctx2d.font = 'bold 58px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('6500W', w * 0.5, h * 0.74, w * 0.86);
    }, { width: 512, height: 192 });
    mountSurfaceDecal('gen_tank_stencil_front', tank, matHazardBanner, [0.32 * S, 0.10 * S], { face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup });
    mountSurfaceDecal('gen_tank_stencil_rear', tank, matHazardBanner, [0.32 * S, 0.10 * S], { face: '-z', surfaceOffset: 0.0045 * S, parent: animGroup });

    // 7. Side-Mounted Recessed Control Panel (+X hero face)
    const panelBoxGeo = makeRecessedPanel(0.085 * S, 0.26 * S, 0.36 * S, 0.024 * S, 0.022 * S, 0.008 * S, { upAxis: '+x' });
    const panelBox = markNamedPart(makeMesh('gen_control_panel', bakeConvexEdgeHighlight(panelBoxGeo), matCage));
    panelBox.position.set(L.panelX, L.panelY, L.panelZ);
    animGroup.add(panelBox);
    panelBoxGeo.dispose();

    const matPanelUi = makeCanvasDecal('mat_gen_panel_ui', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#141820';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = '#0D2229';
        ctx2d.fillRect(28, 26, w * 0.48, h * 0.38);
        ctx2d.strokeStyle = '#38BDF8';
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(28, 26, w * 0.48, h * 0.38);
        ctx2d.fillStyle = '#00E5FF';
        ctx2d.font = 'bold 58px monospace';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('230V', 28 + w * 0.24, 96, w * 0.44);
        ctx2d.fillStyle = '#A7F3D0';
        ctx2d.font = 'bold 28px sans-serif';
        ctx2d.fillText('50Hz  OK', 28 + w * 0.24, 134, w * 0.44);
        ctx2d.fillStyle = '#E8A825';
        ctx2d.fillRect(28, h * 0.56, w - 56, 10);
        ctx2d.fillStyle = '#DCE4EC';
        ctx2d.font = 'bold 28px sans-serif';
        ctx2d.textAlign = 'left';
        ctx2d.fillText('AC OUT  16A', 30, h * 0.84, w * 0.55);
    }, {
        width: 512, height: 320,
        dayEmissive: '#00E5FF', dayEmissiveIntensity: 0.22,
        nightEmissive: '#00E5FF', nightEmissiveIntensity: 1.15
    });
    mountSurfaceDecal('gen_panel_screen', panelBox, matPanelUi, [0.27 * S, 0.17 * S], {
        face: '+x', insideRecess: true, recessDepth: 0.022 * S, surfaceOffset: 0.004 * S, parent: animGroup
    });

    // Industrial AC Outlet Collars + Main Breaker Toggle + Status Beacon
    const outletGeo = makeLatheProfile([[0, 0], [0.028 * S, 0], [0.028 * S, 0.026 * S], [0.022 * S, 0.026 * S], [0.022 * S, 0.008 * S], [0, 0.008 * S]], 12);
    outletGeo.rotateZ(-Math.PI * 0.5);
    for (const zOff of [-0.075 * S, 0.015 * S]) {
        const outlet = makeMesh(`gen_ac_outlet_${zOff > 0 ? 'f' : 'r'}`, outletGeo, matBrass);
        outlet.position.set(L.panelX + 0.024 * S, L.panelY - 0.055 * S, L.panelZ + zOff);
        animGroup.add(outlet);
    }
    outletGeo.dispose();

    const breaker = makeMesh('gen_main_breaker', makeRoundedBox(0.032 * S, 0.052 * S, 0.038 * S, 0.007 * S, 1, 2.4), matFuelCan);
    breaker.position.set(L.panelX + 0.034 * S, L.panelY + 0.045 * S, L.panelZ - 0.105 * S);
    animGroup.add(breaker);

    const beaconBase = makeMesh('gen_beacon_base', makeLatheProfile([[0, 0], [0.034 * S, 0], [0.030 * S, 0.028 * S], [0, 0.028 * S]], 12), matCage);
    beaconBase.position.set(L.panelX, L.panelY + 0.128 * S, L.panelZ + 0.11 * S);
    const beaconDome = makeMesh('gen_status_beacon', new THREE.SphereGeometry(0.028 * S, 10, 8), matGlow, false);
    beaconDome.position.set(L.panelX, L.panelY + 0.162 * S, L.panelZ + 0.11 * S);
    animGroup.add(beaconBase, beaconDome);

    // 8. Front Hinged Folding Pull Handle (Zeroed handle_pivot + offset group)
    const handlePivot = markNamedPart(mountPivotAtLocal('handle_pivot', animGroup, [0, L.handleHingeY, L.handleHingeZ], {
        role: 'hinge_handle', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-75, 15] }
    }));
    const handleOffset = makeOffsetGroup(handlePivot, 'handle_offset', { rot: [-0.62, 0, 0] });

    const hArmLen = 0.44 * S;
    const hHalfW = 0.195 * S;
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const hingeKnuckle = makeMesh(`gen_handle_hinge_${tag}`, makeRoundedBox(0.042 * S, 0.048 * S, 0.048 * S, 0.010 * S, 1, 2.5), matSteel);
        hingeKnuckle.position.set(sx * hHalfW, 0, 0);
        handleOffset.add(hingeKnuckle);
        makeStrutBetween(`gen_handle_arm_${tag}`, [sx * hHalfW, 0, 0], [sx * hHalfW, 0, hArmLen], 0.016 * S, matCage, { embed: 0.015 * S, radialSeg: 10, parent: handleOffset });
    }
    const gripGeo = makeLatheProfile([
        [0, -hHalfW - 0.018 * S], [0.024 * S, -hHalfW - 0.018 * S], [0.028 * S, -hHalfW + 0.02 * S],
        [0.028 * S, hHalfW - 0.02 * S], [0.024 * S, hHalfW + 0.018 * S], [0, hHalfW + 0.018 * S]
    ], 14);
    gripGeo.rotateZ(Math.PI * 0.5);
    const gripBar = markNamedPart(makeMesh('gen_handle_grip', gripGeo, matRubber));
    gripBar.position.set(0, 0, hArmLen);
    handleOffset.add(gripBar);
    gripGeo.dispose();

    // 9. Optional Asymmetric Side Fuel Jerrycan Rack (structure knob: hasFuelCan)
    if (L.hasFuelCan) {
        const canRack = makeMesh('gen_fuelcan_tray', makeRoundedBox(0.16 * S, 0.036 * S, 0.24 * S, 0.008 * S, 1, 2.5), matCage);
        canRack.position.set(-L.cageHalfW - 0.065 * S, 0.37 * S, 0.09 * S);
        animGroup.add(canRack);
        makeStrutBetween('gen_fuelcan_brace', [-L.cageHalfW + 0.02 * S, 0.36 * S, 0.09 * S], [-L.cageHalfW - 0.09 * S, 0.36 * S, 0.09 * S], 0.015 * S, matCage, { embed: 0.015 * S, radialSeg: 8, parent: animGroup });

        const jerrycan = markNamedPart(makeMesh('gen_spare_fuelcan', bakeConvexEdgeHighlight(makeRoundedBox(0.13 * S, 0.26 * S, 0.20 * S, 0.022 * S, 2, 2.5)), matFuelCan));
        jerrycan.position.set(-L.cageHalfW - 0.072 * S, 0.515 * S, 0.09 * S);
        animGroup.add(jerrycan);

        const canSpout = makeMesh('gen_fuelcan_spout', makeLatheProfile([[0, 0], [0.024 * S, 0], [0.024 * S, 0.036 * S], [0, 0.036 * S]], 10), matBrass);
        canSpout.position.set(-L.cageHalfW - 0.072 * S, 0.642 * S, 0.14 * S);
        const canStrap = makeMesh('gen_fuelcan_strap', makeRoundedBox(0.148 * S, 0.032 * S, 0.215 * S, 0.006 * S, 1, 2.4), matRubber);
        canStrap.position.set(-L.cageHalfW - 0.072 * S, 0.52 * S, 0.09 * S);
        animGroup.add(canSpout, canStrap);
    }

    // 10. Optional Telescoping Work-Light Mast (structure knob: hasWorkLight)
    let mastGroup = null;
    if (L.hasWorkLight) {
        mastGroup = makeGroup('gen_worklight_assembly');
        const mastBase = makeMesh('gen_mast_clamp', makeRoundedBox(0.075 * S, 0.09 * S, 0.075 * S, 0.014 * S, 1, 2.5), matPrimary);
        mastBase.position.set(L.mastX, L.cageTopY - 0.02 * S, L.mastZ);
        mastGroup.add(mastBase);

        makeStrutBetween('gen_mast_pole', [L.mastX, L.deckTopY, L.mastZ], [L.mastX, L.mastTopY - 0.06 * S, L.mastZ], [0.019 * S, 0.015 * S], matSteel, { embed: 0.02 * S, radialSeg: 10, parent: mastGroup });

        const lampHead = makeGroup('gen_floodlight_head');
        lampHead.position.set(L.mastX, L.mastTopY, L.mastZ);
        lampHead.rotation.x = 0.24;
        const lampBody = markNamedPart(makeMesh('gen_lamp_housing', bakeConvexEdgeHighlight(makeRoundedBox(0.22 * S, 0.14 * S, 0.095 * S, 0.020 * S, 2, 2.5)), matPrimary));
        const lampEmitter = makeMesh('gen_lamp_emitter', makeRoundedBox(0.175 * S, 0.098 * S, 0.016 * S, 0.006 * S, 1, 2.4), matLampCore, false);
        lampEmitter.position.set(0, 0, 0.044 * S);
        const lampLens = makeMesh('gen_lamp_lens', makeRoundedBox(0.185 * S, 0.108 * S, 0.012 * S, 0.005 * S, 1, 2.4), matGlass, false);
        lampLens.position.set(0, 0, 0.056 * S);
        lampHead.add(lampBody, lampEmitter, lampLens);
        mastGroup.add(lampHead);
        animGroup.add(mastGroup);
    }

    // 11. Standard Sockets & Tight Analytical Colliders
    addSocket('port_a', animGroup, [L.panelX + 0.05 * S, L.panelY - 0.055 * S, L.panelZ - 0.03 * S], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [-0.31 * S, 0.52 * S, -0.41 * S], [0, Math.PI, 0], { accepts: ['pipe_port'] });
    addSocket('status_fx', animGroup, [L.panelX, L.panelY + 0.19 * S, L.panelZ + 0.11 * S], [0, 0, 0], { accepts: ['vfx_status'] });

    addAutoCollider([deck, tank, crankcase, altDrum, panelBox], { name: 'col_gen_body', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider(handleOffset, { name: 'col_gen_handle', type: 'box', parentNode: handleOffset, layer: 'mechanism' });
    if (mastGroup) {
        addAutoCollider(mastGroup, { name: 'col_gen_worklight', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    }

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}