// Asset: baggage_tug_tractor | Pack: airport_port | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16A_wheeled_aircraft | Rig: wheeled_vehicle | Compact Tarmac GSE Tug

export const meta = {
    id: 'baggage_tug_tractor',
    name: 'Baggage Tug Tractor',
    pack: 'airport_port',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.0, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['driveable_vehicle', 'openable_doors', 'tow_hitch'],
    sceneTags: ['vehicle', 'airport', 'tarmac', 'gse', 'tractor', 'baggage_tug', 'industrial'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'tarmac_yellow', options: ['tarmac_yellow', 'airline_white', 'cargo_orange'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        chassisLength: { type: 'number', group: 'proportion', default: 3.28, min: 2.96, max: 3.60, step: 0.16 },
        hasUtilityKit: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Tarmac Yellow Tug', values: { colorway: 'tarmac_yellow', accentColor: '', chassisLength: 3.28, hasUtilityKit: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Fleet Tug', values: { colorway: 'airline_white', accentColor: '', chassisLength: 2.96, hasUtilityKit: false, openAmount: 0.0, nightMode: false, scale: 0.9 } },
        grand_max: { label: 'Heavy Cargo Tug Open', values: { colorway: 'cargo_orange', accentColor: '', chassisLength: 3.60, hasUtilityKit: true, openAmount: 0.8, nightMode: false, scale: 1.1 } },
        night_or_state: { label: 'Night Apron Shift', values: { colorway: 'tarmac_yellow', accentColor: '#FF9E2C', chassisLength: 3.28, hasUtilityKit: true, openAmount: 0.0, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Airline White Open', values: { colorway: 'airline_white', accentColor: '#00E5FF', chassisLength: 3.44, hasUtilityKit: false, openAmount: 0.5, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['airport_baggage_cart', 'airport_pushback_tug', 'airport_belt_loader', 'airport_ground_marshaller'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeOffsetGroup, mountPivotAtLocal,
        makeWheelWellChassis, buildVehicleGreenhouse, buildArticulatedVehicleDoor,
        buildVehicleSideMirror, buildVehicleWheel, buildVehicleInterior,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['tarmac_yellow', 'airline_white', 'cargo_orange'], 'tarmac_yellow');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const chassisLength = clamp(options.chassisLength, 2.96, 3.60, 3.28);
    const hasUtilityKit = options.hasUtilityKit !== undefined ? Boolean(options.hasUtilityKit) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, chassisLength, hasUtilityKit, openAmount, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        tarmac_yellow: { body: '#EAB308', trim: '#252B35', rim: '#C2CDD8', caliper: '#D63838', beacon: '#FF9E2C', badgeBg: '#1F242D', badgeFg: '#FACC15' },
        airline_white: { body: '#EEF5FB', trim: '#232933', rim: '#B8C4D0', caliper: '#2F6FD6', beacon: '#FF9E2C', badgeBg: '#1E3A5F', badgeFg: '#EEF5FB' },
        cargo_orange: { body: '#E86A24', trim: '#22262E', rim: '#BCC6D2', caliper: '#EAB308', beacon: '#FF9E2C', badgeBg: '#22262E', badgeFg: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.tarmac_yellow;
    const beaconHex = resolveHex(accentColor, pal.beacon);
    const decalRes = roleProfile?.decalRes || 512;

    const L = strictLayout({
        S,
        length: chassisLength * S,
        width: 1.66 * S,
        groundClearance: 0.19 * S,
        beltlineY: 0.88 * S,
        roofY: 1.72 * S,
        rWheel: 0.36 * S,
        tireW: 0.26 * S,
        frontAxleZ: chassisLength * 0.30 * S,
        rearAxleZ: -chassisLength * 0.30 * S,
        trackHalfW: 0.72 * S,
        doorFrontZ: 0.44 * S,
        doorRearZ: -0.34 * S,
        cabFrontTopZ: 0.22 * S,
        cabRearBotZ: -0.58 * S,
        cabRearTopZ: -0.46 * S,
        hasUtilityKit
    });

    const matBody = makeMat('mat_tug_body', 'primary_surface', { color: pal.body, roughness: 0.26, metalness: 0.12, hdrClearcoat: 0.68 });
    const matTrim = makeMat('mat_tug_trim', 'secondary_trim', { color: pal.trim, roughness: 0.78, metalness: 0.06, microKind: 'panel_lines' });
    const matRubber = makeMat('mat_tug_rubber', 'secondary_trim', { color: '#1D2128', roughness: 0.88, metalness: 0.02, microKind: 'rubber' });
    const matTire = makeMat('mat_tug_tire', 'secondary_trim', { color: '#1A1E24', roughness: 0.88, metalness: 0.02, microKind: 'rubber', aoAxis: 'radial_x' });
    const matRim = makeMat('mat_tug_rim', 'metal_hardware', { color: pal.rim, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.88, aoAxis: 'radial_x' });
    const matRotor = makeMat('mat_tug_rotor', 'metal_hardware', { color: '#68707C', roughness: 0.36, metalness: 0.52, hdrMetalness: 0.84, aoAxis: 'radial_x' });
    const matCaliper = makeMat('mat_tug_caliper', 'primary_surface', { color: pal.caliper, roughness: 0.28, metalness: 0.18, aoAxis: 'radial_x' });
    const matSteel = makeMat('mat_tug_steel', 'metal_hardware', { color: '#B8C4D0', roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90 });
    const matSafetyRed = makeMat('mat_tug_safety_red', 'cloth_accent', { color: '#C93B4B', roughness: 0.36, metalness: 0.12 });
    const matGlass = makeMat('mat_tug_glass', 'glass_clear', { color: '#8FD3F4', roughness: 0.08, metalness: 0.15, transparent: true, opacity: 0.52, side: THREE.FrontSide, depthWrite: false });
    const matHeadlight = makeMat('mat_tug_headlight', 'emissive_core', {
        color: '#FFF4D6', roughness: 0.12, metalness: 0.05,
        emissive: '#FFF4D6', emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: '#FFF4D6', dayEmissiveIntensity: 0.28, nightEmissive: '#FFF4D6', nightEmissiveIntensity: 1.55, nightUseAccent: false
    });
    const matBeacon = makeMat('mat_tug_beacon', 'emissive_core', {
        color: beaconHex, roughness: 0.14, metalness: 0.04,
        emissive: beaconHex, emissiveIntensity: nightMode ? 1.75 : 0.42,
        dayEmissive: beaconHex, dayEmissiveIntensity: 0.42, nightEmissive: beaconHex, nightEmissiveIntensity: 1.75, nightUseAccent: true
    });
    const matTailLight = makeMat('mat_tug_taillight', 'emissive_core', {
        color: '#FF2A3C', roughness: 0.14, metalness: 0.05,
        emissive: '#FF2A3C', emissiveIntensity: nightMode ? 1.45 : 0.24,
        dayEmissive: '#FF2A3C', dayEmissiveIntensity: 0.24, nightEmissive: '#FF2A3C', nightEmissiveIntensity: 1.45, nightUseAccent: false
    });

    const decalHazard = makeCanvasDecal('decal_tug_hazard', (ctx, w, h) => {
        ctx.fillStyle = '#FACC15';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#181B20';
        const stripe = w / 10;
        for (let i = -2; i < 14; i += 2) {
            ctx.beginPath();
            ctx.moveTo(i * stripe, h);
            ctx.lineTo((i + 1) * stripe, h);
            ctx.lineTo((i + 2.2) * stripe, 0);
            ctx.lineTo((i + 1.2) * stripe, 0);
            ctx.closePath();
            ctx.fill();
        }
        ctx.strokeStyle = '#181B20';
        ctx.lineWidth = Math.max(4, h * 0.08);
        ctx.strokeRect(2, 2, w - 4, h - 4);
    }, { width: decalRes, height: 128, roughness: 0.42, transparent: false });

    const decalDoorLivery = makeCanvasDecal('decal_tug_door_livery', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = pal.badgeBg;
        ctx.fillRect(16, 20, w - 32, h - 40);
        ctx.fillStyle = '#FACC15';
        ctx.fillRect(16, 20, w - 32, 16);
        ctx.fillRect(16, h - 36, w - 32, 16);
        ctx.fillStyle = pal.badgeFg;
        ctx.font = 'bold 74px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('TUG-04', w * 0.5, h * 0.46, w - 64);
        ctx.fillStyle = '#E2E8F0';
        ctx.font = 'bold 30px sans-serif';
        ctx.fillText('AIRPORT GSE', w * 0.5, h * 0.72, w - 64);
    }, { width: decalRes, height: 256, roughness: 0.36, transparent: true });

    const decalRoofId = makeCanvasDecal('decal_tug_roof_id', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#181B20';
        ctx.font = 'bold 180px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('04', w * 0.5, h * 0.52, w - 40);
    }, { width: 256, height: 256, roughness: 0.38, transparent: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.tarmac_yellow;
        const bx = rHex(applied.accentColor, p.beacon);
        if (matByName.mat_tug_body) matByName.mat_tug_body.color.set(p.body);
        if (matByName.mat_tug_trim) matByName.mat_tug_trim.color.set(p.trim);
        if (matByName.mat_tug_rim) matByName.mat_tug_rim.color.set(p.rim);
        if (matByName.mat_tug_caliper) matByName.mat_tug_caliper.color.set(p.caliper);
        if (matByName.mat_tug_beacon) {
            matByName.mat_tug_beacon.color.set(bx);
            setDayEmissive(matByName.mat_tug_beacon, bx, 0.42);
            setNightEmissive(matByName.mat_tug_beacon, bx, 1.75);
        }
    });

    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, 0, 0], {
        role: 'vehicle_chassis', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-5, 5], z: [-5, 5] }
    }));

    const chassisGeo = makeWheelWellChassis({
        length: L.length,
        width: L.width,
        groundClearance: L.groundClearance,
        beltlineY: L.beltlineY,
        hoodSlopeDrop: 0.08 * S,
        trunkSlopeDrop: 0.02 * S,
        hoodLength: L.length * 0.30,
        trunkLength: L.length * 0.26,
        doorCutout: { zRear: L.doorRearZ, zFront: L.doorFrontZ, botY: L.groundClearance + 0.14 * S },
        axles: [
            { z: L.frontAxleZ, wheelRadius: L.rWheel, clearance: 0.05 * S, tireWidth: L.tireW },
            { z: L.rearAxleZ, wheelRadius: L.rWheel, clearance: 0.05 * S, tireWidth: L.tireW }
        ]
    });
    const chassisMesh = markNamedPart(makeMesh('tug_lower_chassis', chassisGeo, matBody));
    chassisPivot.add(chassisMesh);
    chassisGeo.dispose();

    const frontBumper = markNamedPart(makeMesh('front_push_bumper', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 1.04, 0.22 * S, 0.20 * S, 0.024 * S, 2, 2.5)), matRubber));
    frontBumper.position.set(0, L.groundClearance + 0.13 * S, L.length * 0.5 + 0.04 * S);
    const rearBumper = markNamedPart(makeMesh('rear_push_bumper', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 1.04, 0.22 * S, 0.20 * S, 0.024 * S, 2, 2.5)), matRubber));
    rearBumper.position.set(0, L.groundClearance + 0.13 * S, -L.length * 0.5 - 0.04 * S);
    chassisPivot.add(frontBumper, rearBumper);

    mountSurfaceDecal('decal_hazard_front', frontBumper, decalHazard, [L.width * 0.78, 0.12 * S], { face: '+z', surfaceOffset: 0.0045 });
    mountSurfaceDecal('decal_hazard_rear', rearBumper, decalHazard, [L.width * 0.78, 0.12 * S], { face: '-z', surfaceOffset: 0.0045 });

    const frontGrille = makeMesh('front_radiator_grille', makeRecessedPanel(L.width * 0.52, 0.24 * S, 0.08 * S, 0.024 * S, 0.044 * S, 0.008 * S), matTrim);
    frontGrille.position.set(0, L.groundClearance + 0.42 * S, L.length * 0.5 - 0.01 * S);
    chassisPivot.add(frontGrille);
    for (let i = 0; i < 3; i++) {
        const slat = makeMesh(`grille_slat_${i + 1}`, makeRoundedBox(L.width * 0.44, 0.022 * S, 0.026 * S, 0.005 * S, 1, 2.6), matSteel);
        slat.position.set(0, L.groundClearance + (0.36 + i * 0.06) * S, L.length * 0.5 + 0.016 * S);
        chassisPivot.add(slat);
    }

    const hoodTopZ = (L.doorFrontZ + L.length * 0.5) * 0.5;
    const hoodVent = makeMesh('hood_service_louvre', makeRecessedPanel(L.width * 0.44, 0.05 * S, 0.36 * S, 0.022 * S, 0.022 * S, 0.006 * S, { upAxis: '+y' }), matTrim);
    hoodVent.position.set(0, L.beltlineY - 0.03 * S, hoodTopZ + 0.04 * S);
    chassisPivot.add(hoodVent);

    const chargePort = makeMesh('nose_charge_port_r', makeRecessedPanel(0.05 * S, 0.14 * S, 0.16 * S, 0.015 * S, 0.022 * S, 0.005 * S, { upAxis: '-x' }), matTrim);
    chargePort.position.set(-L.width * 0.5 + 0.008 * S, L.beltlineY - 0.18 * S, L.frontAxleZ - 0.02 * S);
    chassisPivot.add(chargePort);

    const rearDeckZ = (L.cabRearBotZ - L.length * 0.5) * 0.5;
    const rearDeckLen = Math.max(0.42 * S, Math.abs(-L.length * 0.5 - L.cabRearBotZ) - 0.24 * S);
    const engineHatch = markNamedPart(makeMesh('rear_ballast_hatch', makeRecessedPanel(L.width * 0.72, 0.07 * S, rearDeckLen, 0.03 * S, 0.028 * S, 0.008 * S, { upAxis: '+y' }), matTrim));
    engineHatch.position.set(0, L.beltlineY + 0.018 * S, rearDeckZ);
    chassisPivot.add(engineHatch);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const rail = makeMesh(`rear_deck_rail_${tag}`, makeTaperedTube([
            [sgn * (L.width * 0.44), L.beltlineY - 0.01 * S, L.cabRearBotZ - 0.08 * S],
            [sgn * (L.width * 0.44), L.beltlineY + 0.12 * S, L.cabRearBotZ - 0.12 * S],
            [sgn * (L.width * 0.44), L.beltlineY + 0.12 * S, -L.length * 0.5 + 0.18 * S],
            [sgn * (L.width * 0.44), L.beltlineY - 0.01 * S, -L.length * 0.5 + 0.14 * S]
        ], 0.018 * S, 12, 8), matSteel);
        chassisPivot.add(rail);

        const rubRail = makeMesh(`side_rub_rail_${tag}`, makeRoundedBox(0.06 * S, 0.09 * S, L.doorFrontZ - L.doorRearZ + 0.12 * S, 0.014 * S, 1, 2.5), matRubber);
        rubRail.position.set(sgn * (L.width * 0.5 + 0.012 * S), L.groundClearance + 0.065 * S, (L.doorFrontZ + L.doorRearZ) * 0.5);
        chassisPivot.add(rubRail);

        const hlY = L.beltlineY - 0.22 * S;
        const hlBezel = makeMesh(`headlight_bezel_${tag}`, makeRecessedPanel(0.24 * S, 0.15 * S, 0.08 * S, 0.020 * S, 0.036 * S, 0.008 * S), matTrim);
        hlBezel.position.set(sgn * 0.56 * S, hlY, L.length * 0.5 - 0.01 * S);
        const hlLens = makeMesh(`headlight_lens_${tag}`, makeRoundedBox(0.18 * S, 0.09 * S, 0.024 * S, 0.010 * S, 1, 2.6), matHeadlight, false);
        hlLens.position.set(sgn * 0.56 * S, hlY, L.length * 0.5 + 0.016 * S);

        const tlY = L.beltlineY - 0.16 * S;
        const tlBezel = makeMesh(`taillight_bezel_${tag}`, makeRecessedPanel(0.24 * S, 0.12 * S, 0.07 * S, 0.018 * S, 0.030 * S, 0.006 * S), matTrim);
        tlBezel.rotation.y = Math.PI;
        tlBezel.position.set(sgn * 0.56 * S, tlY, -L.length * 0.5 + 0.01 * S);
        const tlLens = makeMesh(`taillight_lens_${tag}`, makeRoundedBox(0.18 * S, 0.072 * S, 0.022 * S, 0.008 * S, 1, 2.6), matTailLight, false);
        tlLens.position.set(sgn * 0.56 * S, tlY, -L.length * 0.5 - 0.016 * S);

        chassisPivot.add(hlBezel, hlLens, tlBezel, tlLens);
    }

    const hitchY = L.groundClearance + 0.24 * S;
    const hitchZ = -L.length * 0.5 - 0.12 * S;
    const hitchMount = makeMesh('rear_hitch_plate', bakeConvexEdgeHighlight(makeRoundedBox(0.28 * S, 0.20 * S, 0.08 * S, 0.012 * S, 1, 2.6)), matTrim);
    hitchMount.position.set(0, hitchY, -L.length * 0.5 - 0.11 * S);
    const hitchJawTop = makeMesh('rear_hitch_jaw_top', bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.042 * S, 0.18 * S, 0.010 * S, 1, 2.5)), matSteel);
    hitchJawTop.position.set(0, hitchY + 0.055 * S, hitchZ - 0.06 * S);
    const hitchJawBot = makeMesh('rear_hitch_jaw_bot', bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.042 * S, 0.18 * S, 0.010 * S, 1, 2.5)), matSteel);
    hitchJawBot.position.set(0, hitchY - 0.055 * S, hitchZ - 0.06 * S);
    chassisPivot.add(hitchMount, hitchJawTop, hitchJawBot);

    const towHitchPivot = markNamedPart(mountPivotAtLocal('tow_hitch_pivot', chassisPivot, [0, hitchY, hitchZ - 0.10 * S], {
        role: 'hitch_pin_slide', kind: 'prismatic_slide', axes: ['y'], limitsMeters: { y: [0, 0.12 * S] }, defaultOpenRatio: openAmount
    }));
    const towPinOffset = makeOffsetGroup(towHitchPivot, 'tow_hitch_offset', { pos: [0, openAmount * 0.10 * S, 0] });
    const pinGeo = makeLatheProfile([[0, -0.095 * S], [0.022 * S, -0.095 * S], [0.022 * S, 0.11 * S], [0.036 * S, 0.11 * S], [0.036 * S, 0.14 * S], [0, 0.14 * S]], 10);
    const towPin = makeMesh('tow_hitch_pin', pinGeo, matSafetyRed);
    const towHandle = makeMesh('tow_hitch_handle', makeRoundedBox(0.14 * S, 0.026 * S, 0.026 * S, 0.008 * S, 1, 2.5), matSafetyRed);
    towHandle.position.set(0, 0.145 * S, 0);
    towPinOffset.add(towPin, towHandle);
    pinGeo.dispose();

    const gh = buildVehicleGreenhouse('tug_greenhouse', chassisPivot, {
        scale: S,
        beltlineY: L.beltlineY,
        roofY: L.roofY,
        cabinHalfW: L.width * 0.45,
        roofHalfW: L.width * 0.39,
        frontBotZ: L.doorFrontZ,
        frontTopZ: L.cabFrontTopZ,
        rearBotZ: L.cabRearBotZ,
        rearTopZ: L.cabRearTopZ,
        openableFrontDoors: true,
        doorFrontZ: L.doorFrontZ,
        doorRearZ: L.doorRearZ
    }, { body: matBody, trim: matTrim, glass: matGlass });

    mountSurfaceDecal('decal_roof_id', gh.roofMesh, decalRoofId, [0.46 * S, 0.34 * S], {
        face: '+y', surfaceOffset: 0.0045, offsetUV: [0, 0.14 * S]
    });

    for (const side of ['l', 'r']) {
        const door = buildArticulatedVehicleDoor(side, chassisPivot, {
            scale: S,
            greenhouse: gh,
            doorFrontZ: L.doorFrontZ,
            doorRearZ: L.doorRearZ,
            doorBotY: L.groundClearance + 0.14 * S,
            beltlineY: L.beltlineY,
            bodyHalfW: L.width * 0.5,
            openAmount
        }, { body: matBody, trim: matTrim, interior: matTrim, glass: matGlass });
        buildVehicleSideMirror(side, door, { body: matBody, trim: matTrim, glass: matGlass }, { scale: S });
        mountSurfaceDecal(`decal_door_${side}`, door.outerPanel, decalDoorLivery, [0.54 * S, 0.27 * S], {
            face: side === 'l' ? '+x' : '-x', surfaceOffset: 0.0045, offsetUV: [0, -0.02 * S]
        });
    }

    const interior = buildVehicleInterior(chassisPivot, {
        scale: S,
        width: L.width,
        groundClearance: L.groundClearance,
        beltlineY: L.beltlineY,
        doorFrontZ: L.doorFrontZ,
        seatZ: -0.06 * S,
        hudColor: beaconHex
    }, { trim: matTrim });

    const antennaBase = makeMesh('roof_antenna_base_l', makeRoundedBox(0.06 * S, 0.045 * S, 0.06 * S, 0.01 * S, 1, 2.5), matTrim);
    antennaBase.position.set(L.width * 0.32, L.roofY + 0.02 * S, L.cabRearTopZ + 0.08 * S);
    const antennaWhip = makeMesh('roof_antenna_whip_l', makeTaperedTube([
        [L.width * 0.32, L.roofY + 0.03 * S, L.cabRearTopZ + 0.08 * S],
        [L.width * 0.33, L.roofY + 0.30 * S, L.cabRearTopZ + 0.05 * S],
        [L.width * 0.34, L.roofY + 0.52 * S, L.cabRearTopZ + 0.01 * S]
    ], [0.010 * S, 0.006 * S, 0.004 * S], 8, 6), matTrim);
    chassisPivot.add(antennaBase, antennaWhip);

    if (L.hasUtilityKit) {
        const beaconZ = L.cabFrontTopZ - 0.14 * S;
        const beaconBaseGeo = makeLatheProfile([[0, 0], [0.085 * S, 0], [0.075 * S, 0.055 * S], [0, 0.055 * S]], 12);
        const beaconBase = markNamedPart(makeMesh('roof_beacon_base', beaconBaseGeo, matTrim));
        beaconBase.position.set(0, L.roofY + 0.012 * S, beaconZ);
        const beaconDomeGeo = makeLatheProfile([[0, 0], [0.062 * S, 0], [0.058 * S, 0.095 * S], [0.035 * S, 0.125 * S], [0, 0.132 * S]], 14);
        const beaconDome = markNamedPart(makeMesh('roof_beacon_dome', beaconDomeGeo, matBeacon, false));
        beaconDome.position.set(0, L.roofY + 0.062 * S, beaconZ);
        const beaconRingGeo = new THREE.TorusGeometry(0.082 * S, 0.009 * S, 6, 14);
        beaconRingGeo.rotateX(Math.PI * 0.5);
        const beaconCageRing = makeMesh('roof_beacon_cage_ring', beaconRingGeo, matSteel);
        beaconCageRing.position.set(0, L.roofY + 0.165 * S, beaconZ);
        chassisPivot.add(beaconBase, beaconDome, beaconCageRing);
        beaconBaseGeo.dispose();
        beaconDomeGeo.dispose();
        beaconRingGeo.dispose();

        for (let k = 0; k < 3; k++) {
            const ang = (k / 3) * Math.PI * 2;
            const cx = Math.cos(ang) * 0.082 * S;
            const cz = beaconZ + Math.sin(ang) * 0.082 * S;
            makeStrutBetween(`beacon_cage_post_${k + 1}`, [cx, L.roofY + 0.04 * S, cz], [cx, L.roofY + 0.168 * S, cz], 0.008 * S, matSteel, { parent: chassisPivot });
        }

        const rackZ = L.cabRearBotZ - 0.06 * S;
        const rackFrame = markNamedPart(makeMesh('rear_cab_guard_rack', makeTaperedTube([
            [-L.width * 0.42, L.beltlineY - 0.01 * S, rackZ],
            [-L.width * 0.42, L.roofY - 0.08 * S, rackZ],
            [L.width * 0.42, L.roofY - 0.08 * S, rackZ],
            [L.width * 0.42, L.beltlineY - 0.01 * S, rackZ]
        ], 0.020 * S, 14, 8), matTrim));
        chassisPivot.add(rackFrame);

        for (const sgn of [-1, 1]) {
            const spot = makeMesh(`rear_worklight_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.11 * S, 0.075 * S, 0.06 * S, 0.012 * S, 1, 2.5), matTrim);
            spot.position.set(sgn * 0.34 * S, L.roofY - 0.08 * S, rackZ - 0.025 * S);
            const spotLens = makeMesh(`rear_worklight_lens_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.082 * S, 0.048 * S, 0.016 * S, 0.006 * S, 1, 2.5), matHeadlight, false);
            spotLens.position.set(sgn * 0.34 * S, L.roofY - 0.08 * S, rackZ - 0.056 * S);
            chassisPivot.add(spot, spotLens);
        }

        const extGeo = makeLatheProfile([[0, 0], [0.055 * S, 0], [0.055 * S, 0.28 * S], [0.032 * S, 0.33 * S], [0.018 * S, 0.36 * S], [0, 0.36 * S]], 10);
        const fireExt = markNamedPart(makeMesh('side_fire_extinguisher_r', extGeo, matSafetyRed));
        fireExt.position.set(-L.width * 0.38, L.beltlineY + 0.04 * S, rearDeckZ + 0.04 * S);
        const chock = makeMesh('spare_wheel_chock_r', bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.11 * S, 0.20 * S, 0.014 * S, 1, 2.4, 0.55)), matRubber);
        chock.position.set(-L.width * 0.34, L.beltlineY + 0.095 * S, rearDeckZ - 0.18 * S);
        chassisPivot.add(fireExt, chock);
        extGeo.dispose();
    }

    const flareGeo = new THREE.TorusGeometry(L.rWheel + 0.048 * S, 0.034 * S, 6, 14, Math.PI);
    flareGeo.rotateY(Math.PI * 0.5);
    for (const [axleTag, zPos, canSteer] of [['f', L.frontAxleZ, true], ['r', L.rearAxleZ, false]]) {
        makeStrutBetween(`axle_shaft_${axleTag}`, [-L.trackHalfW, L.rWheel, zPos], [L.trackHalfW, L.rWheel, zPos], 0.042 * S, matTrim, { parent: chassisPivot });
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const flare = makeMesh(`fender_flare_${axleTag}${side}`, flareGeo, matRubber);
            flare.position.set(sgn * (L.width * 0.5 + 0.012 * S), L.rWheel, zPos);
            chassisPivot.add(flare);

            const host = canSteer
                ? mountPivotAtLocal(`steer_${axleTag}${side}_pivot`, chassisPivot, [sgn * L.trackHalfW, L.rWheel, zPos], { role: 'wheel_steer', axes: ['y'], limitsDeg: { y: [-36, 36] } })
                : chassisPivot;
            const wPivot = mountPivotAtLocal(`wheel_${axleTag}${side}_pivot`, host, canSteer ? [0, 0, 0] : [sgn * L.trackHalfW, L.rWheel, zPos], { role: 'wheel_roll', axes: ['x'], limitsDeg: { x: [-360, 360] } });
            buildVehicleWheel(`wheel_${axleTag}${side}`, wPivot, { scale: S, wheelR: L.rWheel, tireW: L.tireW, side, spokeCount: 5 }, {
                tire: matTire, rim: matRim, rotor: matRotor, caliper: matCaliper
            });
        }
    }
    flareGeo.dispose();

    addSocket('driver_seat', chassisPivot, interior?.driverSeatPos || [0.32 * S, L.groundClearance + 0.34 * S, -0.06 * S], [0, 0, 0], { accepts: ['character_driver'] });
    addSocket('cargo_slot_1', chassisPivot, [0, L.beltlineY + 0.06 * S, rearDeckZ], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('custom_tow_hitch', chassisPivot, [0, hitchY, hitchZ - 0.14 * S], [0, Math.PI, 0], { accepts: ['prop_small'] });

    addAutoCollider(chassisPivot, { name: 'col_tug_chassis', type: 'box', parentNode: chassisPivot, layer: 'vehicle' });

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