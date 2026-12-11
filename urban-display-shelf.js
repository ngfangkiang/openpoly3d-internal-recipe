// Asset: urban_display_shelf | Pack: retail_shop | OpenPoly3D V1.0 Recipe
// Urban industrial-modern boutique display shelf with hinged lower cabinet, sliding drawer,
// modular LED-lit tiers, curated retail props, and optional illuminated header marquee.

export const meta = {
    id: 'urban_display_shelf',
    name: 'Urban Display Shelf',
    pack: 'retail_shop',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.85, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['storage_display', 'openable_cabinet', 'openable_drawer', 'surface_placement'],
    sceneTags: ['shelf', 'display', 'urban', 'retail', 'boutique', 'furniture', 'industrial', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'urban_loft', options: ['urban_loft', 'tokyo_minimal', 'street_cobalt'] },
        widthSpan: { type: 'number', group: 'proportion', default: 1.15, min: 0.90, max: 1.40, step: 0.10 },
        shelfTiers: { type: 'number', group: 'structure', default: 3, min: 2, max: 4, step: 1 },
        hasHeaderSign: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Urban Loft Boutique', values: { colorway: 'urban_loft', widthSpan: 1.15, shelfTiers: 3, hasHeaderSign: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Minimal Rack', values: { colorway: 'tokyo_minimal', widthSpan: 0.90, shelfTiers: 2, hasHeaderSign: false, openAmount: 0.0, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Flagship Open Showcase', values: { colorway: 'street_cobalt', widthSpan: 1.40, shelfTiers: 4, hasHeaderSign: true, openAmount: 0.7, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'After-Hours Gallery', values: { colorway: 'urban_loft', widthSpan: 1.20, shelfTiers: 3, hasHeaderSign: true, openAmount: 0.4, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Tall Open Studio Grid', values: { colorway: 'tokyo_minimal', widthSpan: 1.30, shelfTiers: 4, hasHeaderSign: false, openAmount: 0.2, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['urban_checkout_counter', 'streetwear_mannequin_stand', 'boutique_neon_signboard', 'industrial_rolling_garment_rack'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, strictLayout, rand,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeSmoothBlob, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['urban_loft', 'tokyo_minimal', 'street_cobalt'], 'urban_loft');
    const widthSpan = clamp(options.widthSpan, 0.90, 1.40, 1.15);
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
        urban_loft: { wood: '#9C6B3F', frame: '#2E333B', trim: '#D4A24C', panel: '#4A525E', accent: '#C93B4B', ceramic: '#E8E2D5', glow: '#FF9E2C', signBg: '#1F232B' },
        tokyo_minimal: { wood: '#D8BC94', frame: '#3B424D', trim: '#B8C4D0', panel: '#DCE1E7', accent: '#3B8C5A', ceramic: '#F5F2EB', glow: '#FFF2C2', signBg: '#272C35' },
        street_cobalt: { wood: '#5A4638', frame: '#222730', trim: '#E5A93B', panel: '#2F6FD6', accent: '#FF5A36', ceramic: '#D5DCE6', glow: '#00E5FF', signBg: '#181E2B' }
    };
    const pal = PALETTES[colorway] || PALETTES.urban_loft;

    const smooth = clamp(roleProfile.smoothness, 2.2, 2.65, 2.45);
    const weatherMode = roleProfile.weatheringPreset === 'worn' ? 'subtle' : (roleProfile.weatheringPreset || 'subtle');

    const W = widthSpan * S;
    const D = 0.42 * S;
    const postW = 0.036 * S;
    const legH = 0.10 * S;
    const cabH = 0.46 * S;
    const drawerBayH = 0.15 * S;
    const counterY = legH + cabH + drawerBayH;
    const shelfThick = 0.034 * S;
    const tierGap = 0.34 * S;
    const topShelfY = counterY + shelfTiers * tierGap;
    const frameTopY = topShelfY + 0.08 * S;
    const headerH = 0.18 * S;
    const headerCenterY = frameTopY + 0.12 * S;
    const cabW = W - postW * 2 + 0.014 * S;
    const cabD = D - 0.02 * S;

    const L = strictLayout({
        S, W, D, postW, legH, cabH, drawerBayH, counterY, shelfThick, tierGap,
        shelfTiers, hasHeaderSign, topShelfY, frameTopY, headerH, headerCenterY,
        headerTopY: headerCenterY + headerH * 0.5,
        cabW, cabD,
        drawerW: cabW - 0.056 * S,
        drawerH: drawerBayH - 0.032 * S,
        drawerD: cabD - 0.06 * S,
        drawerStroke: 0.24 * S,
        doorW: cabW * 0.5 - 0.026 * S,
        doorH: cabH - 0.026 * S,
        doorThick: 0.022 * S,
        doorHingeX: cabW * 0.5 - 0.020 * S,
        maxDoorDeg: 105
    });

    const matWood = makeMat('mat_shelf_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.72, metalness: 0.02, weathering: weatherMode
    });
    const matFrame = makeMat('mat_shelf_frame', 'metal_hardware', {
        color: pal.frame, roughness: 0.36, metalness: 0.52, hdrMetalness: 0.85, weathering: weatherMode
    });
    const matTrim = makeMat('mat_shelf_trim', 'metal_hardware', {
        color: pal.trim, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matPanel = makeMat('mat_shelf_panel', 'primary_surface', {
        color: pal.panel, roughness: 0.46, metalness: 0.42, hdrMetalness: 0.72, microKind: 'panel_lines'
    });
    const matAccent = makeMat('mat_shelf_accent', 'cloth_accent', {
        color: pal.accent, roughness: 0.44, metalness: 0.04, microKind: 'cloth_fold'
    });
    const matCeramic = makeMat('mat_shelf_ceramic', 'stone_mineral', {
        color: pal.ceramic, roughness: 0.84, metalness: 0.02
    });
    const matLeaf = makeMat('mat_shelf_leaf', 'organic_skin', {
        color: '#4E9A47', roughness: 0.54, metalness: 0.02
    });
    const matGlass = makeMat('mat_shelf_glass', 'glass_clear', {
        color: '#C8ECFF', roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.34, depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_shelf_glow', 'emissive_core', {
        color: pal.glow, roughness: 0.14, metalness: 0.05,
        emissive: pal.glow, emissiveIntensity: nightMode ? 1.45 : 0.28,
        dayEmissive: pal.glow, dayEmissiveIntensity: 0.28,
        nightEmissive: pal.glow, nightEmissiveIntensity: 1.45, nightUseAccent: false
    });

    const decalSignMat = makeCanvasDecal('mat_header_sign_decal', (ctx, w, h) => {
        ctx.fillStyle = pal.signBg;
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = pal.trim;
        ctx.lineWidth = 6;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = pal.accent;
        ctx.fillRect(26, 26, 18, h - 52);
        ctx.fillStyle = '#FFF6E5';
        ctx.font = 'bold 44px sans-serif';
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillText('URBAN SUPPLY', 62, h * 0.42, w - 180);
        ctx.fillStyle = pal.trim;
        ctx.font = '600 18px monospace';
        ctx.fillText('EDITION // 026  CURATED GOODS', 64, h * 0.74, w - 180);
        ctx.fillStyle = pal.glow;
        ctx.beginPath();
        ctx.arc(w - 58, h * 0.5, 16, 0, Math.PI * 2);
        ctx.fill();
    }, {
        width: 512, height: 128, roughness: 0.26, metalness: 0.05, transparent: false,
        emissive: pal.glow, emissiveIntensity: nightMode ? 0.55 : 0.10,
        dayEmissive: pal.glow, dayEmissiveIntensity: 0.10,
        nightEmissive: pal.glow, nightEmissiveIntensity: 0.55
    });

    const decalBoxMat = makeCanvasDecal('mat_merch_box_decal', (ctx, w, h) => {
        ctx.fillStyle = '#FFF6E5';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#22262E';
        ctx.fillRect(0, 0, w, h * 0.34);
        ctx.fillStyle = '#FFF6E5';
        ctx.font = 'bold 26px sans-serif';
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillText('LTD. DROP', 14, h * 0.18, w - 28);
        ctx.fillStyle = '#22262E';
        ctx.font = 'bold 22px monospace';
        ctx.fillText('US-09 // 27.5', 14, h * 0.58, w - 28);
        for (let b = 0; b < 14; b++) {
            const bw = (b % 3 === 0) ? 8 : 4;
            ctx.fillRect(14 + b * 14, h * 0.74, bw, h * 0.18);
        }
    }, { width: 256, height: 128, roughness: 0.65, metalness: 0.02, transparent: false });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.urban_loft;
        if (matByName.mat_shelf_wood) matByName.mat_shelf_wood.color.set(p.wood);
        if (matByName.mat_shelf_frame) matByName.mat_shelf_frame.color.set(p.frame);
        if (matByName.mat_shelf_trim) matByName.mat_shelf_trim.color.set(p.trim);
        if (matByName.mat_shelf_panel) matByName.mat_shelf_panel.color.set(p.panel);
        if (matByName.mat_shelf_accent) matByName.mat_shelf_accent.color.set(p.accent);
        if (matByName.mat_shelf_ceramic) matByName.mat_shelf_ceramic.color.set(p.ceramic);
        if (matByName.mat_shelf_glow) {
            matByName.mat_shelf_glow.color.set(p.glow);
            setDayEmissive(matByName.mat_shelf_glow, p.glow, 0.28);
            setNightEmissive(matByName.mat_shelf_glow, p.glow, 1.45);
        }
        if (matByName.mat_header_sign_decal) {
            setDayEmissive(matByName.mat_header_sign_decal, p.glow, 0.10);
            setNightEmissive(matByName.mat_header_sign_decal, p.glow, 0.55);
        }
    });

    // 1. Structural Steel Frame, Leveled Feet & Side Ladder Rungs
    const postX = L.W * 0.5 - L.postW * 0.5;
    const postZ = L.D * 0.5 - L.postW * 0.5;
    const postH = L.frameTopY - 0.035 * S;
    const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW, postH, L.postW, 0.008 * S, 2, smooth));
    const footGeo = makeLatheProfile([
        [0, 0], [0.026 * S, 0], [0.028 * S, 0.016 * S],
        [0.018 * S, 0.026 * S], [0.022 * S, 0.056 * S], [0, 0.056 * S]
    ], 12);
    const capGeo = makeRoundedBox(L.postW + 0.008 * S, 0.016 * S, L.postW + 0.008 * S, 0.005 * S, 1, 2.5);

    for (const sx of [-1, 1]) {
        const xTag = sx > 0 ? 'l' : 'r';
        for (const sz of [-1, 1]) {
            const zTag = sz > 0 ? 'f' : 'b';
            const px = sx * postX;
            const pz = sz * postZ;
            const post = markNamedPart(makeMesh(`shelf_post_${xTag}_${zTag}`, postGeo, matFrame));
            post.position.set(px, 0.035 * S + postH * 0.5, pz);
            const foot = makeMesh(`shelf_foot_${xTag}_${zTag}`, footGeo, matTrim);
            foot.position.set(px, 0, pz);
            const topCap = makeMesh(`shelf_post_cap_${xTag}_${zTag}`, capGeo, matTrim);
            topCap.position.set(px, L.frameTopY + 0.005 * S, pz);
            animGroup.add(post, foot, topCap);
        }
        // Lower side stretcher & top side tie-bar
        makeStrutBetween(`shelf_base_rail_${xTag}`, [sx * postX, L.legH, -postZ], [sx * postX, L.legH, postZ], 0.014 * S, matFrame, { parent: animGroup, embed: 0.016 * S });
        makeStrutBetween(`shelf_top_rail_${xTag}`, [sx * postX, L.frameTopY - 0.02 * S, -postZ], [sx * postX, L.frameTopY - 0.02 * S, postZ], 0.013 * S, matFrame, { parent: animGroup, embed: 0.016 * S });
    }
    postGeo.dispose(); footGeo.dispose(); capGeo.dispose();

    // Front & rear lower plinth rails connecting legs cleanly
    makeStrutBetween('shelf_plinth_front', [-postX, L.legH, postZ], [postX, L.legH, postZ], 0.015 * S, matFrame, { parent: animGroup, embed: 0.016 * S });
    makeStrutBetween('shelf_plinth_back', [-postX, L.legH, -postZ], [postX, L.legH, -postZ], 0.015 * S, matFrame, { parent: animGroup, embed: 0.016 * S });

    // 2. Lower Double-Door Storage Cabinet (True Recessed Cavity)
    const cabCenterY = L.legH + L.cabH * 0.5;
    const cabBody = markNamedPart(makeMesh(
        'shelf_lower_cabinet',
        makeRecessedPanel(L.cabW, L.cabH, L.cabD, 0.028 * S, L.cabD * 0.80, 0.008 * S, { upAxis: '+z' }),
        matWood
    ));
    cabBody.position.set(0, cabCenterY, 0);
    animGroup.add(cabBody);

    // Interior shelf & stored inventory boxes visible when cabinet doors open
    const innerShelf = makeMesh('cabinet_inner_shelf', makeRoundedBox(L.cabW - 0.064 * S, 0.018 * S, L.cabD * 0.72, 0.004 * S, 1, 2.5), matWood);
    innerShelf.position.set(0, cabCenterY, -0.02 * S);
    const innerBoxA = makeMesh('cabinet_stock_box_a', makeRoundedBox(0.24 * S, 0.14 * S, 0.22 * S, 0.008 * S, 1, 2.5), matCeramic);
    innerBoxA.position.set(-L.cabW * 0.22, L.legH + 0.028 * S + 0.07 * S, -0.02 * S);
    const innerBoxB = makeMesh('cabinet_stock_box_b', makeRoundedBox(0.22 * S, 0.13 * S, 0.20 * S, 0.008 * S, 1, 2.5), matAccent);
    innerBoxB.position.set(L.cabW * 0.20, cabCenterY + 0.009 * S + 0.065 * S, -0.02 * S);
    animGroup.add(innerShelf, innerBoxA, innerBoxB);

    // Hinged Front Doors (Outward-swinging on +Z face, zeroed pivots)
    const openDoorRad = THREE.MathUtils.degToRad(openAmount * L.maxDoorDeg);
    const doorGeo = bakeConvexEdgeHighlight(makeRecessedPanel(L.doorW, L.doorH, L.doorThick, 0.030 * S, 0.009 * S, 0.005 * S, { upAxis: '+z' }));
    const handleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, 0.13 * S, 0.022 * S, 0.005 * S, 1, 2.6));
    const knuckleGeo = new THREE.CylinderGeometry(0.008 * S, 0.008 * S, 0.032 * S, 8);

    for (const sgn of [-1, 1]) {
        const isLeft = sgn > 0;
        const tag = isLeft ? 'l' : 'r';
        const pivot = markNamedPart(mountPivotAtLocal(
            `door_${tag}_pivot`, animGroup,
            [sgn * L.doorHingeX, cabCenterY, L.cabD * 0.5 + 0.004 * S],
            {
                role: 'cabinet_door', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
                limitsDeg: { y: isLeft ? [0, L.maxDoorDeg] : [-L.maxDoorDeg, 0] },
                defaultOpenRatio: openAmount
            }
        ));
        const doorOff = makeOffsetGroup(pivot, `door_${tag}_offset`, { rot: [0, isLeft ? openDoorRad : -openDoorRad, 0] });
        const leaf = markNamedPart(makeMesh(`cabinet_door_${tag}`, doorGeo, matWood));
        leaf.position.set(-sgn * (L.doorW * 0.5), 0, L.doorThick * 0.5);
        const handle = makeMesh(`cabinet_handle_${tag}`, handleGeo, matTrim);
        handle.position.set(-sgn * (L.doorW - 0.038 * S), 0.04 * S, L.doorThick + 0.011 * S);
        doorOff.add(leaf, handle);

        for (const hy of [-L.doorH * 0.34, L.doorH * 0.34]) {
            const kn = makeMesh(`cabinet_hinge_${tag}_${hy > 0 ? 'top' : 'bot'}`, knuckleGeo, matTrim);
            kn.position.set(0, hy, L.doorThick * 0.45);
            doorOff.add(kn);
        }
    }
    doorGeo.dispose(); handleGeo.dispose(); knuckleGeo.dispose();

    // 3. Sliding Display Drawer Bay (Prismatic Slide) + Counter Deck
    const drawerBayCenterY = L.legH + L.cabH + L.drawerBayH * 0.5;
    const drawerBay = markNamedPart(makeMesh(
        'shelf_drawer_housing',
        makeRecessedPanel(L.cabW, L.drawerBayH, L.cabD, 0.024 * S, L.cabD * 0.82, 0.006 * S, { upAxis: '+z' }),
        matWood
    ));
    drawerBay.position.set(0, drawerBayCenterY, 0);
    animGroup.add(drawerBay);

    const drawerPivot = markNamedPart(mountPivotAtLocal(
        'drawer_display_pivot', animGroup,
        [0, drawerBayCenterY, L.cabD * 0.5 - 0.004 * S],
        {
            role: 'drawer_slide', kind: 'prismatic_slide', axes: ['z'],
            limitsMeters: { z: [0, L.drawerStroke] }, defaultOpenRatio: openAmount
        }
    ));
    const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_slide_offset', { pos: [0, 0, openAmount * L.drawerStroke] });
    const drawerBox = markNamedPart(makeMesh(
        'shelf_drawer_box',
        makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.018 * S, L.drawerH * 0.76, 0.005 * S, { upAxis: '+y' }),
        matWood
    ));
    drawerBox.position.set(0, 0, -L.drawerD * 0.5);
    const drawerFront = makeMesh('shelf_drawer_front', bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.024 * S, L.drawerH + 0.014 * S, 0.022 * S, 0.006 * S, 2, smooth)), matPanel);
    drawerFront.position.set(0, 0, 0.010 * S);
    const drawerPull = makeMesh('shelf_drawer_pull', bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.020 * S, 0.024 * S, 0.005 * S, 1, 2.6)), matTrim);
    drawerPull.position.set(0, 0, 0.028 * S);
    const lookbook = makeMesh('drawer_lookbook', makeRoundedBox(0.22 * S, 0.022 * S, 0.16 * S, 0.004 * S, 1, 2.5), matAccent);
    lookbook.position.set(-0.06 * S, -L.drawerH * 0.25, -L.drawerD * 0.45);
    lookbook.rotation.y = 0.08;
    drawerOff.add(drawerBox, drawerFront, drawerPull, lookbook);

    const counterDeck = markNamedPart(makeMesh(
        'shelf_counter_deck',
        bakeConvexEdgeHighlight(makeRoundedBox(L.W + 0.012 * S, L.shelfThick, L.D + 0.018 * S, 0.012 * S, 2, smooth)),
        matWood
    ));
    counterDeck.position.set(0, L.counterY + L.shelfThick * 0.5, 0.004 * S);
    animGroup.add(counterDeck);

    // 4. Modular Upper Display Shelf Tiers + Under-Shelf LED Light Bars
    const shelfBoardW = L.W - L.postW * 1.4;
    const shelfBoardD = L.D - 0.024 * S;
    const shelfGeo = bakeConvexEdgeHighlight(makeRoundedBox(shelfBoardW, L.shelfThick, shelfBoardD, 0.010 * S, 2, smooth));
    const lipGeo = makeRoundedBox(shelfBoardW - 0.016 * S, 0.012 * S, 0.010 * S, 0.003 * S, 1, 2.5);
    const ledHousingGeo = makeRoundedBox(shelfBoardW * 0.84, 0.014 * S, 0.024 * S, 0.004 * S, 1, 2.5);
    const ledStripGeo = makeRoundedBox(shelfBoardW * 0.80, 0.008 * S, 0.014 * S, 0.003 * S, 1, 2.4);

    for (let t = 1; t <= L.shelfTiers; t++) {
        const sy = L.counterY + t * L.tierGap;
        const board = markNamedPart(makeMesh(`shelf_tier_${t}`, shelfGeo, matWood));
        board.position.set(0, sy, 0);
        const frontLip = makeMesh(`shelf_lip_${t}`, lipGeo, matFrame);
        frontLip.position.set(0, sy, shelfBoardD * 0.5 + 0.002 * S);
        const ledBar = makeMesh(`shelf_led_housing_${t}`, ledHousingGeo, matFrame);
        ledBar.position.set(0, sy - L.shelfThick * 0.5 - 0.005 * S, shelfBoardD * 0.24);
        const ledGlow = makeMesh(`shelf_led_strip_${t}`, ledStripGeo, matGlow, false);
        ledGlow.position.set(0, sy - L.shelfThick * 0.5 - 0.010 * S, shelfBoardD * 0.24);
        animGroup.add(board, frontLip, ledBar, ledGlow);

        for (const sx of [-1, 1]) {
            makeStrutBetween(
                `shelf_rung_${t}_${sx > 0 ? 'l' : 'r'}`,
                [sx * postX, sy - 0.006 * S, -postZ],
                [sx * postX, sy - 0.006 * S, postZ],
                0.011 * S, matFrame, { parent: animGroup, embed: 0.016 * S }
            );
        }
    }
    shelfGeo.dispose(); lipGeo.dispose(); ledHousingGeo.dispose(); ledStripGeo.dispose();

    // 5. Rear Industrial Backing, Cross-Bracing & Cable Conduit (BACK 3/4 Detail)
    const backSpanH = L.topShelfY - L.counterY - L.shelfThick;
    const backPanel = markNamedPart(makeMesh(
        'shelf_back_pegboard',
        makeRecessedPanel(L.cabW - 0.016 * S, backSpanH, 0.022 * S, 0.028 * S, 0.010 * S, 0.005 * S, { upAxis: '-z' }),
        matPanel
    ));
    backPanel.position.set(0, L.counterY + L.shelfThick + backSpanH * 0.5, -postZ + 0.004 * S);
    animGroup.add(backPanel);

    // Rear X-bracing struts across upper frame
    makeStrutBetween('shelf_back_brace_a', [-postX, L.counterY + 0.04 * S, -postZ - 0.006 * S], [postX, L.topShelfY - 0.02 * S, -postZ - 0.006 * S], 0.009 * S, matFrame, { parent: animGroup, embed: 0.015 * S });
    makeStrutBetween('shelf_back_brace_b', [postX, L.counterY + 0.04 * S, -postZ - 0.006 * S], [-postX, L.topShelfY - 0.02 * S, -postZ - 0.006 * S], 0.009 * S, matFrame, { parent: animGroup, embed: 0.015 * S });

    // Rear power conduit & lower service junction box
    makeStrutBetween('shelf_rear_conduit', [postX - 0.045 * S, L.legH + 0.08 * S, -postZ - 0.012 * S], [postX - 0.045 * S, L.topShelfY, -postZ - 0.012 * S], 0.010 * S, matTrim, { parent: animGroup, embed: 0.012 * S });
    const junctionBox = makeMesh('shelf_rear_junction_box', makeRoundedBox(0.14 * S, 0.10 * S, 0.036 * S, 0.006 * S, 1, 2.5), matFrame);
    junctionBox.position.set(postX - 0.10 * S, L.legH + 0.14 * S, -L.cabD * 0.5 - 0.014 * S);
    const rearServicePlate = makeMesh('shelf_rear_service_panel', makeRecessedPanel(L.cabW * 0.56, L.cabH * 0.68, 0.016 * S, 0.020 * S, 0.008 * S, 0.004 * S, { upAxis: '-z' }), matPanel);
    rearServicePlate.position.set(-0.06 * S, cabCenterY, -L.cabD * 0.5 - 0.004 * S);
    animGroup.add(junctionBox, rearServicePlate);

    // 6. Optional Top Illuminated Boutique Header Marquee
    if (L.hasHeaderSign) {
        const signW = L.W * 0.90;
        const signD = 0.095 * S;
        for (const sx of [-1, 1]) {
            makeStrutBetween(
                `header_riser_${sx > 0 ? 'l' : 'r'}`,
                [sx * (signW * 0.36), L.frameTopY - 0.02 * S, 0],
                [sx * (signW * 0.36), L.headerCenterY - L.headerH * 0.42, 0],
                0.015 * S, matFrame, { parent: animGroup, embed: 0.018 * S }
            );
        }
        const headerBox = markNamedPart(makeMesh(
            'shelf_header_marquee',
            bakeConvexEdgeHighlight(makeRecessedPanel(signW, L.headerH, signD, 0.018 * S, 0.016 * S, 0.008 * S, { upAxis: '+z' })),
            matFrame
        ));
        headerBox.position.set(0, L.headerCenterY, 0.01 * S);
        const headerFace = makeMesh(
            'shelf_header_sign_face',
            makeRoundedBox(signW - 0.044 * S, L.headerH - 0.044 * S, 0.016 * S, 0.004 * S, 1, 2.5),
            matFrame
        );
        headerFace.position.set(0, L.headerCenterY, 0.01 * S + signD * 0.5 - 0.008 * S);
        const headerRearVent = makeMesh(
            'shelf_header_rear_vent',
            makeRecessedPanel(signW * 0.65, L.headerH * 0.56, 0.014 * S, 0.012 * S, 0.006 * S, 0.003 * S, { upAxis: '-z' }),
            matPanel
        );
        headerRearVent.position.set(0, L.headerCenterY, 0.01 * S - signD * 0.5 - 0.004 * S);
        const headerTopAccent = makeMesh(
            'shelf_header_glow_strip',
            makeRoundedBox(signW * 0.84, 0.010 * S, 0.014 * S, 0.003 * S, 1, 2.4),
            matGlow, false
        );
        headerTopAccent.position.set(0, L.headerCenterY + L.headerH * 0.5 + 0.004 * S, 0.025 * S);
        animGroup.add(headerBox, headerFace, headerRearVent, headerTopAccent);

        mountSurfaceDecal(
            'header_sign_decal', headerFace, decalSignMat,
            [signW - 0.060 * S, L.headerH - 0.060 * S],
            { face: '+z', surfaceOffset: 0.0045, parent: animGroup }
        );
    }

    // 7. Curated Urban Display Props (Asymmetric Retail Dressing)
    const deckTopY = L.counterY + L.shelfThick;

    // Counter Deck Left: Ceramic Planter + Stylized Foliage
    const potX = -L.W * 0.28;
    const potGeo = makeLatheProfile([
        [0, 0], [0.055 * S, 0], [0.072 * S, 0.07 * S],
        [0.066 * S, 0.13 * S], [0.054 * S, 0.13 * S], [0, 0.115 * S]
    ], 14);
    const pot = markNamedPart(makeMesh('prop_ceramic_planter', potGeo, matCeramic));
    pot.position.set(potX, deckTopY - 0.003 * S, 0.02 * S);
    animGroup.add(pot);
    potGeo.dispose();

    for (let k = 0; k < 5; k++) {
        const ang = (k / 5) * Math.PI * 2 + 0.3;
        const leaf = makeMesh(`prop_plant_leaf_${k}`, makeSmoothBlob(0.036 * S, { wSeg: 8, hSeg: 6, amp: 0.14, scaleX: 0.65, scaleY: 1.5, scaleZ: 0.55, seed: 11 + k }), matLeaf);
        leaf.position.set(potX + Math.cos(ang) * 0.030 * S, deckTopY + 0.145 * S + (k % 2) * 0.015 * S, 0.02 * S + Math.sin(ang) * 0.028 * S);
        leaf.rotation.set(Math.sin(ang) * 0.35, ang, -Math.cos(ang) * 0.35);
        animGroup.add(leaf);
    }

    // Counter Deck Right: Stacked Urban Art Books + Brass Price Tag
    const bookX = L.W * 0.22;
    const bookA = makeMesh('prop_artbook_low', makeRoundedBox(0.24 * S, 0.032 * S, 0.18 * S, 0.005 * S, 1, 2.5), matPanel);
    bookA.position.set(bookX, deckTopY + 0.014 * S, 0.02 * S);
    bookA.rotation.y = -0.06;
    const bookB = makeMesh('prop_artbook_top', makeRoundedBox(0.21 * S, 0.028 * S, 0.16 * S, 0.005 * S, 1, 2.5), matAccent);
    bookB.position.set(bookX + 0.01 * S, deckTopY + 0.042 * S, 0.015 * S);
    bookB.rotation.y = 0.09;
    const priceTag = makeMesh('prop_brass_tag', makeRoundedBox(0.065 * S, 0.036 * S, 0.010 * S, 0.003 * S, 1, 2.5), matTrim);
    priceTag.position.set(0.02 * S, deckTopY + 0.015 * S, L.D * 0.34);
    priceTag.rotation.x = -0.35;
    animGroup.add(bookA, bookB, priceTag);

    // Tier 1 Props: Collector's Merch Box (with Canvas Decal) + Glass Cloche Vinyl Totem
    const t1TopY = L.counterY + L.tierGap + L.shelfThick * 0.5;
    const merchBox = markNamedPart(makeMesh('prop_collector_box', bakeConvexEdgeHighlight(makeRoundedBox(0.28 * S, 0.13 * S, 0.21 * S, 0.008 * S, 2, 2.5)), matAccent));
    merchBox.position.set(-L.W * 0.22, t1TopY + 0.062 * S, 0.01 * S);
    merchBox.rotation.y = 0.07;
    const merchLid = makeMesh('prop_collector_lid', makeRoundedBox(0.292 * S, 0.034 * S, 0.222 * S, 0.007 * S, 1, 2.5), matCeramic);
    merchLid.position.set(-L.W * 0.22, t1TopY + 0.118 * S, 0.01 * S);
    merchLid.rotation.y = 0.07;
    animGroup.add(merchBox, merchLid);
    mountSurfaceDecal('merch_box_label', merchBox, decalBoxMat, [0.16 * S, 0.075 * S], { face: '+z', surfaceOffset: 0.0045, parent: merchBox });

    const clocheX = L.W * 0.22;
    const plinthGeo = makeLatheProfile([[0, 0], [0.095 * S, 0], [0.095 * S, 0.022 * S], [0.082 * S, 0.028 * S], [0, 0.028 * S]], 16);
    const clochePlinth = makeMesh('prop_cloche_plinth', plinthGeo, matFrame);
    clochePlinth.position.set(clocheX, t1TopY - 0.002 * S, 0.01 * S);
    const totemBody = makeMesh('prop_vinyl_totem', makeSmoothBlob(0.048 * S, { wSeg: 10, hSeg: 8, amp: 0.08, scaleX: 0.9, scaleY: 1.45, scaleZ: 0.9, seed: 42 }), matTrim);
    totemBody.position.set(clocheX, t1TopY + 0.092 * S, 0.01 * S);
    const clocheGeo = makeLatheProfile([
        [0, 0.022 * S], [0.082 * S, 0.022 * S], [0.082 * S, 0.145 * S],
        [0.068 * S, 0.195 * S], [0.036 * S, 0.222 * S], [0, 0.228 * S]
    ], 16);
    const clocheGlass = markNamedPart(makeMesh('prop_display_cloche', clocheGeo, matGlass, false));
    clocheGlass.position.set(clocheX, t1TopY - 0.002 * S, 0.01 * S);
    animGroup.add(clochePlinth, totemBody, clocheGlass);
    plinthGeo.dispose(); clocheGeo.dispose();

    // Tier 2 Props: Retro Urban Bluetooth Speaker + Vinyl Records Stack
    const t2TopY = L.counterY + 2 * L.tierGap + L.shelfThick * 0.5;
    const spkX = -L.W * 0.20;
    const speaker = markNamedPart(makeMesh('prop_urban_speaker', bakeConvexEdgeHighlight(makeRoundedBox(0.28 * S, 0.14 * S, 0.12 * S, 0.016 * S, 2, 2.5)), matFrame));
    speaker.position.set(spkX, t2TopY + 0.068 * S, 0.01 * S);
    speaker.rotation.y = -0.05;
    animGroup.add(speaker);

    const coneGeo = makeLatheProfile([[0, 0], [0.044 * S, 0], [0.044 * S, 0.010 * S], [0.024 * S, 0.014 * S], [0, 0.012 * S]], 12);
    for (const sx of [-1, 1]) {
        const cone = makeMesh(`prop_speaker_cone_${sx > 0 ? 'l' : 'r'}`, coneGeo, matTrim);
        cone.rotation.x = Math.PI * 0.5;
        cone.position.set(sx * 0.072 * S, 0, 0.058 * S);
        speaker.add(cone);
    }
    coneGeo.dispose();

    const recX = L.W * 0.20;
    const bookend = makeMesh('prop_steel_bookend', makeRoundedBox(0.018 * S, 0.14 * S, 0.16 * S, 0.004 * S, 1, 2.5), matFrame);
    bookend.position.set(recX + 0.11 * S, t2TopY + 0.068 * S, 0);
    animGroup.add(bookend);
    for (let r = 0; r < 3; r++) {
        const sleeve = makeMesh(`prop_vinyl_sleeve_${r}`, makeRoundedBox(0.022 * S, 0.19 * S, 0.18 * S, 0.004 * S, 1, 2.5), r === 1 ? matAccent : matCeramic);
        sleeve.position.set(recX + (r - 1) * 0.036 * S, t2TopY + 0.092 * S, (rand() - 0.5) * 0.015 * S);
        sleeve.rotation.z = -0.06 - r * 0.03;
        animGroup.add(sleeve);
    }

    // Tier 3 & 4 Props (Dynamically mounted when shelfTiers >= 3 / >= 4)
    for (let t = 3; t <= L.shelfTiers; t++) {
        const ty = L.counterY + t * L.tierGap + L.shelfThick * 0.5;
        const bin = markNamedPart(makeMesh(
            `prop_storage_bin_t${t}`,
            makeRecessedPanel(0.28 * S, 0.13 * S, 0.24 * S, 0.016 * S, 0.10 * S, 0.006 * S, { upAxis: '+y' }),
            t % 2 === 1 ? matPanel : matCeramic
        ));
        const bx = (t % 2 === 1 ? -1 : 1) * L.W * 0.22;
        bin.position.set(bx, ty + 0.062 * S, 0);
        const binLabel = makeMesh(`prop_bin_plate_t${t}`, makeRoundedBox(0.08 * S, 0.028 * S, 0.008 * S, 0.003 * S, 1, 2.5), matTrim);
        binLabel.position.set(bx, ty + 0.072 * S, 0.122 * S);

        const orbStand = makeMesh(`prop_orb_stand_t${t}`, makeRoundedBox(0.09 * S, 0.024 * S, 0.09 * S, 0.006 * S, 1, 2.5), matFrame);
        orbStand.position.set(-bx, ty + 0.010 * S, 0.01 * S);
        const orb = makeMesh(`prop_decor_orb_t${t}`, makeSmoothBlob(0.062 * S, { wSeg: 10, hSeg: 8, amp: 0.03, seed: 70 + t }), t % 2 === 1 ? matCeramic : matAccent);
        orb.position.set(-bx, ty + 0.078 * S, 0.01 * S);
        animGroup.add(bin, binLabel, orbStand, orb);
    }

    // 8. Standard Sockets & Analytical Colliders
    addSocket('tabletop_center', animGroup, [0, deckTopY, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('interior_socket', drawerOff, [0, 0, -L.drawerD * 0.45], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    for (let s = 1; s <= Math.min(L.shelfTiers, 3); s++) {
        addSocket(`slot_${s}`, animGroup, [0, L.counterY + s * L.tierGap + L.shelfThick * 0.5, 0], [0, 0, 0], { accepts: ['pickup', 'prop_small', 'vfx_status'] });
    }
    addSocket('top_stack', animGroup, [0, L.hasHeaderSign ? L.headerTopY : L.topShelfY + L.shelfThick * 0.5, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addAutoCollider(animGroup, { name: 'col_shelf_main', type: 'box', parentNode: animGroup, layer: 'prop' });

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