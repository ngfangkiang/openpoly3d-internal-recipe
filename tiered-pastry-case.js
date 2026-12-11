// Asset: tiered_pastry_case | Pack: retail_shop | OpenPoly3D V1.0 Recipe
// Archetype: ergonomic_furniture (storage_display_case) | Rig: hinge_mechanism
// Features: Slanted brass-framed glass vitrine, 2–3 pastry tiers, outward rear service doors, sliding rear supply drawer

export const meta = {
    id: 'tiered_pastry_case',
    name: 'Tiered Pastry Case',
    pack: 'retail_shop',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.92, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['display_vitrine', 'openable_rear_doors', 'openable_drawer', 'surface_placement'],
    sceneTags: ['pastry_case', 'bakery', 'patisserie', 'cafe', 'display_case', 'retail', 'furniture', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'patisserie_cream', options: ['patisserie_cream', 'boulangerie_walnut', 'mint_parlor'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        widthSpan: { type: 'number', group: 'proportion', default: 1.32, min: 1.04, max: 1.60, step: 0.14 },
        shelfTiers: { type: 'number', group: 'structure', default: 3, min: 2, max: 3, step: 1 },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Patisserie Cream', values: { colorway: 'patisserie_cream', accentColor: '', widthSpan: 1.32, shelfTiers: 3, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact 2-Tier Counter', values: { colorway: 'mint_parlor', accentColor: '', widthSpan: 1.04, shelfTiers: 2, openAmount: 0.0, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Grand Boulangerie Open', values: { colorway: 'boulangerie_walnut', accentColor: '', widthSpan: 1.60, shelfTiers: 3, openAmount: 0.8, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Evening Warm Showcase', values: { colorway: 'patisserie_cream', accentColor: '#FF9E2C', widthSpan: 1.18, shelfTiers: 3, openAmount: 0.4, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Wide Mint 2-Tier', values: { colorway: 'mint_parlor', accentColor: '#FFF2A6', widthSpan: 1.46, shelfTiers: 2, openAmount: 0.2, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['espresso_bar_counter', 'artisan_bread_rack', 'cafe_menu_chalkboard', 'bakery_checkout_register'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, rand,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, mountOnBounds,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['patisserie_cream', 'boulangerie_walnut', 'mint_parlor'], 'patisserie_cream');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const widthSpan = clamp(options.widthSpan, 1.04, 1.60, 1.32);
    const shelfTiers = clampInt(options.shelfTiers, 2, 3, 3);
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, widthSpan, shelfTiers, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        patisserie_cream: { body: '#F3E7D3', trim: '#8C5D38', marble: '#F8F4EC', brass: '#D4A24C', darkMetal: '#3A414A', cream: '#FFF6E5', berry: '#C93B4B', glow: '#FFBE6B' },
        boulangerie_walnut: { body: '#6E4726', trim: '#4A2F19', marble: '#EDE6D8', brass: '#D4A24C', darkMetal: '#2E333B', cream: '#FFF3D6', berry: '#B83344', glow: '#FF9E2C' },
        mint_parlor: { body: '#A8D8C8', trim: '#6B4E35', marble: '#FAF7F2', brass: '#D8AE5E', darkMetal: '#3E4A52', cream: '#FFE6EE', berry: '#E04D6A', glow: '#FFF0B8' }
    };
    const pal = PALETTES[colorway] || PALETTES.patisserie_cream;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        caseW: widthSpan * S,
        caseD: 0.74 * S,
        topD: 0.44 * S,
        footH: 0.036 * S,
        plinthH: 0.085 * S,
        baseH: 0.70 * S,
        counterThick: 0.048 * S,
        vitrineH: 0.58 * S,
        totalH: (0.70 + 0.048 + 0.58) * S,
        deckTopY: (0.70 + 0.048) * S,
        mullionR: 0.015 * S,
        glassThick: 0.012 * S,
        shelfThick: 0.012 * S,
        shelfTiers,
        doorMarginX: 0.036 * S,
        doorGap: 0.010 * S,
        drawerW: Math.min(widthSpan * 0.46, 0.62) * S,
        drawerH: 0.14 * S,
        drawerD: 0.34 * S,
        drawerStroke: 0.24 * S
    });

    const smooth = roleProfile.smoothness || 2.4;

    const matBody = makeMat('mat_pastry_body', 'primary_surface', {
        color: pal.body, roughness: 0.70, metalness: 0.02, microKind: 'wood', aoMode: 'warm'
    });
    const matTrim = makeMat('mat_pastry_trim', 'wood_natural', {
        color: pal.trim, roughness: 0.76, metalness: 0.02, aoMode: 'warm'
    });
    const matMarble = makeMat('mat_pastry_marble', 'stone_mineral', {
        color: pal.marble, roughness: 0.34, metalness: 0.04, aoMode: 'warm'
    });
    const matBrass = makeMat('mat_pastry_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matDarkMetal = makeMat('mat_pastry_dark_metal', 'metal_hardware', {
        color: pal.darkMetal, roughness: 0.38, metalness: 0.50, hdrMetalness: 0.82
    });
    const matGlass = makeMat('mat_pastry_glass', 'glass_clear', {
        color: '#D8F1FA', roughness: 0.08, metalness: 0.14,
        transparent: true, opacity: 0.28, depthWrite: false, side: THREE.FrontSide
    });
    const matCrust = makeMat('mat_pastry_crust', 'organic_skin', {
        color: '#D6944A', roughness: 0.58, metalness: 0.02, aoMode: 'warm'
    });
    const matCream = makeMat('mat_pastry_cream', 'cloth_accent', {
        color: pal.cream, roughness: 0.44, metalness: 0.02, aoMode: 'warm'
    });
    const matBerry = makeMat('mat_pastry_berry', 'secondary_trim', {
        color: pal.berry, roughness: 0.16, metalness: 0.06
    });
    const matChoco = makeMat('mat_pastry_choco', 'secondary_trim', {
        color: '#4B2816', roughness: 0.20, metalness: 0.05
    });
    const matGlow = makeMat('mat_pastry_led', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    const matSignDecal = makeCanvasDecal('mat_pastry_sign', (ctx, w, h) => {
        ctx.fillStyle = '#2A1E17';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 8;
        ctx.strokeRect(14, 14, w - 28, h - 28);
        ctx.strokeStyle = 'rgba(212,162,76,0.45)';
        ctx.lineWidth = 2;
        ctx.strokeRect(24, 24, w - 48, h - 48);
        ctx.fillStyle = '#FFF6E5';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.font = 'bold 54px Georgia, serif';
        ctx.fillText('PATISSERIE', w * 0.5, h * 0.40, w - 76);
        ctx.fillStyle = '#E6B866';
        ctx.font = '600 24px sans-serif';
        ctx.fillText('FRESH ARTISAN PASTRIES', w * 0.5, h * 0.70, w - 84);
    }, {
        width: 512, height: 256, roughness: 0.42, metalness: 0.08,
        dayEmissive: '#FFE4B5', dayEmissiveIntensity: 0.06,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.patisserie_cream;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_pastry_body) matByName.mat_pastry_body.color.set(p.body);
        if (matByName.mat_pastry_trim) matByName.mat_pastry_trim.color.set(p.trim);
        if (matByName.mat_pastry_marble) matByName.mat_pastry_marble.color.set(p.marble);
        if (matByName.mat_pastry_brass) matByName.mat_pastry_brass.color.set(p.brass);
        if (matByName.mat_pastry_dark_metal) matByName.mat_pastry_dark_metal.color.set(p.darkMetal);
        if (matByName.mat_pastry_cream) matByName.mat_pastry_cream.color.set(p.cream);
        if (matByName.mat_pastry_berry) matByName.mat_pastry_berry.color.set(p.berry);
        if (matByName.mat_pastry_led) {
            matByName.mat_pastry_led.color.set(g);
            setDayEmissive(matByName.mat_pastry_led, g, 0.22);
            setNightEmissive(matByName.mat_pastry_led, g, 1.65);
        }
        if (matByName.mat_pastry_sign) {
            setDayEmissive(matByName.mat_pastry_sign, '#FFE4B5', 0.06);
            setNightEmissive(matByName.mat_pastry_sign, g, 0.55);
        }
    });

    // 1. Leveling Brass Feet & Plinth Base
    const footGeo = makeLatheProfile([
        [0, 0], [0.026 * S, 0], [0.028 * S, 0.012 * S], [0.018 * S, L.footH + 0.014 * S], [0, L.footH + 0.014 * S]
    ], 10);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const foot = makeMesh(`case_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matBrass);
            foot.position.set(sx * (L.caseW * 0.5 - 0.08 * S), 0, sz * (L.caseD * 0.5 - 0.08 * S));
            animGroup.add(foot);
        }
    }
    footGeo.dispose();

    const plinth = markNamedPart(makeMesh('case_plinth', makeRoundedBox(L.caseW - 0.02 * S, L.plinthH, L.caseD - 0.02 * S, 0.012 * S, 2, smooth), matTrim));
    plinth.position.set(0, L.footH + L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const bodyH = L.baseH - L.footH - L.plinthH + 0.012 * S;
    const bodyY = L.footH + L.plinthH + bodyH * 0.5 - 0.008 * S;
    const baseBody = markNamedPart(makeMesh('case_base_body', makeRoundedBox(L.caseW - 0.044 * S, bodyH, L.caseD - 0.044 * S, 0.014 * S, 2, smooth), matBody));
    baseBody.position.set(0, bodyY, 0);
    animGroup.add(baseBody);

    // Corner decorative pilasters (inset cleanly to avoid coplanar overlap)
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const pil = makeMesh(`case_pilaster_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, makeRoundedBox(0.056 * S, bodyH + 0.008 * S, 0.056 * S, 0.010 * S, 2, smooth), matTrim);
            pil.position.set(sx * (L.caseW * 0.5 - 0.042 * S), bodyY, sz * (L.caseD * 0.5 - 0.042 * S));
            animGroup.add(pil);
        }
    }

    // Front Wainscoting Recessed Panel (+Z) & Mounted Signboard Plaque
    const frontWainW = L.caseW - 0.16 * S;
    const frontWainH = bodyH - 0.08 * S;
    const frontWain = markNamedPart(makeMesh('case_front_wainscot', makeRecessedPanel(frontWainW, frontWainH, 0.032 * S, 0.036 * S, 0.016 * S, 0.006 * S, { upAxis: '+z' }), matBody));
    frontWain.position.set(0, bodyY, (L.caseD - 0.044 * S) * 0.5 + 0.014 * S);
    animGroup.add(frontWain);

    // Side Recessed Panels (+X / -X)
    for (const sgn of [-1, 1]) {
        const sideWain = makeMesh(`case_side_panel_${sgn > 0 ? 'l' : 'r'}`, makeRecessedPanel(0.028 * S, frontWainH, L.caseD - 0.16 * S, 0.034 * S, 0.014 * S, 0.006 * S, { upAxis: sgn > 0 ? '+x' : '-x' }), matBody);
        sideWain.position.set(sgn * ((L.caseW - 0.044 * S) * 0.5 + 0.012 * S), bodyY, 0);
        animGroup.add(sideWain);
    }

    const plaqueW = Math.min(L.caseW * 0.50, 0.62 * S);
    const plaqueH = 0.22 * S;
    const plaqueFrame = markNamedPart(makeMesh('case_sign_plaque', bakeConvexEdgeHighlight(makeRoundedBox(plaqueW, plaqueH, 0.024 * S, 0.008 * S, 2, 2.5)), matBrass));
    mountOnBounds(plaqueFrame, frontWain, '+z', 0.002 * S, [0, 0.02 * S, 0], animGroup);
    mountSurfaceDecal('case_sign_decal', plaqueFrame, matSignDecal, [plaqueW * 0.90, plaqueH * 0.84], { face: '+z', surfaceOffset: 0.0045 });

    // Rear (-Z) Service Paneling: Refrigeration Louvers + Recessed Bay for Sliding Supply Drawer
    const rearFaceZ = -(L.caseD - 0.044 * S) * 0.5;
    const drawerCenterY = L.footH + L.plinthH + bodyH - L.drawerH * 0.5 - 0.06 * S;
    const rearDrawerBay = makeMesh('case_rear_drawer_bay', makeRecessedPanel(L.drawerW + 0.05 * S, L.drawerH + 0.04 * S, 0.034 * S, 0.018 * S, 0.020 * S, 0.005 * S, { upAxis: '-z' }), matTrim);
    rearDrawerBay.position.set(0, drawerCenterY, rearFaceZ - 0.010 * S);
    animGroup.add(rearDrawerBay);

    // Louvered vent grille below the rear drawer
    const ventY = L.footH + L.plinthH + 0.16 * S;
    const ventFrame = markNamedPart(makeMesh('case_rear_vent_frame', makeRecessedPanel(L.caseW * 0.56, 0.18 * S, 0.028 * S, 0.022 * S, 0.014 * S, 0.005 * S, { upAxis: '-z' }), matDarkMetal));
    ventFrame.position.set(0, ventY, rearFaceZ - 0.012 * S);
    animGroup.add(ventFrame);
    for (let i = 0; i < 4; i++) {
        const slat = makeMesh(`case_rear_vent_slat_${i}`, makeRoundedBox(L.caseW * 0.50, 0.014 * S, 0.018 * S, 0.004 * S, 1, 2.5), matBrass);
        slat.position.set(0, ventY - 0.052 * S + i * 0.035 * S, rearFaceZ - 0.020 * S);
        slat.rotation.x = 0.25;
        animGroup.add(slat);
    }

    // Rear Sliding Supply Drawer (prismatic_slide outward toward -Z)
    const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_supply_pivot', animGroup, [0, drawerCenterY, rearFaceZ - 0.014 * S], {
        role: 'drawer_slide', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [-L.drawerStroke, 0] }, defaultOpenRatio: openAmount
    }));
    const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_supply_offset', { pos: [0, 0, -openAmount * L.drawerStroke] });
    const drawerBox = markNamedPart(makeMesh('case_drawer_box', makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.018 * S, L.drawerH * 0.76, 0.005 * S, { upAxis: '+y' }), matTrim));
    drawerBox.position.set(0, 0, L.drawerD * 0.5);
    const drawerFront = makeMesh('case_drawer_front', bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.016 * S, L.drawerH + 0.014 * S, 0.022 * S, 0.007 * S, 2, 2.5)), matBody);
    drawerFront.position.set(0, 0, -0.008 * S);
    const drawerPull = makeMesh('case_drawer_pull', bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.020 * S, 0.024 * S, 0.006 * S, 1, 2.5)), matBrass);
    drawerPull.position.set(0, 0, -0.026 * S);
    drawerOff.add(drawerBox, drawerFront, drawerPull);

    // 2. Marble Countertop Deck
    const counterDeck = markNamedPart(makeMesh('case_counter_deck', makeRoundedBox(L.caseW + 0.044 * S, L.counterThick, L.caseD + 0.044 * S, 0.014 * S, 2, smooth), matMarble));
    counterDeck.position.set(0, L.baseH + L.counterThick * 0.5, 0);
    animGroup.add(counterDeck);

    // Brass perimeter rail around counter deck
    const deckTrimFront = makeMesh('case_deck_trim_f', makeRoundedBox(L.caseW + 0.052 * S, 0.016 * S, 0.018 * S, 0.005 * S, 1, 2.5), matBrass);
    deckTrimFront.position.set(0, L.baseH + L.counterThick * 0.5, (L.caseD + 0.044 * S) * 0.5 + 0.004 * S);
    animGroup.add(deckTrimFront);

    // 3. Upper Brass-Framed Slanted Glass Vitrine
    const vitBotY = L.deckTopY;
    const vitTopY = L.totalH;
    const frontBotZ = L.caseD * 0.5 - 0.028 * S;
    const rearZ = -L.caseD * 0.5 + 0.028 * S;
    const frontTopZ = rearZ + L.topD;
    const halfVitW = L.caseW * 0.5 - 0.028 * S;

    // 4 Vertical/Slanted Corner Brass Mullions + Top Perimeter Frame
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const px = sgn * halfVitW;
        makeStrutBetween(`vitrine_mullion_front_${tag}`, [px, vitBotY, frontBotZ], [px, vitTopY, frontTopZ], L.mullionR, matBrass, { parent: animGroup, embed: 0.014 * S });
        makeStrutBetween(`vitrine_mullion_rear_${tag}`, [px, vitBotY, rearZ], [px, vitTopY, rearZ], L.mullionR, matBrass, { parent: animGroup, embed: 0.014 * S });
        makeStrutBetween(`vitrine_top_rail_${tag}`, [px, vitTopY, rearZ], [px, vitTopY, frontTopZ], L.mullionR, matBrass, { parent: animGroup, embed: 0.014 * S });
        makeStrutBetween(`vitrine_bot_rail_${tag}`, [px, vitBotY + 0.010 * S, rearZ], [px, vitBotY + 0.010 * S, frontBotZ], L.mullionR * 0.85, matBrass, { parent: animGroup, embed: 0.014 * S });
    }
    makeStrutBetween('vitrine_top_rail_f', [-halfVitW, vitTopY, frontTopZ], [halfVitW, vitTopY, frontTopZ], L.mullionR, matBrass, { parent: animGroup, embed: 0.014 * S });
    makeStrutBetween('vitrine_top_rail_b', [-halfVitW, vitTopY, rearZ], [halfVitW, vitTopY, rearZ], L.mullionR, matBrass, { parent: animGroup, embed: 0.014 * S });

    // Top Glass Canopy Pane + Overhead Warm LED Light Bar
    const topGlass = markNamedPart(makeMesh('vitrine_glass_top', makeRoundedBox(halfVitW * 2 - 0.016 * S, L.glassThick, L.topD - 0.016 * S, 0.004 * S, 1, 2.5), matGlass, false));
    topGlass.position.set(0, vitTopY, (rearZ + frontTopZ) * 0.5);
    animGroup.add(topGlass);

    const topLedHousing = makeMesh('vitrine_top_led_housing', makeRoundedBox(halfVitW * 1.84, 0.018 * S, 0.032 * S, 0.005 * S, 1, 2.5), matBrass);
    topLedHousing.position.set(0, vitTopY - 0.016 * S, frontTopZ - 0.042 * S);
    const topLedStrip = markNamedPart(makeMesh('vitrine_top_led_strip', makeRoundedBox(halfVitW * 1.76, 0.010 * S, 0.016 * S, 0.003 * S, 1, 2.5), matGlow, false));
    topLedStrip.position.set(0, vitTopY - 0.025 * S, frontTopZ - 0.042 * S);
    animGroup.add(topLedHousing, topLedStrip);

    // Slanted Front Glass Pane
    const slantDz = frontBotZ - frontTopZ;
    const slantLen = Math.hypot(L.vitrineH, slantDz);
    const slantAngle = Math.atan2(slantDz, L.vitrineH);
    const frontGlass = markNamedPart(makeMesh('vitrine_glass_front', makeRoundedBox(halfVitW * 2 - 0.020 * S, slantLen - 0.018 * S, L.glassThick, 0.004 * S, 1, 2.5), matGlass, false));
    frontGlass.position.set(0, (vitBotY + vitTopY) * 0.5, (frontBotZ + frontTopZ) * 0.5);
    frontGlass.rotation.x = -slantAngle;
    animGroup.add(frontGlass);

    // Side Trapezoidal Glass Panes (sculpted cleanly using beveled extrude along X)
    const sidePts = [
        [rearZ + 0.012 * S, vitBotY + 0.014 * S],
        [frontBotZ - 0.012 * S, vitBotY + 0.014 * S],
        [frontTopZ - 0.010 * S, vitTopY - 0.012 * S],
        [rearZ + 0.012 * S, vitTopY - 0.012 * S]
    ];
    const sideGlassGeo = K.makeBeveledExtrude(sidePts, L.glassThick, 0.002 * S, { axis: 'x', bevelSegments: 1 });
    for (const sgn of [-1, 1]) {
        const sg = makeMesh(`vitrine_glass_side_${sgn > 0 ? 'l' : 'r'}`, sideGlassGeo, matGlass, false);
        sg.position.set(sgn * (halfVitW - 0.006 * S), 0, 0);
        animGroup.add(sg);
    }
    sideGlassGeo.dispose();

    // 4. Tiered Interior Shelves, Brass Brackets & Sculpted Artisan Pastries
    const evalFrontGlassZAtY = (yVal) => {
        const t = (yVal - vitBotY) / L.vitrineH;
        return frontBotZ + (frontTopZ - frontBotZ) * t;
    };

    const trayW = (halfVitW * 2 - 0.14 * S) * 0.46;
    const buildPastryTray = (name, cx, ySurf, cz, w, d, styleIdx) => {
        const tray = makeMesh(`${name}_tray`, makeRoundedBox(w, 0.012 * S, d, 0.004 * S, 1, 2.5), matBrass);
        tray.position.set(cx, ySurf + 0.006 * S, cz);
        animGroup.add(tray);
        const liner = makeMesh(`${name}_liner`, makeRoundedBox(w - 0.016 * S, 0.004 * S, d - 0.016 * S, 0.002 * S, 1, 2.5), matMarble);
        liner.position.set(cx, ySurf + 0.012 * S, cz);
        animGroup.add(liner);
        const itemY = ySurf + 0.013 * S;

        if (styleIdx === 0) {
            // Frosted Berry Layer Cake
            const rCake = Math.min(w, d) * 0.34;
            const cakeGeo = makeLatheProfile([
                [0, 0], [rCake, 0], [rCake * 1.02, 0.072 * S], [rCake * 0.96, 0.088 * S], [0, 0.090 * S]
            ], 14);
            const cake = makeMesh(`${name}_cake`, cakeGeo, matCream);
            cake.position.set(cx, itemY, cz);
            animGroup.add(cake);
            cakeGeo.dispose();

            const glazeGeo = makeLatheProfile([
                [0, 0.068 * S], [rCake * 1.03, 0.068 * S], [rCake * 0.99, 0.092 * S], [0, 0.095 * S]
            ], 14);
            const glaze = makeMesh(`${name}_cake_glaze`, glazeGeo, matChoco);
            glaze.position.set(cx, itemY, cz);
            animGroup.add(glaze);
            glazeGeo.dispose();

            const rBerry = 0.016 * S;
            const berryGeo = new THREE.SphereGeometry(rBerry, 8, 6);
            for (let b = 0; b < 5; b++) {
                const ang = (b / 5) * Math.PI * 2;
                const berry = makeMesh(`${name}_berry_${b}`, berryGeo, matBerry);
                berry.position.set(cx + Math.cos(ang) * rCake * 0.58, itemY + 0.095 * S, cz + Math.sin(ang) * rCake * 0.58);
                animGroup.add(berry);
            }
            berryGeo.dispose();
        } else if (styleIdx === 1) {
            // Golden Artisan Croissants (2 rows)
            for (let c = 0; c < 3; c++) {
                const ox = (c - 1) * (w * 0.28);
                const rMid = 0.028 * S;
                const cGeo = makeTaperedTube([
                    [-0.045 * S, 0.014 * S, -0.020 * S],
                    [-0.022 * S, 0.026 * S, 0.010 * S],
                    [0, 0.032 * S, 0.018 * S],
                    [0.022 * S, 0.026 * S, 0.010 * S],
                    [0.045 * S, 0.014 * S, -0.020 * S]
                ], [0.011 * S, 0.024 * S, rMid, 0.024 * S, 0.011 * S], 12, 8);
                const crois = makeMesh(`${name}_croissant_${c}`, cGeo, matCrust);
                crois.position.set(cx + ox, itemY, cz + (c % 2 === 0 ? 0.012 : -0.012) * S);
                crois.rotation.y = (rand() - 0.5) * 0.35;
                animGroup.add(crois);
                cGeo.dispose();
            }
        } else if (styleIdx === 2) {
            // Glossy Berry Fruit Tarts
            const rTart = 0.042 * S;
            const crustGeo = makeLatheProfile([
                [0, 0], [rTart * 0.84, 0], [rTart, 0.026 * S], [rTart * 0.86, 0.028 * S], [0, 0.018 * S]
            ], 12);
            const fillGeo = new THREE.SphereGeometry(rTart * 0.72, 10, 6);
            for (let t = 0; t < 3; t++) {
                const ox = (t - 1) * (w * 0.29);
                const crust = makeMesh(`${name}_tart_crust_${t}`, crustGeo, matCrust);
                crust.position.set(cx + ox, itemY, cz);
                const fill = makeMesh(`${name}_tart_fill_${t}`, fillGeo, matBerry);
                fill.scale.set(1, 0.42, 1);
                fill.position.set(cx + ox, itemY + 0.022 * S, cz);
                animGroup.add(crust, fill);
            }
            crustGeo.dispose();
            fillGeo.dispose();
        } else {
            // Glazed Chocolate Eclairs
            for (let e = 0; e < 3; e++) {
                const ox = (e - 1) * (w * 0.28);
                const eclairBody = makeMesh(`${name}_eclair_${e}`, makeRoundedBox(0.036 * S, 0.028 * S, d * 0.56, 0.012 * S, 2, 2.2), matCrust);
                eclairBody.position.set(cx + ox, itemY + 0.014 * S, cz);
                const eclairTop = makeMesh(`${name}_eclair_icing_${e}`, makeRoundedBox(0.032 * S, 0.012 * S, d * 0.52, 0.005 * S, 1, 2.4), matChoco);
                eclairTop.position.set(cx + ox, itemY + 0.028 * S, cz);
                animGroup.add(eclairBody, eclairTop);
            }
        }
    };

    // Tier 0 (Base Deck inside vitrine)
    const deckMidZ = (rearZ + frontBotZ) * 0.5;
    buildPastryTray('deck_left', -halfVitW * 0.48, vitBotY, deckMidZ, trayW, (frontBotZ - rearZ) * 0.62, 0);
    buildPastryTray('deck_right', halfVitW * 0.48, vitBotY, deckMidZ, trayW, (frontBotZ - rearZ) * 0.62, 1);

    // Elevated Glass Shelves (1 elevated shelf when shelfTiers === 2; 2 elevated shelves when shelfTiers === 3)
    const shelfFracs = L.shelfTiers === 3 ? [0.36, 0.68] : [0.50];
    const shelfTrackX = halfVitW - 0.042 * S;
    for (const sgn of [-1, 1]) {
        const track = makeMesh(`vitrine_shelf_post_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.018 * S, L.vitrineH - 0.03 * S, 0.018 * S, 0.004 * S, 1, 2.5), matDarkMetal);
        track.position.set(sgn * shelfTrackX, vitBotY + L.vitrineH * 0.5, rearZ + 0.036 * S);
        animGroup.add(track);
    }

    const shelfSocketCenters = [];
    shelfFracs.forEach((frac, idx) => {
        const sy = vitBotY + L.vitrineH * frac;
        const maxFrontZ = evalFrontGlassZAtY(sy) - 0.042 * S;
        const minRearZ = rearZ + 0.052 * S;
        const sDepth = Math.max(0.18 * S, maxFrontZ - minRearZ);
        const sMidZ = (minRearZ + maxFrontZ) * 0.5;
        const sWidth = halfVitW * 2 - 0.072 * S;

        const shelfGlass = markNamedPart(makeMesh(`vitrine_shelf_${idx + 1}`, makeRoundedBox(sWidth, L.shelfThick, sDepth, 0.004 * S, 1, 2.5), matGlass, false));
        shelfGlass.position.set(0, sy, sMidZ);
        animGroup.add(shelfGlass);

        // Front brass lip + subtle under-shelf warm LED strip
        const shelfLip = makeMesh(`vitrine_shelf_lip_${idx + 1}`, makeRoundedBox(sWidth, 0.014 * S, 0.014 * S, 0.004 * S, 1, 2.5), matBrass);
        shelfLip.position.set(0, sy, maxFrontZ + 0.004 * S);
        const shelfLed = makeMesh(`vitrine_shelf_led_${idx + 1}`, makeRoundedBox(sWidth * 0.88, 0.008 * S, 0.010 * S, 0.002 * S, 1, 2.5), matGlow, false);
        shelfLed.position.set(0, sy - 0.010 * S, maxFrontZ - 0.016 * S);
        animGroup.add(shelfLip, shelfLed);

        // Cantilever brass brackets connecting rear tracks to shelf underside
        for (const sgn of [-1, 1]) {
            makeStrutBetween(`shelf_bracket_${idx + 1}_${sgn > 0 ? 'l' : 'r'}`, [sgn * shelfTrackX, sy - 0.012 * S, rearZ + 0.036 * S], [sgn * shelfTrackX, sy - 0.012 * S, maxFrontZ - 0.025 * S], 0.009 * S, matBrass, { parent: animGroup, embed: 0.010 * S });
        }

        // Populate shelf trays with tarts & eclairs
        const sTrayD = sDepth * 0.74;
        buildPastryTray(`tier${idx + 1}_left`, -halfVitW * 0.45, sy + L.shelfThick * 0.5, sMidZ, trayW * 0.92, sTrayD, idx === 0 ? 2 : 3);
        buildPastryTray(`tier${idx + 1}_right`, halfVitW * 0.45, sy + L.shelfThick * 0.5, sMidZ, trayW * 0.92, sTrayD, idx === 0 ? 3 : 2);
        shelfSocketCenters.push([0, sy + L.shelfThick * 0.5, sMidZ]);
    });

    // 5. Rear Outward-Swinging Service Doors (-Z Face)
    // door_l_pivot at +X has leaf extending toward -X -> negative Y rotation swings leaf OUTWARD toward -Z
    // door_r_pivot at -X has leaf extending toward +X -> positive Y rotation swings leaf OUTWARD toward -Z
    const doorHingeX = halfVitW - 0.018 * S;
    const doorLeafW = doorHingeX - L.doorGap * 0.5;
    const doorLeafH = L.vitrineH - 0.032 * S;
    const doorMidY = vitBotY + L.vitrineH * 0.5;
    const doorMaxRad = (100 * Math.PI) / 180;

    for (const sgn of [1, -1]) {
        const isLeft = sgn > 0;
        const tag = isLeft ? 'l' : 'r';
        const pivotName = `door_${tag}_pivot`;
        const openSign = isLeft ? -1 : 1;
        const doorPivot = markNamedPart(mountPivotAtLocal(pivotName, animGroup, [sgn * doorHingeX, doorMidY, rearZ - 0.006 * S], {
            role: 'service_door', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
            limitsDeg: isLeft ? { y: [-105, 0] } : { y: [0, 105] },
            defaultOpenRatio: openAmount
        }));
        const doorOff = makeOffsetGroup(doorPivot, `door_${tag}_offset`, { rot: [0, openSign * openAmount * doorMaxRad, 0] });

        const leafCenterX = -sgn * (doorLeafW * 0.5);
        const frameThick = 0.022 * S;
        const frameTop = makeMesh(`door_${tag}_frame_t`, makeRoundedBox(doorLeafW, frameThick, 0.020 * S, 0.005 * S, 1, 2.5), matBrass);
        frameTop.position.set(leafCenterX, doorLeafH * 0.5 - frameThick * 0.5, 0);
        const frameBot = makeMesh(`door_${tag}_frame_b`, makeRoundedBox(doorLeafW, frameThick, 0.020 * S, 0.005 * S, 1, 2.5), matBrass);
        frameBot.position.set(leafCenterX, -doorLeafH * 0.5 + frameThick * 0.5, 0);
        const frameOuter = makeMesh(`door_${tag}_frame_out`, makeRoundedBox(frameThick, doorLeafH, 0.020 * S, 0.005 * S, 1, 2.5), matBrass);
        frameOuter.position.set(-sgn * (frameThick * 0.5), 0, 0);
        const frameInner = makeMesh(`door_${tag}_frame_in`, makeRoundedBox(frameThick, doorLeafH, 0.020 * S, 0.005 * S, 1, 2.5), matBrass);
        frameInner.position.set(-sgn * (doorLeafW - frameThick * 0.5), 0, 0);

        const doorPane = markNamedPart(makeMesh(`door_${tag}_glass`, makeRoundedBox(doorLeafW - frameThick * 1.8, doorLeafH - frameThick * 1.8, L.glassThick, 0.003 * S, 1, 2.5), matGlass, false));
        doorPane.position.set(leafCenterX, 0, 0);

        const handle = makeMesh(`door_${tag}_handle`, bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.11 * S, 0.028 * S, 0.006 * S, 1, 2.5)), matBrass);
        handle.position.set(-sgn * (doorLeafW - 0.036 * S), 0, -0.020 * S);

        // Visible brass hinge knuckles bridging door to rear corner mullion
        for (const hy of [-doorLeafH * 0.34, doorLeafH * 0.34]) {
            const knuckle = makeMesh(`door_${tag}_hinge_${hy > 0 ? 't' : 'b'}`, makeRoundedBox(0.018 * S, 0.036 * S, 0.022 * S, 0.006 * S, 1, 2.5), matDarkMetal);
            knuckle.position.set(0, hy, 0.004 * S);
            doorOff.add(knuckle);
        }

        doorOff.add(frameTop, frameBot, frameOuter, frameInner, doorPane, handle);
    }

    // 6. Sockets & Analytical Colliders
    addSocket('tabletop_center', animGroup, [0, L.totalH + 0.006 * S, (rearZ + frontTopZ) * 0.5], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('interior_socket', animGroup, [0, L.deckTopY + 0.014 * S, deckMidZ], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    shelfSocketCenters.forEach((pos, idx) => {
        addSocket(`slot_${idx + 1}`, animGroup, pos, [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    });

    addCollider({
        name: 'col_pastry_base', type: 'box', parentNode: animGroup, layer: 'prop',
        center: [0, L.deckTopY * 0.5, 0],
        halfExtents: [(L.caseW + 0.044 * S) * 0.5, L.deckTopY * 0.5, (L.caseD + 0.044 * S) * 0.5]
    });
    addCollider({
        name: 'col_pastry_vitrine', type: 'box', parentNode: animGroup, layer: 'prop',
        center: [0, vitBotY + L.vitrineH * 0.5, (rearZ + frontBotZ) * 0.5],
        halfExtents: [halfVitW + 0.016 * S, L.vitrineH * 0.5, (frontBotZ - rearZ) * 0.5 + 0.016 * S]
    });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}