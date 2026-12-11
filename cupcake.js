// Asset: cupcake | Pack: food_pack | OpenPoly3D V1.0 Recipe
// Blueprint: Vinyl-chibi frosted bakery cupcake with fluted paper liner, helical piped buttercream,
// glossy glaze drips, sprinkles, optional porcelain saucer/wafer/cherry/medallion topper & candle.

export const meta = {
    id: 'cupcake',
    name: 'Frosted Bakery Cupcake',
    pack: 'food_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.24, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'consumable_food'],
    sceneTags: ['cupcake', 'bakery', 'dessert', 'food', 'pastry', 'frosting', 'pickup', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        flavor: { type: 'select', group: 'style', default: 'strawberry', options: ['strawberry', 'chocolate', 'matcha', 'blueberry'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        frostingLayers: { type: 'number', group: 'proportion', default: 3, min: 2, max: 4, step: 1 },
        hasTopperAndPlate: { type: 'boolean', group: 'structure', default: true },
        hasBirthdayCandle: { type: 'boolean', group: 'structure', default: false },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Strawberry Cream Hero',
            values: { flavor: 'strawberry', accentColor: '', frostingLayers: 3, hasTopperAndPlate: true, hasBirthdayCandle: false, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Mini Cocoa Bite',
            values: { flavor: 'chocolate', accentColor: '', frostingLayers: 2, hasTopperAndPlate: false, hasBirthdayCandle: false, nightMode: false, scale: 0.80 }
        },
        grand_max: {
            label: 'Grand Matcha Celebration',
            values: { flavor: 'matcha', accentColor: '', frostingLayers: 4, hasTopperAndPlate: true, hasBirthdayCandle: true, nightMode: false, scale: 1.22 }
        },
        night_or_state: {
            label: 'Candlelit Berry Wish',
            values: { flavor: 'blueberry', accentColor: '#FF9E2C', frostingLayers: 3, hasTopperAndPlate: true, hasBirthdayCandle: true, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Tall Double-Choco Swirl',
            values: { flavor: 'chocolate', accentColor: '#FF4F79', frostingLayers: 4, hasTopperAndPlate: false, hasBirthdayCandle: false, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['glazed_strawberry_donut', 'layered_berry_shortcake', 'artisan_latte_mug', 'golden_butter_croissant'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout,
        inferPropVfxRoleProfile,
        makeGroup, mountPivotAtLocal,
        makeMat, makeMesh, makeCanvasDecal, mountSurfaceDecal,
        makeLatheProfile, makeRoundedBox, makeBeveledExtrude, makeTaperedTube, makeSmoothBlob,
        wrapRibbonOnSurface, bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const flavor = pick(options.flavor, ['strawberry', 'chocolate', 'matcha', 'blueberry'], 'strawberry');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const frostingLayers = clampInt(options.frostingLayers, 2, 4, 3);
    const hasTopperAndPlate = options.hasTopperAndPlate !== undefined ? Boolean(options.hasTopperAndPlate) : true;
    const hasBirthdayCandle = options.hasBirthdayCandle !== undefined ? Boolean(options.hasBirthdayCandle) : false;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ flavor, accentColor, frostingLayers, hasTopperAndPlate, hasBirthdayCandle, nightMode, scale: S });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags
    });

    const PALETTES = {
        strawberry: {
            sponge: '#E3B073', frosting: '#FFB6C9', glaze: '#D93256', liner: '#FFF1E0',
            linerRib: '#F2C6B8', plate: '#FFF8F0', sprinkleA: '#FFD166', sprinkleB: '#5CC8FF',
            cherry: '#C91E3A', wafer: '#C78A4E', candle: '#FFF5E4', candleStripe: '#FF5C8A'
        },
        chocolate: {
            sponge: '#6B3E26', frosting: '#8C5233', glaze: '#3B1E12', liner: '#F3DFC1',
            linerRib: '#C89B6E', plate: '#FAF2E6', sprinkleA: '#FFB703', sprinkleB: '#FF6B9D',
            cherry: '#B5172E', wafer: '#9E6234', candle: '#FFE8C2', candleStripe: '#E63946'
        },
        matcha: {
            sponge: '#C8A96B', frosting: '#9CCB72', glaze: '#4F7A32', liner: '#F7F3E3',
            linerRib: '#C7D9A7', plate: '#F4F7F0', sprinkleA: '#FFF3B0', sprinkleB: '#FF8FA3',
            cherry: '#C92A42', wafer: '#B57B45', candle: '#F9F5E3', candleStripe: '#6A994E'
        },
        blueberry: {
            sponge: '#DFB67E', frosting: '#A6B1F5', glaze: '#4B50B8', liner: '#EEF2FF',
            linerRib: '#B9C4F0', plate: '#F5F7FF', sprinkleA: '#FFE066', sprinkleB: '#FF7AA2',
            cherry: '#6E2594', wafer: '#C48A52', candle: '#F2F4FF', candleStripe: '#5E60CE'
        }
    };
    const pal = PALETTES[flavor] || PALETTES.strawberry;
    const glazeHex = resolveHex(accentColor, pal.glaze);
    const flameHex = resolveHex(accentColor, '#FF9E2C');

    const L = strictLayout({
        S,
        frostingLayers,
        hasTopperAndPlate,
        hasBirthdayCandle,
        rPlate: 0.215 * S,
        plateH: 0.026 * S,
        cupBaseY: hasTopperAndPlate ? 0.012 * S : 0.0,
        rCupBot: 0.110 * S,
        rCupTop: 0.150 * S,
        cupH: 0.132 * S,
        rCake: 0.145 * S,
        cakeDomeH: 0.044 * S,
        rFrostBase: 0.148 * S,
        frostH: (0.092 + (frostingLayers - 2) * 0.036) * S,
        rCherry: 0.031 * S,
        rMedallion: 0.036 * S,
        medallionThick: 0.010 * S,
        rCandle: 0.013 * S,
        candleH: 0.115 * S
    });
    const cupTopY = L.cupBaseY + L.cupH;
    const frostBaseY = cupTopY + 0.012 * S;
    const frostTopY = frostBaseY + L.frostH;

    const matSponge = makeMat('mat_cupcake_sponge', 'organic_skin', {
        color: pal.sponge, roughness: 0.84, metalness: 0.0, aoMode: 'warm', microKind: 'cork'
    });
    const matLiner = makeMat('mat_cupcake_liner', 'cloth_accent', {
        color: pal.liner, roughness: 0.78, metalness: 0.0, aoMode: 'warm', microKind: 'cloth_fold'
    });
    const matLinerRib = makeMat('mat_cupcake_liner_rib', 'cloth_accent', {
        color: pal.linerRib, roughness: 0.76, metalness: 0.0, aoMode: 'warm'
    });
    const matFrosting = makeMat('mat_cupcake_frosting', 'primary_surface', {
        color: pal.frosting, roughness: 0.42, metalness: 0.02, aoMode: 'warm'
    });
    const matGlaze = makeMat('mat_cupcake_glaze', 'organic_skin', {
        color: glazeHex, roughness: 0.12, metalness: 0.05, aoMode: 'warm'
    });
    const matCherry = makeMat('mat_cupcake_cherry', 'organic_skin', {
        color: pal.cherry, roughness: 0.10, metalness: 0.06, aoMode: 'warm'
    });
    const matPlate = makeMat('mat_cupcake_plate', 'secondary_trim', {
        color: pal.plate, roughness: 0.18, metalness: 0.04
    });
    const matGold = makeMat('mat_cupcake_gold', 'metal_hardware', {
        color: '#D4A24C', roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88
    });
    const matWafer = makeMat('mat_cupcake_wafer', 'wood_natural', {
        color: pal.wafer, roughness: 0.72, metalness: 0.0, microKind: 'woven_basket'
    });
    const matChocoDark = makeMat('mat_cupcake_choco_dark', 'secondary_trim', {
        color: '#462618', roughness: 0.34, metalness: 0.04
    });
    const matMint = makeMat('mat_cupcake_mint', 'secondary_trim', {
        color: '#4CA65A', roughness: 0.48, metalness: 0.0, aoMode: 'warm'
    });
    const matSprinkleA = makeMat('mat_cupcake_sprinkle_a', 'cloth_accent', {
        color: pal.sprinkleA, roughness: 0.22, metalness: 0.04
    });
    const matSprinkleB = makeMat('mat_cupcake_sprinkle_b', 'cloth_accent', {
        color: pal.sprinkleB, roughness: 0.22, metalness: 0.04
    });
    const matCandle = makeMat('mat_cupcake_candle', 'secondary_trim', {
        color: pal.candle, roughness: 0.44, metalness: 0.0
    });
    const matCandleStripe = makeMat('mat_cupcake_candle_stripe', 'cloth_accent', {
        color: pal.candleStripe, roughness: 0.38, metalness: 0.02
    });
    const matWick = makeMat('mat_cupcake_wick', 'secondary_trim', {
        color: '#2B2624', roughness: 0.90, metalness: 0.0
    });
    const matFlame = makeMat('mat_cupcake_flame', 'emissive_core', {
        color: '#FFF2B2', roughness: 0.14, metalness: 0.0,
        emissive: flameHex, emissiveIntensity: nightMode ? 1.65 : 0.65,
        dayEmissive: flameHex, dayEmissiveIntensity: 0.65,
        nightEmissive: flameHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });

    const matBadgeDecal = makeCanvasDecal('mat_cupcake_badge_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5, cy = h * 0.5, r = w * 0.46;
        ctx.fillStyle = '#4A2818';
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#E5B95C';
        ctx.lineWidth = w * 0.05;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.86, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = '#FFE4A3';
        ctx.font = `bold ${Math.round(w * 0.24)}px serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('BAKERY', cx, cy - h * 0.06, w * 0.66);
        ctx.font = `bold ${Math.round(w * 0.16)}px sans-serif`;
        ctx.fillText('★ 1928 ★', cx, cy + h * 0.17, w * 0.60);
    }, { size: 256, clipCircle: true, roughness: 0.26, metalness: 0.35 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.flavor] || PALETTES.strawberry;
        const gHex = rHex(applied.accentColor, p.glaze);
        const fHex = rHex(applied.accentColor, '#FF9E2C');
        if (matByName.mat_cupcake_sponge) matByName.mat_cupcake_sponge.color.set(p.sponge);
        if (matByName.mat_cupcake_frosting) matByName.mat_cupcake_frosting.color.set(p.frosting);
        if (matByName.mat_cupcake_glaze) matByName.mat_cupcake_glaze.color.set(gHex);
        if (matByName.mat_cupcake_liner) matByName.mat_cupcake_liner.color.set(p.liner);
        if (matByName.mat_cupcake_liner_rib) matByName.mat_cupcake_liner_rib.color.set(p.linerRib);
        if (matByName.mat_cupcake_plate) matByName.mat_cupcake_plate.color.set(p.plate);
        if (matByName.mat_cupcake_cherry) matByName.mat_cupcake_cherry.color.set(p.cherry);
        if (matByName.mat_cupcake_wafer) matByName.mat_cupcake_wafer.color.set(p.wafer);
        if (matByName.mat_cupcake_sprinkle_a) matByName.mat_cupcake_sprinkle_a.color.set(p.sprinkleA);
        if (matByName.mat_cupcake_sprinkle_b) matByName.mat_cupcake_sprinkle_b.color.set(p.sprinkleB);
        if (matByName.mat_cupcake_candle) matByName.mat_cupcake_candle.color.set(p.candle);
        if (matByName.mat_cupcake_candle_stripe) matByName.mat_cupcake_candle_stripe.color.set(p.candleStripe);
        if (matByName.mat_cupcake_flame) {
            setDayEmissive(matByName.mat_cupcake_flame, fHex, 0.65);
            setNightEmissive(matByName.mat_cupcake_flame, fHex, 1.65);
        }
    });

    // --- 1. Optional Porcelain Saucer Plate ---
    let plateMesh = null;
    if (L.hasTopperAndPlate) {
        const plateGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0],
            [L.rPlate * 0.62, 0],
            [L.rPlate * 0.72, L.plateH * 0.30],
            [L.rPlate * 0.96, L.plateH * 0.82],
            [L.rPlate, L.plateH],
            [L.rPlate * 0.94, L.plateH],
            [L.rPlate * 0.66, L.plateH * 0.56],
            [0, L.plateH * 0.54]
        ], 24));
        plateMesh = markNamedPart(makeMesh('cupcake_plate', plateGeo, matPlate));
        animGroup.add(plateMesh);
        plateGeo.dispose();

        const plateRimGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [L.rPlate * 0.945, L.plateH * 0.88],
            [L.rPlate * 1.012, L.plateH * 0.92],
            [L.rPlate * 1.012, L.plateH * 1.05],
            [L.rPlate * 0.945, L.plateH * 1.05]
        ], 24));
        animGroup.add(makeMesh('cupcake_plate_gold_rim', plateRimGeo, matGold));
        plateRimGeo.dispose();
    }

    // --- 2. Fluted Paper Cupcake Liner ---
    const linerGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.cupBaseY],
        [L.rCupBot * 0.96, L.cupBaseY],
        [L.rCupBot, L.cupBaseY + 0.010 * S],
        [L.rCupTop * 0.98, cupTopY - 0.008 * S],
        [L.rCupTop * 1.02, cupTopY],
        [L.rCupTop * 0.92, cupTopY],
        [0, cupTopY - 0.010 * S]
    ], 22));
    animGroup.add(markNamedPart(makeMesh('cupcake_liner_body', linerGeo, matLiner)));
    linerGeo.dispose();

    const linerRimGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rCupTop * 0.95, cupTopY - 0.012 * S],
        [L.rCupTop * 1.045, cupTopY - 0.005 * S],
        [L.rCupTop * 1.045, cupTopY + 0.006 * S],
        [L.rCupTop * 0.94, cupTopY + 0.004 * S]
    ], 22));
    animGroup.add(makeMesh('cupcake_liner_rim', linerRimGeo, matLinerRib));
    linerRimGeo.dispose();

    const pleatCount = 12;
    for (let i = 0; i < pleatCount; i++) {
        const ang = (i / pleatCount) * Math.PI * 2;
        const c = Math.cos(ang), s = Math.sin(ang);
        const pPts = [
            [c * (L.rCupBot + 0.001 * S), L.cupBaseY + 0.008 * S, s * (L.rCupBot + 0.001 * S)],
            [c * ((L.rCupBot + L.rCupTop) * 0.5 + 0.003 * S), L.cupBaseY + L.cupH * 0.52, s * ((L.rCupBot + L.rCupTop) * 0.5 + 0.003 * S)],
            [c * (L.rCupTop + 0.004 * S), cupTopY - 0.003 * S, s * (L.rCupTop + 0.004 * S)]
        ];
        const pleatGeo = makeTaperedTube(pPts, [0.008 * S, 0.010 * S, 0.011 * S], 6, 6, { profile: 'd_trim' });
        animGroup.add(makeMesh(`cupcake_liner_pleat_${i + 1}`, pleatGeo, i % 2 === 0 ? matLinerRib : matLiner));
        pleatGeo.dispose();
    }

    // --- 3. Baked Sponge Cake Dome ---
    const spongeGeo = makeSmoothBlob(L.rCake, {
        wSeg: 18, hSeg: 12, amp: 0.035, freq: 3.2,
        scaleX: 1.0, scaleY: 0.44, scaleZ: 1.0, seed: 19
    });
    const spongeMesh = markNamedPart(makeMesh('cupcake_sponge_dome', spongeGeo, matSponge));
    spongeMesh.position.set(0, cupTopY + 0.004 * S, 0);
    animGroup.add(spongeMesh);
    spongeGeo.dispose();

    // --- 4. Tiered & Helical Piped Buttercream Frosting ---
    const evalFrostR = (u) => {
        const t = Math.max(0, Math.min(1, u));
        const baseTaper = Math.pow(1 - t, 0.72);
        const ripple = 1 + 0.085 * Math.sin(t * L.frostingLayers * Math.PI * 2);
        return Math.max(0.010 * S, L.rFrostBase * baseTaper * ripple);
    };

    const frostProfile = [[0, frostBaseY - 0.014 * S]];
    const frostSteps = 14;
    for (let k = 0; k <= frostSteps; k++) {
        const u = k / frostSteps;
        const y = frostBaseY - 0.006 * S + u * (L.frostH + 0.004 * S);
        const r = k === frostSteps ? 0.0 : evalFrostR(u) * (k === 0 ? 0.94 : 1.0);
        frostProfile.push([r, y]);
    }
    const frostBodyGeo = makeLatheProfile(frostProfile, 22);
    animGroup.add(markNamedPart(makeMesh('cupcake_frosting_body', frostBodyGeo, matFrosting)));
    frostBodyGeo.dispose();

    const swirlPts = [];
    const swirlRadii = [];
    const swirlTurns = L.frostingLayers * 0.88;
    const swirlSamples = 26;
    for (let k = 0; k <= swirlSamples; k++) {
        const u = k / swirlSamples;
        const ang = u * swirlTurns * Math.PI * 2;
        const r = evalFrostR(u) * 0.88 * (1 - u * 0.12);
        const y = frostBaseY + 0.012 * S + u * (L.frostH - 0.016 * S);
        swirlPts.push([Math.cos(ang) * r, y, Math.sin(ang) * r]);
        swirlRadii.push((0.032 * (1 - u * 0.62) + 0.008) * S);
    }
    const swirlGeo = makeTaperedTube(swirlPts, swirlRadii, 24, 10, { profile: 'round' });
    animGroup.add(markNamedPart(makeMesh('cupcake_frosting_swirl', swirlGeo, matFrosting)));
    swirlGeo.dispose();

    const peakPts = [
        [0, frostTopY - 0.020 * S, 0],
        [0.006 * S, frostTopY + 0.008 * S, 0.004 * S],
        [0.018 * S, frostTopY + 0.022 * S, 0.012 * S]
    ];
    const peakGeo = makeTaperedTube(peakPts, [0.022 * S, 0.013 * S, 0.004 * S], 8, 8, { profile: 'round' });
    animGroup.add(makeMesh('cupcake_frosting_peak', peakGeo, matFrosting));
    peakGeo.dispose();

    // --- 5. Glossy Glaze Drips Around Frosting Collar ---
    const dripCount = 6;
    for (let i = 0; i < dripCount; i++) {
        const ang = (i / dripCount) * Math.PI * 2 + 0.28;
        const c = Math.cos(ang), s = Math.sin(ang);
        const dropLen = (0.026 + (i % 3) * 0.011) * S;
        const rStart = L.rFrostBase * 0.90;
        const rEnd = L.rCupTop * 0.99;
        const dPts = [
            [c * rStart, frostBaseY + 0.034 * S, s * rStart],
            [c * (rStart + 0.012 * S), frostBaseY + 0.010 * S, s * (rStart + 0.012 * S)],
            [c * rEnd, frostBaseY - dropLen, s * rEnd]
        ];
        const dripGeo = makeTaperedTube(dPts, [0.013 * S, 0.011 * S, 0.015 * S], 8, 8, { profile: 'round' });
        animGroup.add(makeMesh(`cupcake_glaze_drip_${i + 1}`, dripGeo, matGlaze));
        dripGeo.dispose();
    }

    // --- 6. Candy Sprinkles Distributed 360 Degrees ---
    const sprinkleGeo = makeRoundedBox(0.022 * S, 0.007 * S, 0.007 * S, 0.003 * S, 1, 2.2);
    const sprinkleCount = 10;
    for (let i = 0; i < sprinkleCount; i++) {
        const u = 0.22 + (i % 4) * 0.16;
        const ang = (i / sprinkleCount) * Math.PI * 2 + 0.18;
        const rSurf = evalFrostR(u) + 0.006 * S;
        const sp = makeMesh(`cupcake_sprinkle_${i + 1}`, sprinkleGeo, i % 2 === 0 ? matSprinkleA : matSprinkleB);
        sp.position.set(Math.cos(ang) * rSurf, frostBaseY + u * L.frostH, Math.sin(ang) * rSurf);
        sp.rotation.set(
            (rand() - 0.5) * 0.65,
            -ang + Math.PI * 0.5 + (rand() - 0.5) * 0.5,
            (rand() - 0.5) * 0.75
        );
        animGroup.add(sp);
    }
    sprinkleGeo.dispose();

    // --- 7. Optional Hero Toppers (Cherry, Wafer Roll, Mint Leaves & Bakery Medallion) ---
    if (L.hasTopperAndPlate) {
        const cherryX = L.hasBirthdayCandle ? 0.048 * S : 0.0;
        const cherryY = L.hasBirthdayCandle ? frostTopY - 0.012 * S : frostTopY + L.rCherry * 0.52;
        const cherryZ = L.hasBirthdayCandle ? 0.042 * S : 0.0;

        const cherryGeo = makeSmoothBlob(L.rCherry, {
            wSeg: 14, hSeg: 10, amp: 0.04, freq: 2.0,
            scaleX: 1.04, scaleY: 0.94, scaleZ: 1.04, seed: 7
        });
        const cherryMesh = markNamedPart(makeMesh('cupcake_cherry', cherryGeo, matCherry));
        cherryMesh.position.set(cherryX, cherryY, cherryZ);
        animGroup.add(cherryMesh);
        cherryGeo.dispose();

        const stemPts = [
            [cherryX, cherryY + L.rCherry * 0.75, cherryZ],
            [cherryX + 0.010 * S, cherryY + L.rCherry * 1.55, cherryZ - 0.008 * S],
            [cherryX + 0.032 * S, cherryY + L.rCherry * 2.05, cherryZ - 0.018 * S]
        ];
        const stemGeo = makeTaperedTube(stemPts, [0.004 * S, 0.003 * S, 0.0045 * S], 8, 6, { profile: 'round' });
        animGroup.add(makeMesh('cupcake_cherry_stem', stemGeo, matMint));
        stemGeo.dispose();

        // Asymmetric Wafer Biscuit Roll tucked into rear-left frosting shoulder
        const waferGroup = makeGroup('cupcake_wafer_group');
        waferGroup.position.set(-0.062 * S, frostBaseY + L.frostH * 0.62, -0.040 * S);
        waferGroup.rotation.set(-0.26, 0.42, 0.48);
        animGroup.add(waferGroup);

        const waferGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, -0.032 * S], [0.017 * S, -0.032 * S],
            [0.018 * S, 0.072 * S], [0, 0.072 * S]
        ], 14));
        waferGroup.add(markNamedPart(makeMesh('cupcake_wafer_roll', waferGeo, matWafer)));
        waferGeo.dispose();

        const waferStripeGeo = wrapRibbonOnSurface(0.0185 * S, -0.022 * S, 0.066 * S, {
            turns: 1.6, samples: 24, thickness: 0.0035 * S, width: 0.007 * S, embed: 0.001 * S
        });
        waferGroup.add(makeMesh('cupcake_wafer_stripe', waferStripeGeo, matChocoDark));
        waferStripeGeo.dispose();

        // Twin Sculpted Mint Leaves
        const leafPts = [
            [0, 0], [0.014 * S, 0.012 * S], [0.016 * S, 0.030 * S],
            [0, 0.048 * S], [-0.016 * S, 0.030 * S], [-0.014 * S, 0.012 * S]
        ];
        const leafGeo = makeBeveledExtrude(leafPts, 0.005 * S, 0.0018 * S, { axis: 'y', cornerRadius: 0.004 * S });
        for (const [idx, lx, ly, lz, rx, ry, rz] of [
            [1, -0.044, 0.80, 0.046, 0.35, -0.65, 0.25],
            [2, -0.022, 0.84, 0.056, 0.48, -0.15, -0.18]
        ]) {
            const leaf = makeMesh(`cupcake_mint_leaf_${idx}`, leafGeo, matMint);
            leaf.position.set(lx * S, frostBaseY + L.frostH * ly, lz * S);
            leaf.rotation.set(rx, ry, rz);
            animGroup.add(leaf);
        }
        leafGeo.dispose();

        // Chocolate Bakery Medallion with 256px Circular Gold-Foil Decal
        const medalGroup = makeGroup('cupcake_medallion_group');
        medalGroup.position.set(0.056 * S, frostBaseY + L.frostH * 0.46, 0.078 * S);
        medalGroup.rotation.set(-0.22, 0.46, -0.14);
        animGroup.add(medalGroup);

        const circlePts = [];
        for (let k = 0; k < 16; k++) {
            const a = (k / 16) * Math.PI * 2;
            circlePts.push([Math.cos(a) * L.rMedallion, Math.sin(a) * L.rMedallion]);
        }
        const medalGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(circlePts, L.medallionThick, 0.002 * S, { axis: 'z' }));
        const medalMesh = markNamedPart(makeMesh('cupcake_choco_medallion', medalGeo, matChocoDark));
        medalGroup.add(medalMesh);
        medalGeo.dispose();

        mountSurfaceDecal('cupcake_bakery_badge', medalMesh, matBadgeDecal, [L.rMedallion * 1.72, L.rMedallion * 1.72], {
            face: '+z', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: medalGroup
        });
    }

    // --- 8. Optional Birthday Candle + Emissive Flame Core ---
    if (L.hasBirthdayCandle) {
        const candleBaseY = frostTopY - 0.028 * S;
        const holderGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, candleBaseY], [L.rCandle * 1.65, candleBaseY],
            [L.rCandle * 1.45, candleBaseY + 0.018 * S], [0, candleBaseY + 0.018 * S]
        ], 14));
        animGroup.add(makeMesh('cupcake_candle_holder', holderGeo, matGold));
        holderGeo.dispose();

        const candleGeo = makeLatheProfile([
            [0, candleBaseY + 0.006 * S], [L.rCandle, candleBaseY + 0.006 * S],
            [L.rCandle * 0.96, candleBaseY + L.candleH], [0, candleBaseY + L.candleH]
        ], 14);
        animGroup.add(markNamedPart(makeMesh('cupcake_candle_body', candleGeo, matCandle)));
        candleGeo.dispose();

        const stripeGeo = wrapRibbonOnSurface(L.rCandle * 1.02, candleBaseY + 0.018 * S, candleBaseY + L.candleH - 0.008 * S, {
            turns: 2.2, samples: 28, thickness: 0.0026 * S, width: 0.008 * S, embed: 0.0008 * S
        });
        animGroup.add(makeMesh('cupcake_candle_stripe', stripeGeo, matCandleStripe));
        stripeGeo.dispose();

        const wickGeo = makeLatheProfile([
            [0, candleBaseY + L.candleH - 0.004 * S], [0.0022 * S, candleBaseY + L.candleH - 0.004 * S],
            [0.0018 * S, candleBaseY + L.candleH + 0.014 * S], [0, candleBaseY + L.candleH + 0.014 * S]
        ], 8);
        animGroup.add(makeMesh('cupcake_candle_wick', wickGeo, matWick));
        wickGeo.dispose();

        const flameBaseY = candleBaseY + L.candleH + 0.010 * S;
        const corePivot = mountPivotAtLocal('core_pivot', animGroup, [0, flameBaseY, 0], {
            role: 'energy_core', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
            idleMotion: {
                spinRpm: 0, spinAxis: 'y',
                bobAmpMeters: 0.004 * S, bobHz: roleProfile.idleMotion?.bobHz || 2.0
            }
        });
        const flameGeo = makeLatheProfile([
            [0, 0], [0.010 * S, 0.008 * S], [0.013 * S, 0.020 * S],
            [0.007 * S, 0.036 * S], [0, 0.048 * S]
        ], 12);
        corePivot.add(markNamedPart(makeMesh('cupcake_candle_flame', flameGeo, matFlame, false)));
        flameGeo.dispose();
    }

    addSocket('pickup_center', animGroup, [0, L.cupBaseY + L.cupH * 0.85, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_cupcake_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'pickup' });
    if (plateMesh) {
        addAutoCollider(plateMesh, { name: 'col_cupcake_plate', type: 'box', parentNode: animGroup, layer: 'pickup' });
    }

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom', rigMetrics: {}
    });
}