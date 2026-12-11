// Asset: bakery_window_display | Pack: retail_shop | OpenPoly3D V1.0 Recipe
// Archetype: ergonomic_furniture (storage_display_case) | Rig: hinge_mechanism
// Parisian-style bakery window display cabinet with angled vitrine, sculpted pastries, outward rear service doors, sliding tray drawer, and optional striped awning.

export const meta = {
    id: 'bakery_window_display',
    name: 'Bakery Window Display',
    pack: 'retail_shop',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.05, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['display_case', 'openable_doors', 'openable_drawer', 'surface_placement', 'night_lighting'],
    sceneTags: ['bakery', 'pastry', 'display_case', 'retail_shop', 'furniture', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'parisian_cream', options: ['parisian_cream', 'bistro_walnut', 'mint_patisserie'] },
        widthSpan: { type: 'number', group: 'proportion', default: 1.50, min: 1.20, max: 1.95, step: 0.15 },
        shelfTiers: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        hasAwning: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Parisian Bakery Case', values: { colorway: 'parisian_cream', widthSpan: 1.50, shelfTiers: 2, hasAwning: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Pastry Counter', values: { colorway: 'mint_patisserie', widthSpan: 1.20, shelfTiers: 1, hasAwning: false, openAmount: 0.0, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Grand Patisserie Showcase', values: { colorway: 'bistro_walnut', widthSpan: 1.95, shelfTiers: 3, hasAwning: true, openAmount: 0.7, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Evening Warm Vitrine', values: { colorway: 'parisian_cream', widthSpan: 1.65, shelfTiers: 2, hasAwning: true, openAmount: 0.4, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Open-Top Mint Vitrine', values: { colorway: 'mint_patisserie', widthSpan: 1.50, shelfTiers: 3, hasAwning: false, openAmount: 0.2, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['artisan_espresso_counter', 'wooden_bread_rack', 'vintage_cash_register', 'sidewalk_chalkboard_menu'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, mountOnBounds,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
        makeBeveledExtrude, makeStrutBetween, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['parisian_cream', 'bistro_walnut', 'mint_patisserie'], 'parisian_cream');
    const widthSpan = clamp(options.widthSpan, 1.20, 1.95, 1.50);
    const shelfTiers = clampInt(options.shelfTiers, 1, 3, 2);
    const hasAwning = options.hasAwning !== undefined ? Boolean(options.hasAwning) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, widthSpan, shelfTiers, hasAwning, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        parisian_cream: { wood: '#F2E5CE', darkWood: '#8A5B36', stone: '#EFECE6', brass: '#D4A24C', awningA: '#C93B4B', awningB: '#FFF6E5', frosting: '#FFF2E2', berry: '#D6384C', glow: '#FFAD42' },
        bistro_walnut: { wood: '#7A4F2B', darkWood: '#4E311A', stone: '#E6DFD3', brass: '#CFA049', awningA: '#2E6F40', awningB: '#F7ECD8', frosting: '#F5D6BA', berry: '#C93B4B', glow: '#FF9E2C' },
        mint_patisserie: { wood: '#9AD1BD', darkWood: '#4F7D6E', stone: '#F4F7F5', brass: '#D8B05A', awningA: '#E87A88', awningB: '#FFF8EC', frosting: '#FFE0E8', berry: '#D83B68', glow: '#FFE38A' }
    };
    const pal = PALETTES[colorway] || PALETTES.parisian_cream;

    const L = strictLayout({
        S,
        caseW: widthSpan * S,
        caseD: 0.78 * S,
        plinthH: 0.07 * S,
        baseH: 0.67 * S,
        counterThick: 0.05 * S,
        counterTopY: 0.79 * S,
        vitrineH: 0.62 * S,
        roofY: 1.41 * S,
        vitrineW: (widthSpan - 0.06) * S,
        vitrineD: 0.70 * S,
        vitrineTopD: 0.50 * S,
        postThick: 0.032 * S,
        drawerW: Math.min(0.68, widthSpan * 0.44) * S,
        drawerH: 0.16 * S,
        drawerD: 0.42 * S,
        drawerStroke: 0.28 * S,
        shelfTiers,
        hasAwning
    });

    const smooth = roleProfile.smoothness || 2.4;

    const matWood = makeMat('mat_bakery_wood', 'wood_natural', { color: pal.wood, roughness: 0.70, metalness: 0.02, microKind: 'wood' });
    const matDarkWood = makeMat('mat_bakery_trim_wood', 'wood_natural', { color: pal.darkWood, roughness: 0.74, metalness: 0.02, microKind: 'wood' });
    const matStone = makeMat('mat_bakery_marble', 'stone_mineral', { color: pal.stone, roughness: 0.42, metalness: 0.03, microKind: 'stone' });
    const matBrass = makeMat('mat_bakery_brass', 'metal_hardware', { color: pal.brass, roughness: 0.25, metalness: 0.56, hdrMetalness: 0.90 });
    const matAwningA = makeMat('mat_bakery_awning_a', 'cloth_accent', { color: pal.awningA, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold' });
    const matAwningB = makeMat('mat_bakery_awning_b', 'secondary_trim', { color: pal.awningB, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold' });
    const matBasket = makeMat('mat_bakery_basket', 'wood_natural', { color: '#B98A4E', roughness: 0.84, metalness: 0.02, microKind: 'woven_basket' });
    const matCrust = makeMat('mat_pastry_crust', 'organic_skin', { color: '#D48C3B', roughness: 0.62, metalness: 0.02, microKind: 'cork' });
    const matFrosting = makeMat('mat_pastry_frosting', 'primary_surface', { color: pal.frosting, roughness: 0.36, metalness: 0.04 });
    const matBerry = makeMat('mat_pastry_berry', 'secondary_trim', { color: pal.berry, roughness: 0.18, metalness: 0.06 });
    const matGlass = makeMat('mat_vitrine_glass', 'glass_clear', {
        color: '#D8F1FA', roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.26, side: THREE.FrontSide, depthWrite: false, renderOrder: 4
    });
    const matGlow = makeMat('mat_vitrine_glow', 'emissive_core', {
        color: pal.glow, roughness: 0.14, metalness: 0.05,
        emissive: pal.glow, emissiveIntensity: nightMode ? 1.55 : 0.22,
        dayEmissive: pal.glow, dayEmissiveIntensity: 0.22,
        nightEmissive: pal.glow, nightEmissiveIntensity: 1.55
    });

    const matSignDecal = makeCanvasDecal('mat_bakery_sign_decal', (ctx, w, h) => {
        ctx.fillStyle = '#2A231E';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 10;
        ctx.strokeRect(14, 14, w - 28, h - 28);
        ctx.strokeStyle = '#F2E5CE';
        ctx.lineWidth = 2;
        ctx.strokeRect(24, 24, w - 48, h - 48);
        ctx.fillStyle = '#FFF6E5';
        ctx.font = 'bold 54px Georgia, serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('BOULANGERIE', w * 0.5, h * 0.40, w - 80);
        ctx.fillStyle = '#E8B85A';
        ctx.font = 'bold 26px sans-serif';
        ctx.fillText('FRESH PASTRIES · DAILY', w * 0.5, h * 0.72, w - 96);
    }, { width: 512, height: 256, roughness: 0.78, metalness: 0.02, transparent: false });

    const matMenuDecal = makeCanvasDecal('mat_bakery_menu_decal', (ctx, w, h) => {
        ctx.fillStyle = '#252A2E';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 8;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = '#FFF6E5';
        ctx.font = 'bold 34px Georgia, serif';
        ctx.textAlign = 'center';
        ctx.fillText('TODAY\'S SPECIALS', w * 0.5, 58, w - 60);
        ctx.fillStyle = '#E6D6BC';
        ctx.font = '24px sans-serif';
        ctx.textAlign = 'left';
        ctx.fillText('Croissant ............ 3.50', 44, 118, w - 88);
        ctx.fillText('Berry Tart ........... 4.80', 44, 162, w - 88);
        ctx.fillText('Cream Cake ........... 6.20', 44, 206, w - 88);
    }, { width: 512, height: 256, roughness: 0.80, metalness: 0.02, transparent: false });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.parisian_cream;
        if (matByName.mat_bakery_wood) matByName.mat_bakery_wood.color.set(p.wood);
        if (matByName.mat_bakery_trim_wood) matByName.mat_bakery_trim_wood.color.set(p.darkWood);
        if (matByName.mat_bakery_marble) matByName.mat_bakery_marble.color.set(p.stone);
        if (matByName.mat_bakery_brass) matByName.mat_bakery_brass.color.set(p.brass);
        if (matByName.mat_bakery_awning_a) matByName.mat_bakery_awning_a.color.set(p.awningA);
        if (matByName.mat_bakery_awning_b) matByName.mat_bakery_awning_b.color.set(p.awningB);
        if (matByName.mat_pastry_frosting) matByName.mat_pastry_frosting.color.set(p.frosting);
        if (matByName.mat_pastry_berry) matByName.mat_pastry_berry.color.set(p.berry);
        if (matByName.mat_vitrine_glow) {
            matByName.mat_vitrine_glow.color.set(p.glow);
            setDayEmissive(matByName.mat_vitrine_glow, p.glow, 0.22);
            setNightEmissive(matByName.mat_vitrine_glow, p.glow, 1.55);
        }
    });

    // ---- 1. Base Plinth, Cabinet Carcass, Wainscoting & Countertop ----
    const plinth = markNamedPart(makeMesh('cabinet_plinth', makeRoundedBox(L.caseW - 0.02 * S, L.plinthH, L.caseD - 0.02 * S, 0.012 * S, 2, smooth), matDarkWood));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const brassKick = makeMesh('cabinet_brass_kick', makeRoundedBox(L.caseW - 0.01 * S, 0.018 * S, L.caseD - 0.01 * S, 0.005 * S, 1, 2.5), matBrass);
    brassKick.position.set(0, 0.014 * S, 0);
    animGroup.add(brassKick);

    const baseCenterY = L.plinthH + L.baseH * 0.5;
    const baseCore = markNamedPart(makeMesh('cabinet_base_core', makeRoundedBox(L.caseW - 0.04 * S, L.baseH, L.caseD - 0.04 * S, 0.014 * S, 2, smooth), matWood));
    baseCore.position.set(0, baseCenterY, 0);
    animGroup.add(baseCore);

    const bayCount = widthSpan >= 1.70 ? 3 : 2;
    const bayGap = 0.045 * S;
    const bayW = (L.caseW - 0.14 * S - bayGap * (bayCount - 1)) / bayCount;
    const bayH = L.baseH - 0.12 * S;
    let centerFrontBay = null;
    for (let i = 0; i < bayCount; i++) {
        const bx = -((bayCount - 1) * 0.5) * (bayW + bayGap) + i * (bayW + bayGap);
        const bay = makeMesh(`front_wainscot_${i + 1}`, makeRecessedPanel(bayW, bayH, 0.032 * S, 0.036 * S, 0.016 * S, 0.006 * S, { upAxis: '+z' }), matWood);
        bay.position.set(bx, baseCenterY, L.caseD * 0.5 - 0.014 * S);
        animGroup.add(bay);
        if (i === Math.floor(bayCount * 0.5)) centerFrontBay = bay;
    }

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const sideBay = makeMesh(`side_wainscot_${tag}`, makeRecessedPanel(0.032 * S, bayH, L.caseD - 0.16 * S, 0.036 * S, 0.016 * S, 0.006 * S, { upAxis: sgn > 0 ? '+x' : '-x' }), matWood);
        sideBay.position.set(sgn * (L.caseW * 0.5 - 0.014 * S), baseCenterY, 0);
        animGroup.add(sideBay);

        const cornerPost = makeMesh(`base_corner_pilaster_${tag}_f`, makeRoundedBox(0.048 * S, L.baseH + 0.01 * S, 0.048 * S, 0.010 * S, 2, smooth), matDarkWood);
        cornerPost.position.set(sgn * (L.caseW * 0.5 - 0.022 * S), baseCenterY, L.caseD * 0.5 - 0.022 * S);
        const cornerPostB = makeMesh(`base_corner_pilaster_${tag}_b`, makeRoundedBox(0.048 * S, L.baseH + 0.01 * S, 0.048 * S, 0.010 * S, 2, smooth), matDarkWood);
        cornerPostB.position.set(sgn * (L.caseW * 0.5 - 0.022 * S), baseCenterY, -L.caseD * 0.5 + 0.022 * S);
        animGroup.add(cornerPost, cornerPostB);
    }

    // Front signboard plaque mounted cleanly in front of wainscoting
    const plaqueW = Math.min(0.68 * S, L.caseW * 0.46);
    const plaqueH = 0.26 * S;
    const plaqueFrame = markNamedPart(makeMesh('bakery_front_plaque', bakeConvexEdgeHighlight(makeRoundedBox(plaqueW, plaqueH, 0.024 * S, 0.008 * S, 2, 2.5)), matDarkWood));
    if (centerFrontBay) {
        mountOnBounds(plaqueFrame, centerFrontBay, '+z', 0.002 * S, [0, 0.02 * S, 0], animGroup);
        plaqueFrame.position.x = 0;
    } else {
        plaqueFrame.position.set(0, baseCenterY + 0.02 * S, L.caseD * 0.5 + 0.014 * S);
        animGroup.add(plaqueFrame);
    }
    mountSurfaceDecal('bakery_plaque_decal', plaqueFrame, matSignDecal, [plaqueW * 0.90, plaqueH * 0.84], { face: '+z', surfaceOffset: 0.0045 });

    // Rear lower ventilation panel & sliding baker's tray drawer (-Z)
    const ventY = L.plinthH + 0.16 * S;
    const rearVentPanel = makeMesh('rear_louver_panel', makeRecessedPanel(L.caseW - 0.20 * S, 0.22 * S, 0.03 * S, 0.024 * S, 0.014 * S, 0.005 * S, { upAxis: '-z' }), matDarkWood);
    rearVentPanel.position.set(0, ventY, -L.caseD * 0.5 + 0.016 * S);
    animGroup.add(rearVentPanel);
    for (let s = 0; s < 3; s++) {
        const slat = makeMesh(`rear_vent_slat_${s + 1}`, makeRoundedBox(L.caseW - 0.28 * S, 0.018 * S, 0.014 * S, 0.004 * S, 1, 2.5), matBrass);
        slat.position.set(0, ventY - 0.045 * S + s * 0.045 * S, -L.caseD * 0.5 + 0.008 * S);
        slat.rotation.x = 0.25;
        animGroup.add(slat);
    }

    const drawerY = L.plinthH + L.baseH - L.drawerH * 0.5 - 0.06 * S;
    const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_tray_pivot', animGroup, [0, drawerY, -L.caseD * 0.5 + 0.012 * S], {
        role: 'drawer_slide', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [-L.drawerStroke, 0] }, defaultOpenRatio: openAmount
    }));
    const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_slide_offset', { pos: [0, 0, -openAmount * L.drawerStroke] });
    const drawerBox = markNamedPart(makeMesh('rear_drawer_box', makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.022 * S, L.drawerH * 0.78, 0.005 * S, { upAxis: '+y' }), matDarkWood));
    drawerBox.position.set(0, 0, L.drawerD * 0.5);
    const drawerFace = makeMesh('rear_drawer_face', bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.022 * S, L.drawerH + 0.018 * S, 0.026 * S, 0.008 * S, 2, 2.5)), matWood);
    drawerFace.position.set(0, 0, -0.012 * S);
    const drawerPull = makeMesh('rear_drawer_pull', bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.022 * S, 0.024 * S, 0.006 * S, 1, 2.6)), matBrass);
    drawerPull.position.set(0, 0, -0.032 * S);
    const parchmentStack = makeMesh('drawer_parchment_stack', makeRoundedBox(L.drawerW - 0.08 * S, 0.035 * S, L.drawerD - 0.08 * S, 0.006 * S, 1, 2.5), matAwningB);
    parchmentStack.position.set(0, -L.drawerH * 0.22, L.drawerD * 0.5);
    drawerOff.add(drawerBox, drawerFace, drawerPull, parchmentStack);

    // Honed marble countertop deck
    const counterSlab = markNamedPart(makeMesh('cabinet_countertop', makeRoundedBox(L.caseW + 0.03 * S, L.counterThick, L.caseD + 0.03 * S, 0.015 * S, 2, smooth), matStone));
    counterSlab.position.set(0, L.counterTopY - L.counterThick * 0.5, 0);
    animGroup.add(counterSlab);

    // ---- 2. Slanted Brass & Glass Vitrine Display Case ----
    const zBack = -L.vitrineD * 0.5;
    const zFrontBot = L.vitrineD * 0.5;
    const zFrontTop = zBack + L.vitrineTopD;
    const slopeMidZ = (zFrontBot + zFrontTop) * 0.5;
    const slopeDZ = zFrontBot - zFrontTop;
    const slopeLen = Math.hypot(L.vitrineH, slopeDZ);
    const slopeAng = Math.atan2(slopeDZ, L.vitrineH);

    // Bottom brass sill rails & top brass header frame
    const sillFront = makeMesh('vitrine_sill_front', makeRoundedBox(L.vitrineW, 0.028 * S, 0.032 * S, 0.006 * S, 1, 2.5), matBrass);
    sillFront.position.set(0, L.counterTopY + 0.012 * S, zFrontBot - 0.012 * S);
    const sillBack = makeMesh('vitrine_sill_back', makeRoundedBox(L.vitrineW, 0.028 * S, 0.032 * S, 0.006 * S, 1, 2.5), matBrass);
    sillBack.position.set(0, L.counterTopY + 0.012 * S, zBack + 0.012 * S);
    const topFrontRail = makeMesh('vitrine_top_front_rail', makeRoundedBox(L.vitrineW + 0.02 * S, 0.036 * S, 0.038 * S, 0.008 * S, 2, 2.5), matBrass);
    topFrontRail.position.set(0, L.roofY - 0.016 * S, zFrontTop);
    const topBackRail = makeMesh('vitrine_top_back_rail', makeRoundedBox(L.vitrineW + 0.02 * S, 0.036 * S, 0.038 * S, 0.008 * S, 2, 2.5), matBrass);
    topBackRail.position.set(0, L.roofY - 0.016 * S, zBack + 0.012 * S);
    animGroup.add(sillFront, sillBack, topFrontRail, topBackRail);

    // Vitrine brass corner mullions & side glass
    const sideGlassPts = [
        [zBack + 0.018 * S, 0],
        [zFrontBot - 0.018 * S, 0],
        [zFrontTop - 0.008 * S, L.vitrineH - 0.02 * S],
        [zBack + 0.018 * S, L.vitrineH - 0.02 * S]
    ];
    const sideGlassGeo = makeBeveledExtrude(sideGlassPts, 0.010 * S, 0.002 * S, { axis: 'x' });
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const px = sgn * (L.vitrineW * 0.5 - L.postThick * 0.5);
        const postBack = makeMesh(`vitrine_post_back_${tag}`, makeRoundedBox(L.postThick, L.vitrineH, L.postThick, 0.007 * S, 1, 2.5), matBrass);
        postBack.position.set(px, L.counterTopY + L.vitrineH * 0.5, zBack + 0.014 * S);
        animGroup.add(postBack);
        makeStrutBetween(`vitrine_post_front_${tag}`, [px, L.counterTopY + 0.012 * S, zFrontBot - 0.012 * S], [px, L.roofY - 0.016 * S, zFrontTop], L.postThick * 0.52, matBrass, { parent: animGroup, embed: 0.012 * S });
        makeStrutBetween(`vitrine_top_side_${tag}`, [px, L.roofY - 0.016 * S, zBack + 0.014 * S], [px, L.roofY - 0.016 * S, zFrontTop], L.postThick * 0.50, matBrass, { parent: animGroup, embed: 0.012 * S });

        const sideGlass = makeMesh(`vitrine_glass_side_${tag}`, sideGlassGeo, matGlass, false);
        sideGlass.position.set(px, L.counterTopY + 0.01 * S, 0);
        animGroup.add(sideGlass);
    }
    sideGlassGeo.dispose();

    // Slanted front glass & top glass canopy lid
    const frontGlass = markNamedPart(makeMesh('vitrine_glass_front', makeRoundedBox(L.vitrineW - L.postThick * 1.6, slopeLen - 0.02 * S, 0.012 * S, 0.003 * S, 1, 2.6), matGlass, false));
    frontGlass.position.set(0, L.counterTopY + L.vitrineH * 0.5, slopeMidZ);
    frontGlass.rotation.x = -slopeAng;
    const topGlass = makeMesh('vitrine_glass_top', makeRoundedBox(L.vitrineW - 0.02 * S, 0.016 * S, L.vitrineTopD - 0.02 * S, 0.004 * S, 1, 2.6), matGlass, false);
    topGlass.position.set(0, L.roofY, (zBack + zFrontTop) * 0.5);
    animGroup.add(frontGlass, topGlass);

    // Warm interior showcase LED strip mounted under top front rail
    const ledBarHousing = makeMesh('vitrine_led_housing', makeRoundedBox(L.vitrineW - 0.08 * S, 0.018 * S, 0.022 * S, 0.004 * S, 1, 2.5), matBrass);
    ledBarHousing.position.set(0, L.roofY - 0.036 * S, zFrontTop - 0.028 * S);
    const ledStrip = markNamedPart(makeMesh('vitrine_led_strip', makeRoundedBox(L.vitrineW - 0.12 * S, 0.010 * S, 0.014 * S, 0.003 * S, 1, 2.5), matGlow, false));
    ledStrip.position.set(0, L.roofY - 0.044 * S, zFrontTop - 0.028 * S);
    animGroup.add(ledBarHousing, ledStrip);

    // ---- 3. Outward-Swinging Rear Service Doors (-Z Face, Zero Interior Clipping) ----
    const rearInnerW = L.vitrineW - L.postThick * 2.2;
    const doorW = rearInnerW * 0.5 - 0.006 * S;
    const doorH = L.vitrineH - 0.048 * S;
    const doorMidY = L.counterTopY + L.vitrineH * 0.5;
    const doorHingeX = rearInnerW * 0.5;
    const doorHingeZ = zBack + 0.004 * S;

    const buildRearDoor = (side) => {
        const isLeft = side === 'l';
        const sgn = isLeft ? 1 : -1;
        // +X hinge (door_l_pivot) leaf extends along -X -> negative Y rotates outward toward -Z
        // -X hinge (door_r_pivot) leaf extends along +X -> positive Y rotates outward toward -Z
        const limitsY = isLeft ? [-105, 0] : [0, 105];
        const previewRotY = isLeft ? -openAmount * 1.45 : openAmount * 1.45;
        const pivot = markNamedPart(mountPivotAtLocal(`door_${side}_pivot`, animGroup, [sgn * doorHingeX, doorMidY, doorHingeZ], {
            role: 'service_door', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
            limitsDeg: { y: limitsY }, defaultOpenRatio: openAmount
        }));
        const off = makeOffsetGroup(pivot, `door_${side}_offset`, { rot: [0, previewRotY, 0] });
        const leafCenterX = -sgn * (doorW * 0.5);
        const frameThick = 0.022 * S;
        const topBar = makeMesh(`door_${side}_frame_top`, makeRoundedBox(doorW, frameThick, 0.020 * S, 0.005 * S, 1, 2.5), matBrass);
        topBar.position.set(leafCenterX, doorH * 0.5 - frameThick * 0.5, 0);
        const botBar = makeMesh(`door_${side}_frame_bot`, makeRoundedBox(doorW, frameThick, 0.020 * S, 0.005 * S, 1, 2.5), matBrass);
        botBar.position.set(leafCenterX, -doorH * 0.5 + frameThick * 0.5, 0);
        const outerStile = makeMesh(`door_${side}_stile_outer`, makeRoundedBox(frameThick, doorH, 0.020 * S, 0.005 * S, 1, 2.5), matBrass);
        outerStile.position.set(-sgn * (frameThick * 0.5), 0, 0);
        const innerStile = makeMesh(`door_${side}_stile_inner`, makeRoundedBox(frameThick, doorH, 0.020 * S, 0.005 * S, 1, 2.5), matBrass);
        innerStile.position.set(-sgn * (doorW - frameThick * 0.5), 0, 0);
        const pane = makeMesh(`door_${side}_glass`, makeRoundedBox(doorW - frameThick * 1.8, doorH - frameThick * 1.8, 0.010 * S, 0.002 * S, 1, 2.5), matGlass, false);
        pane.position.set(leafCenterX, 0, 0);
        const handle = makeMesh(`door_${side}_handle`, makeRoundedBox(0.014 * S, 0.11 * S, 0.024 * S, 0.005 * S, 1, 2.5), matDarkWood);
        handle.position.set(-sgn * (doorW - frameThick * 1.3), 0, -0.018 * S);
        off.add(topBar, botBar, outerStile, innerStile, pane, handle);
    };
    buildRearDoor('l');
    buildRearDoor('r');

    // ---- 4. Interior Tiered Shelves & Sculpted Pastries ----
    const cakeStandGeo = makeLatheProfile([
        [0, 0], [0.075 * S, 0], [0.068 * S, 0.016 * S], [0.024 * S, 0.032 * S],
        [0.020 * S, 0.088 * S], [0.135 * S, 0.098 * S], [0.138 * S, 0.112 * S], [0, 0.112 * S]
    ], 14);
    const tartCupGeo = makeLatheProfile([
        [0, 0], [0.040 * S, 0], [0.048 * S, 0.026 * S], [0.042 * S, 0.028 * S], [0, 0.022 * S]
    ], 10);
    const cupcakeGeo = makeLatheProfile([
        [0, 0], [0.028 * S, 0], [0.038 * S, 0.034 * S], [0.032 * S, 0.056 * S], [0.014 * S, 0.074 * S], [0, 0.080 * S]
    ], 10);

    // Deck Tier 1 (Marble Countertop): Hero Layer Cake + Bread Basket
    const cakeX = L.vitrineW * 0.22;
    const cakeZ = 0.02 * S;
    const cakeStand = markNamedPart(makeMesh('pastry_cake_stand', cakeStandGeo, matBrass));
    cakeStand.position.set(cakeX, L.counterTopY, cakeZ);
    animGroup.add(cakeStand);
    const cakeBaseY = L.counterTopY + 0.110 * S;
    const cakeTier1 = makeMesh('pastry_cake_tier1', makeLatheProfile([[0, 0], [0.112 * S, 0], [0.115 * S, 0.012 * S], [0.112 * S, 0.078 * S], [0.104 * S, 0.086 * S], [0, 0.086 * S]], 16), matFrosting);
    cakeTier1.position.set(cakeX, cakeBaseY, cakeZ);
    const cakeTier2 = makeMesh('pastry_cake_tier2', makeLatheProfile([[0, 0], [0.074 * S, 0], [0.076 * S, 0.010 * S], [0.074 * S, 0.064 * S], [0.066 * S, 0.072 * S], [0, 0.072 * S]], 14), matFrosting);
    cakeTier2.position.set(cakeX, cakeBaseY + 0.082 * S, cakeZ);
    animGroup.add(cakeTier1, cakeTier2);
    for (let b = 0; b < 5; b++) {
        const ang = (b / 5) * Math.PI * 2;
        const rRing = 0.042 * S;
        const berry = makeMesh(`pastry_cake_berry_${b + 1}`, new THREE.SphereGeometry(0.014 * S, 8, 6), matBerry);
        berry.position.set(cakeX + Math.cos(ang) * rRing, cakeBaseY + 0.160 * S, cakeZ + Math.sin(ang) * rRing);
        animGroup.add(berry);
    }

    const basketX = -L.vitrineW * 0.22;
    const basketZ = 0.03 * S;
    const basket = markNamedPart(makeMesh('pastry_bread_basket', makeRecessedPanel(0.38 * S, 0.095 * S, 0.28 * S, 0.022 * S, 0.072 * S, 0.008 * S, { upAxis: '+y' }), matBasket));
    basket.position.set(basketX, L.counterTopY + 0.048 * S, basketZ);
    animGroup.add(basket);
    const boule = makeMesh('pastry_sourdough_boule', makeRoundedBox(0.16 * S, 0.095 * S, 0.14 * S, 0.042 * S, 2, 2.2), matCrust);
    boule.position.set(basketX - 0.06 * S, L.counterTopY + 0.082 * S, basketZ + 0.01 * S);
    boule.rotation.y = (rand() - 0.5) * 0.14;
    const baguette = makeMesh('pastry_baguette', makeRoundedBox(0.068 * S, 0.058 * S, 0.24 * S, 0.024 * S, 2, 2.2), matCrust);
    baguette.position.set(basketX + 0.07 * S, L.counterTopY + 0.085 * S, basketZ - 0.01 * S);
    baguette.rotation.set(0.12, 0.18, 0);
    animGroup.add(boule, baguette);

    // Upper Glass Shelves (shelfTiers >= 2 and 3)
    const upperTierCount = shelfTiers - 1;
    for (let t = 0; t < upperTierCount; t++) {
        const frac = upperTierCount === 1 ? 0.52 : (t === 0 ? 0.42 : 0.72);
        const shelfY = L.counterTopY + L.vitrineH * frac;
        const frontLimitZ = zFrontBot - slopeDZ * frac - 0.045 * S;
        const backLimitZ = zBack + 0.045 * S;
        const shelfD = Math.max(0.24 * S, frontLimitZ - backLimitZ);
        const shelfMidZ = (frontLimitZ + backLimitZ) * 0.5;
        const shelfW = L.vitrineW - 0.08 * S;

        const shelfGlass = markNamedPart(makeMesh(`vitrine_shelf_${t + 1}`, makeRoundedBox(shelfW, 0.014 * S, shelfD, 0.004 * S, 1, 2.5), matGlass, false));
        shelfGlass.position.set(0, shelfY, shelfMidZ);
        animGroup.add(shelfGlass);

        for (const sgn of [-1, 1]) {
            const bracket = makeMesh(`shelf_${t + 1}_bracket_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.024 * S, 0.022 * S, shelfD - 0.02 * S, 0.005 * S, 1, 2.5), matBrass);
            bracket.position.set(sgn * (shelfW * 0.5 - 0.008 * S), shelfY - 0.014 * S, shelfMidZ);
            animGroup.add(bracket);
        }

        // Brass pastry trays + pastries per tier
        const trayCount = widthSpan >= 1.65 ? 3 : 2;
        const traySpan = (shelfW - 0.12 * S) / trayCount;
        const trayW = traySpan - 0.05 * S;
        const trayD = shelfD - 0.06 * S;
        for (let k = 0; k < trayCount; k++) {
            const tx = -((trayCount - 1) * 0.5) * traySpan + k * traySpan;
            const tray = makeMesh(`shelf_${t + 1}_tray_${k + 1}`, makeRoundedBox(trayW, 0.014 * S, trayD, 0.005 * S, 1, 2.5), matBrass);
            tray.position.set(tx, shelfY + 0.012 * S, shelfMidZ);
            animGroup.add(tray);

            if (t === 0 && k % 2 === 0) {
                // Sculpted crescent croissants
                for (let c = 0; c < 2; c++) {
                    const cx = tx + (c === 0 ? -trayW * 0.22 : trayW * 0.22);
                    const cPts = [[-0.042 * S, 0, -0.020 * S], [-0.020 * S, 0.006 * S, 0.018 * S], [0, 0.010 * S, 0.026 * S], [0.020 * S, 0.006 * S, 0.018 * S], [0.042 * S, 0, -0.020 * S]];
                    const cGeo = makeTaperedTube(cPts, [0.010 * S, 0.020 * S, 0.026 * S, 0.020 * S, 0.010 * S], 10, 7);
                    const croissant = makeMesh(`pastry_croissant_${t + 1}_${k}_${c}`, cGeo, matCrust);
                    croissant.position.set(cx, shelfY + 0.036 * S, shelfMidZ);
                    croissant.rotation.y = (rand() - 0.5) * 0.22;
                    animGroup.add(croissant);
                    cGeo.dispose();
                }
            } else if (t === 0) {
                // Berry tarts
                for (let b = 0; b < 2; b++) {
                    const bx = tx + (b === 0 ? -trayW * 0.22 : trayW * 0.22);
                    const tart = makeMesh(`pastry_tart_${t + 1}_${k}_${b}`, tartCupGeo, matCrust);
                    tart.position.set(bx, shelfY + 0.018 * S, shelfMidZ);
                    const topping = makeMesh(`pastry_tart_top_${t + 1}_${k}_${b}`, new THREE.SphereGeometry(0.032 * S, 8, 6), matBerry);
                    topping.scale.set(1, 0.55, 1);
                    topping.position.set(bx, shelfY + 0.044 * S, shelfMidZ);
                    animGroup.add(tart, topping);
                }
            } else {
                // Frosted cupcakes on top tier
                for (let p = 0; p < 2; p++) {
                    const px = tx + (p === 0 ? -trayW * 0.22 : trayW * 0.22);
                    const cup = makeMesh(`pastry_cupcake_${t + 1}_${k}_${p}`, cupcakeGeo, matFrosting);
                    cup.position.set(px, shelfY + 0.018 * S, shelfMidZ);
                    const cherry = makeMesh(`pastry_cupcake_cherry_${t + 1}_${k}_${p}`, new THREE.SphereGeometry(0.011 * S, 6, 5), matBerry);
                    cherry.position.set(px, shelfY + 0.098 * S, shelfMidZ);
                    animGroup.add(cup, cherry);
                }
            }
        }
    }
    cakeStandGeo.dispose(); tartCupGeo.dispose(); cupcakeGeo.dispose();

    // ---- 5. Optional Striped Bakery Awning & Pendant Glow Bulbs ----
    let awningColliderTarget = null;
    if (L.hasAwning) {
        const awningW = L.caseW + 0.08 * S;
        const awningBaseY = L.roofY + 0.22 * S;
        const awningFrontY = L.roofY + 0.05 * S;
        const awningBackZ = zBack + 0.04 * S;
        const awningFrontZ = zFrontBot + 0.14 * S;
        const awningRunZ = awningFrontZ - awningBackZ;
        const awningDropY = awningBaseY - awningFrontY;
        const awningSlopeLen = Math.hypot(awningRunZ, awningDropY);
        const awningPitch = Math.atan2(awningDropY, awningRunZ);
        const stripeCount = Math.max(6, Math.round(widthSpan * 5));
        const stripeW = awningW / stripeCount;

        const awningGroup = markNamedPart(K.makeGroup('bakery_awning_assembly'));
        animGroup.add(awningGroup);
        awningColliderTarget = awningGroup;

        for (let i = 0; i < stripeCount; i++) {
            const sx = -awningW * 0.5 + (i + 0.5) * stripeW;
            const matStripe = i % 2 === 0 ? matAwningA : matAwningB;
            const slat = makeMesh(`awning_stripe_${i + 1}`, makeRoundedBox(stripeW - 0.004 * S, 0.032 * S, awningSlopeLen, 0.008 * S, 1, 2.4), matStripe);
            slat.position.set(sx, (awningBaseY + awningFrontY) * 0.5, (awningBackZ + awningFrontZ) * 0.5);
            slat.rotation.x = awningPitch;
            const valance = makeMesh(`awning_valance_${i + 1}`, makeRoundedBox(stripeW - 0.005 * S, 0.085 * S, 0.022 * S, 0.009 * S, 1, 2.3), matStripe);
            valance.position.set(sx, awningFrontY - 0.042 * S, awningFrontZ - 0.010 * S);
            awningGroup.add(slat, valance);
        }

        // Brass vertical awning stanchions & diagonal braces
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const bx = sgn * (L.vitrineW * 0.5 - L.postThick * 0.5);
            makeStrutBetween(`awning_stanchion_back_${tag}`, [bx, L.roofY - 0.02 * S, zBack + 0.02 * S], [bx, awningBaseY - 0.01 * S, awningBackZ + 0.04 * S], 0.015 * S, matBrass, { parent: awningGroup, embed: 0.015 * S });
            makeStrutBetween(`awning_brace_front_${tag}`, [bx, L.roofY - 0.02 * S, zFrontTop - 0.01 * S], [bx, awningFrontY + 0.01 * S, awningFrontZ - 0.08 * S], 0.013 * S, matBrass, { parent: awningGroup, embed: 0.015 * S });
            // Warm mini pendant lamp tucked under awning front
            const lampCap = makeMesh(`awning_lamp_cap_${tag}`, makeLatheProfile([[0, 0.03 * S], [0.026 * S, 0.022 * S], [0.036 * S, 0], [0, 0]], 10), matBrass);
            lampCap.position.set(bx * 0.72, awningFrontY - 0.015 * S, awningFrontZ - 0.12 * S);
            const lampBulb = makeMesh(`awning_lamp_bulb_${tag}`, new THREE.SphereGeometry(0.022 * S, 8, 6), matGlow, false);
            lampBulb.position.set(bx * 0.72, awningFrontY - 0.032 * S, awningFrontZ - 0.12 * S);
            awningGroup.add(lampCap, lampBulb);
        }
    } else {
        // Clean open-top brass menu stand perched on top left of vitrine roof
        const standX = -L.vitrineW * 0.28;
        const menuW = 0.42 * S;
        const menuH = 0.22 * S;
        const menuFrame = markNamedPart(makeMesh('roof_menu_board', bakeConvexEdgeHighlight(makeRoundedBox(menuW, menuH, 0.022 * S, 0.008 * S, 2, 2.5)), matDarkWood));
        menuFrame.position.set(standX, L.roofY + menuH * 0.5 + 0.024 * S, (zBack + zFrontTop) * 0.5);
        animGroup.add(menuFrame);
        mountSurfaceDecal('roof_menu_decal', menuFrame, matMenuDecal, [menuW * 0.90, menuH * 0.84], { face: '+z', surfaceOffset: 0.0045 });
        for (const sgn of [-1, 1]) {
            makeStrutBetween(`roof_menu_leg_${sgn > 0 ? 'l' : 'r'}`, [standX + sgn * 0.12 * S, L.roofY - 0.006 * S, (zBack + zFrontTop) * 0.5], [standX + sgn * 0.12 * S, L.roofY + 0.034 * S, (zBack + zFrontTop) * 0.5], 0.010 * S, matBrass, { parent: animGroup, embed: 0.012 * S });
        }
    }

    // ---- 6. Sockets & Colliders ----
    addSocket('tabletop_center', animGroup, [0, L.counterTopY, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('top_stack', animGroup, [0, L.roofY + 0.012 * S, (zBack + zFrontTop) * 0.5], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('interior_socket', drawerOff, [0, -0.02 * S, L.drawerD * 0.45], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });

    addAutoCollider([plinth, baseCore, counterSlab, frontGlass], { name: 'col_bakery_case', type: 'box', parentNode: animGroup, layer: 'prop' });
    if (awningColliderTarget) {
        addAutoCollider(awningColliderTarget, { name: 'col_bakery_awning', type: 'box', parentNode: animGroup, layer: 'prop' });
    }

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}