// Asset: rocket_dish_antenna | Pack: space_pack | OpenPoly3D V1.0 Recipe
// Rig: rotary_mechanism (360° turret_yaw_pivot -> barrel_pitch_pivot + coupled hydraulic piston + core_pivot)
// Style: stylized aerospace hardware with parabolic reflector, quad feed-horn struts, and asymmetric telemetry pod

export const meta = {
    id: 'rocket_dish_antenna',
    name: 'Rocket Dish Antenna',
    pack: 'space_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.55, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'telemetry_array', 'pipe_ports'],
    sceneTags: ['space', 'rocket', 'antenna', 'radar', 'dish', 'telemetry', 'launchpad', 'machinery'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'nasa_white', options: ['nasa_white', 'orbital_amber', 'deep_space_slate'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        dishRadius: { type: 'number', group: 'proportion', default: 0.95, min: 0.75, max: 1.20, step: 0.05 },
        elevationDeg: { type: 'number', group: 'state', default: 28, min: 0, max: 60, step: 6 },
        hasSideTelemetryPod: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.20, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Launchpad Telemetry Array', values: { colorway: 'nasa_white', accentColor: '', dishRadius: 0.95, elevationDeg: 28, hasSideTelemetryPod: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Outpost Relay', values: { colorway: 'deep_space_slate', accentColor: '', dishRadius: 0.75, elevationDeg: 18, hasSideTelemetryPod: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Deep Space Heavy Dish', values: { colorway: 'orbital_amber', accentColor: '', dishRadius: 1.20, elevationDeg: 36, hasSideTelemetryPod: true, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Night Orbital Tracking', values: { colorway: 'nasa_white', accentColor: '#00E5FF', dishRadius: 1.00, elevationDeg: 42, hasSideTelemetryPod: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Horizon Scan Dish', values: { colorway: 'orbital_amber', accentColor: '#FF9E2C', dishRadius: 1.05, elevationDeg: 12, hasSideTelemetryPod: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['rocket_launch_tower', 'lunar_rover_crawler', 'orbital_solar_array', 'mission_control_console'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeCogPoints, makeBeveledExtrude, makeLatheProfile, makeRecessedPanel,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight, buildTelescopingPiston,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['nasa_white', 'orbital_amber', 'deep_space_slate'], 'nasa_white');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const dishRadius = clamp(options.dishRadius, 0.75, 1.20, 0.95);
    const elevationDeg = clamp(options.elevationDeg, 0, 60, 28);
    const hasSideTelemetryPod = options.hasSideTelemetryPod !== undefined ? Boolean(options.hasSideTelemetryPod) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.20, 1.0);

    setAppliedOptions({ colorway, accentColor, dishRadius, elevationDeg, hasSideTelemetryPod, nightMode, scale: S });

    inferHeroMechVehicleRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        subArchetype: meta.subArchetype,
        rigClass: meta.rigClass,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        nasa_white: { dish: '#EEF5FB', frame: '#3A414A', turret: '#525964', foil: '#D4A24C', concrete: '#5A616B', glow: '#00E5FF' },
        orbital_amber: { dish: '#F2E8D5', frame: '#323842', turret: '#C96A2B', foil: '#D4A24C', concrete: '#4E545E', glow: '#FF9E2C' },
        deep_space_slate: { dish: '#B8C4D0', frame: '#282E38', turret: '#3F4B5C', foil: '#C93B4B', concrete: '#3A404A', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.nasa_white;
    const glowHex = resolveHex(accentColor, pal.glow);

    const rDish = dishRadius * S;
    const dishDepth = rDish * 0.34;
    const focalZ = rDish * 0.86;
    const baseH = 0.20 * S;
    const pedestalH = 0.84 * S;
    const slewY = baseH + pedestalH;
    const trunnionLocalY = Math.max(0.62 * S, rDish * 0.64);
    const sweepClearX = Math.max(rDish + 0.36 * S, focalZ + 0.38 * S);

    const L = strictLayout({
        S,
        rDish,
        dishDepth,
        focalZ,
        elevRad: THREE.MathUtils.degToRad(elevationDeg),
        baseW: 1.44 * S,
        baseH,
        baseD: 1.44 * S,
        pedestalW: 0.82 * S,
        pedestalH,
        pedestalD: 0.82 * S,
        slewY,
        rSlew: 0.48 * S,
        trunnionLocalY,
        yokeHalfX: 0.36 * S,
        portX: 0.56 * S,
        portY: baseH + pedestalH * 0.44,
        sweepClearX,
        podW: 0.36 * S,
        podH: 0.72 * S,
        podD: 0.42 * S
    });

    const matConcrete = makeMat('mat_dish_concrete', 'stone_mineral', {
        color: pal.concrete, roughness: 0.88, metalness: 0.04, microKind: 'stone'
    });
    const matFrame = makeMat('mat_dish_frame', 'metal_hardware', {
        color: pal.frame, roughness: 0.42, metalness: 0.50, hdrMetalness: 0.84, microKind: 'panel_lines'
    });
    const matTurret = makeMat('mat_dish_turret', 'secondary_trim', {
        color: pal.turret, roughness: 0.36, metalness: 0.52, hdrMetalness: 0.86, aoAxis: 'radial_y', microKind: 'panel_lines'
    });
    const matDish = makeMat('mat_dish_reflector', 'primary_surface', {
        color: pal.dish, roughness: 0.44, metalness: 0.08, aoAxis: 'radial_z', microKind: 'panel_lines'
    });
    const matFoil = makeMat('mat_dish_foil', 'metal_hardware', {
        color: pal.foil, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_y'
    });
    const matChrome = makeMat('mat_dish_chrome', 'metal_hardware', {
        color: '#DCE4EC', roughness: 0.18, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_y'
    });
    const matGlow = makeMat('mat_dish_emissive', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.nasa_white;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_dish_concrete) matByName.mat_dish_concrete.color.set(p.concrete);
        if (matByName.mat_dish_frame) matByName.mat_dish_frame.color.set(p.frame);
        if (matByName.mat_dish_turret) matByName.mat_dish_turret.color.set(p.turret);
        if (matByName.mat_dish_reflector) matByName.mat_dish_reflector.color.set(p.dish);
        if (matByName.mat_dish_foil) matByName.mat_dish_foil.color.set(p.foil);
        if (matByName.mat_dish_emissive) {
            matByName.mat_dish_emissive.color.set(g);
            setDayEmissive(matByName.mat_dish_emissive, g, 0.35);
            setNightEmissive(matByName.mat_dish_emissive, g, 1.65);
        }
    });

    const matScreen = makeCanvasDecal('mat_dish_telemetry_screen', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#0F1824';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#1E3A54';
        ctx2d.lineWidth = 3;
        for (let i = 1; i < 4; i++) {
            ctx2d.beginPath(); ctx2d.moveTo((w * i) / 4, 16); ctx2d.lineTo((w * i) / 4, h - 16); ctx2d.stroke();
            ctx2d.beginPath(); ctx2d.moveTo(16, (h * i) / 4); ctx2d.lineTo(w - 16, (h * i) / 4); ctx2d.stroke();
        }
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 6;
        ctx2d.beginPath();
        ctx2d.moveTo(22, h * 0.78);
        ctx2d.quadraticCurveTo(w * 0.45, h * 0.22, w - 24, h * 0.30);
        ctx2d.stroke();
        ctx2d.fillStyle = '#EEF5FB';
        ctx2d.font = 'bold 24px monospace';
        ctx2d.fillText('ORBIT LOCK', 20, 42, w - 40);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 20px monospace';
        ctx2d.fillText('TX 14.2 GHZ', 20, h - 22, w - 40);
    }, {
        width: 256, height: 256, transparent: false,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
    });

    const matGauge = makeCanvasDecal('mat_dish_pressure_gauge', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#141922';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2); ctx2d.stroke();
        ctx2d.strokeStyle = '#D4A24C';
        ctx2d.lineWidth = 8;
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.32, Math.PI * 0.85, Math.PI * 2.15); ctx2d.stroke();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 10;
        ctx2d.beginPath(); ctx2d.moveTo(w * 0.5, h * 0.5); ctx2d.lineTo(w * 0.75, h * 0.30); ctx2d.stroke();
    }, {
        width: 256, height: 256, clipCircle: true,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.20,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.05, nightUseAccent: true
    });

    const matStencil = makeCanvasDecal('mat_dish_stencil', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#202630';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = '#D4A24C';
        for (let i = -1; i < 7; i++) {
            ctx2d.beginPath();
            ctx2d.moveTo(i * 44, h);
            ctx2d.lineTo(i * 44 + 22, h);
            ctx2d.lineTo(i * 44 + 44, h - 26);
            ctx2d.lineTo(i * 44 + 22, h - 26);
            ctx2d.closePath();
            ctx2d.fill();
        }
        ctx2d.fillStyle = '#EEF5FB';
        ctx2d.font = 'bold 34px sans-serif';
        ctx2d.fillText('PAD-09 // DSN', 18, 56, w - 36);
    }, { width: 256, height: 128, transparent: false });

    // --- 1. Concrete Plinth & Pedestal (Static Base) ---
    const octPts = [];
    const rPlinth = L.baseW * 0.54;
    for (let i = 0; i < 8; i++) {
        const ang = (i + 0.5) * (Math.PI / 4);
        octPts.push([Math.cos(ang) * rPlinth, Math.sin(ang) * rPlinth]);
    }
    const basePlinth = markNamedPart(makeMesh(
        'dish_concrete_plinth',
        bakeConvexEdgeHighlight(makeBeveledExtrude(octPts, L.baseH, 0.025 * S, { axis: 'y', bevelSegments: 2 })),
        matConcrete
    ));
    basePlinth.position.set(0, L.baseH * 0.5, 0);
    animGroup.add(basePlinth);

    const anchorPlateGeo = makeRoundedBox(0.24 * S, 0.048 * S, 0.24 * S, 0.012 * S, 2, 2.5);
    const boltGeo = makeLatheProfile([[0, 0], [0.036 * S, 0], [0.036 * S, 0.032 * S], [0.024 * S, 0.044 * S], [0, 0.044 * S]], 6);
    for (let i = 0; i < 4; i++) {
        const ang = (i + 0.5) * (Math.PI * 0.5);
        const cx = Math.cos(ang) * (L.baseW * 0.36);
        const cz = Math.sin(ang) * (L.baseD * 0.36);
        const pad = makeMesh(`dish_anchor_pad_${i + 1}`, anchorPlateGeo, matFrame);
        pad.position.set(cx, L.baseH + 0.018 * S, cz);
        pad.rotation.y = ang;
        const bolt = makeMesh(`dish_anchor_bolt_${i + 1}`, boltGeo, matFoil);
        bolt.position.set(cx, L.baseH + 0.038 * S, cz);
        animGroup.add(pad, bolt);
    }
    anchorPlateGeo.dispose();
    boltGeo.dispose();

    const pedestal = markNamedPart(makeMesh(
        'dish_pedestal_column',
        bakeConvexEdgeHighlight(makeRoundedBox(L.pedestalW, L.pedestalH, L.pedestalD, 0.05 * S, { segments: 2, smoothness: 2.55, taper: 0.88 })),
        matFrame
    ));
    pedestal.position.set(0, L.baseH + L.pedestalH * 0.5 - 0.015 * S, 0);
    animGroup.add(pedestal);

    const frontBay = makeMesh(
        'dish_front_service_bay',
        makeRecessedPanel(0.46 * S, 0.36 * S, 0.08 * S, 0.036 * S, 0.042 * S, 0.010 * S, { face: '+z' }),
        matFrame
    );
    frontBay.position.set(0, L.baseH + L.pedestalH * 0.52, L.pedestalD * 0.48);
    animGroup.add(frontBay);

    mountSurfaceDecal('dish_front_stencil', frontBay, matStencil, [0.34 * S, 0.16 * S], {
        face: '+z', offsetUV: [0, -0.05 * S], insideRecess: true, recessDepth: 0.042 * S, surfaceOffset: 0.005 * S, parent: animGroup
    });

    const dialPod = makeMesh(
        'dish_pedestal_dial_pod',
        makeLatheProfile([[0, 0], [0.095 * S, 0], [0.095 * S, 0.055 * S], [0.084 * S, 0.068 * S], [0, 0.068 * S]], 14),
        matFoil
    );
    dialPod.rotation.x = Math.PI * 0.5;
    dialPod.position.set(0, L.baseH + L.pedestalH * 0.72, L.pedestalD * 0.48);
    animGroup.add(dialPod);
    mountSurfaceDecal('dish_pedestal_gauge', dialPod, matGauge, [0.145 * S, 0.145 * S], {
        face: '+z', shape: 'circle', surfaceOffset: 0.005 * S, parent: animGroup
    });

    const rearBay = makeMesh(
        'dish_rear_service_bay',
        makeRecessedPanel(0.48 * S, 0.44 * S, 0.08 * S, 0.038 * S, 0.042 * S, 0.010 * S, { face: '-z' }),
        matFrame
    );
    rearBay.position.set(0, L.baseH + L.pedestalH * 0.48, -L.pedestalD * 0.48);
    animGroup.add(rearBay);

    const louverGeo = makeRoundedBox(0.34 * S, 0.032 * S, 0.04 * S, 0.008 * S, 1, 2.5);
    for (let i = 0; i < 4; i++) {
        const lv = makeMesh(`dish_rear_louver_${i + 1}`, louverGeo, matTurret);
        lv.position.set(0, L.baseH + L.pedestalH * 0.30 + i * 0.085 * S, -L.pedestalD * 0.485);
        animGroup.add(lv);
    }
    louverGeo.dispose();

    const flangeGeo = makeLatheProfile([
        [0.08 * S, 0], [0.15 * S, 0], [0.15 * S, 0.038 * S],
        [0.115 * S, 0.038 * S], [0.115 * S, 0.16 * S], [0.08 * S, 0.16 * S]
    ], 14);
    for (const sgn of [-1, 1]) {
        const port = makeMesh(`dish_conduit_port_${sgn > 0 ? 'l' : 'r'}`, flangeGeo, matFrame);
        port.rotation.z = -sgn * Math.PI * 0.5;
        port.position.set(sgn * (L.pedestalW * 0.46), L.portY, 0);
        animGroup.add(port);
    }
    flangeGeo.dispose();

    const slewCollar = markNamedPart(makeMesh(
        'dish_slew_collar',
        makeLatheProfile([
            [0, 0], [L.rSlew * 0.96, 0], [L.rSlew * 1.04, 0.04 * S],
            [L.rSlew * 1.04, 0.10 * S], [L.rSlew * 0.94, 0.12 * S], [0, 0.12 * S]
        ], 20),
        matFrame
    ));
    slewCollar.position.set(0, L.slewY - 0.10 * S, 0);
    animGroup.add(slewCollar);

    // --- 2. 360° Azimuth Turret (turret_yaw_pivot) ---
    const turretYaw = markNamedPart(mountPivotAtLocal('turret_yaw_pivot', animGroup, [0, L.slewY, 0], {
        role: 'turret_yaw', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 4, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));

    const slewGear = markNamedPart(makeMesh(
        'dish_slew_gear',
        bakeConvexEdgeHighlight(makeBeveledExtrude(makeCogPoints(18, L.rSlew * 1.05, L.rSlew * 0.90, 0.45), 0.08 * S, 0.010 * S, { axis: 'y', bevelSegments: 1 })),
        matFoil
    ));
    slewGear.position.set(0, 0.04 * S, 0);
    turretYaw.add(slewGear);

    const turretDeck = markNamedPart(makeMesh(
        'dish_turret_deck',
        bakeConvexEdgeHighlight(makeRoundedBox(0.92 * S, 0.16 * S, 0.96 * S, 0.036 * S, 2, 2.55)),
        matTurret
    ));
    turretDeck.position.set(0, 0.14 * S, -0.04 * S);
    turretYaw.add(turretDeck);

    const yokePts = [
        [-0.26 * S, 0],
        [0.24 * S, 0],
        [0.14 * S, L.trunnionLocalY + 0.08 * S],
        [-0.14 * S, L.trunnionLocalY + 0.08 * S]
    ];
    const yokeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(yokePts, 0.12 * S, 0.018 * S, { axis: 'x', bevelSegments: 2 }));
    const capGeo = makeLatheProfile([[0, 0], [0.13 * S, 0], [0.13 * S, 0.055 * S], [0.095 * S, 0.075 * S], [0, 0.075 * S]], 14);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const arm = markNamedPart(makeMesh(`dish_yoke_arm_${tag}`, yokeGeo, matTurret));
        arm.position.set(sgn * L.yokeHalfX, 0.16 * S, 0);
        turretYaw.add(arm);

        const cap = makeMesh(`dish_trunnion_cap_${tag}`, capGeo, matFoil);
        cap.rotation.z = -sgn * Math.PI * 0.5;
        cap.position.set(sgn * (L.yokeHalfX + 0.055 * S), L.trunnionLocalY, 0);
        turretYaw.add(cap);
    }
    yokeGeo.dispose();
    capGeo.dispose();

    const counterweight = markNamedPart(makeMesh(
        'dish_counterweight_box',
        bakeConvexEdgeHighlight(makeRoundedBox(0.68 * S, 0.24 * S, 0.28 * S, 0.032 * S, 2, 2.5)),
        matTurret
    ));
    counterweight.position.set(0, 0.28 * S, -0.46 * S);
    turretYaw.add(counterweight);

    const beaconBaseGeo = makeLatheProfile([[0, 0], [0.055 * S, 0], [0.055 * S, 0.04 * S], [0.042 * S, 0.055 * S], [0, 0.055 * S]], 10);
    const beaconBulbGeo = new THREE.SphereGeometry(0.044 * S, 10, 8);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const bBase = makeMesh(`dish_beacon_base_${tag}`, beaconBaseGeo, matChrome);
        bBase.position.set(sgn * 0.26 * S, 0.39 * S, -0.48 * S);
        const bBulb = makeMesh(`dish_status_beacon_${tag}`, beaconBulbGeo, matGlow, false);
        bBulb.position.set(sgn * 0.26 * S, 0.45 * S, -0.48 * S);
        turretYaw.add(bBase, bBulb);
    }
    beaconBaseGeo.dispose();
    beaconBulbGeo.dispose();

    // --- 3. Elevation Pitch Assembly (barrel_pitch_pivot -> dish_pitch_offset) ---
    const pitchPivot = markNamedPart(mountPivotAtLocal('barrel_pitch_pivot', turretYaw, [0, L.trunnionLocalY, 0], {
        role: 'barrel_pitch', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [-65, 10] }
    }));
    const dishPitchOffset = makeOffsetGroup(pitchPivot, 'dish_pitch_offset', { rot: [-L.elevRad, 0, 0] });

    const axleShaft = makeMesh(
        'dish_trunnion_axle',
        makeLatheProfile([[0, -L.yokeHalfX], [0.085 * S, -L.yokeHalfX], [0.085 * S, L.yokeHalfX], [0, L.yokeHalfX]], 12),
        matChrome
    );
    axleShaft.rotation.z = Math.PI * 0.5;
    dishPitchOffset.add(axleShaft);

    const receiverDrum = markNamedPart(makeMesh(
        'dish_receiver_drum',
        bakeConvexEdgeHighlight(makeLatheProfile([
            [0, -0.36 * S], [0.24 * S, -0.36 * S], [0.30 * S, -0.31 * S],
            [0.32 * S, 0.08 * S], [0.26 * S, 0.12 * S], [0, 0.12 * S]
        ], 18)),
        matTurret
    ));
    receiverDrum.rotation.x = Math.PI * 0.5;
    dishPitchOffset.add(receiverDrum);

    const foilBand = makeMesh(
        'dish_thermal_foil_band',
        makeLatheProfile([
            [0, -0.26 * S], [0.335 * S, -0.26 * S], [0.335 * S, -0.06 * S], [0, -0.06 * S]
        ], 16),
        matFoil
    );
    foilBand.rotation.x = Math.PI * 0.5;
    dishPitchOffset.add(foilBand);

    // Parabolic Reflector Bowl (closed watertight lathe rotated +90 deg X -> concave mouth faces +Z)
    const dishPts = [[0, -0.04 * S]];
    const bowlSteps = 8;
    for (let i = 1; i <= bowlSteps; i++) {
        const u = i / bowlSteps;
        const r = u * L.rDish;
        const yBack = u * u * L.dishDepth - 0.04 * S;
        dishPts.push([r, yBack]);
    }
    dishPts.push([L.rDish + 0.032 * S, L.dishDepth - 0.005 * S]);
    dishPts.push([L.rDish + 0.032 * S, L.dishDepth + 0.038 * S]);
    dishPts.push([L.rDish - 0.018 * S, L.dishDepth + 0.044 * S]);
    for (let i = bowlSteps - 1; i >= 1; i--) {
        const u = i / bowlSteps;
        const r = u * L.rDish;
        const yInner = u * u * L.dishDepth + 0.025 * S;
        dishPts.push([r, yInner]);
    }
    dishPts.push([0.16 * L.rDish, 0.075 * S], [0, 0.075 * S]);

    const dishBowl = markNamedPart(makeMesh(
        'dish_parabolic_reflector',
        makeLatheProfile(dishPts, 28),
        matDish
    ));
    dishBowl.rotation.x = Math.PI * 0.5;
    dishBowl.position.set(0, 0, 0.08 * S);
    dishPitchOffset.add(dishBowl);

    const rimTrim = makeMesh(
        'dish_rim_trim_ring',
        new THREE.TorusGeometry(L.rDish + 0.016 * S, 0.022 * S, 8, 28),
        matFoil
    );
    rimTrim.position.set(0, 0, 0.08 * S + L.dishDepth + 0.020 * S);
    dishPitchOffset.add(rimTrim);

    // 6 Radial Rear Structural Ribs for back_34 & top_down mechanical detail
    for (let i = 0; i < 6; i++) {
        const ang = (i / 6) * Math.PI * 2;
        const pA = [Math.cos(ang) * 0.24 * S, Math.sin(ang) * 0.24 * S, -0.10 * S];
        const pB = [Math.cos(ang) * (L.rDish * 0.88), Math.sin(ang) * (L.rDish * 0.88), 0.06 * S + L.dishDepth * 0.74];
        makeStrutBetween(`dish_rear_rib_${i + 1}`, pA, pB, [0.032 * S, 0.022 * S], matTurret, {
            embed: 0.02 * S, radialSeg: 6, parent: dishPitchOffset
        });
    }

    // Feed Horn Core Pivot & Quadrupod Struts
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', dishPitchOffset, [0, 0, L.focalZ], {
        role: 'energy_core', order: 'XYZ', axes: ['z'],
        limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: 24, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));

    const feedHousing = markNamedPart(makeMesh(
        'dish_feed_horn_body',
        makeLatheProfile([
            [0, -0.14 * S], [0.068 * S, -0.14 * S], [0.115 * S, -0.05 * S],
            [0.115 * S, 0.06 * S], [0.085 * S, 0.11 * S], [0, 0.11 * S]
        ], 14),
        matTurret
    ));
    feedHousing.rotation.x = Math.PI * 0.5;
    corePivot.add(feedHousing);

    const feedEmitter = markNamedPart(makeMesh(
        'dish_feed_emitter_core',
        makeLatheProfile([
            [0, 0.08 * S], [0.062 * S, 0.08 * S], [0.048 * S, 0.15 * S], [0, 0.17 * S]
        ], 12),
        matGlow,
        false
    ));
    feedEmitter.rotation.x = Math.PI * 0.5;
    corePivot.add(feedEmitter);

    const emitterRing = makeMesh('dish_feed_ring', new THREE.TorusGeometry(0.105 * S, 0.016 * S, 8, 16), matFoil);
    emitterRing.position.set(0, 0, 0.02 * S);
    corePivot.add(emitterRing);

    for (let i = 0; i < 4; i++) {
        const ang = (i + 0.5) * (Math.PI * 0.5);
        const rMount = L.rDish * 0.72;
        const pDish = [Math.cos(ang) * rMount, Math.sin(ang) * rMount, 0.09 * S + L.dishDepth * 0.52];
        const pFeed = [Math.cos(ang) * 0.075 * S, Math.sin(ang) * 0.075 * S, L.focalZ - 0.02 * S];
        makeStrutBetween(`dish_feed_strut_${i + 1}`, pDish, pFeed, [0.022 * S, 0.016 * S], matChrome, {
            embed: 0.02 * S, radialSeg: 6, parent: dishPitchOffset
        });
    }

    // Coupled Hydraulic Elevation Actuator (look_at_pair across turretYaw -> dishPitchOffset)
    const pistonLug = makeMesh('dish_piston_rear_lug', makeRoundedBox(0.14 * S, 0.12 * S, 0.12 * S, 0.018 * S, 1, 2.5), matFoil);
    pistonLug.position.set(0, 0.18 * S, -0.32 * S);
    dishPitchOffset.add(pistonLug);

    buildTelescopingPiston(
        'elev_piston',
        turretYaw, [0, 0.16 * S, -0.36 * S],
        dishPitchOffset, [0, 0.18 * S, -0.32 * S],
        [0.052 * S, 0.032 * S],
        { cylinder: matFoil, rod: matChrome },
        { embed: 0.02 * S, maxStrokeRatio: 0.85 }
    );

    // --- 4. Optional Asymmetric Side Telemetry Pod (Strictly Outside 360° Yaw Sweep) ---
    let podBody = null;
    if (hasSideTelemetryPod) {
        const podApron = makeMesh(
            'dish_pod_apron',
            makeRoundedBox(L.sweepClearX - L.baseW * 0.35 + L.podW * 0.85, L.baseH * 0.85, L.podD * 1.35, 0.024 * S, 2, 2.5),
            matConcrete
        );
        podApron.position.set((L.baseW * 0.35 + L.sweepClearX + L.podW * 0.42) * 0.5, L.baseH * 0.425, 0);
        animGroup.add(podApron);

        podBody = markNamedPart(makeMesh(
            'dish_telemetry_pod',
            bakeConvexEdgeHighlight(makeRoundedBox(L.podW, L.podH, L.podD, 0.032 * S, 2, 2.55)),
            matFrame
        ));
        podBody.position.set(L.sweepClearX + L.podW * 0.25, L.baseH * 0.85 + L.podH * 0.5 - 0.015 * S, 0);
        animGroup.add(podBody);

        mountSurfaceDecal('dish_pod_screen', podBody, matScreen, [L.podW * 0.78, L.podH * 0.42], {
            face: '+z', offsetUV: [0, 0.12 * S], surfaceOffset: 0.005 * S, parent: animGroup
        });

        const whipMast = makeMesh(
            'dish_pod_whip_mast',
            makeLatheProfile([[0, 0], [0.022 * S, 0], [0.012 * S, 0.44 * S], [0, 0.46 * S]], 8),
            matChrome
        );
        whipMast.position.set(L.sweepClearX + L.podW * 0.32, L.baseH * 0.85 + L.podH - 0.02 * S, -L.podD * 0.24);
        const whipTip = makeMesh('dish_pod_whip_tip', new THREE.SphereGeometry(0.026 * S, 8, 6), matGlow, false);
        whipTip.position.set(L.sweepClearX + L.podW * 0.32, L.baseH * 0.85 + L.podH + 0.44 * S, -L.podD * 0.24);
        animGroup.add(whipMast, whipTip);

        makeStrutBetween(
            'dish_pod_conduit',
            [L.pedestalW * 0.45, L.baseH + 0.08 * S, 0],
            [L.sweepClearX + L.podW * 0.10, L.baseH + 0.10 * S, 0],
            [0.036 * S, 0.036 * S],
            matFoil,
            { embed: 0.02 * S, radialSeg: 8, parent: animGroup }
        );
    }

    // --- 5. Sockets & Analytical Colliders ---
    addSocket('turret_muzzle', dishPitchOffset, [0, 0, L.focalZ + 0.17 * S], [0, 0, 0], { accepts: ['vfx_muzzle'] });
    addSocket('port_a', animGroup, [-L.portX, L.portY, 0], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [L.portX, L.portY, 0], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });

    addAutoCollider([basePlinth, pedestal], { name: 'col_pedestal_base', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider(turretYaw, { name: 'col_turret_yoke', type: 'box', parentNode: turretYaw, layer: 'mechanism' });
    addAutoCollider([dishBowl, receiverDrum], { name: 'col_dish_reflector', type: 'box', parentNode: dishPitchOffset, layer: 'mechanism' });
    if (podBody) {
        addAutoCollider(podBody, { name: 'col_telemetry_pod', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    }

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