// Asset: gondola_retail_shelf | Pack: retail_shop | OpenPoly3D V1.0 Recipe
// Commercial aisle gondola shelving with cantilevered decks, price rails, aisle header signage, and stylized retail stock.

export const meta = {
    id: 'gondola_retail_shelf',
    name: 'Gondola Retail Shelf',
    pack: 'retail_shop',
    archetype: 'ergonomic_furniture',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.85, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['retail_display', 'surface_placement', 'aisle_signage'],
    sceneTags: ['gondola', 'shelf', 'retail', 'supermarket', 'shop', 'display', 'furniture', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'supermarket_white', options: ['supermarket_white', 'boutique_charcoal', 'organic_oak'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        widthSpan: { type: 'number', group: 'proportion', default: 1.20, min: 0.90, max: 1.50, step: 0.15 },
        shelfTiers: { type: 'integer', group: 'structure', default: 4, min: 3, max: 5, step: 1 },
        doubleSided: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Supermarket Island Gondola', values: { colorway: 'supermarket_white', accentColor: '', widthSpan: 1.20, shelfTiers: 4, doubleSided: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Wall Gondola', values: { colorway: 'supermarket_white', accentColor: '', widthSpan: 0.90, shelfTiers: 3, doubleSided: false, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Grand 5-Tier Boutique', values: { colorway: 'boutique_charcoal', accentColor: '', widthSpan: 1.50, shelfTiers: 5, doubleSided: true, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Late-Night Convenience', values: { colorway: 'boutique_charcoal', accentColor: '#00E5FF', widthSpan: 1.35, shelfTiers: 4, doubleSided: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Organic Oak Wall Display', values: { colorway: 'organic_oak', accentColor: '#FF9E2C', widthSpan: 1.20, shelfTiers: 4, doubleSided: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['retail_checkout_counter', 'refrigerated_beverage_cooler', 'shopping_basket_stack', 'promo_endcap_display'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, rand, strictLayout, lodSeg,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeCanvasDecal, mountSurfaceDecal, makeStrutBetween,
        makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['supermarket_white', 'boutique_charcoal', 'organic_oak'], 'supermarket_white');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const widthSpan = clamp(options.widthSpan, 0.90, 1.50, 1.20);
    const shelfTiers = clampInt(options.shelfTiers, 3, 5, 4);
    const doubleSided = options.doubleSided !== undefined ? Boolean(options.doubleSided) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, widthSpan, shelfTiers, doubleSided, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: 'ergonomic_furniture', sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        supermarket_white: {
            body: '#EEF2F5', spine: '#DCE3EA', metal: '#B8C4D0', trim: '#C93B4B',
            rubber: '#2E333B', wood: '#B98958', boxA: '#2F6FD6', boxB: '#E2A03F',
            bottle: '#3B8C5A', glow: '#FFF2C2', signBg: '#1F3B6E', signInk: '#FFF6E5'
        },
        boutique_charcoal: {
            body: '#3C434E', spine: '#2D333C', metal: '#9AA6B4', trim: '#D4A24C',
            rubber: '#1E2228', wood: '#8C6239', boxA: '#C93B4B', boxB: '#3B8C5A',
            bottle: '#2F6FD6', glow: '#00E5FF', signBg: '#1D222A', signInk: '#F6E8C8'
        },
        organic_oak: {
            body: '#C6996B', spine: '#EDE4D3', metal: '#4A525D', trim: '#3B8C5A',
            rubber: '#34302C', wood: '#8E5E35', boxA: '#D97B38', boxB: '#4F8B57',
            bottle: '#C93B4B', glow: '#FF9E2C', signBg: '#2A593B', signInk: '#FFF8EA'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.supermarket_white;
    const accentHex = resolveHex(accentColor, pal.trim);
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        shelfTiers,
        doubleSided,
        totalW: widthSpan * S,
        totalH: (1.56 + (shelfTiers - 4) * 0.14) * S,
        footH: 0.036 * S,
        baseH: 0.155 * S,
        spineThick: 0.068 * S,
        uprightW: 0.056 * S,
        uprightD: 0.076 * S,
        baseDeckD: 0.36 * S,
        upperShelfD: 0.27 * S,
        shelfThick: 0.032 * S,
        railH: 0.036 * S,
        railD: 0.016 * S,
        headerH: 0.19 * S,
        headerD: 0.095 * S,
        headerGap: 0.055 * S,
        bracketDrop: 0.095 * S,
        rFoot: 0.024 * S,
        rStanchion: 0.014 * S,
        rBottle: 0.032 * S,
        rCan: 0.028 * S
    });

    const smoothVal = roleProfile.smoothness || 2.45;
    const isOak = colorway === 'organic_oak';

    const matBody = makeMat('mat_gondola_body', isOak ? 'wood_natural' : 'primary_surface', {
        color: pal.body,
        roughness: isOak ? 0.72 : 0.42,
        metalness: isOak ? 0.02 : 0.08,
        microKind: isOak ? 'wood' : 'panel_lines',
        weathering: roleProfile.weatheringPreset
    });
    const matSpine = makeMat('mat_gondola_spine', 'primary_surface', {
        color: pal.spine,
        roughness: 0.54,
        metalness: 0.06,
        microKind: 'panel_lines'
    });
    const matMetal = makeMat('mat_gondola_metal', 'metal_hardware', {
        color: pal.metal,
        roughness: 0.26,
        metalness: 0.56,
        hdrMetalness: 0.88
    });
    const matTrim = makeMat('mat_gondola_trim', 'secondary_trim', {
        color: accentHex,
        roughness: 0.36,
        metalness: 0.12
    });
    const matRubber = makeMat('mat_gondola_rubber', 'secondary_trim', {
        color: pal.rubber,
        roughness: 0.86,
        metalness: 0.02,
        microKind: 'rubber'
    });
    const matBasket = makeMat('mat_gondola_basket', 'wood_natural', {
        color: pal.wood,
        roughness: 0.78,
        metalness: 0.02,
        microKind: 'woven_basket'
    });
    const matBoxA = makeMat('mat_stock_box_a', 'cloth_accent', {
        color: pal.boxA,
        roughness: 0.68,
        metalness: 0.02
    });
    const matBoxB = makeMat('mat_stock_box_b', 'cloth_accent', {
        color: pal.boxB,
        roughness: 0.68,
        metalness: 0.02
    });
    const matBottle = makeMat('mat_stock_bottle', 'glass_clear', {
        color: pal.bottle,
        roughness: 0.12,
        metalness: 0.10,
        clearcoat: 0.65
    });
    const matCap = makeMat('mat_stock_cap', 'secondary_trim', {
        color: '#FFF6E5',
        roughness: 0.42,
        metalness: 0.04
    });
    const matGlow = makeMat('mat_gondola_led', 'emissive_core', {
        color: glowHex,
        roughness: 0.14,
        metalness: 0.04,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.55 : 0.20,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.20,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    const matHeaderDecal = makeCanvasDecal('mat_header_sign_decal', (ctx, w, h) => {
        ctx.fillStyle = pal.signBg;
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = accentHex;
        ctx.fillRect(0, 0, w, Math.round(h * 0.16));
        ctx.fillRect(0, Math.round(h * 0.86), w, Math.round(h * 0.14));
        ctx.fillStyle = pal.signInk;
        ctx.font = 'bold 54px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('AISLE 04 · MARKET', w * 0.5, h * 0.44, w * 0.86);
        ctx.font = 'bold 26px sans-serif';
        ctx.fillStyle = '#D8E6F2';
        ctx.fillText('DAILY ESSENTIALS & PANTRY', w * 0.5, h * 0.72, w * 0.84);
    }, { width: 512, height: 160, roughness: 0.34, metalness: 0.04, transparent: false });

    const matPriceDecal = makeCanvasDecal('mat_price_strip_decal', (ctx, w, h) => {
        ctx.fillStyle = '#FFFDF7';
        ctx.fillRect(0, 0, w, h);
        const tagCount = 5;
        const slotW = w / tagCount;
        const prices = ['$2.99', '$4.50', '$1.95', '$3.40', '$5.25'];
        for (let i = 0; i < tagCount; i++) {
            const x0 = Math.round(i * slotW + 6);
            const tw = Math.round(slotW - 12);
            ctx.fillStyle = i % 2 === 0 ? accentHex : '#2E333B';
            ctx.fillRect(x0, 4, tw, Math.round(h * 0.24));
            ctx.fillStyle = '#1D222A';
            ctx.font = 'bold 28px sans-serif';
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.fillText(prices[i], x0 + tw * 0.5, h * 0.64, tw * 0.88);
        }
    }, { width: 512, height: 64, roughness: 0.44, metalness: 0.02, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.supermarket_white;
        const aHex = rHex(applied.accentColor, p.trim);
        const gHex = rHex(applied.accentColor, p.glow);
        if (matByName.mat_gondola_body) matByName.mat_gondola_body.color.set(p.body);
        if (matByName.mat_gondola_spine) matByName.mat_gondola_spine.color.set(p.spine);
        if (matByName.mat_gondola_metal) matByName.mat_gondola_metal.color.set(p.metal);
        if (matByName.mat_gondola_trim) matByName.mat_gondola_trim.color.set(aHex);
        if (matByName.mat_gondola_rubber) matByName.mat_gondola_rubber.color.set(p.rubber);
        if (matByName.mat_gondola_basket) matByName.mat_gondola_basket.color.set(p.wood);
        if (matByName.mat_stock_box_a) matByName.mat_stock_box_a.color.set(p.boxA);
        if (matByName.mat_stock_box_b) matByName.mat_stock_box_b.color.set(p.boxB);
        if (matByName.mat_stock_bottle) matByName.mat_stock_bottle.color.set(p.bottle);
        if (matByName.mat_gondola_led) {
            matByName.mat_gondola_led.color.set(gHex);
            setDayEmissive(matByName.mat_gondola_led, gHex, 0.20);
            setNightEmissive(matByName.mat_gondola_led, gHex, 1.55);
        }
    });

    const frontDepth = L.baseDeckD;
    const backDepth = L.doubleSided ? L.baseDeckD : 0.095 * S;
    const baseTotalD = L.spineThick + frontDepth + backDepth;
    const baseCenterZ = (frontDepth - backDepth) * 0.5;
    const shelfSpanW = L.totalW - L.uprightW * 2 - 0.012 * S;
    const uprightX = L.totalW * 0.5 - L.uprightW * 0.5;

    // 1. Base Plinth, Recessed Rubber Kickplate & Leveling Feet
    const footGeo = makeLatheProfile([
        [0, 0], [L.rFoot, 0], [L.rFoot * 0.94, L.footH * 0.45],
        [L.rFoot * 0.58, L.footH * 0.65], [L.rFoot * 0.58, L.footH + 0.016 * S], [0, L.footH + 0.016 * S]
    ], lodSeg(10, 8));
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const foot = makeMesh(`gondola_foot_${tag}`, footGeo, matRubber);
            const fx = sx * (L.totalW * 0.5 - 0.075 * S);
            const fz = baseCenterZ + sz * (baseTotalD * 0.5 - 0.075 * S);
            foot.position.set(fx, 0, fz);
            animGroup.add(foot);
        }
    }
    footGeo.dispose();

    const kickH = L.baseH - L.footH - L.shelfThick;
    const kickplate = markNamedPart(makeMesh(
        'gondola_base_kickplate',
        makeRoundedBox(L.totalW - 0.036 * S, kickH + 0.014 * S, baseTotalD - 0.032 * S, 0.012 * S, 2, smoothVal),
        matRubber
    ));
    kickplate.position.set(0, L.footH + kickH * 0.5, baseCenterZ);
    animGroup.add(kickplate);

    const baseDeck = markNamedPart(makeMesh(
        'gondola_base_deck',
        bakeConvexEdgeHighlight(makeRoundedBox(L.totalW, L.shelfThick, baseTotalD, 0.010 * S, 2, smoothVal)),
        matBody
    ));
    baseDeck.position.set(0, L.baseH - L.shelfThick * 0.5, baseCenterZ);
    animGroup.add(baseDeck);

    // 2. Twin Upright Columns, Slotted Tracks, Side Cheeks & Central Pegboard Spine
    const spineH = L.totalH - L.baseH;
    const spineMidY = L.baseH + spineH * 0.5;

    for (const sx of [-1, 1]) {
        const sideTag = sx > 0 ? 'l' : 'r';
        const upright = markNamedPart(makeMesh(
            `gondola_upright_${sideTag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(L.uprightW, L.totalH - L.footH, L.uprightD, 0.010 * S, 2, smoothVal)),
            matMetal
        ));
        upright.position.set(sx * uprightX, L.footH + (L.totalH - L.footH) * 0.5, 0);
        animGroup.add(upright);

        const cap = makeMesh(
            `gondola_upright_cap_${sideTag}`,
            makeRoundedBox(L.uprightW + 0.012 * S, 0.024 * S, L.uprightD + 0.012 * S, 0.008 * S, 2, smoothVal),
            matTrim
        );
        cap.position.set(sx * uprightX, L.totalH + 0.008 * S, 0);
        animGroup.add(cap);

        const cheek = makeMesh(
            `gondola_side_cheek_${sideTag}`,
            makeRecessedPanel(0.026 * S, spineH - 0.08 * S, L.uprightD + 0.032 * S, 0.014 * S, 0.009 * S, 0.005 * S, { upAxis: sx > 0 ? '+x' : '-x' }),
            matBody
        );
        cheek.position.set(sx * (uprightX + L.uprightW * 0.5 + 0.004 * S), spineMidY, 0);
        animGroup.add(cheek);
    }

    const spineCore = markNamedPart(makeMesh(
        'gondola_spine_core',
        makeRoundedBox(shelfSpanW + 0.024 * S, spineH, L.spineThick * 0.54, 0.006 * S, 1, 2.5),
        matSpine
    ));
    spineCore.position.set(0, spineMidY, 0);
    animGroup.add(spineCore);

    const activeSides = L.doubleSided ? [1, -1] : [1];
    for (const sideSign of activeSides) {
        const sTag = sideSign > 0 ? 'front' : 'back';
        const pegPanel = markNamedPart(makeMesh(
            `gondola_pegboard_${sTag}`,
            makeRecessedPanel(shelfSpanW, spineH - 0.04 * S, 0.022 * S, 0.026 * S, 0.011 * S, 0.005 * S),
            matSpine
        ));
        if (sideSign < 0) pegPanel.rotation.y = Math.PI;
        pegPanel.position.set(0, spineMidY, sideSign * (L.spineThick * 0.5 - 0.006 * S));
        animGroup.add(pegPanel);

        // Horizontal slatwall accent strips inside spine
        const slatCount = 5;
        for (let i = 0; i < slatCount; i++) {
            const sy = L.baseH + (spineH / (slatCount + 1)) * (i + 1);
            const slat = makeMesh(
                `gondola_slat_${sTag}_${i}`,
                makeRoundedBox(shelfSpanW - 0.06 * S, 0.012 * S, 0.010 * S, 0.003 * S, 1, 2.5),
                matMetal
            );
            slat.position.set(0, sy, sideSign * (L.spineThick * 0.5 + 0.001 * S));
            animGroup.add(slat);
        }
    }

    // Rear structural detailing for single-sided wall gondola (prevents blank BACK 3/4)
    if (!L.doubleSided) {
        const rearPanel = markNamedPart(makeMesh(
            'gondola_rear_service_panel',
            makeRecessedPanel(shelfSpanW, spineH - 0.06 * S, 0.028 * S, 0.032 * S, 0.014 * S, 0.006 * S),
            matSpine
        ));
        rearPanel.rotation.y = Math.PI;
        rearPanel.position.set(0, spineMidY, -(L.spineThick * 0.5 + 0.006 * S));
        animGroup.add(rearPanel);

        for (const rx of [-0.28, 0, 0.28]) {
            const rib = makeMesh(
                `gondola_rear_rib_${rx < 0 ? 'r' : rx > 0 ? 'l' : 'c'}`,
                makeRoundedBox(0.032 * S, spineH - 0.14 * S, 0.020 * S, 0.006 * S, 1, 2.5),
                matMetal
            );
            rib.position.set(rx * shelfSpanW, spineMidY, -(L.spineThick * 0.5 + 0.022 * S));
            animGroup.add(rib);
        }
        const rearTie = makeMesh(
            'gondola_rear_tie_rail',
            makeRoundedBox(L.totalW - 0.08 * S, 0.036 * S, 0.024 * S, 0.006 * S, 1, 2.5),
            matMetal
        );
        rearTie.position.set(0, L.baseH + spineH * 0.72, -(L.spineThick * 0.5 + 0.028 * S));
        animGroup.add(rearTie);
    }

    // 3. Cantilevered Shelves, Extruded Brackets, Price Tag Rails & Stylized Stock
    const bracketGeo = makeBeveledExtrude([
        [0, 0],
        [L.upperShelfD - 0.032 * S, 0],
        [L.upperShelfD - 0.032 * S, -0.022 * S],
        [0.028 * S, -L.bracketDrop],
        [0, -L.bracketDrop]
    ], 0.016 * S, 0.003 * S, { axis: 'x', bevelSegments: 1 });

    const bottleGeo = makeLatheProfile([
        [0, 0], [L.rBottle, 0], [L.rBottle * 1.02, 0.095 * S],
        [L.rBottle * 0.62, 0.135 * S], [L.rBottle * 0.36, 0.165 * S],
        [L.rBottle * 0.38, 0.185 * S], [0, 0.185 * S]
    ], lodSeg(10, 8));

    const bottleCapGeo = makeLatheProfile([
        [0, 0], [L.rBottle * 0.42, 0], [L.rBottle * 0.42, 0.022 * S], [0, 0.022 * S]
    ], lodSeg(8, 6));

    const canGeo = makeLatheProfile([
        [0, 0], [L.rCan, 0], [L.rCan * 1.03, 0.012 * S],
        [L.rCan * 1.03, 0.086 * S], [L.rCan * 0.96, 0.098 * S], [0, 0.098 * S]
    ], lodSeg(10, 8));

    const upperCount = L.shelfTiers - 1;
    const topShelfY = L.totalH - 0.24 * S;
    const tierStep = (topShelfY - L.baseH) / upperCount;
    let shelfSocketIdx = 0;

    for (const sideSign of activeSides) {
        const sTag = sideSign > 0 ? 'f' : 'b';

        // Base deck price rail
        const baseRailZ = sideSign * (L.spineThick * 0.5 + L.baseDeckD + L.railD * 0.5 - 0.004 * S);
        const baseRail = makeMesh(
            `price_rail_${sTag}_0`,
            makeRoundedBox(L.totalW - 0.02 * S, L.railH, L.railD, 0.005 * S, 1, 2.5),
            matTrim
        );
        baseRail.position.set(0, L.baseH - L.shelfThick * 0.5, baseRailZ);
        animGroup.add(baseRail);
        mountSurfaceDecal(`price_decal_${sTag}_0`, baseRail, matPriceDecal, [L.totalW * 0.88, L.railH * 0.72], {
            face: sideSign > 0 ? '+z' : '-z', surfaceOffset: 0.0045, conformToSurface: 'auto'
        });

        // Base deck woven display baskets
        const basketW = Math.min(0.32 * S, shelfSpanW * 0.34);
        const basketH = 0.105 * S;
        const basketD = L.baseDeckD * 0.68;
        for (const bx of [-0.26, 0.26]) {
            const basket = makeMesh(
                `stock_basket_${sTag}_${bx < 0 ? 'r' : 'l'}`,
                makeRecessedPanel(basketW, basketH, basketD, 0.018 * S, basketH * 0.74, 0.006 * S, { upAxis: '+y' }),
                matBasket
            );
            basket.position.set(
                bx * shelfSpanW,
                L.baseH + basketH * 0.5 - 0.004 * S,
                sideSign * (L.spineThick * 0.5 + L.baseDeckD * 0.52)
            );
            basket.rotation.y = (rand() - 0.5) * 0.07;
            animGroup.add(basket);
        }

        // Upper cantilevered shelves
        for (let t = 1; t <= upperCount; t++) {
            const sy = L.baseH + tierStep * t;
            const shelfCenterZ = sideSign * (L.spineThick * 0.5 + L.upperShelfD * 0.5 - 0.008 * S);
            const shelfFrontZ = sideSign * (L.spineThick * 0.5 + L.upperShelfD - 0.008 * S);

            const deck = markNamedPart(makeMesh(
                `shelf_deck_${sTag}_${t}`,
                bakeConvexEdgeHighlight(makeRoundedBox(shelfSpanW, L.shelfThick, L.upperShelfD, 0.008 * S, 2, smoothVal)),
                matBody
            ));
            deck.position.set(0, sy - L.shelfThick * 0.5, shelfCenterZ);
            animGroup.add(deck);

            // Cantilevered bracket arms
            for (const sx of [-1, 1]) {
                const br = makeMesh(`shelf_bracket_${sTag}_${t}_${sx > 0 ? 'l' : 'r'}`, bracketGeo, matMetal);
                br.position.set(
                    sx * (shelfSpanW * 0.5 - 0.022 * S),
                    sy - L.shelfThick + 0.008 * S,
                    sideSign * (L.spineThick * 0.5 - 0.012 * S)
                );
                if (sideSign < 0) br.rotation.y = Math.PI;
                animGroup.add(br);
            }

            // Front price-tag molding rail + decal
            const rail = makeMesh(
                `price_rail_${sTag}_${t}`,
                makeRoundedBox(shelfSpanW, L.railH, L.railD, 0.005 * S, 1, 2.5),
                matTrim
            );
            rail.position.set(0, sy - L.shelfThick * 0.5, shelfFrontZ + sideSign * (L.railD * 0.5 - 0.004 * S));
            animGroup.add(rail);
            mountSurfaceDecal(`price_decal_${sTag}_${t}`, rail, matPriceDecal, [shelfSpanW * 0.90, L.railH * 0.72], {
                face: sideSign > 0 ? '+z' : '-z', surfaceOffset: 0.0045, conformToSurface: 'auto'
            });

            // Thin chrome front retainer wire bar
            const barY = sy + 0.024 * S;
            const barZ = shelfFrontZ - sideSign * 0.014 * S;
            makeStrutBetween(
                `shelf_guard_bar_${sTag}_${t}`,
                [-shelfSpanW * 0.48, barY, barZ],
                [shelfSpanW * 0.48, barY, barZ],
                0.005 * S, matMetal, { parent: animGroup, embed: 0.008 * S }
            );

            // Stocked stylized retail products (alternating boxes, bottles, cans)
            const stockZ = sideSign * (L.spineThick * 0.5 + L.upperShelfD * 0.52);
            const mode = (t + (sideSign > 0 ? 0 : 1)) % 3;
            if (mode === 0) {
                const boxCount = 4;
                const stepX = (shelfSpanW * 0.78) / Math.max(1, boxCount - 1);
                for (let b = 0; b < boxCount; b++) {
                    const bw = 0.125 * S;
                    const bh = (0.145 + (b % 2) * 0.032) * S;
                    const bd = 0.095 * S;
                    const box = makeMesh(
                        `stock_box_${sTag}_${t}_${b}`,
                        makeRoundedBox(bw, bh, bd, 0.010 * S, 2, 2.5),
                        b % 2 === 0 ? matBoxA : matBoxB
                    );
                    box.position.set(-shelfSpanW * 0.39 + b * stepX, sy + bh * 0.5 - 0.004 * S, stockZ);
                    box.rotation.y = (rand() - 0.5) * 0.09;
                    animGroup.add(box);
                }
            } else if (mode === 1) {
                const bottleCount = 5;
                const stepX = (shelfSpanW * 0.76) / Math.max(1, bottleCount - 1);
                for (let b = 0; b < bottleCount; b++) {
                    const bx = -shelfSpanW * 0.38 + b * stepX;
                    const bz = stockZ + (b % 2 === 0 ? 0.016 : -0.016) * S * sideSign;
                    const bottle = makeMesh(`stock_bottle_${sTag}_${t}_${b}`, bottleGeo, matBottle);
                    bottle.position.set(bx, sy - 0.004 * S, bz);
                    const bCap = makeMesh(`stock_cap_${sTag}_${t}_${b}`, bottleCapGeo, matCap);
                    bCap.position.set(bx, sy + 0.174 * S, bz);
                    animGroup.add(bottle, bCap);
                }
            } else {
                const canCount = 4;
                const stepX = (shelfSpanW * 0.72) / Math.max(1, canCount - 1);
                for (let c = 0; c < canCount; c++) {
                    const cx = -shelfSpanW * 0.36 + c * stepX;
                    const can = makeMesh(`stock_can_${sTag}_${t}_${c}`, canGeo, c % 2 === 0 ? matMetal : matBoxB);
                    can.position.set(cx, sy - 0.004 * S, stockZ);
                    animGroup.add(can);
                }
            }

            if (sideSign > 0) {
                shelfSocketIdx++;
                addSocket(`shelf_slot_${shelfSocketIdx}`, animGroup, [0, sy, stockZ], [0, 0, 0], {
                    accepts: ['prop_small', 'pickup']
                });
            }
        }
    }

    bracketGeo.dispose();
    bottleGeo.dispose();
    bottleCapGeo.dispose();
    canGeo.dispose();

    // 4. Top Aisle Header Signboard, Stanchions & Localized Under-Canopy LED Bar
    const headerY = L.totalH + L.headerGap + L.headerH * 0.5;
    for (const sx of [-1, 1]) {
        makeStrutBetween(
            `header_stanchion_${sx > 0 ? 'l' : 'r'}`,
            [sx * uprightX, L.totalH - 0.012 * S, 0],
            [sx * uprightX, headerY - L.headerH * 0.5 + 0.014 * S, 0],
            L.rStanchion, matMetal, { parent: animGroup, embed: 0.012 * S }
        );
    }

    const headerBody = markNamedPart(makeMesh(
        'gondola_header_housing',
        bakeConvexEdgeHighlight(makeRoundedBox(L.totalW + 0.02 * S, L.headerH, L.headerD, 0.016 * S, 2, smoothVal)),
        matBody
    ));
    headerBody.position.set(0, headerY, 0);
    animGroup.add(headerBody);

    const headerCap = makeMesh(
        'gondola_header_crown',
        makeRoundedBox(L.totalW + 0.044 * S, 0.026 * S, L.headerD + 0.026 * S, 0.010 * S, 2, smoothVal),
        matTrim
    );
    headerCap.position.set(0, headerY + L.headerH * 0.5 + 0.008 * S, 0);
    animGroup.add(headerCap);

    const signW = L.totalW - 0.08 * S;
    const signH = L.headerH - 0.036 * S;
    for (const sideSign of activeSides) {
        const sTag = sideSign > 0 ? 'f' : 'b';
        const plaque = markNamedPart(makeMesh(
            `gondola_header_plaque_${sTag}`,
            makeRoundedBox(signW, signH, 0.016 * S, 0.006 * S, 1, 2.5),
            matMetal
        ));
        plaque.position.set(0, headerY, sideSign * (L.headerD * 0.5 + 0.006 * S));
        animGroup.add(plaque);
        mountSurfaceDecal(`header_sign_decal_${sTag}`, plaque, matHeaderDecal, [signW * 0.94, signH * 0.88], {
            face: sideSign > 0 ? '+z' : '-z', surfaceOffset: 0.0045, conformToSurface: 'auto'
        });

        // Localized under-canopy LED accent strip
        const ledBar = markNamedPart(makeMesh(
            `gondola_led_bar_${sTag}`,
            makeRoundedBox(shelfSpanW * 0.88, 0.014 * S, 0.022 * S, 0.005 * S, 1, 2.4),
            matGlow, false
        ));
        ledBar.position.set(0, headerY - L.headerH * 0.5 - 0.006 * S, sideSign * (L.headerD * 0.5 + 0.012 * S));
        animGroup.add(ledBar);
    }

    // 5. Standard Sockets & Analytical Collider
    const heroShelfY = L.baseH + tierStep * Math.min(2, upperCount);
    addSocket('tabletop_center', animGroup, [0, heroShelfY, L.spineThick * 0.5 + L.upperShelfD * 0.5], [0, 0, 0], {
        accepts: ['prop_small', 'pickup']
    });
    addSocket('top_stack', animGroup, [0, headerY + L.headerH * 0.5 + 0.021 * S, 0], [0, 0, 0], {
        accepts: ['prop_small']
    });
    addAutoCollider(animGroup, { name: 'col_gondola_main', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'bottom-only',
        rigMetrics: {}
    });
}