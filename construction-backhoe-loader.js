// Asset: construction_backhoe_loader | Pack: construction | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16A_wheeled_aircraft | Rig: wheeled_vehicle | Dual-End Hydraulic Rig
// Features: Asymmetric tractor wheels, openable ROPS cab doors, telescoping loader & backhoe pistons

export const meta = {
    id: 'construction_backhoe_loader',
    name: 'Backhoe Loader',
    pack: 'construction',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.4, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['driveable_vehicle', 'openable_doors', 'articulated_boom'],
    sceneTags: ['vehicle', 'construction', 'backhoe', 'loader', 'heavy_machinery', 'stylized_hero'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'cat_amber', options: ['cat_amber', 'jcb_sunburst', 'municipal_cobalt'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        boomReach: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 },
        hasOutriggersAndBeacon: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Site Amber Standard', values: { colorway: 'cat_amber', accentColor: '', boomReach: 1.0, hasOutriggersAndBeacon: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Utility', values: { colorway: 'municipal_cobalt', accentColor: '', boomReach: 0.85, hasOutriggersAndBeacon: false, openAmount: 0.0, nightMode: false, scale: 0.9 } },
        grand_max: { label: 'Heavy Dig Deployed', values: { colorway: 'cat_amber', accentColor: '', boomReach: 1.2, hasOutriggersAndBeacon: true, openAmount: 0.7, nightMode: false, scale: 1.1 } },
        night_or_state: { label: 'Night Shift Floods', values: { colorway: 'jcb_sunburst', accentColor: '#FF9E2C', boomReach: 1.05, hasOutriggersAndBeacon: true, openAmount: 0.2, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Sunburst Open Cab', values: { colorway: 'jcb_sunburst', accentColor: '#00E5FF', boomReach: 1.1, hasOutriggersAndBeacon: false, openAmount: 0.5, nightMode: false, scale: 0.95 } }
    },
    relatedAssets: ['construction_dump_truck', 'construction_site_tower_crane', 'construction_mini_excavator', 'construction_safety_barrier'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeWheelWellChassis, buildVehicleGreenhouse, buildArticulatedVehicleDoor,
        buildVehicleSideMirror, buildVehicleWheel, buildVehicleInterior,
        buildTelescopingPiston, makeRoundedBox, makeBeveledExtrude,
        makeRecessedPanel, makeLatheProfile, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        inferHeroMechVehicleRoleProfile, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['cat_amber', 'jcb_sunburst', 'municipal_cobalt'], 'cat_amber');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const boomReach = clamp(options.boomReach, 0.85, 1.2, 1.0);
    const hasOutriggersAndBeacon = options.hasOutriggersAndBeacon !== undefined ? Boolean(options.hasOutriggersAndBeacon) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, boomReach, hasOutriggersAndBeacon, openAmount, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        cat_amber: { body: '#E5A117', trim: '#252930', boom: '#2B3038', rim: '#D69A1A', hub: '#20242A', light: '#FFF4D2', beacon: '#FF8C1A', stripe: '#1B1E24' },
        jcb_sunburst: { body: '#F2B705', trim: '#1F2329', boom: '#22262D', rim: '#2A2F38', hub: '#E5A117', light: '#FFF6DC', beacon: '#FF9E2C', stripe: '#14171C' },
        municipal_cobalt: { body: '#2E6CB8', trim: '#232830', boom: '#303640', rim: '#CBD5E1', hub: '#D97706', light: '#E0F7FF', beacon: '#FF9E2C', stripe: '#F59E0B' }
    };
    const pal = PALETTES[colorway] || PALETTES.cat_amber;
    const lightHex = resolveHex(accentColor, pal.light);
    const beaconHex = resolveHex(accentColor, pal.beacon);

    const L = strictLayout({
        S,
        boomReach,
        hasOutriggersAndBeacon,
        length: 3.24 * S,
        width: 1.66 * S,
        groundClearance: 0.34 * S,
        beltlineY: 1.26 * S,
        roofY: 2.42 * S,
        rFrontWheel: 0.44 * S,
        frontTireW: 0.30 * S,
        rRearWheel: 0.64 * S,
        rearTireW: 0.42 * S,
        frontAxleZ: 1.18 * S,
        rearAxleZ: -0.92 * S,
        frontTrackHalfW: 0.86 * S,
        rearTrackHalfW: 0.92 * S,
        doorFrontZ: 0.56 * S,
        doorRearZ: -0.24 * S,
        doorBotY: 0.92 * S,
        cabinHalfW: 0.76 * S,
        roofHalfW: 0.68 * S,
        loaderPivotY: 1.38 * S,
        loaderPivotZ: 0.52 * S,
        loaderReachZ: 1.48 * S * boomReach,
        loaderDropY: -0.96 * S,
        slewY: 0.78 * S,
        slewZ: -1.74 * S,
        boomApexZ: -0.78 * S * boomReach,
        boomApexY: 1.58 * S * boomReach,
        boomTipZ: -1.48 * S * boomReach,
        boomTipY: 1.42 * S * boomReach,
        dipperTipZ: -0.32 * S * boomReach,
        dipperTipY: -1.26 * S * boomReach
    });

    const matBody = makeMat('mat_bh_body', 'primary_surface', {
        color: pal.body, roughness: roleProfile.roughnessLadder.armorOrPaint || 0.28, metalness: 0.14, hdrClearcoat: 0.65
    });
    const matTrim = makeMat('mat_bh_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.78, metalness: 0.10, microKind: 'panel_lines'
    });
    const matBoom = makeMat('mat_bh_boom', 'secondary_trim', {
        color: pal.boom, roughness: 0.52, metalness: 0.28, microKind: 'panel_lines'
    });
    const matTire = makeMat('mat_bh_tire', 'secondary_trim', {
        color: '#1E2228', roughness: 0.88, metalness: 0.02, microKind: 'rubber', aoAxis: 'radial_x'
    });
    const matRim = makeMat('mat_bh_rim', 'metal_hardware', {
        color: pal.rim, roughness: 0.30, metalness: 0.54, hdrMetalness: 0.88, aoAxis: 'radial_x'
    });
    const matRotor = makeMat('mat_bh_rotor', 'metal_hardware', {
        color: '#5E6672', roughness: 0.36, metalness: 0.54, hdrMetalness: 0.84, aoAxis: 'radial_x'
    });
    const matHub = makeMat('mat_bh_hub', 'primary_surface', {
        color: pal.hub, roughness: 0.32, metalness: 0.24, aoAxis: 'radial_x'
    });
    const matChrome = makeMat('mat_bh_chrome', 'metal_hardware', {
        color: '#DCE4EC', roughness: 0.16, metalness: 0.58, hdrMetalness: 0.94
    });
    const matSteel = makeMat('mat_bh_steel', 'metal_hardware', {
        color: '#6C7582', roughness: 0.34, metalness: 0.56, hdrMetalness: 0.88
    });
    const matGlass = makeMat('mat_bh_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.08, metalness: 0.14, transparent: true, opacity: 0.52, side: THREE.FrontSide, depthWrite: false
    });
    const matLight = makeMat('mat_bh_light', 'emissive_core', {
        color: lightHex, roughness: 0.12, metalness: 0.05,
        emissive: lightHex, emissiveIntensity: nightMode ? 1.55 : 0.25,
        dayEmissive: lightHex, dayEmissiveIntensity: 0.25, nightEmissive: lightHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matBeacon = makeMat('mat_bh_beacon', 'emissive_core', {
        color: beaconHex, roughness: 0.14, metalness: 0.06,
        emissive: beaconHex, emissiveIntensity: nightMode ? 1.65 : 0.35,
        dayEmissive: beaconHex, dayEmissiveIntensity: 0.35, nightEmissive: beaconHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });
    const matTailLight = makeMat('mat_bh_taillight', 'emissive_core', {
        color: '#FF2A3C', roughness: 0.14, metalness: 0.05,
        emissive: '#FF2A3C', emissiveIntensity: nightMode ? 1.45 : 0.22,
        dayEmissive: '#FF2A3C', dayEmissiveIntensity: 0.22, nightEmissive: '#FF2A3C', nightEmissiveIntensity: 1.45, nightUseAccent: false
    });

    const liveryMat = makeCanvasDecal('mat_bh_livery', (ctx, w, h) => {
        ctx.fillStyle = pal.body;
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = pal.stripe;
        ctx.fillRect(0, h * 0.68, w, h * 0.22);
        ctx.fillStyle = '#F5B800';
        for (let i = -2; i < 10; i++) {
            ctx.beginPath();
            ctx.moveTo(i * 68, h * 0.68);
            ctx.lineTo(i * 68 + 30, h * 0.68);
            ctx.lineTo(i * 68 + 10, h * 0.90);
            ctx.lineTo(i * 68 - 20, h * 0.90);
            ctx.closePath();
            ctx.fill();
        }
        ctx.fillStyle = '#181C22';
        ctx.font = '900 72px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('BH-420', w * 0.5, h * 0.36, w * 0.88);
    }, { width: 512, height: 192, roughness: 0.36, metalness: 0.08, transparent: false });

    const chevronMat = makeCanvasDecal('mat_bh_chevron', (ctx, w, h) => {
        ctx.fillStyle = '#F2B705';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#181B20';
        for (let i = -2; i < 12; i++) {
            ctx.beginPath();
            ctx.moveTo(i * 64, 0);
            ctx.lineTo(i * 64 + 32, 0);
            ctx.lineTo(i * 64 + 8, h);
            ctx.lineTo(i * 64 - 24, h);
            ctx.closePath();
            ctx.fill();
        }
    }, { width: 512, height: 128, roughness: 0.42, metalness: 0.06, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.cat_amber;
        const lx = rHex(applied.accentColor, p.light);
        const bx = rHex(applied.accentColor, p.beacon);
        if (matByName.mat_bh_body) matByName.mat_bh_body.color.set(p.body);
        if (matByName.mat_bh_trim) matByName.mat_bh_trim.color.set(p.trim);
        if (matByName.mat_bh_boom) matByName.mat_bh_boom.color.set(p.boom);
        if (matByName.mat_bh_rim) matByName.mat_bh_rim.color.set(p.rim);
        if (matByName.mat_bh_hub) matByName.mat_bh_hub.color.set(p.hub);
        if (matByName.mat_bh_light) {
            matByName.mat_bh_light.color.set(lx);
            setDayEmissive(matByName.mat_bh_light, lx, 0.25);
            setNightEmissive(matByName.mat_bh_light, lx, 1.55);
        }
        if (matByName.mat_bh_beacon) {
            matByName.mat_bh_beacon.color.set(bx);
            setDayEmissive(matByName.mat_bh_beacon, bx, 0.35);
            setNightEmissive(matByName.mat_bh_beacon, bx, 1.65);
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
        hoodSlopeDrop: 0.14 * S,
        hoodLength: 1.02 * S,
        doorCutout: { zRear: L.doorRearZ, zFront: L.doorFrontZ, botY: L.doorBotY },
        axles: [
            { z: L.frontAxleZ, wheelRadius: L.rFrontWheel, clearance: 0.065 * S, tireWidth: L.frontTireW },
            { z: L.rearAxleZ, wheelRadius: L.rRearWheel, clearance: 0.075 * S, tireWidth: L.rearTireW }
        ]
    });
    const chassisMesh = markNamedPart(makeMesh('bh_lower_chassis', chassisGeo, matBody));
    chassisPivot.add(chassisMesh);
    chassisGeo.dispose();

    const engineHood = makeMesh('engine_hood_cowl', bakeConvexEdgeHighlight(makeRoundedBox(0.94 * S, 0.44 * S, 0.96 * S, 0.05 * S, 2, 2.5, 0.92)), matBody);
    engineHood.position.set(0, L.beltlineY + 0.14 * S, 1.06 * S);
    chassisPivot.add(engineHood);
    mountSurfaceDecal('hood_decal_l', engineHood, liveryMat, [0.76 * S, 0.24 * S], { face: '+x', surfaceOffset: 0.0045, conformToSurface: 'auto' });
    mountSurfaceDecal('hood_decal_r', engineHood, liveryMat, [0.76 * S, 0.24 * S], { face: '-x', surfaceOffset: 0.0045, conformToSurface: 'auto' });

    const frontBumper = makeMesh('front_counterweight_bumper', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.92, 0.26 * S, 0.28 * S, 0.03 * S, 2, 2.5)), matTrim);
    frontBumper.position.set(0, L.groundClearance + 0.18 * S, L.length * 0.5 + 0.06 * S);
    const grille = makeMesh('radiator_grille', makeRecessedPanel(0.76 * S, 0.46 * S, 0.08 * S, 0.032 * S, 0.045 * S, 0.01 * S), matTrim);
    grille.position.set(0, L.beltlineY - 0.10 * S, L.length * 0.5 - 0.01 * S);
    chassisPivot.add(frontBumper, grille);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const hlBezel = makeMesh(`headlight_bezel_${tag}`, makeRecessedPanel(0.24 * S, 0.14 * S, 0.07 * S, 0.02 * S, 0.03 * S, 0.008 * S), matTrim);
        hlBezel.position.set(sgn * 0.56 * S, L.beltlineY - 0.04 * S, L.length * 0.5 - 0.01 * S);
        const hlLens = makeMesh(`headlight_lens_${tag}`, makeRoundedBox(0.18 * S, 0.085 * S, 0.024 * S, 0.008 * S, 1, 2.6), matLight, false);
        hlLens.position.set(sgn * 0.56 * S, L.beltlineY - 0.04 * S, L.length * 0.5 + 0.018 * S);
        chassisPivot.add(hlBezel, hlLens);
    }

    const gh = buildVehicleGreenhouse('bh_rops_cab', chassisPivot, {
        scale: S, beltlineY: L.beltlineY, roofY: L.roofY,
        cabinHalfW: L.cabinHalfW, roofHalfW: L.roofHalfW,
        frontBotZ: L.doorFrontZ, frontTopZ: 0.36 * S, rearBotZ: -0.68 * S, rearTopZ: -0.52 * S,
        roofThick: 0.095 * S, pillarRadius: 0.042 * S,
        openableFrontDoors: true, doorFrontZ: L.doorFrontZ, doorRearZ: L.doorRearZ
    }, { body: matTrim, trim: matTrim, glass: matGlass });

    const roofCap = makeMesh('cab_roof_canopy_cap', bakeConvexEdgeHighlight(makeRoundedBox(L.roofHalfW * 2.08, 0.085 * S, 1.04 * S, 0.03 * S, 2, 2.5)), matBody);
    roofCap.position.set(0, L.roofY + 0.045 * S, -0.08 * S);
    chassisPivot.add(roofCap);

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const door = buildArticulatedVehicleDoor(side, chassisPivot, {
            scale: S, greenhouse: gh, doorFrontZ: L.doorFrontZ, doorRearZ: L.doorRearZ,
            doorBotY: L.doorBotY, beltlineY: L.beltlineY, bodyHalfW: L.width * 0.5, openAmount
        }, { body: matBody, trim: matTrim, interior: matTrim, glass: matGlass });
        buildVehicleSideMirror(side, door, { body: matTrim, trim: matTrim, glass: matGlass }, { scale: S });

        const stepBox = makeMesh(`entry_step_frame_${side}`, makeRoundedBox(0.16 * S, 0.42 * S, 0.54 * S, 0.018 * S, 1, 2.6), matTrim);
        stepBox.position.set(sgn * (L.width * 0.5 + 0.04 * S), L.groundClearance + 0.24 * S, 0.16 * S);
        const treadTop = makeMesh(`entry_tread_top_${side}`, makeRoundedBox(0.18 * S, 0.032 * S, 0.48 * S, 0.006 * S, 1, 2.6), matSteel);
        treadTop.position.set(sgn * (L.width * 0.5 + 0.05 * S), L.groundClearance + 0.42 * S, 0.16 * S);
        const treadBot = makeMesh(`entry_tread_bot_${side}`, makeRoundedBox(0.18 * S, 0.032 * S, 0.48 * S, 0.006 * S, 1, 2.6), matSteel);
        treadBot.position.set(sgn * (L.width * 0.5 + 0.05 * S), L.groundClearance + 0.10 * S, 0.16 * S);
        chassisPivot.add(stepBox, treadTop, treadBot);
        makeStrutBetween(`cab_grab_rail_${side}`, [sgn * (L.cabinHalfW + 0.03 * S), L.beltlineY + 0.04 * S, L.doorFrontZ - 0.02 * S], [sgn * (L.roofHalfW + 0.03 * S), L.roofY - 0.12 * S, 0.40 * S], 0.018 * S, matTrim, { parent: chassisPivot });
    }

    const interior = buildVehicleInterior(chassisPivot, {
        scale: S, width: L.cabinHalfW * 2.0, groundClearance: L.groundClearance + 0.34 * S,
        beltlineY: L.beltlineY, doorFrontZ: L.doorFrontZ, hudColor: lightHex
    }, { trim: matTrim });

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const leverBase = makeMesh(`rear_joystick_base_${tag}`, makeRoundedBox(0.12 * S, 0.16 * S, 0.12 * S, 0.015 * S, 1, 2.5), matTrim);
        leverBase.position.set(sgn * 0.24 * S, L.beltlineY - 0.12 * S, -0.44 * S);
        chassisPivot.add(leverBase);
        makeStrutBetween(`rear_joystick_stalk_${tag}`, [sgn * 0.24 * S, L.beltlineY - 0.06 * S, -0.44 * S], [sgn * 0.26 * S, L.beltlineY + 0.18 * S, -0.38 * S], 0.014 * S, matSteel, { parent: chassisPivot });
    }

    // Hero Asymmetry: Left vertical diesel exhaust stack + Right hydraulic fuel tank & tilted roof antenna
    const exhaustGeo = makeLatheProfile([
        [0, 0], [0.055 * S, 0], [0.055 * S, 0.55 * S], [0.042 * S, 0.60 * S],
        [0.042 * S, 1.32 * S], [0.050 * S, 1.38 * S], [0.034 * S, 1.38 * S], [0, 1.32 * S]
    ], 12);
    const exhaustStack = markNamedPart(makeMesh('exhaust_stack_l', exhaustGeo, matTrim));
    exhaustStack.position.set(0.56 * S, L.beltlineY + 0.12 * S, 0.84 * S);
    chassisPivot.add(exhaustStack);
    exhaustGeo.dispose();

    const fuelTank = markNamedPart(makeMesh('hydraulic_tank_r', bakeConvexEdgeHighlight(makeRoundedBox(0.28 * S, 0.36 * S, 0.58 * S, 0.03 * S, 2, 2.5)), matTrim));
    fuelTank.position.set(-(L.width * 0.5 + 0.02 * S), L.groundClearance + 0.54 * S, 0.16 * S);
    const tankCap = makeMesh('hydraulic_tank_cap_r', makeRoundedBox(0.08 * S, 0.05 * S, 0.08 * S, 0.012 * S, 1, 2.5), matChrome);
    tankCap.position.set(-(L.width * 0.5 + 0.05 * S), L.groundClearance + 0.74 * S, 0.28 * S);
    chassisPivot.add(fuelTank, tankCap);
    makeStrutBetween('roof_antenna_r', [-L.roofHalfW + 0.12 * S, L.roofY + 0.08 * S, -0.44 * S], [-L.roofHalfW + 0.06 * S, L.roofY + 0.64 * S, -0.56 * S], [0.012 * S, 0.005 * S], matTrim, { parent: chassisPivot });

    if (hasOutriggersAndBeacon) {
        const beaconBase = makeMesh('roof_beacon_base', makeRoundedBox(0.16 * S, 0.06 * S, 0.16 * S, 0.018 * S, 1, 2.5), matTrim);
        beaconBase.position.set(0.32 * S, L.roofY + 0.11 * S, -0.24 * S);
        const beaconDomeGeo = makeLatheProfile([[0, 0], [0.068 * S, 0], [0.064 * S, 0.11 * S], [0.044 * S, 0.15 * S], [0, 0.16 * S]], 12);
        const beaconDome = markNamedPart(makeMesh('roof_amber_beacon', beaconDomeGeo, matBeacon, false));
        beaconDome.position.set(0.32 * S, L.roofY + 0.13 * S, -0.24 * S);
        chassisPivot.add(beaconBase, beaconDome);
        beaconDomeGeo.dispose();

        for (const [zFlood, tagZ, faceDir] of [[0.42 * S, 'f', 1], [-0.58 * S, 'r', -1]]) {
            for (const sgn of [-1, 1]) {
                const tag = `${tagZ}_${sgn > 0 ? 'l' : 'r'}`;
                const lampHsg = makeMesh(`roof_flood_hsg_${tag}`, makeRoundedBox(0.18 * S, 0.10 * S, 0.10 * S, 0.016 * S, 1, 2.5), matTrim);
                lampHsg.position.set(sgn * 0.44 * S, L.roofY + 0.06 * S, zFlood);
                const lampLens = makeMesh(`roof_flood_lens_${tag}`, makeRoundedBox(0.14 * S, 0.065 * S, 0.022 * S, 0.006 * S, 1, 2.5), matLight, false);
                lampLens.position.set(sgn * 0.44 * S, L.roofY + 0.06 * S, zFlood + faceDir * 0.048 * S);
                chassisPivot.add(lampHsg, lampLens);
            }
        }
    }

    // Asymmetric Axles, Fenders & Tractor Wheels
    const axleConfigs = [
        { tag: 'f', zPos: L.frontAxleZ, rW: L.rFrontWheel, tW: L.frontTireW, halfW: L.frontTrackHalfW, canSteer: true, spokes: 6 },
        { tag: 'r', zPos: L.rearAxleZ, rW: L.rRearWheel, tW: L.rearTireW, halfW: L.rearTrackHalfW, canSteer: false, spokes: 8 }
    ];
    for (const ax of axleConfigs) {
        makeStrutBetween(`axle_shaft_${ax.tag}`, [-ax.halfW, ax.rW, ax.zPos], [ax.halfW, ax.rW, ax.zPos], 0.065 * S, matTrim, { parent: chassisPivot });
        const diffDrum = makeMesh(`axle_diff_${ax.tag}`, makeRoundedBox(0.32 * S, 0.24 * S, 0.26 * S, 0.04 * S, 2, 2.4), matTrim);
        diffDrum.position.set(0, ax.rW, ax.zPos);
        chassisPivot.add(diffDrum);

        const flareGeo = new THREE.TorusGeometry(ax.rW + 0.075 * S, 0.048 * S, 6, 16, Math.PI);
        flareGeo.rotateY(Math.PI * 0.5);
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const flare = makeMesh(`fender_flare_${ax.tag}${side}`, flareGeo, matTrim);
            flare.position.set(sgn * (L.width * 0.5 + 0.08 * S), ax.rW, ax.zPos);
            chassisPivot.add(flare);

            const host = ax.canSteer
                ? mountPivotAtLocal(`steer_${ax.tag}${side}_pivot`, chassisPivot, [sgn * ax.halfW, ax.rW, ax.zPos], { role: 'wheel_steer', axes: ['y'], limitsDeg: { y: [-30, 30] } })
                : chassisPivot;
            const wPivot = mountPivotAtLocal(`wheel_${ax.tag}${side}_pivot`, host, ax.canSteer ? [0, 0, 0] : [sgn * ax.halfW, ax.rW, ax.zPos], { role: 'wheel_roll', axes: ['x'], limitsDeg: { x: [-360, 360] } });
            buildVehicleWheel(`wheel_${ax.tag}${side}`, wPivot, { scale: S, wheelR: ax.rW, tireW: ax.tW, side, spokeCount: ax.spokes }, { tire: matTire, rim: matRim, rotor: matRotor, caliper: matHub });
        }
        flareGeo.dispose();
    }

    // ---- FRONT LOADER ASSEMBLY ----
    const loaderArmPivot = markNamedPart(mountPivotAtLocal('loader_arm_pivot', chassisPivot, [0, L.loaderPivotY, L.loaderPivotZ], {
        role: 'loader_arm', axes: ['x'], limitsDeg: { x: [-48, 12] }
    }));
    const loaderArmHost = makeOffsetGroup(loaderArmPivot, 'loader_arm_offset', { rot: [-openAmount * 0.36, 0, 0] });

    const loaderArmPts = [
        [-0.14 * S, -0.10 * S],
        [0.44 * S * boomReach, 0.06 * S],
        [L.loaderReachZ + 0.06 * S, L.loaderDropY + 0.10 * S],
        [L.loaderReachZ - 0.04 * S, L.loaderDropY - 0.09 * S],
        [0.36 * S * boomReach, -0.14 * S],
        [-0.14 * S, -0.24 * S]
    ];
    const loaderArmGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(loaderArmPts, 0.11 * S, 0.018 * S, { axis: 'x', cornerRadius: 0.03 * S }));
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const tower = makeMesh(`loader_tower_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.84 * S, 0.36 * S, 0.025 * S, 2, 2.5)), matBody);
        tower.position.set(sgn * 0.78 * S, L.loaderPivotY - 0.30 * S, L.loaderPivotZ);
        chassisPivot.add(tower);

        const armMesh = makeMesh(`loader_boom_arm_${tag}`, loaderArmGeo, matBody);
        armMesh.position.set(sgn * 0.78 * S, 0, 0);
        loaderArmHost.add(armMesh);

        const pinCap = makeMesh(`loader_hinge_pin_${tag}`, makeRoundedBox(0.18 * S, 0.11 * S, 0.11 * S, 0.02 * S, 1, 2.5), matSteel);
        pinCap.position.set(sgn * 0.78 * S, 0, 0);
        loaderArmHost.add(pinCap);
    }
    loaderArmGeo.dispose();

    makeStrutBetween('loader_cross_tube', [-0.78 * S, -0.44 * S, L.loaderReachZ * 0.62], [0.78 * S, -0.44 * S, L.loaderReachZ * 0.62], 0.085 * S, matTrim, { parent: loaderArmHost });

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        buildTelescopingPiston(
            `loader_lift_cyl_${tag}`,
            chassisPivot, [sgn * 0.78 * S, 0.78 * S, L.loaderPivotZ + 0.10 * S],
            loaderArmHost, [sgn * 0.78 * S, -0.34 * S, L.loaderReachZ * 0.54],
            [0.055 * S, 0.032 * S], { cylinder: matTrim, rod: matChrome }, { maxStrokeRatio: 2.1 }
        );
    }

    const loaderBucketPivot = markNamedPart(mountPivotAtLocal('loader_bucket_pivot', loaderArmHost, [0, L.loaderDropY, L.loaderReachZ], {
        role: 'loader_bucket', axes: ['x'], limitsDeg: { x: [-40, 55] }
    }));
    const loaderBucketHost = makeOffsetGroup(loaderBucketPivot, 'loader_bucket_offset', { rot: [openAmount * 0.28, 0, 0] });

    const frontBucketShellPts = [
        [-0.08 * S, 0.38 * S], [0.06 * S, 0.44 * S], [0.14 * S, 0.36 * S],
        [0.08 * S, 0.18 * S], [0.14 * S, -0.18 * S], [0.76 * S, -0.26 * S],
        [0.76 * S, -0.34 * S], [0.06 * S, -0.28 * S], [-0.08 * S, -0.14 * S]
    ];
    const frontBucketShellGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(frontBucketShellPts, 1.86 * S, 0.016 * S, { axis: 'x', cornerRadius: 0.02 * S }));
    const frontBucketShell = markNamedPart(makeMesh('loader_bucket_shell', frontBucketShellGeo, matBoom));
    loaderBucketHost.add(frontBucketShell);
    frontBucketShellGeo.dispose();

    const frontCheekPts = [
        [-0.06 * S, 0.36 * S], [0.12 * S, 0.36 * S], [0.74 * S, -0.26 * S],
        [0.74 * S, -0.34 * S], [0.06 * S, -0.28 * S], [-0.06 * S, -0.14 * S]
    ];
    const frontCheekGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(frontCheekPts, 0.055 * S, 0.012 * S, { axis: 'x', cornerRadius: 0.015 * S }));
    for (const sgn of [-1, 1]) {
        const cheek = makeMesh(`loader_bucket_cheek_${sgn > 0 ? 'l' : 'r'}`, frontCheekGeo, matBoom);
        cheek.position.set(sgn * 0.92 * S, 0, 0);
        loaderBucketHost.add(cheek);
    }
    frontCheekGeo.dispose();

    const toothGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.07 * S, 0.055 * S, 0.16 * S, 0.01 * S, 1, 2.4, 0.65));
    for (let i = 0; i < 6; i++) {
        const tx = (-0.75 + i * 0.30) * S;
        const tooth = makeMesh(`loader_tooth_${i + 1}`, toothGeo, matSteel);
        tooth.position.set(tx, -0.30 * S, 0.80 * S);
        loaderBucketHost.add(tooth);
    }
    toothGeo.dispose();

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        buildTelescopingPiston(
            `loader_tilt_cyl_${tag}`,
            loaderArmHost, [sgn * 0.72 * S, 0.06 * S, 0.34 * S * boomReach],
            loaderBucketHost, [sgn * 0.72 * S, 0.28 * S, 0.02 * S],
            [0.046 * S, 0.026 * S], { cylinder: matTrim, rod: matChrome }, { maxStrokeRatio: 2.0 }
        );
    }

    // ---- REAR H-FRAME, OUTRIGGERS & BACKHOE EXCAVATOR ----
    const rearHFrame = markNamedPart(makeMesh('rear_h_frame', bakeConvexEdgeHighlight(makeRoundedBox(1.56 * S, 0.92 * S, 0.32 * S, 0.03 * S, 2, 2.5)), matTrim));
    rearHFrame.position.set(0, 0.88 * S, -1.62 * S);
    chassisPivot.add(rearHFrame);
    mountSurfaceDecal('rear_chevron_decal', rearHFrame, chevronMat, [1.28 * S, 0.20 * S], { face: '-z', offsetUV: [0, 0.28 * S], surfaceOffset: 0.0045, conformToSurface: 'auto' });

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const tlBezel = makeMesh(`taillight_bezel_${tag}`, makeRecessedPanel(0.22 * S, 0.12 * S, 0.06 * S, 0.018 * S, 0.026 * S, 0.006 * S), matTrim);
        tlBezel.rotation.y = Math.PI;
        tlBezel.position.set(sgn * 0.58 * S, 1.18 * S, -1.78 * S);
        const tlLens = makeMesh(`taillight_lens_${tag}`, makeRoundedBox(0.16 * S, 0.07 * S, 0.02 * S, 0.006 * S, 1, 2.6), matTailLight, false);
        tlLens.position.set(sgn * 0.58 * S, 1.18 * S, -1.805 * S);
        chassisPivot.add(tlBezel, tlLens);
    }

    if (hasOutriggersAndBeacon) {
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const outPivot = markNamedPart(mountPivotAtLocal(`outrigger_${side}_pivot`, chassisPivot, [sgn * 0.78 * S, 0.62 * S, -1.64 * S], {
                role: 'stabilizer_leg', axes: ['z'], limitsDeg: { z: sgn > 0 ? [-65, 5] : [-5, 65] }
            }));
            const deployRad = sgn * (0.18 + openAmount * 0.68);
            const outHost = makeOffsetGroup(outPivot, `outrigger_${side}_offset`, { rot: [0, 0, -deployRad] });
            const legBeam = makeMesh(`outrigger_leg_${side}`, bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.88 * S, 0.18 * S, 0.02 * S, 2, 2.5)), matBody);
            legBeam.position.set(sgn * 0.10 * S, -0.36 * S, 0);
            const footPad = makeMesh(`outrigger_pad_${side}`, bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.08 * S, 0.36 * S, 0.015 * S, 1, 2.5)), matSteel);
            footPad.position.set(sgn * 0.14 * S, -0.82 * S, 0);
            outHost.add(legBeam, footPad);

            buildTelescopingPiston(
                `outrigger_cyl_${side}`,
                chassisPivot, [sgn * 0.58 * S, 1.24 * S, -1.64 * S],
                outHost, [sgn * 0.16 * S, -0.34 * S, 0],
                [0.042 * S, 0.024 * S], { cylinder: matTrim, rod: matChrome }, { maxStrokeRatio: 2.2 }
            );
        }
    }

    const slewPivot = markNamedPart(mountPivotAtLocal('backhoe_slew_pivot', chassisPivot, [0, L.slewY, L.slewZ], {
        role: 'turret_yaw', order: 'YXZ', axes: ['y'], limitsDeg: { y: [-85, 85] }
    }));
    const slewHost = makeOffsetGroup(slewPivot, 'backhoe_slew_offset', { rot: [0, openAmount * 0.22, 0] });
    const slewPost = makeMesh('backhoe_slew_post', bakeConvexEdgeHighlight(makeRoundedBox(0.38 * S, 0.58 * S, 0.34 * S, 0.03 * S, 2, 2.5)), matBoom);
    slewPost.position.set(0, 0.14 * S, -0.06 * S);
    slewHost.add(slewPost);

    const boomPivot = markNamedPart(mountPivotAtLocal('boom_pivot', slewHost, [0, 0.14 * S, -0.18 * S], {
        role: 'backhoe_boom', axes: ['x'], limitsDeg: { x: [-45, 55] }
    }));
    const boomHost = makeOffsetGroup(boomPivot, 'boom_offset', { rot: [openAmount * 0.18, 0, 0] });

    const boomPts = [
        [0.10 * S, -0.10 * S],
        [0.08 * S, 0.16 * S],
        [L.boomApexZ + 0.18 * S, L.boomApexY + 0.16 * S],
        [L.boomTipZ - 0.06 * S, L.boomTipY + 0.10 * S],
        [L.boomTipZ - 0.04 * S, L.boomTipY - 0.10 * S],
        [L.boomApexZ - 0.08 * S, L.boomApexY - 0.14 * S],
        [-0.14 * S, -0.12 * S]
    ];
    const boomGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(boomPts, 0.24 * S, 0.022 * S, { axis: 'x', cornerRadius: 0.035 * S }));
    const boomMesh = markNamedPart(makeMesh('backhoe_main_boom', boomGeo, matBody));
    boomHost.add(boomMesh);
    boomGeo.dispose();

    const boomPin = makeMesh('backhoe_boom_pin', makeRoundedBox(0.32 * S, 0.12 * S, 0.12 * S, 0.02 * S, 1, 2.5), matSteel);
    boomHost.add(boomPin);

    buildTelescopingPiston(
        'backhoe_boom_cyl',
        slewHost, [0, 0.42 * S, -0.06 * S],
        boomHost, [0, L.boomApexY * 0.62, L.boomApexZ * 0.56],
        [0.064 * S, 0.038 * S], { cylinder: matTrim, rod: matChrome }, { maxStrokeRatio: 2.2 }
    );

    const dipperPivot = markNamedPart(mountPivotAtLocal('dipper_pivot', boomHost, [0, L.boomTipY, L.boomTipZ], {
        role: 'backhoe_dipper', axes: ['x'], limitsDeg: { x: [-65, 45] }
    }));
    const dipperHost = makeOffsetGroup(dipperPivot, 'dipper_offset', { rot: [-openAmount * 0.24, 0, 0] });

    const dipperPts = [
        [0.10 * S, 0.28 * S],
        [-0.12 * S, 0.24 * S],
        [L.dipperTipZ - 0.09 * S, L.dipperTipY + 0.02 * S],
        [L.dipperTipZ + 0.08 * S, L.dipperTipY - 0.04 * S],
        [0.12 * S, -0.06 * S]
    ];
    const dipperGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(dipperPts, 0.18 * S, 0.018 * S, { axis: 'x', cornerRadius: 0.025 * S }));
    const dipperMesh = markNamedPart(makeMesh('backhoe_dipper_stick', dipperGeo, matBoom));
    dipperHost.add(dipperMesh);
    dipperGeo.dispose();

    buildTelescopingPiston(
        'backhoe_dipper_cyl',
        boomHost, [0, L.boomApexY + 0.06 * S, L.boomApexZ + 0.06 * S],
        dipperHost, [0, 0.22 * S, 0.04 * S],
        [0.054 * S, 0.032 * S], { cylinder: matTrim, rod: matChrome }, { maxStrokeRatio: 2.2 }
    );

    const bhBucketPivot = markNamedPart(mountPivotAtLocal('backhoe_bucket_pivot', dipperHost, [0, L.dipperTipY, L.dipperTipZ], {
        role: 'backhoe_bucket', axes: ['x'], limitsDeg: { x: [-75, 55] }
    }));
    const bhBucketHost = makeOffsetGroup(bhBucketPivot, 'backhoe_bucket_offset', { rot: [openAmount * 0.34, 0, 0] });

    const bhShellPts = [
        [0.10 * S, 0.10 * S], [-0.14 * S, 0.08 * S], [-0.30 * S, -0.18 * S],
        [-0.22 * S, -0.46 * S], [0.24 * S, -0.50 * S], [0.26 * S, -0.42 * S],
        [-0.14 * S, -0.38 * S], [-0.20 * S, -0.18 * S], [-0.08 * S, 0.0 * S], [0.10 * S, 0.02 * S]
    ];
    const bhShellGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(bhShellPts, 0.56 * S, 0.014 * S, { axis: 'x', cornerRadius: 0.015 * S }));
    const bhShell = markNamedPart(makeMesh('backhoe_bucket_shell', bhShellGeo, matBoom));
    bhBucketHost.add(bhShell);
    bhShellGeo.dispose();

    const bhCheekPts = [
        [0.08 * S, 0.08 * S], [-0.14 * S, 0.06 * S], [-0.28 * S, -0.18 * S],
        [-0.20 * S, -0.44 * S], [0.24 * S, -0.48 * S], [0.14 * S, -0.06 * S]
    ];
    const bhCheekGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(bhCheekPts, 0.045 * S, 0.01 * S, { axis: 'x', cornerRadius: 0.012 * S }));
    for (const sgn of [-1, 1]) {
        const cheek = makeMesh(`backhoe_bucket_cheek_${sgn > 0 ? 'l' : 'r'}`, bhCheekGeo, matBoom);
        cheek.position.set(sgn * 0.28 * S, 0, 0);
        bhBucketHost.add(cheek);
    }
    bhCheekGeo.dispose();

    const bhToothGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.055 * S, 0.048 * S, 0.14 * S, 0.008 * S, 1, 2.4, 0.65));
    for (let i = 0; i < 4; i++) {
        const tx = (-0.21 + i * 0.14) * S;
        const tooth = makeMesh(`backhoe_tooth_${i + 1}`, bhToothGeo, matSteel);
        tooth.position.set(tx, -0.47 * S, 0.28 * S);
        bhBucketHost.add(tooth);
    }
    bhToothGeo.dispose();

    buildTelescopingPiston(
        'backhoe_curl_cyl',
        dipperHost, [0, -0.22 * S, -0.10 * S],
        bhBucketHost, [0, 0.08 * S, -0.18 * S],
        [0.046 * S, 0.026 * S], { cylinder: matTrim, rod: matChrome }, { maxStrokeRatio: 2.1 }
    );

    // ---- SOCKETS & COLLIDERS ----
    addSocket('driver_seat', chassisPivot, interior?.driverSeatPos || [0.28 * S, L.groundClearance + 0.72 * S, 0.04 * S], [0, 0, 0], { accepts: ['character_driver'] });
    addSocket('claw_tip', boomPivot, [0, L.boomTipY + L.dipperTipY - 0.46 * S, L.boomTipZ + L.dipperTipZ + 0.28 * S], [0, Math.PI, 0], { accepts: ['pickup', 'prop_small'] });
    addSocket('loader_bucket_slot', loaderBucketHost, [0, -0.12 * S, 0.36 * S], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });

    addAutoCollider(chassisPivot, { name: 'col_backhoe_chassis', type: 'box', parentNode: chassisPivot, layer: 'vehicle' });
    addAutoCollider(loaderBucketHost, { name: 'col_loader_bucket', type: 'box', parentNode: loaderBucketHost, layer: 'vehicle' });
    addAutoCollider(boomHost, { name: 'col_backhoe_boom', type: 'box', parentNode: boomHost, layer: 'vehicle' });
    addAutoCollider(dipperHost, { name: 'col_backhoe_dipper', type: 'box', parentNode: dipperHost, layer: 'vehicle' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        subArchetype: meta.subArchetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'bottom-only',
        rigMetrics: {
            wheelRadius: Number(L.rRearWheel.toFixed(4)),
            frontWheelRadius: Number(L.rFrontWheel.toFixed(4)),
            wheelbase: Number((L.frontAxleZ - L.rearAxleZ).toFixed(4))
        }
    });
}