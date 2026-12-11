// Asset: sport_coupe | Pack: vehicle_pack | OpenPoly3D V1.0 Recipe
// Wide-body 2-door GT Sport Coupe with openable doors, LHD cabin, aero wing toggle & quad exhausts.
// Rig: wheeled_vehicle | Archetype: hero_vehicle_mech (16A_wheeled_aircraft)

export const meta = {
    id: 'sport_coupe',
    name: 'GT Sport Coupe',
    pack: 'vehicle_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.35, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['driveable_vehicle', 'openable_doors'],
    sceneTags: ['vehicle', 'car', 'coupe', 'gt', 'sports_car', 'stylized_hero'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'gt_crimson', options: ['gt_crimson', 'cobalt_touring', 'midnight_carbon'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        chassisLength: { type: 'number', group: 'proportion', default: 3.96, min: 3.64, max: 4.28, step: 0.16 },
        hasRearWing: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'GT Crimson Coupe', values: { colorway: 'gt_crimson', accentColor: '', chassisLength: 3.96, hasRearWing: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Street Coupe', values: { colorway: 'cobalt_touring', accentColor: '', chassisLength: 3.64, hasRearWing: false, openAmount: 0.0, nightMode: false, scale: 0.9 } },
        grand_max: { label: 'Grand Tourer Open', values: { colorway: 'cobalt_touring', accentColor: '#FF9E2C', chassisLength: 4.28, hasRearWing: true, openAmount: 0.8, nightMode: false, scale: 1.1 } },
        night_or_state: { label: 'Midnight Track Spec', values: { colorway: 'midnight_carbon', accentColor: '#00E5FF', chassisLength: 3.80, hasRearWing: true, openAmount: 0.0, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Wingless Fastback Open', values: { colorway: 'gt_crimson', accentColor: '#FFBE0B', chassisLength: 4.12, hasRearWing: false, openAmount: 0.5, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['gt_convertible_roadster', 'track_pit_garage', 'street_racing_circuit_straight', 'motorsport_racer_driver'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeWheelWellChassis,
        buildVehicleGreenhouse, buildArticulatedVehicleDoor, buildVehicleSideMirror,
        buildVehicleWheel, buildVehicleInterior,
        makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile, makeLoftSurface, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['gt_crimson', 'cobalt_touring', 'midnight_carbon'], 'gt_crimson');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const chassisLength = clamp(options.chassisLength, 3.64, 4.28, 3.96);
    const hasRearWing = options.hasRearWing !== undefined ? Boolean(options.hasRearWing) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, chassisLength, hasRearWing, openAmount, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: '16A_wheeled_aircraft', rigClass: 'wheeled_vehicle',
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        gt_crimson: { body: '#C93B4B', trim: '#1E222A', rim: '#D4A24C', caliper: '#FFBE0B', light: '#FFF6E5', stripe: '#FFF6E5', tow: '#FF9E2C' },
        cobalt_touring: { body: '#2F6FD6', trim: '#20252E', rim: '#C6D1DC', caliper: '#E63946', light: '#8FD3F4', stripe: '#EEF5FB', tow: '#E63946' },
        midnight_carbon: { body: '#2B313C', trim: '#171A21', rim: '#8F9AA8', caliper: '#00E5FF', light: '#00E5FF', stripe: '#00E5FF', tow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.gt_crimson;
    const lightHex = resolveHex(accentColor, pal.light);

    const L = strictLayout({
        S,
        length: chassisLength * S,
        width: 1.94 * S,
        groundClearance: 0.19 * S,
        beltlineY: 0.86 * S,
        roofY: 1.56 * S,
        rWheel: 0.39 * S,
        tireW: 0.31 * S,
        frontAxleZ: chassisLength * 0.31 * S,
        rearAxleZ: -chassisLength * 0.31 * S,
        trackHalfW: 0.85 * S,
        doorFrontZ: 0.62 * S,
        doorRearZ: -0.34 * S,
        hoodSlopeDrop: 0.09 * S,
        trunkSlopeDrop: 0.05 * S
    });

    const matBody = makeMat('mat_coupe_body', 'primary_surface', {
        color: pal.body, roughness: roleProfile.roughnessLadder.armorOrPaint || 0.18, metalness: 0.16, hdrClearcoat: 0.85
    });
    const matTrim = makeMat('mat_coupe_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.76, metalness: 0.06, microKind: 'carbon_weave'
    });
    const matInterior = makeMat('mat_coupe_interior', 'cloth_accent', {
        color: '#262A32', roughness: 0.84, metalness: 0.02, microKind: 'leather'
    });
    const matTire = makeMat('mat_coupe_tire', 'secondary_trim', {
        color: '#1D2128', roughness: roleProfile.roughnessLadder.rubberTire || 0.88, metalness: 0.02, microKind: 'rubber', aoAxis: 'radial_x'
    });
    const matRim = makeMat('mat_coupe_rim', 'metal_hardware', {
        color: pal.rim, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92, aoAxis: 'radial_x'
    });
    const matRotor = makeMat('mat_coupe_rotor', 'metal_hardware', {
        color: '#6E7682', roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86, aoAxis: 'radial_x'
    });
    const matCaliper = makeMat('mat_coupe_caliper', 'primary_surface', {
        color: pal.caliper, roughness: 0.26, metalness: 0.20, aoAxis: 'radial_x'
    });
    const matChrome = makeMat('mat_coupe_chrome', 'metal_hardware', {
        color: '#D6DFE8', roughness: 0.16, metalness: 0.58, hdrMetalness: 0.94
    });
    const matTow = makeMat('mat_coupe_tow', 'metal_hardware', {
        color: pal.tow, roughness: 0.28, metalness: 0.52, hdrMetalness: 0.84
    });
    const matGlass = makeMat('mat_coupe_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.08, metalness: 0.15, transparent: true, opacity: 0.52, side: THREE.FrontSide, depthWrite: false
    });
    const matHeadLight = makeMat('mat_coupe_headlight', 'emissive_core', {
        color: lightHex, roughness: 0.12, metalness: 0.05,
        emissive: lightHex, emissiveIntensity: nightMode ? 1.55 : 0.32,
        dayEmissive: lightHex, dayEmissiveIntensity: 0.32, nightEmissive: lightHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matTailLight = makeMat('mat_coupe_taillight', 'emissive_core', {
        color: '#FF2A3C', roughness: 0.14, metalness: 0.05,
        emissive: '#FF2A3C', emissiveIntensity: nightMode ? 1.48 : 0.28,
        dayEmissive: '#FF2A3C', dayEmissiveIntensity: 0.28, nightEmissive: '#FF2A3C', nightEmissiveIntensity: 1.48, nightUseAccent: false
    });
    const matAmber = makeMat('mat_coupe_amber', 'emissive_core', {
        color: '#FF9E2C', roughness: 0.16, metalness: 0.05,
        emissive: '#FF9E2C', emissiveIntensity: nightMode ? 1.1 : 0.2,
        dayEmissive: '#FF9E2C', dayEmissiveIntensity: 0.2, nightEmissive: '#FF9E2C', nightEmissiveIntensity: 1.1, nightUseAccent: false
    });

    const matRoofDecal = makeCanvasDecal('mat_coupe_roof_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = pal.stripe;
        ctx.fillRect(w * 0.36, h * 0.06, w * 0.09, h * 0.88);
        ctx.fillRect(w * 0.55, h * 0.06, w * 0.09, h * 0.88);
        ctx.fillStyle = '#1E222A';
        ctx.fillRect(w * 0.455, h * 0.06, w * 0.09, h * 0.88);
    }, { width: 512, height: 512, roughness: 0.35, metalness: 0.08 });

    const matPlateDecal = makeCanvasDecal('mat_coupe_plate_decal', (ctx, w, h) => {
        ctx.fillStyle = '#EEF5FB';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#1E222A';
        ctx.lineWidth = 18;
        ctx.strokeRect(12, 12, w - 24, h - 24);
        ctx.fillStyle = '#2F6FD6';
        ctx.fillRect(20, 20, 68, h - 40);
        ctx.fillStyle = '#EEF5FB';
        ctx.font = 'bold 42px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('GT', 54, h * 0.52, 56);
        ctx.fillStyle = '#1E222A';
        ctx.font = 'bold 104px sans-serif';
        ctx.fillText('OP3D-86', w * 0.58, h * 0.54, w * 0.72);
    }, { width: 512, height: 192, roughness: 0.42, metalness: 0.12, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.gt_crimson;
        const lx = rHex(applied.accentColor, p.light);
        if (matByName.mat_coupe_body) matByName.mat_coupe_body.color.set(p.body);
        if (matByName.mat_coupe_trim) matByName.mat_coupe_trim.color.set(p.trim);
        if (matByName.mat_coupe_rim) matByName.mat_coupe_rim.color.set(p.rim);
        if (matByName.mat_coupe_caliper) matByName.mat_coupe_caliper.color.set(p.caliper);
        if (matByName.mat_coupe_tow) matByName.mat_coupe_tow.color.set(p.tow);
        if (matByName.mat_coupe_headlight) {
            matByName.mat_coupe_headlight.color.set(lx);
            setDayEmissive(matByName.mat_coupe_headlight, lx, 0.32);
            setNightEmissive(matByName.mat_coupe_headlight, lx, 1.55);
        }
    });

    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, 0, 0], {
        role: 'vehicle_chassis', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-6, 6], z: [-6, 6] }
    }));

    const chassisGeo = makeWheelWellChassis({
        length: L.length, width: L.width, groundClearance: L.groundClearance, beltlineY: L.beltlineY,
        hoodSlopeDrop: L.hoodSlopeDrop, trunkSlopeDrop: L.trunkSlopeDrop,
        doorCutout: { zRear: L.doorRearZ, zFront: L.doorFrontZ, botY: L.groundClearance + 0.12 * S },
        axles: [
            { z: L.frontAxleZ, wheelRadius: L.rWheel, clearance: 0.048 * S, tireWidth: L.tireW },
            { z: L.rearAxleZ, wheelRadius: L.rWheel, clearance: 0.048 * S, tireWidth: L.tireW }
        ]
    });
    const lowerChassis = markNamedPart(makeMesh('car_lower_chassis', chassisGeo, matBody));
    chassisPivot.add(lowerChassis);
    chassisGeo.dispose();

    const splitter = makeMesh('front_splitter', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 1.0, 0.055 * S, 0.26 * S, 0.012 * S, 2, 2.5)), matTrim);
    splitter.position.set(0, L.groundClearance + 0.018 * S, L.length * 0.5 - 0.02 * S);
    const grille = makeMesh('front_grille', makeRecessedPanel(L.width * 0.52, 0.20 * S, 0.08 * S, 0.022 * S, 0.042 * S, 0.008 * S), matTrim);
    grille.position.set(0, L.groundClearance + 0.22 * S, L.length * 0.5 - 0.01 * S);
    const grilleBar = makeMesh('grille_accent_bar', makeRoundedBox(L.width * 0.46, 0.026 * S, 0.03 * S, 0.006 * S, 1, 2.5), matChrome);
    grilleBar.position.set(0, L.groundClearance + 0.22 * S, L.length * 0.5 + 0.018 * S);

    const hoodBulge = makeMesh('hood_power_bulge', bakeConvexEdgeHighlight(makeRoundedBox(0.76 * S, 0.065 * S, 0.88 * S, 0.024 * S, 2, 2.4, 0.82)), matBody);
    hoodBulge.rotation.x = 0.095;
    hoodBulge.position.set(0, L.beltlineY - 0.045 * S, L.doorFrontZ + 0.58 * S);

    const diffuser = makeMesh('rear_diffuser', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.94, 0.16 * S, 0.18 * S, 0.016 * S, 2, 2.5)), matTrim);
    diffuser.position.set(0, L.groundClearance + 0.075 * S, -L.length * 0.5 + 0.02 * S);
    chassisPivot.add(splitter, grille, grilleBar, hoodBulge, diffuser);

    for (const [idx, fx] of [-0.34, -0.12, 0.12, 0.34].entries()) {
        const dFin = makeMesh(`diffuser_fin_${idx}`, makeRoundedBox(0.028 * S, 0.14 * S, 0.16 * S, 0.006 * S, 1, 2.4), matTrim);
        dFin.position.set(fx * S, L.groundClearance + 0.068 * S, -L.length * 0.5 - 0.03 * S);
        chassisPivot.add(dFin);
    }

    const plateHost = makeMesh('rear_plate_housing', makeRoundedBox(0.46 * S, 0.16 * S, 0.036 * S, 0.008 * S, 1, 2.5), matTrim);
    plateHost.position.set(0, L.groundClearance + 0.28 * S, -L.length * 0.5 - 0.006 * S);
    chassisPivot.add(plateHost);
    mountSurfaceDecal('rear_license_plate', plateHost, matPlateDecal, [0.42 * S, 0.13 * S], { face: '-z', surfaceOffset: 0.0045 });

    const exhaustGeo = makeLatheProfile([
        [0, 0], [0.038 * S, 0], [0.044 * S, 0.02 * S], [0.044 * S, 0.15 * S],
        [0.034 * S, 0.15 * S], [0.030 * S, 0.07 * S], [0, 0.07 * S]
    ], 10);
    exhaustGeo.rotateX(Math.PI * 0.5);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        for (const [i, offX] of [0.50, 0.61].entries()) {
            const pipe = makeMesh(`exhaust_tip_${tag}${i + 1}`, exhaustGeo, matChrome);
            pipe.position.set(sgn * offX * S, L.groundClearance + 0.08 * S, -L.length * 0.5 - 0.06 * S);
            chassisPivot.add(pipe);
        }
    }
    exhaustGeo.dispose();

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const canard = makeMesh(`splitter_canard_${tag}`, makeRoundedBox(0.08 * S, 0.045 * S, 0.20 * S, 0.008 * S, 1, 2.4), matTrim);
        canard.rotation.z = sgn * 0.22;
        canard.position.set(sgn * (L.width * 0.5 + 0.01 * S), L.groundClearance + 0.12 * S, L.length * 0.5 - 0.14 * S);

        const intake = makeMesh(`front_intake_${tag}`, makeRecessedPanel(0.32 * S, 0.15 * S, 0.07 * S, 0.02 * S, 0.034 * S, 0.006 * S), matTrim);
        intake.position.set(sgn * 0.64 * S, L.groundClearance + 0.19 * S, L.length * 0.5 - 0.014 * S);

        const hoodVent = makeMesh(`hood_vent_${tag}`, makeRecessedPanel(0.24 * S, 0.038 * S, 0.30 * S, 0.02 * S, 0.02 * S, 0.006 * S, { upAxis: '+y' }), matTrim);
        hoodVent.rotation.x = 0.095;
        hoodVent.position.set(sgn * 0.46 * S, L.beltlineY - 0.048 * S, L.doorFrontZ + 0.50 * S);

        const skirt = makeMesh(`side_skirt_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.07 * S, L.frontAxleZ - L.rearAxleZ - 0.92 * S, 0.012 * S, 2, 2.5)), matTrim);
        skirt.position.set(sgn * (L.width * 0.5 + 0.015 * S), L.groundClearance + 0.032 * S, 0);

        const sideScoop = makeMesh(`side_scoop_${tag}`, makeRecessedPanel(0.055 * S, 0.24 * S, 0.38 * S, 0.022 * S, 0.032 * S, 0.006 * S, { upAxis: sgn > 0 ? '+x' : '-x' }), matTrim);
        sideScoop.position.set(sgn * (L.width * 0.5 - 0.008 * S), L.groundClearance + 0.36 * S, L.doorRearZ - 0.24 * S);

        const hlY = L.beltlineY - 0.22 * S;
        const hlBezel = makeMesh(`headlight_bezel_${tag}`, makeRecessedPanel(0.36 * S, 0.13 * S, 0.08 * S, 0.02 * S, 0.036 * S, 0.007 * S), matTrim);
        hlBezel.position.set(sgn * 0.64 * S, hlY, L.length * 0.5 - 0.015 * S);
        const hlLens = makeMesh(`headlight_lens_${tag}`, makeRoundedBox(0.29 * S, 0.068 * S, 0.024 * S, 0.009 * S, 1, 2.8), matHeadLight, false);
        hlLens.position.set(sgn * 0.64 * S, hlY, L.length * 0.5 + 0.014 * S);

        const tlBezel = makeMesh(`taillight_bezel_${tag}`, makeRecessedPanel(0.38 * S, 0.11 * S, 0.07 * S, 0.018 * S, 0.03 * S, 0.006 * S), matTrim);
        tlBezel.rotation.y = Math.PI;
        tlBezel.position.set(sgn * 0.60 * S, L.beltlineY - 0.16 * S, -L.length * 0.5 + 0.012 * S);
        const tlLens = makeMesh(`taillight_lens_${tag}`, makeRoundedBox(0.31 * S, 0.058 * S, 0.024 * S, 0.008 * S, 1, 2.8), matTailLight, false);
        tlLens.position.set(sgn * 0.60 * S, L.beltlineY - 0.16 * S, -L.length * 0.5 - 0.015 * S);

        const marker = makeMesh(`side_marker_${tag}`, makeRoundedBox(0.022 * S, 0.032 * S, 0.11 * S, 0.006 * S, 1, 2.6), matAmber, false);
        marker.position.set(sgn * (L.width * 0.5 + 0.004 * S), L.groundClearance + 0.28 * S, L.frontAxleZ + 0.44 * S);

        chassisPivot.add(canard, intake, hoodVent, skirt, sideScoop, hlBezel, hlLens, tlBezel, tlLens, marker);
    }

    const rearLightBar = makeMesh('rear_lightbar_strip', makeRoundedBox(0.84 * S, 0.034 * S, 0.022 * S, 0.006 * S, 1, 2.8), matTailLight, false);
    rearLightBar.position.set(0, L.beltlineY - 0.16 * S, -L.length * 0.5 - 0.012 * S);
    chassisPivot.add(rearLightBar);

    const towGeo = new THREE.TorusGeometry(0.048 * S, 0.014 * S, 8, 16);
    towGeo.rotateX(Math.PI * 0.5);
    const towHook = makeMesh('front_tow_hook_r', towGeo, matTow);
    towHook.position.set(-0.52 * S, L.groundClearance + 0.12 * S, L.length * 0.5 + 0.055 * S);
    const towStem = makeMesh('front_tow_stem_r', makeRoundedBox(0.032 * S, 0.032 * S, 0.08 * S, 0.006 * S, 1, 2.4), matTrim);
    towStem.position.set(-0.52 * S, L.groundClearance + 0.12 * S, L.length * 0.5 + 0.005 * S);
    chassisPivot.add(towHook, towStem);
    towGeo.dispose();

    const fuelCapGeo = makeLatheProfile([[0, 0], [0.068 * S, 0], [0.072 * S, 0.018 * S], [0.060 * S, 0.024 * S], [0, 0.024 * S]], 14);
    fuelCapGeo.rotateZ(-Math.PI * 0.5);
    const fuelCap = makeMesh('fuel_filler_cap_l', fuelCapGeo, matChrome);
    fuelCap.position.set(L.width * 0.5 - 0.006 * S, L.beltlineY - 0.12 * S, L.rearAxleZ + 0.14 * S);
    chassisPivot.add(fuelCap);
    fuelCapGeo.dispose();

    const gh = buildVehicleGreenhouse('coupe_greenhouse', chassisPivot, {
        scale: S, beltlineY: L.beltlineY, roofY: L.roofY, cabinHalfW: L.width * 0.44, roofHalfW: L.width * 0.35,
        frontBotZ: L.doorFrontZ, frontTopZ: 0.16 * S, rearBotZ: -1.32 * S, rearTopZ: -0.78 * S,
        openableFrontDoors: true, doorFrontZ: L.doorFrontZ, doorRearZ: L.doorRearZ
    }, { body: matBody, trim: matTrim, glass: matGlass });

    mountSurfaceDecal('roof_racing_stripe', gh.roofMesh, matRoofDecal, [0.44 * S, 0.86 * S], { face: '+y', surfaceOffset: 0.0045 });

    const finGeo = makeBeveledExtrude([[0, 0], [0.18 * S, 0], [0.03 * S, 0.085 * S], [-0.02 * S, 0.075 * S]], 0.026 * S, 0.006 * S, { axis: 'x' });
    const sharkFin = makeMesh('roof_sharkfin', finGeo, matTrim);
    sharkFin.position.set(0, L.roofY + 0.012 * S, -0.66 * S);
    chassisPivot.add(sharkFin);
    finGeo.dispose();

    for (const side of ['l', 'r']) {
        const door = buildArticulatedVehicleDoor(side, chassisPivot, {
            scale: S, greenhouse: gh, doorFrontZ: L.doorFrontZ, doorRearZ: L.doorRearZ,
            doorBotY: L.groundClearance + 0.12 * S, beltlineY: L.beltlineY, bodyHalfW: L.width * 0.5, openAmount
        }, { body: matBody, trim: matTrim, interior: matInterior, glass: matGlass });
        buildVehicleSideMirror(side, door, { body: matBody, trim: matTrim, glass: matGlass }, { scale: S });
    }

    const interior = buildVehicleInterior(chassisPivot, {
        scale: S, width: L.width, groundClearance: L.groundClearance, beltlineY: L.beltlineY,
        doorFrontZ: L.doorFrontZ, hudColor: lightHex
    }, { trim: matTrim, interior: matInterior });

    if (hasRearWing) {
        const wingY = L.beltlineY + 0.24 * S;
        const wingZ = -L.length * 0.5 + 0.18 * S;
        const wingHalfW = L.width * 0.48;
        const wingGeo = makeLoftSurface(
            [[-wingHalfW, wingY, wingZ], [0, wingY + 0.018 * S, wingZ], [wingHalfW, wingY, wingZ]],
            [
                { t: 0, profile: 'airfoil', thickness: 0.042 * S, chord: 0.24 * S },
                { t: 0.5, profile: 'airfoil', thickness: 0.048 * S, chord: 0.28 * S },
                { t: 1, profile: 'airfoil', thickness: 0.042 * S, chord: 0.24 * S }
            ],
            { tubularSeg: 10, radialSeg: 10, normalHint: [0, 1, 0], binormalHint: [0, 0, 1] }
        );
        chassisPivot.add(markNamedPart(makeMesh('rear_gt_wing', wingGeo, matTrim)));
        wingGeo.dispose();

        const epGeo = makeBeveledExtrude([[-0.15 * S, -0.07 * S], [0.16 * S, -0.05 * S], [0.14 * S, 0.08 * S], [-0.12 * S, 0.09 * S]], 0.022 * S, 0.005 * S, { axis: 'x' });
        const pylonGeo = makeBeveledExtrude([[-0.08 * S, 0], [0.09 * S, 0], [0.06 * S, 0.30 * S], [-0.06 * S, 0.30 * S]], 0.032 * S, 0.006 * S, { axis: 'x' });
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const endplate = makeMesh(`wing_endplate_${tag}`, epGeo, matBody);
            endplate.position.set(sgn * (wingHalfW + 0.005 * S), wingY + 0.005 * S, wingZ);
            const pylon = makeMesh(`wing_pylon_${tag}`, pylonGeo, matTrim);
            pylon.position.set(sgn * 0.44 * S, L.beltlineY - 0.08 * S, wingZ + 0.02 * S);
            chassisPivot.add(endplate, pylon);
        }
        epGeo.dispose();
        pylonGeo.dispose();
    } else {
        const ducktail = makeMesh('rear_ducktail_lip', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.86, 0.075 * S, 0.16 * S, 0.016 * S, 2, 2.4)), matTrim);
        ducktail.rotation.x = -0.32;
        ducktail.position.set(0, L.beltlineY - 0.01 * S, -L.length * 0.5 + 0.12 * S);
        chassisPivot.add(ducktail);
    }

    const flareGeo = new THREE.TorusGeometry(L.rWheel + 0.052 * S, 0.038 * S, 6, 14, Math.PI);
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
            buildVehicleWheel(`wheel_${axleTag}${side}`, wPivot, { scale: S, wheelR: L.rWheel, tireW: L.tireW, side, spokeCount: 5 }, { tire: matTire, rim: matRim, rotor: matRotor, caliper: matCaliper });
        }
    }
    flareGeo.dispose();

    addSocket('driver_seat', chassisPivot, interior?.driverSeatPos || [0.36 * S, L.groundClearance + 0.34 * S, 0.02 * S], [0, 0, 0], { accepts: ['character_driver'] });
    addSocket('thruster_fx_l', chassisPivot, [0.55 * S, L.groundClearance + 0.08 * S, -L.length * 0.5 - 0.06 * S], [0, Math.PI, 0], { accepts: ['vfx_thruster'] });
    addSocket('thruster_fx_r', chassisPivot, [-0.55 * S, L.groundClearance + 0.08 * S, -L.length * 0.5 - 0.06 * S], [0, Math.PI, 0], { accepts: ['vfx_thruster'] });
    addAutoCollider(chassisPivot, { name: 'col_coupe_body', type: 'box', parentNode: chassisPivot, layer: 'vehicle' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom',
        rigMetrics: { wheelRadius: Number(L.rWheel.toFixed(4)), wheelbase: Number((L.frontAxleZ - L.rearAxleZ).toFixed(4)) }
    });
}