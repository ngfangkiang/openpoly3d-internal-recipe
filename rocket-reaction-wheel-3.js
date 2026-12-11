// Asset: rocket_reaction_wheel | Pack: space_pack | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16C_precision_machinery | Rig: rotary_mechanism | Pivot: bottom-center

export const meta = {
    id: 'rocket_reaction_wheel',
    name: 'Rocket Reaction Wheel',
    pack: 'space_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.95, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'pipe_ports', 'status_beacon'],
    sceneTags: ['rocket', 'reaction_wheel', 'gyroscope', 'spacecraft', 'aerospace', 'attitude_control', 'machinery'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'orbital_titanium', options: ['orbital_titanium', 'kapton_gold', 'deep_space_carbon'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        spokeCount: { type: 'number', group: 'proportion', default: 6, min: 4, max: 8, step: 2 },
        hasProtectiveDome: { type: 'boolean', group: 'structure', default: true },
        hasTelemetryBay: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Orbital Titanium Flight Unit', values: { colorway: 'orbital_titanium', accentColor: '', spokeCount: 6, hasProtectiveDome: true, hasTelemetryBay: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact 4-Spoke Core', values: { colorway: 'deep_space_carbon', accentColor: '', spokeCount: 4, hasProtectiveDome: false, hasTelemetryBay: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Heavy 8-Spoke Kapton Assembly', values: { colorway: 'kapton_gold', accentColor: '', spokeCount: 8, hasProtectiveDome: true, hasTelemetryBay: true, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Night Telemetry Active', values: { colorway: 'orbital_titanium', accentColor: '#00E5FF', spokeCount: 8, hasProtectiveDome: true, hasTelemetryBay: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Open-Frame Gold Flywheel', values: { colorway: 'kapton_gold', accentColor: '#FF9E2C', spokeCount: 4, hasProtectiveDome: false, hasTelemetryBay: true, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['rocket_rcs_thruster_pod', 'spacecraft_star_tracker', 'orbital_solar_array_drive', 'cryogenic_propellant_manifold'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeStrutBetween,
        makeRoundedBox, makeLatheProfile, makeRecessedPanel, makeTaperedTube,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['orbital_titanium', 'kapton_gold', 'deep_space_carbon'], 'orbital_titanium');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const spokeCount = clampInt(options.spokeCount, 4, 8, 6);
    const hasProtectiveDome = options.hasProtectiveDome !== undefined ? Boolean(options.hasProtectiveDome) : true;
    const hasTelemetryBay = options.hasTelemetryBay !== undefined ? Boolean(options.hasTelemetryBay) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, spokeCount, hasProtectiveDome, hasTelemetryBay, nightMode, scale: S });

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
        orbital_titanium: { housing: '#DCE4EC', frame: '#3A414A', wheel: '#B8C4D0', trim: '#D4A24C', base: '#262B33', glass: '#8FD3F4', glow: '#00E5FF' },
        kapton_gold: { housing: '#C99B3B', frame: '#323842', wheel: '#DCE4EC', trim: '#E5B95C', base: '#242830', glass: '#A7E4FF', glow: '#FF9E2C' },
        deep_space_carbon: { housing: '#3B424D', frame: '#232830', wheel: '#C4CFD9', trim: '#D4A24C', base: '#1B1F26', glass: '#7CC6F2', glow: '#FF3B6B' }
    };
    const pal = PALETTES[colorway] || PALETTES.orbital_titanium;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        padH: 0.045 * S,
        baseW: 1.06 * S,
        baseH: 0.12 * S,
        baseD: 1.06 * S,
        rStator: 0.34 * S,
        statorH: 0.24 * S,
        rotorY: 0.45 * S,
        rWheel: 0.44 * S,
        rWheelIn: 0.33 * S,
        wheelH: 0.13 * S,
        rHub: 0.13 * S,
        hubH: 0.17 * S,
        rGuard: 0.515 * S,
        domeBaseY: 0.50 * S,
        domeH: 0.24 * S,
        rDome: 0.495 * S,
        bayX: 0.67 * S,
        bayY: 0.38 * S,
        bayW: 0.28 * S,
        bayH: 0.40 * S,
        bayD: 0.34 * S,
        rGauge: 0.085 * S,
        rFlange: 0.095 * S
    });

    const matBase = makeMat('mat_rw_base', 'stone_mineral', {
        color: pal.base, roughness: 0.88, metalness: 0.04, microKind: 'rubber', weathering: roleProfile.weatheringPreset
    });
    const matHousing = makeMat('mat_rw_housing', 'primary_surface', {
        color: pal.housing, roughness: 0.42, metalness: 0.44, hdrMetalness: 0.78, microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
    });
    const matFrame = makeMat('mat_rw_frame', 'secondary_trim', {
        color: pal.frame, roughness: 0.56, metalness: 0.34, hdrMetalness: 0.65, microKind: 'metal'
    });
    const matWheel = makeMat('mat_rw_wheel', 'metal_hardware', {
        color: pal.wheel, roughness: 0.20, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_y'
    });
    const matWheelTrim = makeMat('mat_rw_wheel_trim', 'metal_hardware', {
        color: pal.trim, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, aoAxis: 'radial_y'
    });
    const matTrim = makeMat('mat_rw_trim', 'metal_hardware', {
        color: pal.trim, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88
    });
    const matGlass = makeMat('mat_rw_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.30, depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_rw_beacon', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.orbital_titanium;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_rw_base) matByName.mat_rw_base.color.set(p.base);
        if (matByName.mat_rw_housing) matByName.mat_rw_housing.color.set(p.housing);
        if (matByName.mat_rw_frame) matByName.mat_rw_frame.color.set(p.frame);
        if (matByName.mat_rw_wheel) matByName.mat_rw_wheel.color.set(p.wheel);
        if (matByName.mat_rw_wheel_trim) matByName.mat_rw_wheel_trim.color.set(p.trim);
        if (matByName.mat_rw_trim) matByName.mat_rw_trim.color.set(p.trim);
        if (matByName.mat_rw_glass) matByName.mat_rw_glass.color.set(p.glass);
        if (matByName.mat_rw_beacon) {
            matByName.mat_rw_beacon.color.set(g);
            setDayEmissive(matByName.mat_rw_beacon, g, 0.28);
            setNightEmissive(matByName.mat_rw_beacon, g, 1.55);
        }
    });

    // 1. Vibration-Isolation Pads & Base Plinth
    const padGeo = makeRoundedBox(0.22 * S, L.padH, 0.22 * S, 0.014 * S, 1, 2.4);
    const boltGeo = makeLatheProfile([[0, 0], [0.032 * S, 0], [0.032 * S, 0.022 * S], [0.022 * S, 0.032 * S], [0, 0.032 * S]], 6);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const pad = makeMesh(`rw_iso_pad_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, padGeo, matBase);
            pad.position.set(sx * 0.40 * S, L.padH * 0.5, sz * 0.40 * S);
            animGroup.add(pad);

            const bolt = makeMesh(`rw_base_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matTrim);
            bolt.position.set(sx * 0.42 * S, L.padH + L.baseH - 0.008 * S, sz * 0.42 * S);
            animGroup.add(bolt);
        }
    }
    padGeo.dispose();
    boltGeo.dispose();

    const plinthY = L.padH + L.baseH * 0.5 - 0.008 * S;
    const basePlinth = markNamedPart(makeMesh(
        'rw_mounting_plinth',
        bakeConvexEdgeHighlight(makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.036 * S, 2, 2.45)),
        matHousing
    ));
    basePlinth.position.set(0, plinthY, 0);
    animGroup.add(basePlinth);

    // 2. Electromagnetic Stator Pedestal & Containment Bowl
    const statorTopY = L.padH + L.baseH + L.statorH - 0.018 * S;
    const statorGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.rStator * 1.18, 0],
        [L.rStator * 1.18, 0.045 * S],
        [L.rStator * 1.02, 0.065 * S],
        [L.rStator * 0.96, 0.14 * S],
        [L.rStator * 1.12, 0.175 * S],
        [L.rStator * 1.12, L.statorH],
        [0, L.statorH]
    ], 24));
    const statorPedestal = markNamedPart(makeMesh('rw_stator_pedestal', statorGeo, matFrame));
    statorPedestal.position.set(0, L.padH + L.baseH - 0.020 * S, 0);
    animGroup.add(statorPedestal);
    statorGeo.dispose();

    const coilCollarGeo = makeLatheProfile([
        [L.rStator * 0.95, 0],
        [L.rStator * 1.04, 0],
        [L.rStator * 1.04, 0.065 * S],
        [L.rStator * 0.95, 0.065 * S],
        [L.rStator * 0.95, 0]
    ], 24);
    const coilCollar = makeMesh('rw_stator_coil_band', coilCollarGeo, matTrim);
    coilCollar.position.set(0, L.padH + L.baseH + 0.055 * S, 0);
    animGroup.add(coilCollar);
    coilCollarGeo.dispose();

    // Lower Containment Dish & 4 Structural Yoke Stanchions (strictly outside wheel sweep radius)
    const dishGeo = makeLatheProfile([
        [0, 0],
        [L.rGuard * 0.92, 0],
        [L.rGuard * 1.02, 0.055 * S],
        [L.rGuard * 1.02, 0.105 * S],
        [L.rGuard * 0.94, 0.105 * S],
        [L.rGuard * 0.88, 0.045 * S],
        [0, 0.045 * S]
    ], 28);
    const containmentDish = markNamedPart(makeMesh('rw_containment_dish', dishGeo, matHousing));
    containmentDish.position.set(0, statorTopY - 0.025 * S, 0);
    animGroup.add(containmentDish);
    dishGeo.dispose();

    const stanchionGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.36 * S, 0.095 * S, 0.014 * S, 2, 2.5));
    const guardTopY = L.domeBaseY + 0.015 * S;
    for (let i = 0; i < 4; i++) {
        const ang = (i * Math.PI * 0.5) + Math.PI * 0.25;
        const st = makeMesh(`rw_yoke_stanchion_${i + 1}`, stanchionGeo, matFrame);
        st.position.set(Math.cos(ang) * L.rGuard, L.padH + L.baseH + 0.175 * S, Math.sin(ang) * L.rGuard);
        st.rotation.y = -ang + Math.PI * 0.5;
        animGroup.add(st);
    }
    stanchionGeo.dispose();

    // Upper Guard / Flange Retainer Ring
    const upperRingGeo = makeLatheProfile([
        [L.rGuard * 0.94, 0],
        [L.rGuard * 1.06, 0],
        [L.rGuard * 1.06, 0.048 * S],
        [L.rGuard * 0.94, 0.048 * S],
        [L.rGuard * 0.94, 0]
    ], 28);
    const upperRing = markNamedPart(makeMesh('rw_upper_retainer_ring', upperRingGeo, matHousing));
    upperRing.position.set(0, guardTopY - 0.022 * S, 0);
    animGroup.add(upperRing);
    upperRingGeo.dispose();

    // 3. Secondary Counter-Rotating Magnetic Bearing Vernier Ring
    const vernierPivot = markNamedPart(mountPivotAtLocal('ring_inner_pivot', animGroup, [0, L.rotorY - 0.090 * S, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: -14, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const vernierGeo = makeLatheProfile([
        [L.rHub * 1.15, -0.016 * S],
        [L.rHub * 1.58, -0.016 * S],
        [L.rHub * 1.58, 0.016 * S],
        [L.rHub * 1.15, 0.016 * S],
        [L.rHub * 1.15, -0.016 * S]
    ], 24);
    vernierPivot.add(makeMesh('rw_mag_bearing_ring', vernierGeo, matWheelTrim));
    vernierGeo.dispose();

    // 4. Primary High-Inertia Spinning Flywheel (Concentric at [0, 0, 0], radial_y AO)
    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, L.rotorY, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 42, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));

    const rimHalfH = L.wheelH * 0.5;
    const rimGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rWheelIn, -rimHalfH * 0.85],
        [L.rWheel * 0.94, -rimHalfH],
        [L.rWheel, -rimHalfH * 0.72],
        [L.rWheel, rimHalfH * 0.72],
        [L.rWheel * 0.94, rimHalfH],
        [L.rWheelIn, rimHalfH * 0.85],
        [L.rWheelIn * 0.97, 0],
        [L.rWheelIn, -rimHalfH * 0.85]
    ], 32));
    rotorPivot.add(markNamedPart(makeMesh('rw_flywheel_rim', rimGeo, matWheel)));
    rimGeo.dispose();

    const hubGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -L.hubH * 0.55],
        [L.rHub * 1.06, -L.hubH * 0.55],
        [L.rHub * 1.06, -L.hubH * 0.25],
        [L.rHub * 0.96, L.hubH * 0.35],
        [L.rHub * 0.84, L.hubH * 0.50],
        [0, L.hubH * 0.50]
    ], 20));
    const rotorHub = markNamedPart(makeMesh('rw_flywheel_hub', hubGeo, matWheel));
    rotorPivot.add(rotorHub);
    hubGeo.dispose();

    const matEncoder = makeCanvasDecal('mat_rw_encoder', (ctx2d, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        ctx2d.fillStyle = '#141922';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 8;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.40, 0, Math.PI * 2);
        ctx2d.stroke();
        for (let t = 0; t < 16; t++) {
            const a0 = (t / 16) * Math.PI * 2;
            const a1 = ((t + 0.5) / 16) * Math.PI * 2;
            ctx2d.fillStyle = t % 2 === 0 ? '#E6EDF5' : glowHex;
            ctx2d.beginPath();
            ctx2d.arc(cx, cy, w * 0.34, a0, a1);
            ctx2d.arc(cx, cy, w * 0.22, a1, a0, true);
            ctx2d.closePath();
            ctx2d.fill();
        }
        ctx2d.fillStyle = '#DCE4EC';
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.11, 0, Math.PI * 2);
        ctx2d.fill();
    }, {
        width: 256, height: 256, clipCircle: true,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
    });
    mountSurfaceDecal('rw_optical_encoder_disc', rotorHub, matEncoder, [L.rHub * 1.48, L.rHub * 1.48], {
        face: '+y', shape: 'circle', surfaceOffset: 0.004 * S, parent: rotorPivot
    });

    const spokeLen = (L.rWheelIn - L.rHub * 0.85) + 0.04 * S;
    const spokeMidR = (L.rWheelIn + L.rHub * 0.85) * 0.5;
    const spokeGeo = bakeConvexEdgeHighlight(makeRoundedBox(spokeLen, 0.044 * S, 0.056 * S, 0.010 * S, 1, 2.5));
    const weightGeo = makeRoundedBox(0.052 * S, 0.048 * S, 0.088 * S, 0.010 * S, 1, 2.5);
    for (let i = 0; i < spokeCount; i++) {
        const ang = (i / spokeCount) * Math.PI * 2;
        const spoke = makeMesh(`rw_flywheel_spoke_${i + 1}`, spokeGeo, matWheel);
        spoke.position.set(Math.cos(ang) * spokeMidR, 0, Math.sin(ang) * spokeMidR);
        spoke.rotation.y = -ang;
        rotorPivot.add(spoke);

        const weight = makeMesh(`rw_balance_weight_${i + 1}`, weightGeo, matWheelTrim);
        weight.position.set(Math.cos(ang) * (L.rWheel * 0.96), rimHalfH * 0.82, Math.sin(ang) * (L.rWheel * 0.96));
        weight.rotation.y = -ang;
        rotorPivot.add(weight);
    }
    spokeGeo.dispose();
    weightGeo.dispose();

    // 5. Optional Pressurized Vacuum Dome & Optical Sensor Bridge
    if (hasProtectiveDome) {
        const domePts = [];
        const steps = 10;
        for (let i = 0; i <= steps; i++) {
            const t = i / steps;
            const phi = t * Math.PI * 0.5;
            const r = Math.sin(phi) * L.rDome;
            const y = Math.cos(phi) * L.domeH;
            domePts.push([r, y]);
        }
        const domeGeo = makeLatheProfile(domePts, 28);
        const domeMesh = markNamedPart(makeMesh('rw_vacuum_dome', domeGeo, matGlass, false));
        domeMesh.position.set(0, L.domeBaseY + 0.006 * S, 0);
        animGroup.add(domeMesh);
        domeGeo.dispose();

        const bridgeArchPts = [
            [-L.rGuard * 0.98, guardTopY + 0.01 * S, 0],
            [-L.rGuard * 0.72, L.domeBaseY + L.domeH * 0.78, 0],
            [0, L.domeBaseY + L.domeH + 0.042 * S, 0],
            [L.rGuard * 0.72, L.domeBaseY + L.domeH * 0.78, 0],
            [L.rGuard * 0.98, guardTopY + 0.01 * S, 0]
        ];
        const archGeo = makeTaperedTube(bridgeArchPts, 0.026 * S, 18, 10, { profile: 'rect', aspect: 0.75 });
        animGroup.add(markNamedPart(makeMesh('rw_sensor_bridge_arch', archGeo, matFrame)));
        archGeo.dispose();

        const sensorPod = makeMesh(
            'rw_optical_sensor_pod',
            bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.068 * S, 0.14 * S, 0.016 * S, 2, 2.4)),
            matHousing
        );
        sensorPod.position.set(0, L.domeBaseY + L.domeH + 0.046 * S, 0);
        animGroup.add(sensorPod);

        const topBeaconGeo = makeLatheProfile([[0, 0], [0.036 * S, 0], [0.032 * S, 0.024 * S], [0.016 * S, 0.036 * S], [0, 0.038 * S]], 12);
        const topBeacon = makeMesh('rw_apex_status_led', topBeaconGeo, matGlow, false);
        topBeacon.position.set(0, L.domeBaseY + L.domeH + 0.076 * S, 0);
        animGroup.add(topBeacon);
        topBeaconGeo.dispose();
    } else {
        const bumperGeo = makeRoundedBox(0.11 * S, 0.046 * S, 0.072 * S, 0.014 * S, 1, 2.5);
        for (let i = 0; i < 4; i++) {
            const ang = (i * Math.PI * 0.5) + Math.PI * 0.25;
            const bumper = makeMesh(`rw_open_guard_bumper_${i + 1}`, bumperGeo, matTrim);
            bumper.position.set(Math.cos(ang) * (L.rGuard * 1.01), guardTopY + 0.028 * S, Math.sin(ang) * (L.rGuard * 1.01));
            bumper.rotation.y = -ang + Math.PI * 0.5;
            animGroup.add(bumper);
        }
        bumperGeo.dispose();
    }

    // 6. Hero Asymmetry: Side-Mounted Avionics & Reaction-Torque Telemetry Bay (+X)
    let telemetryBayMesh = null;
    if (hasTelemetryBay) {
        telemetryBayMesh = markNamedPart(makeMesh(
            'rw_telemetry_bay',
            bakeConvexEdgeHighlight(makeRecessedPanel(L.bayW, L.bayH, L.bayD, 0.030 * S, 0.024 * S, 0.012 * S, { upAxis: '+z' })),
            matHousing
        ));
        telemetryBayMesh.position.set(L.bayX, L.bayY, 0);
        animGroup.add(telemetryBayMesh);

        // Structural bracket & curved umbilical conduit linking bay into plinth/stator
        makeStrutBetween('rw_bay_mount_strut_1', [L.bayX - L.bayW * 0.42, L.bayY - 0.10 * S, 0.08 * S], [L.rStator * 0.90, L.padH + L.baseH + 0.08 * S, 0.08 * S], 0.026 * S, matFrame, { embed: 0.025 * S, parent: animGroup });
        makeStrutBetween('rw_bay_mount_strut_2', [L.bayX - L.bayW * 0.42, L.bayY - 0.10 * S, -0.08 * S], [L.rStator * 0.90, L.padH + L.baseH + 0.08 * S, -0.08 * S], 0.026 * S, matFrame, { embed: 0.025 * S, parent: animGroup });

        const cableGeo = makeTaperedTube([
            [L.bayX - L.bayW * 0.35, L.bayY - L.bayH * 0.38, 0],
            [L.bayX - L.bayW * 0.58, L.padH + L.baseH + 0.05 * S, 0.06 * S],
            [L.rStator * 0.94, L.padH + L.baseH + 0.06 * S, 0.04 * S]
        ], 0.020 * S, 12, 8);
        animGroup.add(makeMesh('rw_umbilical_conduit', cableGeo, matTrim));
        cableGeo.dispose();

        // Telemetry Display Decal (+Z recessed screen)
        const matTelemetry = makeCanvasDecal('mat_rw_telemetry_ui', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#0D131C';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = '#2B3A4E';
            ctx2d.lineWidth = 6;
            ctx2d.strokeRect(10, 10, w - 20, h - 20);

            ctx2d.fillStyle = glowHex;
            ctx2d.font = 'bold 34px monospace';
            ctx2d.fillText('RWA-03 GYRO', 28, 56, w - 56);

            ctx2d.fillStyle = '#DCE4EC';
            ctx2d.font = 'bold 26px monospace';
            ctx2d.fillText('RPM: 4200', 28, 104, w - 56);
            ctx2d.fillText('TRQ: +1.8 Nm', 28, 142, w - 56);

            const bars = [0.76, 0.52, 0.88];
            const labels = ['X', 'Y', 'Z'];
            for (let b = 0; b < 3; b++) {
                const by = 182 + b * 54;
                ctx2d.fillStyle = '#8AA0B8';
                ctx2d.font = 'bold 24px monospace';
                ctx2d.fillText(labels[b], 28, by + 24, 30);
                ctx2d.fillStyle = '#1B2534';
                ctx2d.fillRect(68, by, w - 98, 28);
                ctx2d.fillStyle = b === 1 ? '#FF9E2C' : glowHex;
                ctx2d.fillRect(68, by, (w - 98) * bars[b], 28);
            }
        }, {
            width: 384, height: 384, transparent: false,
            dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
            nightEmissive: glowHex, nightEmissiveIntensity: 1.30, nightUseAccent: true
        });
        mountSurfaceDecal('rw_telemetry_screen', telemetryBayMesh, matTelemetry, [L.bayW * 0.72, L.bayH * 0.64], {
            face: '+z', insideRecess: true, recessDepth: 0.024 * S, surfaceOffset: 0.004 * S, parent: animGroup
        });

        // Bay Top Status Beacon & Rear Radiator Fins (Back-3/4 Polish)
        const bayLedGeo = makeLatheProfile([[0, 0], [0.038 * S, 0], [0.032 * S, 0.032 * S], [0, 0.038 * S]], 12);
        const bayLed = makeMesh('rw_bay_status_led', bayLedGeo, matGlow, false);
        bayLed.position.set(L.bayX + 0.04 * S, L.bayY + L.bayH * 0.5 - 0.006 * S, 0.05 * S);
        animGroup.add(bayLed);
        bayLedGeo.dispose();

        const finGeo = makeRoundedBox(L.bayW * 0.78, 0.020 * S, 0.044 * S, 0.006 * S, 1, 2.5);
        for (let f = 0; f < 4; f++) {
            const fin = makeMesh(`rw_bay_radiator_fin_${f + 1}`, finGeo, matFrame);
            fin.position.set(L.bayX, L.bayY - 0.11 * S + f * 0.072 * S, -L.bayD * 0.5 - 0.016 * S);
            animGroup.add(fin);
        }
        finGeo.dispose();
    }

    // 7. Rear Vacuum Manifold, Circular Pressure Gauge & Flanged Coolant/Umbilical Ports (-X & -Z)
    const manifoldBox = markNamedPart(makeMesh(
        'rw_rear_manifold',
        bakeConvexEdgeHighlight(makeRoundedBox(0.36 * S, 0.22 * S, 0.16 * S, 0.022 * S, 2, 2.5)),
        matFrame
    ));
    manifoldBox.position.set(0, L.padH + L.baseH + 0.11 * S, -L.rStator * 1.06);
    animGroup.add(manifoldBox);

    const gaugeBezelGeo = makeLatheProfile([
        [0, 0],
        [L.rGauge * 1.08, 0],
        [L.rGauge * 1.08, 0.036 * S],
        [L.rGauge * 0.94, 0.044 * S],
        [0, 0.044 * S]
    ], 18);
    const gaugeBezel = makeMesh('rw_vacuum_gauge_bezel', gaugeBezelGeo, matTrim);
    gaugeBezel.rotation.x = -Math.PI * 0.5;
    gaugeBezel.position.set(-0.08 * S, L.padH + L.baseH + 0.13 * S, -L.rStator * 1.06 - 0.072 * S);
    animGroup.add(gaugeBezel);
    gaugeBezelGeo.dispose();

    const matVacGauge = makeCanvasDecal('mat_rw_vac_gauge', (ctx2d, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        ctx2d.fillStyle = '#151A22';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.42, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 12;
        ctx2d.beginPath();
        ctx2d.moveTo(cx, cy);
        ctx2d.lineTo(cx + w * 0.26, cy - h * 0.20);
        ctx2d.stroke();
        ctx2d.fillStyle = '#DCE4EC';
        ctx2d.font = 'bold 28px monospace';
        ctx2d.fillText('VAC', cx - 28, cy + h * 0.28, 72);
    }, {
        width: 256, height: 256, clipCircle: true,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
    });
    mountSurfaceDecal('rw_vacuum_gauge_dial', gaugeBezel, matVacGauge, [L.rGauge * 1.62, L.rGauge * 1.62], {
        face: '-z', shape: 'circle', surfaceOffset: 0.004 * S, parent: animGroup
    });

    const flangeGeo = makeLatheProfile([
        [0, 0],
        [L.rFlange * 1.12, 0],
        [L.rFlange * 1.12, 0.032 * S],
        [L.rFlange * 0.78, 0.032 * S],
        [L.rFlange * 0.78, 0.12 * S],
        [L.rFlange * 0.96, 0.12 * S],
        [L.rFlange * 0.96, 0.15 * S],
        [0, 0.15 * S]
    ], 16);
    const portAFlange = markNamedPart(makeMesh('rw_port_flange_a', flangeGeo, matTrim));
    portAFlange.rotation.z = Math.PI * 0.5;
    portAFlange.position.set(-L.rStator * 1.06, L.padH + L.baseH + 0.12 * S, 0);
    animGroup.add(portAFlange);

    const portBFlange = markNamedPart(makeMesh('rw_port_flange_b', flangeGeo, matTrim));
    portBFlange.rotation.x = -Math.PI * 0.5;
    portBFlange.position.set(0.09 * S, L.padH + L.baseH + 0.11 * S, -L.rStator * 1.06 - 0.06 * S);
    animGroup.add(portBFlange);
    flangeGeo.dispose();

    // 8. Standard Sockets & Analytical Colliders
    addSocket('port_a', animGroup, [-L.rStator * 1.06 - 0.15 * S, L.padH + L.baseH + 0.12 * S, 0], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [0.09 * S, L.padH + L.baseH + 0.11 * S, -L.rStator * 1.06 - 0.21 * S], [0, Math.PI, 0], { accepts: ['pipe_port'] });
    addSocket('vfx_status', animGroup, [0, hasProtectiveDome ? (L.domeBaseY + L.domeH + 0.115 * S) : (guardTopY + 0.06 * S), 0], [0, 0, 0], { accepts: ['vfx_status'] });

    addAutoCollider([basePlinth, statorPedestal, containmentDish, upperRing], {
        name: 'col_reaction_wheel_body', type: 'box', parentNode: animGroup, layer: 'mechanism'
    });
    if (telemetryBayMesh) {
        addAutoCollider(telemetryBayMesh, {
            name: 'col_telemetry_bay', type: 'box', parentNode: animGroup, layer: 'mechanism'
        });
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