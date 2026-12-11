// Asset: single_bed_frame | Pack: interior | OpenPoly3D V1.0 Recipe
// Blueprint: Vinyl-chibi artisan single timber bed frame with turned legs, brass joinery, exposed slatted deck, recessed twin-face headboard, and sliding under-bed storage drawer.
// Rig: hinge_mechanism (prismatic_slide under-bed drawer on +X; bottom-only alignment).

export const meta = {
    id: 'single_bed_frame',
    name: 'Single Bed Frame',
    pack: 'interior',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.25, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['bed_sleep', 'seating_lounge', 'openable_drawer', 'surface_placement'],
    sceneTags: ['bed', 'bed_frame', 'single_bed', 'bedroom', 'furniture', 'interior', 'wood', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'warm_oak_brass', options: ['warm_oak_brass', 'nordic_ash_linen', 'midnight_walnut'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        widthSpan: { type: 'number', group: 'proportion', default: 1.05, min: 0.92, max: 1.22, step: 0.05 },
        hasHeadboardShelf: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Warm Oak Artisan', values: { colorway: 'warm_oak_brass', accentColor: '', widthSpan: 1.05, hasHeadboardShelf: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Nordic Frame', values: { colorway: 'nordic_ash_linen', accentColor: '', widthSpan: 0.92, hasHeadboardShelf: false, openAmount: 0.0, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Wide Walnut Open Drawer', values: { colorway: 'midnight_walnut', accentColor: '', widthSpan: 1.22, hasHeadboardShelf: true, openAmount: 0.8, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Cozy Night Reading', values: { colorway: 'warm_oak_brass', accentColor: '#FF9E2C', widthSpan: 1.10, hasHeadboardShelf: true, openAmount: 0.4, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Minimal Shaker Frame', values: { colorway: 'nordic_ash_linen', accentColor: '#00E5FF', widthSpan: 1.15, hasHeadboardShelf: false, openAmount: 0.2, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['bedside_nightstand', 'bedroom_wardrobe_cabinet', 'study_reading_chair', 'wooden_bookshelf_unit'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, rand, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeCanvasDecal, mountSurfaceDecal, mountOnBounds,
        mountPivotAtLocal, makeOffsetGroup, makeRoundedBox, makeRecessedPanel,
        makeLatheProfile, makeStrutBetween, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addCollider,
        addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['warm_oak_brass', 'nordic_ash_linen', 'midnight_walnut'], 'warm_oak_brass');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const widthSpan = clamp(options.widthSpan, 0.92, 1.22, 1.05);
    const hasHeadboardShelf = options.hasHeadboardShelf !== undefined ? Boolean(options.hasHeadboardShelf) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, widthSpan, hasHeadboardShelf, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });
    const smoothVal = roleProfile.smoothness || 2.4;

    const PALETTES = {
        warm_oak_brass: { wood: '#9C6B3F', woodDark: '#734B29', linen: '#E8DEC8', brass: '#D4A24C', iron: '#3A414A', book: '#C93B4B', glow: '#FF9E2C' },
        nordic_ash_linen: { wood: '#D8BE98', woodDark: '#B3946C', linen: '#F2EFE9', brass: '#B8C4D0', iron: '#4B5461', book: '#2F6FD6', glow: '#FFF2A6' },
        midnight_walnut: { wood: '#5A3D28', woodDark: '#3E281A', linen: '#CBD4DC', brass: '#D4A24C', iron: '#262B33', book: '#3B8C5A', glow: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.warm_oak_brass;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        bedW: widthSpan * S,
        bedD: 2.02 * S,
        halfW: widthSpan * 0.5 * S,
        halfD: 1.01 * S,
        postW: 0.072 * S,
        legH: 0.24 * S,
        deckY: 0.43 * S,
        railBotY: 0.27 * S,
        railTopY: 0.44 * S,
        railH: 0.17 * S,
        railThick: 0.042 * S,
        headboardH: 1.04 * S,
        footboardH: 0.60 * S,
        slatThick: 0.022 * S,
        slatW: 0.088 * S,
        drawerH: 0.205 * S,
        drawerBotY: 0.028 * S,
        drawerCenterY: 0.1305 * S,
        drawerLenZ: 0.94 * S,
        drawerDepthX: (widthSpan * 0.44) * S,
        drawerStroke: (widthSpan * 0.36) * S,
        shelfY: 0.85 * S,
        shelfZ: -1.01 * S + 0.11 * S,
        rCaster: 0.016 * S,
        rBulb: 0.022 * S,
        rBolt: 0.008 * S,
        hasHeadboardShelf
    });

    const matWood = makeMat('mat_bed_wood', 'wood_natural', { color: pal.wood, roughness: 0.72, metalness: 0.02, weathering: roleProfile.weatheringPreset });
    const matWoodDark = makeMat('mat_bed_wood_dark', 'secondary_trim', { color: pal.woodDark, roughness: 0.76, metalness: 0.02, microKind: 'wood' });
    const matLinen = makeMat('mat_bed_linen', 'cloth_accent', { color: pal.linen, roughness: 0.88, metalness: 0.0, microKind: 'cloth_fold' });
    const matBrass = makeMat('mat_bed_brass', 'metal_hardware', { color: pal.brass, roughness: 0.25, metalness: 0.56, hdrMetalness: 0.90 });
    const matIron = makeMat('mat_bed_iron', 'metal_hardware', { color: pal.iron, roughness: 0.36, metalness: 0.50, hdrMetalness: 0.84 });
    const matBook = makeMat('mat_bed_book', 'primary_surface', { color: pal.book, roughness: 0.62, metalness: 0.02, microKind: 'leather' });
    const matGlow = makeMat('mat_bed_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const matMakerPlaque = makeCanvasDecal('mat_bed_maker_plaque', (ctx, w, h) => {
        ctx.fillStyle = '#C99842';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#5C3B18';
        ctx.lineWidth = 6;
        ctx.strokeRect(8, 8, w - 16, h - 16);
        ctx.fillStyle = '#3B230E';
        ctx.font = 'bold 28px serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('ARTISAN TIMBER', w * 0.5, h * 0.38, w - 32);
        ctx.font = 'bold 18px sans-serif';
        ctx.fillText('SINGLE FRAME · NO.01', w * 0.5, h * 0.70, w - 32);
    }, { width: 256, height: 128, roughness: 0.30, metalness: 0.45, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.warm_oak_brass;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_bed_wood) matByName.mat_bed_wood.color.set(p.wood);
        if (matByName.mat_bed_wood_dark) matByName.mat_bed_wood_dark.color.set(p.woodDark);
        if (matByName.mat_bed_linen) matByName.mat_bed_linen.color.set(p.linen);
        if (matByName.mat_bed_brass) matByName.mat_bed_brass.color.set(p.brass);
        if (matByName.mat_bed_iron) matByName.mat_bed_iron.color.set(p.iron);
        if (matByName.mat_bed_book) matByName.mat_bed_book.color.set(p.book);
        if (matByName.mat_bed_glow) {
            matByName.mat_bed_glow.color.set(g);
            setDayEmissive(matByName.mat_bed_glow, g, 0.22);
            setNightEmissive(matByName.mat_bed_glow, g, 1.45);
        }
    });

    const postX = L.halfW - L.postW * 0.5;
    const postZ = L.halfD - L.postW * 0.5;

    const footGeo = makeLatheProfile([
        [0, 0.045 * S], [0.025 * S, 0.045 * S], [0.030 * S, 0.14 * S],
        [0.036 * S, L.legH + 0.02 * S], [0, L.legH + 0.02 * S]
    ], 12);
    const ferruleGeo = makeLatheProfile([
        [0, 0], [0.023 * S, 0], [0.026 * S, 0.058 * S], [0, 0.058 * S]
    ], 12);
    const finialGeo = makeLatheProfile([
        [0, 0], [0.034 * S, 0], [0.038 * S, 0.016 * S], [0.022 * S, 0.028 * S],
        [0.032 * S, 0.052 * S], [0.018 * S, 0.072 * S], [0, 0.078 * S]
    ], 12);

    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const isRear = sz < 0;
            const tag = `${sx > 0 ? 'l' : 'r'}_${isRear ? 'b' : 'f'}`;
            const px = sx * postX;
            const pz = sz * postZ;
            const topH = isRear ? L.headboardH : L.footboardH;
            const postShaftH = topH - L.legH + 0.02 * S;

            const ferrule = makeMesh(`bed_ferrule_${tag}`, ferruleGeo, matBrass);
            ferrule.position.set(px, 0, pz);
            const foot = makeMesh(`bed_foot_${tag}`, footGeo, matWood);
            foot.position.set(px, 0, pz);
            const post = markNamedPart(makeMesh(
                `bed_post_${tag}`,
                bakeConvexEdgeHighlight(makeRoundedBox(L.postW, postShaftH, L.postW, 0.014 * S, 2, smoothVal)),
                matWood
            ));
            post.position.set(px, L.legH - 0.02 * S + postShaftH * 0.5, pz);
            const finial = makeMesh(`bed_finial_${tag}`, finialGeo, matWoodDark);
            finial.position.set(px, topH - 0.008 * S, pz);
            const collar = makeMesh(`bed_finial_collar_${tag}`, makeRoundedBox(L.postW + 0.012 * S, 0.016 * S, L.postW + 0.012 * S, 0.005 * S, 1, 2.5), matBrass);
            collar.position.set(px, topH - 0.004 * S, pz);

            animGroup.add(ferrule, foot, post, finial, collar);
        }
    }
    footGeo.dispose();
    ferruleGeo.dispose();
    finialGeo.dispose();

    const railSpanZ = L.bedD - L.postW * 2 + 0.03 * S;
    const railMidY = (L.railBotY + L.railTopY) * 0.5;
    const railCenterX = L.halfW - L.railThick * 0.5 - 0.010 * S;
    const ledgerY = L.deckY - L.slatThick - 0.020 * S;

    for (const sx of [-1, 1]) {
        const sideTag = sx > 0 ? 'l' : 'r';
        const sideRail = markNamedPart(makeMesh(
            `bed_side_rail_${sideTag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(L.railThick, L.railH, railSpanZ, 0.010 * S, 2, smoothVal)),
            matWood
        ));
        sideRail.position.set(sx * railCenterX, railMidY, 0);

        const ledger = makeMesh(
            `bed_slat_ledger_${sideTag}`,
            makeRoundedBox(0.034 * S, 0.040 * S, railSpanZ - 0.02 * S, 0.006 * S, 1, 2.5),
            matWoodDark
        );
        ledger.position.set(sx * (railCenterX - L.railThick * 0.5 - 0.012 * S), ledgerY, 0);
        animGroup.add(sideRail, ledger);

        for (const sz of [-1, 1]) {
            const bTag = `${sideTag}_${sz < 0 ? 'b' : 'f'}`;
            const bracket = makeMesh(
                `bed_corner_bracket_${bTag}`,
                bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, 0.095 * S, 0.11 * S, 0.004 * S, 1, 2.5)),
                matBrass
            );
            bracket.position.set(sx * (L.halfW - 0.006 * S), railMidY, sz * (postZ - L.postW * 0.5 - 0.035 * S));
            const bolt = makeMesh(`bed_bracket_bolt_${bTag}`, new THREE.CylinderGeometry(L.rBolt, L.rBolt, 0.016 * S, 8), matIron);
            bolt.rotation.z = Math.PI * 0.5;
            bolt.position.set(sx * (L.halfW + 0.002 * S), railMidY, sz * (postZ - L.postW * 0.5 - 0.055 * S));
            animGroup.add(bracket, bolt);
        }
    }

    const spineSpanZ = L.bedD - L.postW * 2 + 0.02 * S;
    const centerSpine = markNamedPart(makeMesh(
        'bed_center_spine',
        makeRoundedBox(0.058 * S, 0.052 * S, spineSpanZ, 0.008 * S, 1, 2.5),
        matWoodDark
    ));
    centerSpine.position.set(0, L.deckY - L.slatThick - 0.026 * S, 0);
    animGroup.add(centerSpine);

    const centerLegGeo = makeLatheProfile([
        [0, 0], [0.020 * S, 0], [0.026 * S, L.deckY - L.slatThick - 0.02 * S], [0, L.deckY - L.slatThick - 0.02 * S]
    ], 10);
    for (const [idx, cz] of [-0.62 * S, 0.62 * S].entries()) {
        const cLeg = makeMesh(`bed_center_leg_${idx + 1}`, centerLegGeo, matIron);
        cLeg.position.set(0, 0, cz);
        animGroup.add(cLeg);
    }
    centerLegGeo.dispose();

    const slatCount = 11;
    const slatSpanX = L.bedW - L.railThick * 2 - 0.026 * S;
    const slatStartZ = -L.halfD + L.postW + 0.085 * S;
    const slatEndZ = L.halfD - L.postW - 0.085 * S;
    const slatGeo = bakeConvexEdgeHighlight(makeRoundedBox(slatSpanX, L.slatThick, L.slatW, 0.006 * S, 1, 2.5));
    for (let i = 0; i < slatCount; i++) {
        const t = slatCount > 1 ? i / (slatCount - 1) : 0.5;
        const sz = slatStartZ + (slatEndZ - slatStartZ) * t;
        const slat = makeMesh(`bed_slat_${i + 1}`, slatGeo, matWoodDark);
        slat.position.set(0, L.deckY - L.slatThick * 0.5, sz);
        slat.rotation.y = (rand() - 0.5) * 0.008;
        animGroup.add(slat);
    }
    slatGeo.dispose();

    for (const sx of [-1, 1]) {
        const strap = makeMesh(
            `bed_slat_strap_${sx > 0 ? 'l' : 'r'}`,
            makeRoundedBox(0.036 * S, 0.008 * S, slatEndZ - slatStartZ + L.slatW * 0.8, 0.003 * S, 1, 2.5),
            matLinen
        );
        strap.position.set(sx * (L.bedW * 0.24), L.deckY + 0.004 * S, 0);
        animGroup.add(strap);
    }

    const spanBetweenPostsX = L.bedW - L.postW * 2 + 0.024 * S;
    const hbZ = -postZ;
    const hbLowerRail = makeMesh('bed_headboard_lower_rail', makeRoundedBox(spanBetweenPostsX, 0.14 * S, 0.044 * S, 0.008 * S, 1, 2.5), matWood);
    hbLowerRail.position.set(0, L.railBotY + 0.07 * S, hbZ);
    const hbUpperRail = markNamedPart(makeMesh('bed_headboard_upper_rail', bakeConvexEdgeHighlight(makeRoundedBox(spanBetweenPostsX + 0.02 * S, 0.078 * S, 0.056 * S, 0.012 * S, 2, smoothVal)), matWood));
    hbUpperRail.position.set(0, L.headboardH - 0.046 * S, hbZ);
    const hbBrassInlay = makeMesh('bed_headboard_brass_inlay', makeRoundedBox(spanBetweenPostsX - 0.06 * S, 0.014 * S, 0.064 * S, 0.004 * S, 1, 2.5), matBrass);
    hbBrassInlay.position.set(0, L.headboardH - 0.088 * S, hbZ);

    const hbPanelH = (L.headboardH - 0.088 * S) - (L.railBotY + 0.13 * S) + 0.02 * S;
    const hbPanelY = (L.railBotY + 0.13 * S + L.headboardH - 0.088 * S) * 0.5;
    const hbFrontPanel = markNamedPart(makeMesh(
        'bed_headboard_panel_front',
        makeRecessedPanel(spanBetweenPostsX - 0.01 * S, hbPanelH, 0.024 * S, 0.042 * S, 0.012 * S, 0.006 * S, { upAxis: '+z' }),
        matWood
    ));
    hbFrontPanel.position.set(0, hbPanelY, hbZ + 0.012 * S);

    const hbBackPanel = markNamedPart(makeMesh(
        'bed_headboard_panel_back',
        makeRecessedPanel(spanBetweenPostsX - 0.01 * S, hbPanelH, 0.024 * S, 0.042 * S, 0.012 * S, 0.006 * S, { upAxis: '-z' }),
        matWoodDark
    ));
    hbBackPanel.position.set(0, hbPanelY, hbZ - 0.012 * S);

    const hbCenterStile = makeMesh('bed_headboard_center_stile', makeRoundedBox(0.042 * S, hbPanelH - 0.02 * S, 0.036 * S, 0.008 * S, 1, 2.5), matWood);
    hbCenterStile.position.set(0, hbPanelY, hbZ + 0.004 * S);
    animGroup.add(hbLowerRail, hbUpperRail, hbBrassInlay, hbFrontPanel, hbBackPanel, hbCenterStile);

    for (const sx of [-1, 1]) {
        const rearBatten = makeMesh(`bed_headboard_rear_batten_${sx > 0 ? 'l' : 'r'}`, makeRoundedBox(0.032 * S, hbPanelH + 0.08 * S, 0.020 * S, 0.005 * S, 1, 2.5), matWood);
        rearBatten.position.set(sx * (spanBetweenPostsX * 0.24), hbPanelY, hbZ - 0.024 * S);
        animGroup.add(rearBatten);
    }

    const plaqueFrame = makeMesh('bed_rear_plaque_frame', makeRoundedBox(0.16 * S, 0.064 * S, 0.012 * S, 0.004 * S, 1, 2.5), matBrass);
    mountOnBounds(plaqueFrame, hbUpperRail, '-z', 0.002 * S, [0, 0, 0], animGroup);
    mountSurfaceDecal('bed_rear_plaque_decal', plaqueFrame, matMakerPlaque, [0.145 * S, 0.054 * S], { face: '-z', surfaceOffset: 0.0045 });

    const fbZ = postZ;
    const fbLowerRail = makeMesh('bed_footboard_lower_rail', makeRoundedBox(spanBetweenPostsX, 0.105 * S, 0.044 * S, 0.008 * S, 1, 2.5), matWood);
    fbLowerRail.position.set(0, L.railBotY + 0.052 * S, fbZ);
    const fbUpperRail = markNamedPart(makeMesh('bed_footboard_upper_rail', bakeConvexEdgeHighlight(makeRoundedBox(spanBetweenPostsX + 0.02 * S, 0.068 * S, 0.054 * S, 0.012 * S, 2, smoothVal)), matWood));
    fbUpperRail.position.set(0, L.footboardH - 0.038 * S, fbZ);
    const fbPanelH = (L.footboardH - 0.072 * S) - (L.railBotY + 0.10 * S) + 0.02 * S;
    const fbPanelY = (L.railBotY + 0.10 * S + L.footboardH - 0.072 * S) * 0.5;
    const fbFrontPanel = markNamedPart(makeMesh(
        'bed_footboard_panel_front',
        makeRecessedPanel(spanBetweenPostsX - 0.01 * S, fbPanelH, 0.036 * S, 0.034 * S, 0.014 * S, 0.006 * S, { upAxis: '+z' }),
        matWood
    ));
    fbFrontPanel.position.set(0, fbPanelY, fbZ);

    const underGlowStrip = makeMesh('bed_under_glow_strip', makeRoundedBox(spanBetweenPostsX * 0.42, 0.012 * S, 0.016 * S, 0.004 * S, 1, 2.5), matGlow, false);
    underGlowStrip.position.set(0, L.railBotY - 0.006 * S, fbZ - 0.018 * S);
    animGroup.add(fbLowerRail, fbUpperRail, fbFrontPanel, underGlowStrip);

    const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_under_pivot', animGroup, [L.halfW - 0.034 * S, L.drawerCenterY, 0], {
        role: 'drawer_slide', kind: 'prismatic_slide', axes: ['x'],
        limitsMeters: { x: [0, L.drawerStroke] }, defaultOpenRatio: openAmount
    }));
    const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_slide_offset', { pos: [openAmount * L.drawerStroke, 0, 0] });

    const drawerBox = markNamedPart(makeMesh(
        'bed_drawer_box',
        makeRecessedPanel(L.drawerDepthX, L.drawerH, L.drawerLenZ, 0.022 * S, L.drawerH * 0.78, 0.006 * S, { upAxis: '+y' }),
        matWoodDark
    ));
    drawerBox.position.set(-L.drawerDepthX * 0.5, 0, 0);

    const drawerFront = markNamedPart(makeMesh(
        'bed_drawer_front',
        bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, L.drawerH + 0.014 * S, L.drawerLenZ + 0.026 * S, 0.008 * S, 2, smoothVal)),
        matWood
    ));
    drawerFront.position.set(0.006 * S, 0, 0);
    drawerOff.add(drawerBox, drawerFront);

    for (const sz of [-1, 1]) {
        const pull = makeMesh(
            `bed_drawer_pull_${sz < 0 ? 'b' : 'f'}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.022 * S, 0.115 * S, 0.006 * S, 1, 2.5)),
            matBrass
        );
        pull.position.set(0.026 * S, 0.015 * S, sz * (L.drawerLenZ * 0.26));
        drawerOff.add(pull);
    }

    const foldedLinen = makeMesh(
        'bed_drawer_folded_linen',
        makeRoundedBox(L.drawerDepthX * 0.74, L.drawerH * 0.52, L.drawerLenZ * 0.78, 0.024 * S, 2, 2.2),
        matLinen
    );
    foldedLinen.position.set(-L.drawerDepthX * 0.5, -0.014 * S, 0);
    drawerOff.add(foldedLinen);

    const casterGeo = new THREE.CylinderGeometry(L.rCaster, L.rCaster, 0.018 * S, 10);
    for (const cx of [-L.drawerDepthX + 0.07 * S, -0.07 * S]) {
        for (const cz of [-L.drawerLenZ * 0.38, L.drawerLenZ * 0.38]) {
            const cTag = `${cx < -L.drawerDepthX * 0.5 ? 'in' : 'out'}_${cz < 0 ? 'b' : 'f'}`;
            const caster = makeMesh(`bed_drawer_caster_${cTag}`, casterGeo, matIron);
            caster.rotation.x = Math.PI * 0.5;
            caster.position.set(cx, -L.drawerCenterY + L.rCaster, cz);
            drawerOff.add(caster);
        }
    }
    casterGeo.dispose();

    if (L.hasHeadboardShelf) {
        const shelfW = spanBetweenPostsX - 0.06 * S;
        const shelfD = 0.135 * S;
        const shelf = markNamedPart(makeMesh(
            'bed_headboard_shelf',
            bakeConvexEdgeHighlight(makeRoundedBox(shelfW, 0.028 * S, shelfD, 0.008 * S, 2, smoothVal)),
            matWood
        ));
        shelf.position.set(0, L.shelfY, L.shelfZ);
        animGroup.add(shelf);

        for (const sx of [-1, 1]) {
            const bx = sx * (shelfW * 0.34);
            makeStrutBetween(
                `bed_shelf_bracket_${sx > 0 ? 'l' : 'r'}`,
                [bx, L.shelfY - 0.08 * S, hbZ + 0.018 * S],
                [bx, L.shelfY - 0.01 * S, L.shelfZ + shelfD * 0.28],
                0.009 * S, matBrass, { parent: animGroup, embed: 0.012 * S }
            );
        }

        const sconceX = shelfW * 0.32;
        const sconceBase = makeMesh('bed_sconce_base', makeRoundedBox(0.068 * S, 0.022 * S, 0.068 * S, 0.008 * S, 1, 2.5), matBrass);
        sconceBase.position.set(sconceX, L.shelfY + 0.022 * S, L.shelfZ);
        animGroup.add(sconceBase);
        makeStrutBetween(
            'bed_sconce_arm',
            [sconceX, L.shelfY + 0.028 * S, L.shelfZ],
            [sconceX - 0.02 * S, L.shelfY + 0.19 * S, L.shelfZ + 0.03 * S],
            0.009 * S, matBrass, { parent: animGroup, embed: 0.012 * S }
        );
        const shadeGeo = makeLatheProfile([
            [0.022 * S, 0.075 * S], [0.062 * S, 0], [0.054 * S, 0], [0.018 * S, 0.068 * S]
        ], 12);
        const shade = markNamedPart(makeMesh('bed_sconce_shade', shadeGeo, matIron));
        shade.position.set(sconceX - 0.024 * S, L.shelfY + 0.145 * S, L.shelfZ + 0.048 * S);
        shade.rotation.set(0.35, 0, 0.18);
        const bulb = makeMesh('bed_sconce_bulb', new THREE.SphereGeometry(L.rBulb, 8, 6), matGlow, false);
        bulb.position.set(sconceX - 0.022 * S, L.shelfY + 0.162 * S, L.shelfZ + 0.054 * S);
        animGroup.add(shade, bulb);
        shadeGeo.dispose();

        const book = makeMesh('bed_shelf_book', makeRoundedBox(0.15 * S, 0.026 * S, 0.105 * S, 0.005 * S, 1, 2.5), matBook);
        book.position.set(-shelfW * 0.24, L.shelfY + 0.026 * S, L.shelfZ + 0.004 * S);
        book.rotation.y = (rand() - 0.5) * 0.10 + 0.08;
        animGroup.add(book);

        addSocket('slot_1', animGroup, [0, L.shelfY + 0.014 * S, L.shelfZ], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    }

    addSocket('seat_point', animGroup, [0, L.deckY, 0], [0, 0, 0], { accepts: ['character_rider', 'prop_small', 'pickup'] });
    addSocket('top_stack', animGroup, [0, L.deckY, -0.55 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('interior_socket', drawerOff, [-L.drawerDepthX * 0.5, 0.03 * S, 0], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });

    addCollider({ name: 'col_bed_frame_base', type: 'box', parentNode: animGroup, center: [0, L.deckY * 0.5, 0], halfExtents: [L.halfW, L.deckY * 0.5, L.halfD], layer: 'prop' });
    addCollider({ name: 'col_bed_headboard', type: 'box', parentNode: animGroup, center: [0, L.headboardH * 0.5, hbZ], halfExtents: [L.halfW, L.headboardH * 0.5, L.postW * 0.6], layer: 'prop' });
    addAutoCollider(drawerOff, { name: 'col_bed_drawer', type: 'box', parentNode: drawerOff, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}