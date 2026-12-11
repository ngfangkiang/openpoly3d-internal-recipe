// Asset: tow_truck | Pack: vehicle_pack | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16A_wheeled_aircraft | Rig: wheeled_vehicle | Style: stylized_hero
// Heavy roadside recovery tow truck with articulated hydraulic boom, telescoping jib, winch & openable doors.

export const meta = {
    id: 'tow_truck',
    name: 'Roadside Recovery Tow Truck',
    pack: 'vehicle_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.8, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['driveable_vehicle', 'openable_doors', 'articulated_boom', 'towing_hook'],
    sceneTags: ['vehicle', 'truck', 'tow_truck', 'recovery', 'utility', 'stylized_hero'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'highway_amber', options: ['highway_amber', 'rescue_crimson', 'municipal_blue'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        chassisLength: { type: 'number', group: 'proportion', default: 4.8, min: 4.4, max: 5.4, step: 0.2 },
        hasLightbarAndCones: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Highway Amber', values: { colorway: 'highway_amber', accentColor: '', chassisLength: 4.8, hasLightbarAndCones: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Utility', values: { colorway: 'municipal_blue', accentColor: '', chassisLength: 4.4, hasLightbarAndCones: false, openAmount: 0.0, nightMode: false, scale: 0.9 } },
        grand_max: { label: 'Heavy Wrecker Active', values: { colorway: 'rescue_crimson', accentColor: '', chassisLength: 5.4, hasLightbarAndCones: true, openAmount: 0.8, nightMode: false, scale: 1.1 } },
        night_or_state: { label: 'Night Roadside Patrol', values: { colorway: 'highway_amber', accentColor: '#FF9E2C', chassisLength: 4.8, hasLightbarAndCones: true, openAmount: 0.0, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Metro Recovery Open', values: { colorway: 'rescue_crimson', accentColor: '#00E5FF', chassisLength: 5.0, hasLightbarAndCones: false, openAmount: 0.6, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['city_asphalt_road', 'roadside_traffic_cone', 'compact_city_sedan', 'highway_service_garage'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, lodSeg,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeGroup, makeOffsetGroup, mountPivotAtLocal,
        makeWheelWellChassis, buildVehicleGreenhouse, buildArticulatedVehicleDoor,
        buildVehicleSideMirror, buildVehicleWheel, buildVehicleInterior,
        buildTelescopingPiston,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart,
        addSocket, addCollider, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['highway_amber', 'rescue_crimson', 'municipal_blue'], 'highway_amber');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const chassisLength = clamp(options.chassisLength, 4.4, 5.4, 4.8);
    const hasLightbarAndCones = options.hasLightbarAndCones !== undefined ? Boolean(options.hasLightbarAndCones) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, chassisLength, hasLightbarAndCones, openAmount, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        highway_amber: { body: '#E8A317', trim: '#272D36', boom: '#D98B14', rim: '#C4CFD9', caliper: '#E63946', beacon: '#FF9E2C', stripe: '#FFF6E5' },
        rescue_crimson: { body: '#C93B4B', trim: '#222730', boom: '#D4A24C', rim: '#C8D2DC', caliper: '#FFBE0B', beacon: '#FF9E2C', stripe: '#FFF6E5' },
        municipal_blue: { body: '#2F6FD6', trim: '#242A33', boom: '#E0A82E', rim: '#BCC7D4', caliper: '#FF9E2C', beacon: '#00E5FF', stripe: '#EEF5FB' }
    };
    const pal = PALETTES[colorway] || PALETTES.highway_amber;
    const beaconHex = resolveHex(accentColor, pal.beacon);

    const lenS = chassisLength * S;
    const rWheel = 0.44 * S;
    const frontAxleZ = lenS * 0.32;
    const rearAxleZ = -lenS * 0.28;
    const doorFrontZ = frontAxleZ - rWheel - 0.14 * S;
    const doorRearZ = doorFrontZ - 0.96 * S;
    const cabRearBotZ = doorRearZ - 0.20 * S;
    const cabRearTopZ = doorRearZ - 0.12 * S;
    const bedFrontZ = cabRearBotZ - 0.04 * S;
    const bedRearZ = -lenS * 0.5 + 0.06 * S;
    const bedLen = bedFrontZ - bedRearZ;
    const boomPivotZ = bedFrontZ - Math.min(0.62 * S, bedLen * 0.32);

    const L = strictLayout({
        S,
        length: lenS,
        width: 2.04 * S,
        groundClearance: 0.28 * S,
        beltlineY: 1.06 * S,
        roofY: 1.88 * S,
        rWheel,
        tireW: 0.32 * S,
        frontAxleZ,
        rearAxleZ,
        trackHalfW: 0.88 * S,
        doorFrontZ,
        doorRearZ,
        doorBotY: 0.46 * S,
        cabRearBotZ,
        cabRearTopZ,
        windshieldTopZ: doorFrontZ - 0.32 * S,
        bedFrontZ,
        bedRearZ,
        bedLen,
        lockerW: 0.44 * S,
        lockerH: 0.42 * S,
        boomPivotZ,
        boomPivotY: 1.62 * S,
        boomOuterLen: Math.max(1.38 * S, bedLen * 0.72),
        boomInnerLen: 0.96 * S,
        boomBasePitchRad: 0.36 + openAmount * 0.28,
        boomSlideMeters: openAmount * 0.46 * S,
        hasLightbarAndCones
    });

    const matBody = makeMat('mat_tow_body', 'primary_surface', {
        color: pal.body, roughness: roleProfile.roughnessLadder.armorOrPaint || 0.24, metalness: 0.14,
        hdrClearcoat: 0.75, weathering: roleProfile.weatheringPreset
    });
    const matBoom = makeMat('mat_tow_boom', 'primary_surface', {
        color: pal.boom, roughness: 0.32, metalness: 0.18, hdrClearcoat: 0.50, weathering: 'subtle'
    });
    const matTrim = makeMat('mat_tow_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.80, metalness: 0.06, microKind: 'panel_lines'
    });
    const matDeck = makeMat('mat_tow_deck', 'metal_hardware', {
        color: '#464E59', roughness: 0.42, metalness: 0.50, hdrMetalness: 0.82, microKind: 'knurled_grip'
    });
    const matTire = makeMat('mat_tow_tire', 'secondary_trim', {
        color: '#1E2229', roughness: 0.88, metalness: 0.02, microKind: 'rubber', aoAxis: 'radial_x'
    });
    const matRim = makeMat('mat_tow_rim', 'metal_hardware', {
        color: pal.rim, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, aoAxis: 'radial_x'
    });
    const matRotor = makeMat('mat_tow_rotor', 'metal_hardware', {
        color: '#6C7480', roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86, aoAxis: 'radial_x'
    });
    const matCaliper = makeMat('mat_tow_caliper', 'primary_surface', {
        color: pal.caliper, roughness: 0.28, metalness: 0.18, aoAxis: 'radial_x'
    });
    const matChrome = makeMat('mat_tow_chrome', 'metal_hardware', {
        color: '#D8E1EA', roughness: 0.18, metalness: 0.58, hdrMetalness: 0.94
    });
    const matSteel = makeMat('mat_tow_steel', 'metal_hardware', {
        color: '#6E7784', roughness: 0.32, metalness: 0.54, hdrMetalness: 0.86
    });
    const matCable = makeMat('mat_tow_cable', 'metal_hardware', {
        color: '#3A414A', roughness: 0.48, metalness: 0.46, hdrMetalness: 0.78
    });
    const matCone = makeMat('mat_tow_cone', 'cloth_accent', {
        color: '#FF5A1F', roughness: 0.44, metalness: 0.04
    });
    const matGlass = makeMat('mat_tow_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.09, metalness: 0.14, transparent: true, opacity: 0.54,
        side: THREE.FrontSide, depthWrite: false
    });
    const matHeadlight = makeMat('mat_tow_headlight', 'emissive_core', {
        color: '#FFF6E5', roughness: 0.12, metalness: 0.05,
        emissive: '#FFF6E5', emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: '#FFF6E5', dayEmissiveIntensity: 0.28,
        nightEmissive: '#FFF6E5', nightEmissiveIntensity: 1.55, nightUseAccent: false
    });
    const matBeacon = makeMat('mat_tow_beacon', 'emissive_core', {
        color: beaconHex, roughness: 0.12, metalness: 0.05,
        emissive: beaconHex, emissiveIntensity: nightMode ? 1.65 : 0.38,
        dayEmissive: beaconHex, dayEmissiveIntensity: 0.38,
        nightEmissive: beaconHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });
    const matTailLight = makeMat('mat_tow_taillight', 'emissive_core', {
        color: '#FF2A3C', roughness: 0.14, metalness: 0.05,
        emissive: '#FF2A3C', emissiveIntensity: nightMode ? 1.45 : 0.26,
        dayEmissive: '#FF2A3C', dayEmissiveIntensity: 0.26,
        nightEmissive: '#FF2A3C', nightEmissiveIntensity: 1.45, nightUseAccent: false
    });

    const doorLiveryMat = makeCanvasDecal('mat_tow_door_livery', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = pal.trim;
        ctx.fillRect(0, h * 0.62, w, h * 0.22);
        ctx.fillStyle = pal.stripe;
        ctx.fillRect(0, h * 0.56, w, h * 0.05);
        ctx.fillStyle = '#FFF6E5';
        ctx.font = 'bold 54px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('24/7 RECOVERY', w * 0.5, h * 0.34, w * 0.88);
        ctx.fillStyle = pal.beacon;
        ctx.font = 'bold 34px sans-serif';
        ctx.fillText('UNIT T-04', w * 0.5, h * 0.73, w * 0.82);
    }, { width: 512, height: 256, roughness: 0.36, metalness: 0.08 });

    const chevronDecalMat = makeCanvasDecal('mat_tow_chevron', (ctx, w, h) => {
        ctx.fillStyle = '#1E2229';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#FFB800';
        const stripeW = 48;
        for (let x = -h; x < w + h; x += stripeW * 2) {
            ctx.beginPath();
            ctx.moveTo(x, h);
            ctx.lineTo(x + stripeW, h);
            ctx.lineTo(x + stripeW + h, 0);
            ctx.lineTo(x + h, 0);
            ctx.closePath();
            ctx.fill();
        }
        ctx.strokeStyle = '#3A414A';
        ctx.lineWidth = 10;
        ctx.strokeRect(5, 5, w - 10, h - 10);
    }, { width: 512, height: 128, roughness: 0.45, metalness: 0.05, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.highway_amber;
        const bx = rHex(applied.accentColor, p.beacon);
        if (matByName.mat_tow_body) matByName.mat_tow_body.color.set(p.body);
        if (matByName.mat_tow_boom) matByName.mat_tow_boom.color.set(p.boom);
        if (matByName.mat_tow_trim) matByName.mat_tow_trim.color.set(p.trim);
        if (matByName.mat_tow_rim) matByName.mat_tow_rim.color.set(p.rim);
        if (matByName.mat_tow_caliper) matByName.mat_tow_caliper.color.set(p.caliper);
        if (matByName.mat_tow_beacon) {
            matByName.mat_tow_beacon.color.set(bx);
            setDayEmissive(matByName.mat_tow_beacon, bx, 0.38);
            setNightEmissive(matByName.mat_tow_beacon, bx, 1.65);
        }
    });

    // ---- 1. Root Chassis Pivot & Wheel-Well Sculpted Lower Body ----
    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, 0, 0], {
        role: 'vehicle_chassis', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-5, 5], z: [-5, 5] }
    }));

    const chassisGeo = makeWheelWellChassis({
        length: L.length,
        width: L.width,
        groundClearance: L.groundClearance,
        beltlineY: L.beltlineY,
        hoodSlopeDrop: 0.10 * S,
        trunkSlopeDrop: 0.0,
        hoodLength: L.length * 0.5 - L.doorFrontZ,
        trunkLength: L.cabRearBotZ + L.length * 0.5,
        doorCutout: { zRear: L.doorRearZ, zFront: L.doorFrontZ, botY: L.doorBotY },
        axles: [
            { z: L.frontAxleZ, wheelRadius: L.rWheel, clearance: 0.058 * S, tireWidth: L.tireW },
            { z: L.rearAxleZ, wheelRadius: L.rWheel, clearance: 0.058 * S, tireWidth: L.tireW }
        ]
    });
    const lowerChassisMesh = markNamedPart(makeMesh('tow_lower_chassis', chassisGeo, matBody));
    chassisPivot.add(lowerChassisMesh);
    chassisGeo.dispose();

    // ---- 2. Heavy Front Push Bumper, Grille, Hood Bulge & Headlights ----
    const frontZ = L.length * 0.5;
    const frontBumper = makeMesh('front_push_bumper', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 1.03, 0.24 * S, 0.24 * S, 0.028 * S, 2, 2.4)), matChrome);
    frontBumper.position.set(0, L.groundClearance + 0.14 * S, frontZ + 0.04 * S);
    chassisPivot.add(frontBumper);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const pad = makeMesh(`push_pad_${tag}`, makeRoundedBox(0.14 * S, 0.36 * S, 0.10 * S, 0.018 * S, 2, 2.4), matTrim);
        pad.position.set(sgn * 0.44 * S, L.groundClearance + 0.26 * S, frontZ + 0.15 * S);
        chassisPivot.add(pad);
        makeStrutBetween(`bullbar_post_${tag}`, [sgn * 0.44 * S, L.groundClearance + 0.24 * S, frontZ + 0.10 * S], [sgn * 0.44 * S, L.beltlineY - 0.10 * S, frontZ + 0.11 * S], 0.028 * S, matTrim, { parent: chassisPivot });
    }
    makeStrutBetween('bullbar_top_rail', [-0.46 * S, L.beltlineY - 0.12 * S, frontZ + 0.11 * S], [0.46 * S, L.beltlineY - 0.12 * S, frontZ + 0.11 * S], 0.026 * S, matTrim, { parent: chassisPivot });
    makeStrutBetween('bullbar_mid_rail', [-0.46 * S, L.groundClearance + 0.40 * S, frontZ + 0.11 * S], [0.46 * S, L.groundClearance + 0.40 * S, frontZ + 0.11 * S], 0.022 * S, matTrim, { parent: chassisPivot });

    const frontGrille = makeMesh('front_grille', makeRecessedPanel(L.width * 0.54, 0.36 * S, 0.09 * S, 0.028 * S, 0.048 * S, 0.010 * S), matChrome);
    frontGrille.position.set(0, L.groundClearance + 0.46 * S, frontZ - 0.005 * S);
    chassisPivot.add(frontGrille);

    for (let i = -1; i <= 1; i++) {
        const slat = makeMesh(`grille_slat_${i + 2}`, makeRoundedBox(L.width * 0.46, 0.028 * S, 0.03 * S, 0.006 * S, 1, 2.6), matTrim);
        slat.position.set(0, L.groundClearance + 0.46 * S + i * 0.085 * S, frontZ + 0.015 * S);
        chassisPivot.add(slat);
    }

    const hoodBulge = makeMesh('hood_power_bulge', bakeConvexEdgeHighlight(makeRoundedBox(0.92 * S, 0.075 * S, (frontZ - L.doorFrontZ) * 0.72, 0.022 * S, 2, 2.5)), matBody);
    hoodBulge.position.set(0, L.beltlineY - 0.02 * S, (frontZ + L.doorFrontZ) * 0.5 - 0.04 * S);
    hoodBulge.rotation.x = 0.07;
    chassisPivot.add(hoodBulge);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const hlY = L.groundClearance + 0.46 * S;
        const hlBezel = makeMesh(`headlight_bezel_${tag}`, makeRecessedPanel(0.32 * S, 0.22 * S, 0.08 * S, 0.024 * S, 0.038 * S, 0.008 * S), matTrim);
        hlBezel.position.set(sgn * 0.72 * S, hlY, frontZ - 0.008 * S);
        const hlLens = makeMesh(`headlight_lens_${tag}`, makeRoundedBox(0.24 * S, 0.12 * S, 0.026 * S, 0.008 * S, 1, 2.6), matHeadlight, false);
        hlLens.position.set(sgn * 0.72 * S, hlY + 0.025 * S, frontZ + 0.020 * S);
        const turnLens = makeMesh(`turn_signal_${tag}`, makeRoundedBox(0.24 * S, 0.045 * S, 0.024 * S, 0.006 * S, 1, 2.6), matBeacon, false);
        turnLens.position.set(sgn * 0.72 * S, hlY - 0.062 * S, frontZ + 0.020 * S);
        chassisPivot.add(hlBezel, hlLens, turnLens);
    }

    // ---- 3. Cab Greenhouse, Openable Doors, Side Mirrors, Interior & Running Boards ----
    const gh = buildVehicleGreenhouse('tow_cab_greenhouse', chassisPivot, {
        scale: S,
        beltlineY: L.beltlineY,
        roofY: L.roofY,
        cabinHalfW: L.width * 0.46,
        roofHalfW: L.width * 0.40,
        frontBotZ: L.doorFrontZ,
        frontTopZ: L.windshieldTopZ,
        rearBotZ: L.cabRearBotZ,
        rearTopZ: L.cabRearTopZ,
        openableFrontDoors: true,
        doorFrontZ: L.doorFrontZ,
        doorRearZ: L.doorRearZ
    }, { body: matBody, trim: matTrim, glass: matGlass });

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const door = buildArticulatedVehicleDoor(side, chassisPivot, {
            scale: S,
            greenhouse: gh,
            doorFrontZ: L.doorFrontZ,
            doorRearZ: L.doorRearZ,
            doorBotY: L.doorBotY,
            beltlineY: L.beltlineY,
            bodyHalfW: L.width * 0.5,
            openAmount
        }, { body: matBody, trim: matTrim, interior: matTrim, glass: matGlass });
        buildVehicleSideMirror(side, door, { body: matBody, trim: matTrim, glass: matGlass }, { scale: S });

        mountSurfaceDecal(`door_livery_${side}`, door.outerPanel, doorLiveryMat, [0.70 * S, 0.34 * S], {
            face: side === 'l' ? '+x' : '-x',
            surfaceOffset: 0.005,
            conformToSurface: 'auto',
            parent: door.doorHost
        });

        const stepBoard = makeMesh(`running_board_${side}`, bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.06 * S, 1.04 * S, 0.012 * S, 2, 2.5)), matDeck);
        stepBoard.position.set(sgn * (L.width * 0.5 + 0.04 * S), L.groundClearance + 0.05 * S, (L.doorFrontZ + L.doorRearZ) * 0.5);
        chassisPivot.add(stepBoard);
    }

    const interior = buildVehicleInterior(chassisPivot, {
        scale: S,
        width: L.width,
        groundClearance: L.groundClearance,
        beltlineY: L.beltlineY,
        doorFrontZ: L.doorFrontZ,
        seatZ: (L.doorFrontZ + L.doorRearZ) * 0.5 - 0.08 * S,
        hudColor: beaconHex
    }, { trim: matTrim });

    // Cab roof visor & optional amber lightbar + air horns
    const cabVisor = makeMesh('cab_sun_visor', makeRoundedBox(L.width * 0.78, 0.055 * S, 0.16 * S, 0.012 * S, 2, 2.5), matTrim);
    cabVisor.position.set(0, L.roofY - 0.02 * S, L.windshieldTopZ + 0.06 * S);
    cabVisor.rotation.x = 0.22;
    chassisPivot.add(cabVisor);

    if (L.hasLightbarAndCones) {
        const barBase = makeMesh('roof_lightbar_base', makeRoundedBox(1.18 * S, 0.055 * S, 0.24 * S, 0.014 * S, 2, 2.5), matTrim);
        barBase.position.set(0, L.roofY + 0.032 * S, (L.windshieldTopZ + L.cabRearTopZ) * 0.5);
        chassisPivot.add(barBase);

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const pod = makeMesh(`roof_beacon_pod_${tag}`, makeRoundedBox(0.38 * S, 0.10 * S, 0.21 * S, 0.024 * S, 2, 2.4), matBeacon, false);
            pod.position.set(sgn * 0.36 * S, L.roofY + 0.095 * S, (L.windshieldTopZ + L.cabRearTopZ) * 0.5);
            chassisPivot.add(pod);
        }
        const centerPod = makeMesh('roof_beacon_center', makeRoundedBox(0.28 * S, 0.09 * S, 0.19 * S, 0.018 * S, 2, 2.5), matHeadlight, false);
        centerPod.position.set(0, L.roofY + 0.09 * S, (L.windshieldTopZ + L.cabRearTopZ) * 0.5);
        chassisPivot.add(centerPod);

        const hornGeo = makeLatheProfile([[0, 0], [0.022 * S, 0.02 * S], [0.024 * S, 0.24 * S], [0.052 * S, 0.34 * S], [0, 0.34 * S]], lodSeg(10, 8));
        hornGeo.rotateX(Math.PI * 0.5);
        for (const sgn of [-1, 1]) {
            const horn = makeMesh(`cab_air_horn_${sgn > 0 ? 'l' : 'r'}`, hornGeo, matChrome);
            horn.position.set(sgn * 0.58 * S, L.roofY + 0.05 * S, L.windshieldTopZ - 0.12 * S);
            chassisPivot.add(horn);
        }
        hornGeo.dispose();
    }

    // ---- 4. Rear Wrecker Bed, Side Equipment Lockers, Headache Rack & Asymmetric Details ----
    const deckCenterZ = (L.bedFrontZ + L.bedRearZ) * 0.5;
    const bedDeck = makeMesh('wrecker_deck_floor', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.96, 0.08 * S, L.bedLen, 0.014 * S, 2, 2.5)), matDeck);
    bedDeck.position.set(0, L.beltlineY + 0.03 * S, deckCenterZ);
    chassisPivot.add(bedDeck);

    const lockerCenterY = L.beltlineY + 0.06 * S + L.lockerH * 0.5;
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const lx = sgn * (L.width * 0.5 - L.lockerW * 0.5 - 0.01 * S);
        const lockerBox = makeMesh(`side_locker_${side}`, bakeConvexEdgeHighlight(makeRoundedBox(L.lockerW, L.lockerH, L.bedLen * 0.94, 0.024 * S, 2, 2.4)), matBody);
        lockerBox.position.set(lx, lockerCenterY, deckCenterZ);
        chassisPivot.add(lockerBox);

        const doorPanel = makeMesh(`locker_door_${side}`, makeRecessedPanel(0.055 * S, L.lockerH * 0.72, L.bedLen * 0.52, 0.022 * S, 0.026 * S, 0.008 * S, { upAxis: side === 'l' ? '+x' : '-x' }), matTrim);
        doorPanel.position.set(sgn * (L.width * 0.5 - 0.01 * S), lockerCenterY, deckCenterZ + 0.06 * S);
        chassisPivot.add(doorPanel);

        const handle = makeMesh(`locker_handle_${side}`, makeRoundedBox(0.032 * S, 0.045 * S, 0.14 * S, 0.008 * S, 1, 2.6), matChrome);
        handle.position.set(sgn * (L.width * 0.5 + 0.012 * S), lockerCenterY + 0.04 * S, deckCenterZ + 0.06 * S);
        chassisPivot.add(handle);

        const marker = makeMesh(`side_marker_${side}`, makeRoundedBox(0.025 * S, 0.05 * S, 0.12 * S, 0.006 * S, 1, 2.6), matBeacon, false);
        marker.position.set(sgn * (L.width * 0.5 + 0.006 * S), lockerCenterY - 0.10 * S, L.bedRearZ + 0.22 * S);
        chassisPivot.add(marker);
    }

    // Headache rack / safety gantry behind cab
    const rackZ = L.bedFrontZ - 0.08 * S;
    const rackTopY = L.roofY + 0.06 * S;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        makeStrutBetween(`headache_post_${tag}`, [sgn * 0.78 * S, L.beltlineY + 0.04 * S, rackZ], [sgn * 0.66 * S, rackTopY, rackZ], 0.042 * S, matTrim, { parent: chassisPivot });
        makeStrutBetween(`headache_brace_${tag}`, [sgn * 0.66 * S, rackTopY - 0.06 * S, rackZ], [sgn * 0.78 * S, L.beltlineY + L.lockerH + 0.04 * S, rackZ - 0.42 * S], 0.030 * S, matTrim, { parent: chassisPivot });

        const workLamp = makeMesh(`work_floodlight_${tag}`, makeRoundedBox(0.18 * S, 0.10 * S, 0.08 * S, 0.014 * S, 1, 2.5), matHeadlight, false);
        workLamp.position.set(sgn * 0.46 * S, rackTopY + 0.06 * S, rackZ - 0.04 * S);
        chassisPivot.add(workLamp);
    }
    makeStrutBetween('headache_top_bar', [-0.68 * S, rackTopY, rackZ], [0.68 * S, rackTopY, rackZ], 0.042 * S, matTrim, { parent: chassisPivot });
    makeStrutBetween('headache_mid_bar', [-0.72 * S, L.beltlineY + 0.56 * S, rackZ], [0.72 * S, L.beltlineY + 0.56 * S, rackZ], 0.032 * S, matTrim, { parent: chassisPivot });

    // Hero Asymmetry: Right-side vertical chrome exhaust stack + Left-side fire extinguisher & traffic cones
    const stackX = -(L.width * 0.43);
    const stackZ = L.cabRearBotZ - 0.07 * S;
    const stackPipeGeo = makeTaperedTube([
        [stackX, L.beltlineY - 0.16 * S, stackZ],
        [stackX, L.roofY + 0.14 * S, stackZ],
        [stackX - 0.08 * S, L.roofY + 0.28 * S, stackZ - 0.08 * S]
    ], [0.052 * S, 0.052 * S, 0.048 * S], lodSeg(10, 8), lodSeg(10, 8), { capEnds: true });
    chassisPivot.add(makeMesh('exhaust_stack_r', stackPipeGeo, matChrome));
    stackPipeGeo.dispose();

    const heatShieldGeo = makeLatheProfile([[0.068 * S, 0], [0.068 * S, 0.68 * S]], lodSeg(10, 8));
    const heatShield = makeMesh('exhaust_heat_shield_r', heatShieldGeo, matSteel);
    heatShield.position.set(stackX, L.beltlineY + 0.08 * S, stackZ);
    chassisPivot.add(heatShield);
    heatShieldGeo.dispose();

    const extGeo = makeLatheProfile([[0, 0], [0.075 * S, 0], [0.075 * S, 0.34 * S], [0.045 * S, 0.40 * S], [0, 0.40 * S]], lodSeg(10, 8));
    const extinguisher = makeMesh('safety_extinguisher_l', extGeo, matCaliper);
    extinguisher.position.set(0.62 * S, L.beltlineY + L.lockerH + 0.04 * S, rackZ - 0.22 * S);
    chassisPivot.add(extinguisher);
    extGeo.dispose();

    if (L.hasLightbarAndCones) {
        const coneGeo = makeLatheProfile([[0, 0], [0.11 * S, 0], [0.11 * S, 0.03 * S], [0.085 * S, 0.04 * S], [0.025 * S, 0.34 * S], [0, 0.34 * S]], lodSeg(10, 8));
        for (let i = 0; i < 2; i++) {
            const cone = makeMesh(`traffic_cone_${i + 1}`, coneGeo, matCone);
            cone.position.set(L.width * 0.5 - L.lockerW * 0.5, L.beltlineY + L.lockerH + 0.055 * S, L.bedRearZ + 0.36 * S + i * 0.26 * S);
            chassisPivot.add(cone);
        }
        coneGeo.dispose();
    }

    // ---- 5. Heavy Rear Bumper, Chevron Plate, Taillights & Wheel-Lift Stinger ----
    const rearZ = -L.length * 0.5;
    const rearBumper = makeMesh('rear_recovery_bumper', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 1.0, 0.28 * S, 0.22 * S, 0.024 * S, 2, 2.5)), matTrim);
    rearBumper.position.set(0, L.groundClearance + 0.24 * S, rearZ - 0.02 * S);
    chassisPivot.add(rearBumper);

    const chevronPlate = makeMesh('rear_chevron_plate', makeRoundedBox(1.12 * S, 0.22 * S, 0.04 * S, 0.008 * S, 1, 2.6), matTrim);
    chevronPlate.position.set(0, L.beltlineY - 0.16 * S, rearZ - 0.02 * S);
    chassisPivot.add(chevronPlate);
    mountSurfaceDecal('rear_chevron_decal', chevronPlate, chevronDecalMat, [1.04 * S, 0.18 * S], {
        face: '-z', surfaceOffset: 0.005, conformToSurface: 'auto', parent: chassisPivot
    });

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const tlBezel = makeMesh(`taillight_bezel_${tag}`, makeRecessedPanel(0.28 * S, 0.16 * S, 0.07 * S, 0.020 * S, 0.032 * S, 0.006 * S), matTrim);
        tlBezel.rotation.y = Math.PI;
        tlBezel.position.set(sgn * 0.78 * S, L.beltlineY - 0.14 * S, rearZ + 0.005 * S);
        const tlLens = makeMesh(`taillight_lens_${tag}`, makeRoundedBox(0.22 * S, 0.10 * S, 0.024 * S, 0.008 * S, 1, 2.6), matTailLight, false);
        tlLens.position.set(sgn * 0.78 * S, L.beltlineY - 0.14 * S, rearZ - 0.026 * S);
        chassisPivot.add(tlBezel, tlLens);
    }

    // Under-lift wheel stinger bar
    const stingerBeam = makeMesh('wheel_lift_stinger_beam', bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.12 * S, 0.82 * S, 0.016 * S, 2, 2.5)), matSteel);
    stingerBeam.position.set(0, L.groundClearance + 0.08 * S, rearZ - 0.26 * S);
    const stingerCross = makeMesh('wheel_lift_crossbar', bakeConvexEdgeHighlight(makeRoundedBox(1.48 * S, 0.10 * S, 0.16 * S, 0.016 * S, 2, 2.5)), matBoom);
    stingerCross.position.set(0, L.groundClearance + 0.08 * S, rearZ - 0.64 * S);
    chassisPivot.add(stingerBeam, stingerCross);
    for (const sgn of [-1, 1]) {
        const lArm = makeMesh(`wheel_lift_cradle_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.12 * S, 0.08 * S, 0.34 * S, 0.012 * S, 1, 2.5), matTrim);
        lArm.position.set(sgn * 0.68 * S, L.groundClearance + 0.07 * S, rearZ - 0.78 * S);
        chassisPivot.add(lArm);
    }

    // ---- 6. Articulated Hydraulic Wrecker Boom, Telescoping Jib, Winch & Tow Hook ----
    const pedestalBase = makeMesh('boom_pedestal_base', bakeConvexEdgeHighlight(makeRoundedBox(0.72 * S, 0.14 * S, 0.68 * S, 0.02 * S, 2, 2.5)), matTrim);
    pedestalBase.position.set(0, L.beltlineY + 0.12 * S, L.boomPivotZ);
    chassisPivot.add(pedestalBase);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const cheek = makeMesh(`boom_trunnion_cheek_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.10 * S, 0.56 * S, 0.44 * S, 0.022 * S, 2, 2.4)), matTrim);
        cheek.position.set(sgn * 0.24 * S, L.beltlineY + 0.42 * S, L.boomPivotZ);
        chassisPivot.add(cheek);
    }

    const boomPivot = markNamedPart(mountPivotAtLocal('boom_pivot', chassisPivot, [0, L.boomPivotY, L.boomPivotZ], {
        role: 'crane_boom', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-12, 38] }
    }));
    const boomHost = makeOffsetGroup(boomPivot, 'boom_offset', { rot: [L.boomBasePitchRad, 0, 0] });

    const boomOuterArm = markNamedPart(makeMesh('boom_outer_arm', bakeConvexEdgeHighlight(makeRoundedBox(0.34 * S, 0.28 * S, L.boomOuterLen, 0.026 * S, 2, 2.5)), matBoom));
    boomOuterArm.position.set(0, 0, -L.boomOuterLen * 0.5 + 0.14 * S);
    boomHost.add(boomOuterArm);

    const boomCollar = makeMesh('boom_tip_collar', bakeConvexEdgeHighlight(makeRoundedBox(0.39 * S, 0.33 * S, 0.16 * S, 0.022 * S, 2, 2.5)), matTrim);
    boomCollar.position.set(0, 0, -L.boomOuterLen + 0.14 * S);
    boomHost.add(boomCollar);

    // Hydraulic Winch Drum mounted on top of outer boom
    const winchDrumGeo = makeLatheProfile([
        [0, -0.18 * S], [0.15 * S, -0.18 * S], [0.15 * S, -0.15 * S], [0.11 * S, -0.15 * S],
        [0.11 * S, 0.15 * S], [0.15 * S, 0.15 * S], [0.15 * S, 0.18 * S], [0, 0.18 * S]
    ], lodSeg(14, 10));
    winchDrumGeo.rotateZ(Math.PI * 0.5);
    const winchDrum = makeMesh('winch_drum', winchDrumGeo, matCable);
    winchDrum.position.set(0, 0.22 * S, -0.34 * S);
    boomHost.add(winchDrum);
    winchDrumGeo.dispose();

    for (const sgn of [-1, 1]) {
        const winchMount = makeMesh(`winch_bracket_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.05 * S, 0.20 * S, 0.24 * S, 0.01 * S, 1, 2.5), matTrim);
        winchMount.position.set(sgn * 0.20 * S, 0.18 * S, -0.34 * S);
        boomHost.add(winchMount);
    }

    // Twin Coupled Telescoping Hydraulic Lift Pistons (look_at_pair, zero skewering)
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        buildTelescopingPiston(
            `boom_lift_piston_${tag}`,
            chassisPivot,
            [sgn * 0.30 * S, L.beltlineY + 0.12 * S, L.boomPivotZ - 0.58 * S],
            boomHost,
            [sgn * 0.22 * S, -0.10 * S, -0.76 * S],
            [0.052 * S, 0.032 * S],
            { cylinder: matTrim, rod: matChrome },
            { maxStrokeRatio: 2.0 }
        );
    }

    // Prismatic Telescoping Inner Jib
    const boomTelePivot = markNamedPart(mountPivotAtLocal('boom_tele_pivot', boomHost, [0, 0, -L.boomOuterLen + 0.16 * S], {
        role: 'boom_extend', kind: 'prismatic_slide', axes: ['z'], limitsMeters: { z: [-0.72 * S, 0] }
    }));
    const boomTeleHost = makeOffsetGroup(boomTelePivot, 'boom_tele_offset', { rot: [0, 0, 0], pos: [0, 0, -L.boomSlideMeters] });

    const boomInnerJib = makeMesh('boom_inner_jib', bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.20 * S, L.boomInnerLen, 0.020 * S, 2, 2.5)), matSteel);
    boomInnerJib.position.set(0, 0, -L.boomInnerLen * 0.28);
    boomTeleHost.add(boomInnerJib);

    const tipZ = -L.boomInnerLen * 0.78;
    const sheaveGeo = makeLatheProfile([[0, -0.05 * S], [0.13 * S, -0.05 * S], [0.10 * S, 0], [0.13 * S, 0.05 * S], [0, 0.05 * S]], lodSeg(14, 10));
    sheaveGeo.rotateZ(Math.PI * 0.5);
    const sheaveWheel = makeMesh('boom_tip_sheave', sheaveGeo, matTrim);
    sheaveWheel.position.set(0, 0.04 * S, tipZ);
    boomTeleHost.add(sheaveWheel);
    sheaveGeo.dispose();

    // Hanging Tow Hook Pivot (counter-rotated in offset group so hook hangs plumb)
    const hookPivot = markNamedPart(mountPivotAtLocal('tow_hook_pivot', boomTeleHost, [0, -0.04 * S, tipZ], {
        role: 'tow_hook_swing', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-35, 35], z: [-25, 25] }
    }));
    const hookHost = makeOffsetGroup(hookPivot, 'tow_hook_offset', { rot: [-L.boomBasePitchRad, 0, 0] });

    const cableDropLen = 0.52 * S;
    const cableMesh = makeMesh('tow_hook_cable', makeTaperedTube([[0, 0.06 * S, 0], [0, -cableDropLen, 0]], [0.016 * S, 0.016 * S], 6, 8, { capEnds: true }), matCable);
    const hookBlock = makeMesh('tow_hook_block', bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.16 * S, 0.12 * S, 0.02 * S, 2, 2.4)), matBoom);
    hookBlock.position.set(0, -cableDropLen - 0.06 * S, 0);

    const hookCurveGeo = makeTaperedTube([
        [0, -cableDropLen - 0.12 * S, 0],
        [0, -cableDropLen - 0.24 * S, 0.02 * S],
        [0, -cableDropLen - 0.34 * S, -0.05 * S],
        [0, -cableDropLen - 0.33 * S, -0.15 * S],
        [0, -cableDropLen - 0.22 * S, -0.17 * S]
    ], [0.024 * S, 0.026 * S, 0.028 * S, 0.024 * S, 0.016 * S], lodSeg(12, 8), lodSeg(8, 6), { capEnds: true });
    const hookJ = makeMesh('tow_hook_j', hookCurveGeo, matChrome);
    hookHost.add(cableMesh, hookBlock, hookJ);
    hookCurveGeo.dispose();

    // ---- 7. Heavy-Duty Axles, Fender Flares & 4 Articulated Wheels ----
    const flareGeo = new THREE.TorusGeometry(L.rWheel + 0.062 * S, 0.044 * S, 6, lodSeg(14, 10), Math.PI);
    flareGeo.rotateY(Math.PI * 0.5);

    for (const [axleTag, zPos, canSteer] of [['f', L.frontAxleZ, true], ['r', L.rearAxleZ, false]]) {
        makeStrutBetween(`axle_shaft_${axleTag}`, [-L.trackHalfW, L.rWheel, zPos], [L.trackHalfW, L.rWheel, zPos], 0.055 * S, matTrim, { parent: chassisPivot });
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const flare = makeMesh(`fender_flare_${axleTag}${side}`, flareGeo, matTrim);
            flare.position.set(sgn * (L.width * 0.5 + 0.014 * S), L.rWheel, zPos);
            chassisPivot.add(flare);

            const host = canSteer
                ? mountPivotAtLocal(`steer_${axleTag}${side}_pivot`, chassisPivot, [sgn * L.trackHalfW, L.rWheel, zPos], {
                    role: 'wheel_steer', axes: ['y'], limitsDeg: { y: [-30, 30] }
                })
                : chassisPivot;
            const wPivot = mountPivotAtLocal(`wheel_${axleTag}${side}_pivot`, host, canSteer ? [0, 0, 0] : [sgn * L.trackHalfW, L.rWheel, zPos], {
                role: 'wheel_roll', axes: ['x'], limitsDeg: { x: [-360, 360] }
            });
            buildVehicleWheel(`wheel_${axleTag}${side}`, wPivot, {
                scale: S, wheelR: L.rWheel, tireW: L.tireW, side, spokeCount: 6
            }, { tire: matTire, rim: matRim, rotor: matRotor, caliper: matCaliper });
        }
    }
    flareGeo.dispose();

    // ---- 8. Standard Sockets & Colliders ----
    addSocket('driver_seat', chassisPivot, interior?.driverSeatPos || [0.42 * S, L.groundClearance + 0.44 * S, (L.doorFrontZ + L.doorRearZ) * 0.5 - 0.08 * S], [0, 0, 0], {
        accepts: ['character_driver']
    });
    addSocket('claw_tip', hookHost, [0, -cableDropLen - 0.30 * S, -0.09 * S], [0, 0, 0], {
        accepts: ['pickup', 'prop_small']
    });

    addAutoCollider(chassisPivot, { name: 'col_tow_truck_body', type: 'box', parentNode: chassisPivot, layer: 'vehicle' });
    addCollider({
        name: 'col_tow_boom',
        type: 'box',
        parentNode: boomHost,
        center: [0, 0.02 * S, -L.boomOuterLen * 0.5],
        halfExtents: [0.22 * S, 0.18 * S, L.boomOuterLen * 0.52],
        layer: 'vehicle'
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
        rigMetrics: {
            wheelRadius: Number(L.rWheel.toFixed(4)),
            wheelbase: Number((L.frontAxleZ - L.rearAxleZ).toFixed(4))
        }
    });
}