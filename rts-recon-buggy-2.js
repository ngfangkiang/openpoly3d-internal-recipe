// Asset: rts_recon_buggy | Pack: military_tactics | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16A_wheeled_aircraft | Rig: wheeled_vehicle | Pivot: bottom-center
// Stylized-hero 4x4 tactical recon buggy with openable doors, elevated autocannon turret, and modular recon array.

export const meta = {
    id: 'rts_recon_buggy',
    name: 'RTS Recon Buggy',
    pack: 'military_tactics',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.35, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['driveable_vehicle', 'openable_doors', 'elevated_turret'],
    sceneTags: ['vehicle', 'military', 'rts', 'recon', 'buggy', 'stylized_hero'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'olive_tactical', options: ['olive_tactical', 'desert_sand', 'arctic_recon', 'night_ops'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        chassisLength: { type: 'number', group: 'proportion', default: 3.84, min: 3.56, max: 4.16, step: 0.15 },
        turretLoadout: { type: 'select', group: 'structure', default: 'autocannon', options: ['autocannon', 'heavy_recon', 'light_scout'] },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Olive Recon', values: { colorway: 'olive_tactical', accentColor: '', chassisLength: 3.84, turretLoadout: 'autocannon', openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Desert Scout', values: { colorway: 'desert_sand', accentColor: '', chassisLength: 3.56, turretLoadout: 'light_scout', openAmount: 0.0, nightMode: false, scale: 0.9 } },
        grand_max: { label: 'Heavy Recon Open', values: { colorway: 'arctic_recon', accentColor: '', chassisLength: 4.16, turretLoadout: 'heavy_recon', openAmount: 0.8, nightMode: false, scale: 1.1 } },
        night_or_state: { label: 'Night Ops Radar', values: { colorway: 'night_ops', accentColor: '#00E5FF', chassisLength: 3.84, turretLoadout: 'heavy_recon', openAmount: 0.0, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Desert Fast Attack', values: { colorway: 'desert_sand', accentColor: '#FF9E2C', chassisLength: 4.01, turretLoadout: 'light_scout', openAmount: 0.4, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['rts_command_bunker', 'military_supply_truck', 'tactical_recon_trooper', 'rts_radar_tower'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeCanvasDecal, mountSurfaceDecal,
        mountPivotAtLocal, makeOffsetGroup, makeWheelWellChassis,
        buildVehicleGreenhouse, buildArticulatedVehicleDoor, buildVehicleSideMirror,
        buildVehicleWheel, buildVehicleInterior, buildElevatedTurret,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube, makeStrutBetween,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['olive_tactical', 'desert_sand', 'arctic_recon', 'night_ops'], 'olive_tactical');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const chassisLength = clamp(options.chassisLength, 3.56, 4.16, 3.84);
    const turretLoadout = pick(options.turretLoadout, ['autocannon', 'heavy_recon', 'light_scout'], 'autocannon');
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, chassisLength, turretLoadout, openAmount, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        olive_tactical: { body: '#4A5D46', armor: '#2D3430', rim: '#5A635C', caliper: '#D4A24C', cloth: '#6E5A42', light: '#00E5FF', stripe: '#D4A24C' },
        desert_sand: { body: '#C6A97A', armor: '#3A342C', rim: '#6C6458', caliper: '#C93B4B', cloth: '#5A4632', light: '#FF9E2C', stripe: '#3A342C' },
        arctic_recon: { body: '#D9E3EC', armor: '#36414D', rim: '#7C8A98', caliper: '#2F6FD6', cloth: '#546472', light: '#00E5FF', stripe: '#2F6FD6' },
        night_ops: { body: '#2B313B', armor: '#1A1E26', rim: '#545E6C', caliper: '#00E5FF', cloth: '#343B46', light: '#00E5FF', stripe: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.olive_tactical;
    const lightHex = resolveHex(accentColor, pal.light);

    const L = strictLayout({
        S,
        length: chassisLength * S,
        width: 1.98 * S,
        groundClearance: 0.30 * S,
        beltlineY: 0.94 * S,
        roofY: 1.62 * S,
        rWheel: 0.44 * S,
        tireW: 0.34 * S,
        frontAxleZ: chassisLength * 0.32 * S,
        rearAxleZ: -chassisLength * 0.32 * S,
        trackHalfW: 0.89 * S,
        doorFrontZ: 0.56 * S,
        doorRearZ: -0.28 * S,
        doorBotY: 0.44 * S,
        turretZ: -0.34 * S
    });

    const matBody = makeMat('mat_buggy_body', 'primary_surface', {
        color: pal.body, roughness: 0.44, metalness: 0.10, microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
    });
    const matArmor = makeMat('mat_buggy_armor', 'secondary_trim', {
        color: pal.armor, roughness: 0.72, metalness: 0.08, microKind: 'carbon_weave'
    });
    const matTire = makeMat('mat_buggy_tire', 'secondary_trim', {
        color: '#1E2228', roughness: 0.88, metalness: 0.02, microKind: 'rubber', aoAxis: 'radial_x'
    });
    const matRim = makeMat('mat_buggy_rim', 'metal_hardware', {
        color: pal.rim, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88, aoAxis: 'radial_x'
    });
    const matRotor = makeMat('mat_buggy_rotor', 'metal_hardware', {
        color: '#6E7682', roughness: 0.34, metalness: 0.54, hdrMetalness: 0.84, aoAxis: 'radial_x'
    });
    const matCaliper = makeMat('mat_buggy_caliper', 'primary_surface', {
        color: pal.caliper, roughness: 0.28, metalness: 0.22, aoAxis: 'radial_x'
    });
    const matSteel = makeMat('mat_buggy_steel', 'metal_hardware', {
        color: '#4E5660', roughness: 0.26, metalness: 0.58, hdrMetalness: 0.90
    });
    const matBrass = makeMat('mat_buggy_brass', 'metal_hardware', {
        color: '#D4A24C', roughness: 0.28, metalness: 0.56, hdrMetalness: 0.90
    });
    const matCloth = makeMat('mat_buggy_cloth', 'cloth_accent', {
        color: pal.cloth, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matGlass = makeMat('mat_buggy_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.15, transparent: true, opacity: 0.56, side: THREE.FrontSide, depthWrite: false
    });
    const matLight = makeMat('mat_buggy_light', 'emissive_core', {
        color: lightHex, roughness: 0.12, metalness: 0.05,
        emissive: lightHex, emissiveIntensity: nightMode ? 1.55 : 0.32,
        dayEmissive: lightHex, dayEmissiveIntensity: 0.32, nightEmissive: lightHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matTailLight = makeMat('mat_buggy_taillight', 'emissive_core', {
        color: '#FF2A3C', roughness: 0.14, metalness: 0.05,
        emissive: '#FF2A3C', emissiveIntensity: nightMode ? 1.45 : 0.25,
        dayEmissive: '#FF2A3C', dayEmissiveIntensity: 0.25, nightEmissive: '#FF2A3C', nightEmissiveIntensity: 1.45, nightUseAccent: false
    });
    const matAmber = makeMat('mat_buggy_amber', 'emissive_core', {
        color: '#FF9E2C', roughness: 0.14, metalness: 0.05,
        emissive: '#FF9E2C', emissiveIntensity: nightMode ? 1.35 : 0.22,
        dayEmissive: '#FF9E2C', dayEmissiveIntensity: 0.22, nightEmissive: '#FF9E2C', nightEmissiveIntensity: 1.35, nightUseAccent: false
    });

    const matHoodDecal = makeCanvasDecal('decal_recon_hood', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = pal.stripe;
        ctx.lineWidth = 14;
        ctx.beginPath();
        ctx.moveTo(w * 0.14, h * 0.28);
        ctx.lineTo(w * 0.50, h * 0.12);
        ctx.lineTo(w * 0.86, h * 0.28);
        ctx.stroke();
        ctx.fillStyle = pal.stripe;
        ctx.fillRect(w * 0.18, h * 0.42, w * 0.64, 8);
        ctx.font = 'bold 74px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('RECON-07', w * 0.5, h * 0.68, w * 0.82);
    }, { width: 512, height: 256, roughness: 0.55, metalness: 0.05 });

    const matRoofDecal = makeCanvasDecal('decal_recon_roof', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = pal.stripe;
        ctx.lineWidth = 12;
        ctx.strokeRect(24, 24, w - 48, h - 48);
        ctx.fillStyle = pal.stripe;
        ctx.font = 'bold 124px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('07', w * 0.5, h * 0.52, w * 0.78);
    }, { width: 512, height: 256, roughness: 0.55, metalness: 0.05 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.olive_tactical;
        const lx = rHex(applied.accentColor, p.light);
        if (matByName.mat_buggy_body) matByName.mat_buggy_body.color.set(p.body);
        if (matByName.mat_buggy_armor) matByName.mat_buggy_armor.color.set(p.armor);
        if (matByName.mat_buggy_rim) matByName.mat_buggy_rim.color.set(p.rim);
        if (matByName.mat_buggy_caliper) matByName.mat_buggy_caliper.color.set(p.caliper);
        if (matByName.mat_buggy_cloth) matByName.mat_buggy_cloth.color.set(p.cloth);
        if (matByName.mat_buggy_light) {
            matByName.mat_buggy_light.color.set(lx);
            setDayEmissive(matByName.mat_buggy_light, lx, 0.32);
            setNightEmissive(matByName.mat_buggy_light, lx, 1.55);
        }
    });

    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, 0, 0], {
        role: 'vehicle_chassis', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-7, 7], z: [-7, 7] }
    }));

    const chassisGeo = makeWheelWellChassis({
        length: L.length, width: L.width, groundClearance: L.groundClearance, beltlineY: L.beltlineY,
        hoodSlopeDrop: 0.14 * S, trunkSlopeDrop: 0.06 * S,
        doorCutout: { zRear: L.doorRearZ, zFront: L.doorFrontZ, botY: L.doorBotY },
        axles: [
            { z: L.frontAxleZ, wheelRadius: L.rWheel, clearance: 0.058 * S, tireWidth: L.tireW },
            { z: L.rearAxleZ, wheelRadius: L.rWheel, clearance: 0.058 * S, tireWidth: L.tireW }
        ]
    });
    chassisPivot.add(markNamedPart(makeMesh('buggy_lower_chassis', chassisGeo, matBody)));
    chassisGeo.dispose();

    const hoodPlate = makeMesh('hood_armor_plate', bakeConvexEdgeHighlight(makeRoundedBox(1.16 * S, 0.045 * S, 0.88 * S, 0.012 * S, 2, 2.5)), matBody);
    hoodPlate.position.set(0, L.beltlineY - 0.045 * S, L.doorFrontZ + 0.56 * S);
    hoodPlate.rotation.x = 0.10;
    chassisPivot.add(hoodPlate);
    mountSurfaceDecal('hood_unit_stencil', hoodPlate, matHoodDecal, [0.84 * S, 0.42 * S], { face: '+y', surfaceOffset: 0.0045, conformToSurface: 'auto' });

    const skidPlate = makeMesh('front_skid_plate', bakeConvexEdgeHighlight(makeRoundedBox(1.18 * S, 0.07 * S, 0.42 * S, 0.014 * S, 2, 2.5)), matSteel);
    skidPlate.position.set(0, L.groundClearance + 0.06 * S, L.length * 0.5 - 0.06 * S);
    skidPlate.rotation.x = -0.34;
    const frontBumper = makeMesh('front_armor_bumper', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.96, 0.14 * S, 0.24 * S, 0.018 * S, 2, 2.5)), matArmor);
    frontBumper.position.set(0, L.groundClearance + 0.18 * S, L.length * 0.5 + 0.04 * S);
    const frontGrille = makeMesh('front_armored_grille', makeRecessedPanel(L.width * 0.52, 0.24 * S, 0.08 * S, 0.028 * S, 0.046 * S, 0.008 * S), matArmor);
    frontGrille.position.set(0, L.groundClearance + 0.37 * S, L.length * 0.5 - 0.008 * S);
    chassisPivot.add(skidPlate, frontBumper, frontGrille);

    const winchDrumGeo = makeLatheProfile([[0, 0], [0.095 * S, 0], [0.095 * S, 0.025 * S], [0.065 * S, 0.03 * S], [0.065 * S, 0.29 * S], [0.095 * S, 0.295 * S], [0.095 * S, 0.32 * S], [0, 0.32 * S]], 12);
    winchDrumGeo.rotateZ(-Math.PI * 0.5);
    const winchDrum = makeMesh('front_winch_drum', winchDrumGeo, matSteel);
    winchDrum.position.set(-0.16 * S, L.groundClearance + 0.27 * S, L.length * 0.5 + 0.09 * S);
    chassisPivot.add(winchDrum);
    winchDrumGeo.dispose();

    const bullbarTopY = L.groundClearance + (turretLoadout === 'light_scout' ? 0.44 : 0.56) * S;
    makeStrutBetween('bullbar_top_rail', [-0.62 * S, bullbarTopY, L.length * 0.5 + 0.14 * S], [0.62 * S, bullbarTopY, L.length * 0.5 + 0.14 * S], 0.026 * S, matArmor, { embed: 0.018 * S, parent: chassisPivot });
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        makeStrutBetween(`bullbar_upright_${tag}`, [sgn * 0.54 * S, L.groundClearance + 0.18 * S, L.length * 0.5 + 0.11 * S], [sgn * 0.60 * S, bullbarTopY, L.length * 0.5 + 0.14 * S], 0.026 * S, matArmor, { embed: 0.02 * S, parent: chassisPivot });
        makeStrutBetween(`bullbar_brace_${tag}`, [sgn * 0.60 * S, bullbarTopY, L.length * 0.5 + 0.14 * S], [sgn * 0.58 * S, L.groundClearance + 0.44 * S, L.length * 0.5 - 0.02 * S], 0.022 * S, matArmor, { embed: 0.02 * S, parent: chassisPivot });
        const shackle = makeMesh(`front_tow_shackle_${tag}`, makeRoundedBox(0.06 * S, 0.08 * S, 0.08 * S, 0.012 * S, 1, 2.4), matBrass);
        shackle.position.set(sgn * 0.44 * S, L.groundClearance + 0.17 * S, L.length * 0.5 + 0.16 * S);
        chassisPivot.add(shackle);

        const hlY = L.beltlineY - 0.22 * S;
        const hlBezel = makeMesh(`headlight_bezel_${tag}`, makeRecessedPanel(0.30 * S, 0.14 * S, 0.08 * S, 0.022 * S, 0.036 * S, 0.008 * S), matArmor);
        hlBezel.position.set(sgn * 0.68 * S, hlY, L.length * 0.5 - 0.01 * S);
        const hlLens = makeMesh(`headlight_lens_${tag}`, makeRoundedBox(0.22 * S, 0.075 * S, 0.024 * S, 0.008 * S, 1, 2.6), matLight, false);
        hlLens.position.set(sgn * 0.68 * S, hlY, L.length * 0.5 + 0.018 * S);
        const fogLens = makeMesh(`foglight_lens_${tag}`, makeRoundedBox(0.14 * S, 0.06 * S, 0.024 * S, 0.008 * S, 1, 2.6), matAmber, false);
        fogLens.position.set(sgn * 0.72 * S, L.groundClearance + 0.19 * S, L.length * 0.5 + 0.16 * S);
        chassisPivot.add(hlBezel, hlLens, fogLens);

        const slider = makeMesh(`rock_slider_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.08 * S, 0.96 * S, 0.016 * S, 2, 2.5)), matArmor);
        slider.position.set(sgn * (L.width * 0.5 + 0.02 * S), L.groundClearance + 0.06 * S, (L.doorFrontZ + L.doorRearZ) * 0.5);
        chassisPivot.add(slider);

        const sideScoop = makeMesh(`side_intake_scoop_${tag}`, makeRecessedPanel(0.075 * S, 0.22 * S, 0.44 * S, 0.022 * S, 0.036 * S, 0.008 * S, { upAxis: sgn > 0 ? '+x' : '-x' }), matArmor);
        sideScoop.position.set(sgn * (L.width * 0.5 - 0.004 * S), L.beltlineY - 0.18 * S, -0.56 * S);
        chassisPivot.add(sideScoop);
    }

    const rearBumper = makeMesh('rear_armor_bumper', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.94, 0.15 * S, 0.22 * S, 0.018 * S, 2, 2.5)), matArmor);
    rearBumper.position.set(0, L.groundClearance + 0.15 * S, -L.length * 0.5 - 0.02 * S);
    const engineDeckVent = makeMesh('rear_engine_deck_vent', makeRecessedPanel(0.92 * S, 0.06 * S, 0.54 * S, 0.03 * S, 0.032 * S, 0.008 * S, { upAxis: '+y' }), matArmor);
    engineDeckVent.position.set(0, L.beltlineY - 0.04 * S, -L.length * 0.5 + 0.42 * S);
    chassisPivot.add(rearBumper, engineDeckVent);

    const exhaustGeo = makeLatheProfile([[0, 0], [0.046 * S, 0], [0.046 * S, 0.18 * S], [0.034 * S, 0.18 * S], [0, 0.15 * S]], 10);
    exhaustGeo.rotateX(Math.PI * 0.5);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const pipe = makeMesh(`exhaust_pipe_${tag}`, exhaustGeo, matSteel);
        pipe.position.set(sgn * 0.58 * S, L.groundClearance + 0.12 * S, -L.length * 0.5 - 0.10 * S);
        const tlBezel = makeMesh(`taillight_bezel_${tag}`, makeRecessedPanel(0.28 * S, 0.13 * S, 0.07 * S, 0.02 * S, 0.032 * S, 0.006 * S), matArmor);
        tlBezel.rotation.y = Math.PI;
        tlBezel.position.set(sgn * 0.68 * S, L.beltlineY - 0.20 * S, -L.length * 0.5 + 0.01 * S);
        const tlLens = makeMesh(`taillight_lens_${tag}`, makeRoundedBox(0.21 * S, 0.072 * S, 0.022 * S, 0.008 * S, 1, 2.6), matTailLight, false);
        tlLens.position.set(sgn * 0.68 * S, L.beltlineY - 0.20 * S, -L.length * 0.5 - 0.018 * S);
        chassisPivot.add(pipe, tlBezel, tlLens);
    }
    exhaustGeo.dispose();

    const spareCarrier = makeMesh('spare_wheel_carrier', makeRoundedBox(0.26 * S, 0.26 * S, 0.14 * S, 0.016 * S, 2, 2.5), matArmor);
    spareCarrier.position.set(0, L.beltlineY - 0.18 * S, -L.length * 0.5 - 0.05 * S);
    chassisPivot.add(spareCarrier);
    const spareMount = makeOffsetGroup(chassisPivot, 'spare_wheel_offset', { rot: [0, Math.PI * 0.5, 0], pos: [0, L.beltlineY - 0.14 * S, -L.length * 0.5 - 0.20 * S] });
    buildVehicleWheel('spare_wheel', spareMount, { scale: S, wheelR: L.rWheel * 0.86, tireW: L.tireW * 0.82, side: 'r', spokeCount: 5 }, { tire: matTire, rim: matRim, rotor: matRotor, caliper: matCaliper });

    const antennaZ = -L.length * 0.5 + 0.14 * S;
    const antennaX = L.width * 0.42;
    const antBaseGeo = makeLatheProfile([[0, 0], [0.052 * S, 0], [0.044 * S, 0.08 * S], [0.024 * S, 0.14 * S], [0, 0.14 * S]], 10);
    const antBase = makeMesh('comms_antenna_base', antBaseGeo, matSteel);
    antBase.position.set(antennaX, L.beltlineY - 0.05 * S, antennaZ);
    const whipGeo = makeTaperedTube([[0, 0, 0], [0.02 * S, 0.42 * S, -0.05 * S], [0.05 * S, 0.88 * S, -0.14 * S], [0.07 * S, 1.24 * S, -0.24 * S]], [0.016 * S, 0.012 * S, 0.008 * S, 0.005 * S], 10, 6);
    const whipMesh = makeMesh('comms_whip_antenna', whipGeo, matArmor);
    whipMesh.position.set(antennaX, L.beltlineY + 0.07 * S, antennaZ);
    const antTip = makeMesh('comms_antenna_beacon', makeRoundedBox(0.036 * S, 0.048 * S, 0.036 * S, 0.012 * S, 1, 2.4), matAmber, false);
    antTip.position.set(antennaX + 0.07 * S, L.beltlineY + 1.32 * S, antennaZ - 0.24 * S);
    chassisPivot.add(antBase, whipMesh, antTip);
    antBaseGeo.dispose();
    whipGeo.dispose();

    const jerrycan = makeMesh('side_fuel_jerrycan', bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.34 * S, 0.28 * S, 0.024 * S, 2, 2.4)), matCloth);
    jerrycan.position.set(-(L.width * 0.44), L.beltlineY + 0.08 * S, -L.length * 0.5 + 0.32 * S);
    const jerryStrap = makeMesh('side_jerrycan_strap', makeRoundedBox(0.20 * S, 0.055 * S, 0.30 * S, 0.008 * S, 1, 2.4), matBrass);
    jerryStrap.position.set(-(L.width * 0.44), L.beltlineY + 0.09 * S, -L.length * 0.5 + 0.32 * S);
    chassisPivot.add(jerrycan, jerryStrap);

    const gh = buildVehicleGreenhouse('buggy_greenhouse', chassisPivot, {
        scale: S, beltlineY: L.beltlineY, roofY: L.roofY,
        cabinHalfW: L.width * 0.44, roofHalfW: L.width * 0.36,
        frontBotZ: L.doorFrontZ, frontTopZ: 0.16 * S, rearBotZ: -0.96 * S, rearTopZ: -0.68 * S,
        openableFrontDoors: true, doorFrontZ: L.doorFrontZ, doorRearZ: L.doorRearZ
    }, { body: matBody, trim: matArmor, glass: matGlass });

    mountSurfaceDecal('roof_unit_badge', gh.roofMesh, matRoofDecal, [0.46 * S, 0.23 * S], {
        face: '+y', surfaceOffset: 0.0045, offsetUV: [0, -0.26 * S]
    });

    for (const side of ['l', 'r']) {
        const door = buildArticulatedVehicleDoor(side, chassisPivot, {
            scale: S, greenhouse: gh, doorFrontZ: L.doorFrontZ, doorRearZ: L.doorRearZ,
            doorBotY: L.doorBotY, beltlineY: L.beltlineY, bodyHalfW: L.width * 0.5, openAmount
        }, { body: matBody, trim: matArmor, interior: matArmor, glass: matGlass });
        buildVehicleSideMirror(side, door, { body: matBody, trim: matArmor, glass: matGlass }, { scale: S });
    }

    const interior = buildVehicleInterior(chassisPivot, {
        scale: S, width: L.width, groundClearance: L.groundClearance, beltlineY: L.beltlineY,
        doorFrontZ: L.doorFrontZ, hudColor: lightHex
    }, { trim: matArmor });

    const turret = buildElevatedTurret(chassisPivot, {
        scale: S, baseY: L.roofY - 0.01 * S, turretZ: L.turretZ,
        cockpitRoofY: L.roofY, driverSeatTopY: L.roofY - 0.18 * S, driverSeatZ: 0.02 * S,
        barrelOffsetZ: 0.14 * S, recoilStroke: 0.10 * S
    }, { frame: matArmor, trim: matSteel, armor: matBody });

    const recW = Math.min(0.28 * S, turret.cradleInnerHalfW * 1.82);
    const receiver = makeMesh('turret_receiver', bakeConvexEdgeHighlight(makeRoundedBox(recW, 0.20 * S, 0.56 * S, 0.02 * S, 2, 2.5)), matArmor);
    receiver.position.set(0, 0.02 * S, 0.04 * S);
    const topRail = makeMesh('turret_optic_rail', makeRoundedBox(recW * 0.52, 0.036 * S, 0.36 * S, 0.008 * S, 1, 2.4), matSteel);
    topRail.position.set(0, 0.135 * S, 0.02 * S);
    const opticHousing = makeMesh('turret_optic_pod', bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.10 * S, 0.18 * S, 0.016 * S, 2, 2.5)), matBody);
    opticHousing.position.set(-recW * 0.58, 0.08 * S, 0.10 * S);
    const opticLens = makeMesh('turret_optic_lens', makeRoundedBox(0.068 * S, 0.056 * S, 0.024 * S, 0.01 * S, 1, 2.6), matLight, false);
    opticLens.position.set(-recW * 0.58, 0.08 * S, 0.195 * S);
    turret.barrelPitch.add(receiver, topRail, opticHousing, opticLens);

    const rDrum = 0.115 * S;
    const drumGeo = makeLatheProfile([[0, 0], [rDrum, 0], [rDrum, 0.14 * S], [0, 0.14 * S]], 12);
    drumGeo.rotateZ(-Math.PI * 0.5);
    const ammoDrum = makeMesh('turret_ammo_drum', drumGeo, matBrass);
    ammoDrum.position.set(recW * 0.48, 0.0, 0.02 * S);
    turret.barrelPitch.add(ammoDrum);
    drumGeo.dispose();

    const recoilOffset = makeOffsetGroup(turret.recoilPivot, 'turret_recoil_offset', { pos: [0, 0, 0] });
    const barrelLen = (turretLoadout === 'light_scout' ? 0.68 : 0.92) * S;
    const barrelGeo = makeLatheProfile([[0, 0], [0.044 * S, 0], [0.036 * S, barrelLen * 0.45], [0.028 * S, barrelLen], [0, barrelLen]], 10);
    barrelGeo.rotateX(Math.PI * 0.5);
    if (turretLoadout === 'light_scout') {
        for (const sgn of [-1, 1]) {
            const twinBarrel = makeMesh(`turret_twin_barrel_${sgn > 0 ? 'l' : 'r'}`, barrelGeo, matSteel);
            twinBarrel.position.set(sgn * 0.058 * S, 0.03 * S, 0.14 * S);
            recoilOffset.add(twinBarrel);
        }
    } else {
        const mainBarrel = makeMesh('turret_main_barrel', barrelGeo, matSteel);
        mainBarrel.position.set(0, 0.03 * S, 0.14 * S);
        const muzzleBrake = makeMesh('turret_muzzle_brake', bakeConvexEdgeHighlight(makeRoundedBox(0.082 * S, 0.072 * S, 0.14 * S, 0.012 * S, 1, 2.4)), matArmor);
        muzzleBrake.position.set(0, 0.03 * S, 0.14 * S + barrelLen + 0.04 * S);
        recoilOffset.add(mainBarrel, muzzleBrake);
    }
    barrelGeo.dispose();

    if (turretLoadout === 'heavy_recon') {
        const radarPivot = markNamedPart(mountPivotAtLocal('radar_dish_pivot', turret.turretYaw, [0, 0.24 * S, -0.22 * S], {
            role: 'radar_spinner', order: 'XYZ', axes: ['y'], idleMotion: { spinRpm: 16, spinAxis: 'y' }
        }));
        const radarMast = makeMesh('recon_radar_mast', makeRoundedBox(0.08 * S, 0.24 * S, 0.08 * S, 0.014 * S, 1, 2.4), matSteel);
        radarMast.position.set(0, 0.09 * S, 0);
        const radarBar = makeMesh('recon_radar_array', bakeConvexEdgeHighlight(makeRoundedBox(0.68 * S, 0.11 * S, 0.14 * S, 0.022 * S, 2, 2.5)), matBody);
        radarBar.position.set(0, 0.22 * S, 0);
        const radarGlow = makeMesh('recon_radar_strip', makeRoundedBox(0.56 * S, 0.038 * S, 0.03 * S, 0.008 * S, 1, 2.6), matLight, false);
        radarGlow.position.set(0, 0.22 * S, 0.072 * S);
        radarPivot.add(radarMast, radarBar, radarGlow);

        for (const sgn of [-1, 1]) {
            const rackRail = makeMesh(`roof_rack_rail_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.055 * S, 0.07 * S, 0.64 * S, 0.012 * S, 1, 2.4), matArmor);
            rackRail.position.set(sgn * (L.width * 0.34), L.roofY + 0.05 * S, -0.26 * S);
            chassisPivot.add(rackRail);
        }
        const roofCrate = makeMesh('roof_sensor_pack', bakeConvexEdgeHighlight(makeRoundedBox(0.46 * S, 0.10 * S, 0.24 * S, 0.018 * S, 2, 2.4)), matCloth);
        roofCrate.position.set(0, L.roofY + 0.055 * S, 0.06 * S);
        chassisPivot.add(roofCrate);
    }

    const flareGeo = new THREE.TorusGeometry(L.rWheel + 0.058 * S, 0.044 * S, 6, 14, Math.PI);
    flareGeo.rotateY(Math.PI * 0.5);
    for (const [axleTag, zPos, canSteer] of [['f', L.frontAxleZ, true], ['r', L.rearAxleZ, false]]) {
        makeStrutBetween(`axle_shaft_${axleTag}`, [-L.trackHalfW, L.rWheel, zPos], [L.trackHalfW, L.rWheel, zPos], 0.052 * S, matSteel, { parent: chassisPivot });
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const flare = makeMesh(`fender_flare_${axleTag}${side}`, flareGeo, matArmor);
            flare.position.set(sgn * (L.width * 0.5 + 0.014 * S), L.rWheel, zPos);
            chassisPivot.add(flare);

            makeStrutBetween(`suspension_shock_${axleTag}${side}`, [sgn * (L.trackHalfW - 0.22 * S), L.rWheel + 0.04 * S, zPos], [sgn * (L.trackHalfW - 0.36 * S), L.beltlineY - 0.14 * S, zPos], 0.032 * S, matBrass, { embed: 0.025 * S, parent: chassisPivot });

            const host = canSteer
                ? mountPivotAtLocal(`steer_${axleTag}${side}_pivot`, chassisPivot, [sgn * L.trackHalfW, L.rWheel, zPos], { role: 'wheel_steer', axes: ['y'], limitsDeg: { y: [-34, 34] } })
                : chassisPivot;
            const wPivot = mountPivotAtLocal(`wheel_${axleTag}${side}_pivot`, host, canSteer ? [0, 0, 0] : [sgn * L.trackHalfW, L.rWheel, zPos], { role: 'wheel_roll', axes: ['x'], limitsDeg: { x: [-360, 360] } });
            buildVehicleWheel(`wheel_${axleTag}${side}`, wPivot, { scale: S, wheelR: L.rWheel, tireW: L.tireW, side, spokeCount: 5 }, { tire: matTire, rim: matRim, rotor: matRotor, caliper: matCaliper });
        }
    }
    flareGeo.dispose();

    const muzzleZ = 0.14 * S + barrelLen + (turretLoadout === 'light_scout' ? 0.02 : 0.11) * S;
    addSocket('driver_seat', chassisPivot, interior?.driverSeatPos || [0.36 * S, L.groundClearance + 0.35 * S, 0.02 * S], [0, 0, 0], { accepts: ['character_driver'] });
    addSocket('turret_muzzle', turret.recoilPivot, [0, 0.03 * S, muzzleZ], [0, 0, 0], { accepts: ['vfx_muzzle'] });
    addSocket('pintle_mount', turret.turretYaw, [0, 0.20 * S, -0.22 * S], [0, 0, 0], { accepts: ['prop_small', 'weapon_ranged'] });

    addAutoCollider(chassisPivot, { name: 'col_buggy_chassis', type: 'box', parentNode: chassisPivot, layer: 'vehicle' });
    addAutoCollider(turret.turretYaw, { name: 'col_buggy_turret', type: 'box', parentNode: turret.turretYaw, layer: 'vehicle' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only',
        rigMetrics: { wheelRadius: Number(L.rWheel.toFixed(4)), wheelbase: Number((L.frontAxleZ - L.rearAxleZ).toFixed(4)) }
    });
}