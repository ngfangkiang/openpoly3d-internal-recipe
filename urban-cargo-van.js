// Asset: urban_cargo_van | Pack: vehicle_pack | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16A_wheeled_aircraft | Rig: wheeled_vehicle | Style: stylized_hero
// Features: Wheel-well chassis, openable cab & rear barn doors, cargo bay interior, optional roof utility rack & 512px livery.

export const meta = {
    id: 'urban_cargo_van',
    name: 'Urban Cargo Van',
    pack: 'vehicle_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: {
        surface: 'floor',
        clearanceRadius: 2.55,
        canStackOnTop: false,
        defaultForwardAxis: '+Z',
        upAxis: '+Y'
    },
    affordances: ['driveable_vehicle', 'openable_doors', 'cargo_transport'],
    sceneTags: ['vehicle', 'van', 'cargo', 'delivery', 'urban', 'stylized_hero'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: {
            type: 'select',
            group: 'style',
            default: 'express_white',
            options: ['express_white', 'courier_amber', 'metro_navy']
        },
        accentColor: { type: 'color', group: 'style', default: '' },
        chassisLength: { type: 'number', group: 'proportion', default: 4.4, min: 4.0, max: 4.8, step: 0.2 },
        hasRoofRack: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Express Utility Van',
            values: {
                colorway: 'express_white',
                accentColor: '',
                chassisLength: 4.4,
                hasRoofRack: true,
                openAmount: 0.0,
                nightMode: false,
                scale: 1.0
            }
        },
        compact_min: {
            label: 'Compact City Courier',
            values: {
                colorway: 'courier_amber',
                accentColor: '',
                chassisLength: 4.0,
                hasRoofRack: false,
                openAmount: 0.0,
                nightMode: false,
                scale: 0.9
            }
        },
        grand_max: {
            label: 'Extended Freight Open',
            values: {
                colorway: 'express_white',
                accentColor: '',
                chassisLength: 4.8,
                hasRoofRack: true,
                openAmount: 0.8,
                nightMode: false,
                scale: 1.1
            }
        },
        night_or_state: {
            label: 'Night Metro Shift',
            values: {
                colorway: 'metro_navy',
                accentColor: '#00E5FF',
                chassisLength: 4.4,
                hasRoofRack: false,
                openAmount: 0.0,
                nightMode: true,
                scale: 1.0
            }
        },
        alt_silhouette: {
            label: 'Long Wheelbase Unload',
            values: {
                colorway: 'courier_amber',
                accentColor: '#FF9E2C',
                chassisLength: 4.6,
                hasRoofRack: false,
                openAmount: 0.6,
                nightMode: false,
                scale: 1.0
            }
        }
    },
    relatedAssets: [
        'city_delivery_scooter',
        'urban_box_truck',
        'warehouse_pallet_stack',
        'city_asphalt_road_straight'
    ],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeGroup, makeOffsetGroup, mountPivotAtLocal,
        makeWheelWellChassis, buildVehicleGreenhouse, buildArticulatedVehicleDoor,
        buildVehicleSideMirror, buildVehicleWheel, buildVehicleInterior,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['express_white', 'courier_amber', 'metro_navy'], 'express_white');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const chassisLength = clamp(options.chassisLength, 4.0, 4.8, 4.4);
    const hasRoofRack = options.hasRoofRack !== undefined ? Boolean(options.hasRoofRack) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, chassisLength, hasRoofRack, openAmount, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        subArchetype: '16A_wheeled_aircraft',
        rigClass: 'wheeled_vehicle',
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        express_white: {
            body: '#EEF3F8',
            stripe: '#2F6FD6',
            trim: '#2A303A',
            rim: '#B8C4D0',
            caliper: '#D9483B',
            crate: '#B88752',
            light: '#FFF3D6',
            beacon: '#FF9E2C',
            label: 'METRO EXPRESS',
            code: 'VAN-04'
        },
        courier_amber: {
            body: '#E09F3E',
            stripe: '#26303D',
            trim: '#252930',
            rim: '#C8D0D8',
            caliper: '#C93B4B',
            crate: '#9C6B3F',
            light: '#FFF3D6',
            beacon: '#FF9E2C',
            label: 'RAPID PARCEL',
            code: 'EXP-18'
        },
        metro_navy: {
            body: '#2C4263',
            stripe: '#00C4E8',
            trim: '#1E232B',
            rim: '#9AA6B4',
            caliper: '#00E5FF',
            crate: '#A87846',
            light: '#D8F6FF',
            beacon: '#00E5FF',
            label: 'NIGHT FREIGHT',
            code: 'LOG-09'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.express_white;
    const lightHex = resolveHex(accentColor, pal.light);
    const beaconHex = resolveHex(accentColor, pal.beacon);

    const frontAxleZRaw = chassisLength * 0.5 - 0.78;
    const rearAxleZRaw = -(chassisLength * 0.5 - 0.94);
    const doorFrontZRaw = frontAxleZRaw - 0.50;
    const doorRearZRaw = doorFrontZRaw - 0.86;

    const L = strictLayout({
        S,
        length: chassisLength * S,
        halfL: chassisLength * 0.5 * S,
        width: 1.98 * S,
        halfW: 0.99 * S,
        groundClearance: 0.25 * S,
        beltlineY: 0.96 * S,
        roofY: 2.02 * S,
        rWheel: 0.40 * S,
        tireW: 0.29 * S,
        frontAxleZ: frontAxleZRaw * S,
        rearAxleZ: rearAxleZRaw * S,
        trackHalfW: 0.85 * S,
        doorFrontZ: doorFrontZRaw * S,
        doorRearZ: doorRearZRaw * S,
        doorBotY: 0.39 * S,
        cargoFrontZ: (doorRearZRaw - 0.04) * S,
        cargoRearZ: -(chassisLength * 0.5 - 0.05) * S,
        cargoOuterHalfW: 0.94 * S,
        cargoWallThick: 0.09 * S,
        cargoFloorY: 0.48 * S,
        cargoInnerTopY: 1.94 * S
    });

    const matBody = makeMat('mat_van_body', 'primary_surface', {
        color: pal.body,
        roughness: Math.min(0.28, roleProfile.roughnessLadder.armorOrPaint),
        metalness: 0.12,
        hdrClearcoat: 0.72
    });
    const matTrim = makeMat('mat_van_trim', 'secondary_trim', {
        color: pal.trim,
        roughness: 0.82,
        metalness: 0.04,
        microKind: 'rubber'
    });
    const matInterior = makeMat('mat_van_interior', 'secondary_trim', {
        color: '#3B424E',
        roughness: 0.84,
        metalness: 0.04,
        microKind: 'panel_lines'
    });
    const matTire = makeMat('mat_van_tire', 'secondary_trim', {
        color: '#1E2229',
        roughness: 0.88,
        metalness: 0.02,
        microKind: 'rubber',
        aoAxis: 'radial_x'
    });
    const matRim = makeMat('mat_van_rim', 'metal_hardware', {
        color: pal.rim,
        roughness: 0.26,
        metalness: 0.54,
        hdrMetalness: 0.90,
        aoAxis: 'radial_x'
    });
    const matRotor = makeMat('mat_van_rotor', 'metal_hardware', {
        color: '#6C7582',
        roughness: 0.34,
        metalness: 0.54,
        hdrMetalness: 0.85,
        aoAxis: 'radial_x'
    });
    const matCaliper = makeMat('mat_van_caliper', 'primary_surface', {
        color: pal.caliper,
        roughness: 0.30,
        metalness: 0.18,
        aoAxis: 'radial_x'
    });
    const matChrome = makeMat('mat_van_chrome', 'metal_hardware', {
        color: '#C8D3DF',
        roughness: 0.20,
        metalness: 0.56,
        hdrMetalness: 0.92
    });
    const matRack = makeMat('mat_van_rack', 'metal_hardware', {
        color: '#464E59',
        roughness: 0.34,
        metalness: 0.52,
        hdrMetalness: 0.84
    });
    const matCrate = makeMat('mat_van_crate', 'wood_natural', {
        color: pal.crate,
        roughness: 0.74,
        metalness: 0.03,
        microKind: 'wood'
    });
    const matStrap = makeMat('mat_van_strap', 'cloth_accent', {
        color: pal.stripe,
        roughness: 0.72,
        metalness: 0.04,
        microKind: 'cloth_fold'
    });
    const matGlass = makeMat('mat_van_glass', 'glass_clear', {
        color: '#8FD3F4',
        roughness: 0.08,
        metalness: 0.15,
        transparent: true,
        opacity: 0.54,
        side: THREE.FrontSide,
        depthWrite: false
    });
    const matLight = makeMat('mat_van_headlight', 'emissive_core', {
        color: lightHex,
        roughness: 0.12,
        metalness: 0.05,
        emissive: lightHex,
        emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: lightHex,
        dayEmissiveIntensity: 0.28,
        nightEmissive: lightHex,
        nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });
    const matTailLight = makeMat('mat_van_taillight', 'emissive_core', {
        color: '#FF2A3C',
        roughness: 0.14,
        metalness: 0.05,
        emissive: '#FF2A3C',
        emissiveIntensity: nightMode ? 1.45 : 0.25,
        dayEmissive: '#FF2A3C',
        dayEmissiveIntensity: 0.25,
        nightEmissive: '#FF2A3C',
        nightEmissiveIntensity: 1.45,
        nightUseAccent: false
    });
    const matBeacon = makeMat('mat_van_beacon', 'emissive_core', {
        color: beaconHex,
        roughness: 0.14,
        metalness: 0.05,
        emissive: beaconHex,
        emissiveIntensity: nightMode ? 1.5 : 0.3,
        dayEmissive: beaconHex,
        dayEmissiveIntensity: 0.3,
        nightEmissive: beaconHex,
        nightEmissiveIntensity: 1.5,
        nightUseAccent: true
    });

    const matLiveryDecal = makeCanvasDecal('decal_van_livery', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = pal.stripe;
        ctx.fillRect(16, h * 0.58, w - 32, 34);
        ctx.fillStyle = pal.beacon;
        ctx.beginPath();
        ctx.moveTo(w - 130, h * 0.58);
        ctx.lineTo(w - 92, h * 0.58);
        ctx.lineTo(w - 116, h * 0.58 + 34);
        ctx.lineTo(w - 154, h * 0.58 + 34);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = colorway === 'metro_navy' ? '#EEF5FB' : '#1E2530';
        ctx.font = 'bold 48px sans-serif';
        ctx.textAlign = 'left';
        ctx.fillText(pal.label, 24, h * 0.44, w - 150);
        ctx.fillStyle = '#FFFFFF';
        ctx.font = 'bold 24px monospace';
        ctx.fillText(pal.code, 28, h * 0.58 + 25, 160);
    }, { width: 512, height: 256, roughness: 0.36, metalness: 0.06 });

    const matPlateDecal = makeCanvasDecal('decal_van_plate', (ctx, w, h) => {
        ctx.fillStyle = '#1B2028';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#E6ECF2';
        ctx.lineWidth = 8;
        ctx.strokeRect(8, 8, w - 16, h - 16);
        ctx.fillStyle = '#F5F7FA';
        ctx.font = 'bold 52px monospace';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('MY 8042', w * 0.5, h * 0.54, w - 28);
    }, { width: 256, height: 128, transparent: false, roughness: 0.45, metalness: 0.1 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.express_white;
        const lx = rHex(applied.accentColor, p.light);
        const bx = rHex(applied.accentColor, p.beacon);
        if (matByName.mat_van_body) matByName.mat_van_body.color.set(p.body);
        if (matByName.mat_van_trim) matByName.mat_van_trim.color.set(p.trim);
        if (matByName.mat_van_rim) matByName.mat_van_rim.color.set(p.rim);
        if (matByName.mat_van_caliper) matByName.mat_van_caliper.color.set(p.caliper);
        if (matByName.mat_van_crate) matByName.mat_van_crate.color.set(p.crate);
        if (matByName.mat_van_strap) matByName.mat_van_strap.color.set(p.stripe);
        if (matByName.mat_van_headlight) {
            matByName.mat_van_headlight.color.set(lx);
            setDayEmissive(matByName.mat_van_headlight, lx, 0.28);
            setNightEmissive(matByName.mat_van_headlight, lx, 1.55);
        }
        if (matByName.mat_van_beacon) {
            matByName.mat_van_beacon.color.set(bx);
            setDayEmissive(matByName.mat_van_beacon, bx, 0.3);
            setNightEmissive(matByName.mat_van_beacon, bx, 1.5);
        }
    });

    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, 0, 0], {
        role: 'vehicle_chassis',
        order: 'YXZ',
        axes: ['x', 'z'],
        limitsDeg: { x: [-5, 5], z: [-5, 5] }
    }));

    const chassisGeo = makeWheelWellChassis({
        length: L.length,
        width: L.width,
        groundClearance: L.groundClearance,
        beltlineY: L.beltlineY,
        hoodSlopeDrop: 0.14 * S,
        hoodLength: 0.64 * S,
        trunkSlopeDrop: 0.0,
        trunkLength: 0.06 * S,
        doorCutout: { zRear: L.doorRearZ, zFront: L.doorFrontZ, botY: L.doorBotY },
        axles: [
            { z: L.frontAxleZ, wheelRadius: L.rWheel, clearance: 0.055 * S, tireWidth: L.tireW },
            { z: L.rearAxleZ, wheelRadius: L.rWheel, clearance: 0.055 * S, tireWidth: L.tireW }
        ]
    });
    chassisPivot.add(markNamedPart(makeMesh('van_lower_chassis', chassisGeo, matBody)));
    chassisGeo.dispose();

    const frontBumper = makeMesh('front_bumper', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 1.02, 0.24 * S, 0.22 * S, 0.032 * S, 2, 2.4)), matTrim);
    frontBumper.position.set(0, L.groundClearance + 0.10 * S, L.halfL - 0.02 * S);
    const frontGrille = makeMesh('front_grille', makeRecessedPanel(L.width * 0.62, 0.28 * S, 0.08 * S, 0.026 * S, 0.045 * S, 0.008 * S), matTrim);
    frontGrille.position.set(0, L.groundClearance + 0.42 * S, L.halfL - 0.01 * S);
    const grilleBar = makeMesh('grille_chrome_bar', makeRoundedBox(L.width * 0.54, 0.032 * S, 0.028 * S, 0.008 * S, 1, 2.4), matChrome);
    grilleBar.position.set(0, L.groundClearance + 0.44 * S, L.halfL + 0.026 * S);
    const frontBadge = makeMesh('front_emblem', makeRoundedBox(0.16 * S, 0.09 * S, 0.03 * S, 0.012 * S, 1, 2.4), matChrome);
    frontBadge.position.set(0, L.groundClearance + 0.44 * S, L.halfL + 0.036 * S);
    const frontPlateHost = makeMesh('front_license_plate', makeRoundedBox(0.38 * S, 0.13 * S, 0.025 * S, 0.005 * S, 1, 2.4), matTrim);
    frontPlateHost.position.set(0, L.groundClearance + 0.11 * S, L.halfL + 0.095 * S);
    mountSurfaceDecal('front_plate_decal', frontPlateHost, matPlateDecal, [0.34 * S, 0.11 * S], { face: '+z', surfaceOffset: 0.0045 });
    chassisPivot.add(frontBumper, frontGrille, grilleBar, frontBadge, frontPlateHost);

    const rearStepBumper = makeMesh('rear_step_bumper', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 1.02, 0.19 * S, 0.24 * S, 0.028 * S, 2, 2.4)), matTrim);
    rearStepBumper.position.set(0, L.groundClearance + 0.09 * S, -L.halfL - 0.03 * S);
    const stepTread = makeMesh('rear_step_tread', makeRoundedBox(L.width * 0.72, 0.028 * S, 0.14 * S, 0.006 * S, 1, 2.5), matChrome);
    stepTread.position.set(0, L.groundClearance + 0.192 * S, -L.halfL - 0.06 * S);
    chassisPivot.add(rearStepBumper, stepTread);

    const exhaustGeo = makeLatheProfile([[0, 0], [0.036 * S, 0], [0.042 * S, 0.02 * S], [0.042 * S, 0.18 * S], [0.032 * S, 0.18 * S], [0, 0.16 * S]], 10);
    exhaustGeo.rotateX(Math.PI * 0.5);
    const exhaustPipe = makeMesh('exhaust_tip_r', exhaustGeo, matChrome);
    exhaustPipe.position.set(-0.62 * S, L.groundClearance + 0.04 * S, -L.halfL - 0.09 * S);
    chassisPivot.add(exhaustPipe);
    exhaustGeo.dispose();

    const gh = buildVehicleGreenhouse('van_cab_greenhouse', chassisPivot, {
        scale: S,
        beltlineY: L.beltlineY,
        roofY: L.roofY,
        cabinHalfW: L.cargoOuterHalfW,
        roofHalfW: L.cargoOuterHalfW - 0.08 * S,
        frontBotZ: L.doorFrontZ + 0.24 * S,
        frontTopZ: L.doorFrontZ - 0.14 * S,
        rearBotZ: L.doorRearZ - 0.02 * S,
        rearTopZ: L.doorRearZ - 0.02 * S,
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
        }, { body: matBody, trim: matTrim, interior: matInterior, glass: matGlass });
        buildVehicleSideMirror(side, door, { body: matBody, trim: matTrim, glass: matGlass }, { scale: S });
    }

    const interior = buildVehicleInterior(chassisPivot, {
        scale: S,
        width: L.width,
        groundClearance: L.groundClearance,
        beltlineY: L.beltlineY,
        doorFrontZ: L.doorFrontZ,
        seatZ: (L.doorFrontZ + L.doorRearZ) * 0.5 - 0.08 * S,
        hudColor: lightHex
    }, { trim: matTrim, interior: matInterior });

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const wiper = makeMesh(`windshield_wiper_${tag}`, makeRoundedBox(0.42 * S, 0.02 * S, 0.02 * S, 0.004 * S, 1, 2.4), matTrim);
        wiper.position.set(sgn * 0.34 * S, L.beltlineY + 0.05 * S, L.doorFrontZ + 0.25 * S);
        wiper.rotation.z = sgn * 0.12;
        chassisPivot.add(wiper);
    }

    const cargoLen = L.cargoFrontZ - L.cargoRearZ;
    const cargoCenterZ = (L.cargoFrontZ + L.cargoRearZ) * 0.5;
    const upperWallH = L.roofY - L.beltlineY - 0.02 * S;
    const upperWallMidY = L.beltlineY + upperWallH * 0.5;
    const cargoInnerHalfW = L.cargoOuterHalfW - L.cargoWallThick;

    const cargoFloor = makeMesh('cargo_bay_floor', makeRoundedBox(cargoInnerHalfW * 2.02, 0.08 * S, cargoLen - 0.04 * S, 0.01 * S, 1, 2.5), matInterior);
    cargoFloor.position.set(0, L.cargoFloorY - 0.04 * S, cargoCenterZ);
    const cargoBulkhead = makeMesh('cargo_cab_bulkhead', makeRoundedBox(cargoInnerHalfW * 2.0, L.roofY - L.cargoFloorY - 0.06 * S, 0.07 * S, 0.012 * S, 1, 2.5), matInterior);
    cargoBulkhead.position.set(0, (L.cargoFloorY + L.roofY - 0.06 * S) * 0.5, L.cargoFrontZ - 0.03 * S);
    const cargoRoof = makeMesh('cargo_roof_panel', bakeConvexEdgeHighlight(makeRoundedBox(L.cargoOuterHalfW * 1.94, 0.09 * S, cargoLen + 0.06 * S, 0.032 * S, 2, 2.4)), matBody);
    cargoRoof.position.set(0, L.roofY - 0.025 * S, cargoCenterZ - 0.01 * S);
    const roofDomeLight = makeMesh('cargo_interior_light', makeRoundedBox(0.28 * S, 0.03 * S, 0.14 * S, 0.008 * S, 1, 2.4), matLight, false);
    roofDomeLight.position.set(0, L.cargoInnerTopY - 0.01 * S, cargoCenterZ);
    chassisPivot.add(cargoFloor, cargoBulkhead, cargoRoof, roofDomeLight);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const sideWall = makeMesh(`cargo_wall_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(L.cargoWallThick, upperWallH, cargoLen, 0.022 * S, 2, 2.4)), matBody);
        sideWall.position.set(sgn * (L.cargoOuterHalfW - L.cargoWallThick * 0.5), upperWallMidY, cargoCenterZ);
        chassisPivot.add(sideWall);

        const panelW = cargoLen * 0.72;
        const sideRecess = makeMesh(`cargo_side_panel_${tag}`, makeRecessedPanel(0.032 * S, upperWallH * 0.62, panelW, 0.045 * S, 0.018 * S, 0.008 * S, { upAxis: sgn > 0 ? '+x' : '-x' }), matBody);
        sideRecess.position.set(sgn * (L.cargoOuterHalfW + 0.006 * S), upperWallMidY + 0.04 * S, cargoCenterZ);
        chassisPivot.add(sideRecess);

        mountSurfaceDecal(`van_livery_${tag}`, sideWall, matLiveryDecal, [panelW * 0.86, upperWallH * 0.52], {
            face: sgn > 0 ? '+x' : '-x',
            surfaceOffset: 0.026 * S,
            conformToSurface: 'auto'
        });

        const rubStripLen = Math.max(0.6 * S, (L.frontAxleZ - L.rWheel) - (L.rearAxleZ + L.rWheel) - 0.18 * S);
        const rubStripZ = (L.frontAxleZ + L.rearAxleZ) * 0.5;
        const rubStrip = makeMesh(`side_rub_strip_${tag}`, makeRoundedBox(0.042 * S, 0.12 * S, rubStripLen, 0.012 * S, 1, 2.4), matTrim);
        rubStrip.position.set(sgn * (L.halfW + 0.008 * S), L.groundClearance + 0.24 * S, rubStripZ);
        chassisPivot.add(rubStrip);
    }

    const slideTrack = makeMesh('sliding_door_track_r', makeRoundedBox(0.034 * S, 0.038 * S, cargoLen * 0.52, 0.008 * S, 1, 2.4), matTrim);
    slideTrack.position.set(-(L.cargoOuterHalfW + 0.012 * S), L.beltlineY + 0.06 * S, cargoCenterZ - cargoLen * 0.14);
    const slideHandle = makeMesh('sliding_door_handle_r', makeRoundedBox(0.04 * S, 0.042 * S, 0.15 * S, 0.01 * S, 1, 2.4), matTrim);
    slideHandle.position.set(-(L.cargoOuterHalfW + 0.016 * S), L.beltlineY + 0.14 * S, L.cargoFrontZ - 0.22 * S);
    const fuelCap = makeMesh('fuel_filler_flap_l', makeRoundedBox(0.022 * S, 0.16 * S, 0.16 * S, 0.012 * S, 1, 2.4), matTrim);
    fuelCap.position.set(L.halfW + 0.005 * S, L.beltlineY - 0.18 * S, L.doorRearZ - 0.16 * S);
    chassisPivot.add(slideTrack, slideHandle, fuelCap);

    const cargoBox1 = makeMesh('cargo_parcel_box_1', bakeConvexEdgeHighlight(makeRoundedBox(0.68 * S, 0.56 * S, 0.72 * S, 0.02 * S, 1, 2.5)), matCrate);
    cargoBox1.position.set(0.32 * S, L.cargoFloorY + 0.28 * S, cargoCenterZ + 0.34 * S);
    const cargoBox2 = makeMesh('cargo_parcel_box_2', bakeConvexEdgeHighlight(makeRoundedBox(0.58 * S, 0.44 * S, 0.62 * S, 0.02 * S, 1, 2.5)), matCrate);
    cargoBox2.position.set(-0.34 * S, L.cargoFloorY + 0.22 * S, cargoCenterZ - 0.18 * S);
    cargoBox2.rotation.y = 0.14;
    const cargoStrap = makeMesh('cargo_box_strap', makeRoundedBox(0.70 * S, 0.04 * S, 0.09 * S, 0.006 * S, 1, 2.4), matStrap);
    cargoStrap.position.set(0.32 * S, L.cargoFloorY + 0.565 * S, cargoCenterZ + 0.34 * S);
    chassisPivot.add(cargoBox1, cargoBox2, cargoStrap);

    const rearDoorH = L.roofY - L.cargoFloorY - 0.08 * S;
    const rearDoorW = cargoInnerHalfW - 0.012 * S;
    const rearDoorMidY = L.cargoFloorY + rearDoorH * 0.5 + 0.01 * S;
    const rearDoorOpenRad = openAmount * (110 * Math.PI / 180);

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const hingeX = sgn * cargoInnerHalfW;
        const doorPivot = markNamedPart(mountPivotAtLocal(`cargo_door_${side}_pivot`, chassisPivot, [hingeX, rearDoorMidY, L.cargoRearZ], {
            role: 'cargo_door',
            axes: ['y'],
            limitsDeg: side === 'l' ? { y: [-125, 0] } : { y: [0, 125] },
            defaultOpenRatio: openAmount
        }));
        const doorHost = makeOffsetGroup(doorPivot, `cargo_door_${side}_offset`, { rot: [0, -sgn * rearDoorOpenRad, 0] });

        const leaf = makeMesh(`cargo_door_leaf_${side}`, bakeConvexEdgeHighlight(makeRoundedBox(rearDoorW, rearDoorH, 0.075 * S, 0.016 * S, 2, 2.4)), matBody);
        leaf.position.set(-sgn * (rearDoorW * 0.5 + 0.005 * S), 0, 0);
        const upperPanel = makeMesh(`cargo_door_window_frame_${side}`, makeRecessedPanel(rearDoorW * 0.74, rearDoorH * 0.34, 0.036 * S, 0.032 * S, 0.02 * S, 0.006 * S), matTrim);
        upperPanel.rotation.y = Math.PI;
        upperPanel.position.set(-sgn * (rearDoorW * 0.5), rearDoorH * 0.24, -0.034 * S);
        const upperGlass = makeMesh(`cargo_door_glass_${side}`, makeRoundedBox(rearDoorW * 0.64, rearDoorH * 0.26, 0.018 * S, 0.006 * S, 1, 2.4), matGlass, false);
        upperGlass.position.set(-sgn * (rearDoorW * 0.5), rearDoorH * 0.24, -0.038 * S);
        const handle = makeMesh(`cargo_door_handle_${side}`, makeRoundedBox(0.048 * S, 0.15 * S, 0.042 * S, 0.01 * S, 1, 2.4), matTrim);
        handle.position.set(-sgn * (rearDoorW - 0.10 * S), -0.04 * S, -0.052 * S);
        doorHost.add(leaf, upperPanel, upperGlass, handle);

        for (const [hIdx, hy] of [-rearDoorH * 0.32, rearDoorH * 0.32].entries()) {
            const hinge = makeMesh(`cargo_door_hinge_${side}_${hIdx}`, makeRoundedBox(0.065 * S, 0.075 * S, 0.055 * S, 0.01 * S, 1, 2.4), matChrome);
            hinge.position.set(-sgn * 0.02 * S, hy, -0.045 * S);
            doorHost.add(hinge);
        }

        if (side === 'l') {
            const rearPlateHost = makeMesh('rear_license_plate', makeRoundedBox(0.36 * S, 0.13 * S, 0.024 * S, 0.005 * S, 1, 2.4), matTrim);
            rearPlateHost.position.set(-rearDoorW * 0.48, -rearDoorH * 0.20, -0.045 * S);
            mountSurfaceDecal('rear_plate_decal', rearPlateHost, matPlateDecal, [0.32 * S, 0.11 * S], { face: '-z', surfaceOffset: 0.0045 });
            doorHost.add(rearPlateHost);
        }
    }

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const hlY = L.beltlineY - 0.24 * S;
        const hlBezel = makeMesh(`headlight_bezel_${tag}`, makeRecessedPanel(0.32 * S, 0.20 * S, 0.08 * S, 0.024 * S, 0.036 * S, 0.008 * S), matTrim);
        hlBezel.position.set(sgn * 0.72 * S, hlY, L.halfL - 0.012 * S);
        const hlLens = makeMesh(`headlight_lens_${tag}`, makeRoundedBox(0.25 * S, 0.12 * S, 0.028 * S, 0.01 * S, 1, 2.6), matLight, false);
        hlLens.position.set(sgn * 0.72 * S, hlY, L.halfL + 0.018 * S);
        const fogLens = makeMesh(`foglight_lens_${tag}`, makeRoundedBox(0.14 * S, 0.075 * S, 0.024 * S, 0.008 * S, 1, 2.6), matBeacon, false);
        fogLens.position.set(sgn * 0.74 * S, L.groundClearance + 0.11 * S, L.halfL + 0.095 * S);

        const tlBezel = makeMesh(`taillight_bezel_${tag}`, makeRecessedPanel(0.16 * S, 0.46 * S, 0.075 * S, 0.02 * S, 0.03 * S, 0.006 * S), matTrim);
        tlBezel.rotation.y = Math.PI;
        tlBezel.position.set(sgn * (L.cargoOuterHalfW - 0.06 * S), L.beltlineY + 0.08 * S, -L.halfL + 0.015 * S);
        const tlLens = makeMesh(`taillight_lens_${tag}`, makeRoundedBox(0.105 * S, 0.30 * S, 0.026 * S, 0.008 * S, 1, 2.6), matTailLight, false);
        tlLens.position.set(sgn * (L.cargoOuterHalfW - 0.06 * S), L.beltlineY + 0.13 * S, -L.halfL - 0.015 * S);
        const turnLens = makeMesh(`turn_signal_${tag}`, makeRoundedBox(0.105 * S, 0.09 * S, 0.026 * S, 0.008 * S, 1, 2.6), matBeacon, false);
        turnLens.position.set(sgn * (L.cargoOuterHalfW - 0.06 * S), L.beltlineY - 0.08 * S, -L.halfL - 0.015 * S);

        chassisPivot.add(hlBezel, hlLens, fogLens, tlBezel, tlLens, turnLens);
    }

    const roofAntenna = makeMesh('cab_roof_antenna', makeRoundedBox(0.05 * S, 0.10 * S, 0.16 * S, 0.014 * S, 1, 2.4), matTrim);
    roofAntenna.position.set(0, L.roofY + 0.04 * S, L.doorFrontZ - 0.34 * S);
    chassisPivot.add(roofAntenna);

    if (hasRoofRack) {
        const rackGroup = makeGroup('roof_utility_rack');
        const rackHalfW = L.cargoOuterHalfW - 0.16 * S;
        const rackFrontZ = L.cargoFrontZ - 0.10 * S;
        const rackRearZ = L.cargoRearZ + 0.14 * S;
        const rackLen = rackFrontZ - rackRearZ;
        const rackMidZ = (rackFrontZ + rackRearZ) * 0.5;
        const rackY = L.roofY + 0.13 * S;
        const rTube = 0.022 * S;

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            makeStrutBetween(`rack_rail_${tag}`, [sgn * rackHalfW, rackY, rackRearZ], [sgn * rackHalfW, rackY, rackFrontZ], rTube, matRack, { parent: rackGroup });
            for (const [fIdx, zFoot] of [rackRearZ + 0.12 * S, rackMidZ, rackFrontZ - 0.12 * S].entries()) {
                makeStrutBetween(`rack_foot_${tag}_${fIdx}`, [sgn * rackHalfW, L.roofY - 0.01 * S, zFoot], [sgn * rackHalfW, rackY, zFoot], 0.018 * S, matRack, { parent: rackGroup });
            }
        }
        for (let i = 0; i < 4; i++) {
            const zBar = rackRearZ + (rackLen * i) / 3;
            makeStrutBetween(`rack_crossbar_${i}`, [-rackHalfW, rackY - 0.01 * S, zBar], [rackHalfW, rackY - 0.01 * S, zBar], 0.018 * S, matRack, { parent: rackGroup });
        }

        const conduitGeo = makeLatheProfile([[0, 0], [0.068 * S, 0], [0.068 * S, rackLen * 0.94], [0, rackLen * 0.94]], 10);
        conduitGeo.rotateX(Math.PI * 0.5);
        const conduitPipe = makeMesh('roof_conduit_tube_l', conduitGeo, matChrome);
        conduitPipe.position.set(rackHalfW - 0.14 * S, rackY + 0.075 * S, rackRearZ + rackLen * 0.03);
        conduitGeo.dispose();

        const roofCrate = makeMesh('roof_storage_case_r', bakeConvexEdgeHighlight(makeRoundedBox(0.56 * S, 0.24 * S, 0.78 * S, 0.025 * S, 2, 2.4)), matCrate);
        roofCrate.position.set(-rackHalfW + 0.34 * S, rackY + 0.12 * S, rackMidZ - 0.12 * S);
        const roofStrap = makeMesh('roof_case_strap', makeRoundedBox(0.59 * S, 0.255 * S, 0.07 * S, 0.008 * S, 1, 2.4), matStrap);
        roofStrap.position.set(-rackHalfW + 0.34 * S, rackY + 0.12 * S, rackMidZ - 0.12 * S);

        const beaconBase = makeMesh('roof_beacon_base', makeRoundedBox(0.24 * S, 0.04 * S, 0.16 * S, 0.01 * S, 1, 2.4), matTrim);
        beaconBase.position.set(0, rackY + 0.025 * S, rackFrontZ - 0.06 * S);
        const beaconDome = makeMesh('roof_beacon_dome', makeRoundedBox(0.18 * S, 0.08 * S, 0.11 * S, 0.02 * S, 2, 2.4), matBeacon, false);
        beaconDome.position.set(0, rackY + 0.075 * S, rackFrontZ - 0.06 * S);

        rackGroup.add(conduitPipe, roofCrate, roofStrap, beaconBase, beaconDome);
        chassisPivot.add(rackGroup);
    }

    const flareGeo = new THREE.TorusGeometry(L.rWheel + 0.056 * S, 0.04 * S, 6, 14, Math.PI);
    flareGeo.rotateY(Math.PI * 0.5);
    for (const [axleTag, zPos, canSteer] of [['f', L.frontAxleZ, true], ['r', L.rearAxleZ, false]]) {
        makeStrutBetween(`axle_shaft_${axleTag}`, [-L.trackHalfW, L.rWheel, zPos], [L.trackHalfW, L.rWheel, zPos], 0.048 * S, matTrim, { parent: chassisPivot });
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const flare = makeMesh(`fender_flare_${axleTag}${side}`, flareGeo, matTrim);
            flare.position.set(sgn * (L.halfW + 0.012 * S), L.rWheel, zPos);
            chassisPivot.add(flare);

            if (axleTag === 'r') {
                const mudflap = makeMesh(`rear_mudflap_${side}`, makeRoundedBox(0.28 * S, 0.24 * S, 0.022 * S, 0.005 * S, 1, 2.4), matTrim);
                mudflap.position.set(sgn * L.trackHalfW, L.groundClearance - 0.01 * S, zPos - L.rWheel - 0.07 * S);
                chassisPivot.add(mudflap);
            }

            const host = canSteer
                ? mountPivotAtLocal(`steer_${axleTag}${side}_pivot`, chassisPivot, [sgn * L.trackHalfW, L.rWheel, zPos], {
                    role: 'wheel_steer',
                    axes: ['y'],
                    limitsDeg: { y: [-32, 32] }
                })
                : chassisPivot;
            const wPivot = mountPivotAtLocal(`wheel_${axleTag}${side}_pivot`, host, canSteer ? [0, 0, 0] : [sgn * L.trackHalfW, L.rWheel, zPos], {
                role: 'wheel_roll',
                axes: ['x'],
                limitsDeg: { x: [-360, 360] }
            });
            buildVehicleWheel(`wheel_${axleTag}${side}`, wPivot, {
                scale: S,
                wheelR: L.rWheel,
                tireW: L.tireW,
                side,
                spokeCount: 6
            }, { tire: matTire, rim: matRim, rotor: matRotor, caliper: matCaliper });
        }
    }
    flareGeo.dispose();

    addSocket('driver_seat', chassisPivot, interior?.driverSeatPos || [0.36 * S, L.groundClearance + 0.36 * S, (L.doorFrontZ + L.doorRearZ) * 0.5 - 0.08 * S], [0, 0, 0], {
        accepts: ['character_driver']
    });
    addSocket('cargo_slot_1', chassisPivot, [0.32 * S, L.cargoFloorY, cargoCenterZ + 0.34 * S], [0, 0, 0], {
        accepts: ['prop_small', 'pickup']
    });
    addSocket('cargo_slot_2', chassisPivot, [-0.34 * S, L.cargoFloorY, cargoCenterZ - 0.18 * S], [0, 0, 0], {
        accepts: ['prop_small', 'pickup']
    });

    addAutoCollider(chassisPivot, { name: 'col_van_body', type: 'box', parentNode: chassisPivot, layer: 'vehicle' });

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