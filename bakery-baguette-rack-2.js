// Asset: bakery_baguette_rack | Pack: retail_shop | OpenPoly3D V1.0 Recipe
// Artisan multi-tier French bakery baguette display rack with woven wicker bins,
// crusty scored baguettes, pull-out crumb/supply drawer, and optional chalkboard awning.

export const meta = {
    id: 'bakery_baguette_rack',
    name: 'Bakery Baguette Rack',
    pack: 'retail_shop',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.75, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['retail_display', 'openable_drawer', 'surface_placement', 'food_storage'],
    sceneTags: ['bakery', 'baguette', 'bread', 'rack', 'retail', 'shop', 'furniture', 'wood', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'parisian_oak', options: ['parisian_oak', 'bistro_espresso', 'cream_patisserie'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        widthSpan: { type: 'number', group: 'proportion', default: 1.08, min: 0.86, max: 1.32, step: 0.12 },
        hasChalkboardCanopy: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Parisian Oak Rack', values: { colorway: 'parisian_oak', accentColor: '', widthSpan: 1.08, hasChalkboardCanopy: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Corner Rack', values: { colorway: 'cream_patisserie', accentColor: '', widthSpan: 0.86, hasChalkboardCanopy: false, openAmount: 0.0, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Grand Boulangerie Display', values: { colorway: 'bistro_espresso', accentColor: '', widthSpan: 1.32, hasChalkboardCanopy: true, openAmount: 0.8, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Early Morning Bake', values: { colorway: 'parisian_oak', accentColor: '#FF9E2C', widthSpan: 1.08, hasChalkboardCanopy: true, openAmount: 0.4, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Open-Top Bistro Stand', values: { colorway: 'bistro_espresso', accentColor: '#C93B4B', widthSpan: 1.20, hasChalkboardCanopy: false, openAmount: 0.2, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['pastry_display_counter', 'artisan_bread_basket', 'cafe_espresso_bar', 'bistro_menu_easel'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile,
        makeTaperedTube, makeSubdividedSheet, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        inferSpatialPropRoleProfile, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['parisian_oak', 'bistro_espresso', 'cream_patisserie'], 'parisian_oak');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const widthSpan = clamp(options.widthSpan, 0.86, 1.32, 1.08);
    const hasChalkboardCanopy = options.hasChalkboardCanopy !== undefined ? Boolean(options.hasChalkboardCanopy) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, widthSpan, hasChalkboardCanopy, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        parisian_oak: { wood: '#9C6B3F', darkWood: '#6E4726', wicker: '#CFA66B', brass: '#D4A24C', iron: '#3A414A', awning: '#C93B4B', glow: '#FF9E2C' },
        bistro_espresso: { wood: '#5A3A24', darkWood: '#382315', wicker: '#C29A5E', brass: '#D8AA54', iron: '#2A2F36', awning: '#2F6FD6', glow: '#FFB347' },
        cream_patisserie: { wood: '#E5D6BE', darkWood: '#A88254', wicker: '#D6B47C', brass: '#CFA04E', iron: '#4C535E', awning: '#3B8C5A', glow: '#FFD166' }
    };
    const pal = PALETTES[colorway] || PALETTES.parisian_oak;
    const awningHex = resolveHex(accentColor, pal.awning);
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        rackW: widthSpan * S,
        rackD: 0.56 * S,
        legH: 0.14 * S,
        cabH: 0.36 * S,
        deckY: 0.50 * S,
        deckThick: 0.044 * S,
        postW: 0.054 * S,
        postD: 0.054 * S,
        binH: 0.52 * S,
        upperShelfY: 1.16 * S,
        frameTopY: 1.54 * S,
        drawerW: (widthSpan - 0.18) * S,
        drawerH: 0.22 * S,
        drawerD: 0.44 * S,
        drawerStroke: 0.28 * S,
        bayCount: 3,
        chalkH: 0.30 * S
    });

    const smooth = clamp(roleProfile.smoothness, 2.2, 2.6, 2.45);

    const matWood = makeMat('mat_rack_wood', 'wood_natural', { color: pal.wood, roughness: 0.72, metalness: 0.02 });
    const matDarkWood = makeMat('mat_rack_dark_wood', 'secondary_trim', { color: pal.darkWood, roughness: 0.76, metalness: 0.02, microKind: 'wood' });
    const matWicker = makeMat('mat_rack_wicker', 'cloth_accent', { color: pal.wicker, roughness: 0.84, metalness: 0.0, microKind: 'woven_basket' });
    const matBrass = makeMat('mat_rack_brass', 'metal_hardware', { color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90 });
    const matIron = makeMat('mat_rack_iron', 'metal_hardware', { color: pal.iron, roughness: 0.34, metalness: 0.52, hdrMetalness: 0.86 });
    const matCrust = makeMat('mat_bread_crust', 'organic_skin', { color: '#C87D32', roughness: 0.62, metalness: 0.0, microKind: 'cork' });
    const matCrustDark = makeMat('mat_bread_crust_dark', 'organic_skin', { color: '#9E5B20', roughness: 0.66, metalness: 0.0, microKind: 'cork' });
    const matFlour = makeMat('mat_bread_flour', 'primary_surface', { color: '#F3E3C3', roughness: 0.86, metalness: 0.0, microKind: 'cloth_fold' });
    const matAwning = makeMat('mat_rack_awning', 'cloth_accent', { color: awningHex, roughness: 0.82, metalness: 0.0, microKind: 'cloth_fold' });
    const matSlate = makeMat('mat_rack_slate', 'stone_mineral', { color: '#272D33', roughness: 0.88, metalness: 0.02 });
    const matGlass = makeMat('mat_rack_lamp_glass', 'glass_clear', {
        color: '#FFF4D8', roughness: 0.14, metalness: 0.10, transparent: true, opacity: 0.42, depthWrite: false
    });
    const matGlow = makeMat('mat_rack_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const matChalkDecal = makeCanvasDecal('mat_chalk_sign_decal', (ctx, w, h) => {
        ctx.fillStyle = '#252B31';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#E8D8B4';
        ctx.lineWidth = 6;
        ctx.strokeRect(14, 14, w - 28, h - 28);
        ctx.strokeStyle = 'rgba(232, 216, 180, 0.45)';
        ctx.lineWidth = 2;
        ctx.strokeRect(24, 24, w - 48, h - 48);
        ctx.fillStyle = '#FFF6E5';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.font = 'bold 54px Georgia, serif';
        ctx.fillText('BOULANGERIE', w * 0.5, h * 0.36, w - 76);
        ctx.fillStyle = '#E5B96B';
        ctx.font = 'italic 32px Georgia, serif';
        ctx.fillText('Fresh Baguettes  •  2.50€', w * 0.5, h * 0.68, w - 84);
        ctx.strokeStyle = '#E5B96B';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(w * 0.22, h * 0.52);
        ctx.lineTo(w * 0.78, h * 0.52);
        ctx.stroke();
    }, { width: 512, height: 256, roughness: 0.84, metalness: 0.0, transparent: false });

    const matPriceDecal = makeCanvasDecal('mat_price_plaque_decal', (ctx, w, h) => {
        ctx.fillStyle = '#FFF6E5';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#6E4726';
        ctx.lineWidth = 10;
        ctx.strokeRect(8, 8, w - 16, h - 16);
        ctx.fillStyle = '#382315';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.font = 'bold 46px Georgia, serif';
        ctx.fillText('PAIN TRADITION', w * 0.5, h * 0.48, w - 36);
    }, { width: 256, height: 96, roughness: 0.74, metalness: 0.0, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.parisian_oak;
        const aHex = rHex(applied.accentColor, p.awning);
        const gHex = rHex(applied.accentColor, p.glow);
        if (matByName.mat_rack_wood) matByName.mat_rack_wood.color.set(p.wood);
        if (matByName.mat_rack_dark_wood) matByName.mat_rack_dark_wood.color.set(p.darkWood);
        if (matByName.mat_rack_wicker) matByName.mat_rack_wicker.color.set(p.wicker);
        if (matByName.mat_rack_brass) matByName.mat_rack_brass.color.set(p.brass);
        if (matByName.mat_rack_iron) matByName.mat_rack_iron.color.set(p.iron);
        if (matByName.mat_rack_awning) matByName.mat_rack_awning.color.set(aHex);
        if (matByName.mat_rack_glow) {
            matByName.mat_rack_glow.color.set(gHex);
            setDayEmissive(matByName.mat_rack_glow, gHex, 0.22);
            setNightEmissive(matByName.mat_rack_glow, gHex, 1.55);
        }
    });

    // 1. Turned Feet, Brass Ferrules & Continuous Lower Stretchers
    const legGeo = makeLatheProfile([
        [0, 0], [0.022 * S, 0], [0.026 * S, 0.03 * S], [0.034 * S, 0.09 * S],
        [0.030 * S, L.legH + 0.02 * S], [0, L.legH + 0.02 * S]
    ], 12);
    const ferruleGeo = makeLatheProfile([
        [0, 0], [0.024 * S, 0], [0.028 * S, 0.045 * S], [0, 0.045 * S]
    ], 12);
    const legX = L.rackW * 0.5 - 0.068 * S;
    const legZ = L.rackD * 0.5 - 0.068 * S;
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const leg = markNamedPart(makeMesh(`rack_leg_${tag}`, legGeo, matDarkWood));
            leg.position.set(sx * legX, 0, sz * legZ);
            const ferrule = makeMesh(`rack_ferrule_${tag}`, ferruleGeo, matBrass);
            ferrule.position.set(sx * legX, 0, sz * legZ);
            animGroup.add(leg, ferrule);
        }
        makeStrutBetween(`rack_stretcher_side_${sx > 0 ? 'l' : 'r'}`, [sx * legX, 0.075 * S, -legZ], [sx * legX, 0.075 * S, legZ], 0.015 * S, matIron, { parent: animGroup, embed: 0.018 * S });
    }
    makeStrutBetween('rack_stretcher_front', [-legX, 0.075 * S, legZ], [legX, 0.075 * S, legZ], 0.014 * S, matIron, { parent: animGroup, embed: 0.018 * S });
    makeStrutBetween('rack_stretcher_back', [-legX, 0.075 * S, -legZ], [legX, 0.075 * S, -legZ], 0.014 * S, matIron, { parent: animGroup, embed: 0.018 * S });
    legGeo.dispose();
    ferruleGeo.dispose();

    // 2. Lower Plinth Cabinet (Hollow Housing for Pull-Out Crumb & Paper-Bag Drawer)
    const cabCenterY = L.legH + L.cabH * 0.5;
    const cabBottom = markNamedPart(makeMesh('rack_cab_bottom', makeRoundedBox(L.rackW - 0.02 * S, 0.042 * S, L.rackD - 0.02 * S, 0.012 * S, 2, smooth), matDarkWood));
    cabBottom.position.set(0, L.legH + 0.021 * S, 0);
    const cabDeck = markNamedPart(makeMesh('rack_cab_deck', bakeConvexEdgeHighlight(makeRoundedBox(L.rackW + 0.024 * S, L.deckThick, L.rackD + 0.024 * S, 0.014 * S, 2, smooth)), matWood));
    cabDeck.position.set(0, L.deckY - L.deckThick * 0.5, 0);
    animGroup.add(cabBottom, cabDeck);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const sidePanel = makeMesh(`rack_cab_side_${tag}`, makeRecessedPanel(0.042 * S, L.cabH - 0.04 * S, L.rackD - 0.06 * S, 0.028 * S, 0.014 * S, 0.005 * S, { upAxis: sgn > 0 ? '+x' : '-x' }), matWood);
        sidePanel.position.set(sgn * (L.rackW * 0.5 - 0.032 * S), cabCenterY, 0);
        animGroup.add(sidePanel);
    }

    const cabBack = markNamedPart(makeMesh('rack_cab_back', makeRecessedPanel(L.rackW - 0.08 * S, L.cabH - 0.04 * S, 0.042 * S, 0.032 * S, 0.016 * S, 0.006 * S), matDarkWood));
    cabBack.rotation.y = Math.PI;
    cabBack.position.set(0, cabCenterY, -L.rackD * 0.5 + 0.032 * S);
    animGroup.add(cabBack);

    // 3. Articulated Pull-Out Crumb & Supply Drawer (Prismatic Slide)
    const drawerPivotY = cabCenterY - 0.008 * S;
    const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_base_pivot', animGroup, [0, drawerPivotY, L.rackD * 0.5 - 0.036 * S], {
        role: 'drawer_slide', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [0, L.drawerStroke] }, defaultOpenRatio: openAmount
    }));
    const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_slide_offset', { pos: [0, 0, openAmount * L.drawerStroke] });

    const drawerBox = markNamedPart(makeMesh('rack_drawer_box', makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.022 * S, L.drawerH * 0.78, 0.006 * S, { upAxis: '+y' }), matWood));
    drawerBox.position.set(0, 0, -L.drawerD * 0.5);
    const drawerFront = makeMesh('rack_drawer_front', bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.024 * S, L.drawerH + 0.02 * S, 0.028 * S, 0.009 * S, 2, smooth)), matDarkWood);
    drawerFront.position.set(0, 0, 0.012 * S);
    drawerOff.add(drawerBox, drawerFront);

    for (const sgn of [-1, 1]) {
        const pull = makeMesh(`rack_drawer_pull_${sgn > 0 ? 'l' : 'r'}`, bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.026 * S, 0.026 * S, 0.008 * S, 2, 2.5)), matBrass);
        pull.position.set(sgn * L.drawerW * 0.24, 0.01 * S, 0.032 * S);
        drawerOff.add(pull);
    }
    const bagStack = makeMesh('rack_drawer_paper_bags', makeRoundedBox(L.drawerW * 0.54, 0.055 * S, L.drawerD * 0.62, 0.008 * S, 1, 2.5), matFlour);
    bagStack.position.set(-L.drawerW * 0.14, -L.drawerH * 0.18, -L.drawerD * 0.50);
    bagStack.rotation.y = 0.06;
    drawerOff.add(bagStack);

    // 4. Vertical Uprights, Rear Slats & Iron Cross-Bracing (Full 360 Back-3/4 Polish)
    const uprightH = L.frameTopY - L.deckY + 0.03 * S;
    const uprightY = L.deckY + uprightH * 0.5 - 0.015 * S;
    const postX = L.rackW * 0.5 - L.postW * 0.5 - 0.012 * S;
    const postZBack = -L.rackD * 0.5 + L.postD * 0.5 + 0.018 * S;
    const postZFront = L.rackD * 0.5 - L.postD * 0.5 - 0.024 * S;

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const rearPost = markNamedPart(makeMesh(`rack_post_rear_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(L.postW, uprightH, L.postD, 0.012 * S, 2, smooth)), matWood));
        rearPost.position.set(sgn * postX, uprightY, postZBack);
        const frontPostH = L.upperShelfY - L.deckY + 0.04 * S;
        const frontPost = makeMesh(`rack_post_front_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(L.postW * 0.88, frontPostH, L.postD * 0.88, 0.010 * S, 2, smooth)), matWood);
        frontPost.position.set(sgn * postX, L.deckY + frontPostH * 0.5 - 0.015 * S, postZFront);
        const sideRailMid = makeMesh(`rack_side_rail_${tag}`, makeRoundedBox(0.032 * S, 0.048 * S, L.rackD - 0.08 * S, 0.008 * S, 1, smooth), matDarkWood);
        sideRailMid.position.set(sgn * postX, L.deckY + L.binH * 0.88, 0);
        const sideBracket = makeStrutBetween(`rack_side_brace_${tag}`, [sgn * postX, L.upperShelfY, postZFront], [sgn * postX, L.frameTopY - 0.04 * S, postZBack], 0.015 * S, matIron, { parent: animGroup, embed: 0.02 * S });
        animGroup.add(rearPost, frontPost, sideRailMid, sideBracket);
    }

    const backSlatCount = 5;
    for (let i = 0; i < backSlatCount; i++) {
        const sy = L.deckY + 0.14 * S + (i / (backSlatCount - 1)) * (L.frameTopY - L.deckY - 0.24 * S);
        const slat = makeMesh(`rack_back_slat_${i + 1}`, makeRoundedBox(L.rackW - 0.08 * S, 0.068 * S, 0.022 * S, 0.006 * S, 1, 2.5), i % 2 === 0 ? matWood : matDarkWood);
        slat.position.set(0, sy, postZBack - 0.016 * S);
        animGroup.add(slat);
    }
    makeStrutBetween('rack_back_xbrace_a', [-postX, L.deckY + 0.08 * S, postZBack - 0.032 * S], [postX, L.frameTopY - 0.10 * S, postZBack - 0.032 * S], 0.011 * S, matIron, { parent: animGroup, embed: 0.015 * S });
    makeStrutBetween('rack_back_xbrace_b', [postX, L.deckY + 0.08 * S, postZBack - 0.046 * S], [-postX, L.frameTopY - 0.10 * S, postZBack - 0.046 * S], 0.011 * S, matIron, { parent: animGroup, embed: 0.015 * S });

    // 5. Woven Wicker Baguette Cubby Bin, Dividers, Brass Retaining Rails & Price Plaque
    const binInnerW = L.rackW - L.postW * 2 - 0.036 * S;
    const binInnerD = L.rackD - 0.12 * S;
    const binMesh = markNamedPart(makeMesh('rack_wicker_bin', makeRecessedPanel(binInnerW, L.binH, binInnerD, 0.028 * S, L.binH * 0.86, 0.010 * S, { upAxis: '+y' }), matWicker));
    binMesh.position.set(0, L.deckY + L.binH * 0.5 - 0.012 * S, 0.01 * S);
    animGroup.add(binMesh);

    const bayW = (binInnerW - 0.06 * S) / L.bayCount;
    for (let d = 1; d < L.bayCount; d++) {
        const dx = -binInnerW * 0.5 + 0.03 * S + d * bayW;
        const divider = makeMesh(`rack_bin_divider_${d}`, makeRoundedBox(0.024 * S, L.binH - 0.04 * S, binInnerD - 0.04 * S, 0.007 * S, 1, smooth), matDarkWood);
        divider.position.set(dx, L.deckY + L.binH * 0.5, 0.01 * S);
        animGroup.add(divider);
    }

    const fascia = markNamedPart(makeMesh('rack_front_fascia', bakeConvexEdgeHighlight(makeRoundedBox(L.rackW - 0.06 * S, 0.072 * S, 0.032 * S, 0.009 * S, 2, smooth)), matDarkWood));
    fascia.position.set(0, L.deckY + L.binH - 0.018 * S, postZFront + 0.008 * S);
    animGroup.add(fascia);

    const plaqueFrame = makeMesh('rack_price_plaque', makeRoundedBox(0.24 * S, 0.076 * S, 0.016 * S, 0.005 * S, 1, 2.5), matBrass);
    plaqueFrame.position.set(0, L.deckY + L.binH - 0.018 * S, postZFront + 0.032 * S);
    animGroup.add(plaqueFrame);
    mountSurfaceDecal('decal_price_plaque', plaqueFrame, matPriceDecal, [0.21 * S, 0.060 * S], { face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto' });

    const rRail = 0.013 * S;
    for (let r = 0; r < 2; r++) {
        const ry = L.deckY + L.binH * (0.36 + r * 0.34);
        makeStrutBetween(`rack_brass_rail_${r + 1}`, [-postX, ry, postZFront + 0.024 * S], [postX, ry, postZFront + 0.024 * S], rRail, matBrass, { parent: animGroup, embed: 0.018 * S });
        for (const sgn of [-1, 1]) {
            const boss = makeMesh(`rack_rail_boss_${r + 1}_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.034 * S, 0.034 * S, 0.034 * S, 0.010 * S, 1, 2.4), matBrass);
            boss.position.set(sgn * postX, ry, postZFront + 0.018 * S);
            animGroup.add(boss);
        }
    }

    // 6. Sculpted Standing Baguettes with Flour Score Slashes & Paper Sleeves
    const bagLen = 0.68 * S;
    const rBag = 0.044 * S;
    const baguetteGeo = makeLatheProfile([
        [0, 0], [rBag * 0.38, 0.025 * S], [rBag * 0.88, 0.10 * S],
        [rBag, bagLen * 0.32], [rBag * 1.03, bagLen * 0.56],
        [rBag * 0.90, bagLen * 0.82], [rBag * 0.45, bagLen - 0.03 * S], [0, bagLen]
    ], 12, [1.0, 1.0, 0.86]);
    const sleeveGeo = makeLatheProfile([
        [0, 0], [rBag * 1.09, 0.01 * S], [rBag * 1.14, bagLen * 0.34], [rBag * 1.06, bagLen * 0.34], [0, 0.01 * S]
    ], 12, [1.0, 1.0, 0.88]);
    const slashGeo = makeRoundedBox(rBag * 1.25, 0.016 * S, 0.016 * S, 0.006 * S, 1, 2.4);

    const perBay = widthSpan >= 1.20 ? 4 : 3;
    let bagIdx = 0;
    for (let b = 0; b < L.bayCount; b++) {
        const bayCenterX = -binInnerW * 0.5 + 0.03 * S + (b + 0.5) * bayW;
        for (let k = 0; k < perBay; k++) {
            bagIdx++;
            const frac = perBay === 1 ? 0 : (k / (perBay - 1)) - 0.5;
            const bx = bayCenterX + frac * (bayW * 0.64) + (rand() - 0.5) * 0.012 * S;
            const bz = (k % 2 === 0 ? 0.035 : -0.045) * S + (rand() - 0.5) * 0.016 * S;
            const bagGroup = new THREE.Group();
            bagGroup.name = `baguette_item_${bagIdx}`;
            bagGroup.position.set(bx, L.deckY + 0.035 * S, bz);
            bagGroup.rotation.set(-0.14 + (rand() - 0.5) * 0.08, (rand() - 0.5) * 0.35, (rand() - 0.5) * 0.14);

            const loaf = makeMesh(`baguette_loaf_${bagIdx}`, baguetteGeo, bagIdx % 3 === 0 ? matCrustDark : matCrust);
            bagGroup.add(loaf);
            if (bagIdx % 2 === 1) {
                const sleeve = makeMesh(`baguette_sleeve_${bagIdx}`, sleeveGeo, matFlour);
                sleeve.position.y = 0.02 * S;
                bagGroup.add(sleeve);
            }
            for (let s = 0; s < 3; s++) {
                const slash = makeMesh(`baguette_slash_${bagIdx}_${s + 1}`, slashGeo, matFlour);
                slash.position.set(0, bagLen * (0.48 + s * 0.14), rBag * 0.78);
                slash.rotation.z = 0.42;
                bagGroup.add(slash);
            }
            animGroup.add(bagGroup);
        }
    }
    baguetteGeo.dispose();
    sleeveGeo.dispose();
    slashGeo.dispose();

    // 7. Upper Tilted Artisan Boule Shelf (Top-Down & Silhouette Depth)
    const upperGroup = new THREE.Group();
    upperGroup.name = 'rack_upper_shelf_group';
    upperGroup.position.set(0, L.upperShelfY + 0.06 * S, -0.04 * S);
    upperGroup.rotation.x = 0.22;
    const upperTray = markNamedPart(makeMesh('rack_upper_tray', makeRecessedPanel(binInnerW + 0.02 * S, 0.078 * S, 0.32 * S, 0.022 * S, 0.056 * S, 0.008 * S, { upAxis: '+y' }), matWicker));
    const upperLip = makeMesh('rack_upper_lip', makeRoundedBox(binInnerW + 0.04 * S, 0.056 * S, 0.024 * S, 0.007 * S, 1, smooth), matWood);
    upperLip.position.set(0, 0.015 * S, 0.16 * S);
    upperGroup.add(upperTray, upperLip);

    const rBoule = 0.095 * S;
    const bouleGeo = makeLatheProfile([
        [0, 0], [rBoule * 0.85, 0], [rBoule * 1.04, 0.045 * S],
        [rBoule * 0.92, 0.092 * S], [rBoule * 0.46, 0.118 * S], [0, 0.124 * S]
    ], 14, [1.12, 1.0, 0.92]);
    const bouleCount = widthSpan >= 1.18 ? 4 : 3;
    for (let j = 0; j < bouleCount; j++) {
        const bx = ((j / (bouleCount - 1)) - 0.5) * (binInnerW * 0.70);
        const boule = makeMesh(`artisan_boule_${j + 1}`, bouleGeo, j % 2 === 0 ? matCrust : matCrustDark);
        boule.position.set(bx, 0.008 * S, (rand() - 0.5) * 0.024 * S);
        boule.rotation.y = rand() * Math.PI;
        const flourDust = makeMesh(`artisan_boule_score_${j + 1}`, makeRoundedBox(rBoule * 1.15, 0.012 * S, 0.022 * S, 0.005 * S, 1, 2.4), matFlour);
        flourDust.position.set(bx, 0.124 * S, boule.position.z);
        flourDust.rotation.y = boule.rotation.y + 0.4;
        upperGroup.add(boule, flourDust);
    }
    bouleGeo.dispose();
    animGroup.add(upperGroup);

    // 8. Asymmetric Side Detail: Hanging Brass Bakery Tongs on +X Post
    const hookPos = [postX + 0.036 * S, L.deckY + L.binH * 0.65, 0.02 * S];
    const tongsHook = makeMesh('rack_tongs_hook', makeRoundedBox(0.036 * S, 0.022 * S, 0.026 * S, 0.007 * S, 1, 2.5), matBrass);
    tongsHook.position.set(hookPos[0] - 0.01 * S, hookPos[1], hookPos[2]);
    animGroup.add(tongsHook);
    makeStrutBetween('bakery_tongs_arm_a', [hookPos[0] + 0.006 * S, hookPos[1], hookPos[2]], [hookPos[0] + 0.016 * S, hookPos[1] - 0.22 * S, hookPos[2] + 0.022 * S], 0.006 * S, matBrass, { parent: animGroup, embed: 0.008 * S });
    makeStrutBetween('bakery_tongs_arm_b', [hookPos[0] + 0.006 * S, hookPos[1], hookPos[2]], [hookPos[0] + 0.016 * S, hookPos[1] - 0.22 * S, hookPos[2] - 0.022 * S], 0.006 * S, matBrass, { parent: animGroup, embed: 0.008 * S });

    // 9. Top Crown Rail + Optional Chalkboard Signage, Bistro Awning & Gooseneck Sconce
    const topRail = markNamedPart(makeMesh('rack_top_rail', bakeConvexEdgeHighlight(makeRoundedBox(L.rackW + 0.03 * S, 0.056 * S, 0.072 * S, 0.012 * S, 2, smooth)), matDarkWood));
    topRail.position.set(0, L.frameTopY, postZBack);
    animGroup.add(topRail);

    let canopyTopY = L.frameTopY + 0.03 * S;
    if (hasChalkboardCanopy) {
        const chalkCenterY = L.frameTopY + L.chalkH * 0.5 + 0.022 * S;
        const chalkW = L.rackW - 0.04 * S;
        const chalkBoard = markNamedPart(makeMesh('rack_chalkboard_frame', makeRecessedPanel(chalkW, L.chalkH, 0.044 * S, 0.028 * S, 0.016 * S, 0.008 * S, { upAxis: '+z' }), matDarkWood));
        chalkBoard.position.set(0, chalkCenterY, postZBack + 0.01 * S);
        const chalkFace = makeMesh('rack_chalkboard_face', makeRoundedBox(chalkW - 0.06 * S, L.chalkH - 0.06 * S, 0.016 * S, 0.003 * S, 1, 2.5), matSlate);
        chalkFace.position.set(0, chalkCenterY, postZBack + 0.022 * S);
        animGroup.add(chalkBoard, chalkFace);
        mountSurfaceDecal('decal_chalkboard_menu', chalkFace, matChalkDecal, [chalkW - 0.08 * S, L.chalkH - 0.08 * S], { face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto' });

        // Striped Scalloped Bistro Mini-Awning
        const awningY = L.frameTopY + L.chalkH + 0.055 * S;
        const awningSheet = markNamedPart(makeMesh('rack_bistro_awning', makeSubdividedSheet(L.rackW + 0.08 * S, 0.34 * S, 0.018 * S, {
            segX: 10, segY: 4, slopeZ: 0.24 * S, pleatAmp: 0.008 * S, pleatCount: 6, centered: true
        }), matAwning));
        awningSheet.position.set(0, awningY + 0.01 * S, postZBack + 0.14 * S);
        awningSheet.rotation.x = -1.16;
        animGroup.add(awningSheet);

        const stripeCount = 5;
        for (let st = 0; st < stripeCount; st++) {
            const sx = ((st / (stripeCount - 1)) - 0.5) * (L.rackW * 0.80);
            const trimTab = makeMesh(`rack_awning_valance_${st + 1}`, makeRoundedBox(0.11 * S, 0.052 * S, 0.016 * S, 0.010 * S, 1, 2.2), st % 2 === 0 ? matFlour : matAwning);
            trimTab.position.set(sx, awningY - 0.065 * S, postZBack + 0.30 * S);
            animGroup.add(trimTab);
        }

        // Gooseneck Brass Sconce Lamp
        const lampBaseY = L.frameTopY + L.chalkH + 0.02 * S;
        const armGeo = makeTaperedTube([
            [0, lampBaseY, postZBack + 0.02 * S],
            [0, lampBaseY + 0.10 * S, postZBack + 0.11 * S],
            [0, lampBaseY + 0.08 * S, postZBack + 0.26 * S],
            [0, lampBaseY + 0.02 * S, postZBack + 0.31 * S]
        ], 0.010 * S, 12, 8);
        const lampArm = makeMesh('rack_lamp_arm', armGeo, matBrass);
        const shadeGeo = makeLatheProfile([
            [0, 0.068 * S], [0.022 * S, 0.068 * S], [0.068 * S, 0], [0.060 * S, 0], [0.016 * S, 0.058 * S], [0, 0.058 * S]
        ], 12);
        const lampShade = markNamedPart(makeMesh('rack_lamp_shade', shadeGeo, matIron));
        lampShade.position.set(0, lampBaseY - 0.042 * S, postZBack + 0.31 * S);
        lampShade.rotation.x = -0.35;
        const rBulb = 0.024 * S;
        const bulbMesh = makeMesh('rack_lamp_bulb', new THREE.SphereGeometry(rBulb, 10, 8), matGlow, false);
        bulbMesh.position.set(0, lampBaseY - 0.026 * S, postZBack + 0.30 * S);
        const glassCover = makeMesh('rack_lamp_glass', new THREE.SphereGeometry(rBulb * 1.38, 10, 8), matGlass, false);
        glassCover.position.copy(bulbMesh.position);
        animGroup.add(lampArm, lampShade, bulbMesh, glassCover);
        armGeo.dispose();
        shadeGeo.dispose();
        canopyTopY = awningY + 0.10 * S;
    }

    // 10. Sockets & Analytical Colliders
    addSocket('tabletop_center', animGroup, [0, L.deckY, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    for (let s = 0; s < L.bayCount; s++) {
        const sx = -binInnerW * 0.5 + 0.03 * S + (s + 0.5) * bayW;
        addSocket(`slot_${s + 1}`, animGroup, [sx, L.deckY + L.binH * 0.55, 0.02 * S], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    }
    addSocket('interior_socket', drawerOff, [0, -0.02 * S, -L.drawerD * 0.45], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    addSocket('top_stack', animGroup, [0, canopyTopY, postZBack], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addAutoCollider(animGroup, { name: 'col_rack_main', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider(drawerOff, { name: 'col_rack_drawer', type: 'box', parentNode: drawerOff, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}