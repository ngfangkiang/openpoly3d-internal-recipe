// Asset: cafe_pastry_display | Pack: retail_shop | OpenPoly3D V1.0 Recipe
// Parisian glass-front refrigerated pastry showcase with outward-swinging rear service doors,
// pull-out rear crumb drawer, tiered baked goods, brass wainscoting plaque, and warm interior LED bars.

export const meta = {
    id: 'cafe_pastry_display',
    name: 'Cafe Pastry Display',
    pack: 'retail_shop',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.05, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['display_case', 'openable_door', 'openable_drawer', 'surface_placement'],
    sceneTags: ['cafe', 'bakery', 'pastry', 'display', 'counter', 'retail', 'glass', 'wood', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'parisian_walnut', options: ['parisian_walnut', 'cream_patisserie', 'espresso_brass'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        widthSpan: { type: 'number', group: 'proportion', default: 1.45, min: 1.15, max: 1.75, step: 0.15 },
        shelfTiers: { type: 'number', group: 'structure', default: 2, min: 2, max: 3, step: 1 },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Parisian Walnut Case', values: { colorway: 'parisian_walnut', accentColor: '', widthSpan: 1.45, shelfTiers: 2, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Cream Counter', values: { colorway: 'cream_patisserie', accentColor: '', widthSpan: 1.15, shelfTiers: 2, openAmount: 0.0, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Grand 3-Tier Open', values: { colorway: 'espresso_brass', accentColor: '', widthSpan: 1.75, shelfTiers: 3, openAmount: 0.7, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Evening Bakery Glow', values: { colorway: 'parisian_walnut', accentColor: '#FF9E2C', widthSpan: 1.45, shelfTiers: 3, openAmount: 0.4, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Wide Patisserie Display', values: { colorway: 'cream_patisserie', accentColor: '#FFE082', widthSpan: 1.60, shelfTiers: 2, openAmount: 0.25, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['cafe_espresso_bar', 'bakery_bread_rack', 'bistro_menu_chalkboard', 'cafe_pastry_table'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeGroup, mountPivotAtLocal, makeOffsetGroup, mountOnBounds,
        makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
        makeStrutBetween, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['parisian_walnut', 'cream_patisserie', 'espresso_brass'], 'parisian_walnut');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const widthSpan = clamp(options.widthSpan, 1.15, 1.75, 1.45);
    const shelfTiers = clampInt(options.shelfTiers, 2, 3, 2);
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, widthSpan, shelfTiers, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        parisian_walnut: {
            wood: '#7A4E2D', woodDark: '#4D2F1A', marble: '#F5EFE6', brass: '#D4A24C',
            slate: '#323842', steel: '#B8C4D0', cream: '#FFF5E1', berry: '#C93B4B',
            pastry: '#D58C3B', matcha: '#6EA862', glow: '#FFD27D'
        },
        cream_patisserie: {
            wood: '#E6D8C3', woodDark: '#B8A286', marble: '#FAF7F2', brass: '#CFA052',
            slate: '#424954', steel: '#C2CDD8', cream: '#FFF8EC', berry: '#D94B64',
            pastry: '#D99142', matcha: '#7EB874', glow: '#FFE39E'
        },
        espresso_brass: {
            wood: '#463226', woodDark: '#2B1D15', marble: '#E4DDD3', brass: '#DEAC52',
            slate: '#262B33', steel: '#AEB9C4', cream: '#FDF2DC', berry: '#B82E42',
            pastry: '#CF8434', matcha: '#5C9652', glow: '#FFB84D'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.parisian_walnut;
    const glowHex = resolveHex(accentColor, pal.glow);
    const smooth = clamp(roleProfile.smoothness, 2.2, 2.6, 2.45);

    const vitrineHVal = (shelfTiers === 3 ? 0.64 : 0.50) * S;
    const plinthHVal = 0.095 * S;
    const baseHVal = 0.625 * S;
    const counterThickVal = 0.045 * S;
    const deckYVal = plinthHVal + baseHVal + counterThickVal;
    const caseWVal = widthSpan * S;
    const caseDVal = 0.78 * S;
    const vitrineFrontZVal = caseDVal * 0.5 - 0.045 * S;
    const vitrineRearZVal = -caseDVal * 0.5 + 0.045 * S;
    const vitrineTopFrontZVal = vitrineFrontZVal - 0.145 * S;

    const L = strictLayout({
        S,
        shelfTiers,
        caseW: caseWVal,
        caseD: caseDVal,
        plinthH: plinthHVal,
        baseH: baseHVal,
        counterThick: counterThickVal,
        deckY: deckYVal,
        vitrineH: vitrineHVal,
        topY: deckYVal + vitrineHVal,
        vitrineFrontZ: vitrineFrontZVal,
        vitrineRearZ: vitrineRearZVal,
        vitrineTopFrontZ: vitrineTopFrontZVal,
        topDeckCenterZ: (vitrineTopFrontZVal + vitrineRearZVal) * 0.5,
        topDeckD: vitrineTopFrontZVal - vitrineRearZVal,
        doorHingeX: caseWVal * 0.5 - 0.052 * S,
        doorW: (caseWVal - 0.104 * S) * 0.5 - 0.008 * S,
        doorH: vitrineHVal - 0.052 * S,
        drawerW: Math.min(0.46 * S, caseWVal * 0.34),
        drawerH: 0.13 * S,
        drawerD: 0.42 * S,
        drawerStroke: 0.28 * S,
        rPost: 0.015 * S,
        rKnob: 0.016 * S,
        rFoot: 0.022 * S,
        rCake: 0.115 * S,
        rCloche: 0.118 * S
    });

    const matWood = makeMat('mat_cafe_wood', 'wood_natural', { color: pal.wood, roughness: 0.74, metalness: 0.02 });
    const matWoodDark = makeMat('mat_cafe_wood_dark', 'wood_natural', { color: pal.woodDark, roughness: 0.78, metalness: 0.02 });
    const matMarble = makeMat('mat_cafe_marble', 'stone_mineral', { color: pal.marble, roughness: 0.42, metalness: 0.04, microKind: 'stone' });
    const matBrass = makeMat('mat_cafe_brass', 'metal_hardware', { color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90 });
    const matSteel = makeMat('mat_cafe_steel', 'metal_hardware', { color: pal.steel, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.88 });
    const matSlate = makeMat('mat_cafe_slate', 'secondary_trim', { color: pal.slate, roughness: 0.84, metalness: 0.04, microKind: 'stone' });
    const matGlass = makeMat('mat_cafe_glass', 'glass_clear', {
        color: '#D8F1FA', roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.25, depthWrite: false, side: THREE.FrontSide
    });
    const matPastry = makeMat('mat_cafe_pastry', 'primary_surface', { color: pal.pastry, roughness: 0.48, metalness: 0.02 });
    const matCream = makeMat('mat_cafe_cream', 'secondary_trim', { color: pal.cream, roughness: 0.54, metalness: 0.02 });
    const matBerry = makeMat('mat_cafe_berry', 'cloth_accent', { color: pal.berry, roughness: 0.18, metalness: 0.05 });
    const matMatcha = makeMat('mat_cafe_matcha', 'cloth_accent', { color: pal.matcha, roughness: 0.52, metalness: 0.02 });
    const matLed = makeMat('mat_cafe_led', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.30,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.30,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    const matFrontSign = makeCanvasDecal('mat_cafe_front_sign', (ctx, w, h) => {
        ctx.fillStyle = '#242A32';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 10;
        ctx.strokeRect(14, 14, w - 28, h - 28);
        ctx.lineWidth = 3;
        ctx.strokeRect(26, 26, w - 52, h - 52);
        ctx.fillStyle = '#FFF5E1';
        ctx.font = 'bold 42px Georgia, serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('PATISSERIE', w * 0.5, h * 0.37, w - 84);
        ctx.fillStyle = '#D4A24C';
        ctx.font = '600 22px sans-serif';
        ctx.fillText('FRESH ARTISAN PASTRIES', w * 0.5, h * 0.68, w - 92);
    }, { width: 512, height: 192, roughness: 0.58, metalness: 0.05, transparent: false });

    const matMenuEasel = makeCanvasDecal('mat_cafe_menu_easel', (ctx, w, h) => {
        ctx.fillStyle = '#232830';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 8;
        ctx.strokeRect(12, 12, w - 24, h - 24);
        ctx.fillStyle = '#FFE082';
        ctx.font = 'bold 34px Georgia, serif';
        ctx.textAlign = 'center';
        ctx.fillText('TODAY', w * 0.5, 68, w - 56);
        ctx.fillStyle = '#FFF6E5';
        ctx.font = '600 24px sans-serif';
        ctx.fillText('Croissant  $4', w * 0.5, 130, w - 56);
        ctx.fillText('Berry Tart  $6', w * 0.5, 178, w - 56);
        ctx.fillText('Macarons   $5', w * 0.5, 226, w - 56);
    }, { width: 256, height: 288, roughness: 0.72, metalness: 0.02, transparent: false });

    const matTempDisplay = makeCanvasDecal('mat_cafe_temp_gauge', (ctx, w, h) => {
        ctx.fillStyle = '#121820';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#384654';
        ctx.lineWidth = 8;
        ctx.strokeRect(8, 8, w - 16, h - 16);
        ctx.fillStyle = '#00E5FF';
        ctx.font = 'bold 54px monospace';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('4.0 C', w * 0.5, h * 0.52, w - 36);
    }, {
        width: 256, height: 128, roughness: 0.22, metalness: 0.08, transparent: false,
        dayEmissive: '#00E5FF', dayEmissiveIntensity: 0.35,
        nightEmissive: '#00E5FF', nightEmissiveIntensity: 1.15
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.parisian_walnut;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_cafe_wood) matByName.mat_cafe_wood.color.set(p.wood);
        if (matByName.mat_cafe_wood_dark) matByName.mat_cafe_wood_dark.color.set(p.woodDark);
        if (matByName.mat_cafe_marble) matByName.mat_cafe_marble.color.set(p.marble);
        if (matByName.mat_cafe_brass) matByName.mat_cafe_brass.color.set(p.brass);
        if (matByName.mat_cafe_slate) matByName.mat_cafe_slate.color.set(p.slate);
        if (matByName.mat_cafe_led) {
            matByName.mat_cafe_led.color.set(g);
            setDayEmissive(matByName.mat_cafe_led, g, 0.30);
            setNightEmissive(matByName.mat_cafe_led, g, 1.65);
        }
        if (matByName.mat_cafe_temp_gauge) {
            setDayEmissive(matByName.mat_cafe_temp_gauge, '#00E5FF', 0.35);
            setNightEmissive(matByName.mat_cafe_temp_gauge, '#00E5FF', 1.15);
        }
    });

    // ---- 1. Plinth, Leveling Feet & Lower Wainscoted Cabinet ----
    const plinth = markNamedPart(makeMesh(
        'cafe_plinth_base',
        makeRoundedBox(L.caseW - 0.06 * S, L.plinthH, L.caseD - 0.06 * S, 0.012 * S, 2, smooth),
        matSlate
    ));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const plinthTrim = makeMesh(
        'cafe_plinth_brass_kick',
        makeRoundedBox(L.caseW - 0.044 * S, 0.022 * S, L.caseD - 0.044 * S, 0.006 * S, 1, 2.5),
        matBrass
    );
    plinthTrim.position.set(0, 0.024 * S, 0);
    animGroup.add(plinthTrim);

    const footGeo = makeLatheProfile([[0, 0], [L.rFoot, 0], [L.rFoot * 0.92, 0.022 * S], [L.rFoot * 0.7, 0.036 * S], [0, 0.036 * S]], 10);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const foot = makeMesh(`cafe_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matBrass);
            foot.position.set(sx * (L.caseW * 0.5 - 0.075 * S), 0, sz * (L.caseD * 0.5 - 0.075 * S));
            animGroup.add(foot);
        }
    }
    footGeo.dispose();

    const baseCenterY = L.plinthH + L.baseH * 0.5;
    const cabinetCore = markNamedPart(makeMesh(
        'cafe_cabinet_base',
        makeRoundedBox(L.caseW, L.baseH, L.caseD, 0.018 * S, 2, smooth),
        matWood
    ));
    cabinetCore.position.set(0, baseCenterY, 0);
    animGroup.add(cabinetCore);

    // Front wainscoting recessed panels (+Z)
    const bayCount = widthSpan >= 1.55 ? 3 : 2;
    const bayGap = 0.045 * S;
    const totalBayW = L.caseW - 0.14 * S;
    const bayW = (totalBayW - bayGap * (bayCount - 1)) / bayCount;
    const bayH = L.baseH - 0.14 * S;
    let centerFrontPanel = null;
    for (let i = 0; i < bayCount; i++) {
        const bx = -totalBayW * 0.5 + bayW * 0.5 + i * (bayW + bayGap);
        const panel = makeMesh(
            `cafe_wainscot_front_${i + 1}`,
            makeRecessedPanel(bayW, bayH, 0.026 * S, 0.036 * S, 0.012 * S, 0.005 * S, { upAxis: '+z' }),
            matWoodDark
        );
        panel.position.set(bx, baseCenterY, L.caseD * 0.5 + 0.011 * S);
        animGroup.add(panel);
        if (i === Math.floor(bayCount / 2)) centerFrontPanel = panel;
    }

    // Side wainscoting recessed panels (+X / -X)
    for (const sgn of [-1, 1]) {
        const sidePanel = makeMesh(
            `cafe_wainscot_side_${sgn > 0 ? 'l' : 'r'}`,
            makeRecessedPanel(0.026 * S, bayH, L.caseD - 0.16 * S, 0.036 * S, 0.012 * S, 0.005 * S, { upAxis: sgn > 0 ? '+x' : '-x' }),
            matWoodDark
        );
        sidePanel.position.set(sgn * (L.caseW * 0.5 + 0.011 * S), baseCenterY, 0);
        animGroup.add(sidePanel);
    }

    // Front brass signboard mounted strictly IN FRONT of raised wainscoting
    const plaqueW = Math.min(0.56 * S, L.caseW * 0.46);
    const plaqueH = 0.19 * S;
    const plaqueFrame = markNamedPart(makeMesh(
        'cafe_front_plaque_frame',
        bakeConvexEdgeHighlight(makeRoundedBox(plaqueW, plaqueH, 0.018 * S, 0.006 * S, 2, 2.5)),
        matBrass
    ));
    mountOnBounds(plaqueFrame, centerFrontPanel || cabinetCore, '+z', 0.002 * S, [0, 0.04 * S, 0], animGroup);
    plaqueFrame.position.x = 0;
    mountSurfaceDecal('cafe_front_plaque_decal', plaqueFrame, matFrontSign, [plaqueW * 0.90, plaqueH * 0.84], {
        face: '+z', surfaceOffset: 0.0045
    });

    // ---- 2. Rear Service Equipment (-Z): Compressor Vent, Temp Gauge & Sliding Crumb Drawer ----
    const ventW = L.caseW * 0.44;
    const ventH = 0.24 * S;
    const ventX = -L.caseW * 0.20;
    const ventFrame = markNamedPart(makeMesh(
        'cafe_rear_compressor_vent',
        makeRecessedPanel(ventW, ventH, 0.028 * S, 0.022 * S, 0.014 * S, 0.005 * S, { upAxis: '-z' }),
        matSlate
    ));
    ventFrame.position.set(ventX, L.plinthH + 0.20 * S, -L.caseD * 0.5 - 0.009 * S);
    animGroup.add(ventFrame);

    for (let li = 0; li < 5; li++) {
        const ly = L.plinthH + 0.125 * S + li * 0.036 * S;
        const slat = makeMesh(`cafe_rear_louver_${li + 1}`, makeRoundedBox(ventW - 0.055 * S, 0.012 * S, 0.014 * S, 0.003 * S, 1, 2.5), matSteel);
        slat.position.set(ventX, ly, -L.caseD * 0.5 - 0.016 * S);
        slat.rotation.x = 0.35;
        animGroup.add(slat);
    }

    const tempBezel = makeMesh('cafe_rear_temp_bezel', makeRoundedBox(0.14 * S, 0.075 * S, 0.020 * S, 0.006 * S, 1, 2.5), matSlate);
    tempBezel.position.set(ventX, L.plinthH + L.baseH - 0.11 * S, -L.caseD * 0.5 - 0.008 * S);
    animGroup.add(tempBezel);
    mountSurfaceDecal('cafe_rear_temp_decal', tempBezel, matTempDisplay, [0.115 * S, 0.056 * S], {
        face: '-z', surfaceOffset: 0.0045
    });

    const drawerX = L.caseW * 0.5 - L.drawerW * 0.5 - 0.09 * S;
    const drawerY = L.plinthH + L.baseH - 0.14 * S;
    const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_rear_pivot', animGroup, [drawerX, drawerY, -L.caseD * 0.5 + 0.02 * S], {
        role: 'drawer_slide', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [-L.drawerStroke, 0] }, defaultOpenRatio: openAmount
    }));
    const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_rear_offset', { pos: [0, 0, -openAmount * L.drawerStroke] });
    const drawerBox = markNamedPart(makeMesh(
        'cafe_rear_drawer_box',
        makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.020 * S, L.drawerH * 0.76, 0.005 * S, { upAxis: '+y' }),
        matWoodDark
    ));
    drawerBox.position.set(0, 0, L.drawerD * 0.5);
    const drawerFront = makeMesh(
        'cafe_rear_drawer_front',
        bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.022 * S, L.drawerH + 0.018 * S, 0.026 * S, 0.008 * S, 2, 2.5)),
        matWood
    );
    drawerFront.position.set(0, 0, -0.014 * S);
    const drawerPull = makeMesh(
        'cafe_rear_drawer_pull',
        bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.020 * S, 0.026 * S, 0.006 * S, 1, 2.5)),
        matBrass
    );
    drawerPull.position.set(0, 0, -0.032 * S);
    drawerOff.add(drawerBox, drawerFront, drawerPull);

    // ---- 3. Marble Countertop Slab & Chilled Stainless Display Deck ----
    const counterSlab = markNamedPart(makeMesh(
        'cafe_marble_countertop',
        bakeConvexEdgeHighlight(makeRoundedBox(L.caseW + 0.044 * S, L.counterThick, L.caseD + 0.044 * S, 0.014 * S, 2, 2.4)),
        matMarble
    ));
    counterSlab.position.set(0, L.plinthH + L.baseH + L.counterThick * 0.5, 0);
    animGroup.add(counterSlab);

    const deckTray = markNamedPart(makeMesh(
        'cafe_chilled_deck_tray',
        makeRoundedBox(L.caseW - 0.13 * S, 0.016 * S, L.caseD - 0.14 * S, 0.006 * S, 1, 2.5),
        matSteel
    ));
    deckTray.position.set(0, L.deckY + 0.008 * S, 0);
    animGroup.add(deckTray);

    // ---- 4. Upper Brass-Framed Glass Vitrine Showcase ----
    const frameHalfW = L.caseW * 0.5 - 0.036 * S;
    const railBotY = L.deckY + 0.014 * S;
    const railTopY = L.topY - 0.014 * S;

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const px = sgn * frameHalfW;
        // Sloped front pillar
        makeStrutBetween(`cafe_vitrine_front_post_${tag}`, [px, railBotY, L.vitrineFrontZ], [px, railTopY, L.vitrineTopFrontZ], L.rPost, matBrass, { parent: animGroup, embed: 0.012 * S });
        // Vertical rear pillar
        makeStrutBetween(`cafe_vitrine_rear_post_${tag}`, [px, railBotY, L.vitrineRearZ], [px, railTopY, L.vitrineRearZ], L.rPost, matBrass, { parent: animGroup, embed: 0.012 * S });
        // Side top & bottom rails
        makeStrutBetween(`cafe_vitrine_top_side_${tag}`, [px, railTopY, L.vitrineRearZ], [px, railTopY, L.vitrineTopFrontZ], L.rPost, matBrass, { parent: animGroup, embed: 0.012 * S });
        makeStrutBetween(`cafe_vitrine_bot_side_${tag}`, [px, railBotY, L.vitrineRearZ], [px, railBotY, L.vitrineFrontZ], L.rPost, matBrass, { parent: animGroup, embed: 0.012 * S });
    }
    // Horizontal cross rails (top front, top rear, bottom front)
    makeStrutBetween('cafe_vitrine_top_front_rail', [-frameHalfW, railTopY, L.vitrineTopFrontZ], [frameHalfW, railTopY, L.vitrineTopFrontZ], L.rPost, matBrass, { parent: animGroup, embed: 0.012 * S });
    makeStrutBetween('cafe_vitrine_top_rear_rail', [-frameHalfW, railTopY, L.vitrineRearZ], [frameHalfW, railTopY, L.vitrineRearZ], L.rPost, matBrass, { parent: animGroup, embed: 0.012 * S });
    makeStrutBetween('cafe_vitrine_bot_front_rail', [-frameHalfW, railBotY, L.vitrineFrontZ], [frameHalfW, railBotY, L.vitrineFrontZ], L.rPost, matBrass, { parent: animGroup, embed: 0.012 * S });

    // Top front warm LED light bar (localized emissive accent)
    const ledBarTop = markNamedPart(makeMesh(
        'cafe_led_bar_top',
        makeRoundedBox(L.caseW - 0.14 * S, 0.014 * S, 0.020 * S, 0.004 * S, 1, 2.5),
        matLed, false
    ));
    ledBarTop.position.set(0, railTopY - 0.018 * S, L.vitrineTopFrontZ - 0.022 * S);
    animGroup.add(ledBarTop);

    // Front sloped glass pane
    const slopeDz = L.vitrineFrontZ - L.vitrineTopFrontZ;
    const slopeDy = railTopY - railBotY;
    const slopeLen = Math.hypot(slopeDz, slopeDy);
    const slopeAng = Math.atan2(slopeDz, slopeDy);
    const frontGlass = markNamedPart(makeMesh(
        'cafe_glass_front',
        makeRoundedBox(L.caseW - 0.10 * S, slopeLen - 0.016 * S, 0.009 * S, 0.003 * S, 1, 2.6),
        matGlass, false
    ));
    frontGlass.position.set(0, (railBotY + railTopY) * 0.5, (L.vitrineFrontZ + L.vitrineTopFrontZ) * 0.5);
    frontGlass.rotation.x = -slopeAng;
    animGroup.add(frontGlass);

    // Top flat serving glass pane
    const topGlass = markNamedPart(makeMesh(
        'cafe_glass_top',
        makeRoundedBox(L.caseW - 0.10 * S, 0.012 * S, L.topDeckD - 0.020 * S, 0.004 * S, 1, 2.6),
        matGlass, false
    ));
    topGlass.position.set(0, L.topY - 0.010 * S, L.topDeckCenterZ);
    animGroup.add(topGlass);

    // Left & right trapezoidal side glass panes
    const sideGlassPts = [
        [L.vitrineRearZ + 0.014 * S, railBotY + 0.012 * S],
        [L.vitrineFrontZ - 0.014 * S, railBotY + 0.012 * S],
        [L.vitrineTopFrontZ - 0.012 * S, railTopY - 0.012 * S],
        [L.vitrineRearZ + 0.014 * S, railTopY - 0.012 * S]
    ];
    const sideGlassGeo = makeBeveledExtrude(sideGlassPts, 0.008 * S, 0.0015 * S, { axis: 'x', bevelSegments: 1 });
    for (const sgn of [-1, 1]) {
        const sg = makeMesh(`cafe_glass_side_${sgn > 0 ? 'l' : 'r'}`, sideGlassGeo, matGlass, false);
        sg.position.set(sgn * frameHalfW, 0, 0);
        animGroup.add(sg);
    }
    sideGlassGeo.dispose();

    // ---- 5. Outward-Swinging Rear Service Doors (-Z Face) ----
    // door_l_pivot at +X (leaf extends toward -X): negative Y rotates leaf toward -Z (OUTWARD)
    // door_r_pivot at -X (leaf extends toward +X): positive Y rotates leaf toward -Z (OUTWARD)
    const doorMaxRad = (100 * Math.PI) / 180;
    const doorMidY = L.deckY + L.vitrineH * 0.5;
    const doorConfigs = [
        { tag: 'l', sgn: 1, limits: [-110, 0], openRad: -openAmount * doorMaxRad },
        { tag: 'r', sgn: -1, limits: [0, 110], openRad: openAmount * doorMaxRad }
    ];
    const knobGeo = makeLatheProfile([[0, 0], [L.rKnob * 0.45, 0], [L.rKnob * 0.45, 0.018 * S], [L.rKnob, 0.026 * S], [L.rKnob * 0.85, 0.036 * S], [0, 0.036 * S]], 10);
    const doorOffsets = [];

    for (const cfg of doorConfigs) {
        const dPivot = markNamedPart(mountPivotAtLocal(`door_${cfg.tag}_pivot`, animGroup, [cfg.sgn * L.doorHingeX, doorMidY, L.vitrineRearZ], {
            role: 'service_door', kind: 'rigid_pivot', axes: ['y'],
            limitsDeg: { y: cfg.limits }, defaultOpenRatio: openAmount
        }));
        const dOff = makeOffsetGroup(dPivot, `door_${cfg.tag}_open_offset`, { rot: [0, cfg.openRad, 0] });
        doorOffsets.push(dOff);

        const leafCenterX = -cfg.sgn * (L.doorW * 0.5);
        const railThick = 0.018 * S;
        const dTop = makeMesh(`cafe_door_${cfg.tag}_top`, makeRoundedBox(L.doorW, railThick, 0.018 * S, 0.004 * S, 1, 2.5), matBrass);
        dTop.position.set(leafCenterX, L.doorH * 0.5 - railThick * 0.5, 0);
        const dBot = makeMesh(`cafe_door_${cfg.tag}_bot`, makeRoundedBox(L.doorW, railThick, 0.018 * S, 0.004 * S, 1, 2.5), matBrass);
        dBot.position.set(leafCenterX, -L.doorH * 0.5 + railThick * 0.5, 0);
        const dHingeStile = makeMesh(`cafe_door_${cfg.tag}_hinge_stile`, makeRoundedBox(railThick, L.doorH - railThick * 2, 0.018 * S, 0.004 * S, 1, 2.5), matBrass);
        dHingeStile.position.set(-cfg.sgn * (railThick * 0.5), 0, 0);
        const dMeetStile = makeMesh(`cafe_door_${cfg.tag}_meet_stile`, makeRoundedBox(railThick, L.doorH - railThick * 2, 0.018 * S, 0.004 * S, 1, 2.5), matBrass);
        dMeetStile.position.set(-cfg.sgn * (L.doorW - railThick * 0.5), 0, 0);

        const dGlass = makeMesh(
            `cafe_door_${cfg.tag}_glass`,
            makeRoundedBox(L.doorW - railThick * 2, L.doorH - railThick * 2, 0.008 * S, 0.002 * S, 1, 2.6),
            matGlass, false
        );
        dGlass.position.set(leafCenterX, 0, 0);

        const dKnob = makeMesh(`cafe_door_${cfg.tag}_knob`, knobGeo, matBrass);
        dKnob.rotation.x = -Math.PI * 0.5;
        dKnob.position.set(-cfg.sgn * (L.doorW - 0.042 * S), 0, -0.009 * S);

        dOff.add(dTop, dBot, dHingeStile, dMeetStile, dGlass, dKnob);
    }
    knobGeo.dispose();

    // ---- 6. Interior Shelving & Artisanal Baked Goods ----
    const stanchionX = L.caseW * 0.5 - 0.11 * S;
    for (const sgn of [-1, 1]) {
        makeStrutBetween(`cafe_shelf_stanchion_${sgn > 0 ? 'l' : 'r'}`, [sgn * stanchionX, L.deckY + 0.01 * S, L.vitrineRearZ + 0.06 * S], [sgn * stanchionX, L.topY - 0.02 * S, L.vitrineRearZ + 0.06 * S], 0.010 * S, matBrass, { parent: animGroup, embed: 0.008 * S });
    }

    const shelfHeights = L.shelfTiers === 3
        ? [L.deckY + 0.21 * S, L.deckY + 0.41 * S]
        : [L.deckY + 0.24 * S];

    const shelfD = L.topDeckD + 0.05 * S;
    const shelfW = L.caseW - 0.18 * S;
    const shelfZ = L.vitrineRearZ + 0.06 * S + shelfD * 0.5;

    for (let ti = 0; ti < shelfHeights.length; ti++) {
        const sy = shelfHeights[ti];
        const curShelfD = shelfD - ti * 0.045 * S;
        const curShelfZ = L.vitrineRearZ + 0.06 * S + curShelfD * 0.5;
        const sGlass = markNamedPart(makeMesh(
            `cafe_interior_shelf_${ti + 1}`,
            makeRoundedBox(shelfW, 0.010 * S, curShelfD, 0.003 * S, 1, 2.6),
            matGlass, false
        ));
        sGlass.position.set(0, sy, curShelfZ);
        const sTrim = makeMesh(
            `cafe_interior_shelf_trim_${ti + 1}`,
            makeRoundedBox(shelfW, 0.014 * S, 0.014 * S, 0.004 * S, 1, 2.5),
            matBrass
        );
        sTrim.position.set(0, sy, curShelfZ + curShelfD * 0.5 + 0.006 * S);
        animGroup.add(sGlass, sTrim);

        for (const sgn of [-1, 1]) {
            makeStrutBetween(
                `cafe_shelf_bracket_${ti + 1}_${sgn > 0 ? 'l' : 'r'}`,
                [sgn * stanchionX, sy - 0.008 * S, L.vitrineRearZ + 0.06 * S],
                [sgn * stanchionX, sy - 0.008 * S, curShelfZ + curShelfD * 0.42],
                0.008 * S, matBrass, { parent: animGroup, embed: 0.006 * S }
            );
        }
    }

    // Tier 0 (Bottom Chilled Deck): Hero Berry Cake on Brass Stand + Croissant Tray
    const deckTopY = L.deckY + 0.016 * S;
    const cakeX = -L.caseW * 0.22;
    const cakeZ = 0.02 * S;
    const standGeo = makeLatheProfile([
        [0, 0], [0.072 * S, 0], [0.065 * S, 0.012 * S], [0.022 * S, 0.024 * S],
        [0.022 * S, 0.056 * S], [L.rCake + 0.024 * S, 0.062 * S], [L.rCake + 0.024 * S, 0.074 * S], [0, 0.074 * S]
    ], 12);
    const cakeStand = markNamedPart(makeMesh('cafe_cake_stand', standGeo, matBrass));
    cakeStand.position.set(cakeX, deckTopY, cakeZ);
    animGroup.add(cakeStand);
    standGeo.dispose();

    const cakeBodyGeo = makeLatheProfile([
        [0, 0], [L.rCake, 0], [L.rCake, 0.078 * S], [L.rCake * 0.94, 0.088 * S], [0, 0.088 * S]
    ], 14);
    const cakeBody = markNamedPart(makeMesh('cafe_hero_berry_cake', cakeBodyGeo, matCream));
    cakeBody.position.set(cakeX, deckTopY + 0.074 * S, cakeZ);
    animGroup.add(cakeBody);
    cakeBodyGeo.dispose();

    const cakeGlazeGeo = makeLatheProfile([
        [0, 0.070 * S], [L.rCake * 0.96, 0.070 * S], [L.rCake * 0.98, 0.086 * S], [L.rCake * 0.88, 0.092 * S], [0, 0.092 * S]
    ], 14);
    const cakeGlaze = makeMesh('cafe_cake_berry_glaze', cakeGlazeGeo, matBerry);
    cakeGlaze.position.set(cakeX, deckTopY + 0.074 * S, cakeZ);
    animGroup.add(cakeGlaze);
    cakeGlazeGeo.dispose();

    const berryGeo = makeLatheProfile([[0, 0], [0.015 * S, 0.008 * S], [0.014 * S, 0.020 * S], [0, 0.028 * S]], 8);
    for (let bi = 0; bi < 5; bi++) {
        const ang = (bi / 5) * Math.PI * 2;
        const bx = cakeX + Math.cos(ang) * (L.rCake * 0.56);
        const bz = cakeZ + Math.sin(ang) * (L.rCake * 0.56);
        const berry = makeMesh(`cafe_cake_berry_${bi + 1}`, berryGeo, matBerry);
        berry.position.set(bx, deckTopY + 0.164 * S, bz);
        berry.rotation.z = (rand() - 0.5) * 0.25;
        animGroup.add(berry);
    }
    berryGeo.dispose();

    // Croissant Slate Tray (Right side of Bottom Deck)
    const trayW = L.caseW * 0.44;
    const trayD = 0.28 * S;
    const trayX = L.caseW * 0.18;
    const trayZ = 0.02 * S;
    const croissantTray = markNamedPart(makeMesh(
        'cafe_croissant_tray',
        makeRoundedBox(trayW, 0.014 * S, trayD, 0.005 * S, 1, 2.5),
        matSlate
    ));
    croissantTray.position.set(trayX, deckTopY + 0.007 * S, trayZ);
    animGroup.add(croissantTray);

    const croissantGeo = makeTaperedTube(
        [[-0.052 * S, 0.016 * S, 0.024 * S], [-0.024 * S, 0.028 * S, -0.006 * S], [0, 0.032 * S, -0.014 * S], [0.024 * S, 0.028 * S, -0.006 * S], [0.052 * S, 0.016 * S, 0.024 * S]],
        [0.010 * S, 0.022 * S, 0.027 * S, 0.022 * S, 0.010 * S],
        10, 8, { profile: 'round' }
    );
    const croissantCount = widthSpan >= 1.55 ? 4 : 3;
    for (let ci = 0; ci < croissantCount; ci++) {
        const cx = trayX - trayW * 0.34 + (ci / Math.max(1, croissantCount - 1)) * (trayW * 0.68);
        const cr = makeMesh(`cafe_croissant_${ci + 1}`, croissantGeo, matPastry);
        cr.position.set(cx, deckTopY + 0.014 * S, trayZ + (rand() - 0.5) * 0.02 * S);
        cr.rotation.y = (rand() - 0.5) * 0.22;
        animGroup.add(cr);
    }
    croissantGeo.dispose();

    // Tier 1 (First Elevated Glass Shelf): Frosted Cupcakes & Price Cards
    const cupY = shelfHeights[0] + 0.006 * S;
    const cupZ = shelfZ;
    const cupTrayW = shelfW * 0.84;
    const cupTray = makeMesh('cafe_cupcake_tray', makeRoundedBox(cupTrayW, 0.012 * S, 0.20 * S, 0.004 * S, 1, 2.5), matSlate);
    cupTray.position.set(0, cupY + 0.006 * S, cupZ);
    animGroup.add(cupTray);

    const cupBaseGeo = makeLatheProfile([[0, 0], [0.024 * S, 0], [0.032 * S, 0.034 * S], [0, 0.034 * S]], 10);
    const cupFrostGeo = makeLatheProfile([[0, 0.030 * S], [0.036 * S, 0.034 * S], [0.026 * S, 0.054 * S], [0.012 * S, 0.068 * S], [0, 0.074 * S]], 10);
    const cupCount = widthSpan >= 1.55 ? 6 : 5;
    for (let ui = 0; ui < cupCount; ui++) {
        const ux = -cupTrayW * 0.40 + (ui / Math.max(1, cupCount - 1)) * (cupTrayW * 0.80);
        const uz = cupZ + ((ui % 2 === 0 ? -1 : 1) * 0.020 * S);
        const cBase = makeMesh(`cafe_cupcake_base_${ui + 1}`, cupBaseGeo, matPastry);
        cBase.position.set(ux, cupY + 0.012 * S, uz);
        const frostMat = ui % 3 === 0 ? matBerry : (ui % 3 === 1 ? matCream : matMatcha);
        const cFrost = makeMesh(`cafe_cupcake_frost_${ui + 1}`, cupFrostGeo, frostMat);
        cFrost.position.set(ux, cupY + 0.012 * S, uz);
        animGroup.add(cBase, cFrost);
    }
    cupBaseGeo.dispose();
    cupFrostGeo.dispose();

    // Mini brass price cards along bottom and middle trays
    for (let pi = 0; pi < 2; pi++) {
        const pCard = makeMesh(`cafe_price_card_${pi + 1}`, makeRoundedBox(0.052 * S, 0.032 * S, 0.006 * S, 0.002 * S, 1, 2.5), matBrass);
        pCard.position.set(pi === 0 ? cakeX + 0.13 * S : trayX - trayW * 0.36, deckTopY + 0.022 * S, trayZ + trayD * 0.5 - 0.01 * S);
        pCard.rotation.x = -0.35;
        animGroup.add(pCard);
    }

    // Tier 2 (Optional 3rd Tier when shelfTiers === 3): Macaron Display Tray & Under-Shelf LED
    if (L.shelfTiers === 3 && shelfHeights.length >= 2) {
        const macY = shelfHeights[1] + 0.006 * S;
        const macD = shelfD - 0.045 * S;
        const macZ = L.vitrineRearZ + 0.06 * S + macD * 0.5;
        const macTrayW = shelfW * 0.78;
        const macTray = markNamedPart(makeMesh('cafe_macaron_tray', makeRoundedBox(macTrayW, 0.012 * S, 0.16 * S, 0.004 * S, 1, 2.5), matMarble));
        macTray.position.set(0, macY + 0.006 * S, macZ);
        animGroup.add(macTray);

        const ledBarMid = makeMesh('cafe_led_bar_mid', makeRoundedBox(shelfW - 0.08 * S, 0.010 * S, 0.014 * S, 0.003 * S, 1, 2.5), matLed, false);
        ledBarMid.position.set(0, shelfHeights[1] - 0.012 * S, macZ + macD * 0.38);
        animGroup.add(ledBarMid);

        const macGeo = makeLatheProfile([
            [0, 0], [0.022 * S, 0.002 * S], [0.024 * S, 0.011 * S], [0.020 * S, 0.014 * S],
            [0.024 * S, 0.018 * S], [0.022 * S, 0.026 * S], [0, 0.028 * S]
        ], 10);
        const macMats = [matBerry, matMatcha, matCream, matPastry];
        const macCount = widthSpan >= 1.55 ? 7 : 5;
        for (let mi = 0; mi < macCount; mi++) {
            const mx = -macTrayW * 0.40 + (mi / Math.max(1, macCount - 1)) * (macTrayW * 0.80);
            const mac = makeMesh(`cafe_macaron_${mi + 1}`, macGeo, macMats[mi % macMats.length]);
            mac.position.set(mx, macY + 0.012 * S, macZ);
            animGroup.add(mac);
        }
        macGeo.dispose();
    }

    // ---- 7. Top Serving Ledge Accents (Asymmetric Menu Easel + Glass Cloche Dome) ----
    const topLedgeY = L.topY - 0.004 * S;
    const easelX = -L.caseW * 0.30;
    const easelZ = L.topDeckCenterZ;
    const easelGroup = makeGroup('cafe_top_menu_easel');
    easelGroup.position.set(easelX, topLedgeY, easelZ);
    easelGroup.rotation.y = 0.14;
    const easelBoard = markNamedPart(makeMesh(
        'cafe_menu_easel_board',
        bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.21 * S, 0.016 * S, 0.006 * S, 1, 2.5)),
        matBrass
    ));
    easelBoard.position.set(0, 0.105 * S, 0.012 * S);
    easelBoard.rotation.x = -0.22;
    mountSurfaceDecal('cafe_menu_easel_decal', easelBoard, matMenuEasel, [0.155 * S, 0.182 * S], {
        face: '+z', surfaceOffset: 0.0045
    });
    const easelProp = makeMesh('cafe_menu_easel_leg', makeRoundedBox(0.022 * S, 0.17 * S, 0.014 * S, 0.004 * S, 1, 2.5), matWoodDark);
    easelProp.position.set(0, 0.082 * S, -0.042 * S);
    easelProp.rotation.x = 0.36;
    easelGroup.add(easelBoard, easelProp);
    animGroup.add(easelGroup);

    const clocheX = L.caseW * 0.28;
    const clocheZ = L.topDeckCenterZ;
    const clochePlateGeo = makeLatheProfile([[0, 0], [L.rCloche + 0.016 * S, 0], [L.rCloche + 0.018 * S, 0.016 * S], [0, 0.016 * S]], 12);
    const clochePlate = makeMesh('cafe_top_cloche_plate', clochePlateGeo, matWood);
    clochePlate.position.set(clocheX, topLedgeY, clocheZ);
    const bunGeo = makeLatheProfile([[0, 0], [0.056 * S, 0], [0.062 * S, 0.028 * S], [0.042 * S, 0.052 * S], [0, 0.058 * S]], 10);
    const clocheBun = makeMesh('cafe_top_cloche_brioche', bunGeo, matPastry);
    clocheBun.position.set(clocheX, topLedgeY + 0.016 * S, clocheZ);
    const clocheDomeGeo = makeLatheProfile([
        [L.rCloche, 0], [L.rCloche, 0.072 * S], [L.rCloche * 0.86, 0.118 * S],
        [L.rCloche * 0.45, 0.144 * S], [0, 0.150 * S]
    ], 14);
    const clocheDome = markNamedPart(makeMesh('cafe_top_cloche_dome', clocheDomeGeo, matGlass, false));
    clocheDome.position.set(clocheX, topLedgeY + 0.016 * S, clocheZ);
    const clocheKnob = makeMesh('cafe_top_cloche_knob', new THREE.SphereGeometry(0.016 * S, 8, 6), matBrass);
    clocheKnob.position.set(clocheX, topLedgeY + 0.178 * S, clocheZ);
    animGroup.add(clochePlate, clocheBun, clocheDome, clocheKnob);
    clochePlateGeo.dispose();
    bunGeo.dispose();
    clocheDomeGeo.dispose();

    // ---- 8. Sockets & Analytical Colliders ----
    addSocket('tabletop_center', animGroup, [0, L.topY, L.topDeckCenterZ], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('interior_socket', animGroup, [0, deckTopY, 0], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    addSocket('slot_1', animGroup, [-L.caseW * 0.22, shelfHeights[0] + 0.010 * S, shelfZ], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    addSocket('slot_2', animGroup, [L.caseW * 0.22, shelfHeights[0] + 0.010 * S, shelfZ], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });

    addAutoCollider(animGroup, { name: 'col_pastry_display_main', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider(doorOffsets[0], { name: 'col_door_l', type: 'box', parentNode: doorOffsets[0], layer: 'prop' });
    addAutoCollider(doorOffsets[1], { name: 'col_door_r', type: 'box', parentNode: doorOffsets[1], layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}