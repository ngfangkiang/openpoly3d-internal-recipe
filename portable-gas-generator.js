// Asset: portable_gas_generator | Pack: factory_pack | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16C_precision_machinery | Rig: rotary_mechanism | License: MIT

export const meta = {
    id: 'portable_gas_generator',
    name: 'Portable Gas Generator',
    pack: 'factory_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: {
        surface: 'floor',
        clearanceRadius: 0.72,
        canStackOnTop: false,
        defaultForwardAxis: '+Z',
        upAxis: '+Y'
    },
    affordances: ['rotary_machinery', 'power_supply', 'portable_equipment', 'pipe_ports'],
    sceneTags: ['generator', 'portable', 'gas', 'factory', 'machinery', 'industrial', 'power', 'construction', 'emergency'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'safety_yellow', options: ['safety_yellow', 'rescue_red', 'industrial_blue'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        fanBladeCount: { type: 'number', group: 'proportion', default: 8, min: 6, max: 12, step: 2 },
        hasWheelKit: { type: 'boolean', group: 'structure', default: true },
        hasExhaustGuard: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Jobsite Yellow 5500W',
            values: { colorway: 'safety_yellow', accentColor: '', fanBladeCount: 8, hasWheelKit: true, hasExhaustGuard: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Skid Blue',
            values: { colorway: 'industrial_blue', accentColor: '', fanBladeCount: 6, hasWheelKit: false, hasExhaustGuard: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Heavy Rescue Red 12-Blade',
            values: { colorway: 'rescue_red', accentColor: '', fanBladeCount: 12, hasWheelKit: true, hasExhaustGuard: true, nightMode: false, scale: 1.18 }
        },
        night_or_state: {
            label: 'Night Active Power Rig',
            values: { colorway: 'safety_yellow', accentColor: '#00E5FF', fanBladeCount: 10, hasWheelKit: true, hasExhaustGuard: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Stationary Guarded Red',
            values: { colorway: 'rescue_red', accentColor: '#FF9E2C', fanBladeCount: 8, hasWheelKit: false, hasExhaustGuard: true, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['heavy_air_compressor', 'mobile_floodlight_tower', 'industrial_cable_reel', 'fuel_jerrycan_crate'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, lodSeg,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        inferHeroMechVehicleRoleProfile, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['safety_yellow', 'rescue_red', 'industrial_blue'], 'safety_yellow');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const fanBladeCount = clampInt(options.fanBladeCount, 6, 12, 8);
    const hasWheelKit = options.hasWheelKit !== undefined ? Boolean(options.hasWheelKit) : true;
    const hasExhaustGuard = options.hasExhaustGuard !== undefined ? Boolean(options.hasExhaustGuard) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, fanBladeCount, hasWheelKit, hasExhaustGuard, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        subArchetype: '16C_precision_machinery',
        rigClass: 'rotary_mechanism',
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        safety_yellow: { tank: '#E5A823', frame: '#2E343E', shroud: '#C93B4B', glow: '#3FB950' },
        rescue_red: { tank: '#C93B4B', frame: '#2A3038', shroud: '#E5A823', glow: '#00E5FF' },
        industrial_blue: { tank: '#2F6FD6', frame: '#2C323B', shroud: '#D9534F', glow: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.safety_yellow;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        fanBladeCount,
        hasWheelKit,
        hasExhaustGuard,
        frameW: 0.86 * S,
        frameHalfW: 0.43 * S,
        frameD: 0.56 * S,
        frameHalfD: 0.28 * S,
        frameBotY: 0.125 * S,
        frameTopY: 0.60 * S,
        rTube: 0.021 * S,
        tankW: 0.76 * S,
        tankH: 0.145 * S,
        tankD: 0.46 * S,
        tankY: 0.555 * S,
        deckY: 0.145 * S,
        panelW: 0.42 * S,
        panelH: 0.29 * S,
        panelD: 0.075 * S,
        panelX: -0.18 * S,
        panelY: 0.315 * S,
        panelZ: 0.245 * S,
        rotorX: 0.21 * S,
        rotorY: 0.305 * S,
        rotorZ: 0.185 * S,
        rRotor: 0.115 * S,
        rShroud: 0.138 * S,
        altX: -0.17 * S,
        altY: 0.305 * S,
        altZ: -0.02 * S,
        rAlt: 0.118 * S,
        altLen: 0.28 * S,
        engX: 0.18 * S,
        engY: 0.29 * S,
        engZ: -0.01 * S,
        mufflerX: 0.18 * S,
        mufflerY: 0.37 * S,
        mufflerZ: -0.21 * S,
        rMuffler: 0.072 * S,
        rWheel: 0.125 * S,
        wheelW: 0.068 * S,
        wheelX: -0.455 * S,
        handleHingeY: 0.38 * S
    });

    const smooth = roleProfile.smoothness || 2.45;
    const matTank = makeMat('mat_gen_tank', 'primary_surface', {
        color: pal.tank, roughness: 0.36, metalness: 0.16,
        hdrClearcoat: 0.45, hdrClearcoatRoughness: 0.22,
        weathering: roleProfile.weatheringPreset || 'subtle'
    });
    const matFrame = makeMat('mat_gen_frame', 'secondary_trim', {
        color: pal.frame, roughness: 0.46, metalness: 0.44, hdrMetalness: 0.72,
        microKind: 'panel_lines'
    });
    const matShroud = makeMat('mat_gen_shroud', 'cloth_accent', {
        color: pal.shroud, roughness: 0.38, metalness: 0.14, hdrClearcoat: 0.35
    });
    const matEngine = makeMat('mat_gen_engine', 'metal_hardware', {
        color: '#3A414A', roughness: 0.44, metalness: 0.48, hdrMetalness: 0.80,
        microKind: 'panel_lines'
    });
    const matAlum = makeMat('mat_gen_alum', 'metal_hardware', {
        color: '#B8C4D0', roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matRotor = makeMat('mat_gen_rotor', 'metal_hardware', {
        color: '#D4DBE4', roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92,
        aoAxis: 'radial_z'
    });
    const matBrass = makeMat('mat_gen_brass', 'metal_hardware', {
        color: '#D4A24C', roughness: 0.24, metalness: 0.58, hdrMetalness: 0.90
    });
    const matRubber = makeMat('mat_gen_rubber', 'stone_mineral', {
        color: '#242830', roughness: 0.88, metalness: 0.02,
        microKind: 'rubber', aoAxis: 'radial_y'
    });
    const matWheelRim = makeMat('mat_gen_wheel_rim', 'metal_hardware', {
        color: '#C8D2DC', roughness: 0.28, metalness: 0.54, hdrMetalness: 0.86,
        aoAxis: 'radial_y'
    });
    const matCopper = makeMat('mat_gen_copper', 'metal_hardware', {
        color: '#B86B35', roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88
    });
    const matGlow = makeMat('mat_gen_beacon', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.30,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.30,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });
    const matRedSwitch = makeMat('mat_gen_switch_red', 'cloth_accent', {
        color: '#D63838', roughness: 0.34, metalness: 0.06
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.safety_yellow;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_gen_tank) matByName.mat_gen_tank.color.set(p.tank);
        if (matByName.mat_gen_frame) matByName.mat_gen_frame.color.set(p.frame);
        if (matByName.mat_gen_shroud) matByName.mat_gen_shroud.color.set(p.shroud);
        if (matByName.mat_gen_beacon) {
            matByName.mat_gen_beacon.color.set(g);
            setDayEmissive(matByName.mat_gen_beacon, g, 0.30);
            setNightEmissive(matByName.mat_gen_beacon, g, 1.55);
        }
        if (matByName.mat_gen_voltmeter) {
            setDayEmissive(matByName.mat_gen_voltmeter, '#FFF6E5', 0.12);
            setNightEmissive(matByName.mat_gen_voltmeter, g, 1.15);
        }
    });

    // 1. Tubular Steel Roll-Cage Frame
    const cornerR = 0.042 * S;
    for (const sgn of [-1, 1]) {
        const x = sgn * L.frameHalfW;
        const loopPts = [
            [x, L.frameBotY, L.frameHalfD - cornerR],
            [x, L.frameBotY + cornerR, L.frameHalfD],
            [x, L.frameTopY - cornerR, L.frameHalfD],
            [x, L.frameTopY, L.frameHalfD - cornerR],
            [x, L.frameTopY, -L.frameHalfD + cornerR],
            [x, L.frameTopY - cornerR, -L.frameHalfD],
            [x, L.frameBotY + cornerR, -L.frameHalfD],
            [x, L.frameBotY, -L.frameHalfD + cornerR]
        ];
        const loopGeo = makeTaperedTube(loopPts, L.rTube, lodSeg(36, 20), lodSeg(10, 6), { closed: true });
        animGroup.add(markNamedPart(makeMesh(`gen_frame_loop_${sgn > 0 ? 'l' : 'r'}`, loopGeo, matFrame)));
        loopGeo.dispose();
    }

    const railPositions = [
        ['bot_front', L.frameBotY, L.frameHalfD],
        ['bot_rear', L.frameBotY, -L.frameHalfD],
        ['top_front', L.frameTopY, L.frameHalfD],
        ['top_rear', L.frameTopY, -L.frameHalfD]
    ];
    for (const [tag, ry, rz] of railPositions) {
        makeStrutBetween(`gen_frame_rail_${tag}`, [-L.frameHalfW, ry, rz], [L.frameHalfW, ry, rz], L.rTube, matFrame, {
            embed: 0.014 * S, radialSeg: lodSeg(10, 6), parent: animGroup
        });
    }
    makeStrutBetween('gen_frame_mid_front', [0.04 * S, L.frameBotY, L.frameHalfD], [0.04 * S, L.frameTopY, L.frameHalfD], L.rTube * 0.78, matFrame, {
        embed: 0.012 * S, radialSeg: 8, parent: animGroup
    });
    makeStrutBetween('gen_frame_mid_rear', [-0.02 * S, L.frameBotY, -L.frameHalfD], [-0.02 * S, L.frameTopY, -L.frameHalfD], L.rTube * 0.78, matFrame, {
        embed: 0.012 * S, radialSeg: 8, parent: animGroup
    });

    // Heavy engine cradle deck + 4 rubber vibration mounts
    const deckGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.frameW - 0.04 * S, 0.032 * S, L.frameD - 0.08 * S, 0.008 * S, 2, smooth));
    const deckMesh = markNamedPart(makeMesh('gen_cradle_deck', deckGeo, matFrame));
    deckMesh.position.set(0, L.deckY, -0.01 * S);
    animGroup.add(deckMesh);
    deckGeo.dispose();

    const isoGeo = makeLatheProfile([[0, 0], [0.034 * S, 0], [0.028 * S, 0.038 * S], [0, 0.038 * S]], 10);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const iso = makeMesh(`gen_vib_mount_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, isoGeo, matRubber);
            iso.position.set(sx * 0.24 * S, L.deckY + 0.012 * S, sz * 0.14 * S);
            animGroup.add(iso);
        }
    }
    isoGeo.dispose();

    // 2. Top Sculpted Fuel Tank, Knurled Fuel Cap & Circular Fuel Gauge
    const tankGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.tankW, L.tankH, L.tankD, 0.036 * S, 3, smooth, 0.96));
    const tankMesh = markNamedPart(makeMesh('gen_fuel_tank', tankGeo, matTank));
    tankMesh.position.set(0, L.tankY, -0.005 * S);
    animGroup.add(tankMesh);
    tankGeo.dispose();

    const tankRibGeo = makeRoundedBox(L.tankW * 0.88, 0.022 * S, L.tankD + 0.016 * S, 0.008 * S, 1, 2.5);
    const tankRib = makeMesh('gen_tank_seam_rib', tankRibGeo, matFrame);
    tankRib.position.set(0, L.tankY - 0.022 * S, -0.005 * S);
    animGroup.add(tankRib);
    tankRibGeo.dispose();

    const capGeo = makeLatheProfile([
        [0, 0], [0.058 * S, 0], [0.058 * S, 0.018 * S], [0.048 * S, 0.022 * S],
        [0.052 * S, 0.048 * S], [0.044 * S, 0.056 * S], [0, 0.056 * S]
    ], lodSeg(16, 10));
    const fuelCap = markNamedPart(makeMesh('gen_fuel_cap', capGeo, matAlum));
    fuelCap.position.set(-0.20 * S, L.tankY + L.tankH * 0.5 - 0.008 * S, 0.05 * S);
    animGroup.add(fuelCap);
    capGeo.dispose();

    const fuelGaugeBezelGeo = makeLatheProfile([
        [0, 0], [0.042 * S, 0], [0.042 * S, 0.018 * S], [0.036 * S, 0.024 * S], [0, 0.024 * S]
    ], lodSeg(14, 10));
    const fuelGaugeBezel = makeMesh('gen_fuel_gauge_bezel', fuelGaugeBezelGeo, matBrass);
    fuelGaugeBezel.position.set(0.19 * S, L.tankY + L.tankH * 0.5 - 0.006 * S, 0.04 * S);
    animGroup.add(fuelGaugeBezel);
    fuelGaugeBezelGeo.dispose();

    const matFuelDial = makeCanvasDecal('mat_gen_fuel_dial', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#F5F0E1';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#20242C';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, Math.PI * 0.85, Math.PI * 2.15); ctx2d.stroke();
        ctx2d.fillStyle = '#C93B4B';
        ctx2d.fillRect(w * 0.14, h * 0.54, w * 0.14, h * 0.10);
        ctx2d.fillStyle = '#20242C';
        ctx2d.font = 'bold 34px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('E   F', w * 0.5, h * 0.80, w * 0.72);
        ctx2d.strokeStyle = '#D63838';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath(); ctx2d.moveTo(w * 0.5, h * 0.52); ctx2d.lineTo(w * 0.72, h * 0.26); ctx2d.stroke();
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.18 });
    mountSurfaceDecal('gen_fuel_gauge_dial', fuelGaugeBezel, matFuelDial, [0.064 * S, 0.064 * S], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0035 * S, parent: animGroup
    });

    const matTopSpec = makeCanvasDecal('mat_gen_top_spec', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1E232B';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = '#E5A823';
        ctx2d.fillRect(10, 10, w - 20, 42);
        ctx2d.fillStyle = '#181C24';
        ctx2d.font = 'bold 26px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('UNLEADED FUEL ONLY', w * 0.5, 40, w - 36);
        ctx2d.fillStyle = '#E8EEF5';
        ctx2d.font = 'bold 22px sans-serif';
        ctx2d.fillText('5500W SURGE / 4500W RATED', w * 0.5, 92, w - 36);
        ctx2d.fillStyle = '#FF9E2C';
        ctx2d.font = 'bold 18px sans-serif';
        ctx2d.fillText('STOP ENGINE BEFORE REFUELING', w * 0.5, 134, w - 36);
    }, { width: 512, height: 160, roughness: 0.34 });
    mountSurfaceDecal('gen_tank_spec_plate', tankMesh, matTopSpec, [0.34 * S, 0.105 * S], {
        face: '+y', offsetUV: [0, 0.09 * S], surfaceOffset: 0.0045 * S, parent: animGroup
    });

    // 3. Alternator Drum & Copper Stator Core (Left-Center)
    const altGeo = makeLatheProfile([
        [0, -L.altLen * 0.5],
        [L.rAlt * 0.88, -L.altLen * 0.5],
        [L.rAlt, -L.altLen * 0.42],
        [L.rAlt, L.altLen * 0.42],
        [L.rAlt * 0.90, L.altLen * 0.5],
        [0, L.altLen * 0.5]
    ], lodSeg(18, 12));
    altGeo.rotateZ(Math.PI * 0.5);
    const altMesh = markNamedPart(makeMesh('gen_alternator_drum', altGeo, matAlum));
    altMesh.position.set(L.altX, L.altY, L.altZ);
    animGroup.add(altMesh);
    altGeo.dispose();

    const altEndGeo = makeLatheProfile([
        [0, 0], [L.rAlt * 0.94, 0], [L.rAlt * 0.86, 0.045 * S], [L.rAlt * 0.55, 0.062 * S], [0, 0.062 * S]
    ], lodSeg(16, 10));
    altEndGeo.rotateZ(Math.PI * 0.5);
    const altEndCap = makeMesh('gen_alternator_endbell', altEndGeo, matEngine);
    altEndCap.position.set(L.altX - L.altLen * 0.5 + 0.008 * S, L.altY, L.altZ);
    animGroup.add(altEndCap);
    altEndGeo.dispose();

    const statorGeo = makeLatheProfile([
        [0, -0.055 * S], [L.rAlt + 0.006 * S, -0.055 * S], [L.rAlt + 0.006 * S, 0.055 * S], [0, 0.055 * S]
    ], lodSeg(16, 10));
    statorGeo.rotateZ(Math.PI * 0.5);
    const statorBand = makeMesh('gen_stator_coil_band', statorGeo, matCopper);
    statorBand.position.set(L.altX - 0.02 * S, L.altY, L.altZ);
    animGroup.add(statorBand);
    statorGeo.dispose();

    const altRibGeo = makeRoundedBox(0.22 * S, 0.018 * S, 0.022 * S, 0.005 * S, 1, 2.5);
    for (let i = 0; i < 6; i++) {
        const ang = (i / 6) * Math.PI * 2;
        const rib = makeMesh(`gen_alt_rib_${i + 1}`, altRibGeo, matAlum);
        rib.position.set(L.altX + 0.01 * S, L.altY + Math.sin(ang) * L.rAlt, L.altZ + Math.cos(ang) * L.rAlt);
        rib.rotation.x = -ang;
        animGroup.add(rib);
    }
    altRibGeo.dispose();

    // 4. 4-Stroke OHV Engine Block, Cooling Fins, Air Filter & Spark Plug (Right-Center)
    const crankGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.25 * S, 0.22 * S, 0.24 * S, 0.026 * S, 2, smooth));
    const crankMesh = markNamedPart(makeMesh('gen_engine_crankcase', crankGeo, matEngine));
    crankMesh.position.set(L.engX, L.engY, L.engZ);
    animGroup.add(crankMesh);
    crankGeo.dispose();

    const cylGroup = makeOffsetGroup(animGroup, 'gen_cylinder_head_group', { rot: [0, 0, -0.42], pos: [L.engX + 0.07 * S, L.engY + 0.11 * S, L.engZ] });
    const cylCoreGeo = makeRoundedBox(0.15 * S, 0.13 * S, 0.16 * S, 0.016 * S, 2, 2.5);
    cylGroup.add(makeMesh('gen_cylinder_barrel', cylCoreGeo, matEngine));
    cylCoreGeo.dispose();

    const finGeo = makeRoundedBox(0.185 * S, 0.012 * S, 0.195 * S, 0.004 * S, 1, 2.6);
    for (let f = 0; f < 5; f++) {
        const fin = makeMesh(`gen_cooling_fin_${f + 1}`, finGeo, matAlum);
        fin.position.set(0, -0.044 * S + f * 0.022 * S, 0);
        cylGroup.add(fin);
    }
    finGeo.dispose();

    const ohvGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.15 * S, 0.042 * S, 0.16 * S, 0.012 * S, 2, 2.4));
    const ohvCover = makeMesh('gen_ohv_valve_cover', ohvGeo, matAlum);
    ohvCover.position.set(0, 0.082 * S, 0);
    cylGroup.add(ohvCover);
    ohvGeo.dispose();

    const plugGeo = makeLatheProfile([[0, 0], [0.014 * S, 0], [0.011 * S, 0.042 * S], [0.016 * S, 0.058 * S], [0, 0.058 * S]], 8);
    const sparkPlug = makeMesh('gen_spark_plug', plugGeo, matRubber);
    sparkPlug.position.set(0.055 * S, 0.068 * S, 0.062 * S);
    sparkPlug.rotation.x = 0.5;
    cylGroup.add(sparkPlug);
    plugGeo.dispose();

    const airBoxGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.13 * S, 0.15 * S, 0.14 * S, 0.018 * S, 2, smooth));
    const airBox = markNamedPart(makeMesh('gen_air_filter_box', airBoxGeo, matRubber));
    airBox.position.set(L.engX + 0.17 * S, L.engY + 0.02 * S, L.engZ - 0.06 * S);
    animGroup.add(airBox);
    airBoxGeo.dispose();

    // 5. Spinning Cooling Flywheel / Fan (`rotor_pivot`) & Recoil Pull-Starter Shroud (Front-Right)
    const shroudBackGeo = makeLatheProfile([
        [0, 0], [L.rShroud, 0], [L.rShroud, 0.052 * S], [L.rShroud * 0.90, 0.066 * S], [0, 0.066 * S]
    ], lodSeg(20, 12));
    shroudBackGeo.rotateX(Math.PI * 0.5);
    const shroudHousing = markNamedPart(makeMesh('gen_recoil_shroud', shroudBackGeo, matShroud));
    shroudHousing.position.set(L.rotorX, L.rotorY, L.rotorZ - 0.062 * S);
    animGroup.add(shroudHousing);
    shroudBackGeo.dispose();

    const guardRingGeo = new THREE.TorusGeometry(L.rShroud * 0.94, 0.013 * S, 8, lodSeg(20, 14));
    const guardRing = makeMesh('gen_fan_guard_ring', guardRingGeo, matFrame);
    guardRing.position.set(L.rotorX, L.rotorY, L.rotorZ + 0.024 * S);
    animGroup.add(guardRing);
    guardRingGeo.dispose();

    const guardBarGeo = makeRoundedBox(L.rShroud * 1.84, 0.010 * S, 0.010 * S, 0.003 * S, 1, 2.5);
    for (let g = 0; g < 2; g++) {
        const bar = makeMesh(`gen_fan_guard_bar_${g + 1}`, guardBarGeo, matFrame);
        bar.position.set(L.rotorX, L.rotorY, L.rotorZ + 0.032 * S);
        bar.rotation.z = g * Math.PI * 0.5;
        animGroup.add(bar);
    }
    guardBarGeo.dispose();

    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [L.rotorX, L.rotorY, L.rotorZ], {
        role: 'vfx_spinner',
        order: 'XYZ',
        axes: ['z'],
        limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: 42, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));

    const rotorHubGeo = makeLatheProfile([
        [0, -0.028 * S], [0.044 * S, -0.028 * S], [0.048 * S, 0.012 * S], [0.032 * S, 0.026 * S], [0, 0.026 * S]
    ], lodSeg(14, 10));
    rotorHubGeo.rotateX(Math.PI * 0.5);
    rotorPivot.add(markNamedPart(makeMesh('gen_flywheel_hub', rotorHubGeo, matRotor)));
    rotorHubGeo.dispose();

    const bladeGeo = makeRoundedBox(0.026 * S, L.rRotor * 0.72, 0.010 * S, 0.003 * S, 1, 2.5);
    for (let b = 0; b < fanBladeCount; b++) {
        const ang = (b / fanBladeCount) * Math.PI * 2;
        const blade = makeMesh(`gen_cooling_blade_${b + 1}`, bladeGeo, matRotor);
        const rMid = L.rRotor * 0.56;
        blade.position.set(Math.cos(ang) * rMid, Math.sin(ang) * rMid, 0);
        blade.rotation.z = ang - Math.PI * 0.5;
        blade.rotation.y = 0.36;
        rotorPivot.add(blade);
    }
    bladeGeo.dispose();

    // T-Grip Pull-Starter Handle tucked on side of shroud
    const pullCord = makeStrutBetween('gen_pull_starter_cord', [L.rotorX + L.rShroud * 0.72, L.rotorY + 0.06 * S, L.rotorZ - 0.01 * S], [L.rotorX + L.rShroud * 1.05, L.rotorY + 0.11 * S, L.rotorZ + 0.015 * S], 0.008 * S, matRubber, {
        embed: 0.006 * S, radialSeg: 6, parent: animGroup
    });
    const pullGripGeo = makeRoundedBox(0.085 * S, 0.026 * S, 0.028 * S, 0.010 * S, 2, 2.4);
    const pullGrip = makeMesh('gen_pull_starter_grip', pullGripGeo, matRubber);
    pullGrip.position.set(L.rotorX + L.rShroud * 1.08, L.rotorY + 0.115 * S, L.rotorZ + 0.018 * S);
    pullGrip.rotation.z = -0.35;
    animGroup.add(pullGrip);
    pullGripGeo.dispose();

    // 6. Front Recessed Control Panel, Voltmeter Gauge, AC Outlets & Status LED
    const panelGeo = makeRecessedPanel(L.panelW, L.panelH, L.panelD, 0.022 * S, 0.016 * S, 0.008 * S, { face: '+z' });
    const panelHousing = markNamedPart(makeMesh('gen_control_panel_housing', panelGeo, matFrame));
    panelHousing.position.set(L.panelX, L.panelY, L.panelZ);
    animGroup.add(panelHousing);
    panelGeo.dispose();

    const plateGeo = makeRoundedBox(L.panelW - 0.044 * S, L.panelH - 0.044 * S, 0.012 * S, 0.004 * S, 1, 2.6);
    const plateMesh = makeMesh('gen_control_faceplate', plateGeo, matEngine);
    plateMesh.position.set(L.panelX, L.panelY, L.panelZ + L.panelD * 0.5 - 0.012 * S);
    animGroup.add(plateMesh);
    plateGeo.dispose();

    const matPanelUi = makeCanvasDecal('mat_gen_panel_ui', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1C212A';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = '#E5A823';
        ctx2d.fillRect(0, 0, w, 46);
        ctx2d.fillStyle = '#161A22';
        ctx2d.font = 'bold 26px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('AC OUTPUT 120V / 240V', w * 0.5, 32, w - 28);
        ctx2d.strokeStyle = '#4A5568';
        ctx2d.lineWidth = 4;
        ctx2d.strokeRect(14, 58, w - 28, h - 72);
        ctx2d.fillStyle = '#DCE4EC';
        ctx2d.font = 'bold 18px sans-serif';
        ctx2d.fillText('VOLTS      BREAKER      240V', w * 0.5, 92, w - 40);
        ctx2d.fillStyle = '#9BA8B8';
        ctx2d.font = 'bold 17px sans-serif';
        ctx2d.fillText('120V DUPLEX          12V DC', w * 0.5, h - 22, w - 40);
    }, { width: 512, height: 320, roughness: 0.36 });
    mountSurfaceDecal('gen_control_panel_decal', plateMesh, matPanelUi, [L.panelW - 0.056 * S, L.panelH - 0.056 * S], {
        face: '+z', surfaceOffset: 0.004 * S, parent: animGroup
    });

    const panelFrontZ = L.panelZ + L.panelD * 0.5 - 0.006 * S;
    const voltBezelGeo = makeLatheProfile([[0, 0], [0.044 * S, 0], [0.044 * S, 0.016 * S], [0.038 * S, 0.022 * S], [0, 0.022 * S]], 14);
    voltBezelGeo.rotateX(Math.PI * 0.5);
    const voltBezel = markNamedPart(makeMesh('gen_voltmeter_bezel', voltBezelGeo, matBrass));
    voltBezel.position.set(L.panelX - 0.115 * S, L.panelY + 0.042 * S, panelFrontZ);
    animGroup.add(voltBezel);
    voltBezelGeo.dispose();

    const matVoltDial = makeCanvasDecal('mat_gen_voltmeter', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#141820';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.58, w * 0.36, Math.PI * 1.1, Math.PI * 1.9); ctx2d.stroke();
        ctx2d.strokeStyle = '#3FB950';
        ctx2d.lineWidth = 12;
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.58, w * 0.36, Math.PI * 1.55, Math.PI * 1.85); ctx2d.stroke();
        ctx2d.fillStyle = '#FFF6E5';
        ctx2d.font = 'bold 34px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('240V', w * 0.5, h * 0.82, w * 0.72);
        ctx2d.strokeStyle = '#FF5252';
        ctx2d.lineWidth = 9;
        ctx2d.beginPath(); ctx2d.moveTo(w * 0.5, h * 0.58); ctx2d.lineTo(w * 0.72, h * 0.30); ctx2d.stroke();
    }, {
        width: 256, height: 256, clipCircle: true, roughness: 0.14,
        dayEmissive: '#FFF6E5', dayEmissiveIntensity: 0.12,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
    });
    mountSurfaceDecal('gen_voltmeter_dial', voltBezel, matVoltDial, [0.068 * S, 0.068 * S], {
        face: '+z', shape: 'circle', surfaceOffset: 0.004 * S, parent: animGroup
    });

    // Breaker switch + Power LED Beacon
    const breakerGeo = makeRoundedBox(0.036 * S, 0.052 * S, 0.024 * S, 0.005 * S, 1, 2.5);
    const breakerMesh = makeMesh('gen_circuit_breaker', breakerGeo, matRedSwitch);
    breakerMesh.position.set(L.panelX - 0.015 * S, L.panelY + 0.042 * S, panelFrontZ + 0.008 * S);
    animGroup.add(breakerMesh);
    breakerGeo.dispose();

    const ledBaseGeo = makeLatheProfile([[0, 0], [0.018 * S, 0], [0.015 * S, 0.014 * S], [0, 0.014 * S]], 10);
    ledBaseGeo.rotateX(Math.PI * 0.5);
    const ledBase = makeMesh('gen_power_led_bezel', ledBaseGeo, matAlum);
    ledBase.position.set(L.panelX + 0.042 * S, L.panelY + 0.058 * S, panelFrontZ);
    const ledDome = markNamedPart(makeMesh('gen_power_status_led', new THREE.SphereGeometry(0.014 * S, 10, 8), matGlow, false));
    ledDome.position.set(L.panelX + 0.042 * S, L.panelY + 0.058 * S, panelFrontZ + 0.015 * S);
    animGroup.add(ledBase, ledDome);
    ledBaseGeo.dispose();

    // 240V Twist-Lock Outlet + Twin 120V Outlets + 12V DC Posts
    const twistGeo = makeLatheProfile([[0, 0], [0.036 * S, 0], [0.036 * S, 0.022 * S], [0.028 * S, 0.026 * S], [0, 0.026 * S]], 12);
    twistGeo.rotateX(Math.PI * 0.5);
    const twistOutlet = markNamedPart(makeMesh('gen_outlet_240v', twistGeo, matRubber));
    twistOutlet.position.set(L.panelX + 0.115 * S, L.panelY + 0.042 * S, panelFrontZ);
    animGroup.add(twistOutlet);
    twistGeo.dispose();

    const duplexGeo = makeRoundedBox(0.056 * S, 0.068 * S, 0.022 * S, 0.006 * S, 1, 2.5);
    for (let o = 0; o < 2; o++) {
        const outlet = makeMesh(`gen_outlet_120v_${o + 1}`, duplexGeo, matRubber);
        outlet.position.set(L.panelX - 0.105 * S + o * 0.088 * S, L.panelY - 0.056 * S, panelFrontZ + 0.008 * S);
        animGroup.add(outlet);
    }
    duplexGeo.dispose();

    const postGeo = makeLatheProfile([[0, 0], [0.012 * S, 0], [0.010 * S, 0.024 * S], [0, 0.024 * S]], 8);
    postGeo.rotateX(Math.PI * 0.5);
    const dcRed = makeMesh('gen_dc_post_pos', postGeo, matRedSwitch);
    dcRed.position.set(L.panelX + 0.092 * S, L.panelY - 0.056 * S, panelFrontZ);
    const dcBlk = makeMesh('gen_dc_post_neg', postGeo, matRubber);
    dcBlk.position.set(L.panelX + 0.132 * S, L.panelY - 0.056 * S, panelFrontZ);
    animGroup.add(dcRed, dcBlk);
    postGeo.dispose();

    // 7. Rear Exhaust Muffler, Optional Heat Guard & Starter Battery (Back-3/4 Polish)
    const mufflerGeo = makeLatheProfile([
        [0, -0.095 * S], [L.rMuffler * 0.85, -0.095 * S], [L.rMuffler, -0.072 * S],
        [L.rMuffler, 0.072 * S], [L.rMuffler * 0.85, 0.095 * S], [0, 0.095 * S]
    ], lodSeg(14, 10));
    mufflerGeo.rotateZ(Math.PI * 0.5);
    const mufflerMesh = markNamedPart(makeMesh('gen_exhaust_muffler', mufflerGeo, matEngine));
    mufflerMesh.position.set(L.mufflerX, L.mufflerY, L.mufflerZ);
    animGroup.add(mufflerMesh);
    mufflerGeo.dispose();

    const headerPts = [
        [L.engX + 0.04 * S, L.engY + 0.12 * S, L.engZ - 0.06 * S],
        [L.engX + 0.06 * S, L.mufflerY + 0.04 * S, L.mufflerZ + 0.07 * S],
        [L.mufflerX - 0.03 * S, L.mufflerY, L.mufflerZ + 0.02 * S]
    ];
    const headerGeo = makeTaperedTube(headerPts, 0.020 * S, 14, 8);
    animGroup.add(makeMesh('gen_exhaust_header', headerGeo, matEngine));
    headerGeo.dispose();

    const tailpipeGeo = makeLatheProfile([[0, 0], [0.024 * S, 0], [0.024 * S, 0.065 * S], [0.018 * S, 0.065 * S], [0, 0.065 * S]], 10);
    tailpipeGeo.rotateX(-Math.PI * 0.5);
    const tailpipe = makeMesh('gen_exhaust_tailpipe', tailpipeGeo, matAlum);
    tailpipe.position.set(L.mufflerX + 0.03 * S, L.mufflerY - 0.015 * S, L.mufflerZ - L.rMuffler * 0.85);
    animGroup.add(tailpipe);
    tailpipeGeo.dispose();

    if (hasExhaustGuard) {
        const shieldGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.17 * S, 0.036 * S, 0.010 * S, 2, 2.5));
        const shieldMesh = markNamedPart(makeMesh('gen_exhaust_heat_guard', shieldGeo, matAlum));
        shieldMesh.position.set(L.mufflerX, L.mufflerY, L.mufflerZ - L.rMuffler - 0.022 * S);
        animGroup.add(shieldMesh);
        shieldGeo.dispose();

        const louverGeo = makeRoundedBox(0.18 * S, 0.012 * S, 0.012 * S, 0.003 * S, 1, 2.5);
        for (let lv = 0; lv < 4; lv++) {
            const louver = makeMesh(`gen_heat_guard_louver_${lv + 1}`, louverGeo, matFrame);
            louver.position.set(L.mufflerX, L.mufflerY - 0.045 * S + lv * 0.030 * S, L.mufflerZ - L.rMuffler - 0.040 * S);
            animGroup.add(louver);
        }
        louverGeo.dispose();
    }

    // Rear 12V Starter Battery + Braided Lead
    const battGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.14 * S, 0.11 * S, 0.014 * S, 2, smooth));
    const battMesh = markNamedPart(makeMesh('gen_starter_battery', battGeo, matRubber));
    battMesh.position.set(-0.21 * S, L.deckY + 0.082 * S, -0.175 * S);
    animGroup.add(battMesh);
    battGeo.dispose();

    const battStrapGeo = makeRoundedBox(0.032 * S, 0.148 * S, 0.118 * S, 0.004 * S, 1, 2.5);
    const battStrap = makeMesh('gen_battery_holddown', battStrapGeo, matAlum);
    battStrap.position.set(-0.21 * S, L.deckY + 0.082 * S, -0.175 * S);
    animGroup.add(battStrap);
    battStrapGeo.dispose();

    const cablePts = [
        [-0.14 * S, L.deckY + 0.15 * S, -0.16 * S],
        [-0.04 * S, L.deckY + 0.18 * S, -0.15 * S],
        [0.06 * S, L.engY - 0.02 * S, -0.10 * S]
    ];
    const cableGeo = makeTaperedTube(cablePts, 0.009 * S, 12, 6);
    animGroup.add(makeMesh('gen_starter_cable', cableGeo, matRedSwitch));
    cableGeo.dispose();

    // 8. Undercarriage: Wheel Kit + Folding Pull Handle OR Compact 4-Foot Skid
    const footPadGeo = makeRoundedBox(0.072 * S, 0.036 * S, 0.082 * S, 0.010 * S, 2, 2.4);
    const legStrutH = L.frameBotY - 0.028 * S;

    if (hasWheelKit) {
        // Transverse axle & twin heavy-duty flat-free wheels on -X side
        makeStrutBetween('gen_wheel_axle', [L.wheelX, L.rWheel, -L.frameHalfD - 0.055 * S], [L.wheelX, L.rWheel, L.frameHalfD + 0.055 * S], 0.016 * S, matAlum, {
            embed: 0.012 * S, radialSeg: 8, parent: animGroup
        });

        const tireGeo = makeLatheProfile([
            [0, -L.wheelW * 0.5],
            [L.rWheel * 0.86, -L.wheelW * 0.5],
            [L.rWheel, -L.wheelW * 0.32],
            [L.rWheel, L.wheelW * 0.32],
            [L.rWheel * 0.86, L.wheelW * 0.5],
            [0, L.wheelW * 0.5]
        ], lodSeg(20, 14));
        tireGeo.rotateX(Math.PI * 0.5);

        const rimGeo = makeLatheProfile([
            [0, -L.wheelW * 0.54],
            [L.rWheel * 0.56, -L.wheelW * 0.54],
            [L.rWheel * 0.56, L.wheelW * 0.54],
            [0, L.wheelW * 0.54]
        ], lodSeg(14, 10));
        rimGeo.rotateX(Math.PI * 0.5);

        for (const sz of [-1, 1]) {
            const wz = sz * (L.frameHalfD + 0.048 * S);
            const tire = markNamedPart(makeMesh(`gen_transport_wheel_${sz > 0 ? 'f' : 'b'}`, tireGeo, matRubber));
            tire.position.set(L.wheelX, L.rWheel, wz);
            const rim = makeMesh(`gen_wheel_rim_${sz > 0 ? 'f' : 'b'}`, rimGeo, matWheelRim);
            rim.position.set(L.wheelX, L.rWheel, wz);
            animGroup.add(tire, rim);
        }
        tireGeo.dispose();
        rimGeo.dispose();

        // Front-right (+X) sturdy support legs + rubber feet at y = 0
        for (const sz of [-1, 1]) {
            const fz = sz * (L.frameHalfD - 0.04 * S);
            makeStrutBetween(`gen_support_leg_${sz > 0 ? 'f' : 'b'}`, [L.frameHalfW - 0.04 * S, L.frameBotY, fz], [L.frameHalfW - 0.04 * S, 0.025 * S, fz], 0.017 * S, matFrame, {
                embed: 0.012 * S, radialSeg: 8, parent: animGroup
            });
            const foot = makeMesh(`gen_rubber_foot_${sz > 0 ? 'f' : 'b'}`, footPadGeo, matRubber);
            foot.position.set(L.frameHalfW - 0.04 * S, 0.018 * S, fz);
            animGroup.add(foot);
        }

        // Articulated Folding Pull Handle (`handle_pivot` on +X side)
        const handlePivot = markNamedPart(mountPivotAtLocal('handle_pivot', animGroup, [L.frameHalfW, L.handleHingeY, 0], {
            role: 'folding_handle',
            order: 'XYZ',
            axes: ['z'],
            limitsDeg: { z: [-95, 10] }
        }));
        const handleOffset = makeOffsetGroup(handlePivot, 'handle_offset', { rot: [0, 0, -0.32] });
        const handleLen = 0.28 * S;
        const handleHalfZ = 0.19 * S;
        const hPts = [
            [0, 0, -handleHalfZ],
            [handleLen - 0.03 * S, 0, -handleHalfZ],
            [handleLen, 0, -handleHalfZ + 0.03 * S],
            [handleLen, 0, handleHalfZ - 0.03 * S],
            [handleLen - 0.03 * S, 0, handleHalfZ],
            [0, 0, handleHalfZ]
        ];
        const handleBarGeo = makeTaperedTube(hPts, L.rTube * 0.80, 22, 8);
        handleOffset.add(markNamedPart(makeMesh('gen_pull_handle_frame', handleBarGeo, matFrame)));
        handleBarGeo.dispose();

        const gripGeo = makeLatheProfile([[0, -0.11 * S], [0.024 * S, -0.11 * S], [0.024 * S, 0.11 * S], [0, 0.11 * S]], 10);
        gripGeo.rotateX(Math.PI * 0.5);
        const gripMesh = makeMesh('gen_pull_handle_grip', gripGeo, matRubber);
        gripMesh.position.set(handleLen, 0, 0);
        handleOffset.add(gripMesh);
        gripGeo.dispose();
    } else {
        // Compact 4-corner vibration skid feet at y = 0
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const fx = sx * (L.frameHalfW - 0.04 * S);
                const fz = sz * (L.frameHalfD - 0.04 * S);
                makeStrutBetween(`gen_skid_leg_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, [fx, L.frameBotY, fz], [fx, 0.025 * S, fz], 0.017 * S, matFrame, {
                    embed: 0.012 * S, radialSeg: 8, parent: animGroup
                });
                const foot = makeMesh(`gen_skid_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footPadGeo, matRubber);
                foot.position.set(fx, 0.018 * S, fz);
                animGroup.add(foot);
            }
        }
    }
    footPadGeo.dispose();

    // 9. Sockets & Analytical Colliders
    addSocket('port_a', animGroup, [L.mufflerX + 0.03 * S, L.mufflerY - 0.015 * S, L.mufflerZ - L.rMuffler - 0.06 * S], [0, Math.PI, 0], {
        accepts: ['pipe_port']
    });
    addSocket('port_b', animGroup, [L.panelX + 0.115 * S, L.panelY + 0.042 * S, panelFrontZ + 0.03 * S], [0, 0, 0], {
        accepts: ['pipe_port']
    });

    addAutoCollider([deckMesh, tankMesh, panelHousing, crankMesh, altMesh], {
        name: 'col_generator_core',
        type: 'box',
        parentNode: animGroup,
        pad: 0.025 * S,
        layer: 'mechanism'
    });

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