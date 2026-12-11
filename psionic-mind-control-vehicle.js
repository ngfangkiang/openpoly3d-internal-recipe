// Asset: psionic_mind_control_vehicle | Pack: military_tactics | OpenPoly3D V1.0 Recipe
// Tactical wide-body Mind Control Vehicle with openable armored cab doors, elevated 360-deg psionic dish turret, spinning neural core, and optional capacitor pods.

export const meta = {
    id: 'psionic_mind_control_vehicle',
    name: 'Psionic Mind Control Vehicle',
    pack: 'military_tactics',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.45, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['driveable_vehicle', 'openable_doors', 'rotating_turret', 'psionic_emitter'],
    sceneTags: ['vehicle', 'military', 'scifi', 'mind_control', 'psionic', 'turret', 'stylized_hero'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'psionic_crimson', options: ['psionic_crimson', 'obsidian_syndicate', 'cobalt_aegis'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        chassisLength: { type: 'number', group: 'proportion', default: 4.16, min: 3.84, max: 4.48, step: 0.16 },
        hasCapacitorPods: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Psionic Vanguard', values: { colorway: 'psionic_crimson', accentColor: '', chassisLength: 4.16, hasCapacitorPods: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Scout Jammer', values: { colorway: 'cobalt_aegis', accentColor: '', chassisLength: 3.84, hasCapacitorPods: false, openAmount: 0.0, nightMode: false, scale: 0.9 } },
        grand_max: { label: 'Overlord Command Open', values: { colorway: 'psionic_crimson', accentColor: '', chassisLength: 4.48, hasCapacitorPods: true, openAmount: 0.8, nightMode: false, scale: 1.1 } },
        night_or_state: { label: 'Night Syndicate Active', values: { colorway: 'obsidian_syndicate', accentColor: '#00E5FF', chassisLength: 4.0, hasCapacitorPods: true, openAmount: 0.0, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Long-Frame Stripped', values: { colorway: 'cobalt_aegis', accentColor: '#FF9E2C', chassisLength: 4.32, hasCapacitorPods: false, openAmount: 0.4, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['psionic_relay_tower', 'tactical_command_apc', 'neural_disruptor_drone', 'armored_checkpoint_barrier'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeGroup, mountPivotAtLocal, makeOffsetGroup,
        makeWheelWellChassis, buildVehicleGreenhouse, buildArticulatedVehicleDoor,
        buildVehicleSideMirror, buildVehicleWheel, buildVehicleInterior, buildElevatedTurret,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['psionic_crimson', 'obsidian_syndicate', 'cobalt_aegis'], 'psionic_crimson');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const chassisLength = clamp(options.chassisLength, 3.84, 4.48, 4.16);
    const hasCapacitorPods = options.hasCapacitorPods !== undefined ? Boolean(options.hasCapacitorPods) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, chassisLength, hasCapacitorPods, openAmount, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        psionic_crimson: { body: '#8E2438', armor: '#5A1B29', trim: '#232730', hardware: '#D4A24C', rim: '#B8C4D0', caliper: '#E040FB', psy: '#E040FB', headlight: '#FFF6E5' },
        obsidian_syndicate: { body: '#2A303C', armor: '#1E232D', trim: '#171A21', hardware: '#9BA8B8', rim: '#8892A0', caliper: '#00E5FF', psy: '#00E5FF', headlight: '#E0F7FA' },
        cobalt_aegis: { body: '#2B59A2', armor: '#1D3E75', trim: '#202632', hardware: '#D4A24C', rim: '#C2CDD8', caliper: '#FF9E2C', psy: '#FF9E2C', headlight: '#FFF6E5' }
    };
    const pal = PALETTES[colorway] || PALETTES.psionic_crimson;
    const psyHex = resolveHex(accentColor, pal.psy);

    const len = chassisLength * S;
    const L = strictLayout({
        S,
        length: len,
        width: 1.98 * S,
        groundClearance: 0.24 * S,
        beltlineY: 0.90 * S,
        roofY: 1.62 * S,
        deckTopY: 1.08 * S,
        rWheel: 0.41 * S,
        tireW: 0.31 * S,
        frontAxleZ: len * 0.31,
        rearAxleZ: -len * 0.31,
        trackHalfW: 0.87 * S,
        doorFrontZ: 0.64 * S,
        doorRearZ: -0.18 * S,
        cabRearBotZ: -0.34 * S,
        cabRearTopZ: -0.22 * S,
        turretZ: -len * 0.27,
        rDish: 0.56 * S,
        rCore: 0.14 * S,
        rCoil: 0.24 * S,
        rTank: 0.11 * S,
        hasCapacitorPods
    });

    const smooth = roleProfile.smoothness || 2.4;
    const matBody = makeMat('mat_mcv_body', 'primary_surface', {
        color: pal.body, roughness: 0.26, metalness: 0.18, hdrClearcoat: 0.65,
        microKind: 'panel_lines', weathering: 'subtle'
    });
    const matArmor = makeMat('mat_mcv_armor', 'primary_surface', {
        color: pal.armor, roughness: 0.36, metalness: 0.22,
        microKind: 'panel_lines', weathering: 'subtle'
    });
    const matTrim = makeMat('mat_mcv_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.78, metalness: 0.08, microKind: 'carbon_weave'
    });
    const matTire = makeMat('mat_mcv_tire', 'secondary_trim', {
        color: '#1E2228', roughness: 0.88, metalness: 0.02, microKind: 'rubber', aoAxis: 'radial_x'
    });
    const matRim = makeMat('mat_mcv_rim', 'metal_hardware', {
        color: pal.rim, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, aoAxis: 'radial_x'
    });
    const matRotor = makeMat('mat_mcv_rotor', 'metal_hardware', {
        color: '#6E7682', roughness: 0.34, metalness: 0.54, hdrMetalness: 0.85, aoAxis: 'radial_x'
    });
    const matCaliper = makeMat('mat_mcv_caliper', 'primary_surface', {
        color: pal.caliper, roughness: 0.26, metalness: 0.20, aoAxis: 'radial_x'
    });
    const matHardware = makeMat('mat_mcv_hardware', 'metal_hardware', {
        color: pal.hardware, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matChrome = makeMat('mat_mcv_chrome', 'metal_hardware', {
        color: '#D6DFE8', roughness: 0.18, metalness: 0.58, hdrMetalness: 0.94
    });
    const matGlass = makeMat('mat_mcv_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.15, transparent: true, opacity: 0.54,
        side: THREE.FrontSide, depthWrite: false
    });
    const matPsyCore = makeMat('mat_mcv_psy_core', 'emissive_core', {
        color: psyHex, roughness: 0.10, metalness: 0.08,
        emissive: psyHex, emissiveIntensity: nightMode ? 1.65 : 0.45,
        dayEmissive: psyHex, dayEmissiveIntensity: 0.45,
        nightEmissive: psyHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });
    const matHeadlight = makeMat('mat_mcv_headlight', 'emissive_core', {
        color: pal.headlight, roughness: 0.12, metalness: 0.05,
        emissive: pal.headlight, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: pal.headlight, dayEmissiveIntensity: 0.28,
        nightEmissive: pal.headlight, nightEmissiveIntensity: 1.55, nightUseAccent: false
    });
    const matTailLight = makeMat('mat_mcv_taillight', 'emissive_core', {
        color: '#FF2A3C', roughness: 0.14, metalness: 0.05,
        emissive: '#FF2A3C', emissiveIntensity: nightMode ? 1.45 : 0.25,
        dayEmissive: '#FF2A3C', dayEmissiveIntensity: 0.25,
        nightEmissive: '#FF2A3C', nightEmissiveIntensity: 1.45, nightUseAccent: false
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.psionic_crimson;
        const px = rHex(applied.accentColor, p.psy);
        if (matByName.mat_mcv_body) matByName.mat_mcv_body.color.set(p.body);
        if (matByName.mat_mcv_armor) matByName.mat_mcv_armor.color.set(p.armor);
        if (matByName.mat_mcv_hardware) matByName.mat_mcv_hardware.color.set(p.hardware);
        if (matByName.mat_mcv_rim) matByName.mat_mcv_rim.color.set(p.rim);
        if (matByName.mat_mcv_caliper) matByName.mat_mcv_caliper.color.set(p.caliper);
        if (matByName.mat_mcv_psy_core) {
            matByName.mat_mcv_psy_core.color.set(px);
            setDayEmissive(matByName.mat_mcv_psy_core, px, 0.45);
            setNightEmissive(matByName.mat_mcv_psy_core, px, 1.65);
        }
    });

    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, 0, 0], {
        role: 'vehicle_chassis', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-5, 5], z: [-5, 5] }
    }));

    // Primary lower chassis with carved wheel arches & door cutout
    const chassisGeo = makeWheelWellChassis({
        length: L.length,
        width: L.width,
        groundClearance: L.groundClearance,
        beltlineY: L.beltlineY,
        hoodSlopeDrop: 0.09 * S,
        trunkSlopeDrop: 0.02 * S,
        doorCutout: { zRear: L.doorRearZ, zFront: L.doorFrontZ, botY: L.groundClearance + 0.16 * S },
        axles: [
            { z: L.frontAxleZ, wheelRadius: L.rWheel, clearance: 0.055 * S, tireWidth: L.tireW },
            { z: L.rearAxleZ, wheelRadius: L.rWheel, clearance: 0.055 * S, tireWidth: L.tireW }
        ]
    });
    const lowerChassis = markNamedPart(makeMesh('mcv_lower_chassis', chassisGeo, matBody));
    chassisPivot.add(lowerChassis);
    chassisGeo.dispose();

    // Front armored splitter, bullbar, recessed grille & hood power bulge
    const splitter = makeMesh('front_splitter', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.98, 0.08 * S, 0.26 * S, 0.016 * S, 2, smooth)), matTrim);
    splitter.position.set(0, L.groundClearance + 0.03 * S, L.length * 0.5 - 0.03 * S);
    const grille = makeMesh('front_grille', makeRecessedPanel(L.width * 0.54, 0.25 * S, 0.09 * S, 0.026 * S, 0.048 * S, 0.008 * S), matTrim);
    grille.position.set(0, L.groundClearance + 0.29 * S, L.length * 0.5 - 0.01 * S);
    const bullbarTop = makeMesh('front_bullbar_top', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.62, 0.055 * S, 0.065 * S, 0.012 * S, 2, smooth)), matArmor);
    bullbarTop.position.set(0, L.groundClearance + 0.44 * S, L.length * 0.5 + 0.085 * S);
    const hoodScoop = makeMesh('hood_sensor_cowl', bakeConvexEdgeHighlight(makeRoundedBox(0.76 * S, 0.085 * S, 0.72 * S, 0.022 * S, 2, smooth, 0.86)), matArmor);
    hoodScoop.position.set(0, L.beltlineY - 0.01 * S, L.doorFrontZ + 0.60 * S);
    chassisPivot.add(splitter, grille, bullbarTop, hoodScoop);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const upright = makeMesh(`bullbar_upright_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.06 * S, 0.39 * S, 0.09 * S, 0.012 * S, 2, smooth)), matArmor);
        upright.position.set(sgn * 0.46 * S, L.groundClearance + 0.25 * S, L.length * 0.5 + 0.06 * S);
        chassisPivot.add(upright);
    }

    // Rear armored equipment deck, diffuser, hatch & exhausts
    const deckLen = (L.cabRearBotZ - (-L.length * 0.49));
    const deckZ = (-L.length * 0.49 + L.cabRearBotZ) * 0.5;
    const rearDeck = makeMesh('rear_equipment_deck', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.86, 0.22 * S, deckLen, 0.024 * S, 2, smooth, 0.94)), matArmor);
    rearDeck.position.set(0, L.deckTopY - 0.11 * S, deckZ);
    const rearDiffuser = makeMesh('rear_diffuser', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.96, 0.17 * S, 0.20 * S, 0.018 * S, 2, smooth)), matTrim);
    rearDiffuser.position.set(0, L.groundClearance + 0.08 * S, -L.length * 0.5 + 0.01 * S);
    const rearHatch = makeMesh('rear_access_hatch', makeRecessedPanel(0.78 * S, 0.34 * S, 0.08 * S, 0.028 * S, 0.036 * S, 0.008 * S, { upAxis: '-z' }), matArmor);
    rearHatch.position.set(0, L.groundClearance + 0.42 * S, -L.length * 0.5 + 0.015 * S);
    chassisPivot.add(rearDeck, rearDiffuser, rearHatch);

    const exhaustGeo = makeLatheProfile([[0, 0], [0.046 * S, 0], [0.048 * S, 0.16 * S], [0.036 * S, 0.16 * S], [0, 0.13 * S]], 10);
    exhaustGeo.rotateX(-Math.PI * 0.5);
    for (const sgn of [-1, 1]) {
        const pipe = makeMesh(`exhaust_tip_${sgn > 0 ? 'l' : 'r'}`, exhaustGeo, matChrome);
        pipe.position.set(sgn * 0.58 * S, L.groundClearance + 0.09 * S, -L.length * 0.5 - 0.01 * S);
        chassisPivot.add(pipe);
    }
    exhaustGeo.dispose();

    // Lateral armored side cooling intakes using upAxis '+x' / '-x'
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const intake = makeMesh(`side_cooling_intake_${tag}`, makeRecessedPanel(0.08 * S, 0.22 * S, 0.58 * S, 0.022 * S, 0.038 * S, 0.008 * S, { upAxis: sgn > 0 ? '+x' : '-x' }), matTrim);
        intake.position.set(sgn * (L.width * 0.43 + 0.02 * S), L.deckTopY - 0.10 * S, deckZ + 0.22 * S);
        chassisPivot.add(intake);
    }

    // Forward armored tactical cab greenhouse, openable doors, mirrors & LHD interior
    const gh = buildVehicleGreenhouse('mcv_cab_greenhouse', chassisPivot, {
        scale: S,
        beltlineY: L.beltlineY,
        roofY: L.roofY,
        cabinHalfW: L.width * 0.44,
        roofHalfW: L.width * 0.37,
        frontBotZ: L.doorFrontZ,
        frontTopZ: 0.28 * S,
        rearBotZ: L.cabRearBotZ,
        rearTopZ: L.cabRearTopZ,
        openableFrontDoors: true,
        doorFrontZ: L.doorFrontZ,
        doorRearZ: L.doorRearZ
    }, { body: matBody, trim: matTrim, glass: matGlass });

    for (const side of ['l', 'r']) {
        const door = buildArticulatedVehicleDoor(side, chassisPivot, {
            scale: S,
            greenhouse: gh,
            doorFrontZ: L.doorFrontZ,
            doorRearZ: L.doorRearZ,
            doorBotY: L.groundClearance + 0.16 * S,
            beltlineY: L.beltlineY,
            bodyHalfW: L.width * 0.5,
            openAmount
        }, { body: matBody, trim: matTrim, interior: matTrim, glass: matGlass, accent: matHardware });
        buildVehicleSideMirror(side, door, { body: matArmor, trim: matTrim, glass: matGlass }, { scale: S });
    }

    const interior = buildVehicleInterior(chassisPivot, {
        scale: S,
        width: L.width,
        groundClearance: L.groundClearance,
        beltlineY: L.beltlineY,
        doorFrontZ: L.doorFrontZ,
        seatZ: 0.06 * S,
        hudColor: psyHex
    }, { trim: matTrim, interior: matTrim, hardware: matHardware });

    // Cab roof tactical sensor visor bar & center shark-fin comms pod
    const roofVisor = makeMesh('cab_roof_sensor_bar', bakeConvexEdgeHighlight(makeRoundedBox(1.16 * S, 0.085 * S, 0.18 * S, 0.018 * S, 2, smooth)), matArmor);
    roofVisor.position.set(0, L.roofY + 0.042 * S, 0.14 * S);
    const roofVisorStrip = makeMesh('cab_roof_status_strip', makeRoundedBox(0.74 * S, 0.036 * S, 0.032 * S, 0.008 * S, 1, 2.5), matPsyCore, false);
    roofVisorStrip.position.set(0, L.roofY + 0.044 * S, 0.225 * S);
    chassisPivot.add(roofVisor, roofVisorStrip);

    // Headlights & Taillights
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const hlY = L.beltlineY - 0.19 * S;
        const hlBezel = makeMesh(`headlight_bezel_${tag}`, makeRecessedPanel(0.32 * S, 0.14 * S, 0.08 * S, 0.022 * S, 0.036 * S, 0.008 * S), matTrim);
        hlBezel.position.set(sgn * 0.66 * S, hlY, L.length * 0.5 - 0.012 * S);
        const hlLens = makeMesh(`headlight_lens_${tag}`, makeRoundedBox(0.25 * S, 0.08 * S, 0.026 * S, 0.010 * S, 1, 2.6), matHeadlight, false);
        hlLens.position.set(sgn * 0.66 * S, hlY, L.length * 0.5 + 0.016 * S);

        const tlBezel = makeMesh(`taillight_bezel_${tag}`, makeRecessedPanel(0.34 * S, 0.13 * S, 0.07 * S, 0.020 * S, 0.032 * S, 0.006 * S, { upAxis: '-z' }), matTrim);
        tlBezel.position.set(sgn * 0.66 * S, L.beltlineY - 0.16 * S, -L.length * 0.5 + 0.012 * S);
        const tlLens = makeMesh(`taillight_lens_${tag}`, makeRoundedBox(0.27 * S, 0.072 * S, 0.024 * S, 0.008 * S, 1, 2.6), matTailLight, false);
        tlLens.position.set(sgn * 0.66 * S, L.beltlineY - 0.16 * S, -L.length * 0.5 - 0.016 * S);
        chassisPivot.add(hlBezel, hlLens, tlBezel, tlLens);
    }

    // Elevated 360-degree Psionic Mind-Control Emitter Turret
    const turret = buildElevatedTurret(chassisPivot, {
        scale: S,
        baseY: L.deckTopY,
        turretZ: L.turretZ,
        driverSeatTopY: L.roofY - 0.14 * S,
        cockpitRoofY: L.roofY,
        driverSeatZ: 0.06 * S,
        barrelOffsetZ: 0.14 * S,
        trunnionHeight: 0.28 * S,
        cradleHalfW: 0.24 * S,
        recoilStroke: 0.14 * S
    }, { frame: matTrim, trim: matHardware, armor: matArmor });

    // Turret yaw housing details (armored power backpack behind trunnion)
    const turretRearBox = makeMesh('turret_generator_pack', bakeConvexEdgeHighlight(makeRoundedBox(0.42 * S, 0.24 * S, 0.30 * S, 0.022 * S, 2, smooth)), matArmor);
    turretRearBox.position.set(0, 0.12 * S, -0.26 * S);
    const turretGlowVent = makeMesh('turret_generator_core', makeRoundedBox(0.24 * S, 0.07 * S, 0.04 * S, 0.01 * S, 1, 2.4), matPsyCore, false);
    turretGlowVent.position.set(0, 0.14 * S, -0.405 * S);
    turret.turretYaw.add(turretRearBox, turretGlowVent);

    // Cannon receiver inside cradle (width strictly <= cradleInnerHalfW * 1.9)
    const receiverW = Math.min(0.40 * S, turret.cradleInnerHalfW * 1.82);
    const receiver = markNamedPart(makeMesh('psionic_emitter_receiver', bakeConvexEdgeHighlight(makeRoundedBox(receiverW, 0.28 * S, 0.54 * S, 0.024 * S, 2, smooth)), matBody));
    receiver.position.set(0, 0.02 * S, -0.02 * S);
    const topSensorRail = makeMesh('emitter_top_sensor_rail', bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.06 * S, 0.36 * S, 0.012 * S, 2, smooth)), matHardware);
    topSensorRail.position.set(0, 0.18 * S, -0.02 * S);
    turret.barrelPitch.add(receiver, topSensorRail);

    // Side-mounted closed lathe phase-inductor drums on receiver
    const drumGeo = makeLatheProfile([[0, 0], [0.095 * S, 0], [0.105 * S, 0.02 * S], [0.105 * S, 0.12 * S], [0.09 * S, 0.14 * S], [0, 0.14 * S]], 12);
    for (const sgn of [-1, 1]) {
        const drum = makeMesh(`phase_drum_${sgn > 0 ? 'l' : 'r'}`, drumGeo, matHardware);
        drum.rotation.z = sgn > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
        drum.position.set(sgn * (receiverW * 0.5 - 0.01 * S), 0.02 * S, -0.08 * S);
        turret.barrelPitch.add(drum);
    }
    drumGeo.dispose();

    // Recoil-mounted Psionic Parabolic Dish + Concentric Wave Rings + Focusing Prongs
    const recoilOffset = makeOffsetGroup(turret.recoilPivot, 'emitter_recoil_offset', { pos: [0, 0, 0] });

    const emitterNeck = makeMesh('emitter_focus_neck', makeLatheProfile([
        [0, 0], [0.13 * S, 0], [0.15 * S, 0.08 * S], [0.11 * S, 0.24 * S], [0, 0.24 * S]
    ], 14), matTrim);
    emitterNeck.rotation.x = Math.PI * 0.5;
    emitterNeck.position.set(0, 0.02 * S, 0.08 * S);
    recoilOffset.add(emitterNeck);

    // Watertight double-walled parabolic psionic dish
    const dishGeo = makeLatheProfile([
        [0, 0],
        [0.18 * S, 0.01 * S],
        [0.36 * S, 0.07 * S],
        [0.52 * S, 0.18 * S],
        [L.rDish, 0.28 * S],
        [L.rDish - 0.03 * S, 0.31 * S],
        [0.44 * S, 0.20 * S],
        [0.24 * S, 0.10 * S],
        [0, 0.06 * S]
    ], 18);
    dishGeo.rotateX(Math.PI * 0.5);
    const psionicDish = markNamedPart(makeMesh('psionic_parabolic_dish', dishGeo, matBody));
    psionicDish.position.set(0, 0.02 * S, 0.24 * S);
    recoilOffset.add(psionicDish);
    dishGeo.dispose();

    const dishRimRing = makeMesh('psionic_dish_rim_ring', new THREE.TorusGeometry(L.rDish - 0.018 * S, 0.024 * S, 8, 22), matHardware);
    dishRimRing.position.set(0, 0.02 * S, 0.53 * S);
    recoilOffset.add(dishRimRing);

    // 3 sculpted focusing prongs converging toward the central neural emitter tip
    for (let i = 0; i < 3; i++) {
        const ang = (i * Math.PI * 2) / 3 + Math.PI * 0.5;
        const bx = Math.cos(ang) * (L.rDish * 0.84);
        const by = 0.02 * S + Math.sin(ang) * (L.rDish * 0.84);
        const tx = Math.cos(ang) * (L.rCore * 0.95);
        const ty = 0.02 * S + Math.sin(ang) * (L.rCore * 0.95);
        makeStrutBetween(`focus_prong_${i + 1}`, [bx, by, 0.48 * S], [tx, ty, 0.78 * S], [0.024 * S, 0.014 * S], matHardware, { embed: 0.025 * S, parent: recoilOffset });
    }

    // Twin harmonic wave-guide rings mounted forward of dish
    for (let i = 0; i < 2; i++) {
        const rRing = (i === 0 ? L.rCoil : L.rCoil * 0.68);
        const zRing = (i === 0 ? 0.56 * S : 0.70 * S);
        const coil = makeMesh(`harmonic_coil_${i + 1}`, new THREE.TorusGeometry(rRing, 0.018 * S, 8, 18), matChrome);
        coil.position.set(0, 0.02 * S, zRing);
        recoilOffset.add(coil);
    }

    // Standard spinning energy core node (`core_pivot`)
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', recoilOffset, [0, 0.02 * S, 0.66 * S], {
        role: 'energy_core', order: 'XYZ', axes: ['z'],
        idleMotion: { spinRpm: 28, spinAxis: 'z' }
    }));
    const coreCrystalGeo = makeLatheProfile([
        [0, -0.16 * S], [L.rCore * 0.85, -0.05 * S], [L.rCore, 0.04 * S], [L.rCore * 0.55, 0.14 * S], [0, 0.20 * S]
    ], 10);
    coreCrystalGeo.rotateX(Math.PI * 0.5);
    const coreCrystal = markNamedPart(makeMesh('psionic_neural_core', coreCrystalGeo, matPsyCore, false));
    corePivot.add(coreCrystal);
    coreCrystalGeo.dispose();

    const coreCageRing = makeMesh('psionic_core_gyro_ring', new THREE.TorusGeometry(L.rCore * 1.25, 0.014 * S, 6, 14), matHardware);
    coreCageRing.rotation.x = Math.PI * 0.35;
    corePivot.add(coreCageRing);

    // Hero Asymmetry: Left rear comms whip & radar pod (+X) vs Right cryo-coolant cylinder & conduit (-X)
    const commsBase = makeMesh('asym_comms_pod_l', bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.22 * S, 0.24 * S, 0.02 * S, 2, smooth)), matTrim);
    commsBase.position.set(L.width * 0.36, L.deckTopY + 0.09 * S, -L.length * 0.44);
    const commsWhip = makeMesh('asym_comms_whip_l', makeTaperedTube([[0, 0, 0], [0.02 * S, 0.26 * S, -0.03 * S], [0.04 * S, 0.48 * S, -0.08 * S]], [0.016 * S, 0.010 * S, 0.006 * S], 6, 8), matChrome);
    commsWhip.position.set(L.width * 0.36, L.deckTopY + 0.18 * S, -L.length * 0.45);
    const commsTip = makeMesh('asym_comms_beacon_l', new THREE.OctahedronGeometry(0.026 * S, 1), matPsyCore, false);
    commsTip.position.set(L.width * 0.36 + 0.04 * S, L.deckTopY + 0.66 * S, -L.length * 0.45 - 0.08 * S);
    chassisPivot.add(commsBase, commsWhip, commsTip);

    const tankGeo = makeLatheProfile([[0, 0], [L.rTank, 0.02 * S], [L.rTank, 0.48 * S], [0, 0.50 * S]], 12);
    tankGeo.rotateX(Math.PI * 0.5);
    const cryoTank = makeMesh('asym_cryo_tank_r', tankGeo, matHardware);
    cryoTank.position.set(-L.width * 0.35, L.deckTopY + 0.11 * S, -L.length * 0.46);
    const cryoCable = makeMesh('asym_power_conduit_r', makeTaperedTube([
        [-L.width * 0.35, L.deckTopY + 0.11 * S, -L.length * 0.46 + 0.46 * S],
        [-L.width * 0.28, L.deckTopY + 0.16 * S, L.turretZ + 0.12 * S],
        [-0.14 * S, L.deckTopY + 0.06 * S, L.turretZ]
    ], 0.022 * S, 8, 8), matTrim);
    chassisPivot.add(cryoTank, cryoCable);
    tankGeo.dispose();

    // Optional Structure Knob: Side-mounted Psionic Capacitor Pods & Dorsal Wave-Guide Fins
    if (L.hasCapacitorPods) {
        const podGeo = makeLatheProfile([[0, 0], [0.11 * S, 0.02 * S], [0.12 * S, 0.58 * S], [0, 0.62 * S]], 12);
        podGeo.rotateX(Math.PI * 0.5);
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const podGroup = makeGroup(`capacitor_pod_group_${tag}`);
            const podHousing = makeMesh(`capacitor_housing_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.24 * S, 0.72 * S, 0.026 * S, 2, smooth)), matArmor);
            podHousing.position.set(sgn * (L.width * 0.46), L.deckTopY + 0.04 * S, deckZ + 0.14 * S);
            const podCell = makeMesh(`capacitor_cell_${tag}`, podGeo, matHardware);
            podCell.position.set(sgn * (L.width * 0.48), L.deckTopY + 0.08 * S, deckZ - 0.16 * S);
            const podGlow = makeMesh(`capacitor_glow_${tag}`, makeRoundedBox(0.04 * S, 0.06 * S, 0.44 * S, 0.01 * S, 1, 2.4), matPsyCore, false);
            podGlow.position.set(sgn * (L.width * 0.58), L.deckTopY + 0.04 * S, deckZ + 0.14 * S);
            podGroup.add(podHousing, podCell, podGlow);
            chassisPivot.add(podGroup);
        }
        podGeo.dispose();
    }

    // 512px Psionic Livery & Emblem Decals
    const decalEmblemMat = makeCanvasDecal('decal_psionic_emblem', (ctx, w, h) => {
        ctx.fillStyle = '#1B1F27';
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.48, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = pal.hardware;
        ctx.lineWidth = 18;
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.43, 0, Math.PI * 2);
        ctx.stroke();
        ctx.strokeStyle = psyHex;
        ctx.lineWidth = 14;
        for (const r of [0.31, 0.21, 0.11]) {
            ctx.beginPath();
            ctx.arc(w * 0.5, h * 0.46, w * r, Math.PI * 0.18, Math.PI * 0.82);
            ctx.stroke();
            ctx.beginPath();
            ctx.arc(w * 0.5, h * 0.46, w * r, Math.PI * 1.18, Math.PI * 1.82);
            ctx.stroke();
        }
        ctx.fillStyle = '#FFF6E5';
        ctx.font = 'bold 54px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('PSY-01', w * 0.5, h * 0.82, w * 0.72);
    }, { width: 512, height: 512, clipCircle: true, roughness: 0.35 });

    mountSurfaceDecal('hood_psionic_emblem', hoodScoop, decalEmblemMat, [0.42 * S, 0.42 * S], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto'
    });
    mountSurfaceDecal('rear_hatch_emblem', rearHatch, decalEmblemMat, [0.24 * S, 0.24 * S], {
        face: '-z', shape: 'circle', surfaceOffset: 0.0045, insideRecess: true, recessDepth: 0.036 * S
    });

    const decalRoofMat = makeCanvasDecal('decal_roof_unit_id', (ctx, w, h) => {
        ctx.fillStyle = 'rgba(20, 24, 32, 0.85)';
        ctx.fillRect(16, 16, w - 32, h - 32);
        ctx.strokeStyle = pal.hardware;
        ctx.lineWidth = 10;
        ctx.strokeRect(20, 20, w - 40, h - 40);
        ctx.fillStyle = '#FFF6E5';
        ctx.font = 'bold 116px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('MCV-09', w * 0.5, h * 0.68, w * 0.82);
    }, { width: 512, height: 256, roughness: 0.42 });

    mountSurfaceDecal('cab_roof_unit_stencil', gh.roofMesh, decalRoofMat, [0.76 * S, 0.28 * S], {
        face: '+y', shape: 'rect', offsetUV: [0, 0.06 * S], surfaceOffset: 0.005
    });

    // Wheels, Fender Flares & Axle Shafts
    const flareGeo = new THREE.TorusGeometry(L.rWheel + 0.056 * S, 0.042 * S, 6, 14, Math.PI);
    flareGeo.rotateY(Math.PI * 0.5);
    for (const [axleTag, zPos, canSteer] of [['f', L.frontAxleZ, true], ['r', L.rearAxleZ, false]]) {
        makeStrutBetween(`axle_shaft_${axleTag}`, [-L.trackHalfW, L.rWheel, zPos], [L.trackHalfW, L.rWheel, zPos], 0.048 * S, matTrim, { parent: chassisPivot });
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const flare = makeMesh(`fender_flare_${axleTag}${side}`, flareGeo, matTrim);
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
                scale: S, wheelR: L.rWheel, tireW: L.tireW, side, spokeCount: 6
            }, { tire: matTire, rim: matRim, rotor: matRotor, caliper: matCaliper });
        }
    }
    flareGeo.dispose();

    // Standard Sockets & Analytical Colliders
    addSocket('driver_seat', chassisPivot, interior?.driverSeatPos || [0.36 * S, L.groundClearance + 0.36 * S, 0.06 * S], [0, 0, 0], {
        accepts: ['character_driver']
    });
    addSocket('turret_muzzle', recoilOffset, [0, 0.02 * S, 0.88 * S], [0, 0, 0], {
        accepts: ['vfx_muzzle']
    });
    addSocket('pintle_mount', turret.barrelPitch, [0, 0.22 * S, -0.02 * S], [0, 0, 0], {
        accepts: ['vfx_status', 'prop_small']
    });

    addAutoCollider(chassisPivot, { name: 'col_mcv_chassis', type: 'box', parentNode: chassisPivot, layer: 'vehicle' });
    addAutoCollider(turret.turretYaw, { name: 'col_mcv_turret', type: 'box', parentNode: turret.turretYaw, layer: 'vehicle' });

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