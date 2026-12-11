// Asset: exterior_sensor_dish | Pack: space_pack | OpenPoly3D V1.0 Recipe
// Archetype: hero_vehicle_mech (16C_precision_machinery) | Rig: rotary_mechanism
// Pivot: bottom-center (bottom-only) | Facing: +Z

export const meta = {
    id: 'exterior_sensor_dish',
    name: 'Exterior Sensor Dish',
    pack: 'space_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.25, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'pipe_ports', 'sensor_array'],
    sceneTags: ['sensor', 'dish', 'radar', 'antenna', 'space', 'scifi', 'exterior', 'telemetry'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'orbital_white', options: ['orbital_white', 'deep_navy', 'mars_expedition'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        dishRadius: { type: 'number', group: 'proportion', default: 0.72, min: 0.55, max: 0.90, step: 0.05 },
        strutCount: { type: 'number', group: 'structure', default: 3, min: 3, max: 4, step: 1 },
        hasSubArray: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.20, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Orbital Telemetry Dish',
            values: { colorway: 'orbital_white', accentColor: '', dishRadius: 0.72, strutCount: 3, hasSubArray: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Relay Pod',
            values: { colorway: 'deep_navy', accentColor: '', dishRadius: 0.55, strutCount: 3, hasSubArray: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Deep-Space Array',
            values: { colorway: 'mars_expedition', accentColor: '', dishRadius: 0.90, strutCount: 4, hasSubArray: true, nightMode: false, scale: 1.18 }
        },
        night_or_state: {
            label: 'Night Active Scanner',
            values: { colorway: 'deep_navy', accentColor: '#00E5FF', dishRadius: 0.75, strutCount: 4, hasSubArray: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Quad-Strut Recon Dish',
            values: { colorway: 'mars_expedition', accentColor: '#FF9E2C', dishRadius: 0.65, strutCount: 4, hasSubArray: false, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['orbital_comm_beacon', 'lunar_solar_collector', 'station_airlock_bulkhead', 'eva_telemetry_rover'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeLatheProfile, makeRecessedPanel, bakeConvexEdgeHighlight,
        buildTelescopingPiston, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['orbital_white', 'deep_navy', 'mars_expedition'], 'orbital_white');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const dishRadius = clamp(options.dishRadius, 0.55, 0.90, 0.72);
    const strutCount = clampInt(options.strutCount, 3, 4, 3);
    const hasSubArray = options.hasSubArray !== undefined ? Boolean(options.hasSubArray) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.20, 1.0);

    setAppliedOptions({ colorway, accentColor, dishRadius, strutCount, hasSubArray, nightMode, scale: S });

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
        orbital_white: {
            hull: '#E4EAF0',
            reflector: '#D2DCE6',
            frame: '#3A414A',
            machined: '#B8C4D0',
            trim: '#D4A24C',
            plinth: '#2A2F38',
            rubber: '#20242B',
            glow: '#00E5FF'
        },
        deep_navy: {
            hull: '#2E4361',
            reflector: '#8EA2B8',
            frame: '#262D38',
            machined: '#A9B8C8',
            trim: '#D4A24C',
            plinth: '#22262E',
            rubber: '#1A1E24',
            glow: '#00E5FF'
        },
        mars_expedition: {
            hull: '#D8723E',
            reflector: '#E8DFD2',
            frame: '#3C3A3A',
            machined: '#B8BEC6',
            trim: '#D4A24C',
            plinth: '#2F2C2A',
            rubber: '#23201E',
            glow: '#FF9E2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.orbital_white;
    const glowHex = resolveHex(accentColor, pal.glow);

    const rDish = dishRadius * S;
    const baseH = 0.16 * S;
    const pedH = 0.56 * S;
    const slewY = baseH + pedH;
    const trunnionLocalY = rDish * 0.90 + 0.24 * S;
    const dishDepth = rDish * 0.34;
    const focalZ = 0.14 * S + dishDepth + rDish * 0.42;

    const L = strictLayout({
        S,
        rDish,
        baseW: 1.24 * S,
        baseH,
        baseD: 1.24 * S,
        pedW: 0.66 * S,
        pedH,
        pedD: 0.66 * S,
        slewY,
        rSlew: 0.34 * S,
        yokeHalfW: 0.32 * S,
        trunnionLocalY,
        dishVertexZ: 0.14 * S,
        dishDepth,
        focalZ,
        portX: 0.48 * S,
        portY: baseH + 0.26 * S,
        rFeed: 0.095 * S,
        strutCount,
        hasSubArray
    });

    const matPlinth = makeMat('mat_dish_plinth', 'stone_mineral', {
        color: pal.plinth, roughness: 0.88, metalness: 0.04
    });
    const matRubber = makeMat('mat_dish_rubber', 'secondary_trim', {
        color: pal.rubber, roughness: 0.86, metalness: 0.04, microKind: 'rubber'
    });
    const matFrame = makeMat('mat_dish_frame', 'metal_hardware', {
        color: pal.frame, roughness: 0.42, metalness: 0.50, hdrMetalness: 0.84, microKind: 'panel_lines'
    });
    const matHull = makeMat('mat_dish_hull', 'primary_surface', {
        color: pal.hull, roughness: 0.36, metalness: 0.14, hdrMetalness: 0.26, aoAxis: 'radial_y'
    });
    const matReflector = makeMat('mat_dish_reflector', 'primary_surface', {
        color: pal.reflector, roughness: 0.28, metalness: 0.32, hdrMetalness: 0.62, aoAxis: 'radial_z'
    });
    const matMachined = makeMat('mat_dish_machined', 'metal_hardware', {
        color: pal.machined, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_y'
    });
    const matMachinedZ = makeMat('mat_dish_machined_z', 'metal_hardware', {
        color: pal.machined, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_z'
    });
    const matTrim = makeMat('mat_dish_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, aoAxis: 'radial_z'
    });
    const matGlass = makeMat('mat_dish_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.18,
        transparent: true, opacity: 0.60, depthWrite: false
    });
    const matGlow = makeMat('mat_dish_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.60 : 0.30,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.30,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.60,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.orbital_white;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_dish_plinth) matByName.mat_dish_plinth.color.set(p.plinth);
        if (matByName.mat_dish_rubber) matByName.mat_dish_rubber.color.set(p.rubber);
        if (matByName.mat_dish_frame) matByName.mat_dish_frame.color.set(p.frame);
        if (matByName.mat_dish_hull) matByName.mat_dish_hull.color.set(p.hull);
        if (matByName.mat_dish_reflector) matByName.mat_dish_reflector.color.set(p.reflector);
        if (matByName.mat_dish_machined) matByName.mat_dish_machined.color.set(p.machined);
        if (matByName.mat_dish_machined_z) matByName.mat_dish_machined_z.color.set(p.machined);
        if (matByName.mat_dish_trim) matByName.mat_dish_trim.color.set(p.trim);
        if (matByName.mat_dish_glow) {
            matByName.mat_dish_glow.color.set(g);
            setDayEmissive(matByName.mat_dish_glow, g, 0.30);
            setNightEmissive(matByName.mat_dish_glow, g, 1.60);
        }
    });

    // ---- 1. Static Mounting Base & Telemetry Pedestal ----
    const basePlinth = markNamedPart(makeMesh(
        'dish_base_plinth',
        bakeConvexEdgeHighlight(makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.04 * S, { segments: 2, smoothness: 2.5, taper: 0.92 })),
        matPlinth
    ));
    basePlinth.position.set(0, L.baseH * 0.5, 0);
    animGroup.add(basePlinth);

    const padGeo = makeRoundedBox(0.24 * S, 0.05 * S, 0.24 * S, 0.015 * S, 1, 2.5);
    const boltGeo = makeLatheProfile([
        [0, 0], [0.042 * S, 0], [0.042 * S, 0.032 * S], [0.026 * S, 0.046 * S], [0, 0.046 * S]
    ], 8);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const pad = makeMesh(`dish_shock_pad_${tag}`, padGeo, matRubber);
            pad.position.set(sx * (L.baseW * 0.39), L.baseH + 0.016 * S, sz * (L.baseD * 0.39));
            animGroup.add(pad);

            const bolt = makeMesh(`dish_anchor_bolt_${tag}`, boltGeo, matMachined);
            bolt.position.set(sx * (L.baseW * 0.39), L.baseH + 0.035 * S, sz * (L.baseD * 0.39));
            animGroup.add(bolt);
        }
    }
    padGeo.dispose();
    boltGeo.dispose();

    const pedCol = markNamedPart(makeMesh(
        'dish_pedestal_column',
        bakeConvexEdgeHighlight(makeRoundedBox(L.pedW, L.pedH, L.pedD, 0.045 * S, { segments: 2, smoothness: 2.5, taper: 0.88 })),
        matFrame
    ));
    pedCol.position.set(0, L.baseH + L.pedH * 0.5 - 0.01 * S, 0);
    animGroup.add(pedCol);

    const ribGeo = makeRoundedBox(0.08 * S, 0.36 * S, 0.20 * S, 0.016 * S, { segments: 1, smoothness: 2.4, taper: 0.72 });
    for (let i = 0; i < 4; i++) {
        const ang = (i * Math.PI * 0.5) + Math.PI * 0.25;
        const rib = makeMesh(`dish_pedestal_rib_${i + 1}`, ribGeo, matHull);
        rib.position.set(Math.sin(ang) * 0.38 * S, L.baseH + 0.16 * S, Math.cos(ang) * 0.38 * S);
        rib.rotation.y = ang;
        animGroup.add(rib);
    }
    ribGeo.dispose();

    // Front recessed telemetry console panel
    const bayD = 0.07 * S;
    const bayRecess = 0.025 * S;
    const telemetryBay = markNamedPart(makeMesh(
        'dish_telemetry_bay',
        makeRecessedPanel(0.36 * S, 0.24 * S, bayD, 0.032 * S, bayRecess, 0.01 * S, { upAxis: '+z' }),
        matMachined
    ));
    telemetryBay.position.set(0, L.baseH + 0.34 * S, L.pedD * 0.46 + bayD * 0.5);
    animGroup.add(telemetryBay);

    const matScreenDecal = makeCanvasDecal('mat_dish_screen', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#0D141E';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 4;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.beginPath();
        for (let x = 20; x <= w - 20; x += 8) {
            const t = (x - 20) / (w - 40);
            const y = h * 0.56 + Math.sin(t * Math.PI * 4) * (h * 0.18) * Math.sin(t * Math.PI);
            if (x === 20) ctx2d.moveTo(x, y); else ctx2d.lineTo(x, y);
        }
        ctx2d.stroke();
        ctx2d.fillStyle = '#E4EAF0';
        ctx2d.font = 'bold 24px sans-serif';
        ctx2d.fillText('ARRAY LINK OK', 22, 46, w - 44);
        ctx2d.fillStyle = '#D4A24C';
        ctx2d.font = 'bold 18px sans-serif';
        ctx2d.fillText('AZ 000  EL +26', 22, h - 22, w - 44);
    }, {
        width: 256, height: 192, transparent: false,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.30,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });
    mountSurfaceDecal('dish_telemetry_screen', telemetryBay, matScreenDecal, [0.27 * S, 0.16 * S], {
        face: '+z', insideRecess: true, recessDepth: bayRecess, surfaceOffset: 0.004 * S, parent: animGroup
    });

    // Rear cooling louvers on pedestal (-Z) for back_34 polish
    const louverGeo = makeRoundedBox(0.38 * S, 0.036 * S, 0.055 * S, 0.008 * S, 1, 2.5);
    for (let i = 0; i < 4; i++) {
        const louver = makeMesh(`dish_pedestal_louver_${i + 1}`, louverGeo, matMachined);
        louver.position.set(0, L.baseH + 0.14 * S + i * 0.095 * S, -(L.pedD * 0.46 + 0.02 * S));
        animGroup.add(louver);
    }
    louverGeo.dispose();

    // Side flanged conduit ports (strictly below yaw sweep)
    const flangeGeo = makeLatheProfile([
        [0, 0], [0.115 * S, 0], [0.115 * S, 0.032 * S], [0.088 * S, 0.032 * S], [0.088 * S, 0.16 * S], [0, 0.16 * S]
    ], 12);
    for (const sgn of [-1, 1]) {
        const flange = makeMesh(`dish_conduit_port_${sgn > 0 ? 'l' : 'r'}`, flangeGeo, matMachined);
        flange.rotation.z = -sgn * Math.PI * 0.5;
        flange.position.set(sgn * (L.pedW * 0.46), L.portY, 0);
        animGroup.add(flange);
    }
    flangeGeo.dispose();

    const slewBaseGeo = makeLatheProfile([
        [0, 0], [L.rSlew + 0.04 * S, 0], [L.rSlew + 0.04 * S, 0.04 * S],
        [L.rSlew, 0.075 * S], [0, 0.075 * S]
    ], 18);
    const slewBase = makeMesh('dish_slew_ring_base', slewBaseGeo, matMachined);
    slewBase.position.set(0, L.slewY - 0.065 * S, 0);
    animGroup.add(slewBase);
    slewBaseGeo.dispose();

    // ---- 2. Azimuth Yaw Turret & U-Shaped Gimbal Yoke ----
    const turretYawPivot = markNamedPart(mountPivotAtLocal('turret_yaw_pivot', animGroup, [0, L.slewY, 0], {
        role: 'turret_yaw', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 4, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));

    const turntableGeo = makeLatheProfile([
        [0, -0.01 * S], [L.rSlew, -0.01 * S], [L.rSlew + 0.025 * S, 0.04 * S],
        [L.rSlew + 0.025 * S, 0.13 * S], [L.rSlew - 0.02 * S, 0.17 * S], [0, 0.17 * S]
    ], 18);
    const turntable = markNamedPart(makeMesh('dish_yaw_turntable', turntableGeo, matHull));
    turretYawPivot.add(turntable);
    turntableGeo.dispose();

    const yokeArmH = L.trunnionLocalY - 0.06 * S;
    const yokeArmGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, yokeArmH, 0.24 * S, 0.022 * S, { segments: 2, smoothness: 2.5, taper: 0.78 }));
    const yokeBearingGeo = makeLatheProfile([
        [0, -0.075 * S], [0.11 * S, -0.075 * S], [0.11 * S, 0.075 * S], [0, 0.075 * S]
    ], 14);
    yokeBearingGeo.rotateZ(Math.PI * 0.5);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const arm = markNamedPart(makeMesh(`dish_yoke_arm_${tag}`, yokeArmGeo, matFrame));
        arm.position.set(sgn * L.yokeHalfW, 0.09 * S + yokeArmH * 0.5, 0);
        turretYawPivot.add(arm);

        const bearing = makeMesh(`dish_trunnion_housing_${tag}`, yokeBearingGeo, matMachined);
        bearing.position.set(sgn * L.yokeHalfW, L.trunnionLocalY, 0);
        turretYawPivot.add(bearing);
    }
    yokeArmGeo.dispose();
    yokeBearingGeo.dispose();

    // Rear electronics & ballast cabinet on turret
    const elecBox = markNamedPart(makeMesh(
        'dish_turret_electronics',
        bakeConvexEdgeHighlight(makeRoundedBox(0.46 * S, 0.26 * S, 0.24 * S, 0.025 * S, 2, 2.5)),
        matFrame
    ));
    elecBox.position.set(0, 0.24 * S, -0.25 * S);
    turretYawPivot.add(elecBox);

    const rearFinGeo = makeRoundedBox(0.36 * S, 0.024 * S, 0.05 * S, 0.006 * S, 1, 2.5);
    for (let i = 0; i < 3; i++) {
        const fin = makeMesh(`dish_turret_fin_${i + 1}`, rearFinGeo, matMachined);
        fin.position.set(0, 0.16 * S + i * 0.075 * S, -0.375 * S);
        turretYawPivot.add(fin);
    }
    rearFinGeo.dispose();

    // Asymmetric hero status beacon mast on left rear turret shoulder
    const mastPost = makeMesh(
        'dish_beacon_mast',
        makeLatheProfile([[0, 0], [0.028 * S, 0], [0.020 * S, 0.26 * S], [0, 0.26 * S]], 8),
        matMachined
    );
    mastPost.position.set(0.20 * S, 0.35 * S, -0.27 * S);
    turretYawPivot.add(mastPost);

    const beaconLamp = makeMesh('dish_status_beacon', new THREE.SphereGeometry(0.042 * S, 10, 8), matGlow, false);
    beaconLamp.position.set(0.20 * S, 0.63 * S, -0.27 * S);
    turretYawPivot.add(beaconLamp);

    // Optional auxiliary sub-array pod & counterweight radiator
    if (L.hasSubArray) {
        const subPod = markNamedPart(makeMesh(
            'dish_subarray_pod',
            bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.22 * S, 0.28 * S, 0.022 * S, 2, 2.5)),
            matHull
        ));
        subPod.position.set(L.yokeHalfW + 0.11 * S, L.trunnionLocalY * 0.56, 0.02 * S);
        turretYawPivot.add(subPod);

        const subLens = makeMesh(
            'dish_subarray_lens',
            makeLatheProfile([[0, 0], [0.055 * S, 0], [0.055 * S, 0.03 * S], [0.040 * S, 0.05 * S], [0, 0.05 * S]], 12),
            matGlass
        );
        subLens.rotation.x = Math.PI * 0.5;
        subLens.position.set(L.yokeHalfW + 0.11 * S, L.trunnionLocalY * 0.56, 0.15 * S);
        turretYawPivot.add(subLens);

        const subEmitter = makeMesh('dish_subarray_emitter', new THREE.SphereGeometry(0.024 * S, 8, 6), matGlow, false);
        subEmitter.position.set(L.yokeHalfW + 0.11 * S, L.trunnionLocalY * 0.56, 0.155 * S);
        turretYawPivot.add(subEmitter);

        const counterBox = makeMesh(
            'dish_yoke_counterweight',
            makeRoundedBox(0.12 * S, 0.20 * S, 0.22 * S, 0.02 * S, 1, 2.5),
            matTrim
        );
        counterBox.position.set(-(L.yokeHalfW + 0.09 * S), L.trunnionLocalY * 0.52, -0.02 * S);
        turretYawPivot.add(counterBox);
    }

    // ---- 3. Elevation Pitch Gimbal & Parabolic Reflector Dish ----
    const barrelPitchPivot = markNamedPart(mountPivotAtLocal('barrel_pitch_pivot', turretYawPivot, [0, L.trunnionLocalY, 0], {
        role: 'barrel_pitch', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [-35, 20] }
    }));

    const axleGeo = makeLatheProfile([
        [0, -(L.yokeHalfW + 0.08 * S)], [0.058 * S, -(L.yokeHalfW + 0.08 * S)],
        [0.058 * S, L.yokeHalfW + 0.08 * S], [0, L.yokeHalfW + 0.08 * S]
    ], 12);
    axleGeo.rotateZ(Math.PI * 0.5);
    barrelPitchPivot.add(makeMesh('dish_trunnion_axle', axleGeo, matMachined));
    axleGeo.dispose();

    const dishHost = makeOffsetGroup(barrelPitchPivot, 'dish_elevation_offset', { rot: [-0.46, 0, 0] });

    // Coupled hydraulic elevation actuator bridging turretYawPivot -> dishHost
    buildTelescopingPiston(
        'dish_elev_piston',
        turretYawPivot,
        [0, 0.34 * S, -0.18 * S],
        dishHost,
        [0, -0.20 * S, -0.10 * S],
        [0.036 * S, 0.022 * S],
        { cylinder: matFrame, rod: matMachined },
        { embed: 0.02 * S, maxStrokeRatio: 0.55 }
    );

    const cradleBox = markNamedPart(makeMesh(
        'dish_rear_cradle',
        bakeConvexEdgeHighlight(makeRoundedBox(0.42 * S, 0.34 * S, 0.26 * S, 0.032 * S, 2, 2.5)),
        matFrame
    ));
    cradleBox.position.set(0, 0, 0.01 * S);
    dishHost.add(cradleBox);

    // Circular rear RF calibration badge on -Z face of dish cradle (back_34 detail)
    const rearCapGeo = makeLatheProfile([
        [0, 0], [0.12 * S, 0], [0.12 * S, 0.045 * S], [0.105 * S, 0.058 * S], [0, 0.058 * S]
    ], 16);
    rearCapGeo.rotateX(-Math.PI * 0.5);
    const rearCap = makeMesh('dish_rear_rf_cap', rearCapGeo, matMachinedZ);
    rearCap.position.set(0, 0, -0.115 * S);
    dishHost.add(rearCap);
    rearCapGeo.dispose();

    const matDialDecal = makeCanvasDecal('mat_dish_rf_dial', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#181E28';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#D4A24C';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 6;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.26, 0, Math.PI * 1.5);
        ctx2d.stroke();
        ctx2d.fillStyle = '#E4EAF0';
        ctx2d.font = 'bold 28px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('RF-01', w * 0.5, h * 0.56, w * 0.65);
    }, {
        width: 256, height: 256, clipCircle: true,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.20,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
    });
    mountSurfaceDecal('dish_rear_rf_dial', rearCap, matDialDecal, [0.18 * S, 0.18 * S], {
        face: '-z', shape: 'circle', surfaceOffset: 0.004 * S, parent: dishHost
    });

    // Double-walled watertight parabolic reflector dish (concave facing +Z)
    const dishThick = 0.042 * S;
    const dishProfile = [[0, -dishThick]];
    const dishSteps = 8;
    for (let i = 1; i <= dishSteps; i++) {
        const t = i / dishSteps;
        const r = t * L.rDish;
        const yBack = t * t * L.dishDepth - dishThick * (1 - t * 0.25);
        dishProfile.push([r, yBack]);
    }
    dishProfile.push([L.rDish + 0.022 * S, L.dishDepth]);
    dishProfile.push([L.rDish, L.dishDepth + 0.016 * S]);
    for (let i = dishSteps - 1; i >= 1; i--) {
        const t = i / dishSteps;
        const r = t * L.rDish;
        const yFront = t * t * L.dishDepth;
        dishProfile.push([r, yFront]);
    }
    dishProfile.push([0, 0]);

    const dishGeo = makeLatheProfile(dishProfile, 28, null, 45);
    dishGeo.rotateX(Math.PI * 0.5);
    const reflectorDish = markNamedPart(makeMesh('dish_parabolic_reflector', dishGeo, matReflector));
    reflectorDish.position.set(0, 0, L.dishVertexZ);
    dishHost.add(reflectorDish);
    dishGeo.dispose();

    // Outer perimeter reinforcement torus rim & 4 calibration tabs
    const rimGeo = new THREE.TorusGeometry(L.rDish + 0.012 * S, 0.024 * S, 10, 28);
    const dishRim = makeMesh('dish_outer_rim', rimGeo, matHull);
    dishRim.position.set(0, 0, L.dishVertexZ + L.dishDepth);
    dishHost.add(dishRim);
    rimGeo.dispose();

    const tabGeo = makeRoundedBox(0.08 * S, 0.045 * S, 0.07 * S, 0.01 * S, 1, 2.5);
    for (let i = 0; i < 4; i++) {
        const ang = i * Math.PI * 0.5;
        const tab = makeMesh(`dish_rim_tab_${i + 1}`, tabGeo, matTrim);
        tab.position.set(
            Math.cos(ang) * (L.rDish + 0.02 * S),
            Math.sin(ang) * (L.rDish + 0.02 * S),
            L.dishVertexZ + L.dishDepth
        );
        tab.rotation.z = ang;
        dishHost.add(tab);
    }
    tabGeo.dispose();

    // 4 Rear radial stiffening ribs bracing cradle to parabolic shell
    for (let i = 0; i < 4; i++) {
        const ang = (i * Math.PI * 0.5) + Math.PI * 0.25;
        const pA = [Math.cos(ang) * 0.16 * S, Math.sin(ang) * 0.16 * S, 0.04 * S];
        const pB = [Math.cos(ang) * (L.rDish * 0.78), Math.sin(ang) * (L.rDish * 0.78), L.dishVertexZ + 0.56 * L.dishDepth - 0.03 * S];
        makeStrutBetween(`dish_back_rib_${i + 1}`, pA, pB, [0.028 * S, 0.020 * S], matFrame, { embed: 0.02 * S, radialSeg: 8, parent: dishHost });
    }

    // Center waveguide collar & gold thermal ring
    const hubGeo = makeLatheProfile([
        [0, 0], [0.16 * S, 0], [0.16 * S, 0.06 * S], [0.11 * S, 0.11 * S], [0, 0.11 * S]
    ], 16);
    hubGeo.rotateX(Math.PI * 0.5);
    const centerHub = makeMesh('dish_center_hub', hubGeo, matMachinedZ);
    centerHub.position.set(0, 0, L.dishVertexZ - 0.01 * S);
    dishHost.add(centerHub);
    hubGeo.dispose();

    const collarGeo = new THREE.TorusGeometry(0.145 * S, 0.018 * S, 8, 18);
    const thermalCollar = makeMesh('dish_thermal_collar', collarGeo, matTrim);
    thermalCollar.position.set(0, 0, L.dishVertexZ + 0.05 * S);
    dishHost.add(thermalCollar);
    collarGeo.dispose();

    // ---- 4. Feedhorn Strut Cage, Focal Receiver, Energy Core & Rotary Micro-Scanner ----
    const anchorT = 0.76;
    const anchorR = anchorT * L.rDish;
    const anchorZ = L.dishVertexZ + anchorT * anchorT * L.dishDepth;
    for (let i = 0; i < L.strutCount; i++) {
        const ang = (i * Math.PI * 2) / L.strutCount + (L.strutCount === 3 ? Math.PI * 0.5 : Math.PI * 0.25);
        const pDish = [Math.cos(ang) * anchorR, Math.sin(ang) * anchorR, anchorZ];
        const pFeed = [Math.cos(ang) * (L.rFeed * 0.72), Math.sin(ang) * (L.rFeed * 0.72), L.focalZ - 0.04 * S];
        makeStrutBetween(`dish_feed_strut_${i + 1}`, pDish, pFeed, [0.020 * S, 0.015 * S], matMachinedZ, { embed: 0.025 * S, radialSeg: 8, parent: dishHost });
    }

    const feedGeo = makeLatheProfile([
        [0, -0.09 * S], [L.rFeed * 0.78, -0.09 * S], [L.rFeed, -0.04 * S],
        [L.rFeed, 0.05 * S], [L.rFeed * 0.80, 0.09 * S], [0, 0.09 * S]
    ], 16);
    feedGeo.rotateX(Math.PI * 0.5);
    const feedhorn = markNamedPart(makeMesh('dish_feedhorn_receiver', feedGeo, matHull));
    feedhorn.position.set(0, 0, L.focalZ);
    dishHost.add(feedhorn);
    feedGeo.dispose();

    const emitterRingGeo = new THREE.TorusGeometry(L.rFeed * 0.88, 0.014 * S, 8, 18);
    const emitterRing = makeMesh('dish_emitter_ring', emitterRingGeo, matGlow, false);
    emitterRing.position.set(0, 0, L.focalZ + 0.03 * S);
    dishHost.add(emitterRing);
    emitterRingGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', dishHost, [0, 0, L.focalZ + 0.06 * S], {
        role: 'energy_core', order: 'XYZ', axes: ['z'],
        limitsDeg: { z: [-360, 360] }
    }));
    corePivot.add(makeMesh('dish_core_emitter', new THREE.SphereGeometry(L.rFeed * 0.42, 10, 8), matGlow, false));

    const lensDomeGeo = makeLatheProfile([
        [0, 0], [L.rFeed * 0.76, 0], [L.rFeed * 0.70, 0.038 * S],
        [L.rFeed * 0.42, 0.068 * S], [0, 0.078 * S]
    ], 14);
    lensDomeGeo.rotateX(Math.PI * 0.5);
    const lensDome = makeMesh('dish_optic_dome', lensDomeGeo, matGlass, false);
    lensDome.position.set(0, 0, L.focalZ + 0.055 * S);
    dishHost.add(lensDome);
    lensDomeGeo.dispose();

    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', dishHost, [0, 0, L.focalZ - 0.01 * S], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['z'],
        limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: 24, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const vaneGeo = makeRoundedBox(0.022 * S, 0.095 * S, 0.026 * S, 0.005 * S, 1, 2.5);
    for (let i = 0; i < 3; i++) {
        const ang = (i * Math.PI * 2) / 3;
        const vane = makeMesh(`dish_scanner_vane_${i + 1}`, vaneGeo, matTrim);
        vane.position.set(Math.cos(ang) * (L.rFeed + 0.038 * S), Math.sin(ang) * (L.rFeed + 0.038 * S), 0);
        vane.rotation.z = ang + Math.PI * 0.5;
        rotorPivot.add(vane);
    }
    vaneGeo.dispose();

    // ---- 5. Standard Sockets & Analytical Colliders ----
    addSocket('port_a', animGroup, [-L.portX, L.portY, 0], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [L.portX, L.portY, 0], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('turret_muzzle', dishHost, [0, 0, L.focalZ + 0.14 * S], [0, 0, 0], { accepts: ['vfx_muzzle'] });

    addAutoCollider([basePlinth, pedCol], { name: 'col_pedestal_base', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider(turretYawPivot, { name: 'col_turret_yoke', type: 'box', parentNode: turretYawPivot, layer: 'mechanism' });
    addAutoCollider(dishHost, { name: 'col_sensor_dish', type: 'box', parentNode: barrelPitchPivot, layer: 'mechanism' });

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