// Asset: urban_cargo_trike | Pack: vehicle_pack | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16A_wheeled_aircraft | Rig: wheeled_vehicle | Align: bottom-only
// Electric delta cargo trike with steerable front fork, hollow cargo bay, telescoping lid struts & optional weather canopy

export const meta = {
    id: 'urban_cargo_trike',
    name: 'Urban Cargo Trike',
    pack: 'vehicle_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.5, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['driveable_vehicle', 'cargo_carrier', 'openable_cargo_bay'],
    sceneTags: ['vehicle', 'trike', 'cargo', 'urban', 'delivery', 'electric', 'stylized_hero'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'express_amber', options: ['express_amber', 'eco_mint', 'civic_cobalt'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        cargoLength: { type: 'number', group: 'proportion', default: 1.18, min: 0.96, max: 1.44, step: 0.12 },
        hasWeatherCanopy: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Express Courier',
            values: { colorway: 'express_amber', accentColor: '', cargoLength: 1.18, hasWeatherCanopy: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Open Trike',
            values: { colorway: 'eco_mint', accentColor: '', cargoLength: 0.96, hasWeatherCanopy: false, openAmount: 0.0, nightMode: false, scale: 0.9 }
        },
        grand_max: {
            label: 'Extended Heavy Open',
            values: { colorway: 'civic_cobalt', accentColor: '#FF9E2C', cargoLength: 1.44, hasWeatherCanopy: true, openAmount: 0.8, nightMode: false, scale: 1.1 }
        },
        night_or_state: {
            label: 'Night Express Shift',
            values: { colorway: 'civic_cobalt', accentColor: '#00E5FF', cargoLength: 1.30, hasWeatherCanopy: true, openAmount: 0.0, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Sunlit Open Utility',
            values: { colorway: 'eco_mint', accentColor: '#FF9E2C', cargoLength: 1.30, hasWeatherCanopy: false, openAmount: 0.6, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['delivery_courier_rider', 'insulated_parcel_crate', 'ebike_charging_dock', 'city_bike_lane_bollard'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeOffsetGroup, mountPivotAtLocal,
        buildVehicleWheel, buildTelescopingPiston,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['express_amber', 'eco_mint', 'civic_cobalt'], 'express_amber');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const cargoLength = clamp(options.cargoLength, 0.96, 1.44, 1.18);
    const hasWeatherCanopy = options.hasWeatherCanopy !== undefined ? Boolean(options.hasWeatherCanopy) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, cargoLength, hasWeatherCanopy, openAmount, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        express_amber: {
            body: '#E89B2D', frame: '#2A303A', panel: '#FFF6E5',
            trim: '#232830', rim: '#C2CDD8', caliper: '#C93B4B',
            saddle: '#4A3222', light: '#00E5FF', stripe: '#2A303A'
        },
        eco_mint: {
            body: '#3B8C5A', frame: '#262E2C', panel: '#EEF5FB',
            trim: '#202624', rim: '#D0D8E0', caliper: '#E89B2D',
            saddle: '#5A3A22', light: '#00E5FF', stripe: '#1E5233'
        },
        civic_cobalt: {
            body: '#2F6FD6', frame: '#222834', panel: '#EEF5FB',
            trim: '#1C212A', rim: '#B8C4D0', caliper: '#FF9E2C',
            saddle: '#362A24', light: '#FF9E2C', stripe: '#1A3E7A'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.express_amber;
    const lightHex = resolveHex(accentColor, pal.light);

    const cargoLenS = cargoLength * S;
    const boxFrontZ = -0.10 * S;
    const boxRearZ = boxFrontZ - cargoLenS;
    const rearAxleZ = boxRearZ + cargoLenS * 0.44;
    const frontAxleZ = 0.96 * S;

    const L = strictLayout({
        S,
        cargoLen: cargoLenS,
        boxW: 0.76 * S,
        boxHalfW: 0.38 * S,
        boxH: 0.64 * S,
        boxWallT: 0.036 * S,
        boxFrontZ,
        boxRearZ,
        boxCenterZ: (boxFrontZ + boxRearZ) * 0.5,
        bedFloorY: 0.44 * S,
        boxTopY: 1.08 * S,
        rWheelRear: 0.30 * S,
        rWheelFront: 0.32 * S,
        tireWRear: 0.13 * S,
        tireWFront: 0.12 * S,
        trackHalfW: 0.49 * S,
        rearAxleZ,
        frontAxleZ,
        bbZ: 0.24 * S,
        bbY: 0.34 * S,
        seatPostZ: 0.08 * S,
        saddleY: 0.94 * S,
        headTubeZ: 0.80 * S,
        headTubeTopY: 0.92 * S,
        headTubeBotY: 0.66 * S,
        stemTopY: 1.12 * S,
        canopyRoofY: 1.82 * S,
        canopyHalfW: 0.41 * S,
        rTube: 0.024 * S,
        hasWeatherCanopy
    });

    const matBody = makeMat('mat_trike_body', 'primary_surface', {
        color: pal.body, roughness: roleProfile.roughnessLadder.armorOrPaint, metalness: 0.14, hdrClearcoat: 0.72
    });
    const matFrame = makeMat('mat_trike_frame', 'secondary_trim', {
        color: pal.frame, roughness: 0.42, metalness: 0.36, hdrMetalness: 0.72
    });
    const matTrim = makeMat('mat_trike_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.80, metalness: 0.06, microKind: 'rubber'
    });
    const matGrip = makeMat('mat_trike_grip', 'secondary_trim', {
        color: '#20242B', roughness: 0.84, metalness: 0.04, microKind: 'knurled_grip'
    });
    const matSaddle = makeMat('mat_trike_saddle', 'cloth_accent', {
        color: pal.saddle, roughness: 0.72, metalness: 0.04, microKind: 'leather'
    });
    const matCardboard = makeMat('mat_parcel_kraft', 'wood_natural', {
        color: '#B88954', roughness: 0.86, metalness: 0.02, microKind: 'cork'
    });
    const matParcelAlt = makeMat('mat_parcel_blue', 'cloth_accent', {
        color: '#4E7FA8', roughness: 0.78, metalness: 0.04, microKind: 'cloth'
    });
    const matTape = makeMat('mat_parcel_tape', 'secondary_trim', {
        color: '#E5CFA3', roughness: 0.52, metalness: 0.02
    });
    const matTire = makeMat('mat_trike_tire', 'secondary_trim', {
        color: '#1E2228', roughness: 0.88, metalness: 0.02, microKind: 'rubber', aoAxis: 'radial_x'
    });
    const matRim = makeMat('mat_trike_rim', 'metal_hardware', {
        color: pal.rim, roughness: 0.24, metalness: 0.54, hdrMetalness: 0.90, aoAxis: 'radial_x'
    });
    const matRotor = makeMat('mat_trike_rotor', 'metal_hardware', {
        color: '#707884', roughness: 0.34, metalness: 0.54, hdrMetalness: 0.85, aoAxis: 'radial_x'
    });
    const matCaliper = makeMat('mat_trike_caliper', 'primary_surface', {
        color: pal.caliper, roughness: 0.26, metalness: 0.20, aoAxis: 'radial_x'
    });
    const matChrome = makeMat('mat_trike_chrome', 'metal_hardware', {
        color: '#D6DFE8', roughness: 0.16, metalness: 0.58, hdrMetalness: 0.92
    });
    const matBrass = makeMat('mat_trike_brass', 'metal_hardware', {
        color: '#D4A24C', roughness: 0.28, metalness: 0.54, hdrMetalness: 0.86
    });
    const matGlass = makeMat('mat_trike_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.14, transparent: true, opacity: 0.48,
        side: THREE.FrontSide, depthWrite: false
    });
    const matHeadlight = makeMat('mat_trike_headlight', 'emissive_core', {
        color: '#FFF6E5', roughness: 0.12, metalness: 0.06,
        emissive: '#FFF6E5', emissiveIntensity: nightMode ? 1.65 : 0.30,
        dayEmissive: '#FFF6E5', dayEmissiveIntensity: 0.30,
        nightEmissive: '#FFF6E5', nightEmissiveIntensity: 1.65, nightUseAccent: false
    });
    const matAccentLight = makeMat('mat_trike_accent_light', 'emissive_core', {
        color: lightHex, roughness: 0.14, metalness: 0.05,
        emissive: lightHex, emissiveIntensity: nightMode ? 1.45 : 0.28,
        dayEmissive: lightHex, dayEmissiveIntensity: 0.28,
        nightEmissive: lightHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });
    const matTailLight = makeMat('mat_trike_taillight', 'emissive_core', {
        color: '#FF2A3C', roughness: 0.14, metalness: 0.05,
        emissive: '#FF2A3C', emissiveIntensity: nightMode ? 1.45 : 0.26,
        dayEmissive: '#FF2A3C', dayEmissiveIntensity: 0.26,
        nightEmissive: '#FF2A3C', nightEmissiveIntensity: 1.45, nightUseAccent: false
    });

    const matLiveryDecal = makeCanvasDecal('decal_cargo_livery', (ctx, w, h) => {
        ctx.fillStyle = pal.panel;
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = pal.stripe;
        ctx.fillRect(0, h * 0.72, w, h * 0.28);
        ctx.fillStyle = pal.body;
        ctx.fillRect(0, h * 0.65, w, h * 0.07);
        ctx.fillStyle = pal.body;
        ctx.beginPath();
        ctx.moveTo(w * 0.10, h * 0.18);
        ctx.lineTo(w * 0.17, h * 0.18);
        ctx.lineTo(w * 0.14, h * 0.34);
        ctx.lineTo(w * 0.20, h * 0.34);
        ctx.lineTo(w * 0.11, h * 0.56);
        ctx.lineTo(w * 0.13, h * 0.39);
        ctx.lineTo(w * 0.08, h * 0.39);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = '#1E242E';
        ctx.font = 'bold 54px sans-serif';
        ctx.textAlign = 'left';
        ctx.fillText('METRO CARGO', w * 0.24, h * 0.38, w * 0.70);
        ctx.fillStyle = '#525964';
        ctx.font = 'bold 28px sans-serif';
        ctx.fillText('ZERO-EMISSION E-TRIKE', w * 0.24, h * 0.54, w * 0.70);
        ctx.fillStyle = '#FFF6E5';
        ctx.font = 'bold 30px monospace';
        ctx.fillText('UNIT 07  //  CITY EXPRESS', w * 0.08, h * 0.90, w * 0.84);
    }, { width: 512, height: 256, roughness: 0.44, metalness: 0.04, transparent: false });

    const matPlateDecal = makeCanvasDecal('decal_rear_plate', (ctx, w, h) => {
        ctx.fillStyle = '#EEF5FB';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#252A34';
        ctx.lineWidth = 10;
        ctx.strokeRect(8, 8, w - 16, h - 16);
        ctx.fillStyle = '#3B8C5A';
        ctx.fillRect(14, 14, w * 0.18, h - 28);
        ctx.fillStyle = '#FFF6E5';
        ctx.font = 'bold 28px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('EV', w * 0.11, h * 0.62, w * 0.14);
        ctx.fillStyle = '#1C212A';
        ctx.font = 'bold 68px monospace';
        ctx.fillText('MC-307', w * 0.58, h * 0.68, w * 0.72);
    }, { width: 256, height: 128, roughness: 0.36, metalness: 0.08, transparent: false });

    const matDashDecal = makeCanvasDecal('decal_ebike_dash', (ctx, w, h) => {
        ctx.fillStyle = '#101822';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = lightHex;
        ctx.lineWidth = 6;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = lightHex;
        ctx.font = 'bold 76px monospace';
        ctx.textAlign = 'center';
        ctx.fillText('24', w * 0.34, h * 0.62, w * 0.42);
        ctx.font = 'bold 22px sans-serif';
        ctx.fillText('KM/H', w * 0.34, h * 0.82, w * 0.42);
        ctx.fillStyle = '#56A846';
        for (let i = 0; i < 4; i++) {
            ctx.fillRect(w * 0.64, h * (0.68 - i * 0.14), w * 0.24, h * 0.09);
        }
        ctx.fillStyle = '#EEF5FB';
        ctx.font = 'bold 20px sans-serif';
        ctx.fillText('ECO+', w * 0.76, h * 0.86, w * 0.28);
    }, {
        width: 256, height: 160, roughness: 0.16, metalness: 0.06, transparent: false,
        dayEmissive: lightHex, dayEmissiveIntensity: 0.22,
        nightEmissive: lightHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.express_amber;
        const lx = rHex(applied.accentColor, p.light);
        if (matByName.mat_trike_body) matByName.mat_trike_body.color.set(p.body);
        if (matByName.mat_trike_frame) matByName.mat_trike_frame.color.set(p.frame);
        if (matByName.mat_trike_rim) matByName.mat_trike_rim.color.set(p.rim);
        if (matByName.mat_trike_caliper) matByName.mat_trike_caliper.color.set(p.caliper);
        if (matByName.mat_trike_saddle) matByName.mat_trike_saddle.color.set(p.saddle);
        if (matByName.mat_trike_accent_light) {
            matByName.mat_trike_accent_light.color.set(lx);
            setDayEmissive(matByName.mat_trike_accent_light, lx, 0.28);
            setNightEmissive(matByName.mat_trike_accent_light, lx, 1.45);
        }
        if (matByName.decal_ebike_dash) {
            setDayEmissive(matByName.decal_ebike_dash, lx, 0.22);
            setNightEmissive(matByName.decal_ebike_dash, lx, 1.15);
        }
    });

    // ---- 1. Single-Root Chassis Pivot ----
    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, 0, 0], {
        role: 'vehicle_chassis', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-6, 6], z: [-8, 8] }
    }));

    // Main hydroformed step-through spine & head tube
    const spineGeo = makeTaperedTube([
        [0, L.headTubeTopY - 0.04 * S, L.headTubeZ],
        [0, L.headTubeBotY - 0.02 * S, L.headTubeZ - 0.08 * S],
        [0, L.bbY + 0.02 * S, L.bbZ + 0.14 * S],
        [0, L.bbY, L.bbZ],
        [0, L.bedFloorY - 0.04 * S, L.boxFrontZ + 0.06 * S],
        [0, L.bedFloorY - 0.04 * S, L.boxRearZ + 0.08 * S]
    ], [0.032 * S, 0.038 * S, 0.040 * S, 0.038 * S, 0.034 * S, 0.028 * S], 18, 10, { capEnds: true });
    chassisPivot.add(markNamedPart(makeMesh('frame_main_spine', spineGeo, matFrame)));

    const headTubeGeo = makeLatheProfile([
        [0, -0.14 * S], [0.036 * S, -0.14 * S], [0.040 * S, -0.11 * S],
        [0.036 * S, 0.11 * S], [0.040 * S, 0.14 * S], [0, 0.14 * S]
    ], 12);
    const headTube = makeMesh('frame_head_tube', headTubeGeo, matFrame);
    headTube.position.set(0, (L.headTubeTopY + L.headTubeBotY) * 0.5, L.headTubeZ);
    headTube.rotation.x = -0.22;
    chassisPivot.add(headTube);
    headTubeGeo.dispose();

    // Seat tube, crossbrace & step-through floorboard
    makeStrutBetween('frame_seat_tube', [0, L.bbY, L.bbZ], [0, L.saddleY - 0.08 * S, L.seatPostZ], [0.026 * S, 0.022 * S], matFrame, { parent: chassisPivot, embed: 0.02 * S });
    makeStrutBetween('frame_step_brace', [0, L.headTubeBotY + 0.04 * S, L.headTubeZ - 0.04 * S], [0, L.bbY + 0.24 * S, L.seatPostZ + 0.04 * S], 0.018 * S, matFrame, { parent: chassisPivot, embed: 0.02 * S });

    // Downtube Lithium Battery Pack + Charge LED Bar
    const batteryPack = makeMesh('downtube_battery_pack', bakeConvexEdgeHighlight(makeRoundedBox(0.12 * S, 0.14 * S, 0.42 * S, 0.022 * S, 2, 2.4)), matTrim);
    batteryPack.position.set(0, L.bbY + 0.22 * S, L.bbZ + 0.26 * S);
    batteryPack.rotation.x = -0.66;
    const batteryLed = makeMesh('battery_charge_bar', makeRoundedBox(0.024 * S, 0.014 * S, 0.14 * S, 0.005 * S, 1, 2.6), matAccentLight, false);
    batteryLed.position.set(0, L.bbY + 0.285 * S, L.bbZ + 0.29 * S);
    batteryLed.rotation.x = -0.66;
    chassisPivot.add(markNamedPart(batteryPack), batteryLed);

    // Rider Saddle, Seatpost & Pedal Crankset
    const seatPost = makeMesh('saddle_post', makeLatheProfile([[0, 0], [0.018 * S, 0], [0.018 * S, 0.16 * S], [0, 0.16 * S]], 10), matChrome);
    seatPost.position.set(0, L.saddleY - 0.18 * S, L.seatPostZ);
    const saddleShell = makeMesh('rider_saddle', bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.075 * S, 0.30 * S, 0.030 * S, 2, 2.3, 0.82)), matSaddle);
    saddleShell.position.set(0, L.saddleY, L.seatPostZ - 0.01 * S);
    chassisPivot.add(seatPost, markNamedPart(saddleShell));

    const bbShell = makeMesh('bottom_bracket_shell', makeLatheProfile([[0, -0.075 * S], [0.042 * S, -0.075 * S], [0.042 * S, 0.075 * S], [0, 0.075 * S]], 12), matFrame);
    bbShell.rotation.z = Math.PI * 0.5;
    bbShell.position.set(0, L.bbY, L.bbZ);
    const chainGuard = makeMesh('chainring_guard', makeLatheProfile([[0, -0.014 * S], [0.11 * S, -0.014 * S], [0.11 * S, 0.014 * S], [0, 0.014 * S]], 16), matTrim);
    chainGuard.rotation.z = Math.PI * 0.5;
    chainGuard.position.set(-0.088 * S, L.bbY, L.bbZ);
    chassisPivot.add(bbShell, chainGuard);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const armEndY = L.bbY + sgn * 0.12 * S;
        const armEndZ = L.bbZ + sgn * 0.08 * S;
        makeStrutBetween(`crank_arm_${tag}`, [sgn * 0.09 * S, L.bbY, L.bbZ], [sgn * 0.11 * S, armEndY, armEndZ], 0.015 * S, matChrome, { parent: chassisPivot, embed: 0.01 * S });
        const pedal = makeMesh(`pedal_${tag}`, makeRoundedBox(0.11 * S, 0.026 * S, 0.095 * S, 0.008 * S, 1, 2.5), matGrip);
        pedal.position.set(sgn * 0.165 * S, armEndY, armEndZ);
        chassisPivot.add(pedal);
    }

    // ---- 2. Rear Subframe, Differential Axle, Coilovers, Fenders & Wheels ----
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const rail = makeMesh(`rear_subframe_rail_${tag}`, makeRoundedBox(0.042 * S, 0.048 * S, L.cargoLen + 0.08 * S, 0.010 * S, 1, 2.5), matFrame);
        rail.position.set(sgn * (L.boxHalfW - 0.07 * S), L.bedFloorY - 0.036 * S, L.boxCenterZ);
        chassisPivot.add(rail);

        // Rear coilover shock strut from axle to subframe rail
        makeStrutBetween(`rear_shock_${tag}`, [sgn * 0.34 * S, L.rWheelRear + 0.02 * S, L.rearAxleZ], [sgn * 0.31 * S, L.bedFloorY - 0.02 * S, L.rearAxleZ + 0.08 * S], 0.018 * S, matChrome, { parent: chassisPivot, embed: 0.015 * S });
        const springCoil = makeMesh(`rear_coil_${tag}`, makeLatheProfile([[0, 0], [0.032 * S, 0], [0.032 * S, 0.09 * S], [0, 0.09 * S]], 10), matCaliper);
        springCoil.position.set(sgn * 0.325 * S, L.rWheelRear + 0.035 * S, L.rearAxleZ + 0.04 * S);
        springCoil.rotation.x = 0.42;
        chassisPivot.add(springCoil);
    }

    // Solid Rear Axle + Central Electric Hub-Drive Motor Drum
    makeStrutBetween('rear_axle_shaft', [-L.trackHalfW, L.rWheelRear, L.rearAxleZ], [L.trackHalfW, L.rWheelRear, L.rearAxleZ], 0.028 * S, matChrome, { parent: chassisPivot, embed: 0.02 * S });
    const motorDrum = makeMesh('rear_drive_motor', makeLatheProfile([
        [0, -0.14 * S], [0.085 * S, -0.14 * S], [0.105 * S, -0.11 * S],
        [0.105 * S, 0.11 * S], [0.085 * S, 0.14 * S], [0, 0.14 * S]
    ], 14), matFrame);
    motorDrum.rotation.z = Math.PI * 0.5;
    motorDrum.position.set(0, L.rWheelRear, L.rearAxleZ);
    chassisPivot.add(markNamedPart(motorDrum));

    // Rear Fenders, Stays & Wheels
    const rearFenderGeo = new THREE.TorusGeometry(L.rWheelRear + 0.046 * S, 0.034 * S, 7, 16, Math.PI * 0.92);
    rearFenderGeo.rotateY(Math.PI * 0.5);
    rearFenderGeo.scale(1.65, 1.0, 1.0);
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const fender = makeMesh(`rear_fender_${side}`, rearFenderGeo, matBody);
        fender.position.set(sgn * L.trackHalfW, L.rWheelRear, L.rearAxleZ);
        fender.rotation.x = -0.06;
        const mudflap = makeMesh(`rear_mudflap_${side}`, makeRoundedBox(L.tireWRear * 1.15, 0.14 * S, 0.016 * S, 0.005 * S, 1, 2.5), matTrim);
        mudflap.position.set(sgn * L.trackHalfW, L.rWheelRear - 0.06 * S, L.rearAxleZ - (L.rWheelRear + 0.048 * S));
        mudflap.rotation.x = 0.18;
        chassisPivot.add(fender, mudflap);

        makeStrutBetween(`fender_stay_${side}`, [sgn * (L.boxHalfW - 0.04 * S), L.bedFloorY - 0.02 * S, L.rearAxleZ], [sgn * L.trackHalfW, L.rWheelRear + L.rWheelRear + 0.04 * S, L.rearAxleZ], 0.012 * S, matFrame, { parent: chassisPivot, embed: 0.015 * S });

        const wPivot = markNamedPart(mountPivotAtLocal(`wheel_r${side}_pivot`, chassisPivot, [sgn * L.trackHalfW, L.rWheelRear, L.rearAxleZ], {
            role: 'wheel_roll', axes: ['x'], limitsDeg: { x: [-360, 360] }
        }));
        buildVehicleWheel(`wheel_r${side}`, wPivot, {
            scale: S, wheelR: L.rWheelRear, tireW: L.tireWRear, side, spokeCount: 6
        }, { tire: matTire, rim: matRim, rotor: matRotor, caliper: matCaliper });
    }
    rearFenderGeo.dispose();

    // ---- 3. Hollow Cargo Bay, 512px Livery & Interior Parcels ----
    const bedFloor = makeMesh('cargo_bed_floor', bakeConvexEdgeHighlight(makeRoundedBox(L.boxW, 0.048 * S, L.cargoLen, 0.012 * S, 2, 2.5)), matFrame);
    bedFloor.position.set(0, L.bedFloorY, L.boxCenterZ);
    const frontWall = makeMesh('cargo_wall_front', bakeConvexEdgeHighlight(makeRoundedBox(L.boxW, L.boxH, L.boxWallT, 0.010 * S, 2, 2.5)), matBody);
    frontWall.position.set(0, L.bedFloorY + L.boxH * 0.5, L.boxFrontZ - L.boxWallT * 0.5);
    const rearWall = makeMesh('cargo_wall_rear', makeRecessedPanel(L.boxW, L.boxH, L.boxWallT, 0.040 * S, 0.018 * S, 0.008 * S, { upAxis: '-z' }), matBody);
    rearWall.position.set(0, L.bedFloorY + L.boxH * 0.5, L.boxRearZ + L.boxWallT * 0.5);
    chassisPivot.add(markNamedPart(bedFloor), frontWall, markNamedPart(rearWall));

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const sideWall = makeMesh(`cargo_wall_${tag}`, makeRecessedPanel(L.boxWallT, L.boxH, L.cargoLen - L.boxWallT * 1.4, 0.042 * S, 0.016 * S, 0.008 * S, { upAxis: sgn > 0 ? '+x' : '-x' }), matBody);
        sideWall.position.set(sgn * (L.boxHalfW - L.boxWallT * 0.5), L.bedFloorY + L.boxH * 0.5, L.boxCenterZ);
        chassisPivot.add(markNamedPart(sideWall));

        mountSurfaceDecal(`cargo_livery_${tag}`, sideWall, matLiveryDecal, [L.cargoLen * 0.72, L.boxH * 0.62], {
            face: sgn > 0 ? '+x' : '-x', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: chassisPivot
        });

        // Vertical corner bumper posts (front & rear)
        for (const [zTag, zPos] of [['f', L.boxFrontZ], ['r', L.boxRearZ]]) {
            const cornerPost = makeMesh(`cargo_corner_${zTag}${tag}`, makeRoundedBox(0.056 * S, L.boxH + 0.04 * S, 0.056 * S, 0.014 * S, 1, 2.5), matTrim);
            cornerPost.position.set(sgn * (L.boxHalfW + 0.006 * S), L.bedFloorY + L.boxH * 0.5, zPos);
            chassisPivot.add(cornerPost);
        }
    }

    // Rear Bumper Bar, Taillights & License Plate
    const rearBumper = makeMesh('rear_bumper_bar', makeTaperedTube([
        [-L.boxHalfW - 0.04 * S, L.bedFloorY - 0.02 * S, L.boxRearZ + 0.04 * S],
        [-L.boxHalfW - 0.04 * S, L.bedFloorY - 0.02 * S, L.boxRearZ - 0.09 * S],
        [L.boxHalfW + 0.04 * S, L.bedFloorY - 0.02 * S, L.boxRearZ - 0.09 * S],
        [L.boxHalfW + 0.04 * S, L.bedFloorY - 0.02 * S, L.boxRearZ + 0.04 * S]
    ], 0.020 * S, 16, 8, { capEnds: true }), matTrim);
    chassisPivot.add(markNamedPart(rearBumper));

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const tlHousing = makeMesh(`taillight_housing_${tag}`, makeRoundedBox(0.16 * S, 0.075 * S, 0.045 * S, 0.012 * S, 1, 2.5), matTrim);
        tlHousing.position.set(sgn * 0.24 * S, L.bedFloorY + 0.10 * S, L.boxRearZ - 0.018 * S);
        const tlLens = makeMesh(`taillight_lens_${tag}`, makeRoundedBox(0.11 * S, 0.042 * S, 0.018 * S, 0.006 * S, 1, 2.6), matTailLight, false);
        tlLens.position.set(sgn * 0.255 * S, L.bedFloorY + 0.10 * S, L.boxRearZ - 0.036 * S);
        const turnLens = makeMesh(`turn_signal_${tag}`, makeRoundedBox(0.032 * S, 0.042 * S, 0.018 * S, 0.005 * S, 1, 2.6), matAccentLight, false);
        turnLens.position.set(sgn * 0.175 * S, L.bedFloorY + 0.10 * S, L.boxRearZ - 0.036 * S);
        chassisPivot.add(tlHousing, tlLens, turnLens);
    }

    const plateMount = makeMesh('rear_plate_mount', makeRoundedBox(0.24 * S, 0.12 * S, 0.018 * S, 0.006 * S, 1, 2.5), matTrim);
    plateMount.position.set(0, L.bedFloorY + 0.10 * S, L.boxRearZ - 0.014 * S);
    chassisPivot.add(plateMount);
    mountSurfaceDecal('rear_license_plate', plateMount, matPlateDecal, [0.21 * S, 0.10 * S], {
        face: '-z', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: chassisPivot
    });

    // Interior Delivery Parcels inside Hollow Cargo Bay (visible when lid opens)
    const p1 = makeMesh('parcel_box_main', bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.30 * S, 0.38 * S, 0.014 * S, 1, 2.5)), matCardboard);
    p1.position.set(0.14 * S, L.bedFloorY + 0.175 * S, L.boxCenterZ + 0.10 * S);
    p1.rotation.y = 0.06;
    const p1Tape = makeMesh('parcel_tape_main', makeRoundedBox(0.055 * S, 0.306 * S, 0.386 * S, 0.004 * S, 1, 2.5), matTape);
    p1Tape.position.copy(p1.position);
    p1Tape.rotation.copy(p1.rotation);

    const p2 = makeMesh('parcel_box_tall', bakeConvexEdgeHighlight(makeRoundedBox(0.26 * S, 0.38 * S, 0.28 * S, 0.014 * S, 1, 2.5)), matParcelAlt);
    p2.position.set(-0.17 * S, L.bedFloorY + 0.215 * S, L.boxCenterZ - 0.08 * S);
    p2.rotation.y = -0.05;

    const p3 = makeMesh('parcel_box_small', bakeConvexEdgeHighlight(makeRoundedBox(0.28 * S, 0.20 * S, 0.26 * S, 0.012 * S, 1, 2.5)), matCardboard);
    p3.position.set(0.12 * S, L.bedFloorY + 0.125 * S, L.boxCenterZ - 0.24 * S);
    p3.rotation.y = -0.08;
    chassisPivot.add(p1, p1Tape, p2, p3);

    // Hero Asymmetry: Left Rear Safety Whip Antenna + Right Side Delivery Holster
    makeStrutBetween('safety_whip_mast', [L.boxHalfW + 0.01 * S, L.boxTopY - 0.12 * S, L.boxRearZ + 0.04 * S], [L.boxHalfW + 0.05 * S, L.boxTopY + 0.62 * S, L.boxRearZ - 0.04 * S], [0.009 * S, 0.005 * S], matChrome, { parent: chassisPivot, embed: 0.02 * S });
    const whipBeacon = makeMesh('safety_whip_beacon', makeRoundedBox(0.036 * S, 0.052 * S, 0.036 * S, 0.014 * S, 1, 2.4), matAccentLight, false);
    whipBeacon.position.set(L.boxHalfW + 0.05 * S, L.boxTopY + 0.63 * S, L.boxRearZ - 0.04 * S);
    const scannerHolster = makeMesh('side_scanner_holster', bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.19 * S, 0.14 * S, 0.014 * S, 1, 2.5)), matSaddle);
    scannerHolster.position.set(-L.boxHalfW - 0.032 * S, L.bedFloorY + 0.42 * S, L.boxFrontZ - 0.14 * S);
    const holsterClasp = makeMesh('side_holster_clasp', makeRoundedBox(0.018 * S, 0.045 * S, 0.05 * S, 0.005 * S, 1, 2.5), matBrass);
    holsterClasp.position.set(-L.boxHalfW - 0.064 * S, L.bedFloorY + 0.46 * S, L.boxFrontZ - 0.14 * S);
    chassisPivot.add(whipBeacon, scannerHolster, holsterClasp);

    // ---- 4. Articulated Cargo Lid + Twin Telescoping Gas Struts ----
    const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', chassisPivot, [0, L.boxTopY, L.boxRearZ], {
        role: 'hinge_lid', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-70, 0] }, defaultOpenRatio: openAmount
    }));
    const lidOffset = makeOffsetGroup(lidPivot, 'lid_offset', { rot: [-openAmount * 1.12, 0, 0] });

    const lidPanel = makeMesh('cargo_lid_panel', bakeConvexEdgeHighlight(makeRoundedBox(L.boxW + 0.04 * S, 0.065 * S, L.cargoLen + 0.04 * S, 0.018 * S, 2, 2.4)), matBody);
    lidPanel.position.set(0, 0.032 * S, L.cargoLen * 0.5);
    const lidRim = makeMesh('cargo_lid_gasket', makeRoundedBox(L.boxW + 0.02 * S, 0.022 * S, L.cargoLen + 0.02 * S, 0.008 * S, 1, 2.5), matTrim);
    lidRim.position.set(0, 0.006 * S, L.cargoLen * 0.5);
    const lidHandle = makeMesh('cargo_lid_handle', makeRoundedBox(0.18 * S, 0.032 * S, 0.036 * S, 0.010 * S, 1, 2.4), matChrome);
    lidHandle.position.set(0, 0.045 * S, L.cargoLen + 0.024 * S);
    lidOffset.add(markNamedPart(lidPanel), lidRim, lidHandle);

    // Top-down lid reinforcement ribs + rear hinges
    for (const sgn of [-1, 0, 1]) {
        const rib = makeMesh(`lid_rib_${sgn + 1}`, makeRoundedBox(0.055 * S, 0.024 * S, L.cargoLen * 0.82, 0.008 * S, 1, 2.5), matTrim);
        rib.position.set(sgn * 0.22 * S, 0.068 * S, L.cargoLen * 0.5);
        lidOffset.add(rib);
    }
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const hinge = makeMesh(`lid_hinge_${tag}`, makeRoundedBox(0.055 * S, 0.042 * S, 0.058 * S, 0.010 * S, 1, 2.5), matChrome);
        hinge.position.set(sgn * 0.24 * S, 0.008 * S, 0.0);
        lidOffset.add(hinge);

        buildTelescopingPiston(
            `lid_strut_${tag}`,
            chassisPivot, [sgn * (L.boxHalfW - 0.052 * S), L.boxTopY - 0.22 * S, L.boxRearZ + 0.22 * S],
            lidOffset, [sgn * (L.boxHalfW - 0.052 * S), 0.012 * S, 0.44 * S],
            [0.014 * S, 0.008 * S],
            { cylinder: matTrim, rod: matChrome },
            { maxStrokeRatio: 2.2 }
        );
    }

    // ---- 5. Steerable Front Fork, Wheel, Handlebars, Basket & Telemetry ----
    const steerFPivot = markNamedPart(mountPivotAtLocal('steer_f_pivot', chassisPivot, [0, L.rWheelFront, L.frontAxleZ], {
        role: 'wheel_steer', order: 'YXZ', axes: ['y'], limitsDeg: { y: [-38, 38] }
    }));

    const wheelFPivot = markNamedPart(mountPivotAtLocal('wheel_f_pivot', steerFPivot, [0, 0, 0], {
        role: 'wheel_roll', axes: ['x'], limitsDeg: { x: [-360, 360] }
    }));
    buildVehicleWheel('wheel_f', wheelFPivot, {
        scale: S, wheelR: L.rWheelFront, tireW: L.tireWFront, side: 'l', spokeCount: 6
    }, { tire: matTire, rim: matRim, rotor: matRotor, caliper: matCaliper });

    const forkCrownY = L.headTubeBotY - L.rWheelFront;
    const forkTopY = L.headTubeTopY - L.rWheelFront;
    const stemTopLocalY = L.stemTopY - L.rWheelFront;
    const forkCrownZ = L.headTubeZ - L.frontAxleZ;

    // Fork Bridges & Twin Telescopic Stanchions
    for (const [yTag, yVal] of [['low', forkCrownY], ['up', forkTopY]]) {
        const crown = makeMesh(`fork_crown_${yTag}`, makeRoundedBox(0.22 * S, 0.036 * S, 0.075 * S, 0.010 * S, 1, 2.5), matFrame);
        crown.position.set(0, yVal, forkCrownZ * (yTag === 'up' ? 1.15 : 0.85));
        steerFPivot.add(crown);
    }
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        makeStrutBetween(`fork_lower_${tag}`, [sgn * 0.092 * S, 0, 0], [sgn * 0.092 * S, forkCrownY + 0.02 * S, forkCrownZ * 0.85], 0.021 * S, matFrame, { parent: steerFPivot, embed: 0.015 * S });
        makeStrutBetween(`fork_upper_${tag}`, [sgn * 0.092 * S, forkCrownY, forkCrownZ * 0.85], [sgn * 0.092 * S, forkTopY + 0.02 * S, forkCrownZ * 1.15], 0.016 * S, matChrome, { parent: steerFPivot, embed: 0.015 * S });
    }
    makeStrutBetween('front_axle_pin', [-0.105 * S, 0, 0], [0.105 * S, 0, 0], 0.018 * S, matChrome, { parent: steerFPivot, embed: 0.01 * S });

    // Front Mudguard Fender
    const frontFenderGeo = new THREE.TorusGeometry(L.rWheelFront + 0.044 * S, 0.032 * S, 7, 16, Math.PI * 0.88);
    frontFenderGeo.rotateY(Math.PI * 0.5);
    frontFenderGeo.scale(1.55, 1.0, 1.0);
    const frontFender = makeMesh('front_fender', frontFenderGeo, matBody);
    frontFender.rotation.x = 0.14;
    steerFPivot.add(frontFender);
    frontFenderGeo.dispose();

    // Handlebar Stem, Swept Bars, Grips, Brake Levers & Telemetry Dash
    makeStrutBetween('handlebar_stem', [0, forkTopY, forkCrownZ * 1.15], [0, stemTopLocalY, forkCrownZ * 1.35], 0.022 * S, matFrame, { parent: steerFPivot, embed: 0.02 * S });
    const barZ = forkCrownZ * 1.35;
    const handleBar = makeMesh('handlebar_tube', makeTaperedTube([
        [-0.36 * S, stemTopLocalY - 0.01 * S, barZ - 0.10 * S],
        [-0.22 * S, stemTopLocalY + 0.015 * S, barZ - 0.02 * S],
        [0, stemTopLocalY, barZ],
        [0.22 * S, stemTopLocalY + 0.015 * S, barZ - 0.02 * S],
        [0.36 * S, stemTopLocalY - 0.01 * S, barZ - 0.10 * S]
    ], 0.015 * S, 16, 8, { capEnds: true }), matChrome);
    steerFPivot.add(markNamedPart(handleBar));

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const grip = makeMesh(`handlebar_grip_${tag}`, makeLatheProfile([[0, -0.075 * S], [0.022 * S, -0.075 * S], [0.022 * S, 0.075 * S], [0, 0.075 * S]], 10), matGrip);
        grip.rotation.z = Math.PI * 0.5;
        grip.rotation.y = sgn * -0.45;
        grip.position.set(sgn * 0.31 * S, stemTopLocalY - 0.002 * S, barZ - 0.072 * S);
        const lever = makeMesh(`brake_lever_${tag}`, makeRoundedBox(0.11 * S, 0.016 * S, 0.022 * S, 0.005 * S, 1, 2.5), matFrame);
        lever.position.set(sgn * 0.24 * S, stemTopLocalY - 0.018 * S, barZ + 0.025 * S);
        lever.rotation.y = sgn * -0.35;
        steerFPivot.add(grip, lever);
    }

    // Asymmetric Thumb Bell on Left Bar
    const bellDome = makeMesh('handlebar_bell', makeLatheProfile([[0, 0], [0.026 * S, 0], [0.024 * S, 0.018 * S], [0.012 * S, 0.028 * S], [0, 0.030 * S]], 10), matBrass);
    bellDome.position.set(0.19 * S, stemTopLocalY + 0.018 * S, barZ - 0.015 * S);
    steerFPivot.add(bellDome);

    // 512px E-Bike Telemetry Console
    const dashBody = makeMesh('handlebar_dash', bakeConvexEdgeHighlight(makeRoundedBox(0.15 * S, 0.095 * S, 0.032 * S, 0.010 * S, 1, 2.5)), matTrim);
    dashBody.position.set(0, stemTopLocalY + 0.045 * S, barZ + 0.038 * S);
    dashBody.rotation.x = -0.68;
    steerFPivot.add(markNamedPart(dashBody));
    mountSurfaceDecal('handlebar_dash_ui', dashBody, matDashDecal, [0.128 * S, 0.078 * S], {
        face: '-z', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: steerFPivot
    });

    // Dual-Beam Front LED Headlight & Utility Front Basket
    const hlHousing = makeMesh('front_headlight_housing', bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.095 * S, 0.10 * S, 0.024 * S, 2, 2.4)), matTrim);
    hlHousing.position.set(0, forkTopY + 0.04 * S, forkCrownZ * 0.85 + 0.14 * S);
    const hlLens = makeMesh('front_headlight_lens', makeRoundedBox(0.125 * S, 0.062 * S, 0.022 * S, 0.010 * S, 1, 2.6), matHeadlight, false);
    hlLens.position.set(0, forkTopY + 0.04 * S, forkCrownZ * 0.85 + 0.192 * S);
    makeStrutBetween('headlight_bracket', [0, forkTopY, forkCrownZ * 1.15], [0, forkTopY + 0.04 * S, forkCrownZ * 0.85 + 0.12 * S], 0.012 * S, matFrame, { parent: steerFPivot, embed: 0.01 * S });
    steerFPivot.add(markNamedPart(hlHousing), hlLens);

    const basketFloor = makeMesh('front_basket_floor', makeRoundedBox(0.34 * S, 0.024 * S, 0.24 * S, 0.008 * S, 1, 2.5), matFrame);
    basketFloor.position.set(0, forkCrownY + 0.08 * S, forkCrownZ * 0.85 + 0.17 * S);
    const basketRim = makeMesh('front_basket_rim', makeTaperedTube([
        [-0.17 * S, forkCrownY + 0.22 * S, forkCrownZ * 0.85 + 0.05 * S],
        [-0.17 * S, forkCrownY + 0.22 * S, forkCrownZ * 0.85 + 0.29 * S],
        [0.17 * S, forkCrownY + 0.22 * S, forkCrownZ * 0.85 + 0.29 * S],
        [0.17 * S, forkCrownY + 0.22 * S, forkCrownZ * 0.85 + 0.05 * S]
    ], 0.010 * S, 16, 8, { closed: true }), matFrame);
    steerFPivot.add(basketFloor, basketRim);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        makeStrutBetween(`basket_post_f_${tag}`, [sgn * 0.16 * S, forkCrownY + 0.08 * S, forkCrownZ * 0.85 + 0.28 * S], [sgn * 0.16 * S, forkCrownY + 0.22 * S, forkCrownZ * 0.85 + 0.28 * S], 0.008 * S, matFrame, { parent: steerFPivot, embed: 0.01 * S });
        makeStrutBetween(`basket_post_r_${tag}`, [sgn * 0.16 * S, forkCrownY + 0.08 * S, forkCrownZ * 0.85 + 0.06 * S], [sgn * 0.16 * S, forkCrownY + 0.22 * S, forkCrownZ * 0.85 + 0.06 * S], 0.008 * S, matFrame, { parent: steerFPivot, embed: 0.01 * S });
        makeStrutBetween(`basket_brace_${tag}`, [sgn * 0.09 * S, forkCrownY, forkCrownZ * 0.85], [sgn * 0.14 * S, forkCrownY + 0.08 * S, forkCrownZ * 0.85 + 0.16 * S], 0.010 * S, matFrame, { parent: steerFPivot, embed: 0.015 * S });
    }

    // ---- 6. Optional Weather Canopy, Windscreen & Side Mirrors ----
    if (hasWeatherCanopy) {
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const archGeo = makeTaperedTube([
                [sgn * (L.boxHalfW - 0.03 * S), L.boxTopY - 0.04 * S, L.boxFrontZ - 0.02 * S],
                [sgn * L.canopyHalfW, L.canopyRoofY - 0.08 * S, L.boxFrontZ + 0.04 * S],
                [sgn * L.canopyHalfW, L.canopyRoofY, L.seatPostZ + 0.28 * S],
                [sgn * (L.canopyHalfW - 0.04 * S), L.canopyRoofY - 0.06 * S, L.headTubeZ - 0.02 * S],
                [sgn * 0.24 * S, L.headTubeTopY + 0.04 * S, L.headTubeZ + 0.04 * S]
            ], 0.019 * S, 20, 8, { capEnds: true });
            chassisPivot.add(markNamedPart(makeMesh(`canopy_arch_${tag}`, archGeo, matFrame)));

            // Lower front strut anchoring arch to head tube collar
            makeStrutBetween(`canopy_front_brace_${tag}`, [sgn * 0.24 * S, L.headTubeTopY + 0.04 * S, L.headTubeZ + 0.04 * S], [0, L.headTubeBotY + 0.08 * S, L.headTubeZ - 0.02 * S], 0.015 * S, matFrame, { parent: chassisPivot, embed: 0.02 * S });

            // Side Rear-View Mirrors on Canopy Front Pillars
            makeStrutBetween(`mirror_stalk_${tag}`, [sgn * 0.30 * S, L.stemTopY + 0.24 * S, L.headTubeZ + 0.02 * S], [sgn * 0.44 * S, L.stemTopY + 0.28 * S, L.headTubeZ + 0.04 * S], 0.008 * S, matTrim, { parent: chassisPivot, embed: 0.01 * S });
            const mirrorCap = makeMesh(`mirror_cap_${tag}`, makeRoundedBox(0.10 * S, 0.075 * S, 0.032 * S, 0.014 * S, 1, 2.4), matTrim);
            mirrorCap.position.set(sgn * 0.47 * S, L.stemTopY + 0.28 * S, L.headTubeZ + 0.04 * S);
            mirrorCap.rotation.y = sgn * -0.25;
            chassisPivot.add(mirrorCap);
        }

        // Aerodynamic Canopy Roof Shell + Front Marker Bar
        const canopyRoof = makeMesh('canopy_roof_shell', bakeConvexEdgeHighlight(makeRoundedBox(L.canopyHalfW * 2.08, 0.062 * S, 0.94 * S, 0.024 * S, 2, 2.4)), matBody);
        canopyRoof.position.set(0, L.canopyRoofY + 0.022 * S, L.seatPostZ + 0.30 * S);
        const roofMarkerBar = makeMesh('canopy_front_beacon', makeRoundedBox(0.38 * S, 0.036 * S, 0.042 * S, 0.010 * S, 1, 2.6), matAccentLight, false);
        roofMarkerBar.position.set(0, L.canopyRoofY + 0.028 * S, L.seatPostZ + 0.77 * S);
        chassisPivot.add(markNamedPart(canopyRoof), roofMarkerBar);

        // Polycarbonate Front Windscreen + Asymmetric Wiper
        const windscreen = makeMesh('canopy_windscreen', makeRoundedBox(0.56 * S, 0.74 * S, 0.016 * S, 0.008 * S, 1, 2.5), matGlass, false);
        windscreen.position.set(0, L.headTubeTopY + 0.44 * S, L.headTubeZ + 0.02 * S);
        windscreen.rotation.x = -0.14;
        const wiperArm = makeMesh('windscreen_wiper', makeRoundedBox(0.016 * S, 0.30 * S, 0.018 * S, 0.004 * S, 1, 2.5), matTrim);
        wiperArm.position.set(-0.08 * S, L.headTubeTopY + 0.24 * S, L.headTubeZ + 0.048 * S);
        wiperArm.rotation.x = -0.14;
        wiperArm.rotation.z = -0.34;
        chassisPivot.add(markNamedPart(windscreen), wiperArm);
    }

    // ---- 7. Sockets & Analytical Colliders ----
    addSocket('driver_seat', chassisPivot, [0, L.saddleY + 0.04 * S, L.seatPostZ], [0, 0, 0], { accepts: ['character_driver'] });
    addSocket('cargo_slot_1', chassisPivot, [0, L.bedFloorY + 0.04 * S, L.boxCenterZ + 0.16 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('cargo_slot_2', chassisPivot, [0, L.bedFloorY + 0.04 * S, L.boxCenterZ - 0.18 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addAutoCollider(chassisPivot, { name: 'col_trike_chassis', type: 'box', parentNode: chassisPivot, layer: 'vehicle' });
    addAutoCollider(lidOffset, { name: 'col_trike_lid', type: 'box', parentNode: lidOffset, layer: 'vehicle' });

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
            wheelRadius: Number(L.rWheelRear.toFixed(4)),
            wheelbase: Number((L.frontAxleZ - L.rearAxleZ).toFixed(4))
        }
    });
}