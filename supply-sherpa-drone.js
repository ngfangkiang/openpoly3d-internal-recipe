// Asset: supply_sherpa_drone | Pack: factory_pack | OpenPoly3D V1.0 Recipe
// Archetype: hero_vehicle_mech (16C_precision_machinery) | Rig: rotary_mechanism
// Heavy-lift quad-rotor logistics drone with underslung supply pod, LiDAR turret, and optical gimbal.

export const meta = {
    id: 'supply_sherpa_drone',
    name: 'Supply Sherpa Drone',
    pack: 'factory_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.15, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'cargo_carrier', 'pipe_ports'],
    sceneTags: ['drone', 'sherpa', 'supply', 'cargo', 'factory', 'logistics', 'machinery', 'industrial'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'sherpa_amber', options: ['sherpa_amber', 'rescue_red', 'arctic_slate'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bladeCount: { type: 'number', group: 'proportion', default: 3, min: 2, max: 5, step: 1 },
        hasCargoPod: { type: 'boolean', group: 'structure', default: true },
        hasRotorGuards: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Sherpa Amber Cargo', values: { colorway: 'sherpa_amber', accentColor: '', bladeCount: 3, hasCargoPod: true, hasRotorGuards: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Stripped Scout Frame', values: { colorway: 'arctic_slate', accentColor: '', bladeCount: 2, hasCargoPod: false, hasRotorGuards: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Heavy 5-Blade Rescue', values: { colorway: 'rescue_red', accentColor: '', bladeCount: 5, hasCargoPod: true, hasRotorGuards: true, nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Night Ops Beacon', values: { colorway: 'sherpa_amber', accentColor: '#00E5FF', bladeCount: 4, hasCargoPod: true, hasRotorGuards: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Shrouded Empty Patrol', values: { colorway: 'arctic_slate', accentColor: '#FF9E2C', bladeCount: 3, hasCargoPod: false, hasRotorGuards: true, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['automated_charging_pad', 'modular_supply_crate', 'factory_gantry_crane', 'telemetry_relay_beacon'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, lodSeg, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeGroup, makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeBeveledExtrude,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['sherpa_amber', 'rescue_red', 'arctic_slate'], 'sherpa_amber');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bladeCount = clampInt(options.bladeCount, 2, 5, 3);
    const hasCargoPod = options.hasCargoPod !== undefined ? Boolean(options.hasCargoPod) : true;
    const hasRotorGuards = options.hasRotorGuards !== undefined ? Boolean(options.hasRotorGuards) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, bladeCount, hasCargoPod, hasRotorGuards, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        sherpa_amber: { shell: '#E29A2E', crate: '#5A6674', frame: '#363D47', hardware: '#D4A24C', rubber: '#252930', glow: '#00E5FF' },
        rescue_red: { shell: '#C93B4B', crate: '#ECEFF4', frame: '#323842', hardware: '#C4CDD8', rubber: '#23272E', glow: '#FF9E2C' },
        arctic_slate: { shell: '#7B8EA2', crate: '#3E4B5B', frame: '#2E343D', hardware: '#D4A24C', rubber: '#22262C', glow: '#3FB950' }
    };
    const pal = PALETTES[colorway] || PALETTES.sherpa_amber;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        bodyY: 0.56 * S,
        bodyW: 0.66 * S,
        bodyH: 0.26 * S,
        bodyD: 0.82 * S,
        cowlW: 0.48 * S,
        cowlH: 0.10 * S,
        cowlD: 0.56 * S,
        skidX: 0.40 * S,
        skidLen: 0.96 * S,
        rSkid: 0.030 * S,
        armX: 0.66 * S,
        armZ: 0.56 * S,
        rotorY: 0.12 * S,
        rBlade: 0.28 * S,
        rShroud: 0.325 * S,
        rHub: 0.048 * S,
        rLidar: 0.095 * S,
        crateW: 0.46 * S,
        crateH: 0.28 * S,
        crateD: 0.52 * S,
        crateLocalY: -0.30 * S
    });

    const matShell = makeMat('mat_drone_shell', 'primary_surface', {
        color: pal.shell, roughness: 0.42, metalness: 0.14, hdrMetalness: 0.28,
        microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
    });
    const matCrate = makeMat('mat_drone_crate', 'secondary_trim', {
        color: pal.crate, roughness: 0.54, metalness: 0.08, hdrMetalness: 0.18,
        microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
    });
    const matFrame = makeMat('mat_drone_frame', 'metal_hardware', {
        color: pal.frame, roughness: 0.36, metalness: 0.52, hdrMetalness: 0.84, microKind: 'metal'
    });
    const matRotor = makeMat('mat_drone_rotor', 'metal_hardware', {
        color: '#2B313B', roughness: 0.22, metalness: 0.56, hdrMetalness: 0.90, aoAxis: 'radial_y'
    });
    const matLidarSpin = makeMat('mat_drone_lidar_spin', 'metal_hardware', {
        color: pal.frame, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.86, aoAxis: 'radial_y'
    });
    const matHardware = makeMat('mat_drone_hardware', 'metal_hardware', {
        color: pal.hardware, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
    });
    const matRubber = makeMat('mat_drone_rubber', 'secondary_trim', {
        color: pal.rubber, roughness: 0.88, metalness: 0.02, microKind: 'rubber'
    });
    const matGlass = makeMat('mat_drone_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.18, transparent: true, opacity: 0.72, depthWrite: false
    });
    const matGlow = makeMat('mat_drone_beacon', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });
    const matTailLight = makeMat('mat_drone_taillight', 'emissive_core', {
        color: '#FF5A36', roughness: 0.14, metalness: 0.08,
        emissive: '#FF5A36', emissiveIntensity: nightMode ? 1.45 : 0.28,
        dayEmissive: '#FF5A36', dayEmissiveIntensity: 0.28,
        nightEmissive: '#FF5A36', nightEmissiveIntensity: 1.45
    });

    const matTopDecal = makeCanvasDecal('mat_drone_top_badge', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#242A32';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#E29A2E';
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(14, 14, w - 28, h - 28);
        ctx2d.fillStyle = '#E29A2E';
        for (let i = 0; i < 6; i++) {
            ctx2d.fillRect(28 + i * 36, 26, 20, 18);
            ctx2d.fillRect(28 + i * 36, h - 44, 20, 18);
        }
        ctx2d.fillStyle = '#EEF5FB';
        ctx2d.font = 'bold 42px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('SHERPA-04', w * 0.5, h * 0.44, w * 0.78);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 26px monospace';
        ctx2d.fillText('HEAVY LIFT', w * 0.5, h * 0.64, w * 0.74);
    }, { width: 256, height: 256, roughness: 0.46, metalness: 0.08 });

    const matCrateDecal = makeCanvasDecal('mat_drone_crate_stencil', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1E242C';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = '#E29A2E';
        ctx2d.fillRect(0, 0, w, 34);
        ctx2d.fillStyle = '#1E242C';
        ctx2d.font = 'bold 22px monospace';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('CARGO MODULE // CLASS-A', w * 0.5, 18, w * 0.90);
        ctx2d.fillStyle = '#EEF5FB';
        ctx2d.font = 'bold 64px sans-serif';
        ctx2d.fillText('SUPPLY 04', w * 0.5, h * 0.54, w * 0.86);
        ctx2d.fillStyle = '#B8C4D0';
        for (let b = 0; b < 14; b++) {
            const bw = (b % 3 === 0) ? 14 : 6;
            ctx2d.fillRect(72 + b * 26, h * 0.76, bw, 38);
        }
    }, { width: 512, height: 256, roughness: 0.52, metalness: 0.05 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.sherpa_amber;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_drone_shell) matByName.mat_drone_shell.color.set(p.shell);
        if (matByName.mat_drone_crate) matByName.mat_drone_crate.color.set(p.crate);
        if (matByName.mat_drone_frame) matByName.mat_drone_frame.color.set(p.frame);
        if (matByName.mat_drone_lidar_spin) matByName.mat_drone_lidar_spin.color.set(p.frame);
        if (matByName.mat_drone_hardware) matByName.mat_drone_hardware.color.set(p.hardware);
        if (matByName.mat_drone_beacon) {
            matByName.mat_drone_beacon.color.set(g);
            setDayEmissive(matByName.mat_drone_beacon, g, 0.35);
            setNightEmissive(matByName.mat_drone_beacon, g, 1.65);
        }
    });

    // Primary Root: chassis_pivot
    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, L.bodyY, 0], {
        role: 'drone_chassis', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-18, 18], y: [-360, 360], z: [-18, 18] },
        idleMotion: { spinRpm: 0, spinAxis: 'y', bobAmpMeters: 0.035 * S, bobHz: 0.65 }
    }));

    // Main Armored Carapace & Dorsal Cowling
    const chassisBody = markNamedPart(makeMesh(
        'drone_chassis_body',
        bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW, L.bodyH, L.bodyD, 0.065 * S, 2, 2.4)),
        matShell
    ));
    chassisPivot.add(chassisBody);

    const dorsalCowling = markNamedPart(makeMesh(
        'drone_dorsal_cowling',
        bakeConvexEdgeHighlight(makeRoundedBox(L.cowlW, L.cowlH, L.cowlD, 0.032 * S, 2, 2.45)),
        matFrame
    ));
    dorsalCowling.position.set(0, L.bodyH * 0.5 + L.cowlH * 0.42, -0.02 * S);
    chassisPivot.add(dorsalCowling);

    mountSurfaceDecal('drone_top_badge_decal', dorsalCowling, matTopDecal, [0.24 * S, 0.24 * S], {
        face: '+y', offsetUV: [0, -0.14 * S], surfaceOffset: 0.0045 * S, conformToSurface: 'auto', parent: chassisPivot
    });

    // Belly Frame Spine
    const bellyPlate = makeMesh(
        'drone_belly_plate',
        makeRoundedBox(L.bodyW * 0.76, 0.055 * S, L.bodyD * 0.78, 0.018 * S, 1, 2.5),
        matFrame
    );
    bellyPlate.position.set(0, -L.bodyH * 0.5 - 0.016 * S, 0);
    chassisPivot.add(bellyPlate);

    // Front Nose Recessed Optical Bay & Brow Visor
    const noseBay = markNamedPart(makeMesh(
        'drone_nose_bay',
        makeRecessedPanel(0.36 * S, 0.13 * S, 0.08 * S, 0.026 * S, 0.032 * S, 0.008 * S, { face: '+z' }),
        matFrame
    ));
    noseBay.position.set(0, 0.01 * S, L.bodyD * 0.5 + 0.012 * S);
    chassisPivot.add(noseBay);

    const noseVisorBar = makeMesh(
        'drone_nose_sensor_bar',
        makeRoundedBox(0.28 * S, 0.055 * S, 0.024 * S, 0.010 * S, 1, 2.4),
        matGlow,
        false
    );
    noseVisorBar.position.set(0, 0.01 * S, L.bodyD * 0.5 + 0.028 * S);
    chassisPivot.add(noseVisorBar);

    const noseGlass = makeMesh(
        'drone_nose_glass',
        makeRoundedBox(0.30 * S, 0.072 * S, 0.016 * S, 0.006 * S, 1, 2.4),
        matGlass,
        false
    );
    noseGlass.position.set(0, 0.01 * S, L.bodyD * 0.5 + 0.044 * S);
    chassisPivot.add(noseGlass);

    // Rear Exhaust Heat-Sink Fins & Tail Lights (Back-3/4 Polish)
    const finGeo = makeRoundedBox(0.42 * S, 0.022 * S, 0.055 * S, 0.006 * S, 1, 2.5);
    for (let f = 0; f < 4; f++) {
        const fin = makeMesh(`drone_rear_fin_${f + 1}`, finGeo, matFrame);
        fin.position.set(0, -0.055 * S + f * 0.038 * S, -L.bodyD * 0.5 - 0.018 * S);
        chassisPivot.add(fin);
    }
    finGeo.dispose();

    const tailBarGeo = makeRoundedBox(0.11 * S, 0.026 * S, 0.024 * S, 0.006 * S, 1, 2.4);
    for (const sx of [-1, 1]) {
        const tl = makeMesh(`drone_taillight_${sx > 0 ? 'l' : 'r'}`, tailBarGeo, matTailLight, false);
        tl.position.set(sx * 0.21 * S, 0.055 * S, -L.bodyD * 0.5 - 0.008 * S);
        chassisPivot.add(tl);
    }
    tailBarGeo.dispose();

    // Dorsal Grab Handles (Top-Down Polish)
    const handleBarGeo = makeRoundedBox(0.024 * S, 0.022 * S, 0.20 * S, 0.006 * S, 1, 2.4);
    const handlePostGeo = makeRoundedBox(0.024 * S, 0.045 * S, 0.024 * S, 0.005 * S, 1, 2.4);
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const bar = makeMesh(`drone_grab_bar_${tag}`, handleBarGeo, matHardware);
        bar.position.set(sx * 0.20 * S, L.bodyH * 0.5 + L.cowlH + 0.018 * S, -0.02 * S);
        chassisPivot.add(bar);
        for (const sz of [-1, 1]) {
            const post = makeMesh(`drone_grab_post_${tag}_${sz > 0 ? 'f' : 'b'}`, handlePostGeo, matHardware);
            post.position.set(sx * 0.20 * S, L.bodyH * 0.5 + L.cowlH - 0.002 * S, -0.02 * S + sz * 0.082 * S);
            chassisPivot.add(post);
        }
    }
    handleBarGeo.dispose();
    handlePostGeo.dispose();

    // Asymmetric Hero Accent 1: Rear-Left Telemetry Antenna & Transceiver Box (+X, -Z)
    const antBox = markNamedPart(makeMesh(
        'drone_telemetry_box',
        makeRoundedBox(0.075 * S, 0.11 * S, 0.12 * S, 0.016 * S, 1, 2.4),
        matFrame
    ));
    antBox.position.set(L.bodyW * 0.5 + 0.022 * S, 0.02 * S, -0.18 * S);
    chassisPivot.add(antBox);

    const antMast = makeStrutBetween(
        'drone_telemetry_mast',
        [L.bodyW * 0.5 + 0.028 * S, 0.06 * S, -0.20 * S],
        [L.bodyW * 0.5 + 0.045 * S, 0.34 * S, -0.23 * S],
        [0.012 * S, 0.006 * S],
        matHardware,
        { embed: 0.018 * S, radialSeg: 8, parent: chassisPivot }
    );
    const antTip = makeMesh('drone_telemetry_tip', new THREE.SphereGeometry(0.018 * S, 8, 8), matGlow, false);
    antTip.position.set(L.bodyW * 0.5 + 0.045 * S, 0.345 * S, -0.23 * S);
    chassisPivot.add(antTip);

    // Asymmetric Hero Accent 2: Right-Side Quick-Swap Battery Cartridge (-X)
    const battPack = markNamedPart(makeMesh(
        'drone_battery_pack',
        bakeConvexEdgeHighlight(makeRoundedBox(0.095 * S, 0.14 * S, 0.26 * S, 0.020 * S, 1, 2.4)),
        matCrate
    ));
    battPack.position.set(-L.bodyW * 0.5 - 0.032 * S, -0.01 * S, -0.02 * S);
    chassisPivot.add(battPack);

    const battLatch = makeMesh('drone_battery_latch', makeRoundedBox(0.032 * S, 0.045 * S, 0.08 * S, 0.008 * S, 1, 2.4), matHardware);
    battLatch.position.set(-L.bodyW * 0.5 - 0.076 * S, 0.03 * S, -0.02 * S);
    const battLed = makeMesh('drone_battery_led', makeRoundedBox(0.016 * S, 0.022 * S, 0.14 * S, 0.004 * S, 1, 2.4), matGlow, false);
    battLed.position.set(-L.bodyW * 0.5 - 0.078 * S, -0.035 * S, -0.02 * S);
    chassisPivot.add(battLatch, battLed);

    // Dorsal Rotating LiDAR Turret (Mandatory `rotor_pivot` contract)
    const lidarBaseY = L.bodyH * 0.5 + L.cowlH * 0.90;
    const lidarPedestalGeo = makeLatheProfile([
        [0, 0], [0.115 * S, 0], [0.115 * S, 0.025 * S], [0.085 * S, 0.055 * S], [0, 0.055 * S]
    ], lodSeg(14, 10));
    const lidarPedestal = makeMesh('drone_lidar_pedestal', lidarPedestalGeo, matFrame);
    lidarPedestal.position.set(0, lidarBaseY - 0.01 * S, -0.14 * S);
    chassisPivot.add(lidarPedestal);
    lidarPedestalGeo.dispose();

    const lidarPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', chassisPivot, [0, lidarBaseY + 0.045 * S, -0.14 * S], {
        role: 'lidar_scanner', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 28, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));

    const lidarDrumGeo = makeLatheProfile([
        [0, 0], [L.rLidar, 0], [L.rLidar, 0.085 * S], [L.rLidar * 0.86, 0.105 * S], [0, 0.105 * S]
    ], lodSeg(16, 10));
    lidarPivot.add(markNamedPart(makeMesh('drone_lidar_drum', lidarDrumGeo, matLidarSpin)));
    lidarDrumGeo.dispose();

    const lidarBandGeo = makeLatheProfile([
        [0, 0.024 * S], [L.rLidar + 0.005 * S, 0.024 * S], [L.rLidar + 0.005 * S, 0.068 * S], [0, 0.068 * S]
    ], lodSeg(16, 10));
    lidarPivot.add(makeMesh('drone_lidar_window', lidarBandGeo, matGlass, false));
    lidarBandGeo.dispose();

    const lidarCap = makeMesh('drone_lidar_beacon', new THREE.SphereGeometry(0.032 * S, 10, 8), matGlow, false);
    lidarCap.position.set(0, 0.112 * S, 0);
    lidarPivot.add(lidarCap);

    // Front Underslung Optical Gimbal
    const gimbalPivot = markNamedPart(mountPivotAtLocal('gimbal_pivot', chassisPivot, [0, -L.bodyH * 0.5 - 0.045 * S, 0.30 * S], {
        role: 'sensor_gimbal', order: 'YXZ', axes: ['x', 'y'],
        limitsDeg: { x: [-45, 20], y: [-65, 65] }
    }));
    const gimbalYoke = makeMesh('drone_gimbal_yoke', makeRoundedBox(0.14 * S, 0.075 * S, 0.09 * S, 0.015 * S, 1, 2.4), matFrame);
    gimbalYoke.position.set(0, 0.01 * S, 0);
    const gimbalPod = markNamedPart(makeMesh('drone_gimbal_pod', makeRoundedBox(0.11 * S, 0.095 * S, 0.12 * S, 0.024 * S, 2, 2.4), matHardware));
    gimbalPod.position.set(0, -0.035 * S, 0.015 * S);
    const lensGeo = makeLatheProfile([[0, 0], [0.036 * S, 0], [0.036 * S, 0.026 * S], [0.028 * S, 0.032 * S], [0, 0.032 * S]], 12);
    lensGeo.rotateX(Math.PI * 0.5);
    const gimbalLens = makeMesh('drone_gimbal_lens', lensGeo, matGlass, false);
    gimbalLens.position.set(0, -0.035 * S, 0.065 * S);
    gimbalPivot.add(gimbalYoke, gimbalPod, gimbalLens);
    lensGeo.dispose();

    // 4 Boom Arms, Motor Nacelles, Spinning Rotors & Optional Ducted Guards
    const motorGeo = makeLatheProfile([
        [0, -0.085 * S], [0.068 * S, -0.085 * S], [0.088 * S, -0.055 * S],
        [0.092 * S, 0.035 * S], [0.076 * S, 0.068 * S], [0, 0.068 * S]
    ], lodSeg(14, 10));
    const hubGeo = makeLatheProfile([
        [0, -0.022 * S], [L.rHub, -0.022 * S], [L.rHub * 0.92, 0.026 * S], [0.022 * S, 0.052 * S], [0, 0.055 * S]
    ], lodSeg(12, 8));
    const flangeGeo = makeRoundedBox(0.11 * S, 0.095 * S, 0.11 * S, 0.018 * S, 1, 2.4);
    const bladePts = [
        [0.015 * S, -0.016 * S],
        [L.rBlade * 0.65, -0.028 * S],
        [L.rBlade, -0.016 * S],
        [L.rBlade, 0.014 * S],
        [L.rBlade * 0.55, 0.026 * S],
        [0.015 * S, 0.014 * S]
    ];
    const bladeGeo = makeBeveledExtrude(bladePts, 0.012 * S, 0.003 * S, { axis: 'y', bevelSegments: 1 });
    const shroudGeo = hasRotorGuards ? new THREE.TorusGeometry(L.rShroud, 0.028 * S, 8, lodSeg(22, 14)) : null;
    if (shroudGeo) shroudGeo.rotateX(Math.PI * 0.5);

    const ROTOR_CORNERS = [
        { tag: 'fl', sx: 1, sz: 1, spinSign: 1 },
        { tag: 'fr', sx: -1, sz: 1, spinSign: -1 },
        { tag: 'rl', sx: 1, sz: -1, spinSign: -1 },
        { tag: 'rr', sx: -1, sz: -1, spinSign: 1 }
    ];

    for (const c of ROTOR_CORNERS) {
        const rootPt = [c.sx * 0.25 * S, 0.03 * S, c.sz * 0.29 * S];
        const tipPt = [c.sx * L.armX, L.rotorY - 0.05 * S, c.sz * L.armZ];

        const flange = makeMesh(`drone_arm_flange_${c.tag}`, flangeGeo, matHardware);
        flange.position.set(rootPt[0], rootPt[1], rootPt[2]);
        chassisPivot.add(flange);

        makeStrutBetween(`drone_boom_arm_${c.tag}`, rootPt, tipPt, [0.038 * S, 0.030 * S], matFrame, {
            embed: 0.03 * S, radialSeg: 8, parent: chassisPivot
        });
        makeStrutBetween(
            `drone_boom_brace_${c.tag}`,
            [c.sx * 0.24 * S, -0.065 * S, c.sz * 0.27 * S],
            [c.sx * (L.armX * 0.72), L.rotorY - 0.06 * S, c.sz * (L.armZ * 0.72)],
            0.016 * S,
            matHardware,
            { embed: 0.022 * S, radialSeg: 6, parent: chassisPivot }
        );

        const nacelle = markNamedPart(makeMesh(`drone_motor_nacelle_${c.tag}`, motorGeo, matShell));
        nacelle.position.set(tipPt[0], tipPt[1], tipPt[2]);
        chassisPivot.add(nacelle);

        const navLed = makeMesh(`drone_nav_led_${c.tag}`, new THREE.SphereGeometry(0.024 * S, 8, 8), c.sz > 0 ? matGlow : matTailLight, false);
        navLed.position.set(tipPt[0], tipPt[1] - 0.088 * S, tipPt[2]);
        chassisPivot.add(navLed);

        const rPivot = markNamedPart(mountPivotAtLocal(`rotor_${c.tag}_pivot`, chassisPivot, [tipPt[0], L.rotorY + 0.032 * S, tipPt[2]], {
            role: 'lift_rotor', order: 'XYZ', axes: ['y'],
            limitsDeg: { y: [-360, 360] },
            idleMotion: { spinRpm: c.spinSign * 180, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
        }));
        rPivot.add(makeMesh(`drone_rotor_hub_${c.tag}`, hubGeo, matLidarSpin));

        for (let b = 0; b < bladeCount; b++) {
            const ang = (b / bladeCount) * Math.PI * 2;
            const bladeHolder = makeGroup(`drone_blade_wrap_${c.tag}_${b + 1}`);
            bladeHolder.rotation.y = ang;
            const blade = makeMesh(`drone_rotor_blade_${c.tag}_${b + 1}`, bladeGeo, matRotor);
            blade.rotation.x = c.spinSign * 0.18;
            bladeHolder.add(blade);
            rPivot.add(bladeHolder);
        }

        if (hasRotorGuards && shroudGeo) {
            const shroud = markNamedPart(makeMesh(`drone_rotor_shroud_${c.tag}`, shroudGeo, matRubber));
            shroud.position.set(tipPt[0], L.rotorY + 0.028 * S, tipPt[2]);
            chassisPivot.add(shroud);

            const diagAngles = [Math.atan2(-c.sz, -c.sx), Math.atan2(c.sz, c.sx) + Math.PI * 0.5];
            for (let gIdx = 0; gIdx < diagAngles.length; gIdx++) {
                const ga = diagAngles[gIdx];
                makeStrutBetween(
                    `drone_shroud_strut_${c.tag}_${gIdx + 1}`,
                    [tipPt[0], tipPt[1] - 0.03 * S, tipPt[2]],
                    [tipPt[0] + Math.cos(ga) * L.rShroud, L.rotorY + 0.015 * S, tipPt[2] + Math.sin(ga) * L.rShroud],
                    0.014 * S,
                    matFrame,
                    { embed: 0.022 * S, radialSeg: 6, parent: chassisPivot }
                );
            }
        }
    }
    motorGeo.dispose();
    hubGeo.dispose();
    flangeGeo.dispose();
    bladeGeo.dispose();
    if (shroudGeo) shroudGeo.dispose();

    // Heavy-Duty Landing Skids (Resting cleanly on y = 0 in world space)
    const skidGroup = makeGroup('drone_landing_skids');
    chassisPivot.add(skidGroup);
    const skidLocalY = -L.bodyY + L.rSkid;
    const footPadGeo = makeRoundedBox(0.085 * S, 0.042 * S, 0.11 * S, 0.012 * S, 1, 2.4);

    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        makeStrutBetween(
            `drone_skid_rail_${tag}`,
            [sx * L.skidX, skidLocalY, -L.skidLen * 0.48],
            [sx * L.skidX, skidLocalY, L.skidLen * 0.48],
            L.rSkid,
            matFrame,
            { embed: 0.012 * S, radialSeg: 10, parent: skidGroup }
        );
        for (const sz of [-1, 1]) {
            const zTag = sz > 0 ? 'f' : 'b';
            makeStrutBetween(
                `drone_skid_tip_${tag}_${zTag}`,
                [sx * L.skidX, skidLocalY, sz * L.skidLen * 0.45],
                [sx * L.skidX, skidLocalY + 0.075 * S, sz * L.skidLen * 0.56],
                [L.rSkid * 0.92, L.rSkid * 0.72],
                matHardware,
                { embed: 0.016 * S, radialSeg: 8, parent: skidGroup }
            );
            const pad = makeMesh(`drone_skid_pad_${tag}_${zTag}`, footPadGeo, matRubber);
            pad.position.set(sx * L.skidX, skidLocalY + 0.006 * S, sz * 0.28 * S);
            skidGroup.add(pad);

            makeStrutBetween(
                `drone_skid_strut_${tag}_${zTag}`,
                [sx * L.skidX, skidLocalY + 0.015 * S, sz * 0.26 * S],
                [sx * 0.24 * S, -L.bodyH * 0.46, sz * 0.22 * S],
                0.022 * S,
                matFrame,
                { embed: 0.024 * S, radialSeg: 8, parent: skidGroup }
            );
        }
    }
    footPadGeo.dispose();

    // Underslung Modular Supply Cargo Pod (Structure Knob)
    let cargoGroup = null;
    if (hasCargoPod) {
        cargoGroup = makeGroup('drone_cargo_pod');
        chassisPivot.add(cargoGroup);

        const winchGeo = makeLatheProfile([[0, 0], [0.09 * S, 0], [0.09 * S, 0.06 * S], [0, 0.06 * S]], 12);
        const winchHub = makeMesh('drone_winch_hub', winchGeo, matHardware);
        winchHub.position.set(0, -L.bodyH * 0.5 - 0.06 * S, 0);
        cargoGroup.add(winchHub);
        winchGeo.dispose();

        const crateBody = markNamedPart(makeMesh(
            'drone_cargo_crate',
            bakeConvexEdgeHighlight(makeRoundedBox(L.crateW, L.crateH, L.crateD, 0.028 * S, 2, 2.45)),
            matCrate
        ));
        crateBody.position.set(0, L.crateLocalY, 0);
        cargoGroup.add(crateBody);

        const crateLid = makeMesh(
            'drone_cargo_lid',
            makeRoundedBox(L.crateW + 0.026 * S, 0.048 * S, L.crateD + 0.026 * S, 0.014 * S, 1, 2.5),
            matShell
        );
        crateLid.position.set(0, L.crateLocalY + L.crateH * 0.5 + 0.008 * S, 0);
        cargoGroup.add(crateLid);

        mountSurfaceDecal('drone_crate_stencil_front', crateBody, matCrateDecal, [0.34 * S, 0.17 * S], {
            face: '+z', offsetUV: [0, 0], surfaceOffset: 0.0045 * S, conformToSurface: 'auto', parent: cargoGroup
        });
        mountSurfaceDecal('drone_crate_stencil_side', crateBody, matCrateDecal, [0.36 * S, 0.17 * S], {
            face: '+x', offsetUV: [0, 0], surfaceOffset: 0.0045 * S, conformToSurface: 'auto', parent: cargoGroup
        });

        const bumperGeo = makeRoundedBox(0.065 * S, L.crateH + 0.014 * S, 0.065 * S, 0.014 * S, 1, 2.4);
        const claspGeo = makeRoundedBox(0.055 * S, 0.065 * S, 0.024 * S, 0.006 * S, 1, 2.4);
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
                const bump = makeMesh(`drone_crate_bumper_${tag}`, bumperGeo, matRubber);
                bump.position.set(sx * (L.crateW * 0.46), L.crateLocalY, sz * (L.crateD * 0.46));
                cargoGroup.add(bump);

                makeStrutBetween(
                    `drone_grapple_clamp_${tag}`,
                    [sx * 0.14 * S, -L.bodyH * 0.5 - 0.02 * S, sz * 0.16 * S],
                    [sx * (L.crateW * 0.42), L.crateLocalY + L.crateH * 0.5 + 0.01 * S, sz * (L.crateD * 0.42)],
                    0.018 * S,
                    matHardware,
                    { embed: 0.022 * S, radialSeg: 6, parent: cargoGroup }
                );
            }
            const clasp = makeMesh(`drone_crate_clasp_${sx > 0 ? 'l' : 'r'}`, claspGeo, matHardware);
            clasp.position.set(sx * 0.12 * S, L.crateLocalY + L.crateH * 0.34, L.crateD * 0.5 + 0.010 * S);
            cargoGroup.add(clasp);
        }
        bumperGeo.dispose();
        claspGeo.dispose();
    }

    // Standard Sockets & Analytical Colliders
    addSocket('port_a', chassisPivot, [L.bodyW * 0.5 + 0.01 * S, -0.02 * S, 0.14 * S], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', chassisPivot, [-L.bodyW * 0.5 - 0.01 * S, -0.02 * S, 0.14 * S], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('cargo_mount', chassisPivot, [0, -L.bodyH * 0.5 - 0.04 * S, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('top_beacon', lidarPivot, [0, 0.12 * S, 0], [0, 0, 0], { accepts: ['vfx_status'] });

    addAutoCollider(chassisBody, { name: 'col_drone_chassis', type: 'box', parentNode: chassisPivot, layer: 'mechanism' });
    addAutoCollider(skidGroup, { name: 'col_drone_skids', type: 'box', parentNode: chassisPivot, layer: 'mechanism' });
    if (cargoGroup) {
        addAutoCollider(cargoGroup, { name: 'col_drone_cargo', type: 'box', parentNode: chassisPivot, layer: 'mechanism' });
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