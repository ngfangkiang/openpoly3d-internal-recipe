// Asset: airport_baggage_cart | Pack: airport_port | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16A_wheeled_aircraft | Rig: wheeled_vehicle | Motorized Airport Apron Baggage Carrier

export const meta = {
    id: 'airport_baggage_cart',
    name: 'Airport Baggage Cart',
    pack: 'airport_port',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.3, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['driveable_vehicle', 'openable_doors', 'hinged_tailgate', 'cargo_flatbed'],
    sceneTags: ['airport', 'apron', 'baggage_cart', 'tug', 'utility_vehicle', 'stylized_hero'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'apron_yellow', options: ['apron_yellow', 'airline_white', 'cargo_orange'] },
        chassisLength: { type: 'number', group: 'proportion', default: 3.84, min: 3.52, max: 4.24, step: 0.18 },
        hasLuggageLoad: { type: 'boolean', group: 'structure', default: true },
        hasRoofRackBeacon: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Apron Yellow Loaded',
            values: { colorway: 'apron_yellow', chassisLength: 3.84, hasLuggageLoad: true, hasRoofRackBeacon: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Empty Tug',
            values: { colorway: 'airline_white', chassisLength: 3.52, hasLuggageLoad: false, hasRoofRackBeacon: false, openAmount: 0.0, nightMode: false, scale: 0.9 }
        },
        grand_max: {
            label: 'Long-Bed Cargo Open',
            values: { colorway: 'cargo_orange', chassisLength: 4.24, hasLuggageLoad: true, hasRoofRackBeacon: true, openAmount: 0.8, nightMode: false, scale: 1.1 }
        },
        night_or_state: {
            label: 'Night Apron Ops',
            values: { colorway: 'apron_yellow', chassisLength: 4.02, hasLuggageLoad: true, hasRoofRackBeacon: true, openAmount: 0.0, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Airline Empty Open',
            values: { colorway: 'airline_white', chassisLength: 3.70, hasLuggageLoad: false, hasRoofRackBeacon: true, openAmount: 0.6, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['airport_passenger_stairs', 'airport_pushback_tractor', 'airport_fuel_tanker', 'airport_radar_tower'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, strictLayout, inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeGroup, makeOffsetGroup, mountPivotAtLocal,
        makeWheelWellChassis, buildVehicleGreenhouse, buildArticulatedVehicleDoor,
        buildVehicleSideMirror, buildVehicleWheel, buildVehicleInterior,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
        makeStrutBetween, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['apron_yellow', 'airline_white', 'cargo_orange'], 'apron_yellow');
    const chassisLength = clamp(options.chassisLength, 3.52, 4.24, 3.84);
    const hasLuggageLoad = options.hasLuggageLoad !== undefined ? Boolean(options.hasLuggageLoad) : true;
    const hasRoofRackBeacon = options.hasRoofRackBeacon !== undefined ? Boolean(options.hasRoofRackBeacon) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, chassisLength, hasLuggageLoad, hasRoofRackBeacon, openAmount, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        apron_yellow: { body: '#F2B705', stripe: '#232830', rim: '#C2CDD8', caliper: '#D94336', badgeBg: '#1E232B', badgeFg: '#F2B705', fleetCode: 'BAG-04' },
        airline_white: { body: '#EEF5FB', stripe: '#2F6FD6', rim: '#B8C4D0', caliper: '#2F6FD6', badgeBg: '#1F3A68', badgeFg: '#EEF5FB', fleetCode: 'AIR-12' },
        cargo_orange: { body: '#E56B24', stripe: '#252A34', rim: '#B4BFC9', caliper: '#F2B705', badgeBg: '#232830', badgeFg: '#FF9E2C', fleetCode: 'CRG-08' }
    };
    const pal = PALETTES[colorway] || PALETTES.apron_yellow;

    const halfLen = chassisLength * 0.5 * S;
    const L = strictLayout({
        S,
        length: chassisLength * S,
        halfLen,
        width: 1.88 * S,
        halfW: 0.94 * S,
        groundClearance: 0.20 * S,
        beltlineY: 0.86 * S,
        roofY: 1.62 * S,
        rWheel: 0.36 * S,
        tireW: 0.28 * S,
        frontAxleZ: chassisLength * 0.32 * S,
        rearAxleZ: -chassisLength * 0.30 * S,
        trackHalfW: 0.82 * S,
        doorFrontZ: 0.66 * S,
        doorRearZ: -0.14 * S,
        cabRearZ: -0.22 * S,
        bedFrontZ: -0.28 * S,
        bedRearZ: -halfLen + 0.08 * S,
        bedTopY: 0.884 * S,
        railTopY: 1.30 * S,
        rPost: 0.024 * S,
        rRail: 0.018 * S,
        rBeacon: 0.072 * S,
        hasLuggageLoad,
        hasRoofRackBeacon
    });

    const matBody = makeMat('mat_cart_body', 'primary_surface', {
        color: pal.body, roughness: roleProfile.roughnessLadder?.armorOrPaint ?? 0.26, metalness: 0.14, hdrClearcoat: 0.72, weathering: 'subtle'
    });
    const matTrim = makeMat('mat_cart_trim', 'secondary_trim', {
        color: '#252A34', roughness: 0.84, metalness: 0.04, microKind: 'rubber'
    });
    const matSteel = makeMat('mat_cart_steel', 'metal_hardware', {
        color: '#B8C4D0', roughness: 0.28, metalness: 0.56, hdrMetalness: 0.90
    });
    const matDarkMetal = makeMat('mat_cart_dark_metal', 'metal_hardware', {
        color: '#3A414A', roughness: 0.42, metalness: 0.52, hdrMetalness: 0.82
    });
    const matTire = makeMat('mat_cart_tire', 'secondary_trim', {
        color: '#1E2229', roughness: 0.88, metalness: 0.02, microKind: 'rubber', aoAxis: 'radial_x'
    });
    const matRim = makeMat('mat_cart_rim', 'metal_hardware', {
        color: pal.rim, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, aoAxis: 'radial_x'
    });
    const matRotor = makeMat('mat_cart_rotor', 'metal_hardware', {
        color: '#6E7682', roughness: 0.34, metalness: 0.54, hdrMetalness: 0.84, aoAxis: 'radial_x'
    });
    const matCaliper = makeMat('mat_cart_caliper', 'primary_surface', {
        color: pal.caliper, roughness: 0.28, metalness: 0.18, aoAxis: 'radial_x'
    });
    const matGlass = makeMat('mat_cart_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.08, metalness: 0.14, transparent: true, opacity: 0.52, side: THREE.FrontSide, depthWrite: false
    });
    const matHeadlight = makeMat('mat_cart_headlight', 'emissive_core', {
        color: '#FFF6E5', roughness: 0.12, metalness: 0.05,
        emissive: '#FFF6E5', emissiveIntensity: nightMode ? 1.55 : 0.25,
        dayEmissive: '#FFF6E5', dayEmissiveIntensity: 0.25, nightEmissive: '#FFF6E5', nightEmissiveIntensity: 1.55, nightUseAccent: false
    });
    const matTailLight = makeMat('mat_cart_taillight', 'emissive_core', {
        color: '#FF2A3C', roughness: 0.14, metalness: 0.05,
        emissive: '#FF2A3C', emissiveIntensity: nightMode ? 1.45 : 0.22,
        dayEmissive: '#FF2A3C', dayEmissiveIntensity: 0.22, nightEmissive: '#FF2A3C', nightEmissiveIntensity: 1.45, nightUseAccent: false
    });
    const matBeacon = makeMat('mat_cart_beacon', 'emissive_core', {
        color: '#FF9E2C', roughness: 0.14, metalness: 0.06,
        emissive: '#FF9E2C', emissiveIntensity: nightMode ? 1.65 : 0.35,
        dayEmissive: '#FF9E2C', dayEmissiveIntensity: 0.35, nightEmissive: '#FF9E2C', nightEmissiveIntensity: 1.65, nightUseAccent: false
    });
    const matLuggageBlue = makeMat('mat_luggage_blue', 'primary_surface', {
        color: '#2F6FD6', roughness: 0.34, metalness: 0.08, hdrClearcoat: 0.45
    });
    const matLuggageRed = makeMat('mat_luggage_red', 'cloth_accent', {
        color: '#C93B4B', roughness: 0.38, metalness: 0.06, hdrClearcoat: 0.35
    });
    const matLuggageGreen = makeMat('mat_luggage_green', 'cloth_accent', {
        color: '#3B8C5A', roughness: 0.76, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matCargoCrate = makeMat('mat_cargo_crate', 'wood_natural', {
        color: '#9C6B3F', roughness: 0.74, metalness: 0.04, microKind: 'wood'
    });
    const matStrap = makeMat('mat_strap_yellow', 'cloth_accent', {
        color: '#F2B705', roughness: 0.78, metalness: 0.02, microKind: 'cloth_fold'
    });

    const decalNoseMat = makeCanvasDecal('decal_nose_badge', (ctx, w, h) => {
        ctx.fillStyle = pal.badgeBg;
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = pal.badgeFg;
        ctx.fillRect(14, 14, w - 28, 12);
        ctx.fillRect(14, h - 26, w - 28, 12);
        ctx.font = 'bold 58px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(`APRON OPS · ${pal.fleetCode}`, w * 0.5, h * 0.48, w - 56);
        ctx.font = 'bold 28px sans-serif';
        ctx.fillStyle = '#EEF5FB';
        ctx.fillText('RAMP BAGGAGE SERVICE', w * 0.5, h * 0.74, w - 56);
    }, { width: 512, height: 224, roughness: 0.42, metalness: 0.06 });

    const decalHazardMat = makeCanvasDecal('decal_tailgate_hazard', (ctx, w, h) => {
        ctx.fillStyle = '#F2B705';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#1E2229';
        for (let i = -h; i < w + h; i += 64) {
            ctx.beginPath();
            ctx.moveTo(i, h);
            ctx.lineTo(i + 30, h);
            ctx.lineTo(i + 30 + h * 0.65, 0);
            ctx.lineTo(i + h * 0.65, 0);
            ctx.closePath();
            ctx.fill();
        }
        ctx.fillStyle = '#1E2229';
        ctx.fillRect(w * 0.22, h * 0.20, w * 0.56, h * 0.60);
        ctx.strokeStyle = '#F2B705';
        ctx.lineWidth = 6;
        ctx.strokeRect(w * 0.22, h * 0.20, w * 0.56, h * 0.60);
        ctx.fillStyle = '#EEF5FB';
        ctx.font = 'bold 34px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('KEEP CLEAR · TOW 5T', w * 0.5, h * 0.52, w * 0.50);
    }, { width: 512, height: 144, roughness: 0.48, metalness: 0.04 });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.apron_yellow;
        if (matByName.mat_cart_body) matByName.mat_cart_body.color.set(p.body);
        if (matByName.mat_cart_rim) matByName.mat_cart_rim.color.set(p.rim);
        if (matByName.mat_cart_caliper) matByName.mat_cart_caliper.color.set(p.caliper);
        if (matByName.mat_cart_headlight) {
            setDayEmissive(matByName.mat_cart_headlight, '#FFF6E5', 0.25);
            setNightEmissive(matByName.mat_cart_headlight, '#FFF6E5', 1.55);
        }
        if (matByName.mat_cart_taillight) {
            setDayEmissive(matByName.mat_cart_taillight, '#FF2A3C', 0.22);
            setNightEmissive(matByName.mat_cart_taillight, '#FF2A3C', 1.45);
        }
        if (matByName.mat_cart_beacon) {
            setDayEmissive(matByName.mat_cart_beacon, '#FF9E2C', 0.35);
            setNightEmissive(matByName.mat_cart_beacon, '#FF9E2C', 1.65);
        }
    });

    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, 0, 0], {
        role: 'vehicle_chassis', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-5, 5], z: [-5, 5] }
    }));

    const chassisGeo = makeWheelWellChassis({
        length: L.length, width: L.width, groundClearance: L.groundClearance, beltlineY: L.beltlineY,
        hoodSlopeDrop: 0.08 * S, trunkSlopeDrop: 0.0, hoodLength: 0.92 * S, trunkLength: 0.20 * S,
        doorCutout: { zRear: L.doorRearZ, zFront: L.doorFrontZ, botY: L.groundClearance + 0.14 * S },
        axles: [
            { z: L.frontAxleZ, wheelRadius: L.rWheel, clearance: 0.052 * S, tireWidth: L.tireW },
            { z: L.rearAxleZ, wheelRadius: L.rWheel, clearance: 0.052 * S, tireWidth: L.tireW }
        ]
    });
    chassisPivot.add(markNamedPart(makeMesh('cart_lower_chassis', chassisGeo, matBody)));
    chassisGeo.dispose();

    const frontBumper = makeMesh('front_push_bumper', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 1.01, 0.16 * S, 0.18 * S, 0.022 * S, 2, 2.5)), matTrim);
    frontBumper.position.set(0, L.groundClearance + 0.09 * S, L.halfLen + 0.02 * S);
    const frontGrille = makeMesh('front_grille', makeRecessedPanel(L.width * 0.56, 0.24 * S, 0.08 * S, 0.024 * S, 0.042 * S, 0.008 * S), matDarkMetal);
    frontGrille.position.set(0, L.groundClearance + 0.32 * S, L.halfLen - 0.01 * S);
    const nosePlate = makeMesh('front_nose_plate', bakeConvexEdgeHighlight(makeRoundedBox(0.86 * S, 0.20 * S, 0.04 * S, 0.010 * S, 2, 2.6)), matBody);
    nosePlate.position.set(0, L.beltlineY - 0.14 * S, L.halfLen - 0.01 * S);
    const rearBumper = makeMesh('rear_bumper', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.98, 0.14 * S, 0.16 * S, 0.020 * S, 2, 2.5)), matTrim);
    rearBumper.position.set(0, L.groundClearance + 0.08 * S, -L.halfLen - 0.01 * S);
    chassisPivot.add(frontBumper, frontGrille, nosePlate, rearBumper);

    mountSurfaceDecal('nose_livery_decal', nosePlate, decalNoseMat, [0.76 * S, 0.16 * S], {
        face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: chassisPivot
    });

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const rubBlock = makeMesh(`front_rub_block_${tag}`, makeRoundedBox(0.14 * S, 0.18 * S, 0.08 * S, 0.016 * S, 2, 2.4), matDarkMetal);
        rubBlock.position.set(sgn * 0.54 * S, L.groundClearance + 0.11 * S, L.halfLen + 0.10 * S);
        const hlY = L.beltlineY - 0.22 * S;
        const hlBezel = makeMesh(`headlight_bezel_${tag}`, makeRecessedPanel(0.28 * S, 0.14 * S, 0.07 * S, 0.020 * S, 0.032 * S, 0.006 * S), matTrim);
        hlBezel.position.set(sgn * 0.66 * S, hlY, L.halfLen - 0.012 * S);
        const hlLens = makeMesh(`headlight_lens_${tag}`, makeRoundedBox(0.22 * S, 0.082 * S, 0.024 * S, 0.008 * S, 1, 2.6), matHeadlight, false);
        hlLens.position.set(sgn * 0.66 * S, hlY, L.halfLen + 0.014 * S);
        const tlBezel = makeMesh(`taillight_bezel_${tag}`, makeRecessedPanel(0.28 * S, 0.12 * S, 0.07 * S, 0.018 * S, 0.028 * S, 0.006 * S), matTrim);
        tlBezel.rotation.y = Math.PI;
        tlBezel.position.set(sgn * 0.66 * S, L.beltlineY - 0.18 * S, -L.halfLen + 0.012 * S);
        const tlLens = makeMesh(`taillight_lens_${tag}`, makeRoundedBox(0.22 * S, 0.070 * S, 0.022 * S, 0.008 * S, 1, 2.6), matTailLight, false);
        tlLens.position.set(sgn * 0.66 * S, L.beltlineY - 0.18 * S, -L.halfLen - 0.014 * S);
        chassisPivot.add(rubBlock, hlBezel, hlLens, tlBezel, tlLens);
    }

    const hitchBase = makeMesh('rear_tow_hitch_base', bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.14 * S, 0.16 * S, 0.014 * S, 2, 2.5)), matDarkMetal);
    hitchBase.position.set(0, L.groundClearance + 0.16 * S, -L.halfLen - 0.09 * S);
    const hitchPinGeo = makeLatheProfile([[0, 0], [0.022 * S, 0], [0.022 * S, 0.16 * S], [0.036 * S, 0.16 * S], [0.036 * S, 0.20 * S], [0, 0.20 * S]], 10);
    const hitchPin = makeMesh('rear_tow_hitch_pin', hitchPinGeo, matSteel);
    hitchPin.position.set(0, L.groundClearance + 0.08 * S, -L.halfLen - 0.13 * S);
    hitchPinGeo.dispose();
    const frontClevis = makeMesh('front_tow_clevis', makeTaperedTube([[-0.06 * S, 0, 0], [-0.06 * S, 0, 0.09 * S], [0.06 * S, 0, 0.09 * S], [0.06 * S, 0, 0]], 0.018 * S, 10, 8), matSteel);
    frontClevis.position.set(0, L.groundClearance + 0.09 * S, L.halfLen + 0.08 * S);
    chassisPivot.add(hitchBase, hitchPin, frontClevis);

    const gh = buildVehicleGreenhouse('cart_cab_greenhouse', chassisPivot, {
        scale: S, beltlineY: L.beltlineY, roofY: L.roofY, cabinHalfW: L.width * 0.45, roofHalfW: L.width * 0.40,
        frontBotZ: L.doorFrontZ, frontTopZ: 0.36 * S, rearBotZ: L.cabRearZ, rearTopZ: -0.18 * S,
        openableFrontDoors: true, doorFrontZ: L.doorFrontZ, doorRearZ: L.doorRearZ
    }, { body: matBody, trim: matTrim, glass: matGlass });

    for (const side of ['l', 'r']) {
        const door = buildArticulatedVehicleDoor(side, chassisPivot, {
            scale: S, greenhouse: gh, doorFrontZ: L.doorFrontZ, doorRearZ: L.doorRearZ,
            doorBotY: L.groundClearance + 0.14 * S, beltlineY: L.beltlineY, bodyHalfW: L.halfW, openAmount
        }, { body: matBody, trim: matTrim, interior: matTrim, glass: matGlass });
        buildVehicleSideMirror(side, door, { body: matBody, trim: matTrim, glass: matGlass }, { scale: S });
    }

    const interior = buildVehicleInterior(chassisPivot, {
        scale: S, width: L.width, groundClearance: L.groundClearance, beltlineY: L.beltlineY,
        doorFrontZ: L.doorFrontZ, seatZ: 0.12 * S, hudColor: '#FF9E2C'
    }, { trim: matTrim });

    const bedLen = Math.max(0.95 * S, L.bedFrontZ - L.bedRearZ);
    const bedCenterZ = (L.bedFrontZ + L.bedRearZ) * 0.5;
    const bedFloor = makeMesh('cargo_bed_floor', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.88, 0.036 * S, bedLen, 0.008 * S, 2, 2.6)), matTrim);
    bedFloor.position.set(0, L.bedTopY - 0.018 * S, bedCenterZ);
    const bulkheadGuard = makeMesh('cab_bulkhead_guard', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.86, 0.44 * S, 0.045 * S, 0.010 * S, 2, 2.5)), matDarkMetal);
    bulkheadGuard.position.set(0, L.bedTopY + 0.21 * S, L.bedFrontZ + 0.02 * S);
    chassisPivot.add(bedFloor, bulkheadGuard);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const railX = sgn * (L.halfW - 0.075 * S);
        const postZs = [L.bedFrontZ - 0.02 * S, bedCenterZ, L.bedRearZ + 0.04 * S];
        for (const [idx, pz] of postZs.entries()) {
            makeStrutBetween(`bed_post_${tag}_${idx}`, [railX, L.beltlineY - 0.02 * S, pz], [railX, L.railTopY, pz], L.rPost, matSteel, { parent: chassisPivot });
        }
        makeStrutBetween(`bed_rail_top_${tag}`, [railX, L.railTopY - 0.015 * S, L.bedFrontZ], [railX, L.railTopY - 0.015 * S, L.bedRearZ + 0.02 * S], L.rRail, matSteel, { parent: chassisPivot });
        makeStrutBetween(`bed_rail_mid_${tag}`, [railX, L.bedTopY + 0.20 * S, L.bedFrontZ], [railX, L.bedTopY + 0.20 * S, L.bedRearZ + 0.02 * S], L.rRail, matSteel, { parent: chassisPivot });
        const rubStrip = makeMesh(`side_rub_strip_${tag}`, makeRoundedBox(0.036 * S, 0.08 * S, bedLen * 0.96, 0.008 * S, 1, 2.5), matTrim);
        rubStrip.position.set(sgn * (L.halfW + 0.008 * S), L.beltlineY - 0.08 * S, bedCenterZ);
        chassisPivot.add(rubStrip);
    }

    const tailgatePivot = markNamedPart(mountPivotAtLocal('tailgate_pivot', chassisPivot, [0, L.bedTopY, L.bedRearZ - 0.01 * S], {
        role: 'cargo_tailgate', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-95, 0] }, defaultOpenRatio: 0
    }));
    const tailgateOffset = makeOffsetGroup(tailgatePivot, 'tailgate_offset', { rot: [-openAmount * 1.40, 0, 0] });
    const tailgateH = L.railTopY - L.bedTopY;
    const tailgatePanel = makeMesh('tailgate_panel', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.84, tailgateH, 0.052 * S, 0.010 * S, 2, 2.5)), matBody);
    tailgatePanel.position.set(0, tailgateH * 0.5, 0);
    const tailgateCap = makeMesh('tailgate_top_cap', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.86, 0.038 * S, 0.064 * S, 0.008 * S, 2, 2.5)), matSteel);
    tailgateCap.position.set(0, tailgateH, 0);
    tailgateOffset.add(tailgatePanel, tailgateCap);
    for (const sgn of [-1, 1]) {
        const knuckle = makeMesh(`tailgate_hinge_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.07 * S, 0.055 * S, 0.07 * S, 0.010 * S, 1, 2.4), matDarkMetal);
        knuckle.position.set(sgn * 0.62 * S, 0.01 * S, 0);
        tailgateOffset.add(knuckle);
    }
    mountSurfaceDecal('tailgate_hazard_decal', tailgatePanel, decalHazardMat, [L.width * 0.72, tailgateH * 0.58], {
        face: '-z', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: tailgateOffset
    });

    const whipAntenna = makeStrutBetween('cab_whip_antenna', [-L.width * 0.34, L.roofY - 0.02 * S, -0.14 * S], [-L.width * 0.36, L.roofY + 0.56 * S, -0.22 * S], [0.010 * S, 0.004 * S], matDarkMetal, { parent: chassisPivot });
    whipAntenna.name = 'cab_whip_antenna';

    if (hasRoofRackBeacon) {
        const rackY = L.roofY + 0.085 * S;
        const rackW = L.width * 0.68;
        const rackD = 0.44 * S;
        const rackZ = 0.08 * S;
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                makeStrutBetween(`roof_rack_leg_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'r'}`,
                    [sx * rackW * 0.44, L.roofY - 0.02 * S, rackZ + sz * rackD * 0.40],
                    [sx * rackW * 0.44, rackY, rackZ + sz * rackD * 0.40],
                    0.016 * S, matDarkMetal, { parent: chassisPivot });
            }
        }
        const rackFrame = makeMesh('roof_utility_rack', makeRecessedPanel(rackW, 0.055 * S, rackD, 0.036 * S, 0.028 * S, 0.006 * S, { upAxis: '+y' }), matDarkMetal);
        rackFrame.position.set(0, rackY, rackZ);
        chassisPivot.add(rackFrame);

        const beaconBaseGeo = makeLatheProfile([[0, 0], [L.rBeacon * 1.18, 0], [L.rBeacon * 1.10, 0.04 * S], [0, 0.04 * S]], 12);
        const beaconBase = makeMesh('roof_beacon_base', beaconBaseGeo, matDarkMetal);
        beaconBase.position.set(0.24 * S, rackY + 0.02 * S, rackZ);
        beaconBaseGeo.dispose();
        chassisPivot.add(beaconBase);

        const beaconPivot = markNamedPart(mountPivotAtLocal('beacon_pivot', chassisPivot, [0.24 * S, rackY + 0.058 * S, rackZ], {
            role: 'warning_beacon', order: 'XYZ', axes: ['y'], limitsDeg: { y: [-360, 360] },
            idleMotion: { spinRpm: 48, spinAxis: 'y' }
        }));
        const domeGeo = makeLatheProfile([[0, 0], [L.rBeacon, 0], [L.rBeacon * 0.96, 0.085 * S], [L.rBeacon * 0.66, 0.125 * S], [0, 0.135 * S]], 14);
        const beaconDome = makeMesh('roof_beacon_dome', domeGeo, matBeacon, false);
        domeGeo.dispose();
        const reflector = makeMesh('roof_beacon_reflector', makeRoundedBox(0.032 * S, 0.075 * S, 0.055 * S, 0.006 * S, 1, 2.4), matSteel);
        reflector.position.set(0, 0.055 * S, 0.015 * S);
        beaconPivot.add(beaconDome, reflector);

        for (const sgn of [-1, 1]) {
            const lampHousing = makeMesh(`rear_work_lamp_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.11 * S, 0.075 * S, 0.065 * S, 0.010 * S, 1, 2.4), matDarkMetal);
            lampHousing.position.set(sgn * 0.42 * S, rackY + 0.03 * S, rackZ - rackD * 0.52);
            const lampLens = makeMesh(`rear_work_lens_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.085 * S, 0.050 * S, 0.018 * S, 0.005 * S, 1, 2.4), matHeadlight, false);
            lampLens.position.set(sgn * 0.42 * S, rackY + 0.03 * S, rackZ - rackD * 0.52 - 0.030 * S);
            chassisPivot.add(lampHousing, lampLens);
        }
    }

    if (hasLuggageLoad) {
        const luggageGroup = makeGroup('luggage_load_group');
        chassisPivot.add(luggageGroup);

        const crateW = 0.62 * S, crateH = 0.46 * S, crateD = 0.56 * S;
        const crateX = 0.34 * S, crateZ = L.bedFrontZ - 0.34 * S;
        const crate = makeMesh('air_cargo_crate', bakeConvexEdgeHighlight(makeRoundedBox(crateW, crateH, crateD, 0.016 * S, 2, 2.5)), matCargoCrate);
        crate.position.set(crateX, L.bedTopY + crateH * 0.5 - 0.004 * S, crateZ);
        luggageGroup.add(crate);

        const blueW = 0.56 * S, blueH = 0.28 * S, blueD = 0.42 * S;
        const blueX = -0.36 * S, blueZ = L.bedFrontZ - 0.32 * S;
        const suitBlue = makeMesh('suitcase_blue', bakeConvexEdgeHighlight(makeRoundedBox(blueW, blueH, blueD, 0.036 * S, 2, 2.3)), matLuggageBlue);
        suitBlue.position.set(blueX, L.bedTopY + blueH * 0.5 - 0.004 * S, blueZ);
        suitBlue.rotation.y = 0.06;
        const blueHandle = makeMesh('suitcase_blue_handle', makeTaperedTube([[-0.08 * S, 0, 0], [-0.08 * S, 0.05 * S, 0], [0.08 * S, 0.05 * S, 0], [0.08 * S, 0, 0]], 0.014 * S, 8, 6), matDarkMetal);
        blueHandle.position.set(blueX, L.bedTopY + blueH - 0.01 * S, blueZ + blueD * 0.48);
        luggageGroup.add(suitBlue, blueHandle);

        const redW = 0.48 * S, redH = 0.24 * S, redD = 0.36 * S;
        const suitRed = makeMesh('suitcase_red', bakeConvexEdgeHighlight(makeRoundedBox(redW, redH, redD, 0.032 * S, 2, 2.3)), matLuggageRed);
        suitRed.position.set(blueX + 0.03 * S, L.bedTopY + blueH + redH * 0.5 - 0.010 * S, blueZ - 0.02 * S);
        suitRed.rotation.y = -0.10;
        luggageGroup.add(suitRed);

        const greenW = 0.54 * S, greenH = 0.26 * S, greenD = 0.30 * S;
        const greenZ = L.bedRearZ + 0.30 * S;
        const duffel = makeMesh('travel_duffel_bag', bakeConvexEdgeHighlight(makeRoundedBox(greenW, greenH, greenD, 0.065 * S, 2, 2.15)), matLuggageGreen);
        duffel.position.set(0.08 * S, L.bedTopY + greenH * 0.5 - 0.004 * S, greenZ);
        duffel.rotation.y = 0.14;
        luggageGroup.add(duffel);

        const strapPath = [
            [-L.halfW + 0.09 * S, L.bedTopY + 0.02 * S, blueZ],
            [blueX - blueW * 0.48, L.bedTopY + blueH + redH + 0.015 * S, blueZ],
            [crateX + crateW * 0.48, L.bedTopY + crateH + 0.015 * S, crateZ],
            [L.halfW - 0.09 * S, L.bedTopY + 0.02 * S, crateZ]
        ];
        const strapGeo = makeTaperedTube(strapPath, 0.022 * S, 16, 6, { profile: 'strap', aspect: 0.32 });
        luggageGroup.add(makeMesh('cargo_tie_down_strap', strapGeo, matStrap));
        strapGeo.dispose();
    }

    const flareGeo = new THREE.TorusGeometry(L.rWheel + 0.05 * S, 0.034 * S, 6, 14, Math.PI);
    flareGeo.rotateY(Math.PI * 0.5);
    for (const [axleTag, zPos, canSteer] of [['f', L.frontAxleZ, true], ['r', L.rearAxleZ, false]]) {
        makeStrutBetween(`axle_shaft_${axleTag}`, [-L.trackHalfW, L.rWheel, zPos], [L.trackHalfW, L.rWheel, zPos], 0.042 * S, matDarkMetal, { parent: chassisPivot });
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const flare = makeMesh(`fender_flare_${axleTag}${side}`, flareGeo, matTrim);
            flare.position.set(sgn * (L.halfW + 0.010 * S), L.rWheel, zPos);
            chassisPivot.add(flare);

            const host = canSteer
                ? mountPivotAtLocal(`steer_${axleTag}${side}_pivot`, chassisPivot, [sgn * L.trackHalfW, L.rWheel, zPos], {
                    role: 'wheel_steer', axes: ['y'], limitsDeg: { y: [-34, 34] }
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

    addSocket('driver_seat', chassisPivot, interior?.driverSeatPos || [0.34 * S, L.groundClearance + 0.34 * S, 0.12 * S], [0, 0, 0], { accepts: ['character_driver'] });
    addSocket('cargo_slot_1', chassisPivot, [0.34 * S, L.bedTopY, L.bedFrontZ - 0.34 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('cargo_slot_2', chassisPivot, [-0.34 * S, L.bedTopY, L.bedRearZ + 0.32 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addAutoCollider(chassisPivot, { name: 'col_cart_body', type: 'box', parentNode: chassisPivot, layer: 'vehicle' });
    addAutoCollider(tailgateOffset, { name: 'col_tailgate', type: 'box', parentNode: tailgateOffset, layer: 'vehicle' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom',
        rigMetrics: {
            wheelRadius: Number(L.rWheel.toFixed(4)),
            wheelbase: Number((L.frontAxleZ - L.rearAxleZ).toFixed(4))
        }
    });
}