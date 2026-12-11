// Asset: rts_recon_buggy | Pack: military_tactics | OpenPoly3D V1.0 Recipe
// Blueprint: Wide-body 4x4 tactical RTS recon buggy with openable armored doors,
// elevated self-shot-safe autocannon turret, rear recon radar, and asymmetric field gear.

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
    affordances: ['driveable_vehicle', 'openable_doors', 'turret_aim', 'recon_scan'],
    sceneTags: ['vehicle', 'military', 'rts', 'recon', 'buggy', 'tactical', 'stylized_hero'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'olive_vanguard', options: ['olive_vanguard', 'desert_jackal', 'arctic_ghost', 'night_ops'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        chassisLength: { type: 'number', group: 'proportion', default: 3.84, min: 3.56, max: 4.12, step: 0.14 },
        hasRoofTurret: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Vanguard Recon', values: { colorway: 'olive_vanguard', accentColor: '', chassisLength: 3.84, hasRoofTurret: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Desert Scout', values: { colorway: 'desert_jackal', accentColor: '', chassisLength: 3.56, hasRoofTurret: false, openAmount: 0.0, nightMode: false, scale: 0.9 } },
        grand_max: { label: 'Heavy Gunship Open', values: { colorway: 'olive_vanguard', accentColor: '#FF9E2C', chassisLength: 4.12, hasRoofTurret: true, openAmount: 0.75, nightMode: false, scale: 1.1 } },
        night_or_state: { label: 'Night Ops Raider', values: { colorway: 'night_ops', accentColor: '#00E5FF', chassisLength: 3.98, hasRoofTurret: true, openAmount: 0.0, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Arctic Comms Open', values: { colorway: 'arctic_ghost', accentColor: '#2F6FD6', chassisLength: 3.70, hasRoofTurret: false, openAmount: 0.5, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['rts_command_center', 'rts_assault_tank', 'rts_radar_outpost', 'rts_supply_truck'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, makeWheelWellChassis,
        buildVehicleGreenhouse, buildArticulatedVehicleDoor, buildVehicleSideMirror,
        buildVehicleWheel, buildVehicleInterior, buildElevatedTurret,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['olive_vanguard', 'desert_jackal', 'arctic_ghost', 'night_ops'], 'olive_vanguard');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const chassisLength = clamp(options.chassisLength, 3.56, 4.12, 3.84);
    const hasRoofTurret = options.hasRoofTurret !== undefined ? Boolean(options.hasRoofTurret) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, chassisLength, hasRoofTurret, openAmount, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        olive_vanguard: { armor: '#4E5D42', frame: '#2B312B', trim: '#222624', accent: '#D4A24C', rim: '#5B6258', light: '#00E5FF', code: 'VGR-04' },
        desert_jackal: { armor: '#C2A370', frame: '#4A3E31', trim: '#292420', accent: '#C93B4B', rim: '#7C6E58', light: '#FF9E2C', code: 'JKL-07' },
        arctic_ghost: { armor: '#DCE4EC', frame: '#3C4756', trim: '#252B33', accent: '#2F6FD6', rim: '#8C99A8', light: '#00E5FF', code: 'ARC-12' },
        night_ops: { armor: '#2D343E', frame: '#1A1F26', trim: '#14171D', accent: '#00E5FF', rim: '#4E5866', light: '#00E5FF', code: 'OPS-09' }
    };
    const pal = PALETTES[colorway] || PALETTES.olive_vanguard;
    const accentHex = resolveHex(accentColor, pal.accent);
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
        trackHalfW: 0.88 * S,
        doorFrontZ: 0.62 * S,
        doorRearZ: -0.26 * S,
        cabinRearBotZ: -0.90 * S,
        cabinRearTopZ: -0.64 * S,
        turretZ: -0.44 * S,
        rearDeckZ: -chassisLength * 0.36 * S,
        hasRoofTurret
    });

    const matArmor = makeMat('mat_buggy_armor', 'primary_surface', {
        color: pal.armor, roughness: 0.56, metalness: 0.12, hdrMetalness: 0.24,
        microKind: 'panel_lines', weathering: roleProfile.weatheringPreset || 'subtle'
    });
    const matFrame = makeMat('mat_buggy_frame', 'secondary_trim', {
        color: pal.frame, roughness: 0.72, metalness: 0.18, hdrMetalness: 0.42,
        microKind: 'metal', weathering: 'subtle'
    });
    const matTrim = makeMat('mat_buggy_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.84, metalness: 0.05, microKind: 'carbon_weave'
    });
    const matAccent = makeMat('mat_buggy_accent', 'cloth_accent', {
        color: accentHex, roughness: 0.60, metalness: 0.08
    });
    const matTire = makeMat('mat_buggy_tire', 'secondary_trim', {
        color: '#1E2228', roughness: 0.90, metalness: 0.02, microKind: 'rubber', aoAxis: 'radial_x'
    });
    const matRim = makeMat('mat_buggy_rim', 'metal_hardware', {
        color: pal.rim, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88, aoAxis: 'radial_x'
    });
    const matRotor = makeMat('mat_buggy_rotor', 'metal_hardware', {
        color: '#6A727E', roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86, aoAxis: 'radial_x'
    });
    const matCaliper = makeMat('mat_buggy_caliper', 'primary_surface', {
        color: accentHex, roughness: 0.36, metalness: 0.18, aoAxis: 'radial_x'
    });
    const matSteel = makeMat('mat_buggy_steel', 'metal_hardware', {
        color: '#9BA6B2', roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
    });
    const matGlass = makeMat('mat_buggy_glass', 'glass_clear', {
        color: '#7EC4E0', roughness: 0.10, metalness: 0.18, transparent: true, opacity: 0.56,
        side: THREE.FrontSide, depthWrite: false
    });
    const matLight = makeMat('mat_buggy_light', 'emissive_core', {
        color: lightHex, roughness: 0.12, metalness: 0.06,
        emissive: lightHex, emissiveIntensity: nightMode ? 1.55 : 0.35,
        dayEmissive: lightHex, dayEmissiveIntensity: 0.35,
        nightEmissive: lightHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matTailLight = makeMat('mat_buggy_taillight', 'emissive_core', {
        color: '#FF2A3C', roughness: 0.14, metalness: 0.05,
        emissive: '#FF2A3C', emissiveIntensity: nightMode ? 1.45 : 0.25,
        dayEmissive: '#FF2A3C', dayEmissiveIntensity: 0.25,
        nightEmissive: '#FF2A3C', nightEmissiveIntensity: 1.45, nightUseAccent: false
    });

    const matDecalHood = makeCanvasDecal('mat_buggy_decal_hood', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = '#FFF6E5';
        ctx.lineWidth = 14;
        ctx.beginPath();
        ctx.moveTo(w * 0.22, h * 0.62);
        ctx.lineTo(w * 0.50, h * 0.24);
        ctx.lineTo(w * 0.78, h * 0.62);
        ctx.stroke();
        ctx.fillStyle = accentHex;
        ctx.fillRect(w * 0.24, h * 0.68, w * 0.52, h * 0.08);
        ctx.fillStyle = '#FFF6E5';
        ctx.font = 'bold 58px monospace';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(pal.code, w * 0.50, h * 0.86, w * 0.82);
    }, { width: 512, height: 512, roughness: 0.55, metalness: 0.05 });

    const matDecalDoor = makeCanvasDecal('mat_buggy_decal_door', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = accentHex;
        ctx.fillRect(w * 0.08, h * 0.18, w * 0.84, h * 0.14);
        ctx.fillStyle = '#FFF6E5';
        ctx.font = 'bold 84px monospace';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('04', w * 0.50, h * 0.56, w * 0.78);
        ctx.font = 'bold 34px monospace';
        ctx.fillText('RECON', w * 0.50, h * 0.82, w * 0.78);
    }, { width: 512, height: 256, roughness: 0.55, metalness: 0.05 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.olive_vanguard;
        const ax = rHex(applied.accentColor, p.accent);
        const lx = rHex(applied.accentColor, p.light);
        if (matByName.mat_buggy_armor) matByName.mat_buggy_armor.color.set(p.armor);
        if (matByName.mat_buggy_frame) matByName.mat_buggy_frame.color.set(p.frame);
        if (matByName.mat_buggy_trim) matByName.mat_buggy_trim.color.set(p.trim);
        if (matByName.mat_buggy_accent) matByName.mat_buggy_accent.color.set(ax);
        if (matByName.mat_buggy_rim) matByName.mat_buggy_rim.color.set(p.rim);
        if (matByName.mat_buggy_caliper) matByName.mat_buggy_caliper.color.set(ax);
        if (matByName.mat_buggy_light) {
            matByName.mat_buggy_light.color.set(lx);
            setDayEmissive(matByName.mat_buggy_light, lx, 0.35);
            setNightEmissive(matByName.mat_buggy_light, lx, 1.55);
        }
    });

    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, 0, 0], {
        role: 'vehicle_chassis', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-7, 7], z: [-7, 7] }
    }));

    const chassisGeo = makeWheelWellChassis({
        length: L.length, width: L.width, groundClearance: L.groundClearance, beltlineY: L.beltlineY,
        hoodSlopeDrop: 0.09 * S, trunkSlopeDrop: 0.05 * S, hoodLength: 1.06 * S, trunkLength: 0.84 * S,
        doorCutout: { zRear: L.doorRearZ, zFront: L.doorFrontZ, botY: L.groundClearance + 0.14 * S },
        axles: [
            { z: L.frontAxleZ, wheelRadius: L.rWheel, clearance: 0.062 * S, tireWidth: L.tireW },
            { z: L.rearAxleZ, wheelRadius: L.rWheel, clearance: 0.062 * S, tireWidth: L.tireW }
        ]
    });
    chassisPivot.add(markNamedPart(makeMesh('buggy_lower_chassis', chassisGeo, matArmor)));
    chassisGeo.dispose();

    const hoodPlate = makeMesh('hood_armor_plate', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.56, 0.045 * S, 0.86 * S, 0.014 * S, 2, 2.5)), matArmor);
    hoodPlate.position.set(0, L.beltlineY - 0.025 * S, L.length * 0.5 - 0.58 * S);
    hoodPlate.rotation.x = 0.075;
    chassisPivot.add(hoodPlate);
    mountSurfaceDecal('decal_hood_chevron', hoodPlate, matDecalHood, [0.56 * S, 0.56 * S], { face: '+y', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: chassisPivot });

    const hoodVent = makeMesh('hood_intake_louver', makeRecessedPanel(0.48 * S, 0.042 * S, 0.22 * S, 0.022 * S, 0.024 * S, 0.006 * S, { upAxis: '+y' }), matFrame);
    hoodVent.position.set(0, L.beltlineY - 0.01 * S, L.doorFrontZ + 0.19 * S);
    chassisPivot.add(hoodVent);

    const skidPlate = makeMesh('front_skid_plate', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.62, 0.055 * S, 0.34 * S, 0.012 * S, 2, 2.6)), matSteel);
    skidPlate.position.set(0, L.groundClearance + 0.03 * S, L.length * 0.5 - 0.02 * S);
    skidPlate.rotation.x = -0.34;
    const frontBumper = makeMesh('front_tactical_bumper', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.94, 0.14 * S, 0.18 * S, 0.022 * S, 2, 2.6)), matFrame);
    frontBumper.position.set(0, L.groundClearance + 0.16 * S, L.length * 0.5 + 0.05 * S);
    const winchDrum = makeMesh('front_winch_fairlead', makeRecessedPanel(0.42 * S, 0.10 * S, 0.09 * S, 0.018 * S, 0.036 * S, 0.006 * S), matSteel);
    winchDrum.position.set(0, L.groundClearance + 0.16 * S, L.length * 0.5 + 0.11 * S);
    const grille = makeMesh('front_armored_grille', makeRecessedPanel(L.width * 0.54, 0.24 * S, 0.08 * S, 0.026 * S, 0.044 * S, 0.008 * S), matTrim);
    grille.position.set(0, L.groundClearance + 0.38 * S, L.length * 0.5 - 0.008 * S);
    chassisPivot.add(skidPlate, frontBumper, winchDrum, grille);

    const bullZ = L.length * 0.5 + 0.13 * S;
    makeStrutBetween('bullbar_top', [-0.46 * S, L.groundClearance + 0.46 * S, bullZ], [0.46 * S, L.groundClearance + 0.46 * S, bullZ], 0.026 * S, matFrame, { parent: chassisPivot });
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        makeStrutBetween(`bullbar_upright_${tag}`, [sgn * 0.44 * S, L.groundClearance + 0.16 * S, bullZ - 0.02 * S], [sgn * 0.44 * S, L.groundClearance + 0.46 * S, bullZ], 0.026 * S, matFrame, { parent: chassisPivot });
        makeStrutBetween(`bullbar_wing_${tag}`, [sgn * 0.44 * S, L.groundClearance + 0.44 * S, bullZ], [sgn * 0.84 * S, L.groundClearance + 0.22 * S, L.length * 0.5 + 0.04 * S], 0.022 * S, matFrame, { parent: chassisPivot });
        const shackle = makeMesh(`tow_shackle_f_${tag}`, makeRoundedBox(0.06 * S, 0.09 * S, 0.07 * S, 0.014 * S, 1, 2.4), matAccent);
        shackle.position.set(sgn * 0.34 * S, L.groundClearance + 0.15 * S, L.length * 0.5 + 0.14 * S);
        chassisPivot.add(shackle);

        const hlY = L.beltlineY - 0.22 * S;
        const hlBezel = makeMesh(`headlight_bezel_${tag}`, makeRecessedPanel(0.32 * S, 0.14 * S, 0.08 * S, 0.022 * S, 0.036 * S, 0.008 * S), matFrame);
        hlBezel.position.set(sgn * 0.64 * S, hlY, L.length * 0.5 - 0.012 * S);
        const hlLens = makeMesh(`headlight_lens_${tag}`, makeRoundedBox(0.25 * S, 0.078 * S, 0.024 * S, 0.009 * S, 1, 2.8), matLight, false);
        hlLens.position.set(sgn * 0.64 * S, hlY, L.length * 0.5 + 0.016 * S);

        const fogLamp = makeMesh(`fog_lamp_${tag}`, makeRoundedBox(0.14 * S, 0.07 * S, 0.05 * S, 0.01 * S, 1, 2.5), matLight, false);
        fogLamp.position.set(sgn * 0.68 * S, L.groundClearance + 0.17 * S, L.length * 0.5 + 0.12 * S);

        const tlBezel = makeMesh(`taillight_bezel_${tag}`, makeRecessedPanel(0.30 * S, 0.12 * S, 0.07 * S, 0.020 * S, 0.032 * S, 0.006 * S), matFrame);
        tlBezel.rotation.y = Math.PI;
        tlBezel.position.set(sgn * 0.66 * S, L.beltlineY - 0.16 * S, -L.length * 0.5 + 0.012 * S);
        const tlLens = makeMesh(`taillight_lens_${tag}`, makeRoundedBox(0.23 * S, 0.068 * S, 0.022 * S, 0.008 * S, 1, 2.8), matTailLight, false);
        tlLens.position.set(sgn * 0.66 * S, L.beltlineY - 0.16 * S, -L.length * 0.5 - 0.016 * S);

        const sideScoop = makeMesh(`side_intake_${tag}`, makeRecessedPanel(0.06 * S, 0.18 * S, 0.42 * S, 0.020 * S, 0.032 * S, 0.006 * S, { upAxis: sgn > 0 ? '+x' : '-x' }), matFrame);
        sideScoop.position.set(sgn * (L.width * 0.5 - 0.01 * S), L.beltlineY - 0.16 * S, -0.58 * S);

        const rockSlider = makeMesh(`rock_slider_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.08 * S, 1.06 * S, 0.016 * S, 2, 2.6)), matFrame);
        rockSlider.position.set(sgn * (L.width * 0.5 + 0.02 * S), L.groundClearance + 0.04 * S, 0.14 * S);
        chassisPivot.add(hlBezel, hlLens, fogLamp, tlBezel, tlLens, sideScoop, rockSlider);
    }

    const rearBumper = makeMesh('rear_heavy_bumper', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.94, 0.16 * S, 0.20 * S, 0.022 * S, 2, 2.6)), matFrame);
    rearBumper.position.set(0, L.groundClearance + 0.14 * S, -L.length * 0.5 - 0.04 * S);
    const rearDeckGrille = makeMesh('rear_engine_louver', makeRecessedPanel(0.92 * S, 0.045 * S, 0.44 * S, 0.026 * S, 0.026 * S, 0.006 * S, { upAxis: '+y' }), matTrim);
    rearDeckGrille.position.set(0, L.beltlineY - 0.02 * S, L.rearDeckZ);
    chassisPivot.add(rearBumper, rearDeckGrille);

    const exhaustGeo = makeLatheProfile([[0, 0], [0.042 * S, 0], [0.046 * S, 0.18 * S], [0.034 * S, 0.18 * S], [0, 0.16 * S]], 10);
    exhaustGeo.rotateX(Math.PI * 0.5);
    for (const sgn of [-1, 1]) {
        const pipe = makeMesh(`exhaust_pipe_${sgn > 0 ? 'l' : 'r'}`, exhaustGeo, matSteel);
        pipe.position.set(sgn * 0.56 * S, L.groundClearance + 0.12 * S, -L.length * 0.5 - 0.12 * S);
        chassisPivot.add(pipe);
    }
    exhaustGeo.dispose();

    const spareMount = makeOffsetGroup(chassisPivot, 'spare_tire_carrier', {
        pos: [0, L.groundClearance + 0.52 * S, -L.length * 0.5 - 0.14 * S],
        rot: [0.18, Math.PI * 0.5, 0]
    });
    makeStrutBetween('spare_carrier_arm', [0, L.groundClearance + 0.20 * S, -L.length * 0.5 + 0.02 * S], [0, L.groundClearance + 0.50 * S, -L.length * 0.5 - 0.12 * S], 0.036 * S, matFrame, { parent: chassisPivot });
    buildVehicleWheel('spare_wheel', spareMount, { scale: S * 0.84, wheelR: L.rWheel * 0.84, tireW: L.tireW * 0.82, side: 'l' }, { tire: matTire, rim: matRim, rotor: matRotor, caliper: matCaliper });

    const gh = buildVehicleGreenhouse('buggy_greenhouse', chassisPivot, {
        scale: S, beltlineY: L.beltlineY, roofY: L.roofY, cabinHalfW: L.width * 0.44, roofHalfW: L.width * 0.36,
        frontBotZ: L.doorFrontZ, frontTopZ: 0.24 * S, rearBotZ: L.cabinRearBotZ, rearTopZ: L.cabinRearTopZ,
        openableFrontDoors: true, doorFrontZ: L.doorFrontZ, doorRearZ: L.doorRearZ
    }, { body: matArmor, trim: matFrame, glass: matGlass });

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        makeStrutBetween(`exo_rollbar_a_${tag}`, [sgn * (L.width * 0.46), L.beltlineY - 0.02 * S, L.doorFrontZ + 0.05 * S], [sgn * (L.width * 0.38), L.roofY + 0.02 * S, 0.26 * S], 0.024 * S, matFrame, { parent: chassisPivot });
        makeStrutBetween(`exo_rollbar_roof_${tag}`, [sgn * (L.width * 0.38), L.roofY + 0.02 * S, 0.26 * S], [sgn * (L.width * 0.38), L.roofY + 0.02 * S, L.cabinRearTopZ - 0.02 * S], 0.024 * S, matFrame, { parent: chassisPivot });
        makeStrutBetween(`exo_rollbar_c_${tag}`, [sgn * (L.width * 0.38), L.roofY + 0.02 * S, L.cabinRearTopZ - 0.02 * S], [sgn * (L.width * 0.46), L.beltlineY - 0.02 * S, L.cabinRearBotZ - 0.16 * S], 0.024 * S, matFrame, { parent: chassisPivot });
    }
    const browBar = makeMesh('roof_light_brow', makeRoundedBox(L.width * 0.54, 0.072 * S, 0.11 * S, 0.016 * S, 2, 2.5), matFrame);
    browBar.position.set(0, L.roofY + 0.045 * S, 0.24 * S);
    const browLens = makeMesh('roof_light_brow_lens', makeRoundedBox(L.width * 0.46, 0.042 * S, 0.03 * S, 0.008 * S, 1, 2.6), matLight, false);
    browLens.position.set(0, L.roofY + 0.045 * S, 0.295 * S);
    chassisPivot.add(browBar, browLens);

    for (const side of ['l', 'r']) {
        const door = buildArticulatedVehicleDoor(side, chassisPivot, {
            scale: S, greenhouse: gh, doorFrontZ: L.doorFrontZ, doorRearZ: L.doorRearZ,
            doorBotY: L.groundClearance + 0.14 * S, beltlineY: L.beltlineY, bodyHalfW: L.width * 0.5, openAmount
        }, { body: matArmor, trim: matFrame, interior: matTrim, glass: matGlass, accent: matAccent });
        buildVehicleSideMirror(side, door, { body: matArmor, trim: matFrame, glass: matGlass }, { scale: S });
        mountSurfaceDecal(`decal_door_${side}`, door.outerPanel, matDecalDoor, [0.44 * S, 0.22 * S], {
            face: side === 'l' ? '+x' : '-x', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: door.doorHost
        });
    }

    const interior = buildVehicleInterior(chassisPivot, {
        scale: S, width: L.width, groundClearance: L.groundClearance, beltlineY: L.beltlineY,
        doorFrontZ: L.doorFrontZ, hudColor: lightHex
    }, { trim: matTrim, interior: matFrame, body: matArmor, hardware: matSteel });

    // Hero Asymmetry: Left rear jerrycan + rear-left whip antenna; Right rear recovery board + shovel
    const jerryCan = makeMesh('asym_jerrycan_l', bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.34 * S, 0.28 * S, 0.022 * S, 2, 2.4)), matAccent);
    jerryCan.position.set(L.width * 0.5 + 0.05 * S, L.beltlineY - 0.18 * S, -L.length * 0.36);
    const jerryStrap = makeMesh('asym_jerrycan_strap_l', makeRoundedBox(0.155 * S, 0.05 * S, 0.30 * S, 0.008 * S, 1, 2.4), matFrame);
    jerryStrap.position.set(L.width * 0.5 + 0.05 * S, L.beltlineY - 0.18 * S, -L.length * 0.36);
    chassisPivot.add(jerryCan, jerryStrap);

    const antBase = makeMesh('asym_antenna_base_l', makeRoundedBox(0.08 * S, 0.10 * S, 0.08 * S, 0.014 * S, 1, 2.4), matFrame);
    antBase.position.set(L.width * 0.44, L.beltlineY + 0.04 * S, -L.length * 0.45);
    chassisPivot.add(antBase);
    makeStrutBetween('asym_whip_antenna_l', [L.width * 0.44, L.beltlineY + 0.07 * S, -L.length * 0.45], [L.width * 0.48, L.roofY + 0.62 * S, -L.length * 0.54], [0.014 * S, 0.005 * S], matSteel, { parent: chassisPivot });

    const recBoard = makeMesh('asym_recovery_board_r', bakeConvexEdgeHighlight(makeRoundedBox(0.055 * S, 0.24 * S, 0.62 * S, 0.012 * S, 2, 2.5)), matAccent);
    recBoard.position.set(-(L.width * 0.5 + 0.022 * S), L.beltlineY - 0.16 * S, -L.length * 0.34);
    const recClamp = makeMesh('asym_recovery_clamp_r', makeRoundedBox(0.07 * S, 0.26 * S, 0.08 * S, 0.008 * S, 1, 2.4), matFrame);
    recClamp.position.set(-(L.width * 0.5 + 0.022 * S), L.beltlineY - 0.16 * S, -L.length * 0.34);
    chassisPivot.add(recBoard, recClamp);

    // Turret OR Scout Roof Rack + Rotating Recon Radar
    let turretRes = null;
    if (L.hasRoofTurret) {
        turretRes = buildElevatedTurret(chassisPivot, {
            scale: S, baseY: L.roofY, turretZ: L.turretZ,
            cockpitRoofY: L.roofY,
            driverSeatTopY: (interior?.driverSeatPos?.[1] || L.groundClearance + 0.35 * S) + 0.48 * S,
            driverSeatZ: 0.02 * S, barrelOffsetZ: 0.14 * S, recoilStroke: 0.14 * S
        }, { frame: matFrame, trim: matTrim, armor: matArmor });

        const rxW = Math.min(0.28 * S, turretRes.cradleInnerHalfW * 1.82);
        const receiver = makeMesh('turret_receiver', bakeConvexEdgeHighlight(makeRoundedBox(rxW, 0.22 * S, 0.58 * S, 0.022 * S, 2, 2.5)), matArmor);
        receiver.position.set(0, 0.02 * S, 0.04 * S);
        const opticPod = makeMesh('turret_optic_pod', bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.12 * S, 0.22 * S, 0.016 * S, 2, 2.5)), matFrame);
        opticPod.position.set(0, 0.18 * S, 0.08 * S);
        const opticLens = makeMesh('turret_optic_lens', makeRoundedBox(0.09 * S, 0.065 * S, 0.03 * S, 0.008 * S, 1, 2.6), matLight, false);
        opticLens.position.set(0, 0.18 * S, 0.195 * S);
        turretRes.barrelPitch.add(receiver, opticPod, opticLens);

        const drumGeo = makeLatheProfile([[0, 0], [0.11 * S, 0], [0.12 * S, 0.03 * S], [0.12 * S, 0.15 * S], [0.105 * S, 0.17 * S], [0, 0.17 * S]], 12);
        drumGeo.rotateZ(-Math.PI * 0.5);
        const ammoDrum = makeMesh('turret_ammo_drum', drumGeo, matFrame);
        ammoDrum.position.set(rxW * 0.5 + 0.01 * S, 0.01 * S, 0.02 * S);
        turretRes.barrelPitch.add(ammoDrum);
        drumGeo.dispose();

        const barrelLen = 0.92 * S;
        const barrelGeo = makeLatheProfile([
            [0, 0], [0.048 * S, 0], [0.048 * S, 0.24 * S], [0.032 * S, 0.28 * S],
            [0.030 * S, barrelLen - 0.12 * S], [0.044 * S, barrelLen - 0.09 * S],
            [0.044 * S, barrelLen], [0.024 * S, barrelLen], [0, barrelLen - 0.02 * S]
        ], 12);
        barrelGeo.rotateX(Math.PI * 0.5);
        const barrelMesh = makeMesh('turret_autocannon_barrel', barrelGeo, matSteel);
        barrelMesh.position.set(0, 0.02 * S, 0.28 * S);
        turretRes.recoilPivot.add(barrelMesh);
        barrelGeo.dispose();

        addSocket('turret_muzzle', turretRes.recoilPivot, [0, 0.02 * S, 0.28 * S + barrelLen], [0, 0, 0], { accepts: ['vfx_muzzle'] });
        addAutoCollider(turretRes.turretYaw, { name: 'col_buggy_turret', type: 'box', parentNode: turretRes.turretYaw, layer: 'vehicle' });
    } else {
        const rackFrame = makeMesh('scout_roof_rack', makeRecessedPanel(L.width * 0.62, 0.09 * S, 0.72 * S, 0.045 * S, 0.06 * S, 0.01 * S, { upAxis: '+y' }), matFrame);
        rackFrame.position.set(0, L.roofY + 0.05 * S, -0.26 * S);
        const packCase = makeMesh('scout_comms_case', bakeConvexEdgeHighlight(makeRoundedBox(0.46 * S, 0.14 * S, 0.34 * S, 0.02 * S, 2, 2.4)), matAccent);
        packCase.position.set(0.10 * S, L.roofY + 0.12 * S, -0.34 * S);
        chassisPivot.add(rackFrame, packCase);
        addSocket('pintle_mount', chassisPivot, [0, L.roofY + 0.08 * S, -0.10 * S], [0, 0, 0], { accepts: ['weapon_ranged'] });
    }

    const radarPos = L.hasRoofTurret
        ? [-0.36 * S, L.beltlineY + 0.02 * S, L.rearDeckZ - 0.12 * S]
        : [-0.24 * S, L.roofY + 0.08 * S, -0.44 * S];
    const radarMastH = L.hasRoofTurret ? 0.28 * S : 0.38 * S;
    const radarPivot = markNamedPart(mountPivotAtLocal('radar_pivot', chassisPivot, radarPos, {
        role: 'recon_radar', order: 'YXZ', axes: ['y'], limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 16, spinAxis: 'y' }
    }));
    const mastGeo = makeLatheProfile([[0, 0], [0.058 * S, 0], [0.042 * S, radarMastH], [0, radarMastH]], 10);
    const mastMesh = makeMesh('recon_radar_mast', mastGeo, matFrame);
    const dishBar = makeMesh('recon_radar_array', bakeConvexEdgeHighlight(makeRoundedBox(0.42 * S, 0.13 * S, 0.08 * S, 0.018 * S, 2, 2.5)), matArmor);
    dishBar.position.set(0, radarMastH + 0.06 * S, 0);
    const dishCore = makeMesh('recon_radar_emitter', makeRoundedBox(0.32 * S, 0.055 * S, 0.026 * S, 0.008 * S, 1, 2.6), matLight, false);
    dishCore.position.set(0, radarMastH + 0.06 * S, 0.042 * S);
    radarPivot.add(mastMesh, dishBar, dishCore);
    mastGeo.dispose();

    // Off-Road Wheels, Fender Flares & Articulated Suspension Struts
    const flareGeo = new THREE.TorusGeometry(L.rWheel + 0.062 * S, 0.044 * S, 6, 14, Math.PI);
    flareGeo.rotateY(Math.PI * 0.5);
    for (const [axleTag, zPos, canSteer] of [['f', L.frontAxleZ, true], ['r', L.rearAxleZ, false]]) {
        makeStrutBetween(`axle_shaft_${axleTag}`, [-L.trackHalfW, L.rWheel, zPos], [L.trackHalfW, L.rWheel, zPos], 0.048 * S, matFrame, { parent: chassisPivot });
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const flare = makeMesh(`fender_flare_${axleTag}${side}`, flareGeo, matFrame);
            flare.position.set(sgn * (L.width * 0.5 + 0.016 * S), L.rWheel, zPos);
            chassisPivot.add(flare);

            makeStrutBetween(`coilover_shock_${axleTag}${side}`, [sgn * (L.trackHalfW - 0.16 * S), L.rWheel + 0.04 * S, zPos], [sgn * (L.width * 0.36), L.beltlineY - 0.16 * S, zPos], 0.032 * S, matAccent, { parent: chassisPivot });

            const host = canSteer
                ? mountPivotAtLocal(`steer_${axleTag}${side}_pivot`, chassisPivot, [sgn * L.trackHalfW, L.rWheel, zPos], { role: 'wheel_steer', axes: ['y'], limitsDeg: { y: [-34, 34] } })
                : chassisPivot;
            const wPivot = mountPivotAtLocal(`wheel_${axleTag}${side}_pivot`, host, canSteer ? [0, 0, 0] : [sgn * L.trackHalfW, L.rWheel, zPos], { role: 'wheel_roll', axes: ['x'], limitsDeg: { x: [-360, 360] } });
            buildVehicleWheel(`wheel_${axleTag}${side}`, wPivot, { scale: S, wheelR: L.rWheel, tireW: L.tireW, side, spokeCount: 6 }, { tire: matTire, rim: matRim, rotor: matRotor, caliper: matCaliper });
        }
    }
    flareGeo.dispose();

    addSocket('driver_seat', chassisPivot, interior?.driverSeatPos || [0.36 * S, L.groundClearance + 0.35 * S, 0.02 * S], [0, 0, 0], { accepts: ['character_driver'] });
    addAutoCollider(chassisPivot, { name: 'col_buggy_body', type: 'box', parentNode: chassisPivot, layer: 'vehicle' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only',
        rigMetrics: { wheelRadius: Number(L.rWheel.toFixed(4)), wheelbase: Number((L.frontAxleZ - L.rearAxleZ).toFixed(4)) }
    });
}