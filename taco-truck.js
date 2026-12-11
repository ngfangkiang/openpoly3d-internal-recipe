// Asset: taco_truck | Pack: vehicle_pack | OpenPoly3D V1.0 Recipe
// Street Taco Food Truck with articulated cab doors, hydraulic serving hatch, fold-down counter, kitchen interior, and sculpted rooftop taco mascot.

export const meta = {
    id: 'taco_truck',
    name: 'Street Taco Truck',
    pack: 'vehicle_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.8, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['driveable_vehicle', 'openable_doors', 'serving_hatch'],
    sceneTags: ['vehicle', 'truck', 'food_truck', 'taco', 'street_food', 'stylized_hero'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'fiesta_sunset', options: ['fiesta_sunset', 'verde_vintage', 'midnight_birria'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bodyLength: { type: 'number', group: 'proportion', default: 4.6, min: 4.2, max: 5.0, step: 0.2 },
        hasRoofTacoSign: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.35, min: 0.0, max: 1.0, step: 0.15 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Fiesta Sunset', values: { colorway: 'fiesta_sunset', accentColor: '', bodyLength: 4.6, hasRoofTacoSign: true, openAmount: 0.35, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Cruiser', values: { colorway: 'verde_vintage', accentColor: '', bodyLength: 4.2, hasRoofTacoSign: false, openAmount: 0.0, nightMode: false, scale: 0.9 } },
        grand_max: { label: 'Grand Fiesta Open', values: { colorway: 'fiesta_sunset', accentColor: '', bodyLength: 5.0, hasRoofTacoSign: true, openAmount: 1.0, nightMode: false, scale: 1.1 } },
        night_or_state: { label: 'Midnight Birria', values: { colorway: 'midnight_birria', accentColor: '#FF9E2C', bodyLength: 4.6, hasRoofTacoSign: true, openAmount: 0.75, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Verde Street Open', values: { colorway: 'verde_vintage', accentColor: '#00E5FF', bodyLength: 4.8, hasRoofTacoSign: false, openAmount: 0.8, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['street_dining_table', 'neon_taco_menu_board', 'city_asphalt_road', 'vinyl_street_chef'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeOffsetGroup, mountPivotAtLocal,
        makeWheelWellChassis, buildVehicleGreenhouse, buildArticulatedVehicleDoor,
        buildVehicleSideMirror, buildVehicleWheel, buildVehicleInterior, buildTelescopingPiston,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeBeveledExtrude,
        makeSmoothBlob, makeStrutBetween, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['fiesta_sunset', 'verde_vintage', 'midnight_birria'], 'fiesta_sunset');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bodyLength = clamp(options.bodyLength, 4.2, 5.0, 4.6);
    const hasRoofTacoSign = options.hasRoofTacoSign !== undefined ? Boolean(options.hasRoofTacoSign) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.35);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, bodyLength, hasRoofTacoSign, openAmount, nightMode, scale: S });

    inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        fiesta_sunset: { body: '#F4A236', upper: '#FFF6E5', stripe: '#C93B4B', trim: '#2B303A', rim: '#D4DCE4', caliper: '#C93B4B', light: '#FF9E2C', neon: '#FF3B6B' },
        verde_vintage: { body: '#3B8C5A', upper: '#FFF6E5', stripe: '#E86A33', trim: '#262C34', rim: '#D4A24C', caliper: '#E86A33', light: '#FFE082', neon: '#00E5FF' },
        midnight_birria: { body: '#2C3340', upper: '#D94336', stripe: '#F4B436', trim: '#1B1F27', rim: '#B8C4D0', caliper: '#FF9E2C', light: '#FF9E2C', neon: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.fiesta_sunset;
    const lightHex = resolveHex(accentColor, pal.light);
    const neonHex = resolveHex(accentColor, pal.neon);

    const len = bodyLength * S;
    const rWheel = 0.41 * S;
    const frontAxleZ = len * 0.32;
    const rearAxleZ = -len * 0.30;
    const doorFrontZ = frontAxleZ - rWheel - 0.12 * S;
    const doorRearZ = doorFrontZ - 0.78 * S;
    const rearBoxFrontZ = doorRearZ - 0.06 * S;
    const rearBoxRearZ = -len * 0.5 + 0.04 * S;
    const rearBoxLen = rearBoxFrontZ - rearBoxRearZ;
    const beltlineY = 1.06 * S;
    const roofY = 2.22 * S;
    const winBotY = beltlineY + 0.08 * S;
    const winTopY = roofY - 0.22 * S;
    const winH = winTopY - winBotY;
    const winLen = Math.min(rearBoxLen - 0.56 * S, 1.72 * S);
    const winCenterZ = (rearBoxFrontZ + rearBoxRearZ) * 0.5 + 0.06 * S;

    const L = strictLayout({
        S, length: len, width: 2.04 * S, groundClearance: 0.28 * S,
        beltlineY, roofY, rWheel, tireW: 0.30 * S,
        frontAxleZ, rearAxleZ, trackHalfW: 0.89 * S,
        doorFrontZ, doorRearZ, rearBoxFrontZ, rearBoxRearZ, rearBoxLen,
        winBotY, winTopY, winH, winLen, winCenterZ,
        rTank: 0.14 * S, rBulb: 0.028 * S
    });

    const matBody = makeMat('mat_truck_body', 'primary_surface', { color: pal.body, roughness: 0.24, metalness: 0.14, hdrClearcoat: 0.75 });
    const matUpper = makeMat('mat_truck_upper', 'primary_surface', { color: pal.upper, roughness: 0.28, metalness: 0.10, hdrClearcoat: 0.60 });
    const matStripe = makeMat('mat_truck_stripe', 'cloth_accent', { color: pal.stripe, roughness: 0.52, metalness: 0.04, microKind: 'cloth_fold' });
    const matTrim = makeMat('mat_truck_trim', 'secondary_trim', { color: pal.trim, roughness: 0.78, metalness: 0.06, microKind: 'panel_lines' });
    const matTire = makeMat('mat_truck_tire', 'secondary_trim', { color: '#1F232A', roughness: 0.88, metalness: 0.02, microKind: 'rubber', aoAxis: 'radial_x' });
    const matRim = makeMat('mat_truck_rim', 'metal_hardware', { color: pal.rim, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, aoAxis: 'radial_x' });
    const matRotor = makeMat('mat_truck_rotor', 'metal_hardware', { color: '#6E7682', roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86, aoAxis: 'radial_x' });
    const matCaliper = makeMat('mat_truck_caliper', 'primary_surface', { color: pal.caliper, roughness: 0.28, metalness: 0.20, aoAxis: 'radial_x' });
    const matStainless = makeMat('mat_truck_stainless', 'metal_hardware', { color: '#CBD4DE', roughness: 0.20, metalness: 0.58, hdrMetalness: 0.94 });
    const matDarkMetal = makeMat('mat_truck_dark_metal', 'metal_hardware', { color: '#3A414A', roughness: 0.36, metalness: 0.52, hdrMetalness: 0.82 });
    const matWood = makeMat('mat_truck_wood', 'wood_natural', { color: '#9C6B3F', roughness: 0.72, metalness: 0.02, microKind: 'wood' });
    const matGlass = makeMat('mat_truck_glass', 'glass_clear', { color: '#8FD3F4', roughness: 0.08, metalness: 0.15, transparent: true, opacity: 0.52, side: THREE.FrontSide, depthWrite: false });
    const matTortilla = makeMat('mat_taco_shell', 'primary_surface', { color: '#E8B24A', roughness: 0.72, metalness: 0.02, microKind: 'cork' });
    const matLettuce = makeMat('mat_taco_lettuce', 'cloth_accent', { color: '#56A846', roughness: 0.68, metalness: 0.02 });
    const matSalsa = makeMat('mat_taco_salsa', 'cloth_accent', { color: '#D63838', roughness: 0.46, metalness: 0.04 });
    const matBeef = makeMat('mat_taco_beef', 'wood_natural', { color: '#6E4124', roughness: 0.82, metalness: 0.02 });
    const matLight = makeMat('mat_truck_light', 'emissive_core', {
        color: lightHex, roughness: 0.12, metalness: 0.05,
        emissive: lightHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: lightHex, dayEmissiveIntensity: 0.28, nightEmissive: lightHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matTailLight = makeMat('mat_truck_taillight', 'emissive_core', {
        color: '#FF2A3C', roughness: 0.14, metalness: 0.05,
        emissive: '#FF2A3C', emissiveIntensity: nightMode ? 1.45 : 0.22,
        dayEmissive: '#FF2A3C', dayEmissiveIntensity: 0.22, nightEmissive: '#FF2A3C', nightEmissiveIntensity: 1.45, nightUseAccent: false
    });
    const matWarmBulb = makeMat('mat_truck_warm_bulb', 'emissive_core', {
        color: '#FFE6A3', roughness: 0.16, metalness: 0.04,
        emissive: '#FF9E2C', emissiveIntensity: nightMode ? 1.65 : 0.35,
        dayEmissive: '#FF9E2C', dayEmissiveIntensity: 0.35, nightEmissive: '#FF9E2C', nightEmissiveIntensity: 1.65, nightUseAccent: false
    });
    const matNeon = makeMat('mat_truck_neon', 'emissive_core', {
        color: neonHex, roughness: 0.14, metalness: 0.05,
        emissive: neonHex, emissiveIntensity: nightMode ? 1.5 : 0.25,
        dayEmissive: neonHex, dayEmissiveIntensity: 0.25, nightEmissive: neonHex, nightEmissiveIntensity: 1.5, nightUseAccent: true
    });

    const decalMural = makeCanvasDecal('decal_taco_mural', (ctx, w, h) => {
        ctx.fillStyle = '#FFF6E5';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#C93B4B';
        ctx.fillRect(0, 0, w, 24);
        ctx.fillRect(0, h - 24, w, 24);
        ctx.fillStyle = '#F4A236';
        ctx.beginPath();
        ctx.arc(92, h * 0.5, 58, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#56A846';
        ctx.beginPath();
        ctx.arc(92, h * 0.5, 42, Math.PI, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#E8B24A';
        ctx.beginPath();
        ctx.arc(92, h * 0.5 + 8, 42, Math.PI, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#2B303A';
        ctx.font = 'bold 58px sans-serif';
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillText('EL SOL TACOS', 168, h * 0.42, w - 190);
        ctx.fillStyle = '#C93B4B';
        ctx.font = 'bold 28px sans-serif';
        ctx.fillText('FRESH STREET KITCHEN', 170, h * 0.68, w - 190);
    }, { width: 512, height: 256, roughness: 0.42, metalness: 0.04, transparent: false });

    const decalMenu = makeCanvasDecal('decal_menu_board', (ctx, w, h) => {
        ctx.fillStyle = '#1E242B';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#F4A236';
        ctx.lineWidth = 10;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = '#FF9E2C';
        ctx.font = 'bold 42px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('TODAY\'S MENU', w * 0.5, 48, w - 48);
        ctx.fillStyle = '#FFF6E5';
        ctx.font = 'bold 26px sans-serif';
        ctx.textAlign = 'left';
        ctx.fillText('AL PASTOR TACO ......... $3', 36, 104, w - 72);
        ctx.fillText('BIRRIA QUESATACO ....... $4', 36, 148, w - 72);
        ctx.fillText('CARNE ASADA BOWL ....... $8', 36, 192, w - 72);
        ctx.fillStyle = '#56A846';
        ctx.fillText('FRESH HORCHATA ......... $3', 36, 226, w - 72);
    }, { width: 512, height: 256, roughness: 0.62, metalness: 0.02, transparent: false });

    const decalPlate = makeCanvasDecal('decal_plate', (ctx, w, h) => {
        ctx.fillStyle = '#FFF6E5';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#C93B4B';
        ctx.lineWidth = 10;
        ctx.strokeRect(8, 8, w - 16, h - 16);
        ctx.fillStyle = '#2B303A';
        ctx.font = 'bold 60px monospace';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('TACO-01', w * 0.5, h * 0.54, w - 32);
    }, { width: 256, height: 128, roughness: 0.35, metalness: 0.12, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.fiesta_sunset;
        const lx = rHex(applied.accentColor, p.light);
        const nx = rHex(applied.accentColor, p.neon);
        if (matByName.mat_truck_body) matByName.mat_truck_body.color.set(p.body);
        if (matByName.mat_truck_upper) matByName.mat_truck_upper.color.set(p.upper);
        if (matByName.mat_truck_stripe) matByName.mat_truck_stripe.color.set(p.stripe);
        if (matByName.mat_truck_rim) matByName.mat_truck_rim.color.set(p.rim);
        if (matByName.mat_truck_caliper) matByName.mat_truck_caliper.color.set(p.caliper);
        if (matByName.mat_truck_light) {
            matByName.mat_truck_light.color.set(lx);
            setDayEmissive(matByName.mat_truck_light, lx, 0.28);
            setNightEmissive(matByName.mat_truck_light, lx, 1.55);
        }
        if (matByName.mat_truck_neon) {
            matByName.mat_truck_neon.color.set(nx);
            setDayEmissive(matByName.mat_truck_neon, nx, 0.25);
            setNightEmissive(matByName.mat_truck_neon, nx, 1.5);
        }
    });

    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, 0, 0], {
        role: 'vehicle_chassis', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-5, 5], z: [-5, 5] }
    }));

    const chassisGeo = makeWheelWellChassis({
        length: L.length, width: L.width, groundClearance: L.groundClearance, beltlineY: L.beltlineY,
        hoodSlopeDrop: 0.08 * S, trunkSlopeDrop: 0.0, hoodLength: 0.55 * S, trunkLength: 0.1 * S,
        doorCutout: { zRear: L.doorRearZ, zFront: L.doorFrontZ, botY: L.groundClearance + 0.16 * S },
        axles: [
            { z: L.frontAxleZ, wheelRadius: L.rWheel, clearance: 0.055 * S, tireWidth: L.tireW },
            { z: L.rearAxleZ, wheelRadius: L.rWheel, clearance: 0.055 * S, tireWidth: L.tireW }
        ]
    });
    chassisPivot.add(markNamedPart(makeMesh('truck_lower_chassis', chassisGeo, matBody)));
    chassisGeo.dispose();

    const frontBumper = makeMesh('front_bumper', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 1.03, 0.20 * S, 0.22 * S, 0.03 * S, 2, 2.4)), matStainless);
    frontBumper.position.set(0, L.groundClearance + 0.08 * S, L.length * 0.5 + 0.04 * S);
    const frontGrille = makeMesh('front_grille', makeRecessedPanel(L.width * 0.58, 0.34 * S, 0.08 * S, 0.03 * S, 0.045 * S, 0.01 * S), matTrim);
    frontGrille.position.set(0, L.groundClearance + 0.44 * S, L.length * 0.5 - 0.01 * S);
    for (let i = -1; i <= 1; i++) {
        const slat = makeMesh(`grille_slat_${i + 1}`, makeRoundedBox(L.width * 0.50, 0.026 * S, 0.03 * S, 0.008 * S, 1, 2.4), matStainless);
        slat.position.set(0, L.groundClearance + 0.44 * S + i * 0.08 * S, L.length * 0.5 + 0.018 * S);
        chassisPivot.add(slat);
    }
    const rearBumper = makeMesh('rear_bumper', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 1.02, 0.20 * S, 0.24 * S, 0.03 * S, 2, 2.4)), matStainless);
    rearBumper.position.set(0, L.groundClearance + 0.08 * S, -L.length * 0.5 - 0.04 * S);
    chassisPivot.add(frontBumper, frontGrille, rearBumper);

    const exhaustGeo = makeLatheProfile([[0, 0], [0.038 * S, 0], [0.046 * S, 0.02 * S], [0.046 * S, 0.18 * S], [0.032 * S, 0.18 * S], [0, 0.14 * S]], 10);
    exhaustGeo.rotateX(Math.PI * 0.5);
    const exhaustPipe = makeMesh('exhaust_pipe_l', exhaustGeo, matDarkMetal);
    exhaustPipe.position.set(0.62 * S, L.groundClearance + 0.04 * S, -L.length * 0.5 - 0.08 * S);
    chassisPivot.add(exhaustPipe);
    exhaustGeo.dispose();

    const gh = buildVehicleGreenhouse('truck_cab_greenhouse', chassisPivot, {
        scale: S, beltlineY: L.beltlineY, roofY: L.roofY,
        cabinHalfW: L.width * 0.48, roofHalfW: L.width * 0.44,
        frontBotZ: L.doorFrontZ + 0.24 * S, frontTopZ: L.doorFrontZ - 0.04 * S,
        rearBotZ: L.rearBoxFrontZ, rearTopZ: L.rearBoxFrontZ,
        openableFrontDoors: true, doorFrontZ: L.doorFrontZ, doorRearZ: L.doorRearZ
    }, { body: matUpper, trim: matTrim, glass: matGlass });

    for (const side of ['l', 'r']) {
        const door = buildArticulatedVehicleDoor(side, chassisPivot, {
            scale: S, greenhouse: gh, doorFrontZ: L.doorFrontZ, doorRearZ: L.doorRearZ,
            doorBotY: L.groundClearance + 0.16 * S, beltlineY: L.beltlineY,
            bodyHalfW: L.width * 0.5, openAmount: openAmount * 0.45
        }, { body: matBody, trim: matTrim, interior: matTrim, glass: matGlass });
        buildVehicleSideMirror(side, door, { body: matStainless, trim: matTrim, glass: matGlass }, { scale: S });
    }

    const interior = buildVehicleInterior(chassisPivot, {
        scale: S, width: L.width, groundClearance: L.groundClearance, beltlineY: L.beltlineY,
        doorFrontZ: L.doorFrontZ, hudColor: lightHex
    }, { trim: matTrim });

    const boxH = L.roofY - L.beltlineY;
    const boxCenterZ = (L.rearBoxFrontZ + L.rearBoxRearZ) * 0.5;
    const wallT = 0.08 * S;
    const boxHalfW = L.width * 0.485;

    const roofSlab = makeMesh('kitchen_roof_slab', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.94, 0.12 * S, L.rearBoxLen + 0.08 * S, 0.04 * S, 2, 2.4)), matUpper);
    roofSlab.position.set(0, L.roofY - 0.04 * S, boxCenterZ);
    const leftWallNegX = makeMesh('kitchen_wall_negx', bakeConvexEdgeHighlight(makeRoundedBox(wallT, boxH - 0.04 * S, L.rearBoxLen, 0.02 * S, 2, 2.4)), matUpper);
    leftWallNegX.position.set(-boxHalfW + wallT * 0.5, L.beltlineY + (boxH - 0.04 * S) * 0.5, boxCenterZ);
    const rearWall = makeMesh('kitchen_rear_wall', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.95, boxH - 0.04 * S, wallT, 0.02 * S, 2, 2.4)), matUpper);
    rearWall.position.set(0, L.beltlineY + (boxH - 0.04 * S) * 0.5, L.rearBoxRearZ + wallT * 0.5);
    const bulkhead = makeMesh('kitchen_front_bulkhead', makeRoundedBox(L.width * 0.92, boxH - 0.06 * S, wallT, 0.02 * S, 1, 2.4), matTrim);
    bulkhead.position.set(0, L.beltlineY + (boxH - 0.06 * S) * 0.5, L.rearBoxFrontZ - wallT * 0.5);
    chassisPivot.add(roofSlab, leftWallNegX, rearWall, bulkhead);

    const winFrontZ = L.winCenterZ + L.winLen * 0.5;
    const winRearZ = L.winCenterZ - L.winLen * 0.5;
    const fPierLen = Math.max(0.18 * S, L.rearBoxFrontZ - winFrontZ);
    const rPierLen = Math.max(0.18 * S, winRearZ - L.rearBoxRearZ);
    const frontPier = makeMesh('serving_pier_front', makeRoundedBox(wallT, boxH - 0.06 * S, fPierLen, 0.02 * S, 2, 2.4), matUpper);
    frontPier.position.set(boxHalfW - wallT * 0.5, L.beltlineY + (boxH - 0.06 * S) * 0.5, winFrontZ + fPierLen * 0.5);
    const rearPier = makeMesh('serving_pier_rear', makeRoundedBox(wallT, boxH - 0.06 * S, rPierLen, 0.02 * S, 2, 2.4), matUpper);
    rearPier.position.set(boxHalfW - wallT * 0.5, L.beltlineY + (boxH - 0.06 * S) * 0.5, winRearZ - rPierLen * 0.5);
    const topHeader = makeMesh('serving_header', makeRoundedBox(wallT + 0.014 * S, L.roofY - L.winTopY, L.winLen + 0.04 * S, 0.018 * S, 2, 2.4), matStripe);
    topHeader.position.set(boxHalfW - wallT * 0.5, L.winTopY + (L.roofY - L.winTopY) * 0.5, L.winCenterZ);
    const botSill = makeMesh('serving_sill', makeRoundedBox(wallT + 0.024 * S, 0.09 * S, L.winLen + 0.04 * S, 0.016 * S, 2, 2.4), matStainless);
    botSill.position.set(boxHalfW - wallT * 0.5, L.winBotY - 0.04 * S, L.winCenterZ);
    chassisPivot.add(frontPier, rearPier, topHeader, botSill);

    const interiorCounter = makeMesh('kitchen_prep_counter', makeRoundedBox(0.56 * S, 0.07 * S, L.winLen + 0.16 * S, 0.016 * S, 2, 2.4), matStainless);
    interiorCounter.position.set(boxHalfW - 0.34 * S, L.winBotY - 0.02 * S, L.winCenterZ);
    const kitchenBackSplash = makeMesh('kitchen_backsplash', makeRoundedBox(0.05 * S, L.winH * 0.92, L.winLen + 0.12 * S, 0.01 * S, 1, 2.4), matTrim);
    kitchenBackSplash.position.set(-0.18 * S, L.winBotY + L.winH * 0.46, L.winCenterZ);
    chassisPivot.add(interiorCounter, kitchenBackSplash);

    const bowlGeo = makeLatheProfile([[0, 0], [0.055 * S, 0], [0.072 * S, 0.055 * S], [0.062 * S, 0.062 * S], [0, 0.048 * S]], 10);
    const salsaMats = [matSalsa, matLettuce, matTortilla];
    for (let i = 0; i < 3; i++) {
        const bowl = makeMesh(`salsa_bowl_${i + 1}`, bowlGeo, matStainless);
        bowl.position.set(boxHalfW - 0.24 * S, L.winBotY + 0.016 * S, L.winCenterZ - 0.42 * S + i * 0.22 * S);
        const fill = makeMesh(`salsa_fill_${i + 1}`, makeSmoothBlob(0.052 * S, { scaleY: 0.45, seed: 11 + i }), salsaMats[i]);
        fill.position.set(boxHalfW - 0.24 * S, L.winBotY + 0.062 * S, L.winCenterZ - 0.42 * S + i * 0.22 * S);
        chassisPivot.add(bowl, fill);
    }
    bowlGeo.dispose();

    const lampGeo = makeLatheProfile([[0, 0], [0.075 * S, 0], [0.06 * S, 0.06 * S], [0.022 * S, 0.11 * S], [0, 0.11 * S]], 10);
    for (const sgn of [-1, 1]) {
        const lamp = makeMesh(`kitchen_heat_lamp_${sgn > 0 ? 'f' : 'r'}`, lampGeo, matDarkMetal);
        lamp.position.set(boxHalfW - 0.30 * S, L.winTopY - 0.18 * S, L.winCenterZ + sgn * 0.45 * S);
        const bulb = makeMesh(`kitchen_lamp_bulb_${sgn > 0 ? 'f' : 'r'}`, makeSmoothBlob(L.rBulb * 1.15, { seed: sgn + 3 }), matWarmBulb, false);
        bulb.position.set(boxHalfW - 0.30 * S, L.winTopY - 0.19 * S, L.winCenterZ + sgn * 0.45 * S);
        makeStrutBetween(`lamp_cord_${sgn > 0 ? 'f' : 'r'}`, [boxHalfW - 0.30 * S, L.winTopY - 0.08 * S, L.winCenterZ + sgn * 0.45 * S], [boxHalfW - 0.30 * S, L.roofY - 0.08 * S, L.winCenterZ + sgn * 0.45 * S], 0.012 * S, matDarkMetal, { parent: chassisPivot });
        chassisPivot.add(lamp, bulb);
    }
    lampGeo.dispose();

    const hatchPivot = markNamedPart(mountPivotAtLocal('serving_hatch_pivot', chassisPivot, [boxHalfW + 0.01 * S, L.winTopY, L.winCenterZ], {
        role: 'serving_awning', order: 'XYZ', axes: ['z'], limitsDeg: { z: [0, 100] }, defaultOpenRatio: openAmount
    }));
    const hatchOpenRad = openAmount * (Math.PI * 0.49);
    const hatchHost = makeOffsetGroup(hatchPivot, 'serving_hatch_offset', { rot: [0, 0, hatchOpenRad] });

    const hatchPanel = makeMesh('serving_hatch_panel', bakeConvexEdgeHighlight(makeRoundedBox(0.055 * S, L.winH + 0.03 * S, L.winLen + 0.04 * S, 0.018 * S, 2, 2.4)), matUpper);
    hatchPanel.position.set(0.018 * S, -L.winH * 0.5, 0);
    hatchHost.add(hatchPanel);

    const stripeCount = 5;
    const stripeZ = (L.winLen + 0.02 * S) / stripeCount;
    for (let i = 0; i < stripeCount; i++) {
        const awStripe = makeMesh(`awning_stripe_${i + 1}`, makeRoundedBox(0.024 * S, 0.16 * S, stripeZ * 0.94, 0.008 * S, 1, 2.4), i % 2 === 0 ? matStripe : matUpper);
        awStripe.position.set(0.046 * S, -L.winH + 0.08 * S, -L.winLen * 0.5 + (i + 0.5) * stripeZ);
        hatchHost.add(awStripe);
    }
    for (let i = 0; i < 4; i++) {
        const zOff = -L.winLen * 0.38 + i * (L.winLen * 0.76 / 3);
        const bulb = makeMesh(`awning_bulb_${i + 1}`, makeSmoothBlob(L.rBulb, { seed: 30 + i }), matWarmBulb, false);
        bulb.position.set(-0.022 * S, -L.winH + 0.09 * S, zOff);
        hatchHost.add(bulb);
    }

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'f' : 'r';
        buildTelescopingPiston(
            `hatch_strut_${tag}`,
            chassisPivot, [boxHalfW - 0.04 * S, L.winTopY - L.winH * 0.80, L.winCenterZ + sgn * (L.winLen * 0.46)],
            hatchHost, [-0.025 * S, -L.winH * 0.38, sgn * (L.winLen * 0.46)],
            [0.018 * S, 0.011 * S],
            { cylinder: matDarkMetal, rod: matStainless },
            { maxStrokeRatio: 2.4 }
        );
    }

    const counterPivot = markNamedPart(mountPivotAtLocal('counter_flap_pivot', chassisPivot, [boxHalfW + 0.014 * S, L.winBotY - 0.06 * S, L.winCenterZ], {
        role: 'serving_counter_flap', order: 'XYZ', axes: ['z'], limitsDeg: { z: [0, 92] }, defaultOpenRatio: openAmount
    }));
    const counterHost = makeOffsetGroup(counterPivot, 'counter_flap_offset', { rot: [0, 0, openAmount * Math.PI * 0.5] });
    const counterShelf = makeMesh('serving_counter_flap', bakeConvexEdgeHighlight(makeRoundedBox(0.042 * S, 0.30 * S, L.winLen - 0.06 * S, 0.014 * S, 2, 2.4)), matWood);
    counterShelf.position.set(0.018 * S, -0.15 * S, 0);
    counterHost.add(counterShelf);

    const openSignFrame = makeMesh('neon_open_frame', makeRoundedBox(0.04 * S, 0.16 * S, 0.42 * S, 0.014 * S, 2, 2.4), matTrim);
    openSignFrame.position.set(boxHalfW + 0.018 * S, L.winTopY + 0.10 * S, L.winCenterZ);
    const openSignBar = makeMesh('neon_open_bar', makeRoundedBox(0.02 * S, 0.07 * S, 0.32 * S, 0.008 * S, 1, 2.6), matNeon, false);
    openSignBar.position.set(boxHalfW + 0.036 * S, L.winTopY + 0.10 * S, L.winCenterZ);
    chassisPivot.add(openSignFrame, openSignBar);

    const sideVent = makeMesh('side_vent_louver', makeRecessedPanel(0.06 * S, 0.36 * S, 0.54 * S, 0.025 * S, 0.035 * S, 0.008 * S, { upAxis: '-x' }), matStainless);
    sideVent.position.set(-boxHalfW - 0.012 * S, L.beltlineY + 0.38 * S, L.rearBoxFrontZ - 0.46 * S);
    chassisPivot.add(sideVent);

    const cageFrame = makeMesh('propane_cage', makeRecessedPanel(0.32 * S, 0.62 * S, 0.56 * S, 0.03 * S, 0.22 * S, 0.012 * S, { upAxis: '-x' }), matDarkMetal);
    cageFrame.position.set(-boxHalfW - 0.14 * S, L.groundClearance + 0.42 * S, L.rearBoxRearZ + 0.48 * S);
    chassisPivot.add(cageFrame);
    const tankGeo = makeLatheProfile([
        [0, 0], [L.rTank, 0], [L.rTank, 0.36 * S], [L.rTank * 0.85, 0.44 * S],
        [L.rTank * 0.32, 0.48 * S], [L.rTank * 0.38, 0.53 * S], [0, 0.53 * S]
    ], 12);
    for (const sgn of [-1, 1]) {
        const tank = makeMesh(`propane_tank_${sgn > 0 ? 'f' : 'r'}`, tankGeo, matStainless);
        tank.position.set(-boxHalfW - 0.14 * S, L.groundClearance + 0.14 * S, L.rearBoxRearZ + 0.48 * S + sgn * 0.145 * S);
        chassisPivot.add(tank);
    }
    tankGeo.dispose();

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const rDoor = makeMesh(`rear_service_door_${tag}`, makeRecessedPanel(0.68 * S, 1.32 * S, 0.06 * S, 0.04 * S, 0.03 * S, 0.01 * S, { upAxis: '-z' }), matUpper);
        rDoor.position.set(sgn * 0.38 * S, L.beltlineY + 0.38 * S, L.rearBoxRearZ - 0.012 * S);
        const rHandle = makeMesh(`rear_door_handle_${tag}`, makeRoundedBox(0.036 * S, 0.14 * S, 0.045 * S, 0.01 * S, 1, 2.4), matDarkMetal);
        rHandle.position.set(sgn * 0.10 * S, L.beltlineY + 0.22 * S, L.rearBoxRearZ - 0.042 * S);
        chassisPivot.add(rDoor, rHandle);
    }
    for (const sgn of [-1, 1]) {
        const railX = -0.78 * S + sgn * 0.16 * S;
        makeStrutBetween(`rear_ladder_rail_${sgn > 0 ? 'l' : 'r'}`, [railX, L.groundClearance + 0.24 * S, L.rearBoxRearZ - 0.07 * S], [railX, L.roofY - 0.04 * S, L.rearBoxRearZ - 0.07 * S], 0.02 * S, matDarkMetal, { parent: chassisPivot });
    }
    for (let i = 0; i < 5; i++) {
        const ry = L.groundClearance + 0.42 * S + i * 0.34 * S;
        makeStrutBetween(`rear_ladder_rung_${i + 1}`, [-0.94 * S, ry, L.rearBoxRearZ - 0.07 * S], [-0.62 * S, ry, L.rearBoxRearZ - 0.07 * S], 0.016 * S, matStainless, { parent: chassisPivot });
    }

    const acUnit = makeMesh('roof_ac_unit', bakeConvexEdgeHighlight(makeRoundedBox(0.76 * S, 0.22 * S, 0.88 * S, 0.05 * S, 2, 2.4)), matUpper);
    acUnit.position.set(-0.34 * S, L.roofY + 0.11 * S, L.rearBoxRearZ + 0.72 * S);
    const exhaustHood = makeMesh('roof_exhaust_hood', bakeConvexEdgeHighlight(makeRoundedBox(0.62 * S, 0.24 * S, 0.54 * S, 0.04 * S, 2, 2.4)), matStainless);
    exhaustHood.position.set(0.36 * S, L.roofY + 0.12 * S, L.rearBoxRearZ + 0.66 * S);
    chassisPivot.add(acUnit, exhaustHood);

    for (const sgn of [-1, 1]) {
        makeStrutBetween(`roof_rail_${sgn > 0 ? 'l' : 'r'}`, [sgn * 0.82 * S, L.roofY + 0.10 * S, L.rearBoxFrontZ - 0.14 * S], [sgn * 0.82 * S, L.roofY + 0.10 * S, L.rearBoxRearZ + 0.14 * S], 0.02 * S, matStainless, { parent: chassisPivot });
        for (const zPost of [L.rearBoxFrontZ - 0.18 * S, L.rearBoxRearZ + 0.18 * S]) {
            makeStrutBetween(`roof_rail_post_${sgn > 0 ? 'l' : 'r'}_${zPost > 0 ? 'f' : 'r'}`, [sgn * 0.82 * S, L.roofY - 0.02 * S, zPost], [sgn * 0.82 * S, L.roofY + 0.10 * S, zPost], 0.018 * S, matDarkMetal, { parent: chassisPivot });
        }
    }

    if (hasRoofTacoSign) {
        const tacoZ = L.winCenterZ + 0.16 * S;
        const tacoBaseY = L.roofY + 0.22 * S;
        const tacoPts = [
            [-0.58 * S, 0], [-0.52 * S, 0.26 * S], [-0.34 * S, 0.44 * S],
            [0, 0.50 * S], [0.34 * S, 0.44 * S], [0.52 * S, 0.26 * S], [0.58 * S, 0]
        ];
        const tacoShellGeo = makeBeveledExtrude(tacoPts, 0.34 * S, 0.03 * S, { axis: 'x', cornerRadius: 0.04 * S, bevelSegments: 2 });
        const tacoShell = makeMesh('roof_taco_shell', bakeConvexEdgeHighlight(tacoShellGeo), matTortilla);
        tacoShell.position.set(0, tacoBaseY, tacoZ);
        chassisPivot.add(tacoShell);
        tacoShellGeo.dispose();

        const beefFill = makeMesh('roof_taco_beef', makeRoundedBox(0.30 * S, 0.16 * S, 0.96 * S, 0.05 * S, 2, 2.2), matBeef);
        beefFill.position.set(0, tacoBaseY + 0.34 * S, tacoZ);
        chassisPivot.add(beefFill);

        for (let i = -2; i <= 2; i++) {
            const lettuce = makeMesh(`roof_taco_lettuce_${i + 2}`, makeSmoothBlob(0.11 * S, { scaleX: 1.4, scaleY: 0.85, scaleZ: 1.1, seed: 50 + i }), matLettuce);
            lettuce.position.set(0, tacoBaseY + 0.44 * S + (i % 2 === 0 ? 0.03 * S : 0), tacoZ + i * 0.21 * S);
            chassisPivot.add(lettuce);
            if (Math.abs(i) <= 1) {
                const tomato = makeMesh(`roof_taco_salsa_${i + 1}`, makeSmoothBlob(0.072 * S, { seed: 70 + i }), matSalsa);
                tomato.position.set(i * 0.05 * S, tacoBaseY + 0.51 * S, tacoZ + i * 0.28 * S);
                chassisPivot.add(tomato);
            }
        }
        for (const sgn of [-1, 1]) {
            makeStrutBetween(`taco_sign_strut_${sgn > 0 ? 'f' : 'r'}`, [0, L.roofY - 0.02 * S, tacoZ + sgn * 0.38 * S], [0, tacoBaseY + 0.08 * S, tacoZ + sgn * 0.34 * S], 0.03 * S, matDarkMetal, { parent: chassisPivot });
        }
    }

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const hlBezel = makeMesh(`headlight_bezel_${tag}`, makeRecessedPanel(0.28 * S, 0.22 * S, 0.07 * S, 0.022 * S, 0.032 * S, 0.01 * S), matTrim);
        hlBezel.position.set(sgn * 0.72 * S, L.groundClearance + 0.46 * S, L.length * 0.5 - 0.01 * S);
        const hlLens = makeMesh(`headlight_lens_${tag}`, makeRoundedBox(0.20 * S, 0.14 * S, 0.026 * S, 0.012 * S, 1, 2.6), matLight, false);
        hlLens.position.set(sgn * 0.72 * S, L.groundClearance + 0.46 * S, L.length * 0.5 + 0.018 * S);
        const tlBezel = makeMesh(`taillight_bezel_${tag}`, makeRecessedPanel(0.22 * S, 0.28 * S, 0.07 * S, 0.02 * S, 0.03 * S, 0.008 * S, { upAxis: '-z' }), matTrim);
        tlBezel.position.set(sgn * 0.80 * S, L.groundClearance + 0.48 * S, -L.length * 0.5 + 0.012 * S);
        const tlLens = makeMesh(`taillight_lens_${tag}`, makeRoundedBox(0.15 * S, 0.20 * S, 0.024 * S, 0.01 * S, 1, 2.6), matTailLight, false);
        tlLens.position.set(sgn * 0.80 * S, L.groundClearance + 0.48 * S, -L.length * 0.5 - 0.018 * S);
        chassisPivot.add(hlBezel, hlLens, tlBezel, tlLens);
    }

    const flareGeo = new THREE.TorusGeometry(L.rWheel + 0.055 * S, 0.038 * S, 6, 14, Math.PI);
    flareGeo.rotateY(Math.PI * 0.5);
    for (const [axleTag, zPos, canSteer] of [['f', L.frontAxleZ, true], ['r', L.rearAxleZ, false]]) {
        makeStrutBetween(`axle_shaft_${axleTag}`, [-L.trackHalfW, L.rWheel, zPos], [L.trackHalfW, L.rWheel, zPos], 0.048 * S, matTrim, { parent: chassisPivot });
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const flare = makeMesh(`fender_flare_${axleTag}${side}`, flareGeo, matTrim);
            flare.position.set(sgn * (L.width * 0.5 + 0.012 * S), L.rWheel, zPos);
            chassisPivot.add(flare);

            const host = canSteer
                ? mountPivotAtLocal(`steer_${axleTag}${side}_pivot`, chassisPivot, [sgn * L.trackHalfW, L.rWheel, zPos], { role: 'wheel_steer', axes: ['y'], limitsDeg: { y: [-30, 30] } })
                : chassisPivot;
            const wPivot = mountPivotAtLocal(`wheel_${axleTag}${side}_pivot`, host, canSteer ? [0, 0, 0] : [sgn * L.trackHalfW, L.rWheel, zPos], { role: 'wheel_roll', axes: ['x'], limitsDeg: { x: [-360, 360] } });
            buildVehicleWheel(`wheel_${axleTag}${side}`, wPivot, { scale: S, wheelR: L.rWheel, tireW: L.tireW, side }, { tire: matTire, rim: matRim, rotor: matRotor, caliper: matCaliper });
        }
    }
    flareGeo.dispose();

    mountSurfaceDecal('decal_side_mural', leftWallNegX, decalMural, [Math.min(L.rearBoxLen * 0.58, 1.56 * S), 0.72 * S], {
        face: '-x', surfaceOffset: 0.005, offsetUV: [0.22 * S, 0.08 * S], conformToSurface: 'auto', parent: chassisPivot
    });
    mountSurfaceDecal('decal_kitchen_menu', kitchenBackSplash, decalMenu, [0.96 * S, 0.48 * S], {
        face: '+x', surfaceOffset: 0.005, offsetUV: [0, 0.06 * S], conformToSurface: 'auto', parent: chassisPivot
    });
    mountSurfaceDecal('decal_rear_plate', rearBumper, decalPlate, [0.34 * S, 0.14 * S], {
        face: '-z', surfaceOffset: 0.005, conformToSurface: 'auto', parent: chassisPivot
    });

    addSocket('driver_seat', chassisPivot, interior?.driverSeatPos || [0.38 * S, L.groundClearance + 0.42 * S, L.doorFrontZ - 0.42 * S], [0, 0, 0], { accepts: ['character_driver'] });
    addSocket('tabletop_center', chassisPivot, [boxHalfW - 0.14 * S, L.winBotY + 0.02 * S, L.winCenterZ + 0.36 * S], [0, Math.PI * 0.5, 0], { accepts: ['pickup', 'prop_small'] });
    addSocket('roof_mount', chassisPivot, [0, L.roofY + 0.04 * S, L.winCenterZ], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addAutoCollider(chassisPivot, { name: 'col_taco_truck_body', type: 'box', parentNode: chassisPivot, layer: 'vehicle' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only',
        rigMetrics: { wheelRadius: Number(L.rWheel.toFixed(4)), wheelbase: Number((L.frontAxleZ - L.rearAxleZ).toFixed(4)) }
    });
}