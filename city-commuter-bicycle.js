// Asset: city_commuter_bicycle | Pack: vehicle_pack | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16A_wheeled_aircraft | Rig: wheeled_vehicle | Pivot: bottom-center (+Z forward)
export const meta = {
    id: 'city_commuter_bicycle',
    name: 'City Commuter Bicycle',
    pack: 'vehicle_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.05, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['driveable_vehicle', 'carry_cargo'],
    sceneTags: ['bicycle', 'commuter', 'vehicle', 'city', 'stylized_hero'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'mint_cruiser', options: ['mint_cruiser', 'crimson_road', 'midnight_urban'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wheelbase: { type: 'number', group: 'proportion', default: 1.08, min: 0.98, max: 1.18, step: 0.04 },
        hasFrontBasket: { type: 'boolean', group: 'structure', default: true },
        hasRearRack: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Mint Commuter', values: { colorway: 'mint_cruiser', accentColor: '', wheelbase: 1.08, hasFrontBasket: true, hasRearRack: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Roadster', values: { colorway: 'crimson_road', accentColor: '', wheelbase: 0.98, hasFrontBasket: false, hasRearRack: false, nightMode: false, scale: 0.9 } },
        grand_max: { label: 'Grand Touring', values: { colorway: 'mint_cruiser', accentColor: '', wheelbase: 1.18, hasFrontBasket: true, hasRearRack: true, nightMode: false, scale: 1.1 } },
        night_or_state: { label: 'Night Urban', values: { colorway: 'midnight_urban', accentColor: '#00E5FF', wheelbase: 1.08, hasFrontBasket: false, hasRearRack: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Crimson Basket', values: { colorway: 'crimson_road', accentColor: '#FF9E2C', wheelbase: 1.12, hasFrontBasket: true, hasRearRack: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['city_bike_rack', 'city_commuter_helmet', 'electric_cargo_scooter', 'city_bus_shelter'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, lodSeg,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeOffsetGroup, mountPivotAtLocal,
        makeRoundedBox, makeBeveledExtrude, makeCogPoints, makeLatheProfile,
        makeTaperedTube, makeRecessedPanel, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['mint_cruiser', 'crimson_road', 'midnight_urban'], 'mint_cruiser');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wheelbaseVal = clamp(options.wheelbase, 0.98, 1.18, 1.08);
    const hasFrontBasket = options.hasFrontBasket !== undefined ? Boolean(options.hasFrontBasket) : true;
    const hasRearRack = options.hasRearRack !== undefined ? Boolean(options.hasRearRack) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, wheelbase: wheelbaseVal, hasFrontBasket, hasRearRack, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        mint_cruiser: { frame: '#45A89C', fender: '#EEF5FB', leather: '#7C4B2A', trim: '#2A3038', rim: '#C6D0DA', brass: '#D4A24C', basket: '#C79B63', light: '#FFF0C2' },
        crimson_road: { frame: '#C93B4B', fender: '#252A34', leather: '#5A3620', trim: '#20242C', rim: '#B8C4D0', brass: '#D4A24C', basket: '#B98A52', light: '#FF9E2C' },
        midnight_urban: { frame: '#2E3A4D', fender: '#1E242E', leather: '#3B2B22', trim: '#191D24', rim: '#8896A6', brass: '#C8A054', basket: '#8F6A42', light: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.mint_cruiser;
    const lightHex = resolveHex(accentColor, pal.light);

    const wb = wheelbaseVal * S;
    const frontAxleZ = wb * 0.5;
    const rearAxleZ = -wb * 0.5;
    const rWheel = 0.31 * S;
    const rTire = 0.032 * S;
    const rTireCenter = rWheel - rTire;
    const rRim = rTireCenter - 0.018 * S;
    const rFender = rWheel + 0.024 * S;

    const L = strictLayout({
        S,
        wheelbase: wb,
        frontAxleZ,
        rearAxleZ,
        rWheel,
        rTire,
        rTireCenter,
        rRim,
        rFender,
        bbY: 0.28 * S,
        bbZ: -0.10 * S,
        seatTopY: 0.74 * S,
        seatTopZ: -0.25 * S,
        saddleY: 0.91 * S,
        saddleZ: -0.29 * S,
        headBotY: 0.69 * S,
        headBotZ: frontAxleZ - 0.12 * S,
        headTopY: 0.85 * S,
        headTopZ: frontAxleZ - 0.17 * S,
        headTubeMidY: 0.77 * S,
        headTubeMidZ: frontAxleZ - 0.145 * S,
        forkCrownY: 0.675 * S,
        forkCrownZ: frontAxleZ - 0.115 * S,
        stemTopY: 1.00 * S,
        stemTopZ: frontAxleZ - 0.21 * S,
        barCenterY: 1.01 * S,
        barCenterZ: frontAxleZ - 0.16 * S,
        barHalfW: 0.29 * S,
        forkHalfW: 0.056 * S,
        rearDropHalfW: 0.060 * S,
        crankLen: 0.145 * S,
        pedalOffsetX: 0.095 * S,
        rTubeMain: 0.019 * S,
        rTubeStay: 0.011 * S,
        hasFrontBasket,
        hasRearRack
    });

    const matFrame = makeMat('mat_bike_frame', 'primary_surface', {
        color: pal.frame, roughness: roleProfile.roughnessLadder.armorOrPaint || 0.22, metalness: 0.18, hdrClearcoat: 0.82
    });
    const matFender = makeMat('mat_bike_fender', 'primary_surface', {
        color: pal.fender, roughness: 0.26, metalness: 0.16, hdrClearcoat: 0.65
    });
    const matTrim = makeMat('mat_bike_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.78, metalness: 0.08, microKind: 'rubber'
    });
    const matLeather = makeMat('mat_bike_leather', 'cloth_accent', {
        color: pal.leather, roughness: 0.68, metalness: 0.03, microKind: 'leather'
    });
    const matChrome = makeMat('mat_bike_chrome', 'metal_hardware', {
        color: pal.rim, roughness: 0.20, metalness: 0.56, hdrMetalness: 0.92
    });
    const matBrass = makeMat('mat_bike_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.54, hdrMetalness: 0.88
    });
    const matTire = makeMat('mat_bike_tire', 'secondary_trim', {
        color: '#1E2229', roughness: 0.88, metalness: 0.02, microKind: 'rubber', aoAxis: 'radial_x'
    });
    const matRim = makeMat('mat_bike_rim', 'metal_hardware', {
        color: pal.rim, roughness: 0.24, metalness: 0.55, hdrMetalness: 0.90, aoAxis: 'radial_x'
    });
    const matRotor = makeMat('mat_bike_rotor', 'metal_hardware', {
        color: '#6C7582', roughness: 0.34, metalness: 0.52, hdrMetalness: 0.84, aoAxis: 'radial_x'
    });
    const matBasket = makeMat('mat_bike_basket', 'wood_natural', {
        color: pal.basket, roughness: 0.82, metalness: 0.02, microKind: 'woven_basket'
    });
    const matCargo = makeMat('mat_bike_cargo', 'cloth_accent', {
        color: '#E6D6B8', roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matHeadlight = makeMat('mat_bike_headlight', 'emissive_core', {
        color: lightHex, roughness: 0.12, metalness: 0.06,
        emissive: lightHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: lightHex, dayEmissiveIntensity: 0.28,
        nightEmissive: lightHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matTaillight = makeMat('mat_bike_taillight', 'emissive_core', {
        color: '#FF2A3C', roughness: 0.14, metalness: 0.06,
        emissive: '#FF2A3C', emissiveIntensity: nightMode ? 1.50 : 0.24,
        dayEmissive: '#FF2A3C', dayEmissiveIntensity: 0.24,
        nightEmissive: '#FF2A3C', nightEmissiveIntensity: 1.50, nightUseAccent: false
    });
    const matReflector = makeMat('mat_bike_reflector', 'emissive_core', {
        color: '#FF9E2C', roughness: 0.16, metalness: 0.08, aoAxis: 'radial_x',
        emissive: '#FF9E2C', emissiveIntensity: nightMode ? 0.95 : 0.15,
        dayEmissive: '#FF9E2C', dayEmissiveIntensity: 0.15,
        nightEmissive: '#FF9E2C', nightEmissiveIntensity: 0.95, nightUseAccent: false
    });

    const matHeadBadge = makeCanvasDecal('mat_bike_head_badge', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5;
        const cy = h * 0.5;
        ctx.fillStyle = '#D4A24C';
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.44, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#1E242E';
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.36, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#FFF6E5';
        ctx.lineWidth = w * 0.03;
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.28, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = '#FFF6E5';
        ctx.font = `bold ${Math.round(w * 0.24)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('OP', cx, cy + h * 0.02, w * 0.48);
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.28, metalness: 0.35 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.mint_cruiser;
        const lx = rHex(applied.accentColor, p.light);
        if (matByName.mat_bike_frame) matByName.mat_bike_frame.color.set(p.frame);
        if (matByName.mat_bike_fender) matByName.mat_bike_fender.color.set(p.fender);
        if (matByName.mat_bike_leather) matByName.mat_bike_leather.color.set(p.leather);
        if (matByName.mat_bike_trim) matByName.mat_bike_trim.color.set(p.trim);
        if (matByName.mat_bike_chrome) matByName.mat_bike_chrome.color.set(p.rim);
        if (matByName.mat_bike_rim) matByName.mat_bike_rim.color.set(p.rim);
        if (matByName.mat_bike_brass) matByName.mat_bike_brass.color.set(p.brass);
        if (matByName.mat_bike_basket) matByName.mat_bike_basket.color.set(p.basket);
        if (matByName.mat_bike_headlight) {
            matByName.mat_bike_headlight.color.set(lx);
            setDayEmissive(matByName.mat_bike_headlight, lx, 0.28);
            setNightEmissive(matByName.mat_bike_headlight, lx, 1.55);
        }
    });

    // ---- 1. Single-Root Chassis Pivot & Diamond Frame ----
    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, 0, 0], {
        role: 'vehicle_chassis', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-8, 8], z: [-18, 18] }
    }));

    const headTube = makeStrutBetween('frame_head_tube', [0, L.headBotY, L.headBotZ], [0, L.headTopY, L.headTopZ], L.rTubeMain * 1.24, matFrame, { embed: 0.008 * S, radialSeg: lodSeg(12, 8), parent: chassisPivot });
    markNamedPart(headTube);
    mountSurfaceDecal('frame_head_badge', headTube, matHeadBadge, [0.036 * S, 0.036 * S], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S, conformToSurface: 'auto', parent: chassisPivot
    });

    makeStrutBetween('frame_top_tube', [0, L.seatTopY - 0.03 * S, L.seatTopZ], [0, L.headTopY - 0.035 * S, L.headTopZ + 0.01 * S], L.rTubeMain * 0.92, matFrame, { embed: 0.012 * S, radialSeg: lodSeg(10, 8), parent: chassisPivot });
    makeStrutBetween('frame_down_tube', [0, L.bbY, L.bbZ], [0, L.headBotY + 0.025 * S, L.headBotZ - 0.006 * S], L.rTubeMain * 1.06, matFrame, { embed: 0.014 * S, radialSeg: lodSeg(10, 8), parent: chassisPivot });
    makeStrutBetween('frame_seat_tube', [0, L.bbY, L.bbZ], [0, L.seatTopY, L.seatTopZ], L.rTubeMain, matFrame, { embed: 0.014 * S, radialSeg: lodSeg(10, 8), parent: chassisPivot });

    const bbGeo = makeLatheProfile([
        [0, -0.044 * S], [0.026 * S, -0.044 * S], [0.028 * S, -0.036 * S],
        [0.028 * S, 0.036 * S], [0.026 * S, 0.044 * S], [0, 0.044 * S]
    ], lodSeg(14, 10));
    bbGeo.rotateZ(Math.PI * 0.5);
    const bbShell = makeMesh('frame_bb_shell', bbGeo, matTrim);
    bbShell.position.set(0, L.bbY, L.bbZ);
    chassisPivot.add(bbShell);
    bbGeo.dispose();

    const collarGeo = makeLatheProfile([
        [0, -0.014 * S], [0.025 * S, -0.014 * S], [0.026 * S, 0.014 * S], [0, 0.014 * S]
    ], lodSeg(12, 8));
    const seatCollar = makeMesh('frame_seat_collar', collarGeo, matBrass);
    seatCollar.position.set(0, L.seatTopY, L.seatTopZ);
    seatCollar.rotation.x = -0.31;
    chassisPivot.add(seatCollar);
    collarGeo.dispose();

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        makeStrutBetween(`frame_seat_stay_${tag}`, [sgn * 0.020 * S, L.seatTopY - 0.035 * S, L.seatTopZ], [sgn * L.rearDropHalfW, L.rWheel, L.rearAxleZ], L.rTubeStay, matFrame, { embed: 0.012 * S, radialSeg: lodSeg(8, 6), parent: chassisPivot });
        makeStrutBetween(`frame_chain_stay_${tag}`, [sgn * 0.032 * S, L.bbY, L.bbZ], [sgn * L.rearDropHalfW, L.rWheel, L.rearAxleZ], [L.rTubeStay * 1.15, L.rTubeStay * 0.92], matFrame, { embed: 0.014 * S, radialSeg: lodSeg(8, 6), parent: chassisPivot });
        const dropGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, 0.044 * S, 0.056 * S, 0.004 * S, 2, 2.5));
        const dropout = makeMesh(`frame_rear_dropout_${tag}`, dropGeo, matChrome);
        dropout.position.set(sgn * L.rearDropHalfW, L.rWheel, L.rearAxleZ);
        chassisPivot.add(dropout);
        dropGeo.dispose();
    }

    // Water bottle on down tube (secondary storytelling mass)
    const bottleGroupY = (L.bbY + L.headBotY) * 0.46 + 0.055 * S;
    const bottleGroupZ = (L.bbZ + L.headBotZ) * 0.45 - 0.035 * S;
    const bottleCageGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.072 * S, 0.14 * S, 0.072 * S, 0.012 * S, 2, 2.4));
    const bottleCage = makeMesh('frame_bottle_cage', bottleCageGeo, matTrim);
    bottleCage.position.set(0, bottleGroupY, bottleGroupZ);
    bottleCage.rotation.x = 0.72;
    chassisPivot.add(bottleCage);
    bottleCageGeo.dispose();

    const bottleGeo = makeLatheProfile([
        [0, 0], [0.032 * S, 0], [0.034 * S, 0.012 * S], [0.034 * S, 0.135 * S],
        [0.025 * S, 0.155 * S], [0.025 * S, 0.178 * S], [0, 0.178 * S]
    ], lodSeg(12, 8));
    const waterBottle = makeMesh('frame_water_bottle', bottleGeo, matFender);
    waterBottle.position.set(0, bottleGroupY - 0.04 * S, bottleGroupZ - 0.04 * S);
    waterBottle.rotation.x = 0.72;
    chassisPivot.add(waterBottle);
    bottleGeo.dispose();

    // ---- 2. Saddle & Seat Post ----
    makeStrutBetween('seat_post', [0, L.seatTopY - 0.02 * S, L.seatTopZ], [0, L.saddleY - 0.025 * S, L.saddleZ], 0.014 * S, matChrome, { embed: 0.014 * S, radialSeg: lodSeg(10, 8), parent: chassisPivot });
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        makeStrutBetween(`saddle_rail_${tag}`, [sgn * 0.026 * S, L.saddleY - 0.032 * S, L.saddleZ - 0.065 * S], [sgn * 0.022 * S, L.saddleY - 0.024 * S, L.saddleZ + 0.065 * S], 0.005 * S, matChrome, { embed: 0.006 * S, radialSeg: 6, parent: chassisPivot });
    }
    const saddleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.155 * S, 0.048 * S, 0.255 * S, 0.018 * S, { segments: 2, smoothness: 2.35, taper: 0.62, taperAnchor: 'bottom' }));
    const saddleMesh = makeMesh('saddle_cushion', saddleGeo, matLeather);
    saddleMesh.position.set(0, L.saddleY, L.saddleZ + 0.01 * S);
    chassisPivot.add(markNamedPart(saddleMesh));
    saddleGeo.dispose();

    const rivetGeo = new THREE.SphereGeometry(0.007 * S, 6, 5);
    for (const [idx, xOff] of [-0.042 * S, 0, 0.042 * S].entries()) {
        const rv = makeMesh(`saddle_rivet_${idx}`, rivetGeo, matBrass);
        rv.position.set(xOff, L.saddleY - 0.002 * S, L.saddleZ - 0.114 * S);
        chassisPivot.add(rv);
    }
    rivetGeo.dispose();

    // Rear Fender & Seat-Post Taillight (always visible for back_34 & night polish)
    const rearFenderGeo = new THREE.TorusGeometry(L.rFender, 0.022 * S, 6, lodSeg(20, 14), Math.PI * 0.92);
    rearFenderGeo.rotateY(Math.PI * 0.5);
    rearFenderGeo.rotateX(Math.PI * 0.04);
    const rearFender = makeMesh('rear_fender', rearFenderGeo, matFender);
    rearFender.position.set(0, L.rWheel, L.rearAxleZ);
    chassisPivot.add(rearFender);
    rearFenderGeo.dispose();

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        makeStrutBetween(`rear_fender_stay_${tag}`, [sgn * (L.rearDropHalfW + 0.004 * S), L.rWheel, L.rearAxleZ], [sgn * 0.024 * S, L.rWheel + L.rFender * 0.62, L.rearAxleZ - L.rFender * 0.78], 0.0045 * S, matChrome, { embed: 0.008 * S, radialSeg: 6, parent: chassisPivot });
    }

    const tlHouseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.046 * S, 0.056 * S, 0.036 * S, 0.008 * S, 2, 2.5));
    const tlY = L.rWheel + L.rFender * 0.52;
    const tlZ = L.rearAxleZ - L.rFender * 0.88;
    const tlHouse = makeMesh('rear_taillight_housing', tlHouseGeo, matTrim);
    tlHouse.position.set(0, tlY, tlZ);
    const tlLensGeo = makeRoundedBox(0.034 * S, 0.042 * S, 0.016 * S, 0.006 * S, 1, 2.6);
    const tlLens = makeMesh('rear_taillight_lens', tlLensGeo, matTaillight, false);
    tlLens.position.set(0, tlY, tlZ - 0.018 * S);
    chassisPivot.add(tlHouse, tlLens);
    tlHouseGeo.dispose();
    tlLensGeo.dispose();

    // ---- 3. Asymmetric Drivetrain (-X Right Side) & Kickstand (+X Left Side) ----
    const crankPivot = markNamedPart(mountPivotAtLocal('crank_pivot', chassisPivot, [0, L.bbY, L.bbZ], {
        role: 'crank_drive', axes: ['x'], limitsDeg: { x: [-360, 360] }
    }));

    const cogPts = makeCogPoints(20, 0.088 * S, 0.074 * S, 0.45);
    const chainringGeo = makeBeveledExtrude(cogPts, 0.010 * S, 0.0025 * S, { axis: 'x', bevelSegments: 1 });
    const chainring = makeMesh('drivetrain_chainring', chainringGeo, matChrome);
    chainring.position.set(-0.054 * S, 0, 0);
    crankPivot.add(chainring);
    chainringGeo.dispose();

    const spiderGeo = makeLatheProfile([[0, -0.008 * S], [0.052 * S, -0.008 * S], [0.052 * S, 0.008 * S], [0, 0.008 * S]], lodSeg(12, 8));
    spiderGeo.rotateZ(Math.PI * 0.5);
    const spider = makeMesh('drivetrain_spider', spiderGeo, matBrass);
    spider.position.set(-0.056 * S, 0, 0);
    crankPivot.add(spider);
    spiderGeo.dispose();

    makeStrutBetween('crank_arm_l', [0.054 * S, 0, 0], [0.068 * S, L.crankLen, 0], [0.012 * S, 0.009 * S], matChrome, { embed: 0.008 * S, radialSeg: 8, parent: crankPivot });
    makeStrutBetween('crank_arm_r', [-0.062 * S, 0, 0], [-0.068 * S, -L.crankLen, 0], [0.012 * S, 0.009 * S], matChrome, { embed: 0.008 * S, radialSeg: 8, parent: crankPivot });

    const pedalGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.084 * S, 0.024 * S, 0.072 * S, 0.006 * S, 2, 2.5));
    const pedalLPivot = mountPivotAtLocal('pedal_l_pivot', crankPivot, [L.pedalOffsetX, L.crankLen, 0], { role: 'pedal_level', axes: ['x'], limitsDeg: { x: [-360, 360] } });
    const pedalRPivot = mountPivotAtLocal('pedal_r_pivot', crankPivot, [-L.pedalOffsetX, -L.crankLen, 0], { role: 'pedal_level', axes: ['x'], limitsDeg: { x: [-360, 360] } });
    pedalLPivot.add(makeMesh('pedal_body_l', pedalGeo, matTrim));
    pedalRPivot.add(makeMesh('pedal_body_r', pedalGeo, matTrim));
    pedalGeo.dispose();

    makeStrutBetween('drivetrain_chain_upper', [-0.054 * S, L.bbY + 0.078 * S, L.bbZ], [-0.044 * S, L.rWheel + 0.038 * S, L.rearAxleZ], 0.006 * S, matTrim, { embed: 0.008 * S, radialSeg: 6, parent: chassisPivot });
    makeStrutBetween('drivetrain_chain_lower', [-0.054 * S, L.bbY - 0.078 * S, L.bbZ], [-0.044 * S, L.rWheel - 0.038 * S, L.rearAxleZ], 0.006 * S, matTrim, { embed: 0.008 * S, radialSeg: 6, parent: chassisPivot });

    const guardPts = [
        [-0.068 * S, L.bbY + 0.095 * S, L.bbZ + 0.02 * S],
        [-0.064 * S, (L.bbY + L.rWheel) * 0.5 + 0.068 * S, (L.bbZ + L.rearAxleZ) * 0.5],
        [-0.058 * S, L.rWheel + 0.048 * S, L.rearAxleZ + 0.02 * S]
    ];
    const guardGeo = makeTaperedTube(guardPts, [0.020 * S, 0.016 * S, 0.013 * S], lodSeg(12, 8), 8, { profile: 'strap', aspect: 0.45, normalHint: [1, 0, 0] });
    chassisPivot.add(makeMesh('drivetrain_chainguard', guardGeo, matFender));
    guardGeo.dispose();

    const kickstandPivot = markNamedPart(mountPivotAtLocal('kickstand_pivot', chassisPivot, [0.042 * S, L.bbY - 0.025 * S, L.bbZ - 0.075 * S], {
        role: 'kickstand', axes: ['x'], limitsDeg: { x: [0, 75] }
    }));
    const ksOffset = makeOffsetGroup(kickstandPivot, 'kickstand_offset', { rot: [0.18, 0, 0.24] });
    makeStrutBetween('kickstand_leg', [0, 0, 0], [0, -0.245 * S, 0], 0.0085 * S, matTrim, { embed: 0.008 * S, radialSeg: 8, parent: ksOffset });
    const ksFootGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.022 * S, 0.032 * S, 0.005 * S, 2, 2.5));
    const ksFoot = makeMesh('kickstand_foot', ksFootGeo, matTrim);
    ksFoot.position.set(0, -0.248 * S, 0);
    ksOffset.add(ksFoot);
    ksFootGeo.dispose();

    // ---- 4. Steering Assembly, Front Fork, Handlebars, Bell & Headlight ----
    const steerFrontPivot = markNamedPart(mountPivotAtLocal('steer_front_pivot', chassisPivot, [0, L.headTubeMidY, L.headTubeMidZ], {
        role: 'wheel_steer', axes: ['y'], limitsDeg: { y: [-42, 42] }
    }));

    const localCrownY = L.forkCrownY - L.headTubeMidY;
    const localCrownZ = L.forkCrownZ - L.headTubeMidZ;
    const localFrontAxleY = L.rWheel - L.headTubeMidY;
    const localFrontAxleZ = L.frontAxleZ - L.headTubeMidZ;
    const localStemTopY = L.stemTopY - L.headTubeMidY;
    const localStemTopZ = L.stemTopZ - L.headTubeMidZ;
    const localBarY = L.barCenterY - L.headTubeMidY;
    const localBarZ = L.barCenterZ - L.headTubeMidZ;

    const crownGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.forkHalfW * 2.25, 0.036 * S, 0.044 * S, 0.010 * S, 2, 2.4));
    const forkCrown = makeMesh('fork_crown', crownGeo, matFrame);
    forkCrown.position.set(0, localCrownY, localCrownZ);
    steerFrontPivot.add(forkCrown);
    crownGeo.dispose();

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        makeStrutBetween(`fork_blade_${tag}`, [sgn * (L.forkHalfW * 0.88), localCrownY, localCrownZ], [sgn * L.forkHalfW, localFrontAxleY, localFrontAxleZ], [0.015 * S, 0.011 * S], matFrame, { embed: 0.012 * S, radialSeg: lodSeg(10, 8), parent: steerFrontPivot });
        makeStrutBetween(`front_fender_stay_${tag}`, [sgn * (L.forkHalfW + 0.004 * S), localFrontAxleY, localFrontAxleZ], [sgn * 0.024 * S, localFrontAxleY + L.rFender * 0.56, localFrontAxleZ - L.rFender * 0.80], 0.0045 * S, matChrome, { embed: 0.008 * S, radialSeg: 6, parent: steerFrontPivot });
    }

    const frontFenderGeo = new THREE.TorusGeometry(L.rFender, 0.022 * S, 6, lodSeg(20, 14), Math.PI * 0.82);
    frontFenderGeo.rotateY(Math.PI * 0.5);
    frontFenderGeo.rotateX(Math.PI * 0.08);
    const frontFender = makeMesh('front_fender', frontFenderGeo, matFender);
    frontFender.position.set(0, localFrontAxleY, localFrontAxleZ);
    steerFrontPivot.add(frontFender);
    frontFenderGeo.dispose();

    makeStrutBetween('handlebar_stem_quill', [0, 0.06 * S, -0.02 * S], [0, localStemTopY, localStemTopZ], 0.014 * S, matChrome, { embed: 0.014 * S, radialSeg: lodSeg(10, 8), parent: steerFrontPivot });
    makeStrutBetween('handlebar_stem_neck', [0, localStemTopY, localStemTopZ], [0, localBarY, localBarZ], 0.015 * S, matChrome, { embed: 0.012 * S, radialSeg: lodSeg(10, 8), parent: steerFrontPivot });

    const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.036 * S, 0.042 * S, 0.008 * S, 2, 2.5));
    const stemClamp = makeMesh('handlebar_stem_clamp', clampGeo, matTrim);
    stemClamp.position.set(0, localBarY, localBarZ);
    steerFrontPivot.add(stemClamp);
    clampGeo.dispose();

    const barPts = [
        [-L.barHalfW, localBarY + 0.018 * S, localBarZ - 0.115 * S],
        [-L.barHalfW * 0.72, localBarY + 0.022 * S, localBarZ - 0.028 * S],
        [0, localBarY, localBarZ],
        [L.barHalfW * 0.72, localBarY + 0.022 * S, localBarZ - 0.028 * S],
        [L.barHalfW, localBarY + 0.018 * S, localBarZ - 0.115 * S]
    ];
    const barGeo = makeTaperedTube(barPts, 0.012 * S, lodSeg(18, 12), lodSeg(10, 8), { profile: 'round' });
    steerFrontPivot.add(markNamedPart(makeMesh('handlebar_bar', barGeo, matChrome)));
    barGeo.dispose();

    const gripGeo = makeLatheProfile([
        [0, -0.058 * S], [0.018 * S, -0.058 * S], [0.019 * S, -0.048 * S],
        [0.019 * S, 0.048 * S], [0.018 * S, 0.058 * S], [0, 0.058 * S]
    ], lodSeg(12, 8));
    gripGeo.rotateZ(Math.PI * 0.5);
    const leverGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.014 * S, 0.022 * S, 0.004 * S, 1, 2.5));
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const grip = makeMesh(`handlebar_grip_${tag}`, gripGeo, matLeather);
        grip.position.set(sgn * (L.barHalfW - 0.018 * S), localBarY + 0.018 * S, localBarZ - 0.095 * S);
        grip.rotation.y = sgn * 0.52;
        const lever = makeMesh(`brake_lever_${tag}`, leverGeo, matChrome);
        lever.position.set(sgn * (L.barHalfW - 0.075 * S), localBarY + 0.008 * S, localBarZ - 0.018 * S);
        lever.rotation.y = sgn * 0.35;
        steerFrontPivot.add(grip, lever);
    }
    gripGeo.dispose();
    leverGeo.dispose();

    // Brass handlebar bell (asymmetric +X left accent)
    const bellGeo = makeLatheProfile([
        [0, 0], [0.022 * S, 0], [0.024 * S, 0.010 * S], [0.018 * S, 0.022 * S], [0, 0.026 * S]
    ], lodSeg(12, 8));
    const bellDome = makeMesh('handlebar_bell_dome', bellGeo, matBrass);
    bellDome.position.set(0.11 * S, localBarY + 0.026 * S, localBarZ - 0.008 * S);
    steerFrontPivot.add(bellDome);
    bellGeo.dispose();

    // Retro dynamo headlight on fork crown
    const hlY = localCrownY + 0.055 * S;
    const hlZ = localCrownZ + 0.085 * S;
    makeStrutBetween('headlight_bracket', [0, localCrownY, localCrownZ + 0.01 * S], [0, hlY - 0.01 * S, hlZ - 0.02 * S], 0.008 * S, matChrome, { embed: 0.010 * S, radialSeg: 8, parent: steerFrontPivot });
    const hlShellGeo = makeLatheProfile([
        [0, -0.044 * S], [0.020 * S, -0.040 * S], [0.036 * S, -0.012 * S],
        [0.040 * S, 0.026 * S], [0.035 * S, 0.034 * S], [0, 0.034 * S]
    ], lodSeg(14, 10));
    hlShellGeo.rotateX(Math.PI * 0.5);
    const hlShell = makeMesh('headlight_housing', hlShellGeo, matChrome);
    hlShell.position.set(0, hlY, hlZ);
    const hlLensGeo = new THREE.SphereGeometry(0.033 * S, lodSeg(12, 8), 8, 0, Math.PI * 2, 0, Math.PI * 0.5);
    hlLensGeo.rotateX(Math.PI * 0.5);
    const hlLens = makeMesh('headlight_lens', hlLensGeo, matHeadlight, false);
    hlLens.position.set(0, hlY, hlZ + 0.026 * S);
    steerFrontPivot.add(hlShell, hlLens);
    hlShellGeo.dispose();
    hlLensGeo.dispose();

    // ---- 5. Front & Rear Wheels (Radial-X AO Iron Law) ----
    const tireGeo = new THREE.TorusGeometry(L.rTireCenter, L.rTire, lodSeg(10, 8), lodSeg(26, 18));
    tireGeo.rotateY(Math.PI * 0.5);
    const rimGeo = new THREE.TorusGeometry(L.rRim, 0.014 * S, 8, lodSeg(24, 16));
    rimGeo.rotateY(Math.PI * 0.5);
    const hubGeo = makeLatheProfile([
        [0, -0.058 * S], [0.016 * S, -0.058 * S], [0.022 * S, -0.036 * S],
        [0.018 * S, -0.026 * S], [0.018 * S, 0.026 * S], [0.022 * S, 0.036 * S],
        [0.016 * S, 0.058 * S], [0, 0.058 * S]
    ], lodSeg(12, 8));
    hubGeo.rotateZ(Math.PI * 0.5);
    const rotorGeo = makeLatheProfile([
        [0, -0.004 * S], [0.072 * S, -0.004 * S], [0.072 * S, 0.004 * S], [0, 0.004 * S]
    ], lodSeg(16, 10));
    rotorGeo.rotateZ(Math.PI * 0.5);
    const reflGeo = makeRoundedBox(0.010 * S, 0.018 * S, 0.044 * S, 0.003 * S, 1, 2.5);

    const wheelConfigs = [
        { tag: 'front', parent: steerFrontPivot, pos: [0, localFrontAxleY, localFrontAxleZ] },
        { tag: 'rear', parent: chassisPivot, pos: [0, L.rWheel, L.rearAxleZ] }
    ];

    for (const wc of wheelConfigs) {
        const wPivot = markNamedPart(mountPivotAtLocal(`wheel_${wc.tag}_pivot`, wc.parent, wc.pos, {
            role: 'wheel_roll', axes: ['x'], limitsDeg: { x: [-360, 360] }
        }));
        wPivot.add(makeMesh(`wheel_${wc.tag}_tire`, tireGeo, matTire));
        wPivot.add(makeMesh(`wheel_${wc.tag}_rim`, rimGeo, matRim));
        wPivot.add(makeMesh(`wheel_${wc.tag}_hub`, hubGeo, matRim));

        const rotor = makeMesh(`wheel_${wc.tag}_rotor`, rotorGeo, matRotor);
        rotor.position.set(0.034 * S, 0, 0);
        wPivot.add(rotor);

        if (wc.tag === 'rear') {
            const cogRearGeo = makeBeveledExtrude(makeCogPoints(12, 0.044 * S, 0.036 * S, 0.45), 0.012 * S, 0.002 * S, { axis: 'x', bevelSegments: 1 });
            const cogRear = makeMesh('drivetrain_rear_cassette', cogRearGeo, matRotor);
            cogRear.position.set(-0.044 * S, 0, 0);
            wPivot.add(cogRear);
            cogRearGeo.dispose();
        }

        const spokeCount = 6;
        for (let i = 0; i < spokeCount; i++) {
            const ang = (i / spokeCount) * Math.PI * 2;
            const sy = Math.sin(ang) * L.rRim;
            const sz = Math.cos(ang) * L.rRim;
            const hubX = (i % 2 === 0 ? 1 : -1) * 0.026 * S;
            makeStrutBetween(`wheel_${wc.tag}_spoke_${i}`, [hubX, 0, 0], [0, sy, sz], 0.0032 * S, matRim, { embed: 0.005 * S, radialSeg: 5, parent: wPivot });
        }

        const refl = makeMesh(`wheel_${wc.tag}_reflector`, reflGeo, matReflector, false);
        refl.position.set(0, L.rRim * 0.62, 0);
        wPivot.add(refl);
    }

    tireGeo.dispose();
    rimGeo.dispose();
    hubGeo.dispose();
    rotorGeo.dispose();
    reflGeo.dispose();

    // ---- 6. Optional Front Basket (Structure Knob) ----
    if (L.hasFrontBasket) {
        const bskY = localCrownY + 0.185 * S;
        const bskZ = localCrownZ + 0.165 * S;
        const bskGeo = makeRecessedPanel(0.29 * S, 0.185 * S, 0.21 * S, 0.022 * S, 0.145 * S, 0.010 * S, { upAxis: '+y' });
        const bskMesh = makeMesh('front_basket_body', bskGeo, matBasket);
        bskMesh.position.set(0, bskY, bskZ);
        steerFrontPivot.add(markNamedPart(bskMesh));
        bskGeo.dispose();

        const rimTopGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.305 * S, 0.022 * S, 0.225 * S, 0.008 * S, 2, 2.5));
        const rimTop = makeMesh('front_basket_rim', rimTopGeo, matLeather);
        rimTop.position.set(0, bskY + 0.088 * S, bskZ);
        steerFrontPivot.add(rimTop);
        rimTopGeo.dispose();

        const parcelGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.21 * S, 0.13 * S, 0.13 * S, 0.022 * S, 2, 2.3));
        const parcel = makeMesh('front_basket_cargo', parcelGeo, matCargo);
        parcel.position.set(0.01 * S, bskY + 0.035 * S, bskZ);
        parcel.rotation.y = 0.06;
        steerFrontPivot.add(parcel);
        parcelGeo.dispose();

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            makeStrutBetween(`front_basket_stay_${tag}`, [sgn * L.forkHalfW, localFrontAxleY + 0.01 * S, localFrontAxleZ], [sgn * 0.10 * S, bskY - 0.082 * S, bskZ + 0.02 * S], 0.006 * S, matChrome, { embed: 0.010 * S, radialSeg: 6, parent: steerFrontPivot });
            makeStrutBetween(`front_basket_hook_${tag}`, [sgn * 0.095 * S, bskY + 0.055 * S, bskZ - 0.095 * S], [sgn * 0.095 * S, localBarY + 0.008 * S, localBarZ - 0.008 * S], 0.007 * S, matLeather, { embed: 0.010 * S, radialSeg: 6, parent: steerFrontPivot });
        }
        addSocket('cargo_slot_1', steerFrontPivot, [0, bskY + 0.105 * S, bskZ], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    }

    // ---- 7. Optional Rear Pannier Rack (Structure Knob) ----
    if (L.hasRearRack) {
        const rackY = L.rWheel * 2 + 0.058 * S;
        const rackZ = L.rearAxleZ - 0.015 * S;
        const deckGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.145 * S, 0.020 * S, 0.34 * S, 0.006 * S, 2, 2.5));
        const rackDeck = makeMesh('rear_rack_deck', deckGeo, matTrim);
        rackDeck.position.set(0, rackY, rackZ);
        chassisPivot.add(markNamedPart(rackDeck));
        deckGeo.dispose();

        const strapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.156 * S, 0.026 * S, 0.042 * S, 0.005 * S, 1, 2.5));
        const rackStrap = makeMesh('rear_rack_strap', strapGeo, matLeather);
        rackStrap.position.set(0, rackY + 0.004 * S, rackZ + 0.02 * S);
        chassisPivot.add(rackStrap);
        strapGeo.dispose();

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            makeStrutBetween(`rear_rack_stay_${tag}`, [sgn * (L.rearDropHalfW + 0.006 * S), L.rWheel, L.rearAxleZ], [sgn * 0.068 * S, rackY - 0.005 * S, rackZ - 0.11 * S], 0.0065 * S, matTrim, { embed: 0.010 * S, radialSeg: 6, parent: chassisPivot });
            makeStrutBetween(`rear_rack_brace_${tag}`, [sgn * 0.026 * S, L.seatTopY - 0.065 * S, L.seatTopZ - 0.01 * S], [sgn * 0.068 * S, rackY - 0.005 * S, rackZ + 0.13 * S], 0.0065 * S, matTrim, { embed: 0.010 * S, radialSeg: 6, parent: chassisPivot });
        }
        addSocket(L.hasFrontBasket ? 'cargo_slot_2' : 'cargo_slot_1', chassisPivot, [0, rackY + 0.014 * S, rackZ], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    }

    // ---- 8. Sockets & Analytical Colliders ----
    addSocket('driver_seat', chassisPivot, [0, L.saddleY + 0.028 * S, L.saddleZ], [0, 0, 0], { accepts: ['character_driver'] });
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
            wheelbase: Number(L.wheelbase.toFixed(4))
        }
    });
}