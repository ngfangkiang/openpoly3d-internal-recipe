// Asset: bakery_display_counter | Pack: retail_shop | OpenPoly3D V1.0 Recipe
// Commercial patisserie showcase with recessed wainscoting, slanted glass vitrine, outward rear doors, and sliding service drawer.

export const meta = {
    id: 'bakery_display_counter',
    name: 'Bakery Display Counter',
    pack: 'retail_shop',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.05, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['display_counter', 'openable_doors', 'openable_drawer', 'surface_placement'],
    sceneTags: ['bakery', 'counter', 'display_case', 'patisserie', 'retail', 'furniture', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'parisian_oak', options: ['parisian_oak', 'cream_patisserie', 'espresso_bistro'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        widthSpan: { type: 'number', group: 'proportion', default: 1.60, min: 1.30, max: 1.90, step: 0.15 },
        shelfTiers: { type: 'number', group: 'structure', default: 2, min: 1, max: 2, step: 1 },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Parisian Oak Counter', values: { colorway: 'parisian_oak', accentColor: '', widthSpan: 1.60, shelfTiers: 2, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Single-Tier', values: { colorway: 'cream_patisserie', accentColor: '', widthSpan: 1.30, shelfTiers: 1, openAmount: 0.0, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Grand Open Service', values: { colorway: 'espresso_bistro', accentColor: '', widthSpan: 1.90, shelfTiers: 2, openAmount: 0.75, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Evening Warm Display', values: { colorway: 'parisian_oak', accentColor: '#FF9E2C', widthSpan: 1.60, shelfTiers: 2, openAmount: 0.35, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Cream Boutique Low', values: { colorway: 'cream_patisserie', accentColor: '#FFE082', widthSpan: 1.75, shelfTiers: 1, openAmount: 0.20, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['espresso_bar_machine', 'artisan_bread_rack', 'cafe_bistro_table', 'patisserie_menu_easel'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeGroup, mountPivotAtLocal, makeOffsetGroup, mountOnBounds,
        makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile,
        makeTaperedTube, makeSmoothBlob, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['parisian_oak', 'cream_patisserie', 'espresso_bistro'], 'parisian_oak');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const widthSpan = clamp(options.widthSpan, 1.30, 1.90, 1.60);
    const shelfTiers = clampInt(options.shelfTiers, 1, 2, 2);
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, widthSpan, shelfTiers, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        parisian_oak: { wood: '#9A6B42', plinth: '#3B322C', stone: '#F2ECE1', brass: '#D4A24C', steel: '#BCC6D0', frosting: '#E86F82', glow: '#FFAE42' },
        cream_patisserie: { wood: '#E7DCC8', plinth: '#5C5148', stone: '#FAF7F0', brass: '#CFA052', steel: '#C8D2DC', frosting: '#7FC8A9', glow: '#FFE082' },
        espresso_bistro: { wood: '#4D3628', plinth: '#231D1A', stone: '#DCD4C8', brass: '#C79545', steel: '#A8B3BE', frosting: '#D95D4F', glow: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.parisian_oak;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        counterW: widthSpan * S,
        counterD: 0.78 * S,
        plinthH: 0.09 * S,
        baseH: 0.78 * S,
        topThick: 0.048 * S,
        vitrineH: 0.56 * S,
        totalH: 1.34 * S,
        bodyW: widthSpan * S - 0.05 * S,
        bodyD: 0.72 * S,
        vitrineW: widthSpan * S - 0.08 * S,
        vitrineBotFrontZ: 0.33 * S,
        vitrineTopFrontZ: 0.14 * S,
        vitrineRearZ: -0.31 * S,
        endWallThick: 0.036 * S,
        drawerW: Math.min(0.56 * S, widthSpan * S * 0.36),
        drawerH: 0.13 * S,
        drawerD: 0.44 * S,
        drawerStroke: 0.30 * S,
        shelfTiers
    });

    const matWood = makeMat('mat_counter_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.72, metalness: 0.02,
        weathering: roleProfile.weatheringPreset
    });
    const matPlinth = makeMat('mat_counter_plinth', 'secondary_trim', {
        color: pal.plinth, roughness: 0.85, metalness: 0.04
    });
    const matStone = makeMat('mat_counter_marble', 'stone_mineral', {
        color: pal.stone, roughness: 0.34, metalness: 0.03, clearcoat: 0.25, clearcoatRoughness: 0.22
    });
    const matBrass = makeMat('mat_counter_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matSteel = makeMat('mat_counter_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.86
    });
    const matGlass = makeMat('mat_vitrine_glass', 'glass_clear', {
        color: '#D8F1FA', roughness: 0.08, metalness: 0.12,
        transparent: true, opacity: 0.30, side: THREE.FrontSide, depthWrite: false
    });
    const matPastry = makeMat('mat_pastry_crust', 'primary_surface', {
        color: '#C87D36', roughness: 0.52, metalness: 0.02
    });
    const matPastryDark = makeMat('mat_pastry_loaf', 'wood_natural', {
        color: '#8E5324', roughness: 0.76, metalness: 0.01
    });
    const matFrosting = makeMat('mat_pastry_frosting', 'cloth_accent', {
        color: pal.frosting, roughness: 0.44, metalness: 0.02
    });
    const matCream = makeMat('mat_pastry_cream', 'organic_skin', {
        color: '#FFF4DC', roughness: 0.48, metalness: 0.01
    });
    const matGlow = makeMat('mat_vitrine_led', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.20,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.20,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    const matSignDecal = makeCanvasDecal('mat_bakery_sign_decal', (ctx, w, h) => {
        ctx.fillStyle = '#2B211B';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 10;
        ctx.strokeRect(14, 14, w - 28, h - 28);
        ctx.strokeStyle = '#E6C17A';
        ctx.lineWidth = 3;
        ctx.strokeRect(26, 26, w - 52, h - 52);
        ctx.fillStyle = '#F7E7C4';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.font = 'bold 54px Georgia, serif';
        ctx.fillText('BOULANGERIE', w * 0.5, h * 0.40, w - 80);
        ctx.fillStyle = '#D4A24C';
        ctx.font = 'bold 26px sans-serif';
        ctx.fillText('FRESH ARTISAN PASTRIES', w * 0.5, h * 0.70, w - 90);
    }, { width: 512, height: 256, roughness: 0.55, metalness: 0.08, transparent: false });

    const matMenuDecal = makeCanvasDecal('mat_menu_chalk_decal', (ctx, w, h) => {
        ctx.fillStyle = '#262B28';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#E8DFCA';
        ctx.lineWidth = 6;
        ctx.strokeRect(14, 14, w - 28, h - 28);
        ctx.fillStyle = '#FFE082';
        ctx.textAlign = 'center';
        ctx.font = 'bold 34px Georgia, serif';
        ctx.fillText('TODAY', w * 0.5, 58, w - 50);
        ctx.fillStyle = '#F4EFE4';
        ctx.textAlign = 'left';
        ctx.font = 'bold 24px sans-serif';
        ctx.fillText('Croissant', 32, 118, w - 120);
        ctx.fillText('Berry Tart', 32, 162, w - 120);
        ctx.fillText('Sourdough', 32, 206, w - 120);
        ctx.textAlign = 'right';
        ctx.fillStyle = '#D4A24C';
        ctx.fillText('$4', w - 32, 118, 60);
        ctx.fillText('$6', w - 32, 162, 60);
        ctx.fillText('$8', w - 32, 206, 60);
    }, { width: 256, height: 256, roughness: 0.86, metalness: 0.02, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.parisian_oak;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_counter_wood) matByName.mat_counter_wood.color.set(p.wood);
        if (matByName.mat_counter_plinth) matByName.mat_counter_plinth.color.set(p.plinth);
        if (matByName.mat_counter_marble) matByName.mat_counter_marble.color.set(p.stone);
        if (matByName.mat_counter_brass) matByName.mat_counter_brass.color.set(p.brass);
        if (matByName.mat_counter_steel) matByName.mat_counter_steel.color.set(p.steel);
        if (matByName.mat_pastry_frosting) matByName.mat_pastry_frosting.color.set(p.frosting);
        if (matByName.mat_vitrine_led) {
            matByName.mat_vitrine_led.color.set(g);
            setDayEmissive(matByName.mat_vitrine_led, g, 0.20);
            setNightEmissive(matByName.mat_vitrine_led, g, 1.55);
        }
    });

    // ---- 1. Grounded Plinth, Leveling Feet & Base Cabinet Carcass ----
    const plinth = markNamedPart(makeMesh('counter_plinth', makeRoundedBox(L.bodyW - 0.06 * S, L.plinthH, L.bodyD - 0.06 * S, 0.012 * S, 2, 2.4), matPlinth));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const footGeo = makeLatheProfile([[0, 0], [0.028 * S, 0], [0.030 * S, 0.018 * S], [0.022 * S, 0.045 * S], [0, 0.045 * S]], 10);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const foot = makeMesh(`counter_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matBrass);
            foot.position.set(sx * (L.bodyW * 0.5 - 0.06 * S), 0, sz * (L.bodyD * 0.5 - 0.06 * S));
            animGroup.add(foot);
        }
    }
    footGeo.dispose();

    const bodyH = L.baseH - L.plinthH - L.topThick;
    const bodyCenterY = L.plinthH + bodyH * 0.5;
    const baseBody = markNamedPart(makeMesh('counter_base_body', makeRoundedBox(L.bodyW, bodyH, L.bodyD, 0.016 * S, 2, 2.4), matWood));
    baseBody.position.set(0, bodyCenterY, 0);
    animGroup.add(baseBody);

    const baseBrassBand = makeMesh('counter_base_brass_band', makeRoundedBox(L.bodyW + 0.012 * S, 0.020 * S, L.bodyD + 0.012 * S, 0.006 * S, 1, 2.5), matBrass);
    baseBrassBand.position.set(0, L.plinthH + 0.014 * S, 0);
    animGroup.add(baseBrassBand);

    // ---- 2. Front (+Z) Wainscoting & Mounted Bakery Plaque ----
    const panelCount = 3;
    const panelGap = 0.045 * S;
    const panelW = (L.bodyW - panelGap * (panelCount + 1)) / panelCount;
    const panelH = bodyH - 0.11 * S;
    const panelD = 0.032 * S;
    const frontFaceZ = L.bodyD * 0.5;
    let centerPanelMesh = null;

    for (let i = 0; i < panelCount; i++) {
        const px = -L.bodyW * 0.5 + panelGap + panelW * 0.5 + i * (panelW + panelGap);
        const wainscot = markNamedPart(makeMesh(`front_wainscot_${i + 1}`, makeRecessedPanel(panelW, panelH, panelD, 0.032 * S, 0.016 * S, 0.006 * S, { face: '+z' }), matWood));
        wainscot.position.set(px, bodyCenterY, frontFaceZ + panelD * 0.5 - 0.004 * S);
        animGroup.add(wainscot);
        if (i === 1) centerPanelMesh = wainscot;
    }

    const plaqueW = Math.min(panelW * 0.88, 0.44 * S);
    const plaqueH = Math.min(panelH * 0.46, 0.21 * S);
    const plaqueFrame = markNamedPart(makeMesh('front_bakery_plaque', bakeConvexEdgeHighlight(makeRoundedBox(plaqueW, plaqueH, 0.022 * S, 0.008 * S, 2, 2.5)), matBrass));
    mountOnBounds(plaqueFrame, centerPanelMesh, '+z', -0.002 * S, [0, 0.02 * S, 0], animGroup);
    mountSurfaceDecal('front_bakery_sign_decal', plaqueFrame, matSignDecal, [plaqueW * 0.90, plaqueH * 0.84], { face: '+z', surfaceOffset: 0.0045 });

    // ---- 3. Side (±X) Recessed Panels & Brass Bag Rail ----
    const sidePanelD = L.bodyD - 0.14 * S;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const sideWainscot = makeMesh(`side_wainscot_${tag}`, makeRecessedPanel(0.030 * S, panelH, sidePanelD, 0.030 * S, 0.014 * S, 0.006 * S, { face: sgn > 0 ? '+x' : '-x' }), matWood);
        sideWainscot.position.set(sgn * (L.bodyW * 0.5 + 0.011 * S), bodyCenterY, 0);
        animGroup.add(sideWainscot);
    }
    const railX = L.bodyW * 0.5 + 0.055 * S;
    const railY = L.baseH - L.topThick - 0.10 * S;
    makeStrutBetween('side_bag_rail_bar', [railX, railY, -0.20 * S], [railX, railY, 0.20 * S], 0.011 * S, matBrass, { parent: animGroup, embed: 0.008 * S });
    for (const sz of [-0.18 * S, 0.18 * S]) {
        makeStrutBetween(`side_bag_rail_mount_${sz > 0 ? 'f' : 'b'}`, [L.bodyW * 0.5 - 0.008 * S, railY, sz], [railX, railY, sz], 0.009 * S, matBrass, { parent: animGroup, embed: 0.006 * S });
    }

    // ---- 4. Rear (-Z) Service Storage Bay, Louver Vent & Prismatic Crumb/Cash Drawer ----
    const rearZ = -L.bodyD * 0.5;
    const storageW = L.bodyW * 0.52;
    const storageH = bodyH - 0.14 * S;
    const storageBay = markNamedPart(makeMesh('rear_storage_bay', makeRecessedPanel(storageW, storageH, 0.055 * S, 0.032 * S, 0.038 * S, 0.006 * S, { face: '-z' }), matWood));
    storageBay.position.set(-L.bodyW * 0.20, bodyCenterY - 0.01 * S, rearZ - 0.018 * S);
    animGroup.add(storageBay);

    const rearShelf = makeMesh('rear_storage_shelf', makeRoundedBox(storageW - 0.08 * S, 0.022 * S, 0.05 * S, 0.005 * S, 1, 2.5), matWood);
    rearShelf.position.set(-L.bodyW * 0.20, bodyCenterY - 0.02 * S, rearZ - 0.014 * S);
    animGroup.add(rearShelf);

    const ventFrameW = L.drawerW;
    const ventFrameH = bodyH * 0.48;
    const ventCenterX = L.bodyW * 0.5 - ventFrameW * 0.5 - 0.08 * S;
    const ventCenterY = L.plinthH + ventFrameH * 0.5 + 0.06 * S;
    const ventFrame = markNamedPart(makeMesh('rear_chiller_vent', makeRecessedPanel(ventFrameW, ventFrameH, 0.030 * S, 0.022 * S, 0.016 * S, 0.005 * S, { face: '-z' }), matSteel));
    ventFrame.position.set(ventCenterX, ventCenterY, rearZ - 0.010 * S);
    animGroup.add(ventFrame);

    for (let i = 0; i < 4; i++) {
        const sy = ventCenterY - ventFrameH * 0.28 + i * (ventFrameH * 0.18);
        const slat = makeMesh(`rear_vent_slat_${i + 1}`, makeRoundedBox(ventFrameW - 0.06 * S, 0.012 * S, 0.014 * S, 0.003 * S, 1, 2.5), matPlinth);
        slat.position.set(ventCenterX, sy, rearZ - 0.020 * S);
        slat.rotation.x = 0.35;
        animGroup.add(slat);
    }

    const drawerY = L.baseH - L.topThick - L.drawerH * 0.5 - 0.045 * S;
    const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_service_pivot', animGroup, [ventCenterX, drawerY, rearZ - 0.008 * S], {
        role: 'drawer_slide', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [-L.drawerStroke, 0] }, defaultOpenRatio: openAmount
    }));
    const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_service_offset', { pos: [0, 0, -openAmount * L.drawerStroke] });
    const drawerBox = markNamedPart(makeMesh('rear_drawer_box', makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.020 * S, L.drawerH * 0.76, 0.005 * S, { upAxis: '+y' }), matWood));
    drawerBox.position.set(0, 0, L.drawerD * 0.5);
    const drawerFront = makeMesh('rear_drawer_front', bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.018 * S, L.drawerH + 0.012 * S, 0.024 * S, 0.007 * S, 2, 2.5)), matWood);
    drawerFront.position.set(0, 0, -0.008 * S);
    const drawerPull = makeMesh('rear_drawer_pull', bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.020 * S, 0.024 * S, 0.005 * S, 1, 2.6)), matBrass);
    drawerPull.position.set(0, 0, -0.026 * S);
    drawerOff.add(drawerBox, drawerFront, drawerPull);

    // ---- 5. Marble Serving Countertop & Chiller Deck ----
    const counterTop = markNamedPart(makeMesh('counter_marble_top', makeRoundedBox(L.counterW, L.topThick, L.counterD, 0.016 * S, 2, 2.5), matStone));
    counterTop.position.set(0, L.baseH - L.topThick * 0.5, 0);
    animGroup.add(counterTop);

    const chillerDeck = markNamedPart(makeMesh('vitrine_chiller_deck', makeRoundedBox(L.vitrineW - 0.04 * S, 0.018 * S, L.vitrineBotFrontZ - L.vitrineRearZ - 0.04 * S, 0.006 * S, 1, 2.5), matSteel));
    chillerDeck.position.set(0, L.baseH + 0.009 * S, (L.vitrineBotFrontZ + L.vitrineRearZ) * 0.5);
    animGroup.add(chillerDeck);

    // ---- 6. Glass Display Vitrine Hood (Sculpted End Frames, Slanted Front Glass & Top Serving Cap) ----
    const endProfilePts = [
        [L.vitrineRearZ, 0],
        [L.vitrineBotFrontZ, 0],
        [L.vitrineTopFrontZ, L.vitrineH],
        [L.vitrineRearZ, L.vitrineH]
    ];
    const endFrameGeo = makeBeveledExtrude(endProfilePts, L.endWallThick, 0.006 * S, { axis: 'x', cornerRadius: 0.014 * S, cornerSegments: 3 });
    const sideGlassPts = [
        [L.vitrineRearZ + 0.032 * S, 0.028 * S],
        [L.vitrineBotFrontZ - 0.032 * S, 0.028 * S],
        [L.vitrineTopFrontZ - 0.028 * S, L.vitrineH - 0.030 * S],
        [L.vitrineRearZ + 0.032 * S, L.vitrineH - 0.030 * S]
    ];
    const sideGlassGeo = makeBeveledExtrude(sideGlassPts, 0.010 * S, 0.002 * S, { axis: 'x', cornerRadius: 0.008 * S, cornerSegments: 2 });

    let vitrineEndL = null;
    let vitrineEndR = null;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const endX = sgn * (L.vitrineW * 0.5 - L.endWallThick * 0.5);
        const endFrame = markNamedPart(makeMesh(`vitrine_end_frame_${tag}`, endFrameGeo, matBrass));
        endFrame.position.set(endX, L.baseH - 0.006 * S, 0);
        const endGlass = makeMesh(`vitrine_side_glass_${tag}`, sideGlassGeo, matGlass, false);
        endGlass.position.set(sgn * (L.vitrineW * 0.5 - L.endWallThick * 0.5), L.baseH - 0.006 * S, 0);
        animGroup.add(endFrame, endGlass);
        if (sgn > 0) vitrineEndL = endFrame;
        else vitrineEndR = endFrame;
    }
    endFrameGeo.dispose();
    sideGlassGeo.dispose();

    const frontSpanW = L.vitrineW - L.endWallThick * 2 + 0.012 * S;
    const slopeDz = L.vitrineBotFrontZ - L.vitrineTopFrontZ;
    const slopeLen = Math.hypot(L.vitrineH, slopeDz);
    const slopeTiltX = -Math.atan2(slopeDz, L.vitrineH);

    const frontGlass = markNamedPart(makeMesh('vitrine_front_glass', makeRoundedBox(frontSpanW, slopeLen - 0.03 * S, 0.010 * S, 0.003 * S, 1, 2.5), matGlass, false));
    frontGlass.position.set(0, L.baseH + L.vitrineH * 0.5, (L.vitrineBotFrontZ + L.vitrineTopFrontZ) * 0.5);
    frontGlass.rotation.x = slopeTiltX;
    animGroup.add(frontGlass);

    const frontBotRail = makeMesh('vitrine_front_bot_rail', makeRoundedBox(L.vitrineW + 0.008 * S, 0.028 * S, 0.028 * S, 0.007 * S, 1, 2.5), matBrass);
    frontBotRail.position.set(0, L.baseH + 0.012 * S, L.vitrineBotFrontZ - 0.004 * S);
    const frontTopRail = makeMesh('vitrine_front_top_rail', makeRoundedBox(L.vitrineW + 0.008 * S, 0.026 * S, 0.028 * S, 0.007 * S, 1, 2.5), matBrass);
    frontTopRail.position.set(0, L.totalH - 0.014 * S, L.vitrineTopFrontZ);
    animGroup.add(frontBotRail, frontTopRail);

    const topCapD = L.vitrineTopFrontZ - L.vitrineRearZ + 0.04 * S;
    const topCapZ = (L.vitrineTopFrontZ + L.vitrineRearZ) * 0.5;
    const vitrineTop = markNamedPart(makeMesh('vitrine_top_cap', makeRoundedBox(L.vitrineW + 0.024 * S, 0.032 * S, topCapD, 0.010 * S, 2, 2.5), matStone));
    vitrineTop.position.set(0, L.totalH - 0.016 * S, topCapZ);
    const topBrassRim = makeMesh('vitrine_top_brass_rim', makeRoundedBox(L.vitrineW + 0.034 * S, 0.016 * S, topCapD + 0.010 * S, 0.006 * S, 1, 2.5), matBrass);
    topBrassRim.position.set(0, L.totalH - 0.034 * S, topCapZ);
    animGroup.add(vitrineTop, topBrassRim);

    // ---- 7. Outward-Swinging Rear Glass Service Doors (-Z Face) ----
    const doorAreaW = L.vitrineW - L.endWallThick * 2 - 0.012 * S;
    const doorW = doorAreaW * 0.5 - 0.006 * S;
    const doorH = L.vitrineH - 0.048 * S;
    const doorHingeX = doorAreaW * 0.5;
    const doorY = L.baseH + 0.016 * S + doorH * 0.5;
    const doorZ = L.vitrineRearZ - 0.006 * S;
    const maxDoorDeg = 105;

    for (const sgn of [1, -1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const limits = sgn > 0 ? { y: [-maxDoorDeg, 0] } : { y: [0, maxDoorDeg] };
        const openRad = THREE.MathUtils.degToRad((sgn > 0 ? -1 : 1) * openAmount * maxDoorDeg);
        const doorPivot = markNamedPart(mountPivotAtLocal(`door_${tag}_pivot`, animGroup, [sgn * doorHingeX, doorY, doorZ], {
            role: 'rear_service_door', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
            limitsDeg: limits, defaultOpenRatio: openAmount
        }));
        const doorOff = makeOffsetGroup(doorPivot, `door_${tag}_offset`, { rot: [0, openRad, 0] });

        const doorCenterX = -sgn * doorW * 0.5;
        const doorFrame = markNamedPart(makeMesh(`rear_door_frame_${tag}`, makeRecessedPanel(doorW, doorH, 0.022 * S, 0.028 * S, 0.014 * S, 0.004 * S, { face: '-z', omitBack: true }), matBrass));
        doorFrame.position.set(doorCenterX, 0, 0);
        const doorGlass = makeMesh(`rear_door_glass_${tag}`, makeRoundedBox(doorW - 0.048 * S, doorH - 0.048 * S, 0.008 * S, 0.002 * S, 1, 2.5), matGlass, false);
        doorGlass.position.set(doorCenterX, 0, 0);
        const doorHandle = makeMesh(`rear_door_handle_${tag}`, makeRoundedBox(0.016 * S, 0.11 * S, 0.026 * S, 0.005 * S, 1, 2.6), matBrass);
        doorHandle.position.set(-sgn * (doorW - 0.036 * S), 0, -0.020 * S);
        doorOff.add(doorFrame, doorGlass, doorHandle);
    }

    // ---- 8. Interior Glass Shelves, Warm LED Strips & Sculpted Pastries ----
    const shelfSpanW = L.vitrineW - L.endWallThick * 2 - 0.024 * S;
    const buildPastryTray = (trayName, tx, ty, tz, trayW, trayD, kind) => {
        const trayGroup = makeGroup(trayName);
        trayGroup.position.set(tx, ty, tz);
        const trayBase = makeMesh(`${trayName}_base`, makeRoundedBox(trayW, 0.014 * S, trayD, 0.005 * S, 1, 2.5), matStone);
        trayBase.position.set(0, 0.007 * S, 0);
        const trayRim = makeMesh(`${trayName}_rim`, makeRoundedBox(trayW + 0.010 * S, 0.008 * S, trayD + 0.010 * S, 0.003 * S, 1, 2.5), matBrass);
        trayRim.position.set(0, 0.004 * S, 0);
        trayGroup.add(trayBase, trayRim);

        if (kind === 'croissants') {
            for (let c = 0; c < 3; c++) {
                const cx = (c - 1) * (trayW * 0.28);
                const cGeo = makeTaperedTube(
                    [[-0.048 * S, 0.012 * S, 0.020 * S], [-0.022 * S, 0.028 * S, -0.014 * S], [0.022 * S, 0.028 * S, -0.014 * S], [0.048 * S, 0.012 * S, 0.020 * S]],
                    [0.010 * S, 0.024 * S, 0.024 * S, 0.010 * S], 10, 8
                );
                const croissant = makeMesh(`${trayName}_croissant_${c + 1}`, cGeo, matPastry);
                croissant.position.set(cx, 0.010 * S, (rand() - 0.5) * 0.02 * S);
                croissant.rotation.y = (rand() - 0.5) * 0.35;
                trayGroup.add(croissant);
            }
        } else if (kind === 'tarts') {
            const cupGeo = makeLatheProfile([[0, 0], [0.028 * S, 0], [0.036 * S, 0.028 * S], [0, 0.028 * S]], 10);
            for (let c = 0; c < 3; c++) {
                const cx = (c - 1) * (trayW * 0.28);
                const cup = makeMesh(`${trayName}_tart_cup_${c + 1}`, cupGeo, matPastry);
                cup.position.set(cx, 0.012 * S, 0);
                const cream = makeMesh(`${trayName}_tart_cream_${c + 1}`, makeSmoothBlob(0.030 * S, { wSeg: 10, hSeg: 8, amp: 0.06, scaleY: 0.65, seed: c + 11 }), c % 2 === 0 ? matFrosting : matCream);
                cream.position.set(cx, 0.044 * S, 0);
                trayGroup.add(cup, cream);
            }
            cupGeo.dispose();
        } else {
            const loaf = makeMesh(`${trayName}_sourdough`, makeSmoothBlob(0.072 * S, { wSeg: 12, hSeg: 9, amp: 0.08, scaleX: 1.25, scaleY: 0.72, scaleZ: 0.95, seed: 31 }), matPastryDark);
            loaf.position.set(-trayW * 0.18, 0.056 * S, 0);
            loaf.rotation.y = 0.12;
            const baguetteGeo = makeTaperedTube(
                [[-0.095 * S, 0.024 * S, 0.02 * S], [0, 0.028 * S, -0.01 * S], [0.095 * S, 0.024 * S, 0.01 * S]],
                [0.016 * S, 0.024 * S, 0.016 * S], 10, 8
            );
            const baguette = makeMesh(`${trayName}_baguette`, baguetteGeo, matPastry);
            baguette.position.set(trayW * 0.16, 0.012 * S, 0.02 * S);
            baguette.rotation.y = -0.22;
            trayGroup.add(loaf, baguette);
        }
        animGroup.add(trayGroup);
    };

    const deckY = L.baseH + 0.018 * S;
    const trayWBase = Math.min(0.42 * S, shelfSpanW * 0.30);
    buildPastryTray('deck_tray_left', -shelfSpanW * 0.32, deckY, 0.02 * S, trayWBase, 0.28 * S, 'loaves');
    buildPastryTray('deck_tray_center', 0, deckY, 0.04 * S, trayWBase, 0.28 * S, 'croissants');
    buildPastryTray('deck_tray_right', shelfSpanW * 0.32, deckY, 0.02 * S, trayWBase, 0.28 * S, 'tarts');

    const shelfConfigs = [
        { idx: 1, y: L.baseH + 0.21 * S, d: 0.36 * S, z: -0.05 * S, kindL: 'croissants', kindR: 'tarts' }
    ];
    if (L.shelfTiers >= 2) {
        shelfConfigs.push({ idx: 2, y: L.baseH + 0.38 * S, d: 0.28 * S, z: -0.09 * S, kindL: 'tarts', kindR: 'croissants' });
    }

    for (const sh of shelfConfigs) {
        const shelfGlass = markNamedPart(makeMesh(`vitrine_shelf_${sh.idx}`, makeRoundedBox(shelfSpanW, 0.012 * S, sh.d, 0.003 * S, 1, 2.5), matGlass, false));
        shelfGlass.position.set(0, sh.y, sh.z);
        animGroup.add(shelfGlass);

        const ledStrip = makeMesh(`vitrine_led_strip_${sh.idx}`, makeRoundedBox(shelfSpanW - 0.08 * S, 0.010 * S, 0.014 * S, 0.003 * S, 1, 2.5), matGlow, false);
        ledStrip.position.set(0, sh.y - 0.010 * S, sh.z + sh.d * 0.5 - 0.018 * S);
        animGroup.add(ledStrip);

        for (const sgn of [-1, 1]) {
            const bx = sgn * (shelfSpanW * 0.5 - 0.012 * S);
            makeStrutBetween(`shelf_${sh.idx}_bracket_${sgn > 0 ? 'l' : 'r'}`, [bx, sh.y - 0.045 * S, sh.z - sh.d * 0.35], [bx, sh.y - 0.006 * S, sh.z + sh.d * 0.35], 0.008 * S, matBrass, { parent: animGroup, embed: 0.008 * S });
        }

        const trayW = Math.min(0.38 * S, shelfSpanW * 0.38);
        buildPastryTray(`shelf_${sh.idx}_tray_l`, -shelfSpanW * 0.24, sh.y + 0.006 * S, sh.z, trayW, sh.d * 0.78, sh.kindL);
        buildPastryTray(`shelf_${sh.idx}_tray_r`, shelfSpanW * 0.24, sh.y + 0.006 * S, sh.z, trayW, sh.d * 0.78, sh.kindR);
    }

    const topLedStrip = makeMesh('vitrine_top_led_strip', makeRoundedBox(shelfSpanW - 0.08 * S, 0.012 * S, 0.016 * S, 0.003 * S, 1, 2.5), matGlow, false);
    topLedStrip.position.set(0, L.totalH - 0.044 * S, L.vitrineTopFrontZ - 0.055 * S);
    animGroup.add(topLedStrip);

    // ---- 9. Tabletop Accent Props (Asymmetric Focal Composition: Menu Board & Cup Stack) ----
    const menuX = -L.vitrineW * 0.31;
    const menuZ = topCapZ;
    const menuBase = makeMesh('top_menu_base', makeRoundedBox(0.24 * S, 0.018 * S, 0.09 * S, 0.006 * S, 1, 2.5), matBrass);
    menuBase.position.set(menuX, L.totalH + 0.006 * S, menuZ);
    const menuBoard = markNamedPart(makeMesh('top_menu_board', makeRoundedBox(0.22 * S, 0.24 * S, 0.018 * S, 0.006 * S, 1, 2.5), matBrass));
    menuBoard.position.set(menuX, L.totalH + 0.125 * S, menuZ);
    menuBoard.rotation.set(-0.14, 0.16, 0);
    animGroup.add(menuBase, menuBoard);
    mountSurfaceDecal('top_menu_decal', menuBoard, matMenuDecal, [0.19 * S, 0.20 * S], { face: '+z', surfaceOffset: 0.0045 });

    const cupGeo = makeLatheProfile([[0, 0], [0.028 * S, 0], [0.038 * S, 0.088 * S], [0.041 * S, 0.094 * S], [0.036 * S, 0.096 * S], [0, 0.090 * S]], 12);
    for (let k = 0; k < 3; k++) {
        const cup = makeMesh(`top_cup_stack_${k + 1}`, cupGeo, k === 1 ? matFrosting : matCream);
        cup.position.set(L.vitrineW * 0.34, L.totalH + k * 0.030 * S - 0.002 * S, topCapZ - 0.02 * S);
        animGroup.add(cup);
    }
    cupGeo.dispose();

    // ---- 10. Sockets & Analytical Colliders ----
    addSocket('tabletop_center', animGroup, [0, L.baseH, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('top_stack', animGroup, [L.vitrineW * 0.08, L.totalH, topCapZ], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('interior_socket', drawerOff, [0, -0.01 * S, L.drawerD * 0.45], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    addSocket('slot_1', animGroup, [-shelfSpanW * 0.16, deckY, 0.02 * S], [0, 0, 0], { accepts: ['pickup', 'prop_small', 'vfx_status'] });
    addSocket('slot_2', animGroup, [shelfSpanW * 0.16, deckY, 0.02 * S], [0, 0, 0], { accepts: ['pickup', 'prop_small', 'vfx_status'] });

    addAutoCollider([plinth, baseBody, counterTop], { name: 'col_counter_base', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider([vitrineTop, vitrineEndL, vitrineEndR], { name: 'col_vitrine_hood', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}