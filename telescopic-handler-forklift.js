// Asset: telescopic_handler_forklift | Pack: construction | OpenPoly3D V1.0 Recipe
// Asymmetric ROPS side-cab telehandler with 4-wheel chassis, telescoping hydraulic boom, and auto-leveling pallet forks.

export const meta = {
    id: 'telescopic_handler_forklift',
    name: 'Telescopic Handler Forklift',
    pack: 'construction',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.8, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['driveable_vehicle', 'openable_doors', 'articulated_boom', 'pallet_lift'],
    sceneTags: ['vehicle', 'construction', 'forklift', 'telehandler', 'machinery', 'stylized_hero'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'hazard_yellow', options: ['hazard_yellow', 'terracotta_pro', 'arctic_utility'] },
        chassisLength: { type: 'number', group: 'proportion', default: 4.1, min: 3.7, max: 4.5, step: 0.2 },
        boomExtension: { type: 'number', group: 'proportion', default: 0.35, min: 0.0, max: 1.4, step: 0.2 },
        hasStabilizers: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.25, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Site Handler', values: { colorway: 'hazard_yellow', chassisLength: 4.1, boomExtension: 0.35, hasStabilizers: true, openAmount: 0.25, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Yard', values: { colorway: 'arctic_utility', chassisLength: 3.7, boomExtension: 0.0, hasStabilizers: false, openAmount: 0.0, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Full Reach Deploy', values: { colorway: 'hazard_yellow', chassisLength: 4.5, boomExtension: 1.4, hasStabilizers: true, openAmount: 0.85, nightMode: false, scale: 1.12 } },
        night_or_state: { label: 'Night Shift Ops', values: { colorway: 'terracotta_pro', chassisLength: 4.1, boomExtension: 0.6, hasStabilizers: true, openAmount: 0.4, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Heavy Reach Open', values: { colorway: 'terracotta_pro', chassisLength: 4.3, boomExtension: 1.0, hasStabilizers: false, openAmount: 0.6, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['hydraulic_scissor_lift', 'tracked_mini_excavator', 'site_pallet_stack', 'mobile_tower_crane'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, strictLayout, inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeGroup, mountPivotAtLocal, makeOffsetGroup,
        makeWheelWellChassis, buildVehicleWheel, buildTelescopingPiston,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['hazard_yellow', 'terracotta_pro', 'arctic_utility'], 'hazard_yellow');
    const chassisLength = clamp(options.chassisLength, 3.7, 4.5, 4.1);
    const boomExtension = clamp(options.boomExtension, 0.0, 1.4, 0.35);
    const hasStabilizers = options.hasStabilizers !== undefined ? Boolean(options.hasStabilizers) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.25);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, chassisLength, boomExtension, hasStabilizers, openAmount, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        hazard_yellow: { body: '#E8A81E', accent: '#232830', boom: '#2C313A', rim: '#D89B1C', caliper: '#D63838', stripe: '#F4C430' },
        terracotta_pro: { body: '#D95B2B', accent: '#262B33', boom: '#2F343D', rim: '#B8C2CC', caliper: '#E8A81E', stripe: '#F27A3F' },
        arctic_utility: { body: '#DDE6EE', accent: '#2E3B4E', boom: '#354252', rim: '#9DAAB8', caliper: '#2F6FD6', stripe: '#3B82C4' }
    };
    const pal = PALETTES[colorway] || PALETTES.hazard_yellow;

    const L = strictLayout({
        S,
        length: chassisLength * S,
        width: 1.88 * S,
        groundClearance: 0.36 * S,
        beltlineY: 1.24 * S,
        rWheel: 0.56 * S,
        tireW: 0.36 * S,
        trackHalfW: 0.96 * S,
        frontAxleZ: chassisLength * 0.32 * S,
        rearAxleZ: -chassisLength * 0.31 * S,
        cabX: 0.52 * S,
        cabW: 0.92 * S,
        cabFloorY: 1.22 * S,
        cabRoofY: 2.48 * S,
        cabFrontZ: 0.84 * S,
        cabRearZ: -0.78 * S,
        rPillar: 0.036 * S,
        hoodX: -0.58 * S,
        hoodW: 0.74 * S,
        hoodH: 0.66 * S,
        boomX: -0.14 * S,
        boomPivotY: 1.72 * S,
        boomPivotZ: -chassisLength * 0.38 * S,
        boomOuterLen: 3.12 * S,
        boomW: 0.32 * S,
        boomH: 0.38 * S,
        boomLiftRad: openAmount * 0.52,
        boomExtM: boomExtension * S,
        doorOpenRad: openAmount * 0.88,
        rBeacon: 0.068 * S,
        rExhaust: 0.048 * S,
        hasStabilizers
    });

    const matBody = makeMat('mat_th_body', 'primary_surface', {
        color: pal.body, roughness: 0.30, metalness: 0.14, hdrClearcoat: 0.45,
        weathering: roleProfile.weatheringPreset
    });
    const matBoom = makeMat('mat_th_boom', 'secondary_trim', {
        color: pal.boom, roughness: 0.56, metalness: 0.36, hdrMetalness: 0.68, microKind: 'panel_lines'
    });
    const matTrim = makeMat('mat_th_trim', 'secondary_trim', {
        color: pal.accent, roughness: 0.82, metalness: 0.06, microKind: 'rubber'
    });
    const matTire = makeMat('mat_th_tire', 'secondary_trim', {
        color: '#1E2228', roughness: 0.90, metalness: 0.02, microKind: 'rubber', aoAxis: 'radial_x'
    });
    const matRim = makeMat('mat_th_rim', 'metal_hardware', {
        color: pal.rim, roughness: 0.28, metalness: 0.52, hdrMetalness: 0.86, aoAxis: 'radial_x'
    });
    const matRotor = makeMat('mat_th_rotor', 'metal_hardware', {
        color: '#67707C', roughness: 0.36, metalness: 0.54, hdrMetalness: 0.84, aoAxis: 'radial_x'
    });
    const matCaliper = makeMat('mat_th_caliper', 'primary_surface', {
        color: pal.caliper, roughness: 0.30, metalness: 0.18, aoAxis: 'radial_x'
    });
    const matChrome = makeMat('mat_th_chrome', 'metal_hardware', {
        color: '#D8E1EA', roughness: 0.18, metalness: 0.58, hdrMetalness: 0.94
    });
    const matSteel = makeMat('mat_th_steel', 'metal_hardware', {
        color: '#464E59', roughness: 0.40, metalness: 0.54, hdrMetalness: 0.82
    });
    const matSeat = makeMat('mat_th_seat', 'cloth_accent', {
        color: '#343A44', roughness: 0.78, metalness: 0.02, microKind: 'leather'
    });
    const matGlass = makeMat('mat_th_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.46,
        side: THREE.FrontSide, depthWrite: false
    });
    const matHeadlight = makeMat('mat_th_headlight', 'emissive_core', {
        color: '#FFF4D6', roughness: 0.12, metalness: 0.05,
        emissive: '#FFF4D6', emissiveIntensity: nightMode ? 1.55 : 0.25,
        dayEmissive: '#FFF4D6', dayEmissiveIntensity: 0.25,
        nightEmissive: '#FFF4D6', nightEmissiveIntensity: 1.55, nightUseAccent: false
    });
    const matBeacon = makeMat('mat_th_beacon', 'emissive_core', {
        color: '#FF9E2C', roughness: 0.14, metalness: 0.05,
        emissive: '#FF9E2C', emissiveIntensity: nightMode ? 1.65 : 0.35,
        dayEmissive: '#FF9E2C', dayEmissiveIntensity: 0.35,
        nightEmissive: '#FF9E2C', nightEmissiveIntensity: 1.65, nightUseAccent: false
    });
    const matTailLight = makeMat('mat_th_taillight', 'emissive_core', {
        color: '#FF2A3C', roughness: 0.14, metalness: 0.05,
        emissive: '#FF2A3C', emissiveIntensity: nightMode ? 1.45 : 0.22,
        dayEmissive: '#FF2A3C', dayEmissiveIntensity: 0.22,
        nightEmissive: '#FF2A3C', nightEmissiveIntensity: 1.45, nightUseAccent: false
    });

    const boomLiveryMat = makeCanvasDecal('mat_th_boom_livery', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = pal.stripe;
        ctx.fillRect(16, h * 0.22, w - 32, h * 0.56);
        ctx.fillStyle = '#1B1F26';
        ctx.fillRect(28, h * 0.30, w * 0.48, h * 0.40);
        ctx.fillStyle = '#FFFFFF';
        ctx.font = 'bold 54px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('TH-540', 28 + w * 0.24, h * 0.51, w * 0.44);
        ctx.fillStyle = '#1B1F26';
        ctx.font = 'bold 34px sans-serif';
        ctx.fillText('4000 KG MAX', w * 0.76, h * 0.51, w * 0.38);
    }, { width: 512, height: 128, roughness: 0.42, metalness: 0.08 });

    const hazardDecalMat = makeCanvasDecal('mat_th_hazard_stripes', (ctx, w, h) => {
        ctx.fillStyle = '#1B1F26';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#F4B818';
        for (let x = -h; x < w + h; x += 64) {
            ctx.beginPath();
            ctx.moveTo(x, h);
            ctx.lineTo(x + 32, h);
            ctx.lineTo(x + 32 + h * 0.7, 0);
            ctx.lineTo(x + h * 0.7, 0);
            ctx.closePath();
            ctx.fill();
        }
    }, { width: 512, height: 128, roughness: 0.50, metalness: 0.05 });

    const dashDecalMat = makeCanvasDecal('mat_th_dash_screen', (ctx, w, h) => {
        ctx.fillStyle = '#101820';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#00E5FF';
        ctx.lineWidth = 4;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = '#00E5FF';
        ctx.font = 'bold 28px monospace';
        ctx.fillText('LOAD: 62%', 26, 54, w - 52);
        ctx.fillStyle = '#FF9E2C';
        ctx.fillRect(26, 76, (w - 52) * 0.62, 22);
        ctx.fillStyle = '#A8DADC';
        ctx.font = 'bold 22px monospace';
        ctx.fillText('BOOM 28 DEG | HYD OK', 26, 134, w - 52);
    }, {
        width: 256, height: 160, transparent: false, roughness: 0.20, metalness: 0.05,
        dayEmissive: '#00E5FF', dayEmissiveIntensity: 0.20,
        nightEmissive: '#00E5FF', nightEmissiveIntensity: 0.95
    });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.hazard_yellow;
        if (matByName.mat_th_body) matByName.mat_th_body.color.set(p.body);
        if (matByName.mat_th_boom) matByName.mat_th_boom.color.set(p.boom);
        if (matByName.mat_th_trim) matByName.mat_th_trim.color.set(p.accent);
        if (matByName.mat_th_rim) matByName.mat_th_rim.color.set(p.rim);
        if (matByName.mat_th_caliper) matByName.mat_th_caliper.color.set(p.caliper);
        if (matByName.mat_th_headlight) {
            setDayEmissive(matByName.mat_th_headlight, '#FFF4D6', 0.25);
            setNightEmissive(matByName.mat_th_headlight, '#FFF4D6', 1.55);
        }
        if (matByName.mat_th_beacon) {
            setDayEmissive(matByName.mat_th_beacon, '#FF9E2C', 0.35);
            setNightEmissive(matByName.mat_th_beacon, '#FF9E2C', 1.65);
        }
        if (matByName.mat_th_taillight) {
            setDayEmissive(matByName.mat_th_taillight, '#FF2A3C', 0.22);
            setNightEmissive(matByName.mat_th_taillight, '#FF2A3C', 1.45);
        }
    });

    // ---- 1. Single-Root Chassis Pivot & Wheel-Well Lower Hull ----
    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, 0, 0], {
        role: 'vehicle_chassis', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-5, 5], z: [-5, 5] }
    }));

    const chassisGeo = makeWheelWellChassis({
        length: L.length, width: L.width, groundClearance: L.groundClearance, beltlineY: L.beltlineY,
        hoodSlopeDrop: 0.14 * S, trunkSlopeDrop: 0.08 * S,
        hoodLength: 0.72 * S, trunkLength: 0.56 * S,
        axles: [
            { z: L.frontAxleZ, wheelRadius: L.rWheel, clearance: 0.068 * S, tireWidth: L.tireW },
            { z: L.rearAxleZ, wheelRadius: L.rWheel, clearance: 0.068 * S, tireWidth: L.tireW }
        ]
    });
    chassisPivot.add(markNamedPart(makeMesh('th_lower_chassis', chassisGeo, matBody)));
    chassisGeo.dispose();

    const frontBumper = makeMesh('front_bumper', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.96, 0.22 * S, 0.26 * S, 0.028 * S, 2, 2.4)), matTrim);
    frontBumper.position.set(0, L.groundClearance + 0.18 * S, L.length * 0.5 - 0.02 * S);
    const counterweight = markNamedPart(makeMesh('rear_counterweight', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.98, 0.76 * S, 0.44 * S, 0.055 * S, 2, 2.3)), matTrim));
    counterweight.position.set(0, L.groundClearance + 0.46 * S, -L.length * 0.5 - 0.06 * S);
    const towPin = makeMesh('rear_tow_pin', makeLatheProfile([[0, 0], [0.048 * S, 0], [0.048 * S, 0.18 * S], [0.068 * S, 0.20 * S], [0.068 * S, 0.24 * S], [0, 0.24 * S]], 10), matChrome);
    towPin.position.set(0, L.groundClearance + 0.34 * S, -L.length * 0.5 - 0.28 * S);
    const stepL = makeMesh('cab_entry_step', makeRecessedPanel(0.14 * S, 0.16 * S, 0.58 * S, 0.022 * S, 0.045 * S, 0.008 * S, { upAxis: '+x' }), matSteel);
    stepL.position.set(L.width * 0.5 + 0.04 * S, L.groundClearance + 0.28 * S, 0.06 * S);
    chassisPivot.add(frontBumper, counterweight, towPin, stepL);

    mountSurfaceDecal('counterweight_hazard_decal', counterweight, hazardDecalMat, [L.width * 0.76, 0.18 * S], {
        face: '-z', surfaceOffset: 0.005 * S, offsetUV: [0, -0.12 * S], parent: chassisPivot
    });

    // ---- 2. Right-Side Engine Pod, Louvers & Exhaust Stack (Asymmetric Balance) ----
    const engineHood = markNamedPart(makeMesh('engine_side_hood', bakeConvexEdgeHighlight(makeRoundedBox(L.hoodW, L.hoodH, 2.16 * S, 0.052 * S, 2, 2.35)), matBody));
    engineHood.position.set(L.hoodX, L.beltlineY + L.hoodH * 0.46, -0.34 * S);
    const sideLouver = makeMesh('engine_radiator_louver', makeRecessedPanel(0.08 * S, 0.38 * S, 0.92 * S, 0.028 * S, 0.042 * S, 0.008 * S, { upAxis: '-x' }), matTrim);
    sideLouver.position.set(L.hoodX - L.hoodW * 0.5 + 0.01 * S, L.beltlineY + L.hoodH * 0.48, -0.46 * S);
    const topVent = makeMesh('engine_top_vent', makeRecessedPanel(0.46 * S, 0.06 * S, 0.72 * S, 0.024 * S, 0.030 * S, 0.006 * S, { upAxis: '+y' }), matTrim);
    topVent.position.set(L.hoodX, L.beltlineY + L.hoodH * 0.94, -0.52 * S);

    const exhaustGeo = makeLatheProfile([
        [0, 0], [L.rExhaust * 1.15, 0], [L.rExhaust * 1.15, 0.48 * S],
        [L.rExhaust * 0.85, 0.52 * S], [L.rExhaust * 0.85, 0.74 * S], [0, 0.74 * S]
    ], 10);
    const exhaustStack = makeMesh('exhaust_stack', exhaustGeo, matSteel);
    exhaustStack.position.set(L.hoodX - 0.16 * S, L.beltlineY + L.hoodH * 0.88, -1.12 * S);
    exhaustGeo.dispose();

    const airCleanerGeo = makeLatheProfile([
        [0, 0], [0.11 * S, 0], [0.11 * S, 0.34 * S], [0.09 * S, 0.38 * S], [0, 0.38 * S]
    ], 10);
    airCleanerGeo.rotateX(Math.PI * 0.5);
    const airCleaner = makeMesh('engine_air_cleaner', airCleanerGeo, matTrim);
    airCleaner.position.set(L.hoodX + 0.04 * S, L.beltlineY + L.hoodH * 0.98, 0.24 * S);
    airCleanerGeo.dispose();
    chassisPivot.add(engineHood, sideLouver, topVent, exhaustStack, airCleaner);

    // ---- 3. Left-Side ROPS/FOPS Operator Cab + Openable Door + Interior ----
    const cabGroup = makeGroup('operator_cab_group');
    chassisPivot.add(cabGroup);
    const cabLen = L.cabFrontZ - L.cabRearZ;
    const cabMidZ = (L.cabFrontZ + L.cabRearZ) * 0.5;
    const cabH = L.cabRoofY - L.cabFloorY;

    const cabFloor = makeMesh('cab_floor_deck', makeRoundedBox(L.cabW, 0.09 * S, cabLen, 0.018 * S, 2, 2.5), matTrim);
    cabFloor.position.set(L.cabX, L.cabFloorY, cabMidZ);
    const cabRoof = markNamedPart(makeMesh('cab_roof_canopy', bakeConvexEdgeHighlight(makeRoundedBox(L.cabW + 0.06 * S, 0.10 * S, cabLen + 0.08 * S, 0.026 * S, 2, 2.4)), matBody));
    cabRoof.position.set(L.cabX, L.cabRoofY, cabMidZ);
    const cabLowerFront = makeMesh('cab_front_cowl', makeRoundedBox(L.cabW - 0.02 * S, 0.44 * S, 0.10 * S, 0.016 * S, 2, 2.5), matBody);
    cabLowerFront.position.set(L.cabX, L.cabFloorY + 0.24 * S, L.cabFrontZ - 0.04 * S);
    const cabRearWall = makeMesh('cab_rear_bulkhead', makeRoundedBox(L.cabW - 0.02 * S, 0.52 * S, 0.08 * S, 0.016 * S, 2, 2.5), matBody);
    cabRearWall.position.set(L.cabX, L.cabFloorY + 0.28 * S, L.cabRearZ + 0.04 * S);
    const cabRightWall = makeMesh('cab_inner_wall', makeRoundedBox(0.08 * S, 0.52 * S, cabLen - 0.06 * S, 0.014 * S, 2, 2.5), matBody);
    cabRightWall.position.set(L.cabX - L.cabW * 0.5 + 0.04 * S, L.cabFloorY + 0.28 * S, cabMidZ);
    cabGroup.add(cabFloor, cabRoof, cabLowerFront, cabRearWall, cabRightWall);

    const pillarCorners = [
        ['fl', L.cabX + L.cabW * 0.5 - 0.045 * S, L.cabFrontZ - 0.045 * S],
        ['fr', L.cabX - L.cabW * 0.5 + 0.045 * S, L.cabFrontZ - 0.045 * S],
        ['rl', L.cabX + L.cabW * 0.5 - 0.045 * S, L.cabRearZ + 0.045 * S],
        ['rr', L.cabX - L.cabW * 0.5 + 0.045 * S, L.cabRearZ + 0.045 * S]
    ];
    for (const [pTag, px, pz] of pillarCorners) {
        makeStrutBetween(`cab_pillar_${pTag}`, [px, L.cabFloorY + 0.02 * S, pz], [px, L.cabRoofY - 0.02 * S, pz], L.rPillar, matTrim, { parent: cabGroup });
    }

    const frontWindshield = makeMesh('cab_windshield', makeRoundedBox(L.cabW - 0.14 * S, cabH - 0.54 * S, 0.026 * S, 0.008 * S, 1, 2.8), matGlass, false);
    frontWindshield.position.set(L.cabX, L.cabFloorY + 0.48 * S + (cabH - 0.54 * S) * 0.5, L.cabFrontZ - 0.03 * S);
    const rearGlass = makeMesh('cab_rear_glass', makeRoundedBox(L.cabW - 0.14 * S, cabH - 0.62 * S, 0.026 * S, 0.008 * S, 1, 2.8), matGlass, false);
    rearGlass.position.set(L.cabX, L.cabFloorY + 0.54 * S + (cabH - 0.62 * S) * 0.5, L.cabRearZ + 0.03 * S);
    const rightGlass = makeMesh('cab_right_glass', makeRoundedBox(0.026 * S, cabH - 0.62 * S, cabLen - 0.16 * S, 0.008 * S, 1, 2.8), matGlass, false);
    rightGlass.position.set(L.cabX - L.cabW * 0.5 + 0.03 * S, L.cabFloorY + 0.54 * S + (cabH - 0.62 * S) * 0.5, cabMidZ);
    cabGroup.add(frontWindshield, rearGlass, rightGlass);

    // Operator Interior (Seat, Steering Column, Joystick & 512px Telemetry Dash)
    const seatBase = makeMesh('cab_seat_base', makeRoundedBox(0.42 * S, 0.16 * S, 0.44 * S, 0.03 * S, 2, 2.5), matSeat);
    seatBase.position.set(L.cabX, L.cabFloorY + 0.18 * S, cabMidZ - 0.18 * S);
    const seatBack = makeMesh('cab_seat_back', makeRoundedBox(0.40 * S, 0.52 * S, 0.12 * S, 0.03 * S, 2, 2.5), matSeat);
    seatBack.position.set(L.cabX, L.cabFloorY + 0.46 * S, cabMidZ - 0.36 * S);
    seatBack.rotation.x = -0.14;
    const seatHead = makeMesh('cab_seat_headrest', makeRoundedBox(0.24 * S, 0.18 * S, 0.10 * S, 0.026 * S, 2, 2.5), matSeat);
    seatHead.position.set(L.cabX, L.cabFloorY + 0.80 * S, cabMidZ - 0.40 * S);
    const dashConsole = makeMesh('cab_dash_console', makeRoundedBox(L.cabW - 0.16 * S, 0.30 * S, 0.32 * S, 0.024 * S, 2, 2.5), matTrim);
    dashConsole.position.set(L.cabX, L.cabFloorY + 0.44 * S, L.cabFrontZ - 0.24 * S);
    makeStrutBetween('cab_steer_column', [L.cabX, L.cabFloorY + 0.30 * S, L.cabFrontZ - 0.28 * S], [L.cabX, L.cabFloorY + 0.66 * S, L.cabFrontZ - 0.44 * S], 0.026 * S, matSteel, { parent: cabGroup });
    const steerWheelGeo = new THREE.TorusGeometry(0.14 * S, 0.020 * S, 8, 16);
    const steerWheel = makeMesh('cab_steer_wheel', steerWheelGeo, matTrim);
    steerWheel.position.set(L.cabX, L.cabFloorY + 0.68 * S, L.cabFrontZ - 0.46 * S);
    steerWheel.rotation.x = Math.PI * 0.34;
    steerWheelGeo.dispose();
    const joystick = makeMesh('cab_boom_joystick', makeRoundedBox(0.055 * S, 0.18 * S, 0.055 * S, 0.018 * S, 1, 2.6), matTrim);
    joystick.position.set(L.cabX - 0.28 * S, L.cabFloorY + 0.38 * S, cabMidZ + 0.06 * S);
    cabGroup.add(seatBase, seatBack, seatHead, dashConsole, steerWheel, joystick);

    mountSurfaceDecal('cab_dash_decal', dashConsole, dashDecalMat, [0.36 * S, 0.20 * S], {
        face: '-z', surfaceOffset: 0.0045 * S, offsetUV: [0, 0.02 * S], parent: cabGroup
    });

    // Articulated Left Cab Door (Zeroed Rest Pose + Preview Offset + Side Mirror)
    const doorLen = cabLen - 0.14 * S;
    const doorLPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', chassisPivot, [
        L.cabX + L.cabW * 0.5 - 0.02 * S, L.cabFloorY + 0.04 * S, L.cabFrontZ - 0.07 * S
    ], { role: 'vehicle_door', axes: ['y'], limitsDeg: { y: [-62, 0] } }));
    const doorLOffset = makeOffsetGroup(doorLPivot, 'door_l_offset', { rot: [0, -L.doorOpenRad, 0] });

    const doorLower = makeMesh('door_l_lower_panel', bakeConvexEdgeHighlight(makeRoundedBox(0.075 * S, 0.50 * S, doorLen, 0.016 * S, 2, 2.5)), matBody);
    doorLower.position.set(0.01 * S, 0.26 * S, -doorLen * 0.5);
    const doorGlass = makeMesh('door_l_window_glass', makeRoundedBox(0.026 * S, cabH - 0.62 * S, doorLen - 0.10 * S, 0.008 * S, 1, 2.8), matGlass, false);
    doorGlass.position.set(0.01 * S, 0.52 * S + (cabH - 0.62 * S) * 0.5, -doorLen * 0.5);
    const doorTopBar = makeMesh('door_l_top_sash', makeRoundedBox(0.060 * S, 0.065 * S, doorLen, 0.012 * S, 1, 2.6), matTrim);
    doorTopBar.position.set(0.01 * S, cabH - 0.10 * S, -doorLen * 0.5);
    const doorHandle = makeMesh('door_l_handle', makeRoundedBox(0.042 * S, 0.042 * S, 0.14 * S, 0.010 * S, 1, 2.6), matTrim);
    doorHandle.position.set(0.056 * S, 0.44 * S, -doorLen + 0.14 * S);
    const mirrorArm = makeStrutBetween('door_l_mirror_arm', [0.03 * S, 0.84 * S, -0.10 * S], [0.22 * S, 0.88 * S, -0.02 * S], 0.016 * S, matTrim, { parent: doorLOffset });
    const mirrorHead = makeMesh('door_l_mirror_head', makeRoundedBox(0.06 * S, 0.24 * S, 0.14 * S, 0.014 * S, 2, 2.5), matTrim);
    mirrorHead.position.set(0.24 * S, 0.88 * S, -0.02 * S);
    doorLOffset.add(doorLower, doorGlass, doorTopBar, doorHandle, mirrorArm, mirrorHead);

    // ---- 4. Telescopic Boom, Hydraulic Pistons & Auto-Leveling Fork Carriage ----
    for (const sgn of [-1, 1]) {
        const cheek = makeMesh(`boom_cradle_${sgn > 0 ? 'l' : 'r'}`, bakeConvexEdgeHighlight(makeRoundedBox(0.075 * S, 0.68 * S, 0.54 * S, 0.018 * S, 2, 2.5)), matBody);
        cheek.position.set(L.boomX + sgn * (L.boomW * 0.5 + 0.042 * S), L.beltlineY + 0.30 * S, L.boomPivotZ);
        chassisPivot.add(cheek);
    }

    const boomPivot = markNamedPart(mountPivotAtLocal('boom_pivot', chassisPivot, [L.boomX, L.boomPivotY, L.boomPivotZ], {
        role: 'boom_pitch', axes: ['x'], limitsDeg: { x: [-65, 5] }
    }));
    const boomPitchOffset = makeOffsetGroup(boomPivot, 'boom_pitch_offset', { rot: [-L.boomLiftRad, 0, 0] });

    const boomOuter = markNamedPart(makeMesh('boom_outer_stage', bakeConvexEdgeHighlight(makeRoundedBox(L.boomW, L.boomH, L.boomOuterLen, 0.028 * S, 2, 2.4)), matBoom));
    boomOuter.position.set(0, 0, L.boomOuterLen * 0.5 - 0.18 * S);
    const boomCollar = makeMesh('boom_wear_collar', makeRoundedBox(L.boomW + 0.055 * S, L.boomH + 0.055 * S, 0.18 * S, 0.016 * S, 2, 2.5), matBody);
    boomCollar.position.set(0, 0, L.boomOuterLen - 0.26 * S);
    const hoseChannel = makeMesh('boom_hose_channel', makeRoundedBox(0.065 * S, 0.12 * S, L.boomOuterLen * 0.82, 0.012 * S, 1, 2.6), matTrim);
    hoseChannel.position.set(-L.boomW * 0.5 - 0.025 * S, 0.04 * S, L.boomOuterLen * 0.44);
    boomPitchOffset.add(boomOuter, boomCollar, hoseChannel);

    mountSurfaceDecal('boom_livery_decal_l', boomOuter, boomLiveryMat, [1.55 * S, 0.26 * S], {
        face: '+x', surfaceOffset: 0.0045 * S, offsetUV: [-0.22 * S, 0], parent: boomPitchOffset
    });
    mountSurfaceDecal('boom_livery_decal_r', boomOuter, boomLiveryMat, [1.55 * S, 0.26 * S], {
        face: '-x', surfaceOffset: 0.0045 * S, offsetUV: [0.22 * S, 0], parent: boomPitchOffset
    });

    // Telescoping Inner Boom (Prismatic Slide + Zeroed Rest Pose)
    const boomTelePivot = markNamedPart(mountPivotAtLocal('boom_tele_pivot', boomPitchOffset, [0, 0, L.boomOuterLen - 0.34 * S], {
        role: 'boom_telescope', kind: 'prismatic_slide', axes: ['z'], limitsMeters: { z: [0, 1.55 * S] }
    }));
    const boomTeleOffset = makeOffsetGroup(boomTelePivot, 'boom_tele_offset', { pos: [0, 0, L.boomExtM] });

    const innerLen = 2.24 * S;
    const boomInner = markNamedPart(makeMesh('boom_inner_stage', bakeConvexEdgeHighlight(makeRoundedBox(L.boomW * 0.78, L.boomH * 0.78, innerLen, 0.022 * S, 2, 2.4)), matBody));
    boomInner.position.set(0, 0, -innerLen * 0.5 + 0.36 * S);
    const boomHead = makeMesh('boom_nose_head', bakeConvexEdgeHighlight(makeRoundedBox(L.boomW * 0.92, L.boomH * 0.96, 0.28 * S, 0.024 * S, 2, 2.4)), matSteel);
    boomHead.position.set(0, -0.02 * S, 0.34 * S);
    const boomWorkLight = makeMesh('boom_nose_worklight', makeRoundedBox(0.14 * S, 0.085 * S, 0.07 * S, 0.012 * S, 1, 2.6), matHeadlight, false);
    boomWorkLight.position.set(0, L.boomH * 0.54, 0.28 * S);
    boomTeleOffset.add(boomInner, boomHead, boomWorkLight);

    // Articulated Auto-Leveling Fork Carriage & Twin Forged Forks
    const carriagePivot = markNamedPart(mountPivotAtLocal('carriage_pivot', boomTeleOffset, [0, -0.06 * S, 0.44 * S], {
        role: 'fork_carriage_tilt', axes: ['x'], limitsDeg: { x: [-45, 35] }
    }));
    const carriageLevelOffset = makeOffsetGroup(carriagePivot, 'carriage_level_offset', { rot: [L.boomLiftRad, 0, 0] });

    const carriageW = 1.24 * S;
    const carriageFrame = markNamedPart(makeMesh('fork_carriage_frame', bakeConvexEdgeHighlight(makeRoundedBox(carriageW, 0.52 * S, 0.10 * S, 0.018 * S, 2, 2.5)), matSteel));
    carriageFrame.position.set(0, 0.04 * S, 0.06 * S);
    const topBar = makeMesh('fork_carriage_top_bar', makeRoundedBox(carriageW + 0.06 * S, 0.08 * S, 0.12 * S, 0.014 * S, 1, 2.6), matBoom);
    topBar.position.set(0, 0.24 * S, 0.09 * S);
    const botBar = makeMesh('fork_carriage_bot_bar', makeRoundedBox(carriageW + 0.06 * S, 0.08 * S, 0.12 * S, 0.014 * S, 1, 2.6), matBoom);
    botBar.position.set(0, -0.18 * S, 0.09 * S);
    carriageLevelOffset.add(carriageFrame, topBar, botBar);

    for (const gx of [-0.46 * S, 0, 0.46 * S]) {
        makeStrutBetween(`carriage_guard_bar_${gx >= 0 ? 'p' : 'n'}${Math.round(Math.abs(gx) * 100)}`, [gx, 0.26 * S, 0.06 * S], [gx, 0.62 * S, 0.06 * S], 0.020 * S, matTrim, { parent: carriageLevelOffset });
    }
    const guardTopRail = makeMesh('carriage_guard_top_rail', makeRoundedBox(carriageW * 0.92, 0.042 * S, 0.048 * S, 0.010 * S, 1, 2.6), matTrim);
    guardTopRail.position.set(0, 0.62 * S, 0.06 * S);
    carriageLevelOffset.add(guardTopRail);

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const fx = sgn * 0.38 * S;
        const shank = makeMesh(`fork_shank_${side}`, bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.56 * S, 0.065 * S, 0.010 * S, 2, 2.5)), matSteel);
        shank.position.set(fx, 0.02 * S, 0.14 * S);
        const tine = makeMesh(`fork_tine_${side}`, bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.058 * S, 1.18 * S, 0.010 * S, 2, 2.5)), matSteel);
        tine.position.set(fx, -0.23 * S, 0.72 * S);
        carriageLevelOffset.add(shank, tine);
    }

    // Coupled Telescoping Hydraulic Cylinders (Zero Static Struts Across Articulated Joints)
    buildTelescopingPiston('boom_lift_piston', chassisPivot, [L.boomX, L.beltlineY - 0.18 * S, 0.26 * S], boomPitchOffset, [0, -L.boomH * 0.48, 1.56 * S], [0.072 * S, 0.044 * S], {
        cylinder: matBody, rod: matChrome
    }, { maxStrokeRatio: 2.3 });

    buildTelescopingPiston('fork_tilt_piston', boomTeleOffset, [0, L.boomH * 0.44, -0.34 * S], carriageLevelOffset, [0, 0.20 * S, 0.06 * S], [0.042 * S, 0.026 * S], {
        cylinder: matBoom, rod: matChrome
    }, { maxStrokeRatio: 2.2 });

    // ---- 5. Optional Front Hydraulic Stabilizers & Roof FOPS Guard (Structure Knob) ----
    if (L.hasStabilizers) {
        const fopsFrame = makeMesh('cab_fops_roof_guard', makeRecessedPanel(L.cabW + 0.02 * S, 0.07 * S, cabLen * 0.66, 0.048 * S, 0.036 * S, 0.008 * S, { upAxis: '+y' }), matTrim);
        fopsFrame.position.set(L.cabX, L.cabRoofY + 0.07 * S, cabMidZ + 0.08 * S);
        cabGroup.add(fopsFrame);

        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const stabPivot = markNamedPart(mountPivotAtLocal(`stabilizer_${side}_pivot`, chassisPivot, [
                sgn * 0.78 * S, L.groundClearance + 0.34 * S, L.length * 0.5 - 0.06 * S
            ], { role: 'outrigger_leg', axes: ['x'], limitsDeg: { x: [-10, 68] } }));
            const stabOff = makeOffsetGroup(stabPivot, `stabilizer_${side}_offset`, { rot: [openAmount * 0.58, 0, 0] });
            const legBeam = makeMesh(`stabilizer_leg_${side}`, bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.18 * S, 0.54 * S, 0.018 * S, 2, 2.5)), matBody);
            legBeam.position.set(0, -0.06 * S, 0.24 * S);
            const footPad = makeMesh(`stabilizer_pad_${side}`, makeRoundedBox(0.30 * S, 0.075 * S, 0.28 * S, 0.014 * S, 2, 2.5), matTrim);
            footPad.position.set(0, -0.14 * S, 0.48 * S);
            stabOff.add(legBeam, footPad);
        }
    }

    // ---- 6. Lighting, Amber Strobe Beacon & Night Mode Emissives ----
    const beaconBase = makeMesh('cab_beacon_base', makeLatheProfile([[0, 0], [L.rBeacon * 1.15, 0], [L.rBeacon * 1.05, 0.045 * S], [0, 0.045 * S]], 10), matTrim);
    beaconBase.position.set(L.cabX - 0.24 * S, L.cabRoofY + 0.045 * S, L.cabRearZ + 0.24 * S);
    const beaconLens = makeMesh('cab_beacon_lens', makeLatheProfile([[0, 0], [L.rBeacon, 0], [L.rBeacon * 0.92, 0.12 * S], [L.rBeacon * 0.55, 0.16 * S], [0, 0.16 * S]], 12), matBeacon, false);
    beaconLens.position.set(L.cabX - 0.24 * S, L.cabRoofY + 0.088 * S, L.cabRearZ + 0.24 * S);
    cabGroup.add(beaconBase, beaconLens);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const hlBezel = makeMesh(`headlight_bezel_${tag}`, makeRecessedPanel(0.24 * S, 0.14 * S, 0.07 * S, 0.020 * S, 0.032 * S, 0.006 * S), matTrim);
        hlBezel.position.set(sgn * 0.64 * S, L.beltlineY - 0.22 * S, L.length * 0.5 - 0.02 * S);
        const hlLens = makeMesh(`headlight_lens_${tag}`, makeRoundedBox(0.18 * S, 0.085 * S, 0.024 * S, 0.008 * S, 1, 2.8), matHeadlight, false);
        hlLens.position.set(sgn * 0.64 * S, L.beltlineY - 0.22 * S, L.length * 0.5 + 0.015 * S);

        const cabLight = makeMesh(`cab_worklight_${tag}`, makeRoundedBox(0.15 * S, 0.09 * S, 0.07 * S, 0.012 * S, 1, 2.6), matHeadlight, false);
        cabLight.position.set(L.cabX + sgn * 0.28 * S, L.cabRoofY + 0.02 * S, L.cabFrontZ + 0.04 * S);

        const tlBezel = makeMesh(`taillight_bezel_${tag}`, makeRecessedPanel(0.24 * S, 0.13 * S, 0.07 * S, 0.018 * S, 0.030 * S, 0.006 * S), matTrim);
        tlBezel.rotation.y = Math.PI;
        tlBezel.position.set(sgn * 0.68 * S, L.groundClearance + 0.68 * S, -L.length * 0.5 - 0.24 * S);
        const tlLens = makeMesh(`taillight_lens_${tag}`, makeRoundedBox(0.18 * S, 0.075 * S, 0.024 * S, 0.008 * S, 1, 2.8), matTailLight, false);
        tlLens.position.set(sgn * 0.68 * S, L.groundClearance + 0.68 * S, -L.length * 0.5 - 0.275 * S);

        chassisPivot.add(hlBezel, hlLens, cabLight, tlBezel, tlLens);
    }

    // ---- 7. Heavy Off-Road Axles, Fender Flares & 4 Wheels ----
    const flareGeo = new THREE.TorusGeometry(L.rWheel + 0.068 * S, 0.044 * S, 6, 14, Math.PI);
    flareGeo.rotateY(Math.PI * 0.5);
    for (const [axleTag, zPos, canSteer] of [['f', L.frontAxleZ, true], ['r', L.rearAxleZ, false]]) {
        makeStrutBetween(`axle_shaft_${axleTag}`, [-L.trackHalfW, L.rWheel, zPos], [L.trackHalfW, L.rWheel, zPos], 0.068 * S, matSteel, { parent: chassisPivot });
        const diff = makeMesh(`axle_diff_${axleTag}`, makeRoundedBox(0.28 * S, 0.26 * S, 0.28 * S, 0.06 * S, 2, 2.2), matTrim);
        diff.position.set(0, L.rWheel, zPos);
        chassisPivot.add(diff);

        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const flare = makeMesh(`fender_flare_${axleTag}${side}`, flareGeo, matTrim);
            flare.position.set(sgn * (L.width * 0.5 + 0.03 * S), L.rWheel, zPos);
            chassisPivot.add(flare);

            const host = canSteer
                ? mountPivotAtLocal(`steer_${axleTag}${side}_pivot`, chassisPivot, [sgn * L.trackHalfW, L.rWheel, zPos], {
                    role: 'wheel_steer', axes: ['y'], limitsDeg: { y: [-35, 35] }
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

    // ---- 8. Strongly-Bound Sockets & Analytical Colliders ----
    addSocket('driver_seat', chassisPivot, [L.cabX, L.cabFloorY + 0.28 * S, cabMidZ - 0.16 * S], [0, 0, 0], {
        accepts: ['character_driver']
    });
    addSocket('claw_tip', carriageLevelOffset, [0, -0.16 * S, 0.68 * S], [0, 0, 0], {
        accepts: ['prop_small', 'pickup']
    });

    addAutoCollider(chassisPivot, { name: 'col_th_chassis', type: 'box', parentNode: chassisPivot, layer: 'vehicle' });
    addAutoCollider(boomOuter, { name: 'col_th_boom', type: 'box', parentNode: boomPitchOffset, layer: 'vehicle' });
    addAutoCollider(carriageFrame, { name: 'col_th_forks', type: 'box', parentNode: carriageLevelOffset, layer: 'vehicle' });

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