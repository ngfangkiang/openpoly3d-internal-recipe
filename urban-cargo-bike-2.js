// Asset: urban_cargo_bike | Pack: vehicle_pack | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16A_wheeled_aircraft | Rig: wheeled_vehicle | Style: stylized_hero
// Long-John electric urban cargo bicycle with wooden bakfiets bay, articulated fork, crank, lid & optional rain canopy.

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
    sceneTags: ['vehicle', 'bicycle', 'cargo_bike', 'urban', 'electric', 'stylized_hero'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'copenhagen_sage', options: ['copenhagen_sage', 'courier_amber', 'midnight_express'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        cargoLength: { type: 'number', group: 'proportion', default: 0.84, min: 0.68, max: 1.02, step: 0.085 },
        hasRainCanopy: { type: 'boolean', group: 'structure', default: false },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Copenhagen Sage', values: { colorway: 'copenhagen_sage', accentColor: '', cargoLength: 0.84, hasRainCanopy: false, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact City Courier', values: { colorway: 'courier_amber', accentColor: '', cargoLength: 0.68, hasRainCanopy: false, openAmount: 0.0, nightMode: false, scale: 0.9 } },
        grand_max: { label: 'All-Weather XL Open', values: { colorway: 'copenhagen_sage', accentColor: '', cargoLength: 1.02, hasRainCanopy: true, openAmount: 0.7, nightMode: false, scale: 1.1 } },
        night_or_state: { label: 'Midnight Rain Express', values: { colorway: 'midnight_express', accentColor: '#00E5FF', cargoLength: 0.84, hasRainCanopy: true, openAmount: 0.0, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Amber Open-Hatch', values: { colorway: 'courier_amber', accentColor: '#FF9E2C', cargoLength: 0.94, hasRainCanopy: false, openAmount: 0.5, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['delivery_courier_rider', 'urban_bike_rack_station', 'electric_delivery_scooter', 'street_coffee_kiosk'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, makeStrutBetween,
        makeRoundedBox, makeLatheProfile, makeTaperedTube, makeCurvedPatch,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['copenhagen_sage', 'courier_amber', 'midnight_express'], 'copenhagen_sage');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const cargoLength = clamp(options.cargoLength, 0.68, 1.02, 0.84);
    const hasRainCanopy = options.hasRainCanopy !== undefined ? Boolean(options.hasRainCanopy) : false;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, cargoLength, hasRainCanopy, openAmount, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        copenhagen_sage: { frame: '#3B7A57', wood: '#B07D4F', pannier: '#C94A38', caliper: '#E63946', light: '#FFF1C9', badge: '#264E36' },
        courier_amber: { frame: '#E08E26', wood: '#9C6B3F', pannier: '#2F6FD6', caliper: '#D62828', light: '#FFE4A0', badge: '#1F3A5F' },
        midnight_express: { frame: '#2B3445', wood: '#7E5430', pannier: '#D4A24C', caliper: '#00E5FF', light: '#00E5FF', badge: '#141B24' }
    };
    const pal = PALETTES[colorway] || PALETTES.copenhagen_sage;
    const lightHex = resolveHex(accentColor, pal.light);

    const boxRearZVal = 0.10 * S;
    const boxLenVal = cargoLength * S;
    const boxFrontZVal = boxRearZVal + boxLenVal;
    const rFrontWheelVal = 0.255 * S;
    const headTubeBotZVal = boxFrontZVal + 0.11 * S;
    const frontAxleZVal = boxFrontZVal + rFrontWheelVal + 0.115 * S;

    const L = strictLayout({
        S,
        rRearWheel: 0.34 * S,
        rFrontWheel: rFrontWheelVal,
        rTireTube: 0.036 * S,
        rearAxleZ: -0.82 * S,
        frontAxleZ: frontAxleZVal,
        bbZ: -0.26 * S,
        bbY: 0.29 * S,
        seatClusterZ: -0.44 * S,
        seatClusterY: 0.78 * S,
        saddleZ: -0.48 * S,
        saddleY: 0.96 * S,
        steerColBotZ: 0.04 * S,
        steerColBotY: 0.30 * S,
        steerColTopZ: -0.06 * S,
        steerColTopY: 1.04 * S,
        boxRearZ: boxRearZVal,
        boxFrontZ: boxFrontZVal,
        boxLen: boxLenVal,
        boxMidZ: boxRearZVal + boxLenVal * 0.5,
        boxW: 0.62 * S,
        boxFloorY: 0.31 * S,
        boxH: 0.42 * S,
        boxTopY: 0.73 * S,
        boxWallThick: 0.026 * S,
        headTubeBotZ: headTubeBotZVal,
        headTubeBotY: 0.34 * S,
        headTubeTopZ: boxFrontZVal + 0.06 * S,
        headTubeTopY: 0.62 * S,
        hasRainCanopy,
        openAmount
    });

    const matFrame = makeMat('mat_bike_frame', 'primary_surface', {
        color: pal.frame, roughness: 0.26, metalness: 0.20, hdrClearcoat: 0.72, weathering: roleProfile.weatheringPreset
    });
    const matWood = makeMat('mat_bike_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.74, metalness: 0.02, microKind: 'wood', weathering: 'subtle'
    });
    const matTrim = makeMat('mat_bike_trim', 'secondary_trim', {
        color: '#232830', roughness: 0.80, metalness: 0.05, microKind: 'rubber'
    });
    const matLeather = makeMat('mat_bike_leather', 'cloth_accent', {
        color: '#5E3820', roughness: 0.70, metalness: 0.03, microKind: 'leather'
    });
    const matPannier = makeMat('mat_bike_pannier', 'cloth_accent', {
        color: pal.pannier, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matParcel = makeMat('mat_bike_parcel', 'wood_natural', {
        color: '#C79A6B', roughness: 0.86, metalness: 0.0, microKind: 'cork'
    });
    const matTire = makeMat('mat_bike_tire', 'secondary_trim', {
        color: '#1D2128', roughness: 0.88, metalness: 0.02, microKind: 'rubber', aoAxis: 'radial_x'
    });
    const matRim = makeMat('mat_bike_rim', 'metal_hardware', {
        color: '#C6D0DA', roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, aoAxis: 'radial_x'
    });
    const matRotor = makeMat('mat_bike_rotor', 'metal_hardware', {
        color: '#7A838E', roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86, aoAxis: 'radial_x'
    });
    const matMetal = makeMat('mat_bike_metal', 'metal_hardware', {
        color: '#434B56', roughness: 0.30, metalness: 0.54, hdrMetalness: 0.86
    });
    const matChrome = makeMat('mat_bike_chrome', 'metal_hardware', {
        color: '#D8E1EA', roughness: 0.18, metalness: 0.58, hdrMetalness: 0.92
    });
    const matBrass = makeMat('mat_bike_brass', 'metal_hardware', {
        color: '#D4A24C', roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matCaliper = makeMat('mat_bike_caliper', 'primary_surface', {
        color: pal.caliper, roughness: 0.28, metalness: 0.18, aoAxis: 'radial_x'
    });
    const matGlass = makeMat('mat_bike_canopy_glass', 'glass_clear', {
        color: '#BCE6FA', roughness: 0.10, metalness: 0.10, transparent: true, opacity: 0.40,
        side: THREE.FrontSide, depthWrite: false
    });
    const matLight = makeMat('mat_bike_light', 'emissive_core', {
        color: lightHex, roughness: 0.12, metalness: 0.05,
        emissive: lightHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: lightHex, dayEmissiveIntensity: 0.28,
        nightEmissive: lightHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matTailLight = makeMat('mat_bike_taillight', 'emissive_core', {
        color: '#FF2E43', roughness: 0.14, metalness: 0.05,
        emissive: '#FF2E43', emissiveIntensity: nightMode ? 1.45 : 0.22,
        dayEmissive: '#FF2E43', dayEmissiveIntensity: 0.22,
        nightEmissive: '#FF2E43', nightEmissiveIntensity: 1.45, nightUseAccent: false
    });

    const matSideDecal = makeCanvasDecal('mat_cargo_livery', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = pal.badge;
        ctx.beginPath();
        ctx.roundRect(18, 22, w - 36, h - 44, 24);
        ctx.fill();
        ctx.strokeStyle = '#FFF6E5';
        ctx.lineWidth = 7;
        ctx.stroke();

        ctx.fillStyle = '#D4A24C';
        ctx.beginPath();
        ctx.arc(102, h * 0.5, 48, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = pal.badge;
        ctx.beginPath();
        ctx.moveTo(106, h * 0.5 - 28);
        ctx.lineTo(84, h * 0.5 + 4);
        ctx.lineTo(102, h * 0.5 + 4);
        ctx.lineTo(96, h * 0.5 + 28);
        ctx.lineTo(120, h * 0.5 - 4);
        ctx.lineTo(102, h * 0.5 - 4);
        ctx.closePath();
        ctx.fill();

        ctx.fillStyle = '#FFF6E5';
        ctx.font = 'bold 52px sans-serif';
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillText('ECO CARGO', 172, h * 0.40, w - 210);
        ctx.fillStyle = '#D4A24C';
        ctx.font = 'bold 28px sans-serif';
        ctx.fillText('URBAN EXPRESS · 04', 174, h * 0.68, w - 210);
    }, { width: 512, height: 256, roughness: 0.52, metalness: 0.04, transparent: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.copenhagen_sage;
        const lx = rHex(applied.accentColor, p.light);
        if (matByName.mat_bike_frame) matByName.mat_bike_frame.color.set(p.frame);
        if (matByName.mat_bike_wood) matByName.mat_bike_wood.color.set(p.wood);
        if (matByName.mat_bike_pannier) matByName.mat_bike_pannier.color.set(p.pannier);
        if (matByName.mat_bike_caliper) matByName.mat_bike_caliper.color.set(p.caliper);
        if (matByName.mat_bike_light) {
            matByName.mat_bike_light.color.set(lx);
            setDayEmissive(matByName.mat_bike_light, lx, 0.28);
            setNightEmissive(matByName.mat_bike_light, lx, 1.55);
        }
    });

    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, 0, 0], {
        role: 'vehicle_chassis', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-5, 5], z: [-10, 10] }
    }));

    // 1. Primary Tubular Electric Cargo Frame
    const mainBoom = makeMesh('frame_main_boom', bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.072 * S, L.headTubeBotZ - L.bbZ + 0.06 * S, 0.014 * S, 2, 2.5)), matFrame);
    mainBoom.position.set(0, L.bbY - 0.01 * S, (L.headTubeBotZ + L.bbZ) * 0.5);
    chassisPivot.add(markNamedPart(mainBoom));

    const seatTube = makeMesh('frame_seat_tube', makeTaperedTube([[0, L.bbY, L.bbZ], [0, L.seatClusterY, L.seatClusterZ]], [0.026 * S, 0.023 * S], 10, 10), matFrame);
    const downTube = makeMesh('frame_down_tube', makeTaperedTube([[0, L.bbY + 0.01 * S, L.bbZ], [0, L.steerColBotY + 0.04 * S, L.steerColBotZ]], [0.032 * S, 0.028 * S], 8, 10), matFrame);
    const stepThruTube = makeMesh('frame_step_brace', makeTaperedTube([[0, L.seatClusterY - 0.22 * S, L.seatClusterZ + 0.05 * S], [0, L.steerColBotY + 0.28 * S, L.steerColBotZ - 0.02 * S]], [0.022 * S, 0.024 * S], 8, 10), matFrame);
    const steerColLower = makeMesh('frame_steer_column', makeTaperedTube([[0, L.steerColBotY - 0.02 * S, L.steerColBotZ], [0, L.steerColTopY - 0.06 * S, L.steerColTopZ]], [0.026 * S, 0.022 * S], 10, 10), matFrame);
    const headTube = makeMesh('frame_head_tube', makeTaperedTube([[0, L.headTubeBotY - 0.02 * S, L.headTubeBotZ], [0, L.headTubeTopY, L.headTubeTopZ]], [0.028 * S, 0.026 * S], 8, 10), matFrame);
    const headBrace = makeStrutBetween('frame_head_brace', [0, L.boxFloorY + 0.02 * S, L.boxFrontZ - 0.04 * S], [0, L.headTubeTopY - 0.04 * S, L.headTubeTopZ], 0.022 * S, matFrame, { embed: 0.02 * S, parent: chassisPivot });
    chassisPivot.add(seatTube, downTube, stepThruTube, steerColLower, headTube, headBrace);

    // Rear triangle stays, dropouts & hub bridge
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const dropX = sgn * 0.072 * S;
        makeStrutBetween(`frame_chainstay_${tag}`, [sgn * 0.035 * S, L.bbY, L.bbZ], [dropX, L.rRearWheel, L.rearAxleZ], [0.015 * S, 0.012 * S], matFrame, { embed: 0.016 * S, parent: chassisPivot });
        makeStrutBetween(`frame_seatstay_${tag}`, [sgn * 0.022 * S, L.seatClusterY - 0.03 * S, L.seatClusterZ], [dropX, L.rRearWheel, L.rearAxleZ], [0.013 * S, 0.011 * S], matFrame, { embed: 0.016 * S, parent: chassisPivot });
        makeStrutBetween(`box_subrail_${tag}`, [sgn * (L.boxW * 0.38), L.boxFloorY - 0.015 * S, L.boxRearZ + 0.04 * S], [sgn * (L.boxW * 0.38), L.boxFloorY - 0.015 * S, L.boxFrontZ - 0.04 * S], 0.016 * S, matMetal, { embed: 0.015 * S, parent: chassisPivot });
        makeStrutBetween(`box_cross_arm_r_${tag}`, [0, L.bbY + 0.01 * S, L.boxRearZ + 0.14 * S], [sgn * (L.boxW * 0.38), L.boxFloorY - 0.015 * S, L.boxRearZ + 0.14 * S], 0.016 * S, matMetal, { embed: 0.015 * S, parent: chassisPivot });
        makeStrutBetween(`box_cross_arm_f_${tag}`, [0, L.bbY + 0.01 * S, L.boxFrontZ - 0.14 * S], [sgn * (L.boxW * 0.38), L.boxFloorY - 0.015 * S, L.boxFrontZ - 0.14 * S], 0.016 * S, matMetal, { embed: 0.015 * S, parent: chassisPivot });
    }
    makeStrutBetween('rear_axle_shaft', [-0.076 * S, L.rRearWheel, L.rearAxleZ], [0.076 * S, L.rRearWheel, L.rearAxleZ], 0.014 * S, matMetal, { embed: 0.01 * S, parent: chassisPivot });

    // Under-box asymmetric steering linkage rod (+X left side)
    makeStrutBetween('steering_linkage_rod', [0.08 * S, L.steerColBotY - 0.02 * S, L.steerColBotZ], [0.06 * S, L.headTubeBotY - 0.01 * S, L.headTubeBotZ], 0.010 * S, matChrome, { embed: 0.015 * S, parent: chassisPivot });

    // Removable E-Bike Battery Pack on seat tube
    const batteryPack = makeMesh('ebike_battery_pack', bakeConvexEdgeHighlight(makeRoundedBox(0.095 * S, 0.30 * S, 0.115 * S, 0.016 * S, 2, 2.4)), matTrim);
    batteryPack.position.set(0, L.bbY + 0.24 * S, L.bbZ - 0.015 * S);
    batteryPack.rotation.x = -0.34;
    const batteryLed = makeMesh('ebike_battery_led', makeRoundedBox(0.022 * S, 0.075 * S, 0.016 * S, 0.004 * S, 1, 2.4), matLight, false);
    batteryLed.position.set(0.044 * S, L.bbY + 0.28 * S, L.bbZ - 0.02 * S);
    batteryLed.rotation.x = -0.34;
    chassisPivot.add(markNamedPart(batteryPack), batteryLed);

    // Dual-leg heavy-duty center cargo kickstand (tucked below cargo box)
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        makeStrutBetween(`kickstand_leg_${tag}`, [sgn * 0.10 * S, L.boxFloorY - 0.02 * S, L.boxRearZ + 0.12 * S], [sgn * 0.24 * S, 0.045 * S, L.boxRearZ + 0.04 * S], 0.012 * S, matMetal, { embed: 0.015 * S, parent: chassisPivot });
        const foot = makeMesh(`kickstand_foot_${tag}`, makeRoundedBox(0.048 * S, 0.028 * S, 0.056 * S, 0.008 * S, 1, 2.4), matTrim);
        foot.position.set(sgn * 0.24 * S, 0.042 * S, L.boxRearZ + 0.04 * S);
        chassisPivot.add(foot);
    }

    // 2. Sculpted Wooden Bakfiets Cargo Box (Hollow Interior Bay + Corner Brackets + 512px Livery)
    const boxFloor = makeMesh('cargo_box_floor', bakeConvexEdgeHighlight(makeRoundedBox(L.boxW - 0.01 * S, 0.032 * S, L.boxLen, 0.008 * S, 2, 2.5)), matWood);
    boxFloor.position.set(0, L.boxFloorY + 0.016 * S, L.boxMidZ);
    const boxWallL = makeMesh('cargo_box_wall_l', bakeConvexEdgeHighlight(makeRoundedBox(L.boxWallThick, L.boxH, L.boxLen, 0.007 * S, 2, 2.5)), matWood);
    boxWallL.position.set(L.boxW * 0.5 - L.boxWallThick * 0.5, L.boxFloorY + L.boxH * 0.5, L.boxMidZ);
    const boxWallR = makeMesh('cargo_box_wall_r', bakeConvexEdgeHighlight(makeRoundedBox(L.boxWallThick, L.boxH, L.boxLen, 0.007 * S, 2, 2.5)), matWood);
    boxWallR.position.set(-L.boxW * 0.5 + L.boxWallThick * 0.5, L.boxFloorY + L.boxH * 0.5, L.boxMidZ);
    const boxWallFront = makeMesh('cargo_box_wall_front', bakeConvexEdgeHighlight(makeRoundedBox(L.boxW - L.boxWallThick * 1.4, L.boxH, L.boxWallThick, 0.007 * S, 2, 2.5)), matWood);
    boxWallFront.position.set(0, L.boxFloorY + L.boxH * 0.5, L.boxFrontZ - L.boxWallThick * 0.5);
    const boxWallRear = makeMesh('cargo_box_wall_rear', bakeConvexEdgeHighlight(makeRoundedBox(L.boxW - L.boxWallThick * 1.4, L.boxH, L.boxWallThick, 0.007 * S, 2, 2.5)), matWood);
    boxWallRear.position.set(0, L.boxFloorY + L.boxH * 0.5, L.boxRearZ + L.boxWallThick * 0.5);
    chassisPivot.add(markNamedPart(boxFloor), markNamedPart(boxWallL), markNamedPart(boxWallR), boxWallFront, boxWallRear);

    // 512px Livery Decals on outer left & right box walls
    mountSurfaceDecal('cargo_livery_l', boxWallL, matSideDecal, [L.boxLen * 0.64, L.boxH * 0.66], { face: '+x', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: chassisPivot });
    mountSurfaceDecal('cargo_livery_r', boxWallR, matSideDecal, [L.boxLen * 0.64, L.boxH * 0.66], { face: '-x', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: chassisPivot });

    // Protective metal corner brackets, top bumper rails & chunky rivets
    for (const sx of [-1, 1]) {
        const sideTag = sx > 0 ? 'l' : 'r';
        const topRail = makeMesh(`cargo_top_rail_${sideTag}`, makeRoundedBox(0.036 * S, 0.026 * S, L.boxLen + 0.016 * S, 0.008 * S, 1, 2.4), matTrim);
        topRail.position.set(sx * (L.boxW * 0.5 - L.boxWallThick * 0.4), L.boxTopY + 0.008 * S, L.boxMidZ);
        chassisPivot.add(topRail);

        for (const [zTag, zCorner] of [['f', L.boxFrontZ - 0.004 * S], ['r', L.boxRearZ + 0.004 * S]]) {
            const bracket = makeMesh(`cargo_corner_${zTag}${sideTag}`, makeRoundedBox(0.042 * S, L.boxH + 0.014 * S, 0.042 * S, 0.008 * S, 1, 2.4), matMetal);
            bracket.position.set(sx * (L.boxW * 0.5 - 0.008 * S), L.boxFloorY + L.boxH * 0.5, zCorner);
            chassisPivot.add(bracket);
        }
    }

    // Internal bulkhead divider separating rear lockable compartment from front open cargo bay
    const dividerZ = L.boxRearZ + L.boxLen * 0.44;
    const boxDivider = makeMesh('cargo_box_divider', makeRoundedBox(L.boxW - L.boxWallThick * 2.1, L.boxH - 0.04 * S, 0.022 * S, 0.005 * S, 1, 2.4), matWood);
    boxDivider.position.set(0, L.boxFloorY + L.boxH * 0.48, dividerZ);
    chassisPivot.add(boxDivider);

    // Articulated Rear Compartment Lid (Zeroed Rest Pose via makeOffsetGroup)
    const cargoLidPivot = markNamedPart(mountPivotAtLocal('cargo_lid_pivot', chassisPivot, [0, L.boxTopY + 0.012 * S, L.boxRearZ + 0.018 * S], {
        role: 'cargo_lid', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-75, 0] }, defaultOpenRatio: openAmount
    }));
    const lidMaxRad = hasRainCanopy ? 0.72 : 1.15;
    const lidOffset = makeOffsetGroup(cargoLidPivot, 'cargo_lid_offset', { rot: [-openAmount * lidMaxRad, 0, 0] });
    const lidLen = L.boxLen * 0.44;
    const lidPanel = makeMesh('cargo_lid_panel', bakeConvexEdgeHighlight(makeRoundedBox(L.boxW - 0.018 * S, 0.028 * S, lidLen, 0.008 * S, 2, 2.5)), matWood);
    lidPanel.position.set(0, 0.014 * S, lidLen * 0.5);
    const lidHandle = makeMesh('cargo_lid_handle', makeRoundedBox(0.14 * S, 0.024 * S, 0.032 * S, 0.008 * S, 1, 2.4), matBrass);
    lidHandle.position.set(0, 0.034 * S, lidLen - 0.045 * S);
    const lidLatch = makeMesh('cargo_lid_latch', makeRoundedBox(0.052 * S, 0.038 * S, 0.022 * S, 0.006 * S, 1, 2.4), matBrass);
    lidLatch.position.set(0, 0.004 * S, lidLen + 0.006 * S);
    lidOffset.add(markNamedPart(lidPanel), lidHandle, lidLatch);

    // Interior Cargo Props (Thermal Courier Bag + Kraft Parcels with subtle micro-tilt)
    const innerParcel = makeMesh('cargo_inner_parcel', makeRoundedBox(0.26 * S, 0.16 * S, 0.20 * S, 0.014 * S, 2, 2.5), matParcel);
    innerParcel.position.set(-0.08 * S, L.boxFloorY + 0.11 * S, L.boxRearZ + lidLen * 0.5);
    innerParcel.rotation.y = (rand() - 0.5) * 0.12;
    const thermalTote = makeMesh('cargo_thermal_tote', bakeConvexEdgeHighlight(makeRoundedBox(0.28 * S, 0.32 * S, 0.26 * S, 0.026 * S, 2, 2.4)), matPannier);
    thermalTote.position.set(0.11 * S, L.boxFloorY + 0.19 * S, dividerZ + (L.boxFrontZ - dividerZ) * 0.52);
    thermalTote.rotation.y = -0.06;
    const toteLid = makeMesh('cargo_thermal_tote_lid', makeRoundedBox(0.29 * S, 0.045 * S, 0.27 * S, 0.016 * S, 1, 2.4), matTrim);
    toteLid.position.set(0.11 * S, L.boxFloorY + 0.355 * S, dividerZ + (L.boxFrontZ - dividerZ) * 0.52);
    toteLid.rotation.y = -0.06;
    const frontParcel = makeMesh('cargo_front_parcel', bakeConvexEdgeHighlight(makeRoundedBox(0.20 * S, 0.24 * S, 0.24 * S, 0.014 * S, 2, 2.5)), matParcel);
    frontParcel.position.set(-0.14 * S, L.boxFloorY + 0.15 * S, dividerZ + (L.boxFrontZ - dividerZ) * 0.48);
    frontParcel.rotation.y = 0.08;
    const parcelTape = makeMesh('cargo_parcel_tape', makeRoundedBox(0.05 * S, 0.248 * S, 0.248 * S, 0.004 * S, 1, 2.5), matBrass);
    parcelTape.position.copy(frontParcel.position);
    parcelTape.rotation.copy(frontParcel.rotation);
    chassisPivot.add(innerParcel, thermalTote, toteLid, frontParcel, parcelTape);

    // Optional All-Weather Rain Canopy (Structure Knob)
    if (hasRainCanopy) {
        const canopyH = 0.44 * S;
        const archHalfW = L.boxW * 0.48;
        for (const [hTag, zHoop] of [['r', L.boxRearZ + 0.05 * S], ['f', L.boxFrontZ - 0.05 * S]]) {
            const hoopPts = [
                [-archHalfW, L.boxTopY - 0.02 * S, zHoop],
                [-archHalfW * 0.96, L.boxTopY + canopyH * 0.62, zHoop],
                [-archHalfW * 0.48, L.boxTopY + canopyH * 0.96, zHoop],
                [0, L.boxTopY + canopyH, zHoop],
                [archHalfW * 0.48, L.boxTopY + canopyH * 0.96, zHoop],
                [archHalfW * 0.96, L.boxTopY + canopyH * 0.62, zHoop],
                [archHalfW, L.boxTopY - 0.02 * S, zHoop]
            ];
            chassisPivot.add(makeMesh(`canopy_hoop_${hTag}`, makeTaperedTube(hoopPts, 0.011 * S, 16, 8), matChrome));
        }
        makeStrutBetween('canopy_ridge_bar', [0, L.boxTopY + canopyH, L.boxRearZ + 0.05 * S], [0, L.boxTopY + canopyH, L.boxFrontZ - 0.05 * S], 0.010 * S, matChrome, { embed: 0.01 * S, parent: chassisPivot });
        const canopySheet = makeMesh('canopy_clear_hood', makeCurvedPatch(L.boxW * 1.06, L.boxLen * 0.92, 0.008 * S, 1.85, 0.08, { segX: 14, segY: 6 }), matGlass, false);
        canopySheet.rotation.x = -Math.PI * 0.5;
        canopySheet.position.set(0, L.boxTopY + canopyH - 0.01 * S, L.boxMidZ);
        const canopyTrim = makeMesh('canopy_roof_stripe', makeRoundedBox(0.18 * S, 0.018 * S, L.boxLen * 0.91, 0.006 * S, 1, 2.4), matPannier);
        canopyTrim.position.set(0, L.boxTopY + canopyH + 0.006 * S, L.boxMidZ);
        chassisPivot.add(markNamedPart(canopySheet), canopyTrim);
    }

    // Front Bullet LED Headlamp mounted on cargo box nose
    const lampBracket = makeStrutBetween('headlamp_bracket', [0, L.boxFloorY + L.boxH * 0.42, L.boxFrontZ - 0.02 * S], [0, L.boxFloorY + L.boxH * 0.46, L.boxFrontZ + 0.065 * S], 0.012 * S, matMetal, { embed: 0.015 * S, parent: chassisPivot });
    const lampGeo = makeLatheProfile([[0, 0], [0.036 * S, 0.012 * S], [0.046 * S, 0.055 * S], [0.042 * S, 0.10 * S], [0, 0.10 * S]], 12);
    lampGeo.rotateX(Math.PI * 0.5);
    const headlampShell = makeMesh('front_headlamp_shell', lampGeo, matMetal);
    headlampShell.position.set(0, L.boxFloorY + L.boxH * 0.46, L.boxFrontZ + 0.02 * S);
    lampGeo.dispose();
    const headlampLens = makeMesh('front_headlamp_lens', makeRoundedBox(0.068 * S, 0.068 * S, 0.020 * S, 0.022 * S, 2, 2.2), matLight, false);
    headlampLens.position.set(0, L.boxFloorY + L.boxH * 0.46, L.boxFrontZ + 0.118 * S);
    chassisPivot.add(lampBracket, markNamedPart(headlampShell), headlampLens);

    // 3. Saddle, Seatpost & Rear Luggage Rack + Asymmetric Courier Pannier (+X)
    makeStrutBetween('seatpost_tube', [0, L.seatClusterY - 0.04 * S, L.seatClusterZ + 0.01 * S], [0, L.saddleY - 0.02 * S, L.saddleZ], 0.016 * S, matChrome, { embed: 0.02 * S, parent: chassisPivot });
    const saddleBase = makeMesh('rider_saddle_base', bakeConvexEdgeHighlight(makeRoundedBox(0.21 * S, 0.058 * S, 0.27 * S, 0.024 * S, 2, 2.3, 0.78)), matLeather);
    saddleBase.position.set(0, L.saddleY, L.saddleZ);
    const saddleNose = makeMesh('rider_saddle_nose', makeRoundedBox(0.088 * S, 0.048 * S, 0.14 * S, 0.020 * S, 2, 2.3), matLeather);
    saddleNose.position.set(0, L.saddleY - 0.004 * S, L.saddleZ + 0.12 * S);
    chassisPivot.add(markNamedPart(saddleBase), saddleNose);

    for (const sgn of [-1, 1]) {
        const springGeo = makeLatheProfile([[0, 0], [0.020 * S, 0.008 * S], [0.022 * S, 0.052 * S], [0, 0.06 * S]], 8);
        const spring = makeMesh(`saddle_spring_${sgn > 0 ? 'l' : 'r'}`, springGeo, matBrass);
        spring.position.set(sgn * 0.058 * S, L.saddleY - 0.072 * S, L.saddleZ - 0.065 * S);
        chassisPivot.add(spring);
        springGeo.dispose();
    }

    // Rear Fender & Luggage Rack
    const rearFenderGeo = new THREE.TorusGeometry(L.rRearWheel + 0.028 * S, 0.040 * S, 6, 18, Math.PI * 1.05);
    rearFenderGeo.rotateY(Math.PI * 0.5);
    const rearFender = makeMesh('rear_mudguard', rearFenderGeo, matFrame);
    rearFender.position.set(0, L.rRearWheel, L.rearAxleZ);
    rearFender.rotation.x = -0.15;
    rearFenderGeo.dispose();
    chassisPivot.add(rearFender);

    const rackY = L.rRearWheel * 2 + 0.085 * S;
    const rackDeck = makeMesh('rear_rack_deck', bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.024 * S, 0.42 * S, 0.008 * S, 2, 2.5)), matMetal);
    rackDeck.position.set(0, rackY, L.rearAxleZ - 0.02 * S);
    const rearTailLight = makeMesh('rear_taillight', makeRoundedBox(0.095 * S, 0.042 * S, 0.026 * S, 0.010 * S, 1, 2.4), matTailLight, false);
    rearTailLight.position.set(0, rackY - 0.006 * S, L.rearAxleZ - 0.24 * S);
    chassisPivot.add(markNamedPart(rackDeck), rearTailLight);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        makeStrutBetween(`rear_rack_stay_${tag}`, [sgn * 0.075 * S, L.rRearWheel + 0.01 * S, L.rearAxleZ], [sgn * 0.082 * S, rackY, L.rearAxleZ - 0.14 * S], 0.009 * S, matMetal, { embed: 0.014 * S, parent: chassisPivot });
        makeStrutBetween(`rear_rack_brace_${tag}`, [sgn * 0.03 * S, L.seatClusterY - 0.08 * S, L.seatClusterZ - 0.03 * S], [sgn * 0.082 * S, rackY, L.rearAxleZ + 0.16 * S], 0.009 * S, matMetal, { embed: 0.014 * S, parent: chassisPivot });
    }

    // Asymmetric Left-Side Courier Pannier Bag (+X)
    const pannierBody = makeMesh('rear_pannier_bag_l', bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.30 * S, 0.32 * S, 0.026 * S, 2, 2.4)), matPannier);
    pannierBody.position.set(0.155 * S, rackY - 0.15 * S, L.rearAxleZ - 0.02 * S);
    const pannierFlap = makeMesh('rear_pannier_flap_l', makeRoundedBox(0.15 * S, 0.085 * S, 0.33 * S, 0.020 * S, 2, 2.4), matLeather);
    pannierFlap.position.set(0.158 * S, rackY - 0.03 * S, L.rearAxleZ - 0.02 * S);
    const pannierBuckle = makeMesh('rear_pannier_buckle_l', makeRoundedBox(0.024 * S, 0.044 * S, 0.056 * S, 0.006 * S, 1, 2.4), matBrass);
    pannierBuckle.position.set(0.228 * S, rackY - 0.09 * S, L.rearAxleZ - 0.02 * S);
    chassisPivot.add(markNamedPart(pannierBody), pannierFlap, pannierBuckle);

    // 4. Articulated Steering Handlebars, Bell & E-Bike Display
    const handlebarPivot = markNamedPart(mountPivotAtLocal('handlebar_pivot', chassisPivot, [0, L.steerColTopY, L.steerColTopZ], {
        role: 'steering_handlebar', order: 'YXZ', axes: ['y'], limitsDeg: { y: [-35, 35] }
    }));
    const stemPost = makeMesh('handlebar_stem', makeTaperedTube([[0, -0.07 * S, 0.01 * S], [0, 0.04 * S, 0]], [0.019 * S, 0.017 * S], 6, 8), matChrome);
    const barPts = [
        [-0.31 * S, 0.045 * S, -0.12 * S],
        [-0.22 * S, 0.052 * S, -0.04 * S],
        [-0.10 * S, 0.042 * S, 0.01 * S],
        [0, 0.040 * S, 0.015 * S],
        [0.10 * S, 0.042 * S, 0.01 * S],
        [0.22 * S, 0.052 * S, -0.04 * S],
        [0.31 * S, 0.045 * S, -0.12 * S]
    ];
    const barTube = makeMesh('handlebar_tube', makeTaperedTube(barPts, 0.013 * S, 18, 8), matChrome);
    const displayPod = makeMesh('ebike_display_pod', bakeConvexEdgeHighlight(makeRoundedBox(0.086 * S, 0.032 * S, 0.068 * S, 0.008 * S, 1, 2.4)), matTrim);
    displayPod.position.set(0, 0.066 * S, 0.016 * S);
    displayPod.rotation.x = 0.42;
    const displayScreen = makeMesh('ebike_display_screen', makeRoundedBox(0.064 * S, 0.012 * S, 0.048 * S, 0.004 * S, 1, 2.4), matLight, false);
    displayScreen.position.set(0, 0.078 * S, 0.012 * S);
    displayScreen.rotation.x = 0.42;
    const bellGeo = makeLatheProfile([[0, 0], [0.026 * S, 0.004 * S], [0.025 * S, 0.018 * S], [0.014 * S, 0.026 * S], [0, 0.028 * S]], 10);
    const bikeBell = makeMesh('handlebar_brass_bell', bellGeo, matBrass);
    bikeBell.position.set(-0.18 * S, 0.060 * S, -0.025 * S);
    bellGeo.dispose();
    handlebarPivot.add(stemPost, markNamedPart(barTube), displayPod, displayScreen, bikeBell);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const grip = makeMesh(`handlebar_grip_${tag}`, makeTaperedTube([[sgn * 0.23 * S, 0.050 * S, -0.048 * S], [sgn * 0.32 * S, 0.044 * S, -0.128 * S]], 0.020 * S, 6, 8), matLeather);
        const lever = makeStrutBetween(`brake_lever_${tag}`, [sgn * 0.21 * S, 0.036 * S, -0.02 * S], [sgn * 0.29 * S, 0.026 * S, -0.08 * S], 0.007 * S, matMetal, { embed: 0.008 * S, parent: handlebarPivot });
        handlebarPivot.add(grip, lever);
    }

    // 5. Crankset, Pedals & Right-Side Enclosed Chainguard (-X)
    const chainGuard = makeMesh('drivetrain_chainguard', bakeConvexEdgeHighlight(makeRoundedBox(0.038 * S, 0.145 * S, L.bbZ - L.rearAxleZ + 0.18 * S, 0.014 * S, 2, 2.4)), matTrim);
    chainGuard.position.set(-0.086 * S, (L.bbY + L.rRearWheel) * 0.5, (L.bbZ + L.rearAxleZ) * 0.5);
    chassisPivot.add(markNamedPart(chainGuard));

    const crankPivot = markNamedPart(mountPivotAtLocal('crank_pivot', chassisPivot, [0, L.bbY, L.bbZ], {
        role: 'pedal_crank', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-360, 360] }
    }));
    const bbSpindle = makeStrutBetween('crank_spindle', [-0.11 * S, 0, 0], [0.11 * S, 0, 0], 0.018 * S, matMetal, { embed: 0.005 * S, parent: crankPivot });
    for (const [tag, sgn, dirY] of [['l', 1, 1], ['r', -1, -1]]) {
        makeStrutBetween(`crank_arm_${tag}`, [sgn * 0.105 * S, 0, 0], [sgn * 0.118 * S, dirY * 0.155 * S, 0], 0.013 * S, matMetal, { embed: 0.01 * S, parent: crankPivot });
        const pedal = makeMesh(`pedal_platform_${tag}`, makeRoundedBox(0.095 * S, 0.026 * S, 0.082 * S, 0.008 * S, 1, 2.4), matTrim);
        pedal.position.set(sgn * 0.168 * S, dirY * 0.155 * S, 0);
        crankPivot.add(pedal);
    }
    crankPivot.add(bbSpindle);

    // 6. Helper to Sculpt Spoked Bicycle Wheels (Radial-X AO Protected)
    const buildBikeWheel = (prefix, parentPivot, rWheel, hasHubMotor) => {
        const tireGeo = new THREE.TorusGeometry(rWheel - L.rTireTube, L.rTireTube, 10, 24);
        tireGeo.rotateY(Math.PI * 0.5);
        const tire = makeMesh(`${prefix}_tire`, tireGeo, matTire);
        tireGeo.dispose();

        const rimGeo = new THREE.TorusGeometry(rWheel - L.rTireTube * 1.55, L.rTireTube * 0.42, 8, 24);
        rimGeo.rotateY(Math.PI * 0.5);
        const rim = makeMesh(`${prefix}_rim`, rimGeo, matRim);
        rimGeo.dispose();

        const rHub = hasHubMotor ? 0.072 * S : 0.036 * S;
        const hubHalfW = 0.044 * S;
        const hubGeo = makeLatheProfile([[0, -hubHalfW], [rHub, -hubHalfW], [rHub, hubHalfW], [0, hubHalfW]], 12);
        hubGeo.rotateZ(Math.PI * 0.5);
        const hub = makeMesh(`${prefix}_hub`, hubGeo, matRim);
        hubGeo.dispose();

        const rRotor = 0.082 * S;
        const rotorGeo = makeLatheProfile([[0, -0.004 * S], [rRotor, -0.004 * S], [rRotor, 0.004 * S], [0, 0.004 * S]], 12);
        rotorGeo.rotateZ(Math.PI * 0.5);
        const rotor = makeMesh(`${prefix}_brake_rotor`, rotorGeo, matRotor);
        rotor.position.set(0.044 * S, 0, 0);
        rotorGeo.dispose();

        parentPivot.add(tire, rim, hub, rotor);

        const rSpokeSpan = rWheel - L.rTireTube * 1.45;
        for (let i = 0; i < 4; i++) {
            const ang = (i * Math.PI) * 0.25;
            const dy = Math.cos(ang) * rSpokeSpan;
            const dz = Math.sin(ang) * rSpokeSpan;
            makeStrutBetween(`${prefix}_spoke_${i}`, [0, -dy, -dz], [0, dy, dz], 0.0045 * S, matRim, { embed: 0.005 * S, radialSeg: 6, parent: parentPivot });
        }
    };

    // Rear Driven Wheel
    const rearWheelPivot = markNamedPart(mountPivotAtLocal('wheel_r_pivot', chassisPivot, [0, L.rRearWheel, L.rearAxleZ], {
        role: 'wheel_roll', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-360, 360] }
    }));
    buildBikeWheel('wheel_rear', rearWheelPivot, L.rRearWheel, true);

    const rearCaliper = makeMesh('rear_brake_caliper', makeRoundedBox(0.036 * S, 0.056 * S, 0.064 * S, 0.008 * S, 1, 2.4), matCaliper);
    rearCaliper.position.set(0.052 * S, L.rRearWheel + 0.065 * S, L.rearAxleZ + 0.055 * S);
    chassisPivot.add(rearCaliper);

    // 7. Articulated Front Fork, Mudguard & Front Steered Wheel
    const steerFPivot = markNamedPart(mountPivotAtLocal('steer_f_pivot', chassisPivot, [0, L.headTubeBotY, L.headTubeBotZ], {
        role: 'wheel_steer', order: 'YXZ', axes: ['y'], limitsDeg: { y: [-35, 35] }
    }));
    const fRelY = L.rFrontWheel - L.headTubeBotY;
    const fRelZ = L.frontAxleZ - L.headTubeBotZ;

    const forkCrown = makeMesh('front_fork_crown', makeRoundedBox(0.14 * S, 0.036 * S, 0.058 * S, 0.010 * S, 1, 2.4), matFrame);
    forkCrown.position.set(0, 0.01 * S, 0.01 * S);
    steerFPivot.add(forkCrown);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        makeStrutBetween(`front_fork_blade_${tag}`, [sgn * 0.058 * S, 0.01 * S, 0.01 * S], [sgn * 0.064 * S, fRelY, fRelZ], [0.017 * S, 0.013 * S], matFrame, { embed: 0.016 * S, parent: steerFPivot });
    }
    makeStrutBetween('front_axle_shaft', [-0.068 * S, fRelY, fRelZ], [0.068 * S, fRelY, fRelZ], 0.013 * S, matMetal, { embed: 0.01 * S, parent: steerFPivot });

    const frontFenderGeo = new THREE.TorusGeometry(L.rFrontWheel + 0.026 * S, 0.038 * S, 6, 16, Math.PI * 0.95);
    frontFenderGeo.rotateY(Math.PI * 0.5);
    const frontFender = makeMesh('front_mudguard', frontFenderGeo, matFrame);
    frontFender.position.set(0, fRelY, fRelZ);
    frontFender.rotation.x = 0.25;
    frontFenderGeo.dispose();
    const frontCaliper = makeMesh('front_brake_caliper', makeRoundedBox(0.034 * S, 0.052 * S, 0.060 * S, 0.008 * S, 1, 2.4), matCaliper);
    frontCaliper.position.set(0.052 * S, fRelY + 0.06 * S, fRelZ - 0.052 * S);
    steerFPivot.add(frontFender, frontCaliper);

    const frontWheelPivot = markNamedPart(mountPivotAtLocal('wheel_f_pivot', steerFPivot, [0, fRelY, fRelZ], {
        role: 'wheel_roll', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-360, 360] }
    }));
    buildBikeWheel('wheel_front', frontWheelPivot, L.rFrontWheel, false);

    // 8. Standard Sockets & Physics Collider
    addSocket('driver_seat', chassisPivot, [0, L.saddleY + 0.03 * S, L.saddleZ], [0, 0, 0], { accepts: ['character_driver'] });
    addSocket('cargo_slot_1', chassisPivot, [0, L.boxFloorY + 0.04 * S, L.boxMidZ + L.boxLen * 0.18], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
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