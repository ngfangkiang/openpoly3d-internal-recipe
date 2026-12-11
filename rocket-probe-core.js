// Asset: rocket_probe_core | Pack: space_pack | OpenPoly3D V1.0 Recipe
// Archetype: hero_vehicle_mech (16C_precision_machinery) | Rig: rotary_mechanism
// Stylized aerospace probe core with Kapton MLI panels, spinning reaction wheel, star tracker, RCS pods, and modular dish/solar wings.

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
    placement: { surface: 'floor', clearanceRadius: 1.15, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'pipe_ports', 'space_probe'],
    sceneTags: ['rocket', 'probe', 'satellite', 'spacecraft', 'avionics', 'gyro', 'sci_fi', 'space'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'gold_kapton', options: ['gold_kapton', 'orbital_white', 'deep_cobalt'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        coreSides: { type: 'number', group: 'proportion', default: 8, min: 6, max: 12, step: 2 },
        hasSolarWings: { type: 'boolean', group: 'structure', default: true },
        hasTopDish: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Gold Kapton Deep-Space Core',
            values: { colorway: 'gold_kapton', accentColor: '', coreSides: 8, hasSolarWings: true, hasTopDish: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Hex Avionics Bus',
            values: { colorway: 'orbital_white', accentColor: '', coreSides: 6, hasSolarWings: false, hasTopDish: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Heavy 12-Facet Relay Core',
            values: { colorway: 'deep_cobalt', accentColor: '', coreSides: 12, hasSolarWings: true, hasTopDish: true, nightMode: false, scale: 1.18 }
        },
        night_or_state: {
            label: 'Night Telemetry Active Core',
            values: { colorway: 'gold_kapton', accentColor: '#00E5FF', coreSides: 10, hasSolarWings: true, hasTopDish: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Orbital White Solar Bus',
            values: { colorway: 'orbital_white', accentColor: '#FF9E2C', coreSides: 8, hasSolarWings: true, hasTopDish: false, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['orbital_solar_array', 'deep_space_dish_relay', 'rcs_thruster_block', 'cryo_fuel_tank_stage'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeCogPoints, makeBeveledExtrude, makeRecessedPanel,
        makeLatheProfile, makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['gold_kapton', 'orbital_white', 'deep_cobalt'], 'gold_kapton');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const coreSides = clampInt(options.coreSides, 6, 12, 8);
    const hasSolarWings = options.hasSolarWings !== undefined ? Boolean(options.hasSolarWings) : true;
    const hasTopDish = options.hasTopDish !== undefined ? Boolean(options.hasTopDish) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, coreSides, hasSolarWings, hasTopDish, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        gold_kapton: { bus: '#DCE4EC', foil: '#D4A24C', frame: '#3A414A', gyro: '#B8C4D0', solar: '#1E3F7A', rubber: '#262B33', glow: '#00E5FF' },
        orbital_white: { bus: '#EEF5FB', foil: '#C4CCD6', frame: '#454D59', gyro: '#D4A24C', solar: '#22498C', rubber: '#2B303A', glow: '#FF9E2C' },
        deep_cobalt: { bus: '#2F5FA8', foil: '#D8AA56', frame: '#2E3540', gyro: '#C8D2DC', solar: '#162D5A', rubber: '#20242C', glow: '#38BDF8' }
    };
    const pal = PALETTES[colorway] || PALETTES.gold_kapton;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        coreSides,
        hasSolarWings,
        hasTopDish,
        rBotDock: 0.56 * S,
        hBotDock: 0.16 * S,
        rBus: 0.50 * S,
        hBus: 0.76 * S,
        yBusBase: 0.16 * S,
        yBusCenter: 0.54 * S,
        yBusTop: 0.92 * S,
        yGyro: 1.02 * S,
        rGyroOuter: 0.44 * S,
        yTopDock: 1.12 * S,
        hTopDock: 0.12 * S,
        yTopPort: 1.24 * S,
        yDishPivot: 1.28 * S,
        rDish: 0.42 * S,
        wingSpan: 0.78 * S,
        wingChord: 0.42 * S,
        smoothness: roleProfile.smoothness || 2.45
    });

    const matBus = makeMat('mat_probe_bus', 'primary_surface', {
        color: pal.bus, roughness: 0.34, metalness: 0.40, hdrMetalness: 0.76, microKind: 'panel_lines'
    });
    const matFoil = makeMat('mat_probe_foil', 'secondary_trim', {
        color: pal.foil, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.90, microKind: 'metal'
    });
    const matFrame = makeMat('mat_probe_frame', 'metal_hardware', {
        color: pal.frame, roughness: 0.42, metalness: 0.50, hdrMetalness: 0.84, microKind: 'panel_lines'
    });
    const matGyro = makeMat('mat_probe_gyro', 'metal_hardware', {
        color: pal.gyro, roughness: 0.20, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_y'
    });
    const matRubber = makeMat('mat_probe_rubber', 'stone_mineral', {
        color: pal.rubber, roughness: 0.86, metalness: 0.04, microKind: 'rubber'
    });
    const matSolar = makeMat('mat_probe_solar', 'glass_clear', {
        color: pal.solar, roughness: 0.14, metalness: 0.32, hdrMetalness: 0.55, microKind: 'panel_lines'
    });
    const matLens = makeMat('mat_probe_lens', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.16, transparent: true, opacity: 0.58, depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_probe_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.gold_kapton;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_probe_bus) matByName.mat_probe_bus.color.set(p.bus);
        if (matByName.mat_probe_foil) matByName.mat_probe_foil.color.set(p.foil);
        if (matByName.mat_probe_frame) matByName.mat_probe_frame.color.set(p.frame);
        if (matByName.mat_probe_gyro) matByName.mat_probe_gyro.color.set(p.gyro);
        if (matByName.mat_probe_solar) matByName.mat_probe_solar.color.set(p.solar);
        if (matByName.mat_probe_rubber) matByName.mat_probe_rubber.color.set(p.rubber);
        if (matByName.mat_probe_glow) {
            matByName.mat_probe_glow.color.set(g);
            setDayEmissive(matByName.mat_probe_glow, g, 0.35);
            setNightEmissive(matByName.mat_probe_glow, g, 1.55);
        }
    });

    const botDockGeo = makeLatheProfile([
        [0, 0], [L.rBotDock, 0], [L.rBotDock, 0.045 * S], [L.rBotDock * 0.94, 0.065 * S],
        [L.rBotDock * 0.94, 0.125 * S], [L.rBus * 0.98, L.hBotDock], [0, L.hBotDock]
    ], 20);
    animGroup.add(markNamedPart(makeMesh('probe_bottom_dock_collar', botDockGeo, matFrame)));
    botDockGeo.dispose();

    const gasketGeo = makeLatheProfile([
        [0, 0], [L.rBotDock * 1.02, 0], [L.rBotDock * 1.02, 0.028 * S],
        [L.rBotDock * 0.99, 0.036 * S], [0, 0.036 * S]
    ], 20);
    animGroup.add(makeMesh('probe_bottom_gasket', gasketGeo, matRubber));
    gasketGeo.dispose();

    const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.075 * S, 0.095 * S, 0.065 * S, 0.012 * S, 2, L.smoothness));
    for (let i = 0; i < 6; i++) {
        const ang = (i / 6) * Math.PI * 2 + Math.PI / 6;
        const lug = makeMesh(`probe_dock_clamp_${i + 1}`, clampGeo, matGyro);
        lug.position.set(Math.sin(ang) * (L.rBotDock * 0.95), 0.095 * S, Math.cos(ang) * (L.rBotDock * 0.95));
        lug.rotation.y = ang;
        animGroup.add(lug);
    }
    clampGeo.dispose();

    const polyPts = [];
    for (let i = 0; i < L.coreSides; i++) {
        const a = (i / L.coreSides) * Math.PI * 2 + Math.PI / L.coreSides;
        polyPts.push([Math.cos(a) * L.rBus, Math.sin(a) * L.rBus]);
    }
    const busGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(polyPts, L.hBus, 0.026 * S, { axis: 'y', bevelSegments: 2 }));
    const busMesh = markNamedPart(makeMesh('probe_avionics_bus', busGeo, matBus));
    busMesh.position.set(0, L.yBusCenter, 0);
    animGroup.add(busMesh);
    busGeo.dispose();

    const collarGeo = makeLatheProfile([
        [0, -0.025 * S], [L.rBus * 1.03, -0.025 * S], [L.rBus * 1.05, 0],
        [L.rBus * 1.03, 0.032 * S], [0, 0.032 * S]
    ], 20);
    const botBusRing = makeMesh('probe_bus_lower_ring', collarGeo, matFrame);
    botBusRing.position.set(0, L.yBusBase + 0.02 * S, 0);
    const topBusRing = makeMesh('probe_bus_upper_ring', collarGeo, matFrame);
    topBusRing.position.set(0, L.yBusTop - 0.02 * S, 0);
    animGroup.add(botBusRing, topBusRing);
    collarGeo.dispose();

    const flatApothem = L.rBus * Math.cos(Math.PI / L.coreSides);

    const frontBayGeo = makeRecessedPanel(0.36 * S, 0.34 * S, 0.075 * S, 0.028 * S, 0.038 * S, 0.010 * S, { upAxis: '+z' });
    const frontBay = markNamedPart(makeMesh('probe_front_avionics_bay', frontBayGeo, matFrame));
    frontBay.position.set(0, L.yBusCenter - 0.06 * S, flatApothem + 0.018 * S);
    animGroup.add(frontBay);
    frontBayGeo.dispose();

    const matTelemetry = makeCanvasDecal('mat_probe_telemetry', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#0D1520';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#1E3A5F';
        ctx2d.lineWidth = 4;
        for (let g = 1; g < 6; g++) {
            ctx2d.beginPath(); ctx2d.moveTo(0, (h / 6) * g); ctx2d.lineTo(w, (h / 6) * g); ctx2d.stroke();
            ctx2d.beginPath(); ctx2d.moveTo((w / 6) * g, 0); ctx2d.lineTo((w / 6) * g, h); ctx2d.stroke();
        }
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 8;
        ctx2d.beginPath();
        ctx2d.ellipse(w * 0.5, h * 0.44, w * 0.34, h * 0.19, -0.22, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.fillStyle = '#FF9E2C';
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.44, 24, 0, Math.PI * 2); ctx2d.fill();
        ctx2d.fillStyle = glowHex;
        ctx2d.beginPath(); ctx2d.arc(w * 0.79, h * 0.35, 11, 0, Math.PI * 2); ctx2d.fill();
        ctx2d.fillStyle = '#DCE4EC';
        ctx2d.font = 'bold 34px monospace';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('PROBE CORE MK-IV', w * 0.5, h * 0.14, w * 0.86);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 28px monospace';
        ctx2d.fillText('APO 420KM  GYRO OK', w * 0.5, h * 0.84, w * 0.86);
        ctx2d.fillStyle = '#3FB950';
        ctx2d.fillRect(w * 0.12, h * 0.89, w * 0.52, 18);
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 4;
        ctx2d.strokeRect(w * 0.12, h * 0.89, w * 0.76, 18);
    }, {
        width: 512, height: 512, transparent: false,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });
    mountSurfaceDecal('probe_telemetry_screen', frontBay, matTelemetry, [0.27 * S, 0.25 * S], {
        face: '+z', insideRecess: true, recessDepth: 0.036 * S, surfaceOffset: 0.0045 * S, parent: animGroup
    });

    const ledGeo = new THREE.SphereGeometry(0.018 * S, 8, 6);
    for (const sx of [-1, 1]) {
        const led = makeMesh(`probe_front_led_${sx > 0 ? 'l' : 'r'}`, ledGeo, matGlow, false);
        led.position.set(sx * 0.15 * S, L.yBusCenter - 0.27 * S, flatApothem + 0.036 * S);
        animGroup.add(led);
    }
    ledGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.yBusCenter + 0.21 * S, flatApothem + 0.015 * S], {
        role: 'energy_core', order: 'XYZ', axes: ['z'], limitsDeg: { z: [-360, 360] }
    }));
    const coreBezelGeo = new THREE.TorusGeometry(0.095 * S, 0.018 * S, 8, 16);
    corePivot.add(makeMesh('probe_core_bezel', coreBezelGeo, matFoil));
    coreBezelGeo.dispose();
    const coreCrystalGeo = makeFaceted(new THREE.OctahedronGeometry(0.068 * S, 1));
    corePivot.add(markNamedPart(makeMesh('probe_quantum_core_crystal', coreCrystalGeo, matGlow, false)));
    coreCrystalGeo.dispose();

    const rearBayGeo = makeRecessedPanel(0.36 * S, 0.44 * S, 0.075 * S, 0.028 * S, 0.036 * S, 0.010 * S, { upAxis: '-z' });
    const rearBay = markNamedPart(makeMesh('probe_rear_radiator_bay', rearBayGeo, matFrame));
    rearBay.position.set(0, L.yBusCenter, -(flatApothem + 0.016 * S));
    animGroup.add(rearBay);
    rearBayGeo.dispose();

    const louverGeo = makeRoundedBox(0.28 * S, 0.026 * S, 0.042 * S, 0.006 * S, 1, 2.5);
    for (let i = 0; i < 4; i++) {
        const louver = makeMesh(`probe_radiator_louver_${i + 1}`, louverGeo, matGyro);
        louver.position.set(0, L.yBusCenter - 0.12 * S + i * 0.08 * S, -(flatApothem + 0.034 * S));
        animGroup.add(louver);
    }
    louverGeo.dispose();

    const tankGeo = new THREE.SphereGeometry(0.085 * S, 12, 10);
    for (const sx of [-1, 1]) {
        const tank = makeMesh(`probe_helium_tank_${sx > 0 ? 'l' : 'r'}`, tankGeo, matFoil);
        tank.position.set(sx * 0.24 * S, L.yBusCenter - 0.18 * S, -(flatApothem * 0.86 + 0.03 * S));
        animGroup.add(tank);
    }
    tankGeo.dispose();
    makeStrutBetween('probe_rear_conduit',
        [-0.24 * S, L.yBusCenter - 0.18 * S, -(flatApothem * 0.86 + 0.03 * S)],
        [0.24 * S, L.yBusCenter - 0.18 * S, -(flatApothem * 0.86 + 0.03 * S)],
        0.020 * S, matRubber, { embed: 0.015 * S, radialSeg: 8, parent: animGroup }
    );

    const foilPanelGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.038 * S, 0.48 * S, 0.32 * S, 0.010 * S, 2, L.smoothness));
    const rivetGeo = new THREE.CylinderGeometry(0.014 * S, 0.016 * S, 0.014 * S, 6);
    rivetGeo.rotateZ(Math.PI * 0.5);
    for (const sx of [-1, 1]) {
        const panel = makeMesh(`probe_kapton_panel_${sx > 0 ? 'l' : 'r'}`, foilPanelGeo, matFoil);
        panel.position.set(sx * (flatApothem + 0.010 * S), L.yBusCenter, 0);
        animGroup.add(panel);
        for (const ry of [-0.18 * S, 0.18 * S]) {
            const riv = makeMesh(`probe_kapton_rivet_${sx > 0 ? 'l' : 'r'}_${ry > 0 ? 't' : 'b'}`, rivetGeo, matGyro);
            riv.position.set(sx * (flatApothem + 0.028 * S), L.yBusCenter + ry, 0.11 * S);
            animGroup.add(riv);
        }
    }
    foilPanelGeo.dispose();
    rivetGeo.dispose();

    const rcsBodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.12 * S, 0.11 * S, 0.018 * S, 2, L.smoothness));
    const rcsNozzleGeo = makeLatheProfile([
        [0, 0], [0.024 * S, 0], [0.016 * S, 0.028 * S], [0.036 * S, 0.075 * S], [0, 0.075 * S]
    ], 10);
    const rcsAngles = [Math.PI * 0.25, Math.PI * 0.75, Math.PI * 1.25, Math.PI * 1.75];
    rcsAngles.forEach((ang, idx) => {
        const rx = Math.sin(ang) * (L.rBus * 0.96);
        const rz = Math.cos(ang) * (L.rBus * 0.96);
        const pod = makeMesh(`probe_rcs_pod_${idx + 1}`, rcsBodyGeo, matFrame);
        pod.position.set(rx, L.yBusCenter + 0.16 * S, rz);
        pod.rotation.y = ang;
        animGroup.add(pod);

        const noz = makeMesh(`probe_rcs_nozzle_${idx + 1}`, rcsNozzleGeo, matGyro);
        noz.position.set(Math.sin(ang) * (L.rBus * 1.06), L.yBusCenter + 0.16 * S, Math.cos(ang) * (L.rBus * 1.06));
        noz.rotation.set(0, ang, 0);
        noz.rotateX(Math.PI * 0.5);
        animGroup.add(noz);

        addSocket(`thruster_fx_${idx + 1}`, animGroup,
            [Math.sin(ang) * (L.rBus * 1.18), L.yBusCenter + 0.16 * S, Math.cos(ang) * (L.rBus * 1.18)],
            [0, ang, 0], { accepts: ['vfx_thruster'] }
        );
    });
    rcsBodyGeo.dispose();
    rcsNozzleGeo.dispose();

    const trackerX = L.rBus * 0.68;
    const trackerZ = L.rBus * 0.68;
    const trackerBody = makeMesh('probe_star_tracker_body', bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.14 * S, 0.16 * S, 0.020 * S, 2, L.smoothness)), matFrame);
    trackerBody.position.set(trackerX, L.yBusCenter - 0.18 * S, trackerZ);
    trackerBody.rotation.y = Math.PI * 0.25;
    animGroup.add(trackerBody);

    const baffleGeo = makeLatheProfile([
        [0, 0], [0.048 * S, 0], [0.064 * S, 0.095 * S], [0.052 * S, 0.095 * S], [0.038 * S, 0.015 * S], [0, 0.015 * S]
    ], 12);
    const trackerBaffle = makeMesh('probe_star_tracker_baffle', baffleGeo, matRubber);
    trackerBaffle.position.set(trackerX + 0.05 * S, L.yBusCenter - 0.18 * S, trackerZ + 0.05 * S);
    trackerBaffle.rotation.set(0, Math.PI * 0.25, 0);
    trackerBaffle.rotateX(Math.PI * 0.5);
    animGroup.add(trackerBaffle);
    baffleGeo.dispose();

    const trackerLens = makeMesh('probe_star_tracker_lens', new THREE.SphereGeometry(0.040 * S, 10, 8), matLens, false);
    trackerLens.position.set(trackerX + 0.065 * S, L.yBusCenter - 0.18 * S, trackerZ + 0.065 * S);
    animGroup.add(trackerLens);

    const whipBaseX = -(L.rBus * 0.82);
    const whipBaseZ = -(L.rBus * 0.52);
    const whipBox = makeMesh('probe_telemetry_whip_base', makeRoundedBox(0.11 * S, 0.14 * S, 0.10 * S, 0.016 * S, 2, L.smoothness), matFrame);
    whipBox.position.set(whipBaseX, L.yBusCenter + 0.22 * S, whipBaseZ);
    animGroup.add(whipBox);
    makeStrutBetween('probe_telemetry_whip_mast',
        [whipBaseX, L.yBusCenter + 0.26 * S, whipBaseZ],
        [whipBaseX - 0.12 * S, L.yBusTop + 0.28 * S, whipBaseZ - 0.08 * S],
        [0.014 * S, 0.007 * S], matGyro, { embed: 0.018 * S, radialSeg: 8, parent: animGroup }
    );
    const whipTip = makeMesh('probe_telemetry_whip_tip', new THREE.SphereGeometry(0.024 * S, 8, 6), matGlow, false);
    whipTip.position.set(whipBaseX - 0.12 * S, L.yBusTop + 0.28 * S, whipBaseZ - 0.08 * S);
    animGroup.add(whipTip);

    const neckGeo = makeLatheProfile([
        [0, 0], [0.22 * S, 0], [0.22 * S, 0.22 * S], [0, 0.22 * S]
    ], 16);
    const neckShaft = makeMesh('probe_gyro_shaft', neckGeo, matFrame);
    neckShaft.position.set(0, L.yBusTop - 0.02 * S, 0);
    animGroup.add(neckShaft);
    neckGeo.dispose();

    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, L.yGyro, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] }, idleMotion: { spinRpm: 24, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const gyroWheelGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        makeCogPoints(L.coreSides * 2, L.rGyroOuter, L.rGyroOuter * 0.84, 0.45),
        0.09 * S, 0.012 * S, { axis: 'y', bevelSegments: 1 }
    ));
    rotorPivot.add(markNamedPart(makeMesh('probe_reaction_wheel', gyroWheelGeo, matGyro)));
    gyroWheelGeo.dispose();

    const gyroHubGeo = makeLatheProfile([
        [0, -0.055 * S], [0.26 * S, -0.055 * S], [0.26 * S, 0.055 * S], [0, 0.055 * S]
    ], 16);
    rotorPivot.add(makeMesh('probe_reaction_wheel_hub', gyroHubGeo, matFoil));
    gyroHubGeo.dispose();

    const spokeGeo = makeRoundedBox(L.rGyroOuter * 1.72, 0.042 * S, 0.052 * S, 0.008 * S, 1, 2.5);
    for (let k = 0; k < 2; k++) {
        const sp = makeMesh(`probe_gyro_spoke_${k + 1}`, spokeGeo, matGyro);
        sp.rotation.y = k * Math.PI * 0.5;
        rotorPivot.add(sp);
    }
    spokeGeo.dispose();

    const topDockGeo = makeLatheProfile([
        [0, 0], [L.rBus * 0.86, 0], [L.rBus * 0.90, 0.03 * S], [L.rBus * 0.84, 0.08 * S],
        [L.rBus * 0.72, L.hTopDock], [0, L.hTopDock]
    ], 20);
    const topDock = markNamedPart(makeMesh('probe_top_dock_adapter', topDockGeo, matFrame));
    topDock.position.set(0, L.yTopDock, 0);
    animGroup.add(topDock);
    topDockGeo.dispose();

    const topCapRing = makeMesh('probe_top_dock_gasket', new THREE.TorusGeometry(L.rBus * 0.68, 0.022 * S, 8, 20), matRubber);
    topCapRing.rotation.x = Math.PI * 0.5;
    topCapRing.position.set(0, L.yTopPort - 0.008 * S, 0);
    animGroup.add(topCapRing);

    let turretYawPivot = null;
    if (L.hasTopDish) {
        turretYawPivot = markNamedPart(mountPivotAtLocal('turret_yaw_pivot', animGroup, [0, L.yDishPivot, 0], {
            role: 'radar_yaw', order: 'YXZ', axes: ['y'],
            limitsDeg: { y: [-360, 360] }, idleMotion: { spinRpm: 8, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
        }));
        const pedGeo = makeLatheProfile([
            [0, -0.05 * S], [0.16 * S, -0.05 * S], [0.14 * S, 0.12 * S], [0.10 * S, 0.16 * S], [0, 0.16 * S]
        ], 14);
        turretYawPivot.add(makeMesh('probe_dish_pedestal', pedGeo, matFrame));
        pedGeo.dispose();

        const dishPitchPivot = markNamedPart(mountPivotAtLocal('barrel_pitch_pivot', turretYawPivot, [0, 0.17 * S, 0], {
            role: 'dish_pitch', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-40, 20] }
        }));
        const dishOffset = makeOffsetGroup(dishPitchPivot, 'dish_tilt_offset', { rot: [-0.42, 0, 0] });

        const dishGeo = makeLatheProfile([
            [0, 0], [0.10 * S, 0.01 * S], [0.24 * S, 0.055 * S], [L.rDish, 0.15 * S],
            [L.rDish, 0.175 * S], [0.24 * S, 0.08 * S], [0.09 * S, 0.035 * S], [0, 0.028 * S]
        ], 20);
        dishOffset.add(markNamedPart(makeMesh('probe_high_gain_dish', dishGeo, matBus)));
        dishGeo.dispose();

        const dishRimGeo = new THREE.TorusGeometry(L.rDish, 0.016 * S, 8, 22);
        dishRimGeo.rotateX(Math.PI * 0.5);
        const dishRim = makeMesh('probe_dish_rim', dishRimGeo, matFoil);
        dishRim.position.set(0, 0.162 * S, 0);
        dishOffset.add(dishRim);
        dishRimGeo.dispose();

        for (let t = 0; t < 3; t++) {
            const ta = (t / 3) * Math.PI * 2;
            makeStrutBetween(`probe_dish_tripod_${t + 1}`,
                [Math.cos(ta) * (L.rDish * 0.72), 0.11 * S, Math.sin(ta) * (L.rDish * 0.72)],
                [0, 0.34 * S, 0],
                0.011 * S, matFrame, { embed: 0.015 * S, radialSeg: 6, parent: dishOffset }
            );
        }

        const feedGeo = makeLatheProfile([
            [0, 0], [0.045 * S, 0], [0.055 * S, 0.045 * S], [0.032 * S, 0.075 * S], [0, 0.075 * S]
        ], 12);
        const feedHorn = makeMesh('probe_dish_feedhorn', feedGeo, matFoil);
        feedHorn.position.set(0, 0.31 * S, 0);
        dishOffset.add(feedHorn);
        feedGeo.dispose();

        const feedGlow = makeMesh('probe_dish_beacon', new THREE.SphereGeometry(0.028 * S, 8, 6), matGlow, false);
        feedGlow.position.set(0, 0.395 * S, 0);
        dishOffset.add(feedGlow);
    } else {
        const domeCap = makeMesh('probe_top_sensor_dome', new THREE.SphereGeometry(0.14 * S, 14, 10, 0, Math.PI * 2, 0, Math.PI * 0.5), matLens, false);
        domeCap.position.set(0, L.yTopPort - 0.005 * S, 0);
        const innerEmitter = makeMesh('probe_top_sensor_core', new THREE.SphereGeometry(0.065 * S, 10, 8), matGlow, false);
        innerEmitter.position.set(0, L.yTopPort + 0.025 * S, 0);
        animGroup.add(domeCap, innerEmitter);
    }

    const wingPivots = [];
    if (L.hasSolarWings) {
        const frameGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.wingSpan, 0.036 * S, L.wingChord, 0.010 * S, 2, L.smoothness));
        const cellGeo = makeRoundedBox(L.wingSpan * 0.42, 0.044 * S, L.wingChord * 0.84, 0.006 * S, 1, 2.5);
        const yokeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.14 * S, 0.14 * S, 0.018 * S, 2, L.smoothness));
        const ribGeo = makeRoundedBox(0.024 * S, 0.048 * S, L.wingChord * 0.90, 0.005 * S, 1, 2.5);

        for (const sgn of [-1, 1]) {
            const side = sgn > 0 ? 'l' : 'r';
            const yoke = makeMesh(`probe_wing_yoke_${side}`, yokeGeo, matFrame);
            yoke.position.set(sgn * (flatApothem + 0.042 * S), L.yBusCenter, 0);
            animGroup.add(yoke);

            const wingPivot = markNamedPart(mountPivotAtLocal(`wing_${side}_pivot`, animGroup, [sgn * (flatApothem + 0.095 * S), L.yBusCenter, 0], {
                role: 'solar_wing_track', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-85, 85] }
            }));
            wingPivots.push(wingPivot);

            const wingOff = makeOffsetGroup(wingPivot, `wing_${side}_offset`, { rot: [0.22, 0, 0] });
            makeStrutBetween(`probe_wing_boom_${side}`,
                [-sgn * 0.04 * S, 0, 0],
                [sgn * (L.wingSpan + 0.14 * S), 0, 0],
                0.022 * S, matGyro, { embed: 0.015 * S, radialSeg: 8, parent: wingOff }
            );

            const panelCenterX = sgn * (0.14 * S + L.wingSpan * 0.5);
            const wFrame = markNamedPart(makeMesh(`probe_solar_frame_${side}`, frameGeo, matFrame));
            wFrame.position.set(panelCenterX, 0, 0);
            wingOff.add(wFrame);

            for (const sub of [-1, 1]) {
                const cell = makeMesh(`probe_solar_cell_${side}_${sub > 0 ? 'out' : 'in'}`, cellGeo, matSolar);
                cell.position.set(panelCenterX + sub * (L.wingSpan * 0.235), 0, 0);
                wingOff.add(cell);
            }
            const rib = makeMesh(`probe_solar_busbar_${side}`, ribGeo, matFoil);
            rib.position.set(panelCenterX, 0, 0);
            wingOff.add(rib);
        }
        frameGeo.dispose();
        cellGeo.dispose();
        yokeGeo.dispose();
        ribGeo.dispose();
    }

    addSocket('port_a', animGroup, [0, 0, 0], [Math.PI, 0, 0], { accepts: ['pipe_port', 'vfx_thruster'] });
    addSocket('port_b', animGroup, [0, L.yTopPort, 0], [0, 0, 0], { accepts: ['pipe_port'] });

    addAutoCollider([busMesh, topDock], { name: 'col_probe_core_bus', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    if (turretYawPivot) {
        addAutoCollider(turretYawPivot, { name: 'col_probe_top_dish', type: 'box', parentNode: turretYawPivot, layer: 'mechanism' });
    }
    wingPivots.forEach((wp, i) => {
        addAutoCollider(wp, { name: `col_probe_wing_${i === 0 ? 'r' : 'l'}`, type: 'box', parentNode: wp, layer: 'mechanism' });
    });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only',
        rigMetrics: {}
    });
}