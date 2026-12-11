// Asset: parabolic_radar_dish | Pack: space_pack | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16C_precision_machinery | Rig: rotary_mechanism (azimuth yaw + elevation pitch + hydraulic piston)
// Materials: Ceramic composite dish, cast-iron slew ring, machined steel hardware, concrete plinth, localized beacons

export const meta = {
    id: 'parabolic_radar_dish',
    name: 'Parabolic Radar Dish',
    pack: 'space_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.45, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'pipe_ports', 'radar_scanner'],
    sceneTags: ['radar', 'dish', 'satellite', 'antenna', 'space', 'machinery', 'telemetry'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'orbital_white', options: ['orbital_white', 'tactical_olive', 'deep_space_navy'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        dishRadius: { type: 'number', group: 'proportion', default: 1.05, min: 0.80, max: 1.35, step: 0.05 },
        elevationDeg: { type: 'number', group: 'proportion', default: 28, min: 10, max: 60, step: 2 },
        hasAuxiliaryArray: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.20, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Orbital Telemetry Array', values: { colorway: 'orbital_white', accentColor: '', dishRadius: 1.05, elevationDeg: 28, hasAuxiliaryArray: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Field Dish', values: { colorway: 'tactical_olive', accentColor: '', dishRadius: 0.80, elevationDeg: 16, hasAuxiliaryArray: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Deep Space Heavy Dish', values: { colorway: 'deep_space_navy', accentColor: '#FF9E2C', dishRadius: 1.35, elevationDeg: 42, hasAuxiliaryArray: true, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Night Active Sweep', values: { colorway: 'orbital_white', accentColor: '#00E5FF', dishRadius: 1.10, elevationDeg: 34, hasAuxiliaryArray: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'High-Angle Recon Dish', values: { colorway: 'tactical_olive', accentColor: '#3FB950', dishRadius: 1.15, elevationDeg: 52, hasAuxiliaryArray: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['orbital_comms_relay', 'modular_solar_array', 'ground_control_console', 'cryo_coolant_manifold'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, lodSeg,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeOffsetGroup, mountPivotAtLocal,
        makeRoundedBox, makeCogPoints, makeBeveledExtrude, makeLatheProfile, makeStrutBetween,
        buildTelescopingPiston, makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['orbital_white', 'tactical_olive', 'deep_space_navy'], 'orbital_white');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const dishRadiusRaw = clamp(options.dishRadius, 0.80, 1.35, 1.05);
    const elevationDeg = clamp(options.elevationDeg, 10, 60, 28);
    const hasAuxiliaryArray = options.hasAuxiliaryArray !== undefined ? Boolean(options.hasAuxiliaryArray) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.20, 1.0);

    setAppliedOptions({ colorway, accentColor, dishRadius: dishRadiusRaw, elevationDeg, hasAuxiliaryArray, nightMode, scale: S });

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
        orbital_white: { dish: '#DCE4EC', yoke: '#4A5260', trim: '#2E333B', steel: '#B8C4D0', base: '#3A414A', glow: '#00E5FF' },
        tactical_olive: { dish: '#5D6B52', yoke: '#3B4236', trim: '#252924', steel: '#A8B2AA', base: '#33383A', glow: '#FF9E2C' },
        deep_space_navy: { dish: '#324B6E', yoke: '#233145', trim: '#1C222D', steel: '#D4A24C', base: '#282E38', glow: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.orbital_white;
    const glowHex = resolveHex(accentColor, pal.glow);

    const rDish = dishRadiusRaw * S;
    const dishDepth = rDish * 0.36;
    const focalZ = rDish * 0.78;
    const baseH = 0.22 * S;
    const pedH = 0.82 * S;
    const slewY = baseH + pedH;
    const trunnionRelY = 0.76 * S;
    const yokeHalfW = 0.44 * S;

    const L = strictLayout({
        S,
        rDish,
        dishDepth,
        focalZ,
        elevationRad: (elevationDeg * Math.PI) / 180,
        hasAuxiliaryArray,
        rPlinth: 0.92 * S,
        baseH,
        rPedestal: 0.44 * S,
        pedH,
        slewY,
        rSlew: 0.50 * S,
        trunnionRelY,
        yokeHalfW,
        rTrunnion: 0.14 * S,
        rHub: 0.28 * S,
        rFeed: 0.13 * S,
        portX: 0.56 * S,
        portY: baseH + 0.34 * S
    });

    const matBase = makeMat('mat_radar_base', 'stone_mineral', {
        color: pal.base, roughness: 0.88, metalness: 0.04, weathering: roleProfile.weatheringPreset
    });
    const matYoke = makeMat('mat_radar_yoke', 'metal_hardware', {
        color: pal.yoke, roughness: 0.40, metalness: 0.50, hdrMetalness: 0.82, microKind: 'panel_lines', aoAxis: 'radial_y'
    });
    const matDish = makeMat('mat_radar_dish', 'primary_surface', {
        color: pal.dish, roughness: 0.34, metalness: 0.18, hdrMetalness: 0.36, microKind: 'panel_lines', aoAxis: 'radial_z'
    });
    const matTrim = makeMat('mat_radar_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.58, metalness: 0.28, hdrMetalness: 0.56, microKind: 'rubber', aoAxis: 'radial_y'
    });
    const matSteel = makeMat('mat_radar_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.20, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_z'
    });
    const matGlass = makeMat('mat_radar_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.15, transparent: true, opacity: 0.62, depthWrite: false
    });
    const matGlow = makeMat('mat_radar_beacon', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.orbital_white;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_radar_dish) matByName.mat_radar_dish.color.set(p.dish);
        if (matByName.mat_radar_yoke) matByName.mat_radar_yoke.color.set(p.yoke);
        if (matByName.mat_radar_trim) matByName.mat_radar_trim.color.set(p.trim);
        if (matByName.mat_radar_steel) matByName.mat_radar_steel.color.set(p.steel);
        if (matByName.mat_radar_base) matByName.mat_radar_base.color.set(p.base);
        if (matByName.mat_radar_beacon) {
            matByName.mat_radar_beacon.color.set(g);
            setDayEmissive(matByName.mat_radar_beacon, g, 0.35);
            setNightEmissive(matByName.mat_radar_beacon, g, 1.65);
        }
    });

    // 1. Static Foundation Plinth & Pedestal Tower (on animGroup, strictly below yaw sweep)
    const plinthGeo = makeLatheProfile([
        [0, 0],
        [L.rPlinth, 0],
        [L.rPlinth, L.baseH * 0.68],
        [L.rPlinth * 0.92, L.baseH],
        [0, L.baseH]
    ], lodSeg(16, 12));
    const plinthMesh = markNamedPart(makeMesh('radar_plinth_base', bakeConvexEdgeHighlight(plinthGeo), matBase));
    animGroup.add(plinthMesh);

    const collarGeo = makeLatheProfile([
        [0, L.baseH - 0.015 * S],
        [L.rPlinth * 0.74, L.baseH - 0.015 * S],
        [L.rPlinth * 0.72, L.baseH + 0.08 * S],
        [L.rPedestal * 1.15, L.baseH + 0.12 * S],
        [0, L.baseH + 0.12 * S]
    ], lodSeg(16, 12));
    const collarMesh = makeMesh('radar_plinth_collar', collarGeo, matTrim);
    animGroup.add(collarMesh);

    const boltGeo = makeRoundedBox(0.068 * S, 0.044 * S, 0.068 * S, 0.012 * S, 1, 2.5);
    for (let i = 0; i < 8; i++) {
        const a = (i / 8) * Math.PI * 2 + Math.PI / 8;
        const bolt = makeMesh(`radar_anchor_bolt_${i + 1}`, boltGeo, matSteel);
        bolt.position.set(Math.cos(a) * L.rPlinth * 0.82, L.baseH + 0.016 * S, Math.sin(a) * L.rPlinth * 0.82);
        bolt.rotation.y = -a;
        animGroup.add(bolt);
    }
    boltGeo.dispose();

    const pedGeo = makeLatheProfile([
        [0, L.baseH + 0.08 * S],
        [L.rPedestal * 1.08, L.baseH + 0.08 * S],
        [L.rPedestal * 0.96, L.baseH + L.pedH * 0.55],
        [L.rPedestal * 1.04, L.slewY - 0.06 * S],
        [L.rSlew * 1.06, L.slewY - 0.06 * S],
        [L.rSlew * 1.06, L.slewY + 0.015 * S],
        [0, L.slewY + 0.015 * S]
    ], lodSeg(20, 14));
    const pedestalCol = markNamedPart(makeMesh('radar_pedestal_column', bakeConvexEdgeHighlight(pedGeo), matYoke));
    animGroup.add(pedestalCol);

    const buttressPts = [[0, 0], [0.24 * S, 0], [0.24 * S, 0.08 * S], [0.06 * S, 0.52 * S], [0, 0.52 * S]];
    const buttressGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(buttressPts, 0.09 * S, 0.014 * S, { axis: 'z', bevelSegments: 1 }));
    for (let i = 0; i < 4; i++) {
        const a = (i / 4) * Math.PI * 2 + Math.PI * 0.25;
        const fin = makeMesh(`radar_pedestal_fin_${i + 1}`, buttressGeo, matTrim);
        fin.position.set(Math.cos(a) * (L.rPedestal * 0.88), L.baseH + 0.06 * S, Math.sin(a) * (L.rPedestal * 0.88));
        fin.rotation.y = -a;
        animGroup.add(fin);
    }
    buttressGeo.dispose();

    // Side Pipe Flanges (port_a / port_b conduits)
    const flangeGeo = makeLatheProfile([
        [0, 0],
        [0.145 * S, 0],
        [0.145 * S, 0.038 * S],
        [0.115 * S, 0.038 * S],
        [0.115 * S, 0.16 * S],
        [0.085 * S, 0.16 * S],
        [0.085 * S, 0.12 * S],
        [0, 0.12 * S]
    ], lodSeg(14, 10));
    for (const sgn of [-1, 1]) {
        const flange = makeMesh(`radar_pipe_flange_${sgn > 0 ? 'l' : 'r'}`, flangeGeo, matSteel);
        flange.rotation.z = -sgn * Math.PI * 0.5;
        flange.position.set(sgn * (L.rPedestal * 0.92), L.portY, 0);
        animGroup.add(flange);
    }
    flangeGeo.dispose();

    // Front Control Cabinet + Telemetry Screen Decal & Circular Pressure Dial (strictly below slewY)
    const cabinet = markNamedPart(makeMesh(
        'radar_control_cabinet',
        bakeConvexEdgeHighlight(makeRoundedBox(0.38 * S, 0.44 * S, 0.22 * S, 0.025 * S, 2, 2.5)),
        matTrim
    ));
    cabinet.position.set(-0.14 * S, L.baseH + 0.36 * S, L.rPedestal * 0.96);
    animGroup.add(cabinet);

    const matScreen = makeCanvasDecal('mat_radar_telemetry_screen', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#0D1724';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#1E3A5F';
        ctx2d.lineWidth = 4;
        for (let r = 1; r <= 3; r++) {
            ctx2d.beginPath();
            ctx2d.arc(w * 0.5, h * 0.46, w * 0.11 * r, 0, Math.PI * 2);
            ctx2d.stroke();
        }
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 5;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.46);
        ctx2d.lineTo(w * 0.78, h * 0.24);
        ctx2d.stroke();
        ctx2d.fillStyle = glowHex;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.66, h * 0.34, 7, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.fillStyle = '#DCE4EC';
        ctx2d.font = 'bold 26px monospace';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('LINK LOCK', w * 0.5, h * 0.88, w * 0.84);
    }, {
        width: 256, height: 256, transparent: false,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.30, nightUseAccent: true
    });
    mountSurfaceDecal('radar_telemetry_display', cabinet, matScreen, [0.28 * S, 0.28 * S], {
        face: '+z', offsetUV: [0, 0.03 * S], surfaceOffset: 0.005 * S, parent: animGroup
    });

    const dialBodyGeo = makeLatheProfile([
        [0, 0], [0.11 * S, 0], [0.11 * S, 0.06 * S], [0.095 * S, 0.072 * S], [0, 0.072 * S]
    ], lodSeg(16, 12));
    dialBodyGeo.rotateX(Math.PI * 0.5);
    const dialHousing = makeMesh('radar_azimuth_dial_housing', dialBodyGeo, matSteel);
    dialHousing.position.set(0.22 * S, L.baseH + 0.42 * S, L.rPedestal * 0.94);
    animGroup.add(dialHousing);

    const matDial = makeCanvasDecal('mat_radar_dial_face', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#141922';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 8;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 9;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.5);
        ctx2d.lineTo(w * 0.72, h * 0.24);
        ctx2d.stroke();
        ctx2d.fillStyle = '#DCE4EC';
        ctx2d.font = 'bold 28px monospace';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('AZM', w * 0.5, h * 0.78, w * 0.56);
    }, {
        width: 256, height: 256, clipCircle: true,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
    });
    mountSurfaceDecal('radar_azimuth_dial', dialHousing, matDial, [0.165 * S, 0.165 * S], {
        face: '+z', shape: 'circle', surfaceOffset: 0.005 * S, parent: animGroup
    });

    // 2. Azimuth Rotary Turntable & Yoke (turret_yaw_pivot)
    const yawPivot = markNamedPart(mountPivotAtLocal('turret_yaw_pivot', animGroup, [0, L.slewY, 0], {
        role: 'turret_yaw',
        order: 'XYZ',
        axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 4.5, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));

    const slewGearGeo = bakeConvexEdgeHighlight(
        makeBeveledExtrude(makeCogPoints(20, L.rSlew * 1.04, L.rSlew * 0.90, 0.45), 0.11 * S, 0.012 * S, { axis: 'y', bevelSegments: 1 })
    );
    const slewGear = markNamedPart(makeMesh('radar_slew_gear', slewGearGeo, matTrim));
    slewGear.position.set(0, 0.055 * S, 0);
    yawPivot.add(slewGear);

    const deckGeo = makeLatheProfile([
        [0, 0.10 * S],
        [L.rSlew * 1.12, 0.10 * S],
        [L.rSlew * 1.12, 0.20 * S],
        [L.rSlew * 0.98, 0.25 * S],
        [0, 0.25 * S]
    ], lodSeg(20, 14));
    const turntableDeck = markNamedPart(makeMesh('radar_turntable_deck', bakeConvexEdgeHighlight(deckGeo), matYoke));
    yawPivot.add(turntableDeck);

    // Twin Sculpted Yoke Arms + Trunnion Bearing Caps
    const yokeArmPts = [
        [-0.22 * S, 0],
        [0.22 * S, 0],
        [0.14 * S, L.trunnionRelY - 0.16 * S],
        [-0.14 * S, L.trunnionRelY - 0.16 * S]
    ];
    const yokeArmGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(yokeArmPts, 0.13 * S, 0.018 * S, { axis: 'x', bevelSegments: 1 }));
    const trunnionGeo = makeLatheProfile([
        [0, -0.095 * S], [L.rTrunnion, -0.095 * S], [L.rTrunnion * 1.08, -0.04 * S],
        [L.rTrunnion * 1.08, 0.04 * S], [L.rTrunnion, 0.095 * S], [0, 0.095 * S]
    ], lodSeg(16, 12));
    trunnionGeo.rotateZ(Math.PI * 0.5);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const arm = markNamedPart(makeMesh(`radar_yoke_arm_${tag}`, yokeArmGeo, matYoke));
        arm.position.set(sgn * L.yokeHalfW, 0.17 * S, 0);
        yawPivot.add(arm);

        const bearing = makeMesh(`radar_trunnion_bearing_${tag}`, trunnionGeo, matSteel);
        bearing.position.set(sgn * L.yokeHalfW, L.trunnionRelY, 0);
        yawPivot.add(bearing);
    }
    yokeArmGeo.dispose();
    trunnionGeo.dispose();

    // Rear Counterweight & Signal Processor Housing (Back-3/4 Polish)
    const rearBox = markNamedPart(makeMesh(
        'radar_rear_processor',
        bakeConvexEdgeHighlight(makeRoundedBox(0.62 * S, 0.34 * S, 0.32 * S, 0.03 * S, 2, 2.5)),
        matTrim
    ));
    rearBox.position.set(0, 0.36 * S, -0.34 * S);
    yawPivot.add(rearBox);

    const coolFinGeo = makeRoundedBox(0.50 * S, 0.026 * S, 0.055 * S, 0.006 * S, 1, 2.5);
    for (let f = 0; f < 4; f++) {
        const fin = makeMesh(`radar_rear_cooling_fin_${f + 1}`, coolFinGeo, matSteel);
        fin.position.set(0, 0.25 * S + f * 0.072 * S, -0.51 * S);
        yawPivot.add(fin);
    }
    coolFinGeo.dispose();

    // Hero Asymmetry: Side Warning Beacon Mast on +X Yoke Flank (rotates with yawPivot)
    const mastStrut = makeStrutBetween(
        'radar_beacon_mast',
        [L.yokeHalfW + 0.04 * S, 0.24 * S, -0.18 * S],
        [L.yokeHalfW + 0.14 * S, L.trunnionRelY + 0.26 * S, -0.24 * S],
        [0.024 * S, 0.018 * S],
        matSteel,
        { embed: 0.025 * S, parent: yawPivot }
    );
    void mastStrut;
    const beaconCollar = makeMesh(
        'radar_beacon_collar',
        makeLatheProfile([[0, 0], [0.052 * S, 0], [0.044 * S, 0.05 * S], [0, 0.05 * S]], 10),
        matTrim
    );
    beaconCollar.position.set(L.yokeHalfW + 0.14 * S, L.trunnionRelY + 0.25 * S, -0.24 * S);
    const beaconBulb = markNamedPart(makeMesh('radar_warning_beacon', new THREE.SphereGeometry(0.046 * S, 10, 8), matGlow, false));
    beaconBulb.position.set(L.yokeHalfW + 0.14 * S, L.trunnionRelY + 0.32 * S, -0.24 * S);
    yawPivot.add(beaconCollar, beaconBulb);

    // 3. Elevation Pitch Assembly (barrel_pitch_pivot + zeroed rest-pose offset sink)
    const pitchPivot = markNamedPart(mountPivotAtLocal('barrel_pitch_pivot', yawPivot, [0, L.trunnionRelY, 0], {
        role: 'turret_pitch',
        order: 'XYZ',
        axes: ['x'],
        limitsDeg: { x: [-35, 25] }
    }));

    // Sink preview elevation angle into offset child so barrel_pitch_pivot remains [0,0,0]
    const dishOffset = makeOffsetGroup(pitchPivot, 'dish_elevation_offset', { rot: [-L.elevationRad, 0, 0], pos: [0, 0, 0] });

    // Trunnion Cross-Axle Shaft
    const axleGeo = makeLatheProfile([
        [0, -(L.yokeHalfW + 0.08 * S)],
        [0.068 * S, -(L.yokeHalfW + 0.08 * S)],
        [0.068 * S, L.yokeHalfW + 0.08 * S],
        [0, L.yokeHalfW + 0.08 * S]
    ], lodSeg(14, 10));
    axleGeo.rotateZ(Math.PI * 0.5);
    dishOffset.add(makeMesh('radar_trunnion_axle', axleGeo, matSteel));

    // Rear Dish Mounting Drum & Structural Backing Ribs
    const rearHubGeo = makeLatheProfile([
        [0, -0.24 * S],
        [L.rHub * 0.86, -0.24 * S],
        [L.rHub, -0.18 * S],
        [L.rHub, 0.14 * S],
        [0, 0.14 * S]
    ], lodSeg(18, 12));
    rearHubGeo.rotateX(Math.PI * 0.5);
    const rearHub = markNamedPart(makeMesh('radar_dish_rear_hub', bakeConvexEdgeHighlight(rearHubGeo), matYoke));
    dishOffset.add(rearHub);

    // True Double-Walled Parabolic Reflector Dish (+Z concave opening)
    const dishPts = [[0, 0.06 * S]];
    const dishSteps = 8;
    const shellThick = 0.045 * S;
    for (let i = 1; i <= dishSteps; i++) {
        const t = i / dishSteps;
        const r = L.rDish * t;
        const zBack = 0.06 * S + L.dishDepth * t * t;
        dishPts.push([r, zBack]);
    }
    // Thick rolled outer rim lip
    dishPts.push([L.rDish + 0.025 * S, 0.06 * S + L.dishDepth + 0.025 * S]);
    dishPts.push([L.rDish + 0.015 * S, 0.06 * S + L.dishDepth + shellThick + 0.022 * S]);
    dishPts.push([L.rDish - 0.022 * S, 0.06 * S + L.dishDepth + shellThick + 0.012 * S]);
    for (let i = dishSteps - 1; i >= 1; i--) {
        const t = i / dishSteps;
        const r = L.rDish * t;
        const zFront = 0.06 * S + shellThick + L.dishDepth * t * t;
        dishPts.push([r, zFront]);
    }
    dishPts.push([0, 0.06 * S + shellThick]);

    const dishGeo = makeLatheProfile(dishPts, lodSeg(28, 20));
    dishGeo.rotateX(Math.PI * 0.5);
    const dishMesh = markNamedPart(makeMesh('radar_parabolic_dish', bakeConvexEdgeHighlight(dishGeo), matDish));
    dishOffset.add(dishMesh);

    // 6 Radial Structural Backing Ribs + Concentric Stiffener Ring (Back-3/4 & Top-Down Detail)
    for (let i = 0; i < 6; i++) {
        const a = (i / 6) * Math.PI * 2;
        const rInner = L.rHub * 0.85;
        const rOuter = L.rDish * 0.86;
        const zOuter = 0.05 * S + L.dishDepth * 0.86 * 0.86;
        makeStrutBetween(
            `radar_back_rib_${i + 1}`,
            [Math.cos(a) * rInner, Math.sin(a) * rInner, -0.08 * S],
            [Math.cos(a) * rOuter, Math.sin(a) * rOuter, zOuter],
            [0.036 * S, 0.024 * S],
            matTrim,
            { embed: 0.03 * S, parent: dishOffset }
        );
    }

    const stiffRingGeo = new THREE.TorusGeometry(L.rDish * 0.62, 0.024 * S, 8, lodSeg(24, 16));
    const stiffRing = makeMesh('radar_back_stiffener_ring', stiffRingGeo, matSteel);
    stiffRing.position.set(0, 0, 0.035 * S + L.dishDepth * 0.38);
    dishOffset.add(stiffRing);

    // Quadrupod Feed-Horn Support Spars
    for (let i = 0; i < 4; i++) {
        const a = (i / 4) * Math.PI * 2 + Math.PI * 0.25;
        const rAnchor = L.rDish * 0.76;
        const zAnchor = 0.06 * S + shellThick + L.dishDepth * 0.76 * 0.76;
        makeStrutBetween(
            `radar_feed_strut_${i + 1}`,
            [Math.cos(a) * rAnchor, Math.sin(a) * rAnchor, zAnchor],
            [Math.cos(a) * L.rFeed * 0.65, Math.sin(a) * L.rFeed * 0.65, L.focalZ],
            [0.024 * S, 0.018 * S],
            matSteel,
            { embed: 0.025 * S, parent: dishOffset }
        );
    }

    // Focal Feed Horn Receiver + Emitter Ring + Glass Sensor Dome
    const feedGeo = makeLatheProfile([
        [0, L.focalZ - 0.16 * S],
        [L.rFeed * 0.48, L.focalZ - 0.16 * S],
        [L.rFeed * 0.68, L.focalZ - 0.06 * S],
        [L.rFeed, L.focalZ + 0.04 * S],
        [L.rFeed * 0.92, L.focalZ + 0.10 * S],
        [0, L.focalZ + 0.10 * S]
    ], lodSeg(16, 12));
    feedGeo.rotateX(Math.PI * 0.5);
    const feedHorn = markNamedPart(makeMesh('radar_feed_horn', bakeConvexEdgeHighlight(feedGeo), matYoke));
    dishOffset.add(feedHorn);

    const emitterRingGeo = new THREE.TorusGeometry(L.rFeed * 0.88, 0.018 * S, 8, lodSeg(16, 12));
    const emitterRing = markNamedPart(makeMesh('radar_feed_emitter_ring', emitterRingGeo, matGlow, false));
    emitterRing.position.set(0, 0, L.focalZ + 0.075 * S);
    dishOffset.add(emitterRing);

    const feedDomeGeo = new THREE.SphereGeometry(L.rFeed * 0.72, 12, 8);
    feedDomeGeo.scale(1, 1, 0.58);
    const feedDome = makeMesh('radar_feed_lens', feedDomeGeo, matGlass, false);
    feedDome.position.set(0, 0, L.focalZ + 0.095 * S);
    dishOffset.add(feedDome);

    // Optional Structural Package: Perimeter Calibration Vanes + Side Optical Tracker + Rear Stabilizer Pods
    if (L.hasAuxiliaryArray) {
        const vaneGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.048 * S, 0.16 * S, 0.12 * S, 0.010 * S, 1, 2.5));
        for (let i = 0; i < 4; i++) {
            const a = (i / 4) * Math.PI * 2;
            const vane = makeMesh(`radar_rim_vane_${i + 1}`, vaneGeo, matTrim);
            vane.position.set(
                Math.cos(a) * (L.rDish + 0.03 * S),
                Math.sin(a) * (L.rDish + 0.03 * S),
                0.06 * S + L.dishDepth + 0.03 * S
            );
            vane.rotation.z = a + Math.PI * 0.5;
            dishOffset.add(vane);
        }
        vaneGeo.dispose();

        const trackerBody = makeMesh(
            'radar_optical_tracker',
            bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.16 * S, 0.24 * S, 0.022 * S, 2, 2.5)),
            matTrim
        );
        trackerBody.position.set(-L.rHub - 0.10 * S, 0.08 * S, -0.02 * S);
        const trackerLens = makeMesh('radar_tracker_lens', new THREE.SphereGeometry(0.052 * S, 10, 8), matGlow, false);
        trackerLens.position.set(-L.rHub - 0.10 * S, 0.08 * S, 0.10 * S);
        dishOffset.add(trackerBody, trackerLens);

        const podGeo = makeLatheProfile([
            [0, -0.14 * S], [0.095 * S, -0.14 * S], [0.11 * S, 0], [0.095 * S, 0.14 * S], [0, 0.14 * S]
        ], 12);
        podGeo.rotateX(Math.PI * 0.5);
        for (const sgn of [-1, 1]) {
            const pod = makeMesh(`radar_counterweight_pod_${sgn > 0 ? 'l' : 'r'}`, podGeo, matSteel);
            pod.position.set(sgn * 0.34 * S, 0.34 * S, -0.34 * S);
            yawPivot.add(pod);
        }
        podGeo.dispose();
    }

    // 4. Coupled Hydraulic Elevation Actuator (look_at_pair spanning yawPivot -> dishOffset)
    buildTelescopingPiston(
        'radar_elevation_piston',
        yawPivot,
        [0, 0.24 * S, -0.30 * S],
        dishOffset,
        [0, -0.24 * S, -0.16 * S],
        [0.048 * S, 0.028 * S],
        { cylinder: matTrim, rod: matSteel },
        { embed: 0.025 * S, maxStrokeRatio: 1.65 }
    );

    // 5. Standard Hardware Sockets & Analytical Colliders
    addSocket('turret_muzzle', dishOffset, [0, 0, L.focalZ + 0.14 * S], [0, 0, 0], { accepts: ['vfx_muzzle'] });
    addSocket('port_a', animGroup, [-L.portX, L.portY, 0], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [L.portX, L.portY, 0], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });

    addAutoCollider([plinthMesh, pedestalCol, cabinet], {
        name: 'col_radar_pedestal', type: 'box', parentNode: animGroup, layer: 'mechanism'
    });
    addAutoCollider(dishOffset, {
        name: 'col_radar_dish', type: 'box', parentNode: dishOffset, layer: 'mechanism'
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