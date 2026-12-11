// Asset: city_scanner_drone | Pack: city_pack | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16C_precision_machinery | Rig: rotary_mechanism | Pivot: bottom-center
// Quad-rotor municipal scanner drone with 360° spinning LiDAR dome, 2-axis optical gimbal, and toggleable rotor guards.

export const meta = {
    id: 'city_scanner_drone',
    name: 'City Scanner Drone',
    pack: 'city_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.95, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'aerial_scanner', 'gimbal_camera'],
    sceneTags: ['drone', 'scanner', 'city', 'civic', 'lidar', 'quadcopter', 'surveillance'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 24, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'civic_white', options: ['civic_white', 'metro_cobalt', 'hazard_amber'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        armSpan: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 },
        hasRotorGuards: { type: 'boolean', group: 'structure', default: true },
        hasSensorPods: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Civic Patrol Unit',
            values: { colorway: 'civic_white', accentColor: '', armSpan: 1.0, hasRotorGuards: true, hasSensorPods: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Recon Micro',
            values: { colorway: 'metro_cobalt', accentColor: '', armSpan: 0.85, hasRotorGuards: false, hasSensorPods: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Heavy Survey Rig',
            values: { colorway: 'hazard_amber', accentColor: '', armSpan: 1.2, hasRotorGuards: true, hasSensorPods: true, nightMode: false, scale: 1.2 }
        },
        night_or_state: {
            label: 'Night Active Scan',
            values: { colorway: 'civic_white', accentColor: '#00E5FF', armSpan: 1.05, hasRotorGuards: true, hasSensorPods: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Open-Blade Metro',
            values: { colorway: 'metro_cobalt', accentColor: '#FF9E2C', armSpan: 1.1, hasRotorGuards: false, hasSensorPods: true, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['city_drone_charging_pad', 'city_traffic_control_bot', 'city_smart_cctv_mast', 'city_delivery_rover'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['civic_white', 'metro_cobalt', 'hazard_amber'], 'civic_white');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const armSpan = clamp(options.armSpan, 0.85, 1.2, 1.0);
    const hasRotorGuards = options.hasRotorGuards !== undefined ? Boolean(options.hasRotorGuards) : true;
    const hasSensorPods = options.hasSensorPods !== undefined ? Boolean(options.hasSensorPods) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, armSpan, hasRotorGuards, hasSensorPods, nightMode, scale: S });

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
        civic_white: { body: '#EEF5FB', trim: '#3A414A', metal: '#B8C4D0', stripe: '#2F6FD6', glow: '#00E5FF' },
        metro_cobalt: { body: '#2F6FD6', trim: '#2A303A', metal: '#C6D2DE', stripe: '#EEF5FB', glow: '#00E5FF' },
        hazard_amber: { body: '#E89B2D', trim: '#2E333B', metal: '#B8C4D0', stripe: '#3A414A', glow: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.civic_white;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        armSpan,
        hasRotorGuards,
        hasSensorPods,
        bodyY: 0.44 * S,
        bodyW: 0.50 * S,
        bodyH: 0.24 * S,
        bodyD: 0.62 * S,
        skidX: 0.26 * S,
        skidY: 0.032 * S,
        skidHalfD: 0.30 * S,
        rSkid: 0.020 * S,
        armX: 0.50 * armSpan * S,
        armZ: 0.48 * armSpan * S,
        armY: 0.50 * S,
        rRotor: 0.205 * S,
        rGuard: 0.242 * S,
        rLidar: 0.095 * S,
        lidarY: 0.635 * S,
        lidarZ: 0.02 * S,
        gimbalY: 0.32 * S,
        gimbalZ: 0.14 * S,
        gimbalDrop: 0.105 * S,
        rLens: 0.056 * S
    });

    const matBody = makeMat('mat_drone_body', 'primary_surface', {
        color: pal.body, roughness: 0.36, metalness: 0.08,
        microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
    });
    const matTrim = makeMat('mat_drone_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.62, metalness: 0.14,
        microKind: 'carbon_weave', weathering: roleProfile.weatheringPreset
    });
    const matStripe = makeMat('mat_drone_stripe', 'cloth_accent', {
        color: pal.stripe, roughness: 0.40, metalness: 0.06
    });
    const matMetal = makeMat('mat_drone_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.88
    });
    const matRotor = makeMat('mat_drone_rotor', 'metal_hardware', {
        color: '#2F3640', roughness: 0.26, metalness: 0.54, hdrMetalness: 0.86,
        aoAxis: 'radial_y'
    });
    const matRotorTip = makeMat('mat_drone_rotor_tip', 'secondary_trim', {
        color: pal.stripe, roughness: 0.34, metalness: 0.18,
        aoAxis: 'radial_y'
    });
    const matRubber = makeMat('mat_drone_rubber', 'secondary_trim', {
        color: '#23272E', roughness: 0.88, metalness: 0.02, microKind: 'rubber'
    });
    const matGlass = makeMat('mat_drone_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.15,
        transparent: true, opacity: 0.56, depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_drone_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.32,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.32,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });
    const matNavRed = makeMat('mat_drone_nav_red', 'emissive_core', {
        color: '#FF3B6B', roughness: 0.14, metalness: 0.08,
        emissive: '#FF3B6B', emissiveIntensity: nightMode ? 1.40 : 0.24,
        dayEmissive: '#FF3B6B', dayEmissiveIntensity: 0.24,
        nightEmissive: '#FF3B6B', nightEmissiveIntensity: 1.40
    });
    const matNavGreen = makeMat('mat_drone_nav_green', 'emissive_core', {
        color: '#3FB950', roughness: 0.14, metalness: 0.08,
        emissive: '#3FB950', emissiveIntensity: nightMode ? 1.40 : 0.24,
        dayEmissive: '#3FB950', dayEmissiveIntensity: 0.24,
        nightEmissive: '#3FB950', nightEmissiveIntensity: 1.40
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.civic_white;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_drone_body) matByName.mat_drone_body.color.set(p.body);
        if (matByName.mat_drone_trim) matByName.mat_drone_trim.color.set(p.trim);
        if (matByName.mat_drone_stripe) matByName.mat_drone_stripe.color.set(p.stripe);
        if (matByName.mat_drone_rotor_tip) matByName.mat_drone_rotor_tip.color.set(p.stripe);
        if (matByName.mat_drone_glow) {
            matByName.mat_drone_glow.color.set(g);
            setDayEmissive(matByName.mat_drone_glow, g, 0.32);
            setNightEmissive(matByName.mat_drone_glow, g, 1.65);
        }
    });

    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, 0, 0], {
        role: 'hover_chassis', kind: 'prismatic_slide', order: 'YXZ', axes: ['y'],
        limitsMeters: { y: [-0.06 * S, 0.06 * S] },
        idleMotion: { bobAmpMeters: 0.025 * S, bobHz: 0.65 }
    }));

    // Primary Fuselage Massing
    const lowerPan = markNamedPart(makeMesh(
        'drone_belly_pan',
        bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW * 0.88, 0.10 * S, L.bodyD * 0.86, 0.026 * S, 2, 2.4)),
        matTrim
    ));
    lowerPan.position.set(0, L.bodyY - 0.055 * S, 0);
    chassisPivot.add(lowerPan);

    const upperShell = markNamedPart(makeMesh(
        'drone_upper_carapace',
        bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW, 0.17 * S, L.bodyD, 0.048 * S, { segments: 3, smoothness: 2.35, taper: 0.88 })),
        matBody
    ));
    upperShell.position.set(0, L.bodyY + 0.045 * S, 0);
    chassisPivot.add(upperShell);

    const noseCowl = makeMesh(
        'drone_nose_cowl',
        bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW * 0.64, 0.095 * S, 0.12 * S, 0.024 * S, 2, 2.3)),
        matStripe
    );
    noseCowl.position.set(0, L.bodyY + 0.015 * S, L.bodyD * 0.48);
    chassisPivot.add(noseCowl);

    const frontSensorBar = makeMesh(
        'drone_front_opt_strip',
        makeRoundedBox(L.bodyW * 0.44, 0.032 * S, 0.04 * S, 0.008 * S, 1, 2.5),
        matTrim
    );
    frontSensorBar.position.set(0, L.bodyY + 0.015 * S, L.bodyD * 0.535);
    chassisPivot.add(frontSensorBar);

    const frontLed = makeMesh(
        'drone_front_status_led',
        makeRoundedBox(0.08 * S, 0.014 * S, 0.016 * S, 0.004 * S, 1, 2.4),
        matGlow,
        false
    );
    frontLed.position.set(0, L.bodyY + 0.015 * S, L.bodyD * 0.556);
    chassisPivot.add(frontLed);

    // Rear Battery Cartridge & Back-3/4 Polish
    const batteryPack = markNamedPart(makeMesh(
        'drone_battery_pack',
        bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW * 0.66, 0.14 * S, 0.15 * S, 0.024 * S, 2, 2.4)),
        matTrim
    ));
    batteryPack.position.set(0, L.bodyY + 0.01 * S, -L.bodyD * 0.47);
    chassisPivot.add(batteryPack);

    const batteryLatch = makeMesh(
        'drone_battery_latch',
        makeRoundedBox(0.11 * S, 0.032 * S, 0.04 * S, 0.008 * S, 1, 2.5),
        matMetal
    );
    batteryLatch.position.set(0, L.bodyY + 0.082 * S, -L.bodyD * 0.49);
    chassisPivot.add(batteryLatch);

    const ventRibGeo = makeRoundedBox(0.22 * S, 0.016 * S, 0.032 * S, 0.005 * S, 1, 2.5);
    for (let i = 0; i < 3; i++) {
        const rib = makeMesh(`drone_top_vent_${i + 1}`, ventRibGeo, matTrim);
        rib.position.set(0, L.bodyY + 0.132 * S, -0.11 * S - i * 0.055 * S);
        chassisPivot.add(rib);
    }
    ventRibGeo.dispose();

    // Recessed Side Intake Louvers
    for (const sgn of [-1, 1]) {
        const sidePanel = makeMesh(
            `drone_side_intake_${sgn > 0 ? 'l' : 'r'}`,
            makeRecessedPanel(0.034 * S, 0.082 * S, 0.26 * S, 0.014 * S, 0.018 * S, 0.005 * S, { upAxis: sgn > 0 ? '+x' : '-x' }),
            matTrim
        );
        sidePanel.position.set(sgn * (L.bodyW * 0.485), L.bodyY + 0.025 * S, -0.02 * S);
        chassisPivot.add(sidePanel);
    }

    // Surface Decals (Top Civic ID & Rear Battery Telemetry)
    const matCivicDecal = makeCanvasDecal('mat_drone_civic_decal', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.fillStyle = pal.stripe;
        ctx2d.fillRect(24, 24, w - 48, 34);
        ctx2d.fillStyle = '#181C24';
        ctx2d.font = 'bold 58px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('SCAN-04', w * 0.5, 132, w - 48);
        ctx2d.fillStyle = '#525964';
        ctx2d.font = 'bold 28px monospace';
        ctx2d.fillText('MUNICIPAL LIDAR', w * 0.5, 184, w - 48);
        ctx2d.fillStyle = glowHex;
        ctx2d.fillRect(68, 208, w - 136, 14);
    }, { width: 512, height: 256, roughness: 0.42 });
    mountSurfaceDecal('drone_top_id_decal', upperShell, matCivicDecal, [0.26 * S, 0.13 * S], {
        face: '+y', offsetUV: [0, -0.175 * S], surfaceOffset: 0.0045 * S, conformToSurface: 'auto', parent: chassisPivot
    });

    const matBatteryDecal = makeCanvasDecal('mat_drone_battery_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#14181F';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#525964';
        ctx2d.lineWidth = 8;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        for (let b = 0; b < 4; b++) {
            ctx2d.fillStyle = b < 3 ? glowHex : '#2E333B';
            ctx2d.fillRect(28 + b * 52, 34, 40, 62);
        }
        ctx2d.fillStyle = '#DCE4EC';
        ctx2d.font = 'bold 24px monospace';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('94% PWR', w * 0.5, 122, w - 24);
    }, {
        width: 256, height: 140, transparent: false,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });
    mountSurfaceDecal('drone_battery_hud', batteryPack, matBatteryDecal, [0.16 * S, 0.088 * S], {
        face: '-z', offsetUV: [0, 0], surfaceOffset: 0.0045 * S, parent: chassisPivot
    });

    // Landing Skids & Angled Struts (Seated at y = 0)
    const skidTubeGeo = new THREE.CylinderGeometry(L.rSkid, L.rSkid, L.skidHalfD * 2, 10);
    skidTubeGeo.rotateX(Math.PI * 0.5);
    const footPadGeo = makeRoundedBox(0.056 * S, 0.032 * S, 0.095 * S, 0.009 * S, 1, 2.4);
    const tipGeo = makeRoundedBox(0.042 * S, 0.036 * S, 0.075 * S, 0.012 * S, 1, 2.3);

    for (const sx of [-1, 1]) {
        const sideTag = sx > 0 ? 'l' : 'r';
        const skid = markNamedPart(makeMesh(`drone_skid_${sideTag}`, skidTubeGeo, matMetal));
        skid.position.set(sx * L.skidX, L.skidY, 0);
        chassisPivot.add(skid);

        for (const sz of [-1, 1]) {
            const fb = sz > 0 ? 'f' : 'b';
            const pad = makeMesh(`drone_foot_pad_${sideTag}_${fb}`, footPadGeo, matRubber);
            pad.position.set(sx * L.skidX, 0.016 * S, sz * (L.skidHalfD * 0.62));
            chassisPivot.add(pad);

            const tip = makeMesh(`drone_skid_tip_${sideTag}_${fb}`, tipGeo, matTrim);
            tip.position.set(sx * L.skidX, L.skidY + 0.016 * S, sz * (L.skidHalfD + 0.022 * S));
            tip.rotation.x = -sz * 0.42;
            chassisPivot.add(tip);

            makeStrutBetween(
                `drone_landing_strut_${sideTag}_${fb}`,
                [sx * 0.16 * S, L.bodyY - 0.075 * S, sz * 0.16 * S],
                [sx * L.skidX, L.skidY, sz * (L.skidHalfD * 0.56)],
                [0.018 * S, 0.016 * S],
                matTrim,
                { embed: 0.022 * S, radialSeg: 8, parent: chassisPivot }
            );
        }
    }
    skidTubeGeo.dispose();
    footPadGeo.dispose();
    tipGeo.dispose();

    // Top 360° Spinning LiDAR Dome (Primary rotary_mechanism rotor_pivot)
    const lidarCollarGeo = makeLatheProfile([
        [0, 0], [L.rLidar * 1.18, 0], [L.rLidar * 1.18, 0.025 * S],
        [L.rLidar * 1.02, 0.06 * S], [0, 0.06 * S]
    ], 16);
    const lidarCollar = makeMesh('drone_lidar_pedestal', lidarCollarGeo, matTrim);
    lidarCollar.position.set(0, L.bodyY + 0.125 * S, L.lidarZ);
    chassisPivot.add(lidarCollar);
    lidarCollarGeo.dispose();

    const lidarPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', chassisPivot, [0, L.lidarY, L.lidarZ], {
        role: 'lidar_spinner', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 42, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));

    const lidarCoreGeo = makeLatheProfile([
        [0, -0.05 * S], [L.rLidar * 0.96, -0.05 * S], [L.rLidar * 0.96, -0.025 * S],
        [L.rLidar * 0.78, -0.022 * S], [L.rLidar * 0.78, 0.026 * S],
        [L.rLidar * 0.98, 0.030 * S], [L.rLidar * 0.92, 0.062 * S], [0, 0.066 * S]
    ], 18);
    lidarPivot.add(markNamedPart(makeMesh('drone_lidar_puck', lidarCoreGeo, matRotor)));
    lidarCoreGeo.dispose();

    const lidarGlassGeo = new THREE.CylinderGeometry(L.rLidar * 0.95, L.rLidar * 0.95, 0.048 * S, 18, 1, true);
    const lidarGlass = makeMesh('drone_lidar_window', lidarGlassGeo, matGlass, false);
    lidarGlass.position.set(0, 0.002 * S, 0);
    lidarPivot.add(lidarGlass);
    lidarGlassGeo.dispose();

    const lidarEmitter = makeMesh('drone_lidar_laser', makeRoundedBox(0.032 * S, 0.022 * S, 0.026 * S, 0.005 * S, 1, 2.4), matGlow, false);
    lidarEmitter.position.set(0, 0.002 * S, L.rLidar * 0.78);
    lidarPivot.add(lidarEmitter);

    const lidarRingGeo = new THREE.TorusGeometry(L.rLidar * 0.72, 0.009 * S, 8, 18);
    lidarRingGeo.rotateX(Math.PI * 0.5);
    const lidarRing = makeMesh('drone_lidar_cap_ring', lidarRingGeo, matRotorTip);
    lidarRing.position.set(0, 0.063 * S, 0);
    lidarPivot.add(lidarRing);
    lidarRingGeo.dispose();

    // 4 Quad-Rotor Outrigger Arms, Motor Pods, Counter-Rotating Propellers & Optional Shrouds
    const motorPodGeo = makeLatheProfile([
        [0, -0.052 * S], [0.042 * S, -0.052 * S], [0.054 * S, -0.032 * S],
        [0.054 * S, 0.032 * S], [0.044 * S, 0.044 * S], [0, 0.044 * S]
    ], 14);
    const spinnerCapGeo = makeLatheProfile([
        [0, -0.012 * S], [0.036 * S, -0.012 * S], [0.032 * S, 0.024 * S], [0, 0.034 * S]
    ], 12);
    const bladeGeo = makeRoundedBox(0.042 * S, 0.008 * S, L.rRotor * 0.88, 0.003 * S, 1, 2.4);
    const bladeTipGeo = makeRoundedBox(0.044 * S, 0.009 * S, 0.028 * S, 0.003 * S, 1, 2.4);
    const navLedGeo = new THREE.SphereGeometry(0.018 * S, 8, 6);
    const shroudGeo = hasRotorGuards ? new THREE.TorusGeometry(L.rGuard, 0.016 * S, 8, 22) : null;
    if (shroudGeo) shroudGeo.rotateX(Math.PI * 0.5);

    const ROTOR_CORNERS = [
        { tag: 'fl', sx: 1, sz: 1, spin: 240, idx: 1 },
        { tag: 'fr', sx: -1, sz: 1, spin: -240, idx: 2 },
        { tag: 'rl', sx: 1, sz: -1, spin: -240, idx: 3 },
        { tag: 'rr', sx: -1, sz: -1, spin: 240, idx: 4 }
    ];

    for (const c of ROTOR_CORNERS) {
        const mx = c.sx * L.armX;
        const mz = c.sz * L.armZ;

        makeStrutBetween(
            `drone_arm_boom_${c.tag}`,
            [c.sx * 0.18 * S, L.bodyY + 0.04 * S, c.sz * 0.19 * S],
            [mx, L.armY - 0.01 * S, mz],
            [0.028 * S, 0.022 * S],
            matTrim,
            { embed: 0.025 * S, radialSeg: 8, parent: chassisPivot }
        );
        makeStrutBetween(
            `drone_arm_brace_${c.tag}`,
            [c.sx * 0.16 * S, L.bodyY - 0.045 * S, c.sz * 0.17 * S],
            [mx * 0.72, L.armY - 0.005 * S, mz * 0.72],
            [0.014 * S, 0.012 * S],
            matMetal,
            { embed: 0.02 * S, radialSeg: 6, parent: chassisPivot }
        );

        const motorPod = makeMesh(`drone_motor_pod_${c.tag}`, motorPodGeo, matMetal);
        motorPod.position.set(mx, L.armY, mz);
        chassisPivot.add(motorPod);

        const navLed = makeMesh(`drone_nav_led_${c.tag}`, navLedGeo, c.sx > 0 ? matNavRed : matNavGreen, false);
        navLed.position.set(mx, L.armY - 0.056 * S, mz);
        chassisPivot.add(navLed);

        const propPivot = markNamedPart(mountPivotAtLocal(`rotor_${c.tag}_pivot`, chassisPivot, [mx, L.armY + 0.056 * S, mz], {
            role: 'propeller_spin', order: 'XYZ', axes: ['y'],
            limitsDeg: { y: [-360, 360] },
            idleMotion: { spinRpm: c.spin, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
        }));
        propPivot.add(makeMesh(`drone_prop_hub_${c.tag}`, spinnerCapGeo, matRotor));

        for (let b = 0; b < 3; b++) {
            const ang = (b * Math.PI * 2) / 3;
            const bladeHolder = new THREE.Group();
            bladeHolder.rotation.y = ang;
            const blade = makeMesh(`drone_prop_blade_${c.tag}_${b + 1}`, bladeGeo, matRotor);
            blade.position.set(0, 0, L.rRotor * 0.48);
            blade.rotation.z = c.spin > 0 ? 0.18 : -0.18;
            const tip = makeMesh(`drone_prop_tip_${c.tag}_${b + 1}`, bladeTipGeo, matRotorTip);
            tip.position.set(0, 0, L.rRotor * 0.90);
            tip.rotation.z = c.spin > 0 ? 0.18 : -0.18;
            bladeHolder.add(blade, tip);
            propPivot.add(bladeHolder);
        }

        if (hasRotorGuards && shroudGeo) {
            const guard = makeMesh(`drone_rotor_guard_${c.tag}`, shroudGeo, matBody);
            guard.position.set(mx, L.armY + 0.052 * S, mz);
            chassisPivot.add(guard);

            for (let s = 0; s < 3; s++) {
                const sa = (s * Math.PI * 2) / 3 + Math.PI / 6;
                makeStrutBetween(
                    `drone_guard_strut_${c.tag}_${s + 1}`,
                    [mx + Math.cos(sa) * 0.04 * S, L.armY - 0.005 * S, mz + Math.sin(sa) * 0.04 * S],
                    [mx + Math.cos(sa) * L.rGuard, L.armY + 0.048 * S, mz + Math.sin(sa) * L.rGuard],
                    0.009 * S,
                    matTrim,
                    { embed: 0.015 * S, radialSeg: 6, parent: chassisPivot }
                );
            }
        }

        addSocket(`thruster_fx_${c.idx}`, chassisPivot, [mx, L.armY - 0.075 * S, mz], [Math.PI, 0, 0], { accepts: ['vfx_thruster'] });
    }
    motorPodGeo.dispose();
    spinnerCapGeo.dispose();
    bladeGeo.dispose();
    bladeTipGeo.dispose();
    navLedGeo.dispose();
    if (shroudGeo) shroudGeo.dispose();

    // Under-Belly 2-Axis Stabilized Scanner Gimbal (turret_yaw_pivot -> barrel_pitch_pivot -> core_pivot)
    const gimbalYaw = markNamedPart(mountPivotAtLocal('turret_yaw_pivot', chassisPivot, [0, L.gimbalY, L.gimbalZ], {
        role: 'gimbal_yaw', order: 'YXZ', axes: ['y'], limitsDeg: { y: [-180, 180] }
    }));

    const yawCollarGeo = makeLatheProfile([[0, -0.025 * S], [0.068 * S, -0.025 * S], [0.078 * S, 0.018 * S], [0, 0.018 * S]], 14);
    gimbalYaw.add(makeMesh('drone_gimbal_collar', yawCollarGeo, matMetal));
    yawCollarGeo.dispose();

    const yokeCross = makeMesh('drone_gimbal_yoke_top', makeRoundedBox(0.22 * S, 0.026 * S, 0.056 * S, 0.008 * S, 1, 2.4), matMetal);
    yokeCross.position.set(0, -0.028 * S, 0);
    gimbalYaw.add(yokeCross);

    const yokeArmGeo = makeRoundedBox(0.026 * S, L.gimbalDrop + 0.02 * S, 0.048 * S, 0.007 * S, 1, 2.4);
    for (const sx of [-1, 1]) {
        const arm = makeMesh(`drone_gimbal_yoke_${sx > 0 ? 'l' : 'r'}`, yokeArmGeo, matMetal);
        arm.position.set(sx * 0.105 * S, -0.028 * S - L.gimbalDrop * 0.5, 0);
        gimbalYaw.add(arm);
    }
    yokeArmGeo.dispose();

    const gimbalPitch = markNamedPart(mountPivotAtLocal('barrel_pitch_pivot', gimbalYaw, [0, -L.gimbalDrop, 0], {
        role: 'gimbal_pitch', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-55, 25] }
    }));

    const camHousing = markNamedPart(makeMesh(
        'drone_scanner_housing',
        bakeConvexEdgeHighlight(makeRoundedBox(0.175 * S, 0.135 * S, 0.185 * S, 0.030 * S, 2, 2.35)),
        matBody
    ));
    gimbalPitch.add(camHousing);

    const lensBarrelGeo = makeLatheProfile([
        [0, 0], [L.rLens * 1.16, 0], [L.rLens * 1.16, 0.036 * S],
        [L.rLens * 1.02, 0.058 * S], [0, 0.058 * S]
    ], 16);
    lensBarrelGeo.rotateX(Math.PI * 0.5);
    const lensBarrel = makeMesh('drone_scanner_barrel', lensBarrelGeo, matTrim);
    lensBarrel.position.set(0, 0.006 * S, 0.075 * S);
    gimbalPitch.add(lensBarrel);
    lensBarrelGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', gimbalPitch, [0, 0.006 * S, 0.118 * S], {
        role: 'energy_core', order: 'XYZ', axes: ['z'], limitsDeg: { z: [-360, 360] }
    }));
    corePivot.add(makeMesh('drone_scanner_core', new THREE.SphereGeometry(L.rLens * 0.62, 12, 10), matGlow, false));

    const lensGlass = makeMesh('drone_scanner_glass', new THREE.SphereGeometry(L.rLens * 0.88, 12, 10), matGlass, false);
    lensGlass.scale.set(1, 1, 0.42);
    lensGlass.position.set(0, 0.006 * S, 0.128 * S);
    gimbalPitch.add(lensGlass);

    const rangefinder = makeMesh('drone_laser_rangefinder', makeRoundedBox(0.058 * S, 0.024 * S, 0.05 * S, 0.006 * S, 1, 2.4), matMetal);
    rangefinder.position.set(0, -0.052 * S, 0.088 * S);
    gimbalPitch.add(rangefinder);

    const camFinGeo = makeRoundedBox(0.12 * S, 0.014 * S, 0.026 * S, 0.004 * S, 1, 2.5);
    for (let f = 0; f < 2; f++) {
        const fin = makeMesh(`drone_cam_heatsink_${f + 1}`, camFinGeo, matTrim);
        fin.position.set(0, -0.018 * S + f * 0.036 * S, -0.098 * S);
        gimbalPitch.add(fin);
    }
    camFinGeo.dispose();

    // Optional Asymmetric Sensor Pods & Telemetry Mast (Hero Asymmetry Outside Sweep Envelopes)
    if (hasSensorPods) {
        const antBase = makeMesh('drone_antenna_base', makeRoundedBox(0.048 * S, 0.042 * S, 0.048 * S, 0.010 * S, 1, 2.4), matTrim);
        antBase.position.set(0.15 * S, L.bodyY + 0.132 * S, -0.21 * S);
        chassisPivot.add(antBase);

        makeStrutBetween(
            'drone_telemetry_whip',
            [0.15 * S, L.bodyY + 0.145 * S, -0.21 * S],
            [0.17 * S, L.bodyY + 0.34 * S, -0.24 * S],
            [0.010 * S, 0.005 * S],
            matMetal,
            { embed: 0.015 * S, radialSeg: 6, parent: chassisPivot }
        );
        const antTip = makeMesh('drone_antenna_beacon', new THREE.SphereGeometry(0.016 * S, 8, 6), matGlow, false);
        antTip.position.set(0.17 * S, L.bodyY + 0.345 * S, -0.24 * S);
        chassisPivot.add(antTip);

        const spotBracket = makeMesh('drone_spotlight_bracket', makeRoundedBox(0.052 * S, 0.034 * S, 0.048 * S, 0.008 * S, 1, 2.4), matMetal);
        spotBracket.position.set(-L.bodyW * 0.51, L.bodyY - 0.01 * S, 0.14 * S);
        chassisPivot.add(spotBracket);

        const spotBody = makeMesh('drone_thermal_spotlight', makeRoundedBox(0.072 * S, 0.068 * S, 0.11 * S, 0.016 * S, 2, 2.3), matTrim);
        spotBody.position.set(-L.bodyW * 0.56, L.bodyY - 0.01 * S, 0.15 * S);
        chassisPivot.add(spotBody);

        const spotLens = makeMesh('drone_spotlight_lens', new THREE.SphereGeometry(0.026 * S, 10, 8), matGlow, false);
        spotLens.scale.set(1, 1, 0.4);
        spotLens.position.set(-L.bodyW * 0.56, L.bodyY - 0.01 * S, 0.205 * S);
        chassisPivot.add(spotLens);

        makeStrutBetween(
            'drone_air_sensor_probe',
            [0.16 * S, L.bodyY + 0.01 * S, L.bodyD * 0.42],
            [0.18 * S, L.bodyY + 0.01 * S, L.bodyD * 0.59],
            [0.014 * S, 0.008 * S],
            matMetal,
            { embed: 0.02 * S, radialSeg: 8, parent: chassisPivot }
        );
    }

    // Standard Sockets & Analytical Colliders
    addSocket('turret_muzzle', gimbalPitch, [0, 0.006 * S, 0.145 * S], [0, 0, 0], { accepts: ['vfx_muzzle'] });
    addSocket('top_stack', chassisPivot, [0, L.lidarY + 0.075 * S, L.lidarZ], [0, 0, 0], { accepts: ['vfx_status'] });

    addAutoCollider([lowerPan, upperShell, batteryPack], { name: 'col_drone_chassis', type: 'box', parentNode: chassisPivot, layer: 'mechanism' });
    addAutoCollider(gimbalPitch, { name: 'col_drone_gimbal', type: 'sphere', parentNode: gimbalPitch, layer: 'mechanism' });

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