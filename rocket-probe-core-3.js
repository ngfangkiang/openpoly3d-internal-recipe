// Asset: rocket_probe_core | Pack: space_pack | OpenPoly3D V1.0 Recipe
// Blueprint: Unmanned polygonal spacecraft probe core with rotary gyro wheel,
// gimbaled high-gain telemetry dish, recessed avionics/radiator bays & solar vanes.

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
    placement: { surface: 'floor', clearanceRadius: 1.05, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'pipe_ports', 'spacecraft_module', 'telemetry_scanner'],
    sceneTags: ['rocket', 'probe', 'core', 'spacecraft', 'satellite', 'avionics', 'space'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'orbital_gold', options: ['orbital_gold', 'ceramic_white', 'deep_graphite'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        coreSides: { type: 'number', group: 'proportion', default: 8, min: 6, max: 12, step: 2 },
        hasSolarVanes: { type: 'boolean', group: 'structure', default: true },
        hasTelemetryDish: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Orbital Gold Probe', values: { colorway: 'orbital_gold', accentColor: '', coreSides: 8, hasSolarVanes: true, hasTelemetryDish: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Hex Micro-Core', values: { colorway: 'ceramic_white', accentColor: '', coreSides: 6, hasSolarVanes: false, hasTelemetryDish: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Heavy Deep-Space Bus', values: { colorway: 'deep_graphite', accentColor: '', coreSides: 12, hasSolarVanes: true, hasTelemetryDish: true, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Night Telemetry Active', values: { colorway: 'orbital_gold', accentColor: '#00E5FF', coreSides: 8, hasSolarVanes: true, hasTelemetryDish: true, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Inline Ceramic Relay', values: { colorway: 'ceramic_white', accentColor: '#FF9E2C', coreSides: 8, hasSolarVanes: false, hasTelemetryDish: true, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['orbital_solar_array', 'rocket_fuel_tank_core', 'deep_space_comms_dish', 'lunar_lander_thruster'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['orbital_gold', 'ceramic_white', 'deep_graphite'], 'orbital_gold');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const coreSides = clampInt(options.coreSides, 6, 12, 8);
    const hasSolarVanes = options.hasSolarVanes !== undefined ? Boolean(options.hasSolarVanes) : true;
    const hasTelemetryDish = options.hasTelemetryDish !== undefined ? Boolean(options.hasTelemetryDish) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, coreSides, hasSolarVanes, hasTelemetryDish, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        orbital_gold: { bus: '#D4A24C', frame: '#3A414A', hardware: '#B8C4D0', rubber: '#262B34', dish: '#DCE4EC', solar: '#1E3A68', glow: '#00E5FF' },
        ceramic_white: { bus: '#DCE4EC', frame: '#454E5B', hardware: '#D4A24C', rubber: '#282E38', dish: '#EEF5FB', solar: '#224778', glow: '#FF9E2C' },
        deep_graphite: { bus: '#4B5360', frame: '#2E343E', hardware: '#D4A24C', rubber: '#1F242C', dish: '#B8C4D0', solar: '#1A345A', glow: '#FF3B6B' }
    };
    const pal = PALETTES[colorway] || PALETTES.orbital_gold;
    const glowHex = resolveHex(accentColor, pal.glow);

    const rBus = 0.44 * S;
    const rApothem = rBus * Math.cos(Math.PI / coreSides);
    const lowerRingH = 0.16 * S;
    const busH = 0.64 * S;
    const upperRingH = 0.14 * S;
    const busMidY = lowerRingH + busH * 0.5 - 0.015 * S;
    const busTopY = lowerRingH + busH - 0.03 * S;
    const upperRingTopY = busTopY + upperRingH - 0.015 * S;

    const L = strictLayout({
        S,
        coreSides,
        rBus,
        rApothem,
        rLower: 0.48 * S,
        rUpper: 0.42 * S,
        rRotor: 0.25 * S,
        rDish: 0.30 * S,
        rPort: 0.085 * S,
        rGauge: 0.105 * S,
        rBeacon: 0.048 * S,
        lowerRingH,
        busH,
        upperRingH,
        busMidY,
        busTopY,
        upperRingTopY,
        rotorY: upperRingTopY - 0.025 * S,
        turretY: upperRingTopY + 0.04 * S,
        gimbalH: 0.16 * S,
        portX: rBus + 0.13 * S,
        vaneSpan: 0.56 * S,
        vaneH: 0.34 * S
    });

    const matBus = makeMat('mat_probe_bus', 'primary_surface', {
        color: pal.bus,
        roughness: colorway === 'ceramic_white' ? 0.36 : 0.28,
        metalness: colorway === 'ceramic_white' ? 0.18 : 0.54,
        hdrMetalness: colorway === 'ceramic_white' ? 0.28 : 0.86,
        microKind: 'panel_lines',
        weathering: roleProfile.weatheringPreset
    });
    const matFrame = makeMat('mat_probe_frame', 'secondary_trim', {
        color: pal.frame, roughness: 0.42, metalness: 0.50, hdrMetalness: 0.84,
        microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
    });
    const matHardware = makeMat('mat_probe_hardware', 'metal_hardware', {
        color: pal.hardware, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
    });
    const matRotor = makeMat('mat_probe_rotor', 'metal_hardware', {
        color: pal.hardware, roughness: 0.20, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_y'
    });
    const matDish = makeMat('mat_probe_dish', 'primary_surface', {
        color: pal.dish, roughness: 0.32, metalness: 0.36, hdrMetalness: 0.64, aoAxis: 'radial_y'
    });
    const matRubber = makeMat('mat_probe_rubber', 'stone_mineral', {
        color: pal.rubber, roughness: 0.86, metalness: 0.04, microKind: 'rubber'
    });
    const matSolar = makeMat('mat_probe_solar', 'secondary_trim', {
        color: pal.solar, roughness: 0.26, metalness: 0.44, hdrMetalness: 0.72
    });
    const matGlass = makeMat('mat_probe_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.14, transparent: true, opacity: 0.48, depthWrite: false
    });
    const matGlow = makeMat('mat_probe_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.30,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.30,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive, setBasePbr }) => {
        const p = PALETTES[applied.colorway] || PALETTES.orbital_gold;
        const g = rHex(applied.accentColor, p.glow);
        const isCeramic = applied.colorway === 'ceramic_white';
        if (matByName.mat_probe_bus) {
            matByName.mat_probe_bus.color.set(p.bus);
            setBasePbr(matByName.mat_probe_bus, {
                roughness: isCeramic ? 0.36 : 0.28,
                metalness: isCeramic ? 0.18 : 0.54,
                hdrMetalness: isCeramic ? 0.28 : 0.86
            });
        }
        if (matByName.mat_probe_frame) matByName.mat_probe_frame.color.set(p.frame);
        if (matByName.mat_probe_hardware) matByName.mat_probe_hardware.color.set(p.hardware);
        if (matByName.mat_probe_rotor) matByName.mat_probe_rotor.color.set(p.hardware);
        if (matByName.mat_probe_dish) matByName.mat_probe_dish.color.set(p.dish);
        if (matByName.mat_probe_rubber) matByName.mat_probe_rubber.color.set(p.rubber);
        if (matByName.mat_probe_solar) matByName.mat_probe_solar.color.set(p.solar);
        if (matByName.mat_probe_glow) {
            matByName.mat_probe_glow.color.set(g);
            setDayEmissive(matByName.mat_probe_glow, g, 0.30);
            setNightEmissive(matByName.mat_probe_glow, g, 1.55);
        }
    });

    // 1. Primary Lower Docking Collar & Rubber Cushion Ring
    const lowerSealGeo = makeLatheProfile([
        [0, 0], [L.rLower * 0.96, 0], [L.rLower * 0.96, 0.036 * S], [0, 0.036 * S]
    ], 24);
    const lowerSeal = makeMesh('probe_lower_seal', lowerSealGeo, matRubber);
    animGroup.add(lowerSeal);
    lowerSealGeo.dispose();

    const lowerRingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0.028 * S], [L.rLower, 0.028 * S], [L.rLower, 0.072 * S],
        [L.rLower * 0.94, 0.105 * S], [L.rLower * 0.90, 0.105 * S],
        [L.rLower * 0.90, L.lowerRingH], [0, L.lowerRingH]
    ], 24));
    const lowerRing = markNamedPart(makeMesh('probe_lower_ring', lowerRingGeo, matFrame));
    animGroup.add(lowerRing);
    lowerRingGeo.dispose();

    const clampGeo = makeRoundedBox(0.075 * S, 0.07 * S, 0.085 * S, 0.012 * S, 1, 2.5);
    for (let i = 0; i < L.coreSides; i++) {
        const ang = (i / L.coreSides) * Math.PI * 2;
        const clampMesh = makeMesh(`probe_lower_clamp_${i + 1}`, clampGeo, matHardware);
        clampMesh.position.set(Math.cos(ang) * (L.rLower * 0.92), 0.085 * S, Math.sin(ang) * (L.rLower * 0.92));
        clampMesh.rotation.y = -ang + Math.PI * 0.5;
        animGroup.add(clampMesh);
    }
    clampGeo.dispose();

    // 2. Primary Polygonal Probe Avionics Bus
    const angOffset = L.coreSides % 4 === 0 ? Math.PI / L.coreSides : 0;
    const busPts = [];
    for (let i = 0; i < L.coreSides; i++) {
        const a = angOffset + (i / L.coreSides) * Math.PI * 2;
        busPts.push([Math.cos(a) * L.rBus, Math.sin(a) * L.rBus]);
    }
    const busGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(busPts, L.busH, 0.028 * S, { axis: 'y', bevelSegments: 2 }));
    const busMesh = markNamedPart(makeMesh('probe_core_bus', busGeo, matBus));
    busMesh.position.set(0, L.busMidY, 0);
    animGroup.add(busMesh);
    busGeo.dispose();

    // Structural Corner Bumper Ribs along Bus Edges
    const ribGeo = makeRoundedBox(0.044 * S, L.busH * 0.88, 0.056 * S, 0.010 * S, 1, 2.5);
    for (let i = 0; i < L.coreSides; i++) {
        const a = angOffset + (i / L.coreSides) * Math.PI * 2;
        const rib = makeMesh(`probe_bus_rib_${i + 1}`, ribGeo, matFrame);
        rib.position.set(Math.cos(a) * (L.rBus - 0.014 * S), L.busMidY, Math.sin(a) * (L.rBus - 0.014 * S));
        rib.rotation.y = -a + Math.PI * 0.5;
        animGroup.add(rib);
    }
    ribGeo.dispose();

    // 3. Upper Avionics Bulkhead Collar (Recessed Bowl for Gyro Rotor)
    const upperRingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rUpper, 0], [L.rUpper, 0.048 * S],
        [L.rUpper * 0.94, 0.088 * S], [L.rUpper * 0.86, 0.088 * S],
        [L.rUpper * 0.86, L.upperRingH], [L.rUpper * 0.72, L.upperRingH],
        [L.rUpper * 0.68, 0.042 * S], [0, 0.042 * S]
    ], 24));
    const upperRing = markNamedPart(makeMesh('probe_upper_ring', upperRingGeo, matFrame));
    upperRing.position.set(0, L.busTopY, 0);
    animGroup.add(upperRing);
    upperRingGeo.dispose();

    const boltGeo = makeRoundedBox(0.038 * S, 0.028 * S, 0.038 * S, 0.008 * S, 1, 2.5);
    for (let i = 0; i < L.coreSides; i++) {
        const a = (i / L.coreSides) * Math.PI * 2;
        const bolt = makeMesh(`probe_upper_bolt_${i + 1}`, boltGeo, matHardware);
        bolt.position.set(Math.cos(a) * (L.rUpper * 0.79), L.upperRingTopY + 0.01 * S, Math.sin(a) * (L.rUpper * 0.79));
        animGroup.add(bolt);
    }
    boltGeo.dispose();

    // 4. Concentric Reaction Wheel / Gyro Rotor (Always-Active Rotary Mechanism)
    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, L.rotorY, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 24, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const gyroRimGeo = new THREE.TorusGeometry(L.rRotor, 0.028 * S, 10, 24);
    gyroRimGeo.rotateX(Math.PI * 0.5);
    rotorPivot.add(markNamedPart(makeMesh('probe_gyro_wheel', gyroRimGeo, matRotor)));
    gyroRimGeo.dispose();

    const gyroHubGeo = makeLatheProfile([
        [0, -0.045 * S], [0.105 * S, -0.045 * S], [0.105 * S, 0.045 * S], [0.068 * S, 0.072 * S], [0, 0.072 * S]
    ], 16);
    rotorPivot.add(makeMesh('probe_gyro_hub', gyroHubGeo, matFrame));
    gyroHubGeo.dispose();

    const spokeGeo = makeRoundedBox(L.rRotor * 1.92, 0.022 * S, 0.032 * S, 0.006 * S, 1, 2.5);
    for (let k = 0; k < 2; k++) {
        const sp = makeMesh(`probe_gyro_spoke_${k + 1}`, spokeGeo, matRotor);
        sp.rotation.y = k * Math.PI * 0.5;
        rotorPivot.add(sp);
    }
    spokeGeo.dispose();

    // 5. Energy Core Pivot (Hardware Contract Standard)
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.busMidY + 0.14 * S, L.rApothem + 0.015 * S], {
        role: 'energy_core', order: 'XYZ', axes: ['z'], limitsDeg: { z: [-360, 360] }
    }));
    const coreRingGeo = new THREE.TorusGeometry(0.056 * S, 0.012 * S, 8, 16);
    corePivot.add(makeMesh('probe_core_bezel', coreRingGeo, matHardware));
    coreRingGeo.dispose();
    const coreGemGeo = makeLatheProfile([
        [0, -0.02 * S], [0.044 * S, -0.02 * S], [0.044 * S, 0.018 * S], [0.028 * S, 0.032 * S], [0, 0.032 * S]
    ], 12);
    coreGemGeo.rotateX(Math.PI * 0.5);
    corePivot.add(markNamedPart(makeMesh('probe_core_lens', coreGemGeo, matGlow, false)));
    coreGemGeo.dispose();

    // 6. Front (+Z) Recessed Avionics Telemetry Bay & Flight Display Decal
    const frontBayW = 0.28 * S;
    const frontBayH = 0.20 * S;
    const frontBayD = 0.07 * S;
    const frontBayGeo = makeRecessedPanel(frontBayW, frontBayH, frontBayD, 0.024 * S, 0.022 * S, 0.008 * S, { upAxis: '+z' });
    const frontBay = markNamedPart(makeMesh('probe_front_avionics_bay', frontBayGeo, matFrame));
    frontBay.position.set(0, L.busMidY - 0.09 * S, L.rApothem + 0.022 * S);
    animGroup.add(frontBay);
    frontBayGeo.dispose();

    const screenPlateGeo = makeRoundedBox(frontBayW - 0.056 * S, frontBayH - 0.056 * S, 0.018 * S, 0.004 * S, 1, 2.5);
    const screenPlate = makeMesh('probe_telemetry_screen_plate', screenPlateGeo, matRubber);
    screenPlate.position.set(0, L.busMidY - 0.09 * S, L.rApothem + 0.038 * S);
    animGroup.add(screenPlate);
    screenPlateGeo.dispose();

    const matTelemetryDecal = makeCanvasDecal('mat_probe_telemetry', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#0E1724';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(14, 14, w - 28, h - 28);
        ctx2d.strokeStyle = '#3A5878';
        ctx2d.lineWidth = 3;
        ctx2d.beginPath();
        ctx2d.ellipse(w * 0.30, h * 0.54, w * 0.18, h * 0.28, -0.22, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.fillStyle = glowHex;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.30, h * 0.54, 16, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.fillStyle = '#DCE4EC';
        ctx2d.font = 'bold 30px monospace';
        ctx2d.fillText('CORE-01', w * 0.54, h * 0.34, w * 0.38);
        ctx2d.fillStyle = glowHex;
        ctx2d.fillRect(w * 0.54, h * 0.46, w * 0.32, 18);
        ctx2d.fillStyle = '#FF9E2C';
        ctx2d.fillRect(w * 0.54, h * 0.62, w * 0.24, 18);
        ctx2d.fillStyle = '#3FB950';
        ctx2d.fillRect(w * 0.54, h * 0.76, w * 0.36, 14);
    }, {
        width: 512, height: 256, transparent: false,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
    });
    mountSurfaceDecal('probe_telemetry_decal', screenPlate, matTelemetryDecal, [frontBayW - 0.068 * S, frontBayH - 0.068 * S], {
        face: '+z', surfaceOffset: 0.005 * S, parent: animGroup
    });

    // 7. Aft (-Z) Thermal Radiator Bay, Circular Power Gauge & Umbilical Conduit (Back-3/4 Polish)
    const aftBayGeo = makeRecessedPanel(0.30 * S, 0.38 * S, 0.065 * S, 0.026 * S, 0.020 * S, 0.008 * S, { upAxis: '-z' });
    const aftBay = markNamedPart(makeMesh('probe_aft_radiator_bay', aftBayGeo, matFrame));
    aftBay.position.set(0, L.busMidY, -(L.rApothem + 0.02 * S));
    animGroup.add(aftBay);
    aftBayGeo.dispose();

    const aftFinGeo = makeRoundedBox(0.22 * S, 0.022 * S, 0.048 * S, 0.006 * S, 1, 2.5);
    for (let f = 0; f < 4; f++) {
        const fin = makeMesh(`probe_aft_radiator_fin_${f + 1}`, aftFinGeo, matHardware);
        fin.position.set(0, L.busMidY - 0.11 * S + f * 0.048 * S, -(L.rApothem + 0.042 * S));
        animGroup.add(fin);
    }
    aftFinGeo.dispose();

    const gaugeHousingGeo = makeLatheProfile([
        [0, 0], [L.rGauge, 0], [L.rGauge, 0.048 * S], [L.rGauge * 0.92, 0.062 * S], [0, 0.062 * S]
    ], 18);
    gaugeHousingGeo.rotateX(-Math.PI * 0.5);
    const gaugeHousing = makeMesh('probe_aft_gauge_housing', gaugeHousingGeo, matHardware);
    gaugeHousing.position.set(0, L.busMidY + 0.11 * S, -(L.rApothem + 0.015 * S));
    animGroup.add(gaugeHousing);
    gaugeHousingGeo.dispose();

    const matPowerGauge = makeCanvasDecal('mat_probe_power_gauge', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#141A22';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.strokeStyle = '#3FB950';
        ctx2d.lineWidth = 14;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.32, Math.PI * 0.75, Math.PI * 1.9);
        ctx2d.stroke();
        ctx2d.strokeStyle = '#FF9E2C';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.5);
        ctx2d.lineTo(w * 0.74, h * 0.34);
        ctx2d.stroke();
    }, {
        width: 256, height: 256, clipCircle: true,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.20,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.10
    });
    mountSurfaceDecal('probe_aft_gauge_decal', gaugeHousing, matPowerGauge, [L.rGauge * 1.65, L.rGauge * 1.65], {
        face: '-z', shape: 'circle', surfaceOffset: 0.005 * S, parent: animGroup
    });

    const conduitGeo = makeTaperedTube([
        [-0.12 * S, L.busMidY - 0.14 * S, -(L.rApothem + 0.01 * S)],
        [-0.17 * S, L.busMidY - 0.08 * S, -(L.rApothem + 0.065 * S)],
        [-0.16 * S, L.busMidY + 0.06 * S, -(L.rApothem + 0.065 * S)],
        [-0.10 * S, L.busMidY + 0.11 * S, -(L.rApothem + 0.01 * S)]
    ], 0.018 * S, 12, 8, { capEnds: true });
    animGroup.add(makeMesh('probe_aft_umbilical_conduit', conduitGeo, matRubber));
    conduitGeo.dispose();

    // 8. Lateral Umbilical Pipe Ports & RCS Micro-Thruster Quads
    const portGeo = makeLatheProfile([
        [0, 0], [L.rPort * 1.28, 0], [L.rPort * 1.28, 0.036 * S],
        [L.rPort, 0.048 * S], [L.rPort, 0.135 * S],
        [L.rPort * 1.20, 0.135 * S], [L.rPort * 1.20, 0.17 * S], [0, 0.17 * S]
    ], 16);
    const rcsNozzleGeo = makeLatheProfile([
        [0, 0], [0.028 * S, 0], [0.018 * S, 0.022 * S], [0.030 * S, 0.062 * S], [0, 0.062 * S]
    ], 10);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const port = makeMesh(`probe_pipe_port_${tag}`, portGeo, matFrame);
        port.rotation.z = -sgn * Math.PI * 0.5;
        port.position.set(sgn * (L.rBus - 0.03 * S), L.busMidY, 0);
        animGroup.add(port);

        for (const zSgn of [-1, 1]) {
            const rcs = makeMesh(`probe_rcs_nozzle_${tag}_${zSgn > 0 ? 'f' : 'b'}`, rcsNozzleGeo, matHardware);
            rcs.rotation.x = zSgn * Math.PI * 0.5;
            rcs.position.set(sgn * (L.rBus + 0.055 * S), L.busMidY + 0.08 * S, zSgn * 0.03 * S);
            animGroup.add(rcs);
        }
    }
    portGeo.dispose();
    rcsNozzleGeo.dispose();

    // 9. Hero Asymmetric Focal Accents (Below Turret Sweep Envelope)
    // Front-Right Star-Tracker Optical Pod
    const starMount = makeMesh('probe_star_tracker_mount', makeRoundedBox(0.11 * S, 0.12 * S, 0.10 * S, 0.016 * S, 1, 2.5), matFrame);
    starMount.position.set(-0.24 * S, L.busMidY + 0.12 * S, L.rApothem - 0.05 * S);
    starMount.rotation.y = -0.52;
    animGroup.add(starMount);

    const starHoodGeo = makeLatheProfile([
        [0, 0], [0.058 * S, 0], [0.068 * S, 0.055 * S], [0.078 * S, 0.105 * S],
        [0.062 * S, 0.105 * S], [0.050 * S, 0.025 * S], [0, 0.025 * S]
    ], 14);
    starHoodGeo.rotateX(Math.PI * 0.5);
    const starHood = markNamedPart(makeMesh('probe_star_tracker_hood', starHoodGeo, matHardware));
    starHood.position.set(-0.27 * S, L.busMidY + 0.13 * S, L.rApothem - 0.01 * S);
    starHood.rotation.set(-0.22, -0.52, 0);
    animGroup.add(starHood);
    starHoodGeo.dispose();

    const starLens = makeMesh('probe_star_tracker_lens', new THREE.SphereGeometry(0.044 * S, 12, 8), matGlass, false);
    starLens.position.set(-0.29 * S, L.busMidY + 0.145 * S, L.rApothem + 0.025 * S);
    animGroup.add(starLens);

    // Aft-Left Asymmetric RTG Thermal Battery Canister + Status Beacon
    const rtgBodyGeo = makeLatheProfile([
        [0, -0.14 * S], [0.068 * S, -0.14 * S], [0.078 * S, -0.11 * S],
        [0.078 * S, 0.11 * S], [0.068 * S, 0.14 * S], [0, 0.14 * S]
    ], 14);
    const rtgBody = markNamedPart(makeMesh('probe_rtg_canister', rtgBodyGeo, matFrame));
    rtgBody.position.set(0.29 * S, L.busMidY + 0.04 * S, -(L.rApothem - 0.05 * S));
    animGroup.add(rtgBody);
    rtgBodyGeo.dispose();

    const rtgFinGeo = makeRoundedBox(0.18 * S, 0.18 * S, 0.018 * S, 0.005 * S, 1, 2.5);
    for (let k = 0; k < 2; k++) {
        const rFin = makeMesh(`probe_rtg_fin_${k + 1}`, rtgFinGeo, matHardware);
        rFin.position.copy(rtgBody.position);
        rFin.rotation.y = k * Math.PI * 0.5 + 0.4;
        animGroup.add(rFin);
    }
    rtgFinGeo.dispose();

    const beaconBaseGeo = makeLatheProfile([
        [0, 0], [L.rBeacon * 1.15, 0], [L.rBeacon * 1.15, 0.028 * S], [L.rBeacon * 0.85, 0.05 * S], [0, 0.05 * S]
    ], 12);
    const beaconBase = makeMesh('probe_status_beacon_base', beaconBaseGeo, matFrame);
    beaconBase.position.set(0.29 * S, L.busMidY + 0.175 * S, -(L.rApothem - 0.05 * S));
    animGroup.add(beaconBase);
    beaconBaseGeo.dispose();

    const beaconBulb = makeMesh('probe_status_beacon', new THREE.SphereGeometry(L.rBeacon * 0.88, 10, 8), matGlow, false);
    beaconBulb.position.set(0.29 * S, L.busMidY + 0.235 * S, -(L.rApothem - 0.05 * S));
    animGroup.add(beaconBulb);

    // 10. Optional Deployable Side Solar / Radiator Vanes (Structure Knob)
    if (hasSolarVanes) {
        const matSolarCell = makeCanvasDecal('mat_probe_solar_cells', (ctx2d, w, h) => {
            ctx2d.fillStyle = pal.solar;
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = '#6AA8E8';
            ctx2d.lineWidth = 4;
            for (let x = 32; x < w; x += 64) {
                ctx2d.beginPath(); ctx2d.moveTo(x, 8); ctx2d.lineTo(x, h - 8); ctx2d.stroke();
            }
            for (let y = 32; y < h; y += 64) {
                ctx2d.beginPath(); ctx2d.moveTo(8, y); ctx2d.lineTo(w - 8, y); ctx2d.stroke();
            }
            ctx2d.strokeStyle = '#D4A24C';
            ctx2d.lineWidth = 8;
            ctx2d.strokeRect(8, 8, w - 16, h - 16);
        }, { width: 256, height: 128, transparent: false, roughness: 0.24, metalness: 0.36 });

        const bracketGeo = makeRoundedBox(0.11 * S, 0.10 * S, 0.11 * S, 0.016 * S, 1, 2.5);
        const vaneFrameGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.vaneSpan, L.vaneH, 0.036 * S, 0.010 * S, 1, 2.5));
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const vanePivot = markNamedPart(mountPivotAtLocal(`vane_${tag}_pivot`, animGroup, [sgn * (L.rBus + 0.02 * S), L.busMidY - 0.10 * S, 0], {
                role: 'solar_vane_hinge', order: 'XYZ', axes: ['z'],
                limitsDeg: { z: sgn > 0 ? [-25, 75] : [-75, 25] }
            }));
            const vaneOffset = makeOffsetGroup(vanePivot, `vane_${tag}_offset`, { rot: [0.18, 0, sgn * 0.10] });
            const bracket = makeMesh(`probe_vane_bracket_${tag}`, bracketGeo, matFrame);
            bracket.position.set(sgn * 0.03 * S, 0, 0);
            vaneOffset.add(bracket);

            const panel = markNamedPart(makeMesh(`probe_solar_vane_${tag}`, vaneFrameGeo, matSolar));
            panel.position.set(sgn * (L.vaneSpan * 0.5 + 0.06 * S), 0, 0);
            vaneOffset.add(panel);

            mountSurfaceDecal(`probe_solar_decal_${tag}_f`, panel, matSolarCell, [L.vaneSpan * 0.88, L.vaneH * 0.84], {
                face: '+z', surfaceOffset: 0.005 * S, parent: vaneOffset
            });
            mountSurfaceDecal(`probe_solar_decal_${tag}_b`, panel, matSolarCell, [L.vaneSpan * 0.88, L.vaneH * 0.84], {
                face: '-z', surfaceOffset: 0.005 * S, parent: vaneOffset
            });
            makeStrutBetween(`probe_vane_strut_${tag}`, [0, 0.05 * S, 0], [sgn * 0.18 * S, 0.10 * S, 0], 0.016 * S, matHardware, {
                embed: 0.015 * S, parent: vaneOffset
            });
        }
        bracketGeo.dispose();
        vaneFrameGeo.dispose();
    }

    // 11. Top Concentric Telemetry Turret (High-Gain Dish OR Compact Omni-Beacon)
    const turretYaw = markNamedPart(mountPivotAtLocal('turret_yaw_pivot', animGroup, [0, L.turretY, 0], {
        role: 'turret_yaw', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 6, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));

    const mastPedestalGeo = makeLatheProfile([
        [0, -0.04 * S], [0.105 * S, -0.04 * S], [0.105 * S, 0.045 * S], [0.082 * S, 0.085 * S], [0, 0.085 * S]
    ], 16);
    turretYaw.add(markNamedPart(makeMesh('probe_turret_pedestal', mastPedestalGeo, matFrame)));
    mastPedestalGeo.dispose();

    let muzzleParent = turretYaw;
    let muzzlePos = [0, 0.34 * S, 0];

    if (hasTelemetryDish) {
        const cheekGeo = makeRoundedBox(0.036 * S, 0.12 * S, 0.095 * S, 0.010 * S, 1, 2.5);
        for (const sgn of [-1, 1]) {
            const cheek = makeMesh(`probe_gimbal_cheek_${sgn > 0 ? 'l' : 'r'}`, cheekGeo, matHardware);
            cheek.position.set(sgn * 0.072 * S, 0.115 * S, 0);
            turretYaw.add(cheek);
        }
        cheekGeo.dispose();

        const barrelPitch = markNamedPart(mountPivotAtLocal('barrel_pitch_pivot', turretYaw, [0, L.gimbalH, 0], {
            role: 'barrel_pitch', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-30, 15] }
        }));
        const dishOffset = makeOffsetGroup(barrelPitch, 'probe_dish_offset', { rot: [0.52, 0, 0] });

        const dishGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, -0.025 * S], [0.09 * S, -0.02 * S], [0.21 * S, 0.035 * S], [L.rDish, 0.135 * S],
            [L.rDish * 0.96, 0.155 * S], [0.20 * S, 0.062 * S], [0.08 * S, 0.018 * S], [0, 0.012 * S]
        ], 24));
        const dishMesh = markNamedPart(makeMesh('probe_high_gain_dish', dishGeo, matDish));
        dishMesh.position.set(0, 0.04 * S, 0);
        dishOffset.add(dishMesh);
        dishGeo.dispose();

        const feedGeo = makeLatheProfile([
            [0, 0], [0.042 * S, 0], [0.048 * S, 0.032 * S], [0.028 * S, 0.075 * S], [0, 0.075 * S]
        ], 12);
        const feedMesh = makeMesh('probe_dish_feedhorn', feedGeo, matHardware);
        feedMesh.position.set(0, 0.24 * S, 0);
        dishOffset.add(feedMesh);
        feedGeo.dispose();

        const feedTip = makeMesh('probe_dish_emitter', new THREE.SphereGeometry(0.028 * S, 10, 8), matGlow, false);
        feedTip.position.set(0, 0.325 * S, 0);
        dishOffset.add(feedTip);

        for (let t = 0; t < 3; t++) {
            const ang = (t / 3) * Math.PI * 2 + Math.PI / 6;
            makeStrutBetween(
                `probe_dish_tripod_${t + 1}`,
                [Math.cos(ang) * (L.rDish * 0.68), 0.11 * S, Math.sin(ang) * (L.rDish * 0.68)],
                [Math.cos(ang) * 0.03 * S, 0.26 * S, Math.sin(ang) * 0.03 * S],
                0.011 * S, matFrame, { embed: 0.012 * S, parent: dishOffset }
            );
        }
        muzzleParent = dishOffset;
        muzzlePos = [0, 0.35 * S, 0];
    } else {
        const domeGeo = makeLatheProfile([
            [0, 0.065 * S], [0.11 * S, 0.065 * S], [0.125 * S, 0.11 * S],
            [0.095 * S, 0.175 * S], [0.045 * S, 0.205 * S], [0, 0.215 * S]
        ], 18);
        turretYaw.add(markNamedPart(makeMesh('probe_omni_dome', domeGeo, matDish)));
        domeGeo.dispose();

        const whipGeo = makeLatheProfile([
            [0, 0], [0.014 * S, 0], [0.008 * S, 0.22 * S], [0, 0.225 * S]
        ], 8);
        for (const sgn of [-1, 1]) {
            const whip = makeMesh(`probe_omni_whip_${sgn > 0 ? 'l' : 'r'}`, whipGeo, matHardware);
            whip.position.set(sgn * 0.075 * S, 0.14 * S, 0);
            whip.rotation.z = -sgn * 0.28;
            turretYaw.add(whip);
        }
        whipGeo.dispose();

        const omniBeacon = makeMesh('probe_omni_tip', new THREE.SphereGeometry(0.032 * S, 10, 8), matGlow, false);
        omniBeacon.position.set(0, 0.23 * S, 0);
        turretYaw.add(omniBeacon);
        muzzlePos = [0, 0.26 * S, 0];
    }

    // 12. Sockets & Analytical Colliders
    addSocket('port_a', animGroup, [-L.portX, L.busMidY, 0], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [L.portX, L.busMidY, 0], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('turret_muzzle', muzzleParent, muzzlePos, [0, 0, 0], { accepts: ['vfx_muzzle'] });
    addSocket('top_stack', animGroup, [0, L.upperRingTopY, 0], [0, 0, 0], { accepts: ['prop_small', 'pipe_port'] });

    addAutoCollider([lowerRing, busMesh, upperRing], { name: 'col_probe_core_bus', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider(turretYaw, { name: 'col_probe_telemetry_turret', type: 'capsule', parentNode: turretYaw, layer: 'mechanism' });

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