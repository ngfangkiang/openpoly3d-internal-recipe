// Asset: giant_yellow_rubber_duck | Pack: city_pack | OpenPoly3D V1.0 Recipe
// Blueprint: 27m Harbor Floating Giant Rubber Duck Landmark on Stepped Pontoon Pier
// Features: Vinyl Chibi G2 Sculpt, Glossy Eyes, Tilted Sailor Cap, Corner Floodlights, Night Beacon

export const meta = {
    id: 'giant_yellow_rubber_duck',
    name: 'Giant Yellow Rubber Duck Landmark',
    pack: 'city_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16D_world_landmark',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 12.5, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['world_landmark', 'night_beacon'],
    sceneTags: ['landmark', 'rubber_duck', 'harbor', 'sculpture', 'vinyl_toy', 'city', 'waterfront'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'classic_yellow', options: ['classic_yellow', 'sunset_gold', 'mint_bath'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        duckHeightRatio: { type: 'number', group: 'proportion', default: 1.0, min: 0.9, max: 1.15, step: 0.05 },
        hasSailorHat: { type: 'boolean', group: 'structure', default: true },
        hasFloodlights: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.9, max: 1.1, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Classic Harbor Duck',
            values: { colorway: 'classic_yellow', accentColor: '', duckHeightRatio: 1.0, hasSailorHat: true, hasFloodlights: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Classic Bath Duck',
            values: { colorway: 'classic_yellow', accentColor: '', duckHeightRatio: 0.9, hasSailorHat: false, hasFloodlights: false, nightMode: false, scale: 0.92 }
        },
        grand_max: {
            label: 'Grand Festival Duck',
            values: { colorway: 'sunset_gold', accentColor: '', duckHeightRatio: 1.15, hasSailorHat: true, hasFloodlights: true, nightMode: false, scale: 1.08 }
        },
        night_or_state: {
            label: 'Harbor Night Beacon',
            values: { colorway: 'sunset_gold', accentColor: '#00E5FF', duckHeightRatio: 1.05, hasSailorHat: true, hasFloodlights: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Mint Waterfront Pop',
            values: { colorway: 'mint_bath', accentColor: '#FF3B6B', duckHeightRatio: 1.0, hasSailorHat: false, hasFloodlights: true, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['harbor_floating_buoy_set', 'waterfront_promenade_bench', 'harbor_ferry_ticket_kiosk', 'city_harbor_lighthouse'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, lodSeg, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeStrutBetween,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeLoftSurface, makeTaperedTube,
        buildStylizedEye, makeCanvasDecal, mountSurfaceDecal, placeOnPlinth,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['classic_yellow', 'sunset_gold', 'mint_bath'], 'classic_yellow');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const duckHeightRatio = clamp(options.duckHeightRatio, 0.9, 1.15, 1.0);
    const hasSailorHat = options.hasSailorHat !== undefined ? Boolean(options.hasSailorHat) : true;
    const hasFloodlights = options.hasFloodlights !== undefined ? Boolean(options.hasFloodlights) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.9, 1.1, 1.0);

    setAppliedOptions({ colorway, accentColor, duckHeightRatio, hasSailorHat, hasFloodlights, nightMode, scale: S });

    inferHeroMechVehicleRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        subArchetype: '16D_world_landmark',
        rigClass: 'static_diorama',
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        classic_yellow: {
            duck: '#FFD426',
            seam: '#E5B41A',
            bill: '#F26D21',
            blush: '#FF8A80',
            concrete: '#7A828E',
            deck: '#9C6B3F',
            rubber: '#2E333B',
            brass: '#D4A24C',
            steel: '#B8C4D0',
            navy: '#223A66',
            glow: '#FF9E2C'
        },
        sunset_gold: {
            duck: '#FFB71B',
            seam: '#D99114',
            bill: '#E64F24',
            blush: '#FF758F',
            concrete: '#6D7582',
            deck: '#8C5B34',
            rubber: '#282D36',
            brass: '#DFAF52',
            steel: '#C4CFD9',
            navy: '#1E2D4D',
            glow: '#FF9E2C'
        },
        mint_bath: {
            duck: '#6CE0C4',
            seam: '#48BEA2',
            bill: '#FF7838',
            blush: '#FF8FA3',
            concrete: '#828B96',
            deck: '#A4784E',
            rubber: '#303740',
            brass: '#D8AB56',
            steel: '#C2CDD8',
            navy: '#244A6E',
            glow: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.classic_yellow;
    const glowHex = resolveHex(accentColor, pal.glow);

    const H = S * duckHeightRatio;
    const deckTopY = 2.26 * S;
    const L = strictLayout({
        S,
        H,
        pontoonW: 21.6 * S,
        pontoonD: 23.6 * S,
        pontoonH: 1.3 * S,
        tier2W: 19.2 * S,
        tier2D: 21.2 * S,
        tier2H: 1.0 * S,
        deckTopY,
        rCradleOuter: 7.9 * S,
        rCradleInner: 6.4 * S,
        cradleH: 0.68 * S,
        bodyHalfL: 8.6 * S,
        bodyRx: 6.9 * S,
        bodyRy: 5.7 * H,
        bodyCenterY: deckTopY + 5.15 * H,
        neckZ: 4.55 * S,
        neckBaseY: deckTopY + 8.3 * H,
        neckTopY: deckTopY + 14.2 * H,
        rNeckBase: 3.55 * S,
        rNeckMid: 2.85 * S,
        rNeckTop: 3.15 * S,
        headCenterY: deckTopY + 17.95 * H,
        headCenterZ: 5.05 * S,
        headRx: 4.55 * S,
        headRy: 4.75 * H,
        headRz: 4.92 * S,
        rEye: 0.92 * S,
        rBollard: 0.44 * S,
        rBuoy: 0.68 * S,
        rBeacon: 0.34 * S,
        hasSailorHat: hasSailorHat ? 1 : 0,
        hasFloodlights: hasFloodlights ? 1 : 0
    });

    const matDuck = makeMat('mat_duck_vinyl', 'primary_surface', {
        color: pal.duck,
        roughness: 0.42,
        metalness: 0.04,
        microTexture: true,
        microKind: 'rubber',
        normalScale: 0.16,
        aoMode: 'warm'
    });
    const matSeam = makeMat('mat_duck_seam', 'secondary_trim', {
        color: pal.seam,
        roughness: 0.48,
        metalness: 0.04,
        aoMode: 'warm'
    });
    const matBill = makeMat('mat_duck_bill', 'organic_skin', {
        color: pal.bill,
        roughness: 0.36,
        metalness: 0.04,
        microTexture: true,
        microKind: 'rubber',
        normalScale: 0.14,
        aoMode: 'warm'
    });
    const matBlush = makeMat('mat_duck_blush', 'cloth_accent', {
        color: pal.blush,
        roughness: 0.44,
        metalness: 0.02,
        aoMode: 'warm'
    });
    const matConcrete = makeMat('mat_pontoon_concrete', 'stone_mineral', {
        color: pal.concrete,
        roughness: 0.88,
        metalness: 0.02
    });
    const matDeck = makeMat('mat_pontoon_deck', 'wood_natural', {
        color: pal.deck,
        roughness: 0.76,
        metalness: 0.03
    });
    const matRubber = makeMat('mat_pontoon_rubber', 'secondary_trim', {
        color: pal.rubber,
        roughness: 0.84,
        metalness: 0.04,
        microTexture: true,
        microKind: 'rubber',
        normalScale: 0.25
    });
    const matBrass = makeMat('mat_harbor_brass', 'metal_hardware', {
        color: pal.brass,
        roughness: 0.26,
        metalness: 0.56,
        hdrMetalness: 0.90
    });
    const matSteel = makeMat('mat_harbor_steel', 'metal_hardware', {
        color: pal.steel,
        roughness: 0.28,
        metalness: 0.54,
        hdrMetalness: 0.88
    });
    const matSailorWhite = makeMat('mat_sailor_white', 'cloth_accent', {
        color: '#F4F6FA',
        roughness: 0.72,
        metalness: 0.02,
        microTexture: true,
        microKind: 'cloth',
        normalScale: 0.20
    });
    const matSailorNavy = makeMat('mat_sailor_navy', 'cloth_accent', {
        color: pal.navy,
        roughness: 0.68,
        metalness: 0.03,
        microTexture: true,
        microKind: 'cloth',
        normalScale: 0.20
    });
    const matBuoyRed = makeMat('mat_buoy_red', 'cloth_accent', {
        color: '#D63B3B',
        roughness: 0.46,
        metalness: 0.04
    });
    const matBeacon = makeMat('mat_duck_beacon', 'emissive_core', {
        color: glowHex,
        roughness: 0.12,
        metalness: 0.08,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.65 : 0.30,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.30,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.classic_yellow;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_duck_vinyl) matByName.mat_duck_vinyl.color.set(p.duck);
        if (matByName.mat_duck_seam) matByName.mat_duck_seam.color.set(p.seam);
        if (matByName.mat_duck_bill) matByName.mat_duck_bill.color.set(p.bill);
        if (matByName.mat_duck_blush) matByName.mat_duck_blush.color.set(p.blush);
        if (matByName.mat_pontoon_concrete) matByName.mat_pontoon_concrete.color.set(p.concrete);
        if (matByName.mat_pontoon_deck) matByName.mat_pontoon_deck.color.set(p.deck);
        if (matByName.mat_sailor_navy) matByName.mat_sailor_navy.color.set(p.navy);
        if (matByName.mat_duck_beacon) {
            matByName.mat_duck_beacon.color.set(g);
            setDayEmissive(matByName.mat_duck_beacon, g, 0.30);
            setNightEmissive(matByName.mat_duck_beacon, g, 1.65);
        }
    });

    // ---- 1. HARBOR FLOATING PONTOON BASE & VIEWING PIER ----
    const pontoonLower = markNamedPart(makeMesh(
        'duck_pontoon_lower',
        bakeConvexEdgeHighlight(makeRoundedBox(L.pontoonW, L.pontoonH, L.pontoonD, 0.24 * S, 2, 2.4)),
        matConcrete
    ));
    pontoonLower.position.set(0, L.pontoonH * 0.5, 0);
    animGroup.add(pontoonLower);

    const pontoonUpper = markNamedPart(makeMesh(
        'duck_pontoon_upper',
        bakeConvexEdgeHighlight(makeRoundedBox(L.tier2W, L.tier2H, L.tier2D, 0.18 * S, 2, 2.45)),
        matDeck
    ));
    pontoonUpper.position.set(0, L.pontoonH + L.tier2H * 0.5 - 0.04 * S, 0);
    animGroup.add(pontoonUpper);

    const bumperFBGeo = makeRoundedBox(L.pontoonW - 1.2 * S, 0.52 * S, 0.48 * S, 0.14 * S, 2, 2.3);
    const bumperLRGeo = makeRoundedBox(0.48 * S, 0.52 * S, L.pontoonD - 1.2 * S, 0.14 * S, 2, 2.3);
    for (const sz of [-1, 1]) {
        const b = makeMesh(`duck_pontoon_bumper_${sz > 0 ? 'f' : 'b'}`, bumperFBGeo, matRubber);
        b.position.set(0, L.pontoonH * 0.52, sz * (L.pontoonD * 0.5 + 0.12 * S));
        animGroup.add(b);
    }
    for (const sx of [-1, 1]) {
        const b = makeMesh(`duck_pontoon_bumper_${sx > 0 ? 'l' : 'r'}`, bumperLRGeo, matRubber);
        b.position.set(sx * (L.pontoonW * 0.5 + 0.12 * S), L.pontoonH * 0.52, 0);
        animGroup.add(b);
    }
    bumperFBGeo.dispose();
    bumperLRGeo.dispose();

    const cradlePts = [
        [0, 0],
        [L.rCradleOuter, 0],
        [L.rCradleOuter, L.cradleH * 0.45],
        [L.rCradleOuter - 0.32 * S, L.cradleH],
        [L.rCradleInner, L.cradleH],
        [L.rCradleInner - 0.4 * S, L.cradleH * 0.35],
        [0, L.cradleH * 0.35]
    ];
    const cradleGeo = makeLatheProfile(cradlePts, lodSeg(24, 16), [1.0, 1.0, 1.18]);
    const cradleRing = markNamedPart(makeMesh('duck_pontoon_cradle_ring', cradleGeo, matSteel));
    cradleRing.position.set(0, L.deckTopY - 0.06 * S, -0.35 * S);
    animGroup.add(cradleRing);
    cradleGeo.dispose();

    const entryPortal = markNamedPart(makeMesh(
        'duck_entry_gangway_portal',
        makeRecessedPanel(4.2 * S, 1.85 * S, 0.72 * S, 0.32 * S, 0.42 * S, 0.06 * S),
        matConcrete
    ));
    entryPortal.position.set(0, L.pontoonH + 0.45 * S, L.tier2D * 0.5 + 0.18 * S);
    animGroup.add(entryPortal);

    const entryParapet = makeMesh(
        'duck_entry_parapet',
        makeRoundedBox(5.2 * S, 1.38 * S, 0.62 * S, 0.10 * S, 2, 2.4),
        matRubber
    );
    entryParapet.position.set(0, L.deckTopY + 0.62 * S, L.tier2D * 0.5 - 0.55 * S);
    animGroup.add(entryParapet);

    const matPlaque = makeCanvasDecal('mat_duck_plaque', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1E2634';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.brass;
        ctx2d.lineWidth = 14;
        ctx2d.strokeRect(16, 16, w - 32, h - 32);
        ctx2d.fillStyle = pal.duck;
        ctx2d.font = 'bold 58px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('HARBOR DUCK', w * 0.5, h * 0.40, w - 84);
        ctx2d.fillStyle = '#DCE4EE';
        ctx2d.font = '600 30px sans-serif';
        ctx2d.fillText('WATERFRONT PAVILION', w * 0.5, h * 0.72, w - 96);
    }, {
        width: 512,
        height: 192,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.15
    });
    mountSurfaceDecal('duck_plaque_sign', entryParapet, matPlaque, [4.2 * S, 1.02 * S], {
        face: '+z',
        offsetUV: [0, 0],
        surfaceOffset: 0.025 * S,
        parent: animGroup
    });

    const bollardPts = [
        [0, 0],
        [L.rBollard * 1.18, 0],
        [L.rBollard * 1.18, 0.18 * S],
        [L.rBollard * 0.72, 0.26 * S],
        [L.rBollard * 0.68, 0.86 * S],
        [L.rBollard * 1.05, 0.96 * S],
        [L.rBollard * 1.02, 1.12 * S],
        [0, 1.15 * S]
    ];
    const bollardGeo = makeLatheProfile(bollardPts, lodSeg(14, 10));
    const cleatGeo = makeRoundedBox(0.95 * S, 0.24 * S, 0.28 * S, 0.06 * S, 1, 2.3);
    for (const [sx, sz, tag] of [
        [-1, 1, 'fl'], [1, 1, 'fr'], [-1, -1, 'bl'], [1, -1, 'br']
    ]) {
        const bol = makeMesh(`duck_mooring_bollard_${tag}`, bollardGeo, matBrass);
        placeOnPlinth(bol, pontoonUpper, { xRatio: sx * 0.86, zRatio: sz * 0.86, margin: 0.55 * S, embed: 0.05 * S });
        animGroup.add(bol);

        const tieA = [bol.position.x, L.deckTopY + 0.52 * S, bol.position.z];
        const tieB = [sx * (L.rCradleOuter * 0.74), L.deckTopY + 0.42 * S, sz * (L.rCradleOuter * 0.82) - 0.35 * S];
        animGroup.add(makeStrutBetween(`duck_mooring_cable_${tag}`, tieA, tieB, [0.11 * S, 0.11 * S], matRubber, { embed: 0.12 * S }));

        const cleat = makeMesh(`duck_side_cleat_${tag}`, cleatGeo, matSteel);
        cleat.position.set(sx * (L.tier2W * 0.47), L.deckTopY + 0.10 * S, sz * (L.tier2D * 0.26));
        cleat.rotation.y = Math.PI * 0.5;
        animGroup.add(cleat);
    }
    bollardGeo.dispose();
    cleatGeo.dispose();

    // Rear inflation blower manifold & flex duct (Back-3/4 storytelling)
    const blowerBox = markNamedPart(makeMesh(
        'duck_blower_housing',
        makeRecessedPanel(3.4 * S, 1.85 * S, 1.75 * S, 0.24 * S, 0.30 * S, 0.08 * S, { face: '-z' }),
        matSteel
    ));
    blowerBox.position.set(0, L.deckTopY + 0.88 * S, -L.tier2D * 0.5 + 1.45 * S);
    animGroup.add(blowerBox);

    const louverGeo = makeRoundedBox(2.45 * S, 0.18 * S, 0.14 * S, 0.03 * S, 1, 2.3);
    for (let li = 0; li < 2; li++) {
        const lv = makeMesh(`duck_blower_louver_${li + 1}`, louverGeo, matRubber);
        lv.position.set(0, L.deckTopY + (0.64 + li * 0.46) * S, -L.tier2D * 0.5 + 0.56 * S);
        animGroup.add(lv);
    }
    louverGeo.dispose();

    const ductGeo = makeTaperedTube([
        [0, L.deckTopY + 1.45 * S, -L.tier2D * 0.5 + 2.15 * S],
        [0, L.deckTopY + 2.05 * S, -L.bodyHalfL + 0.45 * S],
        [0, L.deckTopY + 2.45 * S, -L.bodyHalfL + 2.15 * S]
    ], [0.46 * S, 0.42 * S, 0.40 * S], lodSeg(12, 8), lodSeg(10, 8));
    animGroup.add(makeMesh('duck_inflation_duct', ductGeo, matRubber));
    ductGeo.dispose();

    // Safety life-buoy racks on left & right rear deck
    const buoyGeo = new THREE.TorusGeometry(L.rBuoy, 0.20 * S, lodSeg(10, 8), lodSeg(18, 12));
    const buoyPostGeo = makeRoundedBox(0.24 * S, 1.65 * S, 0.24 * S, 0.05 * S, 1, 2.3);
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const px = sx * (L.tier2W * 0.42);
        const pz = -L.tier2D * 0.34;
        const post = makeMesh(`duck_buoy_stanchion_${tag}`, buoyPostGeo, matSteel);
        post.position.set(px, L.deckTopY + 0.78 * S, pz);
        animGroup.add(post);

        const buoy = makeMesh(`duck_safety_buoy_${tag}`, buoyGeo, matBuoyRed);
        buoy.position.set(px + sx * 0.22 * S, L.deckTopY + 1.02 * S, pz);
        buoy.rotation.y = Math.PI * 0.5;
        animGroup.add(buoy);
    }
    buoyGeo.dispose();
    buoyPostGeo.dispose();

    // ---- 2. GIANT YELLOW RUBBER DUCK SCULPT ----
    // Helper: plump teardrop/oval cross-section for duck body (flatter bottom, rounded sides & back)
    const makeDuckBodyProfile = (flatBot) => {
        const pts = [];
        const n = 20;
        for (let i = 0; i < n; i++) {
            const a = (i / n) * Math.PI * 2;
            const cx = Math.cos(a);
            let cy = Math.sin(a);
            if (cy < 0) cy *= (1 - flatBot * Math.abs(cy));
            pts.push([cx, cy]);
        }
        return pts;
    };
    const bodyProfMid = makeDuckBodyProfile(0.24);
    const bodyProfEnd = makeDuckBodyProfile(0.14);

    const bodyPath = [
        [0, L.bodyCenterY + 3.15 * H, -L.bodyHalfL - 1.15 * S],
        [0, L.bodyCenterY + 1.75 * H, -L.bodyHalfL + 0.55 * S],
        [0, L.bodyCenterY + 0.35 * H, -L.bodyHalfL * 0.62],
        [0, L.bodyCenterY - 0.10 * H, -L.bodyHalfL * 0.20],
        [0, L.bodyCenterY - 0.12 * H, L.bodyHalfL * 0.26],
        [0, L.bodyCenterY + 0.45 * H, L.bodyHalfL * 0.68],
        [0, L.bodyCenterY + 0.95 * H, L.bodyHalfL * 0.95],
        [0, L.bodyCenterY + 1.10 * H, L.bodyHalfL * 1.06]
    ];
    const bodyStations = [
        { t: 0.00, profile: bodyProfEnd, scaleX: 0.36 * S, scaleY: 0.28 * H },
        { t: 0.12, profile: bodyProfEnd, scaleX: 2.35 * S, scaleY: 2.15 * H },
        { t: 0.28, profile: bodyProfMid, scaleX: L.bodyRx * 0.84, scaleY: L.bodyRy * 0.82 },
        { t: 0.46, profile: bodyProfMid, scaleX: L.bodyRx * 1.02, scaleY: L.bodyRy * 0.98 },
        { t: 0.66, profile: bodyProfMid, scaleX: L.bodyRx * 0.98, scaleY: L.bodyRy * 1.00 },
        { t: 0.84, profile: bodyProfMid, scaleX: L.bodyRx * 0.72, scaleY: L.bodyRy * 0.78 },
        { t: 0.95, profile: bodyProfEnd, scaleX: L.bodyRx * 0.36, scaleY: L.bodyRy * 0.42 },
        { t: 1.00, profile: bodyProfEnd, scaleX: 0.28 * S, scaleY: 0.28 * H }
    ];
    const bodyGeo = makeLoftSurface(bodyPath, bodyStations, {
        tubularSeg: lodSeg(26, 16),
        radialSeg: lodSeg(22, 14),
        normalHint: [1, 0, 0],
        binormalHint: [0, 1, 0],
        smoothCapNormals: true
    });
    const duckBody = markNamedPart(makeMesh('duck_body_hull', bodyGeo, matDuck));
    animGroup.add(duckBody);
    bodyGeo.dispose();

    // Upturned rubber-duck tail tip & side tail ridges
    const tailTipPath = [
        [0, L.bodyCenterY + 1.55 * H, -L.bodyHalfL + 0.95 * S],
        [0, L.bodyCenterY + 3.05 * H, -L.bodyHalfL - 0.55 * S],
        [0, L.bodyCenterY + 4.35 * H, -L.bodyHalfL - 1.65 * S]
    ];
    const tailTipGeo = makeLoftSurface(tailTipPath, [
        { t: 0.0, profile: bodyProfEnd, scaleX: 2.85 * S, scaleY: 1.85 * H },
        { t: 0.55, profile: bodyProfEnd, scaleX: 1.75 * S, scaleY: 1.15 * H },
        { t: 1.0, profile: bodyProfEnd, scaleX: 0.34 * S, scaleY: 0.28 * H }
    ], {
        tubularSeg: lodSeg(12, 8),
        radialSeg: lodSeg(14, 10),
        normalHint: [1, 0, 0],
        binormalHint: [0, 1, 0],
        smoothCapNormals: true
    });
    animGroup.add(markNamedPart(makeMesh('duck_tail_wedge', tailTipGeo, matDuck)));
    tailTipGeo.dispose();

    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const tailRibGeo = makeTaperedTube([
            [sx * 1.65 * S, L.bodyCenterY + 1.85 * H, -L.bodyHalfL + 1.35 * S],
            [sx * 1.15 * S, L.bodyCenterY + 2.95 * H, -L.bodyHalfL - 0.25 * S],
            [sx * 0.42 * S, L.bodyCenterY + 3.95 * H, -L.bodyHalfL - 1.28 * S]
        ], [0.22 * S, 0.16 * S, 0.08 * S], lodSeg(10, 6), lodSeg(8, 6));
        animGroup.add(makeMesh(`duck_tail_crease_${tag}`, tailRibGeo, matSeam));
        tailRibGeo.dispose();
    }

    // Inflatable PVC weld seams across dorsal back & chest
    const dorsalSeamGeo = makeTaperedTube([
        [0, L.bodyCenterY + 4.10 * H, -L.bodyHalfL - 1.35 * S],
        [0, L.bodyCenterY + 4.85 * H, -L.bodyHalfL * 0.45],
        [0, L.bodyCenterY + 5.55 * H, 0.25 * S],
        [0, L.neckBaseY + 0.55 * H, L.neckZ - 1.2 * S]
    ], [0.10 * S, 0.14 * S, 0.14 * S, 0.11 * S], lodSeg(16, 10), lodSeg(8, 6));
    animGroup.add(makeMesh('duck_seam_dorsal', dorsalSeamGeo, matSeam));
    dorsalSeamGeo.dispose();

    for (const [bi, zOff, rScale] of [[1, -1.6 * S, 1.0], [2, 2.2 * S, 0.96]]) {
        const bandPts = [];
        for (let i = 0; i <= 14; i++) {
            const ang = -Math.PI * 0.44 + (i / 14) * Math.PI * 0.88;
            bandPts.push([
                Math.sin(ang) * L.bodyRx * rScale * 0.99,
                L.bodyCenterY + Math.cos(ang) * L.bodyRy * rScale * 0.96,
                zOff
            ]);
        }
        const bandGeo = makeTaperedTube(bandPts, [0.09 * S, 0.12 * S, 0.09 * S], lodSeg(16, 10), lodSeg(8, 6));
        animGroup.add(makeMesh(`duck_seam_band_${bi}`, bandGeo, matSeam));
        bandGeo.dispose();
    }

    // Sculpted plump rubber-duck side wings + layered feather scallop ridges
    const wingProf = makeDuckBodyProfile(0.08);
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const wingPath = [
            [sx * (L.bodyRx * 0.84), L.bodyCenterY + 0.55 * H, 3.15 * S],
            [sx * (L.bodyRx * 1.03), L.bodyCenterY + 0.65 * H, 0.65 * S],
            [sx * (L.bodyRx * 1.02), L.bodyCenterY + 1.05 * H, -2.25 * S],
            [sx * (L.bodyRx * 0.84), L.bodyCenterY + 1.75 * H, -4.75 * S]
        ];
        const wingGeo = makeLoftSurface(wingPath, [
            { t: 0.00, profile: wingProf, scaleX: 0.85 * S, scaleY: 1.25 * H },
            { t: 0.35, profile: wingProf, scaleX: 1.42 * S, scaleY: 2.55 * H },
            { t: 0.72, profile: wingProf, scaleX: 1.25 * S, scaleY: 2.15 * H },
            { t: 1.00, profile: wingProf, scaleX: 0.38 * S, scaleY: 0.72 * H }
        ], {
            tubularSeg: lodSeg(16, 10),
            radialSeg: lodSeg(14, 10),
            normalHint: [1, 0, 0],
            binormalHint: [0, 1, 0],
            smoothCapNormals: true
        });
        animGroup.add(markNamedPart(makeMesh(`duck_wing_${tag}`, wingGeo, matDuck)));
        wingGeo.dispose();

        for (let fi = 0; fi < 2; fi++) {
            const yShift = (0.35 - fi * 0.82) * H;
            const zRear = (-3.65 + fi * 0.55) * S;
            const fGeo = makeTaperedTube([
                [sx * (L.bodyRx * 1.07), L.bodyCenterY + 0.65 * H + yShift, 1.45 * S],
                [sx * (L.bodyRx * 1.14), L.bodyCenterY + 0.92 * H + yShift, -1.15 * S],
                [sx * (L.bodyRx * 0.96), L.bodyCenterY + 1.55 * H + yShift, zRear]
            ], [0.22 * S, 0.28 * S, 0.14 * S], lodSeg(10, 6), lodSeg(8, 6));
            animGroup.add(makeMesh(`duck_wing_feather_${tag}_${fi + 1}`, fGeo, matSeam));
            fGeo.dispose();
        }
    }

    // Plump smooth vinyl neck bridging chest to head
    const neckH = L.neckTopY - L.neckBaseY;
    const neckPts = [
        [0, 0],
        [L.rNeckBase * 1.08, 0],
        [L.rNeckBase, neckH * 0.22],
        [L.rNeckMid, neckH * 0.55],
        [L.rNeckTop, neckH * 0.86],
        [L.rNeckTop * 0.92, neckH],
        [0, neckH]
    ];
    const neckGeo = makeLatheProfile(neckPts, lodSeg(20, 14), [1.0, 1.0, 1.08]);
    const duckNeck = markNamedPart(makeMesh('duck_neck_column', neckGeo, matDuck));
    duckNeck.position.set(0, L.neckBaseY, L.neckZ);
    animGroup.add(duckNeck);
    neckGeo.dispose();

    // Rear air-inflation brass valve cap on lower back of neck (Back-3/4 detail)
    const valvePts = [
        [0, 0],
        [0.42 * S, 0],
        [0.42 * S, 0.18 * S],
        [0.32 * S, 0.24 * S],
        [0.32 * S, 0.36 * S],
        [0, 0.38 * S]
    ];
    const valveGeo = makeLatheProfile(valvePts, lodSeg(12, 8));
    valveGeo.rotateX(-Math.PI * 0.5);
    const duckValve = makeMesh('duck_inflation_valve', valveGeo, matBrass);
    duckValve.position.set(0, L.neckBaseY + neckH * 0.42, L.neckZ - L.rNeckMid * 1.04);
    animGroup.add(duckValve);
    valveGeo.dispose();

    // Oversized G2 rounded vinyl duck head
    const headPts = [];
    const hSteps = 18;
    for (let i = 0; i <= hSteps; i++) {
        const phi = -Math.PI * 0.5 + (i / hSteps) * Math.PI;
        const sPhi = Math.sin(phi);
        const cPhi = Math.cos(phi);
        const r = i === 0 || i === hSteps ? 0 : L.headRx * cPhi * (1 - 0.055 * sPhi);
        const y = L.headRy * sPhi;
        headPts.push([r, y]);
    }
    const headGeo = makeLatheProfile(headPts, lodSeg(26, 18), [1.0, 1.0, L.headRz / L.headRx]);
    const duckHead = markNamedPart(makeMesh('duck_head_hull', headGeo, matDuck));
    duckHead.position.set(0, L.headCenterY, L.headCenterZ);
    animGroup.add(duckHead);
    headGeo.dispose();

    // Classic vinyl rubber-duck crown hair tufts
    const tuftMainGeo = makeTaperedTube([
        [-0.25 * S, L.headCenterY + L.headRy * 0.88, L.headCenterZ + 0.65 * S],
        [-0.18 * S, L.headCenterY + L.headRy * 1.15, L.headCenterZ + 1.05 * S],
        [-0.08 * S, L.headCenterY + L.headRy * 1.24, L.headCenterZ + 0.15 * S]
    ], [0.68 * S, 0.52 * S, 0.18 * S], lodSeg(10, 6), lodSeg(10, 8));
    animGroup.add(makeMesh('duck_head_tuft_main', tuftMainGeo, matDuck));
    tuftMainGeo.dispose();

    const tuftSubGeo = makeTaperedTube([
        [-0.85 * S, L.headCenterY + L.headRy * 0.86, L.headCenterZ + 0.25 * S],
        [-0.95 * S, L.headCenterY + L.headRy * 1.08, L.headCenterZ + 0.45 * S],
        [-0.78 * S, L.headCenterY + L.headRy * 1.12, L.headCenterZ - 0.25 * S]
    ], [0.52 * S, 0.38 * S, 0.14 * S], lodSeg(10, 6), lodSeg(8, 6));
    animGroup.add(makeMesh('duck_head_tuft_sub', tuftSubGeo, matDuck));
    tuftSubGeo.dispose();

    // Glossy stylized vinyl eyes, expressive brows, and rosy cheeks
    const blushGeo = new THREE.SphereGeometry(0.76 * S, lodSeg(12, 8), lodSeg(8, 6));
    blushGeo.scale(1.15, 0.68, 0.42);
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const eyeAz = 0.58;
        const eyeEl = 0.14;
        const rHoriz = L.headRx * Math.cos(eyeEl) * (1 - 0.055 * Math.sin(eyeEl));
        const ex = sx * rHoriz * Math.sin(eyeAz) * 0.96;
        const ey = L.headCenterY + L.headRy * Math.sin(eyeEl);
        const ez = L.headCenterZ + rHoriz * (L.headRz / L.headRx) * Math.cos(eyeAz) * 0.96;

        const eye = buildStylizedEye(`duck_eye_${tag}`, {
            radius: L.rEye,
            irisColor: '#1C222E',
            scleraColor: '#FFFFFF',
            pupilShape: 'round',
            highlightStyle: 'anime_dual',
            depthScale: 0.72,
            showLash: false,
            showEyelid: true,
            skinMat: matDuck
        });
        eye.group.position.set(ex, ey, ez);
        eye.group.rotation.set(-0.10, sx * 0.52, 0);
        animGroup.add(eye.group);

        const browGeo = makeTaperedTube([
            [ex - sx * 0.62 * S, ey + 1.08 * S, ez + 0.18 * S],
            [ex + sx * 0.05 * S, ey + 1.28 * S, ez + 0.24 * S],
            [ex + sx * 0.68 * S, ey + 1.04 * S, ez - 0.12 * S]
        ], [0.16 * S, 0.22 * S, 0.14 * S], lodSeg(8, 6), lodSeg(8, 6));
        animGroup.add(makeMesh(`duck_brow_${tag}`, browGeo, matSeam));
        browGeo.dispose();

        const blush = makeMesh(`duck_cheek_blush_${tag}`, blushGeo, matBlush, false);
        blush.position.set(sx * L.headRx * 0.72, L.headCenterY - 0.68 * H, L.headCenterZ + L.headRz * 0.64);
        blush.rotation.y = sx * 0.72;
        animGroup.add(blush);
    }
    blushGeo.dispose();

    // Iconic wide orange rubber-duck bill (upper bill + lower bill + smile crease + nostrils)
    const billProf = makeDuckBodyProfile(0.20);
    const billBaseZ = L.headCenterZ + L.headRz * 0.74;
    const billBaseY = L.headCenterY - L.headRy * 0.16;

    const upperBillGeo = makeLoftSurface([
        [0, billBaseY + 0.35 * H, billBaseZ - 0.55 * S],
        [0, billBaseY + 0.12 * H, billBaseZ + 1.35 * S],
        [0, billBaseY + 0.08 * H, billBaseZ + 3.05 * S],
        [0, billBaseY + 0.28 * H, billBaseZ + 3.95 * S]
    ], [
        { t: 0.00, profile: billProf, scaleX: 2.35 * S, scaleY: 1.05 * H },
        { t: 0.42, profile: billProf, scaleX: 2.52 * S, scaleY: 0.78 * H },
        { t: 0.82, profile: billProf, scaleX: 2.28 * S, scaleY: 0.56 * H },
        { t: 1.00, profile: billProf, scaleX: 0.75 * S, scaleY: 0.24 * H }
    ], {
        tubularSeg: lodSeg(14, 10),
        radialSeg: lodSeg(16, 12),
        normalHint: [1, 0, 0],
        binormalHint: [0, 1, 0],
        smoothCapNormals: true
    });
    animGroup.add(markNamedPart(makeMesh('duck_bill_upper', upperBillGeo, matBill)));
    upperBillGeo.dispose();

    const lowerBillGeo = makeLoftSurface([
        [0, billBaseY - 0.42 * H, billBaseZ - 0.50 * S],
        [0, billBaseY - 0.62 * H, billBaseZ + 1.25 * S],
        [0, billBaseY - 0.52 * H, billBaseZ + 2.75 * S],
        [0, billBaseY - 0.24 * H, billBaseZ + 3.45 * S]
    ], [
        { t: 0.00, profile: billProf, scaleX: 1.98 * S, scaleY: 0.78 * H },
        { t: 0.45, profile: billProf, scaleX: 2.08 * S, scaleY: 0.62 * H },
        { t: 0.85, profile: billProf, scaleX: 1.72 * S, scaleY: 0.42 * H },
        { t: 1.00, profile: billProf, scaleX: 0.62 * S, scaleY: 0.20 * H }
    ], {
        tubularSeg: lodSeg(12, 8),
        radialSeg: lodSeg(14, 10),
        normalHint: [1, 0, 0],
        binormalHint: [0, 1, 0],
        smoothCapNormals: true
    });
    animGroup.add(markNamedPart(makeMesh('duck_bill_lower', lowerBillGeo, matBill)));
    lowerBillGeo.dispose();

    const smileGeo = makeTaperedTube([
        [-2.25 * S, billBaseY + 0.06 * H, billBaseZ + 0.45 * S],
        [-1.85 * S, billBaseY - 0.24 * H, billBaseZ + 2.45 * S],
        [0, billBaseY - 0.16 * H, billBaseZ + 3.62 * S],
        [1.85 * S, billBaseY - 0.24 * H, billBaseZ + 2.45 * S],
        [2.25 * S, billBaseY + 0.06 * H, billBaseZ + 0.45 * S]
    ], [0.10 * S, 0.12 * S, 0.12 * S, 0.12 * S, 0.10 * S], lodSeg(16, 10), lodSeg(8, 6));
    animGroup.add(makeMesh('duck_bill_smile_seam', smileGeo, matRubber));
    smileGeo.dispose();

    const nostrilGeo = new THREE.SphereGeometry(0.18 * S, 8, 6);
    nostrilGeo.scale(0.85, 0.55, 1.35);
    for (const sx of [-1, 1]) {
        const nos = makeMesh(`duck_bill_nostril_${sx > 0 ? 'l' : 'r'}`, nostrilGeo, matRubber);
        nos.position.set(sx * 0.68 * S, billBaseY + 0.72 * H, billBaseZ + 1.38 * S);
        animGroup.add(nos);
    }
    nostrilGeo.dispose();

    // ---- 3. HERO ASYMMETRY: OPTIONAL TILTED SAILOR CAP ----
    let topApexY = L.headCenterY + L.headRy + 1.25 * H;
    if (hasSailorHat) {
        const hatGroup = new THREE.Group();
        hatGroup.name = 'duck_sailor_hat_group';
        hatGroup.position.set(0.82 * S, L.headCenterY + L.headRy * 0.88, L.headCenterZ - 0.35 * S);
        hatGroup.rotation.set(-0.14, 0.12, -0.22);
        animGroup.add(hatGroup);

        const hatBrimPts = [
            [0, 0],
            [2.15 * S, 0],
            [2.45 * S, 0.42 * S],
            [2.32 * S, 1.18 * S],
            [1.82 * S, 1.18 * S],
            [1.72 * S, 0.38 * S],
            [0, 0.38 * S]
        ];
        const hatBrimGeo = makeLatheProfile(hatBrimPts, lodSeg(20, 14));
        hatGroup.add(markNamedPart(makeMesh('duck_sailor_hat_brim', hatBrimGeo, matSailorWhite)));
        hatBrimGeo.dispose();

        const hatCrownPts = [
            [0, 0.25 * S],
            [1.92 * S, 0.25 * S],
            [2.05 * S, 1.15 * S],
            [1.45 * S, 1.82 * S],
            [0, 1.98 * S]
        ];
        const hatCrownGeo = makeLatheProfile(hatCrownPts, lodSeg(18, 12));
        hatGroup.add(makeMesh('duck_sailor_hat_crown', hatCrownGeo, matSailorWhite));
        hatCrownGeo.dispose();

        const hatBandPts = [
            [0, 0.20 * S],
            [2.38 * S, 0.20 * S],
            [2.46 * S, 0.56 * S],
            [0, 0.56 * S]
        ];
        const hatBandGeo = makeLatheProfile(hatBandPts, lodSeg(20, 14));
        hatGroup.add(makeMesh('duck_sailor_hat_band', hatBandGeo, matSailorNavy));
        hatBandGeo.dispose();

        const pomGeo = new THREE.SphereGeometry(0.42 * S, 10, 8);
        const pom = makeMesh('duck_sailor_hat_pom', pomGeo, matSailorNavy);
        pom.position.set(0, 2.08 * S, 0);
        hatGroup.add(pom);
        pomGeo.dispose();

        const badgeGeo = makeRoundedBox(0.68 * S, 0.68 * S, 0.16 * S, 0.08 * S, 1, 2.4);
        const badge = makeMesh('duck_sailor_hat_badge', badgeGeo, matBrass);
        badge.position.set(0, 0.72 * S, 2.34 * S);
        hatGroup.add(badge);
        badgeGeo.dispose();

        for (const sx of [-1, 1]) {
            const ribGeo = makeTaperedTube([
                [sx * 0.45 * S, 0.36 * S, -2.28 * S],
                [sx * 0.85 * S, -0.35 * S, -3.15 * S],
                [sx * 1.12 * S, -1.15 * S, -3.65 * S]
            ], [0.22 * S, 0.24 * S, 0.18 * S], lodSeg(8, 6), lodSeg(6, 4), { profile: 'ribbon', aspect: 0.35 });
            hatGroup.add(makeMesh(`duck_sailor_hat_ribbon_${sx > 0 ? 'l' : 'r'}`, ribGeo, matSailorNavy));
            ribGeo.dispose();
        }
        topApexY = L.headCenterY + L.headRy + 2.35 * H;
    }

    // Crown aviation warning beacon (localized night accent)
    const beaconMountGeo = makeRoundedBox(0.55 * S, 0.42 * S, 0.55 * S, 0.08 * S, 1, 2.3);
    const beaconMount = makeMesh('duck_beacon_mount', beaconMountGeo, matSteel);
    beaconMount.position.set(hasSailorHat ? -0.95 * S : 0, L.headCenterY + L.headRy * 0.98, L.headCenterZ - 0.55 * S);
    animGroup.add(beaconMount);
    beaconMountGeo.dispose();

    const beaconGeo = new THREE.SphereGeometry(L.rBeacon, 10, 8);
    const beacon = markNamedPart(makeMesh('duck_aviation_beacon', beaconGeo, matBeacon, false));
    beacon.position.set(beaconMount.position.x, beaconMount.position.y + 0.36 * S, beaconMount.position.z);
    animGroup.add(beacon);
    beaconGeo.dispose();

    // ---- 4. OPTIONAL HARBOR CORNER FLOODLIGHTS ----
    if (hasFloodlights) {
        const postGeo = makeRoundedBox(0.56 * S, 1.35 * S, 0.56 * S, 0.08 * S, 1, 2.4);
        const headLampGeo = makeRoundedBox(0.92 * S, 0.62 * S, 0.72 * S, 0.10 * S, 1, 2.4);
        const lensGeo = new THREE.SphereGeometry(0.32 * S, 10, 8);
        lensGeo.scale(1.15, 0.85, 0.55);

        for (const [fx, fz, tag] of [
            [-0.86, 0.86, 'fl'], [0.86, 0.86, 'fr'], [-0.86, -0.86, 'bl'], [0.86, -0.86, 'br']
        ]) {
            const post = makeMesh(`duck_floodlight_post_${tag}`, postGeo, matRubber);
            placeOnPlinth(post, pontoonLower, { xRatio: fx, zRatio: fz, margin: 0.45 * S, embed: 0.06 * S });
            animGroup.add(post);

            const aimYaw = Math.atan2(-post.position.x, -post.position.z);
            const lampHead = makeMesh(`duck_floodlight_head_${tag}`, headLampGeo, matSteel);
            lampHead.position.set(post.position.x, post.position.y + 0.82 * S, post.position.z);
            lampHead.rotation.set(-0.55, aimYaw, 0);
            animGroup.add(lampHead);

            const lens = makeMesh(`duck_floodlight_lens_${tag}`, lensGeo, matBeacon, false);
            lens.position.set(
                lampHead.position.x + Math.sin(aimYaw) * 0.34 * S,
                lampHead.position.y + 0.18 * S,
                lampHead.position.z + Math.cos(aimYaw) * 0.34 * S
            );
            lens.rotation.set(-0.55, aimYaw, 0);
            animGroup.add(lens);
        }
        postGeo.dispose();
        headLampGeo.dispose();
        lensGeo.dispose();
    }

    // ---- 5. SOCKETS, COLLIDERS & FINALIZE ----
    addSocket('front_entry', animGroup, [0, L.deckTopY, L.tier2D * 0.5 + 0.55 * S], [0, 0, 0], { accepts: ['character_rider', 'prop_small'] });
    addSocket('roof_mount', animGroup, [0, topApexY + 0.35 * S, L.headCenterZ], [0, 0, 0], { accepts: ['vfx_status', 'hat'] });
    addSocket('vfx_beacon', animGroup, [beacon.position.x, beacon.position.y + L.rBeacon, beacon.position.z], [0, 0, 0], { accepts: ['vfx_status'] });

    addAutoCollider([pontoonLower, pontoonUpper], { name: 'col_duck_pontoon', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(duckBody, { name: 'col_duck_body', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(duckHead, { name: 'col_duck_head', type: 'sphere', parentNode: animGroup, layer: 'architecture' });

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