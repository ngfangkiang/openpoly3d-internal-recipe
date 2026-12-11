// Asset: stump_grinder_machine | Pack: construction | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16C_precision_machinery | Rig: rotary_mechanism | Pivot: bottom-center
// Walk-behind hydraulic stump grinder with carbide cutter flywheel, telescoping lift piston, and operator console.

export const meta = {
    id: 'stump_grinder_machine',
    name: 'Stump Grinder Machine',
    pack: 'construction',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.05, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'pipe_ports', 'hydraulic_boom'],
    sceneTags: ['stump_grinder', 'forestry', 'construction', 'machinery', 'industrial', 'cutter', 'landscaping'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'hazard_yellow', options: ['hazard_yellow', 'forestry_orange', 'emerald_pro'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        teethCount: { type: 'number', group: 'proportion', default: 16, min: 12, max: 24, step: 2 },
        hasDebrisGuard: { type: 'boolean', group: 'structure', default: true },
        hasWorkLightKit: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Hazard Yellow Pro',
            values: { colorway: 'hazard_yellow', accentColor: '', teethCount: 16, hasDebrisGuard: true, hasWorkLightKit: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Utility Rig',
            values: { colorway: 'forestry_orange', accentColor: '', teethCount: 12, hasDebrisGuard: false, hasWorkLightKit: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Heavy 24-Tooth Forestry',
            values: { colorway: 'emerald_pro', accentColor: '', teethCount: 24, hasDebrisGuard: true, hasWorkLightKit: true, nightMode: false, scale: 1.18 }
        },
        night_or_state: {
            label: 'Night Shift Floodlight',
            values: { colorway: 'hazard_yellow', accentColor: '#FF9E2C', teethCount: 18, hasDebrisGuard: true, hasWorkLightKit: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Open-Top Forestry Spec',
            values: { colorway: 'forestry_orange', accentColor: '#00E5FF', teethCount: 20, hasDebrisGuard: true, hasWorkLightKit: false, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['wood_chipper_trailer', 'chainsaw_forestry_kit', 'hydraulic_log_splitter', 'tree_stump_cluster'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeGroup, makeOffsetGroup, mountPivotAtLocal,
        makeMat, makeMesh, makeStrutBetween,
        makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube, makeRecessedPanel, makeFaceted,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        buildTelescopingPiston,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['hazard_yellow', 'forestry_orange', 'emerald_pro'], 'hazard_yellow');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const teethCount = clampInt(options.teethCount, 12, 24, 16);
    const hasDebrisGuard = options.hasDebrisGuard !== undefined ? Boolean(options.hasDebrisGuard) : true;
    const hasWorkLightKit = options.hasWorkLightKit !== undefined ? Boolean(options.hasWorkLightKit) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, teethCount, hasDebrisGuard, hasWorkLightKit, nightMode, scale: S });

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
        hazard_yellow: { body: '#E5A823', trim: '#2C313A', fuel: '#C93B4B', rim: '#D8B448', glow: '#FF9E2C' },
        forestry_orange: { body: '#DF6420', trim: '#292E36', fuel: '#3A414A', rim: '#C8CFD8', glow: '#FF9E2C' },
        emerald_pro: { body: '#2E7D4F', trim: '#262C34', fuel: '#D4A24C', rim: '#DCE4EC', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.hazard_yellow;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        teethCount,
        hasDebrisGuard,
        hasWorkLightKit,
        rWheel: 0.24 * S,
        tireW: 0.14 * S,
        axleZ: 0.06 * S,
        wheelHalfX: 0.37 * S,
        deckY: 0.34 * S,
        deckW: 0.56 * S,
        deckH: 0.10 * S,
        deckD: 0.78 * S,
        deckZ: -0.06 * S,
        boomPivotY: 0.42 * S,
        boomPivotZ: 0.28 * S,
        boomLen: 0.62 * S,
        boomTiltRad: 0.11,
        rCutter: 0.245 * S,
        cutterThick: 0.036 * S,
        rGauge: 0.056 * S,
        consoleY: 0.90 * S,
        consoleZ: -0.74 * S
    });

    const matBody = makeMat('mat_grinder_body', 'primary_surface', {
        color: pal.body, roughness: 0.42, metalness: 0.18, hdrMetalness: 0.36,
        microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
    });
    const matFrame = makeMat('mat_grinder_frame', 'secondary_trim', {
        color: pal.trim, roughness: 0.48, metalness: 0.44, hdrMetalness: 0.78,
        microKind: 'metal', weathering: roleProfile.weatheringPreset
    });
    const matCutter = makeMat('mat_grinder_cutter', 'metal_hardware', {
        color: '#B8C4D0', roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_x'
    });
    const matHubSpin = makeMat('mat_grinder_hub_spin', 'metal_hardware', {
        color: '#464E5A', roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88, aoAxis: 'radial_y'
    });
    const matChrome = makeMat('mat_grinder_chrome', 'metal_hardware', {
        color: '#DCE4EC', roughness: 0.18, metalness: 0.58, hdrMetalness: 0.94
    });
    const matBrass = makeMat('mat_grinder_brass', 'metal_hardware', {
        color: '#D4A24C', roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88
    });
    const matCarbide = makeMat('mat_grinder_carbide', 'metal_hardware', {
        color: '#2B3038', roughness: 0.28, metalness: 0.56, hdrMetalness: 0.90, aoAxis: 'radial_x'
    });
    const matFuel = makeMat('mat_grinder_fuel', 'cloth_accent', {
        color: pal.fuel, roughness: 0.44, metalness: 0.08
    });
    const matRubber = makeMat('mat_grinder_rubber', 'secondary_trim', {
        color: '#242830', roughness: 0.88, metalness: 0.02, microKind: 'rubber'
    });
    const matGrip = makeMat('mat_grinder_grip', 'secondary_trim', {
        color: '#1E222A', roughness: 0.86, metalness: 0.02, microKind: 'knurled_grip'
    });
    const matTire = makeMat('mat_grinder_tire', 'secondary_trim', {
        color: '#22262E', roughness: 0.88, metalness: 0.02, microKind: 'rubber', aoAxis: 'radial_y'
    });
    const matRim = makeMat('mat_grinder_rim', 'metal_hardware', {
        color: pal.rim, roughness: 0.32, metalness: 0.52, hdrMetalness: 0.82, aoAxis: 'radial_y'
    });
    const matGlass = makeMat('mat_grinder_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.46, depthWrite: false
    });
    const matBeacon = makeMat('mat_grinder_beacon', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });
    const matLed = makeMat('mat_grinder_led', 'emissive_core', {
        color: '#FFF6E5', roughness: 0.10, metalness: 0.06,
        emissive: '#FFF6E5', emissiveIntensity: nightMode ? 1.80 : 0.22,
        dayEmissive: '#FFF6E5', dayEmissiveIntensity: 0.22,
        nightEmissive: '#FFF6E5', nightEmissiveIntensity: 1.80
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.hazard_yellow;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_grinder_body) matByName.mat_grinder_body.color.set(p.body);
        if (matByName.mat_grinder_frame) matByName.mat_grinder_frame.color.set(p.trim);
        if (matByName.mat_grinder_fuel) matByName.mat_grinder_fuel.color.set(p.fuel);
        if (matByName.mat_grinder_rim) matByName.mat_grinder_rim.color.set(p.rim);
        if (matByName.mat_grinder_beacon) {
            matByName.mat_grinder_beacon.color.set(g);
            setDayEmissive(matByName.mat_grinder_beacon, g, 0.28);
            setNightEmissive(matByName.mat_grinder_beacon, g, 1.65);
        }
    });

    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, 0, 0], {
        role: 'chassis_root', order: 'YXZ', axes: ['x', 'y', 'z'], limitsDeg: { x: [-8, 8], y: [-180, 180], z: [-8, 8] }
    }));

    // 1. Main Welded Frame Deck & Undercarriage
    const mainDeck = markNamedPart(makeMesh('grinder_main_deck', bakeConvexEdgeHighlight(makeRoundedBox(L.deckW, L.deckH, L.deckD, 0.022 * S, 2, 2.5)), matFrame));
    mainDeck.position.set(0, L.deckY, L.deckZ);
    chassisPivot.add(mainDeck);

    const sideSkirtGeo = makeRoundedBox(0.038 * S, 0.12 * S, L.deckD * 0.92, 0.012 * S, 2, 2.5);
    for (const sgn of [-1, 1]) {
        const skirt = makeMesh(`grinder_frame_rail_${sgn > 0 ? 'l' : 'r'}`, sideSkirtGeo, matBody);
        skirt.position.set(sgn * (L.deckW * 0.5 - 0.012 * S), L.deckY + 0.01 * S, L.deckZ);
        chassisPivot.add(skirt);
    }
    sideSkirtGeo.dispose();

    const frontBumper = makeMesh('grinder_front_crossbeam', bakeConvexEdgeHighlight(makeRoundedBox(L.deckW * 1.06, 0.11 * S, 0.09 * S, 0.018 * S, 2, 2.5)), matBody);
    frontBumper.position.set(0, L.deckY + 0.02 * S, L.deckZ + L.deckD * 0.5 - 0.02 * S);
    chassisPivot.add(frontBumper);

    const axleBeam = makeStrutBetween('grinder_main_axle', [-L.wheelHalfX, L.rWheel, L.axleZ], [L.wheelHalfX, L.rWheel, L.axleZ], 0.036 * S, matFrame, { embed: 0.02 * S, radialSeg: 10, parent: chassisPivot });
    axleBeam.castShadow = true;

    const axleHangerGeo = makeRoundedBox(0.065 * S, 0.14 * S, 0.11 * S, 0.014 * S, 2, 2.5);
    for (const sgn of [-1, 1]) {
        const hanger = makeMesh(`grinder_axle_hanger_${sgn > 0 ? 'l' : 'r'}`, axleHangerGeo, matFrame);
        hanger.position.set(sgn * 0.23 * S, (L.rWheel + L.deckY) * 0.5, L.axleZ);
        chassisPivot.add(hanger);
    }
    axleHangerGeo.dispose();

    // Rear 3-Point Stabilizer Kickstand & Rubber Foot Pad (grounded at y = 0)
    const rearLegTop = [0, L.deckY - 0.02 * S, -0.40 * S];
    const rearLegBot = [0, 0.035 * S, -0.50 * S];
    makeStrutBetween('grinder_kickstand_leg', rearLegTop, rearLegBot, [0.026 * S, 0.022 * S], matFrame, { embed: 0.02 * S, radialSeg: 8, parent: chassisPivot });
    const rearFootPad = makeMesh('grinder_kickstand_pad', makeRoundedBox(0.16 * S, 0.036 * S, 0.12 * S, 0.010 * S, 2, 2.5), matRubber);
    rearFootPad.position.set(0, 0.018 * S, -0.50 * S);
    chassisPivot.add(rearFootPad);

    // 2. Heavy-Duty Lugged Pneumatic Wheels (Left & Right)
    const tireProfile = [
        [0.125 * S, -L.tireW * 0.44],
        [0.195 * S, -L.tireW * 0.50],
        [L.rWheel, -L.tireW * 0.36],
        [L.rWheel, L.tireW * 0.36],
        [0.195 * S, L.tireW * 0.50],
        [0.125 * S, L.tireW * 0.44],
        [0.125 * S, -L.tireW * 0.44]
    ];
    const tireGeo = makeLatheProfile(tireProfile, 22);
    tireGeo.rotateZ(-Math.PI * 0.5);

    const rimGeo = makeLatheProfile([
        [0, -L.tireW * 0.36], [0.132 * S, -L.tireW * 0.36],
        [0.132 * S, -L.tireW * 0.18], [0.068 * S, -L.tireW * 0.18],
        [0.068 * S, L.tireW * 0.18], [0.132 * S, L.tireW * 0.18],
        [0.132 * S, L.tireW * 0.36], [0, L.tireW * 0.36]
    ], 16);
    rimGeo.rotateZ(-Math.PI * 0.5);

    const lugGeo = makeRoundedBox(L.tireW * 0.80, 0.024 * S, 0.044 * S, 0.006 * S, 1, 2.5);
    const wheelBoltGeo = makeRoundedBox(0.022 * S, 0.018 * S, 0.018 * S, 0.004 * S, 1, 2.5);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const wPivot = markNamedPart(mountPivotAtLocal(`wheel_${tag}_pivot`, chassisPivot, [sgn * L.wheelHalfX, L.rWheel, L.axleZ], {
            role: 'wheel_roll', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-360, 360] }
        }));
        wPivot.add(makeMesh(`grinder_tire_${tag}`, tireGeo, matTire));
        wPivot.add(makeMesh(`grinder_rim_${tag}`, rimGeo, matRim));
        for (let i = 0; i < 12; i++) {
            const ang = (i / 12) * Math.PI * 2;
            const lug = makeMesh(`grinder_tire_lug_${tag}_${i + 1}`, lugGeo, matTire);
            lug.position.set(0, Math.cos(ang) * (L.rWheel - 0.004 * S), Math.sin(ang) * (L.rWheel - 0.004 * S));
            lug.rotation.x = ang;
            wPivot.add(lug);
        }
        for (let b = 0; b < 5; b++) {
            const bang = (b / 5) * Math.PI * 2;
            const wBolt = makeMesh(`grinder_lug_nut_${tag}_${b + 1}`, wheelBoltGeo, matHubSpin);
            wBolt.position.set(sgn * (L.tireW * 0.24), Math.cos(bang) * 0.075 * S, Math.sin(bang) * 0.075 * S);
            wPivot.add(wBolt);
        }
    }
    tireGeo.dispose();
    rimGeo.dispose();
    lugGeo.dispose();
    wheelBoltGeo.dispose();

    // 3. Industrial V-Twin Engine Assembly, Fuel Tank, Asymmetric Muffler & Belt Guard
    const engineBaseY = L.deckY + L.deckH * 0.5;
    const engineBlock = markNamedPart(makeMesh('grinder_engine_block', bakeConvexEdgeHighlight(makeRoundedBox(0.36 * S, 0.28 * S, 0.36 * S, 0.028 * S, 2, 2.5)), matFrame));
    engineBlock.position.set(0, engineBaseY + 0.13 * S, -0.06 * S);
    chassisPivot.add(engineBlock);

    const engineShroud = markNamedPart(makeMesh('grinder_engine_shroud', bakeConvexEdgeHighlight(makeRoundedBox(0.40 * S, 0.17 * S, 0.40 * S, 0.032 * S, 2, 2.55)), matBody));
    engineShroud.position.set(0, engineBaseY + 0.28 * S, -0.06 * S);
    chassisPivot.add(engineShroud);

    const matStencil = makeCanvasDecal('mat_grinder_stencil', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#181C22';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = '#E5A823';
        for (let x = -h; x < w + h; x += 48) {
            ctx2d.beginPath();
            ctx2d.moveTo(x, h);
            ctx2d.lineTo(x + 22, h);
            ctx2d.lineTo(x + 22 + h * 0.45, 0);
            ctx2d.lineTo(x + h * 0.45, 0);
            ctx2d.closePath();
            ctx2d.fill();
        }
        ctx2d.fillStyle = '#14171E';
        ctx2d.fillRect(w * 0.14, h * 0.22, w * 0.72, h * 0.56);
        ctx2d.strokeStyle = '#E5A823';
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(w * 0.14, h * 0.22, w * 0.72, h * 0.56);
        ctx2d.fillStyle = '#FFF6E5';
        ctx2d.font = 'bold 42px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('SG-420 PRO', w * 0.5, h * 0.52, w * 0.64);
    }, { width: 512, height: 192, roughness: 0.46, metalness: 0.08 });
    mountSurfaceDecal('grinder_shroud_stencil_l', engineShroud, matStencil, [0.28 * S, 0.105 * S], { face: '+x', surfaceOffset: 0.0045 * S, parent: chassisPivot });
    mountSurfaceDecal('grinder_shroud_stencil_r', engineShroud, matStencil, [0.28 * S, 0.105 * S], { face: '-x', surfaceOffset: 0.0045 * S, parent: chassisPivot });

    // V-Twin Cylinder Heads & Cooling Fins
    const cylFinGeo = makeRoundedBox(0.14 * S, 0.022 * S, 0.16 * S, 0.006 * S, 1, 2.5);
    for (const sgn of [-1, 1]) {
        const cylHead = makeMesh(`grinder_vtwin_head_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.12 * S, 0.13 * S, 0.15 * S, 0.018 * S, 2, 2.5), matChrome);
        cylHead.position.set(sgn * 0.17 * S, engineBaseY + 0.16 * S, -0.02 * S);
        cylHead.rotation.z = -sgn * 0.38;
        chassisPivot.add(cylHead);
        for (let f = 0; f < 3; f++) {
            const fin = makeMesh(`grinder_cyl_fin_${sgn > 0 ? 'l' : 'r'}_${f + 1}`, cylFinGeo, matFrame);
            fin.position.set(sgn * (0.165 + f * 0.010) * S, engineBaseY + (0.12 + f * 0.036) * S, -0.02 * S);
            fin.rotation.z = -sgn * 0.38;
            chassisPivot.add(fin);
        }
    }
    cylFinGeo.dispose();

    // Top Air Cleaner Canister
    const airFilterGeo = makeLatheProfile([[0, 0], [0.115 * S, 0], [0.12 * S, 0.02 * S], [0.12 * S, 0.10 * S], [0.095 * S, 0.115 * S], [0, 0.115 * S]], 16);
    const airFilter = makeMesh('grinder_air_filter', airFilterGeo, matFrame);
    airFilter.position.set(0, engineBaseY + 0.355 * S, -0.04 * S);
    chassisPivot.add(airFilter);
    airFilterGeo.dispose();

    const filterWingnut = makeMesh('grinder_filter_nut', makeRoundedBox(0.055 * S, 0.022 * S, 0.022 * S, 0.006 * S, 1, 2.5), matBrass);
    filterWingnut.position.set(0, engineBaseY + 0.478 * S, -0.04 * S);
    chassisPivot.add(filterWingnut);

    // Rear Fuel Tank (Asymmetric +X) & Cap
    const fuelTank = markNamedPart(makeMesh('grinder_fuel_tank', bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.16 * S, 0.18 * S, 0.026 * S, 2, 2.5)), matFuel));
    fuelTank.position.set(0.09 * S, engineBaseY + 0.25 * S, -0.32 * S);
    chassisPivot.add(fuelTank);

    const fuelCapGeo = makeLatheProfile([[0, 0], [0.036 * S, 0], [0.042 * S, 0.018 * S], [0.042 * S, 0.036 * S], [0, 0.036 * S]], 12);
    const fuelCap = makeMesh('grinder_fuel_cap', fuelCapGeo, matBrass);
    fuelCap.position.set(0.11 * S, engineBaseY + 0.325 * S, -0.32 * S);
    chassisPivot.add(fuelCap);
    fuelCapGeo.dispose();

    // Asymmetric Exhaust Muffler & Tailpipe (-X Side)
    const muffler = markNamedPart(makeMesh('grinder_exhaust_muffler', makeRoundedBox(0.12 * S, 0.16 * S, 0.22 * S, 0.022 * S, 2, 2.5), matFrame));
    muffler.position.set(-0.22 * S, engineBaseY + 0.22 * S, -0.22 * S);
    chassisPivot.add(muffler);

    const exhaustPipe = makeMesh('grinder_exhaust_pipe', makeTaperedTube([
        [-0.22 * S, engineBaseY + 0.28 * S, -0.24 * S],
        [-0.28 * S, engineBaseY + 0.38 * S, -0.28 * S],
        [-0.31 * S, engineBaseY + 0.44 * S, -0.34 * S]
    ], [0.024 * S, 0.022 * S, 0.020 * S], 12, 10), matChrome);
    chassisPivot.add(exhaustPipe);

    // Asymmetric Belt-Drive Guard Housing (+X Side connecting engine to boom pivot)
    const beltPts = [
        [-0.08 * S, -0.075 * S], [0.34 * S, -0.065 * S],
        [0.40 * S, -0.02 * S], [0.40 * S, 0.04 * S],
        [0.34 * S, 0.075 * S], [-0.08 * S, 0.085 * S],
        [-0.14 * S, 0.04 * S], [-0.14 * S, -0.04 * S]
    ];
    const beltGuardGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(beltPts, 0.075 * S, 0.014 * S, { axis: 'x', bevelSegments: 2 }));
    const beltGuard = markNamedPart(makeMesh('grinder_belt_guard', beltGuardGeo, matBody));
    beltGuard.position.set(0.275 * S, L.boomPivotY, 0.02 * S);
    chassisPivot.add(beltGuard);
    beltGuardGeo.dispose();

    // Hydraulic Mast Tower on Front Deck (Host Anchor A for Telescoping Lift Piston)
    const towerBase = makeMesh('grinder_hyd_tower', bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.28 * S, 0.14 * S, 0.018 * S, 2, 2.5)), matFrame);
    towerBase.position.set(0, engineBaseY + 0.14 * S, 0.20 * S);
    chassisPivot.add(towerBase);

    const towerClevisGeo = makeRoundedBox(0.022 * S, 0.075 * S, 0.075 * S, 0.006 * S, 1, 2.5);
    for (const sgn of [-1, 1]) {
        const ear = makeMesh(`grinder_tower_clevis_${sgn > 0 ? 'l' : 'r'}`, towerClevisGeo, matFrame);
        ear.position.set(sgn * 0.036 * S, engineBaseY + 0.28 * S, 0.22 * S);
        chassisPivot.add(ear);
    }
    towerClevisGeo.dispose();

    // 4. Articulated Cutter Boom, Telescoping Lift Piston & High-Speed Carbide Cutter Wheel
    const boomPivot = markNamedPart(mountPivotAtLocal('boom_pivot', chassisPivot, [0, L.boomPivotY, L.boomPivotZ], {
        role: 'boom_pitch', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-26, 18] }
    }));
    const boomOffset = makeOffsetGroup(boomPivot, 'boom_offset', { rot: [L.boomTiltRad, 0, 0] });

    const boomTrunnionGeo = makeLatheProfile([[0, -0.22 * S], [0.056 * S, -0.22 * S], [0.056 * S, 0.22 * S], [0, 0.22 * S]], 14);
    boomTrunnionGeo.rotateZ(-Math.PI * 0.5);
    boomOffset.add(makeMesh('grinder_boom_trunnion', boomTrunnionGeo, matChrome));
    boomTrunnionGeo.dispose();

    const boomMain = markNamedPart(makeMesh('grinder_boom_arm', bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.13 * S, L.boomLen + 0.06 * S, 0.020 * S, 2, 2.5)), matBody));
    boomMain.position.set(0, 0, L.boomLen * 0.5);
    boomOffset.add(boomMain);

    const boomRibGeo = makeRoundedBox(0.026 * S, 0.09 * S, L.boomLen * 0.84, 0.008 * S, 1, 2.5);
    for (const sgn of [-1, 1]) {
        const rib = makeMesh(`grinder_boom_rib_${sgn > 0 ? 'l' : 'r'}`, boomRibGeo, matFrame);
        rib.position.set(sgn * 0.095 * S, -0.01 * S, L.boomLen * 0.48);
        boomOffset.add(rib);
    }
    boomRibGeo.dispose();

    const boomClevis = makeMesh('grinder_boom_piston_lug', makeRoundedBox(0.085 * S, 0.075 * S, 0.085 * S, 0.012 * S, 1, 2.5), matFrame);
    boomClevis.position.set(0, 0.078 * S, L.boomLen * 0.48);
    boomOffset.add(boomClevis);

    // Coupled Hydraulic Lift Cylinder (chassisPivot -> boomOffset)
    buildTelescopingPiston(
        'boom_lift_piston',
        chassisPivot, [0, engineBaseY + 0.285 * S, 0.22 * S],
        boomOffset, [0, 0.085 * S, L.boomLen * 0.48],
        [0.032 * S, 0.018 * S],
        { cylinder: matFrame, rod: matChrome },
        { embed: 0.018 * S, maxStrokeRatio: 0.45 }
    );

    // Hydraulic Pressure Hoses along Boom
    for (const sgn of [-1, 1]) {
        const hose = makeMesh(`grinder_hyd_hose_${sgn > 0 ? 'l' : 'r'}`, makeTaperedTube([
            [sgn * 0.065 * S, 0.07 * S, 0.04 * S],
            [sgn * 0.088 * S, 0.11 * S, L.boomLen * 0.32],
            [sgn * 0.085 * S, 0.065 * S, L.boomLen * 0.68],
            [sgn * 0.072 * S, 0.02 * S, L.boomLen * 0.90]
        ], 0.012 * S, 12, 8), matRubber);
        boomOffset.add(hose);
    }

    // Front Spindle Bearings
    const bearingGeo = makeRoundedBox(0.055 * S, 0.11 * S, 0.11 * S, 0.012 * S, 1, 2.5);
    for (const sgn of [-1, 1]) {
        const brg = makeMesh(`grinder_spindle_bearing_${sgn > 0 ? 'l' : 'r'}`, bearingGeo, matFrame);
        brg.position.set(sgn * 0.095 * S, 0, L.boomLen);
        boomOffset.add(brg);
    }
    bearingGeo.dispose();

    // High-Speed Spinning Carbide-Tooth Cutter Wheel (centered strictly at [0,0,0] inside rotor_pivot)
    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', boomOffset, [0, 0, L.boomLen], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [-360, 360] },
        idleMotion: { spinRpm: 45, spinAxis: 'x', bobAmpMeters: 0, bobHz: 0 }
    }));

    const discPts = [];
    for (let i = 0; i < 24; i++) {
        const a = (i / 24) * Math.PI * 2;
        discPts.push([Math.cos(a) * L.rCutter, Math.sin(a) * L.rCutter]);
    }
    const flywheelGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(discPts, L.cutterThick, 0.008 * S, { axis: 'x', bevelSegments: 1 }));
    rotorPivot.add(markNamedPart(makeMesh('grinder_cutter_flywheel', flywheelGeo, matCutter)));
    flywheelGeo.dispose();

    const spindleHubGeo = makeLatheProfile([[0, -0.145 * S], [0.068 * S, -0.145 * S], [0.068 * S, 0.145 * S], [0, 0.145 * S]], 14);
    spindleHubGeo.rotateZ(-Math.PI * 0.5);
    rotorPivot.add(makeMesh('grinder_cutter_hub', spindleHubGeo, matHubSpin));
    spindleHubGeo.dispose();

    const pocketGeo = makeRoundedBox(0.044 * S, 0.036 * S, 0.030 * S, 0.006 * S, 1, 2.5);
    const tipGeo = makeFaceted(makeRoundedBox(0.022 * S, 0.032 * S, 0.024 * S, 0.004 * S, 1, 2.2));
    for (let t = 0; t < L.teethCount; t++) {
        const ang = (t / L.teethCount) * Math.PI * 2;
        const sideShift = (t % 3 === 0 ? -1 : (t % 3 === 1 ? 1 : 0)) * 0.016 * S;
        const rPocket = L.rCutter - 0.006 * S;
        const rTip = L.rCutter + 0.018 * S;
        const pocket = makeMesh(`grinder_tooth_pocket_${t + 1}`, pocketGeo, matCutter);
        pocket.position.set(sideShift, Math.cos(ang) * rPocket, Math.sin(ang) * rPocket);
        pocket.rotation.x = ang;
        rotorPivot.add(pocket);

        const tip = makeMesh(`grinder_carbide_tip_${t + 1}`, tipGeo, matCarbide);
        tip.position.set(sideShift * 1.15, Math.cos(ang) * rTip, Math.sin(ang) * rTip);
        tip.rotation.x = ang + 0.22;
        rotorPivot.add(tip);
    }
    pocketGeo.dispose();
    tipGeo.dispose();

    // 5. Optional Curved Steel Debris Guard & Rubber Chip Curtain
    if (L.hasDebrisGuard) {
        const guardInnerR = L.rCutter + 0.065 * S;
        const guardOuterR = guardInnerR + 0.028 * S;
        const arcPts = [];
        const arcSteps = 12;
        for (let i = 0; i <= arcSteps; i++) {
            const a = -0.35 + (i / arcSteps) * (Math.PI * 0.92);
            arcPts.push([Math.sin(a) * guardOuterR, Math.cos(a) * guardOuterR]);
        }
        for (let i = arcSteps; i >= 0; i--) {
            const a = -0.35 + (i / arcSteps) * (Math.PI * 0.92);
            arcPts.push([Math.sin(a) * guardInnerR, Math.cos(a) * guardInnerR]);
        }
        const guardGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(arcPts, 0.16 * S, 0.008 * S, { axis: 'x', bevelSegments: 1 }));
        const guardMesh = markNamedPart(makeMesh('grinder_debris_guard', guardGeo, matBody));
        guardMesh.position.set(0, 0, L.boomLen);
        boomOffset.add(guardMesh);
        guardGeo.dispose();

        // Twin Guard Support Struts bridging boom to guard
        for (const sgn of [-1, 1]) {
            makeStrutBetween(`grinder_guard_brace_${sgn > 0 ? 'l' : 'r'}`, [sgn * 0.08 * S, 0.04 * S, L.boomLen - 0.16 * S], [sgn * 0.07 * S, guardInnerR * 0.88, L.boomLen - 0.06 * S], 0.015 * S, matFrame, { embed: 0.015 * S, radialSeg: 8, parent: boomOffset });
        }

        // Hanging Rubber Chip Deflector Flaps
        const flapGeo = makeRoundedBox(0.046 * S, 0.15 * S, 0.016 * S, 0.004 * S, 1, 2.5);
        for (let f = -1; f <= 1; f++) {
            const flap = makeMesh(`grinder_chip_flap_${f + 2}`, flapGeo, matRubber);
            flap.position.set(f * 0.052 * S, -0.06 * S, L.boomLen - guardInnerR * 0.72);
            flap.rotation.x = 0.18;
            boomOffset.add(flap);
        }
        flapGeo.dispose();
    }

    // 6. Operator Handlebar, Control Console, Dial Gauge & Hydraulic Levers
    const handlebarGroup = makeGroup('grinder_handlebar_group');
    chassisPivot.add(handlebarGroup);

    for (const sgn of [-1, 1]) {
        const armTube = makeMesh(`grinder_handle_arm_${sgn > 0 ? 'l' : 'r'}`, makeTaperedTube([
            [sgn * 0.20 * S, L.deckY + 0.02 * S, -0.40 * S],
            [sgn * 0.24 * S, 0.62 * S, -0.58 * S],
            [sgn * 0.26 * S, L.consoleY + 0.04 * S, L.consoleZ - 0.08 * S]
        ], 0.020 * S, 14, 10), matFrame);
        handlebarGroup.add(armTube);

        const gripGeo = makeLatheProfile([[0, -0.09 * S], [0.026 * S, -0.09 * S], [0.028 * S, 0], [0.026 * S, 0.09 * S], [0, 0.09 * S]], 12);
        gripGeo.rotateZ(-Math.PI * 0.5);
        const grip = makeMesh(`grinder_handle_grip_${sgn > 0 ? 'l' : 'r'}`, gripGeo, matGrip);
        grip.position.set(sgn * 0.22 * S, L.consoleY + 0.05 * S, L.consoleZ - 0.14 * S);
        handlebarGroup.add(grip);
        gripGeo.dispose();
    }

    const crossBar = makeStrutBetween('grinder_handle_crossbar', [-0.26 * S, L.consoleY + 0.05 * S, L.consoleZ - 0.14 * S], [0.26 * S, L.consoleY + 0.05 * S, L.consoleZ - 0.14 * S], 0.018 * S, matFrame, { embed: 0.015 * S, radialSeg: 10, parent: handlebarGroup });
    crossBar.castShadow = true;

    // Operator Presence Safety Bail Bar
    const safetyBail = makeMesh('grinder_safety_bail', makeTaperedTube([
        [-0.22 * S, L.consoleY + 0.05 * S, L.consoleZ - 0.12 * S],
        [-0.19 * S, L.consoleY + 0.12 * S, L.consoleZ - 0.16 * S],
        [0.19 * S, L.consoleY + 0.12 * S, L.consoleZ - 0.16 * S],
        [0.22 * S, L.consoleY + 0.05 * S, L.consoleZ - 0.12 * S]
    ], 0.010 * S, 14, 8), matFuel);
    handlebarGroup.add(safetyBail);

    // Control Console Box with Recessed Face
    const consoleBox = markNamedPart(makeMesh('grinder_control_console', bakeConvexEdgeHighlight(makeRecessedPanel(0.42 * S, 0.14 * S, 0.18 * S, 0.022 * S, 0.018 * S, 0.012 * S, { upAxis: '+y' })), matFrame));
    consoleBox.position.set(0, L.consoleY, L.consoleZ);
    consoleBox.rotation.x = 0.26;
    handlebarGroup.add(consoleBox);

    // Circular Hydraulic Pressure Gauge (clipCircle + shape: 'circle')
    const gaugeBodyGeo = makeLatheProfile([[0, 0], [L.rGauge * 1.12, 0], [L.rGauge * 1.12, 0.026 * S], [0, 0.026 * S]], 16);
    const gaugeBody = makeMesh('grinder_pressure_gauge_bezel', gaugeBodyGeo, matBrass);
    gaugeBody.position.set(-0.11 * S, 0.068 * S, 0.005 * S);
    consoleBox.add(gaugeBody);
    gaugeBodyGeo.dispose();

    const matDial = makeCanvasDecal('mat_grinder_dial', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#141820';
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.48, 0, Math.PI * 2); ctx2d.fill();
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 8;
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.40, Math.PI * 0.75, Math.PI * 2.25); ctx2d.stroke();
        ctx2d.strokeStyle = '#C93B4B';
        ctx2d.lineWidth = 12;
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.40, Math.PI * 1.85, Math.PI * 2.25); ctx2d.stroke();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 10;
        ctx2d.beginPath(); ctx2d.moveTo(w * 0.5, h * 0.5); ctx2d.lineTo(w * 0.74, h * 0.30); ctx2d.stroke();
        ctx2d.fillStyle = '#FFF6E5';
        ctx2d.font = 'bold 28px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('PSI', w * 0.5, h * 0.74, w * 0.5);
    }, { width: 256, height: 256, clipCircle: true, dayEmissive: glowHex, dayEmissiveIntensity: 0.22, nightEmissive: glowHex, nightEmissiveIntensity: 1.15 });
    mountSurfaceDecal('grinder_pressure_dial', gaugeBody, matDial, [L.rGauge * 1.82, L.rGauge * 1.82], {
        face: '+y', shape: 'circle', surfaceOffset: 0.004 * S, parent: consoleBox
    });

    // Twin Hydraulic Control Levers + Red Emergency Stop Mushroom Button
    const leverKnobGeo = new THREE.SphereGeometry(0.022 * S, 10, 8);
    for (let l = 0; l < 2; l++) {
        const lx = (0.01 + l * 0.075) * S;
        makeStrutBetween(`grinder_ctrl_lever_${l + 1}`, [lx, 0.06 * S, 0.01 * S], [lx, 0.165 * S, -0.02 * S], 0.009 * S, matChrome, { embed: 0.012 * S, radialSeg: 8, parent: consoleBox });
        const knob = makeMesh(`grinder_lever_knob_${l + 1}`, leverKnobGeo, matGrip);
        knob.position.set(lx, 0.172 * S, -0.022 * S);
        consoleBox.add(knob);
    }
    leverKnobGeo.dispose();

    const estopCollar = makeMesh('grinder_estop_collar', makeRoundedBox(0.056 * S, 0.024 * S, 0.056 * S, 0.008 * S, 1, 2.5), matBody);
    estopCollar.position.set(0.145 * S, 0.072 * S, 0.01 * S);
    consoleBox.add(estopCollar);
    const estopBtnGeo = makeLatheProfile([[0, 0], [0.016 * S, 0], [0.016 * S, 0.020 * S], [0.026 * S, 0.024 * S], [0.024 * S, 0.036 * S], [0, 0.036 * S]], 12);
    const estopBtn = makeMesh('grinder_estop_button', estopBtnGeo, matFuel);
    estopBtn.position.set(0.145 * S, 0.082 * S, 0.01 * S);
    consoleBox.add(estopBtn);
    estopBtnGeo.dispose();

    // 7. Optional Roll-Bar Mast, LED Work Floodlight & Amber Safety Beacon
    if (L.hasWorkLightKit) {
        const mastTube = makeMesh('grinder_light_mast', makeTaperedTube([
            [-0.20 * S, engineBaseY + 0.08 * S, -0.36 * S],
            [-0.20 * S, 1.08 * S, -0.38 * S],
            [0.20 * S, 1.08 * S, -0.38 * S],
            [0.20 * S, engineBaseY + 0.08 * S, -0.36 * S]
        ], 0.017 * S, 16, 8), matFrame);
        chassisPivot.add(mastTube);

        // Front-Aimed LED Work Floodlight (+X side of mast)
        const lampHousing = markNamedPart(makeMesh('grinder_work_lamp', makeRoundedBox(0.13 * S, 0.085 * S, 0.075 * S, 0.014 * S, 2, 2.5), matFrame));
        lampHousing.position.set(0.11 * S, 1.13 * S, -0.35 * S);
        lampHousing.rotation.x = 0.24;
        chassisPivot.add(lampHousing);

        const lampCore = makeMesh('grinder_work_lamp_led', makeRoundedBox(0.105 * S, 0.058 * S, 0.014 * S, 0.004 * S, 1, 2.4), matLed, false);
        lampCore.position.set(0, 0, 0.036 * S);
        lampHousing.add(lampCore);

        const lampLens = makeMesh('grinder_work_lamp_lens', makeRoundedBox(0.112 * S, 0.064 * S, 0.010 * S, 0.004 * S, 1, 2.4), matGlass, false);
        lampLens.position.set(0, 0, 0.044 * S);
        lampHousing.add(lampLens);

        // Amber Safety Strobe Beacon (-X side of mast)
        const beaconBaseGeo = makeLatheProfile([[0, 0], [0.042 * S, 0], [0.042 * S, 0.028 * S], [0.034 * S, 0.038 * S], [0, 0.038 * S]], 12);
        const beaconBase = makeMesh('grinder_beacon_base', beaconBaseGeo, matFrame);
        beaconBase.position.set(-0.13 * S, 1.095 * S, -0.38 * S);
        chassisPivot.add(beaconBase);
        beaconBaseGeo.dispose();

        const beaconDomeGeo = makeLatheProfile([[0, 0], [0.036 * S, 0], [0.036 * S, 0.052 * S], [0.022 * S, 0.072 * S], [0, 0.076 * S]], 12);
        const beaconDome = markNamedPart(makeMesh('grinder_safety_beacon', beaconDomeGeo, matBeacon, false));
        beaconDome.position.set(-0.13 * S, 1.130 * S, -0.38 * S);
        chassisPivot.add(beaconDome);
        beaconDomeGeo.dispose();
    }

    // 8. Hardware Interface Sockets & Analytical Colliders
    addSocket('port_a', chassisPivot, [L.deckW * 0.5 + 0.01 * S, L.deckY + 0.02 * S, 0.08 * S], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', chassisPivot, [-L.deckW * 0.5 - 0.01 * S, L.deckY + 0.02 * S, 0.08 * S], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('claw_tip', boomOffset, [0, 0, L.boomLen + L.rCutter + 0.02 * S], [0, 0, 0], { accepts: ['vfx_impact'] });

    addAutoCollider([mainDeck, engineBlock, engineShroud, frontBumper], { name: 'col_grinder_chassis', type: 'box', parentNode: chassisPivot, layer: 'mechanism' });
    addAutoCollider(boomOffset, { name: 'col_grinder_boom', type: 'box', parentNode: boomOffset, layer: 'mechanism' });
    addAutoCollider(handlebarGroup, { name: 'col_grinder_handlebar', type: 'box', parentNode: chassisPivot, layer: 'mechanism' });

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