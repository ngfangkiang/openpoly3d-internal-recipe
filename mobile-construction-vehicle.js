// Asset: mobile_construction_vehicle | Pack: construction | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16A_wheeled_aircraft | Rig: wheeled_vehicle | Heavy Utility Crane Truck
// Single-root chassis_pivot -> steered/driven wheels, openable cab doors, slew crane turret, luffing/telescoping boom & coupled hydraulic piston

export const meta = {
    id: 'mobile_construction_vehicle',
    name: 'Mobile Construction Vehicle',
    pack: 'construction',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.6, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['driveable_vehicle', 'openable_doors', 'articulated_crane'],
    sceneTags: ['construction', 'vehicle', 'truck', 'crane', 'hydraulic', 'industrial'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'cat_amber', options: ['cat_amber', 'safety_orange', 'municipal_teal'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        chassisLength: { type: 'number', group: 'proportion', default: 4.4, min: 4.0, max: 4.8, step: 0.2 },
        axleCount: { type: 'select', group: 'structure', default: '3', options: ['2', '3'] },
        hasOutriggers: { type: 'boolean', group: 'structure', default: true },
        boomExtension: { type: 'number', group: 'state', default: 0.25, min: 0.0, max: 1.0, step: 0.25 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: '6x6 Crane Rig',
            values: { colorway: 'cat_amber', accentColor: '', chassisLength: 4.4, axleCount: '3', hasOutriggers: true, boomExtension: 0.25, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: '4x4 Site Utility',
            values: { colorway: 'safety_orange', accentColor: '', chassisLength: 4.0, axleCount: '2', hasOutriggers: false, boomExtension: 0.0, nightMode: false, scale: 0.9 }
        },
        grand_max: {
            label: 'Heavy Extended Boom',
            values: { colorway: 'cat_amber', accentColor: '', chassisLength: 4.8, axleCount: '3', hasOutriggers: true, boomExtension: 0.85, nightMode: false, scale: 1.1 }
        },
        night_or_state: {
            label: 'Night Shift Crew',
            values: { colorway: 'municipal_teal', accentColor: '#FF9E2C', chassisLength: 4.4, axleCount: '3', hasOutriggers: false, boomExtension: 0.5, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Orange Outrigger Lift',
            values: { colorway: 'safety_orange', accentColor: '#00E5FF', chassisLength: 4.6, axleCount: '2', hasOutriggers: true, boomExtension: 0.6, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['construction_site_barrier', 'hydraulic_excavator_rig', 'construction_site_foreman', 'portable_generator_trailer'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeGroup, makeOffsetGroup, mountPivotAtLocal,
        makeWheelWellChassis, buildVehicleGreenhouse, buildArticulatedVehicleDoor,
        buildVehicleSideMirror, buildVehicleWheel, buildVehicleInterior,
        buildTelescopingPiston, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
        makeStrutBetween, makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addCollider, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['cat_amber', 'safety_orange', 'municipal_teal'], 'cat_amber');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const chassisLength = clamp(options.chassisLength, 4.0, 4.8, 4.4);
    const axleCount = pick(String(options.axleCount ?? '3'), ['2', '3'], '3');
    const hasOutriggers = options.hasOutriggers !== undefined ? Boolean(options.hasOutriggers) : true;
    const boomExtension = clamp(options.boomExtension, 0.0, 1.0, 0.25);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, chassisLength, axleCount, hasOutriggers, boomExtension, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        cat_amber: { body: '#E5A91A', secondary: '#262B33', deck: '#3B424D', rim: '#B8C4D0', caliper: '#D94136', beacon: '#FF9E2C', head: '#FFF2CC' },
        safety_orange: { body: '#E06224', secondary: '#22272F', deck: '#383F49', rim: '#C2CDD8', caliper: '#2F6FD6', beacon: '#FFBE0B', head: '#FFF6E0' },
        municipal_teal: { body: '#2C8C82', secondary: '#252A34', deck: '#3A414A', rim: '#CED6DE', caliper: '#E5A91A', beacon: '#FF9E2C', head: '#E6F7FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.cat_amber;
    const beaconHex = resolveHex(accentColor, pal.beacon);
    const headHex = pal.head;

    const lenM = chassisLength * S;
    const frontAxleZM = lenM * 0.5 - 0.62 * S;
    const rearAxle2ZM = axleCount === '3' ? (-lenM * 0.5 + 0.54 * S) : (-lenM * 0.5 + 0.72 * S);
    const rearAxle1ZM = rearAxle2ZM + 0.94 * S;

    const L = strictLayout({
        S,
        length: lenM,
        width: 2.02 * S,
        groundClearance: 0.30 * S,
        beltlineY: 1.02 * S,
        roofY: 1.80 * S,
        rWheel: 0.40 * S,
        tireW: 0.32 * S,
        trackHalfW: 0.88 * S,
        frontAxleZ: frontAxleZM,
        rearAxle1Z: rearAxle1ZM,
        rearAxle2Z: rearAxle2ZM,
        doorFrontZ: 0.84 * S,
        doorRearZ: 0.02 * S,
        cabRearZ: -0.10 * S,
        deckTopY: 1.04 * S,
        deckFrontZ: -0.18 * S,
        deckRearZ: -lenM * 0.5 + 0.04 * S,
        turretZ: -0.78 * S,
        boomLen: 1.26 * S,
        boomTeleLen: 0.96 * S,
        boomSlideMax: 0.68 * S,
        rBeacon: 0.068 * S,
        rExhaust: 0.046 * S,
        isTriAxle: axleCount === '3'
    });

    const matBody = makeMat('mat_truck_body', 'primary_surface', {
        color: pal.body, roughness: roleProfile.roughnessLadder.armorOrPaint || 0.34, metalness: 0.16, hdrClearcoat: 0.55, weathering: 'subtle'
    });
    const matTrim = makeMat('mat_truck_trim', 'secondary_trim', {
        color: pal.secondary, roughness: 0.72, metalness: 0.08, microKind: 'carbon_weave'
    });
    const matDeck = makeMat('mat_truck_deck', 'secondary_trim', {
        color: pal.deck, roughness: 0.78, metalness: 0.16, microKind: 'panel_lines'
    });
    const matTire = makeMat('mat_truck_tire', 'secondary_trim', {
        color: '#1E2229', roughness: 0.88, metalness: 0.02, microKind: 'rubber', aoAxis: 'radial_x'
    });
    const matRim = makeMat('mat_truck_rim', 'metal_hardware', {
        color: pal.rim, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90, aoAxis: 'radial_x'
    });
    const matRotor = makeMat('mat_truck_rotor', 'metal_hardware', {
        color: '#6C7480', roughness: 0.34, metalness: 0.54, hdrMetalness: 0.84, aoAxis: 'radial_x'
    });
    const matCaliper = makeMat('mat_truck_caliper', 'primary_surface', {
        color: pal.caliper, roughness: 0.28, metalness: 0.20, aoAxis: 'radial_x'
    });
    const matSteel = makeMat('mat_truck_steel', 'metal_hardware', {
        color: '#9BA6B2', roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
    });
    const matChrome = makeMat('mat_truck_chrome', 'metal_hardware', {
        color: '#D8E1EA', roughness: 0.16, metalness: 0.58, hdrMetalness: 0.94
    });
    const matGlass = makeMat('mat_truck_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.08, metalness: 0.15, transparent: true, opacity: 0.52, side: THREE.FrontSide, depthWrite: false
    });
    const matBeacon = makeMat('mat_truck_beacon', 'emissive_core', {
        color: beaconHex, roughness: 0.14, metalness: 0.05,
        emissive: beaconHex, emissiveIntensity: nightMode ? 1.55 : 0.32,
        dayEmissive: beaconHex, dayEmissiveIntensity: 0.32, nightEmissive: beaconHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matHeadlight = makeMat('mat_truck_headlight', 'emissive_core', {
        color: headHex, roughness: 0.12, metalness: 0.05,
        emissive: headHex, emissiveIntensity: nightMode ? 1.50 : 0.26,
        dayEmissive: headHex, dayEmissiveIntensity: 0.26, nightEmissive: headHex, nightEmissiveIntensity: 1.50, nightUseAccent: false
    });
    const matTailLight = makeMat('mat_truck_taillight', 'emissive_core', {
        color: '#FF2A3C', roughness: 0.14, metalness: 0.05,
        emissive: '#FF2A3C', emissiveIntensity: nightMode ? 1.45 : 0.24,
        dayEmissive: '#FF2A3C', dayEmissiveIntensity: 0.24, nightEmissive: '#FF2A3C', nightEmissiveIntensity: 1.45, nightUseAccent: false
    });

    const decalHazardMat = makeCanvasDecal('decal_hazard_plate', (ctx, w, h) => {
        ctx.fillStyle = '#E5A91A';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#1E2229';
        const stripeW = 42;
        for (let x = -h; x < w + h; x += stripeW * 2) {
            ctx.beginPath();
            ctx.moveTo(x, 0);
            ctx.lineTo(x + stripeW, 0);
            ctx.lineTo(x + stripeW - h * 0.65, h);
            ctx.lineTo(x - h * 0.65, h);
            ctx.closePath();
            ctx.fill();
        }
        ctx.fillStyle = '#1E2229';
        ctx.fillRect(w * 0.24, h * 0.18, w * 0.52, h * 0.64);
        ctx.strokeStyle = '#FFF6E5';
        ctx.lineWidth = 5;
        ctx.strokeRect(w * 0.255, h * 0.21, w * 0.49, h * 0.58);
        ctx.fillStyle = '#FFF6E5';
        ctx.font = 'bold 54px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('UNIT 07', w * 0.5, h * 0.52, w * 0.44);
    }, { width: 512, height: 128, roughness: 0.48, metalness: 0.08 });

    const decalRoofMat = makeCanvasDecal('decal_roof_id', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#1E2229';
        ctx.fillRect(18, 18, w - 36, h - 36);
        ctx.strokeStyle = '#FFF6E5';
        ctx.lineWidth = 8;
        ctx.strokeRect(28, 28, w - 56, h - 56);
        ctx.fillStyle = '#FFF6E5';
        ctx.font = 'bold 116px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('HV-07', w * 0.5, h * 0.54, w - 90);
    }, { width: 512, height: 256, roughness: 0.45, metalness: 0.06 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.cat_amber;
        const bx = rHex(applied.accentColor, p.beacon);
        if (matByName.mat_truck_body) matByName.mat_truck_body.color.set(p.body);
        if (matByName.mat_truck_trim) matByName.mat_truck_trim.color.set(p.secondary);
        if (matByName.mat_truck_deck) matByName.mat_truck_deck.color.set(p.deck);
        if (matByName.mat_truck_rim) matByName.mat_truck_rim.color.set(p.rim);
        if (matByName.mat_truck_caliper) matByName.mat_truck_caliper.color.set(p.caliper);
        if (matByName.mat_truck_beacon) {
            matByName.mat_truck_beacon.color.set(bx);
            setDayEmissive(matByName.mat_truck_beacon, bx, 0.32);
            setNightEmissive(matByName.mat_truck_beacon, bx, 1.55);
        }
    });

    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, 0, 0], {
        role: 'vehicle_chassis', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-5, 5], z: [-5, 5] }
    }));

    const axleSpecs = [
        { z: L.frontAxleZ, wheelRadius: L.rWheel, clearance: 0.055 * S, tireWidth: L.tireW },
        ...(L.isTriAxle ? [{ z: L.rearAxle1Z, wheelRadius: L.rWheel, clearance: 0.055 * S, tireWidth: L.tireW }] : []),
        { z: L.rearAxle2Z, wheelRadius: L.rWheel, clearance: 0.055 * S, tireWidth: L.tireW }
    ];

    const chassisGeo = makeWheelWellChassis({
        length: L.length,
        width: L.width,
        groundClearance: L.groundClearance,
        beltlineY: L.beltlineY,
        hoodSlopeDrop: 0.14 * S,
        trunkSlopeDrop: 0.02 * S,
        hoodLength: (L.length * 0.5 - L.doorFrontZ),
        trunkLength: 0.25 * S,
        doorCutout: { zRear: L.doorRearZ, zFront: L.doorFrontZ, botY: L.groundClearance + 0.16 * S },
        axles: axleSpecs
    });
    const lowerChassisMesh = markNamedPart(makeMesh('truck_lower_chassis', chassisGeo, matBody));
    chassisPivot.add(lowerChassisMesh);
    chassisGeo.dispose();

    // Heavy front bumper, bullbar guard, recessed radiator grille & headlights
    const frontBumper = makeMesh('front_bumper', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 1.03, 0.22 * S, 0.24 * S, 0.024 * S, 2, 2.5)), matTrim);
    frontBumper.position.set(0, L.groundClearance + 0.12 * S, L.length * 0.5 + 0.05 * S);
    const frontSkid = makeMesh('front_skid_plate', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.62, 0.14 * S, 0.08 * S, 0.014 * S, 2, 2.5)), matSteel);
    frontSkid.position.set(0, L.groundClearance + 0.02 * S, L.length * 0.5 + 0.08 * S);
    const radiatorGrille = makeMesh('radiator_grille', makeRecessedPanel(L.width * 0.58, 0.34 * S, 0.09 * S, 0.032 * S, 0.052 * S, 0.010 * S), matTrim);
    radiatorGrille.position.set(0, L.groundClearance + 0.44 * S, L.length * 0.5 - 0.005 * S);
    chassisPivot.add(frontBumper, frontSkid, radiatorGrille);

    for (let i = 0; i < 3; i++) {
        const slat = makeMesh(`grille_slat_${i}`, makeRoundedBox(L.width * 0.48, 0.024 * S, 0.03 * S, 0.006 * S, 1, 2.4), matSteel);
        slat.position.set(0, L.groundClearance + (0.35 + i * 0.09) * S, L.length * 0.5 + 0.018 * S);
        chassisPivot.add(slat);
    }

    const bullTopY = L.groundClearance + 0.58 * S;
    const bullBotY = L.groundClearance + 0.22 * S;
    const bullZ = L.length * 0.5 + 0.14 * S;
    makeStrutBetween('bullbar_top_rail', [-0.46 * S, bullTopY, bullZ], [0.46 * S, bullTopY, bullZ], 0.026 * S, matTrim, { parent: chassisPivot });
    makeStrutBetween('bullbar_mid_rail', [-0.46 * S, bullBotY + 0.18 * S, bullZ], [0.46 * S, bullBotY + 0.18 * S, bullZ], 0.022 * S, matTrim, { parent: chassisPivot });
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        makeStrutBetween(`bullbar_post_${tag}`, [sgn * 0.44 * S, bullBotY - 0.04 * S, bullZ], [sgn * 0.44 * S, bullTopY, bullZ], 0.028 * S, matTrim, { parent: chassisPivot });
        makeStrutBetween(`bullbar_brace_${tag}`, [sgn * 0.44 * S, bullTopY, bullZ], [sgn * 0.44 * S, bullTopY - 0.04 * S, L.length * 0.5 - 0.02 * S], 0.022 * S, matTrim, { parent: chassisPivot });

        const shackle = makeMesh(`front_tow_shackle_${tag}`, makeRoundedBox(0.08 * S, 0.09 * S, 0.11 * S, 0.016 * S, 2, 2.4), matCaliper);
        shackle.position.set(sgn * 0.52 * S, L.groundClearance + 0.12 * S, L.length * 0.5 + 0.16 * S);

        const hlBezel = makeMesh(`headlight_bezel_${tag}`, makeRecessedPanel(0.28 * S, 0.16 * S, 0.08 * S, 0.022 * S, 0.036 * S, 0.008 * S), matTrim);
        hlBezel.position.set(sgn * 0.74 * S, L.groundClearance + 0.44 * S, L.length * 0.5 - 0.008 * S);
        const hlLens = makeMesh(`headlight_lens_${tag}`, makeRoundedBox(0.22 * S, 0.10 * S, 0.026 * S, 0.008 * S, 1, 2.6), matHeadlight, false);
        hlLens.position.set(sgn * 0.74 * S, L.groundClearance + 0.44 * S, L.length * 0.5 + 0.020 * S);

        const stepBar = makeMesh(`boarding_step_${tag}`, makeRoundedBox(0.14 * S, 0.042 * S, 0.62 * S, 0.010 * S, 2, 2.4), matSteel);
        stepBar.position.set(sgn * (L.width * 0.5 + 0.04 * S), L.groundClearance + 0.08 * S, (L.doorFrontZ + L.doorRearZ) * 0.5);

        chassisPivot.add(shackle, hlBezel, hlLens, stepBar);
    }

    // Cab Greenhouse, Openable Doors, Side Mirrors & LHD Interior
    const gh = buildVehicleGreenhouse('truck_cab_greenhouse', chassisPivot, {
        scale: S,
        beltlineY: L.beltlineY,
        roofY: L.roofY,
        cabinHalfW: L.width * 0.46,
        roofHalfW: L.width * 0.40,
        frontBotZ: L.doorFrontZ,
        frontTopZ: L.doorFrontZ - 0.24 * S,
        rearBotZ: L.cabRearZ,
        rearTopZ: L.cabRearZ + 0.04 * S,
        openableFrontDoors: true,
        doorFrontZ: L.doorFrontZ,
        doorRearZ: L.doorRearZ
    }, { body: matBody, trim: matTrim, glass: matGlass });

    const doorPreviewOpen = clamp(boomExtension * 0.18, 0, 0.25, 0);
    for (const side of ['l', 'r']) {
        const door = buildArticulatedVehicleDoor(side, chassisPivot, {
            scale: S,
            greenhouse: gh,
            doorFrontZ: L.doorFrontZ,
            doorRearZ: L.doorRearZ,
            doorBotY: L.groundClearance + 0.16 * S,
            beltlineY: L.beltlineY,
            bodyHalfW: L.width * 0.5,
            openAmount: doorPreviewOpen
        }, { body: matBody, trim: matTrim, interior: matTrim, glass: matGlass });
        buildVehicleSideMirror(side, door, { body: matBody, trim: matTrim, glass: matGlass }, { scale: S });
    }

    const interior = buildVehicleInterior(chassisPivot, {
        scale: S,
        width: L.width,
        groundClearance: L.groundClearance,
        beltlineY: L.beltlineY,
        doorFrontZ: L.doorFrontZ,
        seatZ: 0.34 * S,
        hudColor: beaconHex
    }, { trim: matTrim });

    // Cab roof decal (mounted aft of front visor/lightbar) & asymmetric whip antenna
    mountSurfaceDecal('cab_roof_id_decal', gh.roofMesh, decalRoofMat, [0.56 * S, 0.28 * S], {
        face: '+y', surfaceOffset: 0.005 * S, offsetUV: [0, 0.08 * S], parent: chassisPivot
    });

    const roofVisor = makeMesh('cab_sun_visor', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.80, 0.055 * S, 0.18 * S, 0.012 * S, 2, 2.4)), matTrim);
    roofVisor.position.set(0, L.roofY - 0.03 * S, L.doorFrontZ - 0.16 * S);
    roofVisor.rotation.x = 0.22;
    chassisPivot.add(roofVisor);

    const antBase = makeMesh('roof_antenna_base', makeRoundedBox(0.06 * S, 0.05 * S, 0.06 * S, 0.01 * S, 1, 2.4), matTrim);
    antBase.position.set(0.62 * S, L.roofY + 0.04 * S, L.cabRearZ + 0.14 * S);
    chassisPivot.add(antBase);
    makeStrutBetween('roof_whip_antenna', [0.62 * S, L.roofY + 0.05 * S, L.cabRearZ + 0.14 * S], [0.66 * S, L.roofY + 0.56 * S, L.cabRearZ + 0.06 * S], [0.010 * S, 0.005 * S], matSteel, { parent: chassisPivot });

    // Asymmetric right-side vertical chrome exhaust stack + perforated heat shield
    const stackGeo = makeLatheProfile([
        [0, 0],
        [L.rExhaust, 0],
        [L.rExhaust, 0.96 * S],
        [L.rExhaust * 1.18, 1.02 * S],
        [L.rExhaust * 0.92, 1.12 * S],
        [0, 1.12 * S]
    ], 12);
    const exhaustStack = markNamedPart(makeMesh('exhaust_stack_r', stackGeo, matChrome));
    exhaustStack.position.set(-L.width * 0.45, L.beltlineY - 0.08 * S, L.cabRearZ - 0.04 * S);
    const heatShield = makeMesh('exhaust_heat_shield', makeRoundedBox(0.12 * S, 0.64 * S, 0.12 * S, 0.022 * S, 2, 2.4), matSteel);
    heatShield.position.set(-L.width * 0.45, L.beltlineY + 0.34 * S, L.cabRearZ - 0.04 * S);
    chassisPivot.add(exhaustStack, heatShield);
    stackGeo.dispose();

    // Rear Flatbed Utility Deck, Side Stake Rails, Bumper, Taillights & Left Toolbox
    const deckLen = L.deckFrontZ - L.deckRearZ;
    const deckCenterZ = (L.deckFrontZ + L.deckRearZ) * 0.5;
    const flatbedDeck = markNamedPart(makeMesh('rear_flatbed_deck', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 1.02, 0.12 * S, deckLen, 0.018 * S, 2, 2.5)), matDeck));
    flatbedDeck.position.set(0, L.deckTopY, deckCenterZ);
    chassisPivot.add(flatbedDeck);

    const headacheBar = makeMesh('cab_headache_rack', makeRecessedPanel(L.width * 0.88, 0.68 * S, 0.08 * S, 0.055 * S, 0.036 * S, 0.010 * S), matTrim);
    headacheBar.position.set(0, L.deckTopY + 0.38 * S, L.deckFrontZ - 0.04 * S);
    chassisPivot.add(headacheBar);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const sideRail = makeMesh(`bed_side_rail_${tag}`, makeRoundedBox(0.065 * S, 0.18 * S, deckLen * 0.94, 0.014 * S, 2, 2.5), matBody);
        sideRail.position.set(sgn * (L.width * 0.5 - 0.03 * S), L.deckTopY + 0.13 * S, deckCenterZ);
        chassisPivot.add(sideRail);
    }

    // Asymmetric left-side underbody toolbox + hydraulic hose spool
    const toolboxL = markNamedPart(makeMesh('side_toolbox_l', bakeConvexEdgeHighlight(makeRoundedBox(0.28 * S, 0.30 * S, 0.52 * S, 0.020 * S, 2, 2.4)), matTrim));
    toolboxL.position.set(L.width * 0.44, L.groundClearance + 0.24 * S, L.deckFrontZ - 0.30 * S);
    const toolboxLatch = makeMesh('side_toolbox_latch', makeRoundedBox(0.03 * S, 0.08 * S, 0.14 * S, 0.006 * S, 1, 2.4), matChrome);
    toolboxLatch.position.set(L.width * 0.58 + 0.01 * S, L.groundClearance + 0.26 * S, L.deckFrontZ - 0.30 * S);
    chassisPivot.add(toolboxL, toolboxLatch);

    const rearBumper = makeMesh('rear_bumper', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 1.02, 0.24 * S, 0.20 * S, 0.022 * S, 2, 2.5)), matTrim);
    rearBumper.position.set(0, L.groundClearance + 0.14 * S, -L.length * 0.5 - 0.04 * S);
    const rearHitch = makeMesh('rear_tow_hitch', makeRoundedBox(0.18 * S, 0.14 * S, 0.16 * S, 0.018 * S, 2, 2.4), matSteel);
    rearHitch.position.set(0, L.groundClearance + 0.10 * S, -L.length * 0.5 - 0.16 * S);
    chassisPivot.add(rearBumper, rearHitch);

    mountSurfaceDecal('rear_hazard_decal', rearBumper, decalHazardMat, [1.08 * S, 0.17 * S], {
        face: '-z', surfaceOffset: 0.005 * S, parent: chassisPivot
    });
    mountSurfaceDecal('front_hazard_decal', frontBumper, decalHazardMat, [0.92 * S, 0.15 * S], {
        face: '+z', surfaceOffset: 0.005 * S, parent: chassisPivot
    });

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const tlBezel = makeMesh(`taillight_bezel_${tag}`, makeRecessedPanel(0.28 * S, 0.14 * S, 0.07 * S, 0.020 * S, 0.030 * S, 0.006 * S), matTrim);
        tlBezel.rotation.y = Math.PI;
        tlBezel.position.set(sgn * 0.72 * S, L.deckTopY - 0.06 * S, -L.length * 0.5 + 0.01 * S);
        const tlLens = makeMesh(`taillight_lens_${tag}`, makeRoundedBox(0.22 * S, 0.08 * S, 0.024 * S, 0.008 * S, 1, 2.6), matTailLight, false);
        tlLens.position.set(sgn * 0.72 * S, L.deckTopY - 0.06 * S, -L.length * 0.5 - 0.022 * S);

        const mudflap = makeMesh(`rear_mudflap_${tag}`, makeRoundedBox(L.tireW * 0.96, 0.28 * S, 0.028 * S, 0.006 * S, 1, 2.4), matTrim);
        mudflap.position.set(sgn * L.trackHalfW, L.groundClearance + 0.06 * S, L.rearAxle2Z - L.rWheel - 0.08 * S);
        chassisPivot.add(tlBezel, tlLens, mudflap);
    }

    // Optional Roof Beacon Cage & Rear Stabilizer Outriggers (Structure Knob)
    const beaconGeo = makeLatheProfile([
        [0, 0],
        [L.rBeacon, 0],
        [L.rBeacon, 0.05 * S],
        [L.rBeacon * 0.88, 0.13 * S],
        [L.rBeacon * 0.45, 0.16 * S],
        [0, 0.16 * S]
    ], 12);

    if (hasOutriggers) {
        const rackBar = makeMesh('roof_beacon_bar', makeRoundedBox(L.width * 0.76, 0.06 * S, 0.16 * S, 0.014 * S, 2, 2.4), matTrim);
        rackBar.position.set(0, L.roofY + 0.05 * S, L.doorFrontZ - 0.34 * S);
        chassisPivot.add(rackBar);
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const beacon = makeMesh(`roof_beacon_${tag}`, beaconGeo, matBeacon, false);
            beacon.position.set(sgn * 0.52 * S, L.roofY + 0.075 * S, L.doorFrontZ - 0.34 * S);
            chassisPivot.add(beacon);

            // Rear hydraulic stabilizer outrigger beams & pads
            const outZ = L.turretZ - 0.06 * S;
            const outBeam = makeMesh(`outrigger_beam_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.42 * S, 0.14 * S, 0.16 * S, 0.018 * S, 2, 2.4)), matBody);
            outBeam.position.set(sgn * (L.width * 0.5 + 0.08 * S), L.deckTopY - 0.14 * S, outZ);
            const jackCyl = makeMesh(`outrigger_jack_${tag}`, makeRoundedBox(0.13 * S, 0.52 * S, 0.13 * S, 0.022 * S, 2, 2.4), matTrim);
            jackCyl.position.set(sgn * (L.width * 0.5 + 0.24 * S), L.deckTopY - 0.34 * S, outZ);
            const jackRod = makeMesh(`outrigger_rod_${tag}`, makeRoundedBox(0.08 * S, 0.24 * S, 0.08 * S, 0.016 * S, 2, 2.4), matChrome);
            jackRod.position.set(sgn * (L.width * 0.5 + 0.24 * S), L.groundClearance - 0.02 * S, outZ);
            const jackPad = makeMesh(`outrigger_pad_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.26 * S, 0.06 * S, 0.26 * S, 0.014 * S, 2, 2.4)), matSteel);
            jackPad.position.set(sgn * (L.width * 0.5 + 0.24 * S), L.groundClearance - 0.14 * S, outZ);
            chassisPivot.add(outBeam, jackCyl, jackRod, jackPad);
        }
    } else {
        const singleBeacon = makeMesh('roof_beacon_center', beaconGeo, matBeacon, false);
        singleBeacon.position.set(0, L.roofY + 0.02 * S, L.doorFrontZ - 0.34 * S);
        chassisPivot.add(singleBeacon);
    }
    beaconGeo.dispose();

    // Articulated Rear Hydraulic Crane Turret, Luffing Boom, Telescoping Jib & Coupled Piston
    const slewBaseGeo = makeLatheProfile([
        [0, 0],
        [0.36 * S, 0],
        [0.36 * S, 0.10 * S],
        [0.30 * S, 0.14 * S],
        [0.30 * S, 0.24 * S],
        [0, 0.24 * S]
    ], 16);
    const slewPedestal = markNamedPart(makeMesh('slew_ring_pedestal', slewBaseGeo, matTrim));
    slewPedestal.position.set(0, L.deckTopY + 0.04 * S, L.turretZ);
    chassisPivot.add(slewPedestal);
    slewBaseGeo.dispose();

    const turretPivot = markNamedPart(mountPivotAtLocal('turret_pivot', chassisPivot, [0, L.deckTopY + 0.26 * S, L.turretZ], {
        role: 'crane_slew', order: 'YXZ', axes: ['y'], limitsDeg: { y: [-180, 180] }
    }));

    const turretDeck = makeMesh('crane_turret_housing', bakeConvexEdgeHighlight(makeRoundedBox(0.58 * S, 0.34 * S, 0.62 * S, 0.028 * S, 2, 2.4)), matBody);
    turretDeck.position.set(0, 0.16 * S, 0);
    const counterweight = makeMesh('crane_counterweight', bakeConvexEdgeHighlight(makeRoundedBox(0.62 * S, 0.28 * S, 0.24 * S, 0.024 * S, 2, 2.4)), matTrim);
    counterweight.position.set(0, 0.15 * S, 0.34 * S);
    const valveBank = makeMesh('hydraulic_valve_bank', makeRoundedBox(0.14 * S, 0.20 * S, 0.26 * S, 0.016 * S, 2, 2.4), matSteel);
    valveBank.position.set(0.32 * S, 0.16 * S, 0.04 * S);
    turretPivot.add(turretDeck, counterweight, valveBank);

    for (const sgn of [-1, 1]) {
        const cheek = makeMesh(`boom_trunnion_cheek_${sgn > 0 ? 'l' : 'r'}`, bakeConvexEdgeHighlight(makeRoundedBox(0.08 * S, 0.34 * S, 0.36 * S, 0.018 * S, 2, 2.4)), matBody);
        cheek.position.set(sgn * 0.19 * S, 0.40 * S, -0.04 * S);
        turretPivot.add(cheek);
    }

    const boomPivot = markNamedPart(mountPivotAtLocal('boom_pivot', turretPivot, [0, 0.50 * S, -0.06 * S], {
        role: 'crane_boom_luff', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-12, 62] }
    }));
    const boomLiftRad = (16 + boomExtension * 32) * (Math.PI / 180);
    const boomOffset = makeOffsetGroup(boomPivot, 'boom_luff_offset', [boomLiftRad, 0, 0], [0, 0, 0]);

    const mainBoom = markNamedPart(makeMesh('crane_main_boom', bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.26 * S, L.boomLen, 0.024 * S, 2, 2.4)), matBody));
    mainBoom.position.set(0, 0, -L.boomLen * 0.5 + 0.08 * S);
    const boomCollar = makeMesh('crane_boom_collar', makeRoundedBox(0.28 * S, 0.30 * S, 0.12 * S, 0.018 * S, 2, 2.4), matTrim);
    boomCollar.position.set(0, 0, -L.boomLen + 0.10 * S);
    const boomWorklight = makeMesh('boom_worklight', makeRoundedBox(0.14 * S, 0.08 * S, 0.06 * S, 0.010 * S, 1, 2.4), matHeadlight, false);
    boomWorklight.position.set(0, 0.16 * S, -L.boomLen * 0.55);
    boomOffset.add(mainBoom, boomCollar, boomWorklight);

    // Coupled hydraulic luffing piston bridging turret_pivot -> boomOffset
    buildTelescopingPiston(
        'boom_luff_piston',
        turretPivot, [0, 0.18 * S, -0.26 * S],
        boomOffset, [0, -0.11 * S, -0.68 * S],
        [0.056 * S, 0.036 * S],
        { cylinder: matTrim, rod: matChrome },
        { maxStrokeRatio: 2.2 }
    );

    const boomTelePivot = markNamedPart(mountPivotAtLocal('boom_tele_pivot', boomOffset, [0, 0, -L.boomLen + 0.12 * S], {
        role: 'crane_boom_extend', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [-L.boomSlideMax, 0] }, defaultOpenRatio: boomExtension
    }));
    const teleOffset = makeOffsetGroup(boomTelePivot, 'boom_tele_offset', [0, 0, 0], [0, 0, -boomExtension * L.boomSlideMax]);

    const innerJib = markNamedPart(makeMesh('crane_telescoping_jib', bakeConvexEdgeHighlight(makeRoundedBox(0.17 * S, 0.19 * S, L.boomTeleLen, 0.018 * S, 2, 2.4)), matTrim));
    innerJib.position.set(0, 0, L.boomTeleLen * 0.36);
    const jibHead = makeMesh('crane_jib_head', bakeConvexEdgeHighlight(makeRoundedBox(0.21 * S, 0.24 * S, 0.20 * S, 0.020 * S, 2, 2.4)), matBody);
    jibHead.position.set(0, -0.02 * S, -0.14 * S);
    const hookBlock = markNamedPart(makeMesh('crane_hook_block', bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.22 * S, 0.14 * S, 0.020 * S, 2, 2.4)), matBody));
    hookBlock.position.set(0, -0.24 * S, -0.18 * S);
    const hookClaw = makeMesh('crane_hook_claw', makeRoundedBox(0.06 * S, 0.14 * S, 0.11 * S, 0.016 * S, 2, 2.4), matSteel);
    hookClaw.position.set(0, -0.40 * S, -0.18 * S);
    teleOffset.add(innerJib, jibHead, hookBlock, hookClaw);

    // Wheels, Axles & Fender Flares (4x4 or 6x6 Tandem)
    const flareGeo = new THREE.TorusGeometry(L.rWheel + 0.055 * S, 0.042 * S, 6, 14, Math.PI);
    flareGeo.rotateY(Math.PI * 0.5);

    const axleList = [
        ['f', L.frontAxleZ, true],
        ...(L.isTriAxle ? [['m', L.rearAxle1Z, false]] : []),
        ['r', L.rearAxle2Z, false]
    ];

    for (const [axleTag, zPos, canSteer] of axleList) {
        makeStrutBetween(`axle_shaft_${axleTag}`, [-L.trackHalfW, L.rWheel, zPos], [L.trackHalfW, L.rWheel, zPos], 0.052 * S, matTrim, { parent: chassisPivot });
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const flare = makeMesh(`fender_flare_${axleTag}${side}`, flareGeo, matTrim);
            flare.position.set(sgn * (L.width * 0.5 + 0.014 * S), L.rWheel, zPos);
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

    // Strongly-bound Sockets & Analytical Colliders
    addSocket('driver_seat', chassisPivot, interior?.driverSeatPos || [0.38 * S, L.groundClearance + 0.42 * S, 0.34 * S], [0, 0, 0], { accepts: ['character_driver'] });
    const clawTipZ = -(L.boomLen + boomExtension * L.boomSlideMax + 0.06 * S);
    addSocket('claw_tip', boomOffset, [0, -0.44 * S, clawTipZ], [0, Math.PI, 0], { accepts: ['pickup', 'prop_small'] });

    addAutoCollider([lowerChassisMesh, gh.group, flatbedDeck], { name: 'col_truck_body', type: 'box', parentNode: chassisPivot, layer: 'vehicle' });
    addCollider({
        name: 'col_crane_boom',
        type: 'box',
        parentNode: boomOffset,
        center: [0, 0, -L.boomLen * 0.55],
        halfExtents: [0.16 * S, 0.18 * S, (L.boomLen * 0.65 + boomExtension * L.boomSlideMax * 0.5)],
        layer: 'vehicle'
    });

    const primaryWheelbase = L.frontAxleZ - L.rearAxle2Z;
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
            wheelRadius: Number(L.rWheel.toFixed(4)),
            wheelbase: Number(primaryWheelbase.toFixed(4))
        }
    });
}