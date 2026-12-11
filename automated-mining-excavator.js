// Asset: automated_mining_excavator | Pack: construction | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16A_wheeled_aircraft | Rig: wheeled_vehicle | Tracked Autonomous Excavator
export const meta = {
    id: 'automated_mining_excavator',
    name: 'Automated Mining Excavator',
    pack: 'construction',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.8, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['driveable_vehicle', 'excavator_arm', 'autonomous_sensor'],
    sceneTags: ['excavator', 'mining', 'automated', 'construction', 'tracked', 'industrial', 'hydraulic'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'hazard_yellow', options: ['hazard_yellow', 'ore_crimson', 'arctic_cobalt'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        boomLength: { type: 'number', group: 'proportion', default: 2.35, min: 1.95, max: 2.75, step: 0.2 },
        hasLidarMast: { type: 'boolean', group: 'structure', default: true },
        armPose: { type: 'number', group: 'state', default: 0.25, min: 0.0, max: 1.0, step: 0.25 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Hazard Yellow Autonomous',
            values: { colorway: 'hazard_yellow', accentColor: '', boomLength: 2.35, hasLidarMast: true, armPose: 0.25, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Tunnel Rig',
            values: { colorway: 'ore_crimson', accentColor: '', boomLength: 1.95, hasLidarMast: false, armPose: 0.0, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Heavy Deep-Pit Excavator',
            values: { colorway: 'hazard_yellow', accentColor: '', boomLength: 2.75, hasLidarMast: true, armPose: 0.75, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Night Shift Autonomous',
            values: { colorway: 'arctic_cobalt', accentColor: '#00E5FF', boomLength: 2.55, hasLidarMast: true, armPose: 0.5, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Low-Profile Ore Digger',
            values: { colorway: 'ore_crimson', accentColor: '#FF9E2C', boomLength: 2.15, hasLidarMast: false, armPose: 1.0, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['autonomous_ore_haul_truck', 'mobile_rock_crusher', 'mining_telemetry_beacon_tower', 'hydraulic_drill_rig'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeOffsetGroup, mountPivotAtLocal,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile, makeStrutBetween,
        buildTrackAssembly, buildTelescopingPiston,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['hazard_yellow', 'ore_crimson', 'arctic_cobalt'], 'hazard_yellow');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const boomLength = clamp(options.boomLength, 1.95, 2.75, 2.35);
    const hasLidarMast = options.hasLidarMast !== undefined ? Boolean(options.hasLidarMast) : true;
    const armPose = clamp(options.armPose, 0.0, 1.0, 0.25);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, boomLength, hasLidarMast, armPose, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        hazard_yellow: { body: '#E8A820', accentPlate: '#D48C14', frame: '#2B313A', steel: '#6C7582', glow: '#00E5FF' },
        ore_crimson: { body: '#C93B4B', accentPlate: '#9E2A38', frame: '#262B33', steel: '#7A8390', glow: '#FF9E2C' },
        arctic_cobalt: { body: '#2F6FD6', accentPlate: '#2252A3', frame: '#222832', steel: '#8B97A6', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.hazard_yellow;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        smooth: roleProfile.smoothness || 2.35,
        trackHalfX: 1.02 * S,
        trackW: 0.48 * S,
        trackZFront: 1.32 * S,
        trackZRear: -1.32 * S,
        rSprocket: 0.36 * S,
        rRoller: 0.14 * S,
        beltThick: 0.06 * S,
        trackCenterY: 0.42 * S,
        carbodyY: 0.56 * S,
        carbodyW: 1.48 * S,
        carbodyH: 0.34 * S,
        carbodyD: 1.68 * S,
        rSlew: 0.68 * S,
        slewH: 0.24 * S,
        slewTopY: 0.95 * S,
        houseW: 2.04 * S,
        houseH: 0.72 * S,
        houseD: 2.18 * S,
        boomFootY: 0.54 * S,
        boomFootZ: 0.56 * S,
        boomLen: boomLength * S,
        boomTipY: 0.16 * S,
        stickLen: boomLength * 0.60 * S,
        bucketW: 0.88 * S,
        rPin: 0.055 * S,
        rLidar: 0.14 * S,
        rExhaust: 0.055 * S,
        boomRestPitch: -(0.68 - armPose * 0.22),
        stickRestPitch: 0.30 - armPose * 0.60,
        bucketRestPitch: 0.42 - armPose * 0.82
    });

    const matBody = makeMat('mat_exc_body', 'primary_surface', {
        color: pal.body, roughness: 0.30, metalness: 0.18, hdrClearcoat: 0.55,
        microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
    });
    const matAccentPlate = makeMat('mat_exc_accent', 'primary_surface', {
        color: pal.accentPlate, roughness: 0.38, metalness: 0.22, hdrClearcoat: 0.35
    });
    const matFrame = makeMat('mat_exc_frame', 'secondary_trim', {
        color: pal.frame, roughness: 0.58, metalness: 0.36, hdrMetalness: 0.74
    });
    const matTrackBelt = makeMat('mat_exc_track_belt', 'secondary_trim', {
        color: '#1F2329', roughness: 0.88, metalness: 0.06, microKind: 'rubber', aoAxis: 'radial_x'
    });
    const matTrackPad = makeMat('mat_exc_track_pad', 'metal_hardware', {
        color: '#3B424D', roughness: 0.62, metalness: 0.44, hdrMetalness: 0.78, aoAxis: 'radial_x'
    });
    const matSteel = makeMat('mat_exc_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.34, metalness: 0.52, hdrMetalness: 0.86
    });
    const matSprocket = makeMat('mat_exc_sprocket', 'metal_hardware', {
        color: '#4F5763', roughness: 0.38, metalness: 0.50, hdrMetalness: 0.84, aoAxis: 'radial_x'
    });
    const matChrome = makeMat('mat_exc_chrome', 'metal_hardware', {
        color: '#D8E2EC', roughness: 0.16, metalness: 0.58, hdrMetalness: 0.94
    });
    const matLidarDrum = makeMat('mat_exc_lidar_drum', 'metal_hardware', {
        color: '#232933', roughness: 0.24, metalness: 0.50, hdrMetalness: 0.85, aoAxis: 'radial_y'
    });
    const matSensorGlass = makeMat('mat_exc_sensor_glass', 'glass_clear', {
        color: '#203E52', roughness: 0.10, metalness: 0.22,
        transparent: true, opacity: 0.62, side: THREE.FrontSide, depthWrite: false
    });
    const matGlow = makeMat('mat_exc_telemetry', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.32,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.32,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matWorkLight = makeMat('mat_exc_worklight', 'emissive_core', {
        color: '#FFE4A8', roughness: 0.12, metalness: 0.05,
        emissive: '#FFE4A8', emissiveIntensity: nightMode ? 1.65 : 0.28,
        dayEmissive: '#FFE4A8', dayEmissiveIntensity: 0.28,
        nightEmissive: '#FFE4A8', nightEmissiveIntensity: 1.65, nightUseAccent: false
    });
    const matTailLight = makeMat('mat_exc_taillight', 'emissive_core', {
        color: '#FF3B4E', roughness: 0.14, metalness: 0.05,
        emissive: '#FF3B4E', emissiveIntensity: nightMode ? 1.45 : 0.25,
        dayEmissive: '#FF3B4E', dayEmissiveIntensity: 0.25,
        nightEmissive: '#FF3B4E', nightEmissiveIntensity: 1.45, nightUseAccent: false
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.hazard_yellow;
        const gHex = rHex(applied.accentColor, p.glow);
        if (matByName.mat_exc_body) matByName.mat_exc_body.color.set(p.body);
        if (matByName.mat_exc_accent) matByName.mat_exc_accent.color.set(p.accentPlate);
        if (matByName.mat_exc_frame) matByName.mat_exc_frame.color.set(p.frame);
        if (matByName.mat_exc_steel) matByName.mat_exc_steel.color.set(p.steel);
        if (matByName.mat_exc_telemetry) {
            matByName.mat_exc_telemetry.color.set(gHex);
            setDayEmissive(matByName.mat_exc_telemetry, gHex, 0.32);
            setNightEmissive(matByName.mat_exc_telemetry, gHex, 1.55);
        }
    });

    // ---- 1. Single-Root Undercarriage (chassis_pivot) ----
    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, 0, 0], {
        role: 'vehicle_chassis', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-5, 5], z: [-5, 5] }
    }));

    const carbody = markNamedPart(makeMesh(
        'exc_carbody',
        bakeConvexEdgeHighlight(makeRoundedBox(L.carbodyW, L.carbodyH, L.carbodyD, 0.04 * S, 2, L.smooth)),
        matFrame
    ));
    carbody.position.set(0, L.carbodyY, 0);
    chassisPivot.add(carbody);

    const slewPedestalGeo = makeLatheProfile([
        [0, 0], [L.rSlew * 1.06, 0], [L.rSlew * 1.06, 0.07 * S],
        [L.rSlew * 0.94, 0.09 * S], [L.rSlew * 0.94, L.slewH - 0.04 * S],
        [L.rSlew * 1.02, L.slewH], [0, L.slewH]
    ], 24);
    const slewPedestal = markNamedPart(makeMesh('exc_slew_ring_pedestal', slewPedestalGeo, matSteel));
    slewPedestal.position.set(0, L.slewTopY - L.slewH, 0);
    chassisPivot.add(slewPedestal);
    slewPedestalGeo.dispose();

    const trackNodes = [carbody];
    const sprocketGeo = makeLatheProfile([
        [0, -0.16 * S], [L.rSprocket * 0.92, -0.16 * S], [L.rSprocket * 0.96, -0.10 * S],
        [L.rSprocket * 0.96, 0.10 * S], [L.rSprocket * 0.92, 0.16 * S], [0, 0.16 * S]
    ], 16);
    sprocketGeo.rotateZ(Math.PI * 0.5);
    const rollerGeo = makeLatheProfile([
        [0, -0.14 * S], [L.rRoller, -0.14 * S], [L.rRoller, 0.14 * S], [0, 0.14 * S]
    ], 12);
    rollerGeo.rotateZ(Math.PI * 0.5);

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const tx = sgn * L.trackHalfX;
        const trackAsm = buildTrackAssembly(
            `exc_track_${side}`, chassisPivot,
            L.trackZFront, L.trackZRear, L.trackCenterY,
            L.rSprocket, L.trackW, L.beltThick, 12,
            matTrackBelt, matTrackPad
        );
        trackAsm.position.set(tx, 0, 0);
        trackNodes.push(trackAsm);

        const beam = makeMesh(
            `exc_track_frame_${side}`,
            bakeConvexEdgeHighlight(makeRoundedBox(L.trackW * 0.62, 0.32 * S, (L.trackZFront - L.trackZRear) * 0.96, 0.03 * S, 2, L.smooth)),
            matFrame
        );
        beam.position.set(tx, L.trackCenterY + 0.02 * S, 0);
        chassisPivot.add(beam);

        const guard = makeMesh(
            `exc_rock_guard_${side}`,
            makeRoundedBox(0.06 * S, 0.20 * S, (L.trackZFront - L.trackZRear) * 0.68, 0.015 * S, 1, 2.5),
            matBody
        );
        guard.position.set(tx + sgn * (L.trackW * 0.34), L.trackCenterY - 0.06 * S, 0);
        chassisPivot.add(guard);

        for (const [endTag, zEnd] of [['f', L.trackZFront], ['r', L.trackZRear]]) {
            const wPivot = mountPivotAtLocal(`wheel_${endTag}${side}_pivot`, chassisPivot, [tx, L.trackCenterY, zEnd], {
                role: 'wheel_roll', axes: ['x'], limitsDeg: { x: [-360, 360] }
            });
            wPivot.add(makeMesh(`exc_sprocket_${endTag}${side}`, sprocketGeo, matSprocket));
        }

        for (let r = 0; r < 4; r++) {
            const rz = -0.84 * S + r * 0.56 * S;
            const roller = makeMesh(`exc_lower_roller_${side}_${r + 1}`, rollerGeo, matSprocket);
            roller.position.set(tx, L.trackCenterY - L.rSprocket + L.rRoller + 0.02 * S, rz);
            chassisPivot.add(roller);
        }
        for (let c = 0; c < 2; c++) {
            const cz = -0.48 * S + c * 0.96 * S;
            const carrier = makeMesh(`exc_carrier_roller_${side}_${c + 1}`, rollerGeo, matSprocket);
            carrier.position.set(tx, L.trackCenterY + L.rSprocket - L.rRoller * 0.65, cz);
            chassisPivot.add(carrier);
        }

        makeStrutBetween(
            `exc_crossbeam_f_${side}`,
            [sgn * 0.45 * S, L.carbodyY - 0.04 * S, 0.54 * S],
            [tx, L.trackCenterY + 0.04 * S, 0.54 * S],
            0.095 * S, matFrame, { embed: 0.03 * S, parent: chassisPivot }
        );
        makeStrutBetween(
            `exc_crossbeam_r_${side}`,
            [sgn * 0.45 * S, L.carbodyY - 0.04 * S, -0.54 * S],
            [tx, L.trackCenterY + 0.04 * S, -0.54 * S],
            0.095 * S, matFrame, { embed: 0.03 * S, parent: chassisPivot }
        );
    }
    sprocketGeo.dispose();
    rollerGeo.dispose();

    // Front Dozer / Stabilizer Blade (articulated + hydraulic pistons)
    const bladePivot = markNamedPart(mountPivotAtLocal('blade_pivot', chassisPivot, [0, 0.34 * S, L.trackZFront + 0.08 * S], {
        role: 'dozer_blade', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-18, 12] }
    }));
    const bladeOffset = makeOffsetGroup(bladePivot, 'blade_offset', { rot: [-0.06, 0, 0] });
    const bladeProfile = [
        [0, 0], [0.16 * S, 0], [0.22 * S, 0.08 * S],
        [0.14 * S, 0.24 * S], [0.20 * S, 0.42 * S],
        [0.06 * S, 0.44 * S], [-0.02 * S, 0.22 * S]
    ];
    const bladeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(bladeProfile, L.trackHalfX * 2.18, 0.018 * S, { axis: 'x', bevelSegments: 1 }));
    const bladeMesh = markNamedPart(makeMesh('exc_dozer_blade', bladeGeo, matBody));
    bladeMesh.position.set(0, -0.22 * S, 0.44 * S);
    bladeOffset.add(bladeMesh);
    bladeGeo.dispose();

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        makeStrutBetween(
            `exc_blade_arm_${tag}`,
            [sgn * 0.62 * S, 0, -0.02 * S],
            [sgn * 0.68 * S, -0.10 * S, 0.48 * S],
            0.062 * S, matFrame, { embed: 0.03 * S, parent: bladeOffset }
        );
        buildTelescopingPiston(
            `blade_piston_${tag}`,
            chassisPivot, [sgn * 0.48 * S, L.carbodyY + 0.06 * S, L.carbodyD * 0.44],
            bladeOffset, [sgn * 0.52 * S, 0.14 * S, 0.48 * S],
            [0.042 * S, 0.024 * S],
            { cylinder: matFrame, rod: matChrome },
            { embed: 0.02 * S, maxStrokeRatio: 1.8 }
        );
    }

    // ---- 2. Rotating Upper House (turret_pivot) ----
    const turretPivot = markNamedPart(mountPivotAtLocal('turret_pivot', chassisPivot, [0, L.slewTopY, 0], {
        role: 'turret_yaw', order: 'YXZ', axes: ['y'], limitsDeg: { y: [-360, 360] }
    }));

    const deckSlab = markNamedPart(makeMesh(
        'exc_turret_deck',
        bakeConvexEdgeHighlight(makeRoundedBox(L.houseW, 0.18 * S, L.houseD, 0.035 * S, 2, L.smooth)),
        matFrame
    ));
    deckSlab.position.set(0, 0.08 * S, -0.14 * S);
    turretPivot.add(deckSlab);

    const counterweight = markNamedPart(makeMesh(
        'exc_counterweight',
        bakeConvexEdgeHighlight(makeRoundedBox(L.houseW * 0.98, 0.72 * S, 0.76 * S, 0.08 * S, 2, L.smooth)),
        matBody
    ));
    counterweight.position.set(0, 0.48 * S, -0.96 * S);
    turretPivot.add(counterweight);

    const cwTrim = makeMesh(
        'exc_counterweight_bumper',
        makeRoundedBox(L.houseW * 0.94, 0.16 * S, 0.14 * S, 0.03 * S, 2, L.smooth),
        matFrame
    );
    cwTrim.position.set(0, 0.24 * S, -1.32 * S);
    turretPivot.add(cwTrim);

    // Center Spine & Boom Foot Pedestal (X in [-0.30*S, +0.30*S])
    const centerSpine = makeMesh(
        'exc_center_spine',
        bakeConvexEdgeHighlight(makeRoundedBox(0.60 * S, 0.62 * S, 1.32 * S, 0.04 * S, 2, L.smooth)),
        matAccentPlate
    );
    centerSpine.position.set(0, 0.44 * S, 0.02 * S);
    turretPivot.add(centerSpine);

    for (const sgn of [-1, 1]) {
        const ear = makeMesh(
            `exc_boom_ear_${sgn > 0 ? 'l' : 'r'}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.08 * S, 0.48 * S, 0.56 * S, 0.02 * S, 1, 2.5)),
            matFrame
        );
        ear.position.set(sgn * 0.26 * S, 0.46 * S, 0.56 * S);
        turretPivot.add(ear);
    }

    // Left (+X) Autonomous AI Compute & Optical Sensor Pod (Hero Asymmetry)
    const aiPod = markNamedPart(makeMesh(
        'exc_autonomous_pod',
        bakeConvexEdgeHighlight(makeRoundedBox(0.68 * S, 0.78 * S, 1.48 * S, 0.06 * S, 2, L.smooth)),
        matBody
    ));
    aiPod.position.set(0.66 * S, 0.52 * S, 0.16 * S);
    turretPivot.add(aiPod);

    const sensorVisorBezel = makeMesh(
        'exc_sensor_visor_bezel',
        makeRecessedPanel(0.54 * S, 0.36 * S, 0.10 * S, 0.036 * S, 0.055 * S, 0.010 * S),
        matFrame
    );
    sensorVisorBezel.position.set(0.66 * S, 0.62 * S, 0.90 * S);
    turretPivot.add(sensorVisorBezel);

    const sensorVisorGlass = makeMesh(
        'exc_sensor_visor_glass',
        makeRoundedBox(0.46 * S, 0.28 * S, 0.03 * S, 0.012 * S, 1, 2.6),
        matSensorGlass, false
    );
    sensorVisorGlass.position.set(0.66 * S, 0.62 * S, 0.93 * S);
    turretPivot.add(sensorVisorGlass);

    const opticBar = makeMesh(
        'exc_optic_scanner_bar',
        makeRoundedBox(0.38 * S, 0.055 * S, 0.032 * S, 0.010 * S, 1, 2.6),
        matGlow, false
    );
    opticBar.position.set(0.66 * S, 0.62 * S, 0.895 * S);
    turretPivot.add(opticBar);

    const lensGeo = makeLatheProfile([[0, 0], [0.052 * S, 0], [0.052 * S, 0.05 * S], [0.036 * S, 0.06 * S], [0, 0.06 * S]], 12);
    lensGeo.rotateX(Math.PI * 0.5);
    for (const dx of [-0.14 * S, 0.14 * S]) {
        const cam = makeMesh(`exc_stereo_cam_${dx > 0 ? 'l' : 'r'}`, lensGeo, matSteel);
        cam.position.set(0.66 * S + dx, 0.54 * S, 0.88 * S);
        turretPivot.add(cam);
    }
    lensGeo.dispose();

    // Protective Roll Cage over AI Pod
    makeStrutBetween('exc_cage_post_fl', [0.98 * S, 0.18 * S, 0.86 * S], [0.98 * S, 0.96 * S, 0.78 * S], 0.026 * S, matFrame, { embed: 0.02 * S, parent: turretPivot });
    makeStrutBetween('exc_cage_post_fr', [0.34 * S, 0.18 * S, 0.86 * S], [0.34 * S, 0.96 * S, 0.78 * S], 0.026 * S, matFrame, { embed: 0.02 * S, parent: turretPivot });
    makeStrutBetween('exc_cage_top_bar', [0.34 * S, 0.96 * S, 0.78 * S], [0.98 * S, 0.96 * S, 0.78 * S], 0.026 * S, matFrame, { embed: 0.02 * S, parent: turretPivot });

    // Right (-X) Power / Cooling / Hydraulic Bay
    const powerBay = markNamedPart(makeMesh(
        'exc_power_bay',
        bakeConvexEdgeHighlight(makeRoundedBox(0.68 * S, 0.64 * S, 1.44 * S, 0.05 * S, 2, L.smooth)),
        matBody
    ));
    powerBay.position.set(-0.66 * S, 0.46 * S, 0.10 * S);
    turretPivot.add(powerBay);

    const sideLouver = makeMesh(
        'exc_cooling_louver',
        makeRecessedPanel(0.08 * S, 0.36 * S, 0.86 * S, 0.032 * S, 0.045 * S, 0.008 * S, { upAxis: '-x' }),
        matFrame
    );
    sideLouver.position.set(-1.00 * S, 0.48 * S, 0.08 * S);
    turretPivot.add(sideLouver);

    const exhaustGeo = makeLatheProfile([
        [0, 0], [L.rExhaust * 1.35, 0], [L.rExhaust * 1.35, 0.08 * S],
        [L.rExhaust, 0.10 * S], [L.rExhaust, 0.62 * S],
        [L.rExhaust * 1.15, 0.68 * S], [L.rExhaust * 0.75, 0.68 * S], [0, 0.60 * S]
    ], 12);
    for (let e = 0; e < 2; e++) {
        const stack = makeMesh(`exc_exhaust_stack_${e + 1}`, exhaustGeo, matSteel);
        stack.position.set(-0.68 * S, 0.74 * S, -0.34 * S - e * 0.24 * S);
        turretPivot.add(stack);
    }
    exhaustGeo.dispose();

    // Front Work Floodlights & Rear Safety Lights
    for (const [tag, xPos] of [['l', 0.82 * S], ['r', -0.78 * S]]) {
        const lampHousing = makeMesh(`exc_worklight_box_${tag}`, makeRoundedBox(0.18 * S, 0.12 * S, 0.10 * S, 0.02 * S, 1, 2.5), matFrame);
        lampHousing.position.set(xPos, 0.82 * S, 0.80 * S);
        const lampLens = makeMesh(`exc_worklight_lens_${tag}`, makeRoundedBox(0.14 * S, 0.08 * S, 0.025 * S, 0.008 * S, 1, 2.6), matWorkLight, false);
        lampLens.position.set(xPos, 0.82 * S, 0.855 * S);
        turretPivot.add(lampHousing, lampLens);
    }
    for (const sgn of [-1, 1]) {
        const tl = makeMesh(`exc_rear_light_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.24 * S, 0.09 * S, 0.04 * S, 0.012 * S, 1, 2.6), matTailLight, false);
        tl.position.set(sgn * 0.72 * S, 0.64 * S, -1.345 * S);
        turretPivot.add(tl);
    }

    // Optional Autonomous Spinning LiDAR & Telemetry Mast (Structure Knob)
    if (hasLidarMast) {
        const mastPost = makeMesh('exc_lidar_mast_post', makeLatheProfile([[0, 0], [0.075 * S, 0], [0.06 * S, 0.28 * S], [0.09 * S, 0.32 * S], [0, 0.32 * S]], 12), matFrame);
        mastPost.position.set(0.66 * S, 0.88 * S, 0.10 * S);
        turretPivot.add(mastPost);

        const lidarPivot = markNamedPart(mountPivotAtLocal('lidar_rotor_pivot', turretPivot, [0.66 * S, 1.24 * S, 0.10 * S], {
            role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
            limitsDeg: { y: [-360, 360] }, idleMotion: { spinRpm: 45, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
        }));
        const lidarDrum = makeMesh('exc_lidar_drum', makeLatheProfile([
            [0, -0.08 * S], [L.rLidar, -0.08 * S], [L.rLidar, 0.08 * S], [L.rLidar * 0.86, 0.11 * S], [0, 0.11 * S]
        ], 16), matLidarDrum);
        const lidarRing = makeMesh('exc_lidar_glow_ring', new THREE.TorusGeometry(L.rLidar * 0.98, 0.018 * S, 8, 20), matGlow, false);
        lidarRing.rotation.x = Math.PI * 0.5;
        lidarPivot.add(lidarDrum, lidarRing);

        const beacon = makeMesh('exc_warning_beacon', new THREE.SphereGeometry(0.068 * S, 10, 8), matGlow, false);
        beacon.position.set(-0.66 * S, 0.86 * S, -0.92 * S);
        turretPivot.add(beacon);

        for (const sgn of [-1, 1]) {
            makeStrutBetween(
                `exc_telemetry_antenna_${sgn > 0 ? 'l' : 'r'}`,
                [sgn * 0.86 * S, 0.82 * S, -0.98 * S],
                [sgn * 0.92 * S, 1.56 * S, -1.08 * S],
                [0.018 * S, 0.008 * S], matSteel, { embed: 0.03 * S, parent: turretPivot }
            );
        }
    }

    // Decals: Rear Counterweight Hazard Stencil, Side Telemetry Badge, Top Service Hatch
    const matRearDecal = makeCanvasDecal('mat_exc_rear_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1B2028';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = '#E8A820';
        for (let i = -2; i < 10; i++) {
            ctx2d.beginPath();
            ctx2d.moveTo(i * 64, h);
            ctx2d.lineTo(i * 64 + 32, h);
            ctx2d.lineTo(i * 64 + 92, h - 76);
            ctx2d.lineTo(i * 64 + 60, h - 76);
            ctx2d.closePath();
            ctx2d.fill();
        }
        ctx2d.fillStyle = '#EEF5FB';
        ctx2d.font = 'bold 64px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('AUTO-EX 07', w * 0.5, h * 0.34, w * 0.86);
    }, { width: 512, height: 256, roughness: 0.45 });
    mountSurfaceDecal('exc_rear_hazard_plate', counterweight, matRearDecal, [1.28 * S, 0.42 * S], {
        face: '-z', offsetUV: [0, 0.04 * S], surfaceOffset: 0.006 * S, parent: turretPivot
    });

    const matSideDecal = makeCanvasDecal('mat_exc_side_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#181E26';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 8;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.fillStyle = '#EEF5FB';
        ctx2d.font = 'bold 44px sans-serif';
        ctx2d.textAlign = 'left';
        ctx2d.fillText('AUTONOMOUS', 32, 92, w - 64);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 34px sans-serif';
        ctx2d.fillText('MINING UNIT // 07', 32, 164, w - 64);
    }, { width: 512, height: 256, roughness: 0.38, dayEmissive: glowHex, dayEmissiveIntensity: 0.16, nightEmissive: glowHex, nightEmissiveIntensity: 0.75 });
    mountSurfaceDecal('exc_side_badge_l', aiPod, matSideDecal, [0.92 * S, 0.36 * S], {
        face: '+x', offsetUV: [0, 0.04 * S], surfaceOffset: 0.006 * S, parent: turretPivot
    });

    const matHatchDecal = makeCanvasDecal('mat_exc_hatch_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#262C36';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#6C7582';
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(14, 14, w - 28, h - 28);
        ctx2d.fillStyle = '#E8A820';
        ctx2d.font = 'bold 34px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('HIGH VOLTAGE', w * 0.5, h * 0.52, w * 0.84);
    }, { width: 256, height: 256, roughness: 0.52 });
    mountSurfaceDecal('exc_top_hatch', counterweight, matHatchDecal, [0.84 * S, 0.44 * S], {
        face: '+y', offsetUV: [0, 0], surfaceOffset: 0.006 * S, parent: turretPivot
    });

    // ---- 3. Nested 3-Stage Excavator Arm (boom_pivot -> stick_pivot -> bucket_pivot) ----
    const boomPivot = markNamedPart(mountPivotAtLocal('boom_pivot', turretPivot, [0, L.boomFootY, L.boomFootZ], {
        role: 'excavator_boom', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-42, 28] }
    }));
    const boomOffset = makeOffsetGroup(boomPivot, 'boom_offset', { rot: [L.boomRestPitch, 0, 0] });

    const boomSidePts = [
        [-0.12 * S, -0.14 * S],
        [L.boomLen * 0.46, -0.06 * S],
        [L.boomLen + 0.08 * S, L.boomTipY - 0.11 * S],
        [L.boomLen + 0.08 * S, L.boomTipY + 0.12 * S],
        [L.boomLen * 0.46, 0.34 * S],
        [-0.12 * S, 0.18 * S]
    ];
    const boomGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(boomSidePts, 0.34 * S, 0.022 * S, { axis: 'x', bevelSegments: 1 }));
    const boomSpine = markNamedPart(makeMesh('exc_boom_arm', boomGeo, matBody));
    boomOffset.add(boomSpine);
    boomGeo.dispose();

    const pinGeo = makeLatheProfile([[0, -0.24 * S], [L.rPin, -0.24 * S], [L.rPin, 0.24 * S], [0, 0.24 * S]], 12);
    pinGeo.rotateZ(Math.PI * 0.5);
    boomOffset.add(makeMesh('exc_boom_foot_pin', pinGeo, matChrome));

    const boomTopClevis = makeMesh('exc_boom_top_clevis', makeRoundedBox(0.22 * S, 0.16 * S, 0.24 * S, 0.02 * S, 1, 2.5), matFrame);
    boomTopClevis.position.set(0, 0.34 * S, L.boomLen * 0.46);
    boomOffset.add(boomTopClevis);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        buildTelescopingPiston(
            `boom_piston_${tag}`,
            turretPivot, [sgn * 0.24 * S, 0.32 * S, 0.94 * S],
            boomOffset, [sgn * 0.24 * S, 0.20 * S, L.boomLen * 0.44],
            [0.056 * S, 0.034 * S],
            { cylinder: matFrame, rod: matChrome },
            { embed: 0.02 * S, maxStrokeRatio: 1.9 }
        );
    }

    // Stage 2: Stick (Dipper Arm)
    const stickPivot = markNamedPart(mountPivotAtLocal('stick_pivot', boomOffset, [0, L.boomTipY, L.boomLen], {
        role: 'excavator_stick', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-55, 65] }
    }));
    const stickOffset = makeOffsetGroup(stickPivot, 'stick_offset', { rot: [L.stickRestPitch, 0, 0] });

    const stickPts = [
        [-0.14 * S, 0.28 * S],
        [0.14 * S, 0.22 * S],
        [0.11 * S, -L.stickLen - 0.06 * S],
        [-0.09 * S, -L.stickLen - 0.06 * S]
    ];
    const stickGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(stickPts, 0.24 * S, 0.018 * S, { axis: 'x', bevelSegments: 1 }));
    const stickMesh = markNamedPart(makeMesh('exc_stick_arm', stickGeo, matBody));
    stickOffset.add(stickMesh);
    stickGeo.dispose();

    stickOffset.add(makeMesh('exc_stick_hinge_pin', pinGeo, matChrome));

    buildTelescopingPiston(
        'stick_piston',
        boomOffset, [0, 0.38 * S, L.boomLen * 0.46],
        stickOffset, [0, 0.24 * S, -0.02 * S],
        [0.054 * S, 0.032 * S],
        { cylinder: matFrame, rod: matChrome },
        { embed: 0.02 * S, maxStrokeRatio: 1.9 }
    );

    // Stage 3: Heavy Mining Rock Bucket
    const bucketPivot = markNamedPart(mountPivotAtLocal('bucket_pivot', stickOffset, [0, -L.stickLen, 0], {
        role: 'excavator_bucket', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-75, 45] }
    }));
    const bucketOffset = makeOffsetGroup(bucketPivot, 'bucket_offset', { rot: [L.bucketRestPitch, 0, 0] });

    const cheekPts = [
        [-0.12 * S, 0.14 * S], [0.28 * S, 0.14 * S], [0.32 * S, -0.04 * S],
        [0.10 * S, -0.18 * S], [-0.08 * S, -0.44 * S], [0.22 * S, -0.58 * S],
        [0.02 * S, -0.66 * S], [-0.34 * S, -0.54 * S], [-0.42 * S, -0.22 * S]
    ];
    const cheekGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(cheekPts, 0.06 * S, 0.012 * S, { axis: 'x', bevelSegments: 1 }));
    for (const sgn of [-1, 1]) {
        const cheek = makeMesh(`exc_bucket_cheek_${sgn > 0 ? 'l' : 'r'}`, cheekGeo, matFrame);
        cheek.position.set(sgn * (L.bucketW * 0.46), 0, 0);
        bucketOffset.add(cheek);
    }
    cheekGeo.dispose();

    const bucketBack = markNamedPart(makeMesh(
        'exc_bucket_shell_back',
        bakeConvexEdgeHighlight(makeRoundedBox(L.bucketW, 0.56 * S, 0.10 * S, 0.02 * S, 2, L.smooth)),
        matFrame
    ));
    bucketBack.position.set(0, -0.24 * S, -0.34 * S);
    bucketBack.rotation.x = 0.24;
    bucketOffset.add(bucketBack);

    const bucketFloor = makeMesh(
        'exc_bucket_shell_floor',
        bakeConvexEdgeHighlight(makeRoundedBox(L.bucketW, 0.10 * S, 0.58 * S, 0.02 * S, 2, L.smooth)),
        matFrame
    );
    bucketFloor.position.set(0, -0.56 * S, -0.08 * S);
    bucketFloor.rotation.x = -0.22;
    bucketOffset.add(bucketFloor);

    const bucketTopPlate = makeMesh(
        'exc_bucket_top_bracket',
        makeRoundedBox(L.bucketW * 0.88, 0.10 * S, 0.36 * S, 0.018 * S, 1, 2.5),
        matAccentPlate
    );
    bucketTopPlate.position.set(0, 0.08 * S, 0.04 * S);
    bucketOffset.add(bucketTopPlate);

    const toothPts = [[0, -0.04 * S], [0.22 * S, -0.025 * S], [0.22 * S, 0.015 * S], [0, 0.045 * S]];
    const toothGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(toothPts, 0.065 * S, 0.008 * S, { axis: 'x', bevelSegments: 1 }));
    for (let t = 0; t < 5; t++) {
        const tx = -L.bucketW * 0.38 + t * (L.bucketW * 0.19);
        const tooth = makeMesh(`exc_bucket_tooth_${t + 1}`, toothGeo, matSteel);
        tooth.position.set(tx, -0.60 * S, 0.18 * S);
        tooth.rotation.x = -0.24;
        bucketOffset.add(tooth);
    }
    toothGeo.dispose();

    bucketOffset.add(makeMesh('exc_bucket_hinge_pin', pinGeo, matChrome));
    pinGeo.dispose();

    buildTelescopingPiston(
        'bucket_piston',
        stickOffset, [0, -L.stickLen * 0.18, 0.14 * S],
        bucketOffset, [0, 0.12 * S, 0.22 * S],
        [0.046 * S, 0.026 * S],
        { cylinder: matFrame, rod: matChrome },
        { embed: 0.02 * S, maxStrokeRatio: 1.9 }
    );

    // ---- 4. Sockets & Colliders ----
    addSocket('driver_seat', chassisPivot, [0.66 * S, L.slewTopY + 0.42 * S, 0.16 * S], [0, 0, 0], { accepts: ['character_driver'] });
    addSocket('claw_tip', bucketOffset, [0, -0.58 * S, 0.34 * S], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    addSocket('vfx_exhaust', turretPivot, [-0.68 * S, 1.42 * S, -0.34 * S], [-Math.PI * 0.5, 0, 0], { accepts: ['vfx_thruster'] });

    addAutoCollider(trackNodes, { name: 'col_excavator_undercarriage', type: 'box', parentNode: chassisPivot, layer: 'vehicle' });
    addAutoCollider([deckSlab, counterweight, aiPod, powerBay], { name: 'col_excavator_turret', type: 'box', parentNode: turretPivot, layer: 'vehicle' });
    addAutoCollider(boomSpine, { name: 'col_excavator_boom', type: 'box', parentNode: boomOffset, layer: 'vehicle' });
    addAutoCollider([bucketBack, bucketFloor], { name: 'col_excavator_bucket', type: 'box', parentNode: bucketOffset, layer: 'vehicle' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        subArchetype: meta.subArchetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'bottom-only',
        rigMetrics: {
            wheelRadius: Number(L.rSprocket.toFixed(4)),
            wheelbase: Number((L.trackZFront - L.trackZRear).toFixed(4))
        }
    });
}