// Asset: apex_gt_sport_car | Pack: racing_pack | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16A_wheeled_aircraft | Rig: wheeled_vehicle | Style: stylized_hero GT Supercar
export const meta = {
    id: 'apex_gt_sport_car',
    name: 'Apex GT Sport Car',
    pack: 'racing_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.35, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['driveable_vehicle', 'openable_doors'],
    sceneTags: ['vehicle', 'sport_car', 'supercar', 'racing', 'stylized_hero'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'crimson_gt', options: ['crimson_gt', 'cobalt_apex', 'solar_yellow', 'obsidian_carbon'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        chassisLength: { type: 'number', group: 'proportion', default: 4.08, min: 3.76, max: 4.36, step: 0.15 },
        rearWingStyle: { type: 'select', group: 'structure', default: 'gt_swan', options: ['gt_swan', 'ducktail', 'none'] },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Crimson GT', values: { colorway: 'crimson_gt', accentColor: '', chassisLength: 4.08, rearWingStyle: 'gt_swan', openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Touring', values: { colorway: 'solar_yellow', accentColor: '', chassisLength: 3.76, rearWingStyle: 'none', openAmount: 0.0, nightMode: false, scale: 0.9 } },
        grand_max: { label: 'Grand Track Open', values: { colorway: 'cobalt_apex', accentColor: '', chassisLength: 4.36, rearWingStyle: 'gt_swan', openAmount: 0.75, nightMode: false, scale: 1.1 } },
        night_or_state: { label: 'Night Obsidian', values: { colorway: 'obsidian_carbon', accentColor: '#00E5FF', chassisLength: 4.08, rearWingStyle: 'ducktail', openAmount: 0.0, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Cobalt Ducktail Open', values: { colorway: 'cobalt_apex', accentColor: '#FF9E2C', chassisLength: 4.21, rearWingStyle: 'ducktail', openAmount: 0.45, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['racing_pit_lane_garage', 'apex_formula_racer', 'racing_starting_gantry', 'racing_paddock_mechanic'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeCanvasDecal, mountSurfaceDecal, mountPivotAtLocal,
        makeWheelWellChassis, buildVehicleGreenhouse, buildArticulatedVehicleDoor,
        buildVehicleSideMirror, buildVehicleWheel, buildVehicleInterior,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeBeveledExtrude,
        makeLoftSurface, makeStrutBetween, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['crimson_gt', 'cobalt_apex', 'solar_yellow', 'obsidian_carbon'], 'crimson_gt');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const chassisLength = clamp(options.chassisLength, 3.76, 4.36, 4.08);
    const rearWingStyle = pick(options.rearWingStyle, ['gt_swan', 'ducktail', 'none'], 'gt_swan');
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, chassisLength, rearWingStyle, openAmount, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: '16A_wheeled_aircraft', rigClass: 'wheeled_vehicle',
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        crimson_gt: { body: '#C93B4B', stripe: '#FFF6E5', trim: '#1E222A', rim: '#D4A24C', caliper: '#FFBE0B', light: '#E6F9FF', tow: '#FF9E2C' },
        cobalt_apex: { body: '#2F6FD6', stripe: '#EEF5FB', trim: '#1B2028', rim: '#C6D2DE', caliper: '#E63946', light: '#00E5FF', tow: '#E63946' },
        solar_yellow: { body: '#E8B22C', stripe: '#1E222A', trim: '#1D2128', rim: '#3A414A', caliper: '#C93B4B', light: '#FFF6E5', tow: '#C93B4B' },
        obsidian_carbon: { body: '#262B34', stripe: '#00E5FF', trim: '#15181E', rim: '#9AA4B2', caliper: '#00E5FF', light: '#00E5FF', tow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.crimson_gt;
    const lightHex = resolveHex(accentColor, pal.light);
    const accentHex = resolveHex(accentColor, pal.tow);

    const L = strictLayout({
        S,
        length: chassisLength * S,
        width: 1.96 * S,
        groundClearance: 0.19 * S,
        beltlineY: 0.86 * S,
        roofY: 1.56 * S,
        rWheel: 0.39 * S,
        tireW: 0.31 * S,
        frontAxleZ: chassisLength * 0.305 * S,
        rearAxleZ: -chassisLength * 0.305 * S,
        trackHalfW: 0.85 * S,
        doorFrontZ: 0.62 * S,
        doorRearZ: -0.34 * S,
        cabinHalfW: 0.86 * S,
        roofHalfW: 0.69 * S,
        frontTopZ: 0.18 * S,
        rearBotZ: -1.24 * S,
        rearTopZ: -0.84 * S,
        smooth: roleProfile.smoothness || 2.5
    });

    const matBody = makeMat('mat_gt_body', 'primary_surface', {
        color: pal.body, roughness: 0.18, metalness: 0.16,
        hdrClearcoat: 0.86, hdrClearcoatRoughness: 0.08
    });
    const matCarbon = makeMat('mat_gt_carbon', 'secondary_trim', {
        color: pal.trim, roughness: 0.72, metalness: 0.08, microKind: 'carbon_weave'
    });
    const matInterior = makeMat('mat_gt_interior', 'secondary_trim', {
        color: '#252932', roughness: 0.78, metalness: 0.04, microKind: 'leather'
    });
    const matTire = makeMat('mat_gt_tire', 'secondary_trim', {
        color: '#1C2026', roughness: 0.88, metalness: 0.02, microKind: 'rubber', aoAxis: 'radial_x'
    });
    const matRim = makeMat('mat_gt_rim', 'metal_hardware', {
        color: pal.rim, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.92, aoAxis: 'radial_x'
    });
    const matRotor = makeMat('mat_gt_rotor', 'metal_hardware', {
        color: '#727A86', roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86, aoAxis: 'radial_x'
    });
    const matCaliper = makeMat('mat_gt_caliper', 'primary_surface', {
        color: pal.caliper, roughness: 0.26, metalness: 0.22, aoAxis: 'radial_x'
    });
    const matChrome = makeMat('mat_gt_chrome', 'metal_hardware', {
        color: '#D4DEE8', roughness: 0.16, metalness: 0.58, hdrMetalness: 0.94
    });
    const matTow = makeMat('mat_gt_tow', 'metal_hardware', {
        color: accentHex, roughness: 0.26, metalness: 0.48, hdrMetalness: 0.82
    });
    const matGlass = makeMat('mat_gt_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.08, metalness: 0.15,
        transparent: true, opacity: 0.50, side: THREE.FrontSide, depthWrite: false
    });
    const matHeadlight = makeMat('mat_gt_headlight', 'emissive_core', {
        color: lightHex, roughness: 0.12, metalness: 0.05,
        emissive: lightHex, emissiveIntensity: nightMode ? 1.55 : 0.32,
        dayEmissive: lightHex, dayEmissiveIntensity: 0.32,
        nightEmissive: lightHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matTaillight = makeMat('mat_gt_taillight', 'emissive_core', {
        color: '#FF2438', roughness: 0.14, metalness: 0.05,
        emissive: '#FF2438', emissiveIntensity: nightMode ? 1.50 : 0.28,
        dayEmissive: '#FF2438', dayEmissiveIntensity: 0.28,
        nightEmissive: '#FF2438', nightEmissiveIntensity: 1.50, nightUseAccent: false
    });

    const matHoodLivery = makeCanvasDecal('mat_gt_hood_livery', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = pal.stripe;
        ctx.fillRect(w * 0.36, 0, w * 0.10, h);
        ctx.fillRect(w * 0.54, 0, w * 0.10, h);
        ctx.fillStyle = '#181B22';
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.52, w * 0.20, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = pal.stripe;
        ctx.lineWidth = 10;
        ctx.stroke();
        ctx.fillStyle = '#FFF6E5';
        ctx.font = 'bold 116px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('07', w * 0.5, h * 0.54, w * 0.34);
    }, { width: 512, height: 512, roughness: 0.24, metalness: 0.10 });

    const matRearPlate = makeCanvasDecal('mat_gt_rear_plate', (ctx, w, h) => {
        ctx.fillStyle = '#14171F';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = accentHex;
        ctx.lineWidth = 16;
        ctx.strokeRect(12, 12, w - 24, h - 24);
        ctx.fillStyle = '#FFF6E5';
        ctx.font = 'bold 118px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('APEX-07', w * 0.5, h * 0.54, w - 64);
    }, { width: 512, height: 192, transparent: false, roughness: 0.32, metalness: 0.08 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.crimson_gt;
        const lx = rHex(applied.accentColor, p.light);
        const ax = rHex(applied.accentColor, p.tow);
        if (matByName.mat_gt_body) matByName.mat_gt_body.color.set(p.body);
        if (matByName.mat_gt_carbon) matByName.mat_gt_carbon.color.set(p.trim);
        if (matByName.mat_gt_rim) matByName.mat_gt_rim.color.set(p.rim);
        if (matByName.mat_gt_caliper) matByName.mat_gt_caliper.color.set(p.caliper);
        if (matByName.mat_gt_tow) matByName.mat_gt_tow.color.set(ax);
        if (matByName.mat_gt_headlight) {
            matByName.mat_gt_headlight.color.set(lx);
            setDayEmissive(matByName.mat_gt_headlight, lx, 0.32);
            setNightEmissive(matByName.mat_gt_headlight, lx, 1.55);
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
        hoodSlopeDrop: 0.12 * S,
        trunkSlopeDrop: 0.05 * S,
        hoodLength: 1.24 * S,
        trunkLength: 0.86 * S,
        doorCutout: { zRear: L.doorRearZ, zFront: L.doorFrontZ, botY: L.groundClearance + 0.13 * S },
        axles: [
            { z: L.frontAxleZ, wheelRadius: L.rWheel, clearance: 0.052 * S, tireWidth: L.tireW },
            { z: L.rearAxleZ, wheelRadius: L.rWheel, clearance: 0.052 * S, tireWidth: L.tireW }
        ]
    });
    const lowerChassis = markNamedPart(makeMesh('sport_lower_chassis', chassisGeo, matBody));
    chassisPivot.add(lowerChassis);
    chassisGeo.dispose();

    const splitter = makeMesh('front_splitter', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 1.01, 0.055 * S, 0.28 * S, 0.012 * S, 2, L.smooth)), matCarbon);
    splitter.position.set(0, L.groundClearance + 0.022 * S, L.length * 0.5 - 0.02 * S);
    const grille = makeMesh('front_grille', makeRecessedPanel(L.width * 0.54, 0.20 * S, 0.08 * S, 0.020 * S, 0.045 * S, 0.008 * S), matCarbon);
    grille.position.set(0, L.groundClearance + 0.21 * S, L.length * 0.5 - 0.012 * S);
    const hoodVent = makeMesh('hood_aero_vent', makeRecessedPanel(0.56 * S, 0.05 * S, 0.34 * S, 0.028 * S, 0.024 * S, 0.008 * S, { upAxis: '+y' }), matCarbon);
    hoodVent.position.set(0, L.beltlineY - 0.068 * S, L.frontAxleZ + 0.06 * S);
    hoodVent.rotation.x = 0.095;
    chassisPivot.add(splitter, grille, hoodVent);

    const towGeo = new THREE.TorusGeometry(0.048 * S, 0.014 * S, 8, 16);
    towGeo.rotateX(Math.PI * 0.5);
    const towHook = makeMesh('front_tow_hook', towGeo, matTow);
    towHook.position.set(0.54 * S, L.groundClearance + 0.14 * S, L.length * 0.5 + 0.042 * S);
    const towStem = makeMesh('front_tow_stem', makeRoundedBox(0.036 * S, 0.028 * S, 0.08 * S, 0.006 * S, 1, 2.2), matCarbon);
    towStem.position.set(0.54 * S, L.groundClearance + 0.14 * S, L.length * 0.5 - 0.01 * S);
    chassisPivot.add(towHook, towStem);
    towGeo.dispose();

    const fuelCapGeo = makeLatheProfile([[0, 0], [0.062 * S, 0], [0.062 * S, 0.018 * S], [0.052 * S, 0.024 * S], [0, 0.024 * S]], 14);
    fuelCapGeo.rotateZ(-Math.PI * 0.5);
    const fuelCap = makeMesh('rear_fuel_cap', fuelCapGeo, matChrome);
    fuelCap.position.set(L.width * 0.5 - 0.008 * S, L.beltlineY - 0.14 * S, L.rearAxleZ + 0.24 * S);
    chassisPivot.add(fuelCap);
    fuelCapGeo.dispose();

    const diffuser = makeMesh('rear_diffuser', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.96, 0.15 * S, 0.20 * S, 0.014 * S, 2, L.smooth)), matCarbon);
    diffuser.position.set(0, L.groundClearance + 0.068 * S, -L.length * 0.5 + 0.02 * S);
    chassisPivot.add(diffuser);
    for (const xOff of [-0.34, -0.12, 0.12, 0.34]) {
        const fin = makeMesh(`diffuser_fin_${xOff > 0 ? 'l' : 'r'}_${Math.round(Math.abs(xOff) * 100)}`, makeRoundedBox(0.026 * S, 0.12 * S, 0.22 * S, 0.006 * S, 1, 2.4), matCarbon);
        fin.position.set(xOff * S, L.groundClearance + 0.055 * S, -L.length * 0.5 - 0.015 * S);
        chassisPivot.add(fin);
    }

    const exhaustGeo = makeLatheProfile([[0, 0], [0.036 * S, 0], [0.042 * S, 0.02 * S], [0.042 * S, 0.17 * S], [0.032 * S, 0.17 * S], [0.032 * S, 0.03 * S], [0, 0.03 * S]], 12);
    exhaustGeo.rotateX(Math.PI * 0.5);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        for (const [idx, dx] of [0.46, 0.57].entries()) {
            const pipe = makeMesh(`exhaust_tip_${tag}_${idx + 1}`, exhaustGeo, matChrome);
            pipe.position.set(sgn * dx * S, L.groundClearance + 0.08 * S, -L.length * 0.5 - 0.065 * S);
            chassisPivot.add(pipe);
        }
    }
    exhaustGeo.dispose();

    const rearPlateHost = makeMesh('rear_plate_backing', makeRoundedBox(0.46 * S, 0.16 * S, 0.026 * S, 0.006 * S, 1, 2.4), matCarbon);
    rearPlateHost.position.set(0, L.groundClearance + 0.31 * S, -L.length * 0.5 - 0.004 * S);
    chassisPivot.add(rearPlateHost);
    mountSurfaceDecal('decal_rear_plate', rearPlateHost, matRearPlate, [0.43 * S, 0.145 * S], { face: '-z', surfaceOffset: 0.0045 });

    const louverSpanZ = (-L.length * 0.5 + 0.24 * S) - L.rearBotZ;
    for (let i = 0; i < 3; i++) {
        const zSlat = L.rearBotZ - 0.08 * S + (louverSpanZ * (i + 0.5)) / 3.2;
        const slat = makeMesh(`engine_louver_${i + 1}`, makeRoundedBox(L.width * 0.52, 0.034 * S, 0.11 * S, 0.008 * S, 1, 2.4), matCarbon);
        slat.position.set(0, L.beltlineY - 0.015 * S - i * 0.012 * S, zSlat);
        slat.rotation.x = -0.14;
        chassisPivot.add(slat);
    }

    const gh = buildVehicleGreenhouse('sport_greenhouse', chassisPivot, {
        scale: S, beltlineY: L.beltlineY, roofY: L.roofY,
        cabinHalfW: L.cabinHalfW, roofHalfW: L.roofHalfW,
        frontBotZ: L.doorFrontZ, frontTopZ: L.frontTopZ,
        rearBotZ: L.rearBotZ, rearTopZ: L.rearTopZ,
        openableFrontDoors: true, doorFrontZ: L.doorFrontZ, doorRearZ: L.doorRearZ
    }, { body: matBody, trim: matCarbon, glass: matGlass });

    const roofScoop = makeMesh('roof_aero_scoop', bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.085 * S, 0.42 * S, 0.022 * S, 2, 2.4, 0.82)), matCarbon);
    roofScoop.position.set(0, L.roofY + 0.036 * S, -0.14 * S);
    const roofFin = makeMesh('roof_shark_antenna', makeBeveledExtrude([[0, 0], [0.16 * S, 0], [0.03 * S, 0.075 * S]], 0.022 * S, 0.005 * S, { axis: 'x' }), matCarbon);
    roofFin.position.set(0, L.roofY + 0.006 * S, L.rearTopZ + 0.14 * S);
    chassisPivot.add(roofScoop, roofFin);

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const door = buildArticulatedVehicleDoor(side, chassisPivot, {
            scale: S, greenhouse: gh, doorFrontZ: L.doorFrontZ, doorRearZ: L.doorRearZ,
            doorBotY: L.groundClearance + 0.13 * S, beltlineY: L.beltlineY, bodyHalfW: L.width * 0.5, openAmount
        }, { body: matBody, trim: matCarbon, interior: matInterior, glass: matGlass });
        buildVehicleSideMirror(side, door, { body: matBody, trim: matCarbon, glass: matGlass }, { scale: S });

        const skirt = makeMesh(`side_skirt_${side}`, bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.075 * S, (L.frontAxleZ - L.rearAxleZ) - L.rWheel * 2.18, 0.014 * S, 2, 2.5)), matCarbon);
        skirt.position.set(sgn * (L.width * 0.5 + 0.014 * S), L.groundClearance + 0.042 * S, 0);

        const canard = makeMesh(`front_canard_${side}`, makeRoundedBox(0.08 * S, 0.022 * S, 0.18 * S, 0.006 * S, 1, 2.2), matCarbon);
        canard.position.set(sgn * (L.width * 0.5 + 0.015 * S), L.groundClearance + 0.17 * S, L.length * 0.5 - 0.16 * S);
        canard.rotation.z = sgn * 0.24;

        const sideIntake = makeMesh(`side_intake_${side}`, makeRecessedPanel(0.08 * S, 0.26 * S, 0.34 * S, 0.024 * S, 0.042 * S, 0.008 * S, { upAxis: sgn > 0 ? '+x' : '-x' }), matCarbon);
        sideIntake.position.set(sgn * (L.width * 0.5 - 0.018 * S), L.groundClearance + 0.34 * S, L.doorRearZ - 0.24 * S);

        const brakeDuct = makeMesh(`front_brake_duct_${side}`, makeRecessedPanel(0.28 * S, 0.16 * S, 0.07 * S, 0.020 * S, 0.036 * S, 0.007 * S), matCarbon);
        brakeDuct.position.set(sgn * 0.68 * S, L.groundClearance + 0.19 * S, L.length * 0.5 - 0.016 * S);

        const hlY = L.beltlineY - 0.22 * S;
        const hlBezel = makeMesh(`headlight_bezel_${side}`, makeRecessedPanel(0.36 * S, 0.125 * S, 0.08 * S, 0.018 * S, 0.036 * S, 0.008 * S), matCarbon);
        hlBezel.position.set(sgn * 0.64 * S, hlY, L.length * 0.5 - 0.014 * S);
        const hlLens = makeMesh(`headlight_drl_${side}`, makeRoundedBox(0.30 * S, 0.058 * S, 0.026 * S, 0.009 * S, 1, 2.8), matHeadlight, false);
        hlLens.position.set(sgn * 0.64 * S, hlY, L.length * 0.5 + 0.015 * S);

        chassisPivot.add(skirt, canard, sideIntake, brakeDuct, hlBezel, hlLens);
    }

    const tlHousing = makeMesh('taillight_housing', makeRecessedPanel(L.width * 0.86, 0.12 * S, 0.07 * S, 0.018 * S, 0.032 * S, 0.006 * S), matCarbon);
    tlHousing.rotation.y = Math.PI;
    tlHousing.position.set(0, L.beltlineY - 0.15 * S, -L.length * 0.5 + 0.012 * S);
    const tlBar = makeMesh('taillight_led_bar', makeRoundedBox(L.width * 0.80, 0.048 * S, 0.024 * S, 0.008 * S, 1, 2.8), matTaillight, false);
    tlBar.position.set(0, L.beltlineY - 0.15 * S, -L.length * 0.5 - 0.016 * S);
    chassisPivot.add(tlHousing, tlBar);

    if (rearWingStyle === 'gt_swan') {
        const wingY = L.beltlineY + 0.34 * S;
        const wingZ = -L.length * 0.5 + 0.14 * S;
        const wingGeo = makeLoftSurface(
            [[-0.86 * S, wingY, wingZ], [0, wingY + 0.025 * S, wingZ + 0.03 * S], [0.86 * S, wingY, wingZ]],
            [
                { t: 0, profile: 'airfoil', thickness: 0.042 * S, chord: 0.28 * S },
                { t: 0.5, profile: 'airfoil', thickness: 0.048 * S, chord: 0.31 * S },
                { t: 1, profile: 'airfoil', thickness: 0.042 * S, chord: 0.28 * S }
            ],
            { tubularSeg: 14, radialSeg: 12, normalHint: [0, 1, 0], binormalHint: [0, 0, 1] }
        );
        const wingMain = markNamedPart(makeMesh('rear_gt_wing', wingGeo, matCarbon));
        chassisPivot.add(wingMain);
        wingGeo.dispose();

        const pylonGeo = makeBeveledExtrude([
            [-0.04 * S, 0], [0.10 * S, 0], [0.06 * S, 0.38 * S], [-0.08 * S, 0.38 * S]
        ], 0.028 * S, 0.006 * S, { axis: 'x' });
        const endplateGeo = makeBeveledExtrude([
            [-0.18 * S, -0.09 * S], [0.18 * S, -0.05 * S], [0.16 * S, 0.11 * S], [-0.16 * S, 0.08 * S]
        ], 0.022 * S, 0.005 * S, { axis: 'x' });
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const pylon = makeMesh(`rear_wing_pylon_${tag}`, pylonGeo, matChrome);
            pylon.position.set(sgn * 0.44 * S, L.beltlineY - 0.04 * S, wingZ + 0.02 * S);
            const endplate = makeMesh(`rear_wing_endplate_${tag}`, endplateGeo, matBody);
            endplate.position.set(sgn * 0.87 * S, wingY, wingZ);
            chassisPivot.add(pylon, endplate);
        }
        pylonGeo.dispose();
        endplateGeo.dispose();
    } else if (rearWingStyle === 'ducktail') {
        const ducktail = markNamedPart(makeMesh('rear_ducktail_spoiler', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.88, 0.095 * S, 0.22 * S, 0.020 * S, 2, L.smooth)), matBody));
        ducktail.position.set(0, L.beltlineY + 0.02 * S, -L.length * 0.5 + 0.14 * S);
        ducktail.rotation.x = -0.34;
        chassisPivot.add(ducktail);
    }

    const hoodPad = makeMesh('hood_livery_pad', makeRoundedBox(0.92 * S, 0.016 * S, 0.72 * S, 0.005 * S, 1, 2.2), matBody);
    hoodPad.position.set(0, L.beltlineY - 0.098 * S, L.frontAxleZ + 0.28 * S);
    hoodPad.rotation.x = 0.095;
    chassisPivot.add(hoodPad);
    mountSurfaceDecal('decal_hood_livery', hoodPad, matHoodLivery, [0.88 * S, 0.68 * S], { face: '+y', surfaceOffset: 0.0045 });

    const interior = buildVehicleInterior(chassisPivot, {
        scale: S, width: L.width, groundClearance: L.groundClearance, beltlineY: L.beltlineY,
        doorFrontZ: L.doorFrontZ, hudColor: lightHex
    }, { trim: matInterior, interior: matInterior, body: matBody, hardware: matChrome });

    const flareGeo = new THREE.TorusGeometry(L.rWheel + 0.052 * S, 0.038 * S, 6, 14, Math.PI);
    flareGeo.rotateY(Math.PI * 0.5);
    for (const [axleTag, zPos, canSteer] of [['f', L.frontAxleZ, true], ['r', L.rearAxleZ, false]]) {
        makeStrutBetween(`axle_shaft_${axleTag}`, [-L.trackHalfW, L.rWheel, zPos], [L.trackHalfW, L.rWheel, zPos], 0.044 * S, matCarbon, { parent: chassisPivot });
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const flare = makeMesh(`fender_flare_${axleTag}${side}`, flareGeo, matCarbon);
            flare.position.set(sgn * (L.width * 0.5 + 0.012 * S), L.rWheel, zPos);
            chassisPivot.add(flare);

            const host = canSteer
                ? mountPivotAtLocal(`steer_${axleTag}${side}_pivot`, chassisPivot, [sgn * L.trackHalfW, L.rWheel, zPos], {
                    role: 'wheel_steer', axes: ['y'], limitsDeg: { y: [-30, 30] }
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

    addSocket('driver_seat', chassisPivot, interior?.driverSeatPos || [0.36 * S, L.groundClearance + 0.34 * S, 0.02 * S], [0, 0, 0], { accepts: ['character_driver'] });
    addSocket('thruster_fx_1', chassisPivot, [0.51 * S, L.groundClearance + 0.08 * S, -L.length * 0.5 - 0.08 * S], [0, Math.PI, 0], { accepts: ['vfx_thruster'] });
    addSocket('thruster_fx_2', chassisPivot, [-0.51 * S, L.groundClearance + 0.08 * S, -L.length * 0.5 - 0.08 * S], [0, Math.PI, 0], { accepts: ['vfx_thruster'] });
    addAutoCollider(chassisPivot, { name: 'col_sport_car_body', type: 'box', parentNode: chassisPivot, layer: 'vehicle' });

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