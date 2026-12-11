// Asset: giant_rubber_duck | Pack: city_pack | OpenPoly3D V1.0 Recipe
// Blueprint: 16D_world_landmark giant inflatable waterfront rubber duck (~26m) on octagonal harbor pontoon with mooring hardware, rear air-blower manifold, glossy vinyl eyes, tilted sailor cap, and corner floodlights.
export const meta = {
    id: 'giant_rubber_duck',
    name: 'Giant Rubber Duck Waterfront Landmark',
    pack: 'city_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16D_world_landmark',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 10.5, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['world_landmark', 'night_beacon', 'waterfront_monument'],
    sceneTags: ['landmark', 'monument', 'duck', 'rubber_duck', 'waterfront', 'harbor', 'city', 'inflatable'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'classic_yellow', options: ['classic_yellow', 'flamingo_pink', 'mint_splash'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        headRatio: { type: 'number', group: 'proportion', default: 1.0, min: 0.9, max: 1.15, step: 0.05 },
        hasSailorCap: { type: 'boolean', group: 'structure', default: true },
        hasFloodlights: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.9, max: 1.1, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Classic Harbor Duck',
            values: { colorway: 'classic_yellow', accentColor: '', headRatio: 1.0, hasSailorCap: true, hasFloodlights: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Classic Minimalist Duck',
            values: { colorway: 'classic_yellow', accentColor: '', headRatio: 0.92, hasSailorCap: false, hasFloodlights: false, nightMode: false, scale: 0.92 }
        },
        grand_max: {
            label: 'Grand Festival Colossus',
            values: { colorway: 'classic_yellow', accentColor: '#FF9E2C', headRatio: 1.12, hasSailorCap: true, hasFloodlights: true, nightMode: false, scale: 1.08 }
        },
        night_or_state: {
            label: 'Night Harbor Beacon',
            values: { colorway: 'mint_splash', accentColor: '#00E5FF', headRatio: 1.05, hasSailorCap: true, hasFloodlights: true, nightMode: true, scale: 1.02 }
        },
        alt_silhouette: {
            label: 'Flamingo Pop Edition',
            values: { colorway: 'flamingo_pink', accentColor: '#FF3B6B', headRatio: 1.08, hasSailorCap: false, hasFloodlights: true, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['harbor_observation_pier', 'waterfront_ferry_terminal', 'floating_lantern_buoy', 'harbor_tour_boat'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeGroup, makeMat, makeMesh, makeRoundedBox, makeRecessedPanel,
        makeLatheProfile, makeLoftSurface, makeTaperedTube, makeStrutBetween,
        buildStylizedEye, placeOnPlinth, makeCanvasDecal, mountSurfaceDecal,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['classic_yellow', 'flamingo_pink', 'mint_splash'], 'classic_yellow');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const headRatio = clamp(options.headRatio, 0.9, 1.15, 1.0);
    const hasSailorCap = options.hasSailorCap !== undefined ? Boolean(options.hasSailorCap) : true;
    const hasFloodlights = options.hasFloodlights !== undefined ? Boolean(options.hasFloodlights) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.9, 1.1, 1.0);

    setAppliedOptions({ colorway, accentColor, headRatio, hasSailorCap, hasFloodlights, nightMode, scale: S });

    inferHeroMechVehicleRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        subArchetype: meta.subArchetype,
        rigClass: meta.rigClass,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        classic_yellow: {
            duck: '#FFD22B',
            duckSeam: '#E8B218',
            bill: '#F26B21',
            blush: '#FF8A80',
            hull: '#384658',
            deck: '#9C6B3F',
            capWhite: '#F7F4EC',
            capNavy: '#1E3A5F',
            brass: '#D4A24C',
            buoy: '#E84A3A',
            glow: '#FF9E2C'
        },
        flamingo_pink: {
            duck: '#FF7EA8',
            duckSeam: '#E6608C',
            bill: '#FFA23A',
            blush: '#FF5C8D',
            hull: '#3A3B52',
            deck: '#B0855E',
            capWhite: '#FFF6E5',
            capNavy: '#2B355C',
            brass: '#E0B25C',
            buoy: '#2F6FD6',
            glow: '#FF3B6B'
        },
        mint_splash: {
            duck: '#63D6B4',
            duckSeam: '#47B898',
            bill: '#FF8A2B',
            blush: '#FF9A9E',
            hull: '#2B3C4E',
            deck: '#8C6239',
            capWhite: '#EEF5FB',
            capNavy: '#18344E',
            brass: '#D4A24C',
            buoy: '#F26B21',
            glow: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.classic_yellow;
    const glowHex = resolveHex(accentColor, pal.glow);

    const headScale = 0.90 + 0.10 * headRatio;
    const neckTopYVal = (16.25 + 0.95 * (headRatio - 1.0)) * S;
    const rHeadVal = 4.35 * S * headScale;
    const headCenterYVal = neckTopYVal + rHeadVal * 0.72;
    const headTopYVal = headCenterYVal + rHeadVal * 0.98;

    const L = strictLayout({
        S,
        headRatio,
        hasSailorCap,
        hasFloodlights,
        skirtW: 17.8 * S,
        skirtD: 20.6 * S,
        skirtH: 0.68 * S,
        hullW: 16.4 * S,
        hullD: 19.2 * S,
        hullH: 1.82 * S,
        deckW: 15.0 * S,
        deckD: 17.8 * S,
        deckH: 0.56 * S,
        deckTopY: 2.94 * S,
        neckZ: 4.1 * S,
        neckBaseY: 11.4 * S,
        neckTopY: neckTopYVal,
        rNeckBase: 3.45 * S,
        rNeckMid: 2.60 * S,
        rNeckTop: 2.85 * S * headScale,
        rHead: rHeadVal,
        headZ: 4.35 * S,
        headCenterY: headCenterYVal,
        headTopY: headTopYVal,
        rEye: 0.86 * S * headScale,
        rBollard: 0.34 * S,
        rBuoy: 0.78 * S,
        rValve: 0.85 * S
    });

    const matDuck = makeMat('mat_duck_vinyl', 'primary_surface', {
        color: pal.duck, roughness: 0.42, metalness: 0.04, clearcoat: 0.35, clearcoatRoughness: 0.32,
        microTexture: true, microKind: 'rubber', normalScale: 0.18, weathering: 'subtle'
    });
    const matDuckSeam = makeMat('mat_duck_seam', 'secondary_trim', {
        color: pal.duckSeam, roughness: 0.48, metalness: 0.04,
        microTexture: true, microKind: 'rubber', normalScale: 0.22
    });
    const matBill = makeMat('mat_duck_bill', 'organic_skin', {
        color: pal.bill, roughness: 0.36, metalness: 0.05, clearcoat: 0.42, clearcoatRoughness: 0.28
    });
    const matBlush = makeMat('mat_duck_blush', 'organic_skin', {
        color: pal.blush, roughness: 0.48, metalness: 0.02
    });
    const matHull = makeMat('mat_pontoon_hull', 'stone_mineral', {
        color: pal.hull, roughness: 0.78, metalness: 0.14,
        microTexture: true, microKind: 'panel_lines', normalScale: 0.35, weathering: 'subtle'
    });
    const matRubber = makeMat('mat_pontoon_rubber', 'secondary_trim', {
        color: '#2A3038', roughness: 0.84, metalness: 0.04,
        microTexture: true, microKind: 'rubber', normalScale: 0.45
    });
    const matDeck = makeMat('mat_pontoon_deck', 'wood_natural', {
        color: pal.deck, roughness: 0.74, metalness: 0.02,
        microTexture: true, microKind: 'wood', normalScale: 0.38
    });
    const matSteel = makeMat('mat_harbor_steel', 'metal_hardware', {
        color: '#B8C4D0', roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
    });
    const matBrass = makeMat('mat_harbor_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
    });
    const matCapWhite = makeMat('mat_cap_white', 'cloth_accent', {
        color: pal.capWhite, roughness: 0.72, metalness: 0.02,
        microTexture: true, microKind: 'cloth_fold', normalScale: 0.28
    });
    const matCapNavy = makeMat('mat_cap_navy', 'cloth_accent', {
        color: pal.capNavy, roughness: 0.76, metalness: 0.04,
        microTexture: true, microKind: 'cloth', normalScale: 0.26
    });
    const matBuoy = makeMat('mat_lifebuoy_red', 'cloth_accent', {
        color: pal.buoy, roughness: 0.46, metalness: 0.04
    });
    const matGlow = makeMat('mat_landmark_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.75 : 0.32,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.32,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.75, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.classic_yellow;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_duck_vinyl) matByName.mat_duck_vinyl.color.set(p.duck);
        if (matByName.mat_duck_seam) matByName.mat_duck_seam.color.set(p.duckSeam);
        if (matByName.mat_duck_bill) matByName.mat_duck_bill.color.set(p.bill);
        if (matByName.mat_duck_blush) matByName.mat_duck_blush.color.set(p.blush);
        if (matByName.mat_pontoon_hull) matByName.mat_pontoon_hull.color.set(p.hull);
        if (matByName.mat_pontoon_deck) matByName.mat_pontoon_deck.color.set(p.deck);
        if (matByName.mat_cap_white) matByName.mat_cap_white.color.set(p.capWhite);
        if (matByName.mat_cap_navy) matByName.mat_cap_navy.color.set(p.capNavy);
        if (matByName.mat_lifebuoy_red) matByName.mat_lifebuoy_red.color.set(p.buoy);
        if (matByName.mat_landmark_glow) {
            matByName.mat_landmark_glow.color.set(g);
            setDayEmissive(matByName.mat_landmark_glow, g, 0.32);
            setNightEmissive(matByName.mat_landmark_glow, g, 1.75);
        }
    });

    const pontoonGroup = makeGroup('pontoon_assembly');
    const duckBodyGroup = makeGroup('duck_body_assembly');
    const duckHeadGroup = makeGroup('duck_head_assembly');
    animGroup.add(pontoonGroup, duckBodyGroup, duckHeadGroup);

    // 1. Waterfront Floating Pontoon Plinth (stepped tiers >= 0.60m for zero distant Z-fighting)
    const skirtGeo = makeRoundedBox(L.skirtW, L.skirtH, L.skirtD, 0.24 * S, 2, 2.4);
    const pontoonSkirt = markNamedPart(makeMesh('pontoon_water_skirt', skirtGeo, matRubber));
    pontoonSkirt.position.set(0, L.skirtH * 0.5, 0);
    pontoonGroup.add(pontoonSkirt);
    skirtGeo.dispose();

    const hullGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.hullW, L.hullH, L.hullD, 0.22 * S, 2, 2.45));
    const pontoonHull = markNamedPart(makeMesh('pontoon_barge_hull', hullGeo, matHull));
    pontoonHull.position.set(0, L.skirtH + L.hullH * 0.5 - 0.04 * S, 0);
    pontoonGroup.add(pontoonHull);
    hullGeo.dispose();

    const deckGeo = makeRoundedBox(L.deckW, L.deckH, L.deckD, 0.16 * S, 2, 2.4);
    const pontoonDeck = markNamedPart(makeMesh('pontoon_timber_deck', deckGeo, matDeck));
    pontoonDeck.position.set(0, L.deckTopY - L.deckH * 0.5, 0);
    pontoonGroup.add(pontoonDeck);
    deckGeo.dispose();

    // Front recessed harbor maintenance entry vestibule (+Z)
    const entryGeo = makeRecessedPanel(3.2 * S, 1.42 * S, 0.72 * S, 0.26 * S, 0.42 * S, 0.06 * S);
    const entryPortal = markNamedPart(makeMesh('pontoon_entry_vestibule', entryGeo, matRubber));
    entryPortal.position.set(-1.6 * S, L.skirtH + L.hullH * 0.48, L.hullD * 0.5 + 0.14 * S);
    pontoonGroup.add(entryPortal);
    entryGeo.dispose();

    const entryDoorGeo = makeRoundedBox(2.4 * S, 0.92 * S, 0.16 * S, 0.05 * S, 1, 2.3);
    const entryDoor = makeMesh('pontoon_entry_hatch', entryDoorGeo, matSteel);
    entryDoor.position.set(-1.6 * S, L.skirtH + L.hullH * 0.48, L.hullD * 0.5 + 0.12 * S);
    pontoonGroup.add(entryDoor);
    entryDoorGeo.dispose();

    // 512px Harbor Monument Plaque Decal
    const matPlaque = makeCanvasDecal('mat_harbor_plaque', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1C2836';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.brass;
        ctx2d.lineWidth = 14;
        ctx2d.strokeRect(16, 16, w - 32, h - 32);
        ctx2d.fillStyle = pal.duck;
        ctx2d.font = 'bold 54px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('HARBOR DUCK', w * 0.5, h * 0.40, w - 76);
        ctx2d.fillStyle = '#EEF5FB';
        ctx2d.font = 'bold 28px sans-serif';
        ctx2d.fillText('WATERFRONT MONUMENT', w * 0.5, h * 0.72, w - 84);
    }, {
        width: 512, height: 192,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.95
    });
    mountSurfaceDecal('pontoon_monument_plaque', pontoonHull, matPlaque, [3.8 * S, 1.12 * S], {
        face: '+z', offsetUV: [3.2 * S, 0.05 * S], surfaceOffset: 0.024 * S, parent: pontoonGroup
    });

    // Side Rubber Bumper Fenders (6 total)
    const fenderGeo = makeRoundedBox(0.55 * S, 0.76 * S, 2.6 * S, 0.18 * S, 2, 2.4);
    for (const sx of [-1, 1]) {
        const sideTag = sx > 0 ? 'l' : 'r';
        for (const [fi, fz] of [-5.8, 0.0, 5.8].entries()) {
            const fender = makeMesh(`pontoon_fender_${sideTag}_${fi + 1}`, fenderGeo, matRubber);
            fender.position.set(sx * (L.hullW * 0.5 + 0.14 * S), L.skirtH + L.hullH * 0.45, fz * S);
            pontoonGroup.add(fender);
        }
    }
    fenderGeo.dispose();

    // 4 Corner Mooring Bollards + Brass Caps
    const bollardGeo = makeLatheProfile([
        [0, 0],
        [L.rBollard * 1.45, 0],
        [L.rBollard * 1.45, 0.16 * S],
        [L.rBollard * 0.85, 0.24 * S],
        [L.rBollard * 0.80, 0.88 * S],
        [L.rBollard * 1.25, 0.96 * S],
        [L.rBollard * 1.25, 1.14 * S],
        [0, 1.16 * S]
    ], 14);
    const bolCapGeo = new THREE.SphereGeometry(L.rBollard * 0.72, 10, 8);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const bx = sx * (L.deckW * 0.44);
            const bz = sz * (L.deckD * 0.44);
            const bol = makeMesh(`pontoon_bollard_${tag}`, bollardGeo, matRubber);
            bol.position.set(bx, L.deckTopY - 0.04 * S, bz);
            pontoonGroup.add(bol);
            const cap = makeMesh(`pontoon_bollard_cap_${tag}`, bolCapGeo, matBrass);
            cap.position.set(bx, L.deckTopY + 1.08 * S, bz);
            cap.scale.set(1, 0.45, 1);
            pontoonGroup.add(cap);
        }
    }
    bollardGeo.dispose();
    bolCapGeo.dispose();

    // Perimeter Safety Railing Posts & Side/Rear Rails
    const postGeo = makeRoundedBox(0.20 * S, 1.28 * S, 0.20 * S, 0.04 * S, 1, 2.3);
    const railZCoords = [-6.8, -2.2, 2.4, 6.8];
    for (const sx of [-1, 1]) {
        const sideTag = sx > 0 ? 'l' : 'r';
        const rx = sx * (L.deckW * 0.47);
        for (const [pi, rz] of railZCoords.entries()) {
            const post = makeMesh(`pontoon_rail_post_${sideTag}_${pi + 1}`, postGeo, matSteel);
            post.position.set(rx, L.deckTopY + 0.58 * S, rz * S);
            pontoonGroup.add(post);
        }
        makeStrutBetween(
            `pontoon_rail_top_${sideTag}`,
            [rx, L.deckTopY + 1.12 * S, -6.8 * S],
            [rx, L.deckTopY + 1.12 * S, 6.8 * S],
            0.07 * S, matSteel, { embed: 0.04 * S, parent: pontoonGroup }
        );
        makeStrutBetween(
            `pontoon_rail_mid_${sideTag}`,
            [rx, L.deckTopY + 0.66 * S, -6.8 * S],
            [rx, L.deckTopY + 0.66 * S, 6.8 * S],
            0.055 * S, matSteel, { embed: 0.04 * S, parent: pontoonGroup }
        );
    }
    makeStrutBetween(
        'pontoon_rail_rear',
        [-L.deckW * 0.47, L.deckTopY + 1.12 * S, -6.8 * S],
        [L.deckW * 0.47, L.deckTopY + 1.12 * S, -6.8 * S],
        0.07 * S, matSteel, { embed: 0.04 * S, parent: pontoonGroup }
    );
    postGeo.dispose();

    // Lifebuoy Rings mounted on Side Railings (L & R)
    const buoyGeo = new THREE.TorusGeometry(L.rBuoy, 0.22 * S, 10, 18);
    const buoyStripeGeo = makeRoundedBox(0.50 * S, 0.36 * S, 0.50 * S, 0.06 * S, 1, 2.3);
    for (const sx of [-1, 1]) {
        const sideTag = sx > 0 ? 'l' : 'r';
        const bx = sx * (L.deckW * 0.47 + 0.16 * S);
        const by = L.deckTopY + 0.92 * S;
        const bz = 2.4 * S;
        const buoy = makeMesh(`pontoon_lifebuoy_${sideTag}`, buoyGeo, matBuoy);
        buoy.position.set(bx, by, bz);
        buoy.rotation.y = Math.PI * 0.5;
        pontoonGroup.add(buoy);
        const stripe = makeMesh(`pontoon_lifebuoy_band_${sideTag}`, buoyStripeGeo, matCapWhite);
        stripe.position.set(bx, by + L.rBuoy, bz);
        pontoonGroup.add(stripe);
    }
    buoyGeo.dispose();
    buoyStripeGeo.dispose();

    // Asymmetric Harbor Flagpole (Front-Left Deck Corner)
    const flagBaseX = L.deckW * 0.40;
    const flagBaseZ = L.deckD * 0.41;
    const flagMastGeo = makeLatheProfile([
        [0, 0], [0.36 * S, 0], [0.32 * S, 0.40 * S],
        [0.14 * S, 0.48 * S], [0.10 * S, 5.4 * S], [0, 5.45 * S]
    ], 12);
    const flagMast = markNamedPart(makeMesh('harbor_flagpole_mast', flagMastGeo, matSteel));
    flagMast.position.set(flagBaseX, L.deckTopY - 0.04 * S, flagBaseZ);
    pontoonGroup.add(flagMast);
    flagMastGeo.dispose();

    const flagFinial = makeMesh('harbor_flag_finial', new THREE.SphereGeometry(0.20 * S, 10, 8), matBrass);
    flagFinial.position.set(flagBaseX, L.deckTopY + 5.48 * S, flagBaseZ);
    pontoonGroup.add(flagFinial);

    const pennantGeo = makeLoftSurface(
        [
            [flagBaseX + 0.04 * S, L.deckTopY + 4.75 * S, flagBaseZ],
            [flagBaseX + 1.15 * S, L.deckTopY + 4.68 * S, flagBaseZ - 0.35 * S],
            [flagBaseX + 2.35 * S, L.deckTopY + 4.55 * S, flagBaseZ - 0.15 * S]
        ],
        [
            { t: 0, profile: 'rect', scaleX: 0.05 * S, scaleY: 0.62 * S },
            { t: 0.55, profile: 'rect', scaleX: 0.04 * S, scaleY: 0.44 * S },
            { t: 1, profile: 'rect', scaleX: 0.03 * S, scaleY: 0.08 * S }
        ],
        { tubularSeg: 10, radialSeg: 8, normalHint: [0, 0, 1], binormalHint: [0, 1, 0] }
    );
    const flagPennant = makeMesh('harbor_flag_pennant', pennantGeo, matBuoy);
    pontoonGroup.add(flagPennant);
    pennantGeo.dispose();

    // Rear Air-Blower Compressor Unit + Flex Duct (back_34 storytelling & inflatable logic)
    const blowerGeo = makeRoundedBox(2.8 * S, 1.75 * S, 2.0 * S, 0.16 * S, 2, 2.4);
    const blowerUnit = markNamedPart(makeMesh('blower_unit_housing', blowerGeo, matSteel));
    blowerUnit.position.set(-2.4 * S, L.deckTopY + 0.82 * S, -L.deckD * 0.37);
    pontoonGroup.add(blowerUnit);
    blowerGeo.dispose();

    const blowerGrillGeo = makeRecessedPanel(1.7 * S, 1.05 * S, 0.28 * S, 0.16 * S, 0.14 * S, 0.04 * S);
    const blowerGrill = makeMesh('blower_intake_grill', blowerGrillGeo, matRubber);
    blowerGrill.position.set(-2.4 * S, L.deckTopY + 0.85 * S, -L.deckD * 0.37 - 0.96 * S);
    blowerGrill.rotation.y = Math.PI;
    pontoonGroup.add(blowerGrill);
    blowerGrillGeo.dispose();

    const ductGeo = makeTaperedTube(
        [
            [-1.3 * S, L.deckTopY + 1.05 * S, -L.deckD * 0.35],
            [-0.4 * S, L.deckTopY + 1.55 * S, -6.1 * S],
            [0.0, L.deckTopY + 2.35 * S, -5.2 * S]
        ],
        [0.44 * S, 0.48 * S, 0.56 * S],
        12, 12
    );
    const blowerDuct = makeMesh('blower_flex_duct', ductGeo, matRubber);
    pontoonGroup.add(blowerDuct);
    ductGeo.dispose();

    const valveGeo = makeLatheProfile([
        [0, 0], [L.rValve * 1.15, 0], [L.rValve * 1.15, 0.26 * S],
        [L.rValve * 0.82, 0.32 * S], [L.rValve * 0.82, 0.54 * S], [0, 0.56 * S]
    ], 14);
    const valveFlange = markNamedPart(makeMesh('duck_inflation_valve_flange', valveGeo, matBrass));
    valveFlange.position.set(0, L.deckTopY + 2.45 * S, -5.45 * S);
    valveFlange.rotation.x = -Math.PI * 0.42;
    duckBodyGroup.add(valveFlange);
    valveGeo.dispose();

    // 2. Giant Inflatable Duck Body (Primary Vinyl Silhouette)
    const baseRingGeo = makeLatheProfile([
        [0, 0],
        [5.85 * S, 0],
        [6.10 * S, 0.45 * S],
        [5.75 * S, 0.95 * S],
        [0, 0.98 * S]
    ], 24, [1.0, 1.0, 1.24]);
    const duckBaseRing = markNamedPart(makeMesh('duck_inflatable_base_ring', baseRingGeo, matDuckSeam));
    duckBaseRing.position.set(0, L.deckTopY - 0.14 * S, -0.35 * S);
    duckBodyGroup.add(duckBaseRing);
    baseRingGeo.dispose();

    const bodyPath = [
        [0, 11.8 * S, -8.35 * S],
        [0, 9.8 * S, -7.25 * S],
        [0, 7.8 * S, -5.10 * S],
        [0, 7.25 * S, -1.10 * S],
        [0, 7.85 * S, 3.45 * S],
        [0, 8.25 * S, 6.45 * S],
        [0, 8.10 * S, 7.90 * S]
    ];
    const bodyStations = [
        { t: 0.00, profile: 'circle', scaleX: 0.45 * S, scaleY: 0.36 * S },
        { t: 0.12, profile: 'circle', scaleX: 2.35 * S, scaleY: 1.85 * S },
        { t: 0.28, profile: 'circle', scaleX: 5.35 * S, scaleY: 4.55 * S },
        { t: 0.50, profile: 'circle', scaleX: 6.55 * S, scaleY: 4.90 * S },
        { t: 0.74, profile: 'circle', scaleX: 5.85 * S, scaleY: 5.05 * S },
        { t: 0.91, profile: 'circle', scaleX: 3.85 * S, scaleY: 3.75 * S },
        { t: 1.00, profile: 'circle', scaleX: 0.55 * S, scaleY: 0.52 * S }
    ];
    const bodyGeo = makeLoftSurface(bodyPath, bodyStations, {
        tubularSeg: 24, radialSeg: 20, normalHint: [1, 0, 0], binormalHint: [0, 1, 0], smoothCapNormals: true
    });
    const duckBody = markNamedPart(makeMesh('duck_body_hull', bodyGeo, matDuck));
    duckBodyGroup.add(duckBody);
    bodyGeo.dispose();

    // Sculpted Upturned Tail Accent Crest (-Z)
    const tailCrestGeo = makeLoftSurface(
        [
            [0, 9.9 * S, -6.9 * S],
            [0, 11.4 * S, -7.9 * S],
            [0, 12.6 * S, -8.55 * S]
        ],
        [
            { t: 0, profile: 'circle', scaleX: 2.1 * S, scaleY: 1.45 * S },
            { t: 0.55, profile: 'circle', scaleX: 1.45 * S, scaleY: 0.92 * S },
            { t: 1, profile: 'circle', scaleX: 0.35 * S, scaleY: 0.24 * S }
        ],
        { tubularSeg: 10, radialSeg: 12, normalHint: [1, 0, 0], binormalHint: [0, 1, 0], smoothCapNormals: true }
    );
    const tailCrest = markNamedPart(makeMesh('duck_tail_crest', tailCrestGeo, matDuck));
    duckBodyGroup.add(tailCrest);
    tailCrestGeo.dispose();

    // Subtle Inflatable PVC Weld-Seam Bands (3 longitudinal/transverse ribs)
    for (const [si, sz, rx, ry, cy] of [
        [1, -3.4, 5.95, 4.72, 7.42],
        [2, 0.2, 6.45, 4.92, 7.35],
        [3, 3.6, 5.75, 4.98, 7.82]
    ]) {
        const seamPts = [];
        for (let a = 0; a <= 18; a++) {
            const th = -Math.PI * 0.22 + (a / 18) * Math.PI * 1.44;
            seamPts.push([
                Math.cos(th) * rx * S,
                (cy + Math.sin(th) * ry) * S,
                sz * S
            ]);
        }
        const seamGeo = makeTaperedTube(seamPts, 0.11 * S, 18, 6);
        const seamMesh = makeMesh(`duck_vinyl_seam_${si}`, seamGeo, matDuckSeam, false);
        duckBodyGroup.add(seamMesh);
        seamGeo.dispose();
    }

    // Sculpted Tucked Duck Wings (Left & Right) + Secondary Feather Contour Ridges
    for (const sx of [-1, 1]) {
        const sideTag = sx > 0 ? 'l' : 'r';
        const wingPath = [
            [sx * 5.65 * S, 8.8 * S, 2.35 * S],
            [sx * 6.55 * S, 8.6 * S, -0.35 * S],
            [sx * 6.20 * S, 8.9 * S, -3.20 * S],
            [sx * 4.85 * S, 9.6 * S, -5.35 * S]
        ];
        const wingStations = [
            { t: 0.00, profile: 'circle', scaleX: 0.55 * S, scaleY: 1.05 * S },
            { t: 0.35, profile: 'circle', scaleX: 1.05 * S, scaleY: 2.35 * S },
            { t: 0.72, profile: 'circle', scaleX: 0.88 * S, scaleY: 2.15 * S },
            { t: 1.00, profile: 'circle', scaleX: 0.35 * S, scaleY: 0.85 * S }
        ];
        const wingGeo = makeLoftSurface(wingPath, wingStations, {
            tubularSeg: 14, radialSeg: 12, normalHint: [1, 0, 0], binormalHint: [0, 1, 0], smoothCapNormals: true
        });
        const wingMesh = markNamedPart(makeMesh(`duck_wing_${sideTag}`, wingGeo, matDuck));
        duckBodyGroup.add(wingMesh);
        wingGeo.dispose();

        const ridgeGeo = makeTaperedTube(
            [
                [sx * 6.45 * S, 8.35 * S, 1.10 * S],
                [sx * 7.35 * S, 8.15 * S, -1.10 * S],
                [sx * 6.80 * S, 8.65 * S, -3.65 * S],
                [sx * 5.45 * S, 9.35 * S, -4.95 * S]
            ],
            [0.24 * S, 0.34 * S, 0.30 * S, 0.16 * S],
            12, 8
        );
        const ridgeMesh = makeMesh(`duck_wing_contour_${sideTag}`, ridgeGeo, matDuckSeam);
        duckBodyGroup.add(ridgeMesh);
        ridgeGeo.dispose();
    }

    // 3. Duck Neck & Iconic Vinyl Chibi Head
    const neckH = L.neckTopY - L.neckBaseY;
    const neckGeo = makeLatheProfile([
        [0, 0],
        [L.rNeckBase, 0],
        [L.rNeckBase * 0.94, neckH * 0.25],
        [L.rNeckMid, neckH * 0.58],
        [L.rNeckTop, neckH * 0.94],
        [0, neckH]
    ], 20);
    const duckNeck = markNamedPart(makeMesh('duck_neck_collar', neckGeo, matDuck));
    duckNeck.position.set(0, L.neckBaseY, L.neckZ);
    duckHeadGroup.add(duckNeck);
    neckGeo.dispose();

    const headProfile = [
        [0, -L.rHead * 0.96],
        [L.rHead * 0.56, -L.rHead * 0.86],
        [L.rHead * 0.92, -L.rHead * 0.54],
        [L.rHead * 1.05, -L.rHead * 0.16],
        [L.rHead * 1.02, L.rHead * 0.22],
        [L.rHead * 0.88, L.rHead * 0.62],
        [L.rHead * 0.54, L.rHead * 0.88],
        [0, L.rHead * 0.98]
    ];
    const headGeo = makeLatheProfile(headProfile, 24, [1.0, 1.0, 1.03]);
    const duckHead = markNamedPart(makeMesh('duck_head_cranium', headGeo, matDuck));
    duckHead.position.set(0, L.headCenterY, L.headZ);
    duckHeadGroup.add(duckHead);
    headGeo.dispose();

    // Classic Rubber-Duck Crown Hair Curls (2 sculpted vinyl tufts on top)
    const tuft1Geo = makeTaperedTube(
        [
            [0, L.headTopY - 0.35 * S, L.headZ - 0.10 * S],
            [0.12 * S, L.headTopY + 0.85 * S, L.headZ - 0.35 * S],
            [0.24 * S, L.headTopY + 1.38 * S, L.headZ - 1.15 * S]
        ],
        [0.62 * S, 0.44 * S, 0.16 * S],
        10, 10
    );
    const tuft1 = markNamedPart(makeMesh('duck_crown_tuft_main', tuft1Geo, matDuck));
    duckHeadGroup.add(tuft1);
    tuft1Geo.dispose();

    const tuft2Geo = makeTaperedTube(
        [
            [-0.25 * S, L.headTopY - 0.32 * S, L.headZ - 0.55 * S],
            [-0.45 * S, L.headTopY + 0.55 * S, L.headZ - 0.95 * S],
            [-0.55 * S, L.headTopY + 0.88 * S, L.headZ - 1.55 * S]
        ],
        [0.44 * S, 0.30 * S, 0.12 * S],
        8, 8
    );
    const tuft2 = makeMesh('duck_crown_tuft_side', tuft2Geo, matDuck);
    duckHeadGroup.add(tuft2);
    tuft2Geo.dispose();

    // Sculpted Duck Bill (Upper + Lower Smiling Beak)
    const billBaseY = L.headCenterY - L.rHead * 0.14;
    const billStartZ = L.headZ + L.rHead * 0.68;
    const upperBillGeo = makeLoftSurface(
        [
            [0, billBaseY + 0.25 * S, billStartZ],
            [0, billBaseY + 0.18 * S, billStartZ + 1.45 * S],
            [0, billBaseY + 0.32 * S, billStartZ + 2.85 * S],
            [0, billBaseY + 0.48 * S, billStartZ + 3.65 * S]
        ],
        [
            { t: 0.00, profile: 'circle', scaleX: 2.05 * S, scaleY: 0.92 * S },
            { t: 0.40, profile: 'circle', scaleX: 2.38 * S, scaleY: 0.72 * S },
            { t: 0.80, profile: 'circle', scaleX: 1.95 * S, scaleY: 0.52 * S },
            { t: 1.00, profile: 'circle', scaleX: 0.65 * S, scaleY: 0.24 * S }
        ],
        { tubularSeg: 14, radialSeg: 14, normalHint: [1, 0, 0], binormalHint: [0, 1, 0], smoothCapNormals: true }
    );
    const upperBill = markNamedPart(makeMesh('duck_bill_upper', upperBillGeo, matBill));
    duckHeadGroup.add(upperBill);
    upperBillGeo.dispose();

    const lowerBillGeo = makeLoftSurface(
        [
            [0, billBaseY - 0.55 * S, billStartZ + 0.05 * S],
            [0, billBaseY - 0.62 * S, billStartZ + 1.35 * S],
            [0, billBaseY - 0.40 * S, billStartZ + 2.55 * S],
            [0, billBaseY - 0.18 * S, billStartZ + 3.15 * S]
        ],
        [
            { t: 0.00, profile: 'circle', scaleX: 1.65 * S, scaleY: 0.62 * S },
            { t: 0.45, profile: 'circle', scaleX: 1.92 * S, scaleY: 0.52 * S },
            { t: 0.85, profile: 'circle', scaleX: 1.45 * S, scaleY: 0.38 * S },
            { t: 1.00, profile: 'circle', scaleX: 0.48 * S, scaleY: 0.20 * S }
        ],
        { tubularSeg: 12, radialSeg: 12, normalHint: [1, 0, 0], binormalHint: [0, 1, 0], smoothCapNormals: true }
    );
    const lowerBill = markNamedPart(makeMesh('duck_bill_lower', lowerBillGeo, matBill));
    duckHeadGroup.add(lowerBill);
    lowerBillGeo.dispose();

    // Glossy Stylized Vinyl Eyes + Rosy Cheek Blushes (L & R)
    const blushGeo = new THREE.SphereGeometry(0.88 * S * headScale, 12, 10);
    for (const sx of [-1, 1]) {
        const sideTag = sx > 0 ? 'l' : 'r';
        const eyeRes = buildStylizedEye(`duck_eye_${sideTag}`, {
            radius: L.rEye,
            irisColor: '#141923',
            scleraColor: '#FFFFFF',
            pupilShape: 'round',
            highlightStyle: 'anime_dual',
            depthScale: 0.62,
            showLash: false,
            showEyelid: true,
            eyelidColor: pal.duck,
            skinMat: matDuck
        });
        eyeRes.group.position.set(
            sx * L.rHead * 0.54,
            L.headCenterY + L.rHead * 0.22,
            L.headZ + L.rHead * 0.74
        );
        eyeRes.group.rotation.set(-0.08, sx * 0.46, 0);
        duckHeadGroup.add(eyeRes.group);

        const blush = makeMesh(`duck_cheek_blush_${sideTag}`, blushGeo, matBlush, false);
        blush.position.set(
            sx * L.rHead * 0.72,
            L.headCenterY - L.rHead * 0.08,
            L.headZ + L.rHead * 0.62
        );
        blush.rotation.set(0.05, sx * 0.68, 0);
        blush.scale.set(1.15, 0.58, 0.24);
        duckHeadGroup.add(blush);
    }
    blushGeo.dispose();

    // 4. Optional Asymmetric Jaunty Sailor Cap (Structure Knob)
    let roofMountY = L.headTopY + 1.55 * S;
    if (hasSailorCap) {
        const capGroup = makeGroup('duck_sailor_cap_group');
        capGroup.position.set(0.32 * S, L.headTopY - 0.42 * S, L.headZ - 0.08 * S);
        capGroup.rotation.set(-0.08, 0.12, -0.15);
        duckHeadGroup.add(capGroup);

        const bandGeo = makeLatheProfile([
            [0, 0],
            [2.45 * S * headScale, 0],
            [2.52 * S * headScale, 0.78 * S],
            [2.32 * S * headScale, 0.92 * S],
            [0, 0.94 * S]
        ], 20);
        const capBand = markNamedPart(makeMesh('sailor_cap_band', bandGeo, matCapNavy));
        capGroup.add(capBand);
        bandGeo.dispose();

        const crownGeo = makeLatheProfile([
            [0, 0.75 * S],
            [2.38 * S * headScale, 0.78 * S],
            [3.28 * S * headScale, 1.48 * S],
            [3.12 * S * headScale, 2.08 * S],
            [1.65 * S * headScale, 2.32 * S],
            [0, 2.38 * S]
        ], 22);
        const capCrown = markNamedPart(makeMesh('sailor_cap_crown', crownGeo, matCapWhite));
        capGroup.add(capCrown);
        crownGeo.dispose();

        const capBadgeGeo = makeRoundedBox(0.95 * S, 0.62 * S, 0.22 * S, 0.08 * S, 1, 2.4);
        const capBadge = makeMesh('sailor_cap_anchor_emblem', capBadgeGeo, matBrass);
        capBadge.position.set(0, 0.45 * S, 2.48 * S * headScale);
        capGroup.add(capBadge);
        capBadgeGeo.dispose();

        const capPom = makeMesh('sailor_cap_pom', new THREE.SphereGeometry(0.42 * S, 10, 8), matBuoy);
        capPom.position.set(0, 2.52 * S, 0);
        capGroup.add(capPom);

        for (const sx of [-1, 1]) {
            const sideTag = sx > 0 ? 'l' : 'r';
            const ribGeo = makeTaperedTube(
                [
                    [sx * 0.45 * S, 0.35 * S, -2.35 * S * headScale],
                    [sx * 0.95 * S, -0.45 * S, -2.95 * S * headScale],
                    [sx * 1.25 * S, -1.65 * S, -3.25 * S * headScale]
                ],
                [0.24 * S, 0.28 * S, 0.22 * S],
                8, 6, { profile: 'ribbon', aspect: 0.25 }
            );
            const rib = makeMesh(`sailor_cap_ribbon_${sideTag}`, ribGeo, matCapNavy);
            capGroup.add(rib);
            ribGeo.dispose();
        }
        roofMountY = L.headTopY + 2.35 * S;
    }

    // Top Aviation / Waterfront Warning Beacon (always present, subtle <= 10% emissive)
    const beaconBaseGeo = makeLatheProfile([
        [0, 0], [0.28 * S, 0], [0.22 * S, 0.45 * S], [0, 0.48 * S]
    ], 10);
    const beaconBase = makeMesh('landmark_top_beacon_base', beaconBaseGeo, matSteel);
    beaconBase.position.set(0, roofMountY - 0.18 * S, L.headZ - 0.08 * S);
    duckHeadGroup.add(beaconBase);
    beaconBaseGeo.dispose();

    const beaconLamp = makeMesh('landmark_aviation_beacon', new THREE.SphereGeometry(0.26 * S, 10, 8), matGlow, false);
    beaconLamp.position.set(0, roofMountY + 0.36 * S, L.headZ - 0.08 * S);
    duckHeadGroup.add(beaconLamp);

    // 5. Optional Corner Harbor Floodlights (Structure Knob + Night Atmosphere)
    if (hasFloodlights) {
        const floodPostGeo = makeRoundedBox(0.56 * S, 1.05 * S, 0.56 * S, 0.08 * S, 1, 2.4);
        const floodHeadGeo = makeRoundedBox(0.76 * S, 0.48 * S, 0.52 * S, 0.08 * S, 1, 2.3);
        const floodLensGeo = new THREE.SphereGeometry(0.24 * S, 10, 8);
        for (const [fx, fz, tag] of [
            [-0.78, 0.78, 'rf'],
            [0.78, 0.78, 'lf'],
            [-0.78, -0.78, 'rb'],
            [0.78, -0.78, 'lb']
        ]) {
            const post = makeMesh(`harbor_floodlight_post_${tag}`, floodPostGeo, matHull);
            placeOnPlinth(post, pontoonDeck, { xRatio: fx, zRatio: fz, margin: 0.45 * S, embed: 0.05 * S });
            pontoonGroup.add(post);

            const yawToCenter = Math.atan2(-post.position.x, -post.position.z);
            const head = makeMesh(`harbor_floodlight_head_${tag}`, floodHeadGeo, matSteel);
            head.position.set(post.position.x, post.position.y + 0.62 * S, post.position.z);
            head.rotation.set(-0.55, yawToCenter, 0);
            pontoonGroup.add(head);

            const lens = makeMesh(`harbor_floodlight_lens_${tag}`, floodLensGeo, matGlow, false);
            lens.position.set(
                post.position.x + Math.sin(yawToCenter) * 0.22 * S,
                post.position.y + 0.74 * S,
                post.position.z + Math.cos(yawToCenter) * 0.22 * S
            );
            pontoonGroup.add(lens);
        }
        floodPostGeo.dispose();
        floodHeadGeo.dispose();
        floodLensGeo.dispose();
    }

    // 6. Standard Hardware Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [-1.6 * S, L.skirtH, L.hullD * 0.5 + 0.65 * S], [0, 0, 0], {
        accepts: ['prop_small', 'vfx_status']
    });
    addSocket('roof_mount', animGroup, [0, roofMountY + 0.68 * S, L.headZ - 0.08 * S], [0, 0, 0], {
        accepts: ['hat', 'vfx_status']
    });
    addSocket('blower_intake_port', animGroup, [-2.4 * S, L.deckTopY + 0.85 * S, -L.deckD * 0.37 - 1.15 * S], [0, Math.PI, 0], {
        accepts: ['pipe_port']
    });

    addAutoCollider(pontoonGroup, { name: 'col_pontoon_base', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(duckBodyGroup, { name: 'col_duck_body', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(duckHeadGroup, { name: 'col_duck_head', type: 'box', parentNode: animGroup, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        subArchetype: meta.subArchetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'auto-bottom',
        rigMetrics: {}
    });
}