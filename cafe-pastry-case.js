// Asset: cafe_pastry_case | Pack: retail_shop | OpenPoly3D V1.0 Recipe
// Boutique bakery refrigerated pastry display case with outward-swinging rear service doors,
// tiered glass shelves, warm LED strips, sculpted pastries, and rear chiller console.

export const meta = {
    id: 'cafe_pastry_case',
    name: 'Cafe Pastry Case',
    pack: 'retail_shop',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.05, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['display_case', 'openable_door', 'openable_drawer', 'surface_placement'],
    sceneTags: ['cafe', 'bakery', 'pastry', 'display_case', 'counter', 'retail', 'furniture', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'parisian_oak', options: ['parisian_oak', 'mint_patisserie', 'espresso_brass'] },
        widthSpan: { type: 'number', group: 'proportion', default: 1.45, min: 1.15, max: 1.75, step: 0.15 },
        shelfTiers: { type: 'integer', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        hasChalkboardSign: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Parisian Oak Showcase', values: { colorway: 'parisian_oak', widthSpan: 1.45, shelfTiers: 2, hasChalkboardSign: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Mint Counter', values: { colorway: 'mint_patisserie', widthSpan: 1.15, shelfTiers: 1, hasChalkboardSign: false, openAmount: 0.0, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Grand Espresso Patisserie', values: { colorway: 'espresso_brass', widthSpan: 1.75, shelfTiers: 3, hasChalkboardSign: true, openAmount: 0.8, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Evening Bakery Glow', values: { colorway: 'parisian_oak', widthSpan: 1.60, shelfTiers: 3, hasChalkboardSign: true, openAmount: 0.4, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Clean Mint Patisserie', values: { colorway: 'mint_patisserie', widthSpan: 1.30, shelfTiers: 2, hasChalkboardSign: false, openAmount: 0.2, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['espresso_coffee_machine', 'bistro_cafe_table', 'bakery_menu_chalkboard', 'artisan_bread_rack'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, mountOnBounds,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['parisian_oak', 'mint_patisserie', 'espresso_brass'], 'parisian_oak');
    const widthSpan = clamp(options.widthSpan, 1.15, 1.75, 1.45);
    const shelfTiers = clampInt(options.shelfTiers, 1, 3, 2);
    const hasChalkboardSign = options.hasChalkboardSign !== undefined ? Boolean(options.hasChalkboardSign) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, widthSpan, shelfTiers, hasChalkboardSign, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        parisian_oak: {
            wood: '#9C6B3F', panel: '#865831', marble: '#F5EFE6', brass: '#D4A24C',
            steel: '#B8C4D0', dark: '#2E333B', glass: '#9CDCF5', led: '#FFB347',
            berry: '#C93B4B', glaze: '#5A3222', plaqueBg: '#2B241E'
        },
        mint_patisserie: {
            wood: '#7CBFA8', panel: '#64A791', marble: '#FFF8F0', brass: '#E0B55A',
            steel: '#C4D0DC', dark: '#364148', glass: '#A8E6FA', led: '#FFE194',
            berry: '#E04F6D', glaze: '#6B3E2E', plaqueBg: '#27423B'
        },
        espresso_brass: {
            wood: '#4A3122', panel: '#3A2519', marble: '#EAE3D8', brass: '#D8A84E',
            steel: '#AEB9C4', dark: '#23262C', glass: '#8FD3F4', led: '#FF9E2C',
            berry: '#B82E42', glaze: '#47251A', plaqueBg: '#1F1A17'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.parisian_oak;

    const L = strictLayout({
        S,
        caseW: widthSpan * S,
        caseD: 0.78 * S,
        plinthH: 0.09 * S,
        baseH: 0.72 * S,
        deckThick: 0.044 * S,
        vitrineH: 0.56 * S,
        topDeckThick: 0.034 * S,
        frontSlopeZ: 0.11 * S,
        mullionW: 0.032 * S,
        doorGap: 0.014 * S,
        drawerW: Math.min(0.46, widthSpan * 0.34) * S,
        drawerH: 0.12 * S,
        drawerD: 0.34 * S,
        drawerStroke: 0.24 * S,
        shelfTiers,
        hasChalkboardSign
    });

    const deckTopY = L.baseH + L.deckThick;
    const vitrineTopY = deckTopY + L.vitrineH;
    const totalTopY = vitrineTopY + L.topDeckThick;
    const smoothVal = roleProfile.smoothness || 2.45;

    const matWood = makeMat('mat_case_wood', 'wood_natural', { color: pal.wood, roughness: 0.72, metalness: 0.02 });
    const matPanel = makeMat('mat_case_panel', 'wood_natural', { color: pal.panel, roughness: 0.76, metalness: 0.02 });
    const matMarble = makeMat('mat_case_marble', 'stone_mineral', { color: pal.marble, roughness: 0.36, metalness: 0.02, hdrClearcoat: 0.32 });
    const matBrass = makeMat('mat_case_brass', 'metal_hardware', { color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90 });
    const matSteel = makeMat('mat_case_steel', 'metal_hardware', { color: pal.steel, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.86 });
    const matDark = makeMat('mat_case_dark', 'secondary_trim', { color: pal.dark, roughness: 0.84, metalness: 0.04, microKind: 'rubber' });
    const matGlass = makeMat('mat_case_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.08, metalness: 0.14,
        transparent: true, opacity: 0.26, side: THREE.FrontSide, depthWrite: false
    });
    const matPastry = makeMat('mat_pastry_golden', 'primary_surface', { color: '#D99343', roughness: 0.64, metalness: 0.02 });
    const matCrust = makeMat('mat_pastry_crust', 'primary_surface', { color: '#B87230', roughness: 0.72, metalness: 0.02 });
    const matCream = makeMat('mat_pastry_cream', 'cloth_accent', { color: '#FFF6E5', roughness: 0.48, metalness: 0.02 });
    const matBerry = makeMat('mat_pastry_berry', 'organic_skin', { color: pal.berry, roughness: 0.16, metalness: 0.04, hdrClearcoat: 0.45 });
    const matChoc = makeMat('mat_pastry_choc', 'organic_skin', { color: pal.glaze, roughness: 0.20, metalness: 0.04, hdrClearcoat: 0.40 });
    const matLed = makeMat('mat_case_led', 'emissive_core', {
        color: pal.led, roughness: 0.14, metalness: 0.05,
        emissive: pal.led, emissiveIntensity: nightMode ? 1.65 : 0.28,
        dayEmissive: pal.led, dayEmissiveIntensity: 0.28,
        nightEmissive: pal.led, nightEmissiveIntensity: 1.65
    });

    const plaqueDecalMat = makeCanvasDecal('decal_bakery_plaque', (ctx, w, h) => {
        ctx.fillStyle = pal.plaqueBg;
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 10;
        ctx.strokeRect(14, 14, w - 28, h - 28);
        ctx.lineWidth = 3;
        ctx.strokeRect(26, 26, w - 52, h - 52);
        ctx.fillStyle = '#FFF6E5';
        ctx.textAlign = 'center';
        ctx.font = 'bold 46px Georgia, serif';
        ctx.fillText('PATISSERIE', w * 0.5, h * 0.48, w - 70);
        ctx.fillStyle = '#E6B85C';
        ctx.font = '600 22px sans-serif';
        ctx.fillText('FRESH BAKED DAILY', w * 0.5, h * 0.76, w - 80);
    }, {
        width: 512, height: 192, roughness: 0.34, metalness: 0.12, transparent: false,
        emissive: pal.led, emissiveIntensity: nightMode ? 0.35 : 0.0,
        dayEmissive: pal.led, dayEmissiveIntensity: 0.0,
        nightEmissive: pal.led, nightEmissiveIntensity: 0.35
    });

    const thermoDecalMat = makeCanvasDecal('decal_chiller_thermostat', (ctx, w, h) => {
        ctx.fillStyle = '#182026';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#6B7A88';
        ctx.lineWidth = 8;
        ctx.strokeRect(8, 8, w - 16, h - 16);
        ctx.fillStyle = '#38E5C5';
        ctx.textAlign = 'center';
        ctx.font = 'bold 54px monospace';
        ctx.fillText('4.0 C', w * 0.5, h * 0.54, w - 40);
        ctx.fillStyle = '#B8C4D0';
        ctx.font = 'bold 20px sans-serif';
        ctx.fillText('CHILL ACTIVE', w * 0.5, h * 0.82, w - 40);
    }, {
        width: 256, height: 160, roughness: 0.16, metalness: 0.08, transparent: false,
        emissive: '#38E5C5', emissiveIntensity: nightMode ? 0.85 : 0.25,
        dayEmissive: '#38E5C5', dayEmissiveIntensity: 0.25,
        nightEmissive: '#38E5C5', nightEmissiveIntensity: 0.85
    });

    const chalkDecalMat = makeCanvasDecal('decal_chalkboard_menu', (ctx, w, h) => {
        ctx.fillStyle = '#24292E';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#E8DFCF';
        ctx.lineWidth = 5;
        ctx.strokeRect(12, 12, w - 24, h - 24);
        ctx.fillStyle = '#FFE4A3';
        ctx.textAlign = 'center';
        ctx.font = 'bold 30px Georgia, serif';
        ctx.fillText('CAFE MENU', w * 0.5, 58, w - 44);
        ctx.fillStyle = '#F7F3EA';
        ctx.font = '600 22px sans-serif';
        ctx.fillText('Croissant  $3.50', w * 0.5, 114, w - 44);
        ctx.fillText('Berry Tart $4.50', w * 0.5, 158, w - 44);
        ctx.fillText('Cake Slice $5.00', w * 0.5, 202, w - 44);
    }, { width: 256, height: 256, roughness: 0.88, metalness: 0.0, transparent: false });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.parisian_oak;
        if (matByName.mat_case_wood) matByName.mat_case_wood.color.set(p.wood);
        if (matByName.mat_case_panel) matByName.mat_case_panel.color.set(p.panel);
        if (matByName.mat_case_marble) matByName.mat_case_marble.color.set(p.marble);
        if (matByName.mat_case_brass) matByName.mat_case_brass.color.set(p.brass);
        if (matByName.mat_case_steel) matByName.mat_case_steel.color.set(p.steel);
        if (matByName.mat_case_dark) matByName.mat_case_dark.color.set(p.dark);
        if (matByName.mat_case_glass) matByName.mat_case_glass.color.set(p.glass);
        if (matByName.mat_pastry_berry) matByName.mat_pastry_berry.color.set(p.berry);
        if (matByName.mat_pastry_choc) matByName.mat_pastry_choc.color.set(p.glaze);
        if (matByName.mat_case_led) {
            matByName.mat_case_led.color.set(p.led);
            setDayEmissive(matByName.mat_case_led, p.led, 0.28);
            setNightEmissive(matByName.mat_case_led, p.led, 1.65);
        }
    });

    // --- 1. LOWER COUNTER BASE & PLINTH ---
    const plinth = markNamedPart(makeMesh('case_plinth_base', makeRoundedBox(L.caseW - 0.08 * S, L.plinthH, L.caseD - 0.08 * S, 0.012 * S, 1, 2.5), matDark));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const footGeo = makeLatheProfile([[0, 0], [0.028 * S, 0], [0.032 * S, 0.014 * S], [0.022 * S, 0.038 * S], [0.026 * S, 0.056 * S], [0, 0.056 * S]], 10);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const ft = makeMesh(`case_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matBrass);
            ft.position.set(sx * (L.caseW * 0.5 - 0.08 * S), 0, sz * (L.caseD * 0.5 - 0.08 * S));
            animGroup.add(ft);
        }
    }
    footGeo.dispose();

    const bodyH = L.baseH - L.plinthH + 0.012 * S;
    const bodyCenterY = L.plinthH - 0.012 * S + bodyH * 0.5;
    const cabinetBody = markNamedPart(makeMesh('case_cabinet_body', makeRoundedBox(L.caseW, bodyH, L.caseD, 0.020 * S, 2, smoothVal), matWood));
    cabinetBody.position.set(0, bodyCenterY, 0);
    animGroup.add(cabinetBody);

    // Front wainscoting panels (+Z)
    const bayCount = widthSpan >= 1.55 ? 3 : 2;
    const bayGap = 0.045 * S;
    const bayMarginX = 0.075 * S;
    const bayW = (L.caseW - bayMarginX * 2 - bayGap * (bayCount - 1)) / bayCount;
    const bayH = bodyH * 0.54;
    const bayY = L.plinthH + bayH * 0.5 + 0.045 * S;
    const bayGeo = makeRecessedPanel(bayW, bayH, 0.028 * S, 0.032 * S, 0.014 * S, 0.005 * S, { upAxis: '+z' });
    for (let i = 0; i < bayCount; i++) {
        const bx = -L.caseW * 0.5 + bayMarginX + bayW * 0.5 + i * (bayW + bayGap);
        const bayMesh = makeMesh(`case_front_wainscot_${i + 1}`, bayGeo, matPanel);
        bayMesh.position.set(bx, bayY, L.caseD * 0.5 + 0.004 * S);
        animGroup.add(bayMesh);
    }
    bayGeo.dispose();

    // Side recessed panels (+/-X)
    const sideBayGeo = makeRecessedPanel(0.026 * S, bodyH * 0.68, L.caseD - 0.16 * S, 0.034 * S, 0.012 * S, 0.005 * S, { upAxis: '+x' });
    for (const sgn of [-1, 1]) {
        const sidePanel = makeMesh(`case_side_panel_${sgn > 0 ? 'l' : 'r'}`, sideBayGeo, matPanel);
        sidePanel.position.set(sgn * (L.caseW * 0.5 + 0.003 * S), bodyCenterY, 0);
        if (sgn < 0) sidePanel.rotation.y = Math.PI;
        animGroup.add(sidePanel);
    }
    sideBayGeo.dispose();

    // Front brass brand plaque mounted cleanly above wainscoting on upper fascia
    const plaqueW = Math.min(0.46, widthSpan * 0.34) * S;
    const plaqueH = 0.145 * S;
    const plaqueFrame = markNamedPart(makeMesh('case_brand_plaque', bakeConvexEdgeHighlight(makeRoundedBox(plaqueW, plaqueH, 0.024 * S, 0.008 * S, 2, 2.5)), matBrass));
    mountOnBounds(plaqueFrame, cabinetBody, '+z', 0.004 * S, [0, bodyH * 0.31, 0], animGroup);
    mountSurfaceDecal('decal_brand_face', plaqueFrame, plaqueDecalMat, [plaqueW * 0.88, plaqueH * 0.82], {
        face: '+z', surfaceOffset: 0.0045, parent: animGroup
    });

    // Brass corner bump strips on lower cabinet
    for (const sx of [-1, 1]) {
        const bumper = makeMesh(`case_corner_guard_${sx > 0 ? 'l' : 'r'}`, makeRoundedBox(0.026 * S, bodyH - 0.04 * S, 0.026 * S, 0.007 * S, 1, 2.5), matBrass);
        bumper.position.set(sx * (L.caseW * 0.5 - 0.006 * S), bodyCenterY, L.caseD * 0.5 - 0.006 * S);
        animGroup.add(bumper);
    }

    // --- 2. REAR CHILLER CONSOLE & BARISTA DRAWER (-Z BASE FACE) ---
    const ventW = L.caseW * 0.44;
    const ventH = bodyH * 0.62;
    const ventX = -L.caseW * 0.22;
    const chillerBay = markNamedPart(makeMesh('case_rear_chiller_bay', makeRecessedPanel(ventW, ventH, 0.036 * S, 0.024 * S, 0.020 * S, 0.005 * S, { upAxis: '-z' }), matSteel));
    chillerBay.position.set(ventX, bodyCenterY - 0.02 * S, -L.caseD * 0.5 - 0.003 * S);
    animGroup.add(chillerBay);

    const louverGeo = makeRoundedBox(ventW - 0.07 * S, 0.014 * S, 0.018 * S, 0.004 * S, 1, 2.5);
    for (let i = 0; i < 6; i++) {
        const ly = bodyCenterY - 0.02 * S - ventH * 0.32 + i * (ventH * 0.125);
        const slat = makeMesh(`case_chiller_louver_${i + 1}`, louverGeo, matDark);
        slat.position.set(ventX, ly, -L.caseD * 0.5 - 0.006 * S);
        slat.rotation.x = 0.32;
        animGroup.add(slat);
    }
    louverGeo.dispose();

    const thermoBox = makeMesh('case_rear_thermostat', makeRoundedBox(0.14 * S, 0.095 * S, 0.026 * S, 0.006 * S, 1, 2.5), matDark);
    thermoBox.position.set(L.caseW * 0.24, bodyCenterY + bodyH * 0.26, -L.caseD * 0.5 - 0.006 * S);
    animGroup.add(thermoBox);
    mountSurfaceDecal('decal_thermo_screen', thermoBox, thermoDecalMat, [0.116 * S, 0.072 * S], {
        face: '-z', surfaceOffset: 0.0045, parent: animGroup
    });

    // Rear barista utensil drawer (prismatic_slide outward toward -Z)
    const drawerX = L.caseW * 0.24;
    const drawerY = bodyCenterY - bodyH * 0.14;
    const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_barista_pivot', animGroup, [drawerX, drawerY, -L.caseD * 0.5], {
        role: 'drawer_slide', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [-L.drawerStroke, 0] }, defaultOpenRatio: openAmount
    }));
    const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_barista_offset', { pos: [0, 0, -openAmount * L.drawerStroke * 0.65] });
    const drawerBox = markNamedPart(makeMesh('case_barista_drawer_box', makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.018 * S, L.drawerH * 0.72, 0.005 * S, { upAxis: '+y' }), matSteel));
    drawerBox.position.set(0, 0, L.drawerD * 0.5 - 0.012 * S);
    const drawerFront = makeMesh('case_barista_drawer_front', bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.02 * S, L.drawerH + 0.016 * S, 0.024 * S, 0.007 * S, 2, 2.5)), matPanel);
    drawerFront.position.set(0, 0, -0.010 * S);
    const drawerPull = makeMesh('case_barista_drawer_pull', bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.020 * S, 0.024 * S, 0.005 * S, 1, 2.5)), matBrass);
    drawerPull.position.set(0, 0, -0.028 * S);
    drawerOff.add(drawerBox, drawerFront, drawerPull);

    // --- 3. MARBLE COUNTER DECK & DISPLAY FLOOR ---
    const counterDeck = markNamedPart(makeMesh('case_marble_deck', bakeConvexEdgeHighlight(makeRoundedBox(L.caseW + 0.045 * S, L.deckThick, L.caseD + 0.045 * S, 0.014 * S, 2, smoothVal)), matMarble));
    counterDeck.position.set(0, L.baseH + L.deckThick * 0.5, 0);
    animGroup.add(counterDeck);

    const chillFloor = makeMesh('case_chill_floor_tray', makeRoundedBox(L.caseW - 0.09 * S, 0.014 * S, L.caseD - 0.10 * S, 0.005 * S, 1, 2.5), matSteel);
    chillFloor.position.set(0, deckTopY + 0.007 * S, 0);
    animGroup.add(chillFloor);

    // --- 4. UPPER GLASS VITRINE & BRASS FRAME ---
    const frameHalfW = L.caseW * 0.5 - 0.022 * S;
    const frontBotZ = L.caseD * 0.5 - 0.024 * S;
    const frontTopZ = frontBotZ - L.frontSlopeZ;
    const rearZ = -L.caseD * 0.5 + 0.024 * S;
    const slopeDx = frontBotZ - frontTopZ;
    const frontGlassLen = Math.hypot(L.vitrineH, slopeDx);
    const frontSlopeAngle = Math.atan2(slopeDx, L.vitrineH);

    // 4 Corner mullions (front two angled along showcase slope, rear two vertical)
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const mx = sgn * frameHalfW;
        makeStrutBetween(`case_front_post_${tag}`, [mx, deckTopY, frontBotZ], [mx, vitrineTopY, frontTopZ], L.mullionW * 0.52, matBrass, { parent: animGroup, embed: 0.016 * S, radialSeg: 8 });
        makeStrutBetween(`case_rear_post_${tag}`, [mx, deckTopY, rearZ], [mx, vitrineTopY, rearZ], L.mullionW * 0.56, matBrass, { parent: animGroup, embed: 0.016 * S, radialSeg: 8 });
        makeStrutBetween(`case_side_top_rail_${tag}`, [mx, vitrineTopY - 0.010 * S, rearZ], [mx, vitrineTopY - 0.010 * S, frontTopZ], L.mullionW * 0.44, matBrass, { parent: animGroup, embed: 0.014 * S, radialSeg: 8 });
        makeStrutBetween(`case_side_bot_rail_${tag}`, [mx, deckTopY + 0.012 * S, rearZ], [mx, deckTopY + 0.012 * S, frontBotZ], L.mullionW * 0.44, matBrass, { parent: animGroup, embed: 0.014 * S, radialSeg: 8 });
    }

    // Horizontal brass glazing channels (front bottom, front top, rear top)
    const frontBotChannel = makeMesh('case_front_bot_channel', makeRoundedBox(frameHalfW * 2 + 0.02 * S, 0.028 * S, 0.032 * S, 0.007 * S, 1, 2.5), matBrass);
    frontBotChannel.position.set(0, deckTopY + 0.014 * S, frontBotZ);
    const frontTopChannel = makeMesh('case_front_top_channel', makeRoundedBox(frameHalfW * 2 + 0.02 * S, 0.030 * S, 0.034 * S, 0.007 * S, 1, 2.5), matBrass);
    frontTopChannel.position.set(0, vitrineTopY - 0.008 * S, frontTopZ);
    const rearTopHeader = makeMesh('case_rear_top_header', makeRoundedBox(frameHalfW * 2 + 0.02 * S, 0.032 * S, 0.036 * S, 0.007 * S, 1, 2.5), matBrass);
    rearTopHeader.position.set(0, vitrineTopY - 0.008 * S, rearZ);
    animGroup.add(frontBotChannel, frontTopChannel, rearTopHeader);

    // Top canopy serving deck
    const topDeckD = (frontTopZ - rearZ) + 0.05 * S;
    const topDeckZ = (frontTopZ + rearZ) * 0.5;
    const topDeck = markNamedPart(makeMesh('case_top_canopy_deck', bakeConvexEdgeHighlight(makeRoundedBox(L.caseW - 0.01 * S, L.topDeckThick, topDeckD, 0.010 * S, 2, 2.5)), matBrass));
    topDeck.position.set(0, vitrineTopY + L.topDeckThick * 0.5, topDeckZ);
    const topGlassInlay = makeMesh('case_top_glass_inlay', makeRoundedBox(L.caseW - 0.09 * S, 0.010 * S, topDeckD - 0.07 * S, 0.003 * S, 1, 2.5), matMarble);
    topGlassInlay.position.set(0, totalTopY + 0.002 * S, topDeckZ);
    animGroup.add(topDeck, topGlassInlay);

    // Top ceiling warm LED bar
    const topLedBar = makeMesh('case_top_led_strip', makeRoundedBox(L.caseW - 0.14 * S, 0.014 * S, 0.024 * S, 0.004 * S, 1, 2.5), matLed, false);
    topLedBar.position.set(0, vitrineTopY - 0.012 * S, frontTopZ - 0.045 * S);
    animGroup.add(topLedBar);

    // Slanted panoramic front glass (+Z)
    const frontGlass = markNamedPart(makeMesh('case_front_glass', makeRoundedBox(frameHalfW * 2 - 0.024 * S, frontGlassLen - 0.022 * S, 0.010 * S, 0.002 * S, 1, 2.5), matGlass, false));
    frontGlass.position.set(0, deckTopY + L.vitrineH * 0.5, (frontBotZ + frontTopZ) * 0.5);
    frontGlass.rotation.x = -frontSlopeAngle;
    animGroup.add(frontGlass);

    // Side glass panels (+/-X, inset slightly inside brass rails)
    const sideGlassD = (frontTopZ - rearZ) - 0.02 * S;
    const sideGlassZ = (frontTopZ + rearZ) * 0.5;
    for (const sgn of [-1, 1]) {
        const sGlass = makeMesh(`case_side_glass_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.010 * S, L.vitrineH - 0.036 * S, sideGlassD, 0.002 * S, 1, 2.5), matGlass, false);
        sGlass.position.set(sgn * (frameHalfW - 0.002 * S), deckTopY + L.vitrineH * 0.5, sideGlassZ);
        animGroup.add(sGlass);
    }

    // --- 5. OUTWARD-SWINGING REAR SERVICE DOORS (-Z FACE) ---
    const doorAreaW = frameHalfW * 2 - L.mullionW * 1.1;
    const doorW = (doorAreaW - L.doorGap) * 0.5;
    const doorH = L.vitrineH - 0.044 * S;
    const doorMidY = deckTopY + L.vitrineH * 0.5;
    const maxOpenRad = THREE.MathUtils.degToRad(105);
    const openRad = openAmount * maxOpenRad;

    for (const sgn of [-1, 1]) {
        const isLeft = sgn > 0;
        const tag = isLeft ? 'l' : 'r';
        const hingeX = sgn * (doorAreaW * 0.5);
        // Right-hand rule on -Z face: +X hinge leaf extends -X, so negative Y rotation swings OUTWARD (-Z);
        // -X hinge leaf extends +X, so positive Y rotation swings OUTWARD (-Z).
        const limitsY = isLeft ? [-105, 0] : [0, 105];
        const previewRotY = isLeft ? -openRad : openRad;

        const doorPivot = markNamedPart(mountPivotAtLocal(`door_${tag}_pivot`, animGroup, [hingeX, doorMidY, rearZ - 0.004 * S], {
            role: 'rear_service_door', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
            limitsDeg: { y: limitsY }, defaultOpenRatio: openAmount
        }));
        const doorOff = makeOffsetGroup(doorPivot, `door_${tag}_offset`, { rot: [0, previewRotY, 0] });
        const leafCenterX = -sgn * (doorW * 0.5);

        const doorFrame = markNamedPart(makeMesh(`case_door_frame_${tag}`, makeRecessedPanel(doorW, doorH, 0.022 * S, 0.026 * S, 0.012 * S, 0.004 * S, { omitBack: true, upAxis: '-z' }), matBrass));
        doorFrame.position.set(leafCenterX, 0, 0);
        const doorGlass = makeMesh(`case_door_glass_${tag}`, makeRoundedBox(doorW - 0.044 * S, doorH - 0.044 * S, 0.008 * S, 0.002 * S, 1, 2.5), matGlass, false);
        doorGlass.position.set(leafCenterX, 0, 0);
        const doorHandle = makeMesh(`case_door_handle_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.13 * S, 0.026 * S, 0.006 * S, 1, 2.5)), matBrass);
        doorHandle.position.set(-sgn * (doorW - 0.036 * S), 0, -0.022 * S);

        for (const hy of [-doorH * 0.34, doorH * 0.34]) {
            const knuckle = makeMesh(`case_door_hinge_${tag}_${hy > 0 ? 't' : 'b'}`, makeRoundedBox(0.016 * S, 0.034 * S, 0.018 * S, 0.004 * S, 1, 2.5), matSteel);
            knuckle.position.set(-sgn * 0.008 * S, hy, -0.008 * S);
            doorOff.add(knuckle);
        }
        doorOff.add(doorFrame, doorGlass, doorHandle);
    }

    // --- 6. INTERIOR DISPLAY SHELVES & SCULPTED PASTRIES ---
    const innerW = frameHalfW * 2 - 0.09 * S;
    const shelfCount = L.shelfTiers;

    const buildCroissant = (name, x, y, z, yaw) => {
        const pts = [
            [-0.048 * S, 0.012 * S, -0.012 * S],
            [-0.024 * S, 0.022 * S, 0.014 * S],
            [0, 0.026 * S, 0.020 * S],
            [0.024 * S, 0.022 * S, 0.014 * S],
            [0.048 * S, 0.012 * S, -0.012 * S]
        ];
        const geo = makeTaperedTube(pts, [0.007 * S, 0.018 * S, 0.024 * S, 0.018 * S, 0.007 * S], 10, 7, { capEnds: true });
        const mesh = makeMesh(name, geo, matPastry);
        mesh.position.set(x, y, z);
        mesh.rotation.y = yaw;
        animGroup.add(mesh);
    };

    const buildCake = (name, x, y, z) => {
        const standGeo = makeLatheProfile([[0, 0], [0.055 * S, 0], [0.055 * S, 0.008 * S], [0.018 * S, 0.016 * S], [0.018 * S, 0.044 * S], [0.095 * S, 0.048 * S], [0.095 * S, 0.056 * S], [0, 0.056 * S]], 12);
        const stand = makeMesh(`${name}_stand`, standGeo, matCream);
        stand.position.set(x, y, z);
        const spongeGeo = makeLatheProfile([[0, 0], [0.082 * S, 0], [0.084 * S, 0.068 * S], [0.076 * S, 0.074 * S], [0, 0.074 * S]], 12);
        const sponge = makeMesh(`${name}_sponge`, spongeGeo, matCream);
        sponge.position.set(x, y + 0.054 * S, z);
        const icingGeo = makeLatheProfile([[0, 0], [0.085 * S, 0], [0.086 * S, 0.018 * S], [0.074 * S, 0.022 * S], [0, 0.022 * S]], 12);
        const icing = makeMesh(`${name}_icing`, icingGeo, matBerry);
        icing.position.set(x, y + 0.114 * S, z);
        const berry = makeMesh(`${name}_berry`, new THREE.SphereGeometry(0.018 * S, 8, 6), matBerry);
        berry.position.set(x, y + 0.146 * S, z);
        berry.scale.set(1.0, 1.25, 1.0);
        animGroup.add(stand, sponge, icing, berry);
        standGeo.dispose(); spongeGeo.dispose(); icingGeo.dispose();
    };

    const buildTart = (name, x, y, z, useChoc) => {
        const shellGeo = makeLatheProfile([[0, 0], [0.036 * S, 0], [0.044 * S, 0.024 * S], [0.038 * S, 0.026 * S], [0, 0.018 * S]], 10);
        const shell = makeMesh(`${name}_shell`, shellGeo, matCrust);
        shell.position.set(x, y, z);
        const fill = makeMesh(`${name}_fill`, new THREE.SphereGeometry(0.034 * S, 8, 6), useChoc ? matChoc : matBerry);
        fill.position.set(x, y + 0.024 * S, z);
        fill.scale.set(1.0, 0.42, 1.0);
        animGroup.add(shell, fill);
        shellGeo.dispose();
    };

    // Bottom deck pastry trays (always populated)
    const trayY = deckTopY + 0.014 * S;
    const bottomTrayCount = widthSpan >= 1.55 ? 3 : 2;
    const trayW = (innerW - 0.08 * S) / bottomTrayCount - 0.03 * S;
    const trayD = L.caseD - 0.24 * S;
    const trayGeo = makeRoundedBox(trayW, 0.014 * S, trayD, 0.005 * S, 1, 2.5);
    for (let t = 0; t < bottomTrayCount; t++) {
        const tx = -innerW * 0.5 + 0.04 * S + (t + 0.5) * ((innerW - 0.08 * S) / bottomTrayCount);
        const tray = makeMesh(`case_bottom_tray_${t + 1}`, trayGeo, matCream);
        tray.position.set(tx, trayY + 0.007 * S, 0.02 * S);
        animGroup.add(tray);

        if (t === 0) {
            buildCake('pastry_hero_cake', tx, trayY + 0.013 * S, 0.02 * S);
        } else if (t === 1) {
            for (let c = 0; c < 3; c++) {
                buildCroissant(`pastry_croissant_b_${c + 1}`, tx + (c - 1) * (trayW * 0.28), trayY + 0.013 * S, 0.04 * S + (c % 2) * -0.05 * S, (rand() - 0.5) * 0.22);
            }
        } else {
            for (let k = 0; k < 3; k++) {
                buildTart(`pastry_tart_b_${k + 1}`, tx + (k - 1) * (trayW * 0.28), trayY + 0.013 * S, 0.02 * S, k % 2 === 0);
            }
        }
    }
    trayGeo.dispose();

    // Elevated glass shelves (`shelfTiers` = 1..3 adds 1..2 suspended glass shelves above the base deck)
    const upperShelves = Math.max(0, shelfCount - 1);
    for (let s = 0; s < upperShelves; s++) {
        const frac = (s + 1) / (upperShelves + 1);
        const sy = deckTopY + L.vitrineH * (0.20 + frac * 0.62);
        const localFrontZ = frontBotZ - L.frontSlopeZ * (0.20 + frac * 0.62) - 0.04 * S;
        const shelfD = Math.max(0.24 * S, (localFrontZ - rearZ) - 0.06 * S);
        const shelfZ = (localFrontZ + rearZ + 0.02 * S) * 0.5;

        const shelfGlass = markNamedPart(makeMesh(`case_glass_shelf_${s + 1}`, makeRoundedBox(innerW, 0.012 * S, shelfD, 0.003 * S, 1, 2.5), matGlass, false));
        shelfGlass.position.set(0, sy, shelfZ);
        const shelfLed = makeMesh(`case_shelf_led_${s + 1}`, makeRoundedBox(innerW - 0.08 * S, 0.010 * S, 0.014 * S, 0.003 * S, 1, 2.5), matLed, false);
        shelfLed.position.set(0, sy - 0.010 * S, shelfZ + shelfD * 0.5 - 0.022 * S);
        animGroup.add(shelfGlass, shelfLed);

        for (const sgn of [-1, 1]) {
            const bx = sgn * (frameHalfW - 0.025 * S);
            const bracket = makeMesh(`case_shelf_bracket_${s + 1}_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.018 * S, 0.022 * S, shelfD * 0.85, 0.004 * S, 1, 2.5), matBrass);
            bracket.position.set(bx, sy - 0.014 * S, shelfZ);
            animGroup.add(bracket);
        }

        const itemCount = Math.max(3, Math.round(widthSpan * 2.6));
        for (let idx = 0; idx < itemCount; idx++) {
            const ix = -innerW * 0.38 + (idx / Math.max(1, itemCount - 1)) * (innerW * 0.76);
            if ((s + idx) % 2 === 0) {
                buildCroissant(`pastry_shelf_${s + 1}_c_${idx + 1}`, ix, sy + 0.006 * S, shelfZ, (rand() - 0.5) * 0.25);
            } else {
                buildTart(`pastry_shelf_${s + 1}_t_${idx + 1}`, ix, sy + 0.006 * S, shelfZ, idx % 2 === 0);
            }
        }
    }

    // --- 7. COUNTERTOP CHALKBOARD SIGN & TONGS CADDY (OPTIONAL STRUCTURE) ---
    if (L.hasChalkboardSign) {
        const signX = L.caseW * 0.30;
        const signZ = topDeckZ;
        const signBase = makeMesh('case_sign_base', makeRoundedBox(0.24 * S, 0.024 * S, 0.095 * S, 0.008 * S, 1, 2.5), matWood);
        signBase.position.set(signX, totalTopY + 0.012 * S, signZ);
        const signBoard = markNamedPart(makeMesh('case_chalkboard_frame', makeRoundedBox(0.22 * S, 0.26 * S, 0.022 * S, 0.007 * S, 2, 2.5), matWood));
        signBoard.position.set(signX, totalTopY + 0.145 * S, signZ - 0.006 * S);
        signBoard.rotation.set(-0.14, -0.18, 0);
        animGroup.add(signBase, signBoard);
        mountSurfaceDecal('decal_chalkboard_face', signBoard, chalkDecalMat, [0.185 * S, 0.22 * S], {
            face: '+z', surfaceOffset: 0.0045, parent: animGroup
        });

        const caddyX = -L.caseW * 0.32;
        const caddyGeo = makeLatheProfile([[0, 0], [0.044 * S, 0], [0.052 * S, 0.11 * S], [0.046 * S, 0.115 * S], [0.038 * S, 0.018 * S], [0, 0.018 * S]], 12);
        const caddy = makeMesh('case_tongs_caddy', caddyGeo, matCream);
        caddy.position.set(caddyX, totalTopY + 0.002 * S, topDeckZ - 0.02 * S);
        animGroup.add(caddy);
        caddyGeo.dispose();

        makeStrutBetween('case_tongs_arm_1', [caddyX - 0.008 * S, totalTopY + 0.03 * S, topDeckZ - 0.02 * S], [caddyX - 0.024 * S, totalTopY + 0.17 * S, topDeckZ - 0.01 * S], 0.005 * S, matBrass, { parent: animGroup, radialSeg: 6 });
        makeStrutBetween('case_tongs_arm_2', [caddyX + 0.008 * S, totalTopY + 0.03 * S, topDeckZ - 0.02 * S], [caddyX + 0.022 * S, totalTopY + 0.17 * S, topDeckZ - 0.01 * S], 0.005 * S, matBrass, { parent: animGroup, radialSeg: 6 });
    }

    // --- 8. SOCKETS & ANALYTICAL COLLIDERS ---
    addSocket('top_stack', animGroup, [0, totalTopY + 0.006 * S, topDeckZ], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('interior_socket', animGroup, [0, deckTopY + 0.024 * S, 0], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    addSocket('slot_1', animGroup, [-innerW * 0.28, deckTopY + 0.024 * S, 0.02 * S], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    addSocket('slot_2', animGroup, [0, deckTopY + 0.024 * S, 0.02 * S], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    addSocket('slot_3', animGroup, [innerW * 0.28, deckTopY + 0.024 * S, 0.02 * S], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });

    addAutoCollider([plinth, cabinetBody, counterDeck], { name: 'col_case_base', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider([frontGlass, topDeck, rearTopHeader], { name: 'col_case_vitrine', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}