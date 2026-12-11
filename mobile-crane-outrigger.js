// Asset: mobile_crane_outrigger | Pack: construction | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16A_wheeled_aircraft | Rig: wheeled_vehicle | Pivot: bottom-center
// Articulated 6x6 mobile crane with 4 deploying hydraulic outriggers, 360-deg slew turret, and telescoping luffing boom.

export const meta = {
    id: 'mobile_crane_outrigger',
    name: 'Mobile Crane Outrigger',
    pack: 'construction',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.4, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['driveable_vehicle', 'openable_doors', 'deployable_outriggers', 'rotating_crane_boom'],
    sceneTags: ['construction', 'crane', 'outrigger', 'heavy_machinery', 'vehicle', 'stylized_hero'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'safety_yellow', options: ['safety_yellow', 'caterpillar_amber', 'industrial_red'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        chassisLength: { type: 'number', group: 'proportion', default: 5.4, min: 4.8, max: 6.0, step: 0.3 },
        outriggerDeploy: { type: 'number', group: 'state', default: 0.75, min: 0.0, max: 1.0, step: 0.25 },
        hasCounterweight: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Deployed Crane Rig',
            values: { colorway: 'safety_yellow', accentColor: '', chassisLength: 5.4, outriggerDeploy: 0.75, hasCounterweight: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Transit Compact',
            values: { colorway: 'caterpillar_amber', accentColor: '', chassisLength: 4.8, outriggerDeploy: 0.0, hasCounterweight: false, nightMode: false, scale: 0.9 }
        },
        grand_max: {
            label: 'Heavy Lift Max',
            values: { colorway: 'safety_yellow', accentColor: '#FF9E2C', chassisLength: 6.0, outriggerDeploy: 1.0, hasCounterweight: true, nightMode: false, scale: 1.1 }
        },
        night_or_state: {
            label: 'Night Shift Work',
            values: { colorway: 'industrial_red', accentColor: '#00E5FF', chassisLength: 5.4, outriggerDeploy: 1.0, hasCounterweight: true, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Light Utility Boom',
            values: { colorway: 'caterpillar_amber', accentColor: '#FF9E2C', chassisLength: 5.1, outriggerDeploy: 0.5, hasCounterweight: false, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['construction_tower_crane', 'heavy_dump_truck', 'hydraulic_excavator', 'portable_site_generator'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, makeWheelWellChassis,
        buildVehicleGreenhouse, buildArticulatedVehicleDoor, buildVehicleSideMirror,
        buildVehicleWheel, buildVehicleInterior, buildTelescopingPiston,
        makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeCogPoints,
        makeLatheProfile, makeStrutBetween, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, addCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['safety_yellow', 'caterpillar_amber', 'industrial_red'], 'safety_yellow');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const chassisLength = clamp(options.chassisLength, 4.8, 6.0, 5.4);
    const outriggerDeploy = clamp(options.outriggerDeploy, 0.0, 1.0, 0.75);
    const hasCounterweight = options.hasCounterweight !== undefined ? Boolean(options.hasCounterweight) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, chassisLength, outriggerDeploy, hasCounterweight, nightMode, scale: S });

    inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        safety_yellow: { body: '#E8A825', accent: '#252A33', trim: '#383F4B', rim: '#B8C4D0', caliper: '#D94336', beacon: '#FF9E2C', head: '#FFF2CC' },
        caterpillar_amber: { body: '#D98B1E', accent: '#1E2229', trim: '#424954', rim: '#C4CCD4', caliper: '#E63946', beacon: '#FF9E2C', head: '#FFF6E0' },
        industrial_red: { body: '#C93B3B', accent: '#22262E', trim: '#3C434E', rim: '#C2CDD8', caliper: '#F4A261', beacon: '#FF9E2C', head: '#E6F7FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.safety_yellow;
    const beaconHex = resolveHex(accentColor, pal.beacon);
    const headHex = resolveHex(accentColor, pal.head);

    const len = chassisLength * S;
    const deckY = 1.12 * S;
    const cabRearZ = len * 0.14;
    const cabFrontZ = len * 0.48;
    const outriggerFrontZ = len * 0.14;
    const outriggerRearZ = -len * 0.45;
    const turretZ = -len * 0.14;

    const L = strictLayout({
        S,
        length: len,
        width: 2.16 * S,
        groundClearance: 0.32 * S,
        deckY,
        rWheel: 0.48 * S,
        tireW: 0.34 * S,
        trackHalfW: 0.90 * S,
        axleFrontZ: len * 0.34,
        axleMidZ: -len * 0.07,
        axleRearZ: -len * 0.30,
        cabRearZ,
        cabFrontZ,
        cabBeltY: deckY + 0.52 * S,
        cabRoofY: deckY + 1.12 * S,
        doorFrontZ: cabFrontZ - 0.14 * S,
        doorRearZ: cabRearZ + 0.14 * S,
        doorBotY: deckY + 0.06 * S,
        outriggerFrontZ,
        outriggerRearZ,
        outriggerBoxY: 0.66 * S,
        outriggerSlideMax: 1.04 * S,
        jackDropMax: 0.34 * S,
        turretZ,
        slewTopY: deckY + 0.22 * S,
        rSlew: 0.62 * S,
        boomPivotLocalY: 1.24 * S,
        boomPivotLocalZ: -0.44 * S,
        boomOuterLen: 3.15 * S,
        boomInnerLen: 2.35 * S,
        boomTeleMax: 1.45 * S,
        rSheave: 0.18 * S,
        outriggerDeploy,
        hasCounterweight
    });

    const matBody = makeMat('mat_crane_body', 'primary_surface', {
        color: pal.body, roughness: 0.28, metalness: 0.14, hdrClearcoat: 0.65, weathering: 'subtle'
    });
    const matChassis = makeMat('mat_crane_chassis', 'secondary_trim', {
        color: pal.accent, roughness: 0.54, metalness: 0.38, hdrMetalness: 0.72, microKind: 'panel_lines'
    });
    const matTrim = makeMat('mat_crane_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.68, metalness: 0.18, microKind: 'panel_lines'
    });
    const matTire = makeMat('mat_crane_tire', 'secondary_trim', {
        color: '#1E2228', roughness: 0.88, metalness: 0.02, microKind: 'rubber', aoAxis: 'radial_x'
    });
    const matRim = makeMat('mat_crane_rim', 'metal_hardware', {
        color: pal.rim, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, aoAxis: 'radial_x'
    });
    const matRotor = makeMat('mat_crane_rotor', 'metal_hardware', {
        color: '#6C7582', roughness: 0.34, metalness: 0.54, hdrMetalness: 0.84, aoAxis: 'radial_x'
    });
    const matCaliper = makeMat('mat_crane_caliper', 'primary_surface', {
        color: pal.caliper, roughness: 0.28, metalness: 0.22, aoAxis: 'radial_x'
    });
    const matChrome = makeMat('mat_crane_chrome', 'metal_hardware', {
        color: '#DCE4EC', roughness: 0.16, metalness: 0.58, hdrMetalness: 0.94
    });
    const matSteel = makeMat('mat_crane_steel', 'metal_hardware', {
        color: '#8893A0', roughness: 0.30, metalness: 0.54, hdrMetalness: 0.88
    });
    const matGlass = makeMat('mat_crane_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.08, metalness: 0.14, transparent: true, opacity: 0.52, side: THREE.FrontSide, depthWrite: false
    });
    const matHeadlight = makeMat('mat_crane_headlight', 'emissive_core', {
        color: headHex, roughness: 0.12, metalness: 0.05,
        emissive: headHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: headHex, dayEmissiveIntensity: 0.28, nightEmissive: headHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matBeacon = makeMat('mat_crane_beacon', 'emissive_core', {
        color: beaconHex, roughness: 0.14, metalness: 0.06,
        emissive: beaconHex, emissiveIntensity: nightMode ? 1.65 : 0.42,
        dayEmissive: beaconHex, dayEmissiveIntensity: 0.42, nightEmissive: beaconHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });
    const matTaillight = makeMat('mat_crane_taillight', 'emissive_core', {
        color: '#FF2A3C', roughness: 0.14, metalness: 0.05,
        emissive: '#FF2A3C', emissiveIntensity: nightMode ? 1.45 : 0.24,
        dayEmissive: '#FF2A3C', dayEmissiveIntensity: 0.24, nightEmissive: '#FF2A3C', nightEmissiveIntensity: 1.45, nightUseAccent: false
    });

    const decalHazard = makeCanvasDecal('decal_crane_hazard', (ctx, w, h) => {
        ctx.fillStyle = '#F2B824';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#1B1F26';
        const stripeW = w * 0.14;
        for (let x = -h; x < w + h; x += stripeW * 2) {
            ctx.beginPath();
            ctx.moveTo(x, h);
            ctx.lineTo(x + stripeW, h);
            ctx.lineTo(x + stripeW + h * 0.85, 0);
            ctx.lineTo(x + h * 0.85, 0);
            ctx.closePath();
            ctx.fill();
        }
        ctx.strokeStyle = '#14181F';
        ctx.lineWidth = Math.max(4, h * 0.08);
        ctx.strokeRect(4, 4, w - 8, h - 8);
    }, { width: 512, height: 128, roughness: 0.42, metalness: 0.08, transparent: false });

    const decalBoomLivery = makeCanvasDecal('decal_boom_livery', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#1E232B';
        ctx.fillRect(0, h * 0.16, w, h * 0.68);
        ctx.fillStyle = '#F2B824';
        ctx.fillRect(0, h * 0.16, w, h * 0.10);
        ctx.fillRect(0, h * 0.74, w, h * 0.10);
        ctx.fillStyle = '#F6F9FC';
        ctx.font = `bold ${Math.round(h * 0.34)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('HEAVY LIFT 80T', w * 0.5, h * 0.50, w * 0.88);
    }, { width: 512, height: 128, roughness: 0.36, metalness: 0.10 });

    const decalBallast = makeCanvasDecal('decal_ballast_spec', (ctx, w, h) => {
        ctx.fillStyle = '#252A33';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#E8A825';
        ctx.fillRect(10, 10, w - 20, h * 0.18);
        ctx.fillRect(10, h * 0.78, w - 20, h * 0.12);
        ctx.fillStyle = '#EEF5FB';
        ctx.font = `bold ${Math.round(h * 0.24)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('24.0t COUNTERWEIGHT', w * 0.5, h * 0.52, w * 0.86);
    }, { width: 512, height: 256, roughness: 0.48, metalness: 0.14, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.safety_yellow;
        const bx = rHex(applied.accentColor, p.beacon);
        const hx = rHex(applied.accentColor, p.head);
        if (matByName.mat_crane_body) matByName.mat_crane_body.color.set(p.body);
        if (matByName.mat_crane_chassis) matByName.mat_crane_chassis.color.set(p.accent);
        if (matByName.mat_crane_trim) matByName.mat_crane_trim.color.set(p.trim);
        if (matByName.mat_crane_rim) matByName.mat_crane_rim.color.set(p.rim);
        if (matByName.mat_crane_caliper) matByName.mat_crane_caliper.color.set(p.caliper);
        if (matByName.mat_crane_beacon) {
            matByName.mat_crane_beacon.color.set(bx);
            setDayEmissive(matByName.mat_crane_beacon, bx, 0.42);
            setNightEmissive(matByName.mat_crane_beacon, bx, 1.65);
        }
        if (matByName.mat_crane_headlight) {
            matByName.mat_crane_headlight.color.set(hx);
            setDayEmissive(matByName.mat_crane_headlight, hx, 0.28);
            setNightEmissive(matByName.mat_crane_headlight, hx, 1.55);
        }
    });

    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, 0, 0], {
        role: 'vehicle_chassis', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-4, 4], z: [-4, 4] }
    }));

    const lowerChassisGeo = makeWheelWellChassis({
        length: L.length,
        width: L.width,
        groundClearance: L.groundClearance,
        beltlineY: L.deckY,
        hoodSlopeDrop: 0.04 * S,
        trunkSlopeDrop: 0.02 * S,
        hoodLength: 0.35 * S,
        trunkLength: 0.30 * S,
        bevel: 0.025 * S,
        axles: [
            { z: L.axleFrontZ, wheelRadius: L.rWheel, clearance: 0.062 * S, tireWidth: L.tireW },
            { z: L.axleMidZ, wheelRadius: L.rWheel, clearance: 0.062 * S, tireWidth: L.tireW },
            { z: L.axleRearZ, wheelRadius: L.rWheel, clearance: 0.062 * S, tireWidth: L.tireW }
        ]
    });
    const lowerChassisMesh = markNamedPart(makeMesh('carrier_lower_chassis', lowerChassisGeo, matChassis));
    chassisPivot.add(lowerChassisMesh);
    lowerChassisGeo.dispose();

    const deckPlate = makeMesh('carrier_deck_plate', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.96, 0.08 * S, L.length * 0.96, 0.016 * S, 2, 2.5)), matTrim);
    deckPlate.position.set(0, L.deckY - 0.01 * S, 0);
    chassisPivot.add(deckPlate);

    const frontBumper = makeMesh('front_bumper', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 1.03, 0.28 * S, 0.26 * S, 0.022 * S, 2, 2.6)), matChassis);
    frontBumper.position.set(0, L.groundClearance + 0.16 * S, L.length * 0.5 + 0.04 * S);
    const rearBumper = makeMesh('rear_bumper', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 1.02, 0.24 * S, 0.22 * S, 0.020 * S, 2, 2.6)), matChassis);
    rearBumper.position.set(0, L.groundClearance + 0.18 * S, -L.length * 0.5 - 0.03 * S);
    chassisPivot.add(frontBumper, rearBumper);

    mountSurfaceDecal('decal_front_bumper_hazard', frontBumper, decalHazard, [L.width * 0.62, 0.16 * S], { face: '+z', surfaceOffset: 0.0045 });
    mountSurfaceDecal('decal_rear_bumper_hazard', rearBumper, decalHazard, [L.width * 0.62, 0.14 * S], { face: '-z', surfaceOffset: 0.0045 });

    const cabLen = L.cabFrontZ - L.cabRearZ;
    const cabCenterZ = (L.cabFrontZ + L.cabRearZ) * 0.5;
    const cabLowerH = L.cabBeltY - L.deckY + 0.04 * S;
    const cabBase = markNamedPart(makeMesh('carrier_cab_lower', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.94, cabLowerH, cabLen, 0.035 * S, 2, 2.5)), matBody));
    cabBase.position.set(0, L.deckY + cabLowerH * 0.5 - 0.02 * S, cabCenterZ);
    chassisPivot.add(cabBase);

    const frontGrille = makeMesh('carrier_front_grille', makeRecessedPanel(L.width * 0.66, 0.32 * S, 0.08 * S, 0.026 * S, 0.045 * S, 0.008 * S), matChassis);
    frontGrille.position.set(0, L.deckY + 0.26 * S, L.cabFrontZ + 0.01 * S);
    chassisPivot.add(frontGrille);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const hlBezel = makeMesh(`headlight_bezel_${tag}`, makeRecessedPanel(0.28 * S, 0.16 * S, 0.07 * S, 0.020 * S, 0.032 * S, 0.006 * S), matChassis);
        hlBezel.position.set(sgn * 0.74 * S, L.groundClearance + 0.19 * S, L.length * 0.5 + 0.15 * S);
        const hlLens = makeMesh(`headlight_lens_${tag}`, makeRoundedBox(0.21 * S, 0.10 * S, 0.024 * S, 0.008 * S, 1, 2.8), matHeadlight, false);
        hlLens.position.set(sgn * 0.74 * S, L.groundClearance + 0.19 * S, L.length * 0.5 + 0.175 * S);

        const tlBezel = makeMesh(`taillight_bezel_${tag}`, makeRecessedPanel(0.26 * S, 0.14 * S, 0.06 * S, 0.018 * S, 0.028 * S, 0.006 * S), matChassis);
        tlBezel.rotation.y = Math.PI;
        tlBezel.position.set(sgn * 0.76 * S, L.groundClearance + 0.20 * S, -L.length * 0.5 - 0.12 * S);
        const tlLens = makeMesh(`taillight_lens_${tag}`, makeRoundedBox(0.19 * S, 0.085 * S, 0.022 * S, 0.007 * S, 1, 2.8), matTaillight, false);
        tlLens.position.set(sgn * 0.76 * S, L.groundClearance + 0.20 * S, -L.length * 0.5 - 0.142 * S);

        const cabStep = makeMesh(`cab_step_${tag}`, makeRoundedBox(0.14 * S, 0.05 * S, 0.42 * S, 0.010 * S, 1, 2.6), matSteel);
        cabStep.position.set(sgn * (L.width * 0.5 + 0.04 * S), L.deckY - 0.14 * S, cabCenterZ);
        chassisPivot.add(hlBezel, hlLens, tlBezel, tlLens, cabStep);
    }

    const gh = buildVehicleGreenhouse('carrier_cab_gh', chassisPivot, {
        scale: S,
        beltlineY: L.cabBeltY,
        roofY: L.cabRoofY,
        cabinHalfW: L.width * 0.46,
        roofHalfW: L.width * 0.41,
        frontBotZ: L.cabFrontZ - 0.04 * S,
        frontTopZ: L.cabFrontZ - 0.24 * S,
        rearBotZ: L.cabRearZ + 0.04 * S,
        rearTopZ: L.cabRearZ + 0.14 * S,
        openableFrontDoors: true,
        doorFrontZ: L.doorFrontZ,
        doorRearZ: L.doorRearZ
    }, { body: matBody, trim: matChassis, glass: matGlass });

    for (const side of ['l', 'r']) {
        const door = buildArticulatedVehicleDoor(side, chassisPivot, {
            scale: S,
            greenhouse: gh,
            doorFrontZ: L.doorFrontZ,
            doorRearZ: L.doorRearZ,
            doorBotY: L.doorBotY,
            beltlineY: L.cabBeltY,
            bodyHalfW: L.width * 0.47,
            openAmount: 0.0
        }, { body: matBody, trim: matChassis, interior: matTrim, glass: matGlass });
        buildVehicleSideMirror(side, door, { body: matBody, trim: matChassis, glass: matGlass }, { scale: S });
    }

    const interior = buildVehicleInterior(chassisPivot, {
        scale: S,
        width: L.width * 0.92,
        groundClearance: L.deckY,
        beltlineY: L.cabBeltY,
        doorFrontZ: L.doorFrontZ,
        seatZ: cabCenterZ - 0.08 * S,
        hudColor: beaconHex
    }, { trim: matChassis, interior: matTrim });

    const beaconGeo = makeLatheProfile([[0, 0], [0.065 * S, 0], [0.062 * S, 0.095 * S], [0.044 * S, 0.125 * S], [0, 0.132 * S]], 12);
    for (const sgn of [-1, 1]) {
        const bBase = makeMesh(`cab_beacon_base_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.15 * S, 0.045 * S, 0.15 * S, 0.012 * S, 1, 2.5), matChassis);
        bBase.position.set(sgn * 0.62 * S, L.cabRoofY + 0.025 * S, cabCenterZ + 0.16 * S);
        const bDome = makeMesh(`cab_beacon_dome_${sgn > 0 ? 'l' : 'r'}`, beaconGeo, matBeacon, false);
        bDome.position.set(sgn * 0.62 * S, L.cabRoofY + 0.045 * S, cabCenterZ + 0.16 * S);
        chassisPivot.add(bBase, bDome);
    }
    beaconGeo.dispose();

    // 6x6 Heavy Carrier Wheels & Axles
    const flareGeo = new THREE.TorusGeometry(L.rWheel + 0.062 * S, 0.042 * S, 6, 14, Math.PI);
    flareGeo.rotateY(Math.PI * 0.5);
    const axleDefs = [
        ['f', L.axleFrontZ, true],
        ['m', L.axleMidZ, false],
        ['r', L.axleRearZ, false]
    ];
    for (const [axleTag, zPos, canSteer] of axleDefs) {
        makeStrutBetween(`axle_shaft_${axleTag}`, [-L.trackHalfW, L.rWheel, zPos], [L.trackHalfW, L.rWheel, zPos], 0.056 * S, matChassis, { parent: chassisPivot });
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const flare = makeMesh(`fender_flare_${axleTag}${side}`, flareGeo, matChassis);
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

    // 4 Articulated Hydraulic Outrigger Stabilizer Legs (Front & Rear Transverse Boxes)
    const beamSlide = L.outriggerDeploy * L.outriggerSlideMax;
    const jackDrop = L.outriggerDeploy * L.jackDropMax;
    const padRadius = 0.24 * S;
    const padThick = 0.065 * S;
    const padOctPts = [];
    for (let i = 0; i < 8; i++) {
        const ang = (i / 8) * Math.PI * 2 + Math.PI / 8;
        padOctPts.push([Math.cos(ang) * padRadius, Math.sin(ang) * padRadius]);
    }
    const padGeo = makeBeveledExtrude(padOctPts, padThick, 0.012 * S, { axis: 'y', bevelSegments: 2 });
    const jackHousingGeo = makeLatheProfile([
        [0, 0], [0.115 * S, 0], [0.115 * S, 0.46 * S], [0.135 * S, 0.49 * S],
        [0.135 * S, 0.58 * S], [0.095 * S, 0.62 * S], [0, 0.62 * S]
    ], 12);
    const jackRodGeo = makeLatheProfile([
        [0, 0], [0.062 * S, 0], [0.062 * S, 0.42 * S], [0, 0.42 * S]
    ], 12);

    const outriggerRows = [
        ['f', L.outriggerFrontZ],
        ['r', L.outriggerRearZ]
    ];
    for (const [rowTag, zPos] of outriggerRows) {
        const boxHousing = markNamedPart(makeMesh(`outrigger_box_${rowTag}`, bakeConvexEdgeHighlight(makeRoundedBox(L.width * 1.06, 0.34 * S, 0.32 * S, 0.020 * S, 2, 2.5)), matChassis));
        boxHousing.position.set(0, L.outriggerBoxY, zPos);
        chassisPivot.add(boxHousing);

        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const idTag = `${rowTag}${side}`;
            const beamPivot = markNamedPart(mountPivotAtLocal(`outrigger_${idTag}_beam_pivot`, chassisPivot, [sgn * (L.width * 0.48), L.outriggerBoxY, zPos], {
                role: 'outrigger_beam_slide',
                kind: 'prismatic_slide',
                axes: ['x'],
                limitsMeters: { x: sgn > 0 ? [0, L.outriggerSlideMax] : [-L.outriggerSlideMax, 0] },
                defaultOpenRatio: L.outriggerDeploy
            }));
            const beamOffset = makeOffsetGroup(beamPivot, `outrigger_${idTag}_beam_offset`, { pos: [sgn * beamSlide, 0, 0] });

            const beamLen = 1.24 * S;
            const beamMesh = makeMesh(`outrigger_${idTag}_beam`, bakeConvexEdgeHighlight(makeRoundedBox(beamLen, 0.24 * S, 0.22 * S, 0.018 * S, 2, 2.6)), matBody);
            beamMesh.position.set(-sgn * (beamLen * 0.5 - 0.14 * S), 0, 0);
            beamOffset.add(beamMesh);

            mountSurfaceDecal(`decal_outrigger_${idTag}`, beamMesh, decalHazard, [beamLen * 0.58, 0.14 * S], { face: '+z', surfaceOffset: 0.0045 });

            const beamCollar = makeMesh(`outrigger_${idTag}_collar`, makeRoundedBox(0.28 * S, 0.30 * S, 0.28 * S, 0.016 * S, 2, 2.5), matChassis);
            beamCollar.position.set(sgn * 0.08 * S, 0, 0);
            beamOffset.add(beamCollar);

            const jackHousing = makeMesh(`outrigger_${idTag}_jack_cyl`, jackHousingGeo, matBody);
            jackHousing.position.set(sgn * 0.14 * S, -0.24 * S, 0);
            beamOffset.add(jackHousing);

            const jackCap = makeMesh(`outrigger_${idTag}_jack_cap`, makeRoundedBox(0.16 * S, 0.08 * S, 0.16 * S, 0.012 * S, 1, 2.5), matSteel);
            jackCap.position.set(sgn * 0.14 * S, 0.39 * S, 0);
            beamOffset.add(jackCap);

            const jackPivot = markNamedPart(mountPivotAtLocal(`outrigger_${idTag}_jack_pivot`, beamOffset, [sgn * 0.14 * S, -0.26 * S, 0], {
                role: 'outrigger_jack_slide',
                kind: 'prismatic_slide',
                axes: ['y'],
                limitsMeters: { y: [-L.jackDropMax, 0] },
                defaultOpenRatio: L.outriggerDeploy
            }));
            const jackOffset = makeOffsetGroup(jackPivot, `outrigger_${idTag}_jack_offset`, { pos: [0, -jackDrop, 0] });

            const rodMesh = makeMesh(`outrigger_${idTag}_jack_rod`, jackRodGeo, matChrome);
            rodMesh.position.set(0, -0.04 * S, 0);
            const padMesh = makeMesh(`outrigger_${idTag}_pad`, padGeo, matChassis);
            padMesh.position.set(0, -0.056 * S, 0);
            const padPlate = makeMesh(`outrigger_${idTag}_pad_plate`, makeRoundedBox(0.32 * S, 0.026 * S, 0.32 * S, 0.008 * S, 1, 2.6), matBody);
            padPlate.position.set(0, -0.014 * S, 0);
            jackOffset.add(rodMesh, padMesh, padPlate);
        }
    }
    padGeo.dispose();
    jackHousingGeo.dispose();
    jackRodGeo.dispose();

    // Slew Ring Pedestal & 360-deg Rotating Crane Superstructure
    const slewPedestalH = 0.24 * S;
    const slewPedGeo = makeLatheProfile([
        [0, 0], [L.rSlew * 1.12, 0], [L.rSlew * 1.06, slewPedestalH * 0.35],
        [L.rSlew * 0.96, slewPedestalH * 0.85], [L.rSlew * 1.02, slewPedestalH], [0, slewPedestalH]
    ], 20);
    const slewPedestal = markNamedPart(makeMesh('slew_ring_pedestal', slewPedGeo, matChassis));
    slewPedestal.position.set(0, L.deckY - 0.02 * S, L.turretZ);
    chassisPivot.add(slewPedestal);
    slewPedGeo.dispose();

    const slewGearPts = makeCogPoints(22, L.rSlew * 1.04, L.rSlew * 0.92, 0.48);
    const slewGearGeo = makeBeveledExtrude(slewGearPts, 0.09 * S, 0.008 * S, { axis: 'y', bevelSegments: 1 });
    const slewGear = makeMesh('slew_ring_gear', slewGearGeo, matSteel);
    slewGear.position.set(0, L.deckY + 0.14 * S, L.turretZ);
    chassisPivot.add(slewGear);
    slewGearGeo.dispose();

    const turretPivot = markNamedPart(mountPivotAtLocal('turret_pivot', chassisPivot, [0, L.slewTopY, L.turretZ], {
        role: 'turret_yaw', order: 'YXZ', axes: ['y'], limitsDeg: { y: [-180, 180] }
    }));

    // Partitioned Superstructure Lanes (Zero Intersection)
    const turretDeck = markNamedPart(makeMesh('turret_deck_base', bakeConvexEdgeHighlight(makeRoundedBox(1.88 * S, 0.22 * S, 2.08 * S, 0.028 * S, 2, 2.5)), matChassis));
    turretDeck.position.set(0.06 * S, 0.11 * S, -0.14 * S);
    turretPivot.add(turretDeck);

    // Rear Engine Cowling (Right-Center Lane)
    const engineHood = makeMesh('turret_engine_cowling', bakeConvexEdgeHighlight(makeRoundedBox(1.06 * S, 0.72 * S, 1.04 * S, 0.040 * S, 2, 2.4)), matBody);
    engineHood.position.set(-0.34 * S, 0.56 * S, -0.58 * S);
    const hoodVent = makeMesh('turret_engine_vent', makeRecessedPanel(0.08 * S, 0.42 * S, 0.64 * S, 0.024 * S, 0.036 * S, 0.008 * S, { upAxis: '-x' }), matChassis);
    hoodVent.position.set(-0.86 * S, 0.56 * S, -0.58 * S);
    turretPivot.add(engineHood, hoodVent);

    const exhaustPipeGeo = makeLatheProfile([[0, 0], [0.052 * S, 0], [0.052 * S, 0.78 * S], [0.042 * S, 0.84 * S], [0, 0.84 * S]], 10);
    const exhaustStack = makeMesh('turret_exhaust_stack', exhaustPipeGeo, matSteel);
    exhaustStack.position.set(-0.74 * S, 0.88 * S, -0.82 * S);
    turretPivot.add(exhaustStack);
    exhaustPipeGeo.dispose();

    // Left-Lane Crane Operator Booth (Clear of Boom Foot)
    const opCabFloor = makeMesh('operator_cab_base', bakeConvexEdgeHighlight(makeRoundedBox(0.68 * S, 0.48 * S, 1.06 * S, 0.028 * S, 2, 2.5)), matBody);
    opCabFloor.position.set(0.66 * S, 0.44 * S, 0.24 * S);
    const opCabRoof = makeMesh('operator_cab_roof', bakeConvexEdgeHighlight(makeRoundedBox(0.70 * S, 0.10 * S, 1.02 * S, 0.022 * S, 2, 2.5)), matBody);
    opCabRoof.position.set(0.66 * S, 1.38 * S, 0.22 * S);
    const opCabGlass = makeMesh('operator_cab_glass', makeRoundedBox(0.62 * S, 0.68 * S, 0.94 * S, 0.020 * S, 2, 2.6), matGlass, false);
    opCabGlass.position.set(0.66 * S, 1.00 * S, 0.24 * S);
    const opSeat = makeMesh('operator_seat', makeRoundedBox(0.36 * S, 0.42 * S, 0.34 * S, 0.03 * S, 2, 2.5), matChassis);
    opSeat.position.set(0.66 * S, 0.86 * S, 0.12 * S);
    const opWorkLight = makeMesh('operator_work_light', makeRoundedBox(0.24 * S, 0.09 * S, 0.08 * S, 0.012 * S, 1, 2.6), matHeadlight, false);
    opWorkLight.position.set(0.66 * S, 1.46 * S, 0.68 * S);
    turretPivot.add(opCabFloor, opCabRoof, opCabGlass, opSeat, opWorkLight);

    for (const [px, pz] of [[0.36, 0.68], [0.96, 0.68], [0.36, -0.22], [0.96, -0.22]]) {
        makeStrutBetween(`op_cab_pillar_${px > 0.5 ? 'l' : 'r'}_${pz > 0 ? 'f' : 'r'}`, [px * S, 0.66 * S, pz * S], [px * S, 1.36 * S, pz * S], 0.032 * S, matChassis, { parent: turretPivot });
    }

    // Optional Rear Counterweight Ballast Stack (Structure Knob)
    if (L.hasCounterweight) {
        const cwBlock = markNamedPart(makeMesh('turret_counterweight', bakeConvexEdgeHighlight(makeRoundedBox(1.86 * S, 0.68 * S, 0.52 * S, 0.036 * S, 2, 2.5)), matChassis));
        cwBlock.position.set(0.02 * S, 0.58 * S, -1.32 * S);
        const cwCap = makeMesh('turret_counterweight_cap', bakeConvexEdgeHighlight(makeRoundedBox(1.76 * S, 0.14 * S, 0.44 * S, 0.022 * S, 2, 2.5)), matBody);
        cwCap.position.set(0.02 * S, 0.96 * S, -1.32 * S);
        turretPivot.add(cwBlock, cwCap);
        mountSurfaceDecal('decal_counterweight', cwBlock, decalBallast, [1.28 * S, 0.46 * S], { face: '-z', surfaceOffset: 0.0045 });

        for (const sgn of [-1, 1]) {
            const lug = makeMesh(`cw_lift_lug_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.08 * S, 0.16 * S, 0.14 * S, 0.012 * S, 1, 2.5), matSteel);
            lug.position.set(sgn * 0.66 * S, 1.08 * S, -1.32 * S);
            turretPivot.add(lug);
        }
    }

    // Twin Boom Gantry Cheeks (Center Lane)
    for (const sgn of [-1, 1]) {
        const cheek = makeMesh(`boom_gantry_cheek_${sgn > 0 ? 'l' : 'r'}`, bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 1.18 * S, 0.72 * S, 0.022 * S, 2, 2.5)), matBody);
        cheek.position.set(sgn * 0.24 * S, 0.76 * S, L.boomPivotLocalZ + 0.04 * S);
        turretPivot.add(cheek);
    }
    makeStrutBetween('boom_trunnion_pin', [-0.34 * S, L.boomPivotLocalY, L.boomPivotLocalZ], [0.34 * S, L.boomPivotLocalY, L.boomPivotLocalZ], 0.068 * S, matChrome, { parent: turretPivot });

    // Articulated Luffing Boom & Telescoping Stage
    const boomPivot = markNamedPart(mountPivotAtLocal('boom_pivot', turretPivot, [0, L.boomPivotLocalY, L.boomPivotLocalZ], {
        role: 'boom_pitch', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-68, 4] }
    }));
    const boomPitchRad = -(0.10 + L.outriggerDeploy * 0.44);
    const boomOffset = makeOffsetGroup(boomPivot, 'boom_offset', { rot: [boomPitchRad, 0, 0] });

    const boomOuter = markNamedPart(makeMesh('boom_outer_stage', bakeConvexEdgeHighlight(makeRoundedBox(0.36 * S, 0.40 * S, L.boomOuterLen, 0.028 * S, 2, 2.6)), matBody));
    boomOuter.position.set(0, 0, L.boomOuterLen * 0.5 - 0.18 * S);
    const boomCollar = makeMesh('boom_outer_collar', bakeConvexEdgeHighlight(makeRoundedBox(0.42 * S, 0.46 * S, 0.24 * S, 0.020 * S, 2, 2.5)), matChassis);
    boomCollar.position.set(0, 0, L.boomOuterLen - 0.24 * S);
    boomOffset.add(boomOuter, boomCollar);

    mountSurfaceDecal('decal_boom_livery_l', boomOuter, decalBoomLivery, [L.boomOuterLen * 0.62, 0.24 * S], { face: '+x', surfaceOffset: 0.0045 });
    mountSurfaceDecal('decal_boom_livery_r', boomOuter, decalBoomLivery, [L.boomOuterLen * 0.62, 0.24 * S], { face: '-x', surfaceOffset: 0.0045 });

    // Dual Telescoping Hydraulic Luffing Pistons (look_at_pair Contract)
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        buildTelescopingPiston(
            `boom_luff_piston_${side}`,
            turretPivot,
            [sgn * 0.25 * S, 0.38 * S, 0.42 * S],
            boomOffset,
            [sgn * 0.25 * S, -0.16 * S, 1.32 * S],
            [0.064 * S, 0.038 * S],
            { cylinder: matChassis, rod: matChrome },
            { maxStrokeRatio: 2.2 }
        );
    }

    // Telescoping Inner Boom Stage (Prismatic Slide)
    const boomTelePivot = markNamedPart(mountPivotAtLocal('boom_tele_pivot', boomOffset, [0, 0, L.boomOuterLen - 0.22 * S], {
        role: 'boom_telescope',
        kind: 'prismatic_slide',
        axes: ['z'],
        limitsMeters: { z: [0, L.boomTeleMax] },
        defaultOpenRatio: L.outriggerDeploy
    }));
    const teleSlide = L.outriggerDeploy * L.boomTeleMax;
    const boomTeleOffset = makeOffsetGroup(boomTelePivot, 'boom_tele_offset', { pos: [0, 0, teleSlide] });

    const boomInner = markNamedPart(makeMesh('boom_inner_stage', bakeConvexEdgeHighlight(makeRoundedBox(0.28 * S, 0.32 * S, L.boomInnerLen, 0.022 * S, 2, 2.6)), matTrim));
    boomInner.position.set(0, 0, L.boomInnerLen * 0.5 - 1.25 * S);
    const boomTipZ = L.boomInnerLen - 1.25 * S;
    const boomHead = markNamedPart(makeMesh('boom_head_block', bakeConvexEdgeHighlight(makeRoundedBox(0.36 * S, 0.42 * S, 0.44 * S, 0.024 * S, 2, 2.5)), matBody));
    boomHead.position.set(0, -0.02 * S, boomTipZ + 0.14 * S);
    boomTeleOffset.add(boomInner, boomHead);

    const sheaveGeo = makeLatheProfile([
        [0, -0.06 * S], [L.rSheave, -0.06 * S], [L.rSheave * 0.84, 0], [L.rSheave, 0.06 * S], [0, 0.06 * S]
    ], 16);
    sheaveGeo.rotateZ(Math.PI * 0.5);
    const sheaveMesh = makeMesh('boom_head_sheave', sheaveGeo, matSteel);
    sheaveMesh.position.set(0, -0.14 * S, boomTipZ + 0.34 * S);
    boomTeleOffset.add(sheaveMesh);
    sheaveGeo.dispose();

    // Hanging Hoist Hook Assembly (Counter-pitched to hang vertically)
    const hookPivot = markNamedPart(mountPivotAtLocal('hook_pivot', boomTeleOffset, [0, -0.18 * S, boomTipZ + 0.34 * S], {
        role: 'hoist_hook_swing', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-45, 45], z: [-30, 30] }
    }));
    const hookOffset = makeOffsetGroup(hookPivot, 'hook_offset', { rot: [-boomPitchRad, 0, 0] });
    const hoistDrop = (0.72 + L.outriggerDeploy * 0.45) * S;
    makeStrutBetween('hoist_cable_l', [-0.045 * S, 0.02 * S, 0], [-0.045 * S, -hoistDrop, 0], 0.014 * S, matSteel, { parent: hookOffset });
    makeStrutBetween('hoist_cable_r', [0.045 * S, 0.02 * S, 0], [0.045 * S, -hoistDrop, 0], 0.014 * S, matSteel, { parent: hookOffset });

    const hookBlock = makeMesh('hoist_hook_block', bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.30 * S, 0.16 * S, 0.022 * S, 2, 2.5)), matBody);
    hookBlock.position.set(0, -hoistDrop - 0.12 * S, 0);
    mountSurfaceDecal('decal_hook_hazard', hookBlock, decalHazard, [0.18 * S, 0.18 * S], { face: '+z', surfaceOffset: 0.0045 });

    const hookCurveGeo = makeBeveledExtrude([
        [-0.03 * S, 0], [0.03 * S, 0], [0.03 * S, -0.12 * S], [0.11 * S, -0.22 * S],
        [0.06 * S, -0.32 * S], [-0.08 * S, -0.32 * S], [-0.12 * S, -0.20 * S],
        [-0.06 * S, -0.18 * S], [-0.04 * S, -0.25 * S], [0.04 * S, -0.25 * S], [0.05 * S, -0.18 * S], [-0.03 * S, -0.12 * S]
    ], 0.055 * S, 0.010 * S, { axis: 'z', bevelSegments: 2 });
    const hookClaw = makeMesh('hoist_hook_claw', hookCurveGeo, matChassis);
    hookClaw.position.set(0, -hoistDrop - 0.25 * S, 0);
    hookOffset.add(hookBlock, hookClaw);
    hookCurveGeo.dispose();

    // Standard Sockets & Analytical Colliders
    addSocket('driver_seat', chassisPivot, interior?.driverSeatPos || [0.38 * S, L.deckY + 0.36 * S, cabCenterZ - 0.08 * S], [0, 0, 0], {
        accepts: ['character_driver']
    });
    addSocket('claw_tip', boomOffset, [0, -0.18 * S, L.boomOuterLen + teleSlide + 0.85 * S], [0, 0, 0], {
        accepts: ['prop_small', 'pickup']
    });

    addAutoCollider(lowerChassisMesh, { name: 'col_crane_carrier', type: 'box', parentNode: chassisPivot, layer: 'vehicle' });
    addCollider({
        name: 'col_crane_turret',
        type: 'box',
        parentNode: turretPivot,
        center: [0, 0.68 * S, -0.28 * S],
        halfExtents: [0.98 * S, 0.68 * S, 1.18 * S],
        layer: 'vehicle'
    });
    addCollider({
        name: 'col_crane_boom',
        type: 'box',
        parentNode: boomOffset,
        center: [0, 0, (L.boomOuterLen + teleSlide) * 0.5],
        halfExtents: [0.24 * S, 0.26 * S, (L.boomOuterLen + teleSlide) * 0.54],
        layer: 'vehicle'
    });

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
            wheelbase: Number((L.axleFrontZ - L.axleRearZ).toFixed(4))
        }
    });
}