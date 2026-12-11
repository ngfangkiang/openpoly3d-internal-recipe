// Asset: rts_scout_buggy | Pack: military_tactics | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16A_wheeled_aircraft | Rig: wheeled_vehicle | Pivot: bottom-center

export const meta = {
    id: 'rts_scout_buggy',
    name: 'RTS Scout Buggy',
    pack: 'military_tactics',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.3, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['driveable_vehicle', 'openable_doors', 'aimable_turret'],
    sceneTags: ['vehicle', 'buggy', 'recon', 'rts', 'military', 'stylized_hero'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'desert_recon', options: ['desert_recon', 'olive_tactical', 'urban_stealth'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        chassisLength: { type: 'number', group: 'proportion', default: 3.84, min: 3.56, max: 4.16, step: 0.15 },
        hasRoofTurret: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Desert Recon', values: { colorway: 'desert_recon', accentColor: '', chassisLength: 3.84, hasRoofTurret: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Light Scout', values: { colorway: 'olive_tactical', accentColor: '', chassisLength: 3.56, hasRoofTurret: false, openAmount: 0.0, nightMode: false, scale: 0.9 } },
        grand_max: { label: 'Heavy Recon Open', values: { colorway: 'desert_recon', accentColor: '', chassisLength: 4.16, hasRoofTurret: true, openAmount: 0.8, nightMode: false, scale: 1.1 } },
        night_or_state: { label: 'Night Ops', values: { colorway: 'urban_stealth', accentColor: '#00E5FF', chassisLength: 3.70, hasRoofTurret: true, openAmount: 0.0, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Radar Runner', values: { colorway: 'olive_tactical', accentColor: '#FF9E2C', chassisLength: 4.00, hasRoofTurret: false, openAmount: 0.4, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['rts_armored_apc', 'rts_supply_truck', 'rts_radar_outpost', 'rts_combat_trooper'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeCanvasDecal, mountSurfaceDecal,
        mountPivotAtLocal, makeOffsetGroup, makeWheelWellChassis,
        buildVehicleGreenhouse, buildArticulatedVehicleDoor, buildVehicleSideMirror,
        buildVehicleWheel, buildVehicleInterior, buildElevatedTurret,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeCurvedPatch,
        makeStrutBetween, bakeConvexEdgeHighlight, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['desert_recon', 'olive_tactical', 'urban_stealth'], 'desert_recon');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const chassisLength = clamp(options.chassisLength, 3.56, 4.16, 3.84);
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
        desert_recon: { armor: '#C9AD7F', frame: '#32373E', trim: '#23282F', rim: '#7E858C', caliper: '#D4A24C', gear: '#8E4B32', light: '#FF9E2C' },
        olive_tactical: { armor: '#556B47', frame: '#2B3036', trim: '#1F2429', rim: '#6C736A', caliper: '#D4A24C', gear: '#6E4726', light: '#FF9E2C' },
        urban_stealth: { armor: '#434C59', frame: '#1E232B', trim: '#151920', rim: '#8C96A4', caliper: '#00E5FF', gear: '#2E3A48', light: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.desert_recon;
    const lightHex = resolveHex(accentColor, pal.light);

    const L = strictLayout({
        S,
        length: chassisLength * S,
        width: 1.94 * S,
        groundClearance: 0.28 * S,
        beltlineY: 0.92 * S,
        roofY: 1.62 * S,
        rWheel: 0.44 * S,
        tireW: 0.32 * S,
        frontAxleZ: chassisLength * 0.32 * S,
        rearAxleZ: -chassisLength * 0.30 * S,
        trackHalfW: 0.88 * S,
        doorFrontZ: 0.62 * S,
        doorRearZ: -0.28 * S,
        rearDeckZ: -1.04 * S,
        turretZ: -0.46 * S,
        rBarrel: 0.032 * S,
        rAmmoDrum: 0.115 * S,
        hasRoofTurret: hasRoofTurret ? 1 : 0
    });

    const matArmor = makeMat('mat_buggy_armor', 'primary_surface', {
        color: pal.armor, roughness: 0.48, metalness: 0.12,
        microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
    });
    const matFrame = makeMat('mat_buggy_frame', 'secondary_trim', {
        color: pal.frame, roughness: 0.72, metalness: 0.18, microKind: 'carbon_weave'
    });
    const matTrim = makeMat('mat_buggy_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.82, metalness: 0.08
    });
    const matSteel = makeMat('mat_buggy_steel', 'metal_hardware', {
        color: '#9AA4B0', roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
    });
    const matGunmetal = makeMat('mat_buggy_gunmetal', 'metal_hardware', {
        color: '#3A414A', roughness: 0.32, metalness: 0.54, hdrMetalness: 0.84
    });
    const matBrass = makeMat('mat_buggy_brass', 'metal_hardware', {
        color: '#D4A24C', roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matGear = makeMat('mat_buggy_gear', 'cloth_accent', {
        color: pal.gear, roughness: 0.76, metalness: 0.04, microKind: 'leather'
    });
    const matTire = makeMat('mat_buggy_tire', 'secondary_trim', {
        color: '#1E2228', roughness: 0.88, metalness: 0.02, microKind: 'rubber', aoAxis: 'radial_x'
    });
    const matRim = makeMat('mat_buggy_rim', 'metal_hardware', {
        color: pal.rim, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.86, aoAxis: 'radial_x'
    });
    const matRotor = makeMat('mat_buggy_rotor', 'metal_hardware', {
        color: '#6E7682', roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86, aoAxis: 'radial_x'
    });
    const matCaliper = makeMat('mat_buggy_caliper', 'primary_surface', {
        color: pal.caliper, roughness: 0.26, metalness: 0.22, aoAxis: 'radial_x'
    });
    const matGlass = makeMat('mat_buggy_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.16, transparent: true, opacity: 0.52,
        side: THREE.FrontSide, depthWrite: false
    });
    const matLight = makeMat('mat_buggy_light', 'emissive_core', {
        color: lightHex, roughness: 0.12, metalness: 0.05,
        emissive: lightHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: lightHex, dayEmissiveIntensity: 0.28,
        nightEmissive: lightHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matTailLight = makeMat('mat_buggy_taillight', 'emissive_core', {
        color: '#FF2A3C', roughness: 0.14, metalness: 0.05,
        emissive: '#FF2A3C', emissiveIntensity: nightMode ? 1.45 : 0.22,
        dayEmissive: '#FF2A3C', dayEmissiveIntensity: 0.22,
        nightEmissive: '#FF2A3C', nightEmissiveIntensity: 1.45, nightUseAccent: false
    });

    const decalHoodMat = makeCanvasDecal('decal_buggy_hood', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = 'rgba(255, 246, 229, 0.88)';
        ctx.fillStyle = 'rgba(255, 246, 229, 0.90)';
        ctx.lineWidth = 10;
        ctx.beginPath();
        ctx.moveTo(w * 0.24, h * 0.54);
        ctx.lineTo(w * 0.50, h * 0.18);
        ctx.lineTo(w * 0.76, h * 0.54);
        ctx.stroke();
        ctx.font = 'bold 58px monospace';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('RECON-07', w * 0.5, h * 0.76, w * 0.86);
    }, { width: 512, height: 256, roughness: 0.58 });

    const decalDoorMat = makeCanvasDecal('decal_buggy_door', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = 'rgba(24, 28, 34, 0.72)';
        ctx.fillRect(w * 0.08, h * 0.18, w * 0.84, h * 0.64);
        ctx.strokeStyle = 'rgba(255, 190, 60, 0.92)';
        ctx.lineWidth = 8;
        ctx.strokeRect(w * 0.10, h * 0.21, w * 0.80, h * 0.58);
        ctx.fillStyle = '#FFF6E5';
        ctx.font = 'bold 84px monospace';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('07', w * 0.5, h * 0.52, w * 0.72);
    }, { width: 512, height: 256, roughness: 0.55 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.desert_recon;
        const lx = rHex(applied.accentColor, p.light);
        if (matByName.mat_buggy_armor) matByName.mat_buggy_armor.color.set(p.armor);
        if (matByName.mat_buggy_frame) matByName.mat_buggy_frame.color.set(p.frame);
        if (matByName.mat_buggy_rim) matByName.mat_buggy_rim.color.set(p.rim);
        if (matByName.mat_buggy_caliper) matByName.mat_buggy_caliper.color.set(p.caliper);
        if (matByName.mat_buggy_gear) matByName.mat_buggy_gear.color.set(p.gear);
        if (matByName.mat_buggy_light) {
            matByName.mat_buggy_light.color.set(lx);
            setDayEmissive(matByName.mat_buggy_light, lx, 0.28);
            setNightEmissive(matByName.mat_buggy_light, lx, 1.55);
        }
    });

    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, 0, 0], {
        role: 'vehicle_chassis', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-7, 7], z: [-7, 7] }
    }));

    const chassisGeo = makeWheelWellChassis({
        length: L.length, width: L.width, groundClearance: L.groundClearance, beltlineY: L.beltlineY,
        hoodSlopeDrop: 0.08 * S, trunkSlopeDrop: 0.05 * S,
        doorCutout: { zRear: L.doorRearZ, zFront: L.doorFrontZ, botY: L.groundClearance + 0.16 * S },
        axles: [
            { z: L.frontAxleZ, wheelRadius: L.rWheel, clearance: 0.064 * S, tireWidth: L.tireW },
            { z: L.rearAxleZ, wheelRadius: L.rWheel, clearance: 0.064 * S, tireWidth: L.tireW }
        ]
    });
    chassisPivot.add(markNamedPart(makeMesh('buggy_lower_chassis', chassisGeo, matArmor)));
    chassisGeo.dispose();

    const hoodPlate = markNamedPart(makeMesh('hood_armor_plate', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.56, 0.048 * S, 0.78 * S, 0.014 * S, 2, 2.4)), matArmor));
    hoodPlate.position.set(0, L.beltlineY + 0.008 * S, L.doorFrontZ + 0.54 * S);
    chassisPivot.add(hoodPlate);
    mountSurfaceDecal('decal_hood_stencil', hoodPlate, decalHoodMat, [0.76 * S, 0.38 * S], {
        face: '+y', surfaceOffset: 0.005 * S, conformToSurface: 'auto', parent: chassisPivot
    });

    const hoodVent = makeMesh('hood_intake_louver', makeRecessedPanel(0.46 * S, 0.036 * S, 0.22 * S, 0.022 * S, 0.018 * S, 0.006 * S, { upAxis: '+y' }), matFrame);
    hoodVent.position.set(0, L.beltlineY + 0.032 * S, L.doorFrontZ + 0.26 * S);
    chassisPivot.add(hoodVent);

    const skidPlate = makeMesh('front_skid_plate', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.62, 0.06 * S, 0.38 * S, 0.014 * S, 2, 2.5)), matSteel);
    skidPlate.position.set(0, L.groundClearance + 0.06 * S, L.length * 0.5 - 0.04 * S);
    skidPlate.rotation.x = -0.42;
    const frontBumper = makeMesh('front_bumper_bar', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.94, 0.14 * S, 0.18 * S, 0.024 * S, 2, 2.4)), matFrame);
    frontBumper.position.set(0, L.groundClearance + 0.22 * S, L.length * 0.5 + 0.04 * S);
    const grille = makeMesh('front_armored_grille', makeRecessedPanel(L.width * 0.52, 0.24 * S, 0.08 * S, 0.026 * S, 0.042 * S, 0.008 * S), matFrame);
    grille.position.set(0, L.groundClearance + 0.42 * S, L.length * 0.5 - 0.005 * S);
    const winchDrum = makeMesh('front_winch_drum', makeLatheProfile([[0, 0], [0.062 * S, 0], [0.062 * S, 0.24 * S], [0, 0.24 * S]], 12), matSteel);
    winchDrum.rotation.z = Math.PI * 0.5;
    winchDrum.position.set(0.12 * S, L.groundClearance + 0.26 * S, L.length * 0.5 + 0.11 * S);
    chassisPivot.add(skidPlate, frontBumper, grille, winchDrum);

    const bullTopY = L.beltlineY - 0.06 * S;
    const bullZ = L.length * 0.5 + 0.12 * S;
    makeStrutBetween('bullbar_top', [-0.46 * S, bullTopY, bullZ], [0.46 * S, bullTopY, bullZ], 0.028 * S, matFrame, { parent: chassisPivot });
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        makeStrutBetween(`bullbar_upright_${tag}`, [sgn * 0.44 * S, L.groundClearance + 0.22 * S, bullZ - 0.04 * S], [sgn * 0.46 * S, bullTopY, bullZ], 0.028 * S, matFrame, { parent: chassisPivot });
        makeStrutBetween(`bullbar_wing_${tag}`, [sgn * 0.46 * S, bullTopY, bullZ], [sgn * 0.78 * S, L.groundClearance + 0.24 * S, L.length * 0.5 + 0.02 * S], 0.024 * S, matFrame, { parent: chassisPivot });
        const shackle = makeMesh(`tow_shackle_${tag}`, makeRoundedBox(0.055 * S, 0.09 * S, 0.08 * S, 0.014 * S, 1, 2.4), matBrass);
        shackle.position.set(sgn * 0.34 * S, L.groundClearance + 0.18 * S, L.length * 0.5 + 0.14 * S);
        chassisPivot.add(shackle);
    }

    const rearBumper = makeMesh('rear_bumper_bar', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.96, 0.16 * S, 0.18 * S, 0.024 * S, 2, 2.4)), matFrame);
    rearBumper.position.set(0, L.groundClearance + 0.18 * S, -L.length * 0.5 - 0.03 * S);
    const engineDeck = makeMesh('rear_engine_louver', makeRecessedPanel(L.width * 0.56, 0.05 * S, 0.52 * S, 0.028 * S, 0.024 * S, 0.008 * S, { upAxis: '+y' }), matFrame);
    engineDeck.position.set(0, L.beltlineY + 0.005 * S, -L.length * 0.5 + 0.44 * S);
    chassisPivot.add(rearBumper, engineDeck);

    const exhaustGeo = makeLatheProfile([[0, 0], [0.038 * S, 0], [0.044 * S, 0.02 * S], [0.044 * S, 0.18 * S], [0.032 * S, 0.18 * S], [0, 0.15 * S]], 10);
    exhaustGeo.rotateX(Math.PI * 0.5);
    for (const sgn of [-1, 1]) {
        const pipe = makeMesh(`exhaust_tip_${sgn > 0 ? 'l' : 'r'}`, exhaustGeo, matSteel);
        pipe.position.set(sgn * 0.54 * S, L.groundClearance + 0.12 * S, -L.length * 0.5 - 0.08 * S);
        chassisPivot.add(pipe);
    }
    exhaustGeo.dispose();

    const gh = buildVehicleGreenhouse('buggy_greenhouse', chassisPivot, {
        scale: S, beltlineY: L.beltlineY, roofY: L.roofY, cabinHalfW: L.width * 0.44, roofHalfW: L.width * 0.36,
        frontBotZ: L.doorFrontZ, frontTopZ: 0.22 * S, rearBotZ: L.rearDeckZ, rearTopZ: -0.74 * S,
        openableFrontDoors: true, doorFrontZ: L.doorFrontZ, doorRearZ: L.doorRearZ
    }, { body: matArmor, trim: matFrame, glass: matGlass });

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const door = buildArticulatedVehicleDoor(side, chassisPivot, {
            scale: S, greenhouse: gh, doorFrontZ: L.doorFrontZ, doorRearZ: L.doorRearZ,
            doorBotY: L.groundClearance + 0.16 * S, beltlineY: L.beltlineY, bodyHalfW: L.width * 0.5, openAmount
        }, { body: matArmor, trim: matFrame, interior: matTrim, glass: matGlass });
        buildVehicleSideMirror(side, door, { body: matArmor, trim: matFrame, glass: matGlass }, { scale: S });
        mountSurfaceDecal(`decal_door_${side}`, door.outerPanel, decalDoorMat, [0.46 * S, 0.23 * S], {
            face: sgn > 0 ? '+x' : '-x', surfaceOffset: 0.005 * S, conformToSurface: 'auto', parent: door.doorHost
        });

        const rockSlider = makeMesh(`rock_slider_${side}`, makeRoundedBox(0.11 * S, 0.075 * S, 1.06 * S, 0.018 * S, 2, 2.4), matFrame);
        rockSlider.position.set(sgn * (L.width * 0.5 + 0.025 * S), L.groundClearance + 0.06 * S, 0.12 * S);
        const sideVent = makeMesh(`side_intake_${side}`, makeRecessedPanel(0.06 * S, 0.17 * S, 0.42 * S, 0.018 * S, 0.028 * S, 0.006 * S, { upAxis: sgn > 0 ? '+x' : '-x' }), matFrame);
        sideVent.position.set(sgn * (L.width * 0.5 - 0.004 * S), L.beltlineY - 0.18 * S, -0.56 * S);
        chassisPivot.add(rockSlider, sideVent);

        makeStrutBetween(`exo_cage_rail_${side}`, [sgn * (L.width * 0.37), L.roofY + 0.02 * S, 0.18 * S], [sgn * (L.width * 0.37), L.roofY + 0.02 * S, -0.78 * S], 0.026 * S, matFrame, { parent: chassisPivot });
        makeStrutBetween(`exo_cage_rear_${side}`, [sgn * (L.width * 0.37), L.roofY + 0.02 * S, -0.78 * S], [sgn * (L.width * 0.44), L.beltlineY - 0.02 * S, -L.length * 0.5 + 0.22 * S], 0.026 * S, matFrame, { parent: chassisPivot });
    }

    const interior = buildVehicleInterior(chassisPivot, {
        scale: S, width: L.width, groundClearance: L.groundClearance, beltlineY: L.beltlineY,
        doorFrontZ: L.doorFrontZ, hudColor: lightHex
    }, { trim: matTrim, interior: matTrim, body: matArmor, hardware: matSteel });

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const hlY = L.beltlineY - 0.18 * S;
        const hlBezel = makeMesh(`headlight_bezel_${tag}`, makeRecessedPanel(0.32 * S, 0.14 * S, 0.08 * S, 0.022 * S, 0.036 * S, 0.008 * S), matFrame);
        hlBezel.position.set(sgn * 0.64 * S, hlY, L.length * 0.5 - 0.008 * S);
        const hlLens = makeMesh(`headlight_lens_${tag}`, makeRoundedBox(0.24 * S, 0.075 * S, 0.026 * S, 0.010 * S, 1, 2.8), matLight, false);
        hlLens.position.set(sgn * 0.64 * S, hlY, L.length * 0.5 + 0.018 * S);
        const tlBezel = makeMesh(`taillight_bezel_${tag}`, makeRecessedPanel(0.30 * S, 0.12 * S, 0.07 * S, 0.020 * S, 0.030 * S, 0.006 * S), matFrame);
        tlBezel.rotation.y = Math.PI;
        tlBezel.position.set(sgn * 0.66 * S, L.beltlineY - 0.18 * S, -L.length * 0.5 + 0.010 * S);
        const tlLens = makeMesh(`taillight_lens_${tag}`, makeRoundedBox(0.22 * S, 0.068 * S, 0.024 * S, 0.008 * S, 1, 2.8), matTailLight, false);
        tlLens.position.set(sgn * 0.66 * S, L.beltlineY - 0.18 * S, -L.length * 0.5 - 0.014 * S);
        chassisPivot.add(hlBezel, hlLens, tlBezel, tlLens);
    }

    const roofRackBar = makeMesh('roof_light_housing', makeRoundedBox(0.92 * S, 0.08 * S, 0.12 * S, 0.018 * S, 2, 2.4), matFrame);
    roofRackBar.position.set(0, L.roofY + 0.055 * S, 0.16 * S);
    chassisPivot.add(roofRackBar);
    for (const [idx, ox] of [-0.30, -0.10, 0.10, 0.30].entries()) {
        const lamp = makeMesh(`roof_flood_lens_${idx}`, makeRoundedBox(0.14 * S, 0.048 * S, 0.03 * S, 0.008 * S, 1, 2.6), matLight, false);
        lamp.position.set(ox * S, L.roofY + 0.055 * S, 0.215 * S);
        chassisPivot.add(lamp);
    }

    const spareMount = makeOffsetGroup(chassisPivot, 'rear_spare_mount', [-0.28, 0, 0], [0, L.beltlineY - 0.14 * S, -L.length * 0.5 - 0.18 * S]);
    const spareCarrier = makeMesh('spare_wheel_carrier', makeRoundedBox(0.18 * S, 0.18 * S, 0.24 * S, 0.02 * S, 1, 2.4), matFrame);
    spareCarrier.position.set(0, 0, 0.10 * S);
    spareMount.add(spareCarrier);
    const spareWheelHolder = makeOffsetGroup(spareMount, 'spare_wheel_holder', [0, Math.PI * 0.5, 0], [0, 0, 0]);
    buildVehicleWheel('spare_rear_wheel', spareWheelHolder, {
        scale: S, wheelR: L.rWheel * 0.78, tireW: L.tireW * 0.78, side: 'l', spokeCount: 5
    }, { tire: matTire, rim: matRim, rotor: matRotor, caliper: matCaliper });

    const jerrycan = markNamedPart(makeMesh('side_jerrycan_r', bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.36 * S, 0.28 * S, 0.026 * S, 2, 2.4)), matGear));
    jerrycan.position.set(-(L.width * 0.5 + 0.055 * S), L.beltlineY - 0.18 * S, -L.length * 0.5 + 0.44 * S);
    const jerryStrap = makeMesh('side_jerrycan_strap_r', makeRoundedBox(0.16 * S, 0.05 * S, 0.30 * S, 0.01 * S, 1, 2.4), matFrame);
    jerryStrap.position.set(-(L.width * 0.5 + 0.055 * S), L.beltlineY - 0.18 * S, -L.length * 0.5 + 0.44 * S);
    const commsBox = markNamedPart(makeMesh('side_comms_box_l', bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.26 * S, 0.32 * S, 0.02 * S, 2, 2.4)), matFrame));
    commsBox.position.set(L.width * 0.5 + 0.05 * S, L.beltlineY - 0.14 * S, -L.length * 0.5 + 0.44 * S);
    const stubAntenna = makeMesh('comms_helical_antenna_l', makeLatheProfile([[0, 0], [0.028 * S, 0], [0.022 * S, 0.14 * S], [0.014 * S, 0.42 * S], [0, 0.44 * S]], 8), matGunmetal);
    stubAntenna.position.set(L.width * 0.5 + 0.05 * S, L.beltlineY - 0.02 * S, -L.length * 0.5 + 0.44 * S);
    chassisPivot.add(jerrycan, jerryStrap, commsBox, stubAntenna);

    if (hasRoofTurret) {
        const turret = buildElevatedTurret(chassisPivot, {
            scale: S, baseY: L.roofY - 0.01 * S, turretZ: L.turretZ,
            cockpitRoofY: L.roofY, driverSeatZ: 0.02 * S,
            barrelOffsetZ: 0.14 * S, trunnionHeight: 0.24 * S, cradleHalfW: 0.16 * S, recoilStroke: 0.14 * S
        }, { frame: matFrame, trim: matTrim, armor: matArmor });

        const receiverW = Math.min(0.28 * S, turret.cradleInnerHalfW * 1.85);
        const receiver = markNamedPart(makeMesh('autocannon_receiver', bakeConvexEdgeHighlight(makeRoundedBox(receiverW, 0.22 * S, 0.54 * S, 0.024 * S, 2, 2.4)), matGunmetal));
        receiver.position.set(0, 0.02 * S, 0.02 * S);
        const armorShroud = makeMesh('turret_gun_shield', bakeConvexEdgeHighlight(makeRoundedBox(receiverW + 0.08 * S, 0.20 * S, 0.16 * S, 0.02 * S, 2, 2.4)), matArmor);
        armorShroud.position.set(0, 0.03 * S, 0.16 * S);
        const opticPod = makeMesh('turret_optic_pod', makeRoundedBox(0.11 * S, 0.095 * S, 0.18 * S, 0.016 * S, 2, 2.4), matFrame);
        opticPod.position.set(-0.04 * S, 0.16 * S, 0.06 * S);
        const opticLens = makeMesh('turret_optic_lens', makeRoundedBox(0.06 * S, 0.048 * S, 0.02 * S, 0.008 * S, 1, 2.6), matLight, false);
        opticLens.position.set(-0.04 * S, 0.16 * S, 0.152 * S);
        turret.barrelPitch.add(receiver, armorShroud, opticPod, opticLens);

        const drumGeo = makeLatheProfile([[0, 0], [L.rAmmoDrum, 0], [L.rAmmoDrum, 0.14 * S], [L.rAmmoDrum * 0.85, 0.16 * S], [0, 0.16 * S]], 14);
        const ammoDrum = makeMesh('turret_ammo_drum', drumGeo, matBrass);
        ammoDrum.rotation.z = -Math.PI * 0.5;
        ammoDrum.position.set(receiverW * 0.5 - 0.01 * S, 0.01 * S, -0.04 * S);
        turret.barrelPitch.add(ammoDrum);
        drumGeo.dispose();

        const recoilHost = makeOffsetGroup(turret.recoilPivot, 'autocannon_recoil_offset', [0, 0, 0], [0, 0, 0]);
        const barrelLen = 0.86 * S;
        const barrelGeo = makeLatheProfile([
            [0, 0], [L.rBarrel * 1.45, 0], [L.rBarrel * 1.45, 0.28 * S],
            [L.rBarrel, 0.30 * S], [L.rBarrel * 0.92, barrelLen - 0.12 * S],
            [L.rBarrel * 1.38, barrelLen - 0.10 * S], [L.rBarrel * 1.38, barrelLen], [0, barrelLen]
        ], 12);
        barrelGeo.rotateX(Math.PI * 0.5);
        const barrelMesh = markNamedPart(makeMesh('autocannon_barrel', barrelGeo, matSteel));
        barrelMesh.position.set(0, 0.02 * S, 0.12 * S);
        recoilHost.add(barrelMesh);
        barrelGeo.dispose();

        addSocket('turret_muzzle', turret.recoilPivot, [0, 0.02 * S, 0.12 * S + barrelLen + 0.02 * S], [0, 0, 0], { accepts: ['vfx_muzzle'] });
        addAutoCollider(turret.turretYaw, { name: 'col_buggy_turret', type: 'box', parentNode: turret.turretYaw, layer: 'vehicle' });
    } else {
        const radarBase = makeMesh('recon_radar_pedestal', makeLatheProfile([[0, 0], [0.22 * S, 0], [0.18 * S, 0.12 * S], [0, 0.12 * S]], 12), matFrame);
        radarBase.position.set(0, L.roofY - 0.01 * S, L.turretZ);
        chassisPivot.add(radarBase);

        const radarPivot = markNamedPart(mountPivotAtLocal('radar_pivot', chassisPivot, [0, L.roofY + 0.11 * S, L.turretZ], {
            role: 'radar_spin', order: 'XYZ', axes: ['y'], limitsDeg: { y: [-360, 360] },
            idleMotion: { spinRpm: 16, spinAxis: 'y' }
        }));
        const radarMast = makeMesh('recon_radar_mast', makeRoundedBox(0.14 * S, 0.18 * S, 0.14 * S, 0.02 * S, 2, 2.4), matArmor);
        radarMast.position.set(0, 0.09 * S, 0);
        const radarDish = makeMesh('recon_radar_dish', makeCurvedPatch(0.68 * S, 0.34 * S, 0.036 * S, 0.14 * S, 0.06 * S, { oval: 0.72 }), matArmor);
        radarDish.position.set(0, 0.24 * S, 0.08 * S);
        radarDish.rotation.x = -0.22;
        const radarCore = makeMesh('recon_radar_emitter', makeRoundedBox(0.08 * S, 0.08 * S, 0.06 * S, 0.012 * S, 1, 2.4), matLight, false);
        radarCore.position.set(0, 0.24 * S, 0.20 * S);
        makeStrutBetween('radar_feed_arm', [0, 0.18 * S, 0.08 * S], [0, 0.24 * S, 0.20 * S], 0.016 * S, matSteel, { parent: radarPivot });
        radarPivot.add(radarMast, radarDish, radarCore);
    }

    const flareGeo = new THREE.TorusGeometry(L.rWheel + 0.062 * S, 0.046 * S, 6, 14, Math.PI);
    flareGeo.rotateY(Math.PI * 0.5);
    for (const [axleTag, zPos, canSteer] of [['f', L.frontAxleZ, true], ['r', L.rearAxleZ, false]]) {
        makeStrutBetween(`axle_shaft_${axleTag}`, [-L.trackHalfW, L.rWheel, zPos], [L.trackHalfW, L.rWheel, zPos], 0.052 * S, matFrame, { parent: chassisPivot });
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const flare = makeMesh(`fender_flare_${axleTag}${side}`, flareGeo, matFrame);
            flare.position.set(sgn * (L.width * 0.5 + 0.015 * S), L.rWheel, zPos);
            chassisPivot.add(flare);

            makeStrutBetween(`susp_coil_${axleTag}${side}`, [sgn * (L.trackHalfW - 0.18 * S), L.rWheel + 0.02 * S, zPos], [sgn * (L.width * 0.34), L.beltlineY - 0.12 * S, zPos], 0.036 * S, matBrass, { parent: chassisPivot });

            const host = canSteer
                ? mountPivotAtLocal(`steer_${axleTag}${side}_pivot`, chassisPivot, [sgn * L.trackHalfW, L.rWheel, zPos], { role: 'wheel_steer', axes: ['y'], limitsDeg: { y: [-34, 34] } })
                : chassisPivot;
            const wPivot = mountPivotAtLocal(`wheel_${axleTag}${side}_pivot`, host, canSteer ? [0, 0, 0] : [sgn * L.trackHalfW, L.rWheel, zPos], { role: 'wheel_roll', axes: ['x'], limitsDeg: { x: [-360, 360] } });
            buildVehicleWheel(`wheel_${axleTag}${side}`, wPivot, { scale: S, wheelR: L.rWheel, tireW: L.tireW, side, spokeCount: 5 }, { tire: matTire, rim: matRim, rotor: matRotor, caliper: matCaliper });
        }
    }
    flareGeo.dispose();

    addSocket('driver_seat', chassisPivot, interior?.driverSeatPos || [0.36 * S, L.groundClearance + 0.36 * S, 0.02 * S], [0, 0, 0], { accepts: ['character_driver'] });
    addAutoCollider(chassisPivot, { name: 'col_buggy_chassis', type: 'box', parentNode: chassisPivot, layer: 'vehicle' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only',
        rigMetrics: { wheelRadius: Number(L.rWheel.toFixed(4)), wheelbase: Number((L.frontAxleZ - L.rearAxleZ).toFixed(4)) }
    });
}