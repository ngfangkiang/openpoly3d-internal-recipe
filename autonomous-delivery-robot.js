// Asset: autonomous_delivery_robot | Pack: vehicle_pack | OpenPoly3D V1.0 Recipe
// Autonomous sidewalk delivery robot with wheel-well chassis, 4/6-wheel rig,
// articulated cargo hatch with gas strut, LED face display, LiDAR dome, and safety flag.

export const meta = {
    id: 'autonomous_delivery_robot',
    name: 'Autonomous Delivery Robot',
    pack: 'vehicle_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.85, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['driveable_vehicle', 'openable_lid', 'cargo_carrier'],
    sceneTags: ['vehicle', 'robot', 'delivery', 'autonomous', 'urban', 'courier'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'urban_white', options: ['urban_white', 'express_amber', 'cyber_mint'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        chassisLength: { type: 'number', group: 'proportion', default: 1.12, min: 0.96, max: 1.28, step: 0.08 },
        axleCount: { type: 'select', group: 'structure', default: '6', options: ['6', '4'] },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Urban 6W Courier', values: { colorway: 'urban_white', accentColor: '', chassisLength: 1.12, axleCount: '6', openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Campus 4W Mini', values: { colorway: 'cyber_mint', accentColor: '', chassisLength: 0.96, axleCount: '4', openAmount: 0.0, nightMode: false, scale: 0.9 } },
        grand_max: { label: 'Heavy Express Open', values: { colorway: 'express_amber', accentColor: '', chassisLength: 1.28, axleCount: '6', openAmount: 0.8, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Night Shift Patrol', values: { colorway: 'urban_white', accentColor: '#00E5FF', chassisLength: 1.12, axleCount: '6', openAmount: 0.2, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Express 4W Unload', values: { colorway: 'express_amber', accentColor: '#FF9E2C', chassisLength: 1.20, axleCount: '4', openAmount: 0.6, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['robot_charging_dock', 'smart_parcel_locker', 'autonomous_cargo_van', 'urban_sidewalk_kiosk'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, makeWheelWellChassis,
        buildVehicleWheel, buildTelescopingPiston, makeRoundedBox, makeRecessedPanel,
        makeLatheProfile, makeBeveledExtrude, makeStrutBetween, makeCanvasDecal,
        mountSurfaceDecal, bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['urban_white', 'express_amber', 'cyber_mint'], 'urban_white');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const chassisLength = clamp(options.chassisLength, 0.96, 1.28, 1.12);
    const axleCount = pick(String(options.axleCount ?? '6'), ['6', '4'], '6');
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, chassisLength, axleCount, openAmount, nightMode, scale: S });

    inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        urban_white: { body: '#F2F6FA', band: '#2F6FD6', trim: '#262C36', rim: '#C4CFD9', caliper: '#FF9E2C', flag: '#FF5722', light: '#00E5FF' },
        express_amber: { body: '#F4A236', band: '#242933', trim: '#1F242C', rim: '#D4A24C', caliper: '#E63946', flag: '#FFE066', light: '#FF9E2C' },
        cyber_mint: { body: '#E5F7F2', band: '#1FA68A', trim: '#232B34', rim: '#B8C4D0', caliper: '#00E5FF', flag: '#FF3B6B', light: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.urban_white;
    const lightHex = resolveHex(accentColor, pal.light);
    const isSixWheel = axleCount === '6';

    const L = strictLayout({
        S,
        isSixWheel,
        length: chassisLength * S,
        width: 0.66 * S,
        groundClearance: 0.11 * S,
        beltlineY: 0.42 * S,
        cargoTopY: 0.72 * S,
        cargoLen: chassisLength * 0.68 * S,
        cargoW: 0.62 * S,
        cargoZCenter: -0.05 * S,
        cargoRearZ: -0.05 * S - chassisLength * 0.34 * S,
        cargoFrontZ: -0.05 * S + chassisLength * 0.34 * S,
        lidH: 0.095 * S,
        rWheel: 0.142 * S,
        tireW: 0.092 * S,
        frontAxleZ: chassisLength * 0.33 * S,
        rearAxleZ: -chassisLength * 0.33 * S,
        trackHalfW: 0.355 * S,
        rLidar: 0.058 * S,
        rMast: 0.0085 * S,
        rBeacon: 0.024 * S,
        rSensor: 0.015 * S
    });

    const matBody = makeMat('mat_bot_body', 'primary_surface', { color: pal.body, roughness: 0.24, metalness: 0.12, hdrClearcoat: 0.72 });
    const matBand = makeMat('mat_bot_band', 'secondary_trim', { color: pal.band, roughness: 0.34, metalness: 0.10, hdrClearcoat: 0.45 });
    const matTrim = makeMat('mat_bot_trim', 'secondary_trim', { color: pal.trim, roughness: 0.80, metalness: 0.04, microKind: 'rubber' });
    const matBay = makeMat('mat_bot_bay', 'secondary_trim', { color: '#333B46', roughness: 0.76, metalness: 0.06, microKind: 'panel_lines' });
    const matTire = makeMat('mat_bot_tire', 'secondary_trim', { color: '#1E2229', roughness: 0.88, metalness: 0.02, microKind: 'rubber', aoAxis: 'radial_x' });
    const matRim = makeMat('mat_bot_rim', 'metal_hardware', { color: pal.rim, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, aoAxis: 'radial_x' });
    const matRotor = makeMat('mat_bot_rotor', 'metal_hardware', { color: '#6E7682', roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86, aoAxis: 'radial_x' });
    const matCaliper = makeMat('mat_bot_caliper', 'primary_surface', { color: pal.caliper, roughness: 0.28, metalness: 0.22, aoAxis: 'radial_x' });
    const matMetal = makeMat('mat_bot_metal', 'metal_hardware', { color: '#C2CDD8', roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92 });
    const matLidar = makeMat('mat_bot_lidar', 'metal_hardware', { color: '#2B323D', roughness: 0.18, metalness: 0.46, hdrMetalness: 0.82, aoAxis: 'radial_y' });
    const matFlag = makeMat('mat_bot_flag', 'cloth_accent', { color: pal.flag, roughness: 0.66, metalness: 0.04, microKind: 'cloth_fold' });
    const matParcelBag = makeMat('mat_bot_parcel_bag', 'cloth_accent', { color: '#C93B4B', roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold' });
    const matParcelBox = makeMat('mat_bot_parcel_box', 'wood_natural', { color: '#B88958', roughness: 0.86, metalness: 0.02, microKind: 'cork' });
    const matGlass = makeMat('mat_bot_glass', 'glass_clear', { color: '#1C2838', roughness: 0.08, metalness: 0.18, transparent: true, opacity: 0.56, side: THREE.FrontSide, depthWrite: false });
    const matLight = makeMat('mat_bot_light', 'emissive_core', {
        color: lightHex, roughness: 0.12, metalness: 0.05,
        emissive: lightHex, emissiveIntensity: nightMode ? 1.55 : 0.35,
        dayEmissive: lightHex, dayEmissiveIntensity: 0.35, nightEmissive: lightHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matTailLight = makeMat('mat_bot_taillight', 'emissive_core', {
        color: '#FF2A3C', roughness: 0.14, metalness: 0.05,
        emissive: '#FF2A3C', emissiveIntensity: nightMode ? 1.45 : 0.28,
        dayEmissive: '#FF2A3C', dayEmissiveIntensity: 0.28, nightEmissive: '#FF2A3C', nightEmissiveIntensity: 1.45, nightUseAccent: false
    });

    const matFaceDecal = makeCanvasDecal('mat_bot_face_ui', (ctx, w, h) => {
        ctx.fillStyle = '#0D1520';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = 'rgba(0, 229, 255, 0.28)';
        ctx.lineWidth = 6;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = lightHex;
        ctx.beginPath();
        ctx.roundRect(w * 0.20, h * 0.26, w * 0.18, h * 0.30, 28);
        ctx.roundRect(w * 0.62, h * 0.26, w * 0.18, h * 0.30, 28);
        ctx.fill();
        ctx.fillStyle = '#FFFFFF';
        ctx.beginPath();
        ctx.arc(w * 0.26, h * 0.34, 10, 0, Math.PI * 2);
        ctx.arc(w * 0.68, h * 0.34, 10, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = lightHex;
        ctx.lineWidth = 10;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.arc(w * 0.50, h * 0.62, 34, 0.18 * Math.PI, 0.82 * Math.PI);
        ctx.stroke();
        ctx.fillStyle = '#CFEFFF';
        ctx.font = 'bold 28px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('AUTO-COURIER 04', w * 0.5, h * 0.90, w * 0.86);
    }, {
        width: 512, height: 256, transparent: false, roughness: 0.14, metalness: 0.08,
        emissive: '#FFFFFF', emissiveIntensity: nightMode ? 0.95 : 0.42,
        dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.42, nightEmissive: '#FFFFFF', nightEmissiveIntensity: 0.95
    });

    const matSideDecal = makeCanvasDecal('mat_bot_side_livery', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = pal.band;
        ctx.beginPath();
        ctx.roundRect(14, 24, w - 28, h - 48, 22);
        ctx.fill();
        ctx.fillStyle = '#FFFFFF';
        ctx.font = 'bold 64px sans-serif';
        ctx.textAlign = 'left';
        ctx.fillText('BOT-04', 44, h * 0.50, w * 0.62);
        ctx.font = 'bold 28px sans-serif';
        ctx.fillStyle = '#DCEEFF';
        ctx.fillText('EXPRESS AUTONOMOUS', 44, h * 0.74, w * 0.66);
        ctx.fillStyle = '#FF9E2C';
        ctx.fillRect(w - 110, 44, 68, h - 88);
    }, { width: 512, height: 192, roughness: 0.36, metalness: 0.06 });

    const matTopQrDecal = makeCanvasDecal('mat_bot_top_qr', (ctx, w, h) => {
        ctx.fillStyle = '#FFFFFF';
        ctx.beginPath();
        ctx.roundRect(8, 8, w - 16, h - 16, 20);
        ctx.fill();
        ctx.fillStyle = '#181E28';
        ctx.font = 'bold 34px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('SCAN TO UNLOCK', w * 0.5, 58, w * 0.84);
        const grid = 7;
        const cell = 24;
        const ox = (w - grid * cell) * 0.5;
        const oy = 76;
        for (let r = 0; r < grid; r++) {
            for (let c = 0; c < grid; c++) {
                const isCorner = (r < 2 && c < 2) || (r < 2 && c > 4) || (r > 4 && c < 2);
                if (isCorner || ((r * 3 + c * 5 + r * c) % 2 === 0)) {
                    ctx.fillRect(ox + c * cell, oy + r * cell, cell - 3, cell - 3);
                }
            }
        }
    }, { width: 256, height: 256, roughness: 0.42, metalness: 0.04 });

    const matRearPlateDecal = makeCanvasDecal('mat_bot_rear_plate', (ctx, w, h) => {
        ctx.fillStyle = '#FFE066';
        ctx.beginPath();
        ctx.roundRect(6, 6, w - 12, h - 12, 12);
        ctx.fill();
        ctx.strokeStyle = '#1F242C';
        ctx.lineWidth = 8;
        ctx.strokeRect(14, 14, w - 28, h - 28);
        ctx.fillStyle = '#1F242C';
        ctx.font = 'bold 54px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('DLV-04', w * 0.5, h * 0.66, w * 0.82);
    }, { width: 256, height: 128, roughness: 0.48, metalness: 0.05 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.urban_white;
        const lx = rHex(applied.accentColor, p.light);
        if (matByName.mat_bot_body) matByName.mat_bot_body.color.set(p.body);
        if (matByName.mat_bot_band) matByName.mat_bot_band.color.set(p.band);
        if (matByName.mat_bot_rim) matByName.mat_bot_rim.color.set(p.rim);
        if (matByName.mat_bot_caliper) matByName.mat_bot_caliper.color.set(p.caliper);
        if (matByName.mat_bot_flag) matByName.mat_bot_flag.color.set(p.flag);
        if (matByName.mat_bot_light) {
            matByName.mat_bot_light.color.set(lx);
            setDayEmissive(matByName.mat_bot_light, lx, 0.35);
            setNightEmissive(matByName.mat_bot_light, lx, 1.55);
        }
    });

    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, 0, 0], {
        role: 'vehicle_chassis', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-8, 8], z: [-8, 8] }
    }));

    const axleList = isSixWheel
        ? [
            { z: L.frontAxleZ, wheelRadius: L.rWheel, clearance: 0.032 * S, tireWidth: L.tireW },
            { z: 0, wheelRadius: L.rWheel, clearance: 0.032 * S, tireWidth: L.tireW },
            { z: L.rearAxleZ, wheelRadius: L.rWheel, clearance: 0.032 * S, tireWidth: L.tireW }
        ]
        : [
            { z: L.frontAxleZ, wheelRadius: L.rWheel, clearance: 0.032 * S, tireWidth: L.tireW },
            { z: L.rearAxleZ, wheelRadius: L.rWheel, clearance: 0.032 * S, tireWidth: L.tireW }
        ];

    const chassisGeo = makeWheelWellChassis({
        length: L.length, width: L.width, groundClearance: L.groundClearance, beltlineY: L.beltlineY,
        hoodSlopeDrop: 0.05 * S, trunkSlopeDrop: 0.02 * S, hoodLength: L.length * 0.20, trunkLength: L.length * 0.12,
        bevel: 0.024 * S, cornerRadius: 0.04 * S, axles: axleList
    });
    const lowerChassisMesh = markNamedPart(makeMesh('robot_lower_chassis', chassisGeo, matBody));
    chassisPivot.add(lowerChassisMesh);
    chassisGeo.dispose();

    // Accent waist trim band wrapping lower hull
    const bandGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.width + 0.022 * S, 0.056 * S, L.length * 0.92, 0.014 * S, 2, 2.4));
    const waistBand = makeMesh('waist_accent_band', bandGeo, matBand);
    waistBand.position.set(0, L.beltlineY - 0.032 * S, -0.01 * S);
    chassisPivot.add(waistBand);
    bandGeo.dispose();

    // Recessed thermal cargo bay tub (openable top interior)
    const bayH = L.cargoTopY - L.beltlineY + 0.02 * S;
    const bayGeo = makeRecessedPanel(L.cargoW, bayH, L.cargoLen, 0.048 * S, bayH * 0.72, 0.016 * S, { face: '+y' });
    const cargoBay = markNamedPart(makeMesh('cargo_bay_tub', bayGeo, matBody));
    cargoBay.position.set(0, L.beltlineY + bayH * 0.5 - 0.018 * S, L.cargoZCenter);
    chassisPivot.add(cargoBay);
    bayGeo.dispose();

    const linerGeo = makeRoundedBox(L.cargoW - 0.11 * S, 0.024 * S, L.cargoLen - 0.11 * S, 0.008 * S, 1, 2.2);
    const bayLiner = makeMesh('cargo_bay_liner', linerGeo, matBay);
    bayLiner.position.set(0, L.beltlineY + 0.08 * S, L.cargoZCenter);
    chassisPivot.add(bayLiner);
    linerGeo.dispose();

    // Insulated food delivery bag + cardboard parcel seated inside cargo bay
    const bagGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.18 * S, 0.26 * S, 0.026 * S, 2, 2.3));
    const foodBag = makeMesh('cargo_thermal_bag', bagGeo, matParcelBag);
    foodBag.position.set(0.11 * S, L.beltlineY + 0.175 * S, L.cargoZCenter + 0.06 * S);
    foodBag.rotation.y = 0.08;
    const boxGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.20 * S, 0.14 * S, 0.24 * S, 0.012 * S, 2, 2.6));
    const parcelBox = makeMesh('cargo_parcel_box', boxGeo, matParcelBox);
    parcelBox.position.set(-0.12 * S, L.beltlineY + 0.155 * S, L.cargoZCenter - 0.08 * S);
    parcelBox.rotation.y = -0.12;
    chassisPivot.add(foodBag, parcelBox);
    bagGeo.dispose();
    boxGeo.dispose();

    // Side livery decals on cargo tub flanks
    mountSurfaceDecal('side_livery_l', cargoBay, matSideDecal, [L.cargoLen * 0.76, bayH * 0.62], {
        face: '+x', surfaceOffset: 0.005 * S, conformToSurface: 'auto', parent: chassisPivot
    });
    mountSurfaceDecal('side_livery_r', cargoBay, matSideDecal, [L.cargoLen * 0.76, bayH * 0.62], {
        face: '-x', surfaceOffset: 0.005 * S, conformToSurface: 'auto', parent: chassisPivot
    });

    // Articulated top cargo lid + coupled gas strut
    const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', chassisPivot, [0, L.cargoTopY, L.cargoRearZ + 0.03 * S], {
        role: 'cargo_lid', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-75, 0] }, defaultOpenRatio: openAmount
    }));
    const openRad = -openAmount * 1.18;
    const lidOffset = makeOffsetGroup(lidPivot, 'lid_offset', { rot: [openRad, 0, 0] });

    const lidLen = L.cargoLen + 0.02 * S;
    const lidCenterZ = lidLen * 0.5 - 0.03 * S;
    const lidGasketGeo = makeRoundedBox(L.cargoW + 0.014 * S, 0.024 * S, lidLen + 0.014 * S, 0.010 * S, 2, 2.4);
    const lidGasket = makeMesh('cargo_lid_gasket', lidGasketGeo, matTrim);
    lidGasket.position.set(0, 0.008 * S, lidCenterZ);
    const lidShellGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cargoW, L.lidH, lidLen, 0.032 * S, 2, 2.35, 0.90));
    const lidShell = markNamedPart(makeMesh('cargo_lid_shell', lidShellGeo, matBody));
    lidShell.position.set(0, L.lidH * 0.5 + 0.014 * S, lidCenterZ);
    const lidHandleGeo = makeRoundedBox(0.18 * S, 0.022 * S, 0.042 * S, 0.008 * S, 2, 2.5);
    const lidHandle = makeMesh('cargo_lid_handle', lidHandleGeo, matTrim);
    lidHandle.position.set(0, L.lidH + 0.020 * S, lidLen - 0.09 * S);
    const lidLedGeo = makeRoundedBox(0.32 * S, 0.016 * S, 0.020 * S, 0.006 * S, 1, 2.4);
    const lidLed = makeMesh('cargo_lid_status_led', lidLedGeo, matLight, false);
    lidLed.position.set(0, L.lidH * 0.58 + 0.014 * S, lidLen - 0.022 * S);
    lidOffset.add(lidGasket, lidShell, lidHandle, lidLed);
    lidGasketGeo.dispose();
    lidShellGeo.dispose();
    lidHandleGeo.dispose();
    lidLedGeo.dispose();

    // Rear hinge knuckles bridging cargo tub and lid
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const hingeGeo = makeLatheProfile([[0, -0.022 * S], [0.018 * S, -0.022 * S], [0.018 * S, 0.022 * S], [0, 0.022 * S]], 10);
        hingeGeo.rotateZ(Math.PI * 0.5);
        const hinge = makeMesh(`lid_hinge_${tag}`, hingeGeo, matMetal);
        hinge.position.set(sgn * (L.cargoW * 0.34), L.cargoTopY, L.cargoRearZ + 0.026 * S);
        chassisPivot.add(hinge);
        hingeGeo.dispose();
    }

    // Top-down QR scan decal on lid
    mountSurfaceDecal('lid_top_qr', lidShell, matTopQrDecal, [0.22 * S, 0.22 * S], {
        face: '+y', surfaceOffset: 0.005 * S, offsetUV: [0, 0.02 * S], conformToSurface: 'auto', parent: lidOffset
    });

    // Coupled hydraulic gas strut for cargo lid (look_at_pair)
    buildTelescopingPiston(
        'lid_gas_strut',
        chassisPivot, [L.cargoW * 0.42, L.beltlineY + 0.14 * S, L.cargoRearZ + 0.18 * S],
        lidOffset, [L.cargoW * 0.42, 0.012 * S, lidLen * 0.46],
        [0.013 * S, 0.008 * S],
        { cylinder: matTrim, rod: matMetal },
        { maxStrokeRatio: 2.2 }
    );

    // Front sensor fascia, LED face screen, stereo cameras, headlights & bumper
    const frontFaceZ = L.length * 0.5 - 0.01 * S;
    const faceHousingGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.78, 0.21 * S, 0.18 * S, 0.030 * S, 2, 2.3));
    const faceHousing = markNamedPart(makeMesh('front_sensor_fascia', faceHousingGeo, matTrim));
    faceHousing.position.set(0, L.beltlineY + 0.07 * S, L.cargoFrontZ + 0.095 * S);
    faceHousing.rotation.x = -0.22;
    chassisPivot.add(faceHousing);
    faceHousingGeo.dispose();

    mountSurfaceDecal('front_led_face', faceHousing, matFaceDecal, [L.width * 0.62, 0.145 * S], {
        face: '+z', surfaceOffset: 0.0048 * S, conformToSurface: 'auto', parent: faceHousing
    });

    const visorGlassGeo = makeRoundedBox(L.width * 0.66, 0.16 * S, 0.014 * S, 0.006 * S, 1, 2.4);
    const visorGlass = makeMesh('front_visor_glass', visorGlassGeo, matGlass, false);
    visorGlass.position.set(0, 0, 0.098 * S);
    faceHousing.add(visorGlass);
    visorGlassGeo.dispose();

    const frontBumperGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.94, 0.072 * S, 0.11 * S, 0.022 * S, 2, 2.4));
    const frontBumper = makeMesh('front_bumper', frontBumperGeo, matTrim);
    frontBumper.position.set(0, L.groundClearance + 0.055 * S, frontFaceZ + 0.032 * S);
    chassisPivot.add(frontBumper);
    frontBumperGeo.dispose();

    const rearBumperGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.92, 0.076 * S, 0.10 * S, 0.020 * S, 2, 2.4));
    const rearBumper = makeMesh('rear_bumper', rearBumperGeo, matTrim);
    rearBumper.position.set(0, L.groundClearance + 0.058 * S, -L.length * 0.5 - 0.022 * S);
    chassisPivot.add(rearBumper);
    rearBumperGeo.dispose();

    const sensorGeo = makeLatheProfile([[0, 0], [L.rSensor, 0], [L.rSensor, 0.022 * S], [L.rSensor * 0.72, 0.026 * S], [0, 0.026 * S]], 10);
    sensorGeo.rotateX(Math.PI * 0.5);
    for (const xFrac of [-0.34, -0.12, 0.12, 0.34]) {
        const sMesh = makeMesh(`ultrasonic_sensor_${xFrac > 0 ? 'l' : 'r'}_${Math.round(Math.abs(xFrac) * 100)}`, sensorGeo, matMetal);
        sMesh.position.set(xFrac * L.width, L.groundClearance + 0.056 * S, frontFaceZ + 0.072 * S);
        chassisPivot.add(sMesh);
    }
    sensorGeo.dispose();

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const hlBezel = makeMesh(`headlight_bezel_${tag}`, makeRecessedPanel(0.11 * S, 0.056 * S, 0.045 * S, 0.012 * S, 0.020 * S, 0.005 * S), matTrim);
        hlBezel.position.set(sgn * L.width * 0.34, L.beltlineY - 0.11 * S, frontFaceZ - 0.005 * S);
        const hlLens = makeMesh(`headlight_lens_${tag}`, makeRoundedBox(0.082 * S, 0.032 * S, 0.016 * S, 0.006 * S, 1, 2.5), matLight, false);
        hlLens.position.set(sgn * L.width * 0.34, L.beltlineY - 0.11 * S, frontFaceZ + 0.014 * S);
        const camGeo = makeLatheProfile([[0, 0], [0.018 * S, 0], [0.018 * S, 0.026 * S], [0.013 * S, 0.030 * S], [0, 0.030 * S]], 10);
        camGeo.rotateX(Math.PI * 0.5);
        const cam = makeMesh(`stereo_camera_${tag}`, camGeo, matLidar);
        cam.position.set(sgn * 0.14 * S, L.beltlineY - 0.012 * S, frontFaceZ - 0.012 * S);
        chassisPivot.add(hlBezel, hlLens, cam);
        camGeo.dispose();
    }

    // Rear service deck, louver vent, brake bar, charging contacts & plate (back_34 detail)
    const rearZ = -L.length * 0.5;
    const rearVent = makeMesh('rear_cooling_vent', makeRecessedPanel(L.width * 0.52, 0.11 * S, 0.045 * S, 0.016 * S, 0.024 * S, 0.006 * S), matTrim);
    rearVent.rotation.y = Math.PI;
    rearVent.position.set(0, L.beltlineY - 0.14 * S, rearZ + 0.012 * S);
    const tailBezel = makeMesh('rear_taillight_bezel', makeRecessedPanel(L.width * 0.72, 0.056 * S, 0.040 * S, 0.010 * S, 0.018 * S, 0.005 * S), matTrim);
    tailBezel.rotation.y = Math.PI;
    tailBezel.position.set(0, L.beltlineY + 0.04 * S, L.cargoRearZ + 0.006 * S);
    const tailLens = makeMesh('rear_taillight_bar', makeRoundedBox(L.width * 0.66, 0.030 * S, 0.016 * S, 0.006 * S, 1, 2.5), matTailLight, false);
    tailLens.position.set(0, L.beltlineY + 0.04 * S, L.cargoRearZ - 0.012 * S);
    chassisPivot.add(rearVent, tailBezel, tailLens);

    for (const sgn of [-1, 1]) {
        const pad = makeMesh(`charge_contact_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.036 * S, 0.022 * S, 0.018 * S, 0.004 * S, 1, 2.4), matMetal);
        pad.position.set(sgn * 0.11 * S, L.groundClearance + 0.058 * S, rearZ - 0.068 * S);
        chassisPivot.add(pad);
    }

    mountSurfaceDecal('rear_fleet_plate', cargoBay, matRearPlateDecal, [0.22 * S, 0.105 * S], {
        face: '-z', surfaceOffset: 0.005 * S, offsetUV: [0, 0.045 * S], conformToSurface: 'auto', parent: chassisPivot
    });

    // Spinning LiDAR turret dome on front deck (radial_y AO for continuous spin)
    const lidarBaseGeo = makeLatheProfile([
        [0, 0], [L.rLidar * 1.18, 0], [L.rLidar * 1.12, 0.028 * S], [L.rLidar * 0.92, 0.034 * S], [0, 0.034 * S]
    ], 14);
    const lidarBase = makeMesh('lidar_pedestal', lidarBaseGeo, matTrim);
    lidarBase.position.set(0, L.beltlineY + 0.155 * S, L.cargoFrontZ + 0.08 * S);
    chassisPivot.add(lidarBase);
    lidarBaseGeo.dispose();

    const lidarPivot = markNamedPart(mountPivotAtLocal('lidar_pivot', chassisPivot, [0, L.beltlineY + 0.188 * S, L.cargoFrontZ + 0.08 * S], {
        role: 'lidar_scanner', order: 'XYZ', axes: ['y'], limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 36, spinAxis: 'y' }
    }));
    const lidarDrumGeo = makeLatheProfile([
        [0, 0], [L.rLidar, 0], [L.rLidar, 0.064 * S], [L.rLidar * 0.88, 0.078 * S], [0, 0.080 * S]
    ], 16);
    const lidarDrum = makeMesh('lidar_turret_drum', lidarDrumGeo, matLidar);
    const lidarBandGeo = makeLatheProfile([
        [0, 0.018 * S], [L.rLidar * 1.03, 0.018 * S], [L.rLidar * 1.03, 0.044 * S], [0, 0.044 * S]
    ], 16);
    const lidarBand = makeMesh('lidar_optical_ring', lidarBandGeo, matLight, false);
    lidarPivot.add(lidarDrum, lidarBand);
    lidarDrumGeo.dispose();
    lidarBandGeo.dispose();

    // Hero Asymmetry: left-rear tall hi-vis safety flag mast + right-side emergency E-stop & fast-charge port
    const mastX = L.cargoW * 0.44;
    const mastZ = L.cargoRearZ + 0.03 * S;
    const mastBaseY = L.beltlineY + 0.02 * S;
    const mastTopY = L.cargoTopY + 0.64 * S;
    const mastSocketGeo = makeLatheProfile([[0, 0], [0.028 * S, 0], [0.024 * S, 0.052 * S], [0, 0.052 * S]], 10);
    const mastSocket = makeMesh('safety_flag_mount', mastSocketGeo, matTrim);
    mastSocket.position.set(mastX, mastBaseY, mastZ);
    chassisPivot.add(mastSocket);
    mastSocketGeo.dispose();

    makeStrutBetween('safety_flag_mast', [mastX, mastBaseY + 0.03 * S, mastZ], [mastX + 0.02 * S, mastTopY, mastZ - 0.02 * S], L.rMast, matMetal, { parent: chassisPivot });
    const pennantPts = [[0, 0], [0, -0.16 * S], [-0.24 * S, -0.08 * S]];
    const pennantGeo = makeBeveledExtrude(pennantPts, 0.008 * S, 0.002 * S, { axis: 'x' });
    const pennant = markNamedPart(makeMesh('safety_flag_pennant', pennantGeo, matFlag));
    pennant.position.set(mastX + 0.02 * S, mastTopY - 0.02 * S, mastZ - 0.02 * S);
    const beaconGeo = makeLatheProfile([[0, 0], [L.rBeacon, 0], [L.rBeacon, 0.036 * S], [L.rBeacon * 0.72, 0.048 * S], [0, 0.050 * S]], 12);
    const beacon = makeMesh('safety_flag_beacon', beaconGeo, matLight, false);
    beacon.position.set(mastX + 0.02 * S, mastTopY - 0.004 * S, mastZ - 0.02 * S);
    chassisPivot.add(pennant, beacon);
    pennantGeo.dispose();
    beaconGeo.dispose();

    // Right-side E-Stop button & fast-charge bay (counter-asymmetry)
    const eStopHousing = makeMesh('side_estop_housing', makeRoundedBox(0.036 * S, 0.095 * S, 0.14 * S, 0.008 * S, 2, 2.4), matTrim);
    eStopHousing.position.set(-L.width * 0.5 - 0.006 * S, L.beltlineY - 0.08 * S, -0.14 * S);
    const eStopBtnGeo = makeLatheProfile([[0, 0], [0.024 * S, 0], [0.024 * S, 0.018 * S], [0.019 * S, 0.022 * S], [0, 0.022 * S]], 12);
    eStopBtnGeo.rotateZ(Math.PI * 0.5);
    const eStopBtn = makeMesh('side_estop_button', eStopBtnGeo, matTailLight, false);
    eStopBtn.position.set(-L.width * 0.5 - 0.022 * S, L.beltlineY - 0.08 * S, -0.14 * S);
    const nfcPad = makeMesh('side_nfc_reader', makeRoundedBox(0.020 * S, 0.075 * S, 0.095 * S, 0.006 * S, 1, 2.4), matBand);
    nfcPad.position.set(L.width * 0.5 + 0.006 * S, L.beltlineY - 0.08 * S, 0.12 * S);
    chassisPivot.add(eStopHousing, eStopBtn, nfcPad);
    eStopBtnGeo.dispose();

    // Wheels, fender flares, axles & rocker-bogie suspension struts
    const wheelConfigs = isSixWheel
        ? [['f', L.frontAxleZ, true], ['m', 0, false], ['r', L.rearAxleZ, false]]
        : [['f', L.frontAxleZ, true], ['r', L.rearAxleZ, false]];

    const flareGeo = new THREE.TorusGeometry(L.rWheel + 0.026 * S, 0.018 * S, 6, 14, Math.PI);
    flareGeo.rotateY(Math.PI * 0.5);

    for (const [axleTag, zPos, canSteer] of wheelConfigs) {
        makeStrutBetween(`axle_shaft_${axleTag}`, [-L.trackHalfW, L.rWheel, zPos], [L.trackHalfW, L.rWheel, zPos], 0.020 * S, matMetal, { parent: chassisPivot });
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const flare = makeMesh(`fender_flare_${axleTag}${side}`, flareGeo, matTrim);
            flare.position.set(sgn * (L.width * 0.5 + 0.008 * S), L.rWheel, zPos);
            chassisPivot.add(flare);

            makeStrutBetween(
                `suspension_arm_${axleTag}${side}`,
                [sgn * (L.width * 0.36), L.groundClearance + 0.09 * S, zPos * 0.86],
                [sgn * (L.trackHalfW - 0.04 * S), L.rWheel, zPos],
                0.014 * S, matTrim, { parent: chassisPivot }
            );

            const host = canSteer
                ? mountPivotAtLocal(`steer_${axleTag}${side}_pivot`, chassisPivot, [sgn * L.trackHalfW, L.rWheel, zPos], {
                    role: 'wheel_steer', axes: ['y'], limitsDeg: { y: [-30, 30] }
                })
                : chassisPivot;
            const wPivot = mountPivotAtLocal(`wheel_${axleTag}${side}_pivot`, host, canSteer ? [0, 0, 0] : [sgn * L.trackHalfW, L.rWheel, zPos], {
                role: 'wheel_roll', axes: ['x'], limitsDeg: { x: [-360, 360] }
            });
            buildVehicleWheel(`wheel_${axleTag}${side}`, wPivot, {
                scale: S, wheelR: L.rWheel, tireW: L.tireW, side, spokeCount: 5
            }, { tire: matTire, rim: matRim, rotor: matRotor, caliper: matCaliper });
        }
    }
    flareGeo.dispose();

    // Rocker-bogie longitudinal tie bars connecting front-to-rear wheel hubs
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        makeStrutBetween(
            `rocker_bar_${side}`,
            [sgn * (L.width * 0.45), L.rWheel + 0.02 * S, L.frontAxleZ * 0.92],
            [sgn * (L.width * 0.45), L.rWheel + 0.02 * S, L.rearAxleZ * 0.92],
            0.013 * S, matMetal, { parent: chassisPivot }
        );
    }

    // Standard sockets & analytical colliders
    addSocket('driver_seat', chassisPivot, [0, L.cargoTopY + L.lidH + 0.02 * S, L.cargoZCenter], [0, 0, 0], { accepts: ['character_driver'] });
    addSocket('cargo_slot_1', chassisPivot, [0.11 * S, L.beltlineY + 0.095 * S, L.cargoZCenter + 0.06 * S], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    addSocket('cargo_slot_2', chassisPivot, [-0.12 * S, L.beltlineY + 0.095 * S, L.cargoZCenter - 0.08 * S], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    addSocket('top_stack', lidOffset, [0, L.lidH + 0.02 * S, lidCenterZ], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addAutoCollider(chassisPivot, { name: 'col_robot_chassis', type: 'box', parentNode: chassisPivot, layer: 'vehicle' });
    addAutoCollider(lidOffset, { name: 'col_robot_lid', type: 'box', parentNode: lidOffset, layer: 'vehicle' });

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