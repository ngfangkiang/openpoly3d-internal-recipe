// Asset: urban_touring_sedan | Pack: vehicle_pack | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16A_wheeled_aircraft | Rig: wheeled_vehicle | Style: stylized_hero
// Features: Arch-cutout 3-box sedan chassis, openable L/R doors, LHD cabin, sunroof, 512px plates, optional roof rack

export const meta = {
    id: 'urban_touring_sedan',
    name: 'Urban Touring Sedan',
    pack: 'vehicle_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.35, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['driveable_vehicle', 'openable_doors'],
    sceneTags: ['vehicle', 'sedan', 'car', 'city', 'commuter', 'stylized_hero'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'silver_metallic', options: ['silver_metallic', 'midnight_blue', 'crimson_sport', 'pearl_white'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        chassisLength: { type: 'number', group: 'proportion', default: 4.08, min: 3.76, max: 4.36, step: 0.15 },
        hasRoofRack: { type: 'boolean', group: 'structure', default: false },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Silver Touring', values: { colorway: 'silver_metallic', accentColor: '', chassisLength: 4.08, hasRoofRack: false, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Commuter', values: { colorway: 'pearl_white', accentColor: '', chassisLength: 3.76, hasRoofRack: false, openAmount: 0.0, nightMode: false, scale: 0.9 } },
        grand_max: { label: 'Grand Tourer Open', values: { colorway: 'midnight_blue', accentColor: '', chassisLength: 4.36, hasRoofRack: true, openAmount: 0.8, nightMode: false, scale: 1.1 } },
        night_or_state: { label: 'Night Executive', values: { colorway: 'midnight_blue', accentColor: '#00E5FF', chassisLength: 4.08, hasRoofRack: true, openAmount: 0.0, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Crimson Sport Rack', values: { colorway: 'crimson_sport', accentColor: '#FF9E2C', chassisLength: 4.21, hasRoofRack: true, openAmount: 0.5, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['city_asphalt_road', 'urban_suv_crossover', 'compact_city_hatchback', 'ev_charging_station'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeWheelWellChassis,
        buildVehicleGreenhouse, buildArticulatedVehicleDoor, buildVehicleSideMirror,
        buildVehicleWheel, buildVehicleInterior,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['silver_metallic', 'midnight_blue', 'crimson_sport', 'pearl_white'], 'silver_metallic');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const chassisLength = clamp(options.chassisLength, 3.76, 4.36, 4.08);
    const hasRoofRack = Boolean(options.hasRoofRack);
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, chassisLength, hasRoofRack, openAmount, nightMode, scale: S });

    inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: '16A_wheeled_aircraft', rigClass: 'wheeled_vehicle',
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        silver_metallic: { body: '#C7D1DC', trim: '#232830', interior: '#3B404A', rim: '#D2DCE6', caliper: '#D93848', light: '#EAF6FF' },
        midnight_blue: { body: '#24477A', trim: '#1D222A', interior: '#4A3C31', rim: '#CBD5E0', caliper: '#FF9E2C', light: '#00E5FF' },
        crimson_sport: { body: '#C43242', trim: '#1E2229', interior: '#2E323B', rim: '#D4A24C', caliper: '#FFBE0B', light: '#FFF3D6' },
        pearl_white: { body: '#EEF3F8', trim: '#262C35', interior: '#4E433A', rim: '#BCC7D4', caliper: '#2F6FD6', light: '#E6F7FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.silver_metallic;
    const lightHex = resolveHex(accentColor, pal.light);

    const L = strictLayout({
        S,
        length: chassisLength * S,
        width: 1.92 * S,
        groundClearance: 0.20 * S,
        beltlineY: 0.88 * S,
        roofY: 1.58 * S,
        rWheel: 0.39 * S,
        tireW: 0.28 * S,
        frontAxleZ: chassisLength * 0.305 * S,
        rearAxleZ: -chassisLength * 0.305 * S,
        trackHalfW: 0.84 * S,
        doorFrontZ: 0.66 * S,
        doorRearZ: -0.22 * S,
        frontTopZ: 0.24 * S,
        rearBotZ: -1.14 * S,
        rearTopZ: -0.78 * S,
        hasRoofRack
    });

    const matBody = makeMat('mat_sedan_body', 'primary_surface', {
        color: pal.body, roughness: 0.20, metalness: 0.16, hdrClearcoat: 0.85, hdrClearcoatRoughness: 0.08
    });
    const matTrim = makeMat('mat_sedan_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.78, metalness: 0.05, microKind: 'panel_lines'
    });
    const matInterior = makeMat('mat_sedan_interior', 'cloth_accent', {
        color: pal.interior, roughness: 0.84, metalness: 0.02, microKind: 'leather'
    });
    const matTire = makeMat('mat_sedan_tire', 'secondary_trim', {
        color: '#1E2228', roughness: 0.88, metalness: 0.02, microKind: 'rubber', aoAxis: 'radial_x'
    });
    const matRim = makeMat('mat_sedan_rim', 'metal_hardware', {
        color: pal.rim, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, aoAxis: 'radial_x'
    });
    const matRotor = makeMat('mat_sedan_rotor', 'metal_hardware', {
        color: '#6E7682', roughness: 0.34, metalness: 0.54, hdrMetalness: 0.85, aoAxis: 'radial_x'
    });
    const matCaliper = makeMat('mat_sedan_caliper', 'primary_surface', {
        color: pal.caliper, roughness: 0.28, metalness: 0.22, aoAxis: 'radial_x'
    });
    const matChrome = makeMat('mat_sedan_chrome', 'metal_hardware', {
        color: '#D8E1EA', roughness: 0.16, metalness: 0.58, hdrMetalness: 0.94
    });
    const matGlass = makeMat('mat_sedan_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.08, metalness: 0.15, transparent: true, opacity: 0.52, side: THREE.FrontSide, depthWrite: false
    });
    const matLight = makeMat('mat_sedan_headlight', 'emissive_core', {
        color: lightHex, roughness: 0.12, metalness: 0.05,
        emissive: lightHex, emissiveIntensity: nightMode ? 1.5 : 0.3,
        dayEmissive: lightHex, dayEmissiveIntensity: 0.3, nightEmissive: lightHex, nightEmissiveIntensity: 1.5, nightUseAccent: true
    });
    const matTailLight = makeMat('mat_sedan_taillight', 'emissive_core', {
        color: '#FF2A3C', roughness: 0.14, metalness: 0.05,
        emissive: '#FF2A3C', emissiveIntensity: nightMode ? 1.45 : 0.25,
        dayEmissive: '#FF2A3C', dayEmissiveIntensity: 0.25, nightEmissive: '#FF2A3C', nightEmissiveIntensity: 1.45, nightUseAccent: false
    });

    const matPlate = makeCanvasDecal('mat_sedan_plate', (ctx, w, h) => {
        ctx.fillStyle = '#F3F6FA';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#2252A3';
        ctx.fillRect(0, 0, w * 0.14, h);
        ctx.strokeStyle = '#1E242C';
        ctx.lineWidth = 10;
        ctx.strokeRect(5, 5, w - 10, h - 10);
        ctx.fillStyle = '#F5C443';
        ctx.beginPath();
        ctx.arc(w * 0.07, h * 0.38, h * 0.16, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#181D24';
        ctx.font = 'bold 82px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('OPD 408', w * 0.57, h * 0.54, w * 0.76);
    }, { width: 512, height: 160, roughness: 0.42, metalness: 0.08, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.silver_metallic;
        const lx = rHex(applied.accentColor, p.light);
        if (matByName.mat_sedan_body) matByName.mat_sedan_body.color.set(p.body);
        if (matByName.mat_sedan_trim) matByName.mat_sedan_trim.color.set(p.trim);
        if (matByName.mat_sedan_interior) matByName.mat_sedan_interior.color.set(p.interior);
        if (matByName.mat_sedan_rim) matByName.mat_sedan_rim.color.set(p.rim);
        if (matByName.mat_sedan_caliper) matByName.mat_sedan_caliper.color.set(p.caliper);
        if (matByName.mat_sedan_headlight) {
            matByName.mat_sedan_headlight.color.set(lx);
            setDayEmissive(matByName.mat_sedan_headlight, lx, 0.3);
            setNightEmissive(matByName.mat_sedan_headlight, lx, 1.5);
        }
    });

    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, 0, 0], {
        role: 'vehicle_chassis', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-6, 6], z: [-6, 6] }
    }));

    const chassisGeo = makeWheelWellChassis({
        length: L.length,
        width: L.width,
        groundClearance: L.groundClearance,
        beltlineY: L.beltlineY,
        hoodSlopeDrop: 0.14 * S,
        trunkSlopeDrop: 0.08 * S,
        hoodLength: L.length * 0.27,
        trunkLength: L.length * 0.21,
        doorCutout: { zRear: L.doorRearZ, zFront: L.doorFrontZ, botY: L.groundClearance + 0.14 * S },
        axles: [
            { z: L.frontAxleZ, wheelRadius: L.rWheel, clearance: 0.052 * S, tireWidth: L.tireW },
            { z: L.rearAxleZ, wheelRadius: L.rWheel, clearance: 0.052 * S, tireWidth: L.tireW }
        ]
    });
    chassisPivot.add(markNamedPart(makeMesh('sedan_lower_chassis', chassisGeo, matBody)));
    chassisGeo.dispose();

    // Front fascia: chin splitter, recessed grille, chrome slats, emblem, license plate, fog lights
    const frontZ = L.length * 0.5;
    const splitter = makeMesh('front_splitter', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.96, 0.06 * S, 0.22 * S, 0.014 * S, 2, 2.5)), matTrim);
    splitter.position.set(0, L.groundClearance + 0.024 * S, frontZ - 0.04 * S);
    const grille = makeMesh('front_grille', makeRecessedPanel(L.width * 0.54, 0.21 * S, 0.08 * S, 0.022 * S, 0.042 * S, 0.008 * S), matTrim);
    grille.position.set(0, L.groundClearance + 0.26 * S, frontZ - 0.01 * S);
    const slatGeo = makeRoundedBox(L.width * 0.48, 0.016 * S, 0.028 * S, 0.005 * S, 1, 2.4);
    const slatTop = makeMesh('grille_slat_top', slatGeo, matChrome);
    slatTop.position.set(0, L.groundClearance + 0.295 * S, frontZ + 0.012 * S);
    const slatBot = makeMesh('grille_slat_bot', slatGeo, matChrome);
    slatBot.position.set(0, L.groundClearance + 0.225 * S, frontZ + 0.012 * S);
    slatGeo.dispose();
    const emblem = makeMesh('front_emblem', makeRoundedBox(0.095 * S, 0.068 * S, 0.026 * S, 0.018 * S, 2, 2.4), matChrome);
    emblem.position.set(0, L.groundClearance + 0.26 * S, frontZ + 0.022 * S);
    const frontPlateBase = makeMesh('front_plate_base', makeRoundedBox(0.42 * S, 0.115 * S, 0.024 * S, 0.006 * S, 1, 2.4), matTrim);
    frontPlateBase.position.set(0, L.groundClearance + 0.125 * S, frontZ + 0.024 * S);
    chassisPivot.add(splitter, grille, slatTop, slatBot, emblem, frontPlateBase);
    mountSurfaceDecal('front_plate_decal', frontPlateBase, matPlate, [0.39 * S, 0.10 * S], { face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: chassisPivot });

    // Hood creases & windshield wipers
    const creaseGeo = makeRoundedBox(0.055 * S, 0.018 * S, L.length * 0.22, 0.008 * S, 1, 2.4);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const crease = makeMesh(`hood_crease_${tag}`, creaseGeo, matBody);
        crease.position.set(sgn * 0.44 * S, L.beltlineY - 0.045 * S, L.doorFrontZ + L.length * 0.12);
        crease.rotation.x = 0.095;
        chassisPivot.add(crease);
    }
    creaseGeo.dispose();

    const wiperGeo = makeRoundedBox(0.46 * S, 0.018 * S, 0.024 * S, 0.006 * S, 1, 2.4);
    const wiperL = makeMesh('wiper_l', wiperGeo, matTrim);
    wiperL.position.set(0.24 * S, L.beltlineY + 0.02 * S, L.doorFrontZ + 0.02 * S);
    wiperL.rotation.y = -0.08;
    const wiperR = makeMesh('wiper_r', wiperGeo, matTrim);
    wiperR.position.set(-0.28 * S, L.beltlineY + 0.02 * S, L.doorFrontZ + 0.02 * S);
    wiperR.rotation.y = -0.05;
    wiperGeo.dispose();
    chassisPivot.add(wiperL, wiperR);

    // Greenhouse, openable front doors, mirrors, and LHD cabin interior
    const gh = buildVehicleGreenhouse('sedan_greenhouse', chassisPivot, {
        scale: S, beltlineY: L.beltlineY, roofY: L.roofY,
        cabinHalfW: L.width * 0.445, roofHalfW: L.width * 0.365,
        frontBotZ: L.doorFrontZ, frontTopZ: L.frontTopZ,
        rearBotZ: L.rearBotZ, rearTopZ: L.rearTopZ,
        openableFrontDoors: true, doorFrontZ: L.doorFrontZ, doorRearZ: L.doorRearZ
    }, { body: matBody, trim: matTrim, glass: matGlass });

    for (const side of ['l', 'r']) {
        const door = buildArticulatedVehicleDoor(side, chassisPivot, {
            scale: S, greenhouse: gh, doorFrontZ: L.doorFrontZ, doorRearZ: L.doorRearZ,
            doorBotY: L.groundClearance + 0.14 * S, beltlineY: L.beltlineY, bodyHalfW: L.width * 0.5, openAmount
        }, { body: matBody, trim: matTrim, interior: matInterior, glass: matGlass });
        buildVehicleSideMirror(side, door, { body: matBody, trim: matTrim, glass: matGlass }, { scale: S });
    }

    const interior = buildVehicleInterior(chassisPivot, {
        scale: S, width: L.width, groundClearance: L.groundClearance, beltlineY: L.beltlineY,
        doorFrontZ: L.doorFrontZ, hudColor: lightHex
    }, { trim: matTrim, interior: matInterior });

    // Side rocker skirts, rear passenger door handles, and asymmetric fuel flap + front tow cover
    const skirtGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.065 * S, 0.085 * S, (L.frontAxleZ - L.rearAxleZ) - L.rWheel * 2.15, 0.016 * S, 2, 2.4));
    const handleGeo = makeRoundedBox(0.032 * S, 0.028 * S, 0.13 * S, 0.008 * S, 1, 2.4);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const skirt = makeMesh(`side_skirt_${tag}`, skirtGeo, matTrim);
        skirt.position.set(sgn * (L.width * 0.5 - 0.015 * S), L.groundClearance + 0.055 * S, 0);
        const rearHandle = makeMesh(`rear_door_handle_${tag}`, handleGeo, matChrome);
        rearHandle.position.set(sgn * (L.width * 0.5 + 0.008 * S), L.beltlineY - 0.12 * S, L.doorRearZ - 0.56 * S);
        chassisPivot.add(skirt, rearHandle);
    }
    skirtGeo.dispose();
    handleGeo.dispose();

    const fuelDoor = makeMesh('fuel_door_l', makeRoundedBox(0.016 * S, 0.13 * S, 0.15 * S, 0.014 * S, 1, 2.4), matTrim);
    fuelDoor.position.set(L.width * 0.5 + 0.004 * S, L.beltlineY - 0.16 * S, L.rearAxleZ - 0.14 * S);
    const towCover = makeMesh('front_tow_cover_l', makeRoundedBox(0.075 * S, 0.065 * S, 0.018 * S, 0.010 * S, 1, 2.4), matTrim);
    towCover.position.set(0.56 * S, L.groundClearance + 0.14 * S, frontZ + 0.008 * S);
    chassisPivot.add(fuelDoor, towCover);

    // Panoramic sunroof, centered shark-fin antenna, and optional roof rack
    const sunroofFrame = makeMesh('roof_sunroof_frame', makeRoundedBox(L.width * 0.58, 0.018 * S, 0.72 * S, 0.014 * S, 1, 2.4), matTrim);
    sunroofFrame.position.set(0, L.roofY + 0.024 * S, -0.22 * S);
    const sunroofGlass = makeMesh('roof_sunroof_glass', makeRoundedBox(L.width * 0.52, 0.016 * S, 0.66 * S, 0.010 * S, 1, 2.4), matGlass, false);
    sunroofGlass.position.set(0, L.roofY + 0.032 * S, -0.22 * S);
    const antenna = makeMesh('roof_sharkfin_antenna', bakeConvexEdgeHighlight(makeRoundedBox(0.042 * S, 0.078 * S, 0.16 * S, 0.012 * S, 2, 2.4, 0.45)), matBody);
    antenna.position.set(0, L.roofY + 0.052 * S, L.rearTopZ + 0.12 * S);
    chassisPivot.add(sunroofFrame, sunroofGlass, antenna);

    if (L.hasRoofRack) {
        const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.042 * S, 0.038 * S, 0.94 * S, 0.010 * S, 2, 2.4));
        const footGeo = makeRoundedBox(0.048 * S, 0.055 * S, 0.08 * S, 0.008 * S, 1, 2.4);
        const barGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.68, 0.028 * S, 0.068 * S, 0.008 * S, 2, 2.4));
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const rx = sgn * (L.width * 0.315);
            const rail = makeMesh(`roof_rail_${tag}`, railGeo, matChrome);
            rail.position.set(rx, L.roofY + 0.078 * S, -0.24 * S);
            chassisPivot.add(rail);
            for (const [fTag, fz] of [['f', 0.10 * S], ['r', -0.58 * S]]) {
                const foot = makeMesh(`roof_rack_foot_${fTag}${tag}`, footGeo, matTrim);
                foot.position.set(rx, L.roofY + 0.045 * S, fz);
                chassisPivot.add(foot);
            }
        }
        for (const [bTag, bz] of [['f', 0.06 * S], ['r', -0.54 * S]]) {
            const bar = makeMesh(`roof_crossbar_${bTag}`, barGeo, matTrim);
            bar.position.set(0, L.roofY + 0.102 * S, bz);
            chassisPivot.add(bar);
        }
        railGeo.dispose();
        footGeo.dispose();
        barGeo.dispose();
    }

    // Headlights, fog lights, taillights, rear lightbar, trunk lip spoiler, rear plate, diffuser & dual exhausts
    const rearZ = -L.length * 0.5;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const hlY = L.beltlineY - 0.21 * S;
        const hlBezel = makeMesh(`headlight_bezel_${tag}`, makeRecessedPanel(0.36 * S, 0.13 * S, 0.08 * S, 0.020 * S, 0.036 * S, 0.008 * S), matTrim);
        hlBezel.position.set(sgn * 0.64 * S, hlY, frontZ - 0.012 * S);
        const hlLens = makeMesh(`headlight_lens_${tag}`, makeRoundedBox(0.29 * S, 0.072 * S, 0.026 * S, 0.010 * S, 1, 2.6), matLight, false);
        hlLens.position.set(sgn * 0.64 * S, hlY, frontZ + 0.016 * S);
        const fogPod = makeMesh(`foglight_${tag}`, makeRoundedBox(0.14 * S, 0.058 * S, 0.032 * S, 0.012 * S, 1, 2.4), matLight, false);
        fogPod.position.set(sgn * 0.68 * S, L.groundClearance + 0.17 * S, frontZ + 0.008 * S);

        const tlY = L.beltlineY - 0.17 * S;
        const tlBezel = makeMesh(`taillight_bezel_${tag}`, makeRecessedPanel(0.38 * S, 0.125 * S, 0.07 * S, 0.018 * S, 0.030 * S, 0.006 * S), matTrim);
        tlBezel.rotation.y = Math.PI;
        tlBezel.position.set(sgn * 0.62 * S, tlY, rearZ + 0.012 * S);
        const tlLens = makeMesh(`taillight_lens_${tag}`, makeRoundedBox(0.31 * S, 0.072 * S, 0.024 * S, 0.008 * S, 1, 2.6), matTailLight, false);
        tlLens.position.set(sgn * 0.62 * S, tlY, rearZ - 0.016 * S);
        chassisPivot.add(hlBezel, hlLens, fogPod, tlBezel, tlLens);
    }

    const rearLightbar = makeMesh('rear_lightbar', makeRoundedBox(L.width * 0.56, 0.032 * S, 0.024 * S, 0.006 * S, 1, 2.4), matTailLight, false);
    rearLightbar.position.set(0, L.beltlineY - 0.165 * S, rearZ - 0.012 * S);
    const trunkSpoiler = makeMesh('trunk_lip_spoiler', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.84, 0.042 * S, 0.11 * S, 0.012 * S, 2, 2.5)), matTrim);
    trunkSpoiler.position.set(0, L.beltlineY - 0.055 * S, rearZ + 0.09 * S);
    const rearPlateBase = makeMesh('rear_plate_base', makeRoundedBox(0.42 * S, 0.115 * S, 0.024 * S, 0.006 * S, 1, 2.4), matTrim);
    rearPlateBase.position.set(0, L.groundClearance + 0.28 * S, rearZ - 0.014 * S);
    const diffuser = makeMesh('rear_diffuser', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.94, 0.13 * S, 0.18 * S, 0.016 * S, 2, 2.5)), matTrim);
    diffuser.position.set(0, L.groundClearance + 0.065 * S, rearZ + 0.02 * S);
    chassisPivot.add(rearLightbar, trunkSpoiler, rearPlateBase, diffuser);
    mountSurfaceDecal('rear_plate_decal', rearPlateBase, matPlate, [0.39 * S, 0.10 * S], { face: '-z', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: chassisPivot });

    const exhaustGeo = makeLatheProfile([
        [0, 0], [0.042 * S, 0], [0.042 * S, 0.15 * S], [0.032 * S, 0.15 * S], [0.032 * S, 0.04 * S], [0, 0.04 * S]
    ], 10);
    exhaustGeo.rotateX(Math.PI * 0.5);
    for (const sgn of [-1, 1]) {
        const pipe = makeMesh(`exhaust_tip_${sgn > 0 ? 'l' : 'r'}`, exhaustGeo, matChrome);
        pipe.position.set(sgn * 0.52 * S, L.groundClearance + 0.068 * S, rearZ - 0.055 * S);
        chassisPivot.add(pipe);
    }
    exhaustGeo.dispose();

    // Axles, fender flares, steerable front wheels, and driven rear wheels
    const flareGeo = new THREE.TorusGeometry(L.rWheel + 0.054 * S, 0.034 * S, 6, 14, Math.PI);
    flareGeo.rotateY(Math.PI * 0.5);
    for (const [axleTag, zPos, canSteer] of [['f', L.frontAxleZ, true], ['r', L.rearAxleZ, false]]) {
        makeStrutBetween(`axle_shaft_${axleTag}`, [-L.trackHalfW, L.rWheel, zPos], [L.trackHalfW, L.rWheel, zPos], 0.042 * S, matTrim, { parent: chassisPivot });
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const flare = makeMesh(`fender_flare_${axleTag}${side}`, flareGeo, matTrim);
            flare.position.set(sgn * (L.width * 0.5 + 0.010 * S), L.rWheel, zPos);
            chassisPivot.add(flare);

            const host = canSteer
                ? mountPivotAtLocal(`steer_${axleTag}${side}_pivot`, chassisPivot, [sgn * L.trackHalfW, L.rWheel, zPos], {
                    role: 'wheel_steer', axes: ['y'], limitsDeg: { y: [-32, 32] }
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

    // Sockets & analytical collider
    addSocket('driver_seat', chassisPivot, interior?.driverSeatPos || [0.36 * S, L.groundClearance + 0.35 * S, 0.02 * S], [0, 0, 0], {
        accepts: ['character_driver']
    });
    addSocket('roof_cargo', chassisPivot, [0, L.roofY + (L.hasRoofRack ? 0.12 : 0.04) * S, -0.24 * S], [0, 0, 0], {
        accepts: ['prop_small']
    });
    addAutoCollider(chassisPivot, { name: 'col_sedan_body', type: 'box', parentNode: chassisPivot, layer: 'vehicle' });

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