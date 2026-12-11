// Asset: bakery_bread_rack | Pack: retail_shop | OpenPoly3D V1.0 Recipe
// Archetype: ergonomic_furniture (storage_display_case) | Rig: hinge_mechanism
// Features: Tilted bread tiers, woven baskets, artisan loaves/croissants, sliding drawer & hinged glass guard

export const meta = {
    id: 'bakery_bread_rack',
    name: 'Bakery Bread Rack',
    pack: 'retail_shop',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.85, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['retail_display', 'openable_drawer', 'hinged_guard', 'surface_placement'],
    sceneTags: ['bakery', 'bread', 'rack', 'retail', 'shop', 'furniture', 'wood', 'pastry', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'parisian_oak', options: ['parisian_oak', 'patisserie_cream', 'bistro_espresso'] },
        widthSpan: { type: 'number', group: 'proportion', default: 1.20, min: 0.95, max: 1.45, step: 0.10 },
        shelfTiers: { type: 'integer', group: 'structure', default: 3, min: 2, max: 3, step: 1 },
        hasHeaderSign: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Parisian Oak 3-Tier', values: { colorway: 'parisian_oak', widthSpan: 1.20, shelfTiers: 3, hasHeaderSign: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Cream 2-Tier', values: { colorway: 'patisserie_cream', widthSpan: 0.95, shelfTiers: 2, hasHeaderSign: false, openAmount: 0.0, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Grand Bistro Open', values: { colorway: 'bistro_espresso', widthSpan: 1.45, shelfTiers: 3, hasHeaderSign: true, openAmount: 0.8, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Evening Bakery Glow', values: { colorway: 'parisian_oak', widthSpan: 1.25, shelfTiers: 3, hasHeaderSign: true, openAmount: 0.4, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Patisserie 2-Tier Sign', values: { colorway: 'patisserie_cream', widthSpan: 1.15, shelfTiers: 2, hasHeaderSign: true, openAmount: 0.2, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['pastry_display_counter', 'artisan_bread_oven', 'cafe_espresso_bar', 'bakery_chalkboard_easel'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeGroup, mountPivotAtLocal, makeOffsetGroup, mountOnBounds,
        makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile,
        makeTaperedTube, makeSmoothBlob, makeStrutBetween, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['parisian_oak', 'patisserie_cream', 'bistro_espresso'], 'parisian_oak');
    const widthSpan = clamp(options.widthSpan, 0.95, 1.45, 1.20);
    const shelfTiers = clampInt(options.shelfTiers, 2, 3, 3);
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
        parisian_oak: { wood: '#9C6B3F', woodDark: '#6A4424', metal: '#D4A24C', linen: '#FFF6E5', wicker: '#C89B62', chalk: '#262E2B', glow: '#FF9E2C' },
        patisserie_cream: { wood: '#EFE6D5', woodDark: '#5D8268', metal: '#B8C4D0', linen: '#F3D6D0', wicker: '#D6AE7B', chalk: '#2B3633', glow: '#FFD166' },
        bistro_espresso: { wood: '#543826', woodDark: '#362318', metal: '#C87A4B', linen: '#EBE0CC', wicker: '#B98952', chalk: '#22262B', glow: '#FF8C32' }
    };
    const pal = PALETTES[colorway] || PALETTES.parisian_oak;

    const tierSpacing = 0.34 * S;
    const baseH = 0.42 * S;
    const postTopY = baseH + shelfTiers * tierSpacing + 0.14 * S;

    const L = strictLayout({
        S,
        rackW: widthSpan * S,
        rackD: 0.56 * S,
        legH: 0.08 * S,
        baseH,
        postW: 0.048 * S,
        postTopY,
        tierSpacing,
        shelfTiers,
        hasHeaderSign: hasHeaderSign ? 1 : 0,
        drawerW: (widthSpan - 0.16) * S,
        drawerH: 0.20 * S,
        drawerD: 0.44 * S,
        drawerStroke: 0.28 * S,
        shelfW: (widthSpan - 0.11) * S,
        shelfD: 0.44 * S,
        signH: 0.24 * S,
        signY: postTopY + 0.15 * S,
        smooth: clamp(roleProfile.smoothness || 2.4, 2.2, 2.6, 2.4)
    });

    const matWood = makeMat('mat_rack_wood', 'wood_natural', { color: pal.wood, roughness: 0.72, metalness: 0.02, microKind: 'wood' });
    const matWoodDark = makeMat('mat_rack_trim', 'secondary_trim', { color: pal.woodDark, roughness: 0.76, metalness: 0.02, microKind: 'wood' });
    const matMetal = makeMat('mat_rack_metal', 'metal_hardware', { color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90 });
    const matWicker = makeMat('mat_rack_wicker', 'wood_natural', { color: pal.wicker, roughness: 0.86, metalness: 0.02, microKind: 'woven_basket' });
    const matLinen = makeMat('mat_rack_linen', 'cloth_accent', { color: pal.linen, roughness: 0.88, metalness: 0.01, microKind: 'cloth_fold' });
    const matChalk = makeMat('mat_rack_chalk', 'stone_mineral', { color: pal.chalk, roughness: 0.90, metalness: 0.02 });
    const matCrust = makeMat('mat_bread_crust', 'organic_skin', { color: '#C67D3B', roughness: 0.78, metalness: 0.01, microKind: 'cork' });
    const matCrustDark = makeMat('mat_bread_sourdough', 'organic_skin', { color: '#A35E28', roughness: 0.80, metalness: 0.01, microKind: 'cork' });
    const matPastry = makeMat('mat_pastry_glaze', 'primary_surface', { color: '#DFA046', roughness: 0.38, metalness: 0.04 });
    const matFlour = makeMat('mat_bread_flour', 'cloth_accent', { color: '#F6E8CF', roughness: 0.90, metalness: 0.01 });
    const matGlass = makeMat('mat_guard_glass', 'glass_clear', {
        color: '#DDF2FA', roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.34, depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_canopy_glow', 'emissive_core', {
        color: pal.glow, roughness: 0.14, metalness: 0.05,
        emissive: pal.glow, emissiveIntensity: nightMode ? 1.55 : 0.20,
        dayEmissive: pal.glow, dayEmissiveIntensity: 0.20,
        nightEmissive: pal.glow, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const decalSign = makeCanvasDecal('decal_bakery_sign', (ctx, w, h) => {
        ctx.fillStyle = '#242C29';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#E8D7B4';
        ctx.lineWidth = 6;
        ctx.strokeRect(14, 14, w - 28, h - 28);
        ctx.strokeStyle = 'rgba(232,215,180,0.45)';
        ctx.lineWidth = 2;
        ctx.strokeRect(24, 24, w - 48, h - 48);

        ctx.fillStyle = '#FFF6E5';
        ctx.font = 'bold 58px Georgia, serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('BOULANGERIE', w * 0.5, h * 0.38, w - 80);

        ctx.fillStyle = '#F2C063';
        ctx.font = 'bold 30px sans-serif';
        ctx.fillText('FRESH ARTISAN BREAD DAILY', w * 0.5, h * 0.72, w - 90);

        for (const sx of [-1, 1]) {
            const cx = w * 0.5 + sx * (w * 0.34);
            const cy = h * 0.72;
            ctx.fillStyle = '#F2C063';
            ctx.beginPath();
            ctx.arc(cx, cy, 7, 0, Math.PI * 2);
            ctx.fill();
        }
    }, { width: 512, height: 256, roughness: 0.88, transparent: false });

    const decalPrice = makeCanvasDecal('decal_price_tag', (ctx, w, h) => {
        ctx.fillStyle = '#28302D';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 8;
        ctx.strokeRect(8, 8, w - 16, h - 16);
        ctx.fillStyle = '#FFF6E5';
        ctx.font = 'bold 56px Georgia, serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('FRESH', w * 0.5, h * 0.38, w - 36);
        ctx.fillStyle = '#F5C45E';
        ctx.font = 'bold 46px sans-serif';
        ctx.fillText('$4.50', w * 0.5, h * 0.74, w - 36);
    }, { width: 256, height: 128, roughness: 0.85, transparent: false });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.parisian_oak;
        if (matByName.mat_rack_wood) matByName.mat_rack_wood.color.set(p.wood);
        if (matByName.mat_rack_trim) matByName.mat_rack_trim.color.set(p.woodDark);
        if (matByName.mat_rack_metal) matByName.mat_rack_metal.color.set(p.metal);
        if (matByName.mat_rack_linen) matByName.mat_rack_linen.color.set(p.linen);
        if (matByName.mat_rack_wicker) matByName.mat_rack_wicker.color.set(p.wicker);
        if (matByName.mat_rack_chalk) matByName.mat_rack_chalk.color.set(p.chalk);
        if (matByName.mat_canopy_glow) {
            matByName.mat_canopy_glow.color.set(p.glow);
            setDayEmissive(matByName.mat_canopy_glow, p.glow, 0.20);
            setNightEmissive(matByName.mat_canopy_glow, p.glow, 1.55);
        }
    });

    // --- 1. Base Feet, Carcass & Recessed Drawer Bay ---
    const footGeo = makeLatheProfile([
        [0, 0], [0.022 * S, 0], [0.026 * S, 0.025 * S], [0.020 * S, 0.055 * S],
        [0.032 * S, L.legH + 0.012 * S], [0, L.legH + 0.012 * S]
    ], 12);
    const ferruleGeo = makeLatheProfile([
        [0, 0], [0.023 * S, 0], [0.027 * S, 0.024 * S], [0, 0.024 * S]
    ], 12);
    const halfPostX = L.rackW * 0.5 - L.postW * 0.5;
    const halfPostZ = L.rackD * 0.5 - L.postW * 0.5;

    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const fx = sx * (halfPostX - 0.01 * S);
            const fz = sz * (halfPostZ - 0.01 * S);
            const foot = markNamedPart(makeMesh(`rack_foot_${tag}`, footGeo, matWoodDark));
            foot.position.set(fx, 0, fz);
            const ferrule = makeMesh(`rack_ferrule_${tag}`, ferruleGeo, matMetal);
            ferrule.position.set(fx, 0, fz);
            animGroup.add(foot, ferrule);
        }
    }
    footGeo.dispose();
    ferruleGeo.dispose();

    const baseBodyH = L.baseH - L.legH;
    const baseCenterY = L.legH + baseBodyH * 0.5;
    const baseCarcass = markNamedPart(makeMesh(
        'rack_base_cabinet',
        makeRecessedPanel(L.rackW - 0.02 * S, baseBodyH, L.rackD - 0.02 * S, 0.055 * S, L.rackD * 0.72, 0.010 * S, { upAxis: '+z' }),
        matWood
    ));
    baseCarcass.position.set(0, baseCenterY, 0);
    animGroup.add(baseCarcass);

    const basePlinth = makeMesh('rack_base_plinth', makeRoundedBox(L.rackW + 0.016 * S, 0.034 * S, L.rackD + 0.016 * S, 0.010 * S, 2, L.smooth), matWoodDark);
    basePlinth.position.set(0, L.legH + 0.014 * S, 0);
    const baseCounter = markNamedPart(makeMesh('rack_base_counter', bakeConvexEdgeHighlight(makeRoundedBox(L.rackW + 0.028 * S, 0.038 * S, L.rackD + 0.028 * S, 0.012 * S, 2, L.smooth)), matWoodDark));
    baseCounter.position.set(0, L.baseH, 0);
    animGroup.add(basePlinth, baseCounter);

    // --- 2. Prismatic Sliding Storage Drawer ---
    const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_storage_pivot', animGroup, [0, baseCenterY, L.rackD * 0.5 - 0.018 * S], {
        role: 'drawer_slide', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [0, L.drawerStroke] }, defaultOpenRatio: openAmount
    }));
    const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_slide_offset', { pos: [0, 0, openAmount * L.drawerStroke] });
    const drawerBox = markNamedPart(makeMesh(
        'drawer_storage_box',
        makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.020 * S, L.drawerH * 0.78, 0.006 * S, { upAxis: '+y' }),
        matWood
    ));
    drawerBox.position.set(0, 0, -L.drawerD * 0.5);
    const drawerFace = makeMesh('drawer_front_panel', bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.024 * S, L.drawerH + 0.018 * S, 0.024 * S, 0.008 * S, 2, L.smooth)), matWood);
    drawerFace.position.set(0, 0, 0.008 * S);
    drawerOff.add(drawerBox, drawerFace);

    const pullOffsetX = L.drawerW * 0.24;
    for (const sx of [-1, 1]) {
        const pull = makeMesh(`drawer_pull_${sx > 0 ? 'l' : 'r'}`, bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.026 * S, 0.026 * S, 0.008 * S, 2, 2.5)), matMetal);
        pull.position.set(sx * pullOffsetX, 0.006 * S, 0.026 * S);
        drawerOff.add(pull);
    }

    // Folded kraft bakery bags & rolling pin inside drawer
    const bagStack = makeMesh('drawer_paper_bags', makeRoundedBox(L.drawerW * 0.36, 0.045 * S, L.drawerD * 0.52, 0.006 * S, 1, 2.5), matLinen);
    bagStack.position.set(-L.drawerW * 0.22, -L.drawerH * 0.22, -L.drawerD * 0.48);
    const rollingPinGeo = makeLatheProfile([
        [0, -0.16 * S], [0.012 * S, -0.16 * S], [0.012 * S, -0.10 * S],
        [0.026 * S, -0.09 * S], [0.026 * S, 0.09 * S],
        [0.012 * S, 0.10 * S], [0.012 * S, 0.16 * S], [0, 0.16 * S]
    ], 10);
    const rollingPin = makeMesh('drawer_rolling_pin', rollingPinGeo, matWoodDark);
    rollingPin.rotation.z = Math.PI * 0.5;
    rollingPin.position.set(L.drawerW * 0.18, -L.drawerH * 0.26, -L.drawerD * 0.50);
    drawerOff.add(bagStack, rollingPin);
    rollingPinGeo.dispose();

    // --- 3. Upright Posts, Side Braces & Detailed Rear Backboard ---
    const postH = L.postTopY - L.baseH + 0.03 * S;
    const postCenterY = L.baseH + postH * 0.5 - 0.015 * S;
    const finialGeo = makeLatheProfile([
        [0, 0], [0.026 * S, 0], [0.028 * S, 0.016 * S], [0.016 * S, 0.026 * S],
        [0.024 * S, 0.048 * S], [0.014 * S, 0.068 * S], [0, 0.074 * S]
    ], 12);

    for (const sx of [-1, 1]) {
        const tagX = sx > 0 ? 'l' : 'r';
        for (const sz of [-1, 1]) {
            const tag = `${tagX}_${sz > 0 ? 'f' : 'b'}`;
            const px = sx * halfPostX;
            const pz = sz * halfPostZ;
            const post = markNamedPart(makeMesh(`rack_post_${tag}`, makeRoundedBox(L.postW, postH, L.postW, 0.010 * S, 2, L.smooth), matWoodDark));
            post.position.set(px, postCenterY, pz);
            animGroup.add(post);

            if (!hasHeaderSign || sz > 0) {
                const fin = makeMesh(`rack_finial_${tag}`, finialGeo, matMetal);
                fin.position.set(px, L.postTopY + 0.012 * S, pz);
                animGroup.add(fin);
            }
        }

        // Side top rail + decorative X-struts
        const sideX = sx * halfPostX;
        const topRailSide = makeMesh(`rack_side_rail_${tagX}`, makeRoundedBox(0.034 * S, 0.042 * S, L.rackD - 0.04 * S, 0.008 * S, 1, 2.5), matWoodDark);
        topRailSide.position.set(sideX, L.postTopY - 0.02 * S, 0);
        animGroup.add(topRailSide);

        const braceBotY = L.baseH + 0.05 * S;
        const braceTopY = L.postTopY - 0.06 * S;
        makeStrutBetween(`rack_side_brace_a_${tagX}`, [sideX, braceBotY, -halfPostZ + 0.01 * S], [sideX, braceTopY, halfPostZ - 0.01 * S], 0.011 * S, matMetal, { parent: animGroup, embed: 0.012 * S });
        makeStrutBetween(`rack_side_brace_b_${tagX}`, [sideX, braceBotY, halfPostZ - 0.01 * S], [sideX, braceTopY, -halfPostZ + 0.01 * S], 0.011 * S, matMetal, { parent: animGroup, embed: 0.012 * S });
    }
    finialGeo.dispose();

    // Detailed Rear Panel (-Z face) so BACK 3/4 view has architectural craftsmanship
    const backPanelH = L.postTopY - L.legH - 0.02 * S;
    const backPanelY = L.legH + backPanelH * 0.5;
    const rearPanel = markNamedPart(makeMesh(
        'rack_rear_wainscot',
        makeRecessedPanel(L.rackW - 0.08 * S, backPanelH, 0.032 * S, 0.045 * S, 0.014 * S, 0.006 * S, { upAxis: '-z' }),
        matWood
    ));
    rearPanel.position.set(0, backPanelY, -halfPostZ);
    animGroup.add(rearPanel);

    const slatCount = 5;
    for (let i = 0; i < slatCount; i++) {
        const u = (i + 1) / (slatCount + 1) - 0.5;
        const slat = makeMesh(`rack_rear_slat_${i + 1}`, makeRoundedBox(0.018 * S, backPanelH - 0.10 * S, 0.012 * S, 0.004 * S, 1, 2.5), matWoodDark);
        slat.position.set(u * (L.rackW - 0.18 * S), backPanelY, -halfPostZ - 0.010 * S);
        animGroup.add(slat);
    }
    const rearHandleBar = makeMesh('rack_rear_rail_bar', makeRoundedBox(L.rackW - 0.22 * S, 0.020 * S, 0.022 * S, 0.006 * S, 1, 2.5), matMetal);
    rearHandleBar.position.set(0, L.baseH + 0.34 * S, -halfPostZ - 0.028 * S);
    animGroup.add(rearHandleBar);
    for (const sx of [-1, 1]) {
        makeStrutBetween(`rack_rear_handle_peg_${sx > 0 ? 'l' : 'r'}`, [sx * (L.rackW * 0.34), L.baseH + 0.34 * S, -halfPostZ - 0.006 * S], [sx * (L.rackW * 0.34), L.baseH + 0.34 * S, -halfPostZ - 0.028 * S], 0.008 * S, matMetal, { parent: animGroup, embed: 0.008 * S });
    }

    const topCrossBar = makeMesh('rack_top_crossbar', makeRoundedBox(L.rackW - 0.04 * S, 0.044 * S, 0.046 * S, 0.009 * S, 2, L.smooth), matWoodDark);
    topCrossBar.position.set(0, L.postTopY - 0.018 * S, -halfPostZ);
    animGroup.add(topCrossBar);

    // --- 4. Tilted Bread Display Shelves, Wicker Baskets & Artisan Baked Goods ---
    const bouleGeo = makeSmoothBlob(0.088 * S, { wSeg: 14, hSeg: 10, amp: 0.06, freq: 2.2, scaleX: 1.15, scaleY: 0.68, scaleZ: 0.98, seed: 11 });
    const rollGeo = makeSmoothBlob(0.048 * S, { wSeg: 10, hSeg: 8, amp: 0.05, freq: 2.4, scaleX: 1.12, scaleY: 0.72, scaleZ: 1.0, seed: 29 });
    const baguetteGeo = makeTaperedTube(
        [[-0.17 * S, 0, 0], [-0.08 * S, 0.004 * S, 0], [0.08 * S, 0.004 * S, 0], [0.17 * S, 0, 0]],
        [0.012 * S, 0.032 * S, 0.032 * S, 0.012 * S], 12, 8
    );
    const croissantGeo = makeTaperedTube(
        [[-0.068 * S, 0, 0.030 * S], [-0.036 * S, 0.008 * S, -0.008 * S], [0, 0.012 * S, -0.018 * S], [0.036 * S, 0.008 * S, -0.008 * S], [0.068 * S, 0, 0.030 * S]],
        [0.009 * S, 0.022 * S, 0.029 * S, 0.022 * S, 0.009 * S], 12, 8
    );

    const basketW = (L.shelfW - 0.08 * S) * 0.48;
    const basketD = L.shelfD * 0.78;
    const basketH = 0.072 * S;
    const basketGeo = makeRecessedPanel(basketW, basketH, basketD, 0.018 * S, basketH * 0.72, 0.008 * S, { upAxis: '+y' });
    const linerGeo = makeRoundedBox(basketW - 0.024 * S, 0.012 * S, basketD - 0.024 * S, 0.005 * S, 1, 2.4);

    let topTierY = L.baseH + L.tierSpacing;

    for (let t = 0; t < L.shelfTiers; t++) {
        const tierNum = t + 1;
        const tierY = L.baseH + (t + 1) * L.tierSpacing;
        topTierY = tierY;
        const isTopTier = t === L.shelfTiers - 1;
        const tiltRad = isTopTier ? 0.08 : 0.16;

        const shelfGroup = makeGroup(`shelf_tier_${tierNum}`);
        shelfGroup.position.set(0, tierY, 0.015 * S);
        shelfGroup.rotation.x = tiltRad;
        animGroup.add(shelfGroup);

        const tray = markNamedPart(makeMesh(
            `shelf_tray_${tierNum}`,
            makeRecessedPanel(L.shelfW, 0.038 * S, L.shelfD, 0.022 * S, 0.016 * S, 0.007 * S, { upAxis: '+y' }),
            matWood
        ));
        shelfGroup.add(tray);

        const frontLip = makeMesh(`shelf_lip_${tierNum}`, makeRoundedBox(L.shelfW + 0.01 * S, 0.044 * S, 0.018 * S, 0.006 * S, 1, 2.5), matWoodDark);
        frontLip.position.set(0, 0.012 * S, L.shelfD * 0.5 + 0.004 * S);
        shelfGroup.add(frontLip);

        // Price tag plaque mounted cleanly proud on the front lip
        const tagFrame = makeMesh(`shelf_price_frame_${tierNum}`, makeRoundedBox(0.11 * S, 0.052 * S, 0.010 * S, 0.004 * S, 1, 2.5), matMetal);
        mountOnBounds(tagFrame, frontLip, '+z', 0.002 * S, [0, 0, 0], shelfGroup);
        mountSurfaceDecal(`shelf_price_decal_${tierNum}`, tagFrame, decalPrice, [0.096 * S, 0.040 * S], { face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto' });

        // Side brass support brackets into upright posts
        for (const sx of [-1, 1]) {
            makeStrutBetween(`shelf_bracket_${tierNum}_${sx > 0 ? 'l' : 'r'}`, [sx * (halfPostX - 0.01 * S), tierY - 0.06 * S, -halfPostZ + 0.04 * S], [sx * (halfPostX - 0.01 * S), tierY - 0.01 * S, halfPostZ - 0.05 * S], 0.009 * S, matMetal, { parent: animGroup, embed: 0.012 * S });
        }

        // Twin woven wicker baskets + linen liners + breads per tier
        for (const sx of [-1, 1]) {
            const bTag = `${tierNum}_${sx > 0 ? 'l' : 'r'}`;
            const bx = sx * (L.shelfW * 0.255);
            const basket = markNamedPart(makeMesh(`wicker_basket_${bTag}`, basketGeo, matWicker));
            basket.position.set(bx, 0.036 * S, 0);
            const liner = makeMesh(`basket_linen_${bTag}`, linerGeo, matLinen);
            liner.position.set(bx, 0.026 * S, 0);
            shelfGroup.add(basket, liner);

            if (t === 0) {
                // Bottom tier: Rustic Sourdough Boules with flour score marks
                const loaf = markNamedPart(makeMesh(`bread_boule_${bTag}`, bouleGeo, sx > 0 ? matCrust : matCrustDark));
                loaf.position.set(bx + (rand() - 0.5) * 0.02 * S, 0.072 * S, (rand() - 0.5) * 0.02 * S);
                loaf.rotation.set((rand() - 0.5) * 0.06, (rand() - 0.5) * 0.5, (rand() - 0.5) * 0.06);
                const score = makeMesh(`bread_score_${bTag}`, makeRoundedBox(0.08 * S, 0.010 * S, 0.016 * S, 0.004 * S, 1, 2.4), matFlour);
                score.position.set(loaf.position.x, loaf.position.y + 0.054 * S, loaf.position.z);
                score.rotation.y = loaf.rotation.y + 0.3;
                shelfGroup.add(loaf, score);
            } else if (t === 1 && L.shelfTiers === 3) {
                // Middle tier: Pair of Golden Baguettes
                for (let b = 0; b < 2; b++) {
                    const bag = makeMesh(`bread_baguette_${bTag}_${b + 1}`, baguetteGeo, b === 0 ? matCrust : matPastry);
                    bag.position.set(bx, 0.062 * S, (b - 0.5) * 0.085 * S);
                    bag.rotation.set(0, (rand() - 0.5) * 0.14, (rand() - 0.5) * 0.05);
                    shelfGroup.add(bag);
                }
            } else {
                // Top tier: Glazed Croissants & Brioche Rolls
                for (let c = 0; c < 2; c++) {
                    const crois = makeMesh(`pastry_croissant_${bTag}_${c + 1}`, croissantGeo, matPastry);
                    crois.position.set(bx + (c - 0.5) * 0.13 * S, 0.058 * S, 0.03 * S + (rand() - 0.5) * 0.03 * S);
                    crois.rotation.set(0, (rand() - 0.5) * 0.35, 0);
                    shelfGroup.add(crois);
                }
                const roll = makeMesh(`pastry_brioche_${bTag}`, rollGeo, matCrust);
                roll.position.set(bx, 0.060 * S, -0.065 * S);
                shelfGroup.add(roll);
            }
        }

        addSocket(`slot_${tierNum}`, animGroup, [0, tierY + 0.04 * S, 0.02 * S], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    }

    bouleGeo.dispose();
    rollGeo.dispose();
    baguetteGeo.dispose();
    croissantGeo.dispose();
    basketGeo.dispose();
    linerGeo.dispose();

    // --- 5. Hinged Top-Tier Glass Sneeze Guard (`lid_pivot`) ---
    const guardW = L.shelfW - 0.01 * S;
    const guardDepth = L.shelfD * 0.94;
    const guardFrontDrop = 0.15 * S;
    const lidHingeY = topTierY + 0.21 * S;
    const lidHingeZ = -halfPostZ + 0.035 * S;

    const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, lidHingeY, lidHingeZ], {
        role: 'sneeze_guard_lid', kind: 'rigid_pivot', axes: ['x'],
        limitsDeg: { x: [-62, 0] }, defaultOpenRatio: openAmount
    }));
    const lidOff = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * (62 * Math.PI / 180), 0, 0] });

    const guardTopGlass = markNamedPart(makeMesh('guard_glass_top', makeRoundedBox(guardW, 0.010 * S, guardDepth, 0.004 * S, 1, 2.5), matGlass, false));
    guardTopGlass.position.set(0, 0, guardDepth * 0.5);
    const guardFrontGlass = makeMesh('guard_glass_front', makeRoundedBox(guardW, guardFrontDrop, 0.010 * S, 0.004 * S, 1, 2.5), matGlass, false);
    guardFrontGlass.position.set(0, -guardFrontDrop * 0.46, guardDepth + 0.018 * S);
    guardFrontGlass.rotation.x = -0.22;

    const guardHingeBar = makeMesh('guard_hinge_bar', makeRoundedBox(guardW + 0.02 * S, 0.022 * S, 0.022 * S, 0.006 * S, 1, 2.5), matMetal);
    const guardFrontTrim = makeMesh('guard_front_trim', makeRoundedBox(guardW + 0.012 * S, 0.018 * S, 0.018 * S, 0.005 * S, 1, 2.5), matMetal);
    guardFrontTrim.position.set(0, -guardFrontDrop * 0.90, guardDepth + 0.036 * S);
    const guardHandle = makeMesh('guard_lift_handle', bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.018 * S, 0.026 * S, 0.006 * S, 1, 2.5)), matMetal);
    guardHandle.position.set(0, -guardFrontDrop * 0.90, guardDepth + 0.056 * S);
    lidOff.add(guardTopGlass, guardFrontGlass, guardHingeBar, guardFrontTrim, guardHandle);

    // --- 6. Optional Overhead Chalkboard Header & Warm Canopy Lamp Bar ---
    if (hasHeaderSign) {
        const bracketPts = [
            [-0.022 * S, 0], [0.022 * S, 0], [0.026 * S, 0.16 * S],
            [0.014 * S, 0.27 * S], [-0.014 * S, 0.27 * S], [-0.026 * S, 0.16 * S]
        ];
        const bracketGeo = makeBeveledExtrude(bracketPts, 0.036 * S, 0.005 * S, { axis: 'z', cornerRadius: 0.006 * S });
        for (const sx of [-1, 1]) {
            const brk = makeMesh(`header_bracket_${sx > 0 ? 'l' : 'r'}`, bracketGeo, matWoodDark);
            brk.position.set(sx * halfPostX, L.postTopY - 0.01 * S, -halfPostZ);
            animGroup.add(brk);
        }
        bracketGeo.dispose();

        const signW = L.rackW - 0.04 * S;
        const signFrame = markNamedPart(makeMesh(
            'header_sign_frame',
            makeRecessedPanel(signW, L.signH, 0.042 * S, 0.028 * S, 0.016 * S, 0.007 * S, { upAxis: '+z' }),
            matWoodDark
        ));
        signFrame.position.set(0, L.signY, -halfPostZ + 0.012 * S);
        animGroup.add(signFrame);

        const chalkPlate = makeMesh('header_chalk_plate', makeRoundedBox(signW - 0.064 * S, L.signH - 0.064 * S, 0.010 * S, 0.003 * S, 1, 2.5), matChalk);
        chalkPlate.position.set(0, L.signY, -halfPostZ + 0.024 * S);
        animGroup.add(chalkPlate);

        mountSurfaceDecal('header_sign_decal', chalkPlate, decalSign, [(signW - 0.072 * S), (L.signH - 0.072 * S)], {
            face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto'
        });

        // Brass canopy light bar projecting slightly forward to illuminate the loaves
        const lampBarY = L.signY + L.signH * 0.5 + 0.022 * S;
        const lampBarZ = 0.02 * S;
        const lampHousing = markNamedPart(makeMesh('canopy_lamp_housing', makeRoundedBox(signW * 0.72, 0.028 * S, 0.044 * S, 0.008 * S, 2, 2.5), matMetal));
        lampHousing.position.set(0, lampBarY, lampBarZ);
        const lampTube = makeMesh('canopy_lamp_tube', makeRoundedBox(signW * 0.66, 0.014 * S, 0.024 * S, 0.005 * S, 1, 2.4), matGlow, false);
        lampTube.position.set(0, lampBarY - 0.014 * S, lampBarZ);
        animGroup.add(lampHousing, lampTube);

        for (const sx of [-1, 1]) {
            makeStrutBetween(`canopy_lamp_arm_${sx > 0 ? 'l' : 'r'}`, [sx * (signW * 0.28), L.signY + L.signH * 0.42, -halfPostZ + 0.01 * S], [sx * (signW * 0.28), lampBarY, lampBarZ], 0.008 * S, matMetal, { parent: animGroup, embed: 0.010 * S });
        }
    }

    // --- 7. Standard Sockets & Physics Collider ---
    addSocket('tabletop_center', animGroup, [0, L.baseH + 0.02 * S, 0.04 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('interior_socket', drawerOff, [0, -0.02 * S, -L.drawerD * 0.45], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    addSocket('top_stack', animGroup, [0, hasHeaderSign ? L.signY + L.signH * 0.5 + 0.036 * S : L.postTopY + 0.015 * S, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addAutoCollider(animGroup, { name: 'col_rack_main', type: 'box', parentNode: animGroup, layer: 'prop' });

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