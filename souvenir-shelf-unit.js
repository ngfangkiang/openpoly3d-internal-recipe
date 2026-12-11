// Asset: souvenir_shelf_unit | Pack: retail_shop | OpenPoly3D V1.0 Recipe
// Tiered boutique souvenir display shelving with lower hinged cabinet, pull-out restock drawer, curated vinyl keepsakes, and illuminated header signboard.

export const meta = {
    id: 'souvenir_shelf_unit',
    name: 'Souvenir Shelf Unit',
    pack: 'retail_shop',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.90, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['storage_display_case', 'openable_cabinet', 'openable_drawer', 'surface_placement'],
    sceneTags: ['souvenir', 'shelf', 'retail', 'shop', 'display', 'cabinet', 'furniture', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'boutique_oak', options: ['boutique_oak', 'coastal_mint', 'museum_walnut'] },
        widthSpan: { type: 'number', group: 'proportion', default: 1.20, min: 0.95, max: 1.50, step: 0.05 },
        shelfTiers: { type: 'integer', group: 'structure', default: 3, min: 2, max: 4, step: 1 },
        hasHeaderSign: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Boutique Oak Display', values: { colorway: 'boutique_oak', widthSpan: 1.20, shelfTiers: 3, hasHeaderSign: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Coastal Shelf', values: { colorway: 'coastal_mint', widthSpan: 0.95, shelfTiers: 2, hasHeaderSign: false, openAmount: 0.0, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Grand Souvenir Showcase', values: { colorway: 'museum_walnut', widthSpan: 1.50, shelfTiers: 4, hasHeaderSign: true, openAmount: 0.75, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Evening Boutique Glow', values: { colorway: 'museum_walnut', widthSpan: 1.25, shelfTiers: 3, hasHeaderSign: true, openAmount: 0.35, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Tall Open Mint Rack', values: { colorway: 'coastal_mint', widthSpan: 1.35, shelfTiers: 4, hasHeaderSign: false, openAmount: 0.20, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['checkout_counter_pos', 'postcard_spinner_rack', 'glass_curio_vitrine', 'gift_wrap_station'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeCanvasDecal, mountSurfaceDecal, mountOnBounds,
        mountPivotAtLocal, makeOffsetGroup, makeRoundedBox, makeRecessedPanel,
        makeLatheProfile, makeSmoothBlob, makeStrutBetween, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['boutique_oak', 'coastal_mint', 'museum_walnut'], 'boutique_oak');
    const widthSpan = clamp(options.widthSpan, 0.95, 1.50, 1.20);
    const shelfTiers = clampInt(options.shelfTiers, 2, 4, 3);
    const hasHeaderSign = options.hasHeaderSign !== undefined ? Boolean(options.hasHeaderSign) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, widthSpan, shelfTiers, hasHeaderSign, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        boutique_oak: {
            wood: '#A67547', backTrim: '#F3E7D2', brass: '#D4A24C', iron: '#3A414A',
            souvenirA: '#D94A56', souvenirB: '#2F7ED6', souvenirC: '#49A36B',
            basket: '#C89E68', glass: '#9ADBF8', glow: '#FFB84D', signBg: '#2A4359', signInk: '#FFF5DF'
        },
        coastal_mint: {
            wood: '#D9C2A0', backTrim: '#6CB8A6', brass: '#D9B15F', iron: '#44525E',
            souvenirA: '#F27457', souvenirB: '#2B6CB0', souvenirC: '#F2C14E',
            basket: '#D4B07C', glass: '#A8E4FA', glow: '#FFE28A', signBg: '#1F5C66', signInk: '#FFF9EC'
        },
        museum_walnut: {
            wood: '#694426', backTrim: '#3C4856', brass: '#D6A649', iron: '#2A3038',
            souvenirA: '#C93B4B', souvenirB: '#3B8C5A', souvenirC: '#E2A93B',
            basket: '#9B7548', glass: '#8FD3F4', glow: '#FF9E2C', signBg: '#232B38', signInk: '#F7DFB0'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.boutique_oak;

    const smooth = clamp(roleProfile.smoothness, 2.25, 2.60, 2.45);
    const footH = 0.090 * S;
    const plinthH = 0.055 * S;
    const cabH = 0.44 * S;
    const drawerBayH = 0.155 * S;
    const counterThick = 0.045 * S;
    const tierH = 0.275 * S;
    const upperWallT = 0.036 * S;
    const upperH = shelfTiers * tierH + 0.04 * S;
    const unitW = widthSpan * S;
    const unitD = 0.44 * S;
    const upperD = 0.32 * S;
    const cabBotY = footH + plinthH;
    const drawerBotY = cabBotY + cabH;
    const counterY = drawerBotY + drawerBayH + counterThick;
    const upperTopY = counterY + upperH;
    const upperZ = -unitD * 0.5 + upperD * 0.5;
    const doorGap = 0.008 * S;
    const doorW = (unitW - 0.080 * S - doorGap) * 0.5;
    const doorH = cabH - 0.036 * S;
    const doorHingeX = unitW * 0.5 - 0.040 * S;

    const L = strictLayout({
        S, unitW, unitD, upperD, upperZ, footH, plinthH, cabH, cabBotY,
        cabMidY: cabBotY + cabH * 0.5, drawerBayH, drawerBotY,
        drawerMidY: drawerBotY + drawerBayH * 0.5,
        drawerW: unitW - 0.090 * S, drawerH: drawerBayH - 0.028 * S,
        drawerD: unitD - 0.065 * S, drawerStroke: 0.26 * S,
        counterThick, counterY, tierH, upperWallT, upperH, upperTopY,
        crownH: 0.048 * S, doorW, doorH, doorHingeX, shelfTiers, hasHeaderSign
    });

    const matWood = makeMat('mat_shelf_wood', 'wood_natural', { color: pal.wood, roughness: 0.72, metalness: 0.02 });
    const matBack = makeMat('mat_shelf_back', 'secondary_trim', { color: pal.backTrim, roughness: 0.66, metalness: 0.02, microKind: 'wood' });
    const matBrass = makeMat('mat_shelf_brass', 'metal_hardware', { color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90 });
    const matIron = makeMat('mat_shelf_iron', 'metal_hardware', { color: pal.iron, roughness: 0.38, metalness: 0.52, hdrMetalness: 0.84 });
    const matSouvA = makeMat('mat_souvenir_a', 'primary_surface', { color: pal.souvenirA, roughness: 0.42, metalness: 0.04 });
    const matSouvB = makeMat('mat_souvenir_b', 'cloth_accent', { color: pal.souvenirB, roughness: 0.44, metalness: 0.04 });
    const matSouvC = makeMat('mat_souvenir_c', 'secondary_trim', { color: pal.souvenirC, roughness: 0.46, metalness: 0.04 });
    const matBasket = makeMat('mat_souvenir_basket', 'wood_natural', { color: pal.basket, roughness: 0.86, metalness: 0.02, microKind: 'woven_basket' });
    const matGlass = makeMat('mat_souvenir_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.36, side: THREE.FrontSide, depthWrite: false
    });
    const matGlow = makeMat('mat_shelf_glow', 'emissive_core', {
        color: pal.glow, roughness: 0.14, metalness: 0.04,
        emissive: pal.glow, emissiveIntensity: nightMode ? 1.45 : 0.20,
        dayEmissive: pal.glow, dayEmissiveIntensity: 0.20,
        nightEmissive: pal.glow, nightEmissiveIntensity: 1.45
    });

    const matSignDecal = makeCanvasDecal('mat_header_sign_decal', (ctx, w, h) => {
        ctx.fillStyle = pal.signBg;
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = pal.brass;
        ctx.lineWidth = 8;
        ctx.strokeRect(12, 12, w - 24, h - 24);
        ctx.strokeStyle = pal.signInk;
        ctx.lineWidth = 2;
        ctx.strokeRect(22, 22, w - 44, h - 44);
        ctx.fillStyle = pal.signInk;
        ctx.font = 'bold 68px Georgia, serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('SOUVENIRS', w * 0.5, h * 0.46, w - 96);
        ctx.fillStyle = pal.brass;
        ctx.font = 'bold 24px sans-serif';
        ctx.fillText('GIFTS  *  KEEPSAKES  *  LOCAL ART', w * 0.5, h * 0.78, w - 80);
    }, {
        width: 512, height: 192, transparent: false, roughness: 0.34, metalness: 0.04,
        dayEmissive: pal.glow, dayEmissiveIntensity: 0.10,
        nightEmissive: pal.glow, nightEmissiveIntensity: 0.85
    });

    const matPostcardDecal = makeCanvasDecal('mat_postcard_decal', (ctx, w, h) => {
        ctx.fillStyle = '#FFF7E8';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#5CA8E6';
        ctx.fillRect(14, 14, w - 28, h * 0.56);
        ctx.fillStyle = '#FFD166';
        ctx.beginPath();
        ctx.arc(w * 0.72, h * 0.28, 22, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#3B8C5A';
        ctx.beginPath();
        ctx.moveTo(14, h * 0.70);
        ctx.lineTo(w * 0.36, h * 0.34);
        ctx.lineTo(w * 0.62, h * 0.70);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = '#2B6CB0';
        ctx.fillRect(14, h * 0.64, w - 28, h * 0.14);
        ctx.fillStyle = '#2A3342';
        ctx.font = 'bold 26px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('GREETINGS!', w * 0.5, h * 0.88, w - 32);
    }, { width: 256, height: 192, transparent: false, roughness: 0.42, metalness: 0.02 });

    const matPlateDecal = makeCanvasDecal('mat_plate_decal', (ctx, w, h) => {
        const cx = w * 0.5, cy = h * 0.5, r = w * 0.46;
        ctx.fillStyle = '#FFF9EE';
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#2F6FD6';
        ctx.lineWidth = 14;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.84, 0, Math.PI * 2);
        ctx.stroke();
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 6;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.68, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = '#C93B4B';
        for (let i = 0; i < 8; i++) {
            const a = (i / 8) * Math.PI * 2;
            ctx.beginPath();
            ctx.arc(cx + Math.cos(a) * r * 0.44, cy + Math.sin(a) * r * 0.44, 10, 0, Math.PI * 2);
            ctx.fill();
        }
        ctx.fillStyle = '#2F6FD6';
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.24, 0, Math.PI * 2);
        ctx.fill();
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.28, metalness: 0.05 });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.boutique_oak;
        if (matByName.mat_shelf_wood) matByName.mat_shelf_wood.color.set(p.wood);
        if (matByName.mat_shelf_back) matByName.mat_shelf_back.color.set(p.backTrim);
        if (matByName.mat_shelf_brass) matByName.mat_shelf_brass.color.set(p.brass);
        if (matByName.mat_shelf_iron) matByName.mat_shelf_iron.color.set(p.iron);
        if (matByName.mat_souvenir_a) matByName.mat_souvenir_a.color.set(p.souvenirA);
        if (matByName.mat_souvenir_b) matByName.mat_souvenir_b.color.set(p.souvenirB);
        if (matByName.mat_souvenir_c) matByName.mat_souvenir_c.color.set(p.souvenirC);
        if (matByName.mat_souvenir_basket) matByName.mat_souvenir_basket.color.set(p.basket);
        if (matByName.mat_shelf_glow) {
            matByName.mat_shelf_glow.color.set(p.glow);
            setDayEmissive(matByName.mat_shelf_glow, p.glow, 0.20);
            setNightEmissive(matByName.mat_shelf_glow, p.glow, 1.45);
        }
        if (matByName.mat_header_sign_decal) {
            setDayEmissive(matByName.mat_header_sign_decal, p.glow, 0.10);
            setNightEmissive(matByName.mat_header_sign_decal, p.glow, 0.85);
        }
    });

    // ---- 1. Turned Feet & Continuous Plinth Frame ----
    const footGeo = makeLatheProfile([
        [0, 0], [0.020 * S, 0], [0.026 * S, 0.028 * S], [0.022 * S, 0.056 * S],
        [0.032 * S, L.footH + 0.015 * S], [0, L.footH + 0.015 * S]
    ], 10);
    const ferruleGeo = makeLatheProfile([
        [0, 0], [0.021 * S, 0], [0.027 * S, 0.030 * S], [0, 0.030 * S]
    ], 10);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const fx = sx * (L.unitW * 0.5 - 0.068 * S);
            const fz = sz * (L.unitD * 0.5 - 0.068 * S);
            const leg = markNamedPart(makeMesh(`shelf_leg_${tag}`, footGeo, matWood));
            leg.position.set(fx, 0, fz);
            const fer = makeMesh(`shelf_ferrule_${tag}`, ferruleGeo, matBrass);
            fer.position.set(fx, 0, fz);
            animGroup.add(leg, fer);
        }
    }
    footGeo.dispose();
    ferruleGeo.dispose();

    const plinthBase = markNamedPart(makeMesh('shelf_plinth_base', makeRoundedBox(L.unitW - 0.020 * S, L.plinthH + 0.010 * S, L.unitD - 0.020 * S, 0.008 * S, 2, smooth), matWood));
    plinthBase.position.set(0, L.footH + L.plinthH * 0.5, 0);
    animGroup.add(plinthBase);

    // ---- 2. Lower Double-Door Storage Cabinet (True Recessed Cavity) ----
    const cabBody = markNamedPart(makeMesh('cabinet_recessed_body', makeRecessedPanel(L.unitW, L.cabH, L.unitD, 0.038 * S, L.unitD - 0.044 * S, 0.008 * S, { upAxis: '+z' }), matWood));
    cabBody.position.set(0, L.cabMidY, 0);
    animGroup.add(cabBody);

    const cabInnerShelf = makeMesh('cabinet_inner_shelf', makeRoundedBox(L.unitW - 0.088 * S, 0.022 * S, L.unitD - 0.072 * S, 0.004 * S, 1, 2.5), matBack);
    cabInnerShelf.position.set(0, L.cabMidY - 0.010 * S, -0.010 * S);
    animGroup.add(cabInnerShelf);

    const giftBoxA = makeMesh('cabinet_stock_box_a', makeRoundedBox(0.22 * S, 0.11 * S, 0.22 * S, 0.008 * S, 1, 2.5), matSouvA);
    giftBoxA.position.set(-L.unitW * 0.20, L.cabBotY + 0.038 * S + 0.055 * S, -0.02 * S);
    giftBoxA.rotation.y = 0.08;
    const giftRibA = makeMesh('cabinet_stock_ribbon_a', makeRoundedBox(0.228 * S, 0.118 * S, 0.028 * S, 0.004 * S, 1, 2.5), matBrass);
    giftRibA.position.copy(giftBoxA.position);
    giftRibA.rotation.copy(giftBoxA.rotation);
    const giftBoxB = makeMesh('cabinet_stock_box_b', makeRoundedBox(0.20 * S, 0.10 * S, 0.20 * S, 0.008 * S, 1, 2.5), matSouvB);
    giftBoxB.position.set(L.unitW * 0.19, L.cabMidY + 0.052 * S, -0.02 * S);
    giftBoxB.rotation.y = -0.10;
    animGroup.add(giftBoxA, giftRibA, giftBoxB);

    const doorOpenRad = openAmount * (96 * Math.PI / 180);
    const doorGeo = makeRecessedPanel(L.doorW, L.doorH, 0.024 * S, 0.034 * S, 0.008 * S, 0.005 * S, { upAxis: '+z' });
    const knobGeo = makeLatheProfile([[0, 0], [0.008 * S, 0], [0.007 * S, 0.014 * S], [0.015 * S, 0.024 * S], [0.012 * S, 0.030 * S], [0, 0.030 * S]], 10);
    const hingeGeo = makeLatheProfile([[0, 0], [0.006 * S, 0], [0.006 * S, 0.036 * S], [0, 0.036 * S]], 8);

    const doorLPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', animGroup, [L.doorHingeX, L.cabMidY, L.unitD * 0.5], {
        role: 'door_hinge', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [0, 105] }, defaultOpenRatio: openAmount
    }));
    const doorLOff = makeOffsetGroup(doorLPivot, 'door_l_open_offset', { rot: [0, doorOpenRad, 0] });
    const doorLMesh = markNamedPart(makeMesh('cabinet_door_l', doorGeo, matWood));
    doorLMesh.position.set(-L.doorW * 0.5, 0, 0.012 * S);
    const knobL = makeMesh('cabinet_knob_l', knobGeo, matBrass);
    knobL.rotation.x = Math.PI * 0.5;
    knobL.position.set(-L.doorW + 0.038 * S, 0.02 * S, 0.022 * S);
    doorLOff.add(doorLMesh, knobL);

    const doorRPivot = markNamedPart(mountPivotAtLocal('door_r_pivot', animGroup, [-L.doorHingeX, L.cabMidY, L.unitD * 0.5], {
        role: 'door_hinge', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-105, 0] }, defaultOpenRatio: openAmount
    }));
    const doorROff = makeOffsetGroup(doorRPivot, 'door_r_open_offset', { rot: [0, -doorOpenRad, 0] });
    const doorRMesh = markNamedPart(makeMesh('cabinet_door_r', doorGeo, matWood));
    doorRMesh.position.set(L.doorW * 0.5, 0, 0.012 * S);
    const knobR = makeMesh('cabinet_knob_r', knobGeo, matBrass);
    knobR.rotation.x = Math.PI * 0.5;
    knobR.position.set(L.doorW - 0.038 * S, 0.02 * S, 0.022 * S);
    doorROff.add(doorRMesh, knobR);

    for (const sy of [-1, 1]) {
        const hL = makeMesh(`cabinet_hinge_l_${sy > 0 ? 'top' : 'bot'}`, hingeGeo, matBrass);
        hL.position.set(0.002 * S, sy * L.doorH * 0.32 - 0.018 * S, 0.008 * S);
        doorLOff.add(hL);
        const hR = makeMesh(`cabinet_hinge_r_${sy > 0 ? 'top' : 'bot'}`, hingeGeo, matBrass);
        hR.position.set(-0.002 * S, sy * L.doorH * 0.32 - 0.018 * S, 0.008 * S);
        doorROff.add(hR);
    }
    doorGeo.dispose();
    knobGeo.dispose();
    hingeGeo.dispose();

    // ---- 3. Pull-Out Restock & Postcard Drawer (Prismatic Slide) ----
    const drawerBay = markNamedPart(makeMesh('drawer_bay_housing', makeRecessedPanel(L.unitW, L.drawerBayH, L.unitD, 0.036 * S, L.unitD - 0.044 * S, 0.007 * S, { upAxis: '+z' }), matWood));
    drawerBay.position.set(0, L.drawerMidY, 0);
    animGroup.add(drawerBay);

    const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_stock_pivot', animGroup, [0, L.drawerMidY, L.unitD * 0.5], {
        role: 'drawer_slide', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [0, L.drawerStroke] }, defaultOpenRatio: openAmount
    }));
    const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_slide_offset', { pos: [0, 0, openAmount * L.drawerStroke] });
    const drawerBox = markNamedPart(makeMesh('drawer_stock_box', makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.018 * S, L.drawerH * 0.76, 0.005 * S, { upAxis: '+y' }), matWood));
    drawerBox.position.set(0, 0, -L.drawerD * 0.5);
    const drawerFront = makeMesh('drawer_stock_front', bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.024 * S, L.drawerH + 0.010 * S, 0.024 * S, 0.007 * S, 2, smooth)), matWood);
    drawerFront.position.set(0, 0, 0.010 * S);
    drawerOff.add(drawerBox, drawerFront);

    const pullGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.024 * S, 0.022 * S, 0.006 * S, 1, 2.6));
    for (const sx of [-1, 1]) {
        const pull = makeMesh(`drawer_pull_${sx > 0 ? 'l' : 'r'}`, pullGeo, matBrass);
        pull.position.set(sx * L.drawerW * 0.26, 0, 0.026 * S);
        drawerOff.add(pull);
    }
    pullGeo.dispose();

    const drawerCards = makeMesh('drawer_postcard_stack', makeRoundedBox(0.16 * S, 0.036 * S, 0.11 * S, 0.004 * S, 1, 2.5), matBack);
    drawerCards.position.set(-L.drawerW * 0.22, -L.drawerH * 0.20, -L.drawerD * 0.35);
    drawerCards.rotation.y = 0.07;
    const drawerRoll = makeMesh('drawer_map_roll', makeLatheProfile([[0, 0], [0.022 * S, 0], [0.022 * S, 0.24 * S], [0, 0.24 * S]], 10), matBasket);
    drawerRoll.rotation.z = Math.PI * 0.5;
    drawerRoll.position.set(L.drawerW * 0.28, -L.drawerH * 0.24, -L.drawerD * 0.38);
    drawerOff.add(drawerCards, drawerRoll);

    // ---- 4. Stepped Counter Ledge ----
    const counterLedge = markNamedPart(makeMesh('shelf_counter_ledge', bakeConvexEdgeHighlight(makeRoundedBox(L.unitW + 0.036 * S, L.counterThick, L.unitD + 0.032 * S, 0.012 * S, 2, smooth)), matWood));
    counterLedge.position.set(0, L.counterY - L.counterThick * 0.5, 0.006 * S);
    animGroup.add(counterLedge);

    // ---- 5. Upper Open Display Case, Rear Wainscoting & Crown ----
    const upperMidY = L.counterY + L.upperH * 0.5;
    const upperBack = markNamedPart(makeMesh('upper_backboard', makeRecessedPanel(L.unitW - L.upperWallT * 1.4, L.upperH, 0.032 * S, 0.024 * S, 0.010 * S, 0.004 * S, { upAxis: '+z' }), matBack));
    upperBack.position.set(0, upperMidY, -L.unitD * 0.5 + 0.022 * S);
    animGroup.add(upperBack);

    const rearWainscot = markNamedPart(makeMesh('rear_service_wainscot', makeRecessedPanel(L.unitW - 0.06 * S, L.cabH + L.drawerBayH + L.upperH * 0.88, 0.020 * S, 0.045 * S, 0.009 * S, 0.004 * S, { upAxis: '-z' }), matWood));
    rearWainscot.position.set(0, L.cabBotY + (L.cabH + L.drawerBayH + L.upperH * 0.88) * 0.5, -L.unitD * 0.5 - 0.004 * S);
    const rearCableChannel = makeMesh('rear_cable_channel', makeRoundedBox(0.034 * S, L.upperH + L.drawerBayH + L.cabH * 0.7, 0.022 * S, 0.005 * S, 1, 2.5), matIron);
    rearCableChannel.position.set(0, L.cabBotY + L.cabH * 0.35 + (L.upperH + L.drawerBayH) * 0.5, -L.unitD * 0.5 - 0.018 * S);
    animGroup.add(rearWainscot, rearCableChannel);

    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const sideWall = markNamedPart(makeMesh(`upper_side_wall_${tag}`, makeRoundedBox(L.upperWallT, L.upperH + 0.012 * S, L.upperD, 0.009 * S, 2, smooth), matWood));
        sideWall.position.set(sx * (L.unitW * 0.5 - L.upperWallT * 0.5), upperMidY, L.upperZ);
        const trimRail = makeMesh(`upper_brass_trim_${tag}`, makeRoundedBox(0.012 * S, L.upperH - 0.02 * S, 0.012 * S, 0.003 * S, 1, 2.6), matBrass);
        trimRail.position.set(sx * (L.unitW * 0.5 - L.upperWallT * 0.5), upperMidY, L.upperZ + L.upperD * 0.5 + 0.003 * S);
        const wallBracket = makeMesh(`rear_wall_bracket_${tag}`, makeRoundedBox(0.044 * S, 0.030 * S, 0.032 * S, 0.004 * S, 1, 2.5), matBrass);
        wallBracket.position.set(sx * (L.unitW * 0.5 - 0.10 * S), L.upperTopY - 0.06 * S, -L.unitD * 0.5 - 0.016 * S);
        animGroup.add(sideWall, trimRail, wallBracket);
    }

    const crownCap = markNamedPart(makeMesh('upper_crown_cornice', bakeConvexEdgeHighlight(makeRoundedBox(L.unitW + 0.048 * S, L.crownH, L.upperD + 0.044 * S, 0.012 * S, 2, smooth)), matWood));
    crownCap.position.set(0, L.upperTopY + L.crownH * 0.5, L.upperZ + 0.012 * S);
    animGroup.add(crownCap);

    // ---- 6. Dynamic Display Shelf Tiers, Price Rails & LED Strips ----
    const shelfInnerW = L.unitW - L.upperWallT * 2;
    const shelfThick = 0.026 * S;
    const shelfYList = [L.counterY];

    for (let i = 1; i < L.shelfTiers; i++) {
        const sy = L.counterY + i * L.tierH;
        shelfYList.push(sy);
        const plank = markNamedPart(makeMesh(`display_shelf_${i}`, makeRoundedBox(shelfInnerW + 0.008 * S, shelfThick, L.upperD - 0.030 * S, 0.006 * S, 1, smooth), matWood));
        plank.position.set(0, sy - shelfThick * 0.5, L.upperZ + 0.006 * S);
        const priceRail = makeMesh(`shelf_price_rail_${i}`, makeRoundedBox(shelfInnerW - 0.012 * S, 0.014 * S, 0.010 * S, 0.003 * S, 1, 2.6), matBrass);
        priceRail.position.set(0, sy - shelfThick * 0.5, L.upperZ + L.upperD * 0.5 - 0.004 * S);
        const ledStrip = makeMesh(`shelf_led_strip_${i}`, makeRoundedBox(shelfInnerW - 0.08 * S, 0.007 * S, 0.012 * S, 0.002 * S, 1, 2.5), matGlow, false);
        ledStrip.position.set(0, sy - shelfThick - 0.003 * S, L.upperZ + L.upperD * 0.5 - 0.032 * S);
        animGroup.add(plank, priceRail, ledStrip);
    }
    const topLedStrip = makeMesh('shelf_led_strip_top', makeRoundedBox(shelfInnerW - 0.08 * S, 0.007 * S, 0.012 * S, 0.002 * S, 1, 2.5), matGlow, false);
    topLedStrip.position.set(0, L.upperTopY - 0.004 * S, L.upperZ + L.upperD * 0.5 - 0.032 * S);
    animGroup.add(topLedStrip);

    // ---- 7. Curated Vinyl Souvenir Keepsakes Across Active Tiers ----
    const propZ = L.upperZ + 0.02 * S;
    const spanX = shelfInnerW * 0.34;

    // Tier 0 (Counter Level): Snow Globe, Ceramic Mug Pair, Postcard Display Stand
    const t0Y = shelfYList[0];
    const rGlobe = 0.058 * S;
    const globeBase = makeMesh('souvenir_snowglobe_base', makeLatheProfile([[0, 0], [0.052 * S, 0], [0.048 * S, 0.022 * S], [0.042 * S, 0.034 * S], [0, 0.034 * S]], 12), matWood);
    globeBase.position.set(-spanX, t0Y - 0.002 * S, propZ + 0.03 * S);
    const globeTree = makeMesh('souvenir_snowglobe_tree', makeLatheProfile([[0, 0], [0.028 * S, 0.010 * S], [0.018 * S, 0.038 * S], [0.022 * S, 0.038 * S], [0, 0.072 * S]], 8), matSouvC);
    globeTree.position.set(-spanX, t0Y + 0.030 * S, propZ + 0.03 * S);
    const globeDome = makeMesh('souvenir_snowglobe_dome', new THREE.SphereGeometry(rGlobe, 12, 10), matGlass, false);
    globeDome.position.set(-spanX, t0Y + 0.074 * S, propZ + 0.03 * S);
    animGroup.add(globeBase, globeTree, globeDome);

    const mugGeo = makeLatheProfile([[0, 0], [0.036 * S, 0], [0.038 * S, 0.078 * S], [0.031 * S, 0.078 * S], [0.030 * S, 0.012 * S], [0, 0.012 * S]], 10);
    for (let m = 0; m < 2; m++) {
        const mx = -0.04 * S + m * 0.095 * S;
        const mz = propZ + (m === 0 ? 0.02 : -0.015) * S;
        const mug = makeMesh(`souvenir_mug_${m + 1}`, mugGeo, m === 0 ? matSouvA : matSouvB);
        mug.position.set(mx, t0Y - 0.002 * S, mz);
        mug.rotation.y = (m === 0 ? 0.35 : -0.45);
        const handle = makeMesh(`souvenir_mug_handle_${m + 1}`, makeRoundedBox(0.024 * S, 0.042 * S, 0.010 * S, 0.004 * S, 1, 2.4), m === 0 ? matSouvA : matSouvB);
        handle.position.set(mx + 0.036 * S, t0Y + 0.040 * S, mz);
        animGroup.add(mug, handle);
    }
    mugGeo.dispose();

    const cardStand = makeMesh('souvenir_postcard_stand', makeRoundedBox(0.145 * S, 0.110 * S, 0.016 * S, 0.004 * S, 1, 2.5), matBrass);
    cardStand.position.set(spanX, t0Y + 0.052 * S, propZ + 0.01 * S);
    cardStand.rotation.set(-0.22, -0.18, 0);
    animGroup.add(cardStand);
    mountSurfaceDecal('souvenir_postcard_face', cardStand, matPostcardDecal, [0.130 * S, 0.096 * S], { face: '+z', surfaceOffset: 0.003 * S });

    // Tier 1: Graduated Vinyl Nesting Figurines, Mini Lighthouse Keepsake, Gift Cube
    if (shelfYList.length >= 2) {
        const t1Y = shelfYList[1];
        for (let d = 0; d < 3; d++) {
            const ds = (1.0 - d * 0.18) * S;
            const dollGeo = makeLatheProfile([
                [0, 0], [0.028 * ds, 0], [0.034 * ds, 0.045 * ds], [0.022 * ds, 0.088 * ds],
                [0.028 * ds, 0.118 * ds], [0.018 * ds, 0.142 * ds], [0, 0.148 * ds]
            ], 10);
            const doll = makeMesh(`souvenir_figurine_${d + 1}`, dollGeo, d === 0 ? matSouvA : (d === 1 ? matSouvB : matSouvC));
            doll.position.set(-spanX - 0.04 * S + d * 0.072 * S, t1Y - 0.002 * S, propZ + (rand() - 0.5) * 0.02 * S);
            doll.rotation.y = (rand() - 0.5) * 0.25;
            animGroup.add(doll);
            dollGeo.dispose();
        }

        const lhTower = makeMesh('souvenir_lighthouse_tower', makeLatheProfile([
            [0, 0], [0.042 * S, 0], [0.030 * S, 0.135 * S], [0.036 * S, 0.142 * S], [0.024 * S, 0.146 * S], [0, 0.146 * S]
        ], 10), matSouvA);
        lhTower.position.set(0.05 * S, t1Y - 0.002 * S, propZ);
        const lhLantern = makeMesh('souvenir_lighthouse_glow', makeLatheProfile([[0, 0], [0.020 * S, 0], [0.020 * S, 0.028 * S], [0, 0.028 * S]], 8), matGlow, false);
        lhLantern.position.set(0.05 * S, t1Y + 0.142 * S, propZ);
        const lhRoof = makeMesh('souvenir_lighthouse_cap', makeLatheProfile([[0, 0], [0.026 * S, 0], [0, 0.026 * S]], 8), matIron);
        lhRoof.position.set(0.05 * S, t1Y + 0.168 * S, propZ);
        animGroup.add(lhTower, lhLantern, lhRoof);

        const toyBox = makeMesh('souvenir_keepsake_cube', makeRoundedBox(0.11 * S, 0.095 * S, 0.10 * S, 0.012 * S, 2, 2.3), matSouvC);
        toyBox.position.set(spanX, t1Y + 0.046 * S, propZ);
        toyBox.rotation.y = -0.14;
        const toyLid = makeMesh('souvenir_keepsake_lid', makeRoundedBox(0.118 * S, 0.022 * S, 0.108 * S, 0.008 * S, 1, 2.4), matBrass);
        toyLid.position.set(spanX, t1Y + 0.098 * S, propZ);
        toyLid.rotation.y = -0.14;
        animGroup.add(toyBox, toyLid);
    }

    // Tier 2 (if shelfTiers >= 3): Collector Painted Plate, Woven Trinket Basket, Glass Keepsake Jar
    if (shelfYList.length >= 3) {
        const t2Y = shelfYList[2];
        const rPlate = 0.088 * S;
        const plateGeo = makeLatheProfile([[0, 0], [rPlate * 0.72, 0], [rPlate, 0.016 * S], [rPlate * 0.94, 0.020 * S], [rPlate * 0.68, 0.008 * S], [0, 0.008 * S]], 16);
        const plateMesh = markNamedPart(makeMesh('souvenir_collector_plate', plateGeo, matBack));
        plateMesh.position.set(-spanX, t2Y + rPlate * 0.96, propZ - 0.02 * S);
        plateMesh.rotation.set(Math.PI * 0.5 - 0.24, 0.14, 0);
        animGroup.add(plateMesh);
        mountSurfaceDecal('souvenir_plate_motif', plateMesh, matPlateDecal, [rPlate * 1.56, rPlate * 1.56], { face: '+y', shape: 'circle', surfaceOffset: 0.004 * S });
        plateGeo.dispose();

        const basket = makeMesh('souvenir_woven_basket', makeLatheProfile([
            [0, 0], [0.060 * S, 0], [0.082 * S, 0.072 * S], [0.072 * S, 0.078 * S], [0.054 * S, 0.014 * S], [0, 0.014 * S]
        ], 12), matBasket);
        basket.position.set(0.02 * S, t2Y - 0.002 * S, propZ);
        const plushOrb = makeMesh('souvenir_basket_plush', makeSmoothBlob(0.042 * S, { wSeg: 10, hSeg: 8, amp: 0.08, seed: 17 }), matSouvA);
        plushOrb.position.set(0.02 * S, t2Y + 0.056 * S, propZ);
        animGroup.add(basket, plushOrb);

        const jarBody = makeMesh('souvenir_glass_jar', makeLatheProfile([
            [0, 0], [0.044 * S, 0], [0.048 * S, 0.095 * S], [0.032 * S, 0.118 * S], [0.032 * S, 0.132 * S], [0, 0.132 * S]
        ], 12), matGlass, false);
        jarBody.position.set(spanX, t2Y - 0.002 * S, propZ);
        const jarCork = makeMesh('souvenir_jar_cork', makeLatheProfile([[0, 0], [0.028 * S, 0], [0.032 * S, 0.024 * S], [0, 0.024 * S]], 10), matBasket);
        jarCork.position.set(spanX, t2Y + 0.124 * S, propZ);
        const jarCore = makeMesh('souvenir_jar_shells', makeSmoothBlob(0.032 * S, { wSeg: 8, hSeg: 6, amp: 0.12, scaleY: 0.72, seed: 29 }), matSouvB);
        jarCore.position.set(spanX, t2Y + 0.034 * S, propZ);
        animGroup.add(jarBody, jarCork, jarCore);
    }

    // Tier 3 (if shelfTiers >= 4): Brass Souvenir Bells & Boxed Tea Tins
    if (shelfYList.length >= 4) {
        const t3Y = shelfYList[3];
        const bellGeo = makeLatheProfile([[0, 0], [0.044 * S, 0], [0.032 * S, 0.042 * S], [0.024 * S, 0.072 * S], [0.010 * S, 0.092 * S], [0, 0.098 * S]], 12);
        for (let b = 0; b < 2; b++) {
            const bell = makeMesh(`souvenir_brass_bell_${b + 1}`, bellGeo, matBrass);
            bell.position.set(-spanX + b * 0.11 * S, t3Y - 0.002 * S, propZ);
            animGroup.add(bell);
        }
        bellGeo.dispose();

        for (let t = 0; t < 2; t++) {
            const tx = 0.06 * S + t * 0.13 * S;
            const tin = makeMesh(`souvenir_tea_tin_${t + 1}`, makeRoundedBox(0.095 * S, 0.125 * S, 0.085 * S, 0.010 * S, 1, 2.5), t === 0 ? matSouvB : matSouvA);
            tin.position.set(tx, t3Y + 0.061 * S, propZ);
            tin.rotation.y = t === 0 ? 0.08 : -0.10;
            const tinCap = makeMesh(`souvenir_tea_cap_${t + 1}`, makeRoundedBox(0.100 * S, 0.020 * S, 0.090 * S, 0.006 * S, 1, 2.5), matBrass);
            tinCap.position.set(tx, t3Y + 0.128 * S, propZ);
            tinCap.rotation.y = tin.rotation.y;
            animGroup.add(tin, tinCap);
        }
    }

    // ---- 8. Optional Illuminated Boutique Header Signboard ----
    if (L.hasHeaderSign) {
        const signW = L.unitW * 0.88;
        const signH = 0.21 * S;
        const signD = 0.075 * S;
        const signY = L.upperTopY + L.crownH + 0.045 * S + signH * 0.5;
        const signZ = L.upperZ + 0.04 * S;

        const signFrame = markNamedPart(makeMesh('header_sign_frame', makeRecessedPanel(signW, signH, signD, 0.020 * S, 0.018 * S, 0.007 * S, { upAxis: '+z' }), matWood));
        signFrame.position.set(0, signY, signZ);
        animGroup.add(signFrame);

        const signPlaque = makeMesh('header_sign_plaque', makeRoundedBox(signW - 0.048 * S, signH - 0.048 * S, 0.012 * S, 0.003 * S, 1, 2.5), matIron);
        mountOnBounds(signPlaque, signFrame, '+z', 0.010 * S, [0, 0, 0], animGroup);
        mountSurfaceDecal('header_sign_face', signPlaque, matSignDecal, [signW - 0.056 * S, signH - 0.056 * S], { face: '+z', surfaceOffset: 0.003 * S });

        for (const sx of [-1, 1]) {
            const bx = sx * signW * 0.34;
            makeStrutBetween(`header_support_${sx > 0 ? 'l' : 'r'}`, [bx, L.upperTopY + L.crownH - 0.012 * S, signZ], [bx, signY - signH * 0.5 + 0.014 * S, signZ], 0.014 * S, matBrass, { parent: animGroup, embed: 0.010 * S });
            makeStrutBetween(`header_lamp_arm_${sx > 0 ? 'l' : 'r'}`, [bx, signY + signH * 0.5 - 0.010 * S, signZ], [bx, signY + signH * 0.5 + 0.042 * S, signZ + 0.095 * S], 0.007 * S, matBrass, { parent: animGroup, embed: 0.008 * S });
            const hood = makeMesh(`header_lamp_hood_${sx > 0 ? 'l' : 'r'}`, makeLatheProfile([[0, 0], [0.024 * S, 0], [0.016 * S, 0.030 * S], [0, 0.032 * S]], 10), matIron);
            hood.position.set(bx, signY + signH * 0.5 + 0.028 * S, signZ + 0.098 * S);
            hood.rotation.x = 0.45;
            const bulb = makeMesh(`header_lamp_bulb_${sx > 0 ? 'l' : 'r'}`, new THREE.SphereGeometry(0.014 * S, 8, 6), matGlow, false);
            bulb.position.set(bx, signY + signH * 0.5 + 0.022 * S, signZ + 0.094 * S);
            animGroup.add(hood, bulb);
        }
    }

    // ---- 9. Standard Sockets & Analytical Colliders ----
    addSocket('tabletop_center', animGroup, [0, L.counterY, L.unitD * 0.5 - 0.055 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('slot_1', animGroup, [0, shelfYList[0], propZ], [0, 0, 0], { accepts: ['pickup', 'prop_small', 'vfx_status'] });
    if (shelfYList.length >= 2) {
        addSocket('slot_2', animGroup, [-spanX * 0.35, shelfYList[1], propZ], [0, 0, 0], { accepts: ['pickup', 'prop_small', 'vfx_status'] });
    }
    if (shelfYList.length >= 3) {
        addSocket('slot_3', animGroup, [spanX * 0.35, shelfYList[2], propZ], [0, 0, 0], { accepts: ['pickup', 'prop_small', 'vfx_status'] });
    }
    addSocket('interior_socket', drawerOff, [0, -0.015 * S, -L.drawerD * 0.42], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    addSocket('top_stack', animGroup, [0, L.upperTopY + L.crownH, L.upperZ], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addAutoCollider([plinthBase, cabBody, drawerBay, counterLedge], { name: 'col_shelf_lower_base', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider([upperBack, crownCap], { name: 'col_shelf_upper_display', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}