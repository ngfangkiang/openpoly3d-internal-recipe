// Asset: unmanned_satellite_core | Pack: space_pack | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16C_precision_machinery | Rig: rotary_mechanism | Pivot: bottom-center

export const meta = {
    id: 'unmanned_satellite_core',
    name: 'Unmanned Satellite Core',
    pack: 'space_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.65, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'pipe_ports', 'orbital_telemetry'],
    sceneTags: ['satellite', 'space', 'orbital', 'probe', 'radar', 'solar', 'machinery', 'scifi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'orbital_gold', options: ['orbital_gold', 'ceramic_white', 'deep_cobalt'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        solarPanelCount: { type: 'number', group: 'proportion', default: 2, min: 1, max: 3, step: 1 },
        hasMagBoom: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Orbital Gold Core', values: { colorway: 'orbital_gold', accentColor: '', solarPanelCount: 2, hasMagBoom: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Cube Probe', values: { colorway: 'ceramic_white', accentColor: '', solarPanelCount: 1, hasMagBoom: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Deep-Space 3-Bay Array', values: { colorway: 'deep_cobalt', accentColor: '', solarPanelCount: 3, hasMagBoom: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Eclipse Telemetry Mode', values: { colorway: 'orbital_gold', accentColor: '#00E5FF', solarPanelCount: 2, hasMagBoom: true, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Clean Relay Bus', values: { colorway: 'ceramic_white', accentColor: '#FF9E2C', solarPanelCount: 2, hasMagBoom: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['orbital_relay_array', 'lunar_surface_rover', 'docking_ring_module', 'deep_space_beacon'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeCogPoints, makeBeveledExtrude, makeLatheProfile, makeRecessedPanel, makeTaperedTube, makeFaceted,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['orbital_gold', 'ceramic_white', 'deep_cobalt'], 'orbital_gold');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const solarPanelCount = clampInt(options.solarPanelCount, 1, 3, 2);
    const hasMagBoom = options.hasMagBoom !== undefined ? Boolean(options.hasMagBoom) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, solarPanelCount, hasMagBoom, nightMode, scale: S });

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
        orbital_gold: { hull: '#DCE4EC', foil: '#D4A24C', frame: '#3A414A', solar: '#1B3F7A', dish: '#EEF5FB', base: '#252932', glow: '#00E5FF' },
        ceramic_white: { hull: '#EEF5FB', foil: '#B8C4D0', frame: '#444C58', solar: '#1F4B8E', dish: '#DCE4EC', base: '#2B303A', glow: '#FF9E2C' },
        deep_cobalt: { hull: '#2F6FD6', foil: '#D4A24C', frame: '#2E3440', solar: '#142E5C', dish: '#B8C4D0', base: '#20242C', glow: '#3FB950' }
    };
    const pal = PALETTES[colorway] || PALETTES.orbital_gold;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        solarPanelCount,
        hasMagBoom,
        rPlinth: 0.46 * S,
        plinthTopY: 0.24 * S,
        rBus: 0.44 * S,
        busBotY: 0.22 * S,
        busH: 0.96 * S,
        busTopY: 1.18 * S,
        busMidY: 0.70 * S,
        wingY: 0.74 * S,
        wingPanelW: 0.46 * S,
        wingPanelH: 0.46 * S,
        wingPanelGap: 0.045 * S,
        portY: 0.38 * S,
        portX: 0.56 * S,
        dishPivotY: 1.28 * S,
        rDish: 0.36 * S,
        rGyro: 0.19 * S,
        gyroY: 0.62 * S,
        gyroZ: 0.505 * S
    });

    const matHull = makeMat('mat_sat_hull', 'primary_surface', {
        color: pal.hull, roughness: 0.42, metalness: 0.14, hdrMetalness: 0.30,
        microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
    });
    const matFoil = makeMat('mat_sat_foil', 'metal_hardware', {
        color: pal.foil, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90,
        microKind: 'metal', weathering: 'subtle'
    });
    const matFrame = makeMat('mat_sat_frame', 'secondary_trim', {
        color: pal.frame, roughness: 0.48, metalness: 0.46, hdrMetalness: 0.78,
        microKind: 'carbon_weave'
    });
    const matSolar = makeMat('mat_sat_solar', 'glass_clear', {
        color: pal.solar, roughness: 0.12, metalness: 0.34, hdrMetalness: 0.58
    });
    const matDish = makeMat('mat_sat_dish', 'metal_hardware', {
        color: pal.dish, roughness: 0.22, metalness: 0.54, hdrMetalness: 0.88,
        aoAxis: 'radial_y'
    });
    const matGyro = makeMat('mat_sat_gyro', 'metal_hardware', {
        color: pal.foil, roughness: 0.20, metalness: 0.58, hdrMetalness: 0.92,
        aoAxis: 'radial_z'
    });
    const matBase = makeMat('mat_sat_base', 'stone_mineral', {
        color: pal.base, roughness: 0.88, metalness: 0.04,
        microKind: 'rubber'
    });
    const matLens = makeMat('mat_sat_lens', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.08, metalness: 0.12,
        transparent: true, opacity: 0.64, depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_sat_beacon', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.32,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.32,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.orbital_gold;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_sat_hull) matByName.mat_sat_hull.color.set(p.hull);
        if (matByName.mat_sat_foil) matByName.mat_sat_foil.color.set(p.foil);
        if (matByName.mat_sat_frame) matByName.mat_sat_frame.color.set(p.frame);
        if (matByName.mat_sat_solar) matByName.mat_sat_solar.color.set(p.solar);
        if (matByName.mat_sat_dish) matByName.mat_sat_dish.color.set(p.dish);
        if (matByName.mat_sat_gyro) matByName.mat_sat_gyro.color.set(p.foil);
        if (matByName.mat_sat_base) matByName.mat_sat_base.color.set(p.base);
        if (matByName.mat_sat_beacon) {
            matByName.mat_sat_beacon.color.set(g);
            setDayEmissive(matByName.mat_sat_beacon, g, 0.32);
            setNightEmissive(matByName.mat_sat_beacon, g, 1.65);
        }
    });

    // 1. Launch Adapter & Orbital Docking Plinth
    const plinthGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.rPlinth, 0],
        [L.rPlinth, 0.08 * S],
        [0.40 * S, 0.14 * S],
        [0.37 * S, L.plinthTopY],
        [0, L.plinthTopY]
    ], 16));
    animGroup.add(markNamedPart(makeMesh('sat_docking_plinth', plinthGeo, matBase)));
    plinthGeo.dispose();

    const clampGeo = makeRoundedBox(0.11 * S, 0.14 * S, 0.14 * S, 0.016 * S, 2, 2.4);
    const latchGeo = makeRoundedBox(0.055 * S, 0.045 * S, 0.055 * S, 0.010 * S, 1, 2.5);
    for (let i = 0; i < 4; i++) {
        const ang = (i * Math.PI) * 0.5 + Math.PI * 0.25;
        const cx = Math.cos(ang) * (L.rPlinth - 0.045 * S);
        const cz = Math.sin(ang) * (L.rPlinth - 0.045 * S);
        const clampMesh = makeMesh(`sat_plinth_clamp_${i + 1}`, clampGeo, matFrame);
        clampMesh.position.set(cx, 0.10 * S, cz);
        clampMesh.rotation.y = -ang;
        animGroup.add(clampMesh);

        const nozzleGeo = makeLatheProfile([
            [0, 0], [0.036 * S, 0], [0.048 * S, 0.065 * S], [0.022 * S, 0.095 * S], [0, 0.095 * S]
        ], 10);
        const nozzle = makeMesh(`sat_vernier_nozzle_${i + 1}`, nozzleGeo, matFrame);
        nozzle.position.set(Math.cos(ang) * (L.rBus + 0.02 * S), L.busBotY + 0.09 * S, Math.sin(ang) * (L.rBus + 0.02 * S));
        nozzle.rotation.z = -Math.cos(ang) * 0.45;
        nozzle.rotation.x = Math.sin(ang) * 0.45;
        animGroup.add(nozzle);
        nozzleGeo.dispose();
    }
    for (let i = 0; i < 8; i++) {
        const ang = (i * Math.PI) * 0.25;
        const latch = makeMesh(`sat_docking_latch_${i + 1}`, latchGeo, matFoil);
        latch.position.set(Math.cos(ang) * (L.rPlinth - 0.03 * S), 0.085 * S, Math.sin(ang) * (L.rPlinth - 0.03 * S));
        latch.rotation.y = -ang;
        animGroup.add(latch);
    }
    clampGeo.dispose();
    latchGeo.dispose();

    // 2. Main Octagonal MLI Core Bus & Structural Collars
    const octPts = [];
    const collarPts = [];
    for (let i = 0; i < 8; i++) {
        const a = (i * Math.PI) / 4 + Math.PI / 8;
        octPts.push([Math.cos(a) * L.rBus, Math.sin(a) * L.rBus]);
        collarPts.push([Math.cos(a) * (L.rBus + 0.036 * S), Math.sin(a) * (L.rBus + 0.036 * S)]);
    }
    const busGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(octPts, L.busH, 0.028 * S, { axis: 'y', bevelSegments: 2 }));
    const busMesh = markNamedPart(makeMesh('sat_core_bus', busGeo, matFoil));
    busMesh.position.set(0, L.busMidY, 0);
    animGroup.add(busMesh);
    busGeo.dispose();

    const collarGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(collarPts, 0.095 * S, 0.018 * S, { axis: 'y', bevelSegments: 2 }));
    const botCollar = markNamedPart(makeMesh('sat_bus_collar_bot', collarGeo, matFrame));
    botCollar.position.set(0, L.busBotY + 0.06 * S, 0);
    const topCollar = markNamedPart(makeMesh('sat_bus_collar_top', collarGeo, matFrame));
    topCollar.position.set(0, L.busTopY - 0.05 * S, 0);
    animGroup.add(botCollar, topCollar);
    collarGeo.dispose();

    // 3. Recessed Avionics & Thermal Armor Bays (+Z, -Z, +X, -X)
    const frontBayGeo = makeRecessedPanel(0.46 * S, 0.68 * S, 0.09 * S, 0.045 * S, 0.032 * S, 0.012 * S, { upAxis: '+z' });
    const frontBay = markNamedPart(makeMesh('sat_front_avionics_bay', frontBayGeo, matHull));
    frontBay.position.set(0, L.busMidY, L.rBus - 0.012 * S);
    animGroup.add(frontBay);
    frontBayGeo.dispose();

    const rearBayGeo = makeRecessedPanel(0.46 * S, 0.68 * S, 0.09 * S, 0.045 * S, 0.032 * S, 0.012 * S, { upAxis: '-z' });
    const rearBay = markNamedPart(makeMesh('sat_rear_thermal_bay', rearBayGeo, matHull));
    rearBay.position.set(0, L.busMidY, -(L.rBus - 0.012 * S));
    animGroup.add(rearBay);
    rearBayGeo.dispose();

    for (const sgn of [-1, 1]) {
        const sideBayGeo = makeRecessedPanel(0.08 * S, 0.58 * S, 0.42 * S, 0.042 * S, 0.025 * S, 0.010 * S, { upAxis: sgn > 0 ? '+x' : '-x' });
        const sideBay = makeMesh(`sat_side_drive_bay_${sgn > 0 ? 'l' : 'r'}`, sideBayGeo, matHull);
        sideBay.position.set(sgn * (L.rBus - 0.010 * S), L.busMidY, 0);
        animGroup.add(sideBay);
        sideBayGeo.dispose();
    }

    // Front Telemetry Decal + Star Tracker Optical Baffle
    const matTelemetry = makeCanvasDecal('mat_sat_telemetry_ui', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#141B24';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(14, 14, w - 28, h - 28);
        ctx2d.beginPath();
        ctx2d.arc(w * 0.28, h * 0.52, w * 0.16, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.fillStyle = '#EEF5FB';
        ctx2d.font = 'bold 34px monospace';
        ctx2d.fillText('ORBIT-01', 28, 60, w - 56);
        for (let b = 0; b < 4; b++) {
            ctx2d.fillStyle = b === 0 ? glowHex : '#56A846';
            ctx2d.fillRect(w * 0.52, h * 0.34 + b * 28, w * (0.34 - b * 0.05), 16);
        }
    }, {
        width: 512, height: 256, transparent: false,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
    });
    mountSurfaceDecal('sat_front_telemetry_screen', frontBay, matTelemetry, [0.32 * S, 0.16 * S], {
        face: '+z', offsetUV: [0, 0.21 * S], surfaceOffset: 0.005 * S, insideRecess: true, recessDepth: 0.032 * S, parent: animGroup
    });

    const trackerBaffleGeo = makeLatheProfile([
        [0, 0], [0.072 * S, 0], [0.072 * S, 0.05 * S], [0.058 * S, 0.11 * S], [0.044 * S, 0.11 * S], [0.044 * S, 0.04 * S], [0, 0.04 * S]
    ], 12);
    trackerBaffleGeo.rotateX(Math.PI * 0.5);
    const trackerBaffle = markNamedPart(makeMesh('sat_star_tracker_baffle', trackerBaffleGeo, matFrame));
    trackerBaffle.position.set(0.16 * S, L.busTopY - 0.14 * S, L.rBus + 0.02 * S);
    animGroup.add(trackerBaffle);
    trackerBaffleGeo.dispose();

    const trackerLens = makeMesh('sat_star_tracker_lens', new THREE.SphereGeometry(0.042 * S, 10, 8), matLens, false);
    trackerLens.scale.set(1, 1, 0.5);
    trackerLens.position.set(0.16 * S, L.busTopY - 0.14 * S, L.rBus + 0.08 * S);
    animGroup.add(trackerLens);

    // 4. Front Reaction Gyro Wheel (gear_pivot) & Core Pivot (core_pivot)
    const gearPivot = markNamedPart(mountPivotAtLocal('gear_pivot', animGroup, [0, L.gyroY, L.gyroZ], {
        role: 'reaction_gyro', order: 'XYZ', axes: ['z'],
        limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: 24, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const gyroCogGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeCogPoints(12, L.rGyro, L.rGyro * 0.78, 0.44), 0.065 * S, 0.010 * S, { axis: 'z', bevelSegments: 1 }));
    gearPivot.add(markNamedPart(makeMesh('sat_reaction_gyro_wheel', gyroCogGeo, matGyro)));
    gyroCogGeo.dispose();

    const gyroHubGeo = makeLatheProfile([[0, -0.055 * S], [0.085 * S, -0.055 * S], [0.085 * S, 0.055 * S], [0, 0.055 * S]], 12);
    gyroHubGeo.rotateX(Math.PI * 0.5);
    gearPivot.add(makeMesh('sat_gyro_hub', gyroHubGeo, matFrame));
    gyroHubGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', gearPivot, [0, 0, 0.048 * S], {
        role: 'energy_core', order: 'XYZ', axes: ['z'], limitsDeg: { z: [-360, 360] }
    }));
    corePivot.add(makeMesh('sat_energy_core_orb', new THREE.SphereGeometry(0.052 * S, 12, 10), matGlow, false));

    // 5. Rear 3/4 Polish: Thermal Radiator Louvers, Propellant Tanks & Circular Pressure Gauge
    const finGeo = makeRoundedBox(0.34 * S, 0.026 * S, 0.055 * S, 0.006 * S, 1, 2.5);
    for (let f = 0; f < 5; f++) {
        const fin = makeMesh(`sat_radiator_louver_${f + 1}`, finGeo, matFrame);
        fin.position.set(0, L.busBotY + 0.19 * S + f * 0.082 * S, -(L.rBus + 0.036 * S));
        animGroup.add(fin);
    }
    finGeo.dispose();

    const tankGeo = new THREE.SphereGeometry(0.095 * S, 12, 10);
    const bandGeo = new THREE.TorusGeometry(0.096 * S, 0.012 * S, 8, 16);
    for (const sgn of [-1, 1]) {
        const tx = sgn * 0.29 * S;
        const ty = L.busMidY - 0.16 * S;
        const tz = -(L.rBus - 0.05 * S);
        const tank = makeMesh(`sat_propellant_tank_${sgn > 0 ? 'l' : 'r'}`, tankGeo, matFoil);
        tank.position.set(tx, ty, tz);
        const band = makeMesh(`sat_tank_band_${sgn > 0 ? 'l' : 'r'}`, bandGeo, matFrame);
        band.position.set(tx, ty, tz);
        band.rotation.x = Math.PI * 0.5;
        animGroup.add(tank, band);

        const pipeGeo = makeTaperedTube([
            [tx, ty + 0.07 * S, tz],
            [tx * 0.85, ty + 0.22 * S, tz - 0.04 * S],
            [tx * 0.55, ty + 0.30 * S, -(L.rBus - 0.06 * S)]
        ], 0.018 * S, 10, 8);
        animGroup.add(makeMesh(`sat_fuel_conduit_${sgn > 0 ? 'l' : 'r'}`, pipeGeo, matFrame));
        pipeGeo.dispose();
    }
    tankGeo.dispose();
    bandGeo.dispose();

    const dialBezelGeo = makeLatheProfile([
        [0, 0], [0.095 * S, 0], [0.095 * S, 0.036 * S], [0.080 * S, 0.045 * S], [0, 0.045 * S]
    ], 14);
    dialBezelGeo.rotateX(-Math.PI * 0.5);
    const dialBezel = makeMesh('sat_rear_gauge_bezel', dialBezelGeo, matFrame);
    dialBezel.position.set(0, L.busTopY - 0.22 * S, -(L.rBus + 0.020 * S));
    animGroup.add(dialBezel);
    dialBezelGeo.dispose();

    const matRearDial = makeCanvasDecal('mat_sat_rear_dial', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#181E26';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.40, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 12;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.5);
        ctx2d.lineTo(w * 0.76, h * 0.30);
        ctx2d.stroke();
    }, {
        width: 256, height: 256, clipCircle: true,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.20,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.10, nightUseAccent: true
    });
    mountSurfaceDecal('sat_rear_pressure_gauge', dialBezel, matRearDial, [0.145 * S, 0.145 * S], {
        face: '-z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    // 6. Standard Flanged Umbilical Pipe Ports (port_a, port_b)
    const flangeGeo = makeLatheProfile([
        [0, 0], [0.125 * S, 0], [0.125 * S, 0.036 * S], [0.092 * S, 0.036 * S], [0.092 * S, 0.14 * S], [0, 0.14 * S]
    ], 14);
    for (const sgn of [-1, 1]) {
        const port = makeMesh(`sat_umbilical_port_${sgn > 0 ? 'l' : 'r'}`, flangeGeo, matFrame);
        port.rotation.z = -sgn * Math.PI * 0.5;
        port.position.set(sgn * (L.rBus - 0.015 * S), L.portY, 0);
        animGroup.add(port);
    }
    flangeGeo.dispose();

    // 7. Top High-Gain Parabolic Dish (turret_yaw_pivot — 360-deg clear sweep)
    const pedestalGeo = makeLatheProfile([
        [0, 0], [0.22 * S, 0], [0.22 * S, 0.05 * S], [0.16 * S, 0.12 * S], [0.15 * S, 0.16 * S], [0, 0.16 * S]
    ], 14);
    const pedestal = markNamedPart(makeMesh('sat_dish_pedestal', pedestalGeo, matFrame));
    pedestal.position.set(0, L.busTopY - 0.02 * S, 0);
    animGroup.add(pedestal);
    pedestalGeo.dispose();

    const dishYawPivot = markNamedPart(mountPivotAtLocal('turret_yaw_pivot', animGroup, [0, L.dishPivotY, 0], {
        role: 'radar_dish_yaw', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 10, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));

    const yokeBaseGeo = makeRoundedBox(0.24 * S, 0.07 * S, 0.18 * S, 0.014 * S, 2, 2.5);
    const yokeBase = makeMesh('sat_dish_yoke_base', yokeBaseGeo, matFrame);
    yokeBase.position.set(0, 0.04 * S, 0);
    dishYawPivot.add(yokeBase);
    yokeBaseGeo.dispose();

    const cheekGeo = makeRoundedBox(0.048 * S, 0.16 * S, 0.12 * S, 0.012 * S, 2, 2.5);
    for (const sgn of [-1, 1]) {
        const cheek = makeMesh(`sat_dish_cheek_${sgn > 0 ? 'l' : 'r'}`, cheekGeo, matFrame);
        cheek.position.set(sgn * 0.11 * S, 0.12 * S, 0);
        dishYawPivot.add(cheek);
    }
    cheekGeo.dispose();

    const dishTiltOffset = makeOffsetGroup(dishYawPivot, 'dish_tilt_offset', { rot: [-0.42, 0, 0], pos: [0, 0.18 * S, 0] });
    const dishGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [0.10 * S, 0.01 * S],
        [0.24 * S, 0.055 * S],
        [L.rDish, 0.155 * S],
        [L.rDish, 0.185 * S],
        [L.rDish - 0.025 * S, 0.185 * S],
        [0.22 * S, 0.085 * S],
        [0.08 * S, 0.042 * S],
        [0, 0.036 * S]
    ], 18));
    dishTiltOffset.add(markNamedPart(makeMesh('sat_parabolic_dish', dishGeo, matDish)));
    dishGeo.dispose();

    const feedTipY = 0.34 * S;
    const feedHornGeo = makeLatheProfile([
        [0, 0], [0.048 * S, 0], [0.036 * S, 0.06 * S], [0.056 * S, 0.09 * S], [0, 0.09 * S]
    ], 10);
    const feedHorn = makeMesh('sat_dish_feed_horn', feedHornGeo, matFoil);
    feedHorn.position.set(0, feedTipY - 0.05 * S, 0);
    dishTiltOffset.add(feedHorn);
    feedHornGeo.dispose();

    const feedBeacon = makeMesh('sat_dish_emitter_tip', new THREE.SphereGeometry(0.032 * S, 10, 8), matGlow, false);
    feedBeacon.position.set(0, feedTipY + 0.045 * S, 0);
    dishTiltOffset.add(feedBeacon);

    for (let k = 0; k < 3; k++) {
        const a = (k * Math.PI * 2) / 3 + Math.PI / 6;
        const pRim = [Math.cos(a) * (L.rDish * 0.84), 0.145 * S, Math.sin(a) * (L.rDish * 0.84)];
        const pTip = [Math.cos(a) * (0.032 * S), feedTipY, Math.sin(a) * (0.032 * S)];
        makeStrutBetween(`sat_dish_strut_${k + 1}`, pRim, pTip, 0.012 * S, matFrame, { embed: 0.015 * S, radialSeg: 8, parent: dishTiltOffset });
    }

    // 8. Articulated Solar Array Wings (solar_l_pivot / solar_r_pivot)
    const matSolarGrid = makeCanvasDecal('mat_sat_solar_grid', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.solar;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#6FB4F7';
        ctx2d.lineWidth = 4;
        for (let gx = 1; gx < 4; gx++) {
            ctx2d.beginPath(); ctx2d.moveTo((w * gx) / 4, 0); ctx2d.lineTo((w * gx) / 4, h); ctx2d.stroke();
        }
        for (let gy = 1; gy < 6; gy++) {
            ctx2d.beginPath(); ctx2d.moveTo(0, (h * gy) / 6); ctx2d.lineTo(w, (h * gy) / 6); ctx2d.stroke();
        }
        ctx2d.strokeStyle = '#D4A24C';
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(8, 8, w - 16, h - 16);
    }, { width: 256, height: 256, transparent: false, roughness: 0.14, metalness: 0.30 });

    const driveDrumGeo = makeLatheProfile([
        [0, 0], [0.095 * S, 0], [0.095 * S, 0.14 * S], [0.068 * S, 0.18 * S], [0, 0.18 * S]
    ], 12);
    const panelFrameGeo = makeRecessedPanel(L.wingPanelW, L.wingPanelH, 0.044 * S, 0.036 * S, 0.016 * S, 0.008 * S, { upAxis: '+z' });
    const panelGlassGeo = makeRoundedBox(L.wingPanelW - 0.072 * S, L.wingPanelH - 0.072 * S, 0.022 * S, 0.004 * S, 1, 2.4);
    const hingeGeo = makeRoundedBox(0.065 * S, 0.055 * S, 0.052 * S, 0.010 * S, 1, 2.5);

    const wingPivots = [];
    for (const sgn of [-1, 1]) {
        const sideTag = sgn > 0 ? 'l' : 'r';
        const wingPivot = markNamedPart(mountPivotAtLocal(`solar_${sideTag}_pivot`, animGroup, [sgn * (L.rBus + 0.02 * S), L.wingY, 0], {
            role: 'solar_array_pitch', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-85, 85] }
        }));
        wingPivots.push(wingPivot);

        const drum = makeMesh(`sat_solar_drum_${sideTag}`, driveDrumGeo, matFrame);
        drum.rotation.z = -sgn * Math.PI * 0.5;
        drum.position.set(-sgn * 0.04 * S, 0, 0);
        wingPivot.add(drum);

        const yokeStart = [sgn * 0.10 * S, 0, 0];
        const yokeEndTop = [sgn * 0.25 * S, 0.14 * S, 0];
        const yokeEndBot = [sgn * 0.25 * S, -0.14 * S, 0];
        makeStrutBetween(`sat_wing_yoke_top_${sideTag}`, yokeStart, yokeEndTop, 0.016 * S, matFoil, { embed: 0.018 * S, radialSeg: 8, parent: wingPivot });
        makeStrutBetween(`sat_wing_yoke_bot_${sideTag}`, yokeStart, yokeEndBot, 0.016 * S, matFoil, { embed: 0.018 * S, radialSeg: 8, parent: wingPivot });

        for (let p = 0; p < L.solarPanelCount; p++) {
            const px = sgn * (0.24 * S + L.wingPanelW * 0.5 + p * (L.wingPanelW + L.wingPanelGap));
            const frameMesh = makeMesh(`sat_solar_frame_${sideTag}_${p + 1}`, panelFrameGeo, matFrame);
            frameMesh.position.set(px, 0, 0);
            wingPivot.add(frameMesh);

            const glassMesh = makeMesh(`sat_solar_cell_${sideTag}_${p + 1}`, panelGlassGeo, matSolar);
            glassMesh.position.set(px, 0, 0.008 * S);
            wingPivot.add(glassMesh);

            mountSurfaceDecal(`sat_solar_grid_${sideTag}_${p + 1}`, glassMesh, matSolarGrid, [L.wingPanelW - 0.08 * S, L.wingPanelH - 0.08 * S], {
                face: '+z', surfaceOffset: 0.0045 * S, parent: wingPivot
            });

            if (p > 0) {
                const hx = px - sgn * (L.wingPanelW * 0.5 + L.wingPanelGap * 0.5);
                for (const sy of [-1, 1]) {
                    const hinge = makeMesh(`sat_wing_hinge_${sideTag}_${p}_${sy > 0 ? 't' : 'b'}`, hingeGeo, matFoil);
                    hinge.position.set(hx, sy * 0.14 * S, 0);
                    wingPivot.add(hinge);
                }
            }
        }
    }
    driveDrumGeo.dispose();
    panelFrameGeo.dispose();
    panelGlassGeo.dispose();
    hingeGeo.dispose();

    // 9. Macro Asymmetric Sensor Suite (Magnetometer Boom + S-Band Helix, outside 360-deg dish sweep)
    if (L.hasMagBoom) {
        const boomBase = [-0.30 * S, L.busTopY - 0.14 * S, -0.28 * S];
        const boomTip = [-0.74 * S, L.busTopY + 0.18 * S, -0.64 * S];
        const canisterGeo = makeLatheProfile([[0, 0], [0.068 * S, 0], [0.068 * S, 0.15 * S], [0, 0.15 * S]], 10);
        const canister = markNamedPart(makeMesh('sat_mag_canister', canisterGeo, matFrame));
        canister.position.set(boomBase[0], boomBase[1] - 0.04 * S, boomBase[2]);
        animGroup.add(canister);
        canisterGeo.dispose();

        makeStrutBetween('sat_mag_boom_arm_1', boomBase, boomTip, 0.018 * S, matFoil, { embed: 0.02 * S, radialSeg: 8, parent: animGroup });
        makeStrutBetween('sat_mag_boom_arm_2', [boomBase[0], boomBase[1] - 0.10 * S, boomBase[2]], boomTip, 0.014 * S, matFrame, { embed: 0.02 * S, radialSeg: 8, parent: animGroup });

        const sensorGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.088 * S, 0)));
        const sensorCage = markNamedPart(makeMesh('sat_mag_sensor_head', sensorGeo, matFoil));
        sensorCage.position.set(boomTip[0], boomTip[1], boomTip[2]);
        animGroup.add(sensorCage);
        sensorGeo.dispose();

        const sensorGlow = makeMesh('sat_mag_sensor_beacon', new THREE.SphereGeometry(0.036 * S, 10, 8), matGlow, false);
        sensorGlow.position.set(boomTip[0], boomTip[1] + 0.095 * S, boomTip[2]);
        animGroup.add(sensorGlow);

        const helixBase = [0.33 * S, L.busTopY - 0.08 * S, 0.32 * S];
        const helixMast = makeMesh('sat_sband_mast', makeLatheProfile([[0, 0], [0.036 * S, 0], [0.022 * S, 0.18 * S], [0, 0.18 * S]], 10), matFrame);
        helixMast.position.set(helixBase[0], helixBase[1], helixBase[2]);
        animGroup.add(helixMast);

        const coilRingGeo = new THREE.TorusGeometry(0.042 * S, 0.008 * S, 6, 12);
        coilRingGeo.rotateX(Math.PI * 0.5);
        for (let r = 0; r < 3; r++) {
            const ring = makeMesh(`sat_sband_coil_${r + 1}`, coilRingGeo, matFoil);
            ring.position.set(helixBase[0], helixBase[1] + 0.05 * S + r * 0.045 * S, helixBase[2]);
            animGroup.add(ring);
        }
        coilRingGeo.dispose();
    }

    // 10. Sockets & Analytical Colliders
    addSocket('port_a', animGroup, [-L.portX, L.portY, 0], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [L.portX, L.portY, 0], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('thruster_fx', animGroup, [0, 0.04 * S, 0], [Math.PI, 0, 0], { accepts: ['vfx_thruster'] });

    addAutoCollider([busMesh, pedestal], { name: 'col_satellite_core', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider(wingPivots[0], { name: 'col_solar_wing_r', type: 'box', parentNode: wingPivots[0], layer: 'mechanism' });
    addAutoCollider(wingPivots[1], { name: 'col_solar_wing_l', type: 'box', parentNode: wingPivots[1], layer: 'mechanism' });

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