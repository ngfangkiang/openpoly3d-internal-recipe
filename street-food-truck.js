// Asset: street_food_truck | Pack: vehicle_pack | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16A_wheeled_aircraft | Rig: wheeled_vehicle | Articulated Gourmet Step-Van

export const meta = {
    id: 'street_food_truck',
    name: 'Street Food Truck',
    pack: 'vehicle_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.8, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['driveable_vehicle', 'openable_doors', 'serving_counter', 'street_vendor'],
    sceneTags: ['vehicle', 'truck', 'food_truck', 'street_food', 'culinary', 'stylized_hero'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'taco_fiesta', options: ['taco_fiesta', 'mint_gelato', 'midnight_ramen'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        chassisLength: { type: 'number', group: 'proportion', default: 4.6, min: 4.2, max: 5.2, step: 0.2 },
        hasRoofSign: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Taco Fiesta Transit',
            values: { colorway: 'taco_fiesta', accentColor: '', chassisLength: 4.6, hasRoofSign: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Gelato Van',
            values: { colorway: 'mint_gelato', accentColor: '', chassisLength: 4.2, hasRoofSign: false, openAmount: 0.0, nightMode: false, scale: 0.9 }
        },
        grand_max: {
            label: 'Grand Kitchen Open',
            values: { colorway: 'taco_fiesta', accentColor: '', chassisLength: 5.2, hasRoofSign: true, openAmount: 0.85, nightMode: false, scale: 1.1 }
        },
        night_or_state: {
            label: 'Midnight Ramen Market',
            values: { colorway: 'midnight_ramen', accentColor: '#FF9E2C', chassisLength: 4.8, hasRoofSign: true, openAmount: 0.75, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Gelato Service Pop-Up',
            values: { colorway: 'mint_gelato', accentColor: '#FF3B6B', chassisLength: 4.4, hasRoofSign: false, openAmount: 0.6, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['gourmet_taco_stand', 'patio_bistro_table', 'neon_menu_aframe', 'city_asphalt_road'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeOffsetGroup, mountPivotAtLocal,
        makeWheelWellChassis, buildVehicleGreenhouse, buildArticulatedVehicleDoor,
        buildVehicleSideMirror, buildVehicleWheel, buildVehicleInterior, buildTelescopingPiston,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeBeveledExtrude, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['taco_fiesta', 'mint_gelato', 'midnight_ramen'], 'taco_fiesta');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const chassisLength = clamp(options.chassisLength, 4.2, 5.2, 4.6);
    const hasRoofSign = options.hasRoofSign !== undefined ? Boolean(options.hasRoofSign) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, chassisLength, hasRoofSign, openAmount, nightMode, scale: S });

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
        taco_fiesta: {
            body: '#FFF3DF', stripe: '#D9483B', awningA: '#D9483B', awningB: '#FFF6E5',
            trim: '#2B303A', rim: '#D0D8E0', caliper: '#E63946', wood: '#9C6B3F',
            light: '#FF9E2C', title: 'SOL TACOS', sub: 'FRESH STREET GRILL'
        },
        mint_gelato: {
            body: '#C6EFE4', stripe: '#FF6B8B', awningA: '#FF6B8B', awningB: '#FFF8F0',
            trim: '#303844', rim: '#E2E8F0', caliper: '#FF6B8B', wood: '#B48458',
            light: '#FF8AD4', title: 'LUNA GELATO', sub: 'ARTISAN SCOOPS'
        },
        midnight_ramen: {
            body: '#2C3444', stripe: '#E04E39', awningA: '#C93B4B', awningB: '#F2E5D0',
            trim: '#1C2028', rim: '#B8C4D0', caliper: '#FF9E2C', wood: '#7A4F2B',
            light: '#FF9E2C', title: 'YATAI RAMEN', sub: 'NIGHT BROTH BAR'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.taco_fiesta;
    const lightHex = resolveHex(accentColor, pal.light);

    const len = chassisLength * S;
    const width = 2.08 * S;
    const rWheel = 0.42 * S;
    const frontAxleZ = len * 0.35;
    const rearAxleZ = -len * 0.30;
    const doorFrontZ = frontAxleZ - rWheel - 0.14 * S;
    const doorRearZ = doorFrontZ - 0.86 * S;
    const boxFrontZ = doorRearZ - 0.06 * S;
    const boxRearZ = -len * 0.5 + 0.06 * S;
    const boxLen = boxFrontZ - boxRearZ;
    const boxCenterZ = (boxFrontZ + boxRearZ) * 0.5;
    const serveLen = Math.min(boxLen * 0.64, 1.86 * S);
    const serveCenterZ = boxCenterZ + 0.08 * S;

    const L = strictLayout({
        S,
        length: len,
        width,
        halfW: width * 0.5,
        groundClearance: 0.26 * S,
        beltlineY: 1.04 * S,
        cabRoofY: 1.88 * S,
        boxRoofY: 2.46 * S,
        rWheel,
        tireW: 0.30 * S,
        frontAxleZ,
        rearAxleZ,
        trackHalfW: 0.90 * S,
        doorFrontZ,
        doorRearZ,
        doorBotY: 0.40 * S,
        boxFrontZ,
        boxRearZ,
        boxLen,
        boxCenterZ,
        boxHalfW: width * 0.49,
        serveLen,
        serveCenterZ,
        serveFrontZ: serveCenterZ + serveLen * 0.5,
        serveRearZ: serveCenterZ - serveLen * 0.5,
        serveBotY: 1.12 * S,
        serveTopY: 2.16 * S,
        hasRoofSign: hasRoofSign ? 1 : 0,
        openAmount
    });

    const matBody = makeMat('mat_truck_body', 'primary_surface', {
        color: pal.body, roughness: 0.22, metalness: 0.12, hdrClearcoat: 0.75, weathering: roleProfile.weatheringPreset
    });
    const matStripe = makeMat('mat_truck_stripe', 'primary_surface', {
        color: pal.stripe, roughness: 0.28, metalness: 0.10, hdrClearcoat: 0.55
    });
    const matAwningA = makeMat('mat_awning_a', 'cloth_accent', {
        color: pal.awningA, roughness: 0.74, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matAwningB = makeMat('mat_awning_b', 'cloth_accent', {
        color: pal.awningB, roughness: 0.76, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matTrim = makeMat('mat_truck_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.78, metalness: 0.08, microKind: 'panel_lines'
    });
    const matSteel = makeMat('mat_kitchen_steel', 'metal_hardware', {
        color: '#C2CDD8', roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matChrome = makeMat('mat_truck_chrome', 'metal_hardware', {
        color: '#DCE4EC', roughness: 0.16, metalness: 0.58, hdrMetalness: 0.94
    });
    const matDarkIron = makeMat('mat_truck_iron', 'metal_hardware', {
        color: '#3A414A', roughness: 0.36, metalness: 0.52, hdrMetalness: 0.84
    });
    const matWood = makeMat('mat_serving_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.70, metalness: 0.03, microKind: 'wood'
    });
    const matTire = makeMat('mat_truck_tire', 'secondary_trim', {
        color: '#20242B', roughness: 0.88, metalness: 0.02, microKind: 'rubber', aoAxis: 'radial_x'
    });
    const matRim = makeMat('mat_truck_rim', 'metal_hardware', {
        color: pal.rim, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, aoAxis: 'radial_x'
    });
    const matRotor = makeMat('mat_truck_rotor', 'metal_hardware', {
        color: '#6E7682', roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86, aoAxis: 'radial_x'
    });
    const matCaliper = makeMat('mat_truck_caliper', 'primary_surface', {
        color: pal.caliper, roughness: 0.28, metalness: 0.18, aoAxis: 'radial_x'
    });
    const matGlass = makeMat('mat_truck_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.08, metalness: 0.14, transparent: true, opacity: 0.52, side: THREE.FrontSide, depthWrite: false
    });
    const matHeadlight = makeMat('mat_truck_headlight', 'emissive_core', {
        color: '#FFF6DC', roughness: 0.12, metalness: 0.05,
        emissive: '#FFF6DC', emissiveIntensity: nightMode ? 1.45 : 0.25,
        dayEmissive: '#FFF6DC', dayEmissiveIntensity: 0.25,
        nightEmissive: '#FFF6DC', nightEmissiveIntensity: 1.45, nightUseAccent: false
    });
    const matTaillight = makeMat('mat_truck_taillight', 'emissive_core', {
        color: '#FF2A3C', roughness: 0.14, metalness: 0.05,
        emissive: '#FF2A3C', emissiveIntensity: nightMode ? 1.40 : 0.22,
        dayEmissive: '#FF2A3C', dayEmissiveIntensity: 0.22,
        nightEmissive: '#FF2A3C', nightEmissiveIntensity: 1.40, nightUseAccent: false
    });
    const matNeon = makeMat('mat_truck_neon', 'emissive_core', {
        color: lightHex, roughness: 0.14, metalness: 0.06,
        emissive: lightHex, emissiveIntensity: nightMode ? 1.55 : 0.32,
        dayEmissive: lightHex, dayEmissiveIntensity: 0.32,
        nightEmissive: lightHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const matLiveryDecal = makeCanvasDecal('mat_truck_livery', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = pal.stripe;
        ctx.fillRect(0, h * 0.16, w, h * 0.68);
        ctx.fillStyle = '#FFF6E5';
        ctx.fillRect(0, h * 0.22, w, h * 0.05);
        ctx.fillRect(0, h * 0.73, w, h * 0.05);
        ctx.fillStyle = '#FFF6E5';
        ctx.font = 'bold 74px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(pal.title, w * 0.5, h * 0.45, w * 0.86);
        ctx.font = 'bold 34px sans-serif';
        ctx.fillStyle = '#FFD166';
        ctx.fillText(pal.sub, w * 0.5, h * 0.63, w * 0.82);
    }, { width: 512, height: 256, roughness: 0.35, metalness: 0.04 });

    const matMenuDecal = makeCanvasDecal('mat_truck_menu', (ctx, w, h) => {
        ctx.fillStyle = '#1E242B';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 10;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = '#FFD166';
        ctx.font = 'bold 46px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('TODAY MENU', w * 0.5, 62, w - 40);
        ctx.fillStyle = '#FFF6E5';
        ctx.font = 'bold 28px sans-serif';
        ctx.textAlign = 'left';
        const items = [['SPECIAL COMBO', '$9'], ['CHEF CLASSIC', '$7'], ['CRISPY SIDES', '$4'], ['CRAFT DRINK', '$3']];
        items.forEach(([label, price], idx) => {
            const y = 114 + idx * 34;
            ctx.fillText(label, 28, y, w * 0.66);
            ctx.textAlign = 'right';
            ctx.fillStyle = '#FF9E2C';
            ctx.fillText(price, w - 28, y, w * 0.22);
            ctx.textAlign = 'left';
            ctx.fillStyle = '#FFF6E5';
        });
    }, { width: 512, height: 256, roughness: 0.68, metalness: 0.02, transparent: false });

    const matPlateDecal = makeCanvasDecal('mat_truck_plate', (ctx, w, h) => {
        ctx.fillStyle = '#FFF6E5';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#2B303A';
        ctx.lineWidth = 10;
        ctx.strokeRect(8, 8, w - 16, h - 16);
        ctx.fillStyle = '#D9483B';
        ctx.fillRect(14, 14, w - 28, 34);
        ctx.fillStyle = '#1E242B';
        ctx.font = 'bold 72px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('YUM-308', w * 0.5, h * 0.64, w * 0.84);
    }, { width: 256, height: 128, roughness: 0.32, metalness: 0.12, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.taco_fiesta;
        const lx = rHex(applied.accentColor, p.light);
        if (matByName.mat_truck_body) matByName.mat_truck_body.color.set(p.body);
        if (matByName.mat_truck_stripe) matByName.mat_truck_stripe.color.set(p.stripe);
        if (matByName.mat_awning_a) matByName.mat_awning_a.color.set(p.awningA);
        if (matByName.mat_awning_b) matByName.mat_awning_b.color.set(p.awningB);
        if (matByName.mat_truck_trim) matByName.mat_truck_trim.color.set(p.trim);
        if (matByName.mat_truck_rim) matByName.mat_truck_rim.color.set(p.rim);
        if (matByName.mat_truck_caliper) matByName.mat_truck_caliper.color.set(p.caliper);
        if (matByName.mat_serving_wood) matByName.mat_serving_wood.color.set(p.wood);
        if (matByName.mat_truck_neon) {
            matByName.mat_truck_neon.color.set(lx);
            setDayEmissive(matByName.mat_truck_neon, lx, 0.32);
            setNightEmissive(matByName.mat_truck_neon, lx, 1.55);
        }
    });

    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, 0, 0], {
        role: 'vehicle_chassis', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-5, 5], z: [-5, 5] }
    }));

    const chassisGeo = makeWheelWellChassis({
        length: L.length,
        width: L.width,
        groundClearance: L.groundClearance,
        beltlineY: L.beltlineY,
        hoodSlopeDrop: 0.12 * S,
        trunkSlopeDrop: 0.0,
        hoodLength: Math.max(0.55 * S, L.length * 0.5 - L.doorFrontZ),
        trunkLength: 0.12 * S,
        doorCutout: { zRear: L.doorRearZ, zFront: L.doorFrontZ, botY: L.doorBotY },
        axles: [
            { z: L.frontAxleZ, wheelRadius: L.rWheel, clearance: 0.055 * S, tireWidth: L.tireW },
            { z: L.rearAxleZ, wheelRadius: L.rWheel, clearance: 0.055 * S, tireWidth: L.tireW }
        ]
    });
    chassisPivot.add(markNamedPart(makeMesh('truck_lower_chassis', chassisGeo, matBody)));
    chassisGeo.dispose();

    const frontBumper = makeMesh('front_bumper', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 1.03, 0.18 * S, 0.22 * S, 0.025 * S, 2, 2.4)), matChrome);
    frontBumper.position.set(0, L.groundClearance + 0.10 * S, L.length * 0.5 + 0.03 * S);
    const frontGrille = makeMesh('front_grille', makeRecessedPanel(L.width * 0.56, 0.34 * S, 0.09 * S, 0.032 * S, 0.048 * S, 0.010 * S), matTrim);
    frontGrille.position.set(0, L.groundClearance + 0.44 * S, L.length * 0.5 - 0.01 * S);
    chassisPivot.add(frontBumper, frontGrille);

    for (let i = 0; i < 3; i++) {
        const slat = makeMesh(`grille_slat_${i}`, makeRoundedBox(L.width * 0.46, 0.024 * S, 0.026 * S, 0.006 * S, 1, 2.5), matChrome);
        slat.position.set(0, L.groundClearance + (0.35 + i * 0.09) * S, L.length * 0.5 + 0.015 * S);
        chassisPivot.add(slat);
    }

    const rearBumper = makeMesh('rear_step_bumper', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 1.02, 0.16 * S, 0.24 * S, 0.022 * S, 2, 2.4)), matDarkIron);
    rearBumper.position.set(0, L.groundClearance + 0.09 * S, -L.length * 0.5 - 0.05 * S);
    chassisPivot.add(rearBumper);

    const exhaustGeo = makeLatheProfile([
        [0, 0], [0.038 * S, 0], [0.046 * S, 0.02 * S], [0.046 * S, 0.24 * S], [0.032 * S, 0.24 * S], [0, 0.20 * S]
    ], 10);
    exhaustGeo.rotateX(Math.PI * 0.5);
    const exhaustPipe = makeMesh('exhaust_tailpipe', exhaustGeo, matChrome);
    exhaustPipe.position.set(0.58 * S, L.groundClearance + 0.06 * S, -L.length * 0.5 - 0.06 * S);
    chassisPivot.add(exhaustPipe);
    exhaustGeo.dispose();

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const hlY = L.groundClearance + 0.46 * S;
        const hlBezel = makeMesh(`headlight_bezel_${tag}`, makeRecessedPanel(0.28 * S, 0.20 * S, 0.08 * S, 0.024 * S, 0.036 * S, 0.008 * S), matTrim);
        hlBezel.position.set(sgn * 0.72 * S, hlY, L.length * 0.5 - 0.01 * S);
        const hlLens = makeMesh(`headlight_lens_${tag}`, makeRoundedBox(0.20 * S, 0.12 * S, 0.028 * S, 0.014 * S, 1, 2.6), matHeadlight, false);
        hlLens.position.set(sgn * 0.72 * S, hlY, L.length * 0.5 + 0.018 * S);

        const tlBezel = makeMesh(`taillight_bezel_${tag}`, makeRecessedPanel(0.26 * S, 0.18 * S, 0.07 * S, 0.022 * S, 0.032 * S, 0.007 * S), matTrim);
        tlBezel.rotation.y = Math.PI;
        tlBezel.position.set(sgn * 0.74 * S, L.beltlineY - 0.16 * S, -L.length * 0.5 + 0.012 * S);
        const tlLens = makeMesh(`taillight_lens_${tag}`, makeRoundedBox(0.18 * S, 0.11 * S, 0.026 * S, 0.010 * S, 1, 2.6), matTaillight, false);
        tlLens.position.set(sgn * 0.74 * S, L.beltlineY - 0.16 * S, -L.length * 0.5 - 0.015 * S);
        chassisPivot.add(hlBezel, hlLens, tlBezel, tlLens);
    }

    const gh = buildVehicleGreenhouse('truck_cab_greenhouse', chassisPivot, {
        scale: S,
        beltlineY: L.beltlineY,
        roofY: L.cabRoofY,
        cabinHalfW: L.width * 0.46,
        roofHalfW: L.width * 0.41,
        frontBotZ: L.doorFrontZ,
        frontTopZ: L.doorFrontZ - 0.24 * S,
        rearBotZ: L.doorRearZ,
        rearTopZ: L.doorRearZ,
        openableFrontDoors: true,
        doorFrontZ: L.doorFrontZ,
        doorRearZ: L.doorRearZ
    }, { body: matBody, trim: matTrim, glass: matGlass });

    const cabOpenAmount = openAmount * 0.55;
    for (const side of ['l', 'r']) {
        const door = buildArticulatedVehicleDoor(side, chassisPivot, {
            scale: S,
            greenhouse: gh,
            doorFrontZ: L.doorFrontZ,
            doorRearZ: L.doorRearZ,
            doorBotY: L.doorBotY,
            beltlineY: L.beltlineY,
            bodyHalfW: L.halfW,
            openAmount: cabOpenAmount
        }, { body: matBody, trim: matTrim, interior: matTrim, glass: matGlass, accent: matStripe });
        buildVehicleSideMirror(side, door, { body: matBody, trim: matTrim, glass: matGlass }, { scale: S });
    }

    const interior = buildVehicleInterior(chassisPivot, {
        scale: S,
        width: L.width,
        groundClearance: L.groundClearance,
        beltlineY: L.beltlineY,
        doorFrontZ: L.doorFrontZ,
        seatZ: (L.doorFrontZ + L.doorRearZ) * 0.5 - 0.06 * S,
        hudColor: lightHex
    }, { trim: matTrim });

    const cabOverhangH = L.boxRoofY - L.cabRoofY;
    const cabCap = makeMesh('cab_over_fairing', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.92, cabOverhangH * 0.92, 0.52 * S, 0.08 * S, 2, 2.4, 0.88)), matStripe);
    cabCap.position.set(0, L.cabRoofY + cabOverhangH * 0.44, L.boxFrontZ + 0.18 * S);
    chassisPivot.add(cabCap);

    const wallThick = 0.085 * S;
    const boxH = L.boxRoofY - L.beltlineY;
    const boxMidY = L.beltlineY + boxH * 0.5;

    const leftWall = markNamedPart(makeMesh('kitchen_wall_l', bakeConvexEdgeHighlight(makeRoundedBox(wallThick, boxH, L.boxLen, 0.018 * S, 2, 2.5)), matBody));
    leftWall.position.set(L.boxHalfW - wallThick * 0.5, boxMidY, L.boxCenterZ);
    chassisPivot.add(leftWall);

    const leftStripe = makeMesh('kitchen_stripe_l', makeRoundedBox(0.016 * S, 0.24 * S, L.boxLen * 0.96, 0.006 * S, 1, 2.5), matStripe);
    leftStripe.position.set(L.boxHalfW + 0.008 * S, L.beltlineY + 0.24 * S, L.boxCenterZ);
    chassisPivot.add(leftStripe);

    mountSurfaceDecal('decal_livery_l', leftWall, matLiveryDecal, [L.boxLen * 0.68, 0.72 * S], {
        face: '+x', surfaceOffset: 0.005 * S, offsetUV: [0, 0.12 * S], conformToSurface: 'auto'
    });

    const frontBulkhead = makeMesh('kitchen_bulkhead_front', makeRoundedBox(L.boxHalfW * 2 - 0.02 * S, boxH, wallThick, 0.016 * S, 2, 2.4), matBody);
    frontBulkhead.position.set(0, boxMidY, L.boxFrontZ - wallThick * 0.5);
    const rearWall = markNamedPart(makeMesh('kitchen_wall_rear', bakeConvexEdgeHighlight(makeRoundedBox(L.boxHalfW * 2 - 0.02 * S, boxH, wallThick, 0.018 * S, 2, 2.4)), matBody));
    rearWall.position.set(0, boxMidY, L.boxRearZ + wallThick * 0.5);
    const boxRoof = markNamedPart(makeMesh('kitchen_roof_deck', bakeConvexEdgeHighlight(makeRoundedBox(L.boxHalfW * 2 + 0.02 * S, 0.11 * S, L.boxLen + 0.04 * S, 0.032 * S, 2, 2.4)), matBody));
    boxRoof.position.set(0, L.boxRoofY - 0.04 * S, L.boxCenterZ);
    chassisPivot.add(frontBulkhead, rearWall, boxRoof);

    const serveHeaderH = L.boxRoofY - L.serveTopY;
    const serveHeader = makeMesh('serving_header_beam', makeRoundedBox(wallThick, serveHeaderH, L.boxLen, 0.015 * S, 2, 2.4), matBody);
    serveHeader.position.set(-L.boxHalfW + wallThick * 0.5, L.serveTopY + serveHeaderH * 0.5, L.boxCenterZ);

    const frontPierLen = Math.max(0.18 * S, L.boxFrontZ - L.serveFrontZ);
    const frontPier = makeMesh('serving_pier_front', makeRoundedBox(wallThick, boxH, frontPierLen, 0.015 * S, 2, 2.4), matBody);
    frontPier.position.set(-L.boxHalfW + wallThick * 0.5, boxMidY, L.serveFrontZ + frontPierLen * 0.5);

    const rearPierLen = Math.max(0.18 * S, L.serveRearZ - L.boxRearZ);
    const rearPier = makeMesh('serving_pier_rear', makeRoundedBox(wallThick, boxH, rearPierLen, 0.015 * S, 2, 2.4), matBody);
    rearPier.position.set(-L.boxHalfW + wallThick * 0.5, boxMidY, L.boxRearZ + rearPierLen * 0.5);

    const sillH = L.serveBotY - L.beltlineY + 0.04 * S;
    const serveSill = makeMesh('serving_sill_trim', makeRoundedBox(wallThick + 0.03 * S, sillH, L.serveLen + 0.04 * S, 0.012 * S, 1, 2.5), matSteel);
    serveSill.position.set(-L.boxHalfW + wallThick * 0.42, L.beltlineY + sillH * 0.5 - 0.02 * S, L.serveCenterZ);
    chassisPivot.add(serveHeader, frontPier, rearPier, serveSill);

    const kitchenBackWall = makeMesh('kitchen_inner_backsplash', makeRoundedBox(0.05 * S, boxH * 0.88, L.boxLen * 0.90, 0.01 * S, 1, 2.4), matSteel);
    kitchenBackWall.position.set(0.28 * S, boxMidY - 0.02 * S, L.boxCenterZ);
    const innerCounter = makeMesh('kitchen_inner_counter', makeRoundedBox(0.68 * S, 0.08 * S, L.serveLen * 0.96, 0.012 * S, 1, 2.5), matSteel);
    innerCounter.position.set(-L.boxHalfW + 0.42 * S, L.serveBotY + 0.02 * S, L.serveCenterZ);
    const grillBase = makeMesh('kitchen_flat_grill', makeRoundedBox(0.46 * S, 0.14 * S, 0.72 * S, 0.016 * S, 2, 2.4), matDarkIron);
    grillBase.position.set(-0.02 * S, L.serveBotY + 0.11 * S, L.serveCenterZ - 0.26 * S);
    const innerHood = makeMesh('kitchen_inner_hood', makeRoundedBox(0.52 * S, 0.24 * S, 0.96 * S, 0.02 * S, 2, 2.4, 0.78), matSteel);
    innerHood.position.set(0.0 * S, L.serveTopY - 0.18 * S, L.serveCenterZ - 0.22 * S);
    const innerLightStrip = makeMesh('kitchen_interior_led', makeRoundedBox(0.045 * S, 0.035 * S, L.serveLen * 0.84, 0.008 * S, 1, 2.6), matNeon, false);
    innerLightStrip.position.set(-L.boxHalfW + 0.22 * S, L.serveTopY - 0.05 * S, L.serveCenterZ);
    chassisPivot.add(kitchenBackWall, innerCounter, grillBase, innerHood, innerLightStrip);

    const bottleGeo = makeLatheProfile([
        [0, 0], [0.032 * S, 0], [0.034 * S, 0.12 * S], [0.014 * S, 0.16 * S], [0.008 * S, 0.21 * S], [0, 0.21 * S]
    ], 10);
    for (let i = 0; i < 3; i++) {
        const bottle = makeMesh(`condiment_bottle_${i}`, bottleGeo, i === 0 ? matStripe : (i === 1 ? matNeon : matAwningB));
        bottle.position.set(-L.boxHalfW + 0.24 * S, L.serveBotY + 0.055 * S, L.serveCenterZ + (0.42 + i * 0.11) * S);
        chassisPivot.add(bottle);
    }
    bottleGeo.dispose();

    const hatchH = L.serveTopY - L.serveBotY;
    const hatchPivot = markNamedPart(mountPivotAtLocal('hatch_pivot', chassisPivot, [-L.boxHalfW, L.serveTopY, L.serveCenterZ], {
        role: 'serving_hatch', order: 'XYZ', axes: ['z'], limitsDeg: { z: [-102, 0] }, defaultOpenRatio: openAmount
    }));
    const hatchHost = makeOffsetGroup(hatchPivot, 'hatch_offset', { rot: [0, 0, -openAmount * Math.PI * 0.53] });

    const hatchPanel = markNamedPart(makeMesh('serving_hatch_panel', bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, hatchH, L.serveLen - 0.02 * S, 0.016 * S, 2, 2.4)), matBody));
    hatchPanel.position.set(-0.018 * S, -hatchH * 0.5, 0);
    const hatchStripe = makeMesh('serving_hatch_stripe', makeRoundedBox(0.018 * S, 0.22 * S, L.serveLen - 0.08 * S, 0.006 * S, 1, 2.5), matStripe);
    hatchStripe.position.set(-0.056 * S, -hatchH * 0.52, 0);
    const hatchHandle = makeMesh('serving_hatch_handle', makeRoundedBox(0.045 * S, 0.035 * S, 0.34 * S, 0.008 * S, 1, 2.5), matChrome);
    hatchHandle.position.set(-0.062 * S, -hatchH + 0.09 * S, 0);
    hatchHost.add(hatchPanel, hatchStripe, hatchHandle);

    mountSurfaceDecal('decal_hatch_menu', hatchPanel, matMenuDecal, [L.serveLen * 0.72, hatchH * 0.64], {
        face: '+x', surfaceOffset: 0.005 * S, conformToSurface: 'auto'
    });

    for (const [pTag, zOff] of [['f', L.serveLen * 0.44], ['r', -L.serveLen * 0.44]]) {
        buildTelescopingPiston(
            `hatch_piston_${pTag}`,
            chassisPivot,
            [-L.boxHalfW + 0.09 * S, L.serveBotY + 0.24 * S, L.serveCenterZ + zOff],
            hatchHost,
            [0.012 * S, -hatchH * 0.56, zOff],
            [0.018 * S, 0.011 * S],
            { cylinder: matDarkIron, rod: matChrome },
            { maxStrokeRatio: 2.35 }
        );
    }

    const counterDepth = 0.32 * S;
    const counterPivot = markNamedPart(mountPivotAtLocal('counter_pivot', chassisPivot, [-L.boxHalfW - 0.012 * S, L.serveBotY, L.serveCenterZ], {
        role: 'folding_counter', order: 'XYZ', axes: ['z'], limitsDeg: { z: [-95, 0] }, defaultOpenRatio: openAmount
    }));
    const counterHost = makeOffsetGroup(counterPivot, 'counter_offset', { rot: [0, 0, -openAmount * Math.PI * 0.5] });
    const counterBoard = markNamedPart(makeMesh('folding_counter_board', bakeConvexEdgeHighlight(makeRoundedBox(0.045 * S, counterDepth, L.serveLen * 0.94, 0.012 * S, 2, 2.5)), matWood));
    counterBoard.position.set(-0.022 * S, -counterDepth * 0.5, 0);
    counterHost.add(counterBoard);

    const awningSegs = 6;
    const awningSegLen = (L.serveLen + 0.14 * S) / awningSegs;
    for (let i = 0; i < awningSegs; i++) {
        const zSeg = L.serveCenterZ - (L.serveLen + 0.14 * S) * 0.5 + (i + 0.5) * awningSegLen;
        const slat = makeMesh(`awning_stripe_${i}`, makeRoundedBox(0.24 * S, 0.055 * S, awningSegLen - 0.006 * S, 0.012 * S, 1, 2.4), i % 2 === 0 ? matAwningA : matAwningB);
        slat.position.set(-L.boxHalfW - 0.09 * S, L.boxRoofY - 0.12 * S, zSeg);
        slat.rotation.z = 0.32;
        chassisPivot.add(slat);
    }

    const menuFrame = makeMesh('side_menu_board_frame', makeRecessedPanel(0.055 * S, 0.68 * S, 0.78 * S, 0.036 * S, 0.022 * S, 0.008 * S, { upAxis: '+x' }), matWood);
    menuFrame.position.set(L.boxHalfW + 0.022 * S, L.beltlineY + 0.68 * S, L.boxRearZ + 0.62 * S);
    chassisPivot.add(menuFrame);
    mountSurfaceDecal('decal_side_menu', menuFrame, matMenuDecal, [0.66 * S, 0.56 * S], {
        face: '+x', surfaceOffset: 0.005 * S, conformToSurface: 'auto'
    });

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const rDoor = makeMesh(`rear_cargo_door_${tag}`, makeRecessedPanel(L.boxHalfW * 0.86, boxH * 0.84, 0.06 * S, 0.045 * S, 0.025 * S, 0.008 * S), matBody);
        rDoor.rotation.y = Math.PI;
        rDoor.position.set(sgn * L.boxHalfW * 0.48, boxMidY - 0.02 * S, L.boxRearZ - 0.015 * S);
        const lockBar = makeMesh(`rear_lock_bar_${tag}`, makeRoundedBox(0.026 * S, boxH * 0.76, 0.032 * S, 0.006 * S, 1, 2.5), matChrome);
        lockBar.position.set(sgn * 0.12 * S, boxMidY - 0.02 * S, L.boxRearZ - 0.048 * S);
        chassisPivot.add(rDoor, lockBar);
    }

    const rearPlate = makeMesh('rear_license_plate', makeRoundedBox(0.38 * S, 0.18 * S, 0.022 * S, 0.006 * S, 1, 2.5), matTrim);
    rearPlate.position.set(0, L.groundClearance + 0.34 * S, -L.length * 0.5 - 0.01 * S);
    chassisPivot.add(rearPlate);
    mountSurfaceDecal('decal_rear_plate', rearPlate, matPlateDecal, [0.35 * S, 0.16 * S], {
        face: '-z', surfaceOffset: 0.0045 * S, conformToSurface: 'auto'
    });

    const tankGeo = makeLatheProfile([
        [0, 0], [0.13 * S, 0], [0.145 * S, 0.05 * S], [0.145 * S, 0.44 * S],
        [0.10 * S, 0.52 * S], [0.055 * S, 0.55 * S], [0.055 * S, 0.60 * S], [0, 0.60 * S]
    ], 12);
    const propaneTank = makeMesh('rear_propane_tank', tankGeo, matSteel);
    propaneTank.position.set(-0.62 * S, L.groundClearance + 0.18 * S, -L.length * 0.5 - 0.16 * S);
    const tankCage = makeMesh('rear_propane_cage', makeRoundedBox(0.36 * S, 0.46 * S, 0.32 * S, 0.016 * S, 1, 2.4), matDarkIron);
    tankCage.position.set(-0.62 * S, L.groundClearance + 0.42 * S, -L.length * 0.5 - 0.14 * S);
    chassisPivot.add(propaneTank, tankCage);
    tankGeo.dispose();

    const acUnit = makeMesh('roof_ac_condenser', bakeConvexEdgeHighlight(makeRoundedBox(0.84 * S, 0.24 * S, 0.72 * S, 0.04 * S, 2, 2.4)), matSteel);
    acUnit.position.set(0.18 * S, L.boxRoofY + 0.12 * S, L.boxRearZ + 0.66 * S);
    const exhaustVent = makeMesh('roof_exhaust_hood', bakeConvexEdgeHighlight(makeRoundedBox(0.64 * S, 0.30 * S, 0.58 * S, 0.03 * S, 2, 2.4, 0.82)), matChrome);
    exhaustVent.position.set(-0.28 * S, L.boxRoofY + 0.15 * S, L.boxCenterZ + 0.36 * S);
    chassisPivot.add(acUnit, exhaustVent);

    let roofSignMesh = null;
    if (hasRoofSign) {
        const signBaseY = L.boxRoofY + 0.05 * S;
        for (const zOff of [-0.52 * S, 0.52 * S]) {
            makeStrutBetween(
                `roof_sign_strut_${zOff > 0 ? 'f' : 'r'}`,
                [-0.12 * S, signBaseY - 0.04 * S, L.boxCenterZ + zOff],
                [-0.12 * S, signBaseY + 0.28 * S, L.boxCenterZ + zOff],
                0.032 * S,
                matDarkIron,
                { parent: chassisPivot }
            );
        }
        const signFrame = markNamedPart(makeMesh('rooftop_hero_sign', bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.56 * S, 1.48 * S, 0.042 * S, 2, 2.4)), matStripe));
        signFrame.position.set(-0.12 * S, signBaseY + 0.52 * S, L.boxCenterZ);
        const signNeonTop = makeMesh('rooftop_sign_neon_top', makeRoundedBox(0.21 * S, 0.045 * S, 1.42 * S, 0.012 * S, 1, 2.6), matNeon, false);
        signNeonTop.position.set(-0.12 * S, signBaseY + 0.80 * S, L.boxCenterZ);
        const signNeonBot = makeMesh('rooftop_sign_neon_bot', makeRoundedBox(0.21 * S, 0.045 * S, 1.42 * S, 0.012 * S, 1, 2.6), matNeon, false);
        signNeonBot.position.set(-0.12 * S, signBaseY + 0.24 * S, L.boxCenterZ);

        const mascotPts = [[-0.24 * S, -0.06 * S], [0.24 * S, -0.06 * S], [0.20 * S, 0.14 * S], [0, 0.24 * S], [-0.20 * S, 0.14 * S]];
        const mascotGeo = makeBeveledExtrude(mascotPts, 0.16 * S, 0.025 * S, { axis: 'x', cornerRadius: 0.04 * S });
        const mascot = makeMesh('rooftop_food_emblem', mascotGeo, matNeon);
        mascot.position.set(-0.12 * S, signBaseY + 0.94 * S, L.boxCenterZ);
        mascotGeo.dispose();

        chassisPivot.add(signFrame, signNeonTop, signNeonBot, mascot);
        mountSurfaceDecal('decal_roof_sign_r', signFrame, matLiveryDecal, [1.34 * S, 0.44 * S], {
            face: '-x', surfaceOffset: 0.005 * S, conformToSurface: 'auto'
        });
        mountSurfaceDecal('decal_roof_sign_l', signFrame, matLiveryDecal, [1.34 * S, 0.44 * S], {
            face: '+x', surfaceOffset: 0.005 * S, conformToSurface: 'auto'
        });
        roofSignMesh = signFrame;
    }

    const flareGeo = new THREE.TorusGeometry(L.rWheel + 0.058 * S, 0.040 * S, 6, 14, Math.PI);
    flareGeo.rotateY(Math.PI * 0.5);
    for (const [axleTag, zPos, canSteer] of [['f', L.frontAxleZ, true], ['r', L.rearAxleZ, false]]) {
        makeStrutBetween(`axle_shaft_${axleTag}`, [-L.trackHalfW, L.rWheel, zPos], [L.trackHalfW, L.rWheel, zPos], 0.048 * S, matDarkIron, { parent: chassisPivot });
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const flare = makeMesh(`fender_flare_${axleTag}${side}`, flareGeo, matTrim);
            flare.position.set(sgn * (L.halfW + 0.012 * S), L.rWheel, zPos);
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

    addSocket('driver_seat', chassisPivot, interior?.driverSeatPos || [0.40 * S, L.groundClearance + 0.42 * S, (L.doorFrontZ + L.doorRearZ) * 0.5], [0, 0, 0], {
        accepts: ['character_driver']
    });
    addSocket('counter_slot_1', counterHost, [-0.048 * S, -counterDepth * 0.5, 0.36 * S], [0, -Math.PI * 0.5, 0], {
        accepts: ['prop_small', 'pickup']
    });
    addSocket('counter_slot_2', counterHost, [-0.048 * S, -counterDepth * 0.5, -0.36 * S], [0, -Math.PI * 0.5, 0], {
        accepts: ['prop_small', 'pickup']
    });
    addSocket('roof_mount', chassisPivot, [0, L.boxRoofY + 0.02 * S, L.boxCenterZ], [0, 0, 0], {
        accepts: ['prop_small']
    });

    addAutoCollider(chassisPivot, { name: 'col_food_truck_body', type: 'box', parentNode: chassisPivot, layer: 'vehicle' });
    if (roofSignMesh) {
        addAutoCollider(roofSignMesh, { name: 'col_food_truck_sign', type: 'box', parentNode: chassisPivot, layer: 'vehicle' });
    }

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