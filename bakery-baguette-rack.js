// Asset: bakery_baguette_rack | Pack: retail_shop | OpenPoly3D V1.0 Recipe
// Archetype: ergonomic_furniture (storage_display_case) | Rig: hinge_mechanism
// Features: Woven wicker baguette bin, sculpted scored baguettes, pull-out crumb drawer, hinged acrylic shield, chalkboard header

export const meta = {
    id: 'bakery_baguette_rack',
    name: 'Bakery Baguette Rack',
    pack: 'retail_shop',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.78, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['storage_display_case', 'openable_drawer', 'hinged_cover', 'surface_placement'],
    sceneTags: ['bakery', 'baguette', 'bread', 'rack', 'retail', 'patisserie', 'wood', 'wicker', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'parisian_oak', options: ['parisian_oak', 'bistro_walnut', 'cream_patisserie'] },
        widthSpan: { type: 'number', group: 'proportion', default: 1.10, min: 0.85, max: 1.35, step: 0.05 },
        hasChalkboardHeader: { type: 'boolean', group: 'structure', default: true },
        baguetteFill: { type: 'select', group: 'structure', default: 'full', options: ['full', 'half', 'empty'] },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Parisian Boulangerie', values: { colorway: 'parisian_oak', widthSpan: 1.10, hasChalkboardHeader: true, baguetteFill: 'full', openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Corner Rack', values: { colorway: 'cream_patisserie', widthSpan: 0.85, hasChalkboardHeader: false, baguetteFill: 'half', openAmount: 0.0, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Grand Open Display', values: { colorway: 'bistro_walnut', widthSpan: 1.35, hasChalkboardHeader: true, baguetteFill: 'full', openAmount: 0.8, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Evening Bakery Glow', values: { colorway: 'bistro_walnut', widthSpan: 1.10, hasChalkboardHeader: true, baguetteFill: 'half', openAmount: 0.4, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Empty Restock Rack', values: { colorway: 'cream_patisserie', widthSpan: 1.20, hasChalkboardHeader: false, baguetteFill: 'empty', openAmount: 0.6, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['bakery_pastry_display_case', 'cafe_espresso_bar_counter', 'artisan_bread_checkout_desk', 'patisserie_menu_easel'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, strictLayout,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeGroup, mountPivotAtLocal, makeOffsetGroup, mountOnBounds,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube, makeSmoothBlob, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['parisian_oak', 'bistro_walnut', 'cream_patisserie'], 'parisian_oak');
    const widthSpan = clamp(options.widthSpan, 0.85, 1.35, 1.10);
    const hasChalkboardHeader = options.hasChalkboardHeader !== undefined ? Boolean(options.hasChalkboardHeader) : true;
    const baguetteFill = pick(options.baguetteFill, ['full', 'half', 'empty'], 'full');
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, widthSpan, hasChalkboardHeader, baguetteFill, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        parisian_oak: { wood: '#A46E3E', woodDark: '#724926', wicker: '#C9975A', iron: '#343A42', brass: '#D6A44B', linen: '#F5ECDC', crust: '#C87D32', flour: '#F0DFC2', chalk: '#26302B', glow: '#FFAD42' },
        bistro_walnut: { wood: '#6B4327', woodDark: '#472B18', wicker: '#B6834B', iron: '#2A2F36', brass: '#DFB057', linen: '#EDE2CE', crust: '#BF732B', flour: '#EBD7B7', chalk: '#1F2623', glow: '#FF9E2C' },
        cream_patisserie: { wood: '#E8DAC2', woodDark: '#BFA988', wicker: '#C89B62', iron: '#4A515B', brass: '#D4A24C', linen: '#FFF7EA', crust: '#CC8136', flour: '#F5E7CE', chalk: '#2A3832', glow: '#FFD078' }
    };
    const pal = PALETTES[colorway] || PALETTES.parisian_oak;

    const L = strictLayout({
        S,
        rackW: widthSpan * S,
        rackD: 0.56 * S,
        footH: 0.08 * S,
        plinthH: 0.34 * S,
        baseTopY: 0.42 * S,
        counterY: 1.06 * S,
        counterThick: 0.044 * S,
        postW: 0.056 * S,
        postTopY: (hasChalkboardHeader ? 1.66 : 1.13) * S,
        headerH: 0.34 * S,
        drawerW: (widthSpan - 0.18) * S,
        drawerH: 0.21 * S,
        drawerD: 0.44 * S,
        drawerStroke: 0.28 * S,
        binW: (widthSpan - 0.14) * S,
        binH: 0.46 * S,
        binD: 0.40 * S,
        shieldH: 0.24 * S,
        shieldD: 0.36 * S,
        maxShieldDeg: 68,
        smooth: roleProfile.smoothness || 2.4
    });

    const matWood = makeMat('mat_rack_wood', 'wood_natural', { color: pal.wood, roughness: 0.72, metalness: 0.02, aoMode: 'warm' });
    const matWoodDark = makeMat('mat_rack_wood_dark', 'wood_natural', { color: pal.woodDark, roughness: 0.76, metalness: 0.02, aoMode: 'warm' });
    const matWicker = makeMat('mat_rack_wicker', 'secondary_trim', { color: pal.wicker, roughness: 0.86, metalness: 0.02, microKind: 'woven_basket', aoMode: 'warm' });
    const matLinen = makeMat('mat_rack_linen', 'cloth_accent', { color: pal.linen, roughness: 0.88, metalness: 0.0, microKind: 'cloth_fold' });
    const matIron = makeMat('mat_rack_iron', 'metal_hardware', { color: pal.iron, roughness: 0.34, metalness: 0.52, hdrMetalness: 0.85 });
    const matBrass = makeMat('mat_rack_brass', 'metal_hardware', { color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90 });
    const matBread = makeMat('mat_bread_crust', 'organic_skin', { color: pal.crust, roughness: 0.76, metalness: 0.02, microKind: 'cork', aoMode: 'warm' });
    const matFlour = makeMat('mat_bread_flour', 'secondary_trim', { color: pal.flour, roughness: 0.90, metalness: 0.0 });
    const matKraft = makeMat('mat_kraft_paper', 'cloth_accent', { color: '#C69C6D', roughness: 0.86, metalness: 0.0 });
    const matGlass = makeMat('mat_acrylic_shield', 'glass_clear', {
        color: '#E6F5FC', roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.34, depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_lamp_glow', 'emissive_core', {
        color: pal.glow, roughness: 0.14, metalness: 0.05,
        emissive: pal.glow, emissiveIntensity: nightMode ? 1.45 : 0.18,
        dayEmissive: pal.glow, dayEmissiveIntensity: 0.18,
        nightEmissive: pal.glow, nightEmissiveIntensity: 1.45
    });

    const chalkDecalMat = makeCanvasDecal('mat_chalkboard_decal', (ctx, w, h) => {
        ctx.fillStyle = pal.chalk;
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#E8DFC8';
        ctx.lineWidth = 8;
        ctx.strokeRect(18, 18, w - 36, h - 36);
        ctx.lineWidth = 2;
        ctx.strokeRect(28, 28, w - 56, h - 56);
        ctx.fillStyle = '#F7E7B4';
        ctx.font = 'bold 54px Georgia, serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('BOULANGERIE', w * 0.5, h * 0.33, w - 80);
        ctx.strokeStyle = '#D6A44B';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(w * 0.18, h * 0.50);
        ctx.lineTo(w * 0.82, h * 0.50);
        ctx.stroke();
        ctx.fillStyle = '#FFF6E5';
        ctx.font = 'bold 34px sans-serif';
        ctx.fillText('FRESH BAGUETTES · 2.50', w * 0.5, h * 0.68, w - 80);
        ctx.fillStyle = '#D9CCB2';
        ctx.font = 'italic 24px Georgia, serif';
        ctx.fillText('Baked Warm Every Morning', w * 0.5, h * 0.84, w - 90);
    }, { width: 512, height: 256, roughness: 0.84, transparent: false });

    const labelDecalMat = makeCanvasDecal('mat_drawer_label_decal', (ctx, w, h) => {
        ctx.fillStyle = '#F5EBDA';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#6E4726';
        ctx.lineWidth = 6;
        ctx.strokeRect(8, 8, w - 16, h - 16);
        ctx.fillStyle = '#3B2818';
        ctx.font = 'bold 42px Georgia, serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('BAGS & CRUMB', w * 0.5, h * 0.52, w - 28);
    }, { width: 256, height: 96, roughness: 0.72, transparent: false });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.parisian_oak;
        if (matByName.mat_rack_wood) matByName.mat_rack_wood.color.set(p.wood);
        if (matByName.mat_rack_wood_dark) matByName.mat_rack_wood_dark.color.set(p.woodDark);
        if (matByName.mat_rack_wicker) matByName.mat_rack_wicker.color.set(p.wicker);
        if (matByName.mat_rack_iron) matByName.mat_rack_iron.color.set(p.iron);
        if (matByName.mat_rack_brass) matByName.mat_rack_brass.color.set(p.brass);
        if (matByName.mat_rack_linen) matByName.mat_rack_linen.color.set(p.linen);
        if (matByName.mat_lamp_glow) {
            matByName.mat_lamp_glow.color.set(p.glow);
            setDayEmissive(matByName.mat_lamp_glow, p.glow, 0.18);
            setNightEmissive(matByName.mat_lamp_glow, p.glow, 1.45);
        }
    });

    // --- 1. Primary Structural Base, Turned Feet & Recessed Lower Cabinet ---
    const footGeo = makeLatheProfile([
        [0, 0], [0.022 * S, 0], [0.028 * S, 0.022 * S],
        [0.036 * S, 0.055 * S], [0.028 * S, L.footH + 0.015 * S], [0, L.footH + 0.015 * S]
    ], 12);
    const ferruleGeo = makeLatheProfile([
        [0, 0], [0.023 * S, 0], [0.027 * S, 0.024 * S], [0, 0.024 * S]
    ], 12);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const fx = sx * (L.rackW * 0.5 - 0.075 * S);
            const fz = sz * (L.rackD * 0.5 - 0.075 * S);
            const foot = markNamedPart(makeMesh(`rack_foot_${tag}`, footGeo, matWoodDark));
            foot.position.set(fx, 0, fz);
            const fer = makeMesh(`rack_ferrule_${tag}`, ferruleGeo, matBrass);
            fer.position.set(fx, 0, fz);
            animGroup.add(foot, fer);
        }
    }
    footGeo.dispose();
    ferruleGeo.dispose();

    const plinthBot = markNamedPart(makeMesh('rack_plinth_base', makeRoundedBox(L.rackW, 0.05 * S, L.rackD, 0.012 * S, 2, L.smooth), matWoodDark));
    plinthBot.position.set(0, L.footH + 0.025 * S, 0);
    animGroup.add(plinthBot);

    const lowerBodyH = L.plinthH - 0.05 * S;
    const lowerBodyY = L.footH + 0.05 * S + lowerBodyH * 0.5 - 0.004 * S;
    const cabinetCavity = markNamedPart(makeMesh(
        'rack_lower_cabinet',
        makeRecessedPanel(L.rackW - 0.02 * S, lowerBodyH, L.rackD - 0.02 * S, 0.055 * S, L.drawerD - 0.04 * S, 0.010 * S, { upAxis: '+z' }),
        matWood
    ));
    cabinetCavity.position.set(0, lowerBodyY, 0);
    animGroup.add(cabinetCavity);

    const midDeck = markNamedPart(makeMesh('rack_bin_deck', makeRoundedBox(L.rackW + 0.016 * S, 0.036 * S, L.rackD + 0.016 * S, 0.010 * S, 2, L.smooth), matWoodDark));
    midDeck.position.set(0, L.baseTopY, 0);
    animGroup.add(midDeck);

    // --- 2. Pull-Out Crumb & Paper-Bag Drawer (Prismatic Slide) ---
    const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_crumb_pivot', animGroup, [0, lowerBodyY, L.rackD * 0.5 - 0.012 * S], {
        role: 'drawer_slide', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [0, L.drawerStroke] }, defaultOpenRatio: openAmount
    }));
    const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_crumb_offset', { pos: [0, 0, openAmount * L.drawerStroke] });

    const drawerBox = markNamedPart(makeMesh(
        'rack_drawer_box',
        makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.018 * S, L.drawerH * 0.78, 0.005 * S, { upAxis: '+y' }),
        matWoodDark
    ));
    drawerBox.position.set(0, -0.005 * S, -L.drawerD * 0.5 - 0.004 * S);
    const drawerFront = makeMesh(
        'rack_drawer_front',
        bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.022 * S, L.drawerH + 0.018 * S, 0.024 * S, 0.008 * S, 2, L.smooth)),
        matWood
    );
    drawerFront.position.set(0, 0, 0.006 * S);

    const labelFrame = makeMesh('rack_drawer_label_frame', bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.062 * S, 0.012 * S, 0.004 * S, 1, 2.5)), matBrass);
    mountOnBounds(labelFrame, drawerFront, '+z', 0.002 * S, [0, 0.036 * S, 0], drawerOff);
    mountSurfaceDecal('rack_drawer_label_decal', labelFrame, labelDecalMat, [0.132 * S, 0.044 * S], { face: '+z', surfaceOffset: 0.003 * S });

    const drawerHandleBar = makeMesh('rack_drawer_handle', bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.020 * S, 0.018 * S, 0.006 * S, 1, 2.6)), matBrass);
    drawerHandleBar.position.set(0, -0.042 * S, 0.036 * S);
    for (const sx of [-1, 1]) {
        const post = makeMesh(`rack_drawer_handle_post_${sx > 0 ? 'l' : 'r'}`, makeRoundedBox(0.018 * S, 0.018 * S, 0.026 * S, 0.004 * S, 1, 2.6), matBrass);
        post.position.set(sx * 0.072 * S, -0.042 * S, 0.022 * S);
        drawerOff.add(post);
    }

    // Folded kraft paper bread bags nested inside drawer
    for (let i = 0; i < 3; i++) {
        const bag = makeMesh(`drawer_kraft_bag_${i + 1}`, makeRoundedBox(L.drawerW * 0.36, 0.018 * S, L.drawerD * 0.64, 0.004 * S, 1, 2.5), matKraft);
        bag.position.set(-L.drawerW * 0.22 + i * 0.008 * S, -L.drawerH * 0.32 + i * 0.020 * S, -L.drawerD * 0.48);
        bag.rotation.y = (i - 1) * 0.06;
        drawerOff.add(bag);
    }
    drawerOff.add(drawerBox, drawerFront, drawerHandleBar);

    // --- 3. Side Uprights, Rear Wainscoting & Top Counter Shelf ---
    const postH = L.postTopY - L.footH;
    const postCenterY = L.footH + postH * 0.5;
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const px = sx * (L.rackW * 0.5 - L.postW * 0.5 - 0.008 * S);
        const rearPost = markNamedPart(makeMesh(`rack_post_rear_${tag}`, makeRoundedBox(L.postW, postH, L.postW, 0.012 * S, 2, L.smooth), matWood));
        rearPost.position.set(px, postCenterY, -L.rackD * 0.5 + L.postW * 0.5 + 0.012 * S);
        animGroup.add(rearPost);

        const frontPostH = L.counterY - L.footH;
        const frontPost = markNamedPart(makeMesh(`rack_post_front_${tag}`, makeRoundedBox(L.postW * 0.92, frontPostH, L.postW * 0.92, 0.010 * S, 2, L.smooth), matWood));
        frontPost.position.set(px, L.footH + frontPostH * 0.5, L.rackD * 0.5 - L.postW * 0.5 - 0.016 * S);
        animGroup.add(frontPost);

        // Side iron X-brace rods between front & rear posts
        const sideX = sx * (L.rackW * 0.5 - 0.028 * S);
        makeStrutBetween(`rack_side_brace_a_${tag}`, [sideX, L.baseTopY + 0.05 * S, -L.rackD * 0.5 + 0.05 * S], [sideX, L.counterY - 0.06 * S, L.rackD * 0.5 - 0.05 * S], 0.009 * S, matIron, { parent: animGroup, embed: 0.014 * S });
        makeStrutBetween(`rack_side_brace_b_${tag}`, [sideX, L.baseTopY + 0.05 * S, L.rackD * 0.5 - 0.05 * S], [sideX, L.counterY - 0.06 * S, -L.rackD * 0.5 + 0.05 * S], 0.009 * S, matIron, { parent: animGroup, embed: 0.014 * S });

        if (!hasChalkboardHeader) {
            const finialGeo = makeLatheProfile([[0, 0], [0.026 * S, 0], [0.018 * S, 0.022 * S], [0.024 * S, 0.044 * S], [0, 0.056 * S]], 10);
            const finial = makeMesh(`rack_post_finial_${tag}`, finialGeo, matBrass);
            finial.position.set(px, L.postTopY - 0.004 * S, -L.rackD * 0.5 + L.postW * 0.5 + 0.012 * S);
            animGroup.add(finial);
            finialGeo.dispose();
        }
    }

    // Back-3/4 Polish: Recessed rear wainscoting panel + ventilation louver slats + brass maker tag
    const rearPanelH = L.counterY - L.baseTopY - 0.02 * S;
    const rearPanel = markNamedPart(makeMesh(
        'rack_rear_wainscoting',
        makeRecessedPanel(L.rackW - L.postW * 2 - 0.01 * S, rearPanelH, 0.034 * S, 0.036 * S, 0.014 * S, 0.006 * S, { upAxis: '-z' }),
        matWood
    ));
    rearPanel.position.set(0, L.baseTopY + rearPanelH * 0.5 + 0.01 * S, -L.rackD * 0.5 + 0.036 * S);
    animGroup.add(rearPanel);

    for (let i = 0; i < 4; i++) {
        const louver = makeMesh(`rack_rear_louver_${i + 1}`, makeRoundedBox(L.rackW * 0.58, 0.022 * S, 0.016 * S, 0.004 * S, 1, 2.5), matWoodDark);
        louver.position.set(0, L.baseTopY + 0.16 * S + i * 0.095 * S, -L.rackD * 0.5 + 0.018 * S);
        louver.rotation.x = 0.28;
        animGroup.add(louver);
    }
    const rearPlaque = makeMesh('rack_rear_maker_plaque', bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.038 * S, 0.010 * S, 0.003 * S, 1, 2.6)), matBrass);
    rearPlaque.position.set(0, L.footH + lowerBodyH * 0.55, -L.rackD * 0.5 + 0.004 * S);
    animGroup.add(rearPlaque);

    // Top counter shelf
    const counterShelf = markNamedPart(makeMesh('rack_counter_shelf', makeRoundedBox(L.rackW + 0.02 * S, L.counterThick, L.rackD + 0.02 * S, 0.012 * S, 2, L.smooth), matWood));
    counterShelf.position.set(0, L.counterY, 0);
    animGroup.add(counterShelf);

    // --- 4. Woven Wicker Baguette Bin, Dividers, Retaining Rails & Linen Liner ---
    const binBaseY = L.baseTopY + 0.018 * S;
    const binGroup = makeGroup('wicker_bin_assembly');
    binGroup.position.set(0, binBaseY, 0.02 * S);
    animGroup.add(binGroup);

    const binFloor = makeMesh('wicker_bin_floor', makeRoundedBox(L.binW, 0.028 * S, L.binD, 0.008 * S, 1, 2.4), matWicker);
    binFloor.position.set(0, 0.014 * S, 0);
    const binBack = makeMesh('wicker_bin_back', makeRoundedBox(L.binW, L.binH, 0.030 * S, 0.009 * S, 2, 2.3), matWicker);
    binBack.position.set(0, L.binH * 0.5, -L.binD * 0.5 + 0.015 * S);
    const binFrontH = L.binH * 0.64;
    const binFront = markNamedPart(makeMesh('wicker_bin_front', makeRoundedBox(L.binW, binFrontH, 0.032 * S, 0.010 * S, 2, 2.3), matWicker));
    binFront.position.set(0, binFrontH * 0.5, L.binD * 0.5 - 0.016 * S);
    binGroup.add(binFloor, binBack, binFront);

    for (const sx of [-1, 1]) {
        const sideW = makeMesh(`wicker_bin_side_${sx > 0 ? 'l' : 'r'}`, makeRoundedBox(0.030 * S, L.binH * 0.84, L.binD - 0.02 * S, 0.009 * S, 2, 2.3), matWicker);
        sideW.position.set(sx * (L.binW * 0.5 - 0.015 * S), L.binH * 0.42, 0);
        binGroup.add(sideW);
    }

    // Two internal wooden baguette divider fins creating 3 compartments
    const compW = (L.binW - 0.08 * S) / 3;
    for (const sx of [-1, 1]) {
        const div = makeMesh(`wicker_bin_divider_${sx > 0 ? 'l' : 'r'}`, makeRoundedBox(0.022 * S, L.binH * 0.72, L.binD - 0.05 * S, 0.006 * S, 1, 2.5), matWoodDark);
        div.position.set(sx * (compW * 0.5), L.binH * 0.36, 0);
        binGroup.add(div);
    }

    // Draped cream linen liner over front wicker lip
    const linenLip = markNamedPart(makeMesh('wicker_linen_drape', makeRoundedBox(L.binW - 0.05 * S, 0.085 * S, 0.058 * S, 0.018 * S, 2, 2.15), matLinen));
    linenLip.position.set(0, binFrontH - 0.012 * S, L.binD * 0.5 - 0.006 * S);
    linenLip.rotation.z = 0.015;
    binGroup.add(linenLip);

    // Front brass-riveted iron retaining bar keeping tall baguettes neatly upright
    const railY = L.baseTopY + L.binH * 0.88;
    const railZ = L.rackD * 0.5 - 0.042 * S;
    makeStrutBetween('rack_front_retaining_bar', [-L.rackW * 0.5 + 0.04 * S, railY, railZ], [L.rackW * 0.5 - 0.04 * S, railY, railZ], 0.011 * S, matIron, { parent: animGroup, embed: 0.018 * S });
    for (const sx of [-1, 1]) {
        const rivet = makeMesh(`rack_rail_rivet_${sx > 0 ? 'l' : 'r'}`, new THREE.SphereGeometry(0.015 * S, 8, 6), matBrass);
        rivet.position.set(sx * (L.rackW * 0.5 - 0.036 * S), railY, railZ + 0.012 * S);
        animGroup.add(rivet);
    }

    // --- 5. Sculpted Artisan Baguettes & Upper Sourdough Boules (Structure Knob) ---
    if (baguetteFill !== 'empty') {
        const baguetteGeo = makeLatheProfile([
            [0, 0], [0.022 * S, 0.018 * S], [0.038 * S, 0.075 * S],
            [0.044 * S, 0.22 * S], [0.043 * S, 0.42 * S], [0.037 * S, 0.56 * S],
            [0.020 * S, 0.61 * S], [0, 0.625 * S]
        ], 12, [1.0, 1.0, 0.84]);
        const scoreGeo = makeRoundedBox(0.056 * S, 0.012 * S, 0.016 * S, 0.004 * S, 1, 2.2);

        const perCompartment = baguetteFill === 'full' ? 3 : 2;
        let bIdx = 0;
        for (let c = -1; c <= 1; c++) {
            const cx = c * compW;
            for (let k = 0; k < perCompartment; k++) {
                bIdx++;
                const bg = makeGroup(`artisan_baguette_${bIdx}`);
                const loaf = makeMesh(`baguette_loaf_${bIdx}`, baguetteGeo, matBread);
                bg.add(loaf);
                for (let s = 0; s < 3; s++) {
                    const slash = makeMesh(`baguette_score_${bIdx}_${s + 1}`, scoreGeo, matFlour, false);
                    slash.position.set(0, (0.28 + s * 0.115) * S, 0.031 * S);
                    slash.rotation.z = 0.42;
                    bg.add(slash);
                }
                const spreadX = perCompartment === 3 ? (k - 1) * (compW * 0.26) : (k - 0.5) * (compW * 0.34);
                const zOff = ((k % 2) === 0 ? -0.04 : 0.045) * S;
                const scaleH = 0.92 + rand() * 0.16;
                bg.scale.set(1.0, scaleH, 1.0);
                bg.position.set(cx + spreadX, 0.03 * S, zOff);
                bg.rotation.set(0.16 + (rand() - 0.5) * 0.07, (rand() - 0.5) * 0.35, (rand() - 0.5) * 0.14);
                binGroup.add(bg);
            }
        }
        baguetteGeo.dispose();
        scoreGeo.dispose();

        // Wooden bread board + rustic sourdough boules on top counter shelf
        const boardW = L.rackW * 0.62;
        const breadBoard = markNamedPart(makeMesh('counter_bread_board', makeRoundedBox(boardW, 0.022 * S, 0.28 * S, 0.008 * S, 2, 2.4), matWoodDark));
        breadBoard.position.set(0, L.counterY + L.counterThick * 0.5 + 0.008 * S, 0.02 * S);
        animGroup.add(breadBoard);

        const bouleCount = baguetteFill === 'full' ? 2 : 1;
        for (let b = 0; b < bouleCount; b++) {
            const bx = bouleCount === 2 ? (b === 0 ? -boardW * 0.24 : boardW * 0.24) : 0;
            const boule = makeMesh(`sourdough_boule_${b + 1}`, makeSmoothBlob(0.088 * S, { wSeg: 14, hSeg: 10, amp: 0.08, freq: 2.8, scaleX: 1.12, scaleY: 0.68, scaleZ: 1.04, seed: 31 + b * 17 }), matBread);
            boule.position.set(bx, L.counterY + L.counterThick * 0.5 + 0.068 * S, 0.02 * S);
            boule.rotation.y = (b === 0 ? 0.3 : -0.4);
            const crossA = makeMesh(`boule_score_a_${b + 1}`, makeRoundedBox(0.095 * S, 0.010 * S, 0.014 * S, 0.003 * S, 1, 2.2), matFlour, false);
            crossA.position.set(bx, L.counterY + L.counterThick * 0.5 + 0.122 * S, 0.02 * S);
            crossA.rotation.y = 0.5;
            const crossB = makeMesh(`boule_score_b_${b + 1}`, makeRoundedBox(0.095 * S, 0.010 * S, 0.014 * S, 0.003 * S, 1, 2.2), matFlour, false);
            crossB.position.set(bx, L.counterY + L.counterThick * 0.5 + 0.122 * S, 0.02 * S);
            crossB.rotation.y = -1.07;
            animGroup.add(boule, crossA, crossB);
        }
    }

    // --- 6. Hinged Acrylic Sneeze-Guard Canopy (Zeroed Rest Pose) ---
    const shieldHingeY = L.counterY + L.counterThick * 0.5 + 0.01 * S;
    const shieldHingeZ = -L.rackD * 0.5 + L.postW + 0.045 * S;
    const shieldW = L.rackW - L.postW * 2 - 0.036 * S;
    const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, shieldHingeY, shieldHingeZ], {
        role: 'sneeze_guard_hinge', kind: 'rigid_pivot', axes: ['x'],
        limitsDeg: { x: [-L.maxShieldDeg, 0] }, defaultOpenRatio: openAmount
    }));
    const lidOff = makeOffsetGroup(lidPivot, 'lid_open_offset', {
        rot: [-THREE.MathUtils.degToRad(openAmount * L.maxShieldDeg), 0, 0]
    });

    const hingeBar = makeMesh('shield_hinge_bar', makeRoundedBox(shieldW, 0.018 * S, 0.018 * S, 0.006 * S, 1, 2.6), matBrass);
    hingeBar.position.set(0, 0.004 * S, 0);
    const shieldTop = markNamedPart(makeMesh('shield_glass_top', makeRoundedBox(shieldW, 0.010 * S, L.shieldD * 0.72, 0.004 * S, 1, 2.6), matGlass, false));
    shieldTop.position.set(0, L.shieldH, L.shieldD * 0.36);
    const shieldFront = makeMesh('shield_glass_front', makeRoundedBox(shieldW, L.shieldH * 0.96, 0.010 * S, 0.004 * S, 1, 2.6), matGlass, false);
    shieldFront.position.set(0, L.shieldH * 0.52, L.shieldD * 0.84);
    shieldFront.rotation.x = -0.34;
    const shieldHandle = makeMesh('shield_lift_handle', bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.016 * S, 0.020 * S, 0.005 * S, 1, 2.6)), matBrass);
    shieldHandle.position.set(0, 0.045 * S, L.shieldD * 0.96);
    lidOff.add(hingeBar, shieldTop, shieldFront, shieldHandle);

    for (const sx of [-1, 1]) {
        const sideGlass = makeMesh(`shield_glass_side_${sx > 0 ? 'l' : 'r'}`, makeRoundedBox(0.010 * S, L.shieldH * 0.92, L.shieldD * 0.78, 0.003 * S, 1, 2.6), matGlass, false);
        sideGlass.position.set(sx * (shieldW * 0.5 - 0.006 * S), L.shieldH * 0.48, L.shieldD * 0.40);
        const sideTrim = makeMesh(`shield_frame_arm_${sx > 0 ? 'l' : 'r'}`, makeRoundedBox(0.016 * S, 0.016 * S, L.shieldD * 0.76, 0.004 * S, 1, 2.6), matBrass);
        sideTrim.position.set(sx * (shieldW * 0.5 - 0.008 * S), L.shieldH + 0.004 * S, L.shieldD * 0.38);
        lidOff.add(sideGlass, sideTrim);
    }

    // --- 7. Overhead Chalkboard Header & Twin Brass Gooseneck Lamps (Structure Knob) ---
    if (hasChalkboardHeader) {
        const headerCenterY = L.postTopY - L.headerH * 0.5 - 0.03 * S;
        const headerZ = -L.rackD * 0.5 + L.postW * 0.5 + 0.012 * S;
        const crownRail = markNamedPart(makeMesh('rack_header_crown', makeRoundedBox(L.rackW + 0.04 * S, 0.052 * S, 0.088 * S, 0.014 * S, 2, L.smooth), matWoodDark));
        crownRail.position.set(0, L.postTopY + 0.012 * S, headerZ);
        animGroup.add(crownRail);

        const signFrameW = L.rackW - L.postW * 2 + 0.02 * S;
        const signFrame = markNamedPart(makeMesh('rack_chalkboard_frame', makeRoundedBox(signFrameW, L.headerH, 0.042 * S, 0.010 * S, 2, L.smooth), matWood));
        signFrame.position.set(0, headerCenterY, headerZ);
        animGroup.add(signFrame);

        const boardFace = makeMesh('rack_chalkboard_backing', makeRoundedBox(signFrameW - 0.06 * S, L.headerH - 0.06 * S, 0.014 * S, 0.004 * S, 1, 2.5), matIron);
        mountOnBounds(boardFace, signFrame, '+z', 0.002 * S, [0, 0, 0], animGroup);
        mountSurfaceDecal('rack_chalkboard_menu_decal', boardFace, chalkDecalMat, [signFrameW - 0.075 * S, L.headerH - 0.075 * S], { face: '+z', surfaceOffset: 0.003 * S });

        // Twin brass gooseneck bakery lamps mounted to crown rail
        const shadeGeo = makeLatheProfile([
            [0, 0.068 * S], [0.020 * S, 0.066 * S], [0.048 * S, 0.032 * S],
            [0.068 * S, 0], [0.058 * S, 0], [0.016 * S, 0.056 * S], [0, 0.058 * S]
        ], 12);
        const bulbGeo = new THREE.SphereGeometry(0.024 * S, 8, 6);
        for (const sx of [-1, 1]) {
            const tag = sx > 0 ? 'l' : 'r';
            const lx = sx * (L.rackW * 0.28);
            const neckGeo = makeTaperedTube([
                [lx, L.postTopY - 0.01 * S, headerZ + 0.025 * S],
                [lx, L.postTopY + 0.075 * S, headerZ + 0.12 * S],
                [lx, L.postTopY + 0.035 * S, headerZ + 0.25 * S],
                [lx, L.postTopY - 0.035 * S, headerZ + 0.29 * S]
            ], 0.009 * S, 12, 8);
            const neck = makeMesh(`rack_lamp_neck_${tag}`, neckGeo, matBrass);
            const shade = markNamedPart(makeMesh(`rack_lamp_shade_${tag}`, shadeGeo, matBrass));
            shade.position.set(lx, L.postTopY - 0.095 * S, headerZ + 0.295 * S);
            shade.rotation.x = -0.32;
            const bulb = makeMesh(`rack_lamp_bulb_${tag}`, bulbGeo, matGlow, false);
            bulb.position.set(lx, L.postTopY - 0.072 * S, headerZ + 0.285 * S);
            animGroup.add(neck, shade, bulb);
        }
        shadeGeo.dispose();
        bulbGeo.dispose();
    }

    // --- 8. Standard Sockets & Analytical Colliders ---
    addSocket('tabletop_center', animGroup, [0, L.counterY + L.counterThick * 0.5, 0.02 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('interior_socket', drawerOff, [0, -0.02 * S, -L.drawerD * 0.45], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    addSocket('top_stack', lidOff, [0, L.shieldH + 0.01 * S, L.shieldD * 0.36], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('slot_1', animGroup, [-compW, binBaseY + 0.04 * S, 0.02 * S], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    addSocket('slot_2', animGroup, [0, binBaseY + 0.04 * S, 0.02 * S], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    addSocket('slot_3', animGroup, [compW, binBaseY + 0.04 * S, 0.02 * S], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });

    addAutoCollider(animGroup, { name: 'col_rack_main', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider(drawerOff, { name: 'col_rack_drawer', type: 'box', parentNode: drawerOff, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}