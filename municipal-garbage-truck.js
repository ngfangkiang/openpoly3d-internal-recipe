// Asset: municipal_garbage_truck | Pack: vehicle_pack | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16A_wheeled_aircraft | Rig: wheeled_vehicle | Cab-Over Rear-Loader

export const meta = {
    id: 'municipal_garbage_truck',
    name: 'Municipal Garbage Truck',
    pack: 'vehicle_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.1, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['driveable_vehicle', 'openable_doors', 'articulated_compactor'],
    sceneTags: ['vehicle', 'truck', 'garbage_truck', 'municipal', 'sanitation', 'stylized_hero'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'eco_green', options: ['eco_green', 'municipal_white', 'hazard_amber'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        chassisLength: { type: 'number', group: 'proportion', default: 5.4, min: 4.9, max: 5.9, step: 0.25 },
        axleCount: { type: 'select', group: 'structure', default: '3_axle', options: ['2_axle', '3_axle'] },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Eco Tandem Loader', values: { colorway: 'eco_green', accentColor: '', chassisLength: 5.4, axleCount: '3_axle', openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact 2-Axle', values: { colorway: 'municipal_white', accentColor: '', chassisLength: 4.9, axleCount: '2_axle', openAmount: 0.0, nightMode: false, scale: 0.9 } },
        grand_max: { label: 'Grand Compactor Open', values: { colorway: 'eco_green', accentColor: '', chassisLength: 5.9, axleCount: '3_axle', openAmount: 0.8, nightMode: false, scale: 1.1 } },
        night_or_state: { label: 'Night Shift Amber', values: { colorway: 'hazard_amber', accentColor: '#FF9E2C', chassisLength: 5.4, axleCount: '3_axle', openAmount: 0.2, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'City Express Open', values: { colorway: 'municipal_white', accentColor: '#00E5FF', chassisLength: 5.15, axleCount: '2_axle', openAmount: 0.6, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['city_recycling_bin', 'street_sweeper_truck', 'sanitation_worker', 'municipal_dumpster'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeGroup, mountPivotAtLocal, makeOffsetGroup,
        makeWheelWellChassis, buildVehicleGreenhouse, buildArticulatedVehicleDoor,
        buildVehicleSideMirror, buildVehicleWheel, buildVehicleInterior, buildTelescopingPiston,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile, makeTaperedTube, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['eco_green', 'municipal_white', 'hazard_amber'], 'eco_green');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const chassisLength = clamp(options.chassisLength, 4.9, 5.9, 5.4);
    const axleCount = pick(options.axleCount, ['2_axle', '3_axle'], '3_axle');
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);
    const isTandem = axleCount === '3_axle';

    setAppliedOptions({ colorway, accentColor, chassisLength, axleCount, openAmount, nightMode, scale: S });

    inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: '16A_wheeled_aircraft', rigClass: 'wheeled_vehicle',
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        eco_green: { body: '#3B8C5A', hopper: '#EEF5FB', stripe: '#D4A24C', trim: '#2E333B', rim: '#B8C4D0', caliper: '#D4A24C', light: '#FFF3D1', beacon: '#FF9E2C' },
        municipal_white: { body: '#EEF5FB', hopper: '#2F6FD6', stripe: '#56A846', trim: '#2A3038', rim: '#C2CDD8', caliper: '#2F6FD6', light: '#E6F7FF', beacon: '#FF9E2C' },
        hazard_amber: { body: '#E09F3E', hopper: '#3A414A', stripe: '#EEF5FB', trim: '#242830', rim: '#9AA4B0', caliper: '#C93B4B', light: '#FFF3D1', beacon: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.eco_green;
    const lightHex = resolveHex(accentColor, pal.light);
    const beaconHex = resolveHex(accentColor, pal.beacon);

    const len = chassisLength * S;
    const rWheel = 0.44 * S;
    const frontAxleZ = len * 0.5 - 0.96 * S;
    const rearAxle1Z = isTandem ? (-len * 0.5 + 1.92 * S) : (-len * 0.5 + 1.40 * S);
    const rearAxle2Z = -len * 0.5 + 0.90 * S;
    const rearAxleCenterZ = isTandem ? (rearAxle1Z + rearAxle2Z) * 0.5 : rearAxle1Z;
    const cabFrontZ = len * 0.5 - 0.04 * S;
    const cabRearZ = len * 0.5 - 1.66 * S;
    const compFrontZ = cabRearZ - 0.14 * S;
    const compRearZ = -len * 0.5 + 0.88 * S;

    const L = strictLayout({
        S, isTandem, length: len, width: 2.16 * S, groundClearance: 0.28 * S,
        chassisDeckY: 1.02 * S, doorBotY: rWheel * 2 + 0.08 * S,
        beltlineY: 1.58 * S, roofY: 2.38 * S, compTopY: 2.52 * S,
        rWheel, tireW: 0.30 * S, trackHalfW: 0.89 * S,
        frontAxleZ, rearAxle1Z, rearAxle2Z, rearAxleCenterZ,
        cabFrontZ, cabRearZ, doorFrontZ: cabFrontZ - 0.12 * S, doorRearZ: cabRearZ + 0.12 * S,
        cabHalfW: 2.16 * 0.48 * S, cabRoofHalfW: 2.16 * 0.43 * S,
        compFrontZ, compRearZ, compLen: compFrontZ - compRearZ, compW: 2.10 * S,
        tailgateLen: 0.86 * S
    });

    const matBody = makeMat('mat_truck_body', 'primary_surface', { color: pal.body, roughness: 0.28, metalness: 0.14, hdrClearcoat: 0.65 });
    const matHopper = makeMat('mat_truck_hopper', 'primary_surface', { color: pal.hopper, roughness: 0.34, metalness: 0.12, hdrClearcoat: 0.48 });
    const matStripe = makeMat('mat_truck_stripe', 'cloth_accent', { color: pal.stripe, roughness: 0.42, metalness: 0.08 });
    const matTrim = makeMat('mat_truck_trim', 'secondary_trim', { color: pal.trim, roughness: 0.78, metalness: 0.08, microKind: 'panel_lines' });
    const matTire = makeMat('mat_truck_tire', 'secondary_trim', { color: '#1F232A', roughness: 0.88, metalness: 0.02, microKind: 'rubber', aoAxis: 'radial_x' });
    const matRim = makeMat('mat_truck_rim', 'metal_hardware', { color: pal.rim, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88, aoAxis: 'radial_x' });
    const matRotor = makeMat('mat_truck_rotor', 'metal_hardware', { color: '#6E7682', roughness: 0.36, metalness: 0.54, hdrMetalness: 0.84, aoAxis: 'radial_x' });
    const matCaliper = makeMat('mat_truck_caliper', 'primary_surface', { color: pal.caliper, roughness: 0.30, metalness: 0.20, aoAxis: 'radial_x' });
    const matChrome = makeMat('mat_truck_chrome', 'metal_hardware', { color: '#D6DFE8', roughness: 0.18, metalness: 0.58, hdrMetalness: 0.94 });
    const matHydraulic = makeMat('mat_truck_hydraulic', 'metal_hardware', { color: '#3A414A', roughness: 0.38, metalness: 0.52, hdrMetalness: 0.82 });
    const matWood = makeMat('mat_truck_wood', 'wood_natural', { color: '#9C6B3F', roughness: 0.74, metalness: 0.02 });
    const matGlass = makeMat('mat_truck_glass', 'glass_clear', { color: '#8FD3F4', roughness: 0.08, metalness: 0.15, transparent: true, opacity: 0.54, side: THREE.FrontSide, depthWrite: false });
    const matHeadlight = makeMat('mat_truck_headlight', 'emissive_core', {
        color: lightHex, roughness: 0.12, metalness: 0.05,
        emissive: lightHex, emissiveIntensity: nightMode ? 1.55 : 0.30,
        dayEmissive: lightHex, dayEmissiveIntensity: 0.30, nightEmissive: lightHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matBeacon = makeMat('mat_truck_beacon', 'emissive_core', {
        color: beaconHex, roughness: 0.14, metalness: 0.06,
        emissive: beaconHex, emissiveIntensity: nightMode ? 1.65 : 0.45,
        dayEmissive: beaconHex, dayEmissiveIntensity: 0.45, nightEmissive: beaconHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });
    const matTailLight = makeMat('mat_truck_taillight', 'emissive_core', {
        color: '#FF2A3C', roughness: 0.14, metalness: 0.05,
        emissive: '#FF2A3C', emissiveIntensity: nightMode ? 1.45 : 0.25,
        dayEmissive: '#FF2A3C', dayEmissiveIntensity: 0.25, nightEmissive: '#FF2A3C', nightEmissiveIntensity: 1.45, nightUseAccent: false
    });

    const matSideLivery = makeCanvasDecal('decal_sanitation_side', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#1E252D';
        ctx.fillRect(10, 12, w - 20, h - 24);
        ctx.fillStyle = pal.stripe;
        ctx.fillRect(10, h - 42, w - 20, 26);
        for (let i = 0; i < 8; i++) {
            ctx.fillStyle = '#1E252D';
            ctx.beginPath();
            ctx.moveTo(22 + i * 62, h - 42);
            ctx.lineTo(44 + i * 62, h - 42);
            ctx.lineTo(30 + i * 62, h - 16);
            ctx.lineTo(8 + i * 62, h - 16);
            ctx.closePath();
            ctx.fill();
        }
        ctx.strokeStyle = '#56A846';
        ctx.lineWidth = 10;
        ctx.beginPath();
        ctx.arc(82, 102, 42, 0.2, Math.PI * 1.82);
        ctx.stroke();
        ctx.fillStyle = '#56A846';
        ctx.beginPath();
        ctx.moveTo(116, 76);
        ctx.lineTo(132, 98);
        ctx.lineTo(104, 96);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = '#EEF5FB';
        ctx.font = 'bold 44px sans-serif';
        ctx.fillText('ECO-CLEAN', 148, 94, 330);
        ctx.fillStyle = '#D4A24C';
        ctx.font = 'bold 26px sans-serif';
        ctx.fillText('MUNICIPAL UNIT 04', 150, 134, 330);
    }, { width: 512, height: 256, roughness: 0.42 });

    const matRoofBadge = makeCanvasDecal('decal_roof_unit', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#1F242C';
        ctx.fillRect(18, 24, w - 36, h - 48);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 8;
        ctx.strokeRect(26, 32, w - 52, h - 64);
        ctx.fillStyle = '#EEF5FB';
        ctx.font = 'bold 88px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('UNIT 04', w * 0.5, h * 0.52, w - 90);
    }, { width: 512, height: 256, roughness: 0.45 });

    const matPlate = makeCanvasDecal('decal_license_plate', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#1B2028';
        ctx.fillRect(6, 6, w - 12, h - 12);
        ctx.strokeStyle = '#EEF5FB';
        ctx.lineWidth = 6;
        ctx.strokeRect(14, 14, w - 28, h - 28);
        ctx.fillStyle = '#EEF5FB';
        ctx.font = 'bold 64px monospace';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('MY 0482', w * 0.5, h * 0.54, w - 48);
    }, { width: 256, height: 128, roughness: 0.40 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.eco_green;
        const lx = rHex(applied.accentColor, p.light);
        const bx = rHex(applied.accentColor, p.beacon);
        if (matByName.mat_truck_body) matByName.mat_truck_body.color.set(p.body);
        if (matByName.mat_truck_hopper) matByName.mat_truck_hopper.color.set(p.hopper);
        if (matByName.mat_truck_stripe) matByName.mat_truck_stripe.color.set(p.stripe);
        if (matByName.mat_truck_trim) matByName.mat_truck_trim.color.set(p.trim);
        if (matByName.mat_truck_rim) matByName.mat_truck_rim.color.set(p.rim);
        if (matByName.mat_truck_caliper) matByName.mat_truck_caliper.color.set(p.caliper);
        if (matByName.mat_truck_headlight) {
            matByName.mat_truck_headlight.color.set(lx);
            setDayEmissive(matByName.mat_truck_headlight, lx, 0.30);
            setNightEmissive(matByName.mat_truck_headlight, lx, 1.55);
        }
        if (matByName.mat_truck_beacon) {
            matByName.mat_truck_beacon.color.set(bx);
            setDayEmissive(matByName.mat_truck_beacon, bx, 0.45);
            setNightEmissive(matByName.mat_truck_beacon, bx, 1.65);
        }
    });

    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, 0, 0], {
        role: 'vehicle_chassis', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-5, 5], z: [-5, 5] }
    }));

    const axlesSpec = [{ z: L.frontAxleZ, wheelRadius: L.rWheel, clearance: 0.056 * S, tireWidth: L.tireW }];
    axlesSpec.push({ z: L.rearAxle1Z, wheelRadius: L.rWheel, clearance: 0.056 * S, tireWidth: L.tireW });
    if (L.isTandem) axlesSpec.push({ z: L.rearAxle2Z, wheelRadius: L.rWheel, clearance: 0.056 * S, tireWidth: L.tireW });

    const chassisGeo = makeWheelWellChassis({
        length: L.length - 0.56 * S, width: L.width * 0.94, groundClearance: L.groundClearance,
        beltlineY: L.chassisDeckY, hoodSlopeDrop: 0.0, trunkSlopeDrop: 0.0,
        hoodLength: 0.35 * S, trunkLength: 0.35 * S,
        axles: axlesSpec.map((a) => ({ ...a, z: a.z - 0.28 * S }))
    });
    const chassisMesh = markNamedPart(makeMesh('truck_lower_chassis', chassisGeo, matTrim));
    chassisMesh.position.set(0, 0, 0.28 * S);
    chassisPivot.add(chassisMesh);
    chassisGeo.dispose();

    const cabNoseH = L.beltlineY - (L.groundClearance + 0.14 * S);
    const cabNose = markNamedPart(makeMesh('cab_front_nose', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.98, cabNoseH, 0.22 * S, 0.036 * S, 2, 2.4)), matBody));
    cabNose.position.set(0, L.groundClearance + 0.14 * S + cabNoseH * 0.5, L.cabFrontZ - 0.08 * S);

    const cabBackH = L.beltlineY - (L.chassisDeckY - 0.04 * S);
    const cabBack = makeMesh('cab_rear_bulkhead', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.96, cabBackH, 0.20 * S, 0.024 * S, 2, 2.4)), matBody);
    cabBack.position.set(0, L.chassisDeckY - 0.04 * S + cabBackH * 0.5, L.cabRearZ + 0.08 * S);

    const cabFloor = makeMesh('cab_floor_pan', makeRoundedBox(L.width * 0.94, 0.09 * S, L.cabFrontZ - L.cabRearZ - 0.16 * S, 0.014 * S, 1, 2.6), matTrim);
    cabFloor.position.set(0, L.doorBotY - 0.035 * S, (L.cabFrontZ + L.cabRearZ) * 0.5);

    const frontBumper = markNamedPart(makeMesh('front_bumper', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 1.03, 0.24 * S, 0.22 * S, 0.032 * S, 2, 2.4)), matTrim));
    frontBumper.position.set(0, L.groundClearance + 0.16 * S, L.cabFrontZ + 0.04 * S);

    const frontGrille = makeMesh('front_grille', makeRecessedPanel(L.width * 0.62, 0.42 * S, 0.09 * S, 0.032 * S, 0.048 * S, 0.010 * S), matTrim);
    frontGrille.position.set(0, L.groundClearance + 0.68 * S, L.cabFrontZ + 0.01 * S);

    for (let i = 0; i < 3; i++) {
        const slat = makeMesh(`grille_slat_${i}`, makeRoundedBox(L.width * 0.52, 0.034 * S, 0.028 * S, 0.008 * S, 1, 2.6), matChrome);
        slat.position.set(0, L.groundClearance + (0.56 + i * 0.11) * S, L.cabFrontZ + 0.036 * S);
        chassisPivot.add(slat);
    }

    const frontVisor = makeMesh('cab_sun_visor', bakeConvexEdgeHighlight(makeRoundedBox(L.cabRoofHalfW * 2.02, 0.065 * S, 0.24 * S, 0.018 * S, 2, 2.4)), matTrim);
    frontVisor.position.set(0, L.roofY - 0.02 * S, L.doorFrontZ - 0.10 * S);
    frontVisor.rotation.x = 0.22;

    chassisPivot.add(cabNose, cabBack, cabFloor, frontBumper, frontGrille, frontVisor);

    mountSurfaceDecal('front_license_plate', frontBumper, matPlate, [0.36 * S, 0.16 * S], { face: '+z', surfaceOffset: 0.006 * S, parent: chassisPivot });

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const hlY = L.groundClearance + 0.46 * S;
        const hlBezel = makeMesh(`headlight_bezel_${tag}`, makeRecessedPanel(0.32 * S, 0.17 * S, 0.08 * S, 0.024 * S, 0.038 * S, 0.008 * S), matTrim);
        hlBezel.position.set(sgn * 0.78 * S, hlY, L.cabFrontZ + 0.012 * S);
        const hlLens = makeMesh(`headlight_lens_${tag}`, makeRoundedBox(0.24 * S, 0.10 * S, 0.026 * S, 0.010 * S, 1, 2.6), matHeadlight, false);
        hlLens.position.set(sgn * 0.78 * S, hlY, L.cabFrontZ + 0.038 * S);
        const towHook = makeMesh(`front_tow_hook_${tag}`, makeRoundedBox(0.06 * S, 0.06 * S, 0.12 * S, 0.012 * S, 1, 2.4), matChrome);
        towHook.position.set(sgn * 0.46 * S, L.groundClearance + 0.11 * S, L.cabFrontZ + 0.12 * S);
        const cabStep = makeMesh(`cab_step_${tag}`, makeRoundedBox(0.14 * S, 0.04 * S, 0.42 * S, 0.010 * S, 1, 2.5), matChrome);
        cabStep.position.set(sgn * (L.width * 0.5 + 0.01 * S), L.groundClearance + 0.18 * S, L.cabRearZ + 0.24 * S);
        chassisPivot.add(hlBezel, hlLens, towHook, cabStep);
    }

    const gh = buildVehicleGreenhouse('truck_cab_gh', chassisPivot, {
        scale: S, beltlineY: L.beltlineY, roofY: L.roofY,
        cabinHalfW: L.cabHalfW, roofHalfW: L.cabRoofHalfW,
        frontBotZ: L.doorFrontZ, frontTopZ: L.doorFrontZ - 0.18 * S,
        rearBotZ: L.cabRearZ, rearTopZ: L.cabRearZ + 0.06 * S,
        openableFrontDoors: true, doorFrontZ: L.doorFrontZ, doorRearZ: L.doorRearZ
    }, { body: matBody, trim: matTrim, glass: matGlass });

    for (const side of ['l', 'r']) {
        const door = buildArticulatedVehicleDoor(side, chassisPivot, {
            scale: S, greenhouse: gh, doorFrontZ: L.doorFrontZ, doorRearZ: L.doorRearZ,
            doorBotY: L.doorBotY, beltlineY: L.beltlineY, bodyHalfW: L.width * 0.5, openAmount
        }, { body: matBody, trim: matTrim, interior: matTrim, glass: matGlass });
        buildVehicleSideMirror(side, door, { body: matBody, trim: matTrim, glass: matGlass }, { scale: S });
    }

    const interior = buildVehicleInterior(chassisPivot, {
        scale: S, width: L.width, groundClearance: L.doorBotY - 0.05 * S,
        beltlineY: L.beltlineY, doorFrontZ: L.doorFrontZ,
        seatZ: L.cabRearZ + 0.48 * S, hudColor: lightHex
    }, { trim: matTrim });

    const beaconBase = makeMesh('roof_beacon_base', makeRoundedBox(0.96 * S, 0.055 * S, 0.22 * S, 0.014 * S, 2, 2.5), matTrim);
    beaconBase.position.set(0, L.roofY + 0.042 * S, L.doorFrontZ - 0.34 * S);
    const beaconLens = markNamedPart(makeMesh('roof_beacon_bar', makeRoundedBox(0.86 * S, 0.088 * S, 0.18 * S, 0.022 * S, 2, 2.4), matBeacon, false));
    beaconLens.position.set(0, L.roofY + 0.098 * S, L.doorFrontZ - 0.34 * S);
    chassisPivot.add(beaconBase, beaconLens);

    if (L.isTandem) {
        const hornGeo = makeLatheProfile([[0, 0], [0.028 * S, 0], [0.024 * S, 0.18 * S], [0.055 * S, 0.34 * S], [0.045 * S, 0.34 * S], [0, 0.28 * S]], 10);
        hornGeo.rotateX(Math.PI * 0.5);
        for (const sgn of [-1, 1]) {
            const horn = makeMesh(`roof_air_horn_${sgn > 0 ? 'l' : 'r'}`, hornGeo, matChrome);
            horn.position.set(sgn * 0.62 * S, L.roofY + 0.07 * S, L.doorFrontZ - 0.44 * S);
            chassisPivot.add(horn);
        }
        hornGeo.dispose();
    }

    mountSurfaceDecal('cab_roof_unit_badge', gh.roofMesh, matRoofBadge, [0.76 * S, 0.38 * S], {
        face: '+y', surfaceOffset: 0.006 * S, offsetUV: [0, 0.22 * S], parent: chassisPivot
    });

    const compH = L.compTopY - L.chassisDeckY;
    const compCenterZ = (L.compFrontZ + L.compRearZ) * 0.5;
    const compBody = markNamedPart(makeMesh('compactor_main_body', bakeConvexEdgeHighlight(makeRoundedBox(L.compW, compH, L.compLen, 0.08 * S, 2, 2.35)), matBody));
    compBody.position.set(0, L.chassisDeckY + compH * 0.5, compCenterZ);
    chassisPivot.add(compBody);

    const subFrameL = makeMesh('compactor_subframe_l', makeRoundedBox(0.14 * S, 0.14 * S, L.compLen * 0.96, 0.016 * S, 1, 2.5), matTrim);
    subFrameL.position.set(0.76 * S, L.chassisDeckY + 0.01 * S, compCenterZ);
    const subFrameR = makeMesh('compactor_subframe_r', makeRoundedBox(0.14 * S, 0.14 * S, L.compLen * 0.96, 0.016 * S, 1, 2.5), matTrim);
    subFrameR.position.set(-0.76 * S, L.chassisDeckY + 0.01 * S, compCenterZ);
    chassisPivot.add(subFrameL, subFrameR);

    const ribCount = L.isTandem ? 4 : 3;
    for (let i = 0; i < ribCount; i++) {
        const u = ribCount === 1 ? 0.5 : i / (ribCount - 1);
        const zRib = L.compRearZ + 0.22 * S + u * (L.compLen - 0.44 * S);
        const topRib = makeMesh(`compactor_top_rib_${i}`, makeRoundedBox(L.compW * 0.96, 0.058 * S, 0.095 * S, 0.016 * S, 1, 2.5), matTrim);
        topRib.position.set(0, L.compTopY + 0.018 * S, zRib);
        chassisPivot.add(topRib);
        for (const sgn of [-1, 1]) {
            const sideRib = makeMesh(`compactor_side_rib_${i}_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.06 * S, compH * 0.92, 0.095 * S, 0.014 * S, 1, 2.5), matTrim);
            sideRib.position.set(sgn * (L.compW * 0.5 + 0.012 * S), L.chassisDeckY + compH * 0.5, zRib);
            chassisPivot.add(sideRib);
        }
    }

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const boardW = Math.min(L.compLen * 0.56, 1.54 * S);
        const board = makeMesh(`livery_panel_${tag}`, makeRoundedBox(0.048 * S, 0.72 * S, boardW, 0.012 * S, 1, 2.6), matHopper);
        board.position.set(sgn * (L.compW * 0.5 + 0.028 * S), L.chassisDeckY + compH * 0.56, compCenterZ);
        chassisPivot.add(board);
        mountSurfaceDecal(`side_livery_${tag}`, board, matSideLivery, [boardW * 0.88, 0.62 * S], {
            face: sgn > 0 ? '+x' : '-x', surfaceOffset: 0.005 * S, parent: chassisPivot
        });
    }

    const roofHatch = makeMesh('compactor_roof_hatch', makeRecessedPanel(0.92 * S, 0.09 * S, 0.76 * S, 0.06 * S, 0.036 * S, 0.014 * S, { upAxis: '+y' }), matTrim);
    roofHatch.position.set(0, L.compTopY + 0.032 * S, compCenterZ + 0.14 * S);
    chassisPivot.add(roofHatch);

    const stackZ = L.cabRearZ - 0.07 * S;
    const stackPts = [[-0.86 * S, L.chassisDeckY - 0.18 * S, stackZ], [-0.94 * S, L.chassisDeckY + 0.25 * S, stackZ], [-0.94 * S, L.compTopY + 0.24 * S, stackZ], [-1.02 * S, L.compTopY + 0.36 * S, stackZ - 0.08 * S]];
    const exhaustStack = markNamedPart(makeMesh('side_exhaust_stack_r', makeTaperedTube(stackPts, [0.056 * S, 0.052 * S, 0.052 * S, 0.048 * S], 14, 10), matChrome));
    const heatShield = makeMesh('exhaust_heat_shield_r', makeRoundedBox(0.14 * S, 1.05 * S, 0.14 * S, 0.03 * S, 2, 2.4), matTrim);
    heatShield.position.set(-0.94 * S, L.chassisDeckY + 0.66 * S, stackZ);
    chassisPivot.add(exhaustStack, heatShield);

    const tankMidZ = (L.frontAxleZ + L.rearAxle1Z) * 0.5;
    const fuelTankGeo = makeLatheProfile([[0, -0.34 * S], [0.19 * S, -0.34 * S], [0.21 * S, -0.30 * S], [0.21 * S, 0.30 * S], [0.19 * S, 0.34 * S], [0, 0.34 * S]], 14);
    fuelTankGeo.rotateX(Math.PI * 0.5);
    const fuelTankL = makeMesh('side_fuel_tank_l', fuelTankGeo, matChrome);
    fuelTankL.position.set(L.width * 0.5 - 0.16 * S, L.groundClearance + 0.30 * S, tankMidZ);
    const hydTankR = makeMesh('side_hydraulic_tank_r', makeRoundedBox(0.32 * S, 0.38 * S, 0.58 * S, 0.04 * S, 2, 2.4), matHydraulic);
    hydTankR.position.set(-(L.width * 0.5 - 0.16 * S), L.groundClearance + 0.30 * S, tankMidZ);
    chassisPivot.add(fuelTankL, hydTankR);
    fuelTankGeo.dispose();

    const broomHandle = makeMesh('side_broom_handle_l', makeTaperedTube([[L.compW * 0.5 + 0.07 * S, L.chassisDeckY + 0.14 * S, L.compFrontZ - 0.16 * S], [L.compW * 0.5 + 0.07 * S, L.compTopY - 0.22 * S, L.compFrontZ - 0.16 * S]], 0.018 * S, 6, 8), matWood);
    const broomHead = makeMesh('side_broom_head_l', makeRoundedBox(0.08 * S, 0.12 * S, 0.24 * S, 0.014 * S, 1, 2.4), matStripe);
    broomHead.position.set(L.compW * 0.5 + 0.07 * S, L.chassisDeckY + 0.14 * S, L.compFrontZ - 0.16 * S);
    const antenna = makeMesh('cab_radio_antenna_l', makeTaperedTube([[L.cabRoofHalfW + 0.02 * S, L.roofY - 0.04 * S, L.doorFrontZ - 0.22 * S], [L.cabRoofHalfW + 0.05 * S, L.roofY + 0.48 * S, L.doorFrontZ - 0.34 * S]], [0.014 * S, 0.005 * S], 6, 6), matTrim);
    chassisPivot.add(broomHandle, broomHead, antenna);

    const tailgatePivot = markNamedPart(mountPivotAtLocal('tailgate_pivot', chassisPivot, [0, L.compTopY - 0.08 * S, L.compRearZ], {
        role: 'tailgate_hinge', order: 'XYZ', axes: ['x'], limitsDeg: { x: [0, 52] }, defaultOpenRatio: openAmount
    }));
    const tailgateOffset = makeOffsetGroup(tailgatePivot, 'tailgate_offset', { rot: [openAmount * 0.72, 0, 0] });

    const tgDrop = (L.compTopY - 0.08 * S) - (L.chassisDeckY - 0.18 * S);
    const tgProfile = [
        [0.04 * S, 0.06 * S],
        [-0.36 * S, 0.04 * S],
        [-L.tailgateLen * 0.88, -tgDrop * 0.28],
        [-L.tailgateLen, -tgDrop * 0.68],
        [-L.tailgateLen * 0.94, -tgDrop],
        [-0.12 * S, -tgDrop],
        [0.04 * S, -tgDrop + 0.18 * S]
    ];
    const tgGeo = makeBeveledExtrude(tgProfile, L.compW * 0.96, 0.045 * S, { axis: 'x', cornerRadius: 0.04 * S, bevelSegments: 2 });
    const tgMesh = markNamedPart(makeMesh('rear_hopper_tailgate', bakeConvexEdgeHighlight(tgGeo), matHopper));
    tailgateOffset.add(tgMesh);
    tgGeo.dispose();

    const hopperBay = makeMesh('rear_hopper_bay', makeRecessedPanel(L.compW * 0.74, tgDrop * 0.48, 0.22 * S, 0.08 * S, 0.16 * S, 0.016 * S), matTrim);
    hopperBay.rotation.y = Math.PI;
    hopperBay.position.set(0, -tgDrop * 0.72, -L.tailgateLen * 0.86);

    const sweepBlade = makeMesh('compactor_sweep_blade', makeRoundedBox(L.compW * 0.66, 0.12 * S, 0.18 * S, 0.02 * S, 1, 2.5), matStripe);
    sweepBlade.position.set(0, -tgDrop * 0.56, -L.tailgateLen * 0.78);
    sweepBlade.rotation.x = 0.42;

    const rearBumper = makeMesh('rear_hopper_lip', makeRoundedBox(L.compW * 0.98, 0.14 * S, 0.18 * S, 0.024 * S, 2, 2.4), matTrim);
    rearBumper.position.set(0, -tgDrop + 0.04 * S, -L.tailgateLen * 0.94);

    const rearCam = makeMesh('rear_backup_camera', makeRoundedBox(0.14 * S, 0.09 * S, 0.12 * S, 0.016 * S, 1, 2.5), matTrim);
    rearCam.position.set(0, 0.02 * S, -0.44 * S);

    tailgateOffset.add(hopperBay, sweepBlade, rearBumper, rearCam);

    mountSurfaceDecal('rear_license_plate', rearBumper, matPlate, [0.34 * S, 0.12 * S], { face: '-z', surfaceOffset: 0.006 * S, parent: tailgateOffset });

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const step = makeMesh(`rear_rider_step_${tag}`, makeRoundedBox(0.30 * S, 0.048 * S, 0.26 * S, 0.012 * S, 1, 2.5), matChrome);
        step.position.set(sgn * (L.compW * 0.48 + 0.06 * S), -tgDrop + 0.06 * S, -L.tailgateLen * 0.74);
        const grabBar = makeMesh(`rear_grab_bar_${tag}`, makeTaperedTube([
            [sgn * (L.compW * 0.49 + 0.02 * S), -tgDrop * 0.26, -L.tailgateLen * 0.86],
            [sgn * (L.compW * 0.49 + 0.08 * S), -tgDrop * 0.30, -L.tailgateLen * 0.92],
            [sgn * (L.compW * 0.49 + 0.08 * S), -tgDrop * 0.74, -L.tailgateLen * 0.94],
            [sgn * (L.compW * 0.49 + 0.02 * S), -tgDrop * 0.78, -L.tailgateLen * 0.88]
        ], 0.018 * S, 10, 8), matStripe);
        const lifterArm = makeMesh(`bin_lifter_arm_${tag}`, makeRoundedBox(0.08 * S, 0.28 * S, 0.12 * S, 0.014 * S, 1, 2.4), matHydraulic);
        lifterArm.position.set(sgn * 0.42 * S, -tgDrop + 0.14 * S, -L.tailgateLen - 0.04 * S);

        const tlBezel = makeMesh(`taillight_bezel_${tag}`, makeRecessedPanel(0.24 * S, 0.13 * S, 0.07 * S, 0.018 * S, 0.030 * S, 0.006 * S), matTrim);
        tlBezel.rotation.y = Math.PI;
        tlBezel.position.set(sgn * 0.76 * S, -tgDrop * 0.16, -L.tailgateLen * 0.56);
        const tlLens = makeMesh(`taillight_lens_${tag}`, makeRoundedBox(0.18 * S, 0.072 * S, 0.024 * S, 0.008 * S, 1, 2.6), matTailLight, false);
        tlLens.position.set(sgn * 0.76 * S, -tgDrop * 0.16, -L.tailgateLen * 0.56 - 0.028 * S);

        const rearStrobe = makeMesh(`rear_strobe_${tag}`, makeRoundedBox(0.14 * S, 0.075 * S, 0.06 * S, 0.012 * S, 1, 2.5), matBeacon, false);
        rearStrobe.position.set(sgn * 0.78 * S, -0.02 * S, -0.42 * S);

        tailgateOffset.add(step, grabBar, lifterArm, tlBezel, tlLens, rearStrobe);

        buildTelescopingPiston(
            `tailgate_piston_${tag}`,
            chassisPivot,
            [sgn * (L.compW * 0.5 + 0.04 * S), L.compTopY - 0.16 * S, L.compRearZ + 0.62 * S],
            tailgateOffset,
            [sgn * (L.compW * 0.5 + 0.04 * S), -0.34 * S, -0.30 * S],
            [0.036 * S, 0.022 * S],
            { cylinder: matHydraulic, rod: matChrome },
            { maxStrokeRatio: 2.2 }
        );
    }

    const flareGeo = new THREE.TorusGeometry(L.rWheel + 0.056 * S, 0.042 * S, 6, 14, Math.PI);
    flareGeo.rotateY(Math.PI * 0.5);
    const axleRows = [['f', L.frontAxleZ, true], ['r1', L.rearAxle1Z, false]];
    if (L.isTandem) axleRows.push(['r2', L.rearAxle2Z, false]);

    for (const [axleTag, zPos, canSteer] of axleRows) {
        makeStrutBetween(`axle_shaft_${axleTag}`, [-L.trackHalfW, L.rWheel, zPos], [L.trackHalfW, L.rWheel, zPos], 0.052 * S, matTrim, { parent: chassisPivot });
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const flare = makeMesh(`fender_flare_${axleTag}${side}`, flareGeo, matTrim);
            flare.position.set(sgn * (L.width * 0.5 - 0.01 * S), L.rWheel, zPos);
            chassisPivot.add(flare);

            const host = canSteer
                ? mountPivotAtLocal(`steer_${axleTag}${side}_pivot`, chassisPivot, [sgn * L.trackHalfW, L.rWheel, zPos], { role: 'wheel_steer', axes: ['y'], limitsDeg: { y: [-32, 32] } })
                : chassisPivot;
            const wPivot = mountPivotAtLocal(`wheel_${axleTag}${side}_pivot`, host, canSteer ? [0, 0, 0] : [sgn * L.trackHalfW, L.rWheel, zPos], { role: 'wheel_roll', axes: ['x'], limitsDeg: { x: [-360, 360] } });
            buildVehicleWheel(`wheel_${axleTag}${side}`, wPivot, { scale: S, wheelR: L.rWheel, tireW: L.tireW, side, spokeCount: 6 }, { tire: matTire, rim: matRim, rotor: matRotor, caliper: matCaliper });
        }
    }
    flareGeo.dispose();

    addSocket('driver_seat', chassisPivot, interior?.driverSeatPos || [0.42 * S, L.doorBotY + 0.28 * S, L.cabRearZ + 0.48 * S], [0, 0, 0], { accepts: ['character_driver'] });
    addSocket('rear_step_l', tailgateOffset, [L.compW * 0.48 + 0.06 * S, -tgDrop + 0.09 * S, -L.tailgateLen * 0.74], [0, Math.PI, 0], { accepts: ['character_rider'] });
    addSocket('rear_step_r', tailgateOffset, [-(L.compW * 0.48 + 0.06 * S), -tgDrop + 0.09 * S, -L.tailgateLen * 0.74], [0, Math.PI, 0], { accepts: ['character_rider'] });
    addSocket('hopper_load', tailgateOffset, [0, -tgDrop * 0.72, -L.tailgateLen * 0.88], [0, Math.PI, 0], { accepts: ['prop_small', 'pickup'] });

    addAutoCollider(chassisPivot, { name: 'col_truck_chassis', type: 'box', parentNode: chassisPivot, layer: 'vehicle' });
    addAutoCollider(tailgateOffset, { name: 'col_truck_tailgate', type: 'box', parentNode: tailgateOffset, layer: 'vehicle' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom',
        rigMetrics: { wheelRadius: Number(L.rWheel.toFixed(4)), wheelbase: Number((L.frontAxleZ - L.rearAxleCenterZ).toFixed(4)) }
    });
}