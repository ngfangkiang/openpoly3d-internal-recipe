// Asset: harbor_ferry_boat | Pack: airport_port | OpenPoly3D V1.0 Recipe
// Sculpted harbor passenger & Ro-Ro ferry with articulated bow ramp, hydraulic pistons, rotating radar, twin propellers, and optional upper sun-deck.

export const meta = {
    id: 'harbor_ferry_boat',
    name: 'Harbor Ferry Boat',
    pack: 'airport_port',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 4.4, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['driveable_vehicle', 'passenger_transit', 'articulated_ramp', 'rotating_radar'],
    sceneTags: ['vehicle', 'boat', 'ferry', 'harbor', 'port', 'maritime', 'watercraft', 'stylized_hero'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'harbor_classic', options: ['harbor_classic', 'fjord_emerald', 'sunset_commuter'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        hullLength: { type: 'number', group: 'proportion', default: 7.6, min: 6.8, max: 8.8, step: 0.4 },
        hasUpperDeck: { type: 'boolean', group: 'structure', default: true },
        rampOpenAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Harbor Classic', values: { colorway: 'harbor_classic', accentColor: '', hullLength: 7.6, hasUpperDeck: true, rampOpenAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Shuttle', values: { colorway: 'sunset_commuter', accentColor: '', hullLength: 6.8, hasUpperDeck: false, rampOpenAmount: 0.0, nightMode: false, scale: 0.9 } },
        grand_max: { label: 'Grand Ferry Boarding', values: { colorway: 'harbor_classic', accentColor: '', hullLength: 8.8, hasUpperDeck: true, rampOpenAmount: 0.8, nightMode: false, scale: 1.1 } },
        night_or_state: { label: 'Night Crossing', values: { colorway: 'fjord_emerald', accentColor: '#00E5FF', hullLength: 7.6, hasUpperDeck: true, rampOpenAmount: 0.2, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Express Single-Deck', values: { colorway: 'sunset_commuter', accentColor: '#FF9E2C', hullLength: 8.0, hasUpperDeck: false, rampOpenAmount: 0.6, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['harbor_tugboat', 'port_cargo_crane', 'harbor_lighthouse_beacon', 'coastal_wooden_pier'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, makeStrutBetween,
        makeRoundedBox, makeLoftSurface, makeLatheProfile, makeRecessedPanel, makeTaperedTube,
        buildTelescopingPiston, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['harbor_classic', 'fjord_emerald', 'sunset_commuter'], 'harbor_classic');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const hullLength = clamp(options.hullLength, 6.8, 8.8, 7.6);
    const hasUpperDeck = options.hasUpperDeck !== undefined ? Boolean(options.hasUpperDeck) : true;
    const rampOpenAmount = clamp(options.rampOpenAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, hullLength, hasUpperDeck, rampOpenAmount, nightMode, scale: S });

    inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        harbor_classic: { hull: '#EEF5FB', keel: '#B8333D', stripe: '#2257A8', cabin: '#F7F9FC', awning: '#2257A8', glow: '#FFBE55' },
        fjord_emerald: { hull: '#EBF4F0', keel: '#9E2B35', stripe: '#1F6E5A', cabin: '#F5FAF7', awning: '#1F6E5A', glow: '#00E5FF' },
        sunset_commuter: { hull: '#FFF6E8', keel: '#9E3228', stripe: '#D96426', cabin: '#FFFDF7', awning: '#C84B28', glow: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.harbor_classic;
    const glowHex = resolveHex(accentColor, pal.glow);

    const len = hullLength * S;
    const halfL = len * 0.5;
    const width = 2.86 * S;
    const halfW = width * 0.5;
    const waterlineY = 0.54 * S;
    const deckY = 1.12 * S;
    const cabinFrontZ = halfL * 0.42;
    const cabinRearZ = -halfL * 0.66;
    const cabinW = width * 0.76;
    const cabinH = 1.36 * S;
    const cabinRoofY = deckY + cabinH;
    const upperDeckY = cabinRoofY + 0.08 * S;
    const bridgeFrontZ = cabinFrontZ - 0.14 * S;
    const bridgeRearZ = bridgeFrontZ - 1.48 * S;
    const bridgeW = cabinW * 0.82;
    const bridgeRoofY = upperDeckY + 1.24 * S;

    const L = strictLayout({
        S, length: len, halfL, width, halfW, waterlineY, deckY,
        cabinFrontZ, cabinRearZ, cabinLen: cabinFrontZ - cabinRearZ, cabinW, cabinH, cabinRoofY, upperDeckY,
        bridgeFrontZ, bridgeRearZ, bridgeLen: bridgeFrontZ - bridgeRearZ, bridgeW, bridgeRoofY,
        bowRampZ: halfL - 0.10 * S, rampW: width * 0.54, rampLen: 1.24 * S,
        funnelZ: bridgeRearZ - 0.54 * S,
        mastZ: (bridgeFrontZ + bridgeRearZ) * 0.5 - 0.08 * S, mastTopY: bridgeRoofY + 1.06 * S,
        propX: 0.52 * S, propY: 0.24 * S, propZ: -halfL + 0.42 * S, rProp: 0.20 * S,
        rudderY: 0.28 * S, rudderZ: -halfL + 0.16 * S,
        helmY: upperDeckY + 0.56 * S, helmZ: bridgeFrontZ - 0.42 * S,
        rBuoy: 0.21 * S, rFender: 0.095 * S, rBollard: 0.065 * S, rHelm: 0.22 * S,
        hasUpperDeck
    });

    const matHull = makeMat('mat_ferry_hull', 'primary_surface', { color: pal.hull, roughness: 0.28, metalness: 0.10, hdrClearcoat: 0.55 });
    const matKeel = makeMat('mat_ferry_keel', 'primary_surface', { color: pal.keel, roughness: 0.42, metalness: 0.06 });
    const matStripe = makeMat('mat_ferry_stripe', 'secondary_trim', { color: pal.stripe, roughness: 0.34, metalness: 0.08 });
    const matCabin = makeMat('mat_ferry_cabin', 'primary_surface', { color: pal.cabin, roughness: 0.34, metalness: 0.06 });
    const matDeckWood = makeMat('mat_ferry_deck', 'wood_natural', { color: '#A87948', roughness: 0.74, metalness: 0.02, microKind: 'wood' });
    const matDarkSteel = makeMat('mat_ferry_steel', 'secondary_trim', { color: '#2F3640', roughness: 0.62, metalness: 0.38, microKind: 'panel_lines' });
    const matRubber = makeMat('mat_ferry_rubber', 'secondary_trim', { color: '#1F2329', roughness: 0.88, metalness: 0.02, microKind: 'rubber' });
    const matChrome = makeMat('mat_ferry_chrome', 'metal_hardware', { color: '#C8D3DE', roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90 });
    const matBrass = makeMat('mat_ferry_brass', 'metal_hardware', { color: '#D4A24C', roughness: 0.26, metalness: 0.56, hdrMetalness: 0.92 });
    const matProp = makeMat('mat_ferry_prop', 'metal_hardware', { color: '#C6923A', roughness: 0.26, metalness: 0.56, hdrMetalness: 0.92, aoAxis: 'radial_z' });
    const matSafetyOrange = makeMat('mat_ferry_safety', 'cloth_accent', { color: '#E8532A', roughness: 0.46, metalness: 0.04 });
    const matAwning = makeMat('mat_ferry_awning', 'cloth_accent', { color: pal.awning, roughness: 0.78, metalness: 0.02, microKind: 'cloth_fold' });
    const matHazard = makeMat('mat_ferry_hazard', 'secondary_trim', { color: '#F2B705', roughness: 0.48, metalness: 0.05 });
    const matGlass = makeMat('mat_ferry_glass', 'glass_clear', { color: '#8FD3F4', roughness: 0.10, metalness: 0.14, transparent: true, opacity: 0.52, side: THREE.FrontSide, depthWrite: false });
    const matGlow = makeMat('mat_ferry_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.04,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.25,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25, nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matNavPort = makeMat('mat_nav_port', 'emissive_core', {
        color: '#FF3344', roughness: 0.14, metalness: 0.04,
        emissive: '#FF3344', emissiveIntensity: nightMode ? 1.7 : 0.35,
        dayEmissive: '#FF3344', dayEmissiveIntensity: 0.35, nightEmissive: '#FF3344', nightEmissiveIntensity: 1.7, nightUseAccent: false
    });
    const matNavStbd = makeMat('mat_nav_stbd', 'emissive_core', {
        color: '#22E57A', roughness: 0.14, metalness: 0.04,
        emissive: '#22E57A', emissiveIntensity: nightMode ? 1.7 : 0.35,
        dayEmissive: '#22E57A', dayEmissiveIntensity: 0.35, nightEmissive: '#22E57A', nightEmissiveIntensity: 1.7, nightUseAccent: false
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.harbor_classic;
        const gx = rHex(applied.accentColor, p.glow);
        if (matByName.mat_ferry_hull) matByName.mat_ferry_hull.color.set(p.hull);
        if (matByName.mat_ferry_keel) matByName.mat_ferry_keel.color.set(p.keel);
        if (matByName.mat_ferry_stripe) matByName.mat_ferry_stripe.color.set(p.stripe);
        if (matByName.mat_ferry_cabin) matByName.mat_ferry_cabin.color.set(p.cabin);
        if (matByName.mat_ferry_awning) matByName.mat_ferry_awning.color.set(p.awning);
        if (matByName.mat_ferry_glow) {
            matByName.mat_ferry_glow.color.set(gx);
            setDayEmissive(matByName.mat_ferry_glow, gx, 0.25);
            setNightEmissive(matByName.mat_ferry_glow, gx, 1.55);
        }
    });

    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, 0, 0], {
        role: 'vehicle_chassis', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-6, 6], z: [-6, 6] }
    }));

    // 1. Sculpted Lofted Hull (Lower Antifouling Keel + Upper Flared Freeboard)
    const hullPath = [
        [0, 0, -L.halfL],
        [0, 0, -L.halfL * 0.72],
        [0, 0, -L.halfL * 0.20],
        [0, 0, L.halfL * 0.38],
        [0, 0, L.halfL * 0.78],
        [0, 0, L.halfL]
    ];
    const makeHullSection = (wBot, wTop, yBot, yTop, chineExtra) => [
        [-wBot, yBot],
        [wBot, yBot],
        [wTop + chineExtra, yBot + (yTop - yBot) * 0.52],
        [wTop, yTop],
        [-wTop, yTop],
        [-(wTop + chineExtra), yBot + (yTop - yBot) * 0.52]
    ];

    const lowerStations = [
        { t: 0.0, profile: makeHullSection(L.halfW * 0.62, L.halfW * 0.80, 0.14 * S, L.waterlineY, 0.02 * S) },
        { t: 0.18, profile: makeHullSection(L.halfW * 0.72, L.halfW * 0.90, 0.04 * S, L.waterlineY, 0.03 * S) },
        { t: 0.45, profile: makeHullSection(L.halfW * 0.76, L.halfW * 0.94, 0.0, L.waterlineY, 0.03 * S) },
        { t: 0.72, profile: makeHullSection(L.halfW * 0.72, L.halfW * 0.91, 0.02 * S, L.waterlineY, 0.03 * S) },
        { t: 0.89, profile: makeHullSection(L.halfW * 0.56, L.halfW * 0.76, 0.10 * S, L.waterlineY, 0.02 * S) },
        { t: 1.0, profile: makeHullSection(L.halfW * 0.44, L.halfW * 0.60, 0.22 * S, L.waterlineY, 0.01 * S) }
    ];
    const lowerHullGeo = makeLoftSurface(hullPath, lowerStations, { tubularSeg: 18, normalHint: [1, 0, 0], binormalHint: [0, 1, 0] });
    const lowerHullMesh = markNamedPart(makeMesh('ferry_lower_hull', lowerHullGeo, matKeel));
    chassisPivot.add(lowerHullMesh);
    lowerHullGeo.dispose();

    const upperStations = [
        { t: 0.0, profile: makeHullSection(L.halfW * 0.815, L.halfW * 0.88, L.waterlineY, L.deckY, 0.02 * S) },
        { t: 0.18, profile: makeHullSection(L.halfW * 0.915, L.halfW * 0.97, L.waterlineY, L.deckY, 0.025 * S) },
        { t: 0.45, profile: makeHullSection(L.halfW * 0.955, L.halfW * 1.00, L.waterlineY, L.deckY, 0.03 * S) },
        { t: 0.72, profile: makeHullSection(L.halfW * 0.925, L.halfW * 0.98, L.waterlineY, L.deckY + 0.04 * S, 0.03 * S) },
        { t: 0.89, profile: makeHullSection(L.halfW * 0.775, L.halfW * 0.85, L.waterlineY, L.deckY + 0.08 * S, 0.02 * S) },
        { t: 1.0, profile: makeHullSection(L.halfW * 0.615, L.halfW * 0.68, L.waterlineY, L.deckY + 0.10 * S, 0.015 * S) }
    ];
    const upperHullGeo = makeLoftSurface(hullPath, upperStations, { tubularSeg: 18, normalHint: [1, 0, 0], binormalHint: [0, 1, 0] });
    const upperHullMesh = markNamedPart(makeMesh('ferry_upper_hull', upperHullGeo, matHull));
    chassisPivot.add(upperHullMesh);
    upperHullGeo.dispose();

    // Central Keel Skeg under lower hull
    const skegMesh = makeMesh('keel_skeg', bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.24 * S, L.length * 0.62, 0.025 * S, 2, 2.5)), matKeel);
    skegMesh.position.set(0, 0.14 * S, -0.35 * S);
    chassisPivot.add(skegMesh);

    // Painted Livery Side Stripes & Heavy Rubber Rub-Rail
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const rubPts = [
            [sgn * (L.halfW * 0.89), L.deckY - 0.03 * S, -L.halfL + 0.05 * S],
            [sgn * (L.halfW * 0.98), L.deckY - 0.02 * S, -L.halfL * 0.68],
            [sgn * (L.halfW * 1.015), L.deckY - 0.01 * S, -L.halfL * 0.18],
            [sgn * (L.halfW * 0.99), L.deckY + 0.02 * S, L.halfL * 0.40],
            [sgn * (L.halfW * 0.86), L.deckY + 0.06 * S, L.halfL * 0.80],
            [sgn * (L.halfW * 0.69), L.deckY + 0.08 * S, L.halfL - 0.04 * S]
        ];
        const rubRail = makeMesh(`rub_rail_${tag}`, makeTaperedTube(rubPts, 0.052 * S, 20, 8, { profile: 'd_trim', normalHint: [sgn, 0, 0] }), matRubber);
        chassisPivot.add(rubRail);

        const stripePts = rubPts.map(([px, py, pz]) => [px * 0.988, py - 0.24 * S, pz]);
        const stripe = makeMesh(`hull_livery_stripe_${tag}`, makeTaperedTube(stripePts, 0.046 * S, 18, 6, { profile: 'ribbon', aspect: 2.2, normalHint: [0, 1, 0] }), matStripe);
        chassisPivot.add(stripe);
    }

    // Hanging Cylindrical Dock Fenders (3 per side)
    const fenderGeo = makeLatheProfile([
        [0, -0.22 * S], [L.rFender * 0.72, -0.20 * S], [L.rFender, -0.14 * S],
        [L.rFender, 0.14 * S], [L.rFender * 0.72, 0.20 * S], [0, 0.22 * S]
    ], 10);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        for (const [idx, fz] of [-L.halfL * 0.46, 0.0, L.halfL * 0.42].entries()) {
            const fx = sgn * (L.halfW * 1.02 + L.rFender * 0.55);
            const fy = L.deckY - 0.30 * S;
            const fender = makeMesh(`dock_fender_${tag}_${idx + 1}`, fenderGeo, matRubber);
            fender.position.set(fx, fy, fz);
            chassisPivot.add(fender);
            makeStrutBetween(`fender_lanyard_${tag}_${idx + 1}`, [sgn * (L.halfW * 0.98), L.deckY + 0.02 * S, fz], [fx, fy + 0.18 * S, fz], 0.014 * S, matChrome, { embed: 0.015 * S, parent: chassisPivot });
        }
    }
    fenderGeo.dispose();

    // 2. Main Teak Promenade Deck, Bulwark Walls & Mooring Bollards
    const mainDeck = markNamedPart(makeMesh('main_teak_deck', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.86, 0.08 * S, L.length * 0.88, 0.018 * S, 2, 2.5)), matDeckWood));
    mainDeck.position.set(0, L.deckY - 0.01 * S, -0.04 * S);
    chassisPivot.add(mainDeck);

    // Side Bulwark Walls & Safety Top Rails
    const bulwarkH = 0.40 * S;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const bx = sgn * (L.halfW * 0.91);
        const bulwark = makeMesh(`side_bulwark_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, bulwarkH, L.length * 0.78, 0.02 * S, 2, 2.5)), matHull);
        bulwark.position.set(bx, L.deckY + bulwarkH * 0.5 - 0.02 * S, -0.14 * S);
        const capRail = makeMesh(`bulwark_cap_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.145 * S, 0.05 * S, L.length * 0.78 + 0.02 * S, 0.014 * S, 2, 2.5)), matDeckWood);
        capRail.position.set(bx, L.deckY + bulwarkH + 0.005 * S, -0.14 * S);
        chassisPivot.add(bulwark, capRail);
    }

    // Aft Transom Bulwark & Stern Gate Rail
    const aftBulwark = makeMesh('aft_bulwark', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.82, bulwarkH, 0.12 * S, 0.02 * S, 2, 2.5)), matHull);
    aftBulwark.position.set(0, L.deckY + bulwarkH * 0.5 - 0.02 * S, -L.halfL + 0.24 * S);
    const aftCap = makeMesh('aft_bulwark_cap', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.84, 0.05 * S, 0.15 * S, 0.014 * S, 2, 2.5)), matDeckWood);
    aftCap.position.set(0, L.deckY + bulwarkH + 0.005 * S, -L.halfL + 0.24 * S);
    chassisPivot.add(aftBulwark, aftCap);

    // Bow Ramp Cheek Posts (Flanking the Articulated Bow Boarding Ramp)
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const px = sgn * (L.rampW * 0.5 + 0.14 * S);
        const post = makeMesh(`bow_ramp_post_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.22 * S, 0.92 * S, 0.28 * S, 0.03 * S, 2, 2.5)), matHull);
        post.position.set(px, L.deckY + 0.44 * S, L.bowRampZ - 0.18 * S);
        const cap = makeMesh(`bow_post_cap_${tag}`, makeRoundedBox(0.24 * S, 0.06 * S, 0.30 * S, 0.016 * S, 2, 2.5), matStripe);
        cap.position.set(px, L.deckY + 0.92 * S, L.bowRampZ - 0.18 * S);
        chassisPivot.add(post, cap);
    }

    // Twin Steel Mooring Bollards (Fore & Aft)
    const bollardGeo = makeLatheProfile([
        [0, 0], [L.rBollard * 1.45, 0], [L.rBollard * 1.45, 0.04 * S],
        [L.rBollard * 0.82, 0.05 * S], [L.rBollard * 0.82, 0.18 * S],
        [L.rBollard * 1.12, 0.20 * S], [L.rBollard * 1.12, 0.24 * S], [0, 0.25 * S]
    ], 10);
    for (const [bName, bx, bz] of [
        ['bollard_fl', L.halfW * 0.72, L.halfL * 0.74],
        ['bollard_fr', -L.halfW * 0.72, L.halfL * 0.74],
        ['bollard_rl', L.halfW * 0.74, -L.halfL * 0.84],
        ['bollard_rr', -L.halfW * 0.74, -L.halfL * 0.84]
    ]) {
        const bMesh = makeMesh(bName, bollardGeo, matDarkSteel);
        bMesh.position.set(bx, L.deckY + 0.02 * S, bz);
        chassisPivot.add(bMesh);
    }
    bollardGeo.dispose();

    // 3. Articulated Bow Boarding Ramp + Coupled Telescoping Hydraulic Pistons
    const bowRampPivot = markNamedPart(mountPivotAtLocal('bow_ramp_pivot', chassisPivot, [0, L.deckY + 0.04 * S, L.bowRampZ], {
        role: 'boarding_ramp', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-12, 78] }, defaultOpenRatio: rampOpenAmount
    }));
    const rampOpenRad = rampOpenAmount * (Math.PI * 0.42);
    const bowRampHost = makeOffsetGroup(bowRampPivot, 'bow_ramp_offset', { rot: [rampOpenRad, 0, 0] });

    const rampPlate = markNamedPart(makeMesh('bow_ramp_plate', bakeConvexEdgeHighlight(makeRoundedBox(L.rampW, L.rampLen, 0.09 * S, 0.018 * S, 2, 2.5)), matDarkSteel));
    rampPlate.position.set(0, L.rampLen * 0.5, 0);
    const rampLip = makeMesh('bow_ramp_lip', makeRoundedBox(L.rampW * 0.96, 0.14 * S, 0.06 * S, 0.012 * S, 2, 2.5), matHazard);
    rampLip.position.set(0, L.rampLen + 0.05 * S, 0.01 * S);
    bowRampHost.add(rampPlate, rampLip);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const curb = makeMesh(`ramp_curb_${tag}`, makeRoundedBox(0.08 * S, L.rampLen * 0.96, 0.14 * S, 0.014 * S, 2, 2.5), matHazard);
        curb.position.set(sgn * (L.rampW * 0.5 - 0.045 * S), L.rampLen * 0.5, -0.02 * S);
        const knuckle = makeMesh(`ramp_hinge_${tag}`, makeRoundedBox(0.14 * S, 0.12 * S, 0.14 * S, 0.02 * S, 2, 2.4), matChrome);
        knuckle.position.set(sgn * (L.rampW * 0.36), 0.0, -0.02 * S);
        bowRampHost.add(curb, knuckle);

        buildTelescopingPiston(
            `ramp_piston_${tag}`,
            chassisPivot, [sgn * (L.rampW * 0.5 + 0.12 * S), L.deckY + 0.80 * S, L.bowRampZ - 0.18 * S],
            bowRampHost, [sgn * (L.rampW * 0.5 - 0.02 * S), L.rampLen * 0.56, -0.04 * S],
            [0.036 * S, 0.022 * S],
            { cylinder: matDarkSteel, rod: matChrome },
            { maxStrokeRatio: 2.3 }
        );
    }

    // 4. Main Passenger Cabin (Open-Pillar Glazed Superstructure + Interior Benches)
    const cabinMidZ = (L.cabinFrontZ + L.cabinRearZ) * 0.5;
    const dadoH = 0.54 * S;
    const cabinFloor = makeMesh('cabin_floor', makeRoundedBox(L.cabinW - 0.04 * S, 0.05 * S, L.cabinLen - 0.04 * S, 0.01 * S, 2, 2.4), matDarkSteel);
    cabinFloor.position.set(0, L.deckY + 0.03 * S, cabinMidZ);
    chassisPivot.add(cabinFloor);

    // Lower Dado Side Walls & Front/Rear Cabin Bulkheads
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const dado = makeMesh(`cabin_dado_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.10 * S, dadoH, L.cabinLen, 0.018 * S, 2, 2.5)), matCabin);
        dado.position.set(sgn * (L.cabinW * 0.5 - 0.05 * S), L.deckY + dadoH * 0.5, cabinMidZ);
        const trimBand = makeMesh(`cabin_trim_${tag}`, makeRoundedBox(0.12 * S, 0.10 * S, L.cabinLen + 0.01 * S, 0.014 * S, 2, 2.5), matStripe);
        trimBand.position.set(sgn * (L.cabinW * 0.5 - 0.05 * S), L.deckY + dadoH + 0.01 * S, cabinMidZ);
        chassisPivot.add(dado, trimBand);
    }
    const cabinFrontBulkhead = makeMesh('cabin_front_bulkhead', bakeConvexEdgeHighlight(makeRoundedBox(L.cabinW - 0.06 * S, L.cabinH, 0.12 * S, 0.02 * S, 2, 2.5)), matCabin);
    cabinFrontBulkhead.position.set(0, L.deckY + L.cabinH * 0.5, L.cabinFrontZ - 0.06 * S);
    const cabinRearBulkhead = makeMesh('cabin_rear_bulkhead', bakeConvexEdgeHighlight(makeRoundedBox(L.cabinW - 0.06 * S, L.cabinH, 0.12 * S, 0.02 * S, 2, 2.5)), matCabin);
    cabinRearBulkhead.position.set(0, L.deckY + L.cabinH * 0.5, L.cabinRearZ + 0.06 * S);
    chassisPivot.add(cabinFrontBulkhead, cabinRearBulkhead);

    // Recessed Aft Cabin Entry Door
    const aftDoor = makeMesh('cabin_aft_door', makeRecessedPanel(0.76 * S, 1.12 * S, 0.10 * S, 0.06 * S, 0.05 * S, 0.012 * S), matDarkSteel);
    aftDoor.rotation.y = Math.PI;
    aftDoor.position.set(0, L.deckY + 0.60 * S, L.cabinRearZ + 0.02 * S);
    chassisPivot.add(aftDoor);

    // Cabin Window Pillars & Panoramic Glazing (aoOccluder = false)
    const pillarCount = 5;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        for (let i = 0; i < pillarCount; i++) {
            const pz = L.cabinRearZ + 0.10 * S + (i / (pillarCount - 1)) * (L.cabinLen - 0.20 * S);
            const pillar = makeMesh(`cabin_pillar_${tag}_${i + 1}`, makeRoundedBox(0.10 * S, L.cabinH - dadoH + 0.04 * S, 0.11 * S, 0.014 * S, 2, 2.4), matCabin);
            pillar.position.set(sgn * (L.cabinW * 0.5 - 0.05 * S), L.deckY + dadoH + (L.cabinH - dadoH) * 0.5, pz);
            chassisPivot.add(pillar);
        }
        const sideGlass = makeMesh(`cabin_glass_${tag}`, makeRoundedBox(0.03 * S, L.cabinH - dadoH - 0.08 * S, L.cabinLen - 0.24 * S, 0.008 * S, 1, 2.4), matGlass, false);
        sideGlass.position.set(sgn * (L.cabinW * 0.5 - 0.055 * S), L.deckY + dadoH + (L.cabinH - dadoH) * 0.5 + 0.02 * S, cabinMidZ);
        sideGlass.userData.aoOccluder = false;
        chassisPivot.add(sideGlass);
    }

    // Interior Passenger Benches & Warm Ceiling Light Strip
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const bench = makeMesh(`cabin_bench_${tag}`, makeRoundedBox(0.36 * S, 0.10 * S, L.cabinLen * 0.72, 0.02 * S, 2, 2.5), matDeckWood);
        bench.position.set(sgn * (L.cabinW * 0.30), L.deckY + 0.38 * S, cabinMidZ);
        const benchBack = makeMesh(`cabin_bench_back_${tag}`, makeRoundedBox(0.08 * S, 0.34 * S, L.cabinLen * 0.72, 0.016 * S, 2, 2.5), matDeckWood);
        benchBack.position.set(sgn * (L.cabinW * 0.42), L.deckY + 0.56 * S, cabinMidZ);
        chassisPivot.add(bench, benchBack);
    }
    const cabinLightStrip = makeMesh('cabin_interior_light', makeRoundedBox(0.18 * S, 0.05 * S, L.cabinLen * 0.68, 0.012 * S, 1, 2.4), matGlow, false);
    cabinLightStrip.position.set(0, L.cabinRoofY - 0.04 * S, cabinMidZ);
    chassisPivot.add(cabinLightStrip);

    // Main Cabin Roof / Upper Deck Slab
    const cabinRoof = markNamedPart(makeMesh('cabin_roof_deck', bakeConvexEdgeHighlight(makeRoundedBox(L.cabinW + 0.16 * S, 0.14 * S, L.cabinLen + 0.20 * S, 0.026 * S, 2, 2.5)), matCabin));
    cabinRoof.position.set(0, L.cabinRoofY + 0.02 * S, cabinMidZ);
    chassisPivot.add(cabinRoof);

    // Aft Port Access Ladder to Upper Deck
    const ladderX = L.cabinW * 0.34;
    const ladderZ = L.cabinRearZ - 0.16 * S;
    for (const dx of [-0.16 * S, 0.16 * S]) {
        makeStrutBetween(`aft_ladder_rail_${dx > 0 ? 'l' : 'r'}`, [ladderX + dx, L.deckY + 0.02 * S, ladderZ], [ladderX + dx, L.upperDeckY + 0.24 * S, ladderZ + 0.14 * S], 0.018 * S, matChrome, { embed: 0.02 * S, parent: chassisPivot });
    }
    for (let r = 0; r < 5; r++) {
        const u = (r + 0.5) / 5;
        const ry = L.deckY + 0.14 * S + u * (L.upperDeckY - L.deckY - 0.12 * S);
        const rz = ladderZ + u * 0.12 * S;
        makeStrutBetween(`aft_ladder_rung_${r + 1}`, [ladderX - 0.16 * S, ry, rz], [ladderX + 0.16 * S, ry, rz], 0.014 * S, matChrome, { embed: 0.015 * S, parent: chassisPivot });
    }

    // 5. Open-Pillar 3-Sided Glazed Wheelhouse (Bridge) + Interior Helm
    const bridgeMidZ = (L.bridgeFrontZ + L.bridgeRearZ) * 0.5;
    const bridgeDadoH = 0.52 * S;
    const bridgeDado = markNamedPart(makeMesh('wheelhouse_base', bakeConvexEdgeHighlight(makeRoundedBox(L.bridgeW, bridgeDadoH, L.bridgeLen, 0.024 * S, 2, 2.5)), matCabin));
    bridgeDado.position.set(0, L.upperDeckY + bridgeDadoH * 0.5, bridgeMidZ);
    const bridgeRearWall = makeMesh('wheelhouse_rear_wall', bakeConvexEdgeHighlight(makeRoundedBox(L.bridgeW - 0.04 * S, L.bridgeRoofY - L.upperDeckY, 0.12 * S, 0.02 * S, 2, 2.5)), matCabin);
    bridgeRearWall.position.set(0, L.upperDeckY + (L.bridgeRoofY - L.upperDeckY) * 0.5, L.bridgeRearZ + 0.06 * S);
    chassisPivot.add(bridgeDado, bridgeRearWall);

    // 4 Corner Pillars + 3-Sided Panoramic Wheelhouse Glass (aoOccluder = false)
    const bridgeWinH = L.bridgeRoofY - (L.upperDeckY + bridgeDadoH);
    const bridgeWinY = L.upperDeckY + bridgeDadoH + bridgeWinH * 0.5;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const fPillar = makeMesh(`bridge_pillar_f_${tag}`, makeRoundedBox(0.09 * S, bridgeWinH + 0.06 * S, 0.09 * S, 0.014 * S, 2, 2.4), matCabin);
        fPillar.position.set(sgn * (L.bridgeW * 0.5 - 0.05 * S), bridgeWinY, L.bridgeFrontZ - 0.05 * S);
        const sideGlass = makeMesh(`bridge_glass_${tag}`, makeRoundedBox(0.028 * S, bridgeWinH - 0.06 * S, L.bridgeLen - 0.22 * S, 0.008 * S, 1, 2.4), matGlass, false);
        sideGlass.position.set(sgn * (L.bridgeW * 0.5 - 0.05 * S), bridgeWinY, bridgeMidZ);
        sideGlass.userData.aoOccluder = false;
        chassisPivot.add(fPillar, sideGlass);
    }
    const bridgeFrontGlass = makeMesh('bridge_glass_front', makeRoundedBox(L.bridgeW - 0.18 * S, bridgeWinH - 0.06 * S, 0.028 * S, 0.008 * S, 1, 2.4), matGlass, false);
    bridgeFrontGlass.position.set(0, bridgeWinY, L.bridgeFrontZ - 0.05 * S);
    bridgeFrontGlass.userData.aoOccluder = false;
    chassisPivot.add(bridgeFrontGlass);

    const bridgeRoof = markNamedPart(makeMesh('wheelhouse_roof', bakeConvexEdgeHighlight(makeRoundedBox(L.bridgeW + 0.22 * S, 0.11 * S, L.bridgeLen + 0.28 * S, 0.026 * S, 2, 2.5)), matCabin));
    bridgeRoof.position.set(0, L.bridgeRoofY + 0.03 * S, bridgeMidZ + 0.06 * S);
    const bridgeVisor = makeMesh('wheelhouse_visor', makeRoundedBox(L.bridgeW + 0.18 * S, 0.05 * S, 0.24 * S, 0.012 * S, 2, 2.5), matStripe);
    bridgeVisor.position.set(0, L.bridgeRoofY - 0.02 * S, L.bridgeFrontZ + 0.16 * S);
    bridgeVisor.rotation.x = 0.22;
    chassisPivot.add(bridgeRoof, bridgeVisor);

    // Wheelhouse Interior: Helm Console, 512px Radar MFD, Captain's Chair & Ship's Wheel
    const helmConsole = makeMesh('helm_console', makeRoundedBox(L.bridgeW * 0.64, 0.44 * S, 0.34 * S, 0.02 * S, 2, 2.5), matDarkSteel);
    helmConsole.position.set(0, L.upperDeckY + 0.36 * S, L.bridgeFrontZ - 0.26 * S);
    const captainChair = makeMesh('captain_chair', makeRoundedBox(0.38 * S, 0.48 * S, 0.36 * S, 0.03 * S, 2, 2.5), matStripe);
    captainChair.position.set(0, L.upperDeckY + 0.34 * S, L.helmZ - 0.42 * S);
    chassisPivot.add(helmConsole, captainChair);

    const radarMfdMat = makeCanvasDecal('decal_bridge_radar', (ctx, w, h) => {
        ctx.fillStyle = '#071B24';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#00E5FF';
        ctx.lineWidth = 4;
        for (const r of [0.16, 0.30, 0.42]) {
            ctx.beginPath();
            ctx.arc(w * 0.5, h * 0.5, w * r, 0, Math.PI * 2);
            ctx.stroke();
        }
        ctx.fillStyle = 'rgba(0, 229, 255, 0.26)';
        ctx.beginPath();
        ctx.moveTo(w * 0.5, h * 0.5);
        ctx.arc(w * 0.5, h * 0.5, w * 0.42, -0.9, -0.2);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = '#7CFFD4';
        ctx.font = 'bold 24px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('HARBOR RADAR', w * 0.5, h - 16, w - 24);
    }, { width: 256, height: 256, transparent: false, emissive: '#00E5FF', dayEmissive: '#00E5FF', dayEmissiveIntensity: 0.35, nightEmissive: '#00E5FF', nightEmissiveIntensity: 1.25 });
    mountSurfaceDecal('bridge_radar_screen', helmConsole, radarMfdMat, [0.30 * S, 0.22 * S], { face: '+y', surfaceOffset: 0.005 });

    const helmPivot = markNamedPart(mountPivotAtLocal('helm_wheel_pivot', chassisPivot, [0, L.helmY, L.helmZ], {
        role: 'steering_wheel', order: 'XYZ', axes: ['z'], limitsDeg: { z: [-180, 180] }
    }));
    const helmRim = makeMesh('helm_rim', new THREE.TorusGeometry(L.rHelm, 0.022 * S, 8, 16), matBrass);
    const helmHub = makeMesh('helm_hub', makeRoundedBox(0.08 * S, 0.08 * S, 0.08 * S, 0.02 * S, 2, 2.4), matBrass);
    helmPivot.add(helmRim, helmHub);
    for (let k = 0; k < 6; k++) {
        const ang = (k / 6) * Math.PI * 2;
        makeStrutBetween(`helm_spoke_${k + 1}`, [0, 0, 0], [Math.cos(ang) * (L.rHelm + 0.04 * S), Math.sin(ang) * (L.rHelm + 0.04 * S), 0], 0.012 * S, matDeckWood, { embed: 0.01 * S, parent: helmPivot });
    }

    // 6. Signal Mast, Rigging Struts, Navigation Lamps & Rotating Radar Scanner
    const mastGeo = makeLatheProfile([
        [0, 0], [0.068 * S, 0], [0.046 * S, 0.96 * S], [0.056 * S, 1.02 * S], [0, 1.04 * S]
    ], 10);
    const mastMesh = markNamedPart(makeMesh('signal_mast', mastGeo, matChrome));
    mastMesh.position.set(0, L.bridgeRoofY + 0.05 * S, L.mastZ);
    chassisPivot.add(mastMesh);
    mastGeo.dispose();

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        makeStrutBetween(`mast_rigging_${tag}`, [sgn * 0.42 * S, L.bridgeRoofY + 0.06 * S, L.mastZ - 0.34 * S], [0, L.bridgeRoofY + 0.72 * S, L.mastZ], 0.018 * S, matChrome, { embed: 0.025 * S, parent: chassisPivot });
    }
    const yardarm = makeMesh('mast_yardarm', makeRoundedBox(1.16 * S, 0.045 * S, 0.045 * S, 0.012 * S, 2, 2.4), matChrome);
    yardarm.position.set(0, L.bridgeRoofY + 0.64 * S, L.mastZ);
    const navPort = makeMesh('nav_lamp_port', makeRoundedBox(0.08 * S, 0.09 * S, 0.09 * S, 0.02 * S, 1, 2.4), matNavPort, false);
    navPort.position.set(0.56 * S, L.bridgeRoofY + 0.68 * S, L.mastZ + 0.03 * S);
    const navStbd = makeMesh('nav_lamp_stbd', makeRoundedBox(0.08 * S, 0.09 * S, 0.09 * S, 0.02 * S, 1, 2.4), matNavStbd, false);
    navStbd.position.set(-0.56 * S, L.bridgeRoofY + 0.68 * S, L.mastZ + 0.03 * S);
    const mastheadLamp = makeMesh('nav_lamp_masthead', makeRoundedBox(0.09 * S, 0.11 * S, 0.09 * S, 0.022 * S, 1, 2.4), matGlow, false);
    mastheadLamp.position.set(0, L.bridgeRoofY + 0.84 * S, L.mastZ + 0.07 * S);
    chassisPivot.add(yardarm, navPort, navStbd, mastheadLamp);

    const radarPivot = markNamedPart(mountPivotAtLocal('radar_pivot', chassisPivot, [0, L.mastTopY, L.mastZ], {
        role: 'radar_spinner', order: 'XYZ', axes: ['y'], limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 24, spinAxis: 'y' }
    }));
    const radarPedestal = makeMesh('radar_pedestal', makeRoundedBox(0.14 * S, 0.12 * S, 0.14 * S, 0.02 * S, 2, 2.4), matCabin);
    const radarBar = makeMesh('radar_scanner_bar', bakeConvexEdgeHighlight(makeRoundedBox(0.84 * S, 0.065 * S, 0.11 * S, 0.018 * S, 2, 2.5)), matCabin);
    radarBar.position.set(0, 0.08 * S, 0);
    radarPivot.add(radarPedestal, radarBar);

    // 7. Swept Elliptical Smokestack Funnel + Asymmetric Starboard Brass Whistle
    const funnelPath = [
        [0, L.upperDeckY - 0.04 * S, L.funnelZ],
        [0, L.upperDeckY + 0.52 * S, L.funnelZ - 0.08 * S],
        [0, L.upperDeckY + 1.02 * S, L.funnelZ - 0.18 * S]
    ];
    const funnelGeo = makeLoftSurface(funnelPath, [
        { t: 0.0, profile: 'circle', scaleX: 0.28 * S, scaleY: 0.42 * S },
        { t: 0.6, profile: 'circle', scaleX: 0.25 * S, scaleY: 0.38 * S },
        { t: 1.0, profile: 'circle', scaleX: 0.22 * S, scaleY: 0.34 * S }
    ], { tubularSeg: 10, radialSeg: 14, normalHint: [1, 0, 0], binormalHint: [0, 0, 1] });
    const funnelMesh = markNamedPart(makeMesh('ferry_funnel', funnelGeo, matStripe));
    chassisPivot.add(funnelMesh);
    funnelGeo.dispose();

    const funnelCap = makeMesh('funnel_exhaust_cap', makeRoundedBox(0.38 * S, 0.10 * S, 0.58 * S, 0.04 * S, 2, 2.5), matDarkSteel);
    funnelCap.position.set(0, L.upperDeckY + 1.02 * S, L.funnelZ - 0.18 * S);
    const whistlePipe = makeMesh('funnel_brass_whistle', makeLatheProfile([[0, 0], [0.026 * S, 0], [0.026 * S, 0.34 * S], [0.048 * S, 0.42 * S], [0, 0.42 * S]], 8), matBrass);
    whistlePipe.position.set(-0.27 * S, L.upperDeckY + 0.46 * S, L.funnelZ + 0.04 * S);
    chassisPivot.add(funnelCap, whistlePipe);

    // 8. Conditional Upper Sun-Deck Promenade vs. Compact Single-Deck Skylight Roof
    if (hasUpperDeck) {
        const promFrontZ = L.funnelZ - 0.48 * S;
        const promRearZ = L.cabinRearZ + 0.12 * S;
        const promMidZ = (promFrontZ + promRearZ) * 0.5;
        const promLen = Math.max(1.1 * S, promFrontZ - promRearZ);
        const promHalfW = L.cabinW * 0.48;
        const awningY = L.upperDeckY + 1.12 * S;

        const awningRoof = markNamedPart(makeMesh('upper_deck_awning', bakeConvexEdgeHighlight(makeRoundedBox(promHalfW * 2.04, 0.08 * S, promLen + 0.14 * S, 0.024 * S, 2, 2.5)), matAwning));
        awningRoof.position.set(0, awningY, promMidZ);
        chassisPivot.add(awningRoof);

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            for (const [idx, sz] of [promRearZ + 0.06 * S, promMidZ, promFrontZ - 0.06 * S].entries()) {
                makeStrutBetween(`awning_post_${tag}_${idx + 1}`, [sgn * (promHalfW - 0.04 * S), L.upperDeckY, sz], [sgn * (promHalfW - 0.04 * S), awningY, sz], 0.022 * S, matChrome, { embed: 0.02 * S, parent: chassisPivot });
            }
            makeStrutBetween(`upper_rail_${tag}`, [sgn * (promHalfW - 0.04 * S), L.upperDeckY + 0.48 * S, promRearZ], [sgn * (promHalfW - 0.04 * S), L.upperDeckY + 0.48 * S, L.bridgeFrontZ - 0.08 * S], 0.018 * S, matChrome, { embed: 0.015 * S, parent: chassisPivot });

            const upperBench = makeMesh(`upper_bench_${tag}`, makeRoundedBox(0.34 * S, 0.10 * S, promLen * 0.78, 0.02 * S, 2, 2.5), matDeckWood);
            upperBench.position.set(sgn * (promHalfW * 0.62), L.upperDeckY + 0.34 * S, promMidZ);
            chassisPivot.add(upperBench);
        }
        makeStrutBetween('upper_rail_aft', [-promHalfW + 0.04 * S, L.upperDeckY + 0.48 * S, promRearZ], [promHalfW - 0.04 * S, L.upperDeckY + 0.48 * S, promRearZ], 0.018 * S, matChrome, { embed: 0.015 * S, parent: chassisPivot });
    } else {
        const skylightZ = L.funnelZ - 0.92 * S;
        const skylightFrame = markNamedPart(makeMesh('roof_skylight_frame', makeRecessedPanel(L.cabinW * 0.56, 0.16 * S, 1.18 * S, 0.08 * S, 0.06 * S, 0.016 * S, { upAxis: '+y' }), matDarkSteel));
        skylightFrame.position.set(0, L.upperDeckY + 0.08 * S, skylightZ);
        const skylightGlass = makeMesh('roof_skylight_glass', makeRoundedBox(L.cabinW * 0.44, 0.04 * S, 1.02 * S, 0.01 * S, 1, 2.4), matGlass, false);
        skylightGlass.position.set(0, L.upperDeckY + 0.13 * S, skylightZ);
        skylightGlass.userData.aoOccluder = false;
        chassisPivot.add(skylightFrame, skylightGlass);
    }

    // Twin Rescue Life-Raft Canisters (Port & Starboard Cabin Roof)
    const raftGeo = makeLatheProfile([
        [0, -0.34 * S], [0.16 * S, -0.31 * S], [0.18 * S, -0.22 * S],
        [0.18 * S, 0.22 * S], [0.16 * S, 0.31 * S], [0, 0.34 * S]
    ], 10);
    raftGeo.rotateX(Math.PI * 0.5);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const raft = makeMesh(`liferaft_canister_${tag}`, raftGeo, matSafetyOrange);
        raft.position.set(sgn * (L.cabinW * 0.42), L.upperDeckY + 0.20 * S, L.funnelZ + 0.08 * S);
        const cradle = makeMesh(`liferaft_cradle_${tag}`, makeRoundedBox(0.24 * S, 0.10 * S, 0.46 * S, 0.016 * S, 2, 2.4), matDarkSteel);
        cradle.position.set(sgn * (L.cabinW * 0.42), L.upperDeckY + 0.05 * S, L.funnelZ + 0.08 * S);
        chassisPivot.add(raft, cradle);
    }
    raftGeo.dispose();

    // 9. Hero Asymmetry: Port Lifebuoy Ring, Starboard Bridge Searchlight & Aft Rope Coil
    const buoyMesh = makeMesh('port_lifebuoy_ring', new THREE.TorusGeometry(L.rBuoy, 0.056 * S, 8, 16), matSafetyOrange);
    buoyMesh.rotation.y = Math.PI * 0.5;
    buoyMesh.position.set(L.cabinW * 0.5 + 0.055 * S, L.deckY + 0.42 * S, cabinMidZ - 0.45 * S);
    chassisPivot.add(buoyMesh);

    const searchHousing = makeMesh('stbd_searchlight_housing', makeLatheProfile([[0, 0], [0.07 * S, 0], [0.11 * S, 0.14 * S], [0.11 * S, 0.18 * S], [0, 0.18 * S]], 10), matDarkSteel);
    searchHousing.rotation.x = Math.PI * 0.5;
    searchHousing.position.set(-(L.bridgeW * 0.5 + 0.08 * S), L.bridgeRoofY + 0.12 * S, L.bridgeFrontZ - 0.18 * S);
    const searchLens = makeMesh('stbd_searchlight_lens', makeRoundedBox(0.14 * S, 0.14 * S, 0.03 * S, 0.04 * S, 1, 2.4), matGlow, false);
    searchLens.position.set(-(L.bridgeW * 0.5 + 0.08 * S), L.bridgeRoofY + 0.12 * S, L.bridgeFrontZ + 0.01 * S);
    chassisPivot.add(searchHousing, searchLens);

    const ropeCoil = makeMesh('aft_rope_coil', new THREE.TorusGeometry(0.18 * S, 0.05 * S, 8, 14), matDeckWood);
    ropeCoil.rotation.x = Math.PI * 0.5;
    ropeCoil.position.set(-L.halfW * 0.48, L.deckY + 0.07 * S, -L.halfL + 0.58 * S);
    chassisPivot.add(ropeCoil);

    // 10. Underwater Propulsion: Twin Bronze Propellers + Steering Rudder
    const rudderPivot = markNamedPart(mountPivotAtLocal('rudder_pivot', chassisPivot, [0, L.rudderY, L.rudderZ], {
        role: 'rudder_steer', order: 'XYZ', axes: ['y'], limitsDeg: { y: [-35, 35] }
    }));
    const rudderBlade = makeMesh('rudder_blade', bakeConvexEdgeHighlight(makeRoundedBox(0.06 * S, 0.34 * S, 0.32 * S, 0.014 * S, 2, 2.5)), matKeel);
    rudderBlade.position.set(0, 0, -0.10 * S);
    rudderPivot.add(rudderBlade);

    const propHubGeo = makeLatheProfile([[0, -0.08 * S], [0.055 * S, -0.06 * S], [0.055 * S, 0.06 * S], [0, 0.10 * S]], 10);
    propHubGeo.rotateX(Math.PI * 0.5);
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        makeStrutBetween(`prop_shaft_${side}`, [sgn * L.propX, L.propY + 0.12 * S, L.propZ + 0.65 * S], [sgn * L.propX, L.propY, L.propZ], 0.032 * S, matChrome, { embed: 0.025 * S, parent: chassisPivot });
        makeStrutBetween(`prop_strut_${side}`, [sgn * (L.propX * 0.72), L.waterlineY - 0.04 * S, L.propZ + 0.22 * S], [sgn * L.propX, L.propY, L.propZ + 0.10 * S], 0.024 * S, matKeel, { embed: 0.02 * S, parent: chassisPivot });
        const propPivot = markNamedPart(mountPivotAtLocal(`propeller_${side}_pivot`, chassisPivot, [sgn * L.propX, L.propY, L.propZ], {
            role: 'propeller_spin', order: 'XYZ', axes: ['z'], limitsDeg: { z: [-360, 360] },
            idleMotion: { spinRpm: 180, spinAxis: 'z' }
        }));
        propPivot.add(makeMesh(`prop_hub_${side}`, propHubGeo, matProp));
        for (let b = 0; b < 4; b++) {
            const ang = (b / 4) * Math.PI * 2;
            const blade = makeMesh(`prop_blade_${side}_${b + 1}`, makeRoundedBox(0.08 * S, L.rProp * 0.92, 0.022 * S, 0.008 * S, 1, 2.4), matProp);
            blade.position.set(Math.cos(ang) * L.rProp * 0.48, Math.sin(ang) * L.rProp * 0.48, 0);
            blade.rotation.z = ang - Math.PI * 0.5;
            blade.rotation.y = 0.36;
            propPivot.add(blade);
        }
    }
    propHubGeo.dispose();

    // 11. 512px Maritime Livery & Hull Nameplate Decals
    const hullDecalMat = makeCanvasDecal('decal_ferry_nameplate', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = pal.stripe;
        ctx.fillRect(8, 12, w - 16, h - 24);
        ctx.strokeStyle = '#FFFFFF';
        ctx.lineWidth = 4;
        ctx.strokeRect(14, 18, w - 28, h - 36);
        drawCivilizationMotif(ctx, 104, h, 'maritime_anchor', { primaryColor: '#FFFFFF', accentColor: '#F2B705', transparentBg: true });
        ctx.fillStyle = '#FFFFFF';
        ctx.font = 'bold 42px sans-serif';
        ctx.textAlign = 'left';
        ctx.fillText('FERRY 07', 118, 66, w - 144);
        ctx.fillStyle = '#D6EBFF';
        ctx.font = 'bold 20px sans-serif';
        ctx.fillText('HARBOR LINE · PORT AUTHORITY', 118, 96, w - 144);
    }, { width: 512, height: 128 });
    mountSurfaceDecal('hull_nameplate_l', upperHullMesh, hullDecalMat, [1.55 * S, 0.36 * S], { face: '+x', surfaceOffset: 0.006, offsetUV: [0.35 * S, 0.02 * S], conformToSurface: 'auto' });
    mountSurfaceDecal('hull_nameplate_r', upperHullMesh, hullDecalMat, [1.55 * S, 0.36 * S], { face: '-x', surfaceOffset: 0.006, offsetUV: [-0.35 * S, 0.02 * S], conformToSurface: 'auto' });

    // 12. Sockets & Analytical Colliders
    addSocket('driver_seat', chassisPivot, [0, L.upperDeckY + 0.42 * S, L.helmZ - 0.38 * S], [0, 0, 0], { accepts: ['character_driver'] });
    addSocket('passenger_seat_1', chassisPivot, [L.cabinW * 0.30, L.deckY + 0.44 * S, cabinMidZ + 0.55 * S], [0, -Math.PI * 0.5, 0], { accepts: ['character_rider'] });
    addSocket('passenger_seat_2', chassisPivot, [L.cabinW * 0.30, L.deckY + 0.44 * S, cabinMidZ - 0.55 * S], [0, -Math.PI * 0.5, 0], { accepts: ['character_rider'] });
    addSocket('passenger_seat_3', chassisPivot, [-L.cabinW * 0.30, L.deckY + 0.44 * S, cabinMidZ + 0.55 * S], [0, Math.PI * 0.5, 0], { accepts: ['character_rider'] });
    addSocket('passenger_seat_4', chassisPivot, [-L.cabinW * 0.30, L.deckY + 0.44 * S, cabinMidZ - 0.55 * S], [0, Math.PI * 0.5, 0], { accepts: ['character_rider'] });
    addSocket('thruster_fx_1', chassisPivot, [L.propX, L.propY, L.propZ - 0.14 * S], [0, Math.PI, 0], { accepts: ['vfx_trail'] });
    addSocket('thruster_fx_2', chassisPivot, [-L.propX, L.propY, L.propZ - 0.14 * S], [0, Math.PI, 0], { accepts: ['vfx_trail'] });

    addAutoCollider([lowerHullMesh, upperHullMesh, cabinRoof], { name: 'col_ferry_hull', type: 'box', parentNode: chassisPivot, layer: 'vehicle' });
    addAutoCollider([bridgeDado, bridgeRoof], { name: 'col_ferry_wheelhouse', type: 'box', parentNode: chassisPivot, layer: 'vehicle' });
    addAutoCollider(rampPlate, { name: 'col_bow_ramp', type: 'box', parentNode: bowRampHost, layer: 'vehicle' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom',
        rigMetrics: {
            wheelRadius: Number(L.rProp.toFixed(4)),
            wheelbase: Number((L.bowRampZ - L.propZ).toFixed(4)),
            hullLength: Number(L.length.toFixed(4)),
            beamWidth: Number(L.width.toFixed(4))
        }
    });
}