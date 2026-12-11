// Asset: urban_taxi_car | Pack: vehicle_pack | OpenPoly3D V1.0 Recipe
// Archetype: hero_vehicle_mech (16A_wheeled_aircraft) | Rig: wheeled_vehicle
// Features: Wheel-well chassis, openable front doors, LHD cabin + fare meter, 512px taxi livery, illuminated roof sign & optional luggage rack

export const meta = {
    id: 'urban_taxi_car',
    name: 'Urban Taxi Car',
    pack: 'vehicle_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.35, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['driveable_vehicle', 'openable_doors', 'passenger_transport'],
    sceneTags: ['vehicle', 'car', 'taxi', 'urban', 'city', 'stylized_hero'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'metro_yellow', options: ['metro_yellow', 'tokyo_emerald', 'london_obsidian'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        chassisLength: { type: 'number', group: 'proportion', default: 4.04, min: 3.72, max: 4.36, step: 0.16 },
        roofKit: { type: 'select', group: 'structure', default: 'taxi_sign', options: ['taxi_sign', 'sign_and_rack', 'unmarked'] },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Metro Yellow Cab', values: { colorway: 'metro_yellow', accentColor: '', chassisLength: 4.04, roofKit: 'taxi_sign', openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact City Cab', values: { colorway: 'tokyo_emerald', accentColor: '', chassisLength: 3.72, roofKit: 'unmarked', openAmount: 0.0, nightMode: false, scale: 0.9 } },
        grand_max: { label: 'Airport Express Open', values: { colorway: 'metro_yellow', accentColor: '', chassisLength: 4.36, roofKit: 'sign_and_rack', openAmount: 0.8, nightMode: false, scale: 1.1 } },
        night_or_state: { label: 'Night Shift Cab', values: { colorway: 'london_obsidian', accentColor: '#FF9E2C', chassisLength: 4.04, roofKit: 'sign_and_rack', openAmount: 0.0, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Tokyo Emerald Open', values: { colorway: 'tokyo_emerald', accentColor: '#00E5FF', chassisLength: 4.20, roofKit: 'taxi_sign', openAmount: 0.5, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['city_asphalt_road', 'urban_traffic_light', 'city_bus_stop', 'vinyl_taxi_driver'],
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

    const colorway = pick(options.colorway, ['metro_yellow', 'tokyo_emerald', 'london_obsidian'], 'metro_yellow');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const chassisLength = clamp(options.chassisLength, 3.72, 4.36, 4.04);
    const roofKit = pick(options.roofKit, ['taxi_sign', 'sign_and_rack', 'unmarked'], 'taxi_sign');
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, chassisLength, roofKit, openAmount, nightMode, scale: S });

    inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        metro_yellow: { body: '#F4B922', trim: '#252A34', rim: '#C4CFD9', caliper: '#D9383A', signGlow: '#FFAE24', leather: '#7A4928' },
        tokyo_emerald: { body: '#2B8A6E', trim: '#232830', rim: '#D2DAE2', caliper: '#F4A236', signGlow: '#FFF1B8', leather: '#6B4226' },
        london_obsidian: { body: '#272D37', trim: '#171B22', rim: '#B8C4D0', caliper: '#D4A24C', signGlow: '#FF9E2C', leather: '#5A3620' }
    };
    const pal = PALETTES[colorway] || PALETTES.metro_yellow;
    const signHex = resolveHex(accentColor, pal.signGlow);

    const L = strictLayout({
        S,
        length: chassisLength * S,
        width: 1.92 * S,
        groundClearance: 0.22 * S,
        beltlineY: 0.88 * S,
        roofY: 1.62 * S,
        rWheel: 0.39 * S,
        tireW: 0.29 * S,
        frontAxleZ: chassisLength * 0.31 * S,
        rearAxleZ: -chassisLength * 0.31 * S,
        trackHalfW: 0.84 * S,
        doorFrontZ: 0.64 * S,
        doorRearZ: -0.26 * S,
        doorBotY: 0.36 * S,
        cabinHalfW: 1.92 * 0.45 * S,
        roofHalfW: 1.92 * 0.37 * S,
        frontTopZ: 0.22 * S,
        rearBotZ: -1.18 * S,
        rearTopZ: -0.84 * S,
        hasRoofSign: roofKit !== 'unmarked' ? 1 : 0,
        hasLuggageRack: roofKit === 'sign_and_rack' ? 1 : 0
    });

    const matBody = makeMat('mat_taxi_body', 'primary_surface', {
        color: pal.body, roughness: 0.20, metalness: 0.14, hdrClearcoat: 0.85, hdrClearcoatRoughness: 0.12
    });
    const matTrim = makeMat('mat_taxi_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.78, metalness: 0.05, microKind: 'carbon_weave'
    });
    const matTire = makeMat('mat_taxi_tire', 'secondary_trim', {
        color: '#1F232A', roughness: 0.88, metalness: 0.02, microKind: 'rubber', aoAxis: 'radial_x'
    });
    const matRim = makeMat('mat_taxi_rim', 'metal_hardware', {
        color: pal.rim, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.90, aoAxis: 'radial_x'
    });
    const matRotor = makeMat('mat_taxi_rotor', 'metal_hardware', {
        color: '#6E7682', roughness: 0.34, metalness: 0.54, hdrMetalness: 0.84, aoAxis: 'radial_x'
    });
    const matCaliper = makeMat('mat_taxi_caliper', 'primary_surface', {
        color: pal.caliper, roughness: 0.28, metalness: 0.20, aoAxis: 'radial_x'
    });
    const matChrome = makeMat('mat_taxi_chrome', 'metal_hardware', {
        color: '#D6DFE8', roughness: 0.16, metalness: 0.58, hdrMetalness: 0.94
    });
    const matBrass = makeMat('mat_taxi_brass', 'metal_hardware', {
        color: '#D4A24C', roughness: 0.26, metalness: 0.55, hdrMetalness: 0.88
    });
    const matLeather = makeMat('mat_taxi_leather', 'cloth_accent', {
        color: pal.leather, roughness: 0.72, metalness: 0.03, microKind: 'leather'
    });
    const matGlass = makeMat('mat_taxi_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.08, metalness: 0.15, transparent: true, opacity: 0.54, side: THREE.FrontSide, depthWrite: false
    });
    const matHeadlight = makeMat('mat_taxi_headlight', 'emissive_core', {
        color: '#FFF6E5', roughness: 0.12, metalness: 0.05,
        emissive: '#FFF6E5', emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: '#FFF6E5', dayEmissiveIntensity: 0.28, nightEmissive: '#FFF6E5', nightEmissiveIntensity: 1.55, nightUseAccent: false
    });
    const matTailLight = makeMat('mat_taxi_taillight', 'emissive_core', {
        color: '#FF2A3C', roughness: 0.14, metalness: 0.05,
        emissive: '#FF2A3C', emissiveIntensity: nightMode ? 1.45 : 0.24,
        dayEmissive: '#FF2A3C', dayEmissiveIntensity: 0.24, nightEmissive: '#FF2A3C', nightEmissiveIntensity: 1.45, nightUseAccent: false
    });
    const matSignLight = makeMat('mat_taxi_sign_glow', 'emissive_core', {
        color: signHex, roughness: 0.14, metalness: 0.04,
        emissive: signHex, emissiveIntensity: nightMode ? 1.55 : 0.35,
        dayEmissive: signHex, dayEmissiveIntensity: 0.35, nightEmissive: signHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const decalChecker = makeCanvasDecal('decal_taxi_checker', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const sq = 22;
        const rows = 2;
        const cols = Math.ceil(w / sq);
        for (let r = 0; r < rows; r++) {
            for (let c = 0; c < cols; c++) {
                ctx.fillStyle = (r + c) % 2 === 0 ? '#1A1E26' : '#FFF8E8';
                ctx.fillRect(c * sq, h - (rows - r) * sq - 6, sq, sq);
            }
        }
        ctx.fillStyle = '#1A1E26';
        ctx.fillRect(14, 10, 176, 54);
        ctx.strokeStyle = '#FFF8E8';
        ctx.lineWidth = 4;
        ctx.strokeRect(18, 14, 168, 46);
        ctx.fillStyle = '#FFD24C';
        ctx.font = 'bold 34px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('TAXI', 102, 38, 152);
        ctx.fillStyle = '#1A1E26';
        ctx.font = 'bold 26px monospace';
        ctx.textAlign = 'right';
        ctx.fillText('CAB 408', w - 18, 40, 180);
    }, { width: 512, height: 128, roughness: 0.36, metalness: 0.04 });

    const decalSignFace = makeCanvasDecal('decal_taxi_sign_face', (ctx, w, h) => {
        ctx.fillStyle = '#FFE07D';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#1A1E26';
        ctx.lineWidth = 12;
        ctx.strokeRect(8, 8, w - 16, h - 16);
        ctx.fillStyle = '#141820';
        ctx.font = '900 94px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('TAXI', w * 0.5, h * 0.54, w - 48);
    }, {
        width: 512, height: 160, roughness: 0.22, metalness: 0.02, transparent: false,
        emissive: signHex, emissiveIntensity: nightMode ? 1.35 : 0.28,
        dayEmissive: signHex, dayEmissiveIntensity: 0.28, nightEmissive: signHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });

    const decalPlate = makeCanvasDecal('decal_taxi_plate', (ctx, w, h) => {
        ctx.fillStyle = '#F7F3E6';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#2554A8';
        ctx.fillRect(0, 0, w, 28);
        ctx.strokeStyle = '#1E232C';
        ctx.lineWidth = 8;
        ctx.strokeRect(4, 4, w - 8, h - 8);
        ctx.fillStyle = '#FFFFFF';
        ctx.font = 'bold 16px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('METRO CAB', w * 0.5, 16, w - 24);
        ctx.fillStyle = '#181C24';
        ctx.font = 'bold 54px monospace';
        ctx.fillText('TX-4082', w * 0.5, 80, w - 26);
    }, { width: 256, height: 128, roughness: 0.32, metalness: 0.08, transparent: false });

    const decalRoofUnit = makeCanvasDecal('decal_taxi_roof_unit', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#1A1E26';
        ctx.font = '900 116px monospace';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('408', w * 0.5, h * 0.5, w - 24);
    }, { width: 256, height: 160, roughness: 0.40, metalness: 0.04 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.metro_yellow;
        const sx = rHex(applied.accentColor, p.signGlow);
        if (matByName.mat_taxi_body) matByName.mat_taxi_body.color.set(p.body);
        if (matByName.mat_taxi_trim) matByName.mat_taxi_trim.color.set(p.trim);
        if (matByName.mat_taxi_rim) matByName.mat_taxi_rim.color.set(p.rim);
        if (matByName.mat_taxi_caliper) matByName.mat_taxi_caliper.color.set(p.caliper);
        if (matByName.mat_taxi_leather) matByName.mat_taxi_leather.color.set(p.leather);
        if (matByName.mat_taxi_sign_glow) {
            matByName.mat_taxi_sign_glow.color.set(sx);
            setDayEmissive(matByName.mat_taxi_sign_glow, sx, 0.35);
            setNightEmissive(matByName.mat_taxi_sign_glow, sx, 1.55);
        }
        if (matByName.decal_taxi_sign_face) {
            setDayEmissive(matByName.decal_taxi_sign_face, sx, 0.28);
            setNightEmissive(matByName.decal_taxi_sign_face, sx, 1.35);
        }
    });

    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, 0, 0], {
        role: 'vehicle_chassis', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-6, 6], z: [-6, 6] }
    }));

    const chassisGeo = makeWheelWellChassis({
        length: L.length, width: L.width, groundClearance: L.groundClearance, beltlineY: L.beltlineY,
        hoodSlopeDrop: 0.12 * S, trunkSlopeDrop: 0.07 * S,
        doorCutout: { zRear: L.doorRearZ, zFront: L.doorFrontZ, botY: L.doorBotY },
        axles: [
            { z: L.frontAxleZ, wheelRadius: L.rWheel, clearance: 0.052 * S, tireWidth: L.tireW },
            { z: L.rearAxleZ, wheelRadius: L.rWheel, clearance: 0.052 * S, tireWidth: L.tireW }
        ]
    });
    const chassisMesh = markNamedPart(makeMesh('taxi_lower_chassis', chassisGeo, matBody));
    chassisPivot.add(chassisMesh);
    chassisGeo.dispose();

    const hoodRidge = makeMesh('hood_power_bulge', bakeConvexEdgeHighlight(makeRoundedBox(0.96 * S, 0.045 * S, 0.86 * S, 0.016 * S, 2, 2.4, 0.84)), matBody);
    hoodRidge.position.set(0, L.beltlineY - 0.032 * S, L.length * 0.5 - 0.62 * S);
    hoodRidge.rotation.x = 0.075;
    chassisPivot.add(hoodRidge);

    const frontBumper = makeMesh('front_bumper', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 1.01, 0.14 * S, 0.22 * S, 0.026 * S, 2, 2.4)), matTrim);
    frontBumper.position.set(0, L.groundClearance + 0.08 * S, L.length * 0.5 - 0.02 * S);
    const frontSplitter = makeMesh('front_splitter', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.96, 0.05 * S, 0.24 * S, 0.012 * S, 2, 2.5)), matChrome);
    frontSplitter.position.set(0, L.groundClearance + 0.02 * S, L.length * 0.5 + 0.01 * S);
    const frontGrille = makeMesh('front_grille', makeRecessedPanel(L.width * 0.54, 0.23 * S, 0.08 * S, 0.024 * S, 0.044 * S, 0.008 * S), matTrim);
    frontGrille.position.set(0, L.groundClearance + 0.30 * S, L.length * 0.5 - 0.01 * S);
    chassisPivot.add(frontBumper, frontSplitter, frontGrille);

    for (let i = 0; i < 3; i++) {
        const slat = makeMesh(`grille_slat_${i + 1}`, makeRoundedBox(L.width * 0.46, 0.018 * S, 0.024 * S, 0.005 * S, 1, 2.4), matChrome);
        slat.position.set(0, L.groundClearance + (0.245 + i * 0.055) * S, L.length * 0.5 + 0.014 * S);
        chassisPivot.add(slat);
    }

    const frontPlateBack = makeMesh('front_plate_backing', makeRoundedBox(0.36 * S, 0.16 * S, 0.028 * S, 0.006 * S, 1, 2.4), matTrim);
    frontPlateBack.position.set(0, L.groundClearance + 0.095 * S, L.length * 0.5 + 0.088 * S);
    chassisPivot.add(frontPlateBack);
    mountSurfaceDecal('front_license_plate', frontPlateBack, decalPlate, [0.33 * S, 0.14 * S], { face: '+z', surfaceOffset: 0.0045 });

    const rearBumper = makeMesh('rear_bumper', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 1.01, 0.15 * S, 0.22 * S, 0.026 * S, 2, 2.4)), matTrim);
    rearBumper.position.set(0, L.groundClearance + 0.085 * S, -L.length * 0.5 + 0.02 * S);
    const rearDiffuser = makeMesh('rear_diffuser', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.86, 0.09 * S, 0.16 * S, 0.014 * S, 2, 2.5)), matTrim);
    rearDiffuser.position.set(0, L.groundClearance + 0.03 * S, -L.length * 0.5 - 0.015 * S);
    const trunkLip = makeMesh('trunk_lip_spoiler', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.86, 0.048 * S, 0.13 * S, 0.014 * S, 2, 2.4)), matTrim);
    trunkLip.position.set(0, L.beltlineY - 0.048 * S, -L.length * 0.5 + 0.12 * S);
    const rearPlateBack = makeMesh('rear_plate_backing', makeRoundedBox(0.36 * S, 0.16 * S, 0.03 * S, 0.006 * S, 1, 2.4), matTrim);
    rearPlateBack.position.set(0, L.groundClearance + 0.33 * S, -L.length * 0.5 - 0.005 * S);
    chassisPivot.add(rearBumper, rearDiffuser, trunkLip, rearPlateBack);
    mountSurfaceDecal('rear_license_plate', rearPlateBack, decalPlate, [0.33 * S, 0.14 * S], { face: '-z', surfaceOffset: 0.0045 });

    const exhaustGeo = makeLatheProfile([[0, 0], [0.034 * S, 0], [0.042 * S, 0.02 * S], [0.042 * S, 0.15 * S], [0.030 * S, 0.15 * S], [0, 0.12 * S]], 10);
    exhaustGeo.rotateX(-Math.PI * 0.5);
    for (const sgn of [-1, 1]) {
        const pipe = makeMesh(`exhaust_tip_${sgn > 0 ? 'l' : 'r'}`, exhaustGeo, matChrome);
        pipe.position.set(sgn * 0.52 * S, L.groundClearance + 0.055 * S, -L.length * 0.5 - 0.04 * S);
        chassisPivot.add(pipe);
    }
    exhaustGeo.dispose();

    const gh = buildVehicleGreenhouse('taxi_greenhouse', chassisPivot, {
        scale: S, beltlineY: L.beltlineY, roofY: L.roofY,
        cabinHalfW: L.cabinHalfW, roofHalfW: L.roofHalfW,
        frontBotZ: L.doorFrontZ, frontTopZ: L.frontTopZ,
        rearBotZ: L.rearBotZ, rearTopZ: L.rearTopZ,
        openableFrontDoors: true, doorFrontZ: L.doorFrontZ, doorRearZ: L.doorRearZ
    }, { body: matBody, trim: matTrim, glass: matGlass });

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const door = buildArticulatedVehicleDoor(side, chassisPivot, {
            scale: S, greenhouse: gh, doorFrontZ: L.doorFrontZ, doorRearZ: L.doorRearZ,
            doorBotY: L.doorBotY, beltlineY: L.beltlineY, bodyHalfW: L.width * 0.5, openAmount
        }, { body: matBody, trim: matTrim, interior: matTrim, glass: matGlass });
        buildVehicleSideMirror(side, door, { body: matBody, trim: matTrim, glass: matGlass }, { scale: S });

        const fHandle = makeMesh(`front_door_handle_${side}`, makeRoundedBox(0.038 * S, 0.034 * S, 0.14 * S, 0.010 * S, 1, 2.4), matChrome);
        fHandle.position.set(sgn * 0.03 * S, L.beltlineY - 0.11 * S, -(L.doorFrontZ - L.doorRearZ) + 0.18 * S);
        door.doorHost.add(fHandle);

        mountSurfaceDecal(`door_livery_${side}`, door.outerPanel, decalChecker, [0.76 * S, 0.21 * S], {
            face: side === 'l' ? '+x' : '-x', surfaceOffset: 0.0045, offsetUV: [0, -0.02 * S], conformToSurface: 'auto'
        });

        const rHandle = makeMesh(`rear_door_handle_${side}`, makeRoundedBox(0.038 * S, 0.034 * S, 0.14 * S, 0.010 * S, 1, 2.4), matChrome);
        rHandle.position.set(sgn * (L.width * 0.5 + 0.006 * S), L.beltlineY - 0.11 * S, L.doorRearZ - 0.56 * S);
        const skirt = makeMesh(`rocker_skirt_${side}`, bakeConvexEdgeHighlight(makeRoundedBox(0.07 * S, 0.08 * S, (L.frontAxleZ - L.rearAxleZ) - L.rWheel * 2.15, 0.014 * S, 2, 2.4)), matTrim);
        skirt.position.set(sgn * (L.width * 0.5 - 0.01 * S), L.groundClearance + 0.04 * S, 0);
        chassisPivot.add(rHandle, skirt);
    }

    const interior = buildVehicleInterior(chassisPivot, {
        scale: S, width: L.width, groundClearance: L.groundClearance, beltlineY: L.beltlineY,
        doorFrontZ: L.doorFrontZ, hudColor: signHex
    }, { trim: matTrim });

    const fareMeter = makeMesh('taxi_fare_meter', makeRoundedBox(0.18 * S, 0.095 * S, 0.10 * S, 0.014 * S, 1, 2.4), matTrim);
    fareMeter.position.set(0, L.beltlineY + 0.04 * S, L.doorFrontZ - 0.14 * S);
    const fareGlow = makeMesh('taxi_fare_display', makeRoundedBox(0.13 * S, 0.045 * S, 0.018 * S, 0.004 * S, 1, 2.4), matSignLight, false);
    fareGlow.position.set(0, L.beltlineY + 0.045 * S, L.doorFrontZ - 0.188 * S);
    chassisPivot.add(fareMeter, fareGlow);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const hlY = L.beltlineY - 0.21 * S;
        const hlBezel = makeMesh(`headlight_bezel_${tag}`, makeRecessedPanel(0.35 * S, 0.16 * S, 0.08 * S, 0.022 * S, 0.038 * S, 0.008 * S), matTrim);
        hlBezel.position.set(sgn * 0.62 * S, hlY, L.length * 0.5 - 0.012 * S);
        const hlLens = makeMesh(`headlight_lens_${tag}`, makeRoundedBox(0.24 * S, 0.09 * S, 0.026 * S, 0.010 * S, 1, 2.6), matHeadlight, false);
        hlLens.position.set(sgn * 0.59 * S, hlY, L.length * 0.5 + 0.016 * S);
        const hlTurn = makeMesh(`turn_signal_front_${tag}`, makeRoundedBox(0.065 * S, 0.085 * S, 0.026 * S, 0.008 * S, 1, 2.6), matSignLight, false);
        hlTurn.position.set(sgn * 0.74 * S, hlY, L.length * 0.5 + 0.015 * S);
        const fogLamp = makeMesh(`fog_lamp_${tag}`, makeRoundedBox(0.16 * S, 0.065 * S, 0.032 * S, 0.010 * S, 1, 2.5), matHeadlight, false);
        fogLamp.position.set(sgn * 0.68 * S, L.groundClearance + 0.11 * S, L.length * 0.5 + 0.082 * S);

        const tlY = L.beltlineY - 0.17 * S;
        const tlBezel = makeMesh(`taillight_bezel_${tag}`, makeRecessedPanel(0.36 * S, 0.15 * S, 0.07 * S, 0.020 * S, 0.032 * S, 0.006 * S), matTrim);
        tlBezel.rotation.y = Math.PI;
        tlBezel.position.set(sgn * 0.62 * S, tlY, -L.length * 0.5 + 0.012 * S);
        const tlLens = makeMesh(`taillight_lens_${tag}`, makeRoundedBox(0.27 * S, 0.068 * S, 0.024 * S, 0.008 * S, 1, 2.6), matTailLight, false);
        tlLens.position.set(sgn * 0.62 * S, tlY + 0.018 * S, -L.length * 0.5 - 0.016 * S);
        const tlAmber = makeMesh(`turn_signal_rear_${tag}`, makeRoundedBox(0.24 * S, 0.032 * S, 0.022 * S, 0.006 * S, 1, 2.6), matSignLight, false);
        tlAmber.position.set(sgn * 0.62 * S, tlY - 0.034 * S, -L.length * 0.5 - 0.015 * S);
        chassisPivot.add(hlBezel, hlLens, hlTurn, fogLamp, tlBezel, tlLens, tlAmber);
    }

    const sharkFin = makeMesh('roof_shark_fin', bakeConvexEdgeHighlight(makeRoundedBox(0.055 * S, 0.095 * S, 0.18 * S, 0.016 * S, 2, 2.4, 0.45)), matTrim);
    sharkFin.position.set(0, L.roofY + 0.045 * S, L.rearTopZ + 0.12 * S);
    chassisPivot.add(sharkFin);

    const antBase = makeMesh('dispatch_antenna_base', makeLatheProfile([[0, 0], [0.028 * S, 0], [0.024 * S, 0.035 * S], [0.012 * S, 0.048 * S], [0, 0.048 * S]], 8), matChrome);
    antBase.position.set(-L.width * 0.42, L.beltlineY - 0.065 * S, -L.length * 0.41);
    chassisPivot.add(antBase);
    makeStrutBetween('dispatch_antenna_whip',
        [-L.width * 0.42, L.beltlineY - 0.03 * S, -L.length * 0.41],
        [-L.width * 0.44, L.roofY + 0.36 * S, -L.length * 0.45],
        [0.008 * S, 0.004 * S], matChrome, { parent: chassisPivot, embedA: 0.015 * S, embedB: 0 });

    if (L.hasRoofSign) {
        const signZ = L.hasLuggageRack ? 0.02 * S : -0.10 * S;
        const signPlinth = makeMesh('taxi_sign_plinth', bakeConvexEdgeHighlight(makeRoundedBox(0.68 * S, 0.045 * S, 0.24 * S, 0.012 * S, 2, 2.4)), matTrim);
        signPlinth.position.set(0, L.roofY + 0.022 * S, signZ);
        const signHousing = markNamedPart(makeMesh('taxi_roof_sign', bakeConvexEdgeHighlight(makeRoundedBox(0.60 * S, 0.175 * S, 0.20 * S, 0.024 * S, 2, 2.3, 0.84)), matSignLight));
        signHousing.position.set(0, L.roofY + 0.12 * S, signZ);
        chassisPivot.add(signPlinth, signHousing);
        mountSurfaceDecal('taxi_sign_front', signHousing, decalSignFace, [0.50 * S, 0.135 * S], { face: '+z', surfaceOffset: 0.0045 });
        mountSurfaceDecal('taxi_sign_rear', signHousing, decalSignFace, [0.50 * S, 0.135 * S], { face: '-z', surfaceOffset: 0.0045 });
    }

    if (L.hasLuggageRack) {
        const rackY = L.roofY + 0.085 * S;
        const rackFrontZ = -0.20 * S;
        const rackRearZ = -0.74 * S;
        const rackHalfW = L.roofHalfW * 0.78;
        for (const sx of [-1, 1]) {
            for (const rz of [rackFrontZ, rackRearZ]) {
                makeStrutBetween(`rack_post_${sx > 0 ? 'l' : 'r'}_${rz > -0.4 ? 'f' : 'r'}`,
                    [sx * rackHalfW, L.roofY - 0.01 * S, rz], [sx * rackHalfW, rackY, rz],
                    0.014 * S, matTrim, { parent: chassisPivot });
            }
            makeStrutBetween(`rack_rail_${sx > 0 ? 'l' : 'r'}`,
                [sx * rackHalfW, rackY, rackFrontZ], [sx * rackHalfW, rackY, rackRearZ],
                0.015 * S, matChrome, { parent: chassisPivot });
        }
        for (const [idx, rz] of [rackFrontZ, (rackFrontZ + rackRearZ) * 0.5, rackRearZ].entries()) {
            makeStrutBetween(`rack_cross_${idx + 1}`,
                [-rackHalfW, rackY, rz], [rackHalfW, rackY, rz],
                0.013 * S, matChrome, { parent: chassisPivot });
        }
        const suitcase = makeMesh('roof_suitcase', bakeConvexEdgeHighlight(makeRoundedBox(0.56 * S, 0.22 * S, 0.36 * S, 0.032 * S, 2, 2.4)), matLeather);
        suitcase.position.set(0.08 * S, rackY + 0.115 * S, (rackFrontZ + rackRearZ) * 0.5);
        suitcase.rotation.y = 0.09;
        for (const sx of [-0.15 * S, 0.15 * S]) {
            const strap = makeMesh(`suitcase_strap_${sx > 0 ? 'l' : 'r'}`, makeRoundedBox(0.042 * S, 0.236 * S, 0.376 * S, 0.008 * S, 1, 2.4), matBrass);
            strap.position.set(sx, 0, 0);
            suitcase.add(strap);
        }
        const sHandle = makeMesh('suitcase_handle', makeRoundedBox(0.14 * S, 0.035 * S, 0.036 * S, 0.008 * S, 1, 2.4), matChrome);
        sHandle.position.set(0, 0, 0.195 * S);
        suitcase.add(sHandle);
        chassisPivot.add(suitcase);
    } else {
        mountSurfaceDecal('roof_unit_number', gh.roofMesh, decalRoofUnit, [0.46 * S, 0.28 * S], {
            face: '+y', surfaceOffset: 0.0045, offsetUV: [0, 0.32 * S]
        });
    }

    const flareGeo = new THREE.TorusGeometry(L.rWheel + 0.055 * S, 0.036 * S, 6, 14, Math.PI);
    flareGeo.rotateY(Math.PI * 0.5);
    for (const [axleTag, zPos, canSteer] of [['f', L.frontAxleZ, true], ['r', L.rearAxleZ, false]]) {
        makeStrutBetween(`axle_shaft_${axleTag}`, [-L.trackHalfW, L.rWheel, zPos], [L.trackHalfW, L.rWheel, zPos], 0.044 * S, matTrim, { parent: chassisPivot });
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const flare = makeMesh(`fender_flare_${axleTag}${side}`, flareGeo, matTrim);
            flare.position.set(sgn * (L.width * 0.5 + 0.012 * S), L.rWheel, zPos);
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

    addSocket('driver_seat', chassisPivot, interior?.driverSeatPos || [0.36 * S, L.groundClearance + 0.35 * S, 0.02 * S], [0, 0, 0], { accepts: ['character_driver'] });
    addSocket('passenger_seat_1', chassisPivot, [0.38 * S, L.groundClearance + 0.35 * S, -0.66 * S], [0, 0, 0], { accepts: ['character_rider'] });
    addSocket('passenger_seat_2', chassisPivot, [-0.38 * S, L.groundClearance + 0.35 * S, -0.66 * S], [0, 0, 0], { accepts: ['character_rider'] });
    addAutoCollider(chassisPivot, { name: 'col_taxi_body', type: 'box', parentNode: chassisPivot, layer: 'vehicle' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom',
        rigMetrics: { wheelRadius: Number(L.rWheel.toFixed(4)), wheelbase: Number((L.frontAxleZ - L.rearAxleZ).toFixed(4)) }
    });
}