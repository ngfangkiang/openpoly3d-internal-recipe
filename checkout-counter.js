// Asset: checkout_counter | Pack: retail_shop | OpenPoly3D V1.0 Recipe
// Archetype: ergonomic_furniture | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
    id: 'checkout_counter',
    name: 'Checkout Counter',
    pack: 'retail_shop',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.15, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['retail_checkout', 'openable_drawer', 'openable_cabinet', 'surface_placement'],
    sceneTags: ['checkout', 'counter', 'retail', 'supermarket', 'cash_register', 'pos', 'furniture', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'fresh_market', options: ['fresh_market', 'boutique_oak', 'metro_express'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        widthSpan: { type: 'number', group: 'proportion', default: 1.85, min: 1.45, max: 2.25, step: 0.15 },
        hasImpulseRack: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Fresh Market Lane',
            values: { colorway: 'fresh_market', accentColor: '', widthSpan: 1.85, hasImpulseRack: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Express Lane',
            values: { colorway: 'metro_express', accentColor: '', widthSpan: 1.45, hasImpulseRack: false, openAmount: 0.0, nightMode: false, scale: 0.90 }
        },
        grand_max: {
            label: 'Wide Supermarket Open',
            values: { colorway: 'fresh_market', accentColor: '#00E5FF', widthSpan: 2.25, hasImpulseRack: true, openAmount: 0.8, nightMode: false, scale: 1.10 }
        },
        night_or_state: {
            label: 'Late Night Shift',
            values: { colorway: 'metro_express', accentColor: '#FF9E2C', widthSpan: 1.70, hasImpulseRack: true, openAmount: 0.4, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Boutique Oak Counter',
            values: { colorway: 'boutique_oak', accentColor: '#FF3B6B', widthSpan: 1.95, hasImpulseRack: false, openAmount: 0.2, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['shopping_cart', 'retail_display_shelf', 'store_beverage_cooler', 'self_checkout_kiosk'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeGroup, mountPivotAtLocal, makeOffsetGroup, mountOnBounds,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['fresh_market', 'boutique_oak', 'metro_express'], 'fresh_market');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const widthSpan = clamp(options.widthSpan, 1.45, 2.25, 1.85);
    const hasImpulseRack = options.hasImpulseRack !== undefined ? Boolean(options.hasImpulseRack) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, widthSpan, hasImpulseRack, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        fresh_market: {
            body: '#EEF3F7', top: '#D8DEE6', brand: '#3B8C5A', dark: '#2E343E',
            steel: '#B8C4D0', belt: '#2B3038', bag: '#D8B98E', glow: '#00E5FF',
            snackA: '#E85D4A', snackB: '#F2B84B', snackC: '#2F6FD6', laneNum: '03'
        },
        boutique_oak: {
            body: '#9C6B3F', top: '#FFF6E5', brand: '#C93B4B', dark: '#3A312B',
            steel: '#D4A24C', belt: '#33363D', bag: '#F2E5D0', glow: '#FF9E2C',
            snackA: '#C93B4B', snackB: '#56A846', snackC: '#D4A24C', laneNum: '01'
        },
        metro_express: {
            body: '#48515E', top: '#B8C4D0', brand: '#2F6FD6', dark: '#232830',
            steel: '#C4CFD9', belt: '#242930', bag: '#DCE4EC', glow: '#00E5FF',
            snackA: '#FF9E2C', snackB: '#2F6FD6', snackC: '#C93B4B', laneNum: '07'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.fresh_market;
    const glowHex = resolveHex(accentColor, pal.glow);

    const counterW = widthSpan * S;
    const counterH = 0.84 * S;
    const counterD = 0.78 * S;
    const plinthH = 0.09 * S;
    const topThick = 0.052 * S;
    const bodyH = counterH - plinthH - topThick;
    const kneeW = 0.48 * S;
    const rightPedW = Math.max(0.38 * S, counterW * 0.24);
    const leftPedW = Math.max(0.52 * S, counterW - rightPedW - kneeW);
    const halfW = counterW * 0.5;
    const leftPedX = halfW - leftPedW * 0.5;
    const rightPedX = -halfW + rightPedW * 0.5;
    const kneeX = halfW - leftPedW - kneeW * 0.5;

    const L = strictLayout({
        S,
        smooth: clamp(roleProfile.smoothness, 2.2, 2.6, 2.45),
        counterW, counterH, counterD, halfW,
        plinthH, topThick, bodyH,
        bodyCenterY: plinthH + bodyH * 0.5,
        kneeW, rightPedW, leftPedW,
        leftPedX, rightPedX, kneeX,
        drawerW: Math.min(0.42 * S, kneeW - 0.05 * S),
        drawerH: 0.115 * S,
        drawerD: 0.40 * S,
        drawerStroke: 0.28 * S,
        beltW: Math.max(0.46 * S, leftPedW + 0.08 * S),
        beltD: 0.44 * S,
        beltH: 0.024 * S,
        conveyorX: halfW - Math.max(0.46 * S, leftPedW + 0.08 * S) * 0.5 - 0.08 * S,
        scannerX: kneeX + 0.02 * S,
        posX: kneeX - 0.06 * S,
        bagX: rightPedX,
        poleX: halfW - 0.10 * S,
        poleZ: counterD * 0.5 - 0.12 * S,
        poleH: 1.08 * S,
        rPole: 0.022 * S,
        rBumper: 0.014 * S,
        rRoller: 0.014 * S,
        rCan: 0.022 * S,
        serviceDoorW: Math.max(0.36 * S, leftPedW - 0.12 * S),
        serviceDoorH: bodyH - 0.10 * S,
        serviceDoorThick: 0.024 * S
    });

    const matBody = makeMat('mat_counter_body', 'primary_surface', {
        color: pal.body, roughness: colorway === 'boutique_oak' ? 0.70 : 0.42,
        metalness: 0.04, microKind: colorway === 'boutique_oak' ? 'wood' : 'panel_lines'
    });
    const matTop = makeMat('mat_counter_top', 'secondary_trim', {
        color: pal.top, roughness: 0.52, metalness: 0.04
    });
    const matBrand = makeMat('mat_counter_brand', 'cloth_accent', {
        color: pal.brand, roughness: 0.46, metalness: 0.05
    });
    const matDark = makeMat('mat_counter_dark', 'secondary_trim', {
        color: pal.dark, roughness: 0.78, metalness: 0.06
    });
    const matSteel = makeMat('mat_counter_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matBelt = makeMat('mat_conveyor_belt', 'secondary_trim', {
        color: pal.belt, roughness: 0.88, metalness: 0.02, microKind: 'rubber'
    });
    const matBag = makeMat('mat_grocery_bag', 'wood_natural', {
        color: pal.bag, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matGlass = makeMat('mat_counter_glass', 'glass_clear', {
        color: '#BCE6F8', roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.36, depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_counter_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matSnackA = makeMat('mat_snack_a', 'cloth_accent', { color: pal.snackA, roughness: 0.44, metalness: 0.04 });
    const matSnackB = makeMat('mat_snack_b', 'cloth_accent', { color: pal.snackB, roughness: 0.44, metalness: 0.04 });
    const matSnackC = makeMat('mat_snack_c', 'cloth_accent', { color: pal.snackC, roughness: 0.44, metalness: 0.04 });

    const decalPosMat = makeCanvasDecal('decal_pos_screen', (ctx, w, h) => {
        ctx.fillStyle = '#15202B';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#243447';
        ctx.fillRect(16, 16, w * 0.56, h - 32);
        ctx.fillStyle = '#3B8C5A';
        ctx.fillRect(w * 0.62, 16, w * 0.34, 64);
        ctx.fillStyle = '#FFFFFF';
        ctx.font = 'bold 28px sans-serif';
        ctx.fillText('CHECKOUT', 28, 56, w * 0.50);
        ctx.font = '22px monospace';
        ctx.fillStyle = '#DCE6F2';
        ctx.fillText('01 MILK 1L       3.50', 28, 108, w * 0.50);
        ctx.fillText('02 ARTISAN LOAF  4.20', 28, 146, w * 0.50);
        ctx.fillText('03 HONEY APPLES  5.60', 28, 184, w * 0.50);
        ctx.fillText('04 SPARKLE SODA  1.50', 28, 222, w * 0.50);
        ctx.fillStyle = '#384B61';
        ctx.fillRect(28, 252, w * 0.50, 4);
        ctx.fillStyle = '#00E5FF';
        ctx.font = 'bold 34px monospace';
        ctx.fillText('TOTAL   $14.80', 28, 304, w * 0.50);
        const btnColors = ['#2F6FD6', '#D4A24C', '#C93B4B', '#3B8C5A'];
        for (let r = 0; r < 3; r++) {
            for (let c = 0; c < 2; c++) {
                ctx.fillStyle = btnColors[(r * 2 + c) % btnColors.length];
                ctx.fillRect(w * 0.62 + c * 88, 98 + r * 74, 76, 60);
            }
        }
        ctx.fillStyle = '#FFFFFF';
        ctx.font = 'bold 26px sans-serif';
        ctx.fillText('PAY', w * 0.72, 58, w * 0.24);
    }, {
        width: 512, height: 384, transparent: false, roughness: 0.16,
        dayEmissive: '#88C8FF', dayEmissiveIntensity: 0.32,
        nightEmissive: '#88C8FF', nightEmissiveIntensity: 1.05
    });

    const decalPriceMat = makeCanvasDecal('decal_price_display', (ctx, w, h) => {
        ctx.fillStyle = '#0E171E';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#2F6FD6';
        ctx.lineWidth = 6;
        ctx.strokeRect(8, 8, w - 16, h - 16);
        ctx.fillStyle = '#7CE8FF';
        ctx.font = 'bold 26px monospace';
        ctx.fillText('TOTAL DUE', 24, 48, w - 48);
        ctx.fillStyle = '#4FFFB0';
        ctx.font = 'bold 52px monospace';
        ctx.fillText('$14.80', 24, 108, w - 48);
    }, {
        width: 256, height: 128, transparent: false, roughness: 0.18,
        dayEmissive: '#4FFFB0', dayEmissiveIntensity: 0.35,
        nightEmissive: '#4FFFB0', nightEmissiveIntensity: 1.15
    });

    const decalLaneMat = makeCanvasDecal('decal_lane_sign', (ctx, w, h) => {
        ctx.fillStyle = pal.brand;
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#FFF6E5';
        ctx.lineWidth = 10;
        ctx.strokeRect(12, 12, w - 24, h - 24);
        ctx.fillStyle = '#FFF6E5';
        ctx.textAlign = 'center';
        ctx.font = 'bold 46px sans-serif';
        ctx.fillText('LANE', w * 0.5, 86, w - 48);
        ctx.font = 'bold 124px sans-serif';
        ctx.fillText(pal.laneNum, w * 0.5, 214, w - 48);
    }, {
        width: 256, height: 256, transparent: false, roughness: 0.22,
        dayEmissive: '#FFF6E5', dayEmissiveIntensity: 0.18,
        nightEmissive: '#FFF6E5', nightEmissiveIntensity: 0.85
    });

    const decalPinPadMat = makeCanvasDecal('decal_pinpad_ui', (ctx, w, h) => {
        ctx.fillStyle = '#1B222C';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#0D2638';
        ctx.fillRect(20, 18, w - 40, 82);
        ctx.fillStyle = '#00E5FF';
        ctx.font = 'bold 24px monospace';
        ctx.fillText('TAP CARD', 36, 68, w - 72);
        for (let r = 0; r < 4; r++) {
            for (let c = 0; c < 3; c++) {
                ctx.fillStyle = r === 3 ? (c === 0 ? '#C93B4B' : c === 2 ? '#3B8C5A' : '#D4A24C') : '#4B5563';
                ctx.fillRect(26 + c * 70, 118 + r * 32, 56, 24);
            }
        }
    }, {
        width: 256, height: 256, transparent: false, roughness: 0.28,
        dayEmissive: '#00E5FF', dayEmissiveIntensity: 0.14,
        nightEmissive: '#00E5FF', nightEmissiveIntensity: 0.65
    });

    const decalPlaqueMat = makeCanvasDecal('decal_front_plaque', (ctx, w, h) => {
        ctx.fillStyle = '#1E252E';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 8;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = '#FFF6E5';
        ctx.textAlign = 'center';
        ctx.font = 'bold 40px sans-serif';
        ctx.fillText('EXPRESS CHECKOUT', w * 0.5, 68, w - 40);
        ctx.fillStyle = '#D4A24C';
        ctx.font = 'bold 24px sans-serif';
        ctx.fillText('CARD & CONTACTLESS WELCOME', w * 0.5, 108, w - 40);
    }, {
        width: 512, height: 140, transparent: false, roughness: 0.30
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.fresh_market;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_counter_body) matByName.mat_counter_body.color.set(p.body);
        if (matByName.mat_counter_top) matByName.mat_counter_top.color.set(p.top);
        if (matByName.mat_counter_brand) matByName.mat_counter_brand.color.set(p.brand);
        if (matByName.mat_counter_dark) matByName.mat_counter_dark.color.set(p.dark);
        if (matByName.mat_counter_steel) matByName.mat_counter_steel.color.set(p.steel);
        if (matByName.mat_grocery_bag) matByName.mat_grocery_bag.color.set(p.bag);
        if (matByName.mat_snack_a) matByName.mat_snack_a.color.set(p.snackA);
        if (matByName.mat_snack_b) matByName.mat_snack_b.color.set(p.snackB);
        if (matByName.mat_snack_c) matByName.mat_snack_c.color.set(p.snackC);
        if (matByName.mat_counter_glow) {
            matByName.mat_counter_glow.color.set(g);
            setDayEmissive(matByName.mat_counter_glow, g, 0.35);
            setNightEmissive(matByName.mat_counter_glow, g, 1.55);
        }
    });

    // ---- 1. Primary Counter Base, Recessed Plinth & Pedestals ----
    const plinth = markNamedPart(makeMesh(
        'counter_plinth',
        makeRoundedBox(L.counterW - 0.06 * S, L.plinthH + 0.012 * S, L.counterD - 0.08 * S, 0.012 * S, 2, L.smooth),
        matDark
    ));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    // Left pedestal (conveyor drive cabinet with rear recessed service bay)
    const leftPedDepth = L.counterD - 0.02 * S;
    const leftPedMain = markNamedPart(makeMesh(
        'counter_pedestal_left',
        makeRoundedBox(L.leftPedW, L.bodyH + 0.016 * S, leftPedDepth * 0.62, 0.014 * S, 2, L.smooth),
        matBody
    ));
    leftPedMain.position.set(L.leftPedX, L.bodyCenterY, leftPedDepth * 0.19);
    animGroup.add(leftPedMain);

    const leftRearBayD = leftPedDepth * 0.42;
    const leftRearCavity = markNamedPart(makeMesh(
        'counter_rear_service_bay',
        makeRecessedPanel(L.leftPedW - 0.016 * S, L.bodyH, leftRearBayD, 0.045 * S, leftRearBayD * 0.78, 0.008 * S, { face: '-z' }),
        matBody
    ));
    leftRearCavity.position.set(L.leftPedX, L.bodyCenterY, -leftPedDepth * 0.5 + leftRearBayD * 0.5);
    animGroup.add(leftRearCavity);

    const interiorShelf = makeMesh(
        'counter_service_shelf',
        makeRoundedBox(L.leftPedW - 0.12 * S, 0.022 * S, leftRearBayD * 0.68, 0.006 * S, 1, 2.5),
        matDark
    );
    interiorShelf.position.set(L.leftPedX, L.bodyCenterY, -leftPedDepth * 0.5 + leftRearBayD * 0.46);
    animGroup.add(interiorShelf);

    // Center cashier knee-space front wall & upper drawer apron
    const kneeFrontD = 0.26 * S;
    const kneeFrontWall = makeMesh(
        'counter_knee_front_wall',
        makeRoundedBox(L.kneeW + 0.02 * S, L.bodyH + 0.016 * S, kneeFrontD, 0.012 * S, 2, L.smooth),
        matBody
    );
    kneeFrontWall.position.set(L.kneeX, L.bodyCenterY, leftPedDepth * 0.5 - kneeFrontD * 0.5);
    animGroup.add(kneeFrontWall);

    const drawerApronH = L.drawerH + 0.06 * S;
    const drawerApron = makeMesh(
        'counter_drawer_apron',
        makeRecessedPanel(L.kneeW - 0.01 * S, drawerApronH, L.counterD - kneeFrontD + 0.02 * S, 0.028 * S, L.drawerD * 0.92, 0.006 * S, { face: '-z' }),
        matDark
    );
    drawerApron.position.set(L.kneeX, L.counterH - L.topThick - drawerApronH * 0.5 + 0.006 * S, -kneeFrontD * 0.5);
    animGroup.add(drawerApron);

    // Right pedestal (bagging & supplies cabinet with rear open shelf bay)
    const rightPedMain = markNamedPart(makeMesh(
        'counter_pedestal_right',
        makeRoundedBox(L.rightPedW, L.bodyH + 0.016 * S, leftPedDepth * 0.56, 0.014 * S, 2, L.smooth),
        matBody
    ));
    rightPedMain.position.set(L.rightPedX, L.bodyCenterY, leftPedDepth * 0.22);
    animGroup.add(rightPedMain);

    const rightRearBayD = leftPedDepth * 0.46;
    const rightRearShelfBay = makeMesh(
        'counter_bagging_rear_bay',
        makeRecessedPanel(L.rightPedW - 0.016 * S, L.bodyH, rightRearBayD, 0.036 * S, rightRearBayD * 0.80, 0.008 * S, { face: '-z' }),
        matBody
    );
    rightRearShelfBay.position.set(L.rightPedX, L.bodyCenterY, -leftPedDepth * 0.5 + rightRearBayD * 0.5);
    animGroup.add(rightRearShelfBay);

    for (const sy of [-0.14 * S, 0.10 * S]) {
        const bagShelf = makeMesh(
            `counter_bag_shelf_${sy > 0 ? 'top' : 'bot'}`,
            makeRoundedBox(L.rightPedW - 0.09 * S, 0.020 * S, rightRearBayD * 0.72, 0.005 * S, 1, 2.5),
            matDark
        );
        bagShelf.position.set(L.rightPedX, L.bodyCenterY + sy, -leftPedDepth * 0.5 + rightRearBayD * 0.48);
        animGroup.add(bagShelf);
    }

    // ---- 2. Front Customer Facade (+Z): Wainscoting, Brand Stripe & Bumper Rail ----
    const frontZ = leftPedDepth * 0.5;
    const wainscotW = L.counterW - 0.14 * S;
    const wainscotH = L.bodyH - 0.16 * S;
    const frontWainscot = markNamedPart(makeMesh(
        'counter_front_wainscot',
        makeRecessedPanel(wainscotW, wainscotH, 0.028 * S, 0.036 * S, 0.014 * S, 0.006 * S, { face: '+z' }),
        matBody
    ));
    frontWainscot.position.set(0, L.bodyCenterY - 0.03 * S, frontZ + 0.008 * S);
    animGroup.add(frontWainscot);

    // Brand color upper trim stripe wrapped cleanly on +Z and both ends
    const stripeY = L.counterH - L.topThick - 0.048 * S;
    const stripeFront = makeMesh(
        'counter_brand_stripe_front',
        bakeConvexEdgeHighlight(makeRoundedBox(L.counterW + 0.014 * S, 0.064 * S, 0.018 * S, 0.006 * S, 1, 2.5)),
        matBrand
    );
    stripeFront.position.set(0, stripeY, frontZ + 0.010 * S);
    animGroup.add(stripeFront);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const sideStripe = makeMesh(
            `counter_brand_stripe_${tag}`,
            makeRoundedBox(0.018 * S, 0.064 * S, leftPedDepth - 0.04 * S, 0.006 * S, 1, 2.5),
            matBrand
        );
        sideStripe.position.set(sgn * (L.halfW + 0.006 * S), stripeY, 0);
        animGroup.add(sideStripe);
    }

    // Brushed stainless steel shopping-cart bumper rail along +Z
    const bumperY = L.plinthH + 0.11 * S;
    const bumperZ = frontZ + 0.046 * S;
    const bumperRail = markNamedPart(makeMesh(
        'counter_cart_bumper',
        bakeConvexEdgeHighlight(makeRoundedBox(L.counterW - 0.08 * S, L.rBumper * 2, L.rBumper * 2, L.rBumper * 0.85, 2, 2.5)),
        matSteel
    ));
    bumperRail.position.set(0, bumperY, bumperZ);
    animGroup.add(bumperRail);

    const postCount = 4;
    for (let i = 0; i < postCount; i++) {
        const px = -L.halfW + 0.14 * S + (i / (postCount - 1)) * (L.counterW - 0.28 * S);
        makeStrutBetween(
            `counter_bumper_mount_${i}`,
            [px, bumperY, frontZ - 0.015 * S],
            [px, bumperY, bumperZ],
            0.010 * S, matDark, { parent: animGroup, embed: 0.010 * S }
        );
    }

    // ---- 3. Countertop, Conveyor Belt, Scanner, POS Terminal & Bagging Area ----
    const tabletop = markNamedPart(makeMesh(
        'counter_tabletop',
        bakeConvexEdgeHighlight(makeRoundedBox(L.counterW + 0.032 * S, L.topThick, L.counterD + 0.032 * S, 0.016 * S, 2, L.smooth)),
        matTop
    ));
    tabletop.position.set(0, L.counterH - L.topThick * 0.5, 0);
    animGroup.add(tabletop);

    // Conveyor belt bezel & rubber belt on +X side
    const conveyorFrame = markNamedPart(makeMesh(
        'conveyor_frame',
        makeRecessedPanel(L.beltW + 0.05 * S, L.beltH + 0.008 * S, L.beltD + 0.05 * S, 0.022 * S, L.beltH * 0.72, 0.006 * S, { upAxis: '+y' }),
        matSteel
    ));
    conveyorFrame.position.set(L.conveyorX, L.counterH + L.beltH * 0.5 - 0.004 * S, 0.02 * S);
    animGroup.add(conveyorFrame);

    const beltSurface = markNamedPart(makeMesh(
        'conveyor_belt_surface',
        makeRoundedBox(L.beltW, 0.014 * S, L.beltD, 0.005 * S, 1, 2.5),
        matBelt
    ));
    beltSurface.position.set(L.conveyorX, L.counterH + 0.012 * S, 0.02 * S);
    animGroup.add(beltSurface);

    const cleatCount = 6;
    for (let i = 0; i < cleatCount; i++) {
        const cx = L.conveyorX - L.beltW * 0.42 + (i / (cleatCount - 1)) * (L.beltW * 0.84);
        const cleat = makeMesh(
            `conveyor_cleat_${i}`,
            makeRoundedBox(0.012 * S, 0.006 * S, L.beltD - 0.03 * S, 0.002 * S, 1, 2.4),
            matDark
        );
        cleat.position.set(cx, L.counterH + 0.020 * S, 0.02 * S);
        animGroup.add(cleat);
    }

    const rollerGeo = makeLatheProfile([[0, -L.beltD * 0.46], [L.rRoller, -L.beltD * 0.46], [L.rRoller, L.beltD * 0.46], [0, L.beltD * 0.46]], 10);
    for (const sgn of [-1, 1]) {
        const roller = makeMesh(`conveyor_roller_${sgn > 0 ? 'l' : 'r'}`, rollerGeo, matSteel);
        roller.rotation.x = Math.PI * 0.5;
        roller.position.set(L.conveyorX + sgn * (L.beltW * 0.5 - 0.010 * S), L.counterH + 0.011 * S, 0.02 * S);
        animGroup.add(roller);
    }
    rollerGeo.dispose();

    // "NEXT CUSTOMER" divider bar resting on conveyor with subtle micro-tilt
    const dividerBar = makeMesh(
        'conveyor_divider_bar',
        bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.030 * S, L.beltD * 0.72, 0.008 * S, 2, 2.5)),
        matBrand
    );
    dividerBar.position.set(L.conveyorX - L.beltW * 0.24, L.counterH + 0.032 * S, 0.03 * S);
    dividerBar.rotation.y = (rand() - 0.5) * 0.14;
    animGroup.add(dividerBar);

    // Barcode flatbed scanner + glowing laser slit
    const scannerW = 0.24 * S;
    const scannerD = 0.26 * S;
    const scannerBezel = markNamedPart(makeMesh(
        'barcode_scanner_bezel',
        makeRecessedPanel(scannerW, 0.018 * S, scannerD, 0.022 * S, 0.012 * S, 0.004 * S, { upAxis: '+y' }),
        matSteel
    ));
    scannerBezel.position.set(L.scannerX, L.counterH + 0.006 * S, 0.02 * S);
    animGroup.add(scannerBezel);

    const scannerLaser = makeMesh(
        'barcode_scanner_laser',
        makeRoundedBox(scannerW * 0.55, 0.004 * S, 0.012 * S, 0.002 * S, 1, 2.4),
        matGlow, false
    );
    scannerLaser.position.set(L.scannerX, L.counterH + 0.009 * S, 0.02 * S);
    animGroup.add(scannerLaser);

    const scannerGlass = makeMesh(
        'barcode_scanner_glass',
        makeRoundedBox(scannerW - 0.048 * S, 0.005 * S, scannerD - 0.048 * S, 0.002 * S, 1, 2.4),
        matGlass, false
    );
    scannerGlass.position.set(L.scannerX, L.counterH + 0.015 * S, 0.02 * S);
    animGroup.add(scannerGlass);

    // POS Touchscreen Terminal (angled toward cashier -Z)
    const posBase = makeMesh(
        'pos_terminal_base',
        makeRoundedBox(0.18 * S, 0.030 * S, 0.16 * S, 0.010 * S, 2, L.smooth),
        matDark
    );
    posBase.position.set(L.posX, L.counterH + 0.010 * S, -0.20 * S);
    animGroup.add(posBase);

    makeStrutBetween(
        'pos_terminal_neck',
        [L.posX, L.counterH + 0.018 * S, -0.20 * S],
        [L.posX, L.counterH + 0.20 * S, -0.17 * S],
        0.018 * S, matSteel, { parent: animGroup, embed: 0.014 * S }
    );

    const posScreenW = 0.29 * S;
    const posScreenH = 0.21 * S;
    const posScreenBody = markNamedPart(makeMesh(
        'pos_touchscreen',
        bakeConvexEdgeHighlight(makeRoundedBox(posScreenW, posScreenH, 0.036 * S, 0.012 * S, 2, L.smooth)),
        matDark
    ));
    posScreenBody.position.set(L.posX, L.counterH + 0.24 * S, -0.16 * S);
    posScreenBody.rotation.set(-0.34, 0.14, 0);
    animGroup.add(posScreenBody);
    mountSurfaceDecal('pos_screen_decal', posScreenBody, decalPosMat, [posScreenW * 0.86, posScreenH * 0.84], {
        face: '-z', surfaceOffset: 0.0045
    });

    // Customer-facing pole price display (+Z)
    const pricePoleX = L.posX + 0.13 * S;
    const pricePoleZ = -0.16 * S;
    makeStrutBetween(
        'customer_display_pole',
        [pricePoleX, L.counterH - 0.008 * S, pricePoleZ],
        [pricePoleX, L.counterH + 0.34 * S, pricePoleZ],
        0.012 * S, matSteel, { parent: animGroup, embed: 0.012 * S }
    );
    const priceHeadW = 0.20 * S;
    const priceHeadH = 0.095 * S;
    const priceHead = markNamedPart(makeMesh(
        'customer_price_display',
        bakeConvexEdgeHighlight(makeRoundedBox(priceHeadW, priceHeadH, 0.040 * S, 0.010 * S, 2, L.smooth)),
        matDark
    ));
    priceHead.position.set(pricePoleX, L.counterH + 0.36 * S, pricePoleZ);
    priceHead.rotation.y = 0.16;
    animGroup.add(priceHead);
    mountSurfaceDecal('customer_price_decal', priceHead, decalPriceMat, [priceHeadW * 0.86, priceHeadH * 0.80], {
        face: '+z', surfaceOffset: 0.0045
    });

    // Contactless Card Reader / PIN Pad on customer side (+Z)
    const padX = L.posX - 0.06 * S;
    const padZ = 0.22 * S;
    makeStrutBetween(
        'pinpad_stand',
        [padX, L.counterH - 0.008 * S, padZ],
        [padX, L.counterH + 0.095 * S, padZ + 0.015 * S],
        0.013 * S, matDark, { parent: animGroup, embed: 0.012 * S }
    );
    const pinPad = markNamedPart(makeMesh(
        'card_terminal_pinpad',
        bakeConvexEdgeHighlight(makeRoundedBox(0.095 * S, 0.135 * S, 0.032 * S, 0.010 * S, 2, L.smooth)),
        matDark
    ));
    pinPad.position.set(padX, L.counterH + 0.125 * S, padZ + 0.025 * S);
    pinPad.rotation.set(-0.62, 0.10, 0);
    animGroup.add(pinPad);
    mountSurfaceDecal('pinpad_ui_decal', pinPad, decalPinPadMat, [0.078 * S, 0.112 * S], {
        face: '+z', surfaceOffset: 0.0045
    });

    // Receipt printer beside POS
    const printer = makeMesh(
        'receipt_printer',
        bakeConvexEdgeHighlight(makeRoundedBox(0.12 * S, 0.105 * S, 0.14 * S, 0.012 * S, 2, L.smooth)),
        matDark
    );
    printer.position.set(L.posX - 0.20 * S, L.counterH + 0.050 * S, -0.18 * S);
    animGroup.add(printer);

    const receiptPaper = makeMesh(
        'receipt_paper_strip',
        makeRoundedBox(0.062 * S, 0.048 * S, 0.006 * S, 0.002 * S, 1, 2.4),
        matBag
    );
    receiptPaper.position.set(L.posX - 0.20 * S, L.counterH + 0.115 * S, -0.18 * S);
    receiptPaper.rotation.x = 0.25;
    animGroup.add(receiptPaper);

    // Bagging Tray & Stylized Kraft Grocery Bag on -X outfeed end
    const bagTray = makeMesh(
        'bagging_tray',
        makeRecessedPanel(L.rightPedW - 0.06 * S, 0.022 * S, L.counterD * 0.64, 0.018 * S, 0.014 * S, 0.005 * S, { upAxis: '+y' }),
        matSteel
    );
    bagTray.position.set(L.bagX, L.counterH + 0.008 * S, 0.02 * S);
    animGroup.add(bagTray);

    const groceryBag = markNamedPart(makeMesh(
        'grocery_paper_bag',
        bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.24 * S, 0.13 * S, 0.014 * S, 2, 2.4, 1.12)),
        matBag
    ));
    groceryBag.position.set(L.bagX - 0.02 * S, L.counterH + 0.132 * S, 0.04 * S);
    groceryBag.rotation.y = -0.18 + (rand() - 0.5) * 0.06;
    animGroup.add(groceryBag);

    for (const sgn of [-1, 1]) {
        makeStrutBetween(
            `bag_handle_${sgn > 0 ? 'l' : 'r'}`,
            [L.bagX - 0.05 * S, L.counterH + 0.24 * S, 0.04 * S + sgn * 0.055 * S],
            [L.bagX + 0.01 * S, L.counterH + 0.28 * S, 0.04 * S + sgn * 0.055 * S],
            0.006 * S, matBrand, { parent: animGroup, embed: 0.008 * S }
        );
    }

    // ---- 4. Overhead Illuminated Lane Sign Pole ----
    const poleGroup = makeGroup('lane_sign_assembly');
    animGroup.add(poleGroup);

    const poleCollar = makeMesh(
        'lane_pole_collar',
        makeLatheProfile([[0, 0], [0.052 * S, 0], [0.046 * S, 0.028 * S], [L.rPole + 0.008 * S, 0.048 * S], [0, 0.048 * S]], 12),
        matSteel
    );
    poleCollar.position.set(L.poleX, L.counterH - 0.006 * S, L.poleZ);
    poleGroup.add(poleCollar);

    makeStrutBetween(
        'lane_sign_pole',
        [L.poleX, L.counterH - 0.010 * S, L.poleZ],
        [L.poleX, L.counterH + L.poleH, L.poleZ],
        L.rPole, matSteel, { parent: poleGroup, embed: 0.015 * S }
    );

    const signW = 0.28 * S;
    const signH = 0.28 * S;
    const signD = 0.072 * S;
    const laneSignBox = markNamedPart(makeMesh(
        'lane_number_sign',
        bakeConvexEdgeHighlight(makeRoundedBox(signW, signH, signD, 0.016 * S, 2, L.smooth)),
        matBrand
    ));
    laneSignBox.position.set(L.poleX, L.counterH + L.poleH + signH * 0.44, L.poleZ);
    poleGroup.add(laneSignBox);

    mountSurfaceDecal('lane_sign_front', laneSignBox, decalLaneMat, [signW * 0.84, signH * 0.84], {
        face: '+z', surfaceOffset: 0.0045
    });
    mountSurfaceDecal('lane_sign_back', laneSignBox, decalLaneMat, [signW * 0.84, signH * 0.84], {
        face: '-z', surfaceOffset: 0.0045
    });

    const laneBeacon = markNamedPart(makeMesh(
        'lane_status_beacon',
        makeLatheProfile([[0, 0], [0.044 * S, 0], [0.040 * S, 0.046 * S], [0.024 * S, 0.068 * S], [0, 0.072 * S]], 12),
        matGlow, false
    ));
    laneBeacon.position.set(L.poleX, L.counterH + L.poleH + signH * 0.92, L.poleZ);
    poleGroup.add(laneBeacon);

    // ---- 5. Structure Knob (`hasImpulseRack`): Impulse Shelf + Acrylic Shield OR Express Plaque ----
    if (hasImpulseRack) {
        const rackW = Math.min(0.68 * S, L.leftPedW - 0.04 * S);
        const rackD = 0.16 * S;
        const rackX = L.leftPedX - 0.04 * S;
        const rackZ = frontZ + rackD * 0.5 + 0.014 * S;

        const rackBack = makeMesh(
            'impulse_rack_back',
            makeRoundedBox(rackW, 0.40 * S, 0.022 * S, 0.006 * S, 1, 2.5),
            matDark
        );
        rackBack.position.set(rackX, L.bodyCenterY + 0.02 * S, frontZ + 0.022 * S);
        animGroup.add(rackBack);

        const shelfYs = [L.bodyCenterY - 0.12 * S, L.bodyCenterY + 0.06 * S];
        const snackMats = [matSnackA, matSnackB, matSnackC];
        const canGeo = makeLatheProfile([[0, 0], [L.rCan, 0], [L.rCan, 0.078 * S], [L.rCan * 0.86, 0.086 * S], [0, 0.086 * S]], 10);

        for (let tier = 0; tier < shelfYs.length; tier++) {
            const sy = shelfYs[tier];
            const shelf = markNamedPart(makeMesh(
                `impulse_shelf_${tier}`,
                makeRoundedBox(rackW, 0.020 * S, rackD, 0.006 * S, 1, 2.5),
                matSteel
            ));
            shelf.position.set(rackX, sy, rackZ);
            animGroup.add(shelf);

            const lip = makeMesh(
                `impulse_lip_${tier}`,
                makeRoundedBox(rackW, 0.028 * S, 0.010 * S, 0.003 * S, 1, 2.4),
                matBrand
            );
            lip.position.set(rackX, sy + 0.018 * S, rackZ + rackD * 0.5 - 0.006 * S);
            animGroup.add(lip);

            for (let i = 0; i < 4; i++) {
                const ix = rackX - rackW * 0.36 + (i / 3) * (rackW * 0.72);
                const sMat = snackMats[(tier * 2 + i) % snackMats.length];
                if (tier === 0) {
                    const box = makeMesh(
                        `impulse_snack_box_${i}`,
                        bakeConvexEdgeHighlight(makeRoundedBox(0.086 * S, 0.112 * S, 0.064 * S, 0.008 * S, 1, 2.5)),
                        sMat
                    );
                    box.position.set(ix, sy + 0.064 * S, rackZ - 0.008 * S);
                    box.rotation.y = (rand() - 0.5) * 0.16;
                    animGroup.add(box);
                } else {
                    const can = makeMesh(`impulse_drink_can_${i}`, canGeo, sMat);
                    can.position.set(ix, sy + 0.008 * S, rackZ - 0.008 * S);
                    animGroup.add(can);
                }
            }
        }
        canGeo.dispose();

        // Protective acrylic sneeze guard on +Z edge near POS
        const shieldW = 0.56 * S;
        const shieldH = 0.44 * S;
        const shieldZ = L.counterD * 0.5 - 0.06 * S;
        const sneezeShield = markNamedPart(makeMesh(
            'counter_sneeze_guard',
            makeRoundedBox(shieldW, shieldH, 0.010 * S, 0.005 * S, 1, 2.5),
            matGlass, false
        ));
        sneezeShield.position.set(L.posX, L.counterH + shieldH * 0.5 + 0.012 * S, shieldZ);
        animGroup.add(sneezeShield);

        for (const sgn of [-1, 1]) {
            const clampMesh = makeMesh(
                `shield_clamp_${sgn > 0 ? 'l' : 'r'}`,
                makeRoundedBox(0.036 * S, 0.044 * S, 0.036 * S, 0.006 * S, 1, 2.5),
                matSteel
            );
            clampMesh.position.set(L.posX + sgn * (shieldW * 0.36), L.counterH + 0.018 * S, shieldZ);
            animGroup.add(clampMesh);
        }
    } else {
        // Minimalist express plaque mounted cleanly IN FRONT of front wainscoting
        const plaqueW = Math.min(0.64 * S, wainscotW * 0.55);
        const plaqueH = 0.18 * S;
        const plaqueFrame = markNamedPart(makeMesh(
            'express_front_plaque',
            bakeConvexEdgeHighlight(makeRoundedBox(plaqueW, plaqueH, 0.020 * S, 0.006 * S, 1, 2.5)),
            matDark
        ));
        mountOnBounds(plaqueFrame, frontWainscot, '+z', 0.002 * S, [0, 0.04 * S, 0], animGroup);
        mountSurfaceDecal('express_plaque_decal', plaqueFrame, decalPlaqueMat, [plaqueW * 0.90, plaqueH * 0.84], {
            face: '+z', surfaceOffset: 0.0045
        });
    }

    // ---- 6. Articulated Joints (`hinge_mechanism`: Sliding Cash Drawer + Outward Rear Service Door) ----
    const drawerY = L.counterH - L.topThick - L.drawerH * 0.5 - 0.022 * S;
    const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_cash_pivot', animGroup, [L.kneeX, drawerY, -L.counterD * 0.5 + 0.02 * S], {
        role: 'drawer_slide',
        kind: 'prismatic_slide',
        axes: ['z'],
        limitsMeters: { z: [-L.drawerStroke, 0] },
        defaultOpenRatio: openAmount
    }));
    const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_cash_offset', {
        pos: [0, 0, -openAmount * L.drawerStroke]
    });

    const cashDrawerBox = markNamedPart(makeMesh(
        'cash_drawer_box',
        makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.018 * S, L.drawerH * 0.78, 0.005 * S, { upAxis: '+y' }),
        matDark
    ));
    cashDrawerBox.position.set(0, 0, L.drawerD * 0.5);
    drawerOff.add(cashDrawerBox);

    // Internal bill/coin divider ribs inside the recessed cash till
    for (const dx of [-0.09 * S, 0, 0.09 * S]) {
        const rib = makeMesh(
            `cash_till_divider_${dx < 0 ? 'r' : dx > 0 ? 'l' : 'c'}`,
            makeRoundedBox(0.010 * S, L.drawerH * 0.58, L.drawerD * 0.65, 0.002 * S, 1, 2.4),
            matSteel
        );
        rib.position.set(dx, -0.008 * S, L.drawerD * 0.50);
        drawerOff.add(rib);
    }

    const cashDrawerFront = makeMesh(
        'cash_drawer_front',
        bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.018 * S, L.drawerH + 0.012 * S, 0.024 * S, 0.007 * S, 2, L.smooth)),
        matDark
    );
    cashDrawerFront.position.set(0, 0, -0.008 * S);
    const cashDrawerPull = makeMesh(
        'cash_drawer_pull',
        bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.018 * S, 0.020 * S, 0.005 * S, 1, 2.5)),
        matSteel
    );
    cashDrawerPull.position.set(0, 0.010 * S, -0.024 * S);
    const cashKeyLock = makeMesh(
        'cash_drawer_keylock',
        makeLatheProfile([[0, 0], [0.012 * S, 0], [0.012 * S, 0.014 * S], [0, 0.014 * S]], 10),
        matSteel
    );
    cashKeyLock.rotation.x = -Math.PI * 0.5;
    cashKeyLock.position.set(L.drawerW * 0.34, 0.010 * S, -0.016 * S);
    drawerOff.add(cashDrawerFront, cashDrawerPull, cashKeyLock);

    // Outward-swinging rear service cabinet door (-Z face, hinged on inner -X edge so +Y swings cleanly toward -Z)
    const doorHingeX = L.leftPedX - L.serviceDoorW * 0.5;
    const doorHingeZ = -leftPedDepth * 0.5 - 0.006 * S;
    const serviceDoorPivot = markNamedPart(mountPivotAtLocal('door_service_pivot', animGroup, [doorHingeX, L.bodyCenterY, doorHingeZ], {
        role: 'cabinet_door',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['y'],
        limitsDeg: { y: [0, 105] },
        defaultOpenRatio: openAmount
    }));
    const serviceDoorOff = makeOffsetGroup(serviceDoorPivot, 'door_service_offset', {
        rot: [0, openAmount * (Math.PI * 0.46), 0]
    });

    const serviceDoorPanel = markNamedPart(makeMesh(
        'rear_service_door',
        bakeConvexEdgeHighlight(makeRoundedBox(L.serviceDoorW, L.serviceDoorH, L.serviceDoorThick, 0.008 * S, 2, L.smooth)),
        matBody
    ));
    serviceDoorPanel.position.set(L.serviceDoorW * 0.5, 0, -L.serviceDoorThick * 0.5);
    serviceDoorOff.add(serviceDoorPanel);

    // Louvered vent slats on rear service door for BACK 3/4 mechanical detail
    for (let i = 0; i < 4; i++) {
        const louver = makeMesh(
            `service_door_louver_${i}`,
            makeRoundedBox(L.serviceDoorW * 0.62, 0.014 * S, 0.010 * S, 0.003 * S, 1, 2.4),
            matDark
        );
        louver.position.set(L.serviceDoorW * 0.5, -L.serviceDoorH * 0.24 + i * 0.036 * S, -L.serviceDoorThick - 0.004 * S);
        serviceDoorOff.add(louver);
    }

    const serviceDoorHandle = makeMesh(
        'service_door_handle',
        bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.11 * S, 0.024 * S, 0.006 * S, 1, 2.5)),
        matSteel
    );
    serviceDoorHandle.position.set(L.serviceDoorW - 0.045 * S, 0.06 * S, -L.serviceDoorThick - 0.014 * S);
    serviceDoorOff.add(serviceDoorHandle);

    // ---- 7. Standard Sockets & Analytical Colliders ----
    addSocket('tabletop_center', animGroup, [0, L.counterH, 0], [0, 0, 0], {
        accepts: ['prop_small', 'pickup']
    });
    addSocket('slot_1', animGroup, [L.conveyorX, L.counterH + L.beltH, 0.02 * S], [0, 0, 0], {
        accepts: ['pickup', 'prop_small']
    });
    addSocket('top_stack', animGroup, [L.bagX, L.counterH + 0.016 * S, 0.02 * S], [0, 0, 0], {
        accepts: ['prop_small', 'pickup']
    });
    addSocket('interior_socket', drawerOff, [0, -0.012 * S, L.drawerD * 0.48], [0, 0, 0], {
        accepts: ['pickup', 'prop_small']
    });

    addAutoCollider([plinth, leftPedMain, rightPedMain, tabletop], {
        name: 'col_checkout_counter_main', type: 'box', parentNode: animGroup, layer: 'prop'
    });
    addAutoCollider(poleGroup, {
        name: 'col_lane_sign_pole', type: 'box', parentNode: animGroup, layer: 'prop'
    });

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