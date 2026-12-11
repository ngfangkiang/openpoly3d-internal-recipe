// Asset: space_comm_dish | Pack: space_pack | OpenPoly3D V1.0 Recipe
// Archetype: hero_vehicle_mech (16C_precision_machinery) | Rig: rotary_mechanism
// Deep-space telemetry parabolic dish with azimuth slew-ring, elevation trunnion yoke, and telescoping hydraulic actuator.

export const meta = {
    id: 'space_comm_dish',
    name: 'Space Comm Dish',
    pack: 'space_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.45, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'pipe_ports', 'telemetry_relay'],
    sceneTags: ['space', 'comm', 'dish', 'radar', 'antenna', 'satellite', 'telemetry', 'machinery', 'scifi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'orbital_white', options: ['orbital_white', 'lunar_gold', 'deep_navy'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        dishRadius: { type: 'number', group: 'proportion', default: 1.0, min: 0.80, max: 1.20, step: 0.05 },
        elevationDeg: { type: 'number', group: 'proportion', default: 32, min: 15, max: 55, step: 2 },
        hasAuxTransceiver: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.20, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Orbital White Relay',
            values: { colorway: 'orbital_white', accentColor: '', dishRadius: 1.0, elevationDeg: 32, hasAuxTransceiver: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Scout Beacon',
            values: { colorway: 'deep_navy', accentColor: '', dishRadius: 0.80, elevationDeg: 48, hasAuxTransceiver: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Deep-Space Gold Array',
            values: { colorway: 'lunar_gold', accentColor: '', dishRadius: 1.20, elevationDeg: 22, hasAuxTransceiver: true, nightMode: false, scale: 1.18 }
        },
        night_or_state: {
            label: 'Night Active Uplink',
            values: { colorway: 'orbital_white', accentColor: '#00E5FF', dishRadius: 1.05, elevationDeg: 36, hasAuxTransceiver: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Low-Sweep Naval Radar',
            values: { colorway: 'deep_navy', accentColor: '#FF9E2C', dishRadius: 1.10, elevationDeg: 18, hasAuxTransceiver: false, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['space_solar_array', 'space_rover_scout', 'space_hab_dome', 'space_cargo_lander'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, lodSeg,
        makeMat, makeMesh, makeOffsetGroup, mountPivotAtLocal, makeStrutBetween,
        makeRoundedBox, makeRecessedPanel, makeCogPoints, makeBeveledExtrude, makeLatheProfile,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight, buildTelescopingPiston,
        inferHeroMechVehicleRoleProfile, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['orbital_white', 'lunar_gold', 'deep_navy'], 'orbital_white');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const dishRadius = clamp(options.dishRadius, 0.80, 1.20, 1.0);
    const elevationDeg = clamp(options.elevationDeg, 15, 55, 32);
    const hasAuxTransceiver = options.hasAuxTransceiver !== undefined ? Boolean(options.hasAuxTransceiver) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.20, 1.0);

    setAppliedOptions({ colorway, accentColor, dishRadius, elevationDeg, hasAuxTransceiver, nightMode, scale: S });

    inferHeroMechVehicleRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        subArchetype: '16C_precision_machinery',
        rigClass: 'rotary_mechanism',
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        orbital_white: { hull: '#E6ECF2', trim: '#3A424E', metal: '#B8C4D0', foil: '#D4A24C', base: '#282E38', glow: '#00E5FF' },
        lunar_gold: { hull: '#DFC796', trim: '#3D3834', metal: '#D4A24C', foil: '#C97A3B', base: '#262930', glow: '#FF9E2C' },
        deep_navy: { hull: '#385072', trim: '#293240', metal: '#C4D0DC', foil: '#D4A24C', base: '#202630', glow: '#FF3B6B' }
    };
    const pal = PALETTES[colorway] || PALETTES.orbital_white;
    const glowHex = resolveHex(accentColor, pal.glow);

    const rDishVal = 0.82 * dishRadius * S;
    const L = strictLayout({
        S,
        baseH: 0.18 * S,
        rBase: 0.72 * S,
        pedestalH: 0.74 * S,
        rPedBot: 0.44 * S,
        rPedTop: 0.34 * S,
        portY: 0.46 * S,
        turretY: 0.92 * S,
        rSlew: 0.39 * S,
        rDeck: 0.42 * S,
        yokeHalfW: 0.34 * S,
        rDish: rDishVal,
        dishDepth: rDishVal * 0.34,
        dishVertexZ: 0.18 * S,
        trunnionLocalY: rDishVal * 0.88 + 0.34 * S,
        rHub: 0.24 * S,
        feedZ: 0.18 * S + rDishVal * 0.72,
        rFeed: 0.11 * S,
        elevRad: THREE.MathUtils.degToRad(elevationDeg),
        hasAuxTransceiver
    });

    const matBase = makeMat('mat_comm_base', 'stone_mineral', {
        color: pal.base, roughness: 0.88, metalness: 0.04
    });
    const matHull = makeMat('mat_comm_hull', 'primary_surface', {
        color: pal.hull, roughness: 0.42, metalness: 0.08, microKind: 'panel_lines'
    });
    const matTrim = makeMat('mat_comm_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.56, metalness: 0.34, hdrMetalness: 0.68, microKind: 'carbon_weave'
    });
    const matMetal = makeMat('mat_comm_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matRotorMetal = makeMat('mat_comm_rotor', 'metal_hardware', {
        color: pal.metal, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_y'
    });
    const matFoil = makeMat('mat_comm_foil', 'cloth_accent', {
        color: pal.foil, roughness: 0.34, metalness: 0.48, hdrMetalness: 0.82
    });
    const matGlass = makeMat('mat_comm_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.15,
        transparent: true, opacity: 0.72, depthWrite: false
    });
    const matGlow = makeMat('mat_comm_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.orbital_white;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_comm_hull) matByName.mat_comm_hull.color.set(p.hull);
        if (matByName.mat_comm_trim) matByName.mat_comm_trim.color.set(p.trim);
        if (matByName.mat_comm_metal) matByName.mat_comm_metal.color.set(p.metal);
        if (matByName.mat_comm_rotor) matByName.mat_comm_rotor.color.set(p.metal);
        if (matByName.mat_comm_foil) matByName.mat_comm_foil.color.set(p.foil);
        if (matByName.mat_comm_base) matByName.mat_comm_base.color.set(p.base);
        if (matByName.mat_comm_glow) {
            matByName.mat_comm_glow.color.set(g);
            setDayEmissive(matByName.mat_comm_glow, g, 0.35);
            setNightEmissive(matByName.mat_comm_glow, g, 1.55);
        }
    });

    // 1. Static Foundation Plinth & Outrigger Anchors
    const plinthGeo = makeLatheProfile([
        [0, 0],
        [L.rBase, 0],
        [L.rBase, L.baseH * 0.62],
        [L.rBase * 0.88, L.baseH],
        [0, L.baseH]
    ], lodSeg(16, 12));
    const plinthBase = markNamedPart(makeMesh('comm_plinth_base', bakeConvexEdgeHighlight(plinthGeo), matBase));
    animGroup.add(plinthBase);
    plinthGeo.dispose();

    const footGeo = makeRoundedBox(0.24 * S, 0.13 * S, 0.30 * S, 0.025 * S, 2, 2.5);
    const boltGeo = makeLatheProfile([
        [0, 0], [0.042 * S, 0], [0.042 * S, 0.045 * S], [0.028 * S, 0.06 * S], [0, 0.06 * S]
    ], 8);
    for (let i = 0; i < 4; i++) {
        const ang = (i * Math.PI * 0.5) + Math.PI * 0.25;
        const fx = Math.cos(ang) * (L.rBase * 0.90);
        const fz = Math.sin(ang) * (L.rBase * 0.90);
        const foot = makeMesh(`comm_outrigger_foot_${i + 1}`, footGeo, matTrim);
        foot.position.set(fx, 0.065 * S, fz);
        foot.rotation.y = -ang + Math.PI * 0.5;
        animGroup.add(foot);

        const bolt = makeMesh(`comm_anchor_bolt_${i + 1}`, boltGeo, matMetal);
        bolt.position.set(Math.cos(ang) * (L.rBase * 0.98), 0.12 * S, Math.sin(ang) * (L.rBase * 0.98));
        animGroup.add(bolt);
    }
    footGeo.dispose();
    boltGeo.dispose();

    // 2. Lower Pedestal Tower, Service Bay, Gauge & Conduit Ports
    const pedGeo = makeLatheProfile([
        [0, L.baseH - 0.02 * S],
        [L.rPedBot, L.baseH - 0.02 * S],
        [L.rPedBot * 0.96, L.baseH + L.pedestalH * 0.25],
        [L.rPedTop * 1.06, L.baseH + L.pedestalH * 0.78],
        [L.rPedTop, L.turretY - 0.02 * S],
        [0, L.turretY - 0.02 * S]
    ], lodSeg(18, 12));
    const pedestal = markNamedPart(makeMesh('comm_pedestal_column', bakeConvexEdgeHighlight(pedGeo), matHull));
    animGroup.add(pedestal);
    pedGeo.dispose();

    const serviceBay = markNamedPart(makeMesh(
        'comm_service_bay',
        makeRecessedPanel(0.38 * S, 0.32 * S, 0.12 * S, 0.032 * S, 0.042 * S, 0.012 * S, { upAxis: '+z' }),
        matTrim
    ));
    serviceBay.position.set(0, L.baseH + 0.36 * S, L.rPedTop + 0.045 * S);
    animGroup.add(serviceBay);

    const matTelemetryDecal = makeCanvasDecal('mat_comm_telemetry_ui', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#141B24';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(14, 14, w - 28, h - 28);
        ctx2d.fillStyle = '#DCE8F5';
        ctx2d.font = 'bold 42px sans-serif';
        ctx2d.fillText('DSN-04', 32, 68, w - 64);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 8;
        ctx2d.beginPath();
        ctx2d.moveTo(32, h * 0.68);
        ctx2d.lineTo(w * 0.28, h * 0.68);
        ctx2d.lineTo(w * 0.40, h * 0.44);
        ctx2d.lineTo(w * 0.54, h * 0.78);
        ctx2d.lineTo(w * 0.68, h * 0.52);
        ctx2d.lineTo(w - 32, h * 0.52);
        ctx2d.stroke();
        ctx2d.fillStyle = '#FF9E2C';
        ctx2d.fillRect(32, h - 42, w * 0.42, 16);
    }, {
        width: 512, height: 256, transparent: false,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
    });
    mountSurfaceDecal('comm_telemetry_decal', serviceBay, matTelemetryDecal, [0.29 * S, 0.22 * S], {
        face: '+z', insideRecess: true, recessDepth: 0.040 * S, surfaceOffset: 0.004 * S, parent: animGroup
    });

    // Circular Signal Pressure Gauge on -X side of pedestal
    const gaugeGeo = makeLatheProfile([
        [0, 0], [0.095 * S, 0], [0.095 * S, 0.055 * S], [0.082 * S, 0.068 * S], [0, 0.068 * S]
    ], 14);
    gaugeGeo.rotateZ(Math.PI * 0.5);
    const gaugeBezel = makeMesh('comm_gauge_bezel', gaugeGeo, matMetal);
    gaugeBezel.position.set(-(L.rPedTop + 0.03 * S), L.baseH + 0.54 * S, 0);
    animGroup.add(gaugeBezel);
    gaugeGeo.dispose();

    const matGaugeDecal = makeCanvasDecal('mat_comm_gauge_dial', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#18202A';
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
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
    });
    mountSurfaceDecal('comm_gauge_decal', gaugeBezel, matGaugeDecal, [0.145 * S, 0.145 * S], {
        face: '-x', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    // Back-3/4 Radiator Cooling Fins on -Z pedestal
    const pedFinGeo = makeRoundedBox(0.32 * S, 0.028 * S, 0.09 * S, 0.008 * S, 1, 2.5);
    for (let f = 0; f < 4; f++) {
        const fin = makeMesh(`comm_pedestal_fin_${f + 1}`, pedFinGeo, matTrim);
        fin.position.set(0, L.baseH + 0.18 * S + f * 0.11 * S, -(L.rPedTop + 0.055 * S));
        animGroup.add(fin);
    }
    pedFinGeo.dispose();

    // Dual Aerospace Conduit Flanges (port_a, port_b)
    const flangeGeo = makeLatheProfile([
        [0, 0], [0.12 * S, 0], [0.12 * S, 0.04 * S], [0.092 * S, 0.04 * S], [0.092 * S, 0.16 * S], [0.13 * S, 0.16 * S], [0.13 * S, 0.19 * S], [0, 0.19 * S]
    ], 14);
    for (const sgn of [-1, 1]) {
        const portMesh = makeMesh(`comm_pipe_flange_${sgn > 0 ? 'l' : 'r'}`, flangeGeo, matTrim);
        portMesh.rotation.z = -sgn * Math.PI * 0.5;
        portMesh.position.set(sgn * (L.rPedBot - 0.06 * S), L.portY, 0);
        animGroup.add(portMesh);
    }
    flangeGeo.dispose();

    // Static Slew-Ring Toothed Bearing
    const slewGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        makeCogPoints(20, L.rSlew, L.rSlew * 0.88, 0.48),
        0.075 * S, 0.010 * S, { axis: 'y', bevelSegments: 1 }
    ));
    const slewRing = markNamedPart(makeMesh('comm_slew_ring_gear', slewGeo, matRotorMetal));
    slewRing.position.set(0, L.turretY - 0.03 * S, 0);
    animGroup.add(slewRing);
    slewGeo.dispose();

    // 3. Azimuth Turret (turret_yaw_pivot)
    const turretYawPivot = markNamedPart(mountPivotAtLocal('turret_yaw_pivot', animGroup, [0, L.turretY, 0], {
        role: 'turret_yaw', order: 'YXZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 3.5, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));

    const deckGeo = makeLatheProfile([
        [0, -0.015 * S],
        [L.rDeck, -0.015 * S],
        [L.rDeck, 0.11 * S],
        [L.rDeck * 0.90, 0.16 * S],
        [0, 0.16 * S]
    ], lodSeg(18, 12));
    turretYawPivot.add(markNamedPart(makeMesh('comm_turntable_deck', bakeConvexEdgeHighlight(deckGeo), matRotorMetal)));
    deckGeo.dispose();

    // Twin Sculpted Trunnion Yoke Arms
    const armH = L.trunnionLocalY + 0.04 * S;
    const yokeArmGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, armH, 0.24 * S, 0.025 * S, 2, 2.5, 0.72));
    const capGeo = makeLatheProfile([
        [0, 0], [0.115 * S, 0], [0.115 * S, 0.045 * S], [0.085 * S, 0.072 * S], [0, 0.072 * S]
    ], 14);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const arm = markNamedPart(makeMesh(`comm_yoke_arm_${tag}`, yokeArmGeo, matHull));
        arm.position.set(sgn * L.yokeHalfW, armH * 0.5 + 0.08 * S, 0);
        turretYawPivot.add(arm);

        const cap = makeMesh(`comm_trunnion_cap_${tag}`, capGeo, matMetal);
        cap.rotation.z = -sgn * Math.PI * 0.5;
        cap.position.set(sgn * (L.yokeHalfW + 0.045 * S), L.trunnionLocalY, 0);
        turretYawPivot.add(cap);
    }
    yokeArmGeo.dispose();
    capGeo.dispose();

    // Rear Avionics Counterweight Housing & Status Beacon (Back-3/4 Polish)
    const avionicsBox = markNamedPart(makeMesh(
        'comm_rear_avionics_box',
        bakeConvexEdgeHighlight(makeRoundedBox(0.52 * S, 0.34 * S, 0.30 * S, 0.035 * S, 2, 2.5)),
        matTrim
    ));
    avionicsBox.position.set(0, 0.30 * S, -0.26 * S);
    turretYawPivot.add(avionicsBox);

    const avFinGeo = makeRoundedBox(0.38 * S, 0.024 * S, 0.06 * S, 0.006 * S, 1, 2.5);
    for (let f = 0; f < 3; f++) {
        const fin = makeMesh(`comm_avionics_fin_${f + 1}`, avFinGeo, matMetal);
        fin.position.set(0, 0.21 * S + f * 0.085 * S, -0.415 * S);
        turretYawPivot.add(fin);
    }
    avFinGeo.dispose();

    const beaconBase = makeMesh(
        'comm_beacon_base',
        makeLatheProfile([[0, 0], [0.055 * S, 0], [0.055 * S, 0.035 * S], [0.042 * S, 0.055 * S], [0, 0.055 * S]], 10),
        matMetal
    );
    beaconBase.position.set(-0.16 * S, 0.46 * S, -0.26 * S);
    const beaconDome = makeMesh('comm_beacon_dome', new THREE.SphereGeometry(0.046 * S, 10, 8), matGlow, false);
    beaconDome.position.set(-0.16 * S, 0.52 * S, -0.26 * S);
    turretYawPivot.add(beaconBase, beaconDome);

    // Front Hydraulic Clevis Anchor on Turntable
    const clevisBase = makeMesh('comm_piston_clevis_base', makeRoundedBox(0.14 * S, 0.09 * S, 0.14 * S, 0.02 * S, 1, 2.5), matTrim);
    clevisBase.position.set(0, 0.17 * S, 0.28 * S);
    turretYawPivot.add(clevisBase);

    // Conditional Asymmetric Auxiliary Transceiver Pod (Rotates with Turret)
    if (L.hasAuxTransceiver) {
        const auxBracket = makeMesh('comm_aux_bracket', makeRoundedBox(0.16 * S, 0.10 * S, 0.14 * S, 0.02 * S, 1, 2.5), matTrim);
        auxBracket.position.set(L.yokeHalfW + 0.09 * S, 0.34 * S, -0.06 * S);
        turretYawPivot.add(auxBracket);

        const auxPod = markNamedPart(makeMesh(
            'comm_aux_housing',
            bakeConvexEdgeHighlight(makeRoundedBox(0.20 * S, 0.26 * S, 0.24 * S, 0.03 * S, 2, 2.5)),
            matHull
        ));
        auxPod.position.set(L.yokeHalfW + 0.22 * S, 0.38 * S, -0.06 * S);
        turretYawPivot.add(auxPod);

        const sensorRimGeo = makeLatheProfile([
            [0, 0], [0.072 * S, 0], [0.072 * S, 0.05 * S], [0.056 * S, 0.06 * S], [0, 0.06 * S]
        ], 12);
        sensorRimGeo.rotateX(Math.PI * 0.5);
        const sensorRim = makeMesh('comm_aux_sensor_rim', sensorRimGeo, matMetal);
        sensorRim.position.set(L.yokeHalfW + 0.22 * S, 0.40 * S, 0.055 * S);
        turretYawPivot.add(sensorRim);
        sensorRimGeo.dispose();

        const sensorLens = makeMesh('comm_aux_sensor_lens', new THREE.SphereGeometry(0.052 * S, 10, 8), matGlass, false);
        sensorLens.scale.set(1, 1, 0.55);
        sensorLens.position.set(L.yokeHalfW + 0.22 * S, 0.40 * S, 0.105 * S);
        turretYawPivot.add(sensorLens);

        const mast = makeStrutBetween(
            'comm_aux_mast',
            [L.yokeHalfW + 0.24 * S, 0.49 * S, -0.10 * S],
            [L.yokeHalfW + 0.24 * S, 0.94 * S, -0.10 * S],
            [0.018 * S, 0.008 * S],
            matMetal,
            { embed: 0.02 * S, radialSeg: 8, parent: turretYawPivot }
        );
        markNamedPart(mast);

        const mastTip = makeMesh('comm_aux_beacon', new THREE.SphereGeometry(0.026 * S, 8, 8), matGlow, false);
        mastTip.position.set(L.yokeHalfW + 0.24 * S, 0.95 * S, -0.10 * S);
        turretYawPivot.add(mastTip);
    }

    // 4. Elevation Pitch Pivot (barrel_pitch_pivot) & Zeroed Rest-Pose Offset
    const barrelPitchPivot = markNamedPart(mountPivotAtLocal('barrel_pitch_pivot', turretYawPivot, [0, L.trunnionLocalY, 0], {
        role: 'dish_pitch', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [-45, 20] }
    }));
    const dishOffset = makeOffsetGroup(barrelPitchPivot, 'dish_elevation_offset', { rot: [-L.elevRad, 0, 0] });

    // Trunnion Cross-Axle Bridging Yoke Arms to Dish Backing Hub
    makeStrutBetween(
        'comm_trunnion_axle',
        [-L.yokeHalfW, 0, 0],
        [L.yokeHalfW, 0, 0],
        0.055 * S,
        matMetal,
        { embed: 0.03 * S, radialSeg: 12, parent: dishOffset }
    );

    // Telescoping Hydraulic Elevation Actuator (Coupled Turntable -> Dish Belly)
    buildTelescopingPiston(
        'dish_elev_piston',
        turretYawPivot, [0, 0.19 * S, 0.28 * S],
        dishOffset, [0, -L.rDish * 0.42, L.dishVertexZ - 0.06 * S],
        [0.036 * S, 0.022 * S],
        { cylinder: matTrim, rod: matMetal },
        { embed: 0.02 * S, maxStrokeRatio: 1.85 }
    );

    // Sculpted Watertight Parabolic Reflector Dish
    const wallT = 0.048 * S;
    const dishPairs = [[0, -wallT * 1.45]];
    const steps = 8;
    for (let i = 1; i <= steps; i++) {
        const u = i / steps;
        const r = u * L.rDish;
        const y = L.dishDepth * u * u - wallT * (1.45 - 0.50 * u);
        dishPairs.push([r, y]);
    }
    dishPairs.push([L.rDish + 0.015 * S, L.dishDepth + 0.02 * S]);
    dishPairs.push([L.rDish - 0.022 * S, L.dishDepth + 0.028 * S]);
    for (let i = steps - 1; i >= 1; i--) {
        const u = i / steps;
        const r = u * (L.rDish - 0.022 * S);
        const y = L.dishDepth * u * u;
        dishPairs.push([r, y]);
    }
    dishPairs.push([0, 0]);

    const dishGeo = makeLatheProfile(dishPairs, lodSeg(28, 18), null, 36);
    dishGeo.rotateX(Math.PI * 0.5);
    const dishMesh = markNamedPart(makeMesh('comm_parabolic_dish', bakeConvexEdgeHighlight(dishGeo), matHull));
    dishMesh.position.set(0, 0, L.dishVertexZ);
    dishOffset.add(dishMesh);
    dishGeo.dispose();

    // Outer Stiffening Rim Collar
    const rimGeo = new THREE.TorusGeometry(L.rDish, 0.026 * S, 10, lodSeg(28, 18));
    const rimMesh = makeMesh('comm_dish_rim_ring', rimGeo, matTrim);
    rimMesh.position.set(0, 0, L.dishVertexZ + L.dishDepth + 0.012 * S);
    dishOffset.add(rimMesh);
    rimGeo.dispose();

    // Rear Structural Backing Hub & Thermal Kapton Insulation Drum
    const rearHubGeo = makeLatheProfile([
        [0, -0.18 * S],
        [L.rHub, -0.18 * S],
        [L.rHub * 1.08, -0.08 * S],
        [L.rHub * 1.15, 0.08 * S],
        [0, 0.08 * S]
    ], lodSeg(16, 12));
    rearHubGeo.rotateX(Math.PI * 0.5);
    const rearHub = markNamedPart(makeMesh('comm_rear_hub_drum', bakeConvexEdgeHighlight(rearHubGeo), matTrim));
    rearHub.position.set(0, 0, L.dishVertexZ - 0.10 * S);
    dishOffset.add(rearHub);
    rearHubGeo.dispose();

    const foilCollarGeo = makeLatheProfile([
        [0, -0.05 * S], [L.rHub * 0.92, -0.05 * S], [L.rHub * 0.96, 0.05 * S], [0, 0.05 * S]
    ], 14);
    foilCollarGeo.rotateX(Math.PI * 0.5);
    const foilCollar = makeMesh('comm_thermal_collar', foilCollarGeo, matFoil);
    foilCollar.position.set(0, 0, L.dishVertexZ - 0.26 * S);
    dishOffset.add(foilCollar);
    foilCollarGeo.dispose();

    // 6 Radial Stiffening Ribs on Dish Back (Back-3/4 & Top-Down Detail)
    for (let i = 0; i < 6; i++) {
        const ang = (i / 6) * Math.PI * 2 + Math.PI / 6;
        const pInner = [
            Math.cos(ang) * (L.rHub * 0.85),
            Math.sin(ang) * (L.rHub * 0.85),
            L.dishVertexZ - 0.09 * S
        ];
        const pOuter = [
            Math.cos(ang) * (L.rDish * 0.92),
            Math.sin(ang) * (L.rDish * 0.92),
            L.dishVertexZ + L.dishDepth * 0.78
        ];
        makeStrutBetween(`comm_dish_back_rib_${i + 1}`, pInner, pOuter, [0.026 * S, 0.018 * S], matMetal, {
            embed: 0.022 * S, radialSeg: 8, parent: dishOffset
        });
    }

    // Wave-Guide Base & Standard core_pivot Energy Emitter
    const feedBaseGeo = makeLatheProfile([
        [0, 0], [0.16 * S, 0], [0.14 * S, 0.06 * S], [0.09 * S, 0.11 * S], [0, 0.11 * S]
    ], 14);
    feedBaseGeo.rotateX(Math.PI * 0.5);
    const feedBase = makeMesh('comm_feed_base_collar', feedBaseGeo, matFoil);
    feedBase.position.set(0, 0, L.dishVertexZ - 0.01 * S);
    dishOffset.add(feedBase);
    feedBaseGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', dishOffset, [0, 0, L.dishVertexZ + 0.10 * S], {
        role: 'energy_core', order: 'XYZ', axes: ['z'],
        limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: 24, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const coreRingGeo = new THREE.TorusGeometry(0.088 * S, 0.018 * S, 8, 16);
    corePivot.add(markNamedPart(makeMesh('comm_core_emitter_ring', coreRingGeo, matGlow, false)));
    coreRingGeo.dispose();

    // Quadripod Feed Horn Struts & Suspended LNB Sub-Reflector
    for (let i = 0; i < 4; i++) {
        const ang = (i * Math.PI * 0.5) + Math.PI * 0.25;
        const rStart = L.rDish * 0.66;
        const zStart = L.dishVertexZ + L.dishDepth * (0.66 * 0.66);
        const rEnd = L.rFeed * 0.62;
        makeStrutBetween(
            `comm_feed_strut_${i + 1}`,
            [Math.cos(ang) * rStart, Math.sin(ang) * rStart, zStart],
            [Math.cos(ang) * rEnd, Math.sin(ang) * rEnd, L.feedZ - 0.03 * S],
            [0.020 * S, 0.014 * S],
            matMetal,
            { embed: 0.022 * S, radialSeg: 8, parent: dishOffset }
        );
    }

    const feedBodyGeo = makeLatheProfile([
        [0, -0.09 * S],
        [L.rFeed * 0.55, -0.09 * S],
        [L.rFeed * 0.92, -0.02 * S],
        [L.rFeed, 0.05 * S],
        [L.rFeed * 0.72, 0.11 * S],
        [0, 0.11 * S]
    ], 14);
    feedBodyGeo.rotateX(Math.PI * 0.5);
    const feedBody = markNamedPart(makeMesh('comm_feed_horn_body', bakeConvexEdgeHighlight(feedBodyGeo), matTrim));
    feedBody.position.set(0, 0, L.feedZ);
    dishOffset.add(feedBody);
    feedBodyGeo.dispose();

    const subRefGeo = makeLatheProfile([
        [0, 0], [L.rFeed * 1.18, 0.015 * S], [L.rFeed * 1.18, 0.042 * S], [L.rFeed * 0.55, 0.075 * S], [0, 0.075 * S]
    ], 14);
    subRefGeo.rotateX(Math.PI * 0.5);
    const subRef = makeMesh('comm_sub_reflector', subRefGeo, matMetal);
    subRef.position.set(0, 0, L.feedZ + 0.08 * S);
    dishOffset.add(subRef);
    subRefGeo.dispose();

    const emitterTip = makeMesh('comm_feed_emitter_tip', new THREE.SphereGeometry(0.042 * S, 10, 8), matGlow, false);
    emitterTip.position.set(0, 0, L.feedZ + 0.165 * S);
    dishOffset.add(emitterTip);

    // 5. Standard Sockets & Analytical Colliders
    addSocket('port_a', animGroup, [-(L.rPedBot + 0.13 * S), L.portY, 0], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [L.rPedBot + 0.13 * S, L.portY, 0], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('turret_muzzle', dishOffset, [0, 0, L.feedZ + 0.21 * S], [0, 0, 0], { accepts: ['vfx_muzzle'] });

    addAutoCollider([plinthBase, pedestal, slewRing], { name: 'col_comm_pedestal', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider([dishMesh, rearHub, feedBody], { name: 'col_comm_dish', type: 'box', parentNode: dishOffset, layer: 'mechanism' });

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