// Asset: frosted_cake_bench | Pack: candy_fairytale | OpenPoly3D V1.0 Recipe
// Blueprint: Vinyl-chibi frosted layered sponge cake park bench with wafer biscuit frame, icing drips, cream rosettes, berry asymmetry, and optional candle lanterns.
export const meta = {
    id: 'frosted_cake_bench',
    name: 'Frosted Cake Bench',
    pack: 'candy_fairytale',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['seating_bench', 'surface_placement', 'candle_lantern'],
    sceneTags: ['bench', 'cake', 'frosted', 'candy', 'fairytale', 'dessert', 'seating', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'strawberry_shortcake', options: ['strawberry_shortcake', 'matcha_cream', 'chocolate_berry'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        widthSpan: { type: 'number', group: 'proportion', default: 1.50, min: 1.15, max: 1.85, step: 0.10 },
        hasBackrest: { type: 'boolean', group: 'structure', default: true },
        hasCandles: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Strawberry Shortcake Bench', values: { colorway: 'strawberry_shortcake', accentColor: '', widthSpan: 1.50, hasBackrest: true, hasCandles: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Backless Cake Stool', values: { colorway: 'matcha_cream', accentColor: '', widthSpan: 1.15, hasBackrest: false, hasCandles: false, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Grand Banquet Cake Bench', values: { colorway: 'chocolate_berry', accentColor: '', widthSpan: 1.85, hasBackrest: true, hasCandles: true, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Candlelit Fairytale Bench', values: { colorway: 'strawberry_shortcake', accentColor: '#FF9E2C', widthSpan: 1.55, hasBackrest: true, hasCandles: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Matcha Garden Bench', values: { colorway: 'matcha_cream', accentColor: '#FF3B6B', widthSpan: 1.45, hasBackrest: true, hasCandles: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['lollipop_street_lamp', 'gingerbread_gazebo', 'macaron_side_table', 'gumdrop_planter_pot'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, lodSeg, strictLayout,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeGroup, mountOnBounds,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
        makeSmoothBlob, makeStrutBetween, wrapRibbonOnSurface,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['strawberry_shortcake', 'matcha_cream', 'chocolate_berry'], 'strawberry_shortcake');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const widthSpan = clamp(options.widthSpan, 1.15, 1.85, 1.50);
    const hasBackrest = options.hasBackrest !== undefined ? Boolean(options.hasBackrest) : true;
    const hasCandles = options.hasCandles !== undefined ? Boolean(options.hasCandles) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, widthSpan, hasBackrest, hasCandles, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        strawberry_shortcake: {
            sponge: '#F3D39B', frosting: '#F7A1B5', cream: '#FFF6E8', wafer: '#C48A4F',
            choc: '#5B3624', berry: '#D63447', leaf: '#4CA66B',
            sprinkleA: '#56C2A6', sprinkleB: '#F2C14E', candleWax: '#FFF3DC',
            candleStripe: '#FF6B8B', gold: '#D4A24C', glow: '#FF9E2C'
        },
        matcha_cream: {
            sponge: '#9BC178', frosting: '#E7F3D8', cream: '#FFF8EB', wafer: '#BC8A55',
            choc: '#4A3A32', berry: '#E04F67', leaf: '#2E7D4F',
            sprinkleA: '#F4A7B9', sprinkleB: '#F2C94C', candleWax: '#F7FBE8',
            candleStripe: '#56A846', gold: '#D4A24C', glow: '#FFE066'
        },
        chocolate_berry: {
            sponge: '#6D432E', frosting: '#47281C', cream: '#F9DDE6', wafer: '#A87040',
            choc: '#331B12', berry: '#C92A4F', leaf: '#3B8C5A',
            sprinkleA: '#7AD3F6', sprinkleB: '#FFD166', candleWax: '#FFE9EE',
            candleStripe: '#D63447', gold: '#D4A24C', glow: '#FF9E2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.strawberry_shortcake;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        benchW: widthSpan * S,
        benchD: 0.58 * S,
        legH: 0.275 * S,
        baseThick: 0.044 * S,
        spongeH: 0.105 * S,
        fillingH: 0.022 * S,
        frostingH: 0.044 * S,
        backH: 0.44 * S,
        backThick: 0.062 * S,
        armH: 0.195 * S,
        legInsetX: 0.13 * S,
        legInsetZ: 0.095 * S,
        rLegFoot: 0.042 * S,
        rLegTop: 0.036 * S,
        rArmPost: 0.028 * S,
        rArmRail: 0.032 * S,
        rCandle: 0.024 * S,
        candleH: 0.135 * S,
        hasBackrest: hasBackrest ? 1 : 0,
        hasCandles: hasCandles ? 1 : 0
    });

    const baseBotY = L.legH - 0.014 * S;
    const baseCenterY = baseBotY + L.baseThick * 0.5;
    const baseTopY = baseBotY + L.baseThick;
    const spongeBotH = L.spongeH * 0.46;
    const spongeTopH = L.spongeH * 0.44;
    const spongeBotY = baseTopY + spongeBotH * 0.5 - 0.008 * S;
    const fillingY = baseTopY + spongeBotH + L.fillingH * 0.5 - 0.012 * S;
    const spongeTopY = baseTopY + spongeBotH + L.fillingH + spongeTopH * 0.5 - 0.016 * S;
    const frostingBotY = baseTopY + spongeBotH + L.fillingH + spongeTopH - 0.022 * S;
    const frostingCenterY = frostingBotY + L.frostingH * 0.5;
    const seatTopY = frostingBotY + L.frostingH;

    const matSponge = makeMat('mat_cake_sponge', 'primary_surface', {
        color: pal.sponge, roughness: 0.88, metalness: 0.0, microKind: 'cork',
        aoMode: 'warm', weathering: roleProfile.weatheringPreset
    });
    const matFrosting = makeMat('mat_cake_frosting', 'primary_surface', {
        color: pal.frosting, roughness: 0.22, metalness: 0.04,
        clearcoat: 0.60, clearcoatRoughness: 0.16, hdrClearcoat: 0.85,
        aoMode: 'warm'
    });
    const matCream = makeMat('mat_cake_cream', 'secondary_trim', {
        color: pal.cream, roughness: 0.44, metalness: 0.02, aoMode: 'warm'
    });
    const matWafer = makeMat('mat_cake_wafer', 'wood_natural', {
        color: pal.wafer, roughness: 0.78, metalness: 0.02, microKind: 'woven_basket',
        aoMode: 'warm', weathering: 'subtle'
    });
    const matChoc = makeMat('mat_cake_choc', 'secondary_trim', {
        color: pal.choc, roughness: 0.36, metalness: 0.06, aoMode: 'warm'
    });
    const matBerry = makeMat('mat_cake_berry', 'cloth_accent', {
        color: pal.berry, roughness: 0.14, metalness: 0.08,
        clearcoat: 0.75, clearcoatRoughness: 0.10
    });
    const matLeaf = makeMat('mat_cake_leaf', 'cloth_accent', {
        color: pal.leaf, roughness: 0.52, metalness: 0.02
    });
    const matSprinkleA = makeMat('mat_sprinkle_a', 'cloth_accent', {
        color: pal.sprinkleA, roughness: 0.26, metalness: 0.08
    });
    const matSprinkleB = makeMat('mat_sprinkle_b', 'cloth_accent', {
        color: pal.sprinkleB, roughness: 0.26, metalness: 0.08
    });
    const matGold = makeMat('mat_cake_gold', 'metal_hardware', {
        color: pal.gold, roughness: 0.24, metalness: 0.54, hdrMetalness: 0.88
    });
    const matCandleWax = makeMat('mat_candle_wax', 'secondary_trim', {
        color: pal.candleWax, roughness: 0.42, metalness: 0.02
    });
    const matCandleStripe = makeMat('mat_candle_stripe', 'cloth_accent', {
        color: pal.candleStripe, roughness: 0.32, metalness: 0.04
    });
    const matGlow = makeMat('mat_candle_flame', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.04,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.32,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.32,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    const matCrestDecal = makeCanvasDecal('mat_patisserie_crest', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5, cy = h * 0.5, r = w * 0.45;
        ctx.fillStyle = '#FFF6E8';
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.lineWidth = w * 0.036;
        ctx.strokeStyle = '#D4A24C';
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.90, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = '#F7A1B5';
        for (let i = 0; i < 12; i++) {
            const a = (i / 12) * Math.PI * 2;
            ctx.beginPath();
            ctx.arc(cx + Math.cos(a) * r * 0.78, cy + Math.sin(a) * r * 0.78, w * 0.026, 0, Math.PI * 2);
            ctx.fill();
        }
        ctx.fillStyle = '#C48A4F';
        ctx.beginPath();
        ctx.moveTo(cx - w * 0.14, cy + h * 0.04);
        ctx.lineTo(cx + w * 0.14, cy + h * 0.04);
        ctx.lineTo(cx + w * 0.10, cy + h * 0.22);
        ctx.lineTo(cx - w * 0.10, cy + h * 0.22);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = '#F7A1B5';
        ctx.beginPath();
        ctx.arc(cx, cy + h * 0.01, w * 0.15, Math.PI, 0);
        ctx.fill();
        ctx.fillStyle = '#FFF6E8';
        ctx.beginPath();
        ctx.arc(cx, cy - h * 0.07, w * 0.09, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#D63447';
        ctx.beginPath();
        ctx.arc(cx, cy - h * 0.17, w * 0.048, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#5B3624';
        ctx.font = `bold ${Math.round(w * 0.085)}px serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('SUCRE', cx, cy + h * 0.30, w * 0.56);
    }, {
        size: 512, clipCircle: true, roughness: 0.34, metalness: 0.04
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.strawberry_shortcake;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_cake_sponge) matByName.mat_cake_sponge.color.set(p.sponge);
        if (matByName.mat_cake_frosting) matByName.mat_cake_frosting.color.set(p.frosting);
        if (matByName.mat_cake_cream) matByName.mat_cake_cream.color.set(p.cream);
        if (matByName.mat_cake_wafer) matByName.mat_cake_wafer.color.set(p.wafer);
        if (matByName.mat_cake_choc) matByName.mat_cake_choc.color.set(p.choc);
        if (matByName.mat_cake_berry) matByName.mat_cake_berry.color.set(p.berry);
        if (matByName.mat_cake_leaf) matByName.mat_cake_leaf.color.set(p.leaf);
        if (matByName.mat_sprinkle_a) matByName.mat_sprinkle_a.color.set(p.sprinkleA);
        if (matByName.mat_sprinkle_b) matByName.mat_sprinkle_b.color.set(p.sprinkleB);
        if (matByName.mat_candle_wax) matByName.mat_candle_wax.color.set(p.candleWax);
        if (matByName.mat_candle_stripe) matByName.mat_candle_stripe.color.set(p.candleStripe);
        if (matByName.mat_candle_flame) {
            matByName.mat_candle_flame.color.set(g);
            setDayEmissive(matByName.mat_candle_flame, g, 0.32);
            setNightEmissive(matByName.mat_candle_flame, g, 1.65);
        }
    });

    // ---- 1. Wafer Biscuit Base Tray & Turned Biscuit Legs ----
    const seatGroup = makeGroup('cake_seat_assembly');
    animGroup.add(seatGroup);

    const waferBase = markNamedPart(makeMesh(
        'bench_wafer_base',
        bakeConvexEdgeHighlight(makeRoundedBox(L.benchW, L.baseThick, L.benchD, 0.015 * S, 2, 2.35)),
        matWafer
    ));
    waferBase.position.set(0, baseCenterY, 0);
    seatGroup.add(waferBase);

    const underTrim = makeMesh(
        'bench_choc_apron',
        makeRoundedBox(L.benchW - 0.08 * S, 0.026 * S, L.benchD - 0.08 * S, 0.008 * S, 2, 2.4),
        matChoc
    );
    underTrim.position.set(0, baseBotY - 0.006 * S, 0);
    seatGroup.add(underTrim);

    const legGeo = makeLatheProfile([
        [0, 0],
        [L.rLegFoot, 0],
        [L.rLegFoot * 1.05, 0.022 * S],
        [L.rLegFoot * 0.72, 0.055 * S],
        [L.rLegFoot * 0.90, 0.115 * S],
        [L.rLegFoot * 0.74, 0.165 * S],
        [L.rLegTop * 0.96, 0.225 * S],
        [L.rLegTop * 1.15, L.legH + 0.012 * S],
        [0, L.legH + 0.012 * S]
    ], lodSeg(12, 8));

    const bootGeo = makeLatheProfile([
        [0, 0],
        [L.rLegFoot * 1.08, 0],
        [L.rLegFoot * 1.10, 0.032 * S],
        [L.rLegFoot * 0.84, 0.052 * S],
        [0, 0.052 * S]
    ], lodSeg(12, 8));

    const legX = L.benchW * 0.5 - L.legInsetX;
    const legZ = L.benchD * 0.5 - L.legInsetZ;
    for (const sx of [-1, 1]) {
        const tagX = sx > 0 ? 'l' : 'r';
        for (const sz of [-1, 1]) {
            const tagZ = sz > 0 ? 'f' : 'b';
            const lx = sx * legX;
            const lz = sz * legZ;
            const leg = markNamedPart(makeMesh(`bench_leg_${tagX}_${tagZ}`, legGeo, matWafer));
            leg.position.set(lx, 0, lz);
            const boot = makeMesh(`bench_leg_boot_${tagX}_${tagZ}`, bootGeo, matChoc);
            boot.position.set(lx, 0, lz);
            seatGroup.add(leg, boot);
        }
        makeStrutBetween(
            `bench_stretcher_side_${tagX}`,
            [sx * legX, 0.115 * S, -legZ],
            [sx * legX, 0.115 * S, legZ],
            0.018 * S, matChoc, { parent: seatGroup, embed: 0.018 * S, radialSeg: lodSeg(8, 6) }
        );
    }
    makeStrutBetween(
        'bench_stretcher_center',
        [-legX, 0.115 * S, 0],
        [legX, 0.115 * S, 0],
        0.020 * S, matWafer, { parent: seatGroup, embed: 0.020 * S, radialSeg: lodSeg(8, 6) }
    );
    legGeo.dispose();
    bootGeo.dispose();

    // ---- 2. Layered Sponge Cake Seat & Glossy Frosting Cap ----
    const spongeW = L.benchW - 0.032 * S;
    const spongeD = L.benchD - 0.032 * S;

    const spongeBot = markNamedPart(makeMesh(
        'seat_sponge_bottom',
        makeRoundedBox(spongeW, spongeBotH, spongeD, 0.016 * S, 2, 2.25),
        matSponge
    ));
    spongeBot.position.set(0, spongeBotY, 0);

    const creamFilling = markNamedPart(makeMesh(
        'seat_cream_filling',
        makeRoundedBox(spongeW + 0.014 * S, L.fillingH, spongeD + 0.014 * S, 0.010 * S, 2, 2.2),
        matCream
    ));
    creamFilling.position.set(0, fillingY, 0);

    const spongeTop = markNamedPart(makeMesh(
        'seat_sponge_top',
        makeRoundedBox(spongeW, spongeTopH, spongeD, 0.016 * S, 2, 2.25),
        matSponge
    ));
    spongeTop.position.set(0, spongeTopY, 0);

    const frostingCap = markNamedPart(makeMesh(
        'seat_frosting_cap',
        bakeConvexEdgeHighlight(makeRoundedBox(L.benchW - 0.008 * S, L.frostingH, L.benchD - 0.008 * S, 0.022 * S, 3, 2.15)),
        matFrosting
    ));
    frostingCap.position.set(0, frostingCenterY, 0);
    seatGroup.add(spongeBot, creamFilling, spongeTop, frostingCap);

    // Sculpted Organic Icing Drips around Front, Back, and Sides
    const makeDripGeo = (dropLen, rDrip) => makeLatheProfile([
        [0, -dropLen],
        [rDrip * 0.72, -dropLen + rDrip * 0.28],
        [rDrip * 0.96, -dropLen + rDrip * 0.85],
        [rDrip * 0.80, -dropLen * 0.45],
        [rDrip * 1.05, 0],
        [rDrip * 0.95, 0.016 * S],
        [0, 0.016 * S]
    ], lodSeg(10, 6));

    const dripShortGeo = makeDripGeo(0.052 * S, 0.021 * S);
    const dripMedGeo = makeDripGeo(0.082 * S, 0.024 * S);
    const dripLongGeo = makeDripGeo(0.108 * S, 0.026 * S);
    const dripGeos = [dripShortGeo, dripMedGeo, dripLongGeo];

    const frontDripCount = Math.max(7, Math.round(widthSpan * 6.5));
    const dripSpanX = L.benchW - 0.14 * S;
    for (const sz of [1, -1]) {
        const faceTag = sz > 0 ? 'f' : 'b';
        for (let i = 0; i < frontDripCount; i++) {
            const u = frontDripCount > 1 ? (i / (frontDripCount - 1)) - 0.5 : 0;
            const dx = u * dripSpanX + (rand() - 0.5) * 0.018 * S;
            const gIdx = (i + (sz > 0 ? 0 : 1)) % 3;
            const drip = makeMesh(`frosting_drip_${faceTag}_${i}`, dripGeos[gIdx], matFrosting);
            drip.position.set(dx, frostingBotY + 0.014 * S, sz * (L.benchD * 0.5 - 0.014 * S));
            drip.scale.set(1.0, 0.88 + rand() * 0.24, 0.78);
            seatGroup.add(drip);
        }
    }
    const sideDripCount = 4;
    const dripSpanZ = L.benchD - 0.16 * S;
    for (const sx of [-1, 1]) {
        const sideTag = sx > 0 ? 'l' : 'r';
        for (let i = 0; i < sideDripCount; i++) {
            const u = (i / (sideDripCount - 1)) - 0.5;
            const dz = u * dripSpanZ;
            const drip = makeMesh(`frosting_drip_${sideTag}_${i}`, dripGeos[(i + 1) % 3], matFrosting);
            drip.position.set(sx * (L.benchW * 0.5 - 0.014 * S), frostingBotY + 0.014 * S, dz);
            drip.scale.set(0.78, 0.86 + rand() * 0.24, 1.0);
            seatGroup.add(drip);
        }
    }

    // ---- 3. Rolled-Wafer Armrests ----
    const armPostGeo = makeLatheProfile([
        [0, 0],
        [L.rArmPost * 1.15, 0],
        [L.rArmPost * 1.0, 0.025 * S],
        [L.rArmPost * 0.90, L.armH * 0.55],
        [L.rArmPost * 1.05, L.armH],
        [0, L.armH]
    ], lodSeg(10, 6));

    const armX = L.benchW * 0.5 - 0.068 * S;
    const armFrontZ = L.benchD * 0.5 - 0.095 * S;
    const armRearZ = -L.benchD * 0.5 + 0.085 * S;
    const armTopY = seatTopY + L.armH - 0.025 * S;

    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const px = sx * armX;
        const postF = markNamedPart(makeMesh(`arm_post_f_${tag}`, armPostGeo, matWafer));
        postF.position.set(px, seatTopY - 0.028 * S, armFrontZ);
        const postB = makeMesh(`arm_post_b_${tag}`, armPostGeo, matWafer);
        postB.position.set(px, seatTopY - 0.028 * S, armRearZ);

        const railPts = [
            [px, armTopY - 0.008 * S, armFrontZ + 0.036 * S],
            [px, armTopY + 0.010 * S, armFrontZ * 0.35],
            [px, armTopY + 0.012 * S, armRearZ * 0.35],
            [px, armTopY + 0.002 * S, armRearZ - 0.036 * S]
        ];
        const railGeo = makeTaperedTube(railPts, [L.rArmRail * 0.92, L.rArmRail, L.rArmRail, L.rArmRail * 0.92], lodSeg(12, 8), lodSeg(10, 6));
        const rail = markNamedPart(makeMesh(`arm_rail_${tag}`, railGeo, matWafer));

        const capGeo = makeLatheProfile([
            [0, -0.010 * S],
            [L.rArmRail * 1.06, -0.006 * S],
            [L.rArmRail * 1.02, 0.014 * S],
            [0, 0.018 * S]
        ], lodSeg(10, 6));
        const capF = makeMesh(`arm_cap_f_${tag}`, capGeo, matChoc);
        capF.position.set(px, armTopY - 0.008 * S, armFrontZ + 0.038 * S);
        capF.rotation.x = Math.PI * 0.5;
        const capB = makeMesh(`arm_cap_b_${tag}`, capGeo, matChoc);
        capB.position.set(px, armTopY + 0.002 * S, armRearZ - 0.038 * S);
        capB.rotation.x = -Math.PI * 0.5;

        seatGroup.add(postF, postB, rail, capF, capB);
        railGeo.dispose();
        capGeo.dispose();
    }
    armPostGeo.dispose();

    // ---- 4. Optional Frosted Wafer Backrest (Structure Toggle) ----
    const backGroup = makeGroup('cake_backrest_assembly');
    const rosetteGeo = makeLatheProfile([
        [0, 0],
        [0.044 * S, 0],
        [0.048 * S, 0.016 * S],
        [0.036 * S, 0.034 * S],
        [0.024 * S, 0.052 * S],
        [0.010 * S, 0.068 * S],
        [0, 0.078 * S]
    ], lodSeg(10, 6));

    const berryGeo = makeLatheProfile([
        [0, 0],
        [0.030 * S, 0.010 * S],
        [0.036 * S, 0.028 * S],
        [0.028 * S, 0.052 * S],
        [0.012 * S, 0.068 * S],
        [0, 0.072 * S]
    ], lodSeg(10, 6));

    let backTopY = seatTopY;
    if (hasBackrest) {
        animGroup.add(backGroup);
        const backPivotZ = -L.benchD * 0.5 + 0.065 * S;
        const backCenterY = seatTopY + L.backH * 0.52;
        const backW = L.benchW - 0.16 * S;
        backTopY = backCenterY + L.backH * 0.5 + 0.025 * S;

        for (const sx of [-1, 1]) {
            const tag = sx > 0 ? 'l' : 'r';
            const sxPos = sx * (backW * 0.5 - 0.05 * S);
            makeStrutBetween(
                `back_stanchion_${tag}`,
                [sxPos, baseCenterY, backPivotZ + 0.01 * S],
                [sxPos, backCenterY + L.backH * 0.44, backPivotZ - 0.055 * S],
                0.024 * S, matChoc, { parent: backGroup, embed: 0.018 * S, radialSeg: lodSeg(8, 6) }
            );
        }

        const backTilt = makeGroup('back_recline_frame');
        backTilt.position.set(0, seatTopY - 0.02 * S, backPivotZ);
        backTilt.rotation.x = -0.13;
        backGroup.add(backTilt);

        const localPanelY = L.backH * 0.54;
        const backPanel = markNamedPart(makeMesh(
            'back_wafer_panel',
            bakeConvexEdgeHighlight(makeRecessedPanel(backW, L.backH, L.backThick, 0.044 * S, 0.022 * S, 0.010 * S, { upAxis: '+z' })),
            matWafer
        ));
        backPanel.position.set(0, localPanelY, 0);
        backTilt.add(backPanel);

        // Rear 3/4 detailed chocolate waffle panel on -Z face
        const rearRecess = markNamedPart(makeMesh(
            'back_rear_choc_panel',
            makeRecessedPanel(backW - 0.08 * S, L.backH - 0.08 * S, 0.024 * S, 0.028 * S, 0.012 * S, 0.006 * S, { upAxis: '-z' }),
            matChoc
        ));
        rearRecess.position.set(0, localPanelY, -L.backThick * 0.5 - 0.006 * S);
        backTilt.add(rearRecess);

        const rearBar = makeMesh(
            'back_rear_cream_bar',
            makeRoundedBox(backW - 0.14 * S, 0.028 * S, 0.018 * S, 0.007 * S, 1, 2.4),
            matCream
        );
        rearBar.position.set(0, localPanelY, -L.backThick * 0.5 - 0.014 * S);
        backTilt.add(rearBar);

        // Front Frosted Cushion Insert inside the wafer frame
        const backFrostInsert = makeMesh(
            'back_frosting_insert',
            makeRoundedBox(backW - 0.105 * S, L.backH - 0.105 * S, 0.022 * S, 0.010 * S, 2, 2.3),
            matFrosting
        );
        backFrostInsert.position.set(0, localPanelY, L.backThick * 0.5 - 0.018 * S);
        backTilt.add(backFrostInsert);

        // Circular Patisserie Emblem Medallion mounted cleanly proud of backrest frosting
        const rMedallion = 0.092 * S;
        const medallionGeo = makeLatheProfile([
            [0, 0],
            [rMedallion, 0],
            [rMedallion * 1.02, 0.012 * S],
            [rMedallion * 0.94, 0.020 * S],
            [0, 0.020 * S]
        ], lodSeg(16, 10));
        const medallionMesh = markNamedPart(makeMesh('back_emblem_medallion', medallionGeo, matGold));
        medallionMesh.rotation.x = Math.PI * 0.5;
        mountOnBounds(medallionMesh, backFrostInsert, '+z', 0.004 * S, [0, 0, 0], backTilt);
        medallionGeo.dispose();

        const crestSize = rMedallion * 1.66;
        mountSurfaceDecal('back_emblem_decal', medallionMesh, matCrestDecal, [crestSize, crestSize], {
            face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: backTilt
        });

        // Frosted Icing Crest crowning top of backrest + front/rear drips
        const crestH = 0.056 * S;
        const crestY = localPanelY + L.backH * 0.5 + crestH * 0.28;
        const backCrest = markNamedPart(makeMesh(
            'back_frosting_crest',
            bakeConvexEdgeHighlight(makeRoundedBox(backW + 0.036 * S, crestH, L.backThick + 0.028 * S, 0.022 * S, 2, 2.15)),
            matFrosting
        ));
        backCrest.position.set(0, crestY, 0);
        backTilt.add(backCrest);

        const crestDrips = Math.max(5, Math.round(widthSpan * 4.5));
        for (const sz of [1, -1]) {
            const ft = sz > 0 ? 'f' : 'b';
            for (let i = 0; i < crestDrips; i++) {
                const u = crestDrips > 1 ? (i / (crestDrips - 1)) - 0.5 : 0;
                const dMesh = makeMesh(`back_crest_drip_${ft}_${i}`, dripGeos[(i + (sz > 0 ? 1 : 0)) % 3], matFrosting);
                dMesh.position.set(u * (backW - 0.12 * S), crestY - crestH * 0.35, sz * (L.backThick * 0.5 + 0.008 * S));
                dMesh.scale.set(0.85, 0.72 + rand() * 0.25, 0.70);
                backTilt.add(dMesh);
            }
        }

        // Piped Whipped Cream Rosettes along backrest crest
        const rosetteCount = Math.max(5, Math.round(widthSpan * 4.0));
        for (let i = 0; i < rosetteCount; i++) {
            const u = rosetteCount > 1 ? (i / (rosetteCount - 1)) - 0.5 : 0;
            const ros = makeMesh(`back_cream_rosette_${i}`, rosetteGeo, matCream);
            ros.position.set(u * (backW - 0.14 * S), crestY + crestH * 0.42, 0);
            ros.rotation.y = rand() * Math.PI * 2;
            backTilt.add(ros);
        }

        // Hero Asymmetric Berry & Mint Cluster (3:7 focal accent on left-top crest)
        const focalX = backW * 0.30;
        const focalY = crestY + crestH * 0.46;
        const berryMain = markNamedPart(makeMesh('hero_berry_main', berryGeo, matBerry));
        berryMain.position.set(focalX, focalY, 0.006 * S);
        berryMain.rotation.set(0.14, 0.3, -0.18);
        const berrySide = makeMesh('hero_berry_side', berryGeo, matBerry);
        berrySide.position.set(focalX - 0.056 * S, focalY - 0.004 * S, 0.012 * S);
        berrySide.scale.setScalar(0.76);
        berrySide.rotation.set(0.18, -0.4, 0.26);

        const leafGeo = makeSmoothBlob(0.030 * S, { wSeg: 8, hSeg: 6, amp: 0.12, scaleX: 1.45, scaleY: 0.22, scaleZ: 0.72, seed: 17 });
        for (let i = 0; i < 2; i++) {
            const leaf = makeMesh(`hero_mint_leaf_${i}`, leafGeo, matLeaf);
            leaf.position.set(focalX + (i === 0 ? 0.036 : -0.025) * S, focalY + 0.006 * S, (i === 0 ? -0.012 : 0.026) * S);
            leaf.rotation.set(0.15, (i === 0 ? 0.45 : -0.85), i === 0 ? -0.22 : 0.18);
            backTilt.add(leaf);
        }
        backTilt.add(berryMain, berrySide);
        leafGeo.dispose();
    } else {
        // Backless Cake Stool: corner whipped cream rosettes + asymmetric berry garnish on seat corner
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const ros = makeMesh(`seat_corner_rosette_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rosetteGeo, matCream);
                ros.position.set(sx * (L.benchW * 0.5 - 0.12 * S), seatTopY - 0.006 * S, sz * (L.benchD * 0.5 - 0.10 * S));
                seatGroup.add(ros);
            }
        }
        const berryCorner = markNamedPart(makeMesh('hero_berry_corner', berryGeo, matBerry));
        berryCorner.position.set(L.benchW * 0.5 - 0.12 * S, seatTopY + 0.054 * S, -L.benchD * 0.5 + 0.10 * S);
        berryCorner.rotation.set(0.12, 0.25, -0.15);
        seatGroup.add(berryCorner);
    }

    dripShortGeo.dispose();
    dripMedGeo.dispose();
    dripLongGeo.dispose();
    rosetteGeo.dispose();
    berryGeo.dispose();

    // ---- 5. Colorful Sugar Sprinkles on Seat Frosting (Top-Down Polish) ----
    const sprinkleGeo = makeRoundedBox(0.036 * S, 0.012 * S, 0.012 * S, 0.005 * S, 1, 2.2);
    const sprinkleSlots = [
        [-0.44, 0.18], [-0.36, -0.19], [-0.18, 0.21], [-0.04, -0.20],
        [0.06, 0.20], [0.22, -0.18], [0.35, 0.19], [0.43, -0.16],
        [-0.28, 0.02], [0.28, -0.02], [0.0, 0.04], [-0.41, -0.04]
    ];
    for (let i = 0; i < sprinkleSlots.length; i++) {
        const [ux, uz] = sprinkleSlots[i];
        const sp = makeMesh(`seat_sprinkle_${i}`, sprinkleGeo, i % 2 === 0 ? matSprinkleA : matSprinkleB);
        sp.position.set(ux * (L.benchW - 0.16 * S), seatTopY + 0.002 * S, uz * (L.benchD - 0.10 * S));
        sp.rotation.set(0, rand() * Math.PI, 0);
        seatGroup.add(sp);
    }
    sprinkleGeo.dispose();

    // ---- 6. Optional Twin Birthday Candle Lanterns on Armrests (Structure + Night Toggle) ----
    if (hasCandles) {
        const saucerGeo = makeLatheProfile([
            [0, 0],
            [L.rCandle * 1.65, 0],
            [L.rCandle * 1.85, 0.012 * S],
            [L.rCandle * 1.45, 0.022 * S],
            [0, 0.018 * S]
        ], lodSeg(12, 8));

        const candleGeo = makeLatheProfile([
            [0, 0],
            [L.rCandle, 0],
            [L.rCandle * 0.96, L.candleH * 0.75],
            [L.rCandle * 1.02, L.candleH],
            [0, L.candleH]
        ], lodSeg(12, 8));

        const stripeGeo = wrapRibbonOnSurface(L.rCandle, 0.010 * S, L.candleH - 0.010 * S, {
            turns: 2.2, samples: 28, thickness: 0.005 * S, width: 0.014 * S, embed: 0.002 * S, profile: 'strap'
        });

        const flameGeo = makeLatheProfile([
            [0, 0],
            [0.016 * S, 0.014 * S],
            [0.022 * S, 0.034 * S],
            [0.014 * S, 0.058 * S],
            [0, 0.076 * S]
        ], lodSeg(10, 6));

        for (const sx of [-1, 1]) {
            const tag = sx > 0 ? 'l' : 'r';
            const cx = sx * armX;
            const cz = armFrontZ + 0.004 * S;
            const cy = armTopY + L.rArmRail * 0.85;

            const saucer = makeMesh(`candle_saucer_${tag}`, saucerGeo, matGold);
            saucer.position.set(cx, cy - 0.006 * S, cz);

            const candle = markNamedPart(makeMesh(`arm_candle_${tag}`, candleGeo, matCandleWax));
            candle.position.set(cx, cy + 0.008 * S, cz);

            const stripe = makeMesh(`arm_candle_stripe_${tag}`, stripeGeo, matCandleStripe);
            stripe.position.set(cx, cy + 0.008 * S, cz);

            const flame = markNamedPart(makeMesh(`arm_candle_flame_${tag}`, flameGeo, matGlow, false));
            flame.position.set(cx, cy + 0.008 * S + L.candleH - 0.004 * S, cz);

            seatGroup.add(saucer, candle, stripe, flame);
        }
        saucerGeo.dispose();
        candleGeo.dispose();
        stripeGeo.dispose();
        flameGeo.dispose();
    }

    // ---- 7. Standard Sockets & Analytical Colliders ----
    const seatSpreadX = Math.min(0.38 * S, L.benchW * 0.24);
    addSocket('seat_point_1', animGroup, [-seatSpreadX, seatTopY, 0.02 * S], [0, 0, 0], { accepts: ['character_rider', 'prop_small'] });
    addSocket('seat_point_2', animGroup, [seatSpreadX, seatTopY, 0.02 * S], [0, 0, 0], { accepts: ['character_rider', 'prop_small'] });
    addSocket('top_stack', animGroup, [0, seatTopY, 0.02 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addAutoCollider(seatGroup, { name: 'col_bench_seat', type: 'box', parentNode: animGroup, layer: 'prop' });
    if (hasBackrest) {
        addAutoCollider(backGroup, { name: 'col_bench_backrest', type: 'box', parentNode: animGroup, layer: 'prop' });
    }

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