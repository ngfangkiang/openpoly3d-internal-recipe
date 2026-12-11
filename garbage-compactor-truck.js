// Asset: garbage_compactor_truck | Pack: vehicle_pack | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16A_wheeled_aircraft | Rig: wheeled_vehicle | Single-Root Articulated Cab + Compactor Tailgate

export const meta = {
    id: 'garbage_compactor_truck',
    name: 'Garbage Compactor Truck',
    pack: 'vehicle_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.3, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['driveable_vehicle', 'openable_doors', 'articulated_compactor'],
    sceneTags: ['vehicle', 'truck', 'garbage_truck', 'compactor', 'municipal', 'stylized_hero'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'municipal_green', options: ['municipal_green', 'civic_white', 'industrial_amber'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        axleCount: { type: 'select', group: 'structure', default: '3_axle', options: ['2_axle', '3_axle'] },
        hasBinLifter: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Municipal 3-Axle', values: { colorway: 'municipal_green', accentColor: '', axleCount: '3_axle', hasBinLifter: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact City 2-Axle', values: { colorway: 'civic_white', accentColor: '', axleCount: '2_axle', hasBinLifter: false, openAmount: 0.0, nightMode: false, scale: 0.9 } },
        grand_max: { label: 'Grand Dump & Doors Open', values: { colorway: 'municipal_green', accentColor: '', axleCount: '3_axle', hasBinLifter: true, openAmount: 0.8, nightMode: false, scale: 1.1 } },
        night_or_state: { label: 'Night Shift Crew', values: { colorway: 'civic_white', accentColor: '#FF9E2C', axleCount: '2_axle', hasBinLifter: true, openAmount: 0.2, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Industrial Amber Heavy', values: { colorway: 'industrial_amber', accentColor: '#00E5FF', axleCount: '3_axle', hasBinLifter: false, openAmount: 0.4, nightMode: false, scale: 0.95 } }
    },
    relatedAssets: ['street_recycling_bin', 'municipal_street_sweeper', 'city_asphalt_road', 'sanitation_worker_chibi'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeGroup, makeOffsetGroup, mountPivotAtLocal,
        makeWheelWellChassis, buildVehicleGreenhouse, buildArticulatedVehicleDoor,
        buildVehicleSideMirror, buildVehicleWheel, buildVehicleInterior,
        buildTelescopingPiston, makeRoundedBox, makeBeveledExtrude,
        makeRecessedPanel, makeLatheProfile, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['municipal_green', 'civic_white', 'industrial_amber'], 'municipal_green');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const axleCount = pick(options.axleCount, ['2_axle', '3_axle'], '3_axle');
    const hasBinLifter = options.hasBinLifter !== undefined ? Boolean(options.hasBinLifter) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, axleCount, hasBinLifter, openAmount, nightMode, scale: S });

    inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        municipal_green: { body: '#2F855A', cab: '#EDF3F6', stripe: '#F59E0B', trim: '#252B33', rim: '#C2CCD6', beacon: '#FF9E2C', decalBg: '#246B48' },
        civic_white: { body: '#E8EFF5', cab: '#E8EFF5', stripe: '#2B6CB0', trim: '#232830', rim: '#BCC6D0', beacon: '#FF9E2C', decalBg: '#1E4E8C' },
        industrial_amber: { body: '#D97706', cab: '#E58A17', stripe: '#1F2937', trim: '#20252C', rim: '#9BA5B2', beacon: '#00E5FF', decalBg: '#9A4F04' }
    };
    const pal = PALETTES[colorway] || PALETTES.municipal_green;
    const beaconHex = resolveHex(accentColor, pal.beacon);

    const isThreeAxle = axleCount === '3_axle';
    const rawLen = isThreeAxle ? 5.50 : 4.90;
    const length = rawLen * S;
    const width = 2.24 * S;
    const rWheel = 0.44 * S;
    const tireW = 0.30 * S;
    const groundClearance = 0.30 * S;
    const chassisTopY = 0.96 * S;
    const cabBeltlineY = 1.48 * S;
    const cabRoofY = 2.28 * S;
    const cabFrontZ = length * 0.5 - 0.06 * S;
    const cabRearZ = cabFrontZ - 1.56 * S;
    const doorFrontZ = cabFrontZ - 0.14 * S;
    const doorRearZ = cabRearZ + 0.16 * S;
    const bodyFrontZ = cabRearZ - 0.14 * S;
    const bodyRearZ = -length * 0.5 + 1.02 * S;
    const bodyBotY = 1.04 * S;
    const bodyTopY = 2.58 * S;
    const frontAxleZ = length * 0.5 - 0.92 * S;
    const rearAxleZ = -length * 0.5 + 1.48 * S;
    const midAxleZ = rearAxleZ + 1.04 * S;

    const L = strictLayout({
        S, isThreeAxle, hasBinLifter, length, width, halfW: width * 0.5,
        rWheel, tireW, trackHalfW: 0.95 * S,
        groundClearance, chassisTopY, cabBeltlineY, cabRoofY,
        cabFrontZ, cabRearZ, doorFrontZ, doorRearZ,
        doorBotY: 0.96 * S,
        bodyFrontZ, bodyRearZ, bodyLen: bodyFrontZ - bodyRearZ,
        bodyBotY, bodyTopY, bodyH: bodyTopY - bodyBotY,
        frontAxleZ, midAxleZ, rearAxleZ
    });

    const matBody = makeMat('mat_truck_body', 'primary_surface', { color: pal.body, roughness: 0.24, metalness: 0.14, hdrClearcoat: 0.72, microKind: 'panel_lines' });
    const matCab = makeMat('mat_truck_cab', 'primary_surface', { color: pal.cab, roughness: 0.22, metalness: 0.14, hdrClearcoat: 0.78 });
    const matStripe = makeMat('mat_truck_stripe', 'cloth_accent', { color: pal.stripe, roughness: 0.36, metalness: 0.08 });
    const matTrim = makeMat('mat_truck_trim', 'secondary_trim', { color: pal.trim, roughness: 0.78, metalness: 0.08, microKind: 'panel_lines' });
    const matHopperInner = makeMat('mat_hopper_inner', 'stone_mineral', { color: '#39404A', roughness: 0.86, metalness: 0.18, weathering: 'subtle' });
    const matTire = makeMat('mat_truck_tire', 'secondary_trim', { color: '#1E2229', roughness: 0.90, metalness: 0.02, microKind: 'rubber', aoAxis: 'radial_x' });
    const matRim = makeMat('mat_truck_rim', 'metal_hardware', { color: pal.rim, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90, aoAxis: 'radial_x' });
    const matRotor = makeMat('mat_truck_rotor', 'metal_hardware', { color: '#68707C', roughness: 0.36, metalness: 0.52, hdrMetalness: 0.84, aoAxis: 'radial_x' });
    const matCaliper = makeMat('mat_truck_caliper', 'primary_surface', { color: '#D97706', roughness: 0.28, metalness: 0.20, aoAxis: 'radial_x' });
    const matChrome = makeMat('mat_truck_chrome', 'metal_hardware', { color: '#DCE4EC', roughness: 0.16, metalness: 0.58, hdrMetalness: 0.94 });
    const matHydraulic = makeMat('mat_truck_hydraulic', 'metal_hardware', { color: '#374151', roughness: 0.34, metalness: 0.48, hdrMetalness: 0.78 });
    const matGlass = makeMat('mat_truck_glass', 'glass_clear', { color: '#8FD3F4', roughness: 0.08, metalness: 0.15, transparent: true, opacity: 0.52, side: THREE.FrontSide, depthWrite: false });
    const matHeadlight = makeMat('mat_truck_headlight', 'emissive_core', {
        color: '#FFF4D6', roughness: 0.12, metalness: 0.05,
        emissive: '#FFF4D6', emissiveIntensity: nightMode ? 1.55 : 0.25,
        dayEmissive: '#FFF4D6', dayEmissiveIntensity: 0.25, nightEmissive: '#FFF4D6', nightEmissiveIntensity: 1.55, nightUseAccent: false
    });
    const matBeacon = makeMat('mat_truck_beacon', 'emissive_core', {
        color: beaconHex, roughness: 0.14, metalness: 0.06,
        emissive: beaconHex, emissiveIntensity: nightMode ? 1.6 : 0.35,
        dayEmissive: beaconHex, dayEmissiveIntensity: 0.35, nightEmissive: beaconHex, nightEmissiveIntensity: 1.6, nightUseAccent: true
    });
    const matTaillight = makeMat('mat_truck_taillight', 'emissive_core', {
        color: '#FF2A3C', roughness: 0.14, metalness: 0.05,
        emissive: '#FF2A3C', emissiveIntensity: nightMode ? 1.45 : 0.25,
        dayEmissive: '#FF2A3C', dayEmissiveIntensity: 0.25, nightEmissive: '#FF2A3C', nightEmissiveIntensity: 1.45, nightUseAccent: false
    });

    const decalSideMat = makeCanvasDecal('decal_sanitation_side', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = pal.decalBg;
        ctx.fillRect(10, 14, w - 20, h - 28);
        ctx.strokeStyle = '#FFFFFF';
        ctx.lineWidth = 6;
        ctx.strokeRect(16, 20, w - 32, h - 40);
        ctx.fillStyle = pal.stripe;
        ctx.fillRect(16, h - 62, w - 32, 34);
        ctx.fillStyle = '#FFFFFF';
        ctx.font = 'bold 42px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('CLEAN CITY', w * 0.5, h * 0.36, w - 64);
        ctx.font = 'bold 24px sans-serif';
        ctx.fillStyle = '#E2F2EA';
        ctx.fillText('SANITATION · UNIT 04', w * 0.5, h * 0.62, w - 64);
    }, { width: 512, height: 256, roughness: 0.36, metalness: 0.05 });

    const decalHazardMat = makeCanvasDecal('decal_rear_hazard', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#F59E0B';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#181C22';
        for (let i = -h; i < w + h; i += 64) {
            ctx.beginPath();
            ctx.moveTo(i, 0);
            ctx.lineTo(i + 32, 0);
            ctx.lineTo(i - h * 0.6 + 32, h);
            ctx.lineTo(i - h * 0.6, h);
            ctx.closePath();
            ctx.fill();
        }
        ctx.fillStyle = '#181C22';
        ctx.fillRect(w * 0.24, h * 0.22, w * 0.52, h * 0.56);
        ctx.strokeStyle = '#F59E0B';
        ctx.lineWidth = 5;
        ctx.strokeRect(w * 0.25, h * 0.24, w * 0.50, h * 0.52);
        ctx.fillStyle = '#FFFFFF';
        ctx.font = 'bold 28px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('KEEP CLEAR', w * 0.5, h * 0.5, w * 0.44);
    }, { width: 512, height: 128, roughness: 0.40, metalness: 0.04 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.municipal_green;
        const bx = rHex(applied.accentColor, p.beacon);
        if (matByName.mat_truck_body) matByName.mat_truck_body.color.set(p.body);
        if (matByName.mat_truck_cab) matByName.mat_truck_cab.color.set(p.cab);
        if (matByName.mat_truck_stripe) matByName.mat_truck_stripe.color.set(p.stripe);
        if (matByName.mat_truck_rim) matByName.mat_truck_rim.color.set(p.rim);
        if (matByName.mat_truck_beacon) {
            matByName.mat_truck_beacon.color.set(bx);
            setDayEmissive(matByName.mat_truck_beacon, bx, 0.35);
            setNightEmissive(matByName.mat_truck_beacon, bx, 1.6);
        }
    });

    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, 0, 0], {
        role: 'vehicle_chassis', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-4, 4], z: [-4, 4] }
    }));

    const axlesSpec = [
        { z: L.frontAxleZ, wheelRadius: L.rWheel, clearance: 0.055 * S, tireWidth: L.tireW },
        ...(L.isThreeAxle ? [{ z: L.midAxleZ, wheelRadius: L.rWheel, clearance: 0.055 * S, tireWidth: L.tireW }] : []),
        { z: L.rearAxleZ, wheelRadius: L.rWheel, clearance: 0.055 * S, tireWidth: L.tireW }
    ];

    const lowerChassisGeo = makeWheelWellChassis({
        length: L.length - 0.16 * S, width: L.width * 0.88,
        groundClearance: L.groundClearance + 0.12 * S, beltlineY: L.chassisTopY,
        hoodSlopeDrop: 0.0, trunkSlopeDrop: 0.0, hoodLength: 0.2 * S, trunkLength: 0.2 * S,
        axles: axlesSpec
    });
    const lowerChassisMesh = markNamedPart(makeMesh('truck_chassis_frame', lowerChassisGeo, matTrim));
    chassisPivot.add(lowerChassisMesh);
    lowerChassisGeo.dispose();

    // Heavy twin longitudinal I-beam subframe rails
    for (const sgn of [-1, 1]) {
        const rail = makeMesh(`chassis_rail_${sgn > 0 ? 'l' : 'r'}`, bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.16 * S, L.length - 0.36 * S, 0.015 * S, 2, 2.5)), matTrim);
        rail.position.set(sgn * 0.48 * S, L.chassisTopY + 0.02 * S, -0.06 * S);
        chassisPivot.add(rail);
    }

    // ---- Forward Cab-Over-Engine (COE) Lower Nose, Bulkhead, Bumper & Greenhouse ----
    const cabFrontH = L.cabBeltlineY - L.chassisTopY;
    const cabNoseD = L.cabFrontZ - L.doorFrontZ;
    const cabNose = makeMesh('cab_front_nose', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.96, cabFrontH + 0.04 * S, cabNoseD + 0.06 * S, 0.03 * S, 2, 2.4)), matCab);
    cabNose.position.set(0, L.chassisTopY + cabFrontH * 0.5 - 0.01 * S, L.cabFrontZ - cabNoseD * 0.5);

    const cabBulkheadD = L.doorRearZ - L.cabRearZ;
    const cabBulkhead = makeMesh('cab_rear_bulkhead', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.96, cabFrontH + 0.04 * S, cabBulkheadD + 0.06 * S, 0.03 * S, 2, 2.4)), matCab);
    cabBulkhead.position.set(0, L.chassisTopY + cabFrontH * 0.5 - 0.01 * S, L.cabRearZ + cabBulkheadD * 0.5);

    const cabFloor = makeMesh('cab_floor_deck', makeRoundedBox(L.width * 0.66, 0.08 * S, L.cabFrontZ - L.cabRearZ - 0.08 * S, 0.015 * S, 2, 2.5), matTrim);
    cabFloor.position.set(0, L.chassisTopY + 0.02 * S, (L.cabFrontZ + L.cabRearZ) * 0.5);

    const frontBumper = markNamedPart(makeMesh('front_bumper', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 1.02, 0.30 * S, 0.24 * S, 0.032 * S, 2, 2.4)), matTrim));
    frontBumper.position.set(0, L.groundClearance + 0.24 * S, L.cabFrontZ + 0.04 * S);

    const frontGrille = makeMesh('front_radiator_grille', makeRecessedPanel(L.width * 0.64, 0.38 * S, 0.08 * S, 0.028 * S, 0.045 * S, 0.010 * S), matTrim);
    frontGrille.position.set(0, L.chassisTopY + 0.26 * S, L.cabFrontZ + 0.012 * S);

    const grilleSlatGeo = makeRoundedBox(L.width * 0.54, 0.032 * S, 0.03 * S, 0.006 * S, 1, 2.5);
    for (let i = 0; i < 3; i++) {
        const slat = makeMesh(`grille_slat_${i + 1}`, grilleSlatGeo, matChrome);
        slat.position.set(0, L.chassisTopY + 0.16 * S + i * 0.10 * S, L.cabFrontZ + 0.038 * S);
        chassisPivot.add(slat);
    }
    grilleSlatGeo.dispose();

    // Front safety stripe & tow hooks
    const noseStripe = makeMesh('cab_nose_stripe', makeRoundedBox(L.width * 0.98, 0.07 * S, 0.04 * S, 0.008 * S, 1, 2.5), matStripe);
    noseStripe.position.set(0, L.chassisTopY + 0.04 * S, L.cabFrontZ + 0.02 * S);
    chassisPivot.add(cabNose, cabBulkhead, cabFloor, frontBumper, frontGrille, noseStripe);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const hook = makeMesh(`front_tow_hook_${tag}`, makeRoundedBox(0.08 * S, 0.08 * S, 0.14 * S, 0.014 * S, 1, 2.4), matChrome);
        hook.position.set(sgn * 0.56 * S, L.groundClearance + 0.18 * S, L.cabFrontZ + 0.14 * S);
        const hlBezel = makeMesh(`headlight_bezel_${tag}`, makeRecessedPanel(0.32 * S, 0.16 * S, 0.08 * S, 0.022 * S, 0.036 * S, 0.008 * S), matTrim);
        hlBezel.position.set(sgn * 0.80 * S, L.groundClearance + 0.26 * S, L.cabFrontZ + 0.14 * S);
        const hlLens = makeMesh(`headlight_lens_${tag}`, makeRoundedBox(0.24 * S, 0.095 * S, 0.028 * S, 0.010 * S, 1, 2.6), matHeadlight, false);
        hlLens.position.set(sgn * 0.80 * S, L.groundClearance + 0.26 * S, L.cabFrontZ + 0.17 * S);
        const turnLens = makeMesh(`front_turn_${tag}`, makeRoundedBox(0.11 * S, 0.095 * S, 0.026 * S, 0.008 * S, 1, 2.6), matBeacon, false);
        turnLens.position.set(sgn * 0.99 * S, L.groundClearance + 0.26 * S, L.cabFrontZ + 0.16 * S);
        chassisPivot.add(hook, hlBezel, hlLens, turnLens);
    }

    const gh = buildVehicleGreenhouse('cab_greenhouse', chassisPivot, {
        scale: S, beltlineY: L.cabBeltlineY, roofY: L.cabRoofY,
        cabinHalfW: L.width * 0.47, roofHalfW: L.width * 0.43,
        frontBotZ: L.doorFrontZ, frontTopZ: L.cabFrontZ - 0.30 * S,
        rearBotZ: L.cabRearZ, rearTopZ: L.cabRearZ + 0.08 * S,
        roofThick: 0.10 * S, pillarRadius: 0.048 * S,
        openableFrontDoors: true, doorFrontZ: L.doorFrontZ, doorRearZ: L.doorRearZ
    }, { body: matCab, trim: matTrim, glass: matGlass });

    for (const side of ['l', 'r']) {
        const door = buildArticulatedVehicleDoor(side, chassisPivot, {
            scale: S, greenhouse: gh, doorFrontZ: L.doorFrontZ, doorRearZ: L.doorRearZ,
            doorBotY: L.doorBotY, beltlineY: L.cabBeltlineY, bodyHalfW: L.width * 0.48, openAmount
        }, { body: matCab, trim: matTrim, interior: matTrim, glass: matGlass });
        buildVehicleSideMirror(side, door, { body: matTrim, trim: matTrim, glass: matGlass }, { scale: S });
    }

    const interior = buildVehicleInterior(chassisPivot, {
        scale: S, width: L.width * 0.90, groundClearance: L.chassisTopY, beltlineY: L.cabBeltlineY,
        doorFrontZ: L.doorFrontZ, seatZ: (L.doorFrontZ + L.doorRearZ) * 0.5 - 0.12 * S, hudColor: beaconHex
    }, { trim: matTrim });

    // Cab roof sun visor, amber strobe lightbar & asymmetric radio whip antenna
    const sunVisor = makeMesh('cab_sun_visor', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.88, 0.09 * S, 0.28 * S, 0.018 * S, 2, 2.5)), matTrim);
    sunVisor.position.set(0, L.cabRoofY - 0.03 * S, L.cabFrontZ - 0.18 * S);
    sunVisor.rotation.x = 0.24;
    const beaconBase = makeMesh('roof_beacon_base', makeRoundedBox(1.12 * S, 0.05 * S, 0.24 * S, 0.012 * S, 2, 2.5), matTrim);
    beaconBase.position.set(0, L.cabRoofY + 0.055 * S, (L.cabFrontZ + L.cabRearZ) * 0.5 + 0.10 * S);
    const beaconBar = markNamedPart(makeMesh('roof_strobe_lightbar', makeRoundedBox(1.04 * S, 0.11 * S, 0.19 * S, 0.024 * S, 2, 2.5), matBeacon, false));
    beaconBar.position.set(0, L.cabRoofY + 0.115 * S, (L.cabFrontZ + L.cabRearZ) * 0.5 + 0.10 * S);
    const radioBase = makeMesh('cab_antenna_base', makeRoundedBox(0.08 * S, 0.06 * S, 0.08 * S, 0.012 * S, 1, 2.5), matTrim);
    radioBase.position.set(0.72 * S, L.cabRoofY + 0.04 * S, L.cabRearZ + 0.24 * S);
    const radioWhip = makeStrutBetween('cab_antenna_whip', [0.72 * S, L.cabRoofY + 0.04 * S, L.cabRearZ + 0.24 * S], [0.78 * S, L.cabRoofY + 0.62 * S, L.cabRearZ + 0.10 * S], [0.014 * S, 0.005 * S], matChrome, { parent: chassisPivot });
    chassisPivot.add(sunVisor, beaconBase, beaconBar, radioBase);

    // ---- Main Ribbed Compactor Body (Curved-Shoulder Industrial Drum) ----
    const bHalfW = L.width * 0.49;
    const bodyProfile = [
        [-bHalfW + 0.06 * S, 0],
        [bHalfW - 0.06 * S, 0],
        [bHalfW, 0.12 * S],
        [bHalfW, L.bodyH - 0.34 * S],
        [bHalfW - 0.28 * S, L.bodyH],
        [-bHalfW + 0.28 * S, L.bodyH],
        [-bHalfW, L.bodyH - 0.34 * S],
        [-bHalfW, 0.12 * S]
    ];
    const compactorGeo = makeBeveledExtrude(bodyProfile, L.bodyLen, 0.032 * S, { axis: 'z', cornerRadius: 0.06 * S, bevelSegments: 2 });
    const compactorBody = markNamedPart(makeMesh('compactor_main_body', bakeConvexEdgeHighlight(compactorGeo), matBody));
    compactorBody.position.set(0, L.bodyBotY, (L.bodyFrontZ + L.bodyRearZ) * 0.5);
    chassisPivot.add(compactorBody);

    // Structural external side & roof reinforcing ribs (Big-Medium-Small hard-surface rhythm)
    const ribCount = L.isThreeAxle ? 4 : 3;
    const ribSideGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.065 * S, L.bodyH - 0.42 * S, 0.11 * S, 0.014 * S, 2, 2.5));
    const ribRoofGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.68, 0.065 * S, 0.11 * S, 0.014 * S, 2, 2.5));
    for (let i = 0; i < ribCount; i++) {
        const u = (i + 0.5) / ribCount;
        const zRib = L.bodyRearZ + u * L.bodyLen;
        for (const sgn of [-1, 1]) {
            const sRib = makeMesh(`body_side_rib_${i + 1}_${sgn > 0 ? 'l' : 'r'}`, ribSideGeo, matBody);
            sRib.position.set(sgn * (bHalfW + 0.018 * S), L.bodyBotY + (L.bodyH - 0.24 * S) * 0.5, zRib);
            chassisPivot.add(sRib);
        }
        const rRib = makeMesh(`body_roof_rib_${i + 1}`, ribRoofGeo, matBody);
        rRib.position.set(0, L.bodyTopY + 0.025 * S, zRib);
        chassisPivot.add(rRib);
    }
    ribSideGeo.dispose();
    ribRoofGeo.dispose();

    // Top-down inspection hatch & side livery plates
    const roofHatch = makeMesh('body_roof_hatch', makeRecessedPanel(0.76 * S, 0.08 * S, 0.64 * S, 0.04 * S, 0.03 * S, 0.01 * S, { upAxis: '+y' }), matTrim);
    roofHatch.position.set(0, L.bodyTopY + 0.02 * S, L.bodyFrontZ - 0.55 * S);
    chassisPivot.add(roofHatch);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const plate = makeMesh(`body_livery_plate_${tag}`, makeRoundedBox(0.03 * S, 0.66 * S, 1.38 * S, 0.008 * S, 1, 2.5), matBody);
        plate.position.set(sgn * (bHalfW + 0.045 * S), L.bodyBotY + L.bodyH * 0.52, (L.bodyFrontZ + L.bodyRearZ) * 0.5);
        chassisPivot.add(plate);
        mountSurfaceDecal(`decal_livery_${tag}`, plate, decalSideMat, [1.28 * S, 0.58 * S], {
            face: sgn > 0 ? '+x' : '-x', surfaceOffset: 0.0045, conformToSurface: 'auto'
        });
        const sideMarker = makeMesh(`side_marker_${tag}`, makeRoundedBox(0.035 * S, 0.06 * S, 0.16 * S, 0.008 * S, 1, 2.5), matBeacon, false);
        sideMarker.position.set(sgn * (bHalfW + 0.02 * S), L.bodyBotY + 0.12 * S, (L.bodyFrontZ + L.bodyRearZ) * 0.5);
        chassisPivot.add(sideMarker);
    }

    // ---- Hero Asymmetric Utility Details (Exhaust Stack on -X, Hydraulic Tank & Valve Bank on +X) ----
    const rStack = 0.072 * S;
    const stackGeo = makeLatheProfile([[0, 0], [rStack, 0], [rStack, 1.48 * S], [rStack * 1.15, 1.56 * S], [0, 1.56 * S]], 12);
    const exhaustStack = markNamedPart(makeMesh('exhaust_stack_r', stackGeo, matChrome));
    exhaustStack.position.set(-L.width * 0.44, L.chassisTopY + 0.02 * S, L.cabRearZ - 0.06 * S);
    stackGeo.dispose();
    const heatShield = makeMesh('exhaust_heat_shield', makeRoundedBox(0.20 * S, 0.88 * S, 0.20 * S, 0.03 * S, 2, 2.5), matTrim);
    heatShield.position.set(-L.width * 0.44, L.chassisTopY + 0.66 * S, L.cabRearZ - 0.06 * S);
    chassisPivot.add(exhaustStack, heatShield);

    const hydTank = markNamedPart(makeMesh('hydraulic_oil_tank_l', bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.52 * S, 0.42 * S, 0.035 * S, 2, 2.4)), matHydraulic));
    hydTank.position.set(L.width * 0.36, L.chassisTopY + 0.30 * S, L.cabRearZ - 0.06 * S);
    const valveBank = makeMesh('hydraulic_valve_bank_l', makeRoundedBox(0.24 * S, 0.18 * S, 0.30 * S, 0.02 * S, 2, 2.5), matTrim);
    valveBank.position.set(L.width * 0.46, L.chassisTopY - 0.04 * S, L.bodyFrontZ - 0.32 * S);
    chassisPivot.add(hydTank, valveBank);
    for (let i = 0; i < 3; i++) {
        makeStrutBetween(`valve_lever_${i + 1}`, [L.width * 0.52, L.chassisTopY + 0.02 * S, L.bodyFrontZ - 0.40 * S + i * 0.08 * S], [L.width * 0.58, L.chassisTopY + 0.20 * S, L.bodyFrontZ - 0.40 * S + i * 0.08 * S], 0.012 * S, matChrome, { parent: chassisPivot });
    }

    // Under-chassis side equipment between front and rear axles (Fuel Tank +X, Battery/Air Tanks -X)
    const sideEquipZ = (L.frontAxleZ + (L.isThreeAxle ? L.midAxleZ : L.rearAxleZ)) * 0.5;
    const fuelTank = makeMesh('side_fuel_tank_l', bakeConvexEdgeHighlight(makeRoundedBox(0.38 * S, 0.36 * S, 0.86 * S, 0.05 * S, 2, 2.4)), matChrome);
    fuelTank.position.set(L.width * 0.38, L.groundClearance + 0.32 * S, sideEquipZ);
    const batteryBox = makeMesh('side_battery_box_r', bakeConvexEdgeHighlight(makeRoundedBox(0.36 * S, 0.34 * S, 0.68 * S, 0.028 * S, 2, 2.5)), matTrim);
    batteryBox.position.set(-L.width * 0.38, L.groundClearance + 0.32 * S, sideEquipZ);
    chassisPivot.add(fuelTank, batteryBox);

    // ---- Articulated Rear Tailgate & Compactor Hopper Assembly ----
    const tailgatePivotY = L.bodyTopY - 0.08 * S;
    const tailgatePivotZ = L.bodyRearZ + 0.04 * S;
    const tailgatePivot = markNamedPart(mountPivotAtLocal('tailgate_pivot', chassisPivot, [0, tailgatePivotY, tailgatePivotZ], {
        role: 'tailgate_hinge', order: 'XYZ', axes: ['x'], limitsDeg: { x: [0, 58] }, defaultOpenRatio: openAmount
    }));
    const tailgateHost = makeOffsetGroup(tailgatePivot, 'tailgate_offset', { rot: [openAmount * 0.62, 0, 0] });

    // Hinge knuckles spanning compactor body to tailgate
    for (const sgn of [-1, 1]) {
        const hinge = makeMesh(`tailgate_hinge_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.14 * S, 0.16 * S, 0.22 * S, 0.02 * S, 2, 2.5), matHydraulic);
        hinge.position.set(sgn * 0.72 * S, tailgatePivotY, tailgatePivotZ);
        chassisPivot.add(hinge);
    }

    // Sloped rear tailgate cheeks & hopper trough (in tailgateHost local space: hinge at [0, 0, 0], body extends -Y and -Z)
    const tgH = L.bodyTopY - L.bodyBotY;
    const cheekProfile = [
        [0, 0.06 * S],
        [-0.36 * S, 0.04 * S],
        [-0.94 * S, -0.56 * S],
        [-1.08 * S, -tgH + 0.14 * S],
        [-0.78 * S, -tgH - 0.12 * S],
        [0.02 * S, -tgH - 0.10 * S]
    ];
    const cheekGeo = makeBeveledExtrude(cheekProfile, 0.18 * S, 0.022 * S, { axis: 'x', cornerRadius: 0.05 * S, bevelSegments: 2 });
    for (const sgn of [-1, 1]) {
        const cheek = makeMesh(`tailgate_cheek_${sgn > 0 ? 'l' : 'r'}`, bakeConvexEdgeHighlight(cheekGeo), matBody);
        cheek.position.set(sgn * (bHalfW - 0.09 * S), 0, 0);
        tailgateHost.add(cheek);
    }
    cheekGeo.dispose();

    const hopperTopHood = makeMesh('tailgate_upper_hood', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.96, 0.18 * S, 0.88 * S, 0.03 * S, 2, 2.4)), matBody);
    hopperTopHood.position.set(0, -0.26 * S, -0.44 * S);
    hopperTopHood.rotation.x = 0.62;

    const hopperBackWall = makeMesh('tailgate_inner_wall', makeRoundedBox(L.width * 0.84, tgH * 0.72, 0.14 * S, 0.02 * S, 2, 2.5), matHopperInner);
    hopperBackWall.position.set(0, -tgH * 0.44, -0.18 * S);

    const hopperTrough = markNamedPart(makeMesh('hopper_loading_trough', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.94, 0.34 * S, 0.96 * S, 0.032 * S, 2, 2.4)), matBody));
    hopperTrough.position.set(0, -tgH + 0.04 * S, -0.52 * S);

    const hopperSill = makeMesh('hopper_loading_sill', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.96, 0.12 * S, 0.18 * S, 0.02 * S, 2, 2.5)), matStripe);
    hopperSill.position.set(0, -tgH + 0.24 * S, -0.96 * S);
    tailgateHost.add(hopperTopHood, hopperBackWall, hopperTrough, hopperSill);

    // Hazard chevron decal on rear tailgate trough
    const hazardPlate = makeMesh('rear_hazard_plate', makeRoundedBox(L.width * 0.78, 0.22 * S, 0.03 * S, 0.008 * S, 1, 2.5), matTrim);
    hazardPlate.position.set(0, -tgH + 0.02 * S, -1.01 * S);
    tailgateHost.add(hazardPlate);
    mountSurfaceDecal('decal_tailgate_hazard', hazardPlate, decalHazardMat, [L.width * 0.74, 0.19 * S], {
        face: '-z', surfaceOffset: 0.0045, conformToSurface: 'auto'
    });

    // Articulated Internal Compactor Sweep Blade inside the Hopper
    const bladePivot = markNamedPart(mountPivotAtLocal('compactor_blade_pivot', tailgateHost, [0, -tgH * 0.46, -0.42 * S], {
        role: 'compactor_sweep', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-48, 22] }
    }));
    const bladeHost = makeOffsetGroup(bladePivot, 'compactor_blade_offset', { rot: [-0.28 + openAmount * 0.35, 0, 0] });
    const sweepBlade = makeMesh('compactor_sweep_blade', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.78, 0.48 * S, 0.12 * S, 0.02 * S, 2, 2.5)), matHydraulic);
    sweepBlade.position.set(0, -0.26 * S, -0.14 * S);
    const sweepEdge = makeMesh('compactor_blade_lip', makeRoundedBox(L.width * 0.76, 0.08 * S, 0.16 * S, 0.012 * S, 1, 2.5), matChrome);
    sweepEdge.position.set(0, -0.50 * S, -0.18 * S);
    bladeHost.add(sweepBlade, sweepEdge);

    // Rear Work Floodlights, Taillights & Warning Beacons on Tailgate
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const workLamp = makeMesh(`rear_worklight_${tag}`, makeRoundedBox(0.18 * S, 0.11 * S, 0.09 * S, 0.016 * S, 1, 2.5), matTrim);
        workLamp.position.set(sgn * 0.68 * S, -0.02 * S, -0.34 * S);
        const workLens = makeMesh(`rear_worklight_lens_${tag}`, makeRoundedBox(0.13 * S, 0.07 * S, 0.025 * S, 0.008 * S, 1, 2.5), matHeadlight, false);
        workLens.position.set(sgn * 0.68 * S, -0.02 * S, -0.39 * S);

        const tlHousing = makeMesh(`rear_taillight_box_${tag}`, makeRoundedBox(0.16 * S, 0.32 * S, 0.08 * S, 0.014 * S, 1, 2.5), matTrim);
        tlHousing.position.set(sgn * (bHalfW - 0.10 * S), -tgH + 0.48 * S, -0.96 * S);
        const tlRed = makeMesh(`rear_taillight_red_${tag}`, makeRoundedBox(0.11 * S, 0.12 * S, 0.028 * S, 0.008 * S, 1, 2.5), matTaillight, false);
        tlRed.position.set(sgn * (bHalfW - 0.10 * S), -tgH + 0.55 * S, -1.01 * S);
        const tlAmber = makeMesh(`rear_taillight_amber_${tag}`, makeRoundedBox(0.11 * S, 0.10 * S, 0.028 * S, 0.008 * S, 1, 2.5), matBeacon, false);
        tlAmber.position.set(sgn * (bHalfW - 0.10 * S), -tgH + 0.40 * S, -1.01 * S);
        tailgateHost.add(workLamp, workLens, tlHousing, tlRed, tlAmber);
    }

    // Optional Rear Hydraulic Bin-Lifter Comb + Crew Standing Steps & Grab Handles
    if (L.hasBinLifter) {
        const lifterPivot = markNamedPart(mountPivotAtLocal('bin_lifter_pivot', tailgateHost, [0, -tgH - 0.02 * S, -0.98 * S], {
            role: 'bin_lifter', order: 'XYZ', axes: ['x'], limitsDeg: { x: [0, 115] }
        }));
        const lifterHost = makeOffsetGroup(lifterPivot, 'bin_lifter_offset', { rot: [openAmount * 0.85, 0, 0] });
        const combBar = makeMesh('bin_lifter_comb', bakeConvexEdgeHighlight(makeRoundedBox(1.24 * S, 0.12 * S, 0.12 * S, 0.016 * S, 2, 2.5)), matStripe);
        combBar.position.set(0, 0.18 * S, -0.14 * S);
        lifterHost.add(combBar);
        for (const sgn of [-1, 1]) {
            const arm = makeMesh(`bin_lifter_arm_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.09 * S, 0.32 * S, 0.10 * S, 0.014 * S, 1, 2.5), matHydraulic);
            arm.position.set(sgn * 0.46 * S, 0.06 * S, -0.08 * S);
            const hook = makeMesh(`bin_lifter_hook_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.08 * S, 0.14 * S, 0.14 * S, 0.012 * S, 1, 2.5), matTrim);
            hook.position.set(sgn * 0.46 * S, 0.24 * S, -0.20 * S);
            lifterHost.add(arm, hook);

            // Rear crew footboards & vertical grab rails on tailgate corners
            const step = makeMesh(`crew_rear_step_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.34 * S, 0.06 * S, 0.34 * S, 0.012 * S, 1, 2.5), matChrome);
            step.position.set(sgn * (bHalfW - 0.08 * S), -tgH - 0.14 * S, -0.66 * S);
            tailgateHost.add(step);
            makeStrutBetween(`crew_grab_rail_${sgn > 0 ? 'l' : 'r'}`, [sgn * (bHalfW + 0.04 * S), -tgH + 0.10 * S, -0.78 * S], [sgn * (bHalfW + 0.04 * S), -tgH + 0.96 * S, -0.68 * S], 0.018 * S, matStripe, { parent: tailgateHost });
        }
    }

    // Dual Telescoping Hydraulic Lift Pistons bridging Compactor Body -> Articulated Tailgate
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        buildTelescopingPiston(
            `tailgate_piston_${tag}`,
            chassisPivot, [sgn * (bHalfW + 0.06 * S), L.bodyTopY - 0.56 * S, L.bodyRearZ + 0.72 * S],
            tailgateHost, [sgn * (bHalfW + 0.04 * S), -0.44 * S, -0.34 * S],
            [0.046 * S, 0.028 * S],
            { cylinder: matHydraulic, rod: matChrome },
            { maxStrokeRatio: 2.2 }
        );
    }

    // ---- Axles, Heavy Mudguards, Steerable Front Wheels & Driven Rear Wheels ----
    const flareGeo = new THREE.TorusGeometry(L.rWheel + 0.055 * S, 0.042 * S, 6, 14, Math.PI);
    flareGeo.rotateY(Math.PI * 0.5);
    const axleEntries = [
        ['f', L.frontAxleZ, true],
        ...(L.isThreeAxle ? [['m', L.midAxleZ, false]] : []),
        ['r', L.rearAxleZ, false]
    ];
    for (const [axleTag, zPos, canSteer] of axleEntries) {
        makeStrutBetween(`axle_shaft_${axleTag}`, [-L.trackHalfW, L.rWheel, zPos], [L.trackHalfW, L.rWheel, zPos], 0.058 * S, matTrim, { parent: chassisPivot });
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const flare = makeMesh(`fender_flare_${axleTag}${side}`, flareGeo, matTrim);
            flare.position.set(sgn * (L.width * 0.49), L.rWheel, zPos);
            chassisPivot.add(flare);

            const host = canSteer
                ? mountPivotAtLocal(`steer_${axleTag}${side}_pivot`, chassisPivot, [sgn * L.trackHalfW, L.rWheel, zPos], { role: 'wheel_steer', axes: ['y'], limitsDeg: { y: [-34, 34] } })
                : chassisPivot;
            const wPivot = mountPivotAtLocal(`wheel_${axleTag}${side}_pivot`, host, canSteer ? [0, 0, 0] : [sgn * L.trackHalfW, L.rWheel, zPos], { role: 'wheel_roll', axes: ['x'], limitsDeg: { x: [-360, 360] } });
            buildVehicleWheel(`wheel_${axleTag}${side}`, wPivot, { scale: S, wheelR: L.rWheel, tireW: L.tireW, side, spokeCount: 6 }, { tire: matTire, rim: matRim, rotor: matRotor, caliper: matCaliper });
        }
    }
    flareGeo.dispose();

    // Rear heavy rubber mudflaps behind the rearmost axle
    for (const sgn of [-1, 1]) {
        const flap = makeMesh(`rear_mudflap_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(L.tireW * 1.15, 0.36 * S, 0.03 * S, 0.006 * S, 1, 2.5), matTire);
        flap.position.set(sgn * L.trackHalfW, L.groundClearance + 0.08 * S, L.rearAxleZ - L.rWheel - 0.12 * S);
        chassisPivot.add(flap);
    }

    // ---- Sockets & Analytical Colliders ----
    addSocket('driver_seat', chassisPivot, interior?.driverSeatPos || [0.42 * S, L.chassisTopY + 0.32 * S, (L.doorFrontZ + L.doorRearZ) * 0.5 - 0.12 * S], [0, 0, 0], { accepts: ['character_driver'] });
    addSocket('cargo_hopper', tailgateHost, [0, -tgH + 0.36 * S, -0.58 * S], [0, Math.PI, 0], { accepts: ['pickup', 'prop_small'] });
    addSocket('roof_mount', chassisPivot, [0, L.bodyTopY + 0.06 * S, (L.bodyFrontZ + L.bodyRearZ) * 0.5], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addAutoCollider(chassisPivot, { name: 'col_truck_chassis', type: 'box', parentNode: chassisPivot, layer: 'vehicle' });
    addAutoCollider(tailgateHost, { name: 'col_truck_tailgate', type: 'box', parentNode: tailgateHost, layer: 'vehicle' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, subArchetype: meta.subArchetype,
        rigClass: meta.rigClass, pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only',
        rigMetrics: {
            wheelRadius: Number(L.rWheel.toFixed(4)),
            wheelbase: Number((L.frontAxleZ - L.rearAxleZ).toFixed(4))
        }
    });
}