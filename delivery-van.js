// Asset: delivery_van | Pack: vehicle_pack | OpenPoly3D V1.0 Recipe
// Blueprint: Stylized Hero Commercial Courier Delivery Van (16A_wheeled_aircraft)
// Rig: wheeled_vehicle | Articulated Cab Doors, Twin Rear Cargo Doors, Steerable Front Wheels

export const meta = {
    id: 'delivery_van',
    name: 'Courier Delivery Van',
    pack: 'vehicle_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.6, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['driveable_vehicle', 'openable_doors', 'cargo_storage'],
    sceneTags: ['vehicle', 'van', 'delivery', 'courier', 'logistics', 'commercial', 'stylized_hero'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'express_white', options: ['express_white', 'amber_freight', 'eco_teal'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        vanLength: { type: 'number', group: 'proportion', default: 4.4, min: 4.0, max: 4.8, step: 0.2 },
        hasRoofRack: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Express Courier', values: { colorway: 'express_white', accentColor: '', vanLength: 4.4, hasRoofRack: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Eco Van', values: { colorway: 'eco_teal', accentColor: '', vanLength: 4.0, hasRoofRack: false, openAmount: 0.0, nightMode: false, scale: 0.9 } },
        grand_max: { label: 'Heavy Freight Open', values: { colorway: 'amber_freight', accentColor: '', vanLength: 4.8, hasRoofRack: true, openAmount: 0.8, nightMode: false, scale: 1.1 } },
        night_or_state: { label: 'Night Express Run', values: { colorway: 'express_white', accentColor: '#FF9E2C', vanLength: 4.4, hasRoofRack: false, openAmount: 0.0, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Long Cargo Open', values: { colorway: 'amber_freight', accentColor: '#00E5FF', vanLength: 4.6, hasRoofRack: false, openAmount: 0.6, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['courier_driver_character', 'warehouse_pallet_jack', 'cardboard_parcel_stack', 'city_asphalt_road'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeOffsetGroup, mountPivotAtLocal, makeWheelWellChassis,
        buildVehicleGreenhouse, buildArticulatedVehicleDoor, buildVehicleSideMirror,
        buildVehicleWheel, buildVehicleInterior,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['express_white', 'amber_freight', 'eco_teal'], 'express_white');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const vanLength = clamp(options.vanLength, 4.0, 4.8, 4.4);
    const hasRoofRack = options.hasRoofRack !== undefined ? Boolean(options.hasRoofRack) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, vanLength, hasRoofRack, openAmount, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        express_white: { body: '#EEF5FB', stripe: '#2F6FD6', trim: '#282E38', rim: '#C4CFD9', caliper: '#E63946', light: '#FFF3D6', beacon: '#FF9E2C', code: 'EXP-08' },
        amber_freight: { body: '#E59A2E', stripe: '#2B313B', trim: '#23272F', rim: '#BCC6D0', caliper: '#D9534F', light: '#FFF4DC', beacon: '#FF9E2C', code: 'FRT-42' },
        eco_teal: { body: '#348C7C', stripe: '#EEF5FB', trim: '#242B33', rim: '#CFD8E0', caliper: '#38B000', light: '#E0F7FA', beacon: '#00E5FF', code: 'ECO-14' }
    };
    const pal = PALETTES[colorway] || PALETTES.express_white;
    const beaconHex = resolveHex(accentColor, pal.beacon);
    const decalRes = roleProfile.decalRes || 512;

    const lenM = vanLength * S;
    const frontAxleZ = lenM * 0.30;
    const rearAxleZ = -lenM * 0.29;
    const rWheel = 0.40 * S;
    const doorFrontZ = frontAxleZ - 0.48 * S;
    const doorRearZ = doorFrontZ - 0.86 * S;
    const cargoFrontZ = doorRearZ - 0.03 * S;
    const cargoRearZ = -lenM * 0.5 + 0.06 * S;
    const cargoLen = cargoFrontZ - cargoRearZ;
    const beltlineY = 1.02 * S;
    const cabRoofY = 1.98 * S;
    const cargoRoofY = 2.12 * S;

    const L = strictLayout({
        S, length: lenM, width: 1.98 * S, groundClearance: 0.26 * S,
        beltlineY, cabRoofY, cargoRoofY,
        rWheel, tireW: 0.29 * S, trackHalfW: 0.86 * S,
        frontAxleZ, rearAxleZ,
        doorFrontZ, doorRearZ, doorBotY: 0.40 * S,
        cargoFrontZ, cargoRearZ, cargoLen, cargoCenterZ: (cargoFrontZ + cargoRearZ) * 0.5,
        cargoWallH: cargoRoofY - beltlineY, cargoWallT: 0.08 * S,
        hasRoofRack: hasRoofRack ? 1 : 0
    });

    const matBody = makeMat('mat_van_body', 'primary_surface', {
        color: pal.body, roughness: roleProfile.roughnessLadder?.armorOrPaint ?? 0.24, metalness: 0.12, hdrClearcoat: 0.72
    });
    const matStripe = makeMat('mat_van_stripe', 'primary_surface', {
        color: pal.stripe, roughness: 0.28, metalness: 0.10, hdrClearcoat: 0.65
    });
    const matTrim = makeMat('mat_van_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.80, metalness: 0.05, microKind: 'rubber'
    });
    const matInterior = makeMat('mat_van_interior', 'secondary_trim', {
        color: '#3A414C', roughness: 0.82, metalness: 0.04, microKind: 'panel_lines'
    });
    const matFloorWood = makeMat('mat_van_floor', 'wood_natural', {
        color: '#9C6B3F', roughness: 0.74, metalness: 0.02, microKind: 'wood'
    });
    const matCardboard = makeMat('mat_van_cardboard', 'wood_natural', {
        color: '#C89B65', roughness: 0.86, metalness: 0.0, microKind: 'cork'
    });
    const matTape = makeMat('mat_van_tape', 'secondary_trim', {
        color: '#E5CFA8', roughness: 0.48, metalness: 0.02
    });
    const matTire = makeMat('mat_van_tire', 'secondary_trim', {
        color: '#1E2229', roughness: 0.88, metalness: 0.02, microKind: 'rubber', aoAxis: 'radial_x'
    });
    const matRim = makeMat('mat_van_rim', 'metal_hardware', {
        color: pal.rim, roughness: 0.26, metalness: 0.54, hdrMetalness: 0.90, aoAxis: 'radial_x'
    });
    const matRotor = makeMat('mat_van_rotor', 'metal_hardware', {
        color: '#6E7682', roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86, aoAxis: 'radial_x'
    });
    const matCaliper = makeMat('mat_van_caliper', 'primary_surface', {
        color: pal.caliper, roughness: 0.28, metalness: 0.18, aoAxis: 'radial_x'
    });
    const matSteel = makeMat('mat_van_steel', 'metal_hardware', {
        color: '#B8C4D0', roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92
    });
    const matIron = makeMat('mat_van_iron', 'metal_hardware', {
        color: '#363D47', roughness: 0.36, metalness: 0.52, hdrMetalness: 0.82
    });
    const matGlass = makeMat('mat_van_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.08, metalness: 0.14, transparent: true, opacity: 0.52, side: THREE.FrontSide, depthWrite: false
    });
    const matHeadlight = makeMat('mat_van_headlight', 'emissive_core', {
        color: pal.light, roughness: 0.12, metalness: 0.05,
        emissive: pal.light, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: pal.light, dayEmissiveIntensity: 0.28, nightEmissive: pal.light, nightEmissiveIntensity: 1.55, nightUseAccent: false
    });
    const matBeacon = makeMat('mat_van_beacon', 'emissive_core', {
        color: beaconHex, roughness: 0.14, metalness: 0.05,
        emissive: beaconHex, emissiveIntensity: nightMode ? 1.50 : 0.32,
        dayEmissive: beaconHex, dayEmissiveIntensity: 0.32, nightEmissive: beaconHex, nightEmissiveIntensity: 1.50, nightUseAccent: true
    });
    const matTailLight = makeMat('mat_van_taillight', 'emissive_core', {
        color: '#FF2A3C', roughness: 0.14, metalness: 0.05,
        emissive: '#FF2A3C', emissiveIntensity: nightMode ? 1.45 : 0.24,
        dayEmissive: '#FF2A3C', dayEmissiveIntensity: 0.24, nightEmissive: '#FF2A3C', nightEmissiveIntensity: 1.45, nightUseAccent: false
    });

    const matLiveryDecal = makeCanvasDecal('mat_van_livery', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = pal.stripe;
        ctx.fillRect(0, h * 0.64, w, h * 0.16);
        ctx.fillStyle = beaconHex;
        ctx.fillRect(0, h * 0.82, w, h * 0.06);
        ctx.fillStyle = pal.stripe;
        ctx.beginPath();
        ctx.moveTo(w * 0.08, h * 0.18);
        ctx.lineTo(w * 0.22, h * 0.18);
        ctx.lineTo(w * 0.26, h * 0.36);
        ctx.lineTo(w * 0.22, h * 0.54);
        ctx.lineTo(w * 0.08, h * 0.54);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = '#FFFFFF';
        ctx.fillRect(w * 0.12, h * 0.28, w * 0.08, h * 0.16);
        ctx.fillStyle = colorway === 'eco_teal' ? '#EEF5FB' : '#1E242E';
        ctx.font = `bold ${Math.round(h * 0.24)}px sans-serif`;
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillText('EXPRESS', w * 0.30, h * 0.30, w * 0.64);
        ctx.font = `bold ${Math.round(h * 0.14)}px sans-serif`;
        ctx.fillStyle = pal.stripe;
        ctx.fillText(`CARGO  •  ${pal.code}`, w * 0.30, h * 0.50, w * 0.64);
    }, { width: decalRes, height: Math.round(decalRes * 0.5), roughness: 0.34, metalness: 0.04, transparent: true });

    const matPlateDecal = makeCanvasDecal('mat_van_plate', (ctx, w, h) => {
        ctx.fillStyle = '#F5F7FA';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#252B36';
        ctx.lineWidth = Math.max(4, Math.round(h * 0.08));
        ctx.strokeRect(4, 4, w - 8, h - 8);
        ctx.fillStyle = '#2F6FD6';
        ctx.fillRect(8, 8, w * 0.14, h - 16);
        ctx.fillStyle = '#1C222B';
        ctx.font = `bold ${Math.round(h * 0.56)}px monospace`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(pal.code, w * 0.57, h * 0.54, w * 0.74);
    }, { width: 256, height: 128, roughness: 0.36, metalness: 0.08, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.express_white;
        const bx = rHex(applied.accentColor, p.beacon);
        if (matByName.mat_van_body) matByName.mat_van_body.color.set(p.body);
        if (matByName.mat_van_stripe) matByName.mat_van_stripe.color.set(p.stripe);
        if (matByName.mat_van_rim) matByName.mat_van_rim.color.set(p.rim);
        if (matByName.mat_van_caliper) matByName.mat_van_caliper.color.set(p.caliper);
        if (matByName.mat_van_headlight) {
            matByName.mat_van_headlight.color.set(p.light);
            setDayEmissive(matByName.mat_van_headlight, p.light, 0.28);
            setNightEmissive(matByName.mat_van_headlight, p.light, 1.55);
        }
        if (matByName.mat_van_beacon) {
            matByName.mat_van_beacon.color.set(bx);
            setDayEmissive(matByName.mat_van_beacon, bx, 0.32);
            setNightEmissive(matByName.mat_van_beacon, bx, 1.50);
        }
    });

    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, 0, 0], {
        role: 'vehicle_chassis', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-5, 5], z: [-5, 5] }
    }));

    const chassisGeo = makeWheelWellChassis({
        length: L.length, width: L.width, groundClearance: L.groundClearance, beltlineY: L.beltlineY,
        hoodSlopeDrop: 0.15 * S, hoodLength: L.length * 0.5 - L.doorFrontZ,
        trunkSlopeDrop: 0.0, trunkLength: 0.25 * S,
        doorCutout: { zRear: L.doorRearZ, zFront: L.doorFrontZ, botY: L.doorBotY },
        axles: [
            { z: L.frontAxleZ, wheelRadius: L.rWheel, clearance: 0.055 * S, tireWidth: L.tireW },
            { z: L.rearAxleZ, wheelRadius: L.rWheel, clearance: 0.055 * S, tireWidth: L.tireW }
        ]
    });
    const lowerChassis = markNamedPart(makeMesh('van_lower_chassis', chassisGeo, matBody));
    chassisPivot.add(lowerChassis);
    chassisGeo.dispose();

    const frontBumper = makeMesh('front_bumper', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 1.02, 0.26 * S, 0.22 * S, 0.028 * S, 2, 2.4)), matTrim);
    frontBumper.position.set(0, L.groundClearance + 0.10 * S, L.length * 0.5 - 0.02 * S);
    const frontSkid = makeMesh('front_skid_plate', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.52, 0.08 * S, 0.18 * S, 0.014 * S, 2, 2.5)), matSteel);
    frontSkid.position.set(0, L.groundClearance - 0.01 * S, L.length * 0.5 - 0.03 * S);
    const frontGrille = makeMesh('front_grille', makeRecessedPanel(L.width * 0.58, 0.30 * S, 0.09 * S, 0.026 * S, 0.05 * S, 0.010 * S), matTrim);
    frontGrille.position.set(0, L.groundClearance + 0.42 * S, L.length * 0.5 - 0.012 * S);
    chassisPivot.add(frontBumper, frontSkid, frontGrille);

    for (const dy of [-0.065 * S, 0.0, 0.065 * S]) {
        const slat = makeMesh(`grille_slat_${dy > 0 ? 't' : dy < 0 ? 'b' : 'm'}`, makeRoundedBox(L.width * 0.50, 0.022 * S, 0.03 * S, 0.006 * S, 1, 2.6), matSteel);
        slat.position.set(0, L.groundClearance + 0.42 * S + dy, L.length * 0.5 + 0.018 * S);
        chassisPivot.add(slat);
    }
    const frontBadge = makeMesh('front_emblem', makeRoundedBox(0.18 * S, 0.11 * S, 0.032 * S, 0.016 * S, 2, 2.4), matStripe);
    frontBadge.position.set(0, L.groundClearance + 0.42 * S, L.length * 0.5 + 0.032 * S);
    const frontPlateHost = makeMesh('front_plate_panel', makeRoundedBox(0.42 * S, 0.13 * S, 0.028 * S, 0.008 * S, 1, 2.5), matTrim);
    frontPlateHost.position.set(0, L.groundClearance + 0.12 * S, L.length * 0.5 + 0.092 * S);
    chassisPivot.add(frontBadge, frontPlateHost);
    mountSurfaceDecal('front_license_plate', frontPlateHost, matPlateDecal, [0.38 * S, 0.11 * S], { face: '+z', surfaceOffset: 0.0045 });

    const rearBumper = makeMesh('rear_bumper', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 1.02, 0.24 * S, 0.24 * S, 0.024 * S, 2, 2.4)), matTrim);
    rearBumper.position.set(0, L.groundClearance + 0.08 * S, -L.length * 0.5 - 0.02 * S);
    const rearStepPlate = makeMesh('rear_step_plate', makeRoundedBox(L.width * 0.68, 0.032 * S, 0.18 * S, 0.008 * S, 1, 2.5), matSteel);
    rearStepPlate.position.set(0, L.groundClearance + 0.205 * S, -L.length * 0.5 - 0.05 * S);
    const rearPlateHost = makeMesh('rear_plate_panel', makeRoundedBox(0.42 * S, 0.13 * S, 0.026 * S, 0.008 * S, 1, 2.5), matTrim);
    rearPlateHost.position.set(0, L.groundClearance + 0.08 * S, -L.length * 0.5 - 0.145 * S);
    chassisPivot.add(rearBumper, rearStepPlate, rearPlateHost);
    mountSurfaceDecal('rear_license_plate', rearPlateHost, matPlateDecal, [0.38 * S, 0.11 * S], { face: '-z', surfaceOffset: 0.0045 });

    const exhaustGeo = makeLatheProfile([[0, 0], [0.042 * S, 0], [0.042 * S, 0.18 * S], [0.032 * S, 0.18 * S], [0, 0.16 * S]], 10);
    exhaustGeo.rotateX(Math.PI * 0.5);
    const exhaustPipe = makeMesh('exhaust_tip_r', exhaustGeo, matSteel);
    exhaustPipe.position.set(-0.62 * S, L.groundClearance + 0.02 * S, -L.length * 0.5 - 0.05 * S);
    chassisPivot.add(exhaustPipe);
    exhaustGeo.dispose();

    const gh = buildVehicleGreenhouse('van_cab_greenhouse', chassisPivot, {
        scale: S, beltlineY: L.beltlineY, roofY: L.cabRoofY,
        cabinHalfW: L.width * 0.485, roofHalfW: L.width * 0.43,
        frontBotZ: L.doorFrontZ, frontTopZ: L.doorFrontZ - 0.34 * S,
        rearBotZ: L.doorRearZ - 0.04 * S, rearTopZ: L.doorRearZ - 0.04 * S,
        openableFrontDoors: true, doorFrontZ: L.doorFrontZ, doorRearZ: L.doorRearZ, doorRearTopZ: L.doorRearZ
    }, { body: matBody, trim: matTrim, glass: matGlass });

    for (const side of ['l', 'r']) {
        const door = buildArticulatedVehicleDoor(side, chassisPivot, {
            scale: S, greenhouse: gh, doorFrontZ: L.doorFrontZ, doorRearZ: L.doorRearZ,
            doorBotY: L.doorBotY, beltlineY: L.beltlineY, bodyHalfW: L.width * 0.5, openAmount
        }, { body: matBody, trim: matTrim, interior: matInterior, glass: matGlass });
        buildVehicleSideMirror(side, door, { body: matBody, trim: matTrim, glass: matGlass }, { scale: S });
    }

    const interior = buildVehicleInterior(chassisPivot, {
        scale: S, width: L.width, groundClearance: L.groundClearance, beltlineY: L.beltlineY,
        doorFrontZ: L.doorFrontZ, seatZ: L.doorRearZ + 0.34 * S, hudColor: beaconHex,
        partitionCage: true, roofY: L.cabRoofY, partitionZ: L.doorRearZ - 0.02 * S,
        cabinHalfW: L.width * 0.46, roofHalfW: L.width * 0.42
    }, { trim: matTrim, interior: matInterior, body: matBody, hardware: matIron });

    const wallGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cargoWallT, L.cargoWallH, L.cargoLen, 0.018 * S, 2, 2.3));
    const wallL = markNamedPart(makeMesh('cargo_wall_l', wallGeo, matBody));
    wallL.position.set(L.width * 0.5 - L.cargoWallT * 0.5 - 0.008 * S, L.beltlineY + L.cargoWallH * 0.5 - 0.01 * S, L.cargoCenterZ);
    const wallR = markNamedPart(makeMesh('cargo_wall_r', wallGeo, matBody));
    wallR.position.set(-(L.width * 0.5 - L.cargoWallT * 0.5 - 0.008 * S), L.beltlineY + L.cargoWallH * 0.5 - 0.01 * S, L.cargoCenterZ);
    chassisPivot.add(wallL, wallR);
    wallGeo.dispose();

    const liveryW = Math.min(L.cargoLen * 0.82, 1.95 * S);
    const liveryH = Math.min(L.cargoWallH * 0.72, 0.78 * S);
    mountSurfaceDecal('livery_side_l', wallL, matLiveryDecal, [liveryW, liveryH], { face: '+x', surfaceOffset: 0.0045 });
    mountSurfaceDecal('livery_side_r', wallR, matLiveryDecal, [liveryW, liveryH], { face: '-x', surfaceOffset: 0.0045 });

    const cargoRoof = markNamedPart(makeMesh('cargo_roof_slab', bakeConvexEdgeHighlight(makeRoundedBox(L.width - 0.03 * S, 0.11 * S, L.cargoLen + 0.08 * S, 0.028 * S, 2, 2.3)), matBody));
    cargoRoof.position.set(0, L.cargoRoofY - 0.04 * S, L.cargoCenterZ - 0.01 * S);
    const aeroBrow = makeMesh('cab_aero_fairing', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.88, 0.18 * S, 0.44 * S, 0.045 * S, 2, 2.2, 0.86)), matBody);
    aeroBrow.position.set(0, L.cabRoofY + 0.05 * S, L.cargoFrontZ + 0.16 * S);
    aeroBrow.rotation.x = 0.24;
    const cargoFloor = makeMesh('cargo_bay_floor', makeRoundedBox(L.width - L.cargoWallT * 2 - 0.04 * S, 0.05 * S, L.cargoLen - 0.06 * S, 0.008 * S, 1, 2.6), matFloorWood);
    cargoFloor.position.set(0, L.beltlineY - 0.01 * S, L.cargoCenterZ);
    const cargoBulkhead = makeMesh('cargo_front_bulkhead', makeRoundedBox(L.width - L.cargoWallT * 2 - 0.04 * S, L.cargoWallH - 0.08 * S, 0.06 * S, 0.012 * S, 1, 2.5), matInterior);
    cargoBulkhead.position.set(0, L.beltlineY + L.cargoWallH * 0.48, L.cargoFrontZ - 0.03 * S);
    const rearHeader = makeMesh('rear_door_header', bakeConvexEdgeHighlight(makeRoundedBox(L.width - 0.06 * S, 0.12 * S, 0.12 * S, 0.018 * S, 2, 2.4)), matBody);
    rearHeader.position.set(0, L.cargoRoofY - 0.09 * S, L.cargoRearZ);
    chassisPivot.add(cargoRoof, aeroBrow, cargoFloor, cargoBulkhead, rearHeader);

    const parcelSpecs = [
        { name: 'parcel_large', dims: [0.58 * S, 0.46 * S, 0.62 * S], pos: [0.34 * S, L.beltlineY + 0.24 * S, L.cargoCenterZ + 0.28 * S], rotY: 0.05 },
        { name: 'parcel_med', dims: [0.46 * S, 0.36 * S, 0.48 * S], pos: [-0.36 * S, L.beltlineY + 0.19 * S, L.cargoCenterZ + 0.12 * S], rotY: -0.08 },
        { name: 'parcel_top', dims: [0.42 * S, 0.30 * S, 0.44 * S], pos: [0.32 * S, L.beltlineY + 0.61 * S, L.cargoCenterZ + 0.24 * S], rotY: -0.14 },
        { name: 'parcel_rear', dims: [0.50 * S, 0.34 * S, 0.46 * S], pos: [-0.28 * S, L.beltlineY + 0.18 * S, L.cargoRearZ + 0.48 * S], rotY: 0.11 }
    ];
    for (const p of parcelSpecs) {
        const box = makeMesh(p.name, makeRoundedBox(p.dims[0], p.dims[1], p.dims[2], 0.014 * S, 1, 2.6), matCardboard);
        box.position.set(p.pos[0], p.pos[1], p.pos[2]);
        box.rotation.y = p.rotY;
        const tape = makeMesh(`${p.name}_tape`, makeRoundedBox(0.06 * S, 0.008 * S, p.dims[2] * 0.96, 0.002 * S, 1, 2.8), matTape, false);
        tape.position.set(0, p.dims[1] * 0.5 + 0.003 * S, 0);
        box.add(tape);
        chassisPivot.add(box);
    }

    const rDoorW = (L.width - 0.16 * S) * 0.5;
    const rDoorH = L.cargoWallH - 0.12 * S;
    let rearDoorLHost = null;
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const hingeX = sgn * (L.width * 0.5 - 0.07 * S);
        const rPivot = markNamedPart(mountPivotAtLocal(`rear_door_${side}_pivot`, chassisPivot, [hingeX, L.beltlineY + rDoorH * 0.5, L.cargoRearZ - 0.01 * S], {
            role: 'cargo_door', axes: ['y'], limitsDeg: { y: side === 'l' ? [-135, 0] : [0, 135] }
        }));
        const previewYaw = side === 'l' ? -openAmount * 1.45 : openAmount * 1.45;
        const rHost = makeOffsetGroup(rPivot, `rear_door_${side}_offset`, { rot: [0, previewYaw, 0] });
        if (side === 'l') rearDoorLHost = rHost;

        const leafX = -sgn * (rDoorW * 0.5 + 0.006 * S);
        const doorLeaf = makeMesh(`rear_door_panel_${side}`, bakeConvexEdgeHighlight(makeRoundedBox(rDoorW - 0.016 * S, rDoorH, 0.065 * S, 0.016 * S, 2, 2.4)), matBody);
        doorLeaf.position.set(leafX, 0, -0.025 * S);
        const doorStripe = makeMesh(`rear_door_stripe_${side}`, makeRoundedBox(rDoorW - 0.04 * S, 0.12 * S, 0.016 * S, 0.004 * S, 1, 2.6), matStripe);
        doorStripe.position.set(leafX, -rDoorH * 0.24, -0.058 * S);
        const winFrame = makeMesh(`rear_door_win_frame_${side}`, makeRecessedPanel(rDoorW * 0.68, rDoorH * 0.36, 0.042 * S, 0.022 * S, 0.024 * S, 0.006 * S), matTrim);
        winFrame.rotation.y = Math.PI;
        winFrame.position.set(leafX, rDoorH * 0.22, -0.052 * S);
        const winGlass = makeMesh(`rear_door_glass_${side}`, makeRoundedBox(rDoorW * 0.58, rDoorH * 0.28, 0.014 * S, 0.004 * S, 1, 2.8), matGlass, false);
        winGlass.position.set(leafX, rDoorH * 0.22, -0.056 * S);
        const handle = makeMesh(`rear_door_handle_${side}`, makeRoundedBox(0.042 * S, 0.14 * S, 0.044 * S, 0.010 * S, 1, 2.5), matTrim);
        handle.position.set(-sgn * (rDoorW - 0.09 * S), -rDoorH * 0.06, -0.072 * S);
        rHost.add(doorLeaf, doorStripe, winFrame, winGlass, handle);

        for (const hy of [-rDoorH * 0.32, rDoorH * 0.32]) {
            const hinge = makeMesh(`rear_hinge_${side}_${hy > 0 ? 't' : 'b'}`, makeRoundedBox(0.055 * S, 0.075 * S, 0.06 * S, 0.012 * S, 1, 2.4), matIron);
            hinge.position.set(0, hy, -0.025 * S);
            rHost.add(hinge);
        }
    }

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const rubRail = makeMesh(`side_rub_rail_${tag}`, makeRoundedBox(0.036 * S, 0.11 * S, L.cargoLen + 0.06 * S, 0.010 * S, 1, 2.5), matTrim);
        rubRail.position.set(sgn * (L.width * 0.5 + 0.008 * S), L.beltlineY - 0.18 * S, L.cargoCenterZ);
        const stepBar = makeMesh(`side_step_bar_${tag}`, makeRoundedBox(0.14 * S, 0.048 * S, 0.92 * S, 0.012 * S, 1, 2.5), matIron);
        stepBar.position.set(sgn * (L.width * 0.5 + 0.03 * S), L.groundClearance + 0.04 * S, (L.doorFrontZ + L.doorRearZ) * 0.5);
        const hlY = L.beltlineY - 0.24 * S;
        const hlBezel = makeMesh(`headlight_bezel_${tag}`, makeRecessedPanel(0.32 * S, 0.20 * S, 0.08 * S, 0.022 * S, 0.04 * S, 0.008 * S), matTrim);
        hlBezel.position.set(sgn * 0.68 * S, hlY, L.length * 0.5 - 0.012 * S);
        const hlLens = makeMesh(`headlight_lens_${tag}`, makeRoundedBox(0.24 * S, 0.12 * S, 0.028 * S, 0.010 * S, 1, 2.8), matHeadlight, false);
        hlLens.position.set(sgn * 0.68 * S, hlY + 0.02 * S, L.length * 0.5 + 0.018 * S);
        const hlTurn = makeMesh(`headlight_turn_${tag}`, makeRoundedBox(0.24 * S, 0.038 * S, 0.024 * S, 0.006 * S, 1, 2.8), matBeacon, false);
        hlTurn.position.set(sgn * 0.68 * S, hlY - 0.06 * S, L.length * 0.5 + 0.018 * S);
        const fogLamp = makeMesh(`fog_lamp_${tag}`, makeRoundedBox(0.14 * S, 0.08 * S, 0.03 * S, 0.010 * S, 1, 2.6), matHeadlight, false);
        fogLamp.position.set(sgn * 0.68 * S, L.groundClearance + 0.12 * S, L.length * 0.5 + 0.082 * S);
        const tlBezel = makeMesh(`taillight_bezel_${tag}`, makeRecessedPanel(0.16 * S, 0.44 * S, 0.07 * S, 0.018 * S, 0.032 * S, 0.006 * S), matTrim);
        tlBezel.rotation.y = Math.PI;
        tlBezel.position.set(sgn * (L.width * 0.5 - 0.11 * S), L.beltlineY + 0.08 * S, -L.length * 0.5 + 0.012 * S);
        const tlLens = makeMesh(`taillight_lens_${tag}`, makeRoundedBox(0.10 * S, 0.24 * S, 0.024 * S, 0.008 * S, 1, 2.8), matTailLight, false);
        tlLens.position.set(sgn * (L.width * 0.5 - 0.11 * S), L.beltlineY + 0.14 * S, -L.length * 0.5 - 0.016 * S);
        const tlTurn = makeMesh(`taillight_turn_${tag}`, makeRoundedBox(0.10 * S, 0.10 * S, 0.024 * S, 0.008 * S, 1, 2.8), matBeacon, false);
        tlTurn.position.set(sgn * (L.width * 0.5 - 0.11 * S), L.beltlineY - 0.05 * S, -L.length * 0.5 - 0.016 * S);
        const mudflap = makeMesh(`rear_mudflap_${tag}`, makeRoundedBox(0.28 * S, 0.24 * S, 0.022 * S, 0.006 * S, 1, 2.6), matTrim);
        mudflap.position.set(sgn * L.trackHalfW, L.groundClearance - 0.02 * S, L.rearAxleZ - L.rWheel - 0.08 * S);
        chassisPivot.add(rubRail, stepBar, hlBezel, hlLens, hlTurn, fogLamp, tlBezel, tlLens, tlTurn, mudflap);
    }

    const thirdBrake = makeMesh('rear_third_brake', makeRoundedBox(0.32 * S, 0.055 * S, 0.035 * S, 0.008 * S, 1, 2.6), matTailLight, false);
    thirdBrake.position.set(0, L.cargoRoofY - 0.07 * S, L.cargoRearZ - 0.068 * S);
    const slideRailR = makeMesh('curbside_slide_rail', makeRoundedBox(0.032 * S, 0.042 * S, L.cargoLen * 0.62, 0.008 * S, 1, 2.6), matIron);
    slideRailR.position.set(-(L.width * 0.5 + 0.006 * S), L.beltlineY + 0.04 * S, L.cargoCenterZ - 0.18 * S);
    const slideHandleR = makeMesh('curbside_slide_handle', makeRoundedBox(0.042 * S, 0.045 * S, 0.15 * S, 0.010 * S, 1, 2.5), matTrim);
    slideHandleR.position.set(-(L.width * 0.5 + 0.016 * S), L.beltlineY - 0.04 * S, L.cargoFrontZ - 0.22 * S);
    const fuelFlapL = makeMesh('fuel_filler_flap_l', makeRoundedBox(0.018 * S, 0.15 * S, 0.15 * S, 0.010 * S, 1, 2.5), matTrim);
    fuelFlapL.position.set(L.width * 0.5 + 0.004 * S, L.beltlineY - 0.34 * S, L.doorRearZ - 0.18 * S);
    const antenna = makeMesh('roof_radio_antenna', makeRoundedBox(0.024 * S, 0.28 * S, 0.024 * S, 0.006 * S, 1, 2.5), matIron);
    antenna.position.set(0, L.cabRoofY + 0.11 * S, L.doorFrontZ - 0.38 * S);
    antenna.rotation.x = -0.35;
    chassisPivot.add(thirdBrake, slideRailR, slideHandleR, fuelFlapL, antenna);

    if (hasRoofRack) {
        const rackY = L.cargoRoofY + 0.095 * S;
        const rackHalfW = L.width * 0.42;
        const rackFrontZ = L.cargoFrontZ - 0.12 * S;
        const rackRearZ = L.cargoRearZ + 0.14 * S;
        for (const sgn of [-1, 1]) {
            makeStrutBetween(`rack_rail_${sgn > 0 ? 'l' : 'r'}`, [sgn * rackHalfW, rackY, rackFrontZ], [sgn * rackHalfW, rackY, rackRearZ], 0.022 * S, matIron, { parent: chassisPivot });
            for (const fz of [rackFrontZ - 0.10 * S, L.cargoCenterZ, rackRearZ + 0.10 * S]) {
                makeStrutBetween(`rack_foot_${sgn > 0 ? 'l' : 'r'}_${Math.round(fz * 10)}`, [sgn * rackHalfW, L.cargoRoofY - 0.02 * S, fz], [sgn * rackHalfW, rackY, fz], 0.018 * S, matIron, { parent: chassisPivot });
            }
        }
        for (const cz of [rackFrontZ, L.cargoCenterZ + L.cargoLen * 0.18, L.cargoCenterZ - L.cargoLen * 0.18, rackRearZ]) {
            makeStrutBetween(`rack_crossbar_${Math.round(cz * 10)}`, [-rackHalfW, rackY, cz], [rackHalfW, rackY, cz], 0.020 * S, matIron, { parent: chassisPivot });
        }
        const roofCrateA = makeMesh('roof_crate_a', makeRoundedBox(0.68 * S, 0.30 * S, 0.78 * S, 0.022 * S, 2, 2.4), matCardboard);
        roofCrateA.position.set(-0.24 * S, rackY + 0.16 * S, L.cargoCenterZ + 0.14 * S);
        const roofCrateB = makeMesh('roof_crate_b', makeRoundedBox(0.56 * S, 0.24 * S, 0.56 * S, 0.020 * S, 2, 2.4), matStripe);
        roofCrateB.position.set(0.32 * S, rackY + 0.13 * S, L.cargoCenterZ - 0.36 * S);
        const conduitTube = makeMesh('roof_conduit_tube', makeRoundedBox(0.11 * S, 0.11 * S, L.cargoLen * 0.86, 0.036 * S, 2, 2.2), matSteel);
        conduitTube.position.set(rackHalfW - 0.10 * S, rackY + 0.065 * S, L.cargoCenterZ);
        const beaconBase = makeMesh('roof_beacon_base', makeRoundedBox(0.56 * S, 0.05 * S, 0.18 * S, 0.012 * S, 1, 2.5), matTrim);
        beaconBase.position.set(0, L.cargoRoofY + 0.035 * S, L.cargoFrontZ + 0.02 * S);
        const beaconLens = makeMesh('roof_beacon_lens', makeRoundedBox(0.46 * S, 0.08 * S, 0.14 * S, 0.022 * S, 2, 2.4), matBeacon, false);
        beaconLens.position.set(0, L.cargoRoofY + 0.085 * S, L.cargoFrontZ + 0.02 * S);
        chassisPivot.add(roofCrateA, roofCrateB, conduitTube, beaconBase, beaconLens);

        if (rearDoorLHost) {
            const ladX = -rDoorW * 0.38;
            const ladZ = -0.095 * S;
            for (const lx of [ladX - 0.13 * S, ladX + 0.13 * S]) {
                makeStrutBetween(`ladder_rail_${lx > ladX ? 'o' : 'i'}`, [lx, -rDoorH * 0.42, ladZ], [lx, rDoorH * 0.44, ladZ], 0.016 * S, matIron, { parent: rearDoorLHost });
                makeStrutBetween(`ladder_mount_t_${lx > ladX ? 'o' : 'i'}`, [lx, rDoorH * 0.36, -0.04 * S], [lx, rDoorH * 0.36, ladZ], 0.014 * S, matIron, { parent: rearDoorLHost });
                makeStrutBetween(`ladder_mount_b_${lx > ladX ? 'o' : 'i'}`, [lx, -rDoorH * 0.34, -0.04 * S], [lx, -rDoorH * 0.34, ladZ], 0.014 * S, matIron, { parent: rearDoorLHost });
            }
            for (let i = 0; i < 4; i++) {
                const ry = -rDoorH * 0.30 + i * (rDoorH * 0.21);
                makeStrutBetween(`ladder_rung_${i}`, [ladX - 0.13 * S, ry, ladZ], [ladX + 0.13 * S, ry, ladZ], 0.014 * S, matSteel, { parent: rearDoorLHost });
            }
        }
    }

    const flareGeo = new THREE.TorusGeometry(L.rWheel + 0.056 * S, 0.040 * S, 6, 14, Math.PI);
    flareGeo.rotateY(Math.PI * 0.5);
    for (const [axleTag, zPos, canSteer] of [['f', L.frontAxleZ, true], ['r', L.rearAxleZ, false]]) {
        makeStrutBetween(`axle_shaft_${axleTag}`, [-L.trackHalfW, L.rWheel, zPos], [L.trackHalfW, L.rWheel, zPos], 0.048 * S, matIron, { parent: chassisPivot });
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const flare = makeMesh(`fender_flare_${axleTag}${side}`, flareGeo, matTrim);
            flare.position.set(sgn * (L.width * 0.5 + 0.012 * S), L.rWheel, zPos);
            chassisPivot.add(flare);

            const host = canSteer
                ? mountPivotAtLocal(`steer_${axleTag}${side}_pivot`, chassisPivot, [sgn * L.trackHalfW, L.rWheel, zPos], { role: 'wheel_steer', axes: ['y'], limitsDeg: { y: [-34, 34] } })
                : chassisPivot;
            const wPivot = mountPivotAtLocal(`wheel_${axleTag}${side}_pivot`, host, canSteer ? [0, 0, 0] : [sgn * L.trackHalfW, L.rWheel, zPos], { role: 'wheel_roll', axes: ['x'], limitsDeg: { x: [-360, 360] } });
            buildVehicleWheel(`wheel_${axleTag}${side}`, wPivot, { scale: S, wheelR: L.rWheel, tireW: L.tireW, side, spokeCount: 6 }, { tire: matTire, rim: matRim, rotor: matRotor, caliper: matCaliper });
        }
    }
    flareGeo.dispose();

    addSocket('driver_seat', chassisPivot, interior?.driverSeatPos || [0.38 * S, L.groundClearance + 0.42 * S, L.doorRearZ + 0.34 * S], [0, 0, 0], { accepts: ['character_driver'] });
    addSocket('cargo_slot_1', chassisPivot, [0.0, L.beltlineY + 0.02 * S, L.cargoCenterZ - 0.15 * S], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    addSocket('cargo_slot_2', chassisPivot, [0.0, L.beltlineY + 0.02 * S, L.cargoCenterZ + 0.55 * S], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    addSocket('roof_mount', chassisPivot, [0, L.cargoRoofY + (hasRoofRack ? 0.10 * S : 0.02 * S), L.cargoCenterZ], [0, 0, 0], { accepts: ['prop_small'] });

    addAutoCollider(chassisPivot, { name: 'col_van_body', type: 'box', parentNode: chassisPivot, layer: 'vehicle' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom',
        rigMetrics: { wheelRadius: Number(L.rWheel.toFixed(4)), wheelbase: Number((L.frontAxleZ - L.rearAxleZ).toFixed(4)) }
    });
}