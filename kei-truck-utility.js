// Asset: kei_truck_utility | Pack: vehicle_pack | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16A_wheeled_aircraft | Rig: wheeled_vehicle | Japanese Cab-Over Utility Kei Truck
// Features: RHD cab-over interior, openable doors + drop-down tailgate, modular rack/canopy, 512px Kei plates & livery

export const meta = {
    id: 'kei_truck_utility',
    name: 'Kei Truck Utility',
    pack: 'vehicle_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.2, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['driveable_vehicle', 'openable_doors', 'openable_tailgate', 'cargo_transport'],
    sceneTags: ['vehicle', 'kei_truck', 'mini_truck', 'utility', 'japanese', 'stylized_hero'],
    region: ['japan', 'east_asia'],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'farm_white', options: ['farm_white', 'postal_crimson', 'forest_utility', 'midnight_express'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bedLength: { type: 'number', group: 'proportion', default: 2.05, min: 1.75, max: 2.35, step: 0.15 },
        cargoRackStyle: { type: 'select', group: 'structure', default: 'headache_rack', options: ['none', 'headache_rack', 'canopy_frame'] },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Farm Classic', values: { colorway: 'farm_white', accentColor: '', bedLength: 2.05, cargoRackStyle: 'headache_rack', openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Flatbed', values: { colorway: 'postal_crimson', accentColor: '', bedLength: 1.75, cargoRackStyle: 'none', openAmount: 0.0, nightMode: false, scale: 0.9 } },
        grand_max: { label: 'Long-Bed Canopy Open', values: { colorway: 'forest_utility', accentColor: '', bedLength: 2.35, cargoRackStyle: 'canopy_frame', openAmount: 0.8, nightMode: false, scale: 1.1 } },
        night_or_state: { label: 'Midnight Express', values: { colorway: 'midnight_express', accentColor: '#FF9E2C', bedLength: 2.05, cargoRackStyle: 'canopy_frame', openAmount: 0.0, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Open Tailgate Loader', values: { colorway: 'postal_crimson', accentColor: '#00E5FF', bedLength: 2.20, cargoRackStyle: 'headache_rack', openAmount: 0.6, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['japanese_vending_kiosk', 'produce_crate_stack', 'city_asphalt_road_6m', 'delivery_scooter_retro'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeGroup, makeOffsetGroup, mountPivotAtLocal,
        makeWheelWellChassis, buildVehicleGreenhouse, buildArticulatedVehicleDoor,
        buildVehicleSideMirror, buildVehicleWheel, buildVehicleInterior,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['farm_white', 'postal_crimson', 'forest_utility', 'midnight_express'], 'farm_white');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bedLength = clamp(options.bedLength, 1.75, 2.35, 2.05);
    const cargoRackStyle = pick(options.cargoRackStyle, ['none', 'headache_rack', 'canopy_frame'], 'headache_rack');
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, bedLength, cargoRackStyle, openAmount, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: '16A_wheeled_aircraft', rigClass: 'wheeled_vehicle',
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        farm_white: { body: '#F2F0E6', trim: '#2A2E35', rim: '#BCC5CE', caliper: '#C93B4B', tarp: '#3B6E4C', light: '#FFF2CC', stripe: '#2F6FD6', label: 'KEI CARGO 660' },
        postal_crimson: { body: '#C93B4B', trim: '#23272E', rim: '#D6DCE2', caliper: '#FF9E2C', tarp: '#E2C285', light: '#FFF4D4', stripe: '#FFF6E5', label: 'EXPRESS POST 660' },
        forest_utility: { body: '#3B6E52', trim: '#24292F', rim: '#ADB6BF', caliper: '#D4A24C', tarp: '#C7A96B', light: '#FFE8B0', stripe: '#E2C285', label: 'FORESTRY WORK 4WD' },
        midnight_express: { body: '#2B3342', trim: '#1B1F27', rim: '#9AA4B2', caliper: '#00E5FF', tarp: '#3E4A5C', light: '#E6F7FF', stripe: '#FF9E2C', label: 'MIDNIGHT FREIGHT' }
    };
    const pal = PALETTES[colorway] || PALETTES.farm_white;
    const lightHex = resolveHex(accentColor, pal.light);
    const smooth = roleProfile?.smoothness || 2.35;

    const totalLen = (1.58 + bedLength) * S;
    const halfL = totalLen * 0.5;
    const cabRearZ = halfL - 1.48 * S;
    const doorFrontZ = halfL - 0.14 * S;
    const doorRearZ = cabRearZ + 0.08 * S;

    const L = strictLayout({
        S,
        length: totalLen,
        halfL,
        width: 1.76 * S,
        groundClearance: 0.22 * S,
        bedFloorY: 0.74 * S,
        bedWallH: 0.36 * S,
        beltlineY: 1.06 * S,
        roofY: 1.78 * S,
        rWheel: 0.33 * S,
        tireW: 0.24 * S,
        frontAxleZ: halfL - 0.54 * S,
        rearAxleZ: -halfL + 0.72 * S,
        trackHalfW: 0.76 * S,
        cabFrontZ: halfL,
        cabRearZ,
        doorFrontZ,
        doorRearZ,
        bedFrontZ: cabRearZ - 0.04 * S,
        bedRearZ: -halfL + 0.04 * S
    });

    const matBody = makeMat('mat_kei_body', 'primary_surface', {
        color: pal.body, roughness: 0.24, metalness: 0.12, hdrClearcoat: 0.72, weathering: 'subtle'
    });
    const matTrim = makeMat('mat_kei_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.78, metalness: 0.06, microKind: 'rubber'
    });
    const matBedSteel = makeMat('mat_kei_bed_steel', 'secondary_trim', {
        color: '#484E57', roughness: 0.66, metalness: 0.24, microKind: 'panel_lines'
    });
    const matTire = makeMat('mat_kei_tire', 'secondary_trim', {
        color: '#1E2228', roughness: 0.88, metalness: 0.02, microKind: 'rubber', aoAxis: 'radial_x'
    });
    const matRim = makeMat('mat_kei_rim', 'metal_hardware', {
        color: pal.rim, roughness: 0.26, metalness: 0.54, hdrMetalness: 0.88, aoAxis: 'radial_x'
    });
    const matRotor = makeMat('mat_kei_rotor', 'metal_hardware', {
        color: '#6C7480', roughness: 0.34, metalness: 0.52, hdrMetalness: 0.82, aoAxis: 'radial_x'
    });
    const matCaliper = makeMat('mat_kei_caliper', 'primary_surface', {
        color: pal.caliper, roughness: 0.30, metalness: 0.18, aoAxis: 'radial_x'
    });
    const matChrome = makeMat('mat_kei_chrome', 'metal_hardware', {
        color: '#D4DEE8', roughness: 0.18, metalness: 0.58, hdrMetalness: 0.94
    });
    const matRackSteel = makeMat('mat_kei_rack', 'metal_hardware', {
        color: '#343A44', roughness: 0.38, metalness: 0.52, hdrMetalness: 0.78
    });
    const matWood = makeMat('mat_kei_crate_wood', 'wood_natural', {
        color: '#9C6B3F', roughness: 0.74, metalness: 0.02, microKind: 'wood'
    });
    const matTarp = makeMat('mat_kei_tarp', 'cloth_accent', {
        color: pal.tarp, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matGlass = makeMat('mat_kei_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.08, metalness: 0.15,
        transparent: true, opacity: 0.52, side: THREE.FrontSide, depthWrite: false
    });
    const matHeadlight = makeMat('mat_kei_headlight', 'emissive_core', {
        color: lightHex, roughness: 0.12, metalness: 0.06,
        emissive: lightHex, emissiveIntensity: nightMode ? 1.55 : 0.25,
        dayEmissive: lightHex, dayEmissiveIntensity: 0.25,
        nightEmissive: lightHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matAmber = makeMat('mat_kei_amber', 'emissive_core', {
        color: '#FF9E2C', roughness: 0.14, metalness: 0.05,
        emissive: '#FF9E2C', emissiveIntensity: nightMode ? 1.25 : 0.18,
        dayEmissive: '#FF9E2C', dayEmissiveIntensity: 0.18,
        nightEmissive: '#FF9E2C', nightEmissiveIntensity: 1.25, nightUseAccent: false
    });
    const matTailLight = makeMat('mat_kei_taillight', 'emissive_core', {
        color: '#FF2A3C', roughness: 0.14, metalness: 0.05,
        emissive: '#FF2A3C', emissiveIntensity: nightMode ? 1.40 : 0.22,
        dayEmissive: '#FF2A3C', dayEmissiveIntensity: 0.22,
        nightEmissive: '#FF2A3C', nightEmissiveIntensity: 1.40, nightUseAccent: false
    });

    const matPlate = makeCanvasDecal('mat_kei_plate', (ctx, w, h) => {
        ctx.fillStyle = '#F6CE2E';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#1D2128';
        ctx.lineWidth = 14;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = '#1D2128';
        ctx.font = 'bold 54px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('KEI 580', w * 0.5, h * 0.34, w * 0.82);
        ctx.font = 'bold 110px monospace';
        ctx.fillText('88-16', w * 0.5, h * 0.80, w * 0.86);
    }, { width: 512, height: 256, roughness: 0.36, metalness: 0.08, transparent: false });

    const matDoorLivery = makeCanvasDecal('mat_kei_door_livery', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = pal.stripe;
        ctx.fillRect(16, h * 0.16, w - 32, 22);
        ctx.fillRect(16, h * 0.78, w - 32, 12);
        ctx.fillStyle = colorway === 'farm_white' ? '#1F2937' : '#FFF6E5';
        ctx.font = 'bold 56px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText(pal.label, w * 0.5, h * 0.54, w * 0.86);
        ctx.font = 'bold 34px monospace';
        ctx.fillText('MAX LOAD 350KG · 4WD', w * 0.5, h * 0.72, w * 0.84);
    }, { width: 512, height: 256, roughness: 0.35, metalness: 0.05 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.farm_white;
        const lx = rHex(applied.accentColor, p.light);
        if (matByName.mat_kei_body) matByName.mat_kei_body.color.set(p.body);
        if (matByName.mat_kei_trim) matByName.mat_kei_trim.color.set(p.trim);
        if (matByName.mat_kei_rim) matByName.mat_kei_rim.color.set(p.rim);
        if (matByName.mat_kei_caliper) matByName.mat_kei_caliper.color.set(p.caliper);
        if (matByName.mat_kei_tarp) matByName.mat_kei_tarp.color.set(p.tarp);
        if (matByName.mat_kei_headlight) {
            matByName.mat_kei_headlight.color.set(lx);
            setDayEmissive(matByName.mat_kei_headlight, lx, 0.25);
            setNightEmissive(matByName.mat_kei_headlight, lx, 1.55);
        }
    });

    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, 0, 0], {
        role: 'vehicle_chassis', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-5, 5], z: [-5, 5] }
    }));

    const lowerFrameGeo = makeWheelWellChassis({
        length: L.length - 0.06 * S,
        width: L.width * 0.96,
        groundClearance: L.groundClearance,
        beltlineY: L.bedFloorY,
        axles: [
            { z: L.frontAxleZ, wheelRadius: L.rWheel, clearance: 0.052 * S, tireWidth: L.tireW },
            { z: L.rearAxleZ, wheelRadius: L.rWheel, clearance: 0.052 * S, tireWidth: L.tireW }
        ]
    });
    chassisPivot.add(markNamedPart(makeMesh('kei_lower_chassis', lowerFrameGeo, matTrim)));
    lowerFrameGeo.dispose();

    const cabNoseH = L.beltlineY - L.bedFloorY + 0.04 * S;
    const cabNoseD = (L.cabFrontZ - L.doorFrontZ) + 0.06 * S;
    const cabNose = markNamedPart(makeMesh(
        'cab_front_nose',
        bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.992, cabNoseH, cabNoseD, 0.028 * S, 2, smooth)),
        matBody
    ));
    cabNose.position.set(0, L.bedFloorY + cabNoseH * 0.5 - 0.02 * S, L.cabFrontZ - cabNoseD * 0.5);
    chassisPivot.add(cabNose);

    const cabFrontSkirtH = L.bedFloorY - L.groundClearance - 0.06 * S;
    const cabFrontSkirt = makeMesh(
        'cab_front_apron',
        bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.985, cabFrontSkirtH, 0.14 * S, 0.022 * S, 2, smooth)),
        matBody
    );
    cabFrontSkirt.position.set(0, L.groundClearance + 0.06 * S + cabFrontSkirtH * 0.5, L.cabFrontZ - 0.07 * S);
    chassisPivot.add(cabFrontSkirt);

    const cabRearWallH = L.beltlineY - L.bedFloorY + 0.02 * S;
    const cabRearWall = makeMesh(
        'cab_rear_lower_bulkhead',
        bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.98, cabRearWallH, 0.10 * S, 0.016 * S, 2, smooth)),
        matBody
    );
    cabRearWall.position.set(0, L.bedFloorY + cabRearWallH * 0.5 - 0.01 * S, L.cabRearZ + 0.04 * S);
    chassisPivot.add(cabRearWall);

    const frontBumper = markNamedPart(makeMesh(
        'front_bumper',
        bakeConvexEdgeHighlight(makeRoundedBox(L.width * 1.03, 0.16 * S, 0.16 * S, 0.022 * S, 2, smooth)),
        matTrim
    ));
    frontBumper.position.set(0, L.groundClearance + 0.10 * S, L.cabFrontZ + 0.04 * S);
    chassisPivot.add(frontBumper);

    const frontGrille = makeMesh(
        'front_grille',
        makeRecessedPanel(L.width * 0.52, 0.18 * S, 0.06 * S, 0.020 * S, 0.032 * S, 0.006 * S),
        matTrim
    );
    frontGrille.position.set(0, L.bedFloorY + 0.08 * S, L.cabFrontZ - 0.008 * S);
    chassisPivot.add(frontGrille);

    for (let i = 0; i < 3; i++) {
        const slat = makeMesh(`grille_slat_${i}`, makeRoundedBox(L.width * 0.46, 0.016 * S, 0.024 * S, 0.004 * S, 1, 2.4), matChrome);
        slat.position.set(0, L.bedFloorY + (0.03 + i * 0.05) * S, L.cabFrontZ + 0.012 * S);
        chassisPivot.add(slat);
    }

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const towHook = makeMesh(`front_tow_hook_${tag}`, makeRoundedBox(0.05 * S, 0.055 * S, 0.08 * S, 0.012 * S, 1, 2.4), matRackSteel);
        towHook.position.set(sgn * 0.56 * S, L.groundClearance + 0.03 * S, L.cabFrontZ + 0.04 * S);
        const hlBezel = makeMesh(`headlight_bezel_${tag}`, makeRecessedPanel(0.24 * S, 0.17 * S, 0.06 * S, 0.020 * S, 0.030 * S, 0.006 * S), matTrim);
        hlBezel.position.set(sgn * 0.64 * S, L.bedFloorY + 0.09 * S, L.cabFrontZ - 0.008 * S);
        const hlLens = makeMesh(`headlight_lens_${tag}`, makeRoundedBox(0.18 * S, 0.11 * S, 0.024 * S, 0.012 * S, 1, 2.6), matHeadlight, false);
        hlLens.position.set(sgn * 0.64 * S, L.bedFloorY + 0.09 * S, L.cabFrontZ + 0.014 * S);
        const turnLens = makeMesh(`turn_signal_${tag}`, makeRoundedBox(0.12 * S, 0.055 * S, 0.022 * S, 0.008 * S, 1, 2.5), matAmber, false);
        turnLens.position.set(sgn * 0.68 * S, L.groundClearance + 0.27 * S, L.cabFrontZ + 0.016 * S);
        chassisPivot.add(towHook, hlBezel, hlLens, turnLens);
    }

    mountSurfaceDecal('front_kei_plate', frontBumper, matPlate, [0.32 * S, 0.155 * S], {
        face: '+z', surfaceOffset: 0.005 * S, parent: chassisPivot
    });

    const gh = buildVehicleGreenhouse('kei_greenhouse', chassisPivot, {
        scale: S,
        beltlineY: L.beltlineY,
        roofY: L.roofY,
        cabinHalfW: L.width * 0.48,
        roofHalfW: L.width * 0.43,
        frontBotZ: L.doorFrontZ,
        frontTopZ: L.doorFrontZ - 0.24 * S,
        rearBotZ: L.cabRearZ,
        rearTopZ: L.cabRearZ + 0.06 * S,
        openableFrontDoors: true,
        doorFrontZ: L.doorFrontZ,
        doorRearZ: L.doorRearZ
    }, { body: matBody, trim: matTrim, glass: matGlass });

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const wiper = makeMesh(`windshield_wiper_${tag}`, makeRoundedBox(0.36 * S, 0.018 * S, 0.022 * S, 0.005 * S, 1, 2.2), matTrim);
        wiper.position.set(sgn * 0.26 * S, L.beltlineY + 0.055 * S, L.doorFrontZ - 0.01 * S);
        wiper.rotation.z = 0.14;
        chassisPivot.add(wiper);
    }

    const antennaMast = makeStrutBetween(
        'radio_antenna_r',
        [-L.width * 0.45, L.beltlineY + 0.04 * S, L.doorFrontZ - 0.06 * S],
        [-L.width * 0.48, L.roofY + 0.22 * S, L.doorFrontZ - 0.34 * S],
        [0.011 * S, 0.005 * S], matChrome, { parent: chassisPivot, embed: 0.015 * S }
    );
    const antennaTip = makeMesh('radio_antenna_tip', makeRoundedBox(0.020 * S, 0.020 * S, 0.020 * S, 0.008 * S, 1, 2.5), matTrim);
    antennaTip.position.set(-L.width * 0.48, L.roofY + 0.22 * S, L.doorFrontZ - 0.34 * S);
    chassisPivot.add(antennaTip);
    void antennaMast;

    for (const side of ['l', 'r']) {
        const door = buildArticulatedVehicleDoor(side, chassisPivot, {
            scale: S,
            greenhouse: gh,
            doorFrontZ: L.doorFrontZ,
            doorRearZ: L.doorRearZ,
            doorBotY: L.bedFloorY,
            beltlineY: L.beltlineY,
            bodyHalfW: L.width * 0.5,
            openAmount
        }, { body: matBody, trim: matTrim, interior: matTrim, glass: matGlass });
        buildVehicleSideMirror(side, door, { body: matBody, trim: matTrim, glass: matGlass }, { scale: S });
        mountSurfaceDecal(`door_livery_${side}`, door.outerPanel, matDoorLivery, [0.56 * S, 0.22 * S], {
            face: side === 'l' ? '+x' : '-x', surfaceOffset: 0.005 * S, parent: door.doorHost
        });
    }

    const interior = buildVehicleInterior(chassisPivot, {
        scale: S,
        width: L.width,
        groundClearance: L.groundClearance + 0.22 * S,
        beltlineY: L.beltlineY,
        doorFrontZ: L.doorFrontZ - 0.04 * S,
        seatZ: L.cabRearZ + 0.46 * S,
        rightHandDrive: true,
        hudColor: lightHex
    }, { trim: matTrim });

    const bedSpanZ = L.bedFrontZ - L.bedRearZ;
    const bedCenterZ = (L.bedFrontZ + L.bedRearZ) * 0.5;
    const bedDeck = markNamedPart(makeMesh(
        'cargo_bed_deck',
        bakeConvexEdgeHighlight(makeRoundedBox(L.width, 0.075 * S, bedSpanZ + 0.06 * S, 0.014 * S, 2, smooth)),
        matBedSteel
    ));
    bedDeck.position.set(0, L.bedFloorY + 0.032 * S, bedCenterZ);
    chassisPivot.add(bedDeck);

    const floorRibCount = 5;
    for (let i = 0; i < floorRibCount; i++) {
        const rx = (-0.56 + (i / (floorRibCount - 1)) * 1.12) * S;
        const rib = makeMesh(`bed_floor_rib_${i}`, makeRoundedBox(0.045 * S, 0.018 * S, bedSpanZ - 0.10 * S, 0.005 * S, 1, 2.2), matTrim);
        rib.position.set(rx, L.bedFloorY + 0.072 * S, bedCenterZ);
        chassisPivot.add(rib);
    }

    const bedFrontWall = makeMesh(
        'bed_front_wall',
        bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.99, L.bedWallH, 0.065 * S, 0.012 * S, 2, smooth)),
        matBody
    );
    bedFrontWall.position.set(0, L.bedFloorY + 0.06 * S + L.bedWallH * 0.5, L.bedFrontZ);
    chassisPivot.add(bedFrontWall);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const sideWall = markNamedPart(makeMesh(
            `bed_side_wall_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.065 * S, L.bedWallH, bedSpanZ + 0.02 * S, 0.012 * S, 2, smooth)),
            matBody
        ));
        sideWall.position.set(sgn * (L.width * 0.5 - 0.032 * S), L.bedFloorY + 0.06 * S + L.bedWallH * 0.5, bedCenterZ);
        chassisPivot.add(sideWall);

        for (let r = 0; r < 3; r++) {
            const rz = L.bedRearZ + (0.20 + r * 0.30) * bedSpanZ;
            const stiffener = makeMesh(`bed_side_rib_${tag}_${r}`, makeRoundedBox(0.024 * S, L.bedWallH * 0.78, 0.045 * S, 0.006 * S, 1, 2.2), matBody);
            stiffener.position.set(sgn * (L.width * 0.5 + 0.006 * S), L.bedFloorY + 0.06 * S + L.bedWallH * 0.5, rz);
            const hook = makeMesh(`bed_tie_hook_${tag}_${r}`, makeRoundedBox(0.032 * S, 0.032 * S, 0.048 * S, 0.008 * S, 1, 2.2), matChrome);
            hook.position.set(sgn * (L.width * 0.5 + 0.010 * S), L.bedFloorY + 0.025 * S, rz);
            chassisPivot.add(stiffener, hook);
        }
    }

    const tailgatePivot = markNamedPart(mountPivotAtLocal('tailgate_pivot', chassisPivot, [0, L.bedFloorY + 0.055 * S, L.bedRearZ], {
        role: 'tailgate_hinge', axes: ['x'], limitsDeg: { x: [-95, 0] }
    }));
    const tailgateHost = makeOffsetGroup(tailgatePivot, 'tailgate_offset', { rot: [-openAmount * 1.48, 0, 0] });
    const tailgatePanel = markNamedPart(makeMesh(
        'bed_tailgate_panel',
        bakeConvexEdgeHighlight(makeRoundedBox(L.width - 0.14 * S, L.bedWallH, 0.062 * S, 0.012 * S, 2, smooth)),
        matBody
    ));
    tailgatePanel.position.set(0, L.bedWallH * 0.5, 0);
    tailgateHost.add(tailgatePanel);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const latch = makeMesh(`tailgate_latch_${tag}`, makeRoundedBox(0.042 * S, 0.095 * S, 0.032 * S, 0.008 * S, 1, 2.2), matChrome);
        latch.position.set(sgn * (L.width * 0.5 - 0.10 * S), L.bedWallH * 0.80, -0.032 * S);
        const hinge = makeMesh(`tailgate_hinge_${tag}`, makeRoundedBox(0.055 * S, 0.045 * S, 0.045 * S, 0.008 * S, 1, 2.2), matRackSteel);
        hinge.position.set(sgn * 0.56 * S, 0.01 * S, -0.02 * S);
        tailgateHost.add(latch, hinge);
    }

    mountSurfaceDecal('rear_kei_plate', tailgatePanel, matPlate, [0.30 * S, 0.145 * S], {
        face: '-z', surfaceOffset: 0.005 * S, parent: tailgateHost
    });

    const rearBumper = markNamedPart(makeMesh(
        'rear_bumper',
        bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.94, 0.12 * S, 0.12 * S, 0.018 * S, 2, smooth)),
        matTrim
    ));
    rearBumper.position.set(0, L.groundClearance + 0.18 * S, -L.halfL + 0.01 * S);
    chassisPivot.add(rearBumper);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const tlHousing = makeMesh(`taillight_housing_${tag}`, makeRecessedPanel(0.28 * S, 0.10 * S, 0.06 * S, 0.016 * S, 0.025 * S, 0.005 * S), matTrim);
        tlHousing.rotation.y = Math.PI;
        tlHousing.position.set(sgn * 0.62 * S, L.bedFloorY - 0.12 * S, -L.halfL + 0.035 * S);
        const tlRed = makeMesh(`taillight_red_${tag}`, makeRoundedBox(0.14 * S, 0.062 * S, 0.022 * S, 0.006 * S, 1, 2.5), matTailLight, false);
        tlRed.position.set(sgn * 0.57 * S, L.bedFloorY - 0.12 * S, -L.halfL + 0.008 * S);
        const tlAmber = makeMesh(`taillight_amber_${tag}`, makeRoundedBox(0.08 * S, 0.062 * S, 0.022 * S, 0.006 * S, 1, 2.5), matAmber, false);
        tlAmber.position.set(sgn * 0.69 * S, L.bedFloorY - 0.12 * S, -L.halfL + 0.008 * S);
        const mudflap = makeMesh(`rear_mudflap_${tag}`, makeRoundedBox(L.tireW * 1.12, 0.24 * S, 0.022 * S, 0.006 * S, 1, 2.2), matTrim);
        mudflap.position.set(sgn * L.trackHalfW, L.groundClearance + 0.06 * S, L.rearAxleZ - L.rWheel - 0.06 * S);
        chassisPivot.add(tlHousing, tlRed, tlAmber, mudflap);
    }

    const batteryBox = makeMesh('underbed_battery_box_l', bakeConvexEdgeHighlight(makeRoundedBox(0.26 * S, 0.22 * S, 0.42 * S, 0.018 * S, 2, smooth)), matRackSteel);
    batteryBox.position.set(L.width * 0.36, L.bedFloorY - 0.18 * S, (L.frontAxleZ + L.rearAxleZ) * 0.5 - 0.12 * S);
    const batteryLatch = makeMesh('battery_box_latch', makeRoundedBox(0.03 * S, 0.06 * S, 0.06 * S, 0.006 * S, 1, 2.2), matChrome);
    batteryLatch.position.set(L.width * 0.36 + 0.132 * S, L.bedFloorY - 0.16 * S, (L.frontAxleZ + L.rearAxleZ) * 0.5 - 0.12 * S);
    chassisPivot.add(batteryBox, batteryLatch);

    const rTank = 0.115 * S;
    const tankGeo = makeLatheProfile([[0, -0.24 * S], [rTank, -0.22 * S], [rTank, 0.22 * S], [0, 0.24 * S]], 12);
    tankGeo.rotateX(Math.PI * 0.5);
    const fuelTank = makeMesh('underbed_fuel_tank_r', tankGeo, matBedSteel);
    fuelTank.position.set(-L.width * 0.36, L.bedFloorY - 0.19 * S, (L.frontAxleZ + L.rearAxleZ) * 0.5 - 0.10 * S);
    tankGeo.dispose();
    const exhaustPipe = makeStrutBetween(
        'exhaust_muffler_r',
        [-L.width * 0.24, L.groundClearance + 0.14 * S, L.rearAxleZ + 0.35 * S],
        [-L.width * 0.30, L.groundClearance + 0.12 * S, -L.halfL + 0.02 * S],
        [0.032 * S, 0.028 * S], matChrome, { parent: chassisPivot }
    );
    chassisPivot.add(fuelTank);
    void exhaustPipe;

    const crateGroup = makeGroup('bed_cargo_crate');
    const crateBox = makeMesh('produce_crate_body', bakeConvexEdgeHighlight(makeRoundedBox(0.54 * S, 0.32 * S, 0.44 * S, 0.016 * S, 2, 2.2)), matWood);
    crateBox.position.set(0.36 * S, L.bedFloorY + 0.07 * S + 0.16 * S, L.bedFrontZ - 0.34 * S);
    crateBox.rotation.y = 0.08;
    const crateStrap = makeMesh('produce_crate_strap', makeRoundedBox(0.56 * S, 0.05 * S, 0.46 * S, 0.008 * S, 1, 2.2), matTarp);
    crateStrap.position.copy(crateBox.position);
    crateStrap.rotation.y = 0.08;
    crateGroup.add(crateBox, crateStrap);
    chassisPivot.add(crateGroup);

    if (cargoRackStyle !== 'none') {
        const rackBaseY = L.bedFloorY + 0.06 * S + L.bedWallH;
        const rackTopY = L.roofY + 0.08 * S;
        const rackX = L.width * 0.46;
        const rackZ = L.bedFrontZ;
        const rTube = 0.024 * S;

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            makeStrutBetween(`headache_post_${tag}`, [sgn * rackX, rackBaseY - 0.04 * S, rackZ], [sgn * (rackX - 0.04 * S), rackTopY, rackZ], rTube, matRackSteel, { parent: chassisPivot });
        }
        makeStrutBetween('headache_top_bar', [-rackX + 0.04 * S, rackTopY, rackZ], [rackX - 0.04 * S, rackTopY, rackZ], rTube * 1.1, matRackSteel, { parent: chassisPivot });
        for (let b = 0; b < 2; b++) {
            const by = rackBaseY + (0.20 + b * 0.24) * S;
            makeStrutBetween(`headache_guard_bar_${b}`, [-rackX + 0.02 * S, by, rackZ], [rackX - 0.02 * S, by, rackZ], rTube * 0.72, matRackSteel, { parent: chassisPivot });
        }

        const workLampHousing = makeMesh('rack_work_lamp_housing', makeRoundedBox(0.14 * S, 0.09 * S, 0.08 * S, 0.014 * S, 1, 2.4), matTrim);
        workLampHousing.position.set(0.32 * S, rackTopY + 0.055 * S, rackZ - 0.01 * S);
        const workLampLens = makeMesh('rack_work_lamp_lens', makeRoundedBox(0.11 * S, 0.06 * S, 0.024 * S, 0.008 * S, 1, 2.5), matHeadlight, false);
        workLampLens.position.set(0.32 * S, rackTopY + 0.055 * S, rackZ - 0.048 * S);
        chassisPivot.add(workLampHousing, workLampLens);

        if (cargoRackStyle === 'canopy_frame') {
            const hoopZs = [bedCenterZ, L.bedRearZ + 0.08 * S];
            for (const [idx, hz] of hoopZs.entries()) {
                const hoopPts = [
                    [-rackX, rackBaseY - 0.03 * S, hz],
                    [-rackX, rackTopY - 0.14 * S, hz],
                    [-rackX + 0.12 * S, rackTopY, hz],
                    [rackX - 0.12 * S, rackTopY, hz],
                    [rackX, rackTopY - 0.14 * S, hz],
                    [rackX, rackBaseY - 0.03 * S, hz]
                ];
                const hoopGeo = makeTaperedTube(hoopPts, rTube * 0.88, 18, 8);
                chassisPivot.add(makeMesh(`canopy_hoop_${idx}`, hoopGeo, matRackSteel));
                hoopGeo.dispose();
            }
            for (const sgn of [-1, 1]) {
                const tag = sgn > 0 ? 'l' : 'r';
                makeStrutBetween(`canopy_rail_${tag}`, [sgn * (rackX - 0.12 * S), rackTopY, rackZ], [sgn * (rackX - 0.12 * S), rackTopY, L.bedRearZ + 0.08 * S], rTube * 0.78, matRackSteel, { parent: chassisPivot });
            }
            makeStrutBetween('canopy_center_ridge', [0, rackTopY + 0.01 * S, rackZ], [0, rackTopY + 0.01 * S, L.bedRearZ + 0.08 * S], rTube * 0.78, matRackSteel, { parent: chassisPivot });

            const rRoll = 0.075 * S;
            const tarpRollGeo = makeLatheProfile([[0, -bedSpanZ * 0.46], [rRoll, -bedSpanZ * 0.44], [rRoll, bedSpanZ * 0.44], [0, bedSpanZ * 0.46]], 12);
            tarpRollGeo.rotateX(Math.PI * 0.5);
            const tarpRoll = makeMesh('rolled_canvas_tarp_r', tarpRollGeo, matTarp);
            tarpRoll.position.set(-(rackX - 0.08 * S), rackTopY + 0.04 * S, bedCenterZ);
            chassisPivot.add(tarpRoll);
            tarpRollGeo.dispose();
        }
    }

    const flareGeo = new THREE.TorusGeometry(L.rWheel + 0.048 * S, 0.032 * S, 6, 14, Math.PI);
    flareGeo.rotateY(Math.PI * 0.5);
    for (const [axleTag, zPos, canSteer] of [['f', L.frontAxleZ, true], ['r', L.rearAxleZ, false]]) {
        makeStrutBetween(`axle_shaft_${axleTag}`, [-L.trackHalfW, L.rWheel, zPos], [L.trackHalfW, L.rWheel, zPos], 0.040 * S, matTrim, { parent: chassisPivot });
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const flare = makeMesh(`fender_flare_${axleTag}${side}`, flareGeo, matTrim);
            flare.position.set(sgn * (L.width * 0.49 + 0.008 * S), L.rWheel, zPos);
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

    const rearDiff = makeMesh('rear_differential_housing', makeRoundedBox(0.22 * S, 0.18 * S, 0.22 * S, 0.06 * S, 2, 2.4), matRackSteel);
    rearDiff.position.set(0, L.rWheel, L.rearAxleZ);
    chassisPivot.add(rearDiff);

    addSocket('driver_seat', chassisPivot, interior?.driverSeatPos || [-0.34 * S, L.groundClearance + 0.46 * S, L.cabRearZ + 0.46 * S], [0, 0, 0], { accepts: ['character_driver'] });
    addSocket('cargo_slot_1', chassisPivot, [-0.24 * S, L.bedFloorY + 0.075 * S, bedCenterZ + 0.22 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('cargo_slot_2', chassisPivot, [0.0, L.bedFloorY + 0.075 * S, bedCenterZ - 0.42 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addAutoCollider(chassisPivot, { name: 'col_kei_chassis', type: 'box', parentNode: chassisPivot, layer: 'vehicle' });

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