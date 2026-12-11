// Asset: urban_pickup_truck | Pack: vehicle_pack | OpenPoly3D V1.0 Recipe
// Blueprint: Stylized hero urban pickup truck with recessed cargo bed, openable doors & tailgate, LHD interior, and swappable bed/roof accessories.

export const meta = {
    id: 'urban_pickup_truck',
    name: 'Urban Pickup Truck',
    pack: 'vehicle_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.5, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['driveable_vehicle', 'openable_doors', 'openable_tailgate', 'cargo_bed'],
    sceneTags: ['vehicle', 'pickup', 'truck', 'urban', 'stylized_hero'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'sunset_copper', options: ['sunset_copper', 'alpine_slate', 'civic_white'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        chassisLength: { type: 'number', group: 'proportion', default: 4.32, min: 3.96, max: 4.68, step: 0.18 },
        bedAccessory: { type: 'select', group: 'structure', default: 'sport_bar', options: ['sport_bar', 'roof_rack', 'open_bed'] },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Sunset Sport Bar', values: { colorway: 'sunset_copper', accentColor: '', chassisLength: 4.32, bedAccessory: 'sport_bar', openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact City Bed', values: { colorway: 'civic_white', accentColor: '', chassisLength: 3.96, bedAccessory: 'open_bed', openAmount: 0.0, nightMode: false, scale: 0.9 } },
        grand_max: { label: 'Overland Rack Open', values: { colorway: 'alpine_slate', accentColor: '', chassisLength: 4.68, bedAccessory: 'roof_rack', openAmount: 0.8, nightMode: false, scale: 1.1 } },
        night_or_state: { label: 'Night Overland', values: { colorway: 'alpine_slate', accentColor: '#00E5FF', chassisLength: 4.32, bedAccessory: 'roof_rack', openAmount: 0.0, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Civic Utility Open', values: { colorway: 'civic_white', accentColor: '#FF9E2C', chassisLength: 4.5, bedAccessory: 'sport_bar', openAmount: 0.5, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['city_delivery_van', 'urban_suv_crossover', 'modular_city_street', 'street_charging_station'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeOffsetGroup, mountPivotAtLocal, makeWheelWellChassis,
        buildVehicleGreenhouse, buildArticulatedVehicleDoor, buildVehicleSideMirror,
        buildVehicleWheel, buildVehicleInterior,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart,
        addSocket, addCollider, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['sunset_copper', 'alpine_slate', 'civic_white'], 'sunset_copper');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const chassisLength = clamp(options.chassisLength, 3.96, 4.68, 4.32);
    const bedAccessory = pick(options.bedAccessory, ['sport_bar', 'roof_rack', 'open_bed'], 'sport_bar');
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, chassisLength, bedAccessory, openAmount, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        sunset_copper: { body: '#C85A32', trim: '#262B33', interior: '#353B45', rim: '#C4CDD6', caliper: '#E63946', light: '#FFF2CC', pod: '#FF9E2C', stripe: '#F4A261' },
        alpine_slate: { body: '#4A5D70', trim: '#1F242C', interior: '#2E343E', rim: '#AEB8C4', caliper: '#FF9E2C', light: '#E6F7FF', pod: '#00E5FF', stripe: '#8FD3F4' },
        civic_white: { body: '#EEF3F7', trim: '#2A303A', interior: '#3A414C', rim: '#C8D1DA', caliper: '#2F6FD6', light: '#FFF6E5', pod: '#FF9E2C', stripe: '#2F6FD6' }
    };
    const pal = PALETTES[colorway] || PALETTES.sunset_copper;
    const podHex = resolveHex(accentColor, pal.pod);
    const headLightHex = resolveHex(accentColor, pal.light);

    const halfLen = chassisLength * 0.5 * S;
    const frontAxleZ = (chassisLength * 0.5 - 0.68) * S;
    const rearAxleZ = (-chassisLength * 0.5 + 0.82) * S;
    const doorFrontZ = frontAxleZ - 0.54 * S;
    const doorRearZ = doorFrontZ - 0.94 * S;
    const cabRearBotZ = doorRearZ - 0.22 * S;
    const cabRearTopZ = cabRearBotZ + 0.08 * S;
    const bedFrontZ = cabRearBotZ - 0.04 * S;
    const bedRearZ = -halfLen + 0.09 * S;

    const L = strictLayout({
        S,
        length: chassisLength * S,
        halfLen,
        width: 1.98 * S,
        groundClearance: 0.28 * S,
        beltlineY: 0.98 * S,
        roofY: 1.70 * S,
        rWheel: 0.42 * S,
        tireW: 0.31 * S,
        frontAxleZ,
        rearAxleZ,
        trackHalfW: 0.87 * S,
        doorFrontZ,
        doorRearZ,
        doorBotY: 0.44 * S,
        cabRearBotZ,
        cabRearTopZ,
        bedFrontZ,
        bedRearZ,
        bedFloorY: 0.62 * S,
        bedInnerHalfW: 0.78 * S,
        smoothness: roleProfile.smoothness || 2.4
    });

    const matBody = makeMat('mat_pickup_body', 'primary_surface', {
        color: pal.body, roughness: 0.22, metalness: 0.16, hdrClearcoat: 0.82, hdrClearcoatRoughness: 0.14
    });
    const matTrim = makeMat('mat_pickup_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.78, metalness: 0.05, microKind: 'panel_lines'
    });
    const matBedLiner = makeMat('mat_pickup_bedliner', 'secondary_trim', {
        color: '#22262D', roughness: 0.88, metalness: 0.03, microKind: 'rubber'
    });
    const matInterior = makeMat('mat_pickup_interior', 'cloth_accent', {
        color: pal.interior, roughness: 0.76, metalness: 0.02, microKind: 'leather'
    });
    const matTire = makeMat('mat_pickup_tire', 'secondary_trim', {
        color: '#1D2127', roughness: 0.88, metalness: 0.02, microKind: 'rubber', aoAxis: 'radial_x'
    });
    const matRim = makeMat('mat_pickup_rim', 'metal_hardware', {
        color: pal.rim, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, aoAxis: 'radial_x'
    });
    const matRotor = makeMat('mat_pickup_rotor', 'metal_hardware', {
        color: '#6C7582', roughness: 0.34, metalness: 0.54, hdrMetalness: 0.85, aoAxis: 'radial_x'
    });
    const matCaliper = makeMat('mat_pickup_caliper', 'primary_surface', {
        color: pal.caliper, roughness: 0.28, metalness: 0.18, aoAxis: 'radial_x'
    });
    const matSteel = makeMat('mat_pickup_steel', 'metal_hardware', {
        color: '#B8C4D0', roughness: 0.26, metalness: 0.56, hdrMetalness: 0.92
    });
    const matDarkIron = makeMat('mat_pickup_iron', 'metal_hardware', {
        color: '#343A44', roughness: 0.36, metalness: 0.52, hdrMetalness: 0.82
    });
    const matGlass = makeMat('mat_pickup_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.08, metalness: 0.15, transparent: true, opacity: 0.52, side: THREE.FrontSide, depthWrite: false
    });
    const matHeadlight = makeMat('mat_pickup_headlight', 'emissive_core', {
        color: headLightHex, roughness: 0.12, metalness: 0.06,
        emissive: headLightHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: headLightHex, dayEmissiveIntensity: 0.28, nightEmissive: headLightHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matPodLight = makeMat('mat_pickup_podlight', 'emissive_core', {
        color: podHex, roughness: 0.14, metalness: 0.06,
        emissive: podHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
        dayEmissive: podHex, dayEmissiveIntensity: 0.22, nightEmissive: podHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });
    const matTailLight = makeMat('mat_pickup_taillight', 'emissive_core', {
        color: '#FF2A3C', roughness: 0.14, metalness: 0.05,
        emissive: '#FF2A3C', emissiveIntensity: nightMode ? 1.4 : 0.24,
        dayEmissive: '#FF2A3C', dayEmissiveIntensity: 0.24, nightEmissive: '#FF2A3C', nightEmissiveIntensity: 1.4, nightUseAccent: false
    });

    const matPlateDecal = makeCanvasDecal('mat_pickup_plate', (ctx, w, h) => {
        ctx.fillStyle = '#F2F5F8';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#244A8A';
        ctx.fillRect(0, 0, w, h * 0.22);
        ctx.strokeStyle = '#1E242C';
        ctx.lineWidth = 8;
        ctx.strokeRect(6, 6, w - 12, h - 12);
        ctx.fillStyle = '#FFFFFF';
        ctx.font = 'bold 20px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('METRO DISTRICT', w * 0.5, h * 0.12, w * 0.85);
        ctx.fillStyle = '#1A2028';
        ctx.font = 'bold 64px monospace';
        ctx.fillText('URB-8042', w * 0.5, h * 0.64, w * 0.88);
    }, { width: 512, height: 144, roughness: 0.34, metalness: 0.12, transparent: false });

    const matDoorDecal = makeCanvasDecal('mat_pickup_door_stripe', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = pal.stripe;
        ctx.fillRect(16, h * 0.56, w - 32, h * 0.22);
        ctx.fillStyle = '#1E242C';
        ctx.fillRect(16, h * 0.42, w - 32, h * 0.10);
        ctx.fillStyle = '#F4F7FA';
        ctx.font = 'bold 34px sans-serif';
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillText('URBAN 4x4', 28, h * 0.24, w * 0.72);
    }, { width: 512, height: 128, roughness: 0.32, metalness: 0.10, transparent: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.sunset_copper;
        const hx = rHex(applied.accentColor, p.light);
        const px = rHex(applied.accentColor, p.pod);
        if (matByName.mat_pickup_body) matByName.mat_pickup_body.color.set(p.body);
        if (matByName.mat_pickup_trim) matByName.mat_pickup_trim.color.set(p.trim);
        if (matByName.mat_pickup_interior) matByName.mat_pickup_interior.color.set(p.interior);
        if (matByName.mat_pickup_rim) matByName.mat_pickup_rim.color.set(p.rim);
        if (matByName.mat_pickup_caliper) matByName.mat_pickup_caliper.color.set(p.caliper);
        if (matByName.mat_pickup_headlight) {
            matByName.mat_pickup_headlight.color.set(hx);
            setDayEmissive(matByName.mat_pickup_headlight, hx, 0.28);
            setNightEmissive(matByName.mat_pickup_headlight, hx, 1.55);
        }
        if (matByName.mat_pickup_podlight) {
            matByName.mat_pickup_podlight.color.set(px);
            setDayEmissive(matByName.mat_pickup_podlight, px, 0.22);
            setNightEmissive(matByName.mat_pickup_podlight, px, 1.45);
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
        hoodSlopeDrop: 0.06 * S,
        trunkSlopeDrop: 0.0,
        doorCutout: { zRear: L.doorRearZ, zFront: L.doorFrontZ, botY: L.doorBotY },
        cockpitCutout: { zRear: L.bedRearZ, zFront: L.bedFrontZ, floorY: L.bedFloorY },
        axles: [
            { z: L.frontAxleZ, wheelRadius: L.rWheel, clearance: 0.055 * S, tireWidth: L.tireW },
            { z: L.rearAxleZ, wheelRadius: L.rWheel, clearance: 0.055 * S, tireWidth: L.tireW }
        ]
    });
    const lowerChassis = markNamedPart(makeMesh('pickup_lower_chassis', chassisGeo, matBody));
    chassisPivot.add(lowerChassis);
    chassisGeo.dispose();

    const hoodPowerDome = makeMesh('hood_power_dome', bakeConvexEdgeHighlight(makeRoundedBox(0.86 * S, 0.052 * S, Math.max(0.55 * S, (L.halfLen - L.doorFrontZ) * 0.72), 0.018 * S, 2, L.smoothness)), matBody);
    hoodPowerDome.position.set(0, L.beltlineY - 0.01 * S, (L.halfLen + L.doorFrontZ) * 0.5 - 0.05 * S);
    chassisPivot.add(hoodPowerDome);

    const frontBumper = markNamedPart(makeMesh('front_bumper', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 1.01, 0.19 * S, 0.24 * S, 0.024 * S, 2, L.smoothness)), matTrim));
    frontBumper.position.set(0, L.groundClearance + 0.10 * S, L.halfLen - 0.03 * S);
    const skidPlate = makeMesh('front_skid_plate', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.56, 0.08 * S, 0.20 * S, 0.014 * S, 2, L.smoothness)), matSteel);
    skidPlate.rotation.x = 0.36;
    skidPlate.position.set(0, L.groundClearance + 0.01 * S, L.halfLen + 0.01 * S);
    const frontGrille = markNamedPart(makeMesh('front_grille', makeRecessedPanel(L.width * 0.58, 0.30 * S, 0.09 * S, 0.026 * S, 0.05 * S, 0.01 * S), matTrim));
    frontGrille.position.set(0, L.groundClearance + 0.42 * S, L.halfLen - 0.012 * S);
    chassisPivot.add(frontBumper, skidPlate, frontGrille);

    for (const dy of [-0.065 * S, 0.0, 0.065 * S]) {
        const slat = makeMesh(`grille_slat_${dy > 0 ? 'top' : dy < 0 ? 'bot' : 'mid'}`, makeRoundedBox(L.width * 0.50, 0.024 * S, 0.036 * S, 0.006 * S, 1, 2.5), matSteel);
        slat.position.set(0, L.groundClearance + 0.42 * S + dy, L.halfLen + 0.014 * S);
        chassisPivot.add(slat);
    }

    mountSurfaceDecal('front_license_plate', frontBumper, matPlateDecal, [0.36 * S, 0.10 * S], {
        face: '+z', surfaceOffset: 0.0045, parent: chassisPivot
    });

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const hookGeo = makeTaperedTube([[0, 0, -0.04 * S], [0, -0.02 * S, 0.045 * S], [0, 0.025 * S, 0.065 * S]], [0.018 * S, 0.016 * S, 0.015 * S], 8, 8);
        const hook = makeMesh(`tow_hook_${tag}`, hookGeo, matCaliper);
        hook.position.set(sgn * 0.44 * S, L.groundClearance + 0.03 * S, L.halfLen + 0.04 * S);
        hookGeo.dispose();

        const hlY = L.groundClearance + 0.44 * S;
        const hlBezel = makeMesh(`headlight_bezel_${tag}`, makeRecessedPanel(0.32 * S, 0.22 * S, 0.085 * S, 0.022 * S, 0.042 * S, 0.008 * S), matTrim);
        hlBezel.position.set(sgn * 0.74 * S, hlY, L.halfLen - 0.012 * S);
        const hlLens = makeMesh(`headlight_lens_${tag}`, makeRoundedBox(0.25 * S, 0.14 * S, 0.028 * S, 0.01 * S, 1, 2.6), matHeadlight, false);
        hlLens.position.set(sgn * 0.74 * S, hlY, L.halfLen + 0.018 * S);

        const fogBezel = makeMesh(`fog_bezel_${tag}`, makeRecessedPanel(0.18 * S, 0.095 * S, 0.06 * S, 0.016 * S, 0.025 * S, 0.006 * S), matDarkIron);
        fogBezel.position.set(sgn * 0.72 * S, L.groundClearance + 0.11 * S, L.halfLen + 0.068 * S);
        const fogLens = makeMesh(`fog_lens_${tag}`, makeRoundedBox(0.12 * S, 0.048 * S, 0.02 * S, 0.006 * S, 1, 2.6), matPodLight, false);
        fogLens.position.set(sgn * 0.72 * S, L.groundClearance + 0.11 * S, L.halfLen + 0.09 * S);

        const tlBezel = makeMesh(`taillight_bezel_${tag}`, makeRecessedPanel(0.18 * S, 0.30 * S, 0.075 * S, 0.018 * S, 0.032 * S, 0.008 * S), matTrim);
        tlBezel.rotation.y = Math.PI;
        tlBezel.position.set(sgn * (L.width * 0.5 - 0.11 * S), L.bedFloorY + 0.18 * S, -L.halfLen + 0.012 * S);
        const tlLens = makeMesh(`taillight_lens_${tag}`, makeRoundedBox(0.11 * S, 0.22 * S, 0.026 * S, 0.008 * S, 1, 2.6), matTailLight, false);
        tlLens.position.set(sgn * (L.width * 0.5 - 0.11 * S), L.bedFloorY + 0.18 * S, -L.halfLen - 0.016 * S);

        chassisPivot.add(hook, hlBezel, hlLens, fogBezel, fogLens, tlBezel, tlLens);
    }

    const gh = buildVehicleGreenhouse('pickup_greenhouse', chassisPivot, {
        scale: S,
        beltlineY: L.beltlineY,
        roofY: L.roofY,
        cabinHalfW: L.width * 0.455,
        roofHalfW: L.width * 0.385,
        frontBotZ: L.doorFrontZ,
        frontTopZ: L.doorFrontZ - 0.40 * S,
        rearBotZ: L.cabRearBotZ,
        rearTopZ: L.cabRearTopZ,
        openableFrontDoors: true,
        doorFrontZ: L.doorFrontZ,
        doorRearZ: L.doorRearZ
    }, { body: matBody, trim: matTrim, glass: matGlass });

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const door = buildArticulatedVehicleDoor(side, chassisPivot, {
            scale: S,
            greenhouse: gh,
            doorFrontZ: L.doorFrontZ,
            doorRearZ: L.doorRearZ,
            doorBotY: L.doorBotY,
            beltlineY: L.beltlineY,
            bodyHalfW: L.width * 0.5,
            openAmount
        }, { body: matBody, trim: matTrim, interior: matInterior, glass: matGlass });
        buildVehicleSideMirror(side, door, { body: matBody, trim: matTrim, glass: matGlass }, { scale: S });

        mountSurfaceDecal(`door_stripe_${side}`, door.outerPanel, matDoorDecal, [0.76 * S, 0.18 * S], {
            face: side === 'l' ? '+x' : '-x',
            surfaceOffset: 0.0045,
            offsetUV: [0, -0.08 * S],
            parent: door.doorHost
        });

        const stepLen = Math.max(0.95 * S, (L.doorFrontZ - L.cabRearBotZ) + 0.14 * S);
        const runningBoard = makeMesh(`running_board_${side}`, bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.055 * S, stepLen, 0.012 * S, 2, 2.4)), matDarkIron);
        runningBoard.position.set(sgn * (L.width * 0.5 + 0.03 * S), L.groundClearance + 0.04 * S, (L.doorFrontZ + L.cabRearBotZ) * 0.5);
        chassisPivot.add(runningBoard);
    }

    const interior = buildVehicleInterior(chassisPivot, {
        scale: S,
        width: L.width,
        groundClearance: L.groundClearance,
        beltlineY: L.beltlineY,
        doorFrontZ: L.doorFrontZ,
        seatZ: L.doorRearZ + 0.34 * S,
        hudColor: podHex
    }, { trim: matTrim, interior: matInterior });

    const bedLen = Math.max(0.9 * S, L.bedFrontZ - L.bedRearZ);
    const bedMidZ = (L.bedFrontZ + L.bedRearZ) * 0.5;
    const bedFloor = markNamedPart(makeMesh('cargo_bed_floor', makeRoundedBox(L.bedInnerHalfW * 1.98, 0.04 * S, bedLen * 0.98, 0.008 * S, 1, 2.4), matBedLiner));
    bedFloor.position.set(0, L.bedFloorY + 0.012 * S, bedMidZ);
    chassisPivot.add(bedFloor);

    for (const rx of [-0.52 * S, -0.26 * S, 0, 0.26 * S, 0.52 * S]) {
        const rib = makeMesh(`bed_rib_${Math.round((rx / S) * 100)}`, makeRoundedBox(0.055 * S, 0.022 * S, bedLen * 0.90, 0.006 * S, 1, 2.4), matTrim);
        rib.position.set(rx, L.bedFloorY + 0.036 * S, bedMidZ);
        chassisPivot.add(rib);
    }

    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const cleat = makeMesh(`bed_cleat_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'r'}`, makeRoundedBox(0.04 * S, 0.04 * S, 0.08 * S, 0.008 * S, 1, 2.4), matSteel);
            cleat.position.set(sx * (L.bedInnerHalfW - 0.02 * S), L.bedFloorY + 0.14 * S, bedMidZ + sz * (bedLen * 0.40));
            chassisPivot.add(cleat);
        }
        const railCap = makeMesh(`bed_rail_cap_${sx > 0 ? 'l' : 'r'}`, makeRoundedBox(0.11 * S, 0.034 * S, bedLen + 0.08 * S, 0.008 * S, 1, 2.5), matTrim);
        railCap.position.set(sx * (L.width * 0.5 - 0.065 * S), L.beltlineY + 0.012 * S, bedMidZ);
        chassisPivot.add(railCap);
    }

    const tailgateH = L.beltlineY - L.bedFloorY + 0.02 * S;
    const tailgateW = L.width - 0.34 * S;
    const tailgatePivot = markNamedPart(mountPivotAtLocal('tailgate_pivot', chassisPivot, [0, L.bedFloorY, -L.halfLen + 0.055 * S], {
        role: 'tailgate_hinge', axes: ['x'], limitsDeg: { x: [-90, 0] }
    }));
    const tailgateHost = makeOffsetGroup(tailgatePivot, 'tailgate_offset', { rot: [-openAmount * Math.PI * 0.46, 0, 0] });
    const tailgatePanel = markNamedPart(makeMesh('tailgate_panel', bakeConvexEdgeHighlight(makeRoundedBox(tailgateW, tailgateH, 0.095 * S, 0.018 * S, 2, L.smoothness)), matBody));
    tailgatePanel.position.set(0, tailgateH * 0.5, 0);
    const tailgateHandle = makeMesh('tailgate_handle', makeRecessedPanel(0.26 * S, 0.085 * S, 0.04 * S, 0.016 * S, 0.02 * S, 0.006 * S), matTrim);
    tailgateHandle.rotation.y = Math.PI;
    tailgateHandle.position.set(0, tailgateH - 0.085 * S, -0.042 * S);
    const tailgateTrim = makeMesh('tailgate_top_cap', makeRoundedBox(tailgateW * 0.99, 0.032 * S, 0.105 * S, 0.008 * S, 1, 2.5), matTrim);
    tailgateTrim.position.set(0, tailgateH + 0.006 * S, 0);
    tailgateHost.add(tailgatePanel, tailgateHandle, tailgateTrim);

    mountSurfaceDecal('rear_license_plate', tailgatePanel, matPlateDecal, [0.34 * S, 0.095 * S], {
        face: '-z', surfaceOffset: 0.0045, offsetUV: [0, -0.06 * S], parent: tailgateHost
    });

    const rearBumper = markNamedPart(makeMesh('rear_bumper', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 1.01, 0.16 * S, 0.22 * S, 0.022 * S, 2, L.smoothness)), matTrim));
    rearBumper.position.set(0, L.groundClearance + 0.12 * S, -L.halfLen - 0.02 * S);
    const bumperStep = makeMesh('rear_bumper_step', makeRoundedBox(0.76 * S, 0.03 * S, 0.15 * S, 0.006 * S, 1, 2.4), matDarkIron);
    bumperStep.position.set(0, L.groundClearance + 0.205 * S, -L.halfLen - 0.03 * S);
    chassisPivot.add(rearBumper, bumperStep);

    const sharkFin = makeMesh('roof_shark_antenna', makeRoundedBox(0.05 * S, 0.085 * S, 0.17 * S, 0.014 * S, 2, 2.4, 0.55), matTrim);
    sharkFin.position.set(0, L.roofY + 0.036 * S, L.cabRearTopZ + 0.14 * S);
    chassisPivot.add(sharkFin);

    // Hero Asymmetry: driver-side (+X) cowl whip antenna + fuel door recess; passenger-side (-X) bed toolbox + single exhaust tip
    const whipGeo = makeTaperedTube([[0, 0, 0], [0.02 * S, 0.34 * S, -0.05 * S], [0.03 * S, 0.64 * S, -0.14 * S]], [0.011 * S, 0.007 * S, 0.004 * S], 10, 6);
    const whipAntenna = makeMesh('cowl_whip_antenna_l', whipGeo, matDarkIron);
    whipAntenna.position.set(L.width * 0.45, L.beltlineY - 0.01 * S, L.doorFrontZ + 0.12 * S);
    whipGeo.dispose();

    const fuelDoor = makeMesh('fuel_filler_door_l', makeRecessedPanel(0.03 * S, 0.16 * S, 0.18 * S, 0.012 * S, 0.012 * S, 0.004 * S, { upAxis: '+x' }), matTrim);
    fuelDoor.position.set(L.width * 0.5 - 0.005 * S, L.bedFloorY + 0.16 * S, L.rearAxleZ + 0.46 * S);

    const bedToolbox = markNamedPart(makeMesh('bed_toolbox_r', bakeConvexEdgeHighlight(makeRoundedBox(0.58 * S, 0.30 * S, 0.46 * S, 0.02 * S, 2, 2.4)), matDarkIron));
    bedToolbox.position.set(-L.bedInnerHalfW + 0.32 * S, L.bedFloorY + 0.17 * S, L.bedFrontZ - 0.27 * S);
    const toolboxLatch = makeMesh('bed_toolbox_latch', makeRoundedBox(0.10 * S, 0.05 * S, 0.03 * S, 0.006 * S, 1, 2.4), matSteel);
    toolboxLatch.position.set(-L.bedInnerHalfW + 0.32 * S, L.bedFloorY + 0.25 * S, L.bedFrontZ - 0.51 * S);

    const exhaustGeo = makeLatheProfile([[0, 0], [0.044 * S, 0], [0.048 * S, 0.02 * S], [0.048 * S, 0.18 * S], [0.036 * S, 0.18 * S], [0, 0.16 * S]], 10);
    exhaustGeo.rotateX(Math.PI * 0.5);
    const exhaustPipe = makeMesh('exhaust_tip_r', exhaustGeo, matSteel);
    exhaustPipe.position.set(-0.62 * S, L.groundClearance + 0.04 * S, -L.halfLen - 0.07 * S);
    exhaustGeo.dispose();

    chassisPivot.add(whipAntenna, fuelDoor, bedToolbox, toolboxLatch, exhaustPipe);

    if (bedAccessory === 'sport_bar') {
        const barH = L.roofY - 0.02 * S;
        const hoopGeo = makeTaperedTube([
            [L.width * 0.44, L.beltlineY - 0.02 * S, L.bedFrontZ - 0.06 * S],
            [L.width * 0.41, barH - 0.14 * S, L.bedFrontZ - 0.10 * S],
            [L.width * 0.32, barH, L.bedFrontZ - 0.10 * S],
            [-L.width * 0.32, barH, L.bedFrontZ - 0.10 * S],
            [-L.width * 0.41, barH - 0.14 * S, L.bedFrontZ - 0.10 * S],
            [-L.width * 0.44, L.beltlineY - 0.02 * S, L.bedFrontZ - 0.06 * S]
        ], 0.042 * S, 24, 10);
        const sportHoop = markNamedPart(makeMesh('sport_bar_hoop', hoopGeo, matDarkIron));
        chassisPivot.add(sportHoop);
        hoopGeo.dispose();

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            makeStrutBetween(`sport_bar_kicker_${tag}`,
                [sgn * L.width * 0.39, barH - 0.16 * S, L.bedFrontZ - 0.12 * S],
                [sgn * L.width * 0.44, L.beltlineY, L.bedFrontZ - 0.72 * S],
                0.032 * S, matDarkIron, { parent: chassisPivot });

            const podHousing = makeMesh(`sport_pod_housing_${tag}`, makeRoundedBox(0.16 * S, 0.11 * S, 0.10 * S, 0.018 * S, 2, 2.5), matTrim);
            podHousing.position.set(sgn * 0.28 * S, barH + 0.075 * S, L.bedFrontZ - 0.08 * S);
            const podLens = makeMesh(`sport_pod_lens_${tag}`, makeRoundedBox(0.12 * S, 0.065 * S, 0.024 * S, 0.008 * S, 1, 2.6), matPodLight, false);
            podLens.position.set(sgn * 0.28 * S, barH + 0.075 * S, L.bedFrontZ - 0.02 * S);
            chassisPivot.add(podHousing, podLens);
        }
    } else if (bedAccessory === 'roof_rack') {
        const rackY = L.roofY + 0.075 * S;
        const rackLen = Math.max(0.66 * S, (L.doorFrontZ - 0.42 * S) - L.cabRearTopZ);
        const rackMidZ = ((L.doorFrontZ - 0.42 * S) + L.cabRearTopZ) * 0.5;
        const rackHalfW = L.width * 0.35;

        for (const sgn of [-1, 1]) {
            const sideRail = markNamedPart(makeMesh(`roof_rack_rail_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.045 * S, 0.055 * S, rackLen, 0.01 * S, 2, 2.5), matDarkIron));
            sideRail.position.set(sgn * rackHalfW, rackY, rackMidZ);
            chassisPivot.add(sideRail);
            for (const fz of [-rackLen * 0.38, rackLen * 0.38]) {
                makeStrutBetween(`roof_rack_foot_${sgn > 0 ? 'l' : 'r'}_${fz > 0 ? 'f' : 'r'}`,
                    [sgn * rackHalfW, L.roofY - 0.02 * S, rackMidZ + fz],
                    [sgn * rackHalfW, rackY, rackMidZ + fz],
                    0.022 * S, matTrim, { parent: chassisPivot });
            }
            const bedBar = makeMesh(`bed_utility_bar_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.04 * S, 0.04 * S, bedLen * 0.86, 0.008 * S, 1, 2.4), matSteel);
            bedBar.position.set(sgn * (L.width * 0.5 - 0.065 * S), L.beltlineY + 0.07 * S, bedMidZ);
            chassisPivot.add(bedBar);
        }
        for (const cz of [-rackLen * 0.36, 0, rackLen * 0.36]) {
            const crossBar = makeMesh(`roof_rack_cross_${cz > 0 ? 'f' : cz < 0 ? 'r' : 'm'}`, makeRoundedBox(rackHalfW * 2.02, 0.032 * S, 0.045 * S, 0.008 * S, 1, 2.4), matTrim);
            crossBar.position.set(0, rackY - 0.005 * S, rackMidZ + cz);
            chassisPivot.add(crossBar);
        }
        const lightBarHousing = makeMesh('roof_lightbar_housing', makeRoundedBox(rackHalfW * 1.65, 0.065 * S, 0.07 * S, 0.012 * S, 2, 2.5), matTrim);
        lightBarHousing.position.set(0, rackY + 0.008 * S, rackMidZ + rackLen * 0.48);
        const lightBarLens = makeMesh('roof_lightbar_lens', makeRoundedBox(rackHalfW * 1.48, 0.036 * S, 0.022 * S, 0.006 * S, 1, 2.6), matPodLight, false);
        lightBarLens.position.set(0, rackY + 0.008 * S, rackMidZ + rackLen * 0.48 + 0.034 * S);
        chassisPivot.add(lightBarHousing, lightBarLens);
    } else {
        const canister = markNamedPart(makeMesh('tonneau_canister', makeRoundedBox(L.bedInnerHalfW * 1.92, 0.16 * S, 0.24 * S, 0.022 * S, 2, 2.5), matTrim));
        canister.position.set(0, L.beltlineY - 0.09 * S, L.bedFrontZ - 0.14 * S);
        chassisPivot.add(canister);
    }

    const flareGeo = new THREE.TorusGeometry(L.rWheel + 0.058 * S, 0.042 * S, 6, 14, Math.PI);
    flareGeo.rotateY(Math.PI * 0.5);
    for (const [axleTag, zPos, canSteer] of [['f', L.frontAxleZ, true], ['r', L.rearAxleZ, false]]) {
        makeStrutBetween(`axle_shaft_${axleTag}`, [-L.trackHalfW, L.rWheel, zPos], [L.trackHalfW, L.rWheel, zPos], 0.048 * S, matDarkIron, { parent: chassisPivot });
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const flare = makeMesh(`fender_flare_${axleTag}${side}`, flareGeo, matTrim);
            flare.position.set(sgn * (L.width * 0.5 + 0.014 * S), L.rWheel, zPos);
            chassisPivot.add(flare);

            const host = canSteer
                ? mountPivotAtLocal(`steer_${axleTag}${side}_pivot`, chassisPivot, [sgn * L.trackHalfW, L.rWheel, zPos], { role: 'wheel_steer', axes: ['y'], limitsDeg: { y: [-32, 32] } })
                : chassisPivot;
            const wPivot = mountPivotAtLocal(`wheel_${axleTag}${side}_pivot`, host, canSteer ? [0, 0, 0] : [sgn * L.trackHalfW, L.rWheel, zPos], { role: 'wheel_roll', axes: ['x'], limitsDeg: { x: [-360, 360] } });
            buildVehicleWheel(`wheel_${axleTag}${side}`, wPivot, { scale: S, wheelR: L.rWheel, tireW: L.tireW, side, spokeCount: 6 }, { tire: matTire, rim: matRim, rotor: matRotor, caliper: matCaliper });
        }
    }
    flareGeo.dispose();

    addSocket('driver_seat', chassisPivot, interior?.driverSeatPos || [0.38 * S, L.groundClearance + 0.42 * S, L.doorRearZ + 0.34 * S], [0, 0, 0], { accepts: ['character_driver'] });
    addSocket('cargo_slot_1', chassisPivot, [0.30 * S, L.bedFloorY + 0.05 * S, bedMidZ - 0.14 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('cargo_slot_2', chassisPivot, [-0.24 * S, L.bedFloorY + 0.05 * S, bedMidZ - 0.36 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addAutoCollider(chassisPivot, { name: 'col_pickup_chassis', type: 'box', parentNode: chassisPivot, layer: 'vehicle' });
    addCollider({
        name: 'col_pickup_cabin',
        type: 'box',
        parentNode: chassisPivot,
        center: [0, (L.beltlineY + L.roofY) * 0.5, (L.doorFrontZ + L.cabRearBotZ) * 0.5],
        halfExtents: [L.width * 0.44, (L.roofY - L.beltlineY) * 0.5, Math.abs(L.doorFrontZ - L.cabRearBotZ) * 0.5],
        layer: 'vehicle'
    });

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