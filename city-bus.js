// Asset: city_bus | Pack: vehicle_pack | OpenPoly3D V1.0 Recipe
// Archetype: hero_vehicle_mech (16A_wheeled_aircraft) | Rig: wheeled_vehicle
// Low-floor civic transit bus with openable doors, roof HVAC pod, and 512px LED signage

export const meta = {
    id: 'city_bus',
    name: 'City Transit Bus',
    pack: 'vehicle_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 4.5, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['driveable_vehicle', 'openable_doors', 'passenger_transit'],
    sceneTags: ['vehicle', 'bus', 'transit', 'city', 'stylized_hero'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'metro_blue', options: ['metro_blue', 'express_crimson', 'eco_emerald'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        busLength: { type: 'number', group: 'proportion', default: 7.6, min: 6.8, max: 8.8, step: 0.4 },
        hasRoofAcPod: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Metro Blue Transit', values: { colorway: 'metro_blue', accentColor: '', busLength: 7.6, hasRoofAcPod: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Eco Shuttle Compact', values: { colorway: 'eco_emerald', accentColor: '', busLength: 6.8, hasRoofAcPod: false, openAmount: 0.0, nightMode: false, scale: 0.9 } },
        grand_max: { label: 'Express Cruiser Open', values: { colorway: 'express_crimson', accentColor: '', busLength: 8.8, hasRoofAcPod: true, openAmount: 0.8, nightMode: false, scale: 1.1 } },
        night_or_state: { label: 'Night Owl Service', values: { colorway: 'metro_blue', accentColor: '#FF9E2C', busLength: 8.0, hasRoofAcPod: true, openAmount: 0.0, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Low-Roof Boarding', values: { colorway: 'express_crimson', accentColor: '#00E5FF', busLength: 7.2, hasRoofAcPod: false, openAmount: 0.6, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['bus_stop_shelter', 'city_asphalt_road', 'electric_delivery_van', 'traffic_signal_gantry'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeWheelWellChassis,
        buildVehicleGreenhouse, buildArticulatedVehicleDoor, buildVehicleSideMirror,
        buildVehicleWheel, buildVehicleInterior,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['metro_blue', 'express_crimson', 'eco_emerald'], 'metro_blue');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const busLength = clamp(options.busLength, 6.8, 8.8, 7.6);
    const hasRoofAcPod = options.hasRoofAcPod !== undefined ? Boolean(options.hasRoofAcPod) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, busLength, hasRoofAcPod, openAmount, nightMode, scale: S });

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
        metro_blue: { body: '#EEF4FA', stripe: '#2F6FD6', trim: '#252B34', rim: '#C2CDD8', seat: '#2B5EA8', amber: '#FF9E2C', route: '42' },
        express_crimson: { body: '#F7EFE6', stripe: '#C93B4B', trim: '#23272F', rim: '#D4A24C', seat: '#9E2A38', amber: '#FF9E2C', route: '18' },
        eco_emerald: { body: '#F0F7F2', stripe: '#3B8C5A', trim: '#232B28', rim: '#B8C6BE', seat: '#2D6B45', amber: '#00E5FF', route: 'E7' }
    };
    const pal = PALETTES[colorway] || PALETTES.metro_blue;
    const ledHex = resolveHex(accentColor, pal.amber);

    const len = busLength * S;
    const rWheelVal = 0.48 * S;
    const frontAxleZVal = len * 0.30;
    const rearAxleZVal = -len * 0.28;
    const doorFrontZVal = frontAxleZVal - rWheelVal - 0.16 * S;
    const doorRearZVal = doorFrontZVal - 0.94 * S;

    const L = strictLayout({
        S,
        length: len,
        halfL: len * 0.5,
        width: 2.36 * S,
        halfW: 1.18 * S,
        groundClearance: 0.28 * S,
        beltlineY: 1.16 * S,
        roofY: 2.72 * S,
        rWheel: rWheelVal,
        tireW: 0.32 * S,
        frontAxleZ: frontAxleZVal,
        rearAxleZ: rearAxleZVal,
        trackHalfW: 1.01 * S,
        doorFrontZ: doorFrontZVal,
        doorRearZ: doorRearZVal,
        doorBotY: 0.36 * S,
        frontBotZ: len * 0.5 - 0.06 * S,
        frontTopZ: len * 0.5 - 0.22 * S,
        rearBotZ: -len * 0.5 + 0.06 * S,
        rearTopZ: -len * 0.5 + 0.16 * S,
        hasRoofAcPod
    });

    const matBody = makeMat('mat_bus_body', 'primary_surface', { color: pal.body, roughness: 0.22, metalness: 0.12, hdrClearcoat: 0.78 });
    const matStripe = makeMat('mat_bus_stripe', 'cloth_accent', { color: pal.stripe, roughness: 0.32, metalness: 0.08, hdrClearcoat: 0.55 });
    const matTrim = makeMat('mat_bus_trim', 'secondary_trim', { color: pal.trim, roughness: 0.80, metalness: 0.05, microKind: 'panel_lines' });
    const matTire = makeMat('mat_bus_tire', 'secondary_trim', { color: '#1E2228', roughness: 0.88, metalness: 0.02, microKind: 'rubber', aoAxis: 'radial_x' });
    const matRim = makeMat('mat_bus_rim', 'metal_hardware', { color: pal.rim, roughness: 0.24, metalness: 0.55, hdrMetalness: 0.90, aoAxis: 'radial_x' });
    const matRotor = makeMat('mat_bus_rotor', 'metal_hardware', { color: '#6C7582', roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86, aoAxis: 'radial_x' });
    const matCaliper = makeMat('mat_bus_caliper', 'primary_surface', { color: '#D4A24C', roughness: 0.28, metalness: 0.20, aoAxis: 'radial_x' });
    const matChrome = makeMat('mat_bus_chrome', 'metal_hardware', { color: '#D4DEE8', roughness: 0.18, metalness: 0.58, hdrMetalness: 0.94 });
    const matPole = makeMat('mat_bus_pole', 'metal_hardware', { color: '#E8B838', roughness: 0.26, metalness: 0.52, hdrMetalness: 0.86 });
    const matSeat = makeMat('mat_bus_seat', 'cloth_accent', { color: pal.seat, roughness: 0.76, metalness: 0.02, microKind: 'cloth' });
    const matFloor = makeMat('mat_bus_floor', 'secondary_trim', { color: '#39404A', roughness: 0.86, metalness: 0.03, microKind: 'rubber' });
    const matGlass = makeMat('mat_bus_glass', 'glass_clear', { color: '#8FD3F4', roughness: 0.08, metalness: 0.15, transparent: true, opacity: 0.50, side: THREE.FrontSide, depthWrite: false });
    const matHeadlight = makeMat('mat_bus_headlight', 'emissive_core', {
        color: '#FFF8E8', roughness: 0.12, metalness: 0.05,
        emissive: '#FFF4D6', emissiveIntensity: nightMode ? 1.55 : 0.25,
        dayEmissive: '#FFF4D6', dayEmissiveIntensity: 0.25, nightEmissive: '#FFF4D6', nightEmissiveIntensity: 1.55, nightUseAccent: false
    });
    const matTailLight = makeMat('mat_bus_taillight', 'emissive_core', {
        color: '#FF2A3C', roughness: 0.14, metalness: 0.05,
        emissive: '#FF2A3C', emissiveIntensity: nightMode ? 1.45 : 0.25,
        dayEmissive: '#FF2A3C', dayEmissiveIntensity: 0.25, nightEmissive: '#FF2A3C', nightEmissiveIntensity: 1.45, nightUseAccent: false
    });
    const matAmber = makeMat('mat_bus_amber', 'emissive_core', {
        color: ledHex, roughness: 0.14, metalness: 0.05,
        emissive: ledHex, emissiveIntensity: nightMode ? 1.40 : 0.30,
        dayEmissive: ledHex, dayEmissiveIntensity: 0.30, nightEmissive: ledHex, nightEmissiveIntensity: 1.40, nightUseAccent: true
    });
    const matDomeLight = makeMat('mat_bus_dome_light', 'emissive_core', {
        color: '#FFF2D0', roughness: 0.18, metalness: 0.04,
        emissive: '#FFE8B0', emissiveIntensity: nightMode ? 0.95 : 0.05,
        dayEmissive: '#FFE8B0', dayEmissiveIntensity: 0.05, nightEmissive: '#FFE8B0', nightEmissiveIntensity: 0.95, nightUseAccent: false
    });

    const matDestDecal = makeCanvasDecal('decal_bus_destination', (ctx, w, h) => {
        ctx.fillStyle = '#12161D';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#2B3240';
        ctx.lineWidth = 6;
        ctx.strokeRect(4, 4, w - 8, h - 8);
        ctx.fillStyle = ledHex;
        ctx.font = 'bold 64px monospace';
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillText(pal.route, 24, h * 0.52, 110);
        ctx.fillRect(144, 22, 4, h - 44);
        ctx.font = 'bold 42px monospace';
        ctx.fillText('DOWNTOWN', 164, h * 0.38, w - 184);
        ctx.font = 'bold 28px monospace';
        ctx.fillStyle = '#FFE4A8';
        ctx.fillText('CENTRAL STATION', 164, h * 0.72, w - 184);
    }, {
        width: 512, height: 128, transparent: false, roughness: 0.22, metalness: 0.05,
        emissive: ledHex, emissiveIntensity: nightMode ? 1.35 : 0.35,
        dayEmissive: ledHex, dayEmissiveIntensity: 0.35, nightEmissive: ledHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });

    const matSideDecal = makeCanvasDecal('decal_bus_livery', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = pal.stripe;
        ctx.fillRect(0, h * 0.18, w, h * 0.64);
        ctx.fillStyle = '#FFFFFF';
        ctx.fillRect(0, h * 0.14, w, h * 0.06);
        ctx.fillRect(0, h * 0.80, w, h * 0.06);
        ctx.fillStyle = '#FFFFFF';
        ctx.font = 'bold 54px sans-serif';
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillText('METRO TRANSIT', 28, h * 0.52, w * 0.65);
        ctx.fillStyle = ledHex;
        ctx.font = 'bold 58px monospace';
        ctx.textAlign = 'right';
        ctx.fillText(pal.route, w - 26, h * 0.52, 110);
    }, { width: 512, height: 128, transparent: true, roughness: 0.30, metalness: 0.06 });

    const matPlateDecal = makeCanvasDecal('decal_bus_plate', (ctx, w, h) => {
        ctx.fillStyle = '#F7F9FC';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#1C222B';
        ctx.lineWidth = 10;
        ctx.strokeRect(6, 6, w - 12, h - 12);
        ctx.fillStyle = pal.stripe;
        ctx.fillRect(10, 10, w - 20, 28);
        ctx.fillStyle = '#181E27';
        ctx.font = 'bold 62px monospace';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('MTR-4208', w * 0.5, h * 0.62, w - 36);
    }, { width: 256, height: 128, transparent: false, roughness: 0.34, metalness: 0.08 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.metro_blue;
        const lx = rHex(applied.accentColor, p.amber);
        if (matByName.mat_bus_body) matByName.mat_bus_body.color.set(p.body);
        if (matByName.mat_bus_stripe) matByName.mat_bus_stripe.color.set(p.stripe);
        if (matByName.mat_bus_rim) matByName.mat_bus_rim.color.set(p.rim);
        if (matByName.mat_bus_seat) matByName.mat_bus_seat.color.set(p.seat);
        if (matByName.mat_bus_amber) {
            matByName.mat_bus_amber.color.set(lx);
            setDayEmissive(matByName.mat_bus_amber, lx, 0.30);
            setNightEmissive(matByName.mat_bus_amber, lx, 1.40);
        }
    });

    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, 0, 0], {
        role: 'vehicle_chassis', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-4, 4], z: [-4, 4] }
    }));

    const chassisGeo = makeWheelWellChassis({
        length: L.length,
        width: L.width,
        groundClearance: L.groundClearance,
        beltlineY: L.beltlineY,
        hoodSlopeDrop: 0.02 * S,
        trunkSlopeDrop: 0.01 * S,
        hoodLength: 0.14 * S,
        trunkLength: 0.14 * S,
        doorCutout: { zRear: L.doorRearZ, zFront: L.doorFrontZ, botY: L.doorBotY },
        axles: [
            { z: L.frontAxleZ, wheelRadius: L.rWheel, clearance: 0.055 * S, tireWidth: L.tireW },
            { z: L.rearAxleZ, wheelRadius: L.rWheel, clearance: 0.055 * S, tireWidth: L.tireW }
        ]
    });
    const lowerChassisMesh = markNamedPart(makeMesh('bus_lower_chassis', chassisGeo, matBody));
    chassisPivot.add(lowerChassisMesh);
    chassisGeo.dispose();

    const frontBumper = markNamedPart(makeMesh('bus_front_bumper', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 1.01, 0.24 * S, 0.26 * S, 0.032 * S, 2, 2.4)), matTrim));
    frontBumper.position.set(0, L.groundClearance + 0.13 * S, L.halfL + 0.03 * S);
    const rearBumper = markNamedPart(makeMesh('bus_rear_bumper', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 1.01, 0.24 * S, 0.24 * S, 0.030 * S, 2, 2.4)), matTrim));
    rearBumper.position.set(0, L.groundClearance + 0.13 * S, -L.halfL - 0.02 * S);

    const frontGrille = makeMesh('bus_front_grille', makeRecessedPanel(L.width * 0.54, 0.26 * S, 0.08 * S, 0.024 * S, 0.042 * S, 0.008 * S), matTrim);
    frontGrille.position.set(0, L.groundClearance + 0.44 * S, L.halfL - 0.01 * S);

    const frontStripe = makeMesh('bus_front_stripe', makeRoundedBox(L.width * 0.96, 0.14 * S, 0.04 * S, 0.012 * S, 2, 2.5), matStripe);
    frontStripe.position.set(0, L.beltlineY - 0.14 * S, L.halfL + 0.008 * S);

    const rearEngineGrille = makeMesh('bus_rear_engine_grille', makeRecessedPanel(L.width * 0.56, 0.44 * S, 0.08 * S, 0.028 * S, 0.044 * S, 0.008 * S), matTrim);
    rearEngineGrille.rotation.y = Math.PI;
    rearEngineGrille.position.set(0.14 * S, L.groundClearance + 0.54 * S, -L.halfL + 0.01 * S);

    const rearPlateHost = makeMesh('bus_rear_plate_host', makeRoundedBox(0.46 * S, 0.22 * S, 0.036 * S, 0.008 * S, 1, 2.5), matTrim);
    rearPlateHost.position.set(-0.56 * S, L.groundClearance + 0.46 * S, -L.halfL - 0.012 * S);
    chassisPivot.add(frontBumper, rearBumper, frontGrille, frontStripe, rearEngineGrille, rearPlateHost);
    mountSurfaceDecal('rear_license_plate', rearPlateHost, matPlateDecal, [0.40 * S, 0.18 * S], { face: '-z', surfaceOffset: 0.0045, conformToSurface: 'auto' });

    const exhaustGeo = makeLatheProfile([[0, 0], [0.042 * S, 0], [0.052 * S, 0.02 * S], [0.052 * S, 0.20 * S], [0.036 * S, 0.20 * S], [0, 0.18 * S]], 10);
    exhaustGeo.rotateX(Math.PI * 0.5);
    const exhaustPipe = makeMesh('bus_exhaust_pipe', exhaustGeo, matChrome);
    exhaustPipe.position.set(0.76 * S, L.groundClearance + 0.08 * S, -L.halfL - 0.08 * S);
    chassisPivot.add(exhaustPipe);
    exhaustGeo.dispose();

    const gh = buildVehicleGreenhouse('bus_greenhouse', chassisPivot, {
        scale: S,
        beltlineY: L.beltlineY,
        roofY: L.roofY,
        cabinHalfW: L.width * 0.485,
        roofHalfW: L.width * 0.445,
        frontBotZ: L.frontBotZ,
        frontTopZ: L.frontTopZ,
        rearBotZ: L.rearBotZ,
        rearTopZ: L.rearTopZ,
        roofThick: 0.11 * S,
        pillarRadius: 0.045 * S,
        openableFrontDoors: true,
        doorFrontZ: L.doorFrontZ,
        doorRearZ: L.doorRearZ
    }, { body: matBody, trim: matTrim, glass: matGlass });

    for (const side of ['l', 'r']) {
        const door = buildArticulatedVehicleDoor(side, chassisPivot, {
            scale: S,
            greenhouse: gh,
            doorFrontZ: L.doorFrontZ,
            doorRearZ: L.doorRearZ,
            doorBotY: L.doorBotY,
            beltlineY: L.beltlineY,
            bodyHalfW: L.halfW,
            openAmount
        }, { body: matBody, trim: matTrim, interior: matFloor, glass: matGlass });
        buildVehicleSideMirror(side, door, { body: matBody, trim: matTrim, glass: matGlass }, { scale: S });
    }

    const rampLip = makeMesh('curb_wheelchair_ramp_lip', makeRoundedBox(0.08 * S, 0.04 * S, 0.86 * S, 0.008 * S, 1, 2.5), matPole);
    rampLip.position.set(-L.halfW - 0.012 * S, L.doorBotY - 0.03 * S, (L.doorFrontZ + L.doorRearZ) * 0.5);
    chassisPivot.add(rampLip);

    const mullionCount = 3;
    const rearSpanStart = L.doorRearZ - 0.24 * S;
    const rearSpanEnd = L.rearBotZ + 0.36 * S;
    for (let i = 0; i < mullionCount; i++) {
        const u = (i + 1) / (mullionCount + 1);
        const mz = rearSpanStart + (rearSpanEnd - rearSpanStart) * u;
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            makeStrutBetween(
                `window_mullion_${tag}_${i + 1}`,
                [sgn * (gh.cabinHalfW - 0.015 * S), L.beltlineY - 0.02 * S, mz],
                [sgn * (gh.roofHalfW - 0.015 * S), L.roofY + 0.02 * S, mz],
                0.032 * S,
                matTrim,
                { parent: chassisPivot }
            );
        }
    }

    const liveryPanelLen = Math.max(1.6 * S, (L.doorRearZ - L.rearAxleZ - L.rWheel - 0.24 * S));
    const liveryCenterZ = (L.doorRearZ - 0.14 * S + (L.rearAxleZ + L.rWheel + 0.14 * S)) * 0.5;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const sidePanel = makeMesh(`side_livery_panel_${tag}`, makeRoundedBox(0.024 * S, 0.38 * S, liveryPanelLen, 0.008 * S, 1, 2.5), matBody);
        sidePanel.position.set(sgn * (L.halfW + 0.008 * S), L.beltlineY - 0.28 * S, liveryCenterZ);
        chassisPivot.add(sidePanel);
        mountSurfaceDecal(`side_livery_decal_${tag}`, sidePanel, matSideDecal, [liveryPanelLen * 0.94, 0.32 * S], {
            face: sgn > 0 ? '+x' : '-x', surfaceOffset: 0.0045, conformToSurface: 'auto'
        });

        const rubRail = makeMesh(`side_rub_rail_${tag}`, makeRoundedBox(0.042 * S, 0.075 * S, liveryPanelLen * 1.02, 0.012 * S, 1, 2.5), matTrim);
        rubRail.position.set(sgn * (L.halfW + 0.016 * S), L.groundClearance + 0.16 * S, liveryCenterZ);
        chassisPivot.add(rubRail);
    }

    const destSignHousing = markNamedPart(makeMesh('dest_sign_housing', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.72, 0.26 * S, 0.22 * S, 0.028 * S, 2, 2.4)), matTrim));
    destSignHousing.position.set(0, L.roofY - 0.04 * S, L.frontTopZ + 0.07 * S);
    chassisPivot.add(destSignHousing);
    mountSurfaceDecal('front_dest_sign', destSignHousing, matDestDecal, [L.width * 0.64, 0.18 * S], {
        face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto'
    });

    const routeBox = makeMesh('curb_route_badge_box', makeRoundedBox(0.06 * S, 0.22 * S, 0.34 * S, 0.012 * S, 1, 2.5), matTrim);
    routeBox.position.set(-L.halfW - 0.012 * S, L.beltlineY - 0.22 * S, L.frontAxleZ + L.rWheel + 0.32 * S);
    const routeGlow = makeMesh('curb_route_badge_glow', makeRoundedBox(0.018 * S, 0.14 * S, 0.26 * S, 0.006 * S, 1, 2.5), matAmber, false);
    routeGlow.position.set(-L.halfW - 0.042 * S, L.beltlineY - 0.22 * S, L.frontAxleZ + L.rWheel + 0.32 * S);
    chassisPivot.add(routeBox, routeGlow);

    if (L.hasRoofAcPod) {
        const acPod = markNamedPart(makeMesh('roof_ac_pod', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.56, 0.24 * S, L.length * 0.36, 0.055 * S, 2, 2.3)), matBody));
        acPod.position.set(0, L.roofY + 0.15 * S, -0.35 * S);
        const acStripe = makeMesh('roof_ac_accent', makeRoundedBox(L.width * 0.58, 0.06 * S, L.length * 0.32, 0.014 * S, 1, 2.4), matStripe);
        acStripe.position.set(0, L.roofY + 0.13 * S, -0.35 * S);
        const acVentFront = makeMesh('roof_ac_vent_front', makeRecessedPanel(L.width * 0.42, 0.06 * S, 0.64 * S, 0.03 * S, 0.035 * S, 0.008 * S, { upAxis: '+y' }), matTrim);
        acVentFront.position.set(0, L.roofY + 0.26 * S, 0.12 * S);
        const acVentRear = makeMesh('roof_ac_vent_rear', makeRecessedPanel(L.width * 0.42, 0.06 * S, 0.64 * S, 0.03 * S, 0.035 * S, 0.008 * S, { upAxis: '+y' }), matTrim);
        acVentRear.position.set(0, L.roofY + 0.26 * S, -0.82 * S);
        chassisPivot.add(acPod, acStripe, acVentFront, acVentRear);
    }

    for (const [idx, hz] of [1.55 * S, -2.35 * S].entries()) {
        const hatch = makeMesh(`roof_escape_hatch_${idx + 1}`, makeRoundedBox(0.76 * S, 0.065 * S, 0.72 * S, 0.016 * S, 2, 2.5), matTrim);
        hatch.position.set(0, L.roofY + 0.065 * S, hz);
        chassisPivot.add(hatch);
    }

    const antennaBase = makeMesh('roof_antenna_base', makeRoundedBox(0.12 * S, 0.07 * S, 0.16 * S, 0.016 * S, 1, 2.5), matTrim);
    antennaBase.position.set(0.46 * S, L.roofY + 0.065 * S, L.rearTopZ + 0.42 * S);
    makeStrutBetween('roof_antenna_mast', [0.46 * S, L.roofY + 0.08 * S, L.rearTopZ + 0.42 * S], [0.46 * S, L.roofY + 0.62 * S, L.rearTopZ + 0.26 * S], [0.016 * S, 0.008 * S], matChrome, { parent: chassisPivot });
    chassisPivot.add(antennaBase);

    const floorDeck = makeMesh('cabin_aisle_floor', makeRoundedBox(L.width * 0.86, 0.06 * S, L.length * 0.88, 0.012 * S, 1, 2.5), matFloor);
    floorDeck.position.set(0, L.groundClearance + 0.12 * S, -0.04 * S);
    chassisPivot.add(floorDeck);

    const interior = buildVehicleInterior(chassisPivot, {
        scale: S,
        width: L.width * 0.84,
        groundClearance: L.groundClearance + 0.08 * S,
        beltlineY: L.beltlineY,
        doorFrontZ: L.frontBotZ - 0.28 * S,
        seatOffsetX: 0.56 * S,
        seatZ: L.frontBotZ - 0.96 * S,
        hudColor: ledHex
    }, { trim: matTrim });

    const driverPartition = makeMesh('driver_safety_partition', makeRoundedBox(0.84 * S, 0.96 * S, 0.04 * S, 0.012 * S, 1, 2.5), matGlass, false);
    driverPartition.position.set(0.56 * S, L.beltlineY + 0.34 * S, L.frontBotZ - 1.38 * S);
    chassisPivot.add(driverPartition);

    const seatRowsZ = [0.22 * S, -0.68 * S, -1.58 * S, -2.48 * S];
    let seatIdx = 1;
    for (const rz of seatRowsZ) {
        for (const sgn of [-1, 1]) {
            const sx = sgn * 0.68 * S;
            const cushion = makeMesh(`passenger_seat_cushion_${seatIdx}`, makeRoundedBox(0.52 * S, 0.12 * S, 0.46 * S, 0.025 * S, 1, 2.5), matSeat);
            cushion.position.set(sx, L.groundClearance + 0.52 * S, rz);
            const backrest = makeMesh(`passenger_seat_back_${seatIdx}`, makeRoundedBox(0.50 * S, 0.58 * S, 0.10 * S, 0.022 * S, 1, 2.5), matSeat);
            backrest.position.set(sx, L.groundClearance + 0.84 * S, rz - 0.20 * S);
            const pedestal = makeMesh(`passenger_seat_base_${seatIdx}`, makeRoundedBox(0.32 * S, 0.34 * S, 0.28 * S, 0.014 * S, 1, 2.5), matTrim);
            pedestal.position.set(sx, L.groundClearance + 0.30 * S, rz - 0.04 * S);
            chassisPivot.add(cushion, backrest, pedestal);

            addSocket(`passenger_seat_${seatIdx}`, chassisPivot, [sx, L.groundClearance + 0.58 * S, rz + 0.04 * S], [0, 0, 0], { accepts: ['character_rider'] });
            seatIdx++;
        }
    }

    for (const [idx, pz] of [0.50 * S, -0.95 * S, -2.25 * S].entries()) {
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            makeStrutBetween(`stanchion_pole_${tag}_${idx + 1}`, [sgn * 0.36 * S, L.groundClearance + 0.14 * S, pz], [sgn * 0.36 * S, L.roofY - 0.04 * S, pz], 0.020 * S, matPole, { parent: chassisPivot });
        }
    }
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        makeStrutBetween(`overhead_handrail_${tag}`, [sgn * 0.36 * S, L.roofY - 0.34 * S, 0.85 * S], [sgn * 0.36 * S, L.roofY - 0.34 * S, -2.55 * S], 0.018 * S, matPole, { parent: chassisPivot });
    }

    for (const [idx, lz] of [1.2 * S, -0.4 * S, -2.0 * S].entries()) {
        const dome = makeMesh(`interior_dome_light_${idx + 1}`, makeRoundedBox(0.28 * S, 0.03 * S, 0.72 * S, 0.008 * S, 1, 2.5), matDomeLight, false);
        dome.position.set(0, L.roofY - 0.07 * S, lz);
        chassisPivot.add(dome);
    }

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const hlY = L.groundClearance + 0.44 * S;
        const hlBezel = makeMesh(`headlight_bezel_${tag}`, makeRecessedPanel(0.36 * S, 0.18 * S, 0.08 * S, 0.022 * S, 0.036 * S, 0.008 * S), matTrim);
        hlBezel.position.set(sgn * 0.84 * S, hlY, L.halfL - 0.012 * S);
        const hlLens = makeMesh(`headlight_lens_${tag}`, makeRoundedBox(0.26 * S, 0.10 * S, 0.028 * S, 0.010 * S, 1, 2.6), matHeadlight, false);
        hlLens.position.set(sgn * 0.84 * S, hlY, L.halfL + 0.016 * S);
        const turnSignal = makeMesh(`front_turn_signal_${tag}`, makeRoundedBox(0.14 * S, 0.06 * S, 0.024 * S, 0.008 * S, 1, 2.6), matAmber, false);
        turnSignal.position.set(sgn * 0.94 * S, hlY + 0.13 * S, L.halfL + 0.014 * S);

        const tlBezel = makeMesh(`taillight_bezel_${tag}`, makeRecessedPanel(0.22 * S, 0.56 * S, 0.07 * S, 0.020 * S, 0.032 * S, 0.008 * S), matTrim);
        tlBezel.rotation.y = Math.PI;
        tlBezel.position.set(sgn * 0.94 * S, L.groundClearance + 0.68 * S, -L.halfL + 0.012 * S);
        const tlRed = makeMesh(`taillight_red_${tag}`, makeRoundedBox(0.14 * S, 0.28 * S, 0.024 * S, 0.008 * S, 1, 2.6), matTailLight, false);
        tlRed.position.set(sgn * 0.94 * S, L.groundClearance + 0.78 * S, -L.halfL - 0.016 * S);
        const tlAmber = makeMesh(`taillight_amber_${tag}`, makeRoundedBox(0.14 * S, 0.14 * S, 0.024 * S, 0.008 * S, 1, 2.6), matAmber, false);
        tlAmber.position.set(sgn * 0.94 * S, L.groundClearance + 0.52 * S, -L.halfL - 0.016 * S);

        const frontMarker = makeMesh(`roof_marker_front_${tag}`, makeRoundedBox(0.10 * S, 0.055 * S, 0.05 * S, 0.010 * S, 1, 2.6), matAmber, false);
        frontMarker.position.set(sgn * 0.90 * S, L.roofY + 0.02 * S, L.frontTopZ + 0.06 * S);
        const rearMarker = makeMesh(`roof_marker_rear_${tag}`, makeRoundedBox(0.10 * S, 0.055 * S, 0.05 * S, 0.010 * S, 1, 2.6), matTailLight, false);
        rearMarker.position.set(sgn * 0.90 * S, L.roofY + 0.02 * S, L.rearTopZ - 0.04 * S);

        chassisPivot.add(hlBezel, hlLens, turnSignal, tlBezel, tlRed, tlAmber, frontMarker, rearMarker);
    }

    const flareGeo = new THREE.TorusGeometry(L.rWheel + 0.058 * S, 0.044 * S, 6, 16, Math.PI);
    flareGeo.rotateY(Math.PI * 0.5);
    for (const [axleTag, zPos, canSteer] of [['f', L.frontAxleZ, true], ['r', L.rearAxleZ, false]]) {
        makeStrutBetween(`axle_shaft_${axleTag}`, [-L.trackHalfW, L.rWheel, zPos], [L.trackHalfW, L.rWheel, zPos], 0.056 * S, matTrim, { parent: chassisPivot });
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const flare = makeMesh(`fender_flare_${axleTag}${side}`, flareGeo, matTrim);
            flare.position.set(sgn * (L.halfW + 0.012 * S), L.rWheel, zPos);
            chassisPivot.add(flare);

            const host = canSteer
                ? mountPivotAtLocal(`steer_${axleTag}${side}_pivot`, chassisPivot, [sgn * L.trackHalfW, L.rWheel, zPos], { role: 'wheel_steer', axes: ['y'], limitsDeg: { y: [-30, 30] } })
                : chassisPivot;
            const wPivot = mountPivotAtLocal(`wheel_${axleTag}${side}_pivot`, host, canSteer ? [0, 0, 0] : [sgn * L.trackHalfW, L.rWheel, zPos], { role: 'wheel_roll', axes: ['x'], limitsDeg: { x: [-360, 360] } });
            buildVehicleWheel(`wheel_${axleTag}${side}`, wPivot, { scale: S, wheelR: L.rWheel, tireW: L.tireW, side, spokeCount: 6 }, { tire: matTire, rim: matRim, rotor: matRotor, caliper: matCaliper });
        }
    }
    flareGeo.dispose();

    addSocket('driver_seat', chassisPivot, interior?.driverSeatPos || [0.56 * S, L.groundClearance + 0.56 * S, L.frontBotZ - 0.96 * S], [0, 0, 0], { accepts: ['character_driver'] });
    addAutoCollider(chassisPivot, { name: 'col_bus_body', type: 'box', parentNode: chassisPivot, layer: 'vehicle' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        subArchetype: meta.subArchetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'auto-bottom',
        rigMetrics: {
            wheelRadius: Number(L.rWheel.toFixed(4)),
            wheelbase: Number((L.frontAxleZ - L.rearAxleZ).toFixed(4))
        }
    });
}