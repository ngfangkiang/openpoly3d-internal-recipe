// Asset: parabolic_comm_dish | Pack: space_pack | OpenPoly3D V1.0 Recipe
// Blueprint: Heavy octagonal concrete plinth -> tapered steel pedestal + flanged conduit ports -> 360° azimuth slew turntable + U-trunnion yoke + telescoping hydraulic elevation piston -> double-walled parabolic reflector + Cassegrain feed horn & tripod sub-reflector.

export const meta = {
    id: 'parabolic_comm_dish',
    name: 'Parabolic Comm Dish',
    pack: 'space_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.35, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'pipe_ports', 'radar_tracking'],
    sceneTags: ['radar', 'satellite', 'dish', 'comms', 'antenna', 'space', 'machinery', 'industrial'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'orbital_white', options: ['orbital_white', 'tactical_olive', 'deep_space_gold'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        dishRadius: { type: 'number', group: 'proportion', default: 0.92, min: 0.72, max: 1.15, step: 0.05 },
        tiltDeg: { type: 'number', group: 'proportion', default: 32, min: 10, max: 60, step: 5 },
        hasSideRelay: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Orbital White Array', values: { colorway: 'orbital_white', accentColor: '', dishRadius: 0.92, tiltDeg: 32, hasSideRelay: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Field Dish', values: { colorway: 'tactical_olive', accentColor: '', dishRadius: 0.75, tiltDeg: 20, hasSideRelay: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Deep Space Gold Array', values: { colorway: 'deep_space_gold', accentColor: '', dishRadius: 1.12, tiltDeg: 45, hasSideRelay: true, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Night Telemetry Active', values: { colorway: 'orbital_white', accentColor: '#00E5FF', dishRadius: 0.95, tiltDeg: 35, hasSideRelay: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'High-Angle Tactical', values: { colorway: 'tactical_olive', accentColor: '#FF9E2C', dishRadius: 0.88, tiltDeg: 55, hasSideRelay: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['orbital_solar_array', 'deep_space_relay_beacon', 'lunar_rover_chassis', 'telemetry_control_console'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeCogPoints, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        buildTelescopingPiston, inferHeroMechVehicleRoleProfile,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['orbital_white', 'tactical_olive', 'deep_space_gold'], 'orbital_white');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const dishRadius = clamp(options.dishRadius, 0.72, 1.15, 0.92);
    const tiltDeg = clamp(options.tiltDeg, 10, 60, 32);
    const hasSideRelay = options.hasSideRelay !== undefined ? Boolean(options.hasSideRelay) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, dishRadius, tiltDeg, hasSideRelay, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: '16C_precision_machinery', rigClass: 'rotary_mechanism',
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        orbital_white: { dish: '#E6ECF2', housing: '#525B68', iron: '#353C46', metal: '#B8C4D0', accent: '#E06D32', base: '#6E7682', glow: '#00E5FF' },
        tactical_olive: { dish: '#6A755E', housing: '#434C3E', iron: '#2C322A', metal: '#9BA59E', accent: '#D4A24C', base: '#59605A', glow: '#FF9E2C' },
        deep_space_gold: { dish: '#D8B25C', housing: '#2D3542', iron: '#232934', metal: '#C8D2DC', accent: '#3C7CE8', base: '#4E5562', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.orbital_white;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        rBase: 0.72 * S,
        baseH: 0.20 * S,
        rPedestal: 0.34 * S,
        pedestalH: 0.78 * S,
        slewY: 0.98 * S,
        rSlew: 0.38 * S,
        deckH: 0.14 * S,
        trunnionLocalY: 0.62 * S,
        trunnionHalfW: 0.32 * S,
        cheekThick: 0.085 * S,
        rDish: dishRadius * S,
        dishDepth: dishRadius * 0.34 * S,
        dishThick: 0.045 * S,
        rHub: 0.24 * S,
        rFeed: 0.075 * S,
        rSub: 0.14 * S,
        focalZ: dishRadius * 0.68 * S,
        rGauge: 0.078 * S,
        tiltRad: (tiltDeg * Math.PI) / 180,
        hasSideRelay
    });

    const matConcrete = makeMat('mat_comm_concrete', 'stone_mineral', {
        color: pal.base, roughness: 0.88, metalness: 0.04, weathering: roleProfile.weatheringPreset
    });
    const matPedestal = makeMat('mat_comm_pedestal', 'primary_surface', {
        color: pal.housing, roughness: 0.42, metalness: 0.46, hdrMetalness: 0.80, microKind: 'panel_lines'
    });
    const matCastIron = makeMat('mat_comm_iron', 'secondary_trim', {
        color: pal.iron, roughness: 0.46, metalness: 0.50, hdrMetalness: 0.82, microKind: 'knurled_grip', aoAxis: 'radial_y'
    });
    const matTurret = makeMat('mat_comm_turret', 'primary_surface', {
        color: pal.housing, roughness: 0.38, metalness: 0.46, hdrMetalness: 0.80, microKind: 'panel_lines', aoAxis: 'radial_y'
    });
    const matDish = makeMat('mat_comm_dish', 'primary_surface', {
        color: pal.dish, roughness: 0.34, metalness: 0.32, hdrMetalness: 0.68, microKind: 'panel_lines', aoAxis: 'radial_y'
    });
    const matMachined = makeMat('mat_comm_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_y'
    });
    const matAccentPaint = makeMat('mat_comm_accent', 'secondary_trim', {
        color: pal.accent, roughness: 0.40, metalness: 0.24, hdrMetalness: 0.52, aoAxis: 'radial_y'
    });
    const matRubber = makeMat('mat_comm_rubber', 'secondary_trim', {
        color: '#252930', roughness: 0.86, metalness: 0.02, microKind: 'rubber'
    });
    const matGlass = makeMat('mat_comm_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.62, depthWrite: false
    });
    const matGlow = makeMat('mat_comm_beacon', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.orbital_white;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_comm_concrete) matByName.mat_comm_concrete.color.set(p.base);
        if (matByName.mat_comm_pedestal) matByName.mat_comm_pedestal.color.set(p.housing);
        if (matByName.mat_comm_iron) matByName.mat_comm_iron.color.set(p.iron);
        if (matByName.mat_comm_turret) matByName.mat_comm_turret.color.set(p.housing);
        if (matByName.mat_comm_dish) matByName.mat_comm_dish.color.set(p.dish);
        if (matByName.mat_comm_metal) matByName.mat_comm_metal.color.set(p.metal);
        if (matByName.mat_comm_accent) matByName.mat_comm_accent.color.set(p.accent);
        if (matByName.mat_comm_beacon) {
            matByName.mat_comm_beacon.color.set(g);
            setDayEmissive(matByName.mat_comm_beacon, g, 0.35);
            setNightEmissive(matByName.mat_comm_beacon, g, 1.65);
        }
    });

    // ---- 1. Grounded Octagonal Plinth & Pedestal ----
    const octPts = [];
    for (let i = 0; i < 8; i++) {
        const a = (i / 8) * Math.PI * 2 + Math.PI / 8;
        octPts.push([Math.cos(a) * L.rBase, Math.sin(a) * L.rBase]);
    }
    const plinthGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(octPts, L.baseH, 0.022 * S, { axis: 'y', bevelSegments: 2 }));
    const plinth = markNamedPart(makeMesh('comm_concrete_plinth', plinthGeo, matConcrete));
    plinth.position.set(0, L.baseH * 0.5, 0);
    animGroup.add(plinth);
    plinthGeo.dispose();

    const anchorPadGeo = makeRoundedBox(0.14 * S, 0.032 * S, 0.14 * S, 0.008 * S, 1, 2.5);
    const boltGeo = makeLatheProfile([[0, 0], [0.028 * S, 0], [0.028 * S, 0.034 * S], [0.022 * S, 0.042 * S], [0, 0.042 * S]], 6);
    for (let i = 0; i < 8; i++) {
        const a = (i / 8) * Math.PI * 2 + Math.PI / 8;
        const rx = Math.cos(a) * (L.rBase * 0.78);
        const rz = Math.sin(a) * (L.rBase * 0.78);
        const bolt = makeMesh(`comm_anchor_bolt_${i + 1}`, boltGeo, matMachined);
        bolt.position.set(rx, L.baseH - 0.006 * S, rz);
        animGroup.add(bolt);
        if (i % 2 === 0) {
            const pad = makeMesh(`comm_rubber_pad_${i / 2 + 1}`, anchorPadGeo, matRubber);
            pad.position.set(Math.cos(a) * (L.rBase * 0.62), L.baseH + 0.008 * S, Math.sin(a) * (L.rBase * 0.62));
            pad.rotation.y = -a;
            animGroup.add(pad);
        }
    }
    anchorPadGeo.dispose();
    boltGeo.dispose();

    const pedGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.rPedestal * 1.38, 0],
        [L.rPedestal * 1.38, 0.08 * S],
        [L.rPedestal * 1.18, 0.14 * S],
        [L.rPedestal * 1.02, 0.24 * S],
        [L.rPedestal * 0.94, L.pedestalH - 0.10 * S],
        [L.rPedestal * 1.12, L.pedestalH - 0.05 * S],
        [L.rPedestal * 1.12, L.pedestalH],
        [0, L.pedestalH]
    ], 16));
    const pedestal = markNamedPart(makeMesh('comm_pedestal_column', pedGeo, matPedestal));
    pedestal.position.set(0, L.baseH - 0.015 * S, 0);
    animGroup.add(pedestal);
    pedGeo.dispose();

    const gussetPts = [
        [0, 0],
        [0.24 * S, 0],
        [0.24 * S, 0.06 * S],
        [0.05 * S, 0.42 * S],
        [0, 0.42 * S]
    ];
    const gussetGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(gussetPts, 0.055 * S, 0.008 * S, { axis: 'z', bevelSegments: 1 }));
    for (let i = 0; i < 4; i++) {
        const a = (i / 4) * Math.PI * 2 + Math.PI * 0.25;
        const rib = makeMesh(`comm_pedestal_gusset_${i + 1}`, gussetGeo, matCastIron);
        rib.position.set(Math.cos(a) * (L.rPedestal * 0.88), L.baseH - 0.01 * S, Math.sin(a) * (L.rPedestal * 0.88));
        rib.rotation.y = -a;
        animGroup.add(rib);
    }
    gussetGeo.dispose();

    // Front recessed telemetry junction box + circular signal gauge + stencil plate
    const jBoxGeo = bakeConvexEdgeHighlight(makeRecessedPanel(0.36 * S, 0.40 * S, 0.14 * S, 0.028 * S, 0.028 * S, 0.010 * S, { face: '+z' }));
    const jBox = markNamedPart(makeMesh('comm_junction_box', jBoxGeo, matCastIron));
    jBox.position.set(0, L.baseH + 0.36 * S, L.rPedestal + 0.015 * S);
    animGroup.add(jBox);
    jBoxGeo.dispose();

    const gaugeBezelGeo = makeLatheProfile([
        [0, 0],
        [L.rGauge * 1.12, 0],
        [L.rGauge * 1.12, 0.032 * S],
        [L.rGauge, 0.040 * S],
        [0, 0.040 * S]
    ], 18);
    gaugeBezelGeo.rotateX(Math.PI * 0.5);
    const gaugeBezel = makeMesh('comm_signal_gauge_bezel', gaugeBezelGeo, matMachined);
    gaugeBezel.position.set(0, L.baseH + 0.44 * S, L.rPedestal + 0.052 * S);
    animGroup.add(gaugeBezel);
    gaugeBezelGeo.dispose();

    const matGaugeDecal = makeCanvasDecal('mat_comm_gauge_dial', (ctx2d, w, h) => {
        const cx = w * 0.5, cy = h * 0.5, r = w * 0.44;
        ctx2d.fillStyle = '#141922';
        ctx2d.beginPath(); ctx2d.arc(cx, cy, r, 0, Math.PI * 2); ctx2d.fill();
        ctx2d.strokeStyle = '#9FB0C4';
        ctx2d.lineWidth = 8;
        ctx2d.beginPath(); ctx2d.arc(cx, cy, r * 0.88, Math.PI * 0.78, Math.PI * 2.22); ctx2d.stroke();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 10;
        ctx2d.beginPath(); ctx2d.arc(cx, cy, r * 0.88, Math.PI * 1.65, Math.PI * 2.18); ctx2d.stroke();
        ctx2d.strokeStyle = '#FF5544';
        ctx2d.lineWidth = 9;
        ctx2d.beginPath(); ctx2d.moveTo(cx, cy); ctx2d.lineTo(cx + r * 0.58, cy - r * 0.44); ctx2d.stroke();
        ctx2d.fillStyle = '#DCE4EC';
        ctx2d.beginPath(); ctx2d.arc(cx, cy, 14, 0, Math.PI * 2); ctx2d.fill();
    }, { width: 256, height: 256, clipCircle: true, dayEmissive: glowHex, dayEmissiveIntensity: 0.25, nightEmissive: glowHex, nightEmissiveIntensity: 1.25, nightUseAccent: true });
    mountSurfaceDecal('comm_signal_gauge_dial', gaugeBezel, matGaugeDecal, [L.rGauge * 1.82, L.rGauge * 1.82], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    const matStencil = makeCanvasDecal('mat_comm_stencil', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1E242E';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = pal.accent;
        for (let i = -2; i < 10; i++) {
            ctx2d.beginPath();
            ctx2d.moveTo(i * 48, 0);
            ctx2d.lineTo(i * 48 + 22, 0);
            ctx2d.lineTo(i * 48 + 8, 28);
            ctx2d.lineTo(i * 48 - 14, 28);
            ctx2d.closePath();
            ctx2d.fill();
        }
        ctx2d.fillStyle = '#E6ECF2';
        ctx2d.font = 'bold 34px monospace';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('KA-BAND RF-09', w * 0.5, 78, w * 0.88);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 22px monospace';
        ctx2d.fillText('HIGH GAIN LINK', w * 0.5, 110, w * 0.88);
    }, { width: 256, height: 128, transparent: false, dayEmissive: glowHex, dayEmissiveIntensity: 0.15, nightEmissive: glowHex, nightEmissiveIntensity: 0.85, nightUseAccent: true });
    mountSurfaceDecal('comm_junction_stencil', jBox, matStencil, [0.25 * S, 0.11 * S], {
        face: '+z', offsetUV: [0, -0.095 * S], insideRecess: true, recessDepth: 0.028 * S, surfaceOffset: 0.0045 * S, parent: animGroup
    });

    // Flanged conduit pipe ports on left & right of lower pedestal (below turntable sweep)
    const flangeGeo = makeLatheProfile([
        [0, 0],
        [0.095 * S, 0],
        [0.095 * S, 0.14 * S],
        [0.145 * S, 0.14 * S],
        [0.145 * S, 0.18 * S],
        [0, 0.18 * S]
    ], 14);
    for (const sgn of [-1, 1]) {
        const port = makeMesh(`comm_conduit_port_${sgn > 0 ? 'l' : 'r'}`, flangeGeo, matMachined);
        port.rotation.z = -sgn * Math.PI * 0.5;
        port.position.set(sgn * (L.rPedestal * 0.92), L.baseH + 0.24 * S, 0);
        animGroup.add(port);
    }
    flangeGeo.dispose();

    // ---- 2. Azimuth Rotary Turntable (turret_yaw_pivot) ----
    const turretYaw = markNamedPart(mountPivotAtLocal('turret_yaw_pivot', animGroup, [0, L.slewY, 0], {
        role: 'turret_yaw', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 5, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));

    const slewGearGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeCogPoints(22, L.rSlew * 1.06, L.rSlew * 0.92, 0.45), 0.075 * S, 0.008 * S, { axis: 'y', bevelSegments: 1 }));
    const slewGear = markNamedPart(makeMesh('comm_slew_ring_gear', slewGearGeo, matMachined));
    slewGear.position.set(0, 0.03 * S, 0);
    turretYaw.add(slewGear);
    slewGearGeo.dispose();

    const deckGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0.06 * S],
        [L.rSlew * 1.02, 0.06 * S],
        [L.rSlew * 1.08, 0.10 * S],
        [L.rSlew * 1.08, 0.16 * S],
        [L.rSlew * 0.96, 0.18 * S],
        [0, 0.18 * S]
    ], 18));
    const deck = markNamedPart(makeMesh('comm_azimuth_deck', deckGeo, matTurret));
    turretYaw.add(deck);
    deckGeo.dispose();

    // Twin U-shaped trunnion yoke cheeks rising from azimuth deck
    const cheekPts = [
        [-0.24 * S, 0.14 * S],
        [0.24 * S, 0.14 * S],
        [0.18 * S, L.trunnionLocalY + 0.09 * S],
        [0.06 * S, L.trunnionLocalY + 0.13 * S],
        [-0.06 * S, L.trunnionLocalY + 0.13 * S],
        [-0.18 * S, L.trunnionLocalY + 0.09 * S]
    ];
    const cheekGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(cheekPts, L.cheekThick, 0.012 * S, { axis: 'x', bevelSegments: 2 }));
    const bearingCapGeo = makeLatheProfile([
        [0, 0],
        [0.105 * S, 0],
        [0.105 * S, 0.036 * S],
        [0.075 * S, 0.052 * S],
        [0, 0.052 * S]
    ], 14);
    for (const sgn of [-1, 1]) {
        const cheek = markNamedPart(makeMesh(`comm_trunnion_cheek_${sgn > 0 ? 'l' : 'r'}`, cheekGeo, matCastIron));
        cheek.position.set(sgn * L.trunnionHalfW, 0, 0);
        turretYaw.add(cheek);

        const cap = makeMesh(`comm_trunnion_bearing_${sgn > 0 ? 'l' : 'r'}`, bearingCapGeo, matMachined);
        cap.rotation.z = -sgn * Math.PI * 0.5;
        cap.position.set(sgn * (L.trunnionHalfW + L.cheekThick * 0.45), L.trunnionLocalY, 0);
        turretYaw.add(cap);
    }
    cheekGeo.dispose();
    bearingCapGeo.dispose();

    // Rear servo drive housing + cooling fins (back_34 richness) + piston lower clevis
    const servoBox = markNamedPart(makeMesh('comm_rear_servo_housing', bakeConvexEdgeHighlight(makeRoundedBox(0.50 * S, 0.28 * S, 0.28 * S, 0.025 * S, 2, 2.5)), matTurret));
    servoBox.position.set(0, 0.26 * S, -0.26 * S);
    turretYaw.add(servoBox);

    const finGeo = makeRoundedBox(0.40 * S, 0.024 * S, 0.055 * S, 0.006 * S, 1, 2.5);
    for (let f = 0; f < 4; f++) {
        const fin = makeMesh(`comm_servo_fin_${f + 1}`, finGeo, matCastIron);
        fin.position.set(0, 0.18 * S + f * 0.052 * S, -0.40 * S);
        turretYaw.add(fin);
    }
    finGeo.dispose();

    const clevisBase = makeMesh('comm_piston_clevis_base', makeRoundedBox(0.12 * S, 0.09 * S, 0.10 * S, 0.012 * S, 1, 2.5), matCastIron);
    clevisBase.position.set(0, 0.19 * S, 0.22 * S);
    turretYaw.add(clevisBase);

    // Optional asymmetric side telemetry relay pod + whip antenna + warning beacon (rotates with turret)
    if (L.hasSideRelay) {
        const podX = L.trunnionHalfW + 0.14 * S;
        const relayPod = markNamedPart(makeMesh('comm_side_relay_pod', bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.28 * S, 0.26 * S, 0.022 * S, 2, 2.5)), matAccentPaint));
        relayPod.position.set(podX, 0.30 * S, -0.06 * S);
        turretYaw.add(relayPod);

        const mastStrut = makeStrutBetween('comm_relay_mast', [podX, 0.40 * S, -0.10 * S], [podX + 0.04 * S, 0.92 * S, -0.14 * S], [0.022 * S, 0.014 * S], matMachined, { embed: 0.02 * S, parent: turretYaw });
        turretYaw.add(mastStrut);

        const beaconCollar = makeMesh('comm_beacon_collar', makeLatheProfile([[0, 0], [0.048 * S, 0], [0.048 * S, 0.032 * S], [0.036 * S, 0.046 * S], [0, 0.046 * S]], 10), matCastIron);
        beaconCollar.position.set(podX + 0.04 * S, 0.90 * S, -0.14 * S);
        const beaconCore = makeMesh('comm_beacon_core', new THREE.SphereGeometry(0.032 * S, 10, 8), matGlow, false);
        beaconCore.position.set(podX + 0.04 * S, 0.96 * S, -0.14 * S);
        const beaconDome = makeMesh('comm_beacon_dome', new THREE.SphereGeometry(0.046 * S, 12, 8), matGlass, false);
        beaconDome.position.set(podX + 0.04 * S, 0.96 * S, -0.14 * S);
        turretYaw.add(beaconCollar, beaconCore, beaconDome);
    }

    // ---- 3. Elevation Pitch Assembly (barrel_pitch_pivot -> dish_pitch_offset) ----
    const barrelPitch = markNamedPart(mountPivotAtLocal('barrel_pitch_pivot', turretYaw, [0, L.trunnionLocalY, 0], {
        role: 'dish_elevation', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [-55, 20] }
    }));

    const dishPitchOffset = makeOffsetGroup(barrelPitch, 'dish_pitch_offset', { rot: [-L.tiltRad, 0, 0] });

    // Central machined trunnion axle bridging both yoke cheeks
    const axleGeo = makeLatheProfile([
        [0, -L.trunnionHalfW - 0.02 * S],
        [0.068 * S, -L.trunnionHalfW - 0.02 * S],
        [0.068 * S, L.trunnionHalfW + 0.02 * S],
        [0, L.trunnionHalfW + 0.02 * S]
    ], 14);
    axleGeo.rotateZ(Math.PI * 0.5);
    dishPitchOffset.add(makeMesh('comm_trunnion_axle', axleGeo, matMachined));
    axleGeo.dispose();

    // Central dish cradle drum
    const cradleDrum = markNamedPart(makeMesh('comm_dish_cradle_drum', bakeConvexEdgeHighlight(makeRoundedBox(0.46 * S, 0.34 * S, 0.24 * S, 0.03 * S, 2, 2.5)), matCastIron));
    cradleDrum.position.set(0, 0, 0.02 * S);
    dishPitchOffset.add(cradleDrum);

    // Lower forward piston lug on dish cradle
    const dishLugPos = [0, -0.18 * S, 0.14 * S];
    const clevisDish = makeMesh('comm_piston_clevis_dish', makeRoundedBox(0.11 * S, 0.09 * S, 0.10 * S, 0.012 * S, 1, 2.5), matCastIron);
    clevisDish.position.set(dishLugPos[0], dishLugPos[1], dishLugPos[2]);
    dishPitchOffset.add(clevisDish);

    // Coupled telescoping hydraulic elevation actuator (zero detachment across elevation range)
    buildTelescopingPiston(
        'comm_elev_piston',
        turretYaw, [0, 0.19 * S, 0.22 * S],
        dishPitchOffset, dishLugPos,
        [0.044 * S, 0.024 * S],
        { cylinder: matCastIron, rod: matMachined },
        { embed: 0.02 * S, maxStrokeRatio: 1.9 }
    );

    // Double-walled parabolic reflector dish (closed watertight lathe, rotated +90° X so +Y -> +Z)
    const dishPairs = [];
    const dishSteps = 10;
    for (let i = 0; i <= dishSteps; i++) {
        const u = i / dishSteps;
        const r = u * L.rDish;
        const y = u * u * L.dishDepth;
        dishPairs.push([r, y]);
    }
    const rimOut = L.rDish + 0.032 * S;
    dishPairs.push([rimOut, L.dishDepth + 0.008 * S]);
    dishPairs.push([rimOut, L.dishDepth - L.dishThick - 0.014 * S]);
    for (let i = dishSteps; i >= 2; i--) {
        const u = i / dishSteps;
        const r = u * L.rDish;
        const y = u * u * L.dishDepth - L.dishThick;
        dishPairs.push([r, y]);
    }
    dishPairs.push([L.rHub, -L.dishThick - 0.05 * S]);
    dishPairs.push([0, -L.dishThick - 0.05 * S]);

    const dishGeo = makeLatheProfile(dishPairs, 28);
    dishGeo.rotateX(Math.PI * 0.5);
    const dishMesh = markNamedPart(makeMesh('comm_parabolic_dish', dishGeo, matDish));
    dishMesh.position.set(0, 0, 0.15 * S);
    dishPitchOffset.add(dishMesh);
    dishGeo.dispose();

    // Accent trim band around outer parabolic rim
    const rimBandGeo = new THREE.TorusGeometry(L.rDish + 0.028 * S, 0.016 * S, 8, 28);
    const rimBand = makeMesh('comm_dish_rim_band', rimBandGeo, matAccentPaint);
    rimBand.position.set(0, 0, 0.15 * S + L.dishDepth - 0.012 * S);
    dishPitchOffset.add(rimBand);
    rimBandGeo.dispose();

    // Rear structural truss ring + 6 radial backing ribs (back_34 & top_down silhouette)
    const rTruss = L.rDish * 0.56;
    const zTruss = 0.15 * S + (0.56 * 0.56) * L.dishDepth - L.dishThick - 0.025 * S;
    const trussRingGeo = new THREE.TorusGeometry(rTruss, 0.026 * S, 8, 24);
    const trussRing = makeMesh('comm_rear_truss_ring', trussRingGeo, matCastIron);
    trussRing.position.set(0, 0, zTruss);
    dishPitchOffset.add(trussRing);
    trussRingGeo.dispose();

    for (let i = 0; i < 6; i++) {
        const a = (i / 6) * Math.PI * 2;
        const pInner = [Math.cos(a) * (L.rHub * 0.72), Math.sin(a) * (L.rHub * 0.72), 0.08 * S];
        const pOuter = [Math.cos(a) * (L.rDish * 0.86), Math.sin(a) * (L.rDish * 0.86), 0.15 * S + (0.86 * 0.86) * L.dishDepth - L.dishThick - 0.01 * S];
        const rib = makeStrutBetween(`comm_back_rib_${i + 1}`, pInner, pOuter, [0.028 * S, 0.018 * S], matCastIron, { embed: 0.02 * S, parent: dishPitchOffset });
        dishPitchOffset.add(rib);
    }

    // Central waveguide feed horn + glowing telemetry ring
    const feedGeo = makeLatheProfile([
        [0, 0],
        [L.rFeed * 1.45, 0],
        [L.rFeed * 1.45, 0.06 * S],
        [L.rFeed * 1.05, 0.10 * S],
        [L.rFeed * 0.88, 0.24 * S],
        [L.rFeed * 1.15, 0.30 * S],
        [L.rFeed * 0.65, 0.32 * S],
        [0, 0.32 * S]
    ], 16);
    feedGeo.rotateX(Math.PI * 0.5);
    const feedHorn = markNamedPart(makeMesh('comm_waveguide_feedhorn', feedGeo, matMachined));
    feedHorn.position.set(0, 0, 0.13 * S);
    dishPitchOffset.add(feedHorn);
    feedGeo.dispose();

    const feedRingGeo = new THREE.TorusGeometry(L.rFeed * 0.92, 0.014 * S, 8, 18);
    const feedRing = makeMesh('comm_feedhorn_glow_ring', feedRingGeo, matGlow, false);
    feedRing.position.set(0, 0, 0.13 * S + 0.29 * S);
    dishPitchOffset.add(feedRing);
    feedRingGeo.dispose();

    // 3 Tripod support struts + Cassegrain sub-reflector cap at focal point
    const subZ = 0.15 * S + L.focalZ;
    for (let i = 0; i < 3; i++) {
        const a = (i / 3) * Math.PI * 2 + Math.PI * 0.5;
        const rFoot = L.rDish * 0.66;
        const zFoot = 0.15 * S + (0.66 * 0.66) * L.dishDepth - 0.01 * S;
        const pFoot = [Math.cos(a) * rFoot, Math.sin(a) * rFoot, zFoot];
        const pTip = [Math.cos(a) * (L.rSub * 0.68), Math.sin(a) * (L.rSub * 0.68), subZ - 0.02 * S];
        const strut = makeStrutBetween(`comm_tripod_strut_${i + 1}`, pFoot, pTip, [0.022 * S, 0.016 * S], matMachined, { embed: 0.02 * S, parent: dishPitchOffset });
        dishPitchOffset.add(strut);
    }

    const subGeo = makeLatheProfile([
        [0, -0.05 * S],
        [L.rSub * 0.55, -0.03 * S],
        [L.rSub, 0.01 * S],
        [L.rSub, 0.05 * S],
        [L.rSub * 0.62, 0.11 * S],
        [0, 0.13 * S]
    ], 16);
    subGeo.rotateX(Math.PI * 0.5);
    const subReflector = markNamedPart(makeMesh('comm_sub_reflector', subGeo, matAccentPaint));
    subReflector.position.set(0, 0, subZ);
    dishPitchOffset.add(subReflector);
    subGeo.dispose();

    const subCore = makeMesh('comm_sub_emitter_core', new THREE.SphereGeometry(0.034 * S, 10, 8), matGlow, false);
    subCore.position.set(0, 0, subZ + 0.11 * S);
    const subRadome = makeMesh('comm_sub_radome', new THREE.SphereGeometry(0.048 * S, 12, 8), matGlass, false);
    subRadome.position.set(0, 0, subZ + 0.11 * S);
    dishPitchOffset.add(subCore, subRadome);

    // ---- 4. Sockets & Analytical Colliders ----
    addSocket('port_a', animGroup, [-(L.rPedestal * 0.92 + 0.18 * S), L.baseH + 0.24 * S, 0], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [L.rPedestal * 0.92 + 0.18 * S, L.baseH + 0.24 * S, 0], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('turret_muzzle', dishPitchOffset, [0, 0, subZ + 0.16 * S], [0, 0, 0], { accepts: ['vfx_muzzle'] });

    addAutoCollider([plinth, pedestal, jBox], { name: 'col_comm_pedestal', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider([dishMesh, feedHorn, subReflector], { name: 'col_comm_dish', type: 'box', parentNode: dishPitchOffset, layer: 'mechanism' });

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