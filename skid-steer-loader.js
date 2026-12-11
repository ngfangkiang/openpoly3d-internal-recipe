// Asset: skid_steer_loader | Pack: construction | OpenPoly3D V1.0 Recipe
// Compact wheeled skid-steer loader with ROPS/FOPS cab, articulated radial lift arms,
// coupled hydraulic cylinders (buildTelescopingPiston), toothed excavation bucket, and 512px industrial decals.

export const meta = {
    id: 'skid_steer_loader',
    name: 'Skid Steer Loader',
    pack: 'construction',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.95, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['driveable_vehicle', 'articulated_boom', 'excavation_bucket'],
    sceneTags: ['construction', 'skid_steer', 'loader', 'machinery', 'industrial', 'vehicle'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'cat_yellow', options: ['cat_yellow', 'bobcat_white', 'industrial_orange'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bucketWidth: { type: 'number', group: 'proportion', default: 1.82, min: 1.56, max: 2.12, step: 0.14 },
        hasRoofBeaconAndCage: { type: 'boolean', group: 'structure', default: true },
        boomLift: { type: 'number', group: 'state', default: 0.15, min: 0.0, max: 1.0, step: 0.15 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Site Yellow Standard',
            values: { colorway: 'cat_yellow', accentColor: '', bucketWidth: 1.82, hasRoofBeaconAndCage: true, boomLift: 0.15, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Utility White',
            values: { colorway: 'bobcat_white', accentColor: '', bucketWidth: 1.56, hasRoofBeaconAndCage: false, boomLift: 0.0, nightMode: false, scale: 0.9 }
        },
        grand_max: {
            label: 'Heavy Bucket High Lift',
            values: { colorway: 'cat_yellow', accentColor: '', bucketWidth: 2.12, hasRoofBeaconAndCage: true, boomLift: 0.75, nightMode: false, scale: 1.1 }
        },
        night_or_state: {
            label: 'Night Shift Orange',
            values: { colorway: 'industrial_orange', accentColor: '#FF9E2C', bucketWidth: 1.96, hasRoofBeaconAndCage: true, boomLift: 0.45, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Open Cab Dump Ready',
            values: { colorway: 'bobcat_white', accentColor: '#00E5FF', bucketWidth: 1.70, hasRoofBeaconAndCage: false, boomLift: 0.60, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['construction_dump_truck', 'hydraulic_excavator', 'site_barricade_kit', 'construction_hard_hat_worker'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeWheelWellChassis, buildVehicleWheel, buildTelescopingPiston,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['cat_yellow', 'bobcat_white', 'industrial_orange'], 'cat_yellow');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bucketWidth = clamp(options.bucketWidth, 1.56, 2.12, 1.82);
    const hasRoofBeaconAndCage = options.hasRoofBeaconAndCage !== undefined ? Boolean(options.hasRoofBeaconAndCage) : true;
    const boomLift = clamp(options.boomLift, 0.0, 1.0, 0.15);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, bucketWidth, hasRoofBeaconAndCage, boomLift, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: '16A_wheeled_aircraft', rigClass: 'wheeled_vehicle',
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        cat_yellow: {
            body: '#E8A817', secondary: '#262B33', rim: '#D89B14',
            caliper: '#C93B4B', seat: '#2D323B', beacon: '#FF9E2C', workLight: '#FFF2CC'
        },
        bobcat_white: {
            body: '#EEF2F6', secondary: '#242931', rim: '#D94B2B',
            caliper: '#E0532A', seat: '#2A2F38', beacon: '#FF9E2C', workLight: '#E8F7FF'
        },
        industrial_orange: {
            body: '#DF5A20', secondary: '#22272F', rim: '#4A525E',
            caliper: '#E8A817', seat: '#2B3038', beacon: '#FF9E2C', workLight: '#FFF2CC'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.cat_yellow;
    const beaconHex = resolveHex(accentColor, pal.beacon);
    const workLightHex = resolveHex(accentColor, pal.workLight);

    const boomLiftRad = boomLift * (42 * Math.PI / 180);
    const bucketLevelRad = boomLiftRad * 0.72;

    const L = strictLayout({
        S,
        chassisL: 2.18 * S,
        chassisW: 1.14 * S,
        groundClearance: 0.24 * S,
        beltlineY: 0.94 * S,
        rWheel: 0.42 * S,
        tireW: 0.30 * S,
        frontAxleZ: 0.58 * S,
        rearAxleZ: -0.58 * S,
        trackHalfW: 0.76 * S,
        cabW: 1.08 * S,
        cabFrontZ: 0.52 * S,
        cabRearZ: -0.46 * S,
        roofY: 1.98 * S,
        seatY: 1.08 * S,
        boomPivotX: 0.66 * S,
        boomPivotY: 1.48 * S,
        boomPivotZ: -0.96 * S,
        boomElbowZ: 2.04 * S,
        boomElbowY: -0.04 * S,
        boomTipZ: 2.24 * S,
        boomTipY: -1.14 * S,
        boomLiftRad,
        bucketLevelRad,
        bucketW: bucketWidth * S,
        bucketD: 0.74 * S,
        bucketH: 0.56 * S,
        rBeacon: 0.068 * S,
        rExhaust: 0.042 * S,
        hasRoofBeaconAndCage
    });

    const matBody = makeMat('mat_skid_body', 'primary_surface', {
        color: pal.body,
        roughness: clamp(roleProfile?.roughnessLadder?.armorOrPaint, 0.24, 0.42, 0.32),
        metalness: 0.16,
        hdrClearcoat: 0.45,
        weathering: 'subtle'
    });
    const matDarkSteel = makeMat('mat_skid_steel', 'secondary_trim', {
        color: pal.secondary,
        roughness: 0.58,
        metalness: 0.46,
        hdrMetalness: 0.78,
        microKind: 'panel_lines',
        weathering: 'subtle'
    });
    const matBucketIron = makeMat('mat_skid_bucket', 'metal_hardware', {
        color: '#343B44',
        roughness: 0.48,
        metalness: 0.54,
        hdrMetalness: 0.84,
        microKind: 'metal',
        weathering: 'subtle'
    });
    const matChrome = makeMat('mat_skid_chrome', 'metal_hardware', {
        color: '#D6DFE8',
        roughness: 0.16,
        metalness: 0.58,
        hdrMetalness: 0.92
    });
    const matTire = makeMat('mat_skid_tire', 'secondary_trim', {
        color: '#1E2229',
        roughness: 0.90,
        metalness: 0.02,
        microKind: 'rubber',
        aoAxis: 'radial_x'
    });
    const matRim = makeMat('mat_skid_rim', 'metal_hardware', {
        color: pal.rim,
        roughness: 0.30,
        metalness: 0.48,
        hdrMetalness: 0.80,
        aoAxis: 'radial_x'
    });
    const matRotor = makeMat('mat_skid_rotor', 'metal_hardware', {
        color: '#67707C',
        roughness: 0.36,
        metalness: 0.54,
        hdrMetalness: 0.86,
        aoAxis: 'radial_x'
    });
    const matCaliper = makeMat('mat_skid_caliper', 'primary_surface', {
        color: pal.caliper,
        roughness: 0.32,
        metalness: 0.22,
        aoAxis: 'radial_x'
    });
    const matSeat = makeMat('mat_skid_seat', 'cloth_accent', {
        color: pal.seat,
        roughness: 0.76,
        metalness: 0.03,
        microKind: 'leather'
    });
    const matGlass = makeMat('mat_skid_glass', 'glass_clear', {
        color: '#8FD3F4',
        roughness: 0.10,
        metalness: 0.12,
        transparent: true,
        opacity: 0.44,
        side: THREE.FrontSide,
        depthWrite: false
    });
    const matBeacon = makeMat('mat_skid_beacon', 'emissive_core', {
        color: beaconHex,
        roughness: 0.14,
        metalness: 0.06,
        emissive: beaconHex,
        emissiveIntensity: nightMode ? 1.8 : 0.45,
        dayEmissive: beaconHex,
        dayEmissiveIntensity: 0.45,
        nightEmissive: beaconHex,
        nightEmissiveIntensity: 1.8,
        nightUseAccent: true
    });
    const matWorkLight = makeMat('mat_skid_worklight', 'emissive_core', {
        color: workLightHex,
        roughness: 0.12,
        metalness: 0.05,
        emissive: workLightHex,
        emissiveIntensity: nightMode ? 1.75 : 0.25,
        dayEmissive: workLightHex,
        dayEmissiveIntensity: 0.25,
        nightEmissive: workLightHex,
        nightEmissiveIntensity: 1.75,
        nightUseAccent: true
    });
    const matTailLight = makeMat('mat_skid_taillight', 'emissive_core', {
        color: '#FF2E3B',
        roughness: 0.14,
        metalness: 0.05,
        emissive: '#FF2E3B',
        emissiveIntensity: nightMode ? 1.55 : 0.25,
        dayEmissive: '#FF2E3B',
        dayEmissiveIntensity: 0.25,
        nightEmissive: '#FF2E3B',
        nightEmissiveIntensity: 1.55,
        nightUseAccent: false
    });

    const decalRearHazard = makeCanvasDecal('decal_rear_hazard', (ctx, w, h) => {
        ctx.fillStyle = '#E8A817';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#1E2229';
        const stripeW = 48;
        for (let x = -h; x < w + h; x += stripeW * 2) {
            ctx.beginPath();
            ctx.moveTo(x, 0);
            ctx.lineTo(x + stripeW, 0);
            ctx.lineTo(x + stripeW - h * 0.65, h);
            ctx.lineTo(x - h * 0.65, h);
            ctx.closePath();
            ctx.fill();
        }
        ctx.fillStyle = 'rgba(24,28,34,0.92)';
        ctx.fillRect(w * 0.24, h * 0.20, w * 0.52, h * 0.60);
        ctx.strokeStyle = '#E8A817';
        ctx.lineWidth = 6;
        ctx.strokeRect(w * 0.24, h * 0.20, w * 0.52, h * 0.60);
        ctx.fillStyle = '#F7FAFC';
        ctx.font = 'bold 46px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('SSL-260', w * 0.5, h * 0.52, w * 0.46);
    }, { width: 512, height: 192, roughness: 0.45, metalness: 0.08 });

    const decalBoomBadge = makeCanvasDecal('decal_boom_badge', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#1E2229';
        ctx.fillRect(0, h * 0.14, w, h * 0.72);
        ctx.fillStyle = '#E8A817';
        ctx.fillRect(0, h * 0.14, w * 0.14, h * 0.72);
        ctx.fillStyle = '#FFFFFF';
        ctx.font = 'bold 54px sans-serif';
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillText('260D HEAVY', w * 0.19, h * 0.52, w * 0.76);
    }, { width: 512, height: 128, roughness: 0.42, metalness: 0.08 });

    const decalDashScreen = makeCanvasDecal('decal_cab_console', (ctx, w, h) => {
        ctx.fillStyle = '#121821';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#3A4656';
        ctx.lineWidth = 8;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = '#00E5FF';
        ctx.font = 'bold 34px monospace';
        ctx.textAlign = 'left';
        ctx.fillText('HYD 210 BAR', 32, 68, w - 64);
        ctx.fillStyle = '#FF9E2C';
        ctx.fillRect(32, 102, 280, 28);
        ctx.fillStyle = '#3AD975';
        ctx.fillRect(32, 146, 360, 28);
        ctx.fillStyle = '#D8E3EE';
        ctx.font = 'bold 28px monospace';
        ctx.fillText('RPM 2250 · TEMP OK', 32, 214, w - 64);
    }, {
        width: 512, height: 256, transparent: false, roughness: 0.20, metalness: 0.05,
        dayEmissive: '#1D4D5E', dayEmissiveIntensity: 0.35,
        nightEmissive: '#00E5FF', nightEmissiveIntensity: 1.1
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.cat_yellow;
        const bx = rHex(applied.accentColor, p.beacon);
        const wx = rHex(applied.accentColor, p.workLight);
        if (matByName.mat_skid_body) matByName.mat_skid_body.color.set(p.body);
        if (matByName.mat_skid_steel) matByName.mat_skid_steel.color.set(p.secondary);
        if (matByName.mat_skid_rim) matByName.mat_skid_rim.color.set(p.rim);
        if (matByName.mat_skid_caliper) matByName.mat_skid_caliper.color.set(p.caliper);
        if (matByName.mat_skid_beacon) {
            matByName.mat_skid_beacon.color.set(bx);
            setDayEmissive(matByName.mat_skid_beacon, bx, 0.45);
            setNightEmissive(matByName.mat_skid_beacon, bx, 1.8);
        }
        if (matByName.mat_skid_worklight) {
            matByName.mat_skid_worklight.color.set(wx);
            setDayEmissive(matByName.mat_skid_worklight, wx, 0.25);
            setNightEmissive(matByName.mat_skid_worklight, wx, 1.75);
        }
    });

    // ---- 1. Single-Root Kinematic Tree: chassis_pivot ----
    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, 0, 0], {
        role: 'vehicle_chassis', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-5, 5], z: [-5, 5] }
    }));

    const chassisGeo = makeWheelWellChassis({
        length: L.chassisL,
        width: L.chassisW,
        groundClearance: L.groundClearance,
        beltlineY: L.beltlineY,
        hoodSlopeDrop: 0.08 * S,
        trunkSlopeDrop: 0.06 * S,
        hoodLength: 0.45 * S,
        trunkLength: 0.55 * S,
        axles: [
            { z: L.frontAxleZ, wheelRadius: L.rWheel, clearance: 0.048 * S, tireWidth: L.tireW },
            { z: L.rearAxleZ, wheelRadius: L.rWheel, clearance: 0.048 * S, tireWidth: L.tireW }
        ]
    });
    const lowerTub = markNamedPart(makeMesh('skid_lower_chassis', chassisGeo, matDarkSteel));
    chassisPivot.add(lowerTub);
    chassisGeo.dispose();

    // Heavy rear engine hood & sloped upper cowling
    const rearHoodProfile = [
        [-1.08 * S, 0.88 * S],
        [-0.44 * S, 0.88 * S],
        [-0.44 * S, 1.56 * S],
        [-0.86 * S, 1.48 * S],
        [-1.12 * S, 1.24 * S],
        [-1.12 * S, 0.94 * S]
    ];
    const rearHoodGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(rearHoodProfile, L.chassisW * 0.98, 0.026 * S, { axis: 'x', cornerRadius: 0.03 * S, bevelSegments: 2 }));
    const rearHood = markNamedPart(makeMesh('rear_engine_hood', rearHoodGeo, matBody));
    chassisPivot.add(rearHood);
    rearHoodGeo.dispose();

    // Cast-iron rear counterweight bumper
    const counterweight = markNamedPart(makeMesh(
        'rear_counterweight',
        bakeConvexEdgeHighlight(makeRoundedBox(L.chassisW * 1.12, 0.44 * S, 0.24 * S, 0.035 * S, 2, 2.5)),
        matDarkSteel
    ));
    counterweight.position.set(0, 0.62 * S, -1.08 * S);
    chassisPivot.add(counterweight);
    mountSurfaceDecal('rear_hazard_decal', counterweight, decalRearHazard, [0.84 * S, 0.28 * S], {
        face: '-z', surfaceOffset: 0.005 * S, conformToSurface: 'auto'
    });

    // Recessed rear radiator grille & side engine cooling louvers
    const rearGrille = makeMesh('rear_radiator_grille', makeRecessedPanel(0.76 * S, 0.34 * S, 0.08 * S, 0.028 * S, 0.045 * S, 0.008 * S), matDarkSteel);
    rearGrille.rotation.y = Math.PI;
    rearGrille.position.set(0, 1.18 * S, -1.11 * S);
    chassisPivot.add(rearGrille);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const sideVent = makeMesh(
            `engine_vent_${tag}`,
            makeRecessedPanel(0.06 * S, 0.28 * S, 0.46 * S, 0.022 * S, 0.03 * S, 0.006 * S, { upAxis: sgn > 0 ? '+x' : '-x' }),
            matDarkSteel
        );
        sideVent.position.set(sgn * (L.chassisW * 0.49), 1.20 * S, -0.76 * S);
        chassisPivot.add(sideVent);
    }

    // Macro Asymmetric Details: Left vertical exhaust stack + Right hydraulic oil cap & rear tow shackle
    const exhaustGeo = makeLatheProfile([
        [0, 0],
        [L.rExhaust * 1.35, 0],
        [L.rExhaust * 1.35, 0.06 * S],
        [L.rExhaust, 0.09 * S],
        [L.rExhaust, 0.44 * S],
        [L.rExhaust * 1.18, 0.46 * S],
        [L.rExhaust * 1.18, 0.50 * S],
        [0, 0.50 * S]
    ], 12);
    const exhaustStack = markNamedPart(makeMesh('rear_exhaust_stack', exhaustGeo, matDarkSteel));
    exhaustStack.position.set(0.36 * S, 1.44 * S, -0.82 * S);
    chassisPivot.add(exhaustStack);
    exhaustGeo.dispose();

    const airCleaner = makeMesh(
        'engine_air_cleaner',
        bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.14 * S, 0.28 * S, 0.028 * S, 2, 2.4)),
        matDarkSteel
    );
    airCleaner.position.set(-0.32 * S, 1.50 * S, -0.74 * S);
    chassisPivot.add(airCleaner);

    const hydCapGeo = makeLatheProfile([[0, 0], [0.045 * S, 0], [0.045 * S, 0.045 * S], [0.036 * S, 0.055 * S], [0, 0.055 * S]], 10);
    const hydCap = makeMesh('hydraulic_fill_cap', hydCapGeo, matChrome);
    hydCap.position.set(-0.34 * S, 1.56 * S, -0.56 * S);
    chassisPivot.add(hydCap);
    hydCapGeo.dispose();

    const towShackle = makeMesh('rear_tow_shackle', makeRoundedBox(0.14 * S, 0.10 * S, 0.12 * S, 0.02 * S, 2, 2.4), matBucketIron);
    towShackle.position.set(-0.38 * S, 0.46 * S, -1.20 * S);
    chassisPivot.add(towShackle);

    // Front entry step plate & nose toe-kick
    const frontStep = makeMesh('front_entry_step', bakeConvexEdgeHighlight(makeRoundedBox(0.76 * S, 0.07 * S, 0.22 * S, 0.015 * S, 2, 2.5)), matBucketIron);
    frontStep.position.set(0, L.groundClearance + 0.12 * S, 1.04 * S);
    chassisPivot.add(frontStep);

    // ---- 2. ROPS / FOPS Operator Cab & Interior ----
    const cabGroup = chassisPivot;
    const cabFloor = makeMesh('cab_floor_pan', makeRoundedBox(L.cabW * 0.94, 0.07 * S, 0.98 * S, 0.015 * S, 2, 2.4), matDarkSteel);
    cabFloor.position.set(0, L.beltlineY - 0.02 * S, 0.04 * S);
    cabGroup.add(cabFloor);

    const cabHalfW = L.cabW * 0.5;
    const roofHalfW = L.cabW * 0.46;
    const rPillar = 0.038 * S;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        // Front A-pillar
        makeStrutBetween(`rops_front_pillar_${tag}`, [sgn * (cabHalfW - rPillar), L.beltlineY - 0.02 * S, L.cabFrontZ], [sgn * (roofHalfW - rPillar), L.roofY - 0.04 * S, L.cabFrontZ - 0.14 * S], rPillar, matDarkSteel, { embed: 0.02 * S, parent: cabGroup });
        // Rear B-pillar
        makeStrutBetween(`rops_rear_pillar_${tag}`, [sgn * (cabHalfW - rPillar), L.beltlineY - 0.02 * S, L.cabRearZ], [sgn * (roofHalfW - rPillar), L.roofY - 0.04 * S, L.cabRearZ + 0.04 * S], rPillar * 1.15, matDarkSteel, { embed: 0.02 * S, parent: cabGroup });
        // Upper side roof rail
        makeStrutBetween(`rops_roof_rail_${tag}`, [sgn * (roofHalfW - rPillar), L.roofY - 0.04 * S, L.cabRearZ + 0.04 * S], [sgn * (roofHalfW - rPillar), L.roofY - 0.04 * S, L.cabFrontZ - 0.14 * S], rPillar, matDarkSteel, { embed: 0.02 * S, parent: cabGroup });
        // Lower side sill guard
        const sideSill = makeMesh(`cab_side_sill_${tag}`, makeRoundedBox(0.08 * S, 0.28 * S, 0.96 * S, 0.016 * S, 2, 2.4), matBody);
        sideSill.position.set(sgn * (cabHalfW - 0.03 * S), L.beltlineY + 0.12 * S, 0.03 * S);
        cabGroup.add(sideSill);
        // Front entry grab handle
        makeStrutBetween(`cab_grab_handle_${tag}`, [sgn * (cabHalfW + 0.02 * S), L.beltlineY + 0.24 * S, L.cabFrontZ + 0.02 * S], [sgn * (cabHalfW - 0.01 * S), L.beltlineY + 0.66 * S, L.cabFrontZ - 0.04 * S], 0.016 * S, matChrome, { embed: 0.015 * S, parent: cabGroup });
        // Protective side safety cage bars when hasRoofBeaconAndCage is true
        if (L.hasRoofBeaconAndCage) {
            for (let bi = 0; bi < 3; bi++) {
                const barY = L.beltlineY + (0.36 + bi * 0.18) * S;
                const tH = (barY - L.beltlineY) / (L.roofY - L.beltlineY);
                const xBar = sgn * (cabHalfW - rPillar - tH * (cabHalfW - roofHalfW));
                makeStrutBetween(`cab_side_guard_${tag}_${bi}`, [xBar, barY, L.cabRearZ + 0.04 * S], [xBar, barY, L.cabFrontZ - 0.12 * S * tH], 0.014 * S, matDarkSteel, { embed: 0.015 * S, parent: cabGroup });
            }
        }
    }

    // Cab roof canopy + brow visor
    const cabRoof = markNamedPart(makeMesh(
        'rops_cab_roof',
        bakeConvexEdgeHighlight(makeRoundedBox(roofHalfW * 2.08, 0.095 * S, 0.94 * S, 0.024 * S, 2, 2.5)),
        matBody
    ));
    cabRoof.position.set(0, L.roofY, -0.02 * S);
    cabGroup.add(cabRoof);

    // Rear cab window glass & frame
    const rearCabGlass = makeMesh('cab_rear_window', makeRoundedBox(L.cabW * 0.78, 0.56 * S, 0.022 * S, 0.008 * S, 1, 2.4), matGlass, false);
    rearCabGlass.position.set(0, L.beltlineY + 0.68 * S, L.cabRearZ + 0.03 * S);
    cabGroup.add(rearCabGlass);

    // Optional FOPS roof mesh guard + amber rotating safety beacon + rear toolbox
    if (L.hasRoofBeaconAndCage) {
        const fopsFrame = makeMesh('fops_roof_guard', makeRoundedBox(roofHalfW * 1.84, 0.045 * S, 0.76 * S, 0.012 * S, 2, 2.5), matDarkSteel);
        fopsFrame.position.set(0, L.roofY + 0.068 * S, -0.02 * S);
        cabGroup.add(fopsFrame);

        const beaconBaseGeo = makeLatheProfile([[0, 0], [L.rBeacon * 1.2, 0], [L.rBeacon * 1.15, 0.045 * S], [0, 0.045 * S]], 12);
        const beaconBase = makeMesh('roof_beacon_base', beaconBaseGeo, matDarkSteel);
        beaconBase.position.set(0, L.roofY + 0.088 * S, -0.22 * S);
        cabGroup.add(beaconBase);
        beaconBaseGeo.dispose();

        const beaconDomeGeo = makeLatheProfile([
            [0, 0],
            [L.rBeacon, 0],
            [L.rBeacon * 0.95, 0.085 * S],
            [L.rBeacon * 0.65, 0.125 * S],
            [0, 0.135 * S]
        ], 14);
        const beaconDome = markNamedPart(makeMesh('roof_safety_beacon', beaconDomeGeo, matBeacon, false));
        beaconDome.position.set(0, L.roofY + 0.13 * S, -0.22 * S);
        cabGroup.add(beaconDome);
        beaconDomeGeo.dispose();
    }

    // Operator Seat, Backrest, Headrest, Pull-Down Lap Bar & Dual ISO Joysticks
    const seatCushion = makeMesh('operator_seat_base', makeRoundedBox(0.46 * S, 0.12 * S, 0.44 * S, 0.03 * S, 2, 2.4), matSeat);
    seatCushion.position.set(0, L.seatY, -0.06 * S);
    const seatBack = makeMesh('operator_seat_back', makeRoundedBox(0.44 * S, 0.48 * S, 0.11 * S, 0.028 * S, 2, 2.4), matSeat);
    seatBack.rotation.x = -0.14;
    seatBack.position.set(0, L.seatY + 0.28 * S, -0.26 * S);
    const seatHeadrest = makeMesh('operator_seat_headrest', makeRoundedBox(0.24 * S, 0.16 * S, 0.09 * S, 0.025 * S, 2, 2.4), matSeat);
    seatHeadrest.position.set(0, L.seatY + 0.58 * S, -0.30 * S);
    cabGroup.add(seatCushion, seatBack, seatHeadrest);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const armrest = makeMesh(`joystick_console_${tag}`, makeRoundedBox(0.11 * S, 0.10 * S, 0.34 * S, 0.02 * S, 2, 2.4), matDarkSteel);
        armrest.position.set(sgn * 0.30 * S, L.seatY + 0.16 * S, -0.04 * S);
        const stick = makeStrutBetween(`control_joystick_${tag}`, [sgn * 0.30 * S, L.seatY + 0.20 * S, 0.08 * S], [sgn * 0.28 * S, L.seatY + 0.36 * S, 0.14 * S], [0.016 * S, 0.022 * S], matDarkSteel, { embed: 0.015 * S, parent: cabGroup });
        cabGroup.add(armrest, stick);
    }

    // Overhead diagnostic console + 512px screen
    const dashConsole = makeMesh('cab_overhead_console', makeRoundedBox(0.56 * S, 0.12 * S, 0.18 * S, 0.018 * S, 2, 2.4), matDarkSteel);
    dashConsole.rotation.x = 0.28;
    dashConsole.position.set(0, L.roofY - 0.10 * S, L.cabFrontZ - 0.22 * S);
    cabGroup.add(dashConsole);
    mountSurfaceDecal('cab_console_screen', dashConsole, decalDashScreen, [0.40 * S, 0.085 * S], {
        face: '-z', surfaceOffset: 0.005 * S, conformToSurface: 'auto'
    });

    // Front Work Lights & Rear Taillights
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const wlBezel = makeMesh(`worklight_bezel_${tag}`, makeRecessedPanel(0.16 * S, 0.10 * S, 0.08 * S, 0.018 * S, 0.03 * S, 0.006 * S), matDarkSteel);
        wlBezel.position.set(sgn * 0.32 * S, L.roofY - 0.01 * S, L.cabFrontZ - 0.08 * S);
        const wlLens = makeMesh(`worklight_lens_${tag}`, makeRoundedBox(0.12 * S, 0.065 * S, 0.022 * S, 0.008 * S, 1, 2.6), matWorkLight, false);
        wlLens.position.set(sgn * 0.32 * S, L.roofY - 0.01 * S, L.cabFrontZ - 0.042 * S);

        const tlBezel = makeMesh(`taillight_bezel_${tag}`, makeRecessedPanel(0.16 * S, 0.09 * S, 0.06 * S, 0.016 * S, 0.026 * S, 0.006 * S), matDarkSteel);
        tlBezel.rotation.y = Math.PI;
        tlBezel.position.set(sgn * 0.42 * S, 1.38 * S, -1.04 * S);
        const tlLens = makeMesh(`taillight_lens_${tag}`, makeRoundedBox(0.12 * S, 0.056 * S, 0.02 * S, 0.006 * S, 1, 2.6), matTailLight, false);
        tlLens.position.set(sgn * 0.42 * S, 1.38 * S, -1.068 * S);

        cabGroup.add(wlBezel, wlLens, tlBezel, tlLens);
    }

    // ---- 3. Four Heavy-Duty Wheels, Axles & Fender Shields ----
    const fenderGeo = new THREE.TorusGeometry(L.rWheel + 0.055 * S, 0.032 * S, 6, 14, Math.PI * 0.85);
    fenderGeo.rotateY(Math.PI * 0.5);
    for (const [axleTag, zPos, canSteer] of [['f', L.frontAxleZ, true], ['r', L.rearAxleZ, false]]) {
        makeStrutBetween(`axle_tube_${axleTag}`, [-L.trackHalfW, L.rWheel, zPos], [L.trackHalfW, L.rWheel, zPos], 0.058 * S, matDarkSteel, { parent: chassisPivot });
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const fender = makeMesh(`wheel_fender_${axleTag}${side}`, fenderGeo, matDarkSteel);
            fender.position.set(sgn * (L.chassisW * 0.5 + 0.04 * S), L.rWheel, zPos);
            chassisPivot.add(fender);

            const host = canSteer
                ? mountPivotAtLocal(`steer_${axleTag}${side}_pivot`, chassisPivot, [sgn * L.trackHalfW, L.rWheel, zPos], {
                    role: 'wheel_steer', axes: ['y'], limitsDeg: { y: [-12, 12] }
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
    fenderGeo.dispose();

    // ---- 4. Rear Boom Towers & Articulated Loader Lift Arms (boom_pivot) ----
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const tower = makeMesh(`boom_tower_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.72 * S, 0.28 * S, 0.022 * S, 2, 2.5)), matBody);
        tower.position.set(sgn * L.boomPivotX, 1.24 * S, L.boomPivotZ);
        const towerBrace = makeStrutBetween(`boom_tower_brace_${tag}`, [sgn * (L.chassisW * 0.48), 0.92 * S, L.boomPivotZ + 0.14 * S], [sgn * L.boomPivotX, 1.44 * S, L.boomPivotZ], 0.045 * S, matDarkSteel, { embed: 0.02 * S, parent: chassisPivot });
        const pinCapGeo = makeLatheProfile([[0, 0], [0.055 * S, 0], [0.055 * S, 0.18 * S], [0, 0.18 * S]], 10);
        pinCapGeo.rotateZ(Math.PI * 0.5);
        const pinCap = makeMesh(`boom_hinge_pin_${tag}`, pinCapGeo, matChrome);
        pinCap.position.set(sgn * (L.boomPivotX + 0.09 * S), L.boomPivotY, L.boomPivotZ);
        chassisPivot.add(tower, towerBrace, pinCap);
        pinCapGeo.dispose();
    }

    const boomPivot = markNamedPart(mountPivotAtLocal('boom_pivot', chassisPivot, [0, L.boomPivotY, L.boomPivotZ], {
        role: 'loader_boom', axes: ['x'], limitsDeg: { x: [-52, 8] }
    }));
    const boomOffset = makeOffsetGroup(boomPivot, 'boom_lift_offset', { rot: [-L.boomLiftRad, 0, 0] });

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const armX = sgn * L.boomPivotX;
        // Upper horizontal-sloped boom beam (high above cab beltline & front tire)
        const upperArm = markNamedPart(makeMesh(
            `boom_upper_arm_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.18 * S, L.boomElbowZ + 0.14 * S, 0.022 * S, 2, 2.5)),
            matBody
        ));
        upperArm.position.set(armX, L.boomElbowY * 0.5, L.boomElbowZ * 0.5);
        boomOffset.add(upperArm);

        mountSurfaceDecal(`boom_badge_${tag}`, upperArm, decalBoomBadge, [0.84 * S, 0.12 * S], {
            face: sgn > 0 ? '+x' : '-x', surfaceOffset: 0.005 * S, conformToSurface: 'auto'
        });

        // Lower front drop leg clearing ahead of front tires
        makeStrutBetween(
            `boom_front_leg_${tag}`,
            [armX, L.boomElbowY, L.boomElbowZ - 0.02 * S],
            [armX, L.boomTipY, L.boomTipZ],
            [0.082 * S, 0.068 * S],
            matBody,
            { embed: 0.03 * S, radialSeg: 8, parent: boomOffset }
        );

        // Reinforced elbow gusset
        const elbowGusset = makeMesh(`boom_elbow_${tag}`, makeRoundedBox(0.125 * S, 0.22 * S, 0.22 * S, 0.026 * S, 2, 2.4), matDarkSteel);
        elbowGusset.position.set(armX, L.boomElbowY - 0.02 * S, L.boomElbowZ);
        boomOffset.add(elbowGusset);

        // Coupled hydraulic lift piston bridging chassis -> boomOffset
        buildTelescopingPiston(
            `boom_lift_piston_${tag}`,
            chassisPivot,
            [armX, 0.64 * S, -0.24 * S],
            boomOffset,
            [armX, -0.06 * S, 1.24 * S],
            [0.044 * S, 0.026 * S],
            { cylinder: matDarkSteel, rod: matChrome },
            { embed: 0.02 * S, maxStrokeRatio: 2.1 }
        );
    }

    // Front torque cross-tube & quick-attach carrier plate
    makeStrutBetween('boom_cross_tube', [-L.boomPivotX, L.boomTipY + 0.24 * S, L.boomTipZ - 0.06 * S], [L.boomPivotX, L.boomTipY + 0.24 * S, L.boomTipZ - 0.06 * S], 0.056 * S, matDarkSteel, { embed: 0.02 * S, parent: boomOffset });
    const quickAttach = makeMesh('quick_attach_coupler', bakeConvexEdgeHighlight(makeRoundedBox(1.18 * S, 0.36 * S, 0.10 * S, 0.016 * S, 2, 2.5)), matDarkSteel);
    quickAttach.position.set(0, L.boomTipY + 0.12 * S, L.boomTipZ + 0.02 * S);
    boomOffset.add(quickAttach);

    // ---- 5. Articulated Excavation Bucket (bucket_pivot) & Tilt Pistons ----
    const bucketPivot = markNamedPart(mountPivotAtLocal('bucket_pivot', boomOffset, [0, L.boomTipY, L.boomTipZ + 0.06 * S], {
        role: 'bucket_tilt', axes: ['x'], limitsDeg: { x: [-40, 55] }
    }));
    const bucketOffset = makeOffsetGroup(bucketPivot, 'bucket_level_offset', { rot: [L.bucketLevelRad, 0, 0] });

    // Sculpted C-section bucket scoop extruded along X
    const scoopProfile = [
        [0.00 * S, -0.18 * S],
        [L.bucketD, -0.18 * S],
        [L.bucketD, -0.12 * S],
        [0.14 * S, -0.11 * S],
        [0.08 * S, 0.02 * S],
        [0.12 * S, L.bucketH - 0.18 * S],
        [0.24 * S, L.bucketH - 0.12 * S],
        [0.20 * S, L.bucketH - 0.07 * S],
        [0.02 * S, L.bucketH - 0.14 * S],
        [-0.02 * S, -0.12 * S]
    ];
    const scoopGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(scoopProfile, L.bucketW, 0.014 * S, { axis: 'x', cornerRadius: 0.016 * S, bevelSegments: 2 }));
    const bucketScoop = markNamedPart(makeMesh('excavation_bucket_shell', scoopGeo, matBucketIron));
    bucketOffset.add(bucketScoop);
    scoopGeo.dispose();

    // Thick left/right bucket side cheek cutter plates
    const cheekProfile = [
        [0.00 * S, -0.18 * S],
        [L.bucketD * 0.96, -0.18 * S],
        [L.bucketD * 0.62, 0.04 * S],
        [0.22 * S, L.bucketH - 0.10 * S],
        [0.00 * S, L.bucketH - 0.16 * S]
    ];
    const cheekGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(cheekProfile, 0.042 * S, 0.008 * S, { axis: 'x', cornerRadius: 0.012 * S, bevelSegments: 2 }));
    for (const sgn of [-1, 1]) {
        const cheek = makeMesh(`bucket_cheek_${sgn > 0 ? 'l' : 'r'}`, cheekGeo, matBucketIron);
        cheek.position.set(sgn * (L.bucketW * 0.5 - 0.018 * S), 0, 0);
        bucketOffset.add(cheek);
    }
    cheekGeo.dispose();

    // Hardened cutting edge & 5 forged digging teeth
    const cuttingEdge = makeMesh('bucket_cutting_edge', makeRoundedBox(L.bucketW * 1.01, 0.036 * S, 0.12 * S, 0.008 * S, 2, 2.6), matDarkSteel);
    cuttingEdge.position.set(0, -0.165 * S, L.bucketD + 0.01 * S);
    bucketOffset.add(cuttingEdge);

    const toothCount = 5;
    const toothGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.046 * S, 0.16 * S, 0.010 * S, 2, 2.5, 0.65));
    for (let ti = 0; ti < toothCount; ti++) {
        const u = (ti / (toothCount - 1)) * 2 - 1;
        const tooth = makeMesh(`bucket_tooth_${ti + 1}`, toothGeo, matBody);
        tooth.position.set(u * (L.bucketW * 0.42), -0.165 * S, L.bucketD + 0.10 * S);
        bucketOffset.add(tooth);
    }
    toothGeo.dispose();

    // Twin bucket tilt hydraulic pistons bridging boomOffset -> bucketOffset
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        buildTelescopingPiston(
            `bucket_tilt_piston_${tag}`,
            boomOffset,
            [sgn * 0.48 * S, L.boomTipY + 0.56 * S, L.boomTipZ - 0.22 * S],
            bucketOffset,
            [sgn * 0.48 * S, L.bucketH - 0.24 * S, 0.02 * S],
            [0.036 * S, 0.022 * S],
            { cylinder: matDarkSteel, rod: matChrome },
            { embed: 0.02 * S, maxStrokeRatio: 1.9 }
        );
    }

    // ---- 6. Standard Sockets & Analytical Colliders ----
    addSocket('driver_seat', chassisPivot, [0, L.seatY + 0.08 * S, -0.04 * S], [0, 0, 0], { accepts: ['character_driver'] });
    addSocket('claw_tip', bucketOffset, [0, -0.15 * S, L.bucketD + 0.14 * S], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });

    addAutoCollider(chassisPivot, { name: 'col_skidsteer_body', type: 'box', parentNode: chassisPivot, layer: 'vehicle' });
    addAutoCollider(bucketOffset, { name: 'col_skidsteer_bucket', type: 'box', parentNode: bucketOffset, layer: 'vehicle' });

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
            wheelbase: Number((L.frontAxleZ - L.rearAxleZ).toFixed(4))
        }
    });
}