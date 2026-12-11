// Asset: city_taxi_cab | Pack: vehicle_pack | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16A_wheeled_aircraft | Rig: wheeled_vehicle | Stylized Hero Taxi Sedan
// Features: Wheel-well chassis, openable doors + mirrors, 512px checker livery, illuminated TAXI sign, optional trunk luggage rack

export const meta = {
    id: 'city_taxi_cab',
    name: 'City Taxi Cab',
    pack: 'vehicle_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.35, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['driveable_vehicle', 'openable_doors', 'passenger_transport'],
    sceneTags: ['vehicle', 'taxi', 'car', 'city', 'stylized_hero'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'nyc_yellow', options: ['nyc_yellow', 'london_black', 'tokyo_mint'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        chassisLength: { type: 'number', group: 'proportion', default: 4.04, min: 3.72, max: 4.36, step: 0.16 },
        roofFixture: { type: 'select', group: 'structure', default: 'taxi_sign', options: ['taxi_sign', 'sign_and_rack', 'clean_sedan'] },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'NYC Yellow Cab', values: { colorway: 'nyc_yellow', accentColor: '', chassisLength: 4.04, roofFixture: 'taxi_sign', openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Private Hire', values: { colorway: 'tokyo_mint', accentColor: '', chassisLength: 3.72, roofFixture: 'clean_sedan', openAmount: 0.0, nightMode: false, scale: 0.9 } },
        grand_max: { label: 'Airport Shuttle Open', values: { colorway: 'nyc_yellow', accentColor: '', chassisLength: 4.36, roofFixture: 'sign_and_rack', openAmount: 0.8, nightMode: false, scale: 1.1 } },
        night_or_state: { label: 'Night Black Cab', values: { colorway: 'london_black', accentColor: '#FFBE0B', chassisLength: 4.20, roofFixture: 'taxi_sign', openAmount: 0.0, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Tokyo Touring Cab', values: { colorway: 'tokyo_mint', accentColor: '#00E5FF', chassisLength: 3.88, roofFixture: 'sign_and_rack', openAmount: 0.5, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['city_bus_stop_shelter', 'urban_traffic_signal', 'city_asphalt_crosswalk', 'metro_commuter_driver'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeWheelWellChassis,
        buildVehicleGreenhouse, buildArticulatedVehicleDoor, buildVehicleSideMirror,
        buildVehicleWheel, buildVehicleInterior,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['nyc_yellow', 'london_black', 'tokyo_mint'], 'nyc_yellow');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const chassisLength = clamp(options.chassisLength, 3.72, 4.36, 4.04);
    const roofFixture = pick(options.roofFixture, ['taxi_sign', 'sign_and_rack', 'clean_sedan'], 'taxi_sign');
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, chassisLength, roofFixture, openAmount, nightMode, scale: S });

    inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        nyc_yellow: { body: '#F4B824', trim: '#23272F', rim: '#C4CFD9', caliper: '#D93B3B', light: '#FFF1C2', sign: '#FFBE0B', stripeA: '#1B1E24', stripeB: '#F8FAFC', leather: '#7A4928' },
        london_black: { body: '#272B33', trim: '#171A20', rim: '#BCC6D0', caliper: '#D4A24C', light: '#FFF4D2', sign: '#FF9E2C', stripeA: '#D4A24C', stripeB: '#1A1D24', leather: '#5E3822' },
        tokyo_mint: { body: '#3EB89A', trim: '#222A2E', rim: '#D2DCE4', caliper: '#FF6B4A', light: '#E6F9FF', sign: '#FF9E2C', stripeA: '#FFF6E5', stripeB: '#E85A4F', leather: '#8C5834' }
    };
    const pal = PALETTES[colorway] || PALETTES.nyc_yellow;
    const signHex = resolveHex(accentColor, pal.sign);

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
        hasRoofSign: roofFixture !== 'clean_sedan',
        hasTrunkRack: roofFixture === 'sign_and_rack'
    });

    const matBody = makeMat('mat_taxi_body', 'primary_surface', { color: pal.body, roughness: 0.22, metalness: 0.14, hdrClearcoat: 0.82 });
    const matTrim = makeMat('mat_taxi_trim', 'secondary_trim', { color: pal.trim, roughness: 0.78, metalness: 0.06, microKind: 'rubber' });
    const matInterior = makeMat('mat_taxi_interior', 'cloth_accent', { color: '#343A45', roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold' });
    const matLeather = makeMat('mat_taxi_leather', 'wood_natural', { color: pal.leather, roughness: 0.68, metalness: 0.04, microKind: 'leather' });
    const matTire = makeMat('mat_taxi_tire', 'secondary_trim', { color: '#1F232A', roughness: 0.88, metalness: 0.02, microKind: 'rubber', aoAxis: 'radial_x' });
    const matRim = makeMat('mat_taxi_rim', 'metal_hardware', { color: pal.rim, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.92, aoAxis: 'radial_x' });
    const matRotor = makeMat('mat_taxi_rotor', 'metal_hardware', { color: '#6E7682', roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86, aoAxis: 'radial_x' });
    const matCaliper = makeMat('mat_taxi_caliper', 'primary_surface', { color: pal.caliper, roughness: 0.28, metalness: 0.20, aoAxis: 'radial_x' });
    const matChrome = makeMat('mat_taxi_chrome', 'metal_hardware', { color: '#D8E0E8', roughness: 0.18, metalness: 0.58, hdrMetalness: 0.94 });
    const matBrass = makeMat('mat_taxi_brass', 'metal_hardware', { color: '#D4A24C', roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90 });
    const matGlass = makeMat('mat_taxi_glass', 'glass_clear', { color: '#8FD3F4', roughness: 0.08, metalness: 0.15, transparent: true, opacity: 0.54, side: THREE.FrontSide, depthWrite: false });
    const matHeadlight = makeMat('mat_taxi_headlight', 'emissive_core', {
        color: pal.light, roughness: 0.12, metalness: 0.05,
        emissive: pal.light, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: pal.light, dayEmissiveIntensity: 0.28, nightEmissive: pal.light, nightEmissiveIntensity: 1.55, nightUseAccent: false
    });
    const matAmber = makeMat('mat_taxi_amber', 'emissive_core', {
        color: signHex, roughness: 0.14, metalness: 0.05,
        emissive: signHex, emissiveIntensity: nightMode ? 1.45 : 0.35,
        dayEmissive: signHex, dayEmissiveIntensity: 0.35, nightEmissive: signHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });
    const matTailLight = makeMat('mat_taxi_taillight', 'emissive_core', {
        color: '#FF2A3C', roughness: 0.14, metalness: 0.05,
        emissive: '#FF2A3C', emissiveIntensity: nightMode ? 1.45 : 0.25,
        dayEmissive: '#FF2A3C', dayEmissiveIntensity: 0.25, nightEmissive: '#FF2A3C', nightEmissiveIntensity: 1.45, nightUseAccent: false
    });

    const matCheckerDecal = makeCanvasDecal('mat_taxi_checker_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const rows = 2;
        const cols = 12;
        const cw = w / cols;
        const ch = h * 0.42;
        const y0 = h * 0.52;
        for (let r = 0; r < rows; r++) {
            for (let c = 0; c < cols; c++) {
                ctx.fillStyle = (r + c) % 2 === 0 ? pal.stripeA : pal.stripeB;
                ctx.fillRect(c * cw, y0 + r * (ch * 0.5), cw + 1, ch * 0.5 + 1);
            }
        }
        ctx.fillStyle = pal.stripeA;
        ctx.fillRect(w * 0.22, h * 0.06, w * 0.56, h * 0.38);
        ctx.strokeStyle = pal.stripeB;
        ctx.lineWidth = 4;
        ctx.strokeRect(w * 0.23, h * 0.08, w * 0.54, h * 0.34);
        ctx.fillStyle = '#FFBE0B';
        ctx.font = 'bold 34px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('CITY CAB 42', w * 0.5, h * 0.25, w * 0.50);
    }, { width: 512, height: 128, roughness: 0.42, metalness: 0.05 });

    const matSignDecal = makeCanvasDecal('mat_taxi_sign_decal', (ctx, w, h) => {
        ctx.fillStyle = signHex;
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#1B1E24';
        ctx.lineWidth = 10;
        ctx.strokeRect(8, 8, w - 16, h - 16);
        ctx.fillStyle = '#181B20';
        ctx.font = 'bold 92px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('TAXI', w * 0.5, h * 0.53, w * 0.84);
    }, {
        width: 512, height: 160, roughness: 0.18, metalness: 0.04, transparent: false,
        emissive: signHex, emissiveIntensity: nightMode ? 1.25 : 0.32,
        dayEmissive: signHex, dayEmissiveIntensity: 0.32, nightEmissive: signHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
    });

    const matPlateDecal = makeCanvasDecal('mat_taxi_plate_decal', (ctx, w, h) => {
        ctx.fillStyle = '#F5F7FA';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#2F6FD6';
        ctx.fillRect(0, 0, w, h * 0.26);
        ctx.strokeStyle = '#23272F';
        ctx.lineWidth = 8;
        ctx.strokeRect(6, 6, w - 12, h - 12);
        ctx.fillStyle = '#1A1E26';
        ctx.font = 'bold 74px monospace';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('TX-4092', w * 0.5, h * 0.65, w * 0.86);
    }, { width: 256, height: 128, roughness: 0.38, metalness: 0.12, transparent: false });

    const matMeterDecal = makeCanvasDecal('mat_taxi_meter_decal', (ctx, w, h) => {
        ctx.fillStyle = '#10161D';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#00E5FF';
        ctx.font = 'bold 58px monospace';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('$12.40', w * 0.5, h * 0.52, w * 0.86);
    }, {
        width: 256, height: 128, roughness: 0.16, metalness: 0.05, transparent: false,
        emissive: '#00E5FF', emissiveIntensity: nightMode ? 1.1 : 0.45,
        dayEmissive: '#00E5FF', dayEmissiveIntensity: 0.45, nightEmissive: '#00E5FF', nightEmissiveIntensity: 1.1, nightUseAccent: false
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.nyc_yellow;
        const sx = rHex(applied.accentColor, p.sign);
        if (matByName.mat_taxi_body) matByName.mat_taxi_body.color.set(p.body);
        if (matByName.mat_taxi_trim) matByName.mat_taxi_trim.color.set(p.trim);
        if (matByName.mat_taxi_rim) matByName.mat_taxi_rim.color.set(p.rim);
        if (matByName.mat_taxi_caliper) matByName.mat_taxi_caliper.color.set(p.caliper);
        if (matByName.mat_taxi_leather) matByName.mat_taxi_leather.color.set(p.leather);
        if (matByName.mat_taxi_amber) {
            matByName.mat_taxi_amber.color.set(sx);
            setDayEmissive(matByName.mat_taxi_amber, sx, 0.35);
            setNightEmissive(matByName.mat_taxi_amber, sx, 1.45);
        }
        if (matByName.mat_taxi_sign_decal) {
            setDayEmissive(matByName.mat_taxi_sign_decal, sx, 0.32);
            setNightEmissive(matByName.mat_taxi_sign_decal, sx, 1.25);
        }
    });

    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, 0, 0], {
        role: 'vehicle_chassis', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-6, 6], z: [-6, 6] }
    }));

    const chassisGeo = makeWheelWellChassis({
        length: L.length, width: L.width, groundClearance: L.groundClearance, beltlineY: L.beltlineY,
        hoodSlopeDrop: 0.09 * S, trunkSlopeDrop: 0.05 * S,
        doorCutout: { zRear: L.doorRearZ, zFront: L.doorFrontZ, botY: L.groundClearance + 0.14 * S },
        axles: [
            { z: L.frontAxleZ, wheelRadius: L.rWheel, clearance: 0.052 * S, tireWidth: L.tireW },
            { z: L.rearAxleZ, wheelRadius: L.rWheel, clearance: 0.052 * S, tireWidth: L.tireW }
        ]
    });
    const chassisMesh = markNamedPart(makeMesh('taxi_lower_chassis', chassisGeo, matBody));
    chassisPivot.add(chassisMesh);
    chassisGeo.dispose();

    const frontBumper = makeMesh('front_bumper', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.99, 0.13 * S, 0.22 * S, 0.022 * S, 2, 2.5)), matTrim);
    frontBumper.position.set(0, L.groundClearance + 0.075 * S, L.length * 0.5 - 0.02 * S);
    const frontChromeStrip = makeMesh('front_bumper_chrome', makeRoundedBox(L.width * 0.94, 0.036 * S, 0.04 * S, 0.008 * S, 1, 2.5), matChrome);
    frontChromeStrip.position.set(0, L.groundClearance + 0.085 * S, L.length * 0.5 + 0.082 * S);
    const grille = makeMesh('front_grille', makeRecessedPanel(L.width * 0.54, 0.24 * S, 0.08 * S, 0.022 * S, 0.045 * S, 0.008 * S), matTrim);
    grille.position.set(0, L.groundClearance + 0.30 * S, L.length * 0.5 - 0.01 * S);
    chassisPivot.add(frontBumper, frontChromeStrip, grille);

    for (let i = -1; i <= 1; i++) {
        const slat = makeMesh(`grille_slat_${i + 2}`, makeRoundedBox(L.width * 0.48, 0.018 * S, 0.024 * S, 0.005 * S, 1, 2.4), matChrome);
        slat.position.set(0, L.groundClearance + (0.30 + i * 0.055) * S, L.length * 0.5 + 0.004 * S);
        chassisPivot.add(slat);
    }

    const frontPlateHost = makeMesh('front_plate_backing', makeRoundedBox(0.34 * S, 0.14 * S, 0.022 * S, 0.006 * S, 1, 2.4), matTrim);
    frontPlateHost.position.set(0, L.groundClearance + 0.10 * S, L.length * 0.5 + 0.095 * S);
    chassisPivot.add(frontPlateHost);
    mountSurfaceDecal('front_plate_decal', frontPlateHost, matPlateDecal, [0.31 * S, 0.12 * S], { face: '+z', surfaceOffset: 0.0045 * S, parent: chassisPivot });

    const rearBumper = makeMesh('rear_bumper', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.98, 0.14 * S, 0.20 * S, 0.022 * S, 2, 2.5)), matTrim);
    rearBumper.position.set(0, L.groundClearance + 0.08 * S, -L.length * 0.5 + 0.015 * S);
    const rearChromeStrip = makeMesh('rear_bumper_chrome', makeRoundedBox(L.width * 0.92, 0.036 * S, 0.04 * S, 0.008 * S, 1, 2.5), matChrome);
    rearChromeStrip.position.set(0, L.groundClearance + 0.09 * S, -L.length * 0.5 - 0.075 * S);
    const trunkHandle = makeMesh('trunk_handle_bar', makeRoundedBox(0.46 * S, 0.036 * S, 0.04 * S, 0.008 * S, 1, 2.5), matChrome);
    trunkHandle.position.set(0, L.beltlineY - 0.14 * S, -L.length * 0.5 - 0.014 * S);
    const rearPlateHost = makeMesh('rear_plate_backing', makeRoundedBox(0.34 * S, 0.15 * S, 0.022 * S, 0.006 * S, 1, 2.4), matTrim);
    rearPlateHost.position.set(0, L.beltlineY - 0.29 * S, -L.length * 0.5 - 0.008 * S);
    chassisPivot.add(rearBumper, rearChromeStrip, trunkHandle, rearPlateHost);
    mountSurfaceDecal('rear_plate_decal', rearPlateHost, matPlateDecal, [0.31 * S, 0.125 * S], { face: '-z', surfaceOffset: 0.0045 * S, parent: chassisPivot });

    const exhaustGeo = makeLatheProfile([[0.034 * S, 0], [0.042 * S, 0.02 * S], [0.042 * S, 0.16 * S], [0.030 * S, 0.16 * S]], 10);
    exhaustGeo.rotateX(Math.PI * 0.5);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const pipe = makeMesh(`exhaust_tip_${tag}`, exhaustGeo, matChrome);
        pipe.position.set(sgn * 0.50 * S, L.groundClearance + 0.065 * S, -L.length * 0.5 - 0.06 * S);
        const overrider = makeMesh(`bumper_guard_${tag}`, makeRoundedBox(0.065 * S, 0.19 * S, 0.08 * S, 0.014 * S, 1, 2.4), matChrome);
        overrider.position.set(sgn * 0.42 * S, L.groundClearance + 0.11 * S, L.length * 0.5 + 0.085 * S);
        const rocker = makeMesh(`side_rocker_${tag}`, makeRoundedBox(0.04 * S, 0.085 * S, (L.frontAxleZ - L.rearAxleZ) - L.rWheel * 2.15, 0.012 * S, 1, 2.4), matTrim);
        rocker.position.set(sgn * (L.width * 0.5 + 0.008 * S), L.groundClearance + 0.055 * S, 0);
        const rearHandle = makeMesh(`rear_door_handle_${tag}`, makeRoundedBox(0.036 * S, 0.032 * S, 0.14 * S, 0.008 * S, 1, 2.4), matChrome);
        rearHandle.position.set(sgn * (L.width * 0.5 + 0.012 * S), L.beltlineY - 0.10 * S, L.doorRearZ - 0.34 * S);
        chassisPivot.add(pipe, overrider, rocker, rearHandle);
    }
    exhaustGeo.dispose();

    const fuelCap = makeMesh('fuel_filler_cap', makeRoundedBox(0.022 * S, 0.13 * S, 0.15 * S, 0.010 * S, 1, 2.4), matChrome);
    fuelCap.position.set(L.width * 0.5 + 0.006 * S, L.beltlineY - 0.16 * S, L.rearAxleZ - 0.04 * S);
    const antBase = makeMesh('dispatch_antenna_base', makeRoundedBox(0.05 * S, 0.045 * S, 0.05 * S, 0.010 * S, 1, 2.4), matTrim);
    antBase.position.set(-L.width * 0.44, L.beltlineY - 0.04 * S, L.frontAxleZ + 0.14 * S);
    const antMast = makeStrutBetween('dispatch_antenna_mast', [-L.width * 0.44, L.beltlineY - 0.03 * S, L.frontAxleZ + 0.14 * S], [-L.width * 0.46, L.roofY - 0.04 * S, L.frontAxleZ - 0.06 * S], [0.009 * S, 0.004 * S], matChrome, { parent: chassisPivot });
    chassisPivot.add(fuelCap, antBase, antMast);

    const gh = buildVehicleGreenhouse('taxi_greenhouse', chassisPivot, {
        scale: S, beltlineY: L.beltlineY, roofY: L.roofY, cabinHalfW: L.width * 0.45, roofHalfW: L.width * 0.37,
        frontBotZ: L.doorFrontZ, frontTopZ: 0.24 * S, rearBotZ: -1.18 * S, rearTopZ: -0.82 * S,
        openableFrontDoors: true, doorFrontZ: L.doorFrontZ, doorRearZ: L.doorRearZ
    }, { body: matBody, trim: matTrim, glass: matGlass });

    for (const side of ['l', 'r']) {
        const door = buildArticulatedVehicleDoor(side, chassisPivot, {
            scale: S, greenhouse: gh, doorFrontZ: L.doorFrontZ, doorRearZ: L.doorRearZ,
            doorBotY: L.groundClearance + 0.14 * S, beltlineY: L.beltlineY, bodyHalfW: L.width * 0.5, openAmount
        }, { body: matBody, trim: matTrim, interior: matInterior, glass: matGlass });
        buildVehicleSideMirror(side, door, { body: matBody, trim: matTrim, glass: matGlass }, { scale: S });
        mountSurfaceDecal(`door_livery_${side}`, door.outerPanel, matCheckerDecal, [0.76 * S, 0.22 * S], {
            face: side === 'l' ? '+x' : '-x', surfaceOffset: 0.005 * S, offsetUV: [0, 0.02 * S],
            conformToSurface: 'auto', parent: door.doorHost
        });
    }

    const interior = buildVehicleInterior(chassisPivot, {
        scale: S, width: L.width, groundClearance: L.groundClearance, beltlineY: L.beltlineY,
        doorFrontZ: L.doorFrontZ, hudColor: signHex
    }, { trim: matTrim, interior: matInterior });

    const rearBenchSeat = makeMesh('rear_bench_cushion', makeRoundedBox(L.width * 0.72, 0.14 * S, 0.46 * S, 0.03 * S, 2, 2.4), matInterior);
    rearBenchSeat.position.set(0, L.groundClearance + 0.26 * S, -0.68 * S);
    const rearBenchBack = makeMesh('rear_bench_backrest', makeRoundedBox(L.width * 0.72, 0.46 * S, 0.14 * S, 0.03 * S, 2, 2.4), matInterior);
    rearBenchBack.position.set(0, L.groundClearance + 0.52 * S, -0.88 * S);
    rearBenchBack.rotation.x = -0.18;
    const fareMeter = makeMesh('dash_fare_meter', makeRoundedBox(0.20 * S, 0.10 * S, 0.12 * S, 0.014 * S, 1, 2.4), matTrim);
    fareMeter.position.set(-0.04 * S, L.beltlineY - 0.02 * S, L.doorFrontZ - 0.12 * S);
    fareMeter.rotation.y = 0.22;
    chassisPivot.add(rearBenchSeat, rearBenchBack, fareMeter);
    mountSurfaceDecal('fare_meter_screen', fareMeter, matMeterDecal, [0.16 * S, 0.075 * S], { face: '-z', surfaceOffset: 0.004 * S, parent: fareMeter });

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const hlY = L.beltlineY - 0.19 * S;
        const hlBezel = makeMesh(`headlight_bezel_${tag}`, makeRecessedPanel(0.32 * S, 0.16 * S, 0.08 * S, 0.022 * S, 0.038 * S, 0.008 * S), matChrome);
        hlBezel.position.set(sgn * 0.62 * S, hlY, L.length * 0.5 - 0.012 * S);
        const hlLens = makeMesh(`headlight_lens_${tag}`, makeRoundedBox(0.25 * S, 0.095 * S, 0.026 * S, 0.010 * S, 1, 2.6), matHeadlight, false);
        hlLens.position.set(sgn * 0.62 * S, hlY, L.length * 0.5 + 0.016 * S);
        const fogLamp = makeMesh(`foglight_lens_${tag}`, makeRoundedBox(0.14 * S, 0.065 * S, 0.026 * S, 0.010 * S, 1, 2.6), matAmber, false);
        fogLamp.position.set(sgn * 0.68 * S, L.groundClearance + 0.10 * S, L.length * 0.5 + 0.082 * S);
        const tlBezel = makeMesh(`taillight_bezel_${tag}`, makeRecessedPanel(0.34 * S, 0.14 * S, 0.07 * S, 0.020 * S, 0.032 * S, 0.006 * S), matTrim);
        tlBezel.rotation.y = Math.PI;
        tlBezel.position.set(sgn * 0.62 * S, L.beltlineY - 0.16 * S, -L.length * 0.5 + 0.012 * S);
        const tlLens = makeMesh(`taillight_lens_${tag}`, makeRoundedBox(0.27 * S, 0.08 * S, 0.024 * S, 0.008 * S, 1, 2.6), matTailLight, false);
        tlLens.position.set(sgn * 0.62 * S, L.beltlineY - 0.16 * S, -L.length * 0.5 - 0.016 * S);
        chassisPivot.add(hlBezel, hlLens, fogLamp, tlBezel, tlLens);
    }

    const sharkFin = makeMesh('roof_shark_fin', makeRoundedBox(0.035 * S, 0.085 * S, 0.18 * S, 0.012 * S, 1, 2.4, 0.55), matTrim);
    sharkFin.position.set(0, L.roofY + 0.045 * S, gh.rearTopZ + 0.14 * S);
    chassisPivot.add(sharkFin);

    if (L.hasRoofSign) {
        const signBase = makeMesh('taxi_sign_base', makeRoundedBox(0.66 * S, 0.045 * S, 0.24 * S, 0.014 * S, 2, 2.4), matTrim);
        signBase.position.set(0, L.roofY + 0.028 * S, -0.16 * S);
        const signBody = markNamedPart(makeMesh('taxi_roof_sign', bakeConvexEdgeHighlight(makeRoundedBox(0.60 * S, 0.16 * S, 0.19 * S, 0.026 * S, 2, 2.5, 0.86)), matAmber, false));
        signBody.position.set(0, L.roofY + 0.115 * S, -0.16 * S);
        chassisPivot.add(signBase, signBody);
        mountSurfaceDecal('taxi_sign_front', signBody, matSignDecal, [0.46 * S, 0.125 * S], { face: '+z', surfaceOffset: 0.0045 * S, parent: chassisPivot });
        mountSurfaceDecal('taxi_sign_rear', signBody, matSignDecal, [0.46 * S, 0.125 * S], { face: '-z', surfaceOffset: 0.0045 * S, parent: chassisPivot });
        for (const sgn of [-1, 1]) {
            const cap = makeMesh(`taxi_sign_cap_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.032 * S, 0.12 * S, 0.14 * S, 0.010 * S, 1, 2.4), matTrim);
            cap.position.set(sgn * 0.305 * S, L.roofY + 0.115 * S, -0.16 * S);
            chassisPivot.add(cap);
        }
    }

    if (L.hasTrunkRack) {
        const rackY = L.beltlineY + 0.04 * S;
        const rackZ = -L.length * 0.5 + 0.38 * S;
        for (const sgn of [-1, 1]) {
            const sideRail = makeMesh(`trunk_rack_rail_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.026 * S, 0.026 * S, 0.52 * S, 0.008 * S, 1, 2.4), matChrome);
            sideRail.position.set(sgn * 0.52 * S, rackY, rackZ);
            chassisPivot.add(sideRail);
            for (const dz of [-0.20 * S, 0.20 * S]) {
                const post = makeStrutBetween(`trunk_rack_post_${sgn > 0 ? 'l' : 'r'}_${dz > 0 ? 'f' : 'r'}`, [sgn * 0.52 * S, rackY, rackZ + dz], [sgn * 0.52 * S, L.beltlineY - 0.07 * S, rackZ + dz], 0.014 * S, matChrome, { parent: chassisPivot });
                chassisPivot.add(post);
            }
        }
        for (let i = -1; i <= 1; i++) {
            const bar = makeMesh(`trunk_rack_bar_${i + 2}`, makeRoundedBox(1.04 * S, 0.020 * S, 0.026 * S, 0.006 * S, 1, 2.4), matChrome);
            bar.position.set(0, rackY + 0.006 * S, rackZ + i * 0.18 * S);
            chassisPivot.add(bar);
        }
        const suitcaseGroup = new THREE.Group();
        suitcaseGroup.name = 'trunk_suitcase_group';
        suitcaseGroup.position.set(0.10 * S, rackY + 0.145 * S, rackZ);
        suitcaseGroup.rotation.y = 0.055;
        const caseBody = makeMesh('taxi_suitcase_body', bakeConvexEdgeHighlight(makeRoundedBox(0.62 * S, 0.24 * S, 0.40 * S, 0.028 * S, 2, 2.4)), matLeather);
        const caseHandle = makeMesh('taxi_suitcase_handle', makeRoundedBox(0.16 * S, 0.032 * S, 0.055 * S, 0.010 * S, 1, 2.4), matBrass);
        caseHandle.position.set(0, 0.02 * S, -0.215 * S);
        suitcaseGroup.add(caseBody, caseHandle);
        for (const sgn of [-1, 1]) {
            const strap = makeMesh(`suitcase_strap_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.048 * S, 0.256 * S, 0.416 * S, 0.008 * S, 1, 2.4), matTrim);
            strap.position.set(sgn * 0.18 * S, 0, 0);
            const clasp = makeMesh(`suitcase_clasp_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.062 * S, 0.048 * S, 0.032 * S, 0.006 * S, 1, 2.4), matBrass);
            clasp.position.set(sgn * 0.18 * S, 0.04 * S, -0.21 * S);
            suitcaseGroup.add(strap, clasp);
        }
        chassisPivot.add(suitcaseGroup);
    }

    const flareGeo = new THREE.TorusGeometry(L.rWheel + 0.055 * S, 0.038 * S, 6, 14, Math.PI);
    flareGeo.rotateY(Math.PI * 0.5);
    for (const [axleTag, zPos, canSteer] of [['f', L.frontAxleZ, true], ['r', L.rearAxleZ, false]]) {
        makeStrutBetween(`axle_shaft_${axleTag}`, [-L.trackHalfW, L.rWheel, zPos], [L.trackHalfW, L.rWheel, zPos], 0.044 * S, matTrim, { parent: chassisPivot });
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const flare = makeMesh(`fender_flare_${axleTag}${side}`, flareGeo, matTrim);
            flare.position.set(sgn * (L.width * 0.5 + 0.012 * S), L.rWheel, zPos);
            chassisPivot.add(flare);

            const host = canSteer
                ? mountPivotAtLocal(`steer_${axleTag}${side}_pivot`, chassisPivot, [sgn * L.trackHalfW, L.rWheel, zPos], { role: 'wheel_steer', axes: ['y'], limitsDeg: { y: [-32, 32] } })
                : chassisPivot;
            const wPivot = mountPivotAtLocal(`wheel_${axleTag}${side}_pivot`, host, canSteer ? [0, 0, 0] : [sgn * L.trackHalfW, L.rWheel, zPos], { role: 'wheel_roll', axes: ['x'], limitsDeg: { x: [-360, 360] } });
            buildVehicleWheel(`wheel_${axleTag}${side}`, wPivot, { scale: S, wheelR: L.rWheel, tireW: L.tireW, side }, { tire: matTire, rim: matRim, rotor: matRotor, caliper: matCaliper });
        }
    }
    flareGeo.dispose();

    addSocket('driver_seat', chassisPivot, interior?.driverSeatPos || [0.36 * S, L.groundClearance + 0.35 * S, 0.02 * S], [0, 0, 0], { accepts: ['character_driver'] });
    addSocket('passenger_seat_1', chassisPivot, [0.36 * S, L.groundClearance + 0.34 * S, -0.66 * S], [0, 0, 0], { accepts: ['character_rider'] });
    addSocket('passenger_seat_2', chassisPivot, [-0.36 * S, L.groundClearance + 0.34 * S, -0.66 * S], [0, 0, 0], { accepts: ['character_rider'] });
    addAutoCollider(chassisPivot, { name: 'col_taxi_body', type: 'box', parentNode: chassisPivot, layer: 'vehicle' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom',
        rigMetrics: { wheelRadius: Number(L.rWheel.toFixed(4)), wheelbase: Number((L.frontAxleZ - L.rearAxleZ).toFixed(4)) }
    });
}