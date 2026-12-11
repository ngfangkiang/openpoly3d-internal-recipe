// Asset: quadcopter_drone | Pack: factory_pack | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16C_precision_machinery | Rig: rotary_mechanism
// 4x counter-rotating rotors, articulated 2-axis camera gimbal, hot-swap battery, optional prop guards

export const meta = {
    id: 'quadcopter_drone',
    name: 'Quadcopter Drone',
    pack: 'factory_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.72, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'aerial_recon', 'camera_gimbal'],
    sceneTags: ['drone', 'quadcopter', 'uav', 'robotics', 'factory', 'machinery', 'inspection'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'rescue_orange', options: ['rescue_orange', 'studio_white', 'tactical_slate'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bladeCount: { type: 'number', group: 'proportion', default: 2, min: 2, max: 4, step: 1 },
        hasPropGuards: { type: 'boolean', group: 'structure', default: true },
        hasPayloadGimbal: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Rescue Inspection UAV', values: { colorway: 'rescue_orange', accentColor: '', bladeCount: 2, hasPropGuards: true, hasPayloadGimbal: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Racer Frame', values: { colorway: 'studio_white', accentColor: '', bladeCount: 2, hasPropGuards: false, hasPayloadGimbal: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Heavy 4-Blade Industrial', values: { colorway: 'tactical_slate', accentColor: '', bladeCount: 4, hasPropGuards: true, hasPayloadGimbal: true, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Night Recon Drone', values: { colorway: 'rescue_orange', accentColor: '#00E5FF', bladeCount: 3, hasPropGuards: true, hasPayloadGimbal: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Stealth Tri-Blade Gimbal', values: { colorway: 'tactical_slate', accentColor: '#FF9E2C', bladeCount: 3, hasPropGuards: false, hasPayloadGimbal: true, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['drone_charging_pad', 'industrial_telemetry_console', 'autonomous_cargo_rover', 'factory_radar_beacon'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal,
        makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeLoftSurface,
        makeTaperedTube, makeRecessedPanel, makeCanvasDecal, mountSurfaceDecal,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addCollider, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['rescue_orange', 'studio_white', 'tactical_slate'], 'rescue_orange');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bladeCount = clampInt(options.bladeCount, 2, 4, 2);
    const hasPropGuards = options.hasPropGuards !== undefined ? Boolean(options.hasPropGuards) : true;
    const hasPayloadGimbal = options.hasPayloadGimbal !== undefined ? Boolean(options.hasPayloadGimbal) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, bladeCount, hasPropGuards, hasPayloadGimbal, nightMode, scale: S });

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
        rescue_orange: { primary: '#E86A28', carbon: '#2E343D', metal: '#B8C4D0', brass: '#D4A24C', tip: '#FF9E2C', glow: '#00E5FF', strobe: '#FF3B6B' },
        studio_white: { primary: '#E6ECF2', carbon: '#363D47', metal: '#C2CDD8', brass: '#CFA052', tip: '#2F6FD6', glow: '#00E5FF', strobe: '#FF3B6B' },
        tactical_slate: { primary: '#495361', carbon: '#232830', metal: '#9AA6B4', brass: '#C49545', tip: '#D9534F', glow: '#3FB950', strobe: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.rescue_orange;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        chassisY: 0.25 * S,
        bodyW: 0.27 * S,
        lowerH: 0.075 * S,
        bodyD: 0.42 * S,
        canopyH: 0.088 * S,
        armX: 0.39 * S,
        armZ: 0.37 * S,
        armY: 0.045 * S,
        rMotor: 0.046 * S,
        motorH: 0.072 * S,
        rotorY: 0.105 * S,
        rRotor: 0.215 * S,
        rGuard: 0.248 * S,
        skidX: 0.20 * S,
        skidDropY: 0.235 * S,
        skidHalfL: 0.27 * S,
        rSkid: 0.015 * S,
        rLens: 0.030 * S,
        bladeCount,
        hasPropGuards: hasPropGuards ? 1 : 0,
        hasPayloadGimbal: hasPayloadGimbal ? 1 : 0
    });

    const sm = roleProfile.smoothness || 2.45;
    const matPrimary = makeMat('mat_drone_primary', 'primary_surface', {
        color: pal.primary, roughness: 0.28, metalness: 0.12, clearcoat: 0.32, clearcoatRoughness: 0.22,
        microKind: 'panel_lines', weathering: 'subtle'
    });
    const matCarbon = makeMat('mat_drone_carbon', 'secondary_trim', {
        color: pal.carbon, roughness: 0.46, metalness: 0.30, hdrMetalness: 0.50,
        microKind: 'carbon_weave'
    });
    const matMetal = makeMat('mat_drone_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.90,
        microKind: 'metal'
    });
    const matBrass = makeMat('mat_drone_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matRotor = makeMat('mat_drone_rotor', 'secondary_trim', {
        color: '#262B33', roughness: 0.36, metalness: 0.18, aoAxis: 'radial_y'
    });
    const matRotorTip = makeMat('mat_drone_rotor_tip', 'cloth_accent', {
        color: pal.tip, roughness: 0.34, metalness: 0.08, aoAxis: 'radial_y'
    });
    const matRubber = makeMat('mat_drone_rubber', 'secondary_trim', {
        color: '#1C2026', roughness: 0.88, metalness: 0.02, microKind: 'rubber'
    });
    const matGlass = makeMat('mat_drone_glass', 'glass_clear', {
        color: '#162838', roughness: 0.09, metalness: 0.35, clearcoat: 0.75, clearcoatRoughness: 0.08
    });
    const matGlow = makeMat('mat_drone_led_nav', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });
    const matStrobe = makeMat('mat_drone_led_strobe', 'emissive_core', {
        color: pal.strobe, roughness: 0.14, metalness: 0.08,
        emissive: pal.strobe, emissiveIntensity: nightMode ? 1.55 : 0.30,
        dayEmissive: pal.strobe, dayEmissiveIntensity: 0.30,
        nightEmissive: pal.strobe, nightEmissiveIntensity: 1.55
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.rescue_orange;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_drone_primary) matByName.mat_drone_primary.color.set(p.primary);
        if (matByName.mat_drone_carbon) matByName.mat_drone_carbon.color.set(p.carbon);
        if (matByName.mat_drone_metal) matByName.mat_drone_metal.color.set(p.metal);
        if (matByName.mat_drone_brass) matByName.mat_drone_brass.color.set(p.brass);
        if (matByName.mat_drone_rotor_tip) matByName.mat_drone_rotor_tip.color.set(p.tip);
        if (matByName.mat_drone_led_nav) {
            matByName.mat_drone_led_nav.color.set(g);
            setDayEmissive(matByName.mat_drone_led_nav, g, 0.35);
            setNightEmissive(matByName.mat_drone_led_nav, g, 1.65);
        }
        if (matByName.mat_drone_led_strobe) {
            matByName.mat_drone_led_strobe.color.set(p.strobe);
            setDayEmissive(matByName.mat_drone_led_strobe, p.strobe, 0.30);
            setNightEmissive(matByName.mat_drone_led_strobe, p.strobe, 1.55);
        }
    });

    // Primary structural root
    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, L.chassisY, 0], {
        role: 'vehicle_body', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-25, 25], y: [-180, 180], z: [-25, 25] },
        idleMotion: { bobAmpMeters: 0.025, bobHz: 0.85 }
    }));

    // Lower carbon chassis frame
    const lowerTray = markNamedPart(makeMesh(
        'drone_lower_tray',
        bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW, L.lowerH, L.bodyD, 0.022 * S, 2, sm)),
        matCarbon
    ));
    lowerTray.position.set(0, 0, 0);
    chassisPivot.add(lowerTray);

    // Sculpted upper aero canopy shell (lofted along +Z)
    const canopyPath = [
        [0, L.lowerH * 0.32, -L.bodyD * 0.48],
        [0, L.lowerH * 0.40, -L.bodyD * 0.18],
        [0, L.lowerH * 0.42, L.bodyD * 0.14],
        [0, L.lowerH * 0.28, L.bodyD * 0.48]
    ];
    const canopyGeo = bakeConvexEdgeHighlight(makeLoftSurface(canopyPath, [
        { t: 0.0, profile: 'd_trim', scaleX: L.canopyH * 0.62, scaleY: L.bodyW * 0.38 },
        { t: 0.32, profile: 'd_trim', scaleX: L.canopyH * 1.05, scaleY: L.bodyW * 0.54 },
        { t: 0.68, profile: 'd_trim', scaleX: L.canopyH * 0.96, scaleY: L.bodyW * 0.50 },
        { t: 1.0, profile: 'd_trim', scaleX: L.canopyH * 0.46, scaleY: L.bodyW * 0.32 }
    ], { tubularSeg: 14, radialSeg: 14, normalHint: [0, 1, 0], binormalHint: [1, 0, 0], smoothCapNormals: true }));
    const upperCanopy = markNamedPart(makeMesh('drone_upper_canopy', canopyGeo, matPrimary));
    chassisPivot.add(upperCanopy);

    // Top avionics deck plate + 256px telemetry decal
    const deckPlate = markNamedPart(makeMesh(
        'drone_avionics_deck',
        makeRoundedBox(0.14 * S, 0.018 * S, 0.17 * S, 0.006 * S, 2, 2.5),
        matCarbon
    ));
    deckPlate.position.set(0, L.lowerH * 0.40 + L.canopyH * 0.98, -0.01 * S);
    chassisPivot.add(deckPlate);

    const matTopDecal = makeCanvasDecal('mat_drone_top_badge', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1E232B';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#D4A24C';
        ctx2d.lineWidth = 8;
        ctx2d.strokeRect(12, 12, w - 24, h - 24);
        ctx2d.fillStyle = '#E6ECF2';
        ctx2d.font = 'bold 46px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('UAV-04', w * 0.5, 86, w - 40);
        ctx2d.fillStyle = '#9AA6B4';
        ctx2d.font = 'bold 24px sans-serif';
        ctx2d.fillText('INSPECTION', w * 0.5, 124, w - 40);
        for (let b = 0; b < 4; b++) {
            ctx2d.fillStyle = b < 3 ? '#3FB950' : '#495361';
            ctx2d.fillRect(46 + b * 44, 154, 34, 24);
        }
        ctx2d.fillStyle = '#FF9E2C';
        for (let s = 0; s < 5; s++) {
            ctx2d.fillRect(28 + s * 42, 206, 24, 18);
        }
    }, { width: 256, height: 256, roughness: 0.35, metalness: 0.10, dayEmissive: glowHex, dayEmissiveIntensity: 0.15, nightEmissive: glowHex, nightEmissiveIntensity: 0.75 });
    mountSurfaceDecal('drone_top_decal', deckPlate, matTopDecal, [0.115 * S, 0.135 * S], {
        face: '+y', surfaceOffset: 0.0045 * S, parent: chassisPivot
    });

    // Side cooling intake recesses (+X / -X)
    for (const sx of [-1, 1]) {
        const intake = makeMesh(
            `drone_side_intake_${sx > 0 ? 'l' : 'r'}`,
            makeRecessedPanel(0.022 * S, 0.036 * S, 0.12 * S, 0.008 * S, 0.012 * S, 0.003 * S, { upAxis: sx > 0 ? '+x' : '-x' }),
            matMetal
        );
        intake.position.set(sx * (L.bodyW * 0.5 + 0.005 * S), 0.004 * S, 0.03 * S);
        chassisPivot.add(intake);
    }

    // Hero Asymmetry #1: Rear-left GPS antenna mast + ceramic puck (strictly inside rotor sweep clearance)
    const gpsMast = markNamedPart(makeMesh(
        'drone_gps_mast',
        makeLatheProfile([[0, 0], [0.014 * S, 0], [0.011 * S, 0.018 * S], [0.008 * S, 0.078 * S], [0, 0.078 * S]], 10),
        matMetal
    ));
    gpsMast.position.set(0.072 * S, L.lowerH * 0.42 + L.canopyH * 0.72, -0.115 * S);
    chassisPivot.add(gpsMast);
    const gpsPuck = makeMesh(
        'drone_gps_puck',
        makeLatheProfile([[0, 0], [0.032 * S, 0], [0.035 * S, 0.008 * S], [0.030 * S, 0.020 * S], [0, 0.022 * S]], 14),
        matPrimary
    );
    gpsPuck.position.set(0.072 * S, L.lowerH * 0.42 + L.canopyH * 0.72 + 0.072 * S, -0.115 * S);
    chassisPivot.add(gpsPuck);

    // Hero Asymmetry #2: Front-right air-data pitot probe
    const pitotGeo = makeLatheProfile([[0, 0], [0.009 * S, 0], [0.006 * S, 0.035 * S], [0.004 * S, 0.068 * S], [0, 0.072 * S]], 8);
    pitotGeo.rotateX(Math.PI * 0.5);
    const pitotProbe = makeMesh('drone_pitot_probe', pitotGeo, matBrass);
    pitotProbe.position.set(-0.088 * S, 0.014 * S, L.bodyD * 0.44);
    chassisPivot.add(pitotProbe);
    pitotGeo.dispose();

    // Front stereo obstacle-avoidance vision array (+Z)
    const noseVisor = markNamedPart(makeMesh(
        'drone_front_sensor_bar',
        makeRoundedBox(0.145 * S, 0.042 * S, 0.036 * S, 0.010 * S, 2, 2.5),
        matCarbon
    ));
    noseVisor.position.set(0, 0.010 * S, L.bodyD * 0.47);
    chassisPivot.add(noseVisor);

    const sensorLensGeo = makeLatheProfile([[0, 0], [0.015 * S, 0], [0.015 * S, 0.010 * S], [0.011 * S, 0.014 * S], [0, 0.015 * S]], 12);
    sensorLensGeo.rotateX(Math.PI * 0.5);
    for (const sx of [-1, 1]) {
        const ring = makeMesh(`drone_front_bezel_${sx > 0 ? 'l' : 'r'}`, new THREE.TorusGeometry(0.016 * S, 0.0035 * S, 6, 12), matMetal);
        ring.position.set(sx * 0.042 * S, 0.010 * S, L.bodyD * 0.47 + 0.019 * S);
        const lens = makeMesh(`drone_front_lens_${sx > 0 ? 'l' : 'r'}`, sensorLensGeo, matGlass);
        lens.position.set(sx * 0.042 * S, 0.010 * S, L.bodyD * 0.47 + 0.012 * S);
        chassisPivot.add(ring, lens);
    }
    sensorLensGeo.dispose();

    // Rear hot-swap battery pack & telemetry LEDs (-Z, back_34 focal detail)
    const batteryPack = markNamedPart(makeMesh(
        'drone_battery_pack',
        bakeConvexEdgeHighlight(makeRoundedBox(0.155 * S, 0.072 * S, 0.095 * S, 0.014 * S, 2, 2.5)),
        matCarbon
    ));
    batteryPack.position.set(0, 0.012 * S, -L.bodyD * 0.46);
    chassisPivot.add(batteryPack);

    const battGrip = makeMesh('drone_battery_grip', makeRoundedBox(0.105 * S, 0.022 * S, 0.024 * S, 0.006 * S, 1, 2.5), matRubber);
    battGrip.position.set(0, -0.012 * S, -L.bodyD * 0.46 - 0.044 * S);
    chassisPivot.add(battGrip);

    for (const sx of [-1, 1]) {
        const latch = makeMesh(`drone_battery_latch_${sx > 0 ? 'l' : 'r'}`, makeRoundedBox(0.018 * S, 0.036 * S, 0.020 * S, 0.004 * S, 1, 2.5), matBrass);
        latch.position.set(sx * 0.080 * S, 0.012 * S, -L.bodyD * 0.46 - 0.012 * S);
        chassisPivot.add(latch);
    }

    const ledDotGeo = makeRoundedBox(0.014 * S, 0.010 * S, 0.010 * S, 0.003 * S, 1, 2.4);
    for (let i = 0; i < 4; i++) {
        const dot = makeMesh(`drone_battery_led_${i + 1}`, ledDotGeo, i < 3 ? matGlow : matStrobe, false);
        dot.position.set((-0.036 + i * 0.024) * S, 0.026 * S, -L.bodyD * 0.46 - 0.047 * S);
        chassisPivot.add(dot);
    }
    ledDotGeo.dispose();

    // Landing skids + angled struts (ground contact at y = 0 after bottom-only align)
    for (const sx of [-1, 1]) {
        const sideTag = sx > 0 ? 'l' : 'r';
        const skidPts = [
            [sx * L.skidX, -L.skidDropY + 0.032 * S, -L.skidHalfL],
            [sx * L.skidX, -L.skidDropY, -L.skidHalfL * 0.72],
            [sx * L.skidX, -L.skidDropY, L.skidHalfL * 0.72],
            [sx * L.skidX, -L.skidDropY + 0.036 * S, L.skidHalfL]
        ];
        const skidMesh = markNamedPart(makeMesh(
            `drone_landing_skid_${sideTag}`,
            makeTaperedTube(skidPts, L.rSkid, 14, 10, { capEnds: true }),
            matCarbon
        ));
        chassisPivot.add(skidMesh);

        for (const sz of [-1, 1]) {
            const zTag = sz > 0 ? 'f' : 'b';
            makeStrutBetween(
                `drone_skid_strut_${sideTag}_${zTag}`,
                [sx * (L.bodyW * 0.36), -L.lowerH * 0.35, sz * 0.115 * S],
                [sx * L.skidX, -L.skidDropY + 0.002 * S, sz * 0.145 * S],
                [0.013 * S, 0.011 * S],
                matMetal,
                { embed: 0.016 * S, radialSeg: 8, parent: chassisPivot }
            );
            const pad = makeMesh(
                `drone_skid_pad_${sideTag}_${zTag}`,
                makeLatheProfile([[0, -0.022 * S], [L.rSkid * 1.38, -0.022 * S], [L.rSkid * 1.38, 0.022 * S], [0, 0.022 * S]], 10),
                matRubber
            );
            pad.rotation.x = Math.PI * 0.5;
            pad.position.set(sx * L.skidX, -L.skidDropY, sz * 0.175 * S);
            chassisPivot.add(pad);
        }
    }

    // Shared rotor blade & tip geometry (sculpted tapered propeller blades)
    const bladeLen = L.rRotor * 0.86;
    const bladeShape = [
        [0.018 * S, -0.010 * S],
        [bladeLen * 0.35, -0.018 * S],
        [bladeLen * 0.82, -0.015 * S],
        [bladeLen, -0.007 * S],
        [bladeLen, 0.007 * S],
        [bladeLen * 0.82, 0.015 * S],
        [bladeLen * 0.35, 0.018 * S],
        [0.018 * S, 0.010 * S]
    ];
    const bladeGeo = makeBeveledExtrude(bladeShape, 0.007 * S, 0.002 * S, { axis: 'y', bevelSegments: 1 });
    bladeGeo.rotateX(0.14);

    const tipShape = [
        [bladeLen * 0.84, -0.014 * S],
        [L.rRotor, -0.006 * S],
        [L.rRotor, 0.006 * S],
        [bladeLen * 0.84, 0.014 * S]
    ];
    const tipGeo = makeBeveledExtrude(tipShape, 0.0085 * S, 0.0018 * S, { axis: 'y', bevelSegments: 1 });
    tipGeo.rotateX(0.14);

    const motorGeo = makeLatheProfile([
        [0, 0],
        [L.rMotor * 0.84, 0],
        [L.rMotor * 0.96, 0.012 * S],
        [L.rMotor * 0.96, L.motorH * 0.42],
        [L.rMotor * 1.04, L.motorH * 0.52],
        [L.rMotor * 1.04, L.motorH * 0.88],
        [L.rMotor * 0.78, L.motorH],
        [0, L.motorH]
    ], 14);
    const statorBandGeo = makeLatheProfile([
        [0, 0],
        [L.rMotor * 1.06, 0],
        [L.rMotor * 1.06, L.motorH * 0.24],
        [0, L.motorH * 0.24]
    ], 14);
    const spinnerGeo = makeLatheProfile([
        [0, -0.008 * S],
        [0.026 * S, -0.008 * S],
        [0.025 * S, 0.008 * S],
        [0.014 * S, 0.026 * S],
        [0, 0.032 * S]
    ], 12);

    // 4 Outrigger arms, CNC folding knuckles, motor nacelles, counter-rotating rotors & optional prop guards
    const ARM_DEFS = [
        { tag: 'fl', pivotName: 'rotor_pivot', sx: 1, sz: 1, spinDir: 1, isFront: true },
        { tag: 'fr', pivotName: 'rotor_fr_pivot', sx: -1, sz: 1, spinDir: -1, isFront: true },
        { tag: 'rl', pivotName: 'rotor_rl_pivot', sx: 1, sz: -1, spinDir: -1, isFront: false },
        { tag: 'rr', pivotName: 'rotor_rr_pivot', sx: -1, sz: -1, spinDir: 1, isFront: false }
    ];

    for (let idx = 0; idx < ARM_DEFS.length; idx++) {
        const a = ARM_DEFS[idx];
        const rootPos = [a.sx * (L.bodyW * 0.42), 0.010 * S, a.sz * (L.bodyD * 0.34)];
        const tipPos = [a.sx * L.armX, L.armY, a.sz * L.armZ];

        // Outrigger boom strut
        makeStrutBetween(
            `drone_arm_${a.tag}`,
            rootPos,
            tipPos,
            [0.024 * S, 0.019 * S],
            matCarbon,
            { embed: 0.025 * S, radialSeg: 10, parent: chassisPivot }
        );

        // CNC folding hinge knuckle at arm root
        const knuckle = makeMesh(`drone_hinge_${a.tag}`, makeRoundedBox(0.056 * S, 0.048 * S, 0.056 * S, 0.010 * S, 1, 2.5), matMetal);
        knuckle.position.set(a.sx * (L.bodyW * 0.48), 0.012 * S, a.sz * (L.bodyD * 0.38));
        chassisPivot.add(knuckle);

        const hingePin = makeMesh(`drone_hinge_pin_${a.tag}`, makeLatheProfile([[0, -0.028 * S], [0.011 * S, -0.028 * S], [0.011 * S, 0.028 * S], [0, 0.028 * S]], 8), matBrass);
        hingePin.position.set(a.sx * (L.bodyW * 0.48), 0.012 * S, a.sz * (L.bodyD * 0.38));
        chassisPivot.add(hingePin);

        // Motor nacelle housing + copper stator band
        const motorPod = markNamedPart(makeMesh(`drone_motor_${a.tag}`, motorGeo, matCarbon));
        motorPod.position.set(tipPos[0], tipPos[1] - L.motorH * 0.35, tipPos[2]);
        chassisPivot.add(motorPod);

        const statorBand = makeMesh(`drone_stator_${a.tag}`, statorBandGeo, matBrass);
        statorBand.position.set(tipPos[0], tipPos[1] - L.motorH * 0.08, tipPos[2]);
        chassisPivot.add(statorBand);

        // Underside LED navigation beacon
        const navLed = makeMesh(`drone_nav_led_${a.tag}`, new THREE.SphereGeometry(0.016 * S, 8, 6), a.isFront ? matGlow : matStrobe, false);
        navLed.position.set(tipPos[0], tipPos[1] - L.motorH * 0.42, tipPos[2]);
        chassisPivot.add(navLed);

        // Spinning rotor pivot (strictly centered at [0, 0, 0] local)
        const rotorPivot = markNamedPart(mountPivotAtLocal(a.pivotName, chassisPivot, [tipPos[0], L.rotorY, tipPos[2]], {
            role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
            limitsDeg: { y: [-360, 360] },
            idleMotion: { spinRpm: a.spinDir * 180, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
        }));

        rotorPivot.add(makeMesh(`drone_spinner_${a.tag}`, spinnerGeo, matMetal));

        for (let b = 0; b < bladeCount; b++) {
            const ang = (b * Math.PI * 2) / bladeCount;
            const bladeGroup = new THREE.Group();
            bladeGroup.rotation.y = ang;
            const bladeMesh = makeMesh(`drone_blade_${a.tag}_${b + 1}`, bladeGeo, matRotor);
            const tipMesh = makeMesh(`drone_blade_tip_${a.tag}_${b + 1}`, tipGeo, matRotorTip);
            bladeGroup.add(bladeMesh, tipMesh);
            rotorPivot.add(bladeGroup);
        }

        // Thruster downwash VFX socket under each rotor
        addSocket(`thruster_fx_${idx + 1}`, rotorPivot, [0, -0.02 * S, 0], [Math.PI, 0, 0], { accepts: ['vfx_thruster'] });

        // Optional protective prop guards (structure knob)
        if (hasPropGuards) {
            const outAngle = Math.atan2(a.sz * L.armZ, a.sx * L.armX);
            const guardPts = [];
            const arcSegs = 12;
            const halfSpan = Math.PI * 0.68;
            for (let g = 0; g <= arcSegs; g++) {
                const theta = outAngle - halfSpan + (g / arcSegs) * (halfSpan * 2);
                guardPts.push([
                    tipPos[0] + Math.cos(theta) * L.rGuard,
                    L.rotorY + 0.004 * S,
                    tipPos[2] + Math.sin(theta) * L.rGuard
                ]);
            }
            const guardArc = makeMesh(
                `drone_prop_guard_${a.tag}`,
                makeTaperedTube(guardPts, 0.011 * S, 16, 8, { capEnds: true }),
                matPrimary
            );
            chassisPivot.add(guardArc);

            for (const offsetAng of [-halfSpan * 0.72, halfSpan * 0.72]) {
                const theta = outAngle + offsetAng;
                const endPt = [
                    tipPos[0] + Math.cos(theta) * L.rGuard,
                    L.rotorY + 0.002 * S,
                    tipPos[2] + Math.sin(theta) * L.rGuard
                ];
                makeStrutBetween(
                    `drone_guard_strut_${a.tag}_${offsetAng > 0 ? 'a' : 'b'}`,
                    [tipPos[0], tipPos[1] + 0.006 * S, tipPos[2]],
                    endPt,
                    [0.009 * S, 0.008 * S],
                    matCarbon,
                    { embed: 0.012 * S, radialSeg: 6, parent: chassisPivot }
                );
            }
        }
    }

    bladeGeo.dispose();
    tipGeo.dispose();
    motorGeo.dispose();
    statorBandGeo.dispose();
    spinnerGeo.dispose();

    // Underside Payload: 2-Axis Stabilized Camera Gimbal OR Compact Belly LiDAR Pod (structure knob)
    if (hasPayloadGimbal) {
        const damperPlate = makeMesh('drone_gimbal_plate', makeRoundedBox(0.11 * S, 0.016 * S, 0.11 * S, 0.005 * S, 1, 2.5), matMetal);
        damperPlate.position.set(0, -L.lowerH * 0.5 - 0.010 * S, 0.105 * S);
        chassisPivot.add(damperPlate);

        const damperBallGeo = new THREE.SphereGeometry(0.012 * S, 8, 6);
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const ball = makeMesh(`drone_damper_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, damperBallGeo, matRubber);
                ball.position.set(sx * 0.040 * S, -L.lowerH * 0.5 - 0.004 * S, 0.105 * S + sz * 0.038 * S);
                chassisPivot.add(ball);
            }
        }
        damperBallGeo.dispose();

        const gimbalYaw = markNamedPart(mountPivotAtLocal('gimbal_yaw_pivot', chassisPivot, [0, -L.lowerH * 0.5 - 0.020 * S, 0.105 * S], {
            role: 'turret_yaw', order: 'YXZ', axes: ['y'], limitsDeg: { y: [-120, 120] }
        }));

        const yokeTop = makeMesh('drone_gimbal_yoke_top', makeRoundedBox(0.098 * S, 0.018 * S, 0.044 * S, 0.005 * S, 1, 2.5), matMetal);
        yokeTop.position.set(0, -0.012 * S, 0);
        gimbalYaw.add(yokeTop);

        for (const sx of [-1, 1]) {
            const yokeArm = makeMesh(`drone_gimbal_yoke_${sx > 0 ? 'l' : 'r'}`, makeRoundedBox(0.016 * S, 0.072 * S, 0.032 * S, 0.004 * S, 1, 2.5), matMetal);
            yokeArm.position.set(sx * 0.044 * S, -0.048 * S, 0);
            gimbalYaw.add(yokeArm);
        }

        const gimbalPitch = markNamedPart(mountPivotAtLocal('gimbal_pitch_pivot', gimbalYaw, [0, -0.074 * S, 0], {
            role: 'barrel_pitch', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-90, 25] }
        }));

        const camBody = markNamedPart(makeMesh(
            'drone_camera_body',
            bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.064 * S, 0.078 * S, 0.014 * S, 2, 2.5)),
            matCarbon
        ));
        gimbalPitch.add(camBody);

        const barrelGeo = makeLatheProfile([
            [0, 0],
            [L.rLens * 1.05, 0],
            [L.rLens * 1.05, 0.016 * S],
            [L.rLens * 0.94, 0.022 * S],
            [L.rLens * 0.94, 0.042 * S],
            [L.rLens * 0.80, 0.042 * S],
            [0, 0.036 * S]
        ], 14);
        barrelGeo.rotateX(Math.PI * 0.5);
        const camBarrel = makeMesh('drone_camera_barrel', barrelGeo, matMetal);
        camBarrel.position.set(0, 0, 0.032 * S);
        gimbalPitch.add(camBarrel);
        barrelGeo.dispose();

        const focusRing = makeMesh('drone_camera_focus_ring', new THREE.TorusGeometry(L.rLens * 0.96, 0.0045 * S, 6, 14), matBrass);
        focusRing.position.set(0, 0, 0.056 * S);
        gimbalPitch.add(focusRing);

        const glassGeo = makeLatheProfile([[0, 0], [L.rLens * 0.78, 0], [L.rLens * 0.72, 0.008 * S], [0, 0.011 * S]], 12);
        glassGeo.rotateX(Math.PI * 0.5);
        const camGlass = makeMesh('drone_camera_lens', glassGeo, matGlass);
        camGlass.position.set(0, 0, 0.068 * S);
        gimbalPitch.add(camGlass);
        glassGeo.dispose();

        const tallyLed = makeMesh('drone_camera_tally', new THREE.SphereGeometry(0.006 * S, 6, 6), matStrobe, false);
        tallyLed.position.set(0.022 * S, 0.020 * S, 0.039 * S);
        gimbalPitch.add(tallyLed);
    } else {
        const lidarPod = markNamedPart(makeMesh(
            'drone_belly_lidar_pod',
            makeLatheProfile([[0, -0.038 * S], [0.036 * S, -0.034 * S], [0.048 * S, -0.016 * S], [0.052 * S, 0], [0, 0]], 14),
            matMetal
        ));
        lidarPod.position.set(0, -L.lowerH * 0.48, 0.08 * S);
        chassisPivot.add(lidarPod);

        const lidarGlass = makeMesh('drone_belly_lidar_glass', new THREE.SphereGeometry(0.026 * S, 10, 8), matGlass);
        lidarGlass.scale.set(1, 0.55, 1);
        lidarGlass.position.set(0, -L.lowerH * 0.48 - 0.032 * S, 0.08 * S);
        chassisPivot.add(lidarGlass);
    }

    // Standard semantic sockets & analytical colliders
    addSocket('top_stack', chassisPivot, [0, L.lowerH * 0.40 + L.canopyH * 1.08, -0.01 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('underbarrel_slot', chassisPivot, [0, -L.lowerH * 0.5 - 0.02 * S, 0.105 * S], [0, 0, 0], { accepts: ['prop_small', 'tool'] });

    addCollider({
        name: 'col_drone_fuselage',
        type: 'box',
        parentNode: chassisPivot,
        center: [0, -0.06 * S, 0],
        halfExtents: [L.skidX + 0.03 * S, 0.19 * S, L.skidHalfL + 0.03 * S],
        layer: 'mechanism'
    });
    const rotorSpanX = L.armX + (hasPropGuards ? L.rGuard : L.rRotor);
    const rotorSpanZ = L.armZ + (hasPropGuards ? L.rGuard : L.rRotor);
    addCollider({
        name: 'col_drone_rotor_plane',
        type: 'box',
        parentNode: chassisPivot,
        center: [0, L.rotorY, 0],
        halfExtents: [rotorSpanX, 0.055 * S, rotorSpanZ],
        layer: 'mechanism'
    });
    addAutoCollider(chassisPivot, { name: 'col_drone_overall', type: 'box', parentNode: chassisPivot, layer: 'mechanism' });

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