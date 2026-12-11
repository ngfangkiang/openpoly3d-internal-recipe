// Asset: armored_riot_van | Pack: emergency_rescue | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16A_wheeled_aircraft | Rig: wheeled_vehicle | Style: stylized_hero
// Features: Wheel-well armored chassis, LHD cab + patrol cage, articulated front/rear doors, roof hatch & optional ram plow

export const meta = {
    id: 'armored_riot_van',
    name: 'Armored Riot Van',
    pack: 'emergency_rescue',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.8, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['driveable_vehicle', 'openable_doors', 'armored_transport'],
    sceneTags: ['vehicle', 'van', 'armored', 'police', 'tactical', 'emergency', 'stylized_hero'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'tactical_navy', options: ['tactical_navy', 'urban_swat', 'civic_white'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        chassisLength: { type: 'number', group: 'proportion', default: 4.6, min: 4.2, max: 5.1, step: 0.15 },
        hasRamPlow: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Tactical Navy', values: { colorway: 'tactical_navy', accentColor: '', chassisLength: 4.6, hasRamPlow: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Civic Response Compact', values: { colorway: 'civic_white', accentColor: '', chassisLength: 4.2, hasRamPlow: false, openAmount: 0.0, nightMode: false, scale: 0.9 } },
        grand_max: { label: 'Heavy SWAT Deployed', values: { colorway: 'urban_swat', accentColor: '', chassisLength: 5.1, hasRamPlow: true, openAmount: 0.8, nightMode: false, scale: 1.1 } },
        night_or_state: { label: 'Night Tactical Patrol', values: { colorway: 'tactical_navy', accentColor: '#00E5FF', chassisLength: 4.75, hasRamPlow: true, openAmount: 0.0, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Urban Transport Open', values: { colorway: 'urban_swat', accentColor: '#FF9E2C', chassisLength: 4.6, hasRamPlow: false, openAmount: 0.6, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['tactical_swat_officer', 'mobile_command_truck', 'police_patrol_cruiser', 'road_barricade_gate'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeOffsetGroup, mountPivotAtLocal,
        makeWheelWellChassis, buildVehicleGreenhouse, buildArticulatedVehicleDoor,
        buildVehicleSideMirror, buildVehicleWheel, buildVehicleInterior,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['tactical_navy', 'urban_swat', 'civic_white'], 'tactical_navy');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const chassisLength = clamp(options.chassisLength, 4.2, 5.1, 4.6);
    const hasRamPlow = options.hasRamPlow !== undefined ? Boolean(options.hasRamPlow) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, chassisLength, hasRamPlow, openAmount, nightMode, scale: S });

    inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        tactical_navy: { body: '#24344D', armor: '#1B2432', trim: '#252B34', rim: '#7E8896', caliper: '#D9383A', light: '#00E5FF', stripe: '#3B82F6', label: 'RESPONSE' },
        urban_swat: { body: '#363C45', armor: '#20242B', trim: '#191D23', rim: '#6B7280', caliper: '#F59E0B', light: '#38BDF8', stripe: '#EAB308', label: 'TACTICAL' },
        civic_white: { body: '#E5ECF3', armor: '#273549', trim: '#232830', rim: '#A3B0BE', caliper: '#2563EB', light: '#00E5FF', stripe: '#1D4ED8', label: 'UNIT 04' }
    };
    const pal = PALETTES[colorway] || PALETTES.tactical_navy;
    const lightHex = resolveHex(accentColor, pal.light);

    const rWheelVal = 0.45 * S;
    const frontAxleZVal = chassisLength * 0.33 * S;
    const rearAxleZVal = -chassisLength * 0.30 * S;
    const doorFrontZVal = frontAxleZVal - rWheelVal - 0.10 * S;
    const doorRearZVal = doorFrontZVal - 0.88 * S;

    const L = strictLayout({
        S,
        length: chassisLength * S,
        width: 2.10 * S,
        groundClearance: 0.32 * S,
        beltlineY: 1.12 * S,
        roofY: 2.08 * S,
        rWheel: rWheelVal,
        tireW: 0.34 * S,
        frontAxleZ: frontAxleZVal,
        rearAxleZ: rearAxleZVal,
        trackHalfW: 0.90 * S,
        doorFrontZ: doorFrontZVal,
        doorRearZ: doorRearZVal,
        doorBotY: 0.46 * S,
        rearWallZ: -chassisLength * 0.5 * S + 0.08 * S,
        rHatch: 0.34 * S,
        rPort: 0.075 * S
    });

    const matBody = makeMat('mat_van_body', 'primary_surface', { color: pal.body, roughness: 0.36, metalness: 0.18, hdrClearcoat: 0.45, microKind: 'panel_lines' });
    const matArmor = makeMat('mat_van_armor', 'secondary_trim', { color: pal.armor, roughness: 0.54, metalness: 0.28, hdrMetalness: 0.65, microKind: 'panel_lines' });
    const matTrim = makeMat('mat_van_trim', 'secondary_trim', { color: pal.trim, roughness: 0.76, metalness: 0.06, microKind: 'rubber' });
    const matSteel = makeMat('mat_van_steel', 'metal_hardware', { color: '#9BA6B4', roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90 });
    const matDarkSteel = makeMat('mat_van_dark_steel', 'metal_hardware', { color: '#3A424E', roughness: 0.32, metalness: 0.54, hdrMetalness: 0.86 });
    const matTire = makeMat('mat_van_tire', 'secondary_trim', { color: '#1E2229', roughness: 0.88, metalness: 0.02, microKind: 'rubber', aoAxis: 'radial_x' });
    const matRim = makeMat('mat_van_rim', 'metal_hardware', { color: pal.rim, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, aoAxis: 'radial_x' });
    const matRotor = makeMat('mat_van_rotor', 'metal_hardware', { color: '#6E7682', roughness: 0.34, metalness: 0.54, hdrMetalness: 0.85, aoAxis: 'radial_x' });
    const matCaliper = makeMat('mat_van_caliper', 'primary_surface', { color: pal.caliper, roughness: 0.28, metalness: 0.22, aoAxis: 'radial_x' });
    const matGlass = makeMat('mat_van_glass', 'glass_clear', { color: '#6FA8C8', roughness: 0.08, metalness: 0.15, transparent: true, opacity: 0.56, side: THREE.FrontSide, depthWrite: false });
    const matHeadlight = makeMat('mat_van_headlight', 'emissive_core', {
        color: '#EEF6FF', roughness: 0.12, metalness: 0.05,
        emissive: '#DDEEFF', emissiveIntensity: nightMode ? 1.55 : 0.25,
        dayEmissive: '#DDEEFF', dayEmissiveIntensity: 0.25, nightEmissive: '#DDEEFF', nightEmissiveIntensity: 1.55, nightUseAccent: false
    });
    const matBlueBeacon = makeMat('mat_van_beacon_blue', 'emissive_core', {
        color: lightHex, roughness: 0.12, metalness: 0.05,
        emissive: lightHex, emissiveIntensity: nightMode ? 1.65 : 0.35,
        dayEmissive: lightHex, dayEmissiveIntensity: 0.35, nightEmissive: lightHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });
    const matRedBeacon = makeMat('mat_van_beacon_red', 'emissive_core', {
        color: '#FF2A3C', roughness: 0.14, metalness: 0.05,
        emissive: '#FF2A3C', emissiveIntensity: nightMode ? 1.60 : 0.30,
        dayEmissive: '#FF2A3C', dayEmissiveIntensity: 0.30, nightEmissive: '#FF2A3C', nightEmissiveIntensity: 1.60, nightUseAccent: false
    });
    const matAmber = makeMat('mat_van_amber', 'emissive_core', {
        color: '#FF9E2C', roughness: 0.14, metalness: 0.05,
        emissive: '#FF9E2C', emissiveIntensity: nightMode ? 1.35 : 0.22,
        dayEmissive: '#FF9E2C', dayEmissiveIntensity: 0.22, nightEmissive: '#FF9E2C', nightEmissiveIntensity: 1.35, nightUseAccent: false
    });

    const matSideLivery = makeCanvasDecal('decal_van_side', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = pal.stripe;
        ctx.fillRect(16, h * 0.62, w - 32, h * 0.18);
        ctx.fillStyle = '#F1F5F9';
        for (let i = 0; i < 4; i++) {
            const x0 = 24 + i * 28;
            ctx.beginPath();
            ctx.moveTo(x0, h * 0.80);
            ctx.lineTo(x0 + 14, h * 0.62);
            ctx.lineTo(x0 + 24, h * 0.62);
            ctx.lineTo(x0 + 10, h * 0.80);
            ctx.closePath();
            ctx.fill();
        }
        ctx.fillStyle = colorway === 'civic_white' ? '#1E293B' : '#F8FAFC';
        ctx.font = 'bold 54px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(pal.label, w * 0.56, h * 0.36, w * 0.80);
    }, { width: 512, height: 160, roughness: 0.42 });

    const matRoofId = makeCanvasDecal('decal_van_roof_id', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = colorway === 'civic_white' ? '#1E293B' : '#E2E8F0';
        ctx.lineWidth = 10;
        ctx.strokeRect(20, 20, w - 40, h - 40);
        ctx.fillStyle = colorway === 'civic_white' ? '#1E293B' : '#F8FAFC';
        ctx.font = 'bold 120px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('R-04', w * 0.5, h * 0.52, w * 0.82);
    }, { width: 512, height: 256, roughness: 0.46 });

    const matPlate = makeCanvasDecal('decal_van_plate', (ctx, w, h) => {
        ctx.fillStyle = '#14181F';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#CBD5E1';
        ctx.lineWidth = 10;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = '#F8FAFC';
        ctx.font = 'bold 74px monospace';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('TAC-409', w * 0.5, h * 0.54, w * 0.84);
    }, { width: 256, height: 128, roughness: 0.45, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.tactical_navy;
        const lx = rHex(applied.accentColor, p.light);
        if (matByName.mat_van_body) matByName.mat_van_body.color.set(p.body);
        if (matByName.mat_van_armor) matByName.mat_van_armor.color.set(p.armor);
        if (matByName.mat_van_rim) matByName.mat_van_rim.color.set(p.rim);
        if (matByName.mat_van_caliper) matByName.mat_van_caliper.color.set(p.caliper);
        if (matByName.mat_van_beacon_blue) {
            matByName.mat_van_beacon_blue.color.set(lx);
            setDayEmissive(matByName.mat_van_beacon_blue, lx, 0.35);
            setNightEmissive(matByName.mat_van_beacon_blue, lx, 1.65);
        }
    });

    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, 0, 0], {
        role: 'vehicle_chassis', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-5, 5], z: [-5, 5] }
    }));

    // Lower armored chassis with wheel arches and cab door cutouts
    const chassisGeo = makeWheelWellChassis({
        length: L.length,
        width: L.width,
        groundClearance: L.groundClearance,
        beltlineY: L.beltlineY,
        hoodLength: Math.max(0.65 * S, L.length * 0.5 - L.doorFrontZ),
        hoodSlopeDrop: 0.08 * S,
        trunkLength: 0.06 * S,
        trunkSlopeDrop: 0.0,
        doorCutout: { zRear: L.doorRearZ, zFront: L.doorFrontZ, botY: L.doorBotY },
        axles: [
            { z: L.frontAxleZ, wheelRadius: L.rWheel, clearance: 0.055 * S, tireWidth: L.tireW },
            { z: L.rearAxleZ, wheelRadius: L.rWheel, clearance: 0.055 * S, tireWidth: L.tireW }
        ]
    });
    const lowerChassis = markNamedPart(makeMesh('van_lower_chassis', chassisGeo, matBody));
    chassisPivot.add(lowerChassis);
    chassisGeo.dispose();

    // Heavy front bumper & armored radiator grille
    const frontBumper = markNamedPart(makeMesh(
        'front_armored_bumper',
        bakeConvexEdgeHighlight(makeRoundedBox(L.width * 1.02, 0.24 * S, 0.28 * S, 0.022 * S, 2, 2.5)),
        matArmor
    ));
    frontBumper.position.set(0, L.groundClearance + 0.10 * S, L.length * 0.5 + 0.05 * S);

    const grillePanel = makeMesh(
        'front_armored_grille',
        makeRecessedPanel(L.width * 0.52, 0.34 * S, 0.09 * S, 0.028 * S, 0.048 * S, 0.010 * S),
        matArmor
    );
    grillePanel.position.set(0, L.groundClearance + 0.46 * S, L.length * 0.5 - 0.006 * S);
    chassisPivot.add(frontBumper, grillePanel);

    // Armored horizontal louvers across radiator grille
    for (let i = 0; i < 4; i++) {
        const slat = makeMesh(`grille_louver_${i}`, makeRoundedBox(L.width * 0.46, 0.028 * S, 0.04 * S, 0.006 * S, 1, 2.6), matDarkSteel);
        slat.position.set(0, L.groundClearance + (0.34 + i * 0.075) * S, L.length * 0.5 + 0.014 * S);
        slat.rotation.x = 0.22;
        chassisPivot.add(slat);
    }

    // Hood armored vent bulge & latch pins
    const hoodVent = makeMesh('hood_armor_vent', makeRecessedPanel(0.76 * S, 0.06 * S, 0.38 * S, 0.03 * S, 0.03 * S, 0.01 * S, { upAxis: '+y' }), matArmor);
    hoodVent.position.set(0, L.beltlineY - 0.025 * S, L.doorFrontZ + (L.length * 0.5 - L.doorFrontZ) * 0.46);
    chassisPivot.add(hoodVent);

    // Recessed headlights, fog lamps & brush guards
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const hlY = L.groundClearance + 0.48 * S;
        const hlX = sgn * 0.74 * S;
        const hlBezel = makeMesh(`headlight_bezel_${tag}`, makeRecessedPanel(0.32 * S, 0.16 * S, 0.08 * S, 0.022 * S, 0.036 * S, 0.008 * S), matTrim);
        hlBezel.position.set(hlX, hlY, L.length * 0.5 - 0.01 * S);
        const hlLens = makeMesh(`headlight_lens_${tag}`, makeRoundedBox(0.24 * S, 0.095 * S, 0.025 * S, 0.008 * S, 1, 2.6), matHeadlight, false);
        hlLens.position.set(hlX, hlY, L.length * 0.5 + 0.016 * S);
        const hlGuard = makeMesh(`headlight_guard_${tag}`, makeRoundedBox(0.30 * S, 0.018 * S, 0.024 * S, 0.004 * S, 1, 2.5), matDarkSteel);
        hlGuard.position.set(hlX, hlY, L.length * 0.5 + 0.044 * S);
        const fogLamp = makeMesh(`fog_lamp_${tag}`, makeRoundedBox(0.16 * S, 0.07 * S, 0.03 * S, 0.008 * S, 1, 2.5), matAmber, false);
        fogLamp.position.set(sgn * 0.72 * S, L.groundClearance + 0.11 * S, L.length * 0.5 + 0.185 * S);
        chassisPivot.add(hlBezel, hlLens, hlGuard, fogLamp);
    }

    // Optional front armored V-ram plow & push bars (structure knob)
    if (hasRamPlow) {
        const plowCenter = markNamedPart(makeMesh(
            'ram_plow_center',
            bakeConvexEdgeHighlight(makeRoundedBox(0.92 * S, 0.38 * S, 0.12 * S, 0.018 * S, 2, 2.4)),
            matDarkSteel
        ));
        plowCenter.position.set(0, L.groundClearance + 0.12 * S, L.length * 0.5 + 0.30 * S);
        plowCenter.rotation.x = -0.20;
        chassisPivot.add(plowCenter);

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const wing = makeMesh(
                `ram_plow_wing_${tag}`,
                bakeConvexEdgeHighlight(makeRoundedBox(0.62 * S, 0.34 * S, 0.09 * S, 0.015 * S, 2, 2.4)),
                matDarkSteel
            );
            wing.position.set(sgn * 0.72 * S, L.groundClearance + 0.11 * S, L.length * 0.5 + 0.24 * S);
            wing.rotation.set(-0.18, -sgn * 0.32, 0);
            chassisPivot.add(wing);

            makeStrutBetween(
                `ram_push_strut_${tag}`,
                [sgn * 0.42 * S, L.groundClearance + 0.14 * S, L.length * 0.5 + 0.04 * S],
                [sgn * 0.38 * S, L.groundClearance + 0.14 * S, L.length * 0.5 + 0.28 * S],
                0.042 * S, matSteel, { parent: chassisPivot, embed: 0.02 * S }
            );
            makeStrutBetween(
                `ram_upper_bar_${tag}`,
                [sgn * 0.44 * S, L.groundClearance + 0.22 * S, L.length * 0.5 + 0.06 * S],
                [sgn * 0.44 * S, L.groundClearance + 0.62 * S, L.length * 0.5 + 0.24 * S],
                0.032 * S, matDarkSteel, { parent: chassisPivot, embed: 0.02 * S }
            );
        }
        makeStrutBetween(
            'ram_crossbar_top',
            [-0.46 * S, L.groundClearance + 0.60 * S, L.length * 0.5 + 0.23 * S],
            [0.46 * S, L.groundClearance + 0.60 * S, L.length * 0.5 + 0.23 * S],
            0.030 * S, matDarkSteel, { parent: chassisPivot, embed: 0.015 * S }
        );
    }

    // Front tow shackles
    const shackleGeo = new THREE.TorusGeometry(0.055 * S, 0.016 * S, 6, 12);
    for (const sgn of [-1, 1]) {
        const shackle = makeMesh(`front_tow_shackle_${sgn > 0 ? 'l' : 'r'}`, shackleGeo, matSteel);
        shackle.position.set(sgn * 0.52 * S, L.groundClearance + 0.04 * S, L.length * 0.5 + 0.18 * S);
        shackle.rotation.y = Math.PI * 0.5;
        chassisPivot.add(shackle);
    }
    shackleGeo.dispose();

    // Armored upper van greenhouse (tall troop body + raked front windshield)
    const gh = buildVehicleGreenhouse('van_greenhouse', chassisPivot, {
        scale: S,
        beltlineY: L.beltlineY,
        roofY: L.roofY,
        cabinHalfW: L.width * 0.48,
        roofHalfW: L.width * 0.42,
        frontBotZ: L.doorFrontZ,
        frontTopZ: L.doorFrontZ - 0.34 * S,
        rearBotZ: L.rearWallZ,
        rearTopZ: L.rearWallZ + 0.08 * S,
        roofThick: 0.085 * S,
        pillarRadius: 0.055 * S,
        openableFrontDoors: true,
        doorFrontZ: L.doorFrontZ,
        doorRearZ: L.doorRearZ,
        doorRearTopZ: L.doorRearZ - 0.06 * S
    }, { body: matBody, trim: matArmor, glass: matGlass });

    // Windshield ballistic riot mesh cage (offset cleanly ahead of glass)
    const wsMidY = (L.beltlineY + L.roofY) * 0.5;
    const wsMidZ = (gh.frontBotZ + gh.frontTopZ) * 0.5 + 0.055 * S;
    const wsAngleX = -Math.atan2(gh.frontBotZ - gh.frontTopZ, L.roofY - L.beltlineY);
    const wsCageGroup = makeOffsetGroup(chassisPivot, 'windshield_riot_cage', { rot: [wsAngleX, 0, 0], pos: [0, wsMidY, wsMidZ] });
    const wsFrameW = L.width * 0.80;
    const wsFrameH = Math.hypot(L.roofY - L.beltlineY, gh.frontBotZ - gh.frontTopZ) * 0.84;
    for (const sgn of [-1, 1]) {
        const railV = makeMesh(`ws_cage_side_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.032 * S, wsFrameH, 0.028 * S, 0.006 * S, 1, 2.5), matDarkSteel);
        railV.position.set(sgn * wsFrameW * 0.5, 0, 0);
        const railH = makeMesh(`ws_cage_edge_${sgn > 0 ? 't' : 'b'}`, makeRoundedBox(wsFrameW + 0.032 * S, 0.032 * S, 0.028 * S, 0.006 * S, 1, 2.5), matDarkSteel);
        railH.position.set(0, sgn * wsFrameH * 0.5, 0);
        wsCageGroup.add(railV, railH);
    }
    for (let i = -3; i <= 3; i++) {
        const bar = makeMesh(`ws_cage_vbar_${i + 3}`, makeRoundedBox(0.014 * S, wsFrameH - 0.02 * S, 0.014 * S, 0.003 * S, 1, 2.4), matDarkSteel);
        bar.position.set(i * (wsFrameW * 0.125), 0, 0.006 * S);
        wsCageGroup.add(bar);
    }
    for (let j = -1; j <= 1; j++) {
        const hbar = makeMesh(`ws_cage_hbar_${j + 1}`, makeRoundedBox(wsFrameW - 0.02 * S, 0.014 * S, 0.014 * S, 0.003 * S, 1, 2.4), matDarkSteel);
        hbar.position.set(0, j * (wsFrameH * 0.24), -0.006 * S);
        wsCageGroup.add(hbar);
    }

    // Articulated front cab doors + heavy tactical side mirrors
    for (const side of ['l', 'r']) {
        const door = buildArticulatedVehicleDoor(side, chassisPivot, {
            scale: S,
            greenhouse: gh,
            doorFrontZ: L.doorFrontZ,
            doorRearZ: L.doorRearZ,
            doorBotY: L.doorBotY,
            beltlineY: L.beltlineY,
            bodyHalfW: L.width * 0.5,
            openAmount
        }, { body: matBody, trim: matArmor, interior: matTrim, glass: matGlass });
        buildVehicleSideMirror(side, door, { body: matArmor, trim: matTrim, glass: matGlass }, { scale: S });
    }

    // LHD cab interior + floor-to-roof steel security partition cage
    const interior = buildVehicleInterior(chassisPivot, {
        scale: S,
        width: L.width,
        groundClearance: L.groundClearance,
        beltlineY: L.beltlineY,
        doorFrontZ: L.doorFrontZ,
        hudColor: lightHex,
        partitionCage: true,
        roofY: L.roofY,
        partitionZ: gh.bBotZ,
        cabinHalfW: gh.cabinHalfW,
        roofHalfW: gh.roofHalfW
    }, { trim: matTrim, hardware: matDarkSteel });

    // Armored rear troop compartment side panels, recessed vision slits, gun ports & running boards
    const troopZFront = L.doorRearZ - 0.08 * S;
    const troopZRear = L.rearWallZ + 0.10 * S;
    const troopLen = Math.max(1.2 * S, troopZFront - troopZRear);
    const troopMidZ = (troopZFront + troopZRear) * 0.5;
    const sideArmorH = L.roofY - L.beltlineY - 0.08 * S;
    const sideArmorMidY = L.beltlineY + sideArmorH * 0.5;
    const sidePanelX = (gh.cabinHalfW + gh.roofHalfW) * 0.5;

    const portGeo = makeLatheProfile([
        [0, 0], [L.rPort, 0], [L.rPort, 0.032 * S], [L.rPort * 0.72, 0.038 * S], [0, 0.038 * S]
    ], 10);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const upAxis = sgn > 0 ? '+x' : '-x';

        // Sloped armored troop side cladding
        const sidePlate = markNamedPart(makeMesh(
            `troop_side_armor_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.085 * S, sideArmorH, troopLen, 0.018 * S, 2, 2.5)),
            matBody
        ));
        sidePlate.position.set(sgn * (sidePanelX + 0.01 * S), sideArmorMidY, troopMidZ);
        sidePlate.rotation.z = sgn * gh.tumbleRad;
        chassisPivot.add(sidePlate);

        // Two recessed armored side vision slits with vertical steel bars
        for (let idx = 0; idx < 2; idx++) {
            const slitZ = troopZFront - troopLen * (0.28 + idx * 0.44);
            const slitY = L.beltlineY + sideArmorH * 0.62;
            const slitFrame = makeMesh(
                `side_viewport_${tag}_${idx}`,
                makeRecessedPanel(0.065 * S, 0.24 * S, 0.48 * S, 0.028 * S, 0.036 * S, 0.008 * S, { upAxis }),
                matArmor
            );
            slitFrame.position.set(sgn * (sidePanelX + 0.042 * S), slitY, slitZ);
            slitFrame.rotation.z = sgn * gh.tumbleRad;
            const slitGlass = makeMesh(
                `side_viewport_glass_${tag}_${idx}`,
                makeRoundedBox(0.018 * S, 0.17 * S, 0.40 * S, 0.004 * S, 1, 2.6),
                matGlass, false
            );
            slitGlass.position.set(sgn * (sidePanelX + 0.036 * S), slitY, slitZ);
            slitGlass.rotation.z = sgn * gh.tumbleRad;
            chassisPivot.add(slitFrame, slitGlass);

            for (const bOff of [-0.11 * S, 0, 0.11 * S]) {
                const bar = makeMesh(`side_viewport_bar_${tag}_${idx}_${bOff === 0 ? 'c' : bOff > 0 ? 'f' : 'r'}`, makeRoundedBox(0.014 * S, 0.18 * S, 0.014 * S, 0.003 * S, 1, 2.4), matDarkSteel);
                bar.position.set(sgn * (sidePanelX + 0.064 * S), slitY, slitZ + bOff);
                bar.rotation.z = sgn * gh.tumbleRad;
                chassisPivot.add(bar);
            }

            // Firing / gun port below each vision slit
            const port = makeMesh(`gun_port_${tag}_${idx}`, portGeo, matDarkSteel);
            port.position.set(sgn * (sidePanelX + 0.052 * S), L.beltlineY + sideArmorH * 0.22, slitZ);
            port.rotation.z = sgn > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
            chassisPivot.add(port);
        }

        // Side livery decal on lower troop hull between arches
        const lowerPanel = makeMesh(
            `troop_lower_plate_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.045 * S, 0.44 * S, troopLen * 0.92, 0.012 * S, 1, 2.5)),
            matArmor
        );
        lowerPanel.position.set(sgn * (L.width * 0.5 + 0.008 * S), L.beltlineY - 0.24 * S, troopMidZ);
        chassisPivot.add(lowerPanel);
        mountSurfaceDecal(`decal_side_${tag}`, lowerPanel, matSideLivery, [Math.min(1.18 * S, troopLen * 0.78), 0.34 * S], {
            face: upAxis, surfaceOffset: 0.0045, conformToSurface: 'auto'
        });

        // Heavy tactical running board between front and rear wheel arches
        const runBoardLen = Math.max(1.0 * S, (L.frontAxleZ - L.rWheel - 0.09 * S) - (L.rearAxleZ + L.rWheel + 0.09 * S));
        const runBoardZ = ((L.frontAxleZ - L.rWheel - 0.09 * S) + (L.rearAxleZ + L.rWheel + 0.09 * S)) * 0.5;
        const runBoard = makeMesh(
            `running_board_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.065 * S, runBoardLen, 0.012 * S, 1, 2.5)),
            matTrim
        );
        runBoard.position.set(sgn * (L.width * 0.5 + 0.04 * S), L.groundClearance + 0.04 * S, runBoardZ);
        chassisPivot.add(runBoard);

        // Roofline troop grab rail
        makeStrutBetween(
            `roof_grab_rail_${tag}`,
            [sgn * (gh.roofHalfW + 0.03 * S), L.roofY - 0.06 * S, troopZFront - 0.08 * S],
            [sgn * (gh.roofHalfW + 0.03 * S), L.roofY - 0.06 * S, troopZRear + 0.08 * S],
            0.018 * S, matDarkSteel, { parent: chassisPivot, embed: 0.015 * S }
        );
    }
    portGeo.dispose();

    // Rear recessed cargo frame, step bumper, taillights, exhausts & articulated twin rear doors
    const rearBumper = markNamedPart(makeMesh(
        'rear_step_bumper',
        bakeConvexEdgeHighlight(makeRoundedBox(L.width * 1.00, 0.20 * S, 0.24 * S, 0.020 * S, 2, 2.5)),
        matArmor
    ));
    rearBumper.position.set(0, L.groundClearance + 0.08 * S, -L.length * 0.5 - 0.04 * S);
    chassisPivot.add(rearBumper);

    const rearApertureW = L.width * 0.74;
    const rearApertureH = L.roofY - L.groundClearance - 0.34 * S;
    const rearApertureMidY = L.groundClearance + 0.22 * S + rearApertureH * 0.5;
    const rearVestibule = makeMesh(
        'rear_cargo_vestibule',
        makeRecessedPanel(rearApertureW + 0.14 * S, rearApertureH + 0.10 * S, 0.22 * S, 0.07 * S, 0.16 * S, 0.012 * S, { upAxis: '-z' }),
        matTrim
    );
    rearVestibule.position.set(0, rearApertureMidY, L.rearWallZ + 0.04 * S);
    chassisPivot.add(rearVestibule);

    // Articulated twin rear armored doors (+X left door opens -Y, -X right door opens +Y)
    const halfRearDoorW = rearApertureW * 0.5 - 0.008 * S;
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const doorPivot = markNamedPart(mountPivotAtLocal(
            `rear_door_${side}_pivot`,
            chassisPivot,
            [sgn * (rearApertureW * 0.5), rearApertureMidY, L.rearWallZ - 0.06 * S],
            { role: 'rear_cargo_door', axes: ['y'], limitsDeg: { y: sgn > 0 ? [-110, 0] : [0, 110] } }
        ));
        const doorHost = makeOffsetGroup(doorPivot, `rear_door_${side}_offset`, { rot: [0, -sgn * openAmount * 1.15, 0] });

        const doorSlab = makeMesh(
            `rear_door_panel_${side}`,
            bakeConvexEdgeHighlight(makeRoundedBox(halfRearDoorW, rearApertureH - 0.02 * S, 0.085 * S, 0.016 * S, 2, 2.5)),
            matBody
        );
        doorSlab.position.set(-sgn * (halfRearDoorW * 0.5), 0, 0);
        doorHost.add(doorSlab);

        // Recessed rear door viewport + guard bar
        const rWin = makeMesh(
            `rear_door_window_${side}`,
            makeRecessedPanel(halfRearDoorW * 0.64, 0.30 * S, 0.06 * S, 0.025 * S, 0.03 * S, 0.008 * S, { upAxis: '-z' }),
            matArmor
        );
        rWin.position.set(-sgn * (halfRearDoorW * 0.5), rearApertureH * 0.22, -0.028 * S);
        const rGlass = makeMesh(`rear_door_glass_${side}`, makeRoundedBox(halfRearDoorW * 0.52, 0.22 * S, 0.016 * S, 0.004 * S, 1, 2.5), matGlass, false);
        rGlass.position.set(-sgn * (halfRearDoorW * 0.5), rearApertureH * 0.22, -0.036 * S);
        const rBar = makeMesh(`rear_door_guard_${side}`, makeRoundedBox(halfRearDoorW * 0.56, 0.016 * S, 0.016 * S, 0.003 * S, 1, 2.4), matDarkSteel);
        rBar.position.set(-sgn * (halfRearDoorW * 0.5), rearApertureH * 0.22, -0.058 * S);
        const rHandle = makeMesh(`rear_door_handle_${side}`, makeRoundedBox(0.035 * S, 0.16 * S, 0.045 * S, 0.008 * S, 1, 2.4), matSteel);
        rHandle.position.set(-sgn * (halfRearDoorW - 0.09 * S), -0.06 * S, -0.055 * S);
        doorHost.add(rWin, rGlass, rBar, rHandle);

        // Heavy external rear hinges
        for (const hy of [-rearApertureH * 0.32, rearApertureH * 0.32]) {
            const hinge = makeMesh(`rear_hinge_${side}_${hy > 0 ? 't' : 'b'}`, makeRoundedBox(0.08 * S, 0.06 * S, 0.05 * S, 0.010 * S, 1, 2.4), matDarkSteel);
            hinge.position.set(-sgn * 0.02 * S, hy, -0.045 * S);
            doorHost.add(hinge);
        }

        // License plate decal on left rear door
        if (side === 'l') {
            mountSurfaceDecal('decal_rear_plate', doorSlab, matPlate, [0.34 * S, 0.16 * S], {
                face: '-z', surfaceOffset: 0.0045, offsetUV: [0, -0.26 * S]
            });
        }

        // Asymmetric rear roof-access boarding ladder mounted on right rear door
        if (side === 'r') {
            const ladX = halfRearDoorW * 0.5;
            const ladZ = -0.105 * S;
            for (const lx of [-0.14 * S, 0.14 * S]) {
                makeStrutBetween(
                    `rear_ladder_rail_${lx > 0 ? 'l' : 'r'}`,
                    [ladX + lx, -rearApertureH * 0.42, ladZ],
                    [ladX + lx, rearApertureH * 0.44, ladZ],
                    0.016 * S, matDarkSteel, { parent: doorHost, embed: 0.01 * S }
                );
                for (const sy of [-rearApertureH * 0.34, rearApertureH * 0.34]) {
                    makeStrutBetween(
                        `rear_ladder_standoff_${lx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`,
                        [ladX + lx, sy, -0.03 * S],
                        [ladX + lx, sy, ladZ],
                        0.014 * S, matDarkSteel, { parent: doorHost, embed: 0.01 * S }
                    );
                }
            }
            for (let r = 0; r < 5; r++) {
                const ry = -rearApertureH * 0.34 + r * (rearApertureH * 0.175);
                makeStrutBetween(
                    `rear_ladder_rung_${r}`,
                    [ladX - 0.14 * S, ry, ladZ],
                    [ladX + 0.14 * S, ry, ladZ],
                    0.013 * S, matSteel, { parent: doorHost, embed: 0.01 * S }
                );
            }
        }
    }

    // Rear taillights, amber strobes & dual exhaust pipes
    const exhaustGeo = makeLatheProfile([[0.038 * S, 0], [0.048 * S, 0.02 * S], [0.048 * S, 0.18 * S], [0.034 * S, 0.18 * S]], 10);
    exhaustGeo.rotateX(Math.PI * 0.5);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const tlBezel = makeMesh(`taillight_bezel_${tag}`, makeRecessedPanel(0.16 * S, 0.28 * S, 0.07 * S, 0.020 * S, 0.032 * S, 0.008 * S, { upAxis: '-z' }), matTrim);
        tlBezel.position.set(sgn * (L.width * 0.43), L.groundClearance + 0.56 * S, L.rearWallZ - 0.04 * S);
        const tlRed = makeMesh(`taillight_red_${tag}`, makeRoundedBox(0.10 * S, 0.12 * S, 0.022 * S, 0.006 * S, 1, 2.5), matRedBeacon, false);
        tlRed.position.set(sgn * (L.width * 0.43), L.groundClearance + 0.62 * S, L.rearWallZ - 0.068 * S);
        const tlAmb = makeMesh(`taillight_amber_${tag}`, makeRoundedBox(0.10 * S, 0.08 * S, 0.022 * S, 0.006 * S, 1, 2.5), matAmber, false);
        tlAmb.position.set(sgn * (L.width * 0.43), L.groundClearance + 0.49 * S, L.rearWallZ - 0.068 * S);
        const pipe = makeMesh(`exhaust_pipe_${tag}`, exhaustGeo, matSteel);
        pipe.position.set(sgn * 0.62 * S, L.groundClearance + 0.03 * S, -L.length * 0.5 - 0.08 * S);
        chassisPivot.add(tlBezel, tlRed, tlAmb, pipe);
    }
    exhaustGeo.dispose();

    // Roof emergency lightbar, articulated tactical turret hatch, HVAC pod & asymmetric comms/spotlight
    const lightbarZ = gh.frontTopZ - 0.24 * S;
    const lbBase = markNamedPart(makeMesh(
        'roof_lightbar_base',
        bakeConvexEdgeHighlight(makeRoundedBox(1.24 * S, 0.065 * S, 0.24 * S, 0.015 * S, 2, 2.5)),
        matArmor
    ));
    lbBase.position.set(0, L.roofY + 0.048 * S, lightbarZ);
    const lbBlue = makeMesh('roof_lightbar_blue', makeRoundedBox(0.42 * S, 0.085 * S, 0.20 * S, 0.018 * S, 2, 2.5), matBlueBeacon, false);
    lbBlue.position.set(0.36 * S, L.roofY + 0.105 * S, lightbarZ);
    const lbRed = makeMesh('roof_lightbar_red', makeRoundedBox(0.42 * S, 0.085 * S, 0.20 * S, 0.018 * S, 2, 2.5), matRedBeacon, false);
    lbRed.position.set(-0.36 * S, L.roofY + 0.105 * S, lightbarZ);
    const lbSpeaker = makeMesh('roof_lightbar_speaker', makeRoundedBox(0.24 * S, 0.082 * S, 0.21 * S, 0.014 * S, 1, 2.5), matDarkSteel);
    lbSpeaker.position.set(0, L.roofY + 0.102 * S, lightbarZ);
    chassisPivot.add(lbBase, lbBlue, lbRed, lbSpeaker);

    // Armored roof hatch ring & hinged hatch lid
    const hatchZ = troopMidZ + troopLen * 0.18;
    const hatchRingGeo = makeLatheProfile([
        [0, 0], [L.rHatch + 0.06 * S, 0], [L.rHatch + 0.04 * S, 0.095 * S], [L.rHatch * 0.84, 0.095 * S], [0, 0.08 * S]
    ], 12);
    const hatchRing = markNamedPart(makeMesh('roof_hatch_ring', hatchRingGeo, matArmor));
    hatchRing.position.set(0, L.roofY + 0.015 * S, hatchZ);
    chassisPivot.add(hatchRing);
    hatchRingGeo.dispose();

    const hatchPivot = markNamedPart(mountPivotAtLocal('roof_hatch_pivot', chassisPivot, [0, L.roofY + 0.105 * S, hatchZ - L.rHatch], {
        role: 'roof_hatch', axes: ['x'], limitsDeg: { x: [-95, 0] }
    }));
    const hatchHost = makeOffsetGroup(hatchPivot, 'roof_hatch_offset', { rot: [-openAmount * 1.1, 0, 0] });
    const hatchLidGeo = makeLatheProfile([
        [0, 0], [L.rHatch * 0.96, 0], [L.rHatch * 0.92, 0.055 * S], [0, 0.068 * S]
    ], 12);
    const hatchLid = makeMesh('roof_hatch_lid', hatchLidGeo, matBody);
    hatchLid.position.set(0, 0, L.rHatch);
    hatchHost.add(hatchLid);
    hatchLidGeo.dispose();

    // Roof HVAC filtration unit (aft of hatch)
    const hvacZ = troopZRear + 0.34 * S;
    const hvacPod = markNamedPart(makeMesh(
        'roof_hvac_pod',
        bakeConvexEdgeHighlight(makeRoundedBox(0.92 * S, 0.16 * S, 0.52 * S, 0.025 * S, 2, 2.5)),
        matArmor
    ));
    hvacPod.position.set(0, L.roofY + 0.08 * S, hvacZ);
    chassisPivot.add(hvacPod);

    // Roof unit ID decal (strictly aft of lightbar, between hatch and HVAC; +V = -Z aft on face '+y')
    const roofCenterZ = (gh.frontTopZ + gh.rearTopZ) * 0.5;
    const decalRoofTargetZ = (hatchZ - L.rHatch + hvacZ + 0.26 * S) * 0.5;
    mountSurfaceDecal('decal_roof_unit_id', gh.roofMesh, matRoofId, [0.84 * S, 0.42 * S], {
        face: '+y', surfaceOffset: 0.005, offsetUV: [0, -(decalRoofTargetZ - roofCenterZ)]
    });

    // Asymmetric hero focal accents: front-left roof searchlight + rear-left tactical whip antenna
    const spotPivot = markNamedPart(mountPivotAtLocal('roof_spotlight_pivot', chassisPivot, [0.58 * S, L.roofY + 0.05 * S, gh.frontTopZ + 0.02 * S], {
        role: 'spotlight_yaw', axes: ['y'], limitsDeg: { y: [-75, 75] }
    }));
    const spotHousing = makeMesh('spotlight_housing', makeRoundedBox(0.16 * S, 0.14 * S, 0.18 * S, 0.028 * S, 2, 2.5), matDarkSteel);
    spotHousing.position.set(0, 0.07 * S, 0);
    const spotLens = makeMesh('spotlight_lens', makeRoundedBox(0.11 * S, 0.095 * S, 0.025 * S, 0.012 * S, 1, 2.5), matHeadlight, false);
    spotLens.position.set(0, 0.07 * S, 0.088 * S);
    spotPivot.add(spotHousing, spotLens);

    const antBase = makeMesh('comms_antenna_base', makeRoundedBox(0.08 * S, 0.09 * S, 0.08 * S, 0.016 * S, 1, 2.4), matDarkSteel);
    antBase.position.set(gh.roofHalfW - 0.10 * S, L.roofY + 0.045 * S, L.rearWallZ + 0.22 * S);
    chassisPivot.add(antBase);
    makeStrutBetween(
        'comms_whip_antenna',
        [gh.roofHalfW - 0.10 * S, L.roofY + 0.07 * S, L.rearWallZ + 0.22 * S],
        [gh.roofHalfW - 0.12 * S, L.roofY + 0.78 * S, L.rearWallZ + 0.14 * S],
        [0.014 * S, 0.006 * S], matDarkSteel, { parent: chassisPivot, embed: 0.02 * S }
    );

    // Heavy-duty axles, bolt-on fender flares & 4 run-flat wheels
    const flareGeo = new THREE.TorusGeometry(L.rWheel + 0.062 * S, 0.046 * S, 6, 14, Math.PI);
    flareGeo.rotateY(Math.PI * 0.5);
    for (const [axleTag, zPos, canSteer] of [['f', L.frontAxleZ, true], ['r', L.rearAxleZ, false]]) {
        makeStrutBetween(`axle_beam_${axleTag}`, [-L.trackHalfW, L.rWheel, zPos], [L.trackHalfW, L.rWheel, zPos], 0.058 * S, matDarkSteel, { parent: chassisPivot });
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const flare = makeMesh(`fender_flare_${axleTag}${side}`, flareGeo, matArmor);
            flare.position.set(sgn * (L.width * 0.5 + 0.018 * S), L.rWheel, zPos);
            chassisPivot.add(flare);

            const host = canSteer
                ? mountPivotAtLocal(`steer_${axleTag}${side}_pivot`, chassisPivot, [sgn * L.trackHalfW, L.rWheel, zPos], { role: 'wheel_steer', axes: ['y'], limitsDeg: { y: [-30, 30] } })
                : chassisPivot;
            const wPivot = mountPivotAtLocal(`wheel_${axleTag}${side}_pivot`, host, canSteer ? [0, 0, 0] : [sgn * L.trackHalfW, L.rWheel, zPos], { role: 'wheel_roll', axes: ['x'], limitsDeg: { x: [-360, 360] } });
            buildVehicleWheel(`wheel_${axleTag}${side}`, wPivot, { scale: S, wheelR: L.rWheel, tireW: L.tireW, side, spokeCount: 6 }, { tire: matTire, rim: matRim, rotor: matRotor, caliper: matCaliper });
        }
    }
    flareGeo.dispose();

    // Standardized sockets & physics collider
    addSocket('driver_seat', chassisPivot, interior?.driverSeatPos || [0.40 * S, L.groundClearance + 0.42 * S, L.doorFrontZ - 0.54 * S], [0, 0, 0], { accepts: ['character_driver'] });
    addSocket('passenger_seat_1', chassisPivot, [0.54 * S, L.groundClearance + 0.42 * S, troopMidZ + 0.25 * S], [0, -Math.PI * 0.5, 0], { accepts: ['character_driver'] });
    addSocket('passenger_seat_2', chassisPivot, [-0.54 * S, L.groundClearance + 0.42 * S, troopMidZ + 0.25 * S], [0, Math.PI * 0.5, 0], { accepts: ['character_driver'] });
    addSocket('roof_mount', chassisPivot, [0, L.roofY + 0.11 * S, hatchZ], [0, 0, 0], { accepts: ['weapon_ranged', 'prop_small'] });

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