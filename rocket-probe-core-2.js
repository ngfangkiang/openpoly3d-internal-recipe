// Asset: rocket_probe_core | Pack: space_pack | OpenPoly3D V1.0 Recipe
export const meta = {
    id: 'rocket_probe_core',
    name: 'Rocket Probe Core',
    pack: 'space_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.18, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'pipe_ports', 'space_avionics', 'telemetry_dish'],
    sceneTags: ['rocket', 'probe', 'core', 'satellite', 'spacecraft', 'avionics', 'space', 'machinery'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'orbital_gold', options: ['orbital_gold', 'deep_space_white', 'lunar_titanium'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        busHeight: { type: 'number', group: 'proportion', default: 1.0, min: 0.75, max: 1.35, step: 0.05 },
        solarWings: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Orbital Gold Probe', values: { colorway: 'orbital_gold', accentColor: '', busHeight: 1.0, solarWings: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Payload Core', values: { colorway: 'lunar_titanium', accentColor: '', busHeight: 0.75, solarWings: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Deep Space Long Bus', values: { colorway: 'deep_space_white', accentColor: '', busHeight: 1.35, solarWings: true, nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Night Telemetry Active', values: { colorway: 'orbital_gold', accentColor: '#00E5FF', busHeight: 1.05, solarWings: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Fairing-Stowed Core', values: { colorway: 'deep_space_white', accentColor: '#FF9E2C', busHeight: 1.25, solarWings: false, nightMode: false, scale: 0.95 } }
    },
    relatedAssets: ['orbital_thruster_cluster', 'deep_space_relay_dish', 'lunar_lander_leg_pod', 'cryo_fuel_tank_module'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeOffsetGroup, mountPivotAtLocal, makeStrutBetween,
        makeRoundedBox, makeCogPoints, makeBeveledExtrude, makeLatheProfile, makeRecessedPanel,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        inferHeroMechVehicleRoleProfile, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['orbital_gold', 'deep_space_white', 'lunar_titanium'], 'orbital_gold');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const busHeight = clamp(options.busHeight, 0.75, 1.35, 1.0);
    const solarWings = options.solarWings !== undefined ? Boolean(options.solarWings) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, busHeight, solarWings, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: '16C_precision_machinery', rigClass: 'rotary_mechanism',
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        orbital_gold: { bus: '#D4A24C', frame: '#3A414A', steel: '#C2CDD8', dish: '#EEF5FB', rubber: '#232730', glow: '#00E5FF' },
        deep_space_white: { bus: '#E8EFF6', frame: '#363E4A', steel: '#B8C4D0', dish: '#D4A24C', rubber: '#252932', glow: '#FF9E2C' },
        lunar_titanium: { bus: '#7D8794', frame: '#2E343E', steel: '#CFD8E2', dish: '#E2E9F0', rubber: '#1F232B', glow: '#3FB950' }
    };
    const pal = PALETTES[colorway] || PALETTES.orbital_gold;
    const glowHex = resolveHex(accentColor, pal.glow);

    const busH = 0.78 * busHeight * S;
    const busY0 = 0.14 * S;
    const busY1 = busY0 + busH;
    const deckTopY = busY1 + 0.08 * S;
    const rBus = 0.48 * S;
    const rBusFlat = rBus * Math.cos(Math.PI / 8);

    const L = strictLayout({
        S,
        rDock: 0.56 * S,
        dockH: 0.16 * S,
        rBus,
        rBusFlat,
        busH,
        busY0,
        busY1,
        busMidY: busY0 + busH * 0.5,
        deckTopY,
        rotorY: deckTopY + 0.11 * S,
        rFlywheel: 0.27 * S,
        pedestalY: deckTopY + 0.24 * S,
        rPedestal: 0.22 * S,
        rDish: 0.36 * S,
        portY: 0.095 * S,
        avBayH: Math.min(0.42 * S, busH * 0.62)
    });

    const matBus = makeMat('mat_probe_bus', 'primary_surface', {
        color: pal.bus, roughness: 0.34, metalness: 0.48, hdrMetalness: 0.84,
        microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
    });
    const matFrame = makeMat('mat_probe_frame', 'secondary_trim', {
        color: pal.frame, roughness: 0.54, metalness: 0.34, hdrMetalness: 0.62,
        microKind: 'carbon_weave', weathering: roleProfile.weatheringPreset
    });
    const matSteel = makeMat('mat_probe_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
    });
    const matRotor = makeMat('mat_probe_rotor', 'metal_hardware', {
        color: pal.steel, roughness: 0.20, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_y'
    });
    const matDish = makeMat('mat_probe_dish', 'primary_surface', {
        color: pal.dish, roughness: 0.30, metalness: 0.22, hdrMetalness: 0.48, aoAxis: 'radial_y'
    });
    const matRubber = makeMat('mat_probe_rubber', 'stone_mineral', {
        color: pal.rubber, roughness: 0.88, metalness: 0.04, microKind: 'rubber'
    });
    const matGlass = makeMat('mat_probe_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.14, transparent: true, opacity: 0.40, depthWrite: false
    });
    const matGlow = makeMat('mat_probe_beacon', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.32,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.32,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.orbital_gold;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_probe_bus) matByName.mat_probe_bus.color.set(p.bus);
        if (matByName.mat_probe_frame) matByName.mat_probe_frame.color.set(p.frame);
        if (matByName.mat_probe_steel) matByName.mat_probe_steel.color.set(p.steel);
        if (matByName.mat_probe_rotor) matByName.mat_probe_rotor.color.set(p.steel);
        if (matByName.mat_probe_dish) matByName.mat_probe_dish.color.set(p.dish);
        if (matByName.mat_probe_rubber) matByName.mat_probe_rubber.color.set(p.rubber);
        if (matByName.mat_probe_beacon) {
            matByName.mat_probe_beacon.color.set(g);
            setDayEmissive(matByName.mat_probe_beacon, g, 0.32);
            setNightEmissive(matByName.mat_probe_beacon, g, 1.55);
        }
    });

    // 1. Bottom Separation & Docking Adapter Ring
    const dockGeo = makeLatheProfile([
        [0, 0], [L.rDock, 0], [L.rDock, 0.045 * S], [L.rDock * 0.94, 0.075 * S],
        [L.rDock * 0.94, 0.125 * S], [L.rBus * 1.03, L.dockH], [0, L.dockH]
    ], 24);
    const dockRing = markNamedPart(makeMesh('probe_docking_ring', bakeConvexEdgeHighlight(dockGeo), matSteel));
    animGroup.add(dockRing);

    const gasketGeo = makeLatheProfile([
        [0, 0.018 * S], [L.rDock * 1.028, 0.018 * S], [L.rDock * 1.028, 0.042 * S], [0, 0.042 * S]
    ], 24);
    animGroup.add(makeMesh('probe_thermal_gasket', gasketGeo, matRubber));

    const clampGeo = makeRoundedBox(0.075 * S, 0.072 * S, 0.095 * S, 0.014 * S, 2, 2.5);
    for (let i = 0; i < 8; i++) {
        const ang = (i + 0.5) * (Math.PI / 4);
        const clampMesh = makeMesh(`probe_dock_clamp_${i + 1}`, clampGeo, matFrame);
        clampMesh.position.set(Math.cos(ang) * (L.rDock * 0.96), 0.088 * S, Math.sin(ang) * (L.rDock * 0.96));
        clampMesh.rotation.y = -ang + Math.PI * 0.5;
        animGroup.add(clampMesh);
    }
    clampGeo.dispose();

    // Standard Flanged Umbilical Pipe Ports (port_a / port_b)
    const portFlangeGeo = makeLatheProfile([
        [0, 0], [0.068 * S, 0], [0.068 * S, 0.025 * S], [0.052 * S, 0.025 * S],
        [0.052 * S, 0.11 * S], [0.064 * S, 0.11 * S], [0.064 * S, 0.135 * S], [0, 0.135 * S]
    ], 14);
    for (const sgn of [-1, 1]) {
        const portMesh = markNamedPart(makeMesh(`probe_umbilical_port_${sgn > 0 ? 'l' : 'r'}`, portFlangeGeo, matSteel));
        portMesh.rotation.z = -sgn * Math.PI * 0.5;
        portMesh.position.set(sgn * (L.rDock * 0.91), L.portY, 0);
        animGroup.add(portMesh);
    }
    portFlangeGeo.dispose();

    // 2. Primary Octagonal Avionics Core Bus + 8 Corner Longerons
    const octPts = [];
    for (let i = 0; i < 8; i++) {
        const ang = (i + 0.5) * (Math.PI / 4);
        octPts.push([Math.cos(ang) * L.rBus, Math.sin(ang) * L.rBus]);
    }
    const busGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(octPts, L.busH, 0.022 * S, { axis: 'y', bevelSegments: 2 }));
    const busMesh = markNamedPart(makeMesh('probe_avionics_bus', busGeo, matBus));
    busMesh.position.set(0, L.busMidY, 0);
    animGroup.add(busMesh);

    const longeronGeo = makeRoundedBox(0.058 * S, L.busH + 0.04 * S, 0.068 * S, 0.012 * S, 2, 2.5);
    for (let i = 0; i < 8; i++) {
        const ang = (i + 0.5) * (Math.PI / 4);
        const rib = makeMesh(`probe_longeron_${i + 1}`, longeronGeo, matFrame);
        rib.position.set(Math.cos(ang) * (L.rBus * 0.97), L.busMidY, Math.sin(ang) * (L.rBus * 0.97));
        rib.rotation.y = -ang + Math.PI * 0.5;
        animGroup.add(rib);
    }
    longeronGeo.dispose();

    // Front Recessed Avionics Telemetry Bay (+Z)
    const avBay = markNamedPart(makeMesh(
        'probe_telemetry_bay',
        makeRecessedPanel(0.27 * S, L.avBayH, 0.052 * S, 0.026 * S, 0.022 * S, 0.008 * S, { upAxis: '+z' }),
        matFrame
    ));
    avBay.position.set(0, L.busMidY, L.rBusFlat + 0.012 * S);
    animGroup.add(avBay);

    const matScreen = makeCanvasDecal('mat_probe_telemetry_ui', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#0D141E';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(18, 18, w - 36, h - 36);
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.44, w * 0.26, Math.PI * 0.15, Math.PI * 1.65);
        ctx2d.stroke();
        ctx2d.fillStyle = glowHex;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.44, 16, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.fillStyle = '#E6F4FF';
        ctx2d.font = 'bold 34px monospace';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('PROBE-01', w * 0.5, h * 0.80, w - 60);
        for (let b = 0; b < 5; b++) {
            ctx2d.fillStyle = b < 4 ? glowHex : '#FF9E2C';
            ctx2d.fillRect(52 + b * 66, h * 0.86, 48, 18);
        }
    }, {
        width: 512, height: 512, transparent: false,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.30,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });
    mountSurfaceDecal('probe_telemetry_screen', avBay, matScreen, [0.20 * S, L.avBayH - 0.07 * S], {
        face: '+z', insideRecess: true, recessDepth: 0.022 * S, surfaceOffset: 0.005 * S, parent: animGroup
    });

    const screenGlass = makeMesh('probe_telemetry_glass', makeRoundedBox(0.21 * S, L.avBayH - 0.06 * S, 0.008 * S, 0.003 * S, 1, 2.4), matGlass, false);
    screenGlass.position.set(0, L.busMidY, L.rBusFlat + 0.034 * S);
    animGroup.add(screenGlass);

    // Back-3/4 Thermal Radiator Louver Bay (-Z)
    const radBay = markNamedPart(makeMesh(
        'probe_radiator_bay',
        makeRecessedPanel(0.27 * S, L.avBayH, 0.050 * S, 0.026 * S, 0.020 * S, 0.008 * S, { upAxis: '-z' }),
        matFrame
    ));
    radBay.position.set(0, L.busMidY, -(L.rBusFlat + 0.012 * S));
    animGroup.add(radBay);

    const louverGeo = makeRoundedBox(0.20 * S, 0.024 * S, 0.034 * S, 0.006 * S, 1, 2.5);
    for (let l = 0; l < 4; l++) {
        const louver = makeMesh(`probe_radiator_louver_${l + 1}`, louverGeo, matSteel);
        const ly = L.busMidY - (L.avBayH * 0.28) + l * (L.avBayH * 0.185);
        louver.position.set(0, ly, -(L.rBusFlat + 0.032 * S));
        louver.rotation.x = 0.28;
        animGroup.add(louver);
    }
    louverGeo.dispose();

    // 4x Corner RCS Thruster Quads (lower-mid diagonal facets)
    const rcsBodyGeo = makeRoundedBox(0.088 * S, 0.092 * S, 0.088 * S, 0.018 * S, 2, 2.5);
    const rcsNozzleGeo = makeLatheProfile([
        [0, 0], [0.016 * S, 0], [0.028 * S, 0.045 * S], [0.024 * S, 0.045 * S], [0, 0.035 * S]
    ], 10);
    for (let q = 0; q < 4; q++) {
        const ang = (q * 0.5 + 0.25) * Math.PI;
        const rcsHost = makeMesh(`probe_rcs_pod_${q + 1}`, rcsBodyGeo, matFrame);
        rcsHost.position.set(Math.cos(ang) * (L.rBusFlat + 0.015 * S), L.busY0 + 0.16 * S, Math.sin(ang) * (L.rBusFlat + 0.015 * S));
        rcsHost.rotation.y = -ang + Math.PI * 0.5;
        animGroup.add(rcsHost);

        const nozOut = makeMesh(`probe_rcs_nozzle_${q + 1}`, rcsNozzleGeo, matSteel);
        nozOut.position.set(Math.cos(ang) * (L.rBusFlat + 0.052 * S), L.busY0 + 0.16 * S, Math.sin(ang) * (L.rBusFlat + 0.052 * S));
        nozOut.rotation.z = -Math.PI * 0.5;
        nozOut.rotation.y = -ang;
        animGroup.add(nozOut);
    }
    rcsBodyGeo.dispose();
    rcsNozzleGeo.dispose();

    // Hero Asymmetry 1: Star Tracker Optical Camera Pod (Front-Left +45° upper facet)
    const stAng = Math.PI * 0.25;
    const stBase = markNamedPart(makeMesh('probe_star_tracker_mount', makeRoundedBox(0.11 * S, 0.10 * S, 0.11 * S, 0.018 * S, 2, 2.5), matFrame));
    stBase.position.set(Math.cos(stAng) * (L.rBusFlat + 0.025 * S), L.busY1 - 0.14 * S, Math.sin(stAng) * (L.rBusFlat + 0.025 * S));
    stBase.rotation.y = -stAng + Math.PI * 0.5;
    animGroup.add(stBase);

    const stBaffleGeo = makeLatheProfile([
        [0, 0], [0.044 * S, 0], [0.058 * S, 0.13 * S], [0.050 * S, 0.13 * S], [0.036 * S, 0.02 * S], [0, 0.02 * S]
    ], 14);
    const stBaffle = makeMesh('probe_star_tracker_baffle', stBaffleGeo, matSteel);
    stBaffle.position.set(Math.cos(stAng) * (L.rBusFlat + 0.055 * S), L.busY1 - 0.11 * S, Math.sin(stAng) * (L.rBusFlat + 0.055 * S));
    stBaffle.rotation.set(0.55, Math.PI * 0.25, -0.45);
    animGroup.add(stBaffle);

    const stLens = makeMesh('probe_star_tracker_lens', new THREE.SphereGeometry(0.036 * S, 12, 10), matGlass, false);
    stLens.position.set(Math.cos(stAng) * (L.rBusFlat + 0.088 * S), L.busY1 - 0.075 * S, Math.sin(stAng) * (L.rBusFlat + 0.088 * S));
    animGroup.add(stLens);

    // Hero Asymmetry 2: Outward Magnetometer Boom (Rear-Right -135°, strictly outside top dish 360° sweep)
    const magAng = -Math.PI * 0.75;
    const magP0 = [Math.cos(magAng) * (L.rBusFlat - 0.01 * S), L.busY1 - 0.12 * S, Math.sin(magAng) * (L.rBusFlat - 0.01 * S)];
    const magP1 = [Math.cos(magAng) * (L.rBusFlat + 0.34 * S), L.busY1 + 0.10 * S, Math.sin(magAng) * (L.rBusFlat + 0.34 * S)];
    markNamedPart(makeStrutBetween('probe_magnetometer_boom', magP0, magP1, [0.024 * S, 0.015 * S], matSteel, { embed: 0.02 * S, parent: animGroup }));
    const magTip = makeMesh('probe_magnetometer_sensor', makeRoundedBox(0.072 * S, 0.072 * S, 0.072 * S, 0.018 * S, 2, 2.5), matBus);
    magTip.position.set(magP1[0], magP1[1], magP1[2]);
    animGroup.add(magTip);

    // 3. Upper Equipment Deck + Exposed Spinning Reaction Wheel (rotor_pivot) + Roll Cage
    const deckGeo = makeLatheProfile([
        [0, L.busY1 - 0.02 * S], [L.rBus * 0.98, L.busY1 - 0.02 * S],
        [L.rBus * 0.96, L.busY1 + 0.04 * S], [L.rBus * 0.85, L.deckTopY], [0, L.deckTopY]
    ], 24);
    animGroup.add(markNamedPart(makeMesh('probe_upper_deck', bakeConvexEdgeHighlight(deckGeo), matSteel)));

    const shaftGeo = makeLatheProfile([
        [0, L.deckTopY - 0.02 * S], [0.055 * S, L.deckTopY - 0.02 * S],
        [0.055 * S, L.pedestalY + 0.02 * S], [0, L.pedestalY + 0.02 * S]
    ], 14);
    animGroup.add(makeMesh('probe_gyro_drive_shaft', shaftGeo, matFrame));

    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, L.rotorY, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] }, idleMotion: { spinRpm: 24, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const flywheelGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        makeCogPoints(16, L.rFlywheel, L.rFlywheel * 0.84, 0.44), 0.072 * S, 0.010 * S, { axis: 'y', bevelSegments: 1 }
    ));
    rotorPivot.add(markNamedPart(makeMesh('probe_reaction_flywheel', flywheelGeo, matRotor)));
    const rotorHubGeo = makeLatheProfile([[0, -0.055 * S], [0.11 * S, -0.055 * S], [0.11 * S, 0.055 * S], [0, 0.055 * S]], 16);
    rotorPivot.add(makeMesh('probe_reaction_hub', rotorHubGeo, matFrame));

    // Standard Energy Core Node (core_pivot)
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.rotorY, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'], limitsDeg: { y: [-360, 360] }
    }));
    const coreRingGeo = new THREE.TorusGeometry(0.118 * S, 0.016 * S, 8, 20);
    coreRingGeo.rotateX(Math.PI * 0.5);
    corePivot.add(makeMesh('probe_energy_core_ring', coreRingGeo, matGlow, false));
    coreRingGeo.dispose();

    // 4 Roll-Cage Struts Bridging Upper Deck to Top Gimbal Pedestal (clears flywheel)
    for (let s = 0; s < 4; s++) {
        const ang = (s * 0.5 + 0.25) * Math.PI;
        makeStrutBetween(
            `probe_cage_strut_${s + 1}`,
            [Math.cos(ang) * 0.35 * S, L.deckTopY - 0.01 * S, Math.sin(ang) * 0.35 * S],
            [Math.cos(ang) * 0.19 * S, L.pedestalY + 0.01 * S, Math.sin(ang) * 0.19 * S],
            [0.022 * S, 0.018 * S], matFrame, { embed: 0.018 * S, parent: animGroup }
        );
    }

    const pedestalGeo = makeLatheProfile([
        [0, L.pedestalY - 0.02 * S], [L.rPedestal, L.pedestalY - 0.02 * S],
        [L.rPedestal, L.pedestalY + 0.045 * S], [L.rPedestal * 0.82, L.pedestalY + 0.065 * S], [0, L.pedestalY + 0.065 * S]
    ], 20);
    animGroup.add(markNamedPart(makeMesh('probe_gimbal_pedestal', bakeConvexEdgeHighlight(pedestalGeo), matSteel)));

    // 4. Top Rotating High-Gain Telemetry Dish (turret_yaw_pivot -> dish_pitch_pivot)
    const turretYaw = markNamedPart(mountPivotAtLocal('turret_yaw_pivot', animGroup, [0, L.pedestalY + 0.06 * S, 0], {
        role: 'turret_yaw', order: 'YXZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] }, idleMotion: { spinRpm: 6, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const yawDrumGeo = makeLatheProfile([[0, -0.01 * S], [0.14 * S, -0.01 * S], [0.14 * S, 0.065 * S], [0, 0.065 * S]], 16);
    turretYaw.add(makeMesh('probe_gimbal_yaw_drum', yawDrumGeo, matRotor));

    const cheekGeo = makeRoundedBox(0.036 * S, 0.14 * S, 0.088 * S, 0.008 * S, 2, 2.5);
    for (const sgn of [-1, 1]) {
        const cheek = makeMesh(`probe_gimbal_cheek_${sgn > 0 ? 'l' : 'r'}`, cheekGeo, matFrame);
        cheek.position.set(sgn * 0.095 * S, 0.105 * S, 0);
        turretYaw.add(cheek);
    }
    cheekGeo.dispose();

    const dishPitch = markNamedPart(mountPivotAtLocal('dish_pitch_pivot', turretYaw, [0, 0.145 * S, 0], {
        role: 'dish_pitch', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-45, 25] }
    }));
    const dishOffset = makeOffsetGroup(dishPitch, 'dish_pitch_offset', { rot: [-0.42, 0, 0] });

    const dishGeo = makeLatheProfile([
        [0, 0], [0.11 * S, 0.006 * S], [0.23 * S, 0.032 * S], [L.rDish, 0.102 * S],
        [L.rDish, 0.122 * S], [0.23 * S, 0.052 * S], [0.11 * S, 0.028 * S], [0, 0.024 * S]
    ], 24);
    dishGeo.rotateX(Math.PI * 0.5);
    const dishMesh = markNamedPart(makeMesh('probe_high_gain_dish', dishGeo, matDish));
    dishOffset.add(dishMesh);

    const dishBackBox = makeMesh('probe_dish_transceiver', makeRoundedBox(0.14 * S, 0.11 * S, 0.085 * S, 0.016 * S, 2, 2.5), matFrame);
    dishBackBox.position.set(0, 0, -0.042 * S);
    dishOffset.add(dishBackBox);

    const feedTipPos = [0, 0, 0.25 * S];
    for (let t = 0; t < 3; t++) {
        const ang = t * ((Math.PI * 2) / 3) + Math.PI * 0.5;
        makeStrutBetween(
            `probe_feed_tripod_${t + 1}`,
            [Math.cos(ang) * (L.rDish * 0.68), Math.sin(ang) * (L.rDish * 0.68), 0.052 * S],
            feedTipPos, [0.010 * S, 0.008 * S], matSteel, { embed: 0.012 * S, parent: dishOffset }
        );
    }
    const feedHornGeo = makeLatheProfile([[0, -0.02 * S], [0.034 * S, -0.02 * S], [0.024 * S, 0.045 * S], [0, 0.045 * S]], 12);
    feedHornGeo.rotateX(Math.PI * 0.5);
    const feedHorn = makeMesh('probe_feed_horn', feedHornGeo, matFrame);
    feedHorn.position.set(feedTipPos[0], feedTipPos[1], feedTipPos[2]);
    dishOffset.add(feedHorn);

    const dishBeacon = makeMesh('probe_telemetry_beacon', new THREE.SphereGeometry(0.028 * S, 10, 8), matGlow, false);
    dishBeacon.position.set(0, 0, feedTipPos[2] + 0.048 * S);
    dishOffset.add(dishBeacon);

    // 5. Optional Deployable Solar Wing Arrays (Structure Knob)
    const wingColliders = [];
    if (solarWings) {
        const matSolarCell = makeCanvasDecal('mat_probe_solar_cells', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#102446';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = '#C9A24D';
            ctx2d.lineWidth = 4;
            for (let r = 1; r < 6; r++) {
                ctx2d.beginPath(); ctx2d.moveTo(0, (h / 6) * r); ctx2d.lineTo(w, (h / 6) * r); ctx2d.stroke();
            }
            for (let c = 1; c < 4; c++) {
                ctx2d.beginPath(); ctx2d.moveTo((w / 4) * c, 0); ctx2d.lineTo((w / 4) * c, h); ctx2d.stroke();
            }
            ctx2d.strokeStyle = '#4B78B8';
            ctx2d.lineWidth = 2;
            for (let r = 0; r < 6; r++) {
                ctx2d.beginPath(); ctx2d.moveTo(0, (h / 6) * (r + 0.5)); ctx2d.lineTo(w, (h / 6) * (r + 0.5)); ctx2d.stroke();
            }
        }, { width: 512, height: 512, roughness: 0.16, metalness: 0.25, transparent: false });

        const panelGeo = makeRoundedBox(0.38 * S, 0.34 * S, 0.026 * S, 0.006 * S, 2, 2.5);
        const yokeGeo = makeRoundedBox(0.075 * S, 0.14 * S, 0.085 * S, 0.014 * S, 2, 2.5);

        for (const sgn of [-1, 1]) {
            const side = sgn > 0 ? 'l' : 'r';
            const wingPivot = markNamedPart(mountPivotAtLocal(`wing_${side}_pivot`, animGroup, [sgn * (L.rBusFlat + 0.02 * S), L.busMidY, 0], {
                role: 'solar_wing_hinge', order: 'XYZ', axes: ['z'], limitsDeg: { z: [-75, 75] }
            }));
            const wingOffset = makeOffsetGroup(wingPivot, `wing_${side}_offset`, { rot: [0.22, 0, 0] });

            const yoke = makeMesh(`probe_wing_yoke_${side}`, yokeGeo, matFrame);
            yoke.position.set(sgn * 0.02 * S, 0, 0);
            wingOffset.add(yoke);

            makeStrutBetween(`probe_wing_arm_top_${side}`, [sgn * 0.04 * S, 0.045 * S, 0], [sgn * 0.16 * S, 0.095 * S, 0], 0.014 * S, matSteel, { embed: 0.015 * S, parent: wingOffset });
            makeStrutBetween(`probe_wing_arm_bot_${side}`, [sgn * 0.04 * S, -0.045 * S, 0], [sgn * 0.16 * S, -0.095 * S, 0], 0.014 * S, matSteel, { embed: 0.015 * S, parent: wingOffset });

            const pInner = makeMesh(`probe_solar_inner_${side}`, panelGeo, matFrame);
            pInner.position.set(sgn * 0.34 * S, 0, 0);
            wingOffset.add(pInner);
            mountSurfaceDecal(`probe_solar_decal_in_${side}`, pInner, matSolarCell, [0.33 * S, 0.29 * S], { face: '+z', surfaceOffset: 0.0045 * S, parent: wingOffset });

            makeStrutBetween(`probe_wing_mid_hinge_${side}`, [sgn * 0.51 * S, -0.11 * S, 0], [sgn * 0.51 * S, 0.11 * S, 0], 0.014 * S, matSteel, { embed: 0.015 * S, parent: wingOffset });

            const pOuter = makeMesh(`probe_solar_outer_${side}`, panelGeo, matFrame);
            pOuter.position.set(sgn * 0.74 * S, 0, 0);
            wingOffset.add(pOuter);
            mountSurfaceDecal(`probe_solar_decal_out_${side}`, pOuter, matSolarCell, [0.33 * S, 0.29 * S], { face: '+z', surfaceOffset: 0.0045 * S, parent: wingOffset });

            wingColliders.push(wingPivot);
        }
        panelGeo.dispose();
        yokeGeo.dispose();
    }

    // 6. Standard Sockets & Analytical Colliders
    addSocket('port_a', animGroup, [-0.63 * S, L.portY, 0], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [0.63 * S, L.portY, 0], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('core_fx', corePivot, [0, 0, 0], [0, 0, 0], { accepts: ['vfx_status'] });

    addAutoCollider([dockRing, busMesh], { name: 'col_probe_core_bus', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider(turretYaw, { name: 'col_probe_dish_turret', type: 'box', parentNode: turretYaw, layer: 'mechanism' });
    for (let i = 0; i < wingColliders.length; i++) {
        addAutoCollider(wingColliders[i], { name: `col_probe_solar_wing_${i + 1}`, type: 'box', parentNode: wingColliders[i], layer: 'mechanism' });
    }

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, subArchetype: meta.subArchetype,
        rigClass: meta.rigClass, pivot: meta.pivot, shading: meta.shading,
        alignMode: 'bottom-only', rigMetrics: {}
    });
}