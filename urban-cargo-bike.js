// Asset: urban_cargo_bike | Pack: vehicle_pack | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16A_wheeled_aircraft | Rig: wheeled_vehicle (Front-Loader Electric Bakfiets)
// Features: Hydroformed frame, steering linkage, hollow birch cargo bay, articulated lid/canopy, 512px livery & LCD HUD.

export const meta = {
    id: 'urban_cargo_bike',
    name: 'Urban Cargo Bike',
    pack: 'vehicle_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.45, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['driveable_vehicle', 'cargo_carrier', 'openable_lid'],
    sceneTags: ['vehicle', 'bicycle', 'cargo_bike', 'ebike', 'urban', 'delivery', 'stylized_hero'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'nordic_sage', options: ['nordic_sage', 'courier_amber', 'midnight_slate'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        cargoBoxLength: { type: 'number', group: 'proportion', default: 0.86, min: 0.72, max: 1.04, step: 0.08 },
        hasRainCanopy: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.25 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Nordic Commuter',
            values: { colorway: 'nordic_sage', accentColor: '', cargoBoxLength: 0.86, hasRainCanopy: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Open Box',
            values: { colorway: 'courier_amber', accentColor: '', cargoBoxLength: 0.72, hasRainCanopy: false, openAmount: 0.0, nightMode: false, scale: 0.9 }
        },
        grand_max: {
            label: 'XL Delivery Open',
            values: { colorway: 'nordic_sage', accentColor: '', cargoBoxLength: 1.04, hasRainCanopy: true, openAmount: 0.75, nightMode: false, scale: 1.1 }
        },
        night_or_state: {
            label: 'Night Courier',
            values: { colorway: 'midnight_slate', accentColor: '#00E5FF', cargoBoxLength: 0.88, hasRainCanopy: true, openAmount: 0.0, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Amber Utility Hatched',
            values: { colorway: 'courier_amber', accentColor: '#FF9E2C', cargoBoxLength: 0.96, hasRainCanopy: false, openAmount: 0.5, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['city_bike_charging_dock', 'courier_delivery_scooter', 'urban_street_bollard_set', 'metro_bike_lane_road'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, makeStrutBetween,
        makeRoundedBox, makeRecessedPanel, makeTaperedTube, makeLatheProfile,
        buildVehicleWheel, makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['nordic_sage', 'courier_amber', 'midnight_slate'], 'nordic_sage');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const cargoBoxLength = clamp(options.cargoBoxLength, 0.72, 1.04, 0.86);
    const hasRainCanopy = options.hasRainCanopy !== undefined ? Boolean(options.hasRainCanopy) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, cargoBoxLength, hasRainCanopy, openAmount, nightMode, scale: S });

    inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        nordic_sage: { frame: '#4A7C6F', wood: '#B88754', trim: '#262C34', leather: '#6B4226', bag: '#3A5A52', rim: '#C4CFD9', caliper: '#E63946', light: '#FFF4D2', hud: '#00E5FF' },
        courier_amber: { frame: '#D9822B', wood: '#A47142', trim: '#22262E', leather: '#52341F', bag: '#2D4B6E', rim: '#C8D0D8', caliper: '#C93B4B', light: '#FFF2CC', hud: '#FF9E2C' },
        midnight_slate: { frame: '#2E3642', wood: '#8B633C', trim: '#181C22', leather: '#473022', bag: '#4B5563', rim: '#8C96A4', caliper: '#00E5FF', light: '#E6F9FF', hud: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.nordic_sage;
    const headHex = resolveHex(accentColor, pal.light);
    const hudHex = resolveHex(accentColor, pal.hud);

    const boxLen = cargoBoxLength * S;
    const boxRearZ = 0.04 * S;
    const boxFrontZ = boxRearZ + boxLen;
    const rFrontWheel = 0.255 * S;
    const rRearWheel = 0.34 * S;
    const frontAxleZ = boxFrontZ + rFrontWheel + 0.095 * S;
    const bbZ = boxRearZ - 0.34 * S;
    const rearAxleZ = bbZ - 0.50 * S;

    const L = strictLayout({
        S,
        boxLen,
        boxW: 0.62 * S,
        boxH: 0.44 * S,
        wallT: 0.028 * S,
        boxRearZ,
        boxFrontZ,
        boxCenterZ: (boxRearZ + boxFrontZ) * 0.5,
        boxBotY: 0.34 * S,
        boxTopY: 0.78 * S,
        rFrontWheel,
        rRearWheel,
        tireWFront: 0.068 * S,
        tireWRear: 0.074 * S,
        frontAxleZ,
        rearAxleZ,
        bbZ,
        bbY: 0.31 * S,
        frameBotY: 0.28 * S,
        steerTubeZ: boxRearZ - 0.055 * S,
        steerTopY: 0.94 * S,
        stemTopY: 1.06 * S,
        seatTubeTopZ: bbZ - 0.14 * S,
        seatTubeTopY: 0.78 * S,
        saddleY: 0.96 * S,
        saddleZ: bbZ - 0.18 * S,
        forkCrownY: rFrontWheel + 0.085 * S,
        canopyPeakY: 1.18 * S,
        rackY: rRearWheel * 2 + 0.075 * S,
        hasRainCanopy,
        openAmount
    });

    const matFrame = makeMat('mat_bike_frame', 'primary_surface', { color: pal.frame, roughness: 0.34, metalness: 0.18, hdrClearcoat: 0.55 });
    const matWood = makeMat('mat_cargo_wood', 'wood_natural', { color: pal.wood, roughness: 0.72, metalness: 0.02, microKind: 'wood' });
    const matTrim = makeMat('mat_bike_trim', 'secondary_trim', { color: pal.trim, roughness: 0.76, metalness: 0.08, microKind: 'panel_lines' });
    const matLeather = makeMat('mat_bike_leather', 'cloth_accent', { color: pal.leather, roughness: 0.74, metalness: 0.02, microKind: 'leather' });
    const matCanvas = makeMat('mat_bike_canvas', 'cloth_accent', { color: pal.bag, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold' });
    const matParcel = makeMat('mat_cargo_parcel', 'wood_natural', { color: '#C99B68', roughness: 0.82, metalness: 0.01, microKind: 'cork' });
    const matSteel = makeMat('mat_bike_steel', 'metal_hardware', { color: '#C2CDD8', roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90 });
    const matBrass = makeMat('mat_bike_brass', 'metal_hardware', { color: '#D4A24C', roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88 });
    const matTire = makeMat('mat_bike_tire', 'secondary_trim', { color: '#1F232A', roughness: 0.88, metalness: 0.02, microKind: 'rubber', aoAxis: 'radial_x' });
    const matRim = makeMat('mat_bike_rim', 'metal_hardware', { color: pal.rim, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, aoAxis: 'radial_x' });
    const matRotor = makeMat('mat_bike_rotor', 'metal_hardware', { color: '#788290', roughness: 0.32, metalness: 0.54, hdrMetalness: 0.86, aoAxis: 'radial_x' });
    const matCaliper = makeMat('mat_bike_caliper', 'primary_surface', { color: pal.caliper, roughness: 0.28, metalness: 0.22, aoAxis: 'radial_x' });
    const matCanopyGlass = makeMat('mat_canopy_glass', 'glass_clear', { color: '#C8E6F5', roughness: 0.12, metalness: 0.08, transparent: true, opacity: 0.38, side: THREE.FrontSide, depthWrite: false });
    const matHeadlight = makeMat('mat_bike_headlight', 'emissive_core', {
        color: headHex, roughness: 0.12, metalness: 0.05,
        emissive: headHex, emissiveIntensity: nightMode ? 1.6 : 0.28,
        dayEmissive: headHex, dayEmissiveIntensity: 0.28, nightEmissive: headHex, nightEmissiveIntensity: 1.6, nightUseAccent: true
    });
    const matTaillight = makeMat('mat_bike_taillight', 'emissive_core', {
        color: '#FF2A3C', roughness: 0.14, metalness: 0.05,
        emissive: '#FF2A3C', emissiveIntensity: nightMode ? 1.45 : 0.22,
        dayEmissive: '#FF2A3C', dayEmissiveIntensity: 0.22, nightEmissive: '#FF2A3C', nightEmissiveIntensity: 1.45, nightUseAccent: false
    });
    const matMarker = makeMat('mat_bike_marker', 'emissive_core', {
        color: '#FF9E2C', roughness: 0.16, metalness: 0.05,
        emissive: '#FF9E2C', emissiveIntensity: nightMode ? 1.25 : 0.12,
        dayEmissive: '#FF9E2C', dayEmissiveIntensity: 0.12, nightEmissive: '#FF9E2C', nightEmissiveIntensity: 1.25, nightUseAccent: false
    });

    const matLivery = makeCanvasDecal('mat_cargo_livery', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = 'rgba(28, 34, 42, 0.88)';
        ctx.beginPath();
        ctx.roundRect(24, 34, w - 48, h - 68, 22);
        ctx.fill();
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 8;
        ctx.stroke();
        ctx.fillStyle = '#D4A24C';
        ctx.fillRect(48, 58, 18, h - 116);
        ctx.fillStyle = '#EEF5FB';
        ctx.font = 'bold 58px sans-serif';
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillText('METRO CARGO', 86, h * 0.42, w - 124);
        ctx.fillStyle = '#A8DADC';
        ctx.font = 'bold 30px monospace';
        ctx.fillText('E-DRIVE // UNIT 04', 88, h * 0.68, w - 128);
    }, { width: 512, height: 256, roughness: 0.42, metalness: 0.05 });

    const matHud = makeCanvasDecal('mat_ebike_hud', (ctx, w, h) => {
        ctx.fillStyle = '#111822';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = hudHex;
        ctx.lineWidth = 10;
        ctx.strokeRect(14, 14, w - 28, h - 28);
        ctx.fillStyle = hudHex;
        ctx.font = 'bold 88px monospace';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('24', w * 0.5, h * 0.42, w - 48);
        ctx.fillStyle = '#EEF5FB';
        ctx.font = 'bold 28px sans-serif';
        ctx.fillText('KM/H  ECO+', w * 0.5, h * 0.72, w - 48);
        ctx.fillStyle = '#4ADE80';
        for (let i = 0; i < 4; i++) ctx.fillRect(58 + i * 38, h - 42, 28, 16);
    }, {
        width: 256, height: 256, roughness: 0.14, metalness: 0.05, transparent: false,
        emissive: hudHex, emissiveIntensity: nightMode ? 1.15 : 0.35,
        dayEmissive: hudHex, dayEmissiveIntensity: 0.35, nightEmissive: hudHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.nordic_sage;
        const hx = rHex(applied.accentColor, p.light);
        const ux = rHex(applied.accentColor, p.hud);
        if (matByName.mat_bike_frame) matByName.mat_bike_frame.color.set(p.frame);
        if (matByName.mat_cargo_wood) matByName.mat_cargo_wood.color.set(p.wood);
        if (matByName.mat_bike_leather) matByName.mat_bike_leather.color.set(p.leather);
        if (matByName.mat_bike_canvas) matByName.mat_bike_canvas.color.set(p.bag);
        if (matByName.mat_bike_rim) matByName.mat_bike_rim.color.set(p.rim);
        if (matByName.mat_bike_caliper) matByName.mat_bike_caliper.color.set(p.caliper);
        if (matByName.mat_bike_headlight) {
            matByName.mat_bike_headlight.color.set(hx);
            setDayEmissive(matByName.mat_bike_headlight, hx, 0.28);
            setNightEmissive(matByName.mat_bike_headlight, hx, 1.6);
        }
        if (matByName.mat_ebike_hud) {
            setDayEmissive(matByName.mat_ebike_hud, ux, 0.35);
            setNightEmissive(matByName.mat_ebike_hud, ux, 1.15);
        }
    });

    // ---- 1. Single-Root Kinematic Hierarchy ----
    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, 0, 0], {
        role: 'vehicle_chassis', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-4, 4], z: [-18, 18] }
    }));

    // ---- 2. Hydroformed Aluminum Frame, Motor & Battery ----
    const spineGeo = makeTaperedTube([
        [0, L.bbY, L.bbZ],
        [0, L.frameBotY, L.boxRearZ - 0.04 * S],
        [0, L.frameBotY, L.boxFrontZ + 0.04 * S],
        [0, L.forkCrownY + 0.05 * S, L.frontAxleZ - 0.02 * S]
    ], [0.036 * S, 0.038 * S, 0.036 * S, 0.030 * S], 18, 10);
    chassisPivot.add(markNamedPart(makeMesh('frame_main_spine', spineGeo, matFrame)));
    spineGeo.dispose();

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const railX = sgn * (L.boxW * 0.42);
        makeStrutBetween(`cargo_cradle_rail_${tag}`, [railX, L.boxBotY - 0.015 * S, L.boxRearZ + 0.02 * S], [railX, L.boxBotY - 0.015 * S, L.boxFrontZ - 0.02 * S], 0.018 * S, matFrame, { embed: 0.02 * S, parent: chassisPivot });
        makeStrutBetween(`cargo_cross_rear_${tag}`, [0, L.frameBotY + 0.02 * S, L.boxRearZ + 0.04 * S], [railX, L.boxBotY - 0.015 * S, L.boxRearZ + 0.04 * S], 0.016 * S, matFrame, { embed: 0.02 * S, parent: chassisPivot });
        makeStrutBetween(`cargo_cross_front_${tag}`, [0, L.frameBotY + 0.02 * S, L.boxFrontZ - 0.04 * S], [railX, L.boxBotY - 0.015 * S, L.boxFrontZ - 0.04 * S], 0.016 * S, matFrame, { embed: 0.02 * S, parent: chassisPivot });

        const stayX = sgn * (L.tireWRear * 0.72 + 0.026 * S);
        makeStrutBetween(`rear_chainstay_${tag}`, [sgn * 0.045 * S, L.bbY, L.bbZ], [stayX, L.rRearWheel, L.rearAxleZ], 0.015 * S, matFrame, { embed: 0.025 * S, parent: chassisPivot });
        makeStrutBetween(`rear_seatstay_${tag}`, [sgn * 0.03 * S, L.seatTubeTopY - 0.04 * S, L.seatTubeTopZ], [stayX, L.rRearWheel, L.rearAxleZ], 0.013 * S, matFrame, { embed: 0.025 * S, parent: chassisPivot });
    }

    makeStrutBetween('frame_steerer_column', [0, L.frameBotY, L.steerTubeZ], [0, L.steerTopY, L.steerTubeZ - 0.04 * S], 0.026 * S, matFrame, { embed: 0.025 * S, parent: chassisPivot });
    makeStrutBetween('frame_downtube', [0, L.steerTopY - 0.14 * S, L.steerTubeZ - 0.03 * S], [0, L.bbY + 0.02 * S, L.bbZ], 0.028 * S, matFrame, { embed: 0.03 * S, parent: chassisPivot });
    makeStrutBetween('frame_stepthrough_brace', [0, L.steerTopY - 0.34 * S, L.steerTubeZ - 0.01 * S], [0, L.seatTubeTopY - 0.22 * S, L.seatTubeTopZ + 0.04 * S], 0.020 * S, matFrame, { embed: 0.025 * S, parent: chassisPivot });
    makeStrutBetween('frame_seat_tube', [0, L.bbY, L.bbZ], [0, L.seatTubeTopY, L.seatTubeTopZ], 0.024 * S, matFrame, { embed: 0.025 * S, parent: chassisPivot });
    makeStrutBetween('frame_front_headtube', [0, L.forkCrownY, L.frontAxleZ], [0, L.forkCrownY + 0.14 * S, L.frontAxleZ - 0.025 * S], 0.025 * S, matFrame, { embed: 0.02 * S, parent: chassisPivot });
    makeStrutBetween('steering_linkage_rod', [0.055 * S, L.frameBotY - 0.015 * S, L.steerTubeZ], [0.055 * S, L.forkCrownY + 0.02 * S, L.frontAxleZ - 0.02 * S], 0.009 * S, matSteel, { embed: 0.02 * S, parent: chassisPivot });

    const motorShell = makeMesh('mid_drive_motor', bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.15 * S, 0.18 * S, 0.028 * S, 2, 2.4)), matTrim);
    motorShell.position.set(0, L.bbY + 0.01 * S, L.bbZ + 0.01 * S);
    const batteryPack = makeMesh('ebike_battery_pack', bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.32 * S, 0.12 * S, 0.02 * S, 2, 2.5)), matTrim);
    batteryPack.position.set(0, L.bbY + 0.24 * S, L.bbZ + 0.12 * S);
    batteryPack.rotation.x = 0.44;
    const batteryLed = makeMesh('battery_status_led', makeRoundedBox(0.022 * S, 0.06 * S, 0.014 * S, 0.004 * S, 1, 2.6), matHeadlight, false);
    batteryLed.position.set(0, L.bbY + 0.30 * S, L.bbZ + 0.068 * S);
    batteryLed.rotation.x = 0.44;
    chassisPivot.add(motorShell, batteryPack, batteryLed);

    // ---- 3. Hollow Birch Plywood Cargo Box & Interior Goods ----
    const innerW = L.boxW - L.wallT * 2 - 0.008 * S;
    const innerL = L.boxLen - L.wallT * 2 - 0.008 * S;

    const cargoFloor = makeMesh('cargo_box_floor', bakeConvexEdgeHighlight(makeRoundedBox(innerW, 0.032 * S, innerL, 0.006 * S, 2, 2.4)), matWood);
    cargoFloor.position.set(0, L.boxBotY + 0.016 * S, L.boxCenterZ);
    const wallL = markNamedPart(makeMesh('cargo_wall_l', bakeConvexEdgeHighlight(makeRoundedBox(L.wallT, L.boxH, L.boxLen, 0.008 * S, 2, 2.4)), matWood));
    wallL.position.set(L.boxW * 0.5 - L.wallT * 0.5, L.boxBotY + L.boxH * 0.5, L.boxCenterZ);
    const wallR = markNamedPart(makeMesh('cargo_wall_r', bakeConvexEdgeHighlight(makeRoundedBox(L.wallT, L.boxH, L.boxLen, 0.008 * S, 2, 2.4)), matWood));
    wallR.position.set(-(L.boxW * 0.5 - L.wallT * 0.5), L.boxBotY + L.boxH * 0.5, L.boxCenterZ);
    const wallF = makeMesh('cargo_wall_front', bakeConvexEdgeHighlight(makeRoundedBox(innerW, L.boxH * 0.92, L.wallT, 0.008 * S, 2, 2.4)), matWood);
    wallF.position.set(0, L.boxBotY + L.boxH * 0.46, L.boxFrontZ - L.wallT * 0.5);
    const wallB = makeMesh('cargo_wall_rear', bakeConvexEdgeHighlight(makeRoundedBox(innerW, L.boxH, L.wallT, 0.008 * S, 2, 2.4)), matWood);
    wallB.position.set(0, L.boxBotY + L.boxH * 0.5, L.boxRearZ + L.wallT * 0.5);
    chassisPivot.add(cargoFloor, wallL, wallR, wallF, wallB);

    mountSurfaceDecal('cargo_livery_l', wallL, matLivery, [L.boxLen * 0.72, L.boxH * 0.52], { face: '+x', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: chassisPivot });
    mountSurfaceDecal('cargo_livery_r', wallR, matLivery, [L.boxLen * 0.72, L.boxH * 0.52], { face: '-x', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: chassisPivot });

    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const corner = makeMesh(`cargo_corner_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, makeRoundedBox(0.042 * S, L.boxH + 0.012 * S, 0.042 * S, 0.008 * S, 2, 2.4), matTrim);
            corner.position.set(sx * (L.boxW * 0.5 - 0.006 * S), L.boxBotY + L.boxH * 0.5, sz > 0 ? L.boxFrontZ - 0.006 * S : L.boxRearZ + 0.006 * S);
            chassisPivot.add(corner);
        }
        const marker = makeMesh(`cargo_side_marker_${sx > 0 ? 'l' : 'r'}`, makeRoundedBox(0.014 * S, 0.024 * S, 0.14 * S, 0.005 * S, 1, 2.6), matMarker, false);
        marker.position.set(sx * (L.boxW * 0.5 + 0.006 * S), L.boxBotY + 0.075 * S, L.boxFrontZ - 0.14 * S);
        chassisPivot.add(marker);
    }

    const railY = L.boxTopY + 0.022 * S;
    makeStrutBetween('cargo_rim_l', [L.boxW * 0.5, railY, L.boxRearZ], [L.boxW * 0.5, railY, L.boxFrontZ], 0.012 * S, matTrim, { embed: 0.015 * S, parent: chassisPivot });
    makeStrutBetween('cargo_rim_r', [-L.boxW * 0.5, railY, L.boxRearZ], [-L.boxW * 0.5, railY, L.boxFrontZ], 0.012 * S, matTrim, { embed: 0.015 * S, parent: chassisPivot });
    makeStrutBetween('cargo_rim_front', [-L.boxW * 0.5, railY, L.boxFrontZ], [L.boxW * 0.5, railY, L.boxFrontZ], 0.012 * S, matTrim, { embed: 0.015 * S, parent: chassisPivot });

    // Interior cargo bench + strapped delivery parcels
    const bench = makeMesh('cargo_inner_bench', makeRoundedBox(innerW - 0.02 * S, 0.026 * S, 0.20 * S, 0.006 * S, 2, 2.4), matLeather);
    bench.position.set(0, L.boxBotY + 0.19 * S, L.boxRearZ + 0.13 * S);
    const parcelMain = makeMesh('cargo_parcel_main', bakeConvexEdgeHighlight(makeRoundedBox(0.28 * S, 0.24 * S, 0.30 * S, 0.014 * S, 2, 2.4)), matParcel);
    parcelMain.position.set(-0.09 * S, L.boxBotY + 0.15 * S, L.boxCenterZ + 0.12 * S);
    parcelMain.rotation.y = 0.08;
    const thermalTote = makeMesh('cargo_thermal_tote', bakeConvexEdgeHighlight(makeRoundedBox(0.22 * S, 0.28 * S, 0.26 * S, 0.022 * S, 2, 2.5)), matCanvas);
    thermalTote.position.set(0.14 * S, L.boxBotY + 0.17 * S, L.boxCenterZ + 0.08 * S);
    thermalTote.rotation.y = -0.06;
    const strap = makeMesh('cargo_tie_strap', makeRoundedBox(innerW - 0.01 * S, 0.014 * S, 0.036 * S, 0.004 * S, 1, 2.4), matLeather);
    strap.position.set(0, L.boxBotY + 0.285 * S, L.boxCenterZ + 0.10 * S);
    chassisPivot.add(bench, parcelMain, thermalTote, strap);

    // ---- 4. Articulated Cargo Lid / Weather Rain Canopy ----
    const cargoLidPivot = markNamedPart(mountPivotAtLocal('cargo_lid_pivot', chassisPivot, [0, L.boxTopY + 0.016 * S, L.boxRearZ + 0.015 * S], {
        role: 'cargo_lid', axes: ['x'], limitsDeg: { x: [-75, 0] }, defaultOpenRatio: openAmount
    }));
    const lidHost = makeOffsetGroup(cargoLidPivot, 'cargo_lid_offset', { rot: [-openAmount * 0.88, 0, 0] });

    if (L.hasRainCanopy) {
        const canopyH = L.canopyPeakY - L.boxTopY;
        const archPtsRear = [
            [-L.boxW * 0.48, 0, 0.02 * S],
            [-L.boxW * 0.42, canopyH * 0.86, 0.04 * S],
            [0, canopyH, 0.05 * S],
            [L.boxW * 0.42, canopyH * 0.86, 0.04 * S],
            [L.boxW * 0.48, 0, 0.02 * S]
        ];
        const archPtsFront = [
            [-L.boxW * 0.48, 0, L.boxLen - 0.04 * S],
            [-L.boxW * 0.38, canopyH * 0.64, L.boxLen - 0.10 * S],
            [0, canopyH * 0.78, L.boxLen - 0.12 * S],
            [L.boxW * 0.38, canopyH * 0.64, L.boxLen - 0.10 * S],
            [L.boxW * 0.48, 0, L.boxLen - 0.04 * S]
        ];
        const archRearGeo = makeTaperedTube(archPtsRear, 0.011 * S, 16, 8);
        const archFrontGeo = makeTaperedTube(archPtsFront, 0.011 * S, 16, 8);
        lidHost.add(makeMesh('canopy_bow_rear', archRearGeo, matTrim), makeMesh('canopy_bow_front', archFrontGeo, matTrim));
        archRearGeo.dispose();
        archFrontGeo.dispose();

        makeStrutBetween('canopy_spine_bar', [0, canopyH, 0.05 * S], [0, canopyH * 0.78, L.boxLen - 0.12 * S], 0.010 * S, matTrim, { embed: 0.015 * S, parent: lidHost });
        const canopyRoof = makeMesh('canopy_canvas_roof', bakeConvexEdgeHighlight(makeRoundedBox(L.boxW * 0.86, 0.024 * S, L.boxLen * 0.84, 0.01 * S, 2, 2.4)), matCanvas);
        canopyRoof.position.set(0, canopyH * 0.90, L.boxLen * 0.44);
        canopyRoof.rotation.x = 0.12;
        const canopyFrontScreen = makeMesh('canopy_front_windshield', makeRoundedBox(L.boxW * 0.82, canopyH * 0.76, 0.016 * S, 0.008 * S, 2, 2.4), matCanopyGlass, false);
        canopyFrontScreen.position.set(0, canopyH * 0.39, L.boxLen - 0.08 * S);
        canopyFrontScreen.rotation.x = -0.22;
        lidHost.add(canopyRoof, canopyFrontScreen);

        for (const sgn of [-1, 1]) {
            const sideWin = makeMesh(`canopy_side_window_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.014 * S, canopyH * 0.72, L.boxLen * 0.78, 0.006 * S, 2, 2.4), matCanopyGlass, false);
            sideWin.position.set(sgn * (L.boxW * 0.45), canopyH * 0.42, L.boxLen * 0.46);
            sideWin.rotation.z = sgn * 0.14;
            lidHost.add(sideWin);
        }
    } else {
        const lidPanel = makeMesh('cargo_tonneau_lid', bakeConvexEdgeHighlight(makeRoundedBox(L.boxW * 0.96, 0.026 * S, L.boxLen * 0.94, 0.008 * S, 2, 2.4)), matWood);
        lidPanel.position.set(0, 0.018 * S, L.boxLen * 0.48);
        lidHost.add(lidPanel);
        for (const sgn of [-1, 1]) {
            const latch = makeMesh(`lid_leather_strap_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.036 * S, 0.016 * S, L.boxLen * 0.86, 0.004 * S, 1, 2.4), matLeather);
            latch.position.set(sgn * 0.17 * S, 0.034 * S, L.boxLen * 0.48);
            const buckle = makeMesh(`lid_brass_buckle_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.044 * S, 0.020 * S, 0.040 * S, 0.005 * S, 1, 2.4), matBrass);
            buckle.position.set(sgn * 0.17 * S, 0.036 * S, L.boxLen * 0.88);
            lidHost.add(latch, buckle);
        }
    }

    // ---- 5. Front Steering Fork, Wheel, Fender & LED Headlight ----
    const steerFrontPivot = markNamedPart(mountPivotAtLocal('steer_front_pivot', chassisPivot, [0, L.rFrontWheel, L.frontAxleZ], {
        role: 'wheel_steer', axes: ['y'], limitsDeg: { y: [-40, 40] }
    }));
    const wheelFPivot = markNamedPart(mountPivotAtLocal('wheel_f_pivot', steerFrontPivot, [0, 0, 0], {
        role: 'wheel_roll', axes: ['x'], limitsDeg: { x: [-360, 360] }
    }));
    buildVehicleWheel('wheel_front', wheelFPivot, {
        scale: S, wheelR: L.rFrontWheel, tireW: L.tireWFront, side: 'l', spokeCount: 5
    }, { tire: matTire, rim: matRim, rotor: matRotor, caliper: matCaliper });

    const forkCrown = makeMesh('front_fork_crown', makeRoundedBox(0.14 * S, 0.042 * S, 0.056 * S, 0.01 * S, 2, 2.4), matFrame);
    forkCrown.position.set(0, L.forkCrownY - L.rFrontWheel, 0);
    steerFrontPivot.add(forkCrown);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        makeStrutBetween(`front_fork_blade_${tag}`, [sgn * 0.058 * S, L.forkCrownY - L.rFrontWheel, 0], [sgn * 0.055 * S, 0, 0], 0.014 * S, matFrame, { embed: 0.02 * S, parent: steerFrontPivot });
        makeStrutBetween(`front_fender_stay_${tag}`, [sgn * 0.055 * S, 0, 0], [sgn * 0.044 * S, L.rFrontWheel * 0.56, -L.rFrontWheel * 0.86], 0.005 * S, matSteel, { embed: 0.012 * S, parent: steerFrontPivot });
    }
    const frontFenderGeo = new THREE.TorusGeometry(L.rFrontWheel + 0.032 * S, 0.022 * S, 8, 18, Math.PI * 0.88);
    frontFenderGeo.rotateY(Math.PI * 0.5);
    frontFenderGeo.rotateX(-0.18);
    const frontFender = makeMesh('front_fender', frontFenderGeo, matTrim);
    steerFrontPivot.add(frontFender);
    frontFenderGeo.dispose();

    const hlGeo = makeLatheProfile([
        [0, 0], [0.032 * S, 0.005 * S], [0.040 * S, 0.035 * S], [0.042 * S, 0.075 * S], [0.038 * S, 0.082 * S], [0, 0.082 * S]
    ], 12);
    hlGeo.rotateX(Math.PI * 0.5);
    const hlBody = makeMesh('front_headlight_housing', hlGeo, matTrim);
    hlBody.position.set(0, L.forkCrownY - L.rFrontWheel + 0.058 * S, 0.048 * S);
    hlGeo.dispose();
    const hlLens = makeMesh('front_headlight_lens', makeRoundedBox(0.068 * S, 0.068 * S, 0.018 * S, 0.024 * S, 2, 2.4), matHeadlight, false);
    hlLens.position.set(0, L.forkCrownY - L.rFrontWheel + 0.058 * S, 0.092 * S);
    makeStrutBetween('headlight_bracket', [0, L.forkCrownY - L.rFrontWheel + 0.01 * S, 0.01 * S], [0, L.forkCrownY - L.rFrontWheel + 0.05 * S, 0.055 * S], 0.008 * S, matSteel, { embed: 0.012 * S, parent: steerFrontPivot });
    steerFrontPivot.add(hlBody, hlLens);

    // ---- 6. Handlebar Cockpit, Asymmetric Bell & 512px LCD HUD ----
    const handlebarPivot = markNamedPart(mountPivotAtLocal('handlebar_pivot', chassisPivot, [0, L.steerTopY, L.steerTubeZ - 0.04 * S], {
        role: 'wheel_steer', axes: ['y'], limitsDeg: { y: [-40, 40] }
    }));
    makeStrutBetween('handlebar_stem', [0, -0.02 * S, 0], [0, L.stemTopY - L.steerTopY, -0.03 * S], 0.018 * S, matSteel, { embed: 0.018 * S, parent: handlebarPivot });
    const barY = L.stemTopY - L.steerTopY;
    const barGeo = makeTaperedTube([
        [-0.31 * S, barY - 0.01 * S, -0.14 * S],
        [-0.18 * S, barY + 0.02 * S, -0.05 * S],
        [0, barY + 0.01 * S, -0.03 * S],
        [0.18 * S, barY + 0.02 * S, -0.05 * S],
        [0.31 * S, barY - 0.01 * S, -0.14 * S]
    ], 0.013 * S, 18, 8);
    handlebarPivot.add(makeMesh('handlebar_tube', barGeo, matSteel));
    barGeo.dispose();

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const grip = makeMesh(`handlebar_grip_${tag}`, makeRoundedBox(0.036 * S, 0.036 * S, 0.13 * S, 0.014 * S, 2, 2.4), matLeather);
        grip.position.set(sgn * 0.285 * S, barY - 0.006 * S, -0.125 * S);
        grip.rotation.y = sgn * -0.58;
        const lever = makeMesh(`brake_lever_${tag}`, makeRoundedBox(0.095 * S, 0.014 * S, 0.022 * S, 0.005 * S, 1, 2.4), matTrim);
        lever.position.set(sgn * 0.22 * S, barY - 0.016 * S, -0.048 * S);
        lever.rotation.y = sgn * -0.45;
        handlebarPivot.add(grip, lever);
    }

    // Hero Asymmetry: Left brass bell + Right gear shifter
    const bellGeo = makeLatheProfile([[0, 0], [0.026 * S, 0.004 * S], [0.028 * S, 0.016 * S], [0.018 * S, 0.028 * S], [0, 0.032 * S]], 12);
    const brassBell = makeMesh('cockpit_brass_bell_l', bellGeo, matBrass);
    brassBell.position.set(0.16 * S, barY + 0.028 * S, -0.05 * S);
    bellGeo.dispose();
    const shifter = makeMesh('cockpit_shifter_r', makeRoundedBox(0.048 * S, 0.042 * S, 0.044 * S, 0.01 * S, 2, 2.4), matTrim);
    shifter.position.set(-0.18 * S, barY + 0.015 * S, -0.055 * S);

    const hudHousing = makeMesh('cockpit_hud_housing', makeRoundedBox(0.088 * S, 0.022 * S, 0.072 * S, 0.008 * S, 2, 2.4), matTrim);
    hudHousing.position.set(0, barY + 0.032 * S, -0.022 * S);
    hudHousing.rotation.x = -0.35;
    handlebarPivot.add(brassBell, shifter, hudHousing);
    mountSurfaceDecal('cockpit_hud_screen', hudHousing, matHud, [0.072 * S, 0.058 * S], { face: '+y', surfaceOffset: 0.003, parent: handlebarPivot });

    // ---- 7. Saddle, Crankset & Pedals ----
    makeStrutBetween('seatpost_tube', [0, L.seatTubeTopY - 0.02 * S, L.seatTubeTopZ], [0, L.saddleY - 0.04 * S, L.saddleZ + 0.01 * S], 0.015 * S, matSteel, { embed: 0.02 * S, parent: chassisPivot });
    const seatClamp = makeMesh('seatpost_clamp', makeRoundedBox(0.056 * S, 0.034 * S, 0.056 * S, 0.01 * S, 2, 2.4), matTrim);
    seatClamp.position.set(0, L.seatTubeTopY, L.seatTubeTopZ);
    const saddleShell = makeMesh('rider_saddle', bakeConvexEdgeHighlight(makeRoundedBox(0.19 * S, 0.058 * S, 0.27 * S, 0.026 * S, 2, 2.4)), matLeather);
    saddleShell.position.set(0, L.saddleY, L.saddleZ);
    chassisPivot.add(seatClamp, saddleShell);
    for (const sgn of [-1, 1]) {
        makeStrutBetween(`saddle_spring_${sgn > 0 ? 'l' : 'r'}`, [sgn * 0.05 * S, L.saddleY - 0.06 * S, L.saddleZ - 0.08 * S], [sgn * 0.05 * S, L.saddleY - 0.01 * S, L.saddleZ - 0.08 * S], 0.014 * S, matSteel, { embed: 0.01 * S, parent: chassisPivot });
    }

    const crankPivot = markNamedPart(mountPivotAtLocal('crank_pivot', chassisPivot, [0, L.bbY, L.bbZ], {
        role: 'crank_spin', axes: ['x'], limitsDeg: { x: [-360, 360] }
    }));
    const chainringGeo = makeLatheProfile([[0, -0.008 * S], [0.095 * S, -0.008 * S], [0.095 * S, 0.008 * S], [0, 0.008 * S]], 16);
    chainringGeo.rotateZ(Math.PI * 0.5);
    const chainring = makeMesh('drive_chainring_r', chainringGeo, matSteel);
    chainring.position.set(-0.082 * S, 0, 0);
    chainringGeo.dispose();
    crankPivot.add(chainring);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const armY = sgn > 0 ? 0.155 * S : -0.155 * S;
        makeStrutBetween(`crank_arm_${tag}`, [sgn * 0.09 * S, 0, 0], [sgn * 0.09 * S, armY, 0], 0.012 * S, matSteel, { embed: 0.012 * S, parent: crankPivot });
        const pedal = makeMesh(`bike_pedal_${tag}`, makeRoundedBox(0.098 * S, 0.022 * S, 0.084 * S, 0.006 * S, 2, 2.4), matTrim);
        pedal.position.set(sgn * 0.145 * S, armY, 0);
        crankPivot.add(pedal);
    }

    // Right-side asymmetric chainguard covering drive chain
    const chainGuard = makeMesh('drive_chainguard_r', bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.12 * S, 0.56 * S, 0.012 * S, 2, 2.4)), matTrim);
    chainGuard.position.set(-0.084 * S, (L.bbY + L.rRearWheel) * 0.5, (L.bbZ + L.rearAxleZ) * 0.5);
    chassisPivot.add(chainGuard);

    // ---- 8. Rear Drive Wheel, Fender, Pannier Rack & Courier Bag ----
    const wheelRPivot = markNamedPart(mountPivotAtLocal('wheel_r_pivot', chassisPivot, [0, L.rRearWheel, L.rearAxleZ], {
        role: 'wheel_roll', axes: ['x'], limitsDeg: { x: [-360, 360] }
    }));
    buildVehicleWheel('wheel_rear', wheelRPivot, {
        scale: S, wheelR: L.rRearWheel, tireW: L.tireWRear, side: 'r', spokeCount: 5
    }, { tire: matTire, rim: matRim, rotor: matRotor, caliper: matCaliper });

    const rearFenderGeo = new THREE.TorusGeometry(L.rRearWheel + 0.032 * S, 0.024 * S, 8, 20, Math.PI * 1.05);
    rearFenderGeo.rotateY(Math.PI * 0.5);
    rearFenderGeo.rotateX(0.18);
    const rearFender = makeMesh('rear_fender', rearFenderGeo, matTrim);
    rearFender.position.set(0, L.rRearWheel, L.rearAxleZ);
    chassisPivot.add(rearFender);
    rearFenderGeo.dispose();

    const rackDeck = makeMesh('rear_rack_deck', bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.022 * S, 0.44 * S, 0.008 * S, 2, 2.4)), matTrim);
    rackDeck.position.set(0, L.rackY, L.rearAxleZ - 0.02 * S);
    chassisPivot.add(rackDeck);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        makeStrutBetween(`rack_leg_rear_${tag}`, [sgn * 0.08 * S, L.rackY, L.rearAxleZ - 0.16 * S], [sgn * 0.068 * S, L.rRearWheel, L.rearAxleZ], 0.009 * S, matTrim, { embed: 0.015 * S, parent: chassisPivot });
        makeStrutBetween(`rack_leg_front_${tag}`, [sgn * 0.08 * S, L.rackY, L.rearAxleZ + 0.16 * S], [sgn * 0.032 * S, L.seatTubeTopY - 0.06 * S, L.seatTubeTopZ], 0.009 * S, matTrim, { embed: 0.015 * S, parent: chassisPivot });
    }

    // Hero Asymmetry: Left-side courier pannier bag on rear rack
    const pannier = makeMesh('courier_pannier_bag_l', bakeConvexEdgeHighlight(makeRoundedBox(0.13 * S, 0.28 * S, 0.32 * S, 0.024 * S, 2, 2.5)), matCanvas);
    pannier.position.set(0.155 * S, L.rackY - 0.15 * S, L.rearAxleZ - 0.02 * S);
    const pannierFlap = makeMesh('courier_pannier_flap_l', makeRoundedBox(0.142 * S, 0.08 * S, 0.33 * S, 0.018 * S, 2, 2.4), matLeather);
    pannierFlap.position.set(0.155 * S, L.rackY - 0.035 * S, L.rearAxleZ - 0.02 * S);
    const pannierBuckle = makeMesh('courier_pannier_buckle_l', makeRoundedBox(0.024 * S, 0.044 * S, 0.044 * S, 0.006 * S, 1, 2.4), matBrass);
    pannierBuckle.position.set(0.228 * S, L.rackY - 0.085 * S, L.rearAxleZ - 0.02 * S);
    chassisPivot.add(pannier, pannierFlap, pannierBuckle);

    // Rear Taillight
    const tlBezel = makeMesh('rear_taillight_bezel', makeRecessedPanel(0.11 * S, 0.048 * S, 0.036 * S, 0.012 * S, 0.016 * S, 0.005 * S), matTrim);
    tlBezel.rotation.y = Math.PI;
    tlBezel.position.set(0, L.rackY - 0.004 * S, L.rearAxleZ - 0.24 * S);
    const tlLens = makeMesh('rear_taillight_lens', makeRoundedBox(0.082 * S, 0.026 * S, 0.016 * S, 0.006 * S, 1, 2.6), matTaillight, false);
    tlLens.position.set(0, L.rackY - 0.004 * S, L.rearAxleZ - 0.256 * S);
    chassisPivot.add(tlBezel, tlLens);

    // ---- 9. Heavy-Duty Dual-Leg Bakfiets Center Kickstand ----
    const kickstandPivot = markNamedPart(mountPivotAtLocal('kickstand_pivot', chassisPivot, [0, L.frameBotY - 0.01 * S, L.boxRearZ + 0.06 * S], {
        role: 'kickstand', axes: ['x'], limitsDeg: { x: [0, 75] }
    }));
    const ksHinge = makeMesh('kickstand_crossbar', makeRoundedBox(0.32 * S, 0.024 * S, 0.028 * S, 0.006 * S, 2, 2.4), matTrim);
    kickstandPivot.add(ksHinge);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        makeStrutBetween(`kickstand_leg_${tag}`, [sgn * 0.14 * S, 0, 0], [sgn * 0.22 * S, -(L.frameBotY - 0.024 * S), 0.04 * S], 0.011 * S, matTrim, { embed: 0.012 * S, parent: kickstandPivot });
        const foot = makeMesh(`kickstand_foot_${tag}`, makeRoundedBox(0.042 * S, 0.022 * S, 0.056 * S, 0.006 * S, 1, 2.4), matTrim);
        foot.position.set(sgn * 0.22 * S, -(L.frameBotY - 0.020 * S), 0.04 * S);
        kickstandPivot.add(foot);
    }

    // ---- 10. Sockets & Analytical Colliders ----
    addSocket('driver_seat', chassisPivot, [0, L.saddleY + 0.03 * S, L.saddleZ], [0, 0, 0], { accepts: ['character_driver'] });
    addSocket('cargo_slot_1', chassisPivot, [-0.09 * S, L.boxBotY + 0.04 * S, L.boxCenterZ + 0.10 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('cargo_slot_2', chassisPivot, [0.14 * S, L.boxBotY + 0.04 * S, L.boxCenterZ + 0.08 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('rear_rack_slot', chassisPivot, [0, L.rackY + 0.02 * S, L.rearAxleZ - 0.02 * S], [0, 0, 0], { accepts: ['prop_small', 'backpack'] });

    addAutoCollider(chassisPivot, { name: 'col_urban_cargo_bike', type: 'box', parentNode: chassisPivot, layer: 'vehicle' });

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
            wheelRadius: Number(L.rRearWheel.toFixed(4)),
            wheelbase: Number((L.frontAxleZ - L.rearAxleZ).toFixed(4))
        }
    });
}