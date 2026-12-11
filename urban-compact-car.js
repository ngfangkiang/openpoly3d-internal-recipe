// Asset: urban_compact_car | Pack: vehicle_pack | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16A_wheeled_aircraft | Rig: wheeled_vehicle | Urban 5-door compact hatchback
// Features: Wheel-well chassis, openable LHD cabin & doors, radial-AO 5-spoke wheels, roof rack & 512px plates

export const meta = {
    id: 'urban_compact_car',
    name: 'Urban Compact Car',
    pack: 'vehicle_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.2, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['driveable_vehicle', 'openable_doors'],
    sceneTags: ['vehicle', 'car', 'compact', 'hatchback', 'urban', 'city', 'stylized_hero'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'mint_commuter', options: ['mint_commuter', 'sunset_coral', 'midnight_ev', 'taxi_amber'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        chassisLength: { type: 'number', group: 'proportion', default: 3.72, min: 3.48, max: 4.04, step: 0.14 },
        hasRoofRack: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Mint Commuter', values: { colorway: 'mint_commuter', accentColor: '', chassisLength: 3.72, hasRoofRack: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Micro City Hatch', values: { colorway: 'sunset_coral', accentColor: '', chassisLength: 3.48, hasRoofRack: false, openAmount: 0.0, nightMode: false, scale: 0.9 } },
        grand_max: { label: 'City Taxi Open', values: { colorway: 'taxi_amber', accentColor: '', chassisLength: 4.04, hasRoofRack: true, openAmount: 0.75, nightMode: false, scale: 1.1 } },
        night_or_state: { label: 'Midnight EV', values: { colorway: 'midnight_ev', accentColor: '#00E5FF', chassisLength: 3.86, hasRoofRack: true, openAmount: 0.0, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Coral Sport Open', values: { colorway: 'sunset_coral', accentColor: '#FF9E2C', chassisLength: 3.72, hasRoofRack: false, openAmount: 0.5, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['city_delivery_van', 'urban_ev_charging_station', 'city_asphalt_crosswalk', 'urban_commuter_scooter'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeCanvasDecal, mountSurfaceDecal, mountPivotAtLocal,
        makeWheelWellChassis, buildVehicleGreenhouse, buildArticulatedVehicleDoor,
        buildVehicleSideMirror, buildVehicleWheel, buildVehicleInterior,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeStrutBetween,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['mint_commuter', 'sunset_coral', 'midnight_ev', 'taxi_amber'], 'mint_commuter');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const chassisLength = clamp(options.chassisLength, 3.48, 4.04, 3.72);
    const hasRoofRack = options.hasRoofRack !== undefined ? Boolean(options.hasRoofRack) : true;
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
        mint_commuter: { body: '#58B8A2', roof: '#F4F1E8', trim: '#282E38', rim: '#C8D2DC', caliper: '#E63946', light: '#E6FAFF', bag: '#D97B48' },
        sunset_coral: { body: '#E05A4F', roof: '#242933', trim: '#22262E', rim: '#D4A24C', caliper: '#FFBE0B', light: '#FFF2D6', bag: '#3A6B7C' },
        midnight_ev: { body: '#2E394B', roof: '#1C222D', trim: '#191D24', rim: '#9AA8B8', caliper: '#00E5FF', light: '#00E5FF', bag: '#4A586E' },
        taxi_amber: { body: '#F2B632', roof: '#FFF6E5', trim: '#252A34', rim: '#C2CDD8', caliper: '#C93B4B', light: '#FFF4CC', bag: '#5A3A22' }
    };
    const pal = PALETTES[colorway] || PALETTES.mint_commuter;
    const lightHex = resolveHex(accentColor, pal.light);

    const L = strictLayout({
        S,
        length: chassisLength * S,
        width: 1.84 * S,
        groundClearance: 0.21 * S,
        beltlineY: 0.87 * S,
        roofY: 1.59 * S,
        rWheel: 0.38 * S,
        tireW: 0.27 * S,
        frontAxleZ: chassisLength * 0.305 * S,
        rearAxleZ: -chassisLength * 0.305 * S,
        trackHalfW: 0.81 * S,
        doorFrontZ: chassisLength * 0.165 * S,
        doorRearZ: -chassisLength * 0.085 * S,
        doorBotY: 0.35 * S,
        frontTopZ: chassisLength * 0.065 * S,
        rearBotZ: -chassisLength * 0.415 * S,
        rearTopZ: -chassisLength * 0.305 * S,
        hasRoofRack
    });

    const matBody = makeMat('mat_car_body', 'primary_surface', { color: pal.body, roughness: 0.22, metalness: 0.14, hdrClearcoat: 0.82 });
    const matRoof = makeMat('mat_car_roof', 'primary_surface', { color: pal.roof, roughness: 0.26, metalness: 0.10, hdrClearcoat: 0.72 });
    const matTrim = makeMat('mat_car_trim', 'secondary_trim', { color: pal.trim, roughness: 0.80, metalness: 0.05, microKind: 'carbon_weave' });
    const matTire = makeMat('mat_car_tire', 'secondary_trim', { color: '#1F232A', roughness: 0.88, metalness: 0.02, microKind: 'rubber', aoAxis: 'radial_x' });
    const matRim = makeMat('mat_car_rim', 'metal_hardware', { color: pal.rim, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, aoAxis: 'radial_x' });
    const matRotor = makeMat('mat_car_rotor', 'metal_hardware', { color: '#6E7682', roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86, aoAxis: 'radial_x' });
    const matCaliper = makeMat('mat_car_caliper', 'primary_surface', { color: pal.caliper, roughness: 0.28, metalness: 0.20, aoAxis: 'radial_x' });
    const matChrome = makeMat('mat_car_chrome', 'metal_hardware', { color: '#D6DFE8', roughness: 0.18, metalness: 0.58, hdrMetalness: 0.92 });
    const matGlass = makeMat('mat_car_glass', 'glass_clear', { color: '#8FD3F4', roughness: 0.08, metalness: 0.14, transparent: true, opacity: 0.54, side: THREE.FrontSide, depthWrite: false });
    const matCargoBag = makeMat('mat_cargo_bag', 'cloth_accent', { color: pal.bag, roughness: 0.76, metalness: 0.02, microKind: 'cloth_fold' });
    const matLight = makeMat('mat_car_light', 'emissive_core', {
        color: lightHex, roughness: 0.12, metalness: 0.05,
        emissive: lightHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: lightHex, dayEmissiveIntensity: 0.28, nightEmissive: lightHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matTailLight = makeMat('mat_car_taillight', 'emissive_core', {
        color: '#FF2A3C', roughness: 0.14, metalness: 0.05,
        emissive: '#FF2A3C', emissiveIntensity: nightMode ? 1.45 : 0.25,
        dayEmissive: '#FF2A3C', dayEmissiveIntensity: 0.25, nightEmissive: '#FF2A3C', nightEmissiveIntensity: 1.45, nightUseAccent: false
    });
    const matAmber = makeMat('mat_car_amber', 'emissive_core', {
        color: '#FF9E2C', roughness: 0.16, metalness: 0.05,
        emissive: '#FF9E2C', emissiveIntensity: nightMode ? 1.15 : 0.20,
        dayEmissive: '#FF9E2C', dayEmissiveIntensity: 0.20, nightEmissive: '#FF9E2C', nightEmissiveIntensity: 1.15, nightUseAccent: false
    });

    const matPlateDecal = makeCanvasDecal('mat_plate_decal', (ctx, w, h) => {
        ctx.fillStyle = '#F5F7FA';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#2F6FD6';
        ctx.fillRect(0, 0, Math.round(w * 0.13), h);
        ctx.fillStyle = '#FFBE0B';
        ctx.beginPath();
        ctx.arc(Math.round(w * 0.065), Math.round(h * 0.36), Math.round(h * 0.14), 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#252A34';
        ctx.lineWidth = Math.max(4, Math.round(h * 0.05));
        ctx.strokeRect(4, 4, w - 8, h - 8);
        ctx.fillStyle = '#1E232B';
        ctx.font = `900 ${Math.round(h * 0.56)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('CTY 204', w * 0.56, h * 0.54, w * 0.78);
    }, { width: 512, height: 160, roughness: 0.36, metalness: 0.08 });

    const matBadgeDecal = makeCanvasDecal('mat_badge_decal', (ctx, w, h) => {
        ctx.fillStyle = '#222834';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#D6DFE8';
        ctx.lineWidth = 14;
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = '#58B8A2';
        ctx.beginPath();
        ctx.moveTo(w * 0.5, h * 0.22);
        ctx.lineTo(w * 0.72, h * 0.68);
        ctx.lineTo(w * 0.5, h * 0.56);
        ctx.lineTo(w * 0.28, h * 0.68);
        ctx.closePath();
        ctx.fill();
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.22, metalness: 0.35 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.mint_commuter;
        const lx = rHex(applied.accentColor, p.light);
        if (matByName.mat_car_body) matByName.mat_car_body.color.set(p.body);
        if (matByName.mat_car_roof) matByName.mat_car_roof.color.set(p.roof);
        if (matByName.mat_car_rim) matByName.mat_car_rim.color.set(p.rim);
        if (matByName.mat_car_caliper) matByName.mat_car_caliper.color.set(p.caliper);
        if (matByName.mat_cargo_bag) matByName.mat_cargo_bag.color.set(p.bag);
        if (matByName.mat_car_light) {
            matByName.mat_car_light.color.set(lx);
            setDayEmissive(matByName.mat_car_light, lx, 0.28);
            setNightEmissive(matByName.mat_car_light, lx, 1.55);
        }
    });

    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, 0, 0], {
        role: 'vehicle_chassis', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-6, 6], z: [-6, 6] }
    }));

    const chassisGeo = makeWheelWellChassis({
        length: L.length, width: L.width, groundClearance: L.groundClearance, beltlineY: L.beltlineY,
        hoodSlopeDrop: 0.09 * S, trunkSlopeDrop: 0.03 * S,
        hoodLength: L.length * 0.24, trunkLength: L.length * 0.11,
        doorCutout: { zRear: L.doorRearZ, zFront: L.doorFrontZ, botY: L.doorBotY },
        axles: [
            { z: L.frontAxleZ, wheelRadius: L.rWheel, clearance: 0.052 * S, tireWidth: L.tireW },
            { z: L.rearAxleZ, wheelRadius: L.rWheel, clearance: 0.052 * S, tireWidth: L.tireW }
        ]
    });
    chassisPivot.add(markNamedPart(makeMesh('car_lower_chassis', chassisGeo, matBody)));
    chassisGeo.dispose();

    const frontBumper = makeMesh('front_bumper_lip', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.96, 0.09 * S, 0.20 * S, 0.022 * S, 2, 2.5)), matTrim);
    frontBumper.position.set(0, L.groundClearance + 0.04 * S, L.length * 0.5 - 0.03 * S);
    const frontGrille = makeMesh('front_lower_grille', makeRecessedPanel(L.width * 0.54, 0.20 * S, 0.08 * S, 0.022 * S, 0.042 * S, 0.008 * S), matTrim);
    frontGrille.position.set(0, L.groundClearance + 0.21 * S, L.length * 0.5 - 0.008 * S);
    const grilleBar = makeMesh('front_grille_chrome_bar', makeRoundedBox(L.width * 0.48, 0.026 * S, 0.03 * S, 0.008 * S, 1, 2.4), matChrome);
    grilleBar.position.set(0, L.groundClearance + 0.34 * S, L.length * 0.5 + 0.012 * S);
    const hoodCrease = makeMesh('hood_sculpt_dome', makeRoundedBox(L.width * 0.58, 0.042 * S, L.length * 0.20, 0.016 * S, 2, 2.5, 0.92), matBody);
    hoodCrease.position.set(0, L.beltlineY - 0.045 * S, L.frontAxleZ + 0.06 * S);
    hoodCrease.rotation.x = 0.085;
    chassisPivot.add(frontBumper, frontGrille, grilleBar, hoodCrease);

    const frontPlate = makeMesh('license_plate_front', makeRoundedBox(0.36 * S, 0.115 * S, 0.026 * S, 0.006 * S, 1, 2.4), matTrim);
    frontPlate.position.set(0, L.groundClearance + 0.16 * S, L.length * 0.5 + 0.024 * S);
    chassisPivot.add(frontPlate);
    mountSurfaceDecal('plate_decal_front', frontPlate, matPlateDecal, [0.33 * S, 0.10 * S], { face: '+z', surfaceOffset: 0.0045 });

    const badgeGeo = makeLatheProfile([[0, 0], [0.056 * S, 0], [0.056 * S, 0.014 * S], [0.048 * S, 0.020 * S], [0, 0.020 * S]], 14);
    badgeGeo.rotateX(Math.PI * 0.5);
    const frontBadge = makeMesh('hood_emblem_disc', badgeGeo, matChrome);
    frontBadge.position.set(0, L.groundClearance + 0.43 * S, L.length * 0.5 + 0.006 * S);
    chassisPivot.add(frontBadge);
    mountSurfaceDecal('badge_decal_front', frontBadge, matBadgeDecal, [0.088 * S, 0.088 * S], { face: '+z', shape: 'circle', surfaceOffset: 0.0045 });

    const rearBadge = makeMesh('hatch_emblem_disc', badgeGeo, matChrome);
    rearBadge.rotation.y = Math.PI;
    rearBadge.position.set(0, L.beltlineY - 0.12 * S, -L.length * 0.5 - 0.004 * S);
    chassisPivot.add(rearBadge);
    mountSurfaceDecal('badge_decal_rear', rearBadge, matBadgeDecal, [0.088 * S, 0.088 * S], { face: '-z', shape: 'circle', surfaceOffset: 0.0045 });
    badgeGeo.dispose();

    const rearDiffuser = makeMesh('rear_diffuser', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.94, 0.14 * S, 0.18 * S, 0.018 * S, 2, 2.5)), matTrim);
    rearDiffuser.position.set(0, L.groundClearance + 0.065 * S, -L.length * 0.5 + 0.02 * S);
    const rearGarnish = makeMesh('rear_trim_garnish', makeRoundedBox(L.width * 0.56, 0.068 * S, 0.036 * S, 0.010 * S, 1, 2.4), matTrim);
    rearGarnish.position.set(0, L.beltlineY - 0.12 * S, -L.length * 0.5 + 0.004 * S);
    const rearPlate = makeMesh('license_plate_rear', makeRoundedBox(0.36 * S, 0.115 * S, 0.026 * S, 0.006 * S, 1, 2.4), matTrim);
    rearPlate.position.set(0, L.groundClearance + 0.25 * S, -L.length * 0.5 - 0.012 * S);
    chassisPivot.add(rearDiffuser, rearGarnish, rearPlate);
    mountSurfaceDecal('plate_decal_rear', rearPlate, matPlateDecal, [0.33 * S, 0.10 * S], { face: '-z', surfaceOffset: 0.0045 });

    const exhaustGeo = makeLatheProfile([[0, 0], [0.034 * S, 0], [0.040 * S, 0.02 * S], [0.040 * S, 0.14 * S], [0.026 * S, 0.14 * S], [0, 0.12 * S]], 10);
    exhaustGeo.rotateX(Math.PI * 0.5);
    for (const sgn of [-1, 1]) {
        const pipe = makeMesh(`exhaust_tip_${sgn > 0 ? 'l' : 'r'}`, exhaustGeo, matChrome);
        pipe.position.set(sgn * 0.48 * S, L.groundClearance + 0.065 * S, -L.length * 0.5 - 0.045 * S);
        chassisPivot.add(pipe);
    }
    exhaustGeo.dispose();

    const gh = buildVehicleGreenhouse('car_greenhouse', chassisPivot, {
        scale: S, beltlineY: L.beltlineY, roofY: L.roofY,
        cabinHalfW: L.width * 0.45, roofHalfW: L.width * 0.38,
        frontBotZ: L.doorFrontZ, frontTopZ: L.frontTopZ,
        rearBotZ: L.rearBotZ, rearTopZ: L.rearTopZ,
        openableFrontDoors: true, doorFrontZ: L.doorFrontZ, doorRearZ: L.doorRearZ
    }, { body: matRoof, trim: matTrim, glass: matGlass });

    for (const side of ['l', 'r']) {
        const door = buildArticulatedVehicleDoor(side, chassisPivot, {
            scale: S, greenhouse: gh, doorFrontZ: L.doorFrontZ, doorRearZ: L.doorRearZ,
            doorBotY: L.doorBotY, beltlineY: L.beltlineY, bodyHalfW: L.width * 0.5, openAmount
        }, { body: matBody, trim: matTrim, interior: matTrim, glass: matGlass });
        buildVehicleSideMirror(side, door, { body: matRoof, trim: matTrim, glass: matGlass }, { scale: S });
    }

    const interior = buildVehicleInterior(chassisPivot, {
        scale: S, width: L.width, groundClearance: L.groundClearance,
        beltlineY: L.beltlineY, doorFrontZ: L.doorFrontZ, hudColor: lightHex
    }, { trim: matTrim, interior: matTrim, body: matBody, hardware: matChrome });

    const hatchSpoiler = makeMesh('rear_hatch_spoiler', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.76, 0.055 * S, 0.22 * S, 0.016 * S, 2, 2.5)), matTrim);
    hatchSpoiler.position.set(0, L.roofY - 0.018 * S, L.rearTopZ - 0.075 * S);
    hatchSpoiler.rotation.x = 0.14;
    const chmsl = makeMesh('rear_brake_strip', makeRoundedBox(0.34 * S, 0.024 * S, 0.024 * S, 0.006 * S, 1, 2.4), matTailLight, false);
    chmsl.position.set(0, L.roofY - 0.028 * S, L.rearTopZ - 0.18 * S);
    const wiperArm = makeMesh('rear_wiper_arm', makeRoundedBox(0.28 * S, 0.022 * S, 0.024 * S, 0.006 * S, 1, 2.2), matTrim);
    wiperArm.position.set(0.11 * S, L.beltlineY + 0.075 * S, L.rearBotZ - 0.015 * S);
    wiperArm.rotation.z = 0.16;
    const sharkFin = makeMesh('roof_sharkfin_antenna', makeRoundedBox(0.044 * S, 0.085 * S, 0.18 * S, 0.014 * S, 2, 2.4, 0.45), matTrim);
    sharkFin.position.set(0, L.roofY + 0.036 * S, L.rearTopZ + 0.13 * S);
    chassisPivot.add(hatchSpoiler, chmsl, wiperArm, sharkFin);

    const chargeBezel = makeMesh('charge_port_bezel', makeRecessedPanel(0.032 * S, 0.14 * S, 0.17 * S, 0.016 * S, 0.014 * S, 0.006 * S, { upAxis: '+x' }), matTrim);
    chargeBezel.position.set(L.width * 0.5 - 0.004 * S, L.beltlineY - 0.15 * S, L.rearAxleZ - 0.16 * S);
    const chargeLed = makeMesh('charge_port_led', makeRoundedBox(0.018 * S, 0.048 * S, 0.022 * S, 0.004 * S, 1, 2.2), matLight, false);
    chargeLed.position.set(L.width * 0.5 + 0.006 * S, L.beltlineY - 0.15 * S, L.rearAxleZ - 0.11 * S);
    chassisPivot.add(chargeBezel, chargeLed);

    const skirtLen = Math.max(0.45 * S, (L.frontAxleZ - L.rearAxleZ) - (L.rWheel * 2 + 0.18 * S));
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const skirt = makeMesh(`side_skirt_${tag}`, makeRoundedBox(0.075 * S, 0.085 * S, skirtLen, 0.018 * S, 2, 2.4), matTrim);
        skirt.position.set(sgn * (L.width * 0.5 - 0.01 * S), L.groundClearance + 0.05 * S, (L.frontAxleZ + L.rearAxleZ) * 0.5);

        const hlY = L.beltlineY - 0.19 * S;
        const hlBezel = makeMesh(`headlight_bezel_${tag}`, makeRecessedPanel(0.32 * S, 0.16 * S, 0.08 * S, 0.022 * S, 0.038 * S, 0.008 * S), matTrim);
        hlBezel.position.set(sgn * 0.60 * S, hlY, L.length * 0.5 - 0.012 * S);
        const hlLens = makeMesh(`headlight_lens_${tag}`, makeRoundedBox(0.24 * S, 0.092 * S, 0.028 * S, 0.012 * S, 1, 2.6), matLight, false);
        hlLens.position.set(sgn * 0.60 * S, hlY, L.length * 0.5 + 0.016 * S);
        const turnLamp = makeMesh(`turn_signal_${tag}`, makeRoundedBox(0.075 * S, 0.042 * S, 0.024 * S, 0.008 * S, 1, 2.4), matAmber, false);
        turnLamp.position.set(sgn * 0.74 * S, hlY - 0.02 * S, L.length * 0.5 + 0.012 * S);
        const fogPod = makeMesh(`fog_light_pod_${tag}`, makeRoundedBox(0.16 * S, 0.075 * S, 0.045 * S, 0.014 * S, 1, 2.4), matTrim);
        fogPod.position.set(sgn * 0.64 * S, L.groundClearance + 0.16 * S, L.length * 0.5 + 0.002 * S);

        const tlBezel = makeMesh(`taillight_bezel_${tag}`, makeRecessedPanel(0.32 * S, 0.17 * S, 0.07 * S, 0.020 * S, 0.032 * S, 0.008 * S), matTrim);
        tlBezel.rotation.y = Math.PI;
        tlBezel.position.set(sgn * 0.60 * S, L.beltlineY - 0.13 * S, -L.length * 0.5 + 0.012 * S);
        const tlLens = makeMesh(`taillight_lens_${tag}`, makeRoundedBox(0.24 * S, 0.105 * S, 0.026 * S, 0.010 * S, 1, 2.6), matTailLight, false);
        tlLens.position.set(sgn * 0.60 * S, L.beltlineY - 0.13 * S, -L.length * 0.5 - 0.016 * S);
        const reflector = makeMesh(`rear_reflector_${tag}`, makeRoundedBox(0.18 * S, 0.038 * S, 0.022 * S, 0.006 * S, 1, 2.4), matTailLight, false);
        reflector.position.set(sgn * 0.62 * S, L.groundClearance + 0.16 * S, -L.length * 0.5 - 0.014 * S);

        chassisPivot.add(skirt, hlBezel, hlLens, turnLamp, fogPod, tlBezel, tlLens, reflector);
    }

    if (L.hasRoofRack) {
        const rackLen = Math.max(0.76 * S, (L.frontTopZ - L.rearTopZ) * 0.72);
        const rackMidZ = (L.frontTopZ + L.rearTopZ) * 0.5 + 0.04 * S;
        const railHalfX = L.width * 0.31;
        const railY = L.roofY + 0.068 * S;

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const rail = makeMesh(`roof_rail_${tag}`, makeRoundedBox(0.042 * S, 0.036 * S, rackLen, 0.010 * S, 2, 2.4), matTrim);
            rail.position.set(sgn * railHalfX, railY, rackMidZ);
            chassisPivot.add(rail);
            for (const [fTag, zOff] of [['f', rackLen * 0.38], ['r', -rackLen * 0.38]]) {
                const foot = makeMesh(`roof_rail_foot_${tag}${fTag}`, makeRoundedBox(0.048 * S, 0.088 * S, 0.085 * S, 0.010 * S, 1, 2.2), matTrim);
                foot.position.set(sgn * railHalfX, L.roofY + 0.028 * S, rackMidZ + zOff);
                chassisPivot.add(foot);
            }
        }
        for (const [cTag, zOff] of [['f', rackLen * 0.30], ['r', -rackLen * 0.30]]) {
            const bar = makeMesh(`roof_crossbar_${cTag}`, makeRoundedBox(railHalfX * 2.04, 0.028 * S, 0.056 * S, 0.008 * S, 1, 2.4), matChrome);
            bar.position.set(0, railY + 0.018 * S, rackMidZ + zOff);
            chassisPivot.add(bar);
        }
        const cargoBag = makeMesh('roof_cargo_duffel', makeRoundedBox(0.46 * S, 0.21 * S, rackLen * 0.72, 0.055 * S, 2, 2.4, 0.94), matCargoBag);
        cargoBag.position.set(-0.18 * S, railY + 0.115 * S, rackMidZ - 0.02 * S);
        cargoBag.rotation.y = 0.04;
        const utilityCase = makeMesh('roof_utility_case', bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.14 * S, rackLen * 0.64, 0.024 * S, 2, 2.4)), matTrim);
        utilityCase.position.set(0.26 * S, railY + 0.088 * S, rackMidZ + 0.02 * S);
        chassisPivot.add(cargoBag, utilityCase);
        for (const [sIdx, zOff] of [[1, rackLen * 0.16], [2, -rackLen * 0.18]]) {
            const strap = makeMesh(`roof_cargo_strap_${sIdx}`, makeRoundedBox(0.48 * S, 0.224 * S, 0.036 * S, 0.006 * S, 1, 2.2), matTrim);
            strap.position.set(-0.18 * S, railY + 0.115 * S, rackMidZ + zOff);
            chassisPivot.add(strap);
        }
    }

    const flareGeo = new THREE.TorusGeometry(L.rWheel + 0.052 * S, 0.036 * S, 6, 14, Math.PI);
    flareGeo.rotateY(Math.PI * 0.5);
    for (const [axleTag, zPos, canSteer] of [['f', L.frontAxleZ, true], ['r', L.rearAxleZ, false]]) {
        makeStrutBetween(`axle_shaft_${axleTag}`, [-L.trackHalfW, L.rWheel, zPos], [L.trackHalfW, L.rWheel, zPos], 0.042 * S, matTrim, { parent: chassisPivot });
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const flare = makeMesh(`fender_flare_${axleTag}${side}`, flareGeo, matTrim);
            flare.position.set(sgn * (L.width * 0.5 + 0.010 * S), L.rWheel, zPos);
            chassisPivot.add(flare);

            const host = canSteer
                ? mountPivotAtLocal(`steer_${axleTag}${side}_pivot`, chassisPivot, [sgn * L.trackHalfW, L.rWheel, zPos], { role: 'wheel_steer', axes: ['y'], limitsDeg: { y: [-32, 32] } })
                : chassisPivot;
            const wPivot = mountPivotAtLocal(`wheel_${axleTag}${side}_pivot`, host, canSteer ? [0, 0, 0] : [sgn * L.trackHalfW, L.rWheel, zPos], { role: 'wheel_roll', axes: ['x'], limitsDeg: { x: [-360, 360] } });
            buildVehicleWheel(`wheel_${axleTag}${side}`, wPivot, { scale: S, wheelR: L.rWheel, tireW: L.tireW, side, spokeCount: 5 }, { tire: matTire, rim: matRim, rotor: matRotor, caliper: matCaliper });
        }
    }
    flareGeo.dispose();

    addSocket('driver_seat', chassisPivot, interior?.driverSeatPos || [0.34 * S, L.groundClearance + 0.34 * S, 0.02 * S], [0, 0, 0], { accepts: ['character_driver'] });
    addSocket('top_stack', chassisPivot, [0, L.roofY + (L.hasRoofRack ? 0.14 : 0.02) * S, (L.frontTopZ + L.rearTopZ) * 0.5], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addAutoCollider(chassisPivot, { name: 'col_car_body', type: 'box', parentNode: chassisPivot, layer: 'vehicle' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, subArchetype: meta.subArchetype,
        rigClass: meta.rigClass, pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom',
        rigMetrics: {
            wheelRadius: Number(L.rWheel.toFixed(4)),
            wheelbase: Number((L.frontAxleZ - L.rearAxleZ).toFixed(4))
        }
    });
}