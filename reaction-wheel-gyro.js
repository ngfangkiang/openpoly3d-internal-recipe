// Asset: reaction_wheel_gyro | Pack: space_pack | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16C_precision_machinery | Rig: rotary_mechanism
// Precision dual-gimbal spacecraft attitude-control reaction wheel gyroscope.

export const meta = {
    id: 'reaction_wheel_gyro',
    name: 'Reaction Wheel Gyro',
    pack: 'space_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.98, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'pipe_ports'],
    sceneTags: ['space', 'gyro', 'reaction_wheel', 'attitude_control', 'machinery', 'scifi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'orbital_gold', options: ['orbital_gold', 'titanium_white', 'deep_cobalt'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        spokeCount: { type: 'number', group: 'proportion', default: 6, min: 4, max: 8, step: 2 },
        hasOuterGimbal: { type: 'boolean', group: 'structure', default: true },
        hasTelemetryPod: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Orbital Gold Dual-Gimbal',
            values: { colorway: 'orbital_gold', accentColor: '', spokeCount: 6, hasOuterGimbal: true, hasTelemetryPod: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Fixed-Axis Wheel',
            values: { colorway: 'titanium_white', accentColor: '', spokeCount: 4, hasOuterGimbal: false, hasTelemetryPod: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Heavy 8-Spoke Cobalt CMG',
            values: { colorway: 'deep_cobalt', accentColor: '', spokeCount: 8, hasOuterGimbal: true, hasTelemetryPod: true, nightMode: false, scale: 1.18 }
        },
        night_or_state: {
            label: 'Night Active Telemetry',
            values: { colorway: 'orbital_gold', accentColor: '#00E5FF', spokeCount: 6, hasOuterGimbal: true, hasTelemetryPod: true, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Fixed-Axis With Star Tracker',
            values: { colorway: 'titanium_white', accentColor: '#FF9E2C', spokeCount: 8, hasOuterGimbal: false, hasTelemetryPod: true, nightMode: false, scale: 0.95 }
        }
    },
    relatedAssets: ['orbital_solar_array', 'satellite_dish_relay', 'cryo_coolant_manifold', 'space_station_airlock'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal,
        makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['orbital_gold', 'titanium_white', 'deep_cobalt'], 'orbital_gold');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const spokeCount = clampInt(options.spokeCount, 4, 8, 6);
    const hasOuterGimbal = options.hasOuterGimbal !== undefined ? Boolean(options.hasOuterGimbal) : true;
    const hasTelemetryPod = options.hasTelemetryPod !== undefined ? Boolean(options.hasTelemetryPod) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, spokeCount, hasOuterGimbal, hasTelemetryPod, nightMode, scale: S });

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
        orbital_gold: { housing: '#363E4A', gimbal: '#D4A24C', flywheel: '#B8C4D0', trim: '#2A303B', base: '#22262E', glow: '#00E5FF' },
        titanium_white: { housing: '#CFD7E0', gimbal: '#4B5564', flywheel: '#D4A24C', trim: '#323945', base: '#252932', glow: '#FF9E2C' },
        deep_cobalt: { housing: '#274375', gimbal: '#B8C4D0', flywheel: '#E0B25A', trim: '#1F2838', base: '#1E232C', glow: '#3FB950' }
    };
    const pal = PALETTES[colorway] || PALETTES.orbital_gold;
    const glowHex = resolveHex(accentColor, pal.glow);

    const rOuterGimbal = 0.48 * S;
    const rInnerGimbal = 0.39 * S;
    const rFlywheel = 0.305 * S;
    const L = strictLayout({
        S,
        spokeCount,
        baseH: 0.14 * S,
        pedestalH: 0.18 * S,
        baseRad: 0.62 * S,
        pedestalW: 0.92 * S,
        pedestalD: 0.62 * S,
        yokeX: 0.57 * S,
        centerY: 0.90 * S,
        rOuterGimbal,
        rInnerGimbal,
        rFlywheel,
        rHub: 0.105 * S,
        portY: 0.22 * S,
        podX: -0.78 * S,
        podZ: 0.20 * S
    });

    const matBase = makeMat('mat_gyro_base', 'stone_mineral', {
        color: pal.base, roughness: 0.88, metalness: 0.04, microKind: 'rubber', weathering: roleProfile.weatheringPreset
    });
    const matHousing = makeMat('mat_gyro_housing', 'primary_surface', {
        color: pal.housing, roughness: 0.42, metalness: 0.48, hdrMetalness: 0.82, microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
    });
    const matGimbal = makeMat('mat_gyro_gimbal', 'secondary_trim', {
        color: pal.gimbal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88
    });
    const matTrim = makeMat('mat_gyro_trim', 'metal_hardware', {
        color: pal.trim, roughness: 0.44, metalness: 0.46, hdrMetalness: 0.78
    });
    const matFlywheel = makeMat('mat_gyro_flywheel', 'metal_hardware', {
        color: pal.flywheel, roughness: 0.20, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_z'
    });
    const matRotorSpoke = makeMat('mat_gyro_spoke', 'secondary_trim', {
        color: pal.gimbal, roughness: 0.30, metalness: 0.55, hdrMetalness: 0.86, aoAxis: 'radial_z'
    });
    const matRotorHub = makeMat('mat_gyro_hub', 'metal_hardware', {
        color: pal.trim, roughness: 0.38, metalness: 0.50, hdrMetalness: 0.82, aoAxis: 'radial_z'
    });
    const matGlass = makeMat('mat_gyro_lens', 'glass_clear', {
        color: '#1A3A5C', roughness: 0.10, metalness: 0.22
    });
    const matGlow = makeMat('mat_gyro_emissive', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08, aoAxis: 'radial_z',
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.32,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.32, nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.orbital_gold;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_gyro_housing) matByName.mat_gyro_housing.color.set(p.housing);
        if (matByName.mat_gyro_gimbal) matByName.mat_gyro_gimbal.color.set(p.gimbal);
        if (matByName.mat_gyro_flywheel) matByName.mat_gyro_flywheel.color.set(p.flywheel);
        if (matByName.mat_gyro_spoke) matByName.mat_gyro_spoke.color.set(p.gimbal);
        if (matByName.mat_gyro_trim) matByName.mat_gyro_trim.color.set(p.trim);
        if (matByName.mat_gyro_hub) matByName.mat_gyro_hub.color.set(p.trim);
        if (matByName.mat_gyro_base) matByName.mat_gyro_base.color.set(p.base);
        if (matByName.mat_gyro_emissive) {
            matByName.mat_gyro_emissive.color.set(g);
            setDayEmissive(matByName.mat_gyro_emissive, g, 0.32);
            setNightEmissive(matByName.mat_gyro_emissive, g, 1.55);
        }
    });

    // 1. Grounded Octagonal Isolation Plinth & Pedestal
    const octPts = [];
    for (let i = 0; i < 8; i++) {
        const a = (i / 8) * Math.PI * 2 + Math.PI / 8;
        octPts.push([Math.cos(a) * L.baseRad, Math.sin(a) * L.baseRad]);
    }
    const basePlinthGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(octPts, L.baseH, 0.018 * S, { axis: 'y', bevelSegments: 2 }));
    const basePlinth = markNamedPart(makeMesh('gyro_base_plinth', basePlinthGeo, matBase));
    basePlinth.position.set(0, L.baseH * 0.5 + 0.03 * S, 0);
    animGroup.add(basePlinth);
    basePlinthGeo.dispose();

    const footGeo = makeLatheProfile([
        [0, 0], [0.095 * S, 0], [0.095 * S, 0.032 * S], [0.072 * S, 0.045 * S], [0, 0.045 * S]
    ], 12);
    const boltGeo = makeRoundedBox(0.052 * S, 0.034 * S, 0.052 * S, 0.008 * S, 1, 2.5);
    for (let i = 0; i < 4; i++) {
        const a = (i / 4) * Math.PI * 2 + Math.PI / 4;
        const fx = Math.cos(a) * (L.baseRad * 0.80);
        const fz = Math.sin(a) * (L.baseRad * 0.80);
        const foot = makeMesh(`gyro_iso_foot_${i + 1}`, footGeo, matTrim);
        foot.position.set(fx, 0, fz);
        animGroup.add(foot);
        const bolt = makeMesh(`gyro_base_bolt_${i + 1}`, boltGeo, matGimbal);
        bolt.position.set(fx * 0.94, L.baseH + 0.042 * S, fz * 0.94);
        animGroup.add(bolt);
    }
    footGeo.dispose();
    boltGeo.dispose();

    const pedestal = markNamedPart(makeMesh(
        'gyro_base_pedestal',
        bakeConvexEdgeHighlight(makeRoundedBox(L.pedestalW, L.pedestalH, L.pedestalD, 0.032 * S, 2, 2.5)),
        matHousing
    ));
    pedestal.position.set(0, L.baseH + 0.03 * S + L.pedestalH * 0.5 - 0.012 * S, 0);
    animGroup.add(pedestal);

    // Front Avionics Console & Telemetry Decal
    const consoleBox = markNamedPart(makeMesh(
        'gyro_console_bezel',
        bakeConvexEdgeHighlight(makeRoundedBox(0.42 * S, 0.145 * S, 0.09 * S, 0.016 * S, 2, 2.5)),
        matTrim
    ));
    consoleBox.position.set(0, L.baseH + 0.115 * S, L.pedestalD * 0.5 + 0.025 * S);
    animGroup.add(consoleBox);

    const matScreen = makeCanvasDecal('mat_gyro_screen', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#0D141F';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 4;
        ctx2d.strokeRect(8, 8, w - 16, h - 16);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 26px monospace';
        ctx2d.fillText('CMG-01 LOCK', 22, 46, w - 44);
        ctx2d.fillStyle = '#DCE8F5';
        ctx2d.font = 'bold 20px monospace';
        ctx2d.fillText('RPM 6400  NOM', 22, 82, w - 44);
        ctx2d.strokeStyle = '#FF9E2C';
        ctx2d.lineWidth = 5;
        ctx2d.beginPath();
        ctx2d.moveTo(22, 110);
        ctx2d.lineTo(70, 96);
        ctx2d.lineTo(120, 114);
        ctx2d.lineTo(180, 92);
        ctx2d.lineTo(234, 104);
        ctx2d.stroke();
    }, {
        width: 256, height: 128, transparent: false,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28, nightEmissive: glowHex, nightEmissiveIntensity: 1.30, nightUseAccent: true
    });
    mountSurfaceDecal('gyro_console_decal', consoleBox, matScreen, [0.34 * S, 0.105 * S], {
        face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    // Rear Radiator Heat-Sink Fins (Back-3/4 Polish)
    const finGeo = makeRoundedBox(0.58 * S, 0.024 * S, 0.068 * S, 0.006 * S, 1, 2.5);
    for (let f = 0; f < 4; f++) {
        const fin = makeMesh(`gyro_heatsink_fin_${f + 1}`, finGeo, matTrim);
        fin.position.set(0, L.baseH + 0.055 * S + f * 0.038 * S, -L.pedestalD * 0.5 - 0.024 * S);
        animGroup.add(fin);
    }
    finGeo.dispose();

    // Side Coolant/Data Manifold Flanges (port_a / port_b)
    const flangeGeo = makeLatheProfile([
        [0, 0], [0.115 * S, 0], [0.115 * S, 0.032 * S], [0.082 * S, 0.032 * S], [0.082 * S, 0.14 * S], [0.055 * S, 0.14 * S], [0, 0.14 * S]
    ], 14);
    for (const sgn of [-1, 1]) {
        const portMesh = markNamedPart(makeMesh(`gyro_pipe_flange_${sgn > 0 ? 'l' : 'r'}`, flangeGeo, matTrim));
        portMesh.rotation.z = -sgn * Math.PI * 0.5;
        portMesh.position.set(sgn * (L.pedestalW * 0.5 - 0.02 * S), L.portY, 0);
        animGroup.add(portMesh);
    }
    flangeGeo.dispose();

    // 2. Twin Structural Gimbal Yoke Pillars & Bearing Housings
    const yokeBaseY = L.baseH + L.pedestalH - 0.02 * S;
    const yokeH = L.centerY - yokeBaseY + 0.08 * S;
    const bearingGeo = makeLatheProfile([
        [0, -0.055 * S], [0.105 * S, -0.055 * S], [0.115 * S, -0.02 * S], [0.115 * S, 0.02 * S], [0.095 * S, 0.06 * S], [0.065 * S, 0.085 * S], [0, 0.085 * S]
    ], 16);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const pillar = markNamedPart(makeMesh(
            `gyro_yoke_pillar_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, yokeH, 0.18 * S, 0.022 * S, 2, 2.5, 0.88)),
            matHousing
        ));
        pillar.position.set(sgn * L.yokeX, yokeBaseY + yokeH * 0.5, 0);
        animGroup.add(pillar);

        const kneeBrace = makeStrutBetween(
            `gyro_yoke_gusset_${tag}`,
            [sgn * (L.pedestalW * 0.42), yokeBaseY + 0.02 * S, 0],
            [sgn * (L.yokeX - 0.02 * S), yokeBaseY + 0.26 * S, 0],
            [0.042 * S, 0.034 * S],
            matTrim,
            { embed: 0.02 * S, radialSeg: 8, parent: animGroup }
        );
        markNamedPart(kneeBrace);

        const bearing = markNamedPart(makeMesh(`gyro_bearing_cap_${tag}`, bearingGeo, matGimbal));
        bearing.rotation.z = -sgn * Math.PI * 0.5;
        bearing.position.set(sgn * (L.yokeX + 0.045 * S), L.centerY, 0);
        animGroup.add(bearing);
    }
    bearingGeo.dispose();

    // 3. Gimbal Ring Hierarchy & High-Inertia Reaction Flywheel
    let rotorHost = animGroup;
    let rotorLocalPos = [0, L.centerY, 0];

    if (hasOuterGimbal) {
        const outerPivot = markNamedPart(mountPivotAtLocal('ring_outer_pivot', animGroup, [0, L.centerY, 0], {
            role: 'gimbal_pitch', order: 'XYZ', axes: ['x'],
            limitsDeg: { x: [-45, 45] }
        }));
        const outerRingGeo = new THREE.TorusGeometry(L.rOuterGimbal, 0.036 * S, 12, 32);
        outerPivot.add(markNamedPart(makeMesh('gyro_outer_gimbal_ring', outerRingGeo, matGimbal)));
        outerRingGeo.dispose();

        const trunnionGeo = makeLatheProfile([[0, 0], [0.036 * S, 0], [0.036 * S, 0.12 * S], [0, 0.12 * S]], 10);
        for (const sgn of [-1, 1]) {
            const pin = makeMesh(`gyro_outer_trunnion_${sgn > 0 ? 'l' : 'r'}`, trunnionGeo, matTrim);
            pin.rotation.z = -sgn * Math.PI * 0.5;
            pin.position.set(sgn * (L.rOuterGimbal - 0.015 * S), 0, 0);
            outerPivot.add(pin);
        }
        trunnionGeo.dispose();

        const bossGeo = makeRoundedBox(0.08 * S, 0.055 * S, 0.085 * S, 0.012 * S, 1, 2.5);
        for (const sy of [-1, 1]) {
            const boss = makeMesh(`gyro_inner_bearing_boss_${sy > 0 ? 'top' : 'bot'}`, bossGeo, matTrim);
            boss.position.set(0, sy * (L.rOuterGimbal - 0.025 * S), 0);
            outerPivot.add(boss);
        }
        bossGeo.dispose();

        const innerPivot = markNamedPart(mountPivotAtLocal('ring_inner_pivot', outerPivot, [0, 0, 0], {
            role: 'gimbal_yaw', order: 'XYZ', axes: ['y'],
            limitsDeg: { y: [-360, 360] },
            idleMotion: { spinRpm: 6, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
        }));
        const innerRingGeo = new THREE.TorusGeometry(L.rInnerGimbal, 0.028 * S, 10, 28);
        innerPivot.add(markNamedPart(makeMesh('gyro_inner_gimbal_ring', innerRingGeo, matHousing)));
        innerRingGeo.dispose();

        const yPinGeo = makeLatheProfile([[0, 0], [0.026 * S, 0], [0.026 * S, 0.10 * S], [0, 0.10 * S]], 10);
        for (const sy of [-1, 1]) {
            const yPin = makeMesh(`gyro_inner_trunnion_${sy > 0 ? 'top' : 'bot'}`, yPinGeo, matGimbal);
            yPin.position.set(0, sy > 0 ? (L.rInnerGimbal - 0.015 * S) : -(L.rInnerGimbal + 0.085 * S), 0);
            innerPivot.add(yPin);
        }
        yPinGeo.dispose();

        const innerBridge = makeMesh('gyro_inner_stator_bridge', makeRoundedBox(L.rInnerGimbal * 1.96, 0.056 * S, 0.048 * S, 0.010 * S, 1, 2.5), matTrim);
        innerBridge.position.set(0, 0, -0.075 * S);
        innerPivot.add(innerBridge);

        const statorCanGeo = makeLatheProfile([
            [0, -0.085 * S], [0.115 * S, -0.085 * S], [0.125 * S, -0.055 * S], [0.125 * S, 0.01 * S], [0, 0.01 * S]
        ], 16);
        statorCanGeo.rotateX(Math.PI * 0.5);
        innerPivot.add(makeMesh('gyro_stator_motor', statorCanGeo, matTrim));
        statorCanGeo.dispose();

        rotorHost = innerPivot;
        rotorLocalPos = [0, 0, 0];
    } else {
        const statorBridge = markNamedPart(makeMesh(
            'gyro_stator_bridge',
            bakeConvexEdgeHighlight(makeRoundedBox(L.yokeX * 2.04, 0.085 * S, 0.075 * S, 0.015 * S, 2, 2.5)),
            matTrim
        ));
        statorBridge.position.set(0, L.centerY, -0.085 * S);
        animGroup.add(statorBridge);

        const statorCanGeo = makeLatheProfile([
            [0, -0.11 * S], [0.13 * S, -0.11 * S], [0.14 * S, -0.065 * S], [0.14 * S, 0.01 * S], [0, 0.01 * S]
        ], 16);
        statorCanGeo.rotateX(Math.PI * 0.5);
        const statorMotor = markNamedPart(makeMesh('gyro_stator_motor', statorCanGeo, matHousing));
        statorMotor.position.set(0, L.centerY, 0);
        animGroup.add(statorMotor);
        statorCanGeo.dispose();
    }

    // High-Speed Reaction Flywheel (Centered strictly at [0, 0, 0], aoAxis: 'radial_z')
    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', rotorHost, rotorLocalPos, {
        role: 'flywheel_spin', order: 'XYZ', axes: ['z'],
        limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: 48, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));

    const rimProfile = [
        [L.rFlywheel * 0.78, -0.058 * S],
        [L.rFlywheel, -0.058 * S],
        [L.rFlywheel * 1.03, -0.036 * S],
        [L.rFlywheel * 1.03, 0.036 * S],
        [L.rFlywheel, 0.058 * S],
        [L.rFlywheel * 0.78, 0.058 * S],
        [L.rFlywheel * 0.75, 0.032 * S],
        [L.rFlywheel * 0.75, -0.032 * S],
        [L.rFlywheel * 0.78, -0.058 * S]
    ];
    const rimGeo = makeLatheProfile(rimProfile, 32);
    rimGeo.rotateX(Math.PI * 0.5);
    rotorPivot.add(markNamedPart(makeMesh('gyro_flywheel_rim', rimGeo, matFlywheel)));
    rimGeo.dispose();

    const hubGeo = makeLatheProfile([
        [0, -0.055 * S], [L.rHub, -0.055 * S], [L.rHub * 1.08, -0.025 * S],
        [L.rHub * 1.08, 0.048 * S], [L.rHub * 0.88, 0.072 * S], [0, 0.072 * S]
    ], 20);
    hubGeo.rotateX(Math.PI * 0.5);
    const hubMesh = markNamedPart(makeMesh('gyro_flywheel_hub', hubGeo, matRotorHub));
    rotorPivot.add(hubMesh);
    hubGeo.dispose();

    const encoderRingGeo = new THREE.TorusGeometry(L.rHub * 1.18, 0.011 * S, 8, 24);
    const encoderRing = makeMesh('gyro_encoder_ring', encoderRingGeo, matGlow, false);
    encoderRing.position.set(0, 0, 0.045 * S);
    rotorPivot.add(encoderRing);
    encoderRingGeo.dispose();

    const matHubDial = makeCanvasDecal('mat_gyro_hub_dial', (ctx2d, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        ctx2d.fillStyle = '#181E28';
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.48, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.41, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.fillStyle = '#E8B85A';
        ctx2d.beginPath();
        ctx2d.moveTo(cx, cy);
        ctx2d.arc(cx, cy, w * 0.34, 0, Math.PI * 0.5);
        ctx2d.closePath();
        ctx2d.fill();
        ctx2d.beginPath();
        ctx2d.moveTo(cx, cy);
        ctx2d.arc(cx, cy, w * 0.34, Math.PI, Math.PI * 1.5);
        ctx2d.closePath();
        ctx2d.fill();
    }, {
        width: 256, height: 256, clipCircle: true,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22, nightEmissive: glowHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
    });
    const dialDiam = L.rHub * 0.88 * 2 * 0.88;
    mountSurfaceDecal('gyro_hub_decal', hubMesh, matHubDial, [dialDiam, dialDiam], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: rotorPivot
    });

    const spokeLen = L.rFlywheel * 0.82 - L.rHub * 0.72;
    const spokeGeo = makeRoundedBox(spokeLen, 0.036 * S, 0.034 * S, 0.008 * S, 1, 2.5);
    const weightGeo = makeRoundedBox(0.056 * S, 0.044 * S, 0.072 * S, 0.010 * S, 1, 2.5);
    for (let i = 0; i < L.spokeCount; i++) {
        const ang = (i / L.spokeCount) * Math.PI * 2;
        const rMid = L.rHub * 0.72 + spokeLen * 0.5;
        const sp = makeMesh(`gyro_spoke_${i + 1}`, spokeGeo, matRotorSpoke);
        sp.position.set(Math.cos(ang) * rMid, Math.sin(ang) * rMid, 0);
        sp.rotation.z = ang;
        rotorPivot.add(sp);

        const rW = L.rFlywheel * 0.86;
        const wt = makeMesh(`gyro_weight_${i + 1}`, weightGeo, matRotorSpoke);
        wt.position.set(Math.cos(ang) * rW, Math.sin(ang) * rW, 0);
        wt.rotation.z = ang;
        rotorPivot.add(wt);
    }
    spokeGeo.dispose();
    weightGeo.dispose();

    // Top Status Beacon on Left Yoke Pillar (Asymmetric Crown Accent)
    const beaconBase = makeMesh(
        'gyro_beacon_base',
        makeLatheProfile([[0, 0], [0.048 * S, 0], [0.048 * S, 0.028 * S], [0.034 * S, 0.045 * S], [0, 0.045 * S]], 10),
        matTrim
    );
    beaconBase.position.set(L.yokeX, yokeBaseY + yokeH - 0.008 * S, 0);
    const beaconDome = makeMesh('gyro_status_beacon', new THREE.SphereGeometry(0.036 * S, 10, 8), matGlow, false);
    beaconDome.position.set(L.yokeX, yokeBaseY + yokeH + 0.042 * S, 0);
    animGroup.add(beaconBase, beaconDome);

    // 4. Optional Asymmetric Star-Tracker Telemetry Pod (Outside 360-deg Gimbal Sweep)
    if (hasTelemetryPod) {
        const podStand = markNamedPart(makeMesh(
            'gyro_pod_stand',
            makeRoundedBox(0.20 * S, 0.28 * S, 0.20 * S, 0.022 * S, 2, 2.5),
            matBase
        ));
        podStand.position.set(L.podX, 0.14 * S, L.podZ);
        animGroup.add(podStand);

        const podBody = markNamedPart(makeMesh(
            'gyro_telemetry_pod',
            bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.24 * S, 0.26 * S, 0.028 * S, 2, 2.5)),
            matHousing
        ));
        podBody.position.set(L.podX, 0.38 * S, L.podZ);
        animGroup.add(podBody);

        const baffleGeo = makeLatheProfile([
            [0, 0], [0.072 * S, 0], [0.088 * S, 0.12 * S], [0.068 * S, 0.12 * S], [0.056 * S, 0.02 * S], [0, 0.02 * S]
        ], 14);
        const baffle = markNamedPart(makeMesh('gyro_star_tracker_hood', baffleGeo, matGimbal));
        baffle.position.set(L.podX, 0.49 * S, L.podZ + 0.03 * S);
        baffle.rotation.x = 0.26;
        animGroup.add(baffle);
        baffleGeo.dispose();

        const lens = makeMesh('gyro_star_tracker_lens', new THREE.SphereGeometry(0.056 * S, 12, 8), matGlass);
        lens.scale.set(1, 0.42, 1);
        lens.position.set(L.podX, 0.515 * S, L.podZ + 0.038 * S);
        lens.rotation.x = 0.26;
        animGroup.add(lens);

        const cablePts = [
            [L.podX + 0.09 * S, 0.34 * S, L.podZ - 0.04 * S],
            [L.podX + 0.21 * S, 0.25 * S, L.podZ - 0.12 * S],
            [-L.pedestalW * 0.44, L.baseH + 0.09 * S, 0.06 * S]
        ];
        const cable = makeMesh('gyro_umbilical_cable', makeTaperedTube(cablePts, [0.022 * S, 0.020 * S, 0.022 * S], 14, 8), matTrim);
        animGroup.add(cable);
    }

    // 5. Sockets & Analytical Colliders
    addSocket('port_a', animGroup, [-(L.pedestalW * 0.5 + 0.12 * S), L.portY, 0], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [L.pedestalW * 0.5 + 0.12 * S, L.portY, 0], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });

    addAutoCollider([basePlinth, pedestal], { name: 'col_gyro_base', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider(animGroup, { name: 'col_gyro_assembly', type: 'box', parentNode: animGroup, layer: 'mechanism' });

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