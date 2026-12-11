// Asset: offroad_buggy | Pack: vehicle_pack | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16A_wheeled_aircraft | Rig: wheeled_vehicle | Stylized Baja Offroad Buggy
export const meta = {
    id: 'offroad_buggy',
    name: 'Offroad Baja Buggy',
    pack: 'vehicle_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.35, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['driveable_vehicle', 'openable_doors', 'roof_rack_cargo'],
    sceneTags: ['vehicle', 'buggy', 'offroad', 'baja', 'stylized_hero'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'baja_sand', options: ['baja_sand', 'rally_cobalt', 'rescue_blaze'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        chassisLength: { type: 'number', group: 'proportion', default: 3.84, min: 3.56, max: 4.16, step: 0.12 },
        hasRoofRack: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Baja Sand Expedition', values: { colorway: 'baja_sand', accentColor: '', chassisLength: 3.84, hasRoofRack: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Rally Sport', values: { colorway: 'rally_cobalt', accentColor: '', chassisLength: 3.56, hasRoofRack: false, openAmount: 0.0, nightMode: false, scale: 0.9 } },
        grand_max: { label: 'Heavy Rescue Open', values: { colorway: 'rescue_blaze', accentColor: '', chassisLength: 4.16, hasRoofRack: true, openAmount: 0.8, nightMode: false, scale: 1.1 } },
        night_or_state: { label: 'Night Raid Cobalt', values: { colorway: 'rally_cobalt', accentColor: '#00E5FF', chassisLength: 3.96, hasRoofRack: true, openAmount: 0.0, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Stripped Dune Runner', values: { colorway: 'rescue_blaze', accentColor: '#FF9E2C', chassisLength: 3.84, hasRoofRack: false, openAmount: 0.6, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['desert_rally_checkpoint', 'offroad_fuel_depot', 'baja_race_mechanic', 'sand_dune_ramp'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeWheelWellChassis,
        buildVehicleGreenhouse, buildArticulatedVehicleDoor, buildVehicleSideMirror,
        buildVehicleWheel, buildVehicleInterior,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['baja_sand', 'rally_cobalt', 'rescue_blaze'], 'baja_sand');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const chassisLength = clamp(options.chassisLength, 3.56, 4.16, 3.84);
    const hasRoofRack = options.hasRoofRack !== undefined ? Boolean(options.hasRoofRack) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, chassisLength, hasRoofRack, openAmount, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        baja_sand: { body: '#D9A85B', trim: '#252A32', cage: '#383F49', rim: '#B8C4D0', caliper: '#E63946', coil: '#FF6B35', cargo: '#C93B4B', light: '#FFBE4F' },
        rally_cobalt: { body: '#2F6FD6', trim: '#1E232B', cage: '#323944', rim: '#D4A24C', caliper: '#FF9E2C', coil: '#00E5FF', cargo: '#FF9E2C', light: '#00E5FF' },
        rescue_blaze: { body: '#D94336', trim: '#22262E', cage: '#3B424D', rim: '#C2CDD8', caliper: '#FFBE0B', coil: '#FFBE0B', cargo: '#E2C285', light: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.baja_sand;
    const lightHex = resolveHex(accentColor, pal.light);

    const L = strictLayout({
        S,
        length: chassisLength * S,
        halfL: chassisLength * 0.5 * S,
        width: 1.98 * S,
        halfW: 0.99 * S,
        groundClearance: 0.34 * S,
        beltlineY: 0.98 * S,
        roofY: 1.66 * S,
        rWheel: 0.44 * S,
        tireW: 0.34 * S,
        frontAxleZ: chassisLength * 0.32 * S,
        rearAxleZ: -chassisLength * 0.32 * S,
        trackHalfW: 0.90 * S,
        doorFrontZ: 0.56 * S,
        doorRearZ: -0.32 * S,
        doorBotY: 0.48 * S,
        cabinFrontTopZ: 0.18 * S,
        cabinRearBotZ: -1.04 * S,
        cabinRearTopZ: -0.74 * S,
        rCage: 0.026 * S,
        rFog: 0.082 * S,
        rSpare: 0.36 * S
    });

    const matBody = makeMat('mat_buggy_body', 'primary_surface', { color: pal.body, roughness: roleProfile.roughnessLadder.armorOrPaint || 0.26, metalness: 0.14, hdrClearcoat: 0.65 });
    const matTrim = makeMat('mat_buggy_trim', 'secondary_trim', { color: pal.trim, roughness: 0.80, metalness: 0.06, microKind: 'rubber' });
    const matCage = makeMat('mat_buggy_cage', 'metal_hardware', { color: pal.cage, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.82 });
    const matTire = makeMat('mat_buggy_tire', 'secondary_trim', { color: '#1D2128', roughness: 0.90, metalness: 0.02, microKind: 'rubber', aoAxis: 'radial_x' });
    const matRim = makeMat('mat_buggy_rim', 'metal_hardware', { color: pal.rim, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, aoAxis: 'radial_x' });
    const matRotor = makeMat('mat_buggy_rotor', 'metal_hardware', { color: '#6E7682', roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86, aoAxis: 'radial_x' });
    const matCaliper = makeMat('mat_buggy_caliper', 'primary_surface', { color: pal.caliper, roughness: 0.28, metalness: 0.20, aoAxis: 'radial_x' });
    const matCoil = makeMat('mat_buggy_coil', 'primary_surface', { color: pal.coil, roughness: 0.28, metalness: 0.22 });
    const matChrome = makeMat('mat_buggy_chrome', 'metal_hardware', { color: '#D6DFE8', roughness: 0.18, metalness: 0.58, hdrMetalness: 0.94 });
    const matCargo = makeMat('mat_buggy_cargo', 'cloth_accent', { color: pal.cargo, roughness: 0.68, metalness: 0.04, microKind: 'leather' });
    const matGlass = makeMat('mat_buggy_glass', 'glass_clear', { color: '#8FD3F4', roughness: 0.08, metalness: 0.15, transparent: true, opacity: 0.52, side: THREE.FrontSide, depthWrite: false });
    const matLight = makeMat('mat_buggy_light', 'emissive_core', {
        color: lightHex, roughness: 0.12, metalness: 0.05,
        emissive: lightHex, emissiveIntensity: nightMode ? 1.55 : 0.30,
        dayEmissive: lightHex, dayEmissiveIntensity: 0.30, nightEmissive: lightHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matTailLight = makeMat('mat_buggy_taillight', 'emissive_core', {
        color: '#FF2A3C', roughness: 0.14, metalness: 0.05,
        emissive: '#FF2A3C', emissiveIntensity: nightMode ? 1.45 : 0.25,
        dayEmissive: '#FF2A3C', dayEmissiveIntensity: 0.25, nightEmissive: '#FF2A3C', nightEmissiveIntensity: 1.45, nightUseAccent: false
    });

    const decalHoodMat = makeCanvasDecal('mat_buggy_hood_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#1E232B';
        ctx.fillRect(w * 0.06, h * 0.06, w * 0.88, h * 0.88);
        ctx.fillStyle = '#FF9E2C';
        ctx.fillRect(w * 0.06, h * 0.06, w * 0.88, h * 0.12);
        ctx.fillRect(w * 0.06, h * 0.82, w * 0.88, h * 0.12);
        ctx.strokeStyle = '#FFF6E5';
        ctx.lineWidth = 10;
        ctx.strokeRect(w * 0.09, h * 0.09, w * 0.82, h * 0.82);
        ctx.fillStyle = '#FFF6E5';
        ctx.font = 'bold 170px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('47', w * 0.5, h * 0.47, w * 0.72);
        ctx.fillStyle = '#FF9E2C';
        ctx.font = 'bold 46px sans-serif';
        ctx.fillText('BAJA PRO', w * 0.5, h * 0.72, w * 0.72);
    }, { width: 512, height: 512, roughness: 0.42, metalness: 0.05 });

    const decalPlateMat = makeCanvasDecal('mat_buggy_plate_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#FFF6E5';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#252A32';
        ctx.fillRect(0, 0, w, h * 0.24);
        ctx.fillStyle = '#FF9E2C';
        ctx.font = 'bold 34px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('OUTBACK', w * 0.5, h * 0.13, w * 0.84);
        ctx.fillStyle = '#1E232B';
        ctx.font = 'bold 96px sans-serif';
        ctx.fillText('BJ-047', w * 0.5, h * 0.62, w * 0.88);
    }, { width: 512, height: 256, roughness: 0.45, metalness: 0.08 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.baja_sand;
        const lx = rHex(applied.accentColor, p.light);
        if (matByName.mat_buggy_body) matByName.mat_buggy_body.color.set(p.body);
        if (matByName.mat_buggy_trim) matByName.mat_buggy_trim.color.set(p.trim);
        if (matByName.mat_buggy_cage) matByName.mat_buggy_cage.color.set(p.cage);
        if (matByName.mat_buggy_rim) matByName.mat_buggy_rim.color.set(p.rim);
        if (matByName.mat_buggy_caliper) matByName.mat_buggy_caliper.color.set(p.caliper);
        if (matByName.mat_buggy_coil) matByName.mat_buggy_coil.color.set(p.coil);
        if (matByName.mat_buggy_cargo) matByName.mat_buggy_cargo.color.set(p.cargo);
        if (matByName.mat_buggy_light) {
            matByName.mat_buggy_light.color.set(lx);
            setDayEmissive(matByName.mat_buggy_light, lx, 0.30);
            setNightEmissive(matByName.mat_buggy_light, lx, 1.55);
        }
    });

    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, 0, 0], {
        role: 'vehicle_chassis', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-8, 8], z: [-8, 8] }
    }));

    const chassisGeo = makeWheelWellChassis({
        length: L.length, width: L.width, groundClearance: L.groundClearance, beltlineY: L.beltlineY,
        hoodSlopeDrop: 0.10 * S, trunkSlopeDrop: 0.08 * S,
        doorCutout: { zRear: L.doorRearZ, zFront: L.doorFrontZ, botY: L.doorBotY },
        axles: [
            { z: L.frontAxleZ, wheelRadius: L.rWheel, clearance: 0.065 * S, tireWidth: L.tireW },
            { z: L.rearAxleZ, wheelRadius: L.rWheel, clearance: 0.065 * S, tireWidth: L.tireW }
        ]
    });
    chassisPivot.add(markNamedPart(makeMesh('buggy_lower_chassis', chassisGeo, matBody)));
    chassisGeo.dispose();

    const hoodBulge = makeMesh('hood_power_bulge', bakeConvexEdgeHighlight(makeRoundedBox(0.84 * S, 0.075 * S, 0.88 * S, 0.018 * S, 2, 2.5)), matBody);
    hoodBulge.position.set(0, L.beltlineY - 0.02 * S, L.doorFrontZ + 0.56 * S);
    chassisPivot.add(hoodBulge);
    mountSurfaceDecal('hood_baja_decal', hoodBulge, decalHoodMat, [0.54 * S, 0.54 * S], { face: '+y', surfaceOffset: 0.005 * S, parent: chassisPivot });

    const skidFront = makeMesh('front_skid_plate', bakeConvexEdgeHighlight(makeRoundedBox(1.16 * S, 0.06 * S, 0.44 * S, 0.014 * S, 2, 2.5)), matChrome);
    skidFront.position.set(0, L.groundClearance + 0.04 * S, L.halfL - 0.06 * S);
    skidFront.rotation.x = -0.44;
    const frontBumper = makeMesh('front_steel_bumper', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.94, 0.14 * S, 0.20 * S, 0.022 * S, 2, 2.5)), matCage);
    frontBumper.position.set(0, L.groundClearance + 0.22 * S, L.halfL + 0.04 * S);
    const grille = makeMesh('front_grille', makeRecessedPanel(L.width * 0.52, 0.24 * S, 0.08 * S, 0.024 * S, 0.045 * S, 0.008 * S), matTrim);
    grille.position.set(0, L.groundClearance + 0.36 * S, L.halfL - 0.01 * S);
    const winchDrum = makeMesh('front_winch_drum', makeRoundedBox(0.32 * S, 0.11 * S, 0.12 * S, 0.02 * S, 2, 2.4), matTrim);
    winchDrum.position.set(0, L.groundClearance + 0.30 * S, L.halfL + 0.08 * S);
    chassisPivot.add(skidFront, frontBumper, grille, winchDrum);

    const bullTopY = L.beltlineY - 0.06 * S;
    const bullZ = L.halfL + 0.11 * S;
    makeStrutBetween('bullbar_top_bar', [-0.48 * S, bullTopY, bullZ], [0.48 * S, bullTopY, bullZ], 0.024 * S, matCage, { parent: chassisPivot });
    makeStrutBetween('bullbar_mid_bar', [-0.44 * S, bullTopY - 0.14 * S, bullZ], [0.44 * S, bullTopY - 0.14 * S, bullZ], 0.020 * S, matCage, { parent: chassisPivot });
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        makeStrutBetween(`bullbar_post_${tag}`, [sgn * 0.44 * S, L.groundClearance + 0.20 * S, L.halfL + 0.04 * S], [sgn * 0.48 * S, bullTopY, bullZ], 0.024 * S, matCage, { parent: chassisPivot });
        makeStrutBetween(`bullbar_wing_${tag}`, [sgn * 0.48 * S, bullTopY - 0.08 * S, bullZ], [sgn * 0.84 * S, L.groundClearance + 0.26 * S, L.halfL + 0.02 * S], 0.020 * S, matCage, { parent: chassisPivot });
        const hook = makeMesh(`front_tow_hook_${tag}`, makeRoundedBox(0.06 * S, 0.07 * S, 0.11 * S, 0.014 * S, 1, 2.5), matCoil);
        hook.position.set(sgn * 0.34 * S, L.groundClearance + 0.16 * S, L.halfL + 0.12 * S);
        chassisPivot.add(hook);

        const fogPod = makeMesh(`bullbar_fog_pod_${tag}`, makeRoundedBox(L.rFog * 2.0, L.rFog * 1.9, 0.10 * S, 0.036 * S, 2, 2.2), matTrim);
        fogPod.position.set(sgn * 0.22 * S, bullTopY + 0.075 * S, bullZ - 0.01 * S);
        const fogLens = makeMesh(`bullbar_fog_lens_${tag}`, makeRoundedBox(L.rFog * 1.45, L.rFog * 1.35, 0.028 * S, 0.026 * S, 1, 2.2), matLight, false);
        fogLens.position.set(sgn * 0.22 * S, bullTopY + 0.075 * S, bullZ + 0.042 * S);
        chassisPivot.add(fogPod, fogLens);
    }

    const rearBumper = makeMesh('rear_steel_bumper', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.94, 0.16 * S, 0.20 * S, 0.022 * S, 2, 2.5)), matCage);
    rearBumper.position.set(0, L.groundClearance + 0.16 * S, -L.halfL - 0.03 * S);
    const rearSkid = makeMesh('rear_skid_plate', bakeConvexEdgeHighlight(makeRoundedBox(1.08 * S, 0.06 * S, 0.36 * S, 0.014 * S, 2, 2.5)), matChrome);
    rearSkid.position.set(0, L.groundClearance + 0.04 * S, -L.halfL + 0.08 * S);
    rearSkid.rotation.x = 0.38;
    const platePanel = makeMesh('rear_license_panel', makeRoundedBox(0.46 * S, 0.22 * S, 0.05 * S, 0.01 * S, 1, 2.5), matTrim);
    platePanel.position.set(0, L.groundClearance + 0.36 * S, -L.halfL - 0.015 * S);
    chassisPivot.add(rearBumper, rearSkid, platePanel);
    mountSurfaceDecal('rear_plate_decal', platePanel, decalPlateMat, [0.40 * S, 0.19 * S], { face: '-z', surfaceOffset: 0.0045 * S, parent: chassisPivot });

    const rearDeck = makeMesh('rear_engine_louver_deck', makeRecessedPanel(1.12 * S, 0.08 * S, 0.62 * S, 0.04 * S, 0.04 * S, 0.01 * S, { upAxis: '+y' }), matTrim);
    rearDeck.position.set(0, L.beltlineY - 0.04 * S, -L.halfL + 0.44 * S);
    chassisPivot.add(rearDeck);

    const exhaustGeo = makeLatheProfile([[0, 0], [0.048 * S, 0], [0.052 * S, 0.03 * S], [0.052 * S, 0.22 * S], [0.036 * S, 0.22 * S], [0, 0.18 * S]], 10);
    exhaustGeo.rotateX(Math.PI * 0.5);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const pipe = makeMesh(`exhaust_tip_${tag}`, exhaustGeo, matChrome);
        pipe.position.set(sgn * 0.56 * S, L.groundClearance + 0.16 * S, -L.halfL - 0.08 * S);
        pipe.rotation.x = -0.18;
        const shackle = makeMesh(`rear_tow_shackle_${tag}`, makeRoundedBox(0.06 * S, 0.08 * S, 0.10 * S, 0.014 * S, 1, 2.5), matCoil);
        shackle.position.set(sgn * 0.38 * S, L.groundClearance + 0.14 * S, -L.halfL - 0.11 * S);
        chassisPivot.add(pipe, shackle);
    }
    exhaustGeo.dispose();

    const gh = buildVehicleGreenhouse('buggy_greenhouse', chassisPivot, {
        scale: S, beltlineY: L.beltlineY, roofY: L.roofY, cabinHalfW: L.width * 0.44, roofHalfW: L.width * 0.36,
        frontBotZ: L.doorFrontZ, frontTopZ: L.cabinFrontTopZ, rearBotZ: L.cabinRearBotZ, rearTopZ: L.cabinRearTopZ,
        openableFrontDoors: true, doorFrontZ: L.doorFrontZ, doorRearZ: L.doorRearZ
    }, { body: matBody, trim: matTrim, glass: matGlass });

    for (const side of ['l', 'r']) {
        const door = buildArticulatedVehicleDoor(side, chassisPivot, {
            scale: S, greenhouse: gh, doorFrontZ: L.doorFrontZ, doorRearZ: L.doorRearZ,
            doorBotY: L.doorBotY, beltlineY: L.beltlineY, bodyHalfW: L.halfW, openAmount
        }, { body: matBody, trim: matTrim, interior: matTrim, glass: matGlass });
        buildVehicleSideMirror(side, door, { body: matBody, trim: matTrim, glass: matGlass }, { scale: S });
    }

    const interior = buildVehicleInterior(chassisPivot, {
        scale: S, width: L.width, groundClearance: L.groundClearance, beltlineY: L.beltlineY,
        doorFrontZ: L.doorFrontZ, hudColor: lightHex
    }, { trim: matTrim });

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const hlY = L.beltlineY - 0.22 * S;
        const hlBezel = makeMesh(`headlight_bezel_${tag}`, makeRecessedPanel(0.32 * S, 0.16 * S, 0.08 * S, 0.022 * S, 0.038 * S, 0.008 * S), matTrim);
        hlBezel.position.set(sgn * 0.66 * S, hlY, L.halfL - 0.012 * S);
        const hlLens = makeMesh(`headlight_lens_${tag}`, makeRoundedBox(0.24 * S, 0.095 * S, 0.026 * S, 0.012 * S, 1, 2.6), matLight, false);
        hlLens.position.set(sgn * 0.66 * S, hlY, L.halfL + 0.016 * S);

        const tlBezel = makeMesh(`taillight_bezel_${tag}`, makeRecessedPanel(0.32 * S, 0.15 * S, 0.07 * S, 0.020 * S, 0.032 * S, 0.006 * S), matTrim);
        tlBezel.rotation.y = Math.PI;
        tlBezel.position.set(sgn * 0.66 * S, L.beltlineY - 0.20 * S, -L.halfL + 0.012 * S);
        const tlLens = makeMesh(`taillight_lens_${tag}`, makeRoundedBox(0.24 * S, 0.085 * S, 0.024 * S, 0.010 * S, 1, 2.6), matTailLight, false);
        tlLens.position.set(sgn * 0.66 * S, L.beltlineY - 0.20 * S, -L.halfL - 0.016 * S);

        const scoop = makeMesh(`side_intake_${tag}`, makeRecessedPanel(0.06 * S, 0.22 * S, 0.34 * S, 0.020 * S, 0.032 * S, 0.008 * S, { upAxis: sgn > 0 ? '+x' : '-x' }), matTrim);
        scoop.position.set(sgn * (L.halfW + 0.012 * S), L.beltlineY - 0.20 * S, L.doorRearZ - 0.24 * S);

        makeStrutBetween(`rock_slider_${tag}`, [sgn * (L.halfW + 0.05 * S), L.groundClearance + 0.04 * S, L.doorFrontZ + 0.04 * S], [sgn * (L.halfW + 0.05 * S), L.groundClearance + 0.04 * S, L.doorRearZ - 0.20 * S], 0.034 * S, matCage, { parent: chassisPivot });
        makeStrutBetween(`slider_brace_f_${tag}`, [sgn * (L.halfW - 0.06 * S), L.groundClearance + 0.05 * S, L.doorFrontZ - 0.06 * S], [sgn * (L.halfW + 0.05 * S), L.groundClearance + 0.04 * S, L.doorFrontZ - 0.06 * S], 0.024 * S, matCage, { parent: chassisPivot });
        makeStrutBetween(`slider_brace_r_${tag}`, [sgn * (L.halfW - 0.06 * S), L.groundClearance + 0.05 * S, L.doorRearZ - 0.08 * S], [sgn * (L.halfW + 0.05 * S), L.groundClearance + 0.04 * S, L.doorRearZ - 0.08 * S], 0.024 * S, matCage, { parent: chassisPivot });

        makeStrutBetween(`exo_rear_brace_${tag}`, [sgn * (L.width * 0.36), L.roofY - 0.02 * S, L.cabinRearTopZ], [sgn * (L.width * 0.42), L.beltlineY - 0.04 * S, -L.halfL + 0.14 * S], L.rCage, matCage, { parent: chassisPivot });
        makeStrutBetween(`exo_a_pillar_${tag}`, [sgn * (L.width * 0.45), L.beltlineY, L.doorFrontZ + 0.02 * S], [sgn * (L.width * 0.37), L.roofY + 0.01 * S, L.cabinFrontTopZ], L.rCage, matCage, { parent: chassisPivot });
        chassisPivot.add(hlBezel, hlLens, tlBezel, tlLens, scoop);
    }
    makeStrutBetween('exo_rear_crossbar', [-L.width * 0.40, L.beltlineY + 0.24 * S, -L.halfL + 0.56 * S], [L.width * 0.40, L.beltlineY + 0.24 * S, -L.halfL + 0.56 * S], L.rCage, matCage, { parent: chassisPivot });

    const spareHost = makeMesh('rear_spare_mount', makeRoundedBox(0.18 * S, 0.14 * S, 0.18 * S, 0.02 * S, 1, 2.4), matCage);
    spareHost.position.set(0, L.beltlineY + 0.10 * S, -L.halfL + 0.48 * S);
    chassisPivot.add(spareHost);
    const spareGroup = buildVehicleWheel('rear_spare_wheel', chassisPivot, { scale: S, wheelR: L.rSpare, tireW: 0.24 * S, side: 'l' }, { tire: matTire, rim: matRim, rotor: matRotor, caliper: matCaliper }).group;
    spareGroup.position.set(0, L.beltlineY + 0.22 * S, -L.halfL + 0.44 * S);
    spareGroup.rotation.set(0, Math.PI * 0.5, 0.52);

    const snorkelGeo = makeTaperedTube([
        [-L.halfW + 0.04 * S, L.beltlineY - 0.18 * S, L.doorFrontZ + 0.22 * S],
        [-L.halfW - 0.04 * S, L.beltlineY - 0.06 * S, L.doorFrontZ + 0.14 * S],
        [-L.width * 0.46, L.beltlineY + 0.22 * S, L.doorFrontZ - 0.06 * S],
        [-L.width * 0.39, L.roofY - 0.02 * S, L.cabinFrontTopZ + 0.02 * S],
        [-L.width * 0.38, L.roofY + 0.08 * S, L.cabinFrontTopZ + 0.06 * S]
    ], [0.044 * S, 0.042 * S, 0.038 * S, 0.038 * S, 0.044 * S], 14, 10);
    const snorkelTube = makeMesh('desert_snorkel_r', snorkelGeo, matTrim);
    snorkelGeo.dispose();
    const snorkelHead = makeMesh('desert_snorkel_head_r', makeRoundedBox(0.11 * S, 0.13 * S, 0.16 * S, 0.024 * S, 2, 2.4), matTrim);
    snorkelHead.position.set(-L.width * 0.38, L.roofY + 0.10 * S, L.cabinFrontTopZ + 0.08 * S);
    chassisPivot.add(snorkelTube, snorkelHead);

    const antBase = makeMesh('whip_antenna_base_l', makeRoundedBox(0.07 * S, 0.06 * S, 0.07 * S, 0.015 * S, 1, 2.4), matCage);
    antBase.position.set(L.halfW - 0.08 * S, L.beltlineY - 0.02 * S, -L.halfL + 0.22 * S);
    makeStrutBetween('whip_antenna_mast_l', [L.halfW - 0.08 * S, L.beltlineY, -L.halfL + 0.22 * S], [L.halfW - 0.04 * S, L.roofY + 0.42 * S, -L.halfL + 0.08 * S], [0.012 * S, 0.005 * S], matCage, { parent: chassisPivot });
    const pennant = makeMesh('whip_antenna_flag_l', makeRoundedBox(0.018 * S, 0.14 * S, 0.24 * S, 0.004 * S, 1, 2.4), matCargo);
    pennant.position.set(L.halfW - 0.04 * S, L.roofY + 0.35 * S, -L.halfL - 0.03 * S);
    chassisPivot.add(antBase, pennant);

    if (hasRoofRack) {
        const rackY = L.roofY + 0.10 * S;
        const rackHalfW = L.width * 0.34;
        const rackFrontZ = L.cabinFrontTopZ - 0.04 * S;
        const rackRearZ = L.cabinRearTopZ + 0.02 * S;
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            makeStrutBetween(`roof_rack_rail_${tag}`, [sgn * rackHalfW, rackY, rackFrontZ], [sgn * rackHalfW, rackY, rackRearZ], 0.022 * S, matCage, { parent: chassisPivot });
            makeStrutBetween(`roof_rack_leg_f_${tag}`, [sgn * rackHalfW, L.roofY - 0.02 * S, rackFrontZ + 0.04 * S], [sgn * rackHalfW, rackY, rackFrontZ + 0.04 * S], 0.020 * S, matCage, { parent: chassisPivot });
            makeStrutBetween(`roof_rack_leg_r_${tag}`, [sgn * rackHalfW, L.roofY - 0.02 * S, rackRearZ - 0.04 * S], [sgn * rackHalfW, rackY, rackRearZ - 0.04 * S], 0.020 * S, matCage, { parent: chassisPivot });
        }
        makeStrutBetween('roof_rack_front_bar', [-rackHalfW, rackY, rackFrontZ], [rackHalfW, rackY, rackFrontZ], 0.022 * S, matCage, { parent: chassisPivot });
        makeStrutBetween('roof_rack_mid_bar', [-rackHalfW, rackY, (rackFrontZ + rackRearZ) * 0.5], [rackHalfW, rackY, (rackFrontZ + rackRearZ) * 0.5], 0.018 * S, matCage, { parent: chassisPivot });
        makeStrutBetween('roof_rack_rear_bar', [-rackHalfW, rackY, rackRearZ], [rackHalfW, rackY, rackRearZ], 0.022 * S, matCage, { parent: chassisPivot });

        for (let i = 0; i < 4; i++) {
            const px = (-0.42 + i * 0.28) * S;
            const pod = makeMesh(`roof_light_pod_${i + 1}`, makeRoundedBox(0.16 * S, 0.13 * S, 0.11 * S, 0.03 * S, 2, 2.3), matTrim);
            pod.position.set(px, rackY + 0.055 * S, rackFrontZ + 0.03 * S);
            const lens = makeMesh(`roof_light_lens_${i + 1}`, makeRoundedBox(0.12 * S, 0.085 * S, 0.025 * S, 0.015 * S, 1, 2.4), matLight, false);
            lens.position.set(px, rackY + 0.055 * S, rackFrontZ + 0.088 * S);
            chassisPivot.add(pod, lens);
        }

        const jerrycan = makeMesh('roof_jerrycan_l', bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.16 * S, 0.36 * S, 0.024 * S, 2, 2.4)), matCargo);
        jerrycan.position.set(0.32 * S, rackY + 0.085 * S, -0.34 * S);
        const gearCase = makeMesh('roof_gear_case_r', bakeConvexEdgeHighlight(makeRoundedBox(0.34 * S, 0.15 * S, 0.44 * S, 0.022 * S, 2, 2.4)), matTrim);
        gearCase.position.set(-0.28 * S, rackY + 0.080 * S, -0.34 * S);
        const board = makeMesh('roof_traction_board', makeRoundedBox(0.28 * S, 0.045 * S, 0.62 * S, 0.012 * S, 1, 2.4), matCoil);
        board.position.set(0.02 * S, rackY + 0.028 * S, -0.32 * S);
        chassisPivot.add(jerrycan, gearCase, board);
    }

    const flareGeo = new THREE.TorusGeometry(L.rWheel + 0.068 * S, 0.048 * S, 6, 14, Math.PI);
    flareGeo.rotateY(Math.PI * 0.5);
    for (const [axleTag, zPos, canSteer] of [['f', L.frontAxleZ, true], ['r', L.rearAxleZ, false]]) {
        makeStrutBetween(`axle_shaft_${axleTag}`, [-L.trackHalfW, L.rWheel, zPos], [L.trackHalfW, L.rWheel, zPos], 0.048 * S, matCage, { parent: chassisPivot });
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const flare = makeMesh(`fender_flare_${axleTag}${side}`, flareGeo, matTrim);
            flare.position.set(sgn * (L.halfW + 0.022 * S), L.rWheel + 0.02 * S, zPos);
            chassisPivot.add(flare);

            makeStrutBetween(`wishbone_low_${axleTag}${side}`, [sgn * 0.36 * S, L.groundClearance + 0.04 * S, zPos], [sgn * (L.trackHalfW - 0.14 * S), L.rWheel - 0.04 * S, zPos], 0.026 * S, matCage, { parent: chassisPivot });
            makeStrutBetween(`wishbone_up_${axleTag}${side}`, [sgn * 0.40 * S, L.groundClearance + 0.24 * S, zPos], [sgn * (L.trackHalfW - 0.16 * S), L.rWheel + 0.12 * S, zPos], 0.022 * S, matCage, { parent: chassisPivot });
            makeStrutBetween(`shock_spring_${axleTag}${side}`, [sgn * (L.trackHalfW - 0.22 * S), L.rWheel + 0.02 * S, zPos - 0.05 * S], [sgn * 0.56 * S, L.beltlineY - 0.14 * S, zPos - 0.05 * S], 0.042 * S, matCoil, { parent: chassisPivot });
            makeStrutBetween(`shock_rod_${axleTag}${side}`, [sgn * (L.trackHalfW - 0.22 * S), L.rWheel - 0.02 * S, zPos - 0.05 * S], [sgn * 0.56 * S, L.beltlineY - 0.06 * S, zPos - 0.05 * S], 0.018 * S, matChrome, { parent: chassisPivot });

            const host = canSteer
                ? mountPivotAtLocal(`steer_${axleTag}${side}_pivot`, chassisPivot, [sgn * L.trackHalfW, L.rWheel, zPos], { role: 'wheel_steer', axes: ['y'], limitsDeg: { y: [-34, 34] } })
                : chassisPivot;
            const wPivot = mountPivotAtLocal(`wheel_${axleTag}${side}_pivot`, host, canSteer ? [0, 0, 0] : [sgn * L.trackHalfW, L.rWheel, zPos], { role: 'wheel_roll', axes: ['x'], limitsDeg: { x: [-360, 360] } });
            buildVehicleWheel(`wheel_${axleTag}${side}`, wPivot, { scale: S, wheelR: L.rWheel, tireW: L.tireW, side }, { tire: matTire, rim: matRim, rotor: matRotor, caliper: matCaliper });
        }
    }
    flareGeo.dispose();

    addSocket('driver_seat', chassisPivot, interior?.driverSeatPos || [0.36 * S, L.groundClearance + 0.36 * S, 0.02 * S], [0, 0, 0], { accepts: ['character_driver'] });
    addSocket('roof_mount', chassisPivot, [0, hasRoofRack ? L.roofY + 0.22 * S : L.roofY + 0.04 * S, -0.32 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addAutoCollider(chassisPivot, { name: 'col_buggy_body', type: 'box', parentNode: chassisPivot, layer: 'vehicle' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom',
        rigMetrics: { wheelRadius: Number(L.rWheel.toFixed(4)), wheelbase: Number((L.frontAxleZ - L.rearAxleZ).toFixed(4)) }
    });
}