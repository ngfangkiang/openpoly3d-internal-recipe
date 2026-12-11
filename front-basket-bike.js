// Asset: front_basket_bike | Pack: vehicle_pack | OpenPoly3D V1.0 Recipe
// Blueprint: Classic step-through Dutch commuter bicycle with woven front basket, sprung leather saddle, dynamo headlight & articulated steering/drivetrain
export const meta = {
    id: 'front_basket_bike',
    name: 'Front Basket Bike',
    pack: 'vehicle_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.05, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['driveable_vehicle', 'rideable_bicycle', 'front_cargo_basket'],
    sceneTags: ['vehicle', 'bicycle', 'city', 'commuter', 'vintage', 'basket'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'mint_cruiser', options: ['mint_cruiser', 'cream_dutch', 'coral_cafe', 'cobalt_commuter'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wheelbaseLength: { type: 'number', group: 'proportion', default: 1.08, min: 0.96, max: 1.20, step: 0.06 },
        basketStyle: { type: 'select', group: 'structure', default: 'wicker_full', options: ['wicker_full', 'wire_commuter', 'minimal_rack'] },
        hasRearRack: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Mint Wicker Cruiser', values: { colorway: 'mint_cruiser', accentColor: '', wheelbaseLength: 1.08, basketStyle: 'wicker_full', hasRearRack: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Cafe Porteur', values: { colorway: 'coral_cafe', accentColor: '', wheelbaseLength: 0.96, basketStyle: 'minimal_rack', hasRearRack: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Dutch Tourer', values: { colorway: 'cream_dutch', accentColor: '', wheelbaseLength: 1.20, basketStyle: 'wicker_full', hasRearRack: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Night Cobalt Commuter', values: { colorway: 'cobalt_commuter', accentColor: '#FF9E2C', wheelbaseLength: 1.08, basketStyle: 'wire_commuter', hasRearRack: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Coral Wire Sprint', values: { colorway: 'coral_cafe', accentColor: '#00E5FF', wheelbaseLength: 1.14, basketStyle: 'wire_commuter', hasRearRack: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['city_bike_rack', 'retro_delivery_scooter', 'street_cafe_bistro_table', 'cobblestone_bike_lane'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeGroup, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeBeveledExtrude, makeCogPoints, makeLatheProfile,
        makeTaperedTube, makeSmoothBlob, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addCollider, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['mint_cruiser', 'cream_dutch', 'coral_cafe', 'cobalt_commuter'], 'mint_cruiser');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wheelbaseLength = clamp(options.wheelbaseLength, 0.96, 1.20, 1.08);
    const basketStyle = pick(options.basketStyle, ['wicker_full', 'wire_commuter', 'minimal_rack'], 'wicker_full');
    const hasRearRack = options.hasRearRack !== undefined ? Boolean(options.hasRearRack) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, wheelbaseLength, basketStyle, hasRearRack, nightMode, scale: S });

    inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        mint_cruiser: { frame: '#5BB6A5', fender: '#4A9C8C', leather: '#7A4928', basket: '#C79B63', wood: '#9C6B3F', cloth: '#E85D75', light: '#FFF0B8' },
        cream_dutch: { frame: '#F2E8D5', fender: '#D8C7A8', leather: '#5A3A22', basket: '#B8894F', wood: '#875A32', cloth: '#3B8C5A', light: '#FFDC8A' },
        coral_cafe: { frame: '#D95D53', fender: '#B8473E', leather: '#6B4226', basket: '#CCA06B', wood: '#9C6B3F', cloth: '#F4C95D', light: '#FFE49E' },
        cobalt_commuter: { frame: '#2F6FD6', fender: '#2355A8', leather: '#473122', basket: '#A87D4B', wood: '#7D5430', cloth: '#FF9E2C', light: '#D6F5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.mint_cruiser;
    const lightHex = resolveHex(accentColor, pal.light);

    const L = strictLayout({
        S,
        wheelbase: wheelbaseLength * S,
        frontAxleZ: wheelbaseLength * 0.5 * S,
        rearAxleZ: -wheelbaseLength * 0.5 * S,
        rWheel: 0.34 * S,
        rTireTube: 0.028 * S,
        rRimTube: 0.015 * S,
        rFender: 0.368 * S,
        rHub: 0.024 * S,
        rTube: 0.018 * S,
        rChainring: 0.092 * S,
        bbY: 0.29 * S,
        bbZ: -0.07 * S,
        seatTubeTopY: 0.78 * S,
        seatTubeTopZ: -0.22 * S,
        saddleY: 0.92 * S,
        saddleZ: -0.25 * S,
        headTubeBotY: 0.735 * S,
        headTubeBotZ: (wheelbaseLength * 0.5 - 0.125) * S,
        headTubeTopY: 0.90 * S,
        headTubeTopZ: (wheelbaseLength * 0.5 - 0.175) * S,
        stemTopY: 1.03 * S,
        handlebarHalfW: 0.29 * S,
        basketW: 0.35 * S,
        basketD: 0.26 * S,
        basketH: 0.22 * S,
        basketBotY: 0.76 * S,
        rearRackY: 0.745 * S
    });

    const matFrame = makeMat('mat_bike_frame', 'primary_surface', { color: pal.frame, roughness: 0.24, metalness: 0.16, hdrClearcoat: 0.82 });
    const matFender = makeMat('mat_bike_fender', 'primary_surface', { color: pal.fender, roughness: 0.28, metalness: 0.14, hdrClearcoat: 0.74 });
    const matChrome = makeMat('mat_bike_chrome', 'metal_hardware', { color: '#D4DEE8', roughness: 0.16, metalness: 0.56, hdrMetalness: 0.94 });
    const matDarkIron = makeMat('mat_bike_iron', 'metal_hardware', { color: '#383F49', roughness: 0.36, metalness: 0.52, hdrMetalness: 0.82 });
    const matBrass = makeMat('mat_bike_brass', 'metal_hardware', { color: '#D4A24C', roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90 });
    const matLeather = makeMat('mat_bike_leather', 'secondary_trim', { color: pal.leather, roughness: 0.66, metalness: 0.04, microKind: 'leather' });
    const matBasket = makeMat('mat_bike_basket', 'wood_natural', { color: pal.basket, roughness: 0.80, metalness: 0.02, microKind: 'woven_basket' });
    const matWood = makeMat('mat_bike_wood', 'wood_natural', { color: pal.wood, roughness: 0.72, metalness: 0.03, microKind: 'wood' });
    const matCloth = makeMat('mat_bike_cloth', 'cloth_accent', { color: pal.cloth, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold' });
    const matFoliage = makeMat('mat_bike_foliage', 'cloth_accent', { color: '#4B9B54', roughness: 0.78, metalness: 0.02 });
    const matTire = makeMat('mat_bike_tire', 'secondary_trim', { color: '#262A30', roughness: 0.88, metalness: 0.02, microKind: 'rubber', aoAxis: 'radial_x' });
    const matRim = makeMat('mat_bike_rim', 'metal_hardware', { color: '#CFD8E2', roughness: 0.18, metalness: 0.56, hdrMetalness: 0.92, aoAxis: 'radial_x' });
    const matSpoke = makeMat('mat_bike_spoke', 'metal_hardware', { color: '#B8C4D0', roughness: 0.22, metalness: 0.54, hdrMetalness: 0.88, aoAxis: 'radial_x' });
    const matReflector = makeMat('mat_bike_reflector', 'emissive_core', {
        color: '#FF9E2C', roughness: 0.14, metalness: 0.05, aoAxis: 'radial_x',
        emissive: '#FF9E2C', emissiveIntensity: nightMode ? 0.65 : 0.12,
        dayEmissive: '#FF9E2C', dayEmissiveIntensity: 0.12, nightEmissive: '#FF9E2C', nightEmissiveIntensity: 0.65
    });
    const matHeadlight = makeMat('mat_bike_headlight', 'emissive_core', {
        color: lightHex, roughness: 0.10, metalness: 0.05,
        emissive: lightHex, emissiveIntensity: nightMode ? 1.65 : 0.22,
        dayEmissive: lightHex, dayEmissiveIntensity: 0.22, nightEmissive: lightHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });
    const matTaillight = makeMat('mat_bike_taillight', 'emissive_core', {
        color: '#FF2D3E', roughness: 0.12, metalness: 0.05,
        emissive: '#FF2D3E', emissiveIntensity: nightMode ? 1.50 : 0.20,
        dayEmissive: '#FF2D3E', dayEmissiveIntensity: 0.20, nightEmissive: '#FF2D3E', nightEmissiveIntensity: 1.50, nightUseAccent: false
    });

    const badgeDecalMat = makeCanvasDecal('mat_bike_badge', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#FFF6E5';
        ctx.beginPath();
        ctx.roundRect(24, 36, w - 48, h - 72, 42);
        ctx.fill();
        ctx.lineWidth = 10;
        ctx.strokeStyle = '#D4A24C';
        ctx.stroke();
        ctx.fillStyle = '#2A333E';
        ctx.font = 'bold 74px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('VELO 72', w * 0.5, h * 0.48, w - 110);
        ctx.fillStyle = '#C93B4B';
        ctx.fillRect(w * 0.22, h * 0.68, w * 0.56, 12);
    }, { width: 512, height: 256, roughness: 0.34, metalness: 0.12 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.mint_cruiser;
        const lx = rHex(applied.accentColor, p.light);
        if (matByName.mat_bike_frame) matByName.mat_bike_frame.color.set(p.frame);
        if (matByName.mat_bike_fender) matByName.mat_bike_fender.color.set(p.fender);
        if (matByName.mat_bike_leather) matByName.mat_bike_leather.color.set(p.leather);
        if (matByName.mat_bike_basket) matByName.mat_bike_basket.color.set(p.basket);
        if (matByName.mat_bike_wood) matByName.mat_bike_wood.color.set(p.wood);
        if (matByName.mat_bike_cloth) matByName.mat_bike_cloth.color.set(p.cloth);
        if (matByName.mat_bike_headlight) {
            matByName.mat_bike_headlight.color.set(lx);
            setDayEmissive(matByName.mat_bike_headlight, lx, 0.22);
            setNightEmissive(matByName.mat_bike_headlight, lx, 1.65);
        }
    });

    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, 0, 0], {
        role: 'vehicle_chassis', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-6, 6], z: [-18, 18] }
    }));

    // ---- Main Step-Through Cruiser Frame ----
    makeStrutBetween('frame_head_tube', [0, L.headTubeBotY, L.headTubeBotZ], [0, L.headTubeTopY, L.headTubeTopZ], L.rTube * 1.18, matFrame, { embed: 0.008 * S, radialSeg: 10, parent: chassisPivot });
    makeStrutBetween('frame_seat_tube', [0, L.bbY, L.bbZ], [0, L.seatTubeTopY, L.seatTubeTopZ], L.rTube * 1.05, matFrame, { embed: 0.015 * S, radialSeg: 10, parent: chassisPivot });

    const downUpperGeo = makeTaperedTube([
        [0, L.headTubeTopY - 0.035 * S, L.headTubeTopZ],
        [0, L.headTubeBotY - 0.14 * S, L.headTubeBotZ - 0.14 * S],
        [0, L.bbY + 0.15 * S, L.bbZ - 0.04 * S],
        [0, L.seatTubeTopY - 0.34 * S, L.seatTubeTopZ + 0.06 * S]
    ], L.rTube * 0.92, 16, 8);
    const downLowerGeo = makeTaperedTube([
        [0, L.headTubeBotY + 0.02 * S, L.headTubeBotZ],
        [0, L.bbY + 0.16 * S, L.headTubeBotZ - 0.15 * S],
        [0, L.bbY + 0.02 * S, L.bbZ + 0.02 * S]
    ], L.rTube * 1.04, 16, 8);
    chassisPivot.add(
        markNamedPart(makeMesh('frame_down_tube_upper', downUpperGeo, matFrame)),
        markNamedPart(makeMesh('frame_down_tube_lower', downLowerGeo, matFrame))
    );
    downUpperGeo.dispose();
    downLowerGeo.dispose();

    const bbGeo = makeLatheProfile([[0, -0.042 * S], [0.028 * S, -0.042 * S], [0.028 * S, 0.042 * S], [0, 0.042 * S]], 12);
    bbGeo.rotateZ(Math.PI * 0.5);
    const bbMesh = makeMesh('frame_bb_shell', bbGeo, matFrame);
    bbMesh.position.set(0, L.bbY, L.bbZ);
    chassisPivot.add(bbMesh);
    bbGeo.dispose();

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        makeStrutBetween(`frame_seat_stay_${side}`, [sgn * 0.020 * S, L.seatTubeTopY - 0.03 * S, L.seatTubeTopZ], [sgn * 0.056 * S, L.rWheel, L.rearAxleZ], L.rTube * 0.58, matFrame, { embed: 0.015 * S, radialSeg: 8, parent: chassisPivot });
        makeStrutBetween(`frame_chain_stay_${side}`, [sgn * 0.032 * S, L.bbY, L.bbZ], [sgn * 0.056 * S, L.rWheel, L.rearAxleZ], L.rTube * 0.62, matFrame, { embed: 0.015 * S, radialSeg: 8, parent: chassisPivot });
        const dropPlate = makeMesh(`frame_rear_dropout_${side}`, makeRoundedBox(0.012 * S, 0.052 * S, 0.058 * S, 0.004 * S, 1, 2.4), matChrome);
        dropPlate.position.set(sgn * 0.056 * S, L.rWheel, L.rearAxleZ);
        chassisPivot.add(dropPlate);
    }

    // ---- Chainguard, Chain & Decal ----
    const cgPts = [
        [L.bbZ + 0.11 * S, L.bbY + 0.05 * S],
        [L.rearAxleZ - 0.03 * S, L.rWheel + 0.055 * S],
        [L.rearAxleZ - 0.03 * S, L.rWheel - 0.045 * S],
        [L.bbZ + 0.11 * S, L.bbY - 0.095 * S]
    ];
    const cgGeo = makeBeveledExtrude(cgPts, 0.036 * S, 0.008 * S, { axis: 'x', cornerRadius: 0.036 * S, cornerSegments: 4, bevelSegments: 2 });
    const chainguard = markNamedPart(makeMesh('frame_chainguard', cgGeo, matFender));
    chainguard.position.set(-0.058 * S, 0, 0);
    chassisPivot.add(chainguard);
    cgGeo.dispose();

    mountSurfaceDecal('chainguard_badge', chainguard, badgeDecalMat, [0.16 * S, 0.075 * S], {
        face: '-x', surfaceOffset: 0.0045 * S, offsetUV: [0, 0], conformToSurface: 'auto', parent: chassisPivot
    });

    makeStrutBetween('frame_chain_upper', [-0.046 * S, L.bbY + L.rChainring * 0.76, L.bbZ], [-0.046 * S, L.rWheel + 0.034 * S, L.rearAxleZ], 0.007 * S, matDarkIron, { embed: 0.01 * S, radialSeg: 6, parent: chassisPivot });
    makeStrutBetween('frame_chain_lower', [-0.046 * S, L.bbY - L.rChainring * 0.76, L.bbZ], [-0.046 * S, L.rWheel - 0.034 * S, L.rearAxleZ], 0.007 * S, matDarkIron, { embed: 0.01 * S, radialSeg: 6, parent: chassisPivot });

    // ---- Seatpost & Sprung Leather Saddle ----
    makeStrutBetween('seatpost_tube', [0, L.seatTubeTopY - 0.03 * S, L.seatTubeTopZ], [0, L.saddleY - 0.04 * S, L.saddleZ], 0.014 * S, matChrome, { embed: 0.015 * S, radialSeg: 8, parent: chassisPivot });
    const seatClamp = makeMesh('seatpost_clamp', makeRoundedBox(0.046 * S, 0.026 * S, 0.052 * S, 0.006 * S, 1, 2.4), matChrome);
    seatClamp.position.set(0, L.seatTubeTopY, L.seatTubeTopZ);
    chassisPivot.add(seatClamp);

    const saddleRear = makeMesh('saddle_rear_pad', bakeConvexEdgeHighlight(makeRoundedBox(0.20 * S, 0.058 * S, 0.16 * S, 0.022 * S, 2, 2.4)), matLeather);
    saddleRear.position.set(0, L.saddleY, L.saddleZ - 0.04 * S);
    const saddleNose = makeMesh('saddle_nose', bakeConvexEdgeHighlight(makeRoundedBox(0.095 * S, 0.048 * S, 0.14 * S, 0.020 * S, 2, 2.4, 0.72)), matLeather);
    saddleNose.position.set(0, L.saddleY + 0.004 * S, L.saddleZ + 0.075 * S);
    const saddleRail = makeMesh('saddle_rail', makeRoundedBox(0.11 * S, 0.016 * S, 0.15 * S, 0.005 * S, 1, 2.4), matChrome);
    saddleRail.position.set(0, L.saddleY - 0.052 * S, L.saddleZ - 0.01 * S);
    chassisPivot.add(markNamedPart(saddleRear), saddleNose, saddleRail);

    const springGeo = makeLatheProfile([[0, 0], [0.018 * S, 0], [0.022 * S, 0.014 * S], [0.016 * S, 0.028 * S], [0.022 * S, 0.042 * S], [0.018 * S, 0.052 * S], [0, 0.052 * S]], 10);
    for (const sgn of [-1, 1]) {
        const sp = makeMesh(`saddle_spring_${sgn > 0 ? 'l' : 'r'}`, springGeo, matChrome);
        sp.position.set(sgn * 0.058 * S, L.saddleY - 0.062 * S, L.saddleZ - 0.065 * S);
        chassisPivot.add(sp);
    }
    springGeo.dispose();

    // ---- Crankset & Pedals Pivot ----
    const crankPivot = markNamedPart(mountPivotAtLocal('crank_pivot', chassisPivot, [0, L.bbY, L.bbZ], {
        role: 'crank_roll', axes: ['x'], limitsDeg: { x: [-360, 360] }
    }));
    const cogGeo = makeBeveledExtrude(makeCogPoints(18, L.rChainring, L.rChainring * 0.84, 0.45), 0.010 * S, 0.002 * S, { axis: 'x', bevelSegments: 1 });
    const chainring = makeMesh('crank_chainring', cogGeo, matChrome);
    chainring.position.set(-0.048 * S, 0, 0);
    crankPivot.add(chainring);
    cogGeo.dispose();

    for (const [side, sgn, zDir] of [['l', 1, 1], ['r', -1, -1]]) {
        const crankEndZ = zDir * 0.145 * S;
        const crankEndY = zDir * -0.055 * S;
        makeStrutBetween(`crank_arm_${side}`, [sgn * 0.062 * S, 0, 0], [sgn * 0.072 * S, crankEndY, crankEndZ], 0.012 * S, matChrome, { embed: 0.012 * S, radialSeg: 8, parent: crankPivot });
        const pedal = makeMesh(`pedal_${side}`, makeRoundedBox(0.088 * S, 0.024 * S, 0.072 * S, 0.006 * S, 1, 2.4), matDarkIron);
        pedal.position.set(sgn * 0.115 * S, crankEndY, crankEndZ);
        crankPivot.add(pedal);
    }

    // ---- Asymmetric Side Kickstand (Left +X) ----
    const kickstandPivot = markNamedPart(mountPivotAtLocal('kickstand_pivot', chassisPivot, [0.042 * S, L.bbY - 0.03 * S, L.bbZ - 0.09 * S], {
        role: 'kickstand_hinge', axes: ['z'], limitsDeg: { z: [-45, 0] }
    }));
    const ksMount = makeMesh('kickstand_mount', makeRoundedBox(0.048 * S, 0.032 * S, 0.044 * S, 0.006 * S, 1, 2.4), matDarkIron);
    const ksFootY = -(L.bbY - 0.03 * S) + 0.014 * S;
    makeStrutBetween('kickstand_leg', [0, 0, 0], [0.11 * S, ksFootY, -0.05 * S], 0.010 * S, matChrome, { embed: 0.012 * S, radialSeg: 8, parent: kickstandPivot });
    const ksFoot = makeMesh('kickstand_foot', makeRoundedBox(0.032 * S, 0.022 * S, 0.036 * S, 0.006 * S, 1, 2.4), matDarkIron);
    ksFoot.position.set(0.11 * S, ksFootY, -0.05 * S);
    kickstandPivot.add(ksMount, ksFoot);

    // ---- Reusable Spoked Bicycle Wheel Helper ----
    const tireGeo = new THREE.TorusGeometry(L.rWheel - L.rTireTube, L.rTireTube, 10, 28);
    tireGeo.rotateY(Math.PI * 0.5);
    const rimGeo = new THREE.TorusGeometry(L.rWheel - L.rTireTube * 1.48, L.rRimTube, 8, 28);
    rimGeo.rotateY(Math.PI * 0.5);
    const hubGeo = makeLatheProfile([[0, -0.054 * S], [L.rHub, -0.054 * S], [L.rHub * 0.72, -0.030 * S], [L.rHub * 0.72, 0.030 * S], [L.rHub, 0.054 * S], [0, 0.054 * S]], 12);
    hubGeo.rotateZ(Math.PI * 0.5);

    const buildSpokedWheel = (prefix, parentPivot, includeRearCog) => {
        parentPivot.add(
            markNamedPart(makeMesh(`${prefix}_tire`, tireGeo, matTire)),
            makeMesh(`${prefix}_rim`, rimGeo, matRim),
            makeMesh(`${prefix}_hub`, hubGeo, matRim)
        );
        const spokeR = L.rWheel - L.rTireTube * 1.55;
        for (let i = 0; i < 6; i++) {
            const ang = (i / 6) * Math.PI;
            const dy = Math.sin(ang) * spokeR;
            const dz = Math.cos(ang) * spokeR;
            makeStrutBetween(`${prefix}_spoke_${i}`, [0, -dy, -dz], [0, dy, dz], 0.0038 * S, matSpoke, { embed: 0.006 * S, radialSeg: 6, parent: parentPivot });
        }
        const ref = makeMesh(`${prefix}_reflector`, makeRoundedBox(0.012 * S, 0.058 * S, 0.028 * S, 0.004 * S, 1, 2.4), matReflector, false);
        ref.position.set(0, L.rWheel * 0.54, 0);
        parentPivot.add(ref);
        if (includeRearCog) {
            const rCogGeo = makeBeveledExtrude(makeCogPoints(12, 0.038 * S, 0.030 * S, 0.45), 0.010 * S, 0.002 * S, { axis: 'x', bevelSegments: 1 });
            const rCog = makeMesh(`${prefix}_freewheel`, rCogGeo, matDarkIron);
            rCog.position.set(-0.044 * S, 0, 0);
            parentPivot.add(rCog);
            rCogGeo.dispose();
        }
    };

    // ---- Rear Wheel, Fender & Taillight ----
    const wheelRearPivot = markNamedPart(mountPivotAtLocal('wheel_rear_pivot', chassisPivot, [0, L.rWheel, L.rearAxleZ], {
        role: 'wheel_roll', axes: ['x'], limitsDeg: { x: [-360, 360] }
    }));
    buildSpokedWheel('wheel_rear', wheelRearPivot, true);

    const makeFenderArc = (centerY, centerZ, degStart, degEnd, name, parent) => {
        const pts = [];
        const steps = 14;
        for (let i = 0; i <= steps; i++) {
            const a = THREE.MathUtils.degToRad(degStart + (degEnd - degStart) * (i / steps));
            pts.push([0, centerY + Math.sin(a) * L.rFender, centerZ + Math.cos(a) * L.rFender]);
        }
        const geo = makeTaperedTube(pts, 0.034 * S, 16, 8, { profile: 'd_trim', aspect: 0.48, normalHint: [0, 1, 0] });
        parent.add(markNamedPart(makeMesh(name, geo, matFender)));
        geo.dispose();
    };
    makeFenderArc(L.rWheel, L.rearAxleZ, 42, 186, 'rear_fender', chassisPivot);
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        makeStrutBetween(`rear_fender_stay_${side}`, [sgn * 0.056 * S, L.rWheel, L.rearAxleZ], [sgn * 0.030 * S, L.rWheel + Math.sin(2.65) * L.rFender, L.rearAxleZ + Math.cos(2.65) * L.rFender], 0.0045 * S, matChrome, { embed: 0.01 * S, radialSeg: 6, parent: chassisPivot });
    }

    const tailBase = makeMesh('rear_taillight_housing', makeRoundedBox(0.044 * S, 0.052 * S, 0.038 * S, 0.008 * S, 1, 2.4), matChrome);
    tailBase.position.set(0, L.rWheel + Math.sin(2.75) * L.rFender, L.rearAxleZ + Math.cos(2.75) * L.rFender - 0.016 * S);
    const tailLens = makeMesh('rear_taillight_lens', makeRoundedBox(0.034 * S, 0.040 * S, 0.016 * S, 0.006 * S, 1, 2.4), matTaillight, false);
    tailLens.position.set(0, tailBase.position.y, tailBase.position.z - 0.018 * S);
    chassisPivot.add(tailBase, tailLens);

    // ---- Optional Rear Luggage Rack ----
    if (hasRearRack) {
        const rackZFront = L.rearAxleZ + 0.16 * S;
        const rackZRear = L.rearAxleZ - 0.24 * S;
        const rackHalfW = 0.088 * S;
        const rackRailGeo = makeTaperedTube([
            [-rackHalfW, L.rearRackY, rackZFront],
            [-rackHalfW, L.rearRackY, rackZRear],
            [rackHalfW, L.rearRackY, rackZRear],
            [rackHalfW, L.rearRackY, rackZFront]
        ], 0.0085 * S, 16, 6);
        chassisPivot.add(markNamedPart(makeMesh('rear_rack_frame', rackRailGeo, matChrome)));
        rackRailGeo.dispose();

        for (const [idx, xPos] of [-0.052 * S, 0, 0.052 * S].entries()) {
            const slat = makeMesh(`rear_rack_slat_${idx}`, makeRoundedBox(0.036 * S, 0.012 * S, 0.36 * S, 0.003 * S, 1, 2.4), matWood);
            slat.position.set(xPos, L.rearRackY + 0.004 * S, (rackZFront + rackZRear) * 0.5);
            chassisPivot.add(slat);
        }
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            makeStrutBetween(`rear_rack_leg_${side}`, [sgn * 0.056 * S, L.rWheel, L.rearAxleZ], [sgn * rackHalfW, L.rearRackY, rackZRear + 0.04 * S], 0.0065 * S, matChrome, { embed: 0.012 * S, radialSeg: 6, parent: chassisPivot });
            makeStrutBetween(`rear_rack_brace_${side}`, [sgn * 0.022 * S, L.seatTubeTopY - 0.06 * S, L.seatTubeTopZ], [sgn * rackHalfW, L.rearRackY, rackZFront], 0.0065 * S, matChrome, { embed: 0.012 * S, radialSeg: 6, parent: chassisPivot });
        }
        const cargoStrap = makeMesh('rear_rack_clip', makeRoundedBox(0.14 * S, 0.016 * S, 0.032 * S, 0.005 * S, 1, 2.4), matLeather);
        cargoStrap.position.set(0, L.rearRackY + 0.016 * S, L.rearAxleZ - 0.02 * S);
        chassisPivot.add(cargoStrap);
    }

    // ---- Front Steering Assembly (Fork, Handlebars, Front Wheel, Headlight, Basket) ----
    const steerFrontPivot = markNamedPart(mountPivotAtLocal('steer_front_pivot', chassisPivot, [0, L.headTubeTopY, L.headTubeTopZ], {
        role: 'wheel_steer', axes: ['y'], limitsDeg: { y: [-45, 45] }
    }));
    const fAxleY = L.rWheel - L.headTubeTopY;
    const fAxleZ = L.frontAxleZ - L.headTubeTopZ;
    const fCrownY = L.headTubeBotY - L.headTubeTopY;
    const fCrownZ = L.headTubeBotZ - L.headTubeTopZ;

    const wheelFrontPivot = markNamedPart(mountPivotAtLocal('wheel_front_pivot', steerFrontPivot, [0, fAxleY, fAxleZ], {
        role: 'wheel_roll', axes: ['x'], limitsDeg: { x: [-360, 360] }
    }));
    buildSpokedWheel('wheel_front', wheelFrontPivot, false);

    const forkCrown = makeMesh('fork_crown', makeRoundedBox(0.105 * S, 0.036 * S, 0.048 * S, 0.010 * S, 1, 2.4), matChrome);
    forkCrown.position.set(0, fCrownY, fCrownZ);
    steerFrontPivot.add(forkCrown);

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const bladeGeo = makeTaperedTube([
            [sgn * 0.038 * S, fCrownY, fCrownZ],
            [sgn * 0.054 * S, (fCrownY + fAxleY) * 0.52, fCrownZ + 0.052 * S],
            [sgn * 0.052 * S, fAxleY, fAxleZ]
        ], [0.015 * S, 0.013 * S, 0.010 * S], 12, 8);
        steerFrontPivot.add(makeMesh(`fork_blade_${side}`, bladeGeo, matFrame));
        bladeGeo.dispose();
        makeStrutBetween(`front_fender_stay_${side}`, [sgn * 0.052 * S, fAxleY, fAxleZ], [sgn * 0.030 * S, fAxleY + Math.sin(2.55) * L.rFender, fAxleZ + Math.cos(2.55) * L.rFender], 0.0045 * S, matChrome, { embed: 0.01 * S, radialSeg: 6, parent: steerFrontPivot });
    }
    makeFenderArc(fAxleY, fAxleZ, 40, 178, 'front_fender', steerFrontPivot);

    // Stem, Swept Cruiser Handlebars, Grips, Brake Levers & Asymmetric Bell
    const stemY = L.stemTopY - L.headTubeTopY;
    makeStrutBetween('stem_post', [0, -0.02 * S, 0], [0, stemY, -0.025 * S], 0.013 * S, matChrome, { embed: 0.01 * S, radialSeg: 8, parent: steerFrontPivot });
    const stemClamp = makeMesh('stem_clamp', makeRoundedBox(0.052 * S, 0.036 * S, 0.062 * S, 0.008 * S, 1, 2.4), matChrome);
    stemClamp.position.set(0, stemY, 0.005 * S);
    steerFrontPivot.add(stemClamp);

    const barGeo = makeTaperedTube([
        [-L.handlebarHalfW, stemY + 0.01 * S, -0.15 * S],
        [-L.handlebarHalfW * 0.74, stemY + 0.025 * S, -0.02 * S],
        [-0.08 * S, stemY, 0.015 * S],
        [0.08 * S, stemY, 0.015 * S],
        [L.handlebarHalfW * 0.74, stemY + 0.025 * S, -0.02 * S],
        [L.handlebarHalfW, stemY + 0.01 * S, -0.15 * S]
    ], 0.012 * S, 22, 8);
    steerFrontPivot.add(markNamedPart(makeMesh('handlebar_tube', barGeo, matChrome)));
    barGeo.dispose();

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        makeStrutBetween(`grip_${side}`, [sgn * L.handlebarHalfW * 0.80, stemY + 0.020 * S, -0.055 * S], [sgn * L.handlebarHalfW * 1.03, stemY + 0.008 * S, -0.165 * S], 0.018 * S, matLeather, { embed: 0.004 * S, radialSeg: 10, parent: steerFrontPivot });
        makeStrutBetween(`brake_lever_${side}`, [sgn * L.handlebarHalfW * 0.74, stemY + 0.012 * S, -0.02 * S], [sgn * L.handlebarHalfW * 0.90, stemY - 0.002 * S, -0.09 * S], 0.006 * S, matChrome, { embed: 0.008 * S, radialSeg: 6, parent: steerFrontPivot });
    }

    const bellBase = makeMesh('bell_base', makeRoundedBox(0.032 * S, 0.022 * S, 0.032 * S, 0.006 * S, 1, 2.4), matDarkIron);
    bellBase.position.set(0.16 * S, stemY + 0.016 * S, 0.008 * S);
    const bellGeo = makeLatheProfile([[0, 0], [0.028 * S, 0], [0.026 * S, 0.018 * S], [0.015 * S, 0.028 * S], [0, 0.030 * S]], 12);
    const bellDome = makeMesh('bell_dome', bellGeo, matBrass);
    bellDome.position.set(0.16 * S, stemY + 0.024 * S, 0.008 * S);
    steerFrontPivot.add(bellBase, bellDome);
    bellGeo.dispose();

    // Retro Chrome Dynamo Headlight
    const hlY = fCrownY + 0.032 * S;
    const hlZ = fCrownZ + 0.14 * S;
    makeStrutBetween('headlight_bracket', [0, fCrownY + 0.01 * S, fCrownZ], [0, hlY - 0.02 * S, hlZ - 0.02 * S], 0.007 * S, matChrome, { embed: 0.01 * S, radialSeg: 6, parent: steerFrontPivot });
    const hlGeo = makeLatheProfile([[0, -0.045 * S], [0.022 * S, -0.042 * S], [0.036 * S, -0.010 * S], [0.040 * S, 0.035 * S], [0, 0.035 * S]], 14);
    hlGeo.rotateX(Math.PI * 0.5);
    const hlBody = makeMesh('headlight_housing', hlGeo, matChrome);
    hlBody.position.set(0, hlY, hlZ);
    const hlLensGeo = makeLatheProfile([[0, 0], [0.034 * S, 0], [0.030 * S, 0.014 * S], [0, 0.018 * S]], 12);
    hlLensGeo.rotateX(Math.PI * 0.5);
    const hlLens = makeMesh('headlight_lens', hlLensGeo, matHeadlight, false);
    hlLens.position.set(0, hlY, hlZ + 0.032 * S);
    steerFrontPivot.add(markNamedPart(hlBody), hlLens);
    hlGeo.dispose();
    hlLensGeo.dispose();

    // ---- Hero Front Basket / Porteur Rack (Mounted on steer_front_pivot) ----
    const bBotY = L.basketBotY - L.headTubeTopY;
    const bCenterZ = fAxleZ - 0.015 * S;
    const bHalfW = L.basketW * 0.5;
    const bHalfD = L.basketD * 0.5;

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        makeStrutBetween(`basket_support_stay_${side}`, [sgn * 0.052 * S, fAxleY + 0.04 * S, fAxleZ - 0.01 * S], [sgn * (bHalfW * 0.65), bBotY + 0.01 * S, bCenterZ + 0.04 * S], 0.0065 * S, matChrome, { embed: 0.012 * S, radialSeg: 6, parent: steerFrontPivot });
        makeStrutBetween(`basket_crown_brace_${side}`, [sgn * 0.036 * S, fCrownY + 0.01 * S, fCrownZ], [sgn * (bHalfW * 0.55), bBotY + 0.01 * S, bCenterZ - bHalfD * 0.65], 0.0065 * S, matChrome, { embed: 0.012 * S, radialSeg: 6, parent: steerFrontPivot });
    }

    if (basketStyle === 'wicker_full') {
        const bGroup = makeGroup('front_wicker_basket');
        steerFrontPivot.add(bGroup);
        const wallT = 0.018 * S;
        const bFloor = makeMesh('basket_floor', makeRoundedBox(L.basketW * 0.92, wallT, L.basketD * 0.92, 0.006 * S, 1, 2.4), matBasket);
        bFloor.position.set(0, bBotY + wallT * 0.5, bCenterZ);
        const wallF = makeMesh('basket_wall_front', makeRoundedBox(L.basketW, L.basketH, wallT, 0.006 * S, 1, 2.4, 1.08), matBasket);
        wallF.position.set(0, bBotY + L.basketH * 0.5, bCenterZ + bHalfD - wallT * 0.5);
        const wallB = makeMesh('basket_wall_back', makeRoundedBox(L.basketW, L.basketH, wallT, 0.006 * S, 1, 2.4, 1.08), matBasket);
        wallB.position.set(0, bBotY + L.basketH * 0.5, bCenterZ - bHalfD + wallT * 0.5);
        const wallL = makeMesh('basket_wall_l', makeRoundedBox(wallT, L.basketH, L.basketD - wallT, 0.006 * S, 1, 2.4, 1.08), matBasket);
        wallL.position.set(bHalfW - wallT * 0.5, bBotY + L.basketH * 0.5, bCenterZ);
        const wallR = makeMesh('basket_wall_r', makeRoundedBox(wallT, L.basketH, L.basketD - wallT, 0.006 * S, 1, 2.4, 1.08), matBasket);
        wallR.position.set(-bHalfW + wallT * 0.5, bBotY + L.basketH * 0.5, bCenterZ);
        bGroup.add(markNamedPart(bFloor), wallF, wallB, wallL, wallR);

        const topY = bBotY + L.basketH;
        const rimPts = [
            [-bHalfW * 1.03, topY, bCenterZ - bHalfD * 1.02],
            [bHalfW * 1.03, topY, bCenterZ - bHalfD * 1.02],
            [bHalfW * 1.03, topY, bCenterZ + bHalfD * 1.02],
            [-bHalfW * 1.03, topY, bCenterZ + bHalfD * 1.02]
        ];
        const rimBandGeo = makeTaperedTube(rimPts, 0.016 * S, 24, 8, { closed: true });
        bGroup.add(markNamedPart(makeMesh('basket_braided_rim', rimBandGeo, matBasket)));
        rimBandGeo.dispose();

        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            makeStrutBetween(`basket_strap_${side}`, [sgn * 0.095 * S, topY - 0.03 * S, bCenterZ - bHalfD], [sgn * 0.095 * S, stemY, 0.012 * S], 0.011 * S, matLeather, { embed: 0.008 * S, radialSeg: 6, parent: bGroup });
            const buckle = makeMesh(`basket_buckle_${side}`, makeRoundedBox(0.022 * S, 0.026 * S, 0.014 * S, 0.004 * S, 1, 2.4), matBrass);
            buckle.position.set(sgn * 0.095 * S, topY - 0.03 * S, bCenterZ - bHalfD - 0.010 * S);
            bGroup.add(buckle);
        }

        // Charming Artisanal Basket Cargo (French Baguette + Wrapped Floral Bouquet)
        const baguetteGeo = makeRoundedBox(0.072 * S, 0.28 * S, 0.078 * S, 0.030 * S, 2, 2.2);
        const baguette = makeMesh('basket_cargo_baguette', baguetteGeo, matWood);
        baguette.position.set(-0.075 * S, bBotY + 0.16 * S, bCenterZ - 0.01 * S);
        baguette.rotation.set(-0.18, 0.12, 0.34);
        const bouquetStem = makeMesh('basket_cargo_foliage', makeSmoothBlob(0.068 * S, { scaleX: 1.1, scaleY: 1.25, scaleZ: 0.95, amp: 0.16, seed: 17 }), matFoliage);
        bouquetStem.position.set(0.065 * S, bBotY + 0.18 * S, bCenterZ + 0.015 * S);
        const bouquetBlossom = makeMesh('basket_cargo_flowers', makeSmoothBlob(0.056 * S, { scaleX: 1.15, scaleY: 0.85, scaleZ: 1.05, amp: 0.20, seed: 31 }), matCloth);
        bouquetBlossom.position.set(0.075 * S, bBotY + 0.24 * S, bCenterZ + 0.025 * S);
        const parcelWrap = makeMesh('basket_cargo_parcel', makeRoundedBox(0.14 * S, 0.11 * S, 0.11 * S, 0.014 * S, 1, 2.4), matLeather);
        parcelWrap.position.set(0.01 * S, bBotY + 0.075 * S, bCenterZ + 0.03 * S);
        bGroup.add(baguette, bouquetStem, bouquetBlossom, parcelWrap);
        baguetteGeo.dispose();
    } else if (basketStyle === 'wire_commuter') {
        const wGroup = makeGroup('front_wire_basket');
        steerFrontPivot.add(wGroup);
        const baseBoard = makeMesh('wire_basket_base', makeRoundedBox(L.basketW * 0.94, 0.016 * S, L.basketD * 0.94, 0.004 * S, 1, 2.4), matWood);
        baseBoard.position.set(0, bBotY + 0.008 * S, bCenterZ);
        wGroup.add(markNamedPart(baseBoard));

        for (const [ri, yFrac] of [0.10, 0.55, 1.0].entries()) {
            const ry = bBotY + L.basketH * yFrac;
            const ringGeo = makeTaperedTube([
                [-bHalfW, ry, bCenterZ - bHalfD],
                [bHalfW, ry, bCenterZ - bHalfD],
                [bHalfW, ry, bCenterZ + bHalfD],
                [-bHalfW, ry, bCenterZ + bHalfD]
            ], ri === 2 ? 0.008 * S : 0.0055 * S, 20, 6, { closed: true });
            wGroup.add(makeMesh(`wire_basket_ring_${ri}`, ringGeo, matDarkIron));
            ringGeo.dispose();
        }
        for (const [ci, [cx, cz]] of [[-bHalfW, -bHalfD], [bHalfW, -bHalfD], [bHalfW, bHalfD], [-bHalfW, bHalfD], [0, bHalfD], [0, -bHalfD]].entries()) {
            makeStrutBetween(`wire_basket_rib_${ci}`, [cx, bBotY + 0.01 * S, bCenterZ + cz], [cx, bBotY + L.basketH, bCenterZ + cz], 0.0055 * S, matDarkIron, { embed: 0.006 * S, radialSeg: 6, parent: wGroup });
        }
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            makeStrutBetween(`wire_basket_hook_${side}`, [sgn * 0.085 * S, bBotY + L.basketH - 0.02 * S, bCenterZ - bHalfD], [sgn * 0.085 * S, stemY, 0.012 * S], 0.008 * S, matDarkIron, { embed: 0.008 * S, radialSeg: 6, parent: wGroup });
        }
        const toteBag = makeMesh('wire_basket_tote', makeRoundedBox(0.22 * S, 0.16 * S, 0.14 * S, 0.024 * S, 2, 2.4), matCloth);
        toteBag.position.set(0, bBotY + 0.095 * S, bCenterZ);
        wGroup.add(toteBag);
    } else {
        const rGroup = makeGroup('front_porteur_rack');
        steerFrontPivot.add(rGroup);
        const railGeo = makeTaperedTube([
            [-bHalfW, bBotY + 0.038 * S, bCenterZ - bHalfD],
            [bHalfW, bBotY + 0.038 * S, bCenterZ - bHalfD],
            [bHalfW, bBotY + 0.038 * S, bCenterZ + bHalfD],
            [-bHalfW, bBotY + 0.038 * S, bCenterZ + bHalfD]
        ], 0.0085 * S, 20, 6, { closed: true });
        rGroup.add(markNamedPart(makeMesh('porteur_rack_rail', railGeo, matChrome)));
        railGeo.dispose();

        for (const [si, xOff] of [-0.105 * S, -0.035 * S, 0.035 * S, 0.105 * S].entries()) {
            const slat = makeMesh(`porteur_slat_${si}`, makeRoundedBox(0.052 * S, 0.014 * S, L.basketD * 0.92, 0.004 * S, 1, 2.4), matWood);
            slat.position.set(xOff, bBotY + 0.008 * S, bCenterZ);
            rGroup.add(slat);
        }
        const bungee = makeMesh('porteur_bungee_strap', makeRoundedBox(L.basketW * 0.96, 0.014 * S, 0.028 * S, 0.005 * S, 1, 2.4), matCloth);
        bungee.position.set(0, bBotY + 0.020 * S, bCenterZ);
        rGroup.add(bungee);
    }

    tireGeo.dispose();
    rimGeo.dispose();
    hubGeo.dispose();

    // ---- Sockets & Colliders ----
    addSocket('driver_seat', chassisPivot, [0, L.saddleY + 0.03 * S, L.saddleZ], [0, 0, 0], { accepts: ['character_driver'] });
    addSocket('cargo_slot_1', steerFrontPivot, [0, bBotY + 0.05 * S, bCenterZ], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    if (hasRearRack) {
        addSocket('cargo_slot_2', chassisPivot, [0, L.rearRackY + 0.02 * S, L.rearAxleZ - 0.04 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    }

    addAutoCollider(chassisPivot, { name: 'col_bike_frame', type: 'box', parentNode: chassisPivot, layer: 'vehicle' });
    addCollider({
        name: 'col_front_basket', type: 'box', parentNode: steerFrontPivot,
        center: [0, bBotY + L.basketH * 0.5, bCenterZ],
        halfExtents: [bHalfW + 0.02 * S, L.basketH * 0.55, bHalfD + 0.02 * S],
        layer: 'vehicle'
    });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only',
        rigMetrics: { wheelRadius: Number(L.rWheel.toFixed(4)), wheelbase: Number(L.wheelbase.toFixed(4)) }
    });
}