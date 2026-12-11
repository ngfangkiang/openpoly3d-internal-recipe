// Asset: urban_garbage_truck | Pack: vehicle_pack | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16A_wheeled_aircraft | Rig: wheeled_vehicle | Cab-Over Municipal Compactor
// Features: Arch-cutout COE cab, openable doors + mirrors + interior, hinged hopper tailgate + telescoping pistons, 2/3-axle toggle

export const meta = {
    id: 'urban_garbage_truck',
    name: 'Urban Garbage Truck',
    pack: 'vehicle_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.1, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['driveable_vehicle', 'openable_doors', 'articulated_tailgate'],
    sceneTags: ['vehicle', 'truck', 'garbage_truck', 'sanitation', 'urban', 'municipal', 'stylized_hero'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'municipal_green', options: ['municipal_green', 'recycle_blue', 'civic_white'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bodyLength: { type: 'number', group: 'proportion', default: 5.6, min: 5.0, max: 6.2, step: 0.2 },
        axleCount: { type: 'select', group: 'structure', default: '3_axle', options: ['2_axle', '3_axle'] },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Municipal 3-Axle', values: { colorway: 'municipal_green', accentColor: '', bodyLength: 5.6, axleCount: '3_axle', openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact 2-Axle', values: { colorway: 'recycle_blue', accentColor: '', bodyLength: 5.0, axleCount: '2_axle', openAmount: 0.0, nightMode: false, scale: 0.9 } },
        grand_max: { label: 'Heavy Dump Open', values: { colorway: 'civic_white', accentColor: '', bodyLength: 6.2, axleCount: '3_axle', openAmount: 0.8, nightMode: false, scale: 1.1 } },
        night_or_state: { label: 'Night Shift Crew', values: { colorway: 'municipal_green', accentColor: '#FF9E2C', bodyLength: 5.8, axleCount: '3_axle', openAmount: 0.0, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Recycle Loader Open', values: { colorway: 'recycle_blue', accentColor: '#00E5FF', bodyLength: 5.2, axleCount: '2_axle', openAmount: 0.5, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['urban_recycling_dumpster', 'municipal_street_sweeper', 'city_asphalt_road_straight', 'sanitation_worker_chibi'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, lodSeg,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeOffsetGroup, mountPivotAtLocal,
        makeWheelWellChassis, buildVehicleGreenhouse, buildArticulatedVehicleDoor,
        buildVehicleSideMirror, buildVehicleWheel, buildVehicleInterior,
        buildTelescopingPiston,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile,
        makeTaperedTube, makeStrutBetween, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['municipal_green', 'recycle_blue', 'civic_white'], 'municipal_green');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bodyLength = clamp(options.bodyLength, 5.0, 6.2, 5.6);
    const axleCount = pick(options.axleCount, ['2_axle', '3_axle'], '3_axle');
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, bodyLength, axleCount, openAmount, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        municipal_green: { cab: '#3B8C5A', comp: '#EEF5FB', stripe: '#2E6F40', trim: '#2A3038', rim: '#BCC6D1', caliper: '#D4A24C', beacon: '#FF9E2C', head: '#FFF3D6' },
        recycle_blue: { cab: '#2F6FD6', comp: '#EEF5FB', stripe: '#1E4E9E', trim: '#262C35', rim: '#C4CFD9', caliper: '#FF9E2C', beacon: '#00E5FF', head: '#E8F7FF' },
        civic_white: { cab: '#EEF5FB', comp: '#D9E4EC', stripe: '#3B8C5A', trim: '#2E343E', rim: '#B8C4D0', caliper: '#C93B4B', beacon: '#FF9E2C', head: '#FFF6E5' }
    };
    const pal = PALETTES[colorway] || PALETTES.municipal_green;
    const beaconHex = resolveHex(accentColor, pal.beacon);
    const isTandem = axleCount === '3_axle';

    const totalLen = bodyLength * S;
    const cabFrontZ = totalLen * 0.5;
    const cabLen = 1.62 * S;
    const cabRearZ = cabFrontZ - cabLen;
    const compFrontZ = cabRearZ - 0.14 * S;
    const compRearZ = -totalLen * 0.5 + 0.96 * S;

    const L = strictLayout({
        S,
        length: totalLen,
        cabW: 2.04 * S,
        compW: 2.16 * S,
        groundClearance: 0.32 * S,
        rWheel: 0.44 * S,
        tireW: 0.30 * S,
        trackHalfW: 0.88 * S,
        cabFrontZ,
        cabRearZ,
        cabLen,
        cabCenterZ: (cabFrontZ + cabRearZ) * 0.5,
        doorFrontZ: cabFrontZ - 0.18 * S,
        doorRearZ: cabRearZ + 0.22 * S,
        doorBotY: 0.98 * S,
        beltlineY: 1.54 * S,
        roofY: 2.34 * S,
        compFrontZ,
        compRearZ,
        compLen: compFrontZ - compRearZ,
        compBotY: 1.04 * S,
        compTopY: 2.68 * S,
        frontAxleZ: cabFrontZ - 0.88 * S,
        rearAxle1Z: isTandem ? (-totalLen * 0.5 + 2.02 * S) : (-totalLen * 0.5 + 1.48 * S),
        rearAxle2Z: -totalLen * 0.5 + 1.02 * S,
        isTandem: isTandem ? 1 : 0,
        smooth: roleProfile.smoothness || 2.35
    });

    const matCab = makeMat('mat_truck_cab', 'primary_surface', { color: pal.cab, roughness: 0.26, metalness: 0.12, hdrClearcoat: 0.72, weathering: 'subtle' });
    const matComp = makeMat('mat_truck_compactor', 'primary_surface', { color: pal.comp, roughness: 0.32, metalness: 0.10, hdrClearcoat: 0.55, microKind: 'panel_lines', weathering: 'subtle' });
    const matStripe = makeMat('mat_truck_stripe', 'secondary_trim', { color: pal.stripe, roughness: 0.38, metalness: 0.08 });
    const matTrim = makeMat('mat_truck_trim', 'secondary_trim', { color: pal.trim, roughness: 0.80, metalness: 0.06, microKind: 'rubber' });
    const matFrame = makeMat('mat_truck_frame', 'metal_hardware', { color: '#3A414A', roughness: 0.52, metalness: 0.46, hdrMetalness: 0.78 });
    const matChrome = makeMat('mat_truck_chrome', 'metal_hardware', { color: '#D4DEE8', roughness: 0.18, metalness: 0.58, hdrMetalness: 0.94 });
    const matSafety = makeMat('mat_truck_safety', 'cloth_accent', { color: '#F2B705', roughness: 0.44, metalness: 0.06 });
    const matTire = makeMat('mat_truck_tire', 'secondary_trim', { color: '#1F232A', roughness: 0.88, metalness: 0.02, microKind: 'rubber', aoAxis: 'radial_x' });
    const matRim = makeMat('mat_truck_rim', 'metal_hardware', { color: pal.rim, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, aoAxis: 'radial_x' });
    const matRotor = makeMat('mat_truck_rotor', 'metal_hardware', { color: '#68707C', roughness: 0.36, metalness: 0.52, hdrMetalness: 0.84, aoAxis: 'radial_x' });
    const matCaliper = makeMat('mat_truck_caliper', 'primary_surface', { color: pal.caliper, roughness: 0.28, metalness: 0.18, aoAxis: 'radial_x' });
    const matGlass = makeMat('mat_truck_glass', 'glass_clear', { color: '#8FD3F4', roughness: 0.09, metalness: 0.14, transparent: true, opacity: 0.54, side: THREE.FrontSide, depthWrite: false });
    const matHeadLight = makeMat('mat_truck_headlight', 'emissive_core', {
        color: pal.head, roughness: 0.12, metalness: 0.05,
        emissive: pal.head, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: pal.head, dayEmissiveIntensity: 0.28, nightEmissive: pal.head, nightEmissiveIntensity: 1.55, nightUseAccent: false
    });
    const matBeacon = makeMat('mat_truck_beacon', 'emissive_core', {
        color: beaconHex, roughness: 0.14, metalness: 0.05,
        emissive: beaconHex, emissiveIntensity: nightMode ? 1.65 : 0.35,
        dayEmissive: beaconHex, dayEmissiveIntensity: 0.35, nightEmissive: beaconHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });
    const matTailLight = makeMat('mat_truck_taillight', 'emissive_core', {
        color: '#FF2A3C', roughness: 0.14, metalness: 0.05,
        emissive: '#FF2A3C', emissiveIntensity: nightMode ? 1.45 : 0.25,
        dayEmissive: '#FF2A3C', dayEmissiveIntensity: 0.25, nightEmissive: '#FF2A3C', nightEmissiveIntensity: 1.45, nightUseAccent: false
    });

    const sideDecalMat = makeCanvasDecal('mat_decal_sanitation', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = pal.stripe;
        ctx.fillRect(0, h * 0.62, w, h * 0.22);
        ctx.fillStyle = '#F2B705';
        ctx.fillRect(0, h * 0.84, w, h * 0.07);
        ctx.strokeStyle = pal.cab;
        ctx.lineWidth = 14;
        ctx.beginPath();
        ctx.arc(w * 0.16, h * 0.34, h * 0.20, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = pal.cab;
        ctx.font = 'bold 42px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('ECO', w * 0.16, h * 0.34, w * 0.20);
        ctx.fillStyle = '#252B33';
        ctx.font = 'bold 64px sans-serif';
        ctx.textAlign = 'left';
        ctx.fillText('CLEAN CITY', w * 0.31, h * 0.30, w * 0.64);
        ctx.fillStyle = '#FFFFFF';
        ctx.font = 'bold 34px sans-serif';
        ctx.fillText('MUNICIPAL SANITATION · UNIT 04', w * 0.06, h * 0.73, w * 0.88);
    }, { width: 512, height: 256, roughness: 0.36, metalness: 0.04, transparent: true });

    const hazardDecalMat = makeCanvasDecal('mat_decal_hazard', (ctx, w, h) => {
        ctx.fillStyle = '#F2B705';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#22262C';
        for (let i = -4; i < 12; i++) {
            ctx.beginPath();
            ctx.moveTo(i * 64, h);
            ctx.lineTo(i * 64 + 34, h);
            ctx.lineTo(i * 64 + 74, 0);
            ctx.lineTo(i * 64 + 40, 0);
            ctx.closePath();
            ctx.fill();
        }
        ctx.fillStyle = '#22262C';
        ctx.fillRect(w * 0.24, h * 0.18, w * 0.52, h * 0.64);
        ctx.fillStyle = '#FFF6E5';
        ctx.font = 'bold 46px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('KEEP CLEAR', w * 0.5, h * 0.52, w * 0.48);
    }, { width: 512, height: 128, roughness: 0.42, metalness: 0.04, transparent: true });

    const roofDecalMat = makeCanvasDecal('mat_decal_roof_id', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = pal.stripe;
        ctx.fillRect(w * 0.08, h * 0.15, w * 0.84, h * 0.70);
        ctx.fillStyle = '#FFFFFF';
        ctx.font = 'bold 96px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('SAN-04', w * 0.5, h * 0.52, w * 0.76);
    }, { width: 512, height: 256, roughness: 0.40, metalness: 0.04, transparent: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.municipal_green;
        const bx = rHex(applied.accentColor, p.beacon);
        if (matByName.mat_truck_cab) matByName.mat_truck_cab.color.set(p.cab);
        if (matByName.mat_truck_compactor) matByName.mat_truck_compactor.color.set(p.comp);
        if (matByName.mat_truck_stripe) matByName.mat_truck_stripe.color.set(p.stripe);
        if (matByName.mat_truck_rim) matByName.mat_truck_rim.color.set(p.rim);
        if (matByName.mat_truck_caliper) matByName.mat_truck_caliper.color.set(p.caliper);
        if (matByName.mat_truck_beacon) {
            matByName.mat_truck_beacon.color.set(bx);
            setDayEmissive(matByName.mat_truck_beacon, bx, 0.35);
            setNightEmissive(matByName.mat_truck_beacon, bx, 1.65);
        }
        if (matByName.mat_truck_headlight) {
            matByName.mat_truck_headlight.color.set(p.head);
            setDayEmissive(matByName.mat_truck_headlight, p.head, 0.28);
            setNightEmissive(matByName.mat_truck_headlight, p.head, 1.55);
        }
    });

    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, 0, 0], {
        role: 'vehicle_chassis', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-5, 5], z: [-5, 5] }
    }));

    // 1. Cab-Over-Engine Lower Chassis with Front Wheel-Well Cutouts & Door Apertures
    const cabChassisGeo = makeWheelWellChassis({
        length: L.cabLen, width: L.cabW, groundClearance: L.groundClearance, beltlineY: L.beltlineY,
        hoodSlopeDrop: 0.08 * S, hoodLength: 0.24 * S, trunkSlopeDrop: 0.0, trunkLength: 0.06 * S,
        doorCutout: { zRear: L.doorRearZ - L.cabCenterZ, zFront: L.doorFrontZ - L.cabCenterZ, botY: L.doorBotY },
        axles: [{ z: L.frontAxleZ - L.cabCenterZ, wheelRadius: L.rWheel, clearance: 0.062 * S, tireWidth: L.tireW }]
    });
    const cabLowerMesh = markNamedPart(makeMesh('cab_lower_chassis', cabChassisGeo, matCab));
    cabLowerMesh.position.set(0, 0, L.cabCenterZ);
    chassisPivot.add(cabLowerMesh);
    cabChassisGeo.dispose();

    // Heavy Steel Ladder Frame Rails & Crossmembers
    const railLen = L.compFrontZ - L.compRearZ + 0.52 * S;
    const railCenterZ = (L.compFrontZ + L.compRearZ) * 0.5 + 0.14 * S;
    const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.24 * S, railLen, 0.018 * S, 2, 2.5));
    for (const sgn of [-1, 1]) {
        const rail = makeMesh(`chassis_rail_${sgn > 0 ? 'l' : 'r'}`, railGeo, matFrame);
        rail.position.set(sgn * 0.44 * S, 0.72 * S, railCenterZ);
        chassisPivot.add(rail);
    }
    railGeo.dispose();

    const crossGeo = makeRoundedBox(0.92 * S, 0.16 * S, 0.16 * S, 0.016 * S, 1, 2.5);
    for (const [idx, zFrac] of [0.18, 0.52, 0.86].entries()) {
        const xm = makeMesh(`chassis_crossmember_${idx}`, crossGeo, matFrame);
        xm.position.set(0, 0.72 * S, L.compRearZ + L.compLen * zFrac);
        chassisPivot.add(xm);
    }
    crossGeo.dispose();

    // Front Heavy Bumper, Recessed Grille, Tow Hooks & Headlights
    const bumper = makeMesh('front_bumper', bakeConvexEdgeHighlight(makeRoundedBox(L.cabW + 0.08 * S, 0.30 * S, 0.24 * S, 0.03 * S, 2, 2.4)), matTrim);
    bumper.position.set(0, L.groundClearance + 0.18 * S, L.cabFrontZ + 0.06 * S);
    const grille = makeMesh('front_grille', makeRecessedPanel(L.cabW * 0.68, 0.48 * S, 0.09 * S, 0.032 * S, 0.048 * S, 0.01 * S), matTrim);
    grille.position.set(0, L.beltlineY - 0.36 * S, L.cabFrontZ + 0.01 * S);
    chassisPivot.add(bumper, grille);

    const slatGeo = makeRoundedBox(L.cabW * 0.60, 0.036 * S, 0.036 * S, 0.008 * S, 1, 2.6);
    for (const [idx, dy] of [-0.14, 0, 0.14].entries()) {
        const slat = makeMesh(`grille_slat_${idx}`, slatGeo, matChrome);
        slat.position.set(0, L.beltlineY - 0.36 * S + dy * S, L.cabFrontZ + 0.028 * S);
        chassisPivot.add(slat);
    }
    slatGeo.dispose();

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const hlBezel = makeMesh(`headlight_bezel_${tag}`, makeRecessedPanel(0.32 * S, 0.18 * S, 0.08 * S, 0.022 * S, 0.036 * S, 0.008 * S), matTrim);
        hlBezel.position.set(sgn * 0.72 * S, L.groundClearance + 0.46 * S, L.cabFrontZ + 0.02 * S);
        const hlLens = makeMesh(`headlight_lens_${tag}`, makeRoundedBox(0.24 * S, 0.10 * S, 0.028 * S, 0.01 * S, 1, 2.6), matHeadLight, false);
        hlLens.position.set(sgn * 0.72 * S, L.groundClearance + 0.46 * S, L.cabFrontZ + 0.046 * S);
        const towHook = makeMesh(`tow_hook_${tag}`, makeRoundedBox(0.08 * S, 0.10 * S, 0.12 * S, 0.016 * S, 1, 2.5), matSafety);
        towHook.position.set(sgn * 0.56 * S, L.groundClearance + 0.12 * S, L.cabFrontZ + 0.16 * S);
        const step = makeMesh(`cab_step_${tag}`, makeRoundedBox(0.18 * S, 0.06 * S, 0.36 * S, 0.012 * S, 1, 2.5), matChrome);
        step.position.set(sgn * (L.cabW * 0.5 - 0.04 * S), L.groundClearance + 0.24 * S, L.cabRearZ + 0.26 * S);
        chassisPivot.add(hlBezel, hlLens, towHook, step);
    }

    // 2. Cab Greenhouse, Openable Doors, Side Mirrors & LHD Interior
    const gh = buildVehicleGreenhouse('cab_greenhouse', chassisPivot, {
        scale: S, beltlineY: L.beltlineY, roofY: L.roofY,
        cabinHalfW: L.cabW * 0.47, roofHalfW: L.cabW * 0.42,
        frontBotZ: L.cabFrontZ - 0.10 * S, frontTopZ: L.cabFrontZ - 0.26 * S,
        rearBotZ: L.cabRearZ + 0.08 * S, rearTopZ: L.cabRearZ + 0.14 * S,
        openableFrontDoors: true, doorFrontZ: L.doorFrontZ, doorRearZ: L.doorRearZ
    }, { body: matCab, trim: matTrim, glass: matGlass });

    for (const side of ['l', 'r']) {
        const door = buildArticulatedVehicleDoor(side, chassisPivot, {
            scale: S, greenhouse: gh, doorFrontZ: L.doorFrontZ, doorRearZ: L.doorRearZ,
            doorBotY: L.doorBotY, beltlineY: L.beltlineY, bodyHalfW: L.cabW * 0.5,
            openAmount: openAmount * 0.72
        }, { body: matCab, trim: matTrim, interior: matTrim, glass: matGlass });
        buildVehicleSideMirror(side, door, { body: matCab, trim: matTrim, glass: matGlass }, { scale: S });
    }

    const interior = buildVehicleInterior(chassisPivot, {
        scale: S, width: L.cabW, groundClearance: L.doorBotY - 0.06 * S, beltlineY: L.beltlineY,
        doorFrontZ: L.doorFrontZ, seatZ: L.cabRearZ + 0.52 * S, hudColor: beaconHex
    }, { trim: matTrim });

    // Cab Roof Visor, Twin Amber Beacons & Asymmetric Air Horn (+X)
    const visor = makeMesh('cab_roof_visor', bakeConvexEdgeHighlight(makeRoundedBox(L.cabW * 0.84, 0.075 * S, 0.28 * S, 0.018 * S, 2, 2.5)), matTrim);
    visor.position.set(0, L.roofY + 0.01 * S, L.cabFrontZ - 0.14 * S);
    visor.rotation.x = 0.22;
    chassisPivot.add(visor);

    const beaconBaseGeo = makeLatheProfile([[0, 0], [0.095 * S, 0], [0.095 * S, 0.05 * S], [0.075 * S, 0.06 * S], [0, 0.06 * S]], lodSeg(12));
    const beaconDomeGeo = makeLatheProfile([[0, 0], [0.072 * S, 0], [0.072 * S, 0.08 * S], [0.058 * S, 0.115 * S], [0, 0.125 * S]], lodSeg(12));
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const bBase = makeMesh(`roof_beacon_base_${tag}`, beaconBaseGeo, matTrim);
        bBase.position.set(sgn * 0.56 * S, L.roofY + 0.02 * S, L.cabCenterZ + 0.14 * S);
        const bDome = makeMesh(`roof_beacon_dome_${tag}`, beaconDomeGeo, matBeacon, false);
        bDome.position.set(sgn * 0.56 * S, L.roofY + 0.075 * S, L.cabCenterZ + 0.14 * S);
        chassisPivot.add(bBase, bDome);
    }
    beaconBaseGeo.dispose();
    beaconDomeGeo.dispose();

    const hornGeo = makeLatheProfile([[0, 0], [0.028 * S, 0], [0.028 * S, 0.22 * S], [0.058 * S, 0.34 * S], [0.052 * S, 0.34 * S], [0, 0.31 * S]], lodSeg(10));
    hornGeo.rotateX(Math.PI * 0.5);
    const airHorn = makeMesh('cab_air_horn_l', hornGeo, matChrome);
    airHorn.position.set(0.32 * S, L.roofY + 0.08 * S, L.cabCenterZ - 0.08 * S);
    chassisPivot.add(airHorn);
    hornGeo.dispose();

    // 3. Asymmetric Chassis Mid-Section: Exhaust Stack (-X) vs Diesel Tank & Locker (+X)
    const stackPts = [
        [-0.78 * S, 0.68 * S, L.cabRearZ - 0.05 * S],
        [-0.94 * S, 0.88 * S, L.cabRearZ - 0.08 * S],
        [-0.96 * S, 2.15 * S, L.cabRearZ - 0.08 * S],
        [-0.96 * S, 2.66 * S, L.cabRearZ - 0.08 * S],
        [-1.02 * S, 2.82 * S, L.cabRearZ - 0.16 * S]
    ];
    const exhaustStack = makeMesh('exhaust_stack_r', makeTaperedTube(stackPts, 0.052 * S, lodSeg(14), lodSeg(10)), matChrome);
    const heatShield = makeMesh('exhaust_shield_r', makeRoundedBox(0.15 * S, 1.12 * S, 0.16 * S, 0.03 * S, 2, 2.4), matFrame);
    heatShield.position.set(-0.95 * S, 1.62 * S, L.cabRearZ - 0.08 * S);
    const hydTank = makeMesh('hydraulic_tank_r', bakeConvexEdgeHighlight(makeRoundedBox(0.38 * S, 0.42 * S, 0.62 * S, 0.04 * S, 2, 2.4)), matTrim);
    hydTank.position.set(-0.74 * S, 0.72 * S, L.compFrontZ - 0.46 * S);

    const fuelTankGeo = makeLatheProfile([[0, -0.44 * S], [0.22 * S, -0.42 * S], [0.22 * S, 0.42 * S], [0, 0.44 * S]], lodSeg(12));
    fuelTankGeo.rotateX(Math.PI * 0.5);
    const fuelTank = makeMesh('diesel_fuel_tank_l', fuelTankGeo, matChrome);
    fuelTank.position.set(0.76 * S, 0.68 * S, L.compFrontZ - 0.52 * S);
    fuelTankGeo.dispose();

    const strapGeo = makeRoundedBox(0.46 * S, 0.46 * S, 0.06 * S, 0.015 * S, 1, 2.4);
    for (const [idx, dz] of [-0.24, 0.24].entries()) {
        const strap = makeMesh(`fuel_strap_l_${idx}`, strapGeo, matTrim);
        strap.position.set(0.76 * S, 0.68 * S, L.compFrontZ - 0.52 * S + dz * S);
        chassisPivot.add(strap);
    }
    strapGeo.dispose();
    chassisPivot.add(exhaustStack, heatShield, hydTank, fuelTank);

    // 4. Primary Compactor Body, Structural Ribs, Side Service Bays & 512px Liveries
    const compH = L.compTopY - L.compBotY;
    const compCenterY = (L.compTopY + L.compBotY) * 0.5;
    const compCenterZ = (L.compFrontZ + L.compRearZ) * 0.5;

    const compHull = markNamedPart(makeMesh(
        'compactor_hull',
        bakeConvexEdgeHighlight(makeRoundedBox(L.compW, compH, L.compLen, 0.09 * S, 2, L.smooth, 0.96)),
        matComp
    ));
    compHull.position.set(0, compCenterY, compCenterZ);
    chassisPivot.add(compHull);

    const ribGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.compW + 0.08 * S, compH + 0.06 * S, 0.11 * S, 0.022 * S, 2, 2.5));
    const ribCount = 4;
    for (let i = 0; i < ribCount; i++) {
        const frac = (i + 0.5) / ribCount;
        const rib = makeMesh(`compactor_rib_${i}`, ribGeo, matStripe);
        rib.position.set(0, compCenterY + 0.01 * S, L.compRearZ + L.compLen * frac);
        chassisPivot.add(rib);
    }
    ribGeo.dispose();

    // Recessed Side Hydraulic Service Bays (using upAxis: '+x' | '-x')
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const bay = makeMesh(`service_bay_${tag}`, makeRecessedPanel(0.08 * S, 0.42 * S, 0.56 * S, 0.03 * S, 0.04 * S, 0.01 * S, { upAxis: sgn > 0 ? '+x' : '-x' }), matTrim);
        bay.position.set(sgn * (L.compW * 0.5 + 0.01 * S), L.compBotY + 0.34 * S, L.compFrontZ - 0.42 * S);
        chassisPivot.add(bay);
    }

    // Top Loading Roof Hatch & Hydraulic Manifold Pipes
    const topHatch = makeMesh('compactor_top_hatch', bakeConvexEdgeHighlight(makeRoundedBox(1.18 * S, 0.11 * S, 0.92 * S, 0.028 * S, 2, 2.5)), matFrame);
    topHatch.position.set(0, L.compTopY + 0.045 * S, L.compFrontZ - 0.68 * S);
    chassisPivot.add(topHatch);

    for (const sgn of [-1, 1]) {
        const pipePts = [
            [sgn * 0.72 * S, L.compTopY + 0.04 * S, L.compFrontZ - 0.20 * S],
            [sgn * 0.72 * S, L.compTopY + 0.08 * S, compCenterZ],
            [sgn * 0.72 * S, L.compTopY + 0.06 * S, L.compRearZ + 0.06 * S]
        ];
        chassisPivot.add(makeMesh(`roof_hyd_pipe_${sgn > 0 ? 'l' : 'r'}`, makeTaperedTube(pipePts, 0.026 * S, lodSeg(10), lodSeg(8)), matChrome));
    }

    // 512px Decals on Compactor Sides & Roof
    mountSurfaceDecal('decal_sanitation_l', compHull, sideDecalMat, [L.compLen * 0.76, compH * 0.58], { face: '+x', surfaceOffset: 0.008 * S, offsetUV: [0, 0.12 * S], parent: chassisPivot });
    mountSurfaceDecal('decal_sanitation_r', compHull, sideDecalMat, [L.compLen * 0.76, compH * 0.58], { face: '-x', surfaceOffset: 0.008 * S, offsetUV: [0, 0.12 * S], parent: chassisPivot });
    mountSurfaceDecal('decal_roof_id', compHull, roofDecalMat, [1.18 * S, 0.58 * S], { face: '+y', surfaceOffset: 0.008 * S, offsetUV: [0, 0.56 * S], parent: chassisPivot });

    // 5. Articulated Rear Compactor Hopper Tailgate + Telescoping Hydraulic Pistons
    const tailgatePivot = markNamedPart(mountPivotAtLocal('tailgate_pivot', chassisPivot, [0, L.compTopY - 0.10 * S, L.compRearZ], {
        role: 'tailgate_hinge', order: 'XYZ', axes: ['x'], limitsDeg: { x: [0, 62] }, defaultOpenRatio: openAmount
    }));
    const tailgateHost = makeOffsetGroup(tailgatePivot, 'tailgate_offset', { rot: [openAmount * 0.92, 0, 0] });

    const hopperProfile = [
        [0.04 * S, 0.10 * S],
        [-0.36 * S, 0.06 * S],
        [-0.94 * S, -0.66 * S],
        [-1.00 * S, -1.48 * S],
        [-0.14 * S, -1.58 * S],
        [0.04 * S, -1.48 * S]
    ];
    const hopperGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(hopperProfile, L.compW * 0.96, 0.032 * S, { axis: 'x', cornerRadius: 0.05 * S, bevelSegments: 2 }));
    const hopperMesh = markNamedPart(makeMesh('tailgate_hopper_shell', hopperGeo, matComp));
    tailgateHost.add(hopperMesh);
    hopperGeo.dispose();

    const intakeBay = makeMesh('tailgate_intake_bay', makeRecessedPanel(L.compW * 0.78, 0.72 * S, 0.16 * S, 0.055 * S, 0.11 * S, 0.014 * S, { upAxis: '-z' }), matTrim);
    intakeBay.position.set(0, -1.06 * S, -0.94 * S);
    const packerBlade = makeMesh('compactor_packer_blade', bakeConvexEdgeHighlight(makeRoundedBox(L.compW * 0.72, 0.42 * S, 0.10 * S, 0.02 * S, 2, 2.5)), matSafety);
    packerBlade.position.set(0, -0.94 * S, -0.82 * S);
    packerBlade.rotation.x = 0.42;

    const hazardPanel = makeMesh('tailgate_hazard_panel', makeRoundedBox(L.compW * 0.84, 0.28 * S, 0.06 * S, 0.012 * S, 1, 2.5), matTrim);
    hazardPanel.position.set(0, -0.36 * S, -0.68 * S);
    hazardPanel.rotation.x = 0.64;

    const footPlate = makeMesh('rear_worker_footplate', bakeConvexEdgeHighlight(makeRoundedBox(L.compW * 0.88, 0.07 * S, 0.34 * S, 0.016 * S, 2, 2.5)), matFrame);
    footPlate.position.set(0, -1.56 * S, -0.96 * S);

    const rearBeacon = makeMesh('tailgate_work_beacon', makeRoundedBox(0.32 * S, 0.09 * S, 0.12 * S, 0.02 * S, 1, 2.5), matBeacon, false);
    rearBeacon.position.set(0, 0.12 * S, -0.26 * S);
    tailgateHost.add(intakeBay, packerBlade, hazardPanel, footPlate, rearBeacon);

    mountSurfaceDecal('decal_tailgate_hazard', hazardPanel, hazardDecalMat, [L.compW * 0.80, 0.24 * S], { face: '-z', surfaceOffset: 0.006 * S, parent: tailgateHost });

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const hingeKnuckle = makeMesh(`tailgate_hinge_${tag}`, makeRoundedBox(0.14 * S, 0.16 * S, 0.18 * S, 0.025 * S, 1, 2.5), matFrame);
        hingeKnuckle.position.set(sgn * (L.compW * 0.42), 0.06 * S, 0.02 * S);

        const grabPts = [
            [sgn * (L.compW * 0.46), -1.44 * S, -1.04 * S],
            [sgn * (L.compW * 0.46), -1.10 * S, -1.12 * S],
            [sgn * (L.compW * 0.46), -0.74 * S, -1.04 * S]
        ];
        const grabRail = makeMesh(`tailgate_grab_rail_${tag}`, makeTaperedTube(grabPts, 0.022 * S, lodSeg(10), lodSeg(8)), matSafety);

        const lifterArm = makeMesh(`bin_lifter_arm_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.08 * S, 0.46 * S, 0.16 * S, 0.018 * S, 1, 2.5)), matSafety);
        lifterArm.position.set(sgn * 0.42 * S, -1.34 * S, -1.06 * S);

        const tlBezel = makeMesh(`taillight_bezel_${tag}`, makeRecessedPanel(0.30 * S, 0.14 * S, 0.07 * S, 0.02 * S, 0.03 * S, 0.008 * S, { upAxis: '-z' }), matTrim);
        tlBezel.position.set(sgn * 0.76 * S, -1.44 * S, -0.99 * S);
        const tlLens = makeMesh(`taillight_lens_${tag}`, makeRoundedBox(0.22 * S, 0.08 * S, 0.024 * S, 0.008 * S, 1, 2.6), matTailLight, false);
        tlLens.position.set(sgn * 0.76 * S, -1.44 * S, -1.018 * S);

        tailgateHost.add(hingeKnuckle, grabRail, lifterArm, tlBezel, tlLens);

        buildTelescopingPiston(
            `tailgate_piston_${tag}`,
            chassisPivot, [sgn * (L.compW * 0.5 + 0.045 * S), L.compTopY - 0.66 * S, L.compRearZ + 0.62 * S],
            tailgateHost, [sgn * (L.compW * 0.5 + 0.045 * S), -0.34 * S, -0.26 * S],
            [0.042 * S, 0.024 * S],
            { cylinder: matSafety, rod: matChrome },
            { maxStrokeRatio: 2.3 }
        );
    }

    // 6. Axles, Wheels, Steer Pivots & Rear Mudguard Fenders
    const axleDefs = isTandem
        ? [['f', L.frontAxleZ, true], ['rm', L.rearAxle1Z, false], ['r', L.rearAxle2Z, false]]
        : [['f', L.frontAxleZ, true], ['r', L.rearAxle1Z, false]];

    const flareGeo = new THREE.TorusGeometry(L.rWheel + 0.068 * S, 0.045 * S, 6, lodSeg(14), Math.PI);
    flareGeo.rotateY(Math.PI * 0.5);
    const mudguardGeo = makeRoundedBox(L.tireW + 0.08 * S, 0.055 * S, (isTandem ? 1.98 : 1.02) * S, 0.016 * S, 1, 2.5);

    for (const sgn of [-1, 1]) {
        const rearMudZ = isTandem ? (L.rearAxle1Z + L.rearAxle2Z) * 0.5 : L.rearAxle1Z;
        const mudguard = makeMesh(`rear_mudguard_${sgn > 0 ? 'l' : 'r'}`, mudguardGeo, matTrim);
        mudguard.position.set(sgn * L.trackHalfW, L.rWheel * 2 + 0.095 * S, rearMudZ);
        chassisPivot.add(mudguard);
    }
    mudguardGeo.dispose();

    for (const [axleTag, zPos, canSteer] of axleDefs) {
        makeStrutBetween(`axle_shaft_${axleTag}`, [-L.trackHalfW, L.rWheel, zPos], [L.trackHalfW, L.rWheel, zPos], 0.055 * S, matFrame, { parent: chassisPivot });
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            if (canSteer) {
                const flare = makeMesh(`fender_flare_${axleTag}${side}`, flareGeo, matTrim);
                flare.position.set(sgn * (L.cabW * 0.5 + 0.014 * S), L.rWheel, zPos);
                chassisPivot.add(flare);
            }
            const host = canSteer
                ? mountPivotAtLocal(`steer_${axleTag}${side}_pivot`, chassisPivot, [sgn * L.trackHalfW, L.rWheel, zPos], { role: 'wheel_steer', axes: ['y'], limitsDeg: { y: [-30, 30] } })
                : chassisPivot;
            const wPivot = mountPivotAtLocal(`wheel_${axleTag}${side}_pivot`, host, canSteer ? [0, 0, 0] : [sgn * L.trackHalfW, L.rWheel, zPos], { role: 'wheel_roll', axes: ['x'], limitsDeg: { x: [-360, 360] } });
            buildVehicleWheel(`wheel_${axleTag}${side}`, wPivot, { scale: S, wheelR: L.rWheel, tireW: L.tireW, side, spokeCount: 6 }, { tire: matTire, rim: matRim, rotor: matRotor, caliper: matCaliper });
        }
    }
    flareGeo.dispose();

    // 7. Standard Sockets & Analytical Colliders
    addSocket('driver_seat', chassisPivot, interior?.driverSeatPos || [0.42 * S, L.doorBotY + 0.34 * S, L.cabRearZ + 0.52 * S], [0, 0, 0], { accepts: ['character_driver'] });
    addSocket('cargo_hopper', tailgateHost, [0, -1.16 * S, -0.78 * S], [0, Math.PI, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('exhaust_fx', chassisPivot, [-1.02 * S, 2.84 * S, L.cabRearZ - 0.18 * S], [0, 0, 0], { accepts: ['vfx_thruster'] });

    addAutoCollider(chassisPivot, { name: 'col_truck_chassis', type: 'box', parentNode: chassisPivot, layer: 'vehicle' });
    addAutoCollider(tailgateHost, { name: 'col_truck_tailgate', type: 'box', parentNode: tailgateHost, layer: 'vehicle' });

    const rearRefZ = isTandem ? (L.rearAxle1Z + L.rearAxle2Z) * 0.5 : L.rearAxle1Z;
    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, subArchetype: meta.subArchetype,
        rigClass: meta.rigClass, pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom',
        rigMetrics: {
            wheelRadius: Number(L.rWheel.toFixed(4)),
            wheelbase: Number((L.frontAxleZ - rearRefZ).toFixed(4))
        }
    });
}