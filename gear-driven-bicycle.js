// Asset: gear_driven_bicycle | Pack: vehicle_pack | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16A_wheeled_aircraft | Rig: wheeled_vehicle | Multi-Speed Drivetrain & Spoked Wheels

export const meta = {
    id: 'gear_driven_bicycle',
    name: 'Gear Driven Bicycle',
    pack: 'vehicle_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.05, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['driveable_vehicle', 'rotary_drivetrain', 'steerable_fork'],
    sceneTags: ['vehicle', 'bicycle', 'gears', 'commuter', 'stylized_hero'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'urban_cobalt', options: ['urban_cobalt', 'crimson_racer', 'emerald_commuter', 'brass_vintage'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        frameLength: { type: 'number', group: 'proportion', default: 1.12, min: 0.98, max: 1.26, step: 0.07 },
        hasCargoRack: { type: 'boolean', group: 'structure', default: true },
        steerAngle: { type: 'number', group: 'state', default: 0.0, min: -0.5, max: 0.5, step: 0.1 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Urban Commuter', values: { colorway: 'urban_cobalt', accentColor: '', frameLength: 1.12, hasCargoRack: true, steerAngle: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Track Bike', values: { colorway: 'crimson_racer', accentColor: '', frameLength: 0.98, hasCargoRack: false, steerAngle: 0.0, nightMode: false, scale: 0.9 } },
        grand_max: { label: 'Touring Cruiser', values: { colorway: 'emerald_commuter', accentColor: '', frameLength: 1.26, hasCargoRack: true, steerAngle: 0.3, nightMode: false, scale: 1.1 } },
        night_or_state: { label: 'Night Sprinter', values: { colorway: 'urban_cobalt', accentColor: '#00E5FF', frameLength: 1.12, hasCargoRack: false, steerAngle: -0.2, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Vintage Brass Racer', values: { colorway: 'brass_vintage', accentColor: '#FF9E2C', frameLength: 1.19, hasCargoRack: false, steerAngle: 0.2, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['bicycle_repair_stand', 'urban_bike_rack', 'courier_delivery_box', 'commuter_cyclist_helmet'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, lodSeg, strictLayout, inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeCogPoints, makeBeveledExtrude, makeLatheProfile, makeTaperedTube, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['urban_cobalt', 'crimson_racer', 'emerald_commuter', 'brass_vintage'], 'urban_cobalt');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const frameLength = clamp(options.frameLength, 0.98, 1.26, 1.12);
    const hasCargoRack = options.hasCargoRack !== undefined ? Boolean(options.hasCargoRack) : true;
    const steerAngle = clamp(options.steerAngle, -0.5, 0.5, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, frameLength, hasCargoRack, steerAngle, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        urban_cobalt: { frame: '#2F6FD6', trim: '#262C36', leather: '#6B4226', rim: '#C2CDD8', brass: '#D4A24C', light: '#FFF3C4' },
        crimson_racer: { frame: '#C93B4B', trim: '#1E222A', leather: '#332C28', rim: '#2E3440', brass: '#E0A83E', light: '#FFE8A3' },
        emerald_commuter: { frame: '#2E7D54', trim: '#28302C', leather: '#7C4D2B', rim: '#D2DCE4', brass: '#D8A648', light: '#FFF4CC' },
        brass_vintage: { frame: '#3A434E', trim: '#242930', leather: '#7A4322', rim: '#C89B46', brass: '#E2B254', light: '#FFBE55' }
    };
    const pal = PALETTES[colorway] || PALETTES.urban_cobalt;
    const lightHex = resolveHex(accentColor, pal.light);

    const wheelbase = frameLength * S;
    const frontAxleZ = wheelbase * 0.5;
    const rearAxleZ = -wheelbase * 0.5;

    const L = strictLayout({
        S,
        wheelbase,
        frontAxleZ,
        rearAxleZ,
        rWheel: 0.34 * S,
        rRim: 0.305 * S,
        rTireTube: 0.036 * S,
        rRimTube: 0.017 * S,
        rHub: 0.026 * S,
        rTubeMain: 0.020 * S,
        rTubeStay: 0.011 * S,
        bbZ: -0.06 * S,
        bbY: 0.30 * S,
        seatTopZ: -0.22 * S,
        seatTopY: 0.80 * S,
        saddleY: 0.94 * S,
        headBotZ: frontAxleZ - 0.11 * S,
        headBotY: 0.68 * S,
        headTopZ: frontAxleZ - 0.16 * S,
        headTopY: 0.85 * S,
        stemTopZ: frontAxleZ - 0.13 * S,
        stemTopY: 0.97 * S,
        barHalfW: 0.27 * S,
        dropoutHalfX: 0.068 * S,
        forkHalfX: 0.056 * S,
        driveX: -0.056 * S,
        rotorX: 0.044 * S,
        rChainringOuter: 0.105 * S,
        rChainringInner: 0.072 * S,
        rCassetteMax: 0.064 * S,
        rCassetteMin: 0.030 * S,
        crankLen: 0.165 * S,
        hasCargoRack: hasCargoRack ? 1 : 0
    });

    const matFrame = makeMat('mat_bike_frame', 'primary_surface', {
        color: pal.frame, roughness: 0.22, metalness: 0.16, hdrClearcoat: 0.85, weathering: roleProfile.weatheringPreset
    });
    const matTrim = makeMat('mat_bike_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.56, metalness: 0.24, microKind: 'knurled_grip'
    });
    const matTire = makeMat('mat_bike_tire', 'secondary_trim', {
        color: '#20242B', roughness: 0.88, metalness: 0.02, microKind: 'rubber', aoAxis: 'radial_x'
    });
    const matGrip = makeMat('mat_bike_grip', 'secondary_trim', {
        color: '#23272F', roughness: 0.84, metalness: 0.03, microKind: 'knurled_grip'
    });
    const matRim = makeMat('mat_bike_rim', 'metal_hardware', {
        color: pal.rim, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, aoAxis: 'radial_x'
    });
    const matGear = makeMat('mat_bike_gear', 'metal_hardware', {
        color: '#B8C4D0', roughness: 0.26, metalness: 0.56, hdrMetalness: 0.92, aoAxis: 'radial_x'
    });
    const matChain = makeMat('mat_bike_chain', 'metal_hardware', {
        color: '#4E5662', roughness: 0.36, metalness: 0.54, hdrMetalness: 0.84
    });
    const matHub = makeMat('mat_bike_hub', 'metal_hardware', {
        color: '#8D98A6', roughness: 0.22, metalness: 0.56, hdrMetalness: 0.90, aoAxis: 'radial_y'
    });
    const matBrass = makeMat('mat_bike_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
    });
    const matLeather = makeMat('mat_bike_leather', 'cloth_accent', {
        color: pal.leather, roughness: 0.72, metalness: 0.04, microKind: 'leather'
    });
    const matWood = makeMat('mat_bike_wood', 'wood_natural', {
        color: '#9C6B3F', roughness: 0.74, metalness: 0.03, microKind: 'wood'
    });
    const matGlass = makeMat('mat_bike_glass', 'glass_clear', {
        color: '#D8F0FF', roughness: 0.08, metalness: 0.12, transparent: true, opacity: 0.48, side: THREE.FrontSide, depthWrite: false
    });
    const matLight = makeMat('mat_bike_headlight', 'emissive_core', {
        color: lightHex, roughness: 0.12, metalness: 0.05,
        emissive: lightHex, emissiveIntensity: nightMode ? 1.6 : 0.22,
        dayEmissive: lightHex, dayEmissiveIntensity: 0.22, nightEmissive: lightHex, nightEmissiveIntensity: 1.6, nightUseAccent: true
    });
    const matTailLight = makeMat('mat_bike_taillight', 'emissive_core', {
        color: '#FF2A3C', roughness: 0.14, metalness: 0.05,
        emissive: '#FF2A3C', emissiveIntensity: nightMode ? 1.5 : 0.25,
        dayEmissive: '#FF2A3C', dayEmissiveIntensity: 0.25, nightEmissive: '#FF2A3C', nightEmissiveIntensity: 1.5, nightUseAccent: false
    });
    const matReflector = makeMat('mat_bike_reflector', 'emissive_core', {
        color: '#FF9E2C', roughness: 0.16, metalness: 0.10,
        emissive: '#FF9E2C', emissiveIntensity: nightMode ? 0.9 : 0.12,
        dayEmissive: '#FF9E2C', dayEmissiveIntensity: 0.12, nightEmissive: '#FF9E2C', nightEmissiveIntensity: 0.9, nightUseAccent: false
    });

    const badgeDecalMat = makeCanvasDecal('mat_bike_headbadge', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5;
        const cy = h * 0.5;
        const rad = w * 0.44;
        ctx.fillStyle = '#1E242E';
        ctx.beginPath();
        ctx.arc(cx, cy, rad, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 18;
        ctx.stroke();
        ctx.strokeStyle = '#EEF5FB';
        ctx.lineWidth = 6;
        ctx.beginPath();
        ctx.arc(cx, cy, rad * 0.72, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = '#D4A24C';
        ctx.font = 'bold 110px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('GD-7', cx, cy + 6, w * 0.62);
    }, { width: 512, height: 512, clipCircle: true, roughness: 0.28, metalness: 0.45 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.urban_cobalt;
        const lx = rHex(applied.accentColor, p.light);
        if (matByName.mat_bike_frame) matByName.mat_bike_frame.color.set(p.frame);
        if (matByName.mat_bike_trim) matByName.mat_bike_trim.color.set(p.trim);
        if (matByName.mat_bike_leather) matByName.mat_bike_leather.color.set(p.leather);
        if (matByName.mat_bike_rim) matByName.mat_bike_rim.color.set(p.rim);
        if (matByName.mat_bike_brass) matByName.mat_bike_brass.color.set(p.brass);
        if (matByName.mat_bike_headlight) {
            matByName.mat_bike_headlight.color.set(lx);
            setDayEmissive(matByName.mat_bike_headlight, lx, 0.22);
            setNightEmissive(matByName.mat_bike_headlight, lx, 1.6);
        }
    });

    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, 0, 0], {
        role: 'vehicle_chassis', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-8, 8], z: [-18, 18] }
    }));

    // ---- 1. DIAMOND FRAME & STRUCTURAL TUBING ----
    const tubeSeg = lodSeg(10, 6);
    const bbShellGeo = makeLatheProfile([
        [0, -0.044 * S], [0.029 * S, -0.044 * S], [0.032 * S, -0.034 * S],
        [0.032 * S, 0.034 * S], [0.029 * S, 0.044 * S], [0, 0.044 * S]
    ], lodSeg(14, 8));
    bbShellGeo.rotateZ(Math.PI * 0.5);
    const bbShell = markNamedPart(makeMesh('frame_bb_shell', bbShellGeo, matFrame));
    bbShell.position.set(0, L.bbY, L.bbZ);
    chassisPivot.add(bbShell);
    bbShellGeo.dispose();

    const pBB = [0, L.bbY, L.bbZ];
    const pSeatTop = [0, L.seatTopY, L.seatTopZ];
    const pHeadBot = [0, L.headBotY, L.headBotZ];
    const pHeadTop = [0, L.headTopY, L.headTopZ];

    markNamedPart(makeStrutBetween('frame_head_tube', pHeadBot, pHeadTop, [L.rTubeMain * 1.18, L.rTubeMain * 1.18], matFrame, { embed: 0.012 * S, radialSeg: tubeSeg, parent: chassisPivot }));
    markNamedPart(makeStrutBetween('frame_seat_tube', pBB, pSeatTop, [L.rTubeMain, L.rTubeMain * 0.96], matFrame, { embed: 0.015 * S, radialSeg: tubeSeg, parent: chassisPivot }));
    markNamedPart(makeStrutBetween('frame_down_tube', pBB, [0, L.headBotY + 0.03 * S, L.headBotZ - 0.01 * S], [L.rTubeMain * 1.12, L.rTubeMain * 1.05], matFrame, { embed: 0.015 * S, radialSeg: tubeSeg, parent: chassisPivot }));
    markNamedPart(makeStrutBetween('frame_top_tube', [0, L.seatTopY - 0.03 * S, L.seatTopZ + 0.01 * S], [0, L.headTopY - 0.025 * S, L.headTopZ - 0.005 * S], [L.rTubeMain * 0.92, L.rTubeMain * 0.96], matFrame, { embed: 0.015 * S, radialSeg: tubeSeg, parent: chassisPivot }));

    const badgePlate = makeMesh('frame_headbadge_plate', makeRoundedBox(0.034 * S, 0.044 * S, 0.012 * S, 0.004 * S, 2, 2.4), matTrim);
    badgePlate.position.set(0, (L.headBotY + L.headTopY) * 0.5, (L.headBotZ + L.headTopZ) * 0.5 + L.rTubeMain * 1.08);
    badgePlate.rotation.x = -0.28;
    chassisPivot.add(badgePlate);
    mountSurfaceDecal('frame_headbadge_decal', badgePlate, badgeDecalMat, [0.028 * S, 0.028 * S], { face: '+z', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: badgePlate });

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const pRearDrop = [sgn * L.dropoutHalfX, L.rWheel, L.rearAxleZ];
        makeStrutBetween(`frame_chainstay_${tag}`, [sgn * 0.032 * S, L.bbY, L.bbZ], pRearDrop, [L.rTubeStay * 1.15, L.rTubeStay * 0.85], matFrame, { embed: 0.012 * S, radialSeg: 8, parent: chassisPivot });
        makeStrutBetween(`frame_seatstay_${tag}`, [sgn * 0.016 * S, L.seatTopY - 0.045 * S, L.seatTopZ], pRearDrop, [L.rTubeStay * 0.9, L.rTubeStay * 0.8], matFrame, { embed: 0.012 * S, radialSeg: 8, parent: chassisPivot });
        const dropPlate = makeMesh(`rear_dropout_${tag}`, makeRoundedBox(0.012 * S, 0.046 * S, 0.042 * S, 0.004 * S, 1, 2.4), matTrim);
        dropPlate.position.set(sgn * L.dropoutHalfX, L.rWheel, L.rearAxleZ);
        chassisPivot.add(dropPlate);
    }

    makeStrutBetween('rear_brake_bridge', [-0.048 * S, L.rWheel + 0.25 * S, L.rearAxleZ + 0.16 * S], [0.048 * S, L.rWheel + 0.25 * S, L.rearAxleZ + 0.16 * S], 0.008 * S, matTrim, { embed: 0.01 * S, radialSeg: 6, parent: chassisPivot });
    const rearCaliper = makeMesh('rear_disc_caliper', bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.052 * S, 0.048 * S, 0.008 * S, 2, 2.4)), matTrim);
    rearCaliper.position.set(L.rotorX + 0.004 * S, L.rWheel + 0.072 * S, L.rearAxleZ + 0.048 * S);
    chassisPivot.add(rearCaliper);

    // Seatpost & Sculpted Saddle
    const seatClamp = makeMesh('seatpost_clamp', makeRoundedBox(0.046 * S, 0.024 * S, 0.046 * S, 0.008 * S, 2, 2.5), matBrass);
    seatClamp.position.set(0, L.seatTopY, L.seatTopZ);
    chassisPivot.add(seatClamp);
    makeStrutBetween('seatpost_shaft', pSeatTop, [0, L.saddleY - 0.02 * S, L.seatTopZ - 0.04 * S], 0.014 * S, matTrim, { embed: 0.015 * S, radialSeg: 8, parent: chassisPivot });

    const saddleBody = markNamedPart(makeMesh('bike_saddle', bakeConvexEdgeHighlight(makeRoundedBox(0.145 * S, 0.042 * S, 0.26 * S, 0.018 * S, 3, 2.3, 0.85)), matLeather));
    saddleBody.position.set(0, L.saddleY, L.seatTopZ - 0.03 * S);
    const saddleNose = makeMesh('bike_saddle_nose', makeRoundedBox(0.068 * S, 0.034 * S, 0.11 * S, 0.014 * S, 2, 2.4), matLeather);
    saddleNose.position.set(0, L.saddleY - 0.004 * S, L.seatTopZ + 0.08 * S);
    chassisPivot.add(saddleBody, saddleNose);
    for (const sgn of [-1, 1]) {
        makeStrutBetween(`saddle_rail_${sgn > 0 ? 'l' : 'r'}`, [sgn * 0.028 * S, L.saddleY - 0.028 * S, L.seatTopZ - 0.11 * S], [sgn * 0.024 * S, L.saddleY - 0.026 * S, L.seatTopZ + 0.05 * S], 0.0045 * S, matGear, { embed: 0.008 * S, radialSeg: 6, parent: chassisPivot });
    }

    // Water Bottle Cage & Bottle (Secondary Frame Detail)
    const bottleZ = (L.bbZ + L.headBotZ) * 0.5 - 0.02 * S;
    const bottleY = (L.bbY + L.headBotY) * 0.5 + 0.055 * S;
    const bottleGeo = makeLatheProfile([
        [0, 0], [0.034 * S, 0], [0.036 * S, 0.02 * S], [0.036 * S, 0.135 * S],
        [0.026 * S, 0.155 * S], [0.030 * S, 0.178 * S], [0.012 * S, 0.184 * S], [0.012 * S, 0.205 * S], [0, 0.205 * S]
    ], lodSeg(12, 8));
    const bottle = makeMesh('frame_water_bottle', bottleGeo, matBrass);
    bottle.position.set(0, bottleY - 0.06 * S, bottleZ - 0.04 * S);
    bottle.rotation.x = 0.72;
    chassisPivot.add(bottle);
    bottleGeo.dispose();

    // ---- 2. GEAR-DRIVEN DRIVETRAIN (CRANKSET, CHAINRINGS, DERAILLEUR & CHAIN) ----
    const crankPivot = markNamedPart(mountPivotAtLocal('crank_pivot', chassisPivot, [0, L.bbY, L.bbZ], {
        role: 'crank_drive', axes: ['x'], limitsDeg: { x: [-360, 360] }
    }));

    const outerRingGeo = makeBeveledExtrude(makeCogPoints(28, L.rChainringOuter, L.rChainringOuter * 0.87, 0.48), 0.008 * S, 0.002 * S, { axis: 'x', bevelSegments: 1 });
    const innerRingGeo = makeBeveledExtrude(makeCogPoints(20, L.rChainringInner, L.rChainringInner * 0.85, 0.48), 0.007 * S, 0.002 * S, { axis: 'x', bevelSegments: 1 });
    const outerChainring = markNamedPart(makeMesh('drivetrain_chainring_outer', outerRingGeo, matGear));
    outerChainring.position.set(L.driveX, 0, 0);
    const innerChainring = makeMesh('drivetrain_chainring_inner', innerRingGeo, matBrass);
    innerChainring.position.set(L.driveX + 0.012 * S, 0, 0);
    const bashGuardGeo = new THREE.TorusGeometry(L.rChainringOuter * 0.96, 0.006 * S, 6, lodSeg(24, 14));
    bashGuardGeo.rotateY(Math.PI * 0.5);
    const bashGuard = makeMesh('drivetrain_bashguard', bashGuardGeo, matTrim);
    bashGuard.position.set(L.driveX - 0.008 * S, 0, 0);
    crankPivot.add(outerChainring, innerChainring, bashGuard);
    outerRingGeo.dispose();
    innerRingGeo.dispose();
    bashGuardGeo.dispose();

    for (let i = 0; i < 5; i++) {
        const ang = (i / 5) * Math.PI * 2;
        makeStrutBetween(`chainring_spider_${i}`, [L.driveX, 0, 0], [L.driveX, Math.sin(ang) * L.rChainringOuter * 0.82, Math.cos(ang) * L.rChainringOuter * 0.82], 0.007 * S, matTrim, { embed: 0.005 * S, radialSeg: 6, parent: crankPivot });
    }

    makeStrutBetween('crank_spindle', [-0.072 * S, 0, 0], [0.072 * S, 0, 0], 0.012 * S, matGear, { radialSeg: 8, parent: crankPivot });
    for (const [tag, sgn, yDir] of [['r', -1, 1], ['l', 1, -1]]) {
        const armX = sgn * 0.072 * S;
        const arm = makeMesh(`crank_arm_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, L.crankLen + 0.025 * S, 0.028 * S, 0.005 * S, 2, 2.5)), matTrim);
        arm.position.set(armX, yDir * L.crankLen * 0.5, 0);
        const pedalX = sgn * 0.122 * S;
        const pedalY = yDir * L.crankLen;
        makeStrutBetween(`pedal_axle_${tag}`, [armX, pedalY, 0], [pedalX, pedalY, 0], 0.006 * S, matGear, { embed: 0.006 * S, radialSeg: 6, parent: crankPivot });
        const pedal = markNamedPart(makeMesh(`pedal_platform_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.022 * S, 0.095 * S, 0.006 * S, 2, 2.5)), matTrim));
        pedal.position.set(pedalX, pedalY, 0);
        const ref = makeMesh(`pedal_reflector_${tag}`, makeRoundedBox(0.048 * S, 0.010 * S, 0.012 * S, 0.002 * S, 1, 2.4), matReflector, false);
        ref.position.set(pedalX, pedalY, -0.046 * S);
        crankPivot.add(arm, pedal, ref);
    }

    // Rear Derailleur & Twin Jockey Gears (mounted to right rear dropout on chassis_pivot)
    const derPivotY = L.rWheel - 0.068 * S;
    const derPivotZ = L.rearAxleZ - 0.015 * S;
    const derBody = markNamedPart(makeMesh('rear_derailleur_body', bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.056 * S, 0.046 * S, 0.006 * S, 2, 2.4)), matTrim));
    derBody.position.set(L.driveX - 0.008 * S, derPivotY + 0.022 * S, derPivotZ);
    const derCage = makeMesh('rear_derailleur_cage', makeRoundedBox(0.014 * S, 0.088 * S, 0.030 * S, 0.004 * S, 1, 2.4), matTrim);
    derCage.position.set(L.driveX - 0.002 * S, derPivotY - 0.028 * S, derPivotZ + 0.018 * S);
    derCage.rotation.x = 0.42;
    chassisPivot.add(derBody, derCage);

    const jockeyGeo = makeBeveledExtrude(makeCogPoints(10, 0.022 * S, 0.016 * S, 0.48), 0.008 * S, 0.0015 * S, { axis: 'x', bevelSegments: 1 });
    const pJockeyUpper = [L.driveX, derPivotY - 0.005 * S, derPivotZ + 0.008 * S];
    const pJockeyLower = [L.driveX, derPivotY - 0.055 * S, derPivotZ + 0.030 * S];
    const jockeyUpper = makeMesh('derailleur_jockey_upper', jockeyGeo, matBrass);
    jockeyUpper.position.set(...pJockeyUpper);
    const jockeyLower = makeMesh('derailleur_jockey_lower', jockeyGeo, matBrass);
    jockeyLower.position.set(...pJockeyLower);
    chassisPivot.add(jockeyUpper, jockeyLower);
    jockeyGeo.dispose();

    const frontDer = makeMesh('front_derailleur_cage', makeRoundedBox(0.028 * S, 0.048 * S, 0.072 * S, 0.005 * S, 1, 2.4), matTrim);
    frontDer.position.set(L.driveX + 0.006 * S, L.bbY + L.rChainringOuter + 0.022 * S, L.bbZ - 0.02 * S);
    chassisPivot.add(frontDer);

    // Continuous Drive Chain (Upper Tension Run + Lower Derailleur Run)
    const chainTopPts = [
        [L.driveX, L.bbY + L.rChainringOuter * 0.94, L.bbZ],
        [L.driveX, (L.bbY + L.rChainringOuter * 0.94 + L.rWheel + L.rCassetteMax * 0.72) * 0.5, (L.bbZ + L.rearAxleZ) * 0.5],
        [L.driveX, L.rWheel + L.rCassetteMax * 0.72, L.rearAxleZ]
    ];
    const chainBotPts = [
        [L.driveX, L.bbY - L.rChainringOuter * 0.94, L.bbZ],
        [L.driveX, (L.bbY - L.rChainringOuter * 0.94 + pJockeyLower[1] - 0.016 * S) * 0.5, (L.bbZ + pJockeyLower[2]) * 0.5],
        [L.driveX, pJockeyLower[1] - 0.016 * S, pJockeyLower[2]],
        [L.driveX, pJockeyUpper[1], pJockeyUpper[2] - 0.016 * S],
        [L.driveX, L.rWheel - L.rCassetteMax * 0.72, L.rearAxleZ]
    ];
    const chainTopGeo = makeTaperedTube(chainTopPts, 0.0075 * S, 10, 6, { profile: 'rect', aspect: 1.35, normalHint: [0, 1, 0] });
    const chainBotGeo = makeTaperedTube(chainBotPts, 0.0075 * S, 14, 6, { profile: 'rect', aspect: 1.35, normalHint: [0, 1, 0] });
    chassisPivot.add(markNamedPart(makeMesh('drivetrain_chain_upper', chainTopGeo, matChain)), makeMesh('drivetrain_chain_lower', chainBotGeo, matChain));
    chainTopGeo.dispose();
    chainBotGeo.dispose();

    // ---- 3. SPOKED BICYCLE WHEEL BUILDER (REAR + CASSETTE & FRONT) ----
    const tireGeo = new THREE.TorusGeometry(L.rWheel - L.rTireTube, L.rTireTube, lodSeg(10, 8), lodSeg(28, 18));
    tireGeo.rotateY(Math.PI * 0.5);
    const rimGeo = new THREE.TorusGeometry(L.rRim, L.rRimTube, lodSeg(8, 6), lodSeg(26, 16));
    rimGeo.rotateY(Math.PI * 0.5);
    const hubGeo = makeLatheProfile([
        [0, -0.056 * S], [L.rHub * 0.68, -0.056 * S], [L.rHub, -0.042 * S],
        [L.rHub, -0.028 * S], [L.rHub * 0.62, -0.024 * S], [L.rHub * 0.62, 0.024 * S],
        [L.rHub, 0.028 * S], [L.rHub, 0.042 * S], [L.rHub * 0.68, 0.056 * S], [0, 0.056 * S]
    ], lodSeg(14, 8));
    hubGeo.rotateZ(Math.PI * 0.5);
    const rotorGeo = makeBeveledExtrude(makeCogPoints(12, 0.088 * S, 0.076 * S, 0.55), 0.004 * S, 0.001 * S, { axis: 'x', bevelSegments: 1 });

    const wheelRearPivot = markNamedPart(mountPivotAtLocal('wheel_rear_pivot', chassisPivot, [0, L.rWheel, L.rearAxleZ], {
        role: 'wheel_roll', axes: ['x'], limitsDeg: { x: [-360, 360] }
    }));
    const steerFrontPivot = markNamedPart(mountPivotAtLocal('steer_front_pivot', chassisPivot, [0, L.headBotY, L.headBotZ], {
        role: 'wheel_steer', axes: ['y'], limitsDeg: { y: [-42, 42] }
    }));
    const steerFrontOffset = makeOffsetGroup(steerFrontPivot, 'steer_front_offset', { rot: [0, steerAngle, 0] });
    const wheelFrontPivot = markNamedPart(mountPivotAtLocal('wheel_front_pivot', steerFrontOffset, [0, L.rWheel - L.headBotY, L.frontAxleZ - L.headBotZ], {
        role: 'wheel_roll', axes: ['x'], limitsDeg: { x: [-360, 360] }
    }));

    const spokeCount = 8;
    for (const [wTag, wPivot] of [['rear', wheelRearPivot], ['front', wheelFrontPivot]]) {
        wPivot.add(
            markNamedPart(makeMesh(`wheel_${wTag}_tire`, tireGeo, matTire)),
            makeMesh(`wheel_${wTag}_rim`, rimGeo, matRim),
            makeMesh(`wheel_${wTag}_hub`, hubGeo, matHub)
        );
        const rotor = makeMesh(`wheel_${wTag}_rotor`, rotorGeo, matGear);
        rotor.position.set(L.rotorX, 0, 0);
        wPivot.add(rotor);

        for (let i = 0; i < spokeCount; i++) {
            const ang = (i / spokeCount) * Math.PI * 2;
            const flX = (i % 2 === 0 ? 1 : -1) * 0.032 * S;
            makeStrutBetween(
                `wheel_${wTag}_spoke_${i}`,
                [flX, Math.sin(ang) * L.rHub * 0.85, Math.cos(ang) * L.rHub * 0.85],
                [0, Math.sin(ang + 0.14) * L.rRim, Math.cos(ang + 0.14) * L.rRim],
                0.0032 * S, matGear, { embed: 0.006 * S, radialSeg: 5, parent: wPivot }
            );
        }
        const reflector = makeMesh(`wheel_${wTag}_reflector`, makeRoundedBox(0.012 * S, 0.055 * S, 0.022 * S, 0.003 * S, 1, 2.4), matReflector, false);
        reflector.position.set(0, L.rRim - 0.055 * S, 0);
        wPivot.add(reflector);
    }
    tireGeo.dispose();
    rimGeo.dispose();
    hubGeo.dispose();
    rotorGeo.dispose();

    // 5-Speed Stepped Rear Gear Cassette on wheel_rear_pivot
    const cassetteSteps = [
        { teeth: 22, r: L.rCassetteMax, x: -0.028 * S },
        { teeth: 19, r: L.rCassetteMax * 0.86, x: -0.036 * S },
        { teeth: 16, r: L.rCassetteMax * 0.72, x: -0.044 * S },
        { teeth: 14, r: L.rCassetteMax * 0.59, x: -0.052 * S },
        { teeth: 12, r: L.rCassetteMin, x: -0.060 * S }
    ];
    for (let i = 0; i < cassetteSteps.length; i++) {
        const c = cassetteSteps[i];
        const cogGeo = makeBeveledExtrude(makeCogPoints(c.teeth, c.r, c.r * 0.84, 0.48), 0.0055 * S, 0.0012 * S, { axis: 'x', bevelSegments: 1 });
        const cogMesh = makeMesh(`rear_cassette_cog_${i}`, cogGeo, i === 0 ? matBrass : matGear);
        cogMesh.position.set(c.x, 0, 0);
        wheelRearPivot.add(cogMesh);
        cogGeo.dispose();
    }

    // ---- 4. FRONT FORK, STEERING HANDLEBARS, SHIFTERS, BELL & HEADLIGHT ----
    const forkDropY = L.rWheel - L.headBotY;
    const forkDropZ = L.frontAxleZ - L.headBotZ;
    const stemTopLocalY = L.stemTopY - L.headBotY;
    const stemTopLocalZ = L.stemTopZ - L.headBotZ;
    const headTopLocalY = L.headTopY - L.headBotY;
    const headTopLocalZ = L.headTopZ - L.headBotZ;

    const forkCrown = markNamedPart(makeMesh('front_fork_crown', bakeConvexEdgeHighlight(makeRoundedBox(L.forkHalfX * 2.2, 0.042 * S, 0.052 * S, 0.010 * S, 2, 2.5)), matFrame));
    forkCrown.position.set(0, -0.015 * S, 0.008 * S);
    steerFrontOffset.add(forkCrown);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        makeStrutBetween(`front_fork_blade_${tag}`, [sgn * L.forkHalfX * 0.86, -0.015 * S, 0.012 * S], [sgn * L.forkHalfX, forkDropY, forkDropZ], [0.016 * S, 0.011 * S], matFrame, { embed: 0.014 * S, radialSeg: 8, parent: steerFrontOffset });
    }
    const frontCaliper = makeMesh('front_disc_caliper', bakeConvexEdgeHighlight(makeRoundedBox(0.030 * S, 0.050 * S, 0.046 * S, 0.008 * S, 2, 2.4)), matTrim);
    frontCaliper.position.set(L.rotorX + 0.004 * S, forkDropY + 0.072 * S, forkDropZ - 0.045 * S);
    steerFrontOffset.add(frontCaliper);

    makeStrutBetween('steering_stem_riser', [0, headTopLocalY, headTopLocalZ], [0, stemTopLocalY, stemTopLocalZ], 0.015 * S, matTrim, { embed: 0.015 * S, radialSeg: 8, parent: steerFrontOffset });
    const stemClamp = makeMesh('handlebar_clamp', bakeConvexEdgeHighlight(makeRoundedBox(0.058 * S, 0.044 * S, 0.054 * S, 0.010 * S, 2, 2.5)), matBrass);
    stemClamp.position.set(0, stemTopLocalY, stemTopLocalZ + 0.025 * S);
    steerFrontOffset.add(stemClamp);

    const barPts = [
        [-L.barHalfW, stemTopLocalY + 0.032 * S, stemTopLocalZ - 0.065 * S],
        [-L.barHalfW * 0.55, stemTopLocalY + 0.025 * S, stemTopLocalZ + 0.018 * S],
        [0, stemTopLocalY, stemTopLocalZ + 0.025 * S],
        [L.barHalfW * 0.55, stemTopLocalY + 0.025 * S, stemTopLocalZ + 0.018 * S],
        [L.barHalfW, stemTopLocalY + 0.032 * S, stemTopLocalZ - 0.065 * S]
    ];
    const barGeo = makeTaperedTube(barPts, 0.013 * S, lodSeg(16, 10), 8);
    steerFrontOffset.add(markNamedPart(makeMesh('steering_handlebar', barGeo, matTrim)));
    barGeo.dispose();

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        makeStrutBetween(`handlebar_grip_${tag}`, [sgn * L.barHalfW * 0.64, stemTopLocalY + 0.028 * S, stemTopLocalZ - 0.002 * S], [sgn * (L.barHalfW + 0.01 * S), stemTopLocalY + 0.033 * S, stemTopLocalZ - 0.070 * S], 0.018 * S, matGrip, { embed: 0.006 * S, radialSeg: 8, parent: steerFrontOffset });
        const shifter = makeMesh(`gear_shifter_${tag}`, makeRoundedBox(0.034 * S, 0.032 * S, 0.042 * S, 0.006 * S, 2, 2.4), matTrim);
        shifter.position.set(sgn * L.barHalfW * 0.54, stemTopLocalY + 0.024 * S, stemTopLocalZ + 0.034 * S);
        const lever = makeMesh(`brake_lever_${tag}`, makeRoundedBox(0.072 * S, 0.012 * S, 0.018 * S, 0.003 * S, 1, 2.4), matGear);
        lever.position.set(sgn * L.barHalfW * 0.72, stemTopLocalY + 0.016 * S, stemTopLocalZ + 0.028 * S);
        lever.rotation.y = sgn * -0.45;
        steerFrontOffset.add(shifter, lever);
    }

    // Asymmetric Brass Bicycle Bell on Left Bar (+X)
    const bellDomeGeo = makeLatheProfile([[0, 0], [0.024 * S, 0], [0.025 * S, 0.014 * S], [0.018 * S, 0.026 * S], [0, 0.030 * S]], lodSeg(12, 8));
    const bellDome = markNamedPart(makeMesh('brass_bicycle_bell', bellDomeGeo, matBrass));
    bellDome.position.set(L.barHalfW * 0.36, stemTopLocalY + 0.034 * S, stemTopLocalZ + 0.022 * S);
    steerFrontOffset.add(bellDome);
    bellDomeGeo.dispose();

    // Front Headlight Mounted on Fork Crown
    const hlHousingGeo = makeLatheProfile([[0, -0.045 * S], [0.022 * S, -0.042 * S], [0.034 * S, -0.012 * S], [0.036 * S, 0.024 * S], [0.032 * S, 0.028 * S], [0, 0.028 * S]], lodSeg(14, 8));
    hlHousingGeo.rotateX(Math.PI * 0.5);
    const hlHousing = markNamedPart(makeMesh('front_headlight_housing', hlHousingGeo, matTrim));
    hlHousing.position.set(0, 0.036 * S, 0.068 * S);
    makeStrutBetween('headlight_bracket', [0, -0.005 * S, 0.020 * S], [0, 0.032 * S, 0.056 * S], 0.007 * S, matTrim, { embed: 0.008 * S, radialSeg: 6, parent: steerFrontOffset });
    const hlEmitter = makeMesh('front_headlight_emitter', makeRoundedBox(0.046 * S, 0.046 * S, 0.010 * S, 0.016 * S, 2, 2.6), matLight, false);
    hlEmitter.position.set(0, 0.036 * S, 0.094 * S);
    const hlLens = makeMesh('front_headlight_lens', makeRoundedBox(0.056 * S, 0.056 * S, 0.014 * S, 0.020 * S, 2, 2.6), matGlass, false);
    hlLens.position.set(0, 0.036 * S, 0.100 * S);
    steerFrontOffset.add(hlHousing, hlEmitter, hlLens);
    hlHousingGeo.dispose();

    // ---- 5. ASYMMETRIC KICKSTAND (+X LEFT CHAINSTAY) ----
    const kickstandPivot = markNamedPart(mountPivotAtLocal('kickstand_pivot', chassisPivot, [0.056 * S, L.bbY - 0.02 * S, L.bbZ - 0.10 * S], {
        role: 'kickstand_hinge', axes: ['z'], limitsDeg: { z: [0, 34] }
    }));
    const kickOffset = makeOffsetGroup(kickstandPivot, 'kickstand_offset', { rot: [0.18, 0, 0.14] });
    makeStrutBetween('kickstand_leg', [0, 0, 0], [0.055 * S, -(L.bbY - 0.03 * S), -0.04 * S], 0.009 * S, matTrim, { embed: 0.008 * S, radialSeg: 6, parent: kickOffset });
    const kickFoot = makeMesh('kickstand_foot', makeRoundedBox(0.032 * S, 0.016 * S, 0.036 * S, 0.005 * S, 1, 2.4), matGrip);
    kickFoot.position.set(0.055 * S, -(L.bbY - 0.032 * S), -0.04 * S);
    kickOffset.add(kickFoot);

    // ---- 6. STRUCTURE KNOB: CARGO RACK, FENDERS & TAILLIGHT ----
    if (hasCargoRack) {
        const rFender = L.rWheel + 0.032 * S;
        const rearFenderGeo = new THREE.TorusGeometry(rFender, 0.022 * S, 8, lodSeg(22, 14), 2.15);
        rearFenderGeo.rotateY(Math.PI * 0.5);
        const rearFender = markNamedPart(makeMesh('rear_wheel_fender', rearFenderGeo, matFrame));
        rearFender.position.set(0, L.rWheel, L.rearAxleZ);
        rearFender.rotation.x = 0.12;
        chassisPivot.add(rearFender);
        rearFenderGeo.dispose();

        const frontFenderGeo = new THREE.TorusGeometry(rFender, 0.021 * S, 8, lodSeg(18, 12), 1.65);
        frontFenderGeo.rotateY(Math.PI * 0.5);
        const frontFender = makeMesh('front_wheel_fender', frontFenderGeo, matFrame);
        frontFender.position.set(0, forkDropY, forkDropZ);
        frontFender.rotation.x = 0.72;
        steerFrontOffset.add(frontFender);
        frontFenderGeo.dispose();

        const rackY = L.rWheel + L.rWheel + 0.072 * S;
        const rackRearZ = L.rearAxleZ - 0.18 * S;
        const rackFrontZ = L.seatTopZ - 0.02 * S;
        const rackHalfW = 0.092 * S;

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            makeStrutBetween(`cargo_rack_rail_${tag}`, [sgn * rackHalfW, rackY, rackRearZ], [sgn * rackHalfW, rackY, rackFrontZ], 0.008 * S, matTrim, { embed: 0.008 * S, radialSeg: 6, parent: chassisPivot });
            makeStrutBetween(`cargo_rack_stay_${tag}`, [sgn * L.dropoutHalfX, L.rWheel, L.rearAxleZ], [sgn * rackHalfW, rackY, rackRearZ + 0.06 * S], 0.0075 * S, matTrim, { embed: 0.012 * S, radialSeg: 6, parent: chassisPivot });
            makeStrutBetween(`cargo_rack_front_stay_${tag}`, [sgn * 0.020 * S, L.seatTopY - 0.04 * S, L.seatTopZ], [sgn * rackHalfW, rackY, rackFrontZ], 0.007 * S, matTrim, { embed: 0.010 * S, radialSeg: 6, parent: chassisPivot });
        }
        makeStrutBetween('cargo_rack_rear_bar', [-rackHalfW, rackY, rackRearZ], [rackHalfW, rackY, rackRearZ], 0.008 * S, matTrim, { embed: 0.008 * S, radialSeg: 6, parent: chassisPivot });

        for (let i = -1; i <= 1; i++) {
            const slat = makeMesh(`cargo_rack_slat_${i + 1}`, bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.014 * S, (rackFrontZ - rackRearZ) * 0.92, 0.004 * S, 1, 2.5)), matWood);
            slat.position.set(i * 0.056 * S, rackY + 0.011 * S, (rackFrontZ + rackRearZ) * 0.5);
            chassisPivot.add(slat);
        }

        const tlHouse = makeMesh('rear_taillight_housing', makeRoundedBox(0.068 * S, 0.032 * S, 0.028 * S, 0.006 * S, 2, 2.4), matTrim);
        tlHouse.position.set(0, rackY, rackRearZ - 0.016 * S);
        const tlLens = makeMesh('rear_taillight_lens', makeRoundedBox(0.056 * S, 0.020 * S, 0.012 * S, 0.004 * S, 1, 2.6), matTailLight, false);
        tlLens.position.set(0, rackY, rackRearZ - 0.028 * S);
        chassisPivot.add(tlHouse, tlLens);

        addSocket('cargo_slot', chassisPivot, [0, rackY + 0.02 * S, (rackFrontZ + rackRearZ) * 0.5], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    } else {
        const sportTl = makeMesh('seatpost_taillight_housing', makeRoundedBox(0.036 * S, 0.052 * S, 0.024 * S, 0.006 * S, 2, 2.4), matTrim);
        sportTl.position.set(0, L.seatTopY + 0.055 * S, L.seatTopZ - 0.032 * S);
        const sportTlLens = makeMesh('seatpost_taillight_lens', makeRoundedBox(0.024 * S, 0.038 * S, 0.010 * S, 0.004 * S, 1, 2.6), matTailLight, false);
        sportTlLens.position.set(0, L.seatTopY + 0.055 * S, L.seatTopZ - 0.043 * S);
        chassisPivot.add(sportTl, sportTlLens);
    }

    // ---- 7. SOCKETS, COLLIDERS & FINALIZATION ----
    addSocket('driver_seat', chassisPivot, [0, L.saddleY + 0.025 * S, L.seatTopZ - 0.03 * S], [0, 0, 0], { accepts: ['character_driver'] });
    addAutoCollider(chassisPivot, { name: 'col_bicycle_body', type: 'box', parentNode: chassisPivot, layer: 'vehicle' });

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