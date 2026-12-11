// Asset: glass_coffee_table | Pack: interior | OpenPoly3D V1.0 Recipe
// Blueprint: Mid-century artisan glass coffee table with brass standoffs, recessed lower cubby,
// prismatic sliding storage drawer, rear slatted panel detail, and optional tabletop decor.

export const meta = {
    id: 'glass_coffee_table',
    name: 'Glass Coffee Table',
    pack: 'interior',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.85, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['coffee_table', 'openable_drawer', 'surface_placement'],
    sceneTags: ['coffee_table', 'glass', 'furniture', 'interior', 'living_room', 'wood', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'walnut_brass', options: ['walnut_brass', 'nordic_oak', 'obsidian_chrome'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        widthSpan: { type: 'number', group: 'proportion', default: 1.20, min: 0.95, max: 1.45, step: 0.10 },
        hasTableDecor: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Walnut & Brass Glass', values: { colorway: 'walnut_brass', accentColor: '', widthSpan: 1.20, hasTableDecor: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Nordic Minimal', values: { colorway: 'nordic_oak', accentColor: '', widthSpan: 0.95, hasTableDecor: false, openAmount: 0.0, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Grand Obsidian Lounge', values: { colorway: 'obsidian_chrome', accentColor: '', widthSpan: 1.45, hasTableDecor: true, openAmount: 0.8, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Evening Candle Lounge', values: { colorway: 'walnut_brass', accentColor: '#FF9E2C', widthSpan: 1.25, hasTableDecor: true, openAmount: 0.4, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Clean Nordic Glass', values: { colorway: 'nordic_oak', accentColor: '#00E5FF', widthSpan: 1.30, hasTableDecor: false, openAmount: 0.2, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['mid_century_lounge_sofa', 'artisan_floor_lamp', 'accent_ceramic_side_table', 'woven_living_room_rug'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['walnut_brass', 'nordic_oak', 'obsidian_chrome'], 'walnut_brass');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const widthSpan = clamp(options.widthSpan, 0.95, 1.45, 1.20);
    const hasTableDecor = options.hasTableDecor !== undefined ? Boolean(options.hasTableDecor) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, widthSpan, hasTableDecor, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        walnut_brass: {
            wood: '#7B4E2A', woodDark: '#5A371C', trim: '#D4A24C', frame: '#323842',
            glass: '#A8DFF5', liner: '#3E5B52', ceramic: '#F4EDE1', book: '#C93B4B',
            bookAlt: '#2F6FD6', basket: '#C79F6B', glow: '#FF9E2C'
        },
        nordic_oak: {
            wood: '#D6B588', woodDark: '#B38D5D', trim: '#C2CDD8', frame: '#4E5766',
            glass: '#BCEAF8', liner: '#4B6B8A', ceramic: '#FFF8EE', book: '#3B8C5A',
            bookAlt: '#E2A43B', basket: '#DFC59B', glow: '#FFF0A8'
        },
        obsidian_chrome: {
            wood: '#3A404B', woodDark: '#262A32', trim: '#CBD5E0', frame: '#1F232B',
            glass: '#8EC6E6', liner: '#4A3C58', ceramic: '#E8EDF2', book: '#D4A24C',
            bookAlt: '#C93B4B', basket: '#6E7480', glow: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.walnut_brass;
    const glowHex = resolveHex(accentColor, pal.glow);

    const smoothVal = roleProfile.smoothness || 2.45;
    const tableW = widthSpan * S;
    const tableD = 0.66 * S;
    const tableH = 0.44 * S;
    const glassThick = 0.022 * S;
    const standoffH = 0.036 * S;
    const frameH = 0.044 * S;
    const shelfThick = 0.028 * S;
    const shelfY = 0.165 * S;
    const frameTopY = tableH - glassThick - standoffH;
    const bayBotY = shelfY + shelfThick * 0.5;
    const bayTopY = frameTopY - frameH;
    const bayH = bayTopY - bayBotY;
    const legInsetX = 0.085 * S;
    const legInsetZ = 0.075 * S;
    const innerSpanW = tableW - legInsetX * 2 - 0.056 * S;
    const innerSpanD = tableD - legInsetZ * 2 - 0.056 * S;

    const L = strictLayout({
        S, smoothVal, tableW, tableD, tableH,
        glassThick, standoffH, frameH, frameTopY,
        shelfThick, shelfY, bayBotY, bayTopY, bayH,
        legInsetX, legInsetZ, innerSpanW, innerSpanD,
        legH: frameTopY,
        rLegBot: 0.016 * S, rLegMid: 0.024 * S, rLegTop: 0.028 * S,
        rStandoff: 0.022 * S,
        drawerW: innerSpanW * 0.46,
        drawerH: bayH - 0.020 * S,
        drawerD: innerSpanD - 0.045 * S,
        drawerStroke: 0.28 * S
    });

    const matWood = makeMat('mat_table_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.72, metalness: 0.02, weathering: roleProfile.weatheringPreset
    });
    const matWoodDark = makeMat('mat_table_wood_dark', 'wood_natural', {
        color: pal.woodDark, roughness: 0.76, metalness: 0.02, weathering: roleProfile.weatheringPreset
    });
    const matTrim = makeMat('mat_table_trim', 'metal_hardware', {
        color: pal.trim, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matFrame = makeMat('mat_table_frame', 'metal_hardware', {
        color: pal.frame, roughness: 0.34, metalness: 0.50, hdrMetalness: 0.84
    });
    const matGlass = makeMat('mat_table_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.08, metalness: 0.14,
        transparent: true, opacity: 0.36, side: THREE.FrontSide, depthWrite: false,
        transparentLayer: 'outer', renderOrder: 6
    });
    const matLiner = makeMat('mat_table_liner', 'cloth_accent', {
        color: pal.liner, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matCeramic = makeMat('mat_table_ceramic', 'primary_surface', {
        color: pal.ceramic, roughness: 0.36, metalness: 0.04
    });
    const matBook = makeMat('mat_table_book', 'secondary_trim', {
        color: pal.book, roughness: 0.78, metalness: 0.02, microKind: 'leather'
    });
    const matBookAlt = makeMat('mat_table_book_alt', 'secondary_trim', {
        color: pal.bookAlt, roughness: 0.76, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matBasket = makeMat('mat_table_basket', 'secondary_trim', {
        color: pal.basket, roughness: 0.88, metalness: 0.02, microKind: 'woven_basket'
    });
    const matGlow = makeMat('mat_table_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.50 : 0.18,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.50, nightUseAccent: true
    });

    const matBookCoverDecal = makeCanvasDecal('mat_table_book_decal', (ctx, w, h) => {
        ctx.fillStyle = pal.ceramic;
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = pal.trim;
        ctx.lineWidth = 10;
        ctx.strokeRect(18, 18, w - 36, h - 36);
        ctx.fillStyle = pal.book;
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.44, w * 0.20, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = pal.frame;
        ctx.font = 'bold 26px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('MODERN FORM', w * 0.5, h * 0.80, w - 56);
    }, { width: 256, height: 256, roughness: 0.62, metalness: 0.02 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.walnut_brass;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_table_wood) matByName.mat_table_wood.color.set(p.wood);
        if (matByName.mat_table_wood_dark) matByName.mat_table_wood_dark.color.set(p.woodDark);
        if (matByName.mat_table_trim) matByName.mat_table_trim.color.set(p.trim);
        if (matByName.mat_table_frame) matByName.mat_table_frame.color.set(p.frame);
        if (matByName.mat_table_glass) matByName.mat_table_glass.color.set(p.glass);
        if (matByName.mat_table_liner) matByName.mat_table_liner.color.set(p.liner);
        if (matByName.mat_table_ceramic) matByName.mat_table_ceramic.color.set(p.ceramic);
        if (matByName.mat_table_book) matByName.mat_table_book.color.set(p.book);
        if (matByName.mat_table_book_alt) matByName.mat_table_book_alt.color.set(p.bookAlt);
        if (matByName.mat_table_basket) matByName.mat_table_basket.color.set(p.basket);
        if (matByName.mat_table_glow) {
            matByName.mat_table_glow.color.set(g);
            setDayEmissive(matByName.mat_table_glow, g, 0.18);
            setNightEmissive(matByName.mat_table_glow, g, 1.50);
        }
    });

    // 1. Tempered Glass Tabletop + Sculpted Brass Standoffs
    const glassTop = markNamedPart(makeMesh(
        'coffee_glass_top',
        makeRoundedBox(L.tableW, L.glassThick, L.tableD, 0.014 * S, 2, 2.6),
        matGlass,
        false
    ));
    glassTop.position.set(0, L.tableH - L.glassThick * 0.5, 0);
    animGroup.add(glassTop);

    // 2. Turned Tapered Legs, Brass Ferrules, Corner Brackets & Standoff Pucks
    const legGeo = makeLatheProfile([
        [0, 0.004 * S],
        [L.rLegBot, 0.004 * S],
        [L.rLegMid, L.shelfY],
        [L.rLegTop, L.legH],
        [0, L.legH]
    ], 12);
    const ferruleGeo = makeLatheProfile([
        [0, 0],
        [L.rLegBot + 0.005 * S, 0],
        [L.rLegBot + 0.006 * S, 0.052 * S],
        [0, 0.052 * S]
    ], 12);
    const standoffGeo = makeLatheProfile([
        [0, -0.012 * S],
        [L.rStandoff * 0.72, -0.012 * S],
        [L.rStandoff * 0.72, 0.006 * S],
        [L.rStandoff, 0.010 * S],
        [L.rStandoff * 0.85, L.standoffH - 0.005 * S],
        [L.rStandoff * 1.15, L.standoffH + 0.002 * S],
        [0, L.standoffH + 0.002 * S]
    ], 14);
    const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, L.frameH + 0.010 * S, 0.068 * S, 0.008 * S, 2, L.smoothVal));

    const frameMidY = L.frameTopY - L.frameH * 0.5;
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const lx = sx * (L.tableW * 0.5 - L.legInsetX);
            const lz = sz * (L.tableD * 0.5 - L.legInsetZ);

            const leg = markNamedPart(makeMesh(`coffee_leg_${tag}`, legGeo, matWood));
            leg.position.set(lx, 0, lz);

            const ferrule = makeMesh(`coffee_ferrule_${tag}`, ferruleGeo, matTrim);
            ferrule.position.set(lx, 0, lz);

            const standoff = makeMesh(`coffee_standoff_${tag}`, standoffGeo, matTrim);
            standoff.position.set(lx, L.frameTopY, lz);

            const bracket = makeMesh(`coffee_corner_bracket_${tag}`, bracketGeo, matTrim);
            bracket.position.set(lx, frameMidY, lz);

            animGroup.add(leg, ferrule, standoff, bracket);
        }
    }
    legGeo.dispose();
    ferruleGeo.dispose();
    standoffGeo.dispose();
    bracketGeo.dispose();

    // 3. Upper Perimeter Apron Rails (Continuous Frame Bridging All 4 Legs)
    const railSpanX = L.tableW - L.legInsetX * 2 - 0.020 * S;
    const railSpanZ = L.tableD - L.legInsetZ * 2 - 0.020 * S;
    for (const sz of [-1, 1]) {
        const tag = sz > 0 ? 'front' : 'back';
        const rail = markNamedPart(makeMesh(
            `coffee_upper_rail_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(railSpanX, L.frameH, 0.036 * S, 0.008 * S, 2, L.smoothVal)),
            matWood
        ));
        rail.position.set(0, frameMidY, sz * (L.tableD * 0.5 - L.legInsetZ));
        animGroup.add(rail);
    }
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const rail = makeMesh(
            `coffee_upper_rail_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, L.frameH - 0.008 * S, railSpanZ, 0.007 * S, 2, L.smoothVal)),
            matWood
        );
        rail.position.set(sx * (L.tableW * 0.5 - L.legInsetX), frameMidY, 0);
        animGroup.add(rail);
    }

    // 4. Lower Storage Shelf, Side Panels, Center Divider & Recessed Rear Panel (Back-3/4 Polish)
    const lowerShelf = markNamedPart(makeMesh(
        'coffee_lower_shelf',
        bakeConvexEdgeHighlight(makeRoundedBox(L.tableW - L.legInsetX * 1.4, L.shelfThick, L.tableD - L.legInsetZ * 1.4, 0.010 * S, 2, L.smoothVal)),
        matWood
    ));
    lowerShelf.position.set(0, L.shelfY, 0);
    animGroup.add(lowerShelf);

    const bayMidY = (L.bayBotY + L.bayTopY) * 0.5;
    const sideWallW = 0.024 * S;
    const sideWallD = L.innerSpanD - 0.012 * S;
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const sideWall = makeMesh(
            `coffee_cubby_side_${tag}`,
            makeRoundedBox(sideWallW, L.bayH + 0.016 * S, sideWallD, 0.005 * S, 1, 2.5),
            matWoodDark
        );
        sideWall.position.set(sx * (L.innerSpanW * 0.5 + sideWallW * 0.5), bayMidY, 0);
        animGroup.add(sideWall);
    }

    const cubbyDivider = markNamedPart(makeMesh(
        'coffee_cubby_divider',
        makeRoundedBox(0.022 * S, L.bayH + 0.014 * S, sideWallD - 0.012 * S, 0.005 * S, 1, 2.5),
        matWoodDark
    ));
    cubbyDivider.position.set(0, bayMidY, 0);
    animGroup.add(cubbyDivider);

    const rearPanel = markNamedPart(makeMesh(
        'coffee_cubby_back_panel',
        makeRecessedPanel(L.innerSpanW + 0.02 * S, L.bayH + 0.014 * S, 0.026 * S, 0.022 * S, 0.012 * S, 0.005 * S),
        matWood
    ));
    rearPanel.rotation.y = Math.PI;
    rearPanel.position.set(0, bayMidY, -(L.innerSpanD * 0.5));
    animGroup.add(rearPanel);

    // Subtle localized under-shelf ambient LED accent strips (<= 10% emissive budget)
    for (const sz of [-1, 1]) {
        const ledStrip = makeMesh(
            `coffee_led_bar_${sz > 0 ? 'front' : 'back'}`,
            makeRoundedBox(L.innerSpanW * 0.72, 0.008 * S, 0.010 * S, 0.003 * S, 1, 2.6),
            matGlow,
            false
        );
        ledStrip.position.set(0, L.shelfY - L.shelfThick * 0.5 - 0.004 * S, sz * (L.innerSpanD * 0.42));
        animGroup.add(ledStrip);
    }

    // 5. Prismatic Sliding Storage Drawer (Right Bay: +X)
    const drawerCenterX = L.innerSpanW * 0.25 + 0.005 * S;
    const drawerPivot = markNamedPart(mountPivotAtLocal(
        'drawer_main_pivot',
        animGroup,
        [drawerCenterX, bayMidY, L.innerSpanD * 0.5],
        {
            role: 'drawer_slide',
            kind: 'prismatic_slide',
            axes: ['z'],
            limitsMeters: { z: [0, L.drawerStroke] },
            defaultOpenRatio: openAmount
        }
    ));
    const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_slide_offset', { pos: [0, 0, openAmount * L.drawerStroke] });

    const drawerBox = markNamedPart(makeMesh(
        'coffee_drawer_box',
        makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.018 * S, L.drawerH * 0.78, 0.005 * S, { upAxis: '+y' }),
        matWoodDark
    ));
    drawerBox.position.set(0, 0, -L.drawerD * 0.5);

    const drawerLiner = makeMesh(
        'coffee_drawer_liner',
        makeRoundedBox(L.drawerW - 0.044 * S, 0.006 * S, L.drawerD - 0.044 * S, 0.002 * S, 1, 2.5),
        matLiner
    );
    drawerLiner.position.set(0, -L.drawerH * 0.5 + 0.026 * S, -L.drawerD * 0.5);

    const drawerFront = markNamedPart(makeMesh(
        'coffee_drawer_front',
        bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.014 * S, L.drawerH + 0.008 * S, 0.022 * S, 0.007 * S, 2, L.smoothVal)),
        matWood
    ));
    drawerFront.position.set(0, 0, 0.006 * S);

    const drawerPull = markNamedPart(makeMesh(
        'coffee_drawer_pull',
        bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.018 * S, 0.022 * S, 0.006 * S, 1, 2.6)),
        matTrim
    ));
    drawerPull.position.set(0, 0, 0.024 * S);

    // Interior coaster stack inside the sliding drawer
    const coasterGeo = makeLatheProfile([[0, 0], [0.042 * S, 0], [0.042 * S, 0.007 * S], [0, 0.007 * S]], 12);
    for (let i = 0; i < 2; i++) {
        const coaster = makeMesh(`coffee_drawer_coaster_${i + 1}`, coasterGeo, i === 0 ? matTrim : matFrame);
        coaster.position.set(-L.drawerW * 0.22 + i * 0.006 * S, -L.drawerH * 0.5 + 0.029 * S + i * 0.0075 * S, -L.drawerD * 0.34);
        drawerOff.add(coaster);
    }
    coasterGeo.dispose();
    drawerOff.add(drawerBox, drawerLiner, drawerFront, drawerPull);

    // 6. Optional Tabletop & Lower Cubby Decor (hasTableDecor structure knob)
    if (hasTableDecor) {
        // Ceramic Serving Tray + Mug + Ambient Votive Candle on Left-Front Tabletop
        const trayX = -L.tableW * 0.21;
        const trayZ = 0.03 * S;
        const trayH = 0.024 * S;
        const tray = markNamedPart(makeMesh(
            'coffee_serving_tray',
            makeRecessedPanel(0.30 * S, trayH, 0.22 * S, 0.014 * S, 0.016 * S, 0.005 * S, { upAxis: '+y' }),
            matCeramic
        ));
        tray.position.set(trayX, L.tableH + trayH * 0.5 - 0.002 * S, trayZ);
        tray.rotation.y = (rand() - 0.5) * 0.08;
        animGroup.add(tray);

        const trayFloorY = L.tableH + 0.007 * S;
        const mugX = trayX - 0.055 * S;
        const mugZ = trayZ + 0.015 * S;
        const mugGeo = makeLatheProfile([
            [0, 0], [0.032 * S, 0], [0.038 * S, 0.015 * S], [0.038 * S, 0.082 * S],
            [0.031 * S, 0.082 * S], [0.030 * S, 0.018 * S], [0, 0.018 * S]
        ], 14);
        const mug = markNamedPart(makeMesh('coffee_ceramic_mug', mugGeo, matLiner));
        mug.position.set(mugX, trayFloorY, mugZ);
        mugGeo.dispose();

        const handleGeo = makeTaperedTube([
            [0.032 * S, 0.066 * S, 0],
            [0.056 * S, 0.064 * S, 0],
            [0.058 * S, 0.034 * S, 0],
            [0.032 * S, 0.026 * S, 0]
        ], 0.0065 * S, 10, 8);
        const mugHandle = makeMesh('coffee_mug_handle', handleGeo, matLiner);
        mugHandle.position.set(mugX, trayFloorY, mugZ);
        mugHandle.rotation.y = 0.4;
        animGroup.add(mug, mugHandle);

        // Ambient Votive Candle Holder + Glowing Wax Core
        const votiveX = trayX + 0.065 * S;
        const votiveZ = trayZ - 0.025 * S;
        const votiveGeo = makeLatheProfile([
            [0, 0], [0.032 * S, 0], [0.036 * S, 0.068 * S], [0.030 * S, 0.068 * S], [0.028 * S, 0.012 * S], [0, 0.012 * S]
        ], 12);
        const votiveCup = makeMesh('coffee_candle_votive', votiveGeo, matTrim);
        votiveCup.position.set(votiveX, trayFloorY, votiveZ);
        votiveGeo.dispose();

        const candleCoreGeo = makeLatheProfile([[0, 0], [0.024 * S, 0], [0.024 * S, 0.044 * S], [0.006 * S, 0.062 * S], [0, 0.066 * S]], 10);
        const candleCore = makeMesh('coffee_candle_glow', candleCoreGeo, matGlow, false);
        candleCore.position.set(votiveX, trayFloorY + 0.010 * S, votiveZ);
        candleCoreGeo.dispose();
        animGroup.add(votiveCup, candleCore);

        // Micro-Tilted Art Books + Cover Decal on Right-Rear Tabletop
        const bookX = L.tableW * 0.19;
        const bookZ = -0.05 * S;
        const bookBotH = 0.028 * S;
        const bookTopH = 0.022 * S;
        const bookBot = markNamedPart(makeMesh(
            'coffee_art_book_bottom',
            makeRoundedBox(0.28 * S, bookBotH, 0.22 * S, 0.005 * S, 1, 2.5),
            matBookAlt
        ));
        bookBot.position.set(bookX, L.tableH + bookBotH * 0.5 - 0.001 * S, bookZ);
        bookBot.rotation.y = -0.14 + (rand() - 0.5) * 0.04;

        const bookTop = markNamedPart(makeMesh(
            'coffee_art_book_top',
            makeRoundedBox(0.24 * S, bookTopH, 0.18 * S, 0.004 * S, 1, 2.5),
            matBook
        ));
        bookTop.position.set(bookX + 0.008 * S, L.tableH + bookBotH + bookTopH * 0.5 - 0.002 * S, bookZ + 0.006 * S);
        bookTop.rotation.y = 0.08 + (rand() - 0.5) * 0.04;
        animGroup.add(bookBot, bookTop);

        mountSurfaceDecal('coffee_book_cover_decal', bookTop, matBookCoverDecal, [0.19 * S, 0.14 * S], {
            face: '+y', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: animGroup
        });

        // Lower Open Cubby (Left Bay: -X) Woven Basket + Brass Gallery Rail (Visible Through Glass Top!)
        const cubbyCenterX = -L.innerSpanW * 0.25 - 0.005 * S;
        const basketW = Math.min(0.28 * S, L.innerSpanW * 0.36);
        const basketH = Math.min(0.11 * S, L.bayH * 0.72);
        const basketD = Math.min(0.32 * S, L.innerSpanD * 0.68);
        const basket = markNamedPart(makeMesh(
            'coffee_cubby_basket',
            makeRecessedPanel(basketW, basketH, basketD, 0.016 * S, basketH * 0.76, 0.006 * S, { upAxis: '+y' }),
            matBasket
        ));
        basket.position.set(cubbyCenterX, L.bayBotY + basketH * 0.5 - 0.002 * S, 0.01 * S);
        basket.rotation.y = (rand() - 0.5) * 0.06;
        animGroup.add(basket);

        makeStrutBetween(
            'coffee_cubby_brass_rail',
            [cubbyCenterX - L.innerSpanW * 0.20, L.bayBotY + 0.032 * S, L.innerSpanD * 0.44],
            [cubbyCenterX + L.innerSpanW * 0.20, L.bayBotY + 0.032 * S, L.innerSpanD * 0.44],
            0.006 * S,
            matTrim,
            { parent: animGroup, embed: 0.012 * S }
        );
    }

    // 7. Standard Sockets & Analytical Collider
    addSocket('tabletop_center', animGroup, [0, L.tableH, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('cup_slot', animGroup, [L.tableW * 0.24, L.tableH, L.tableD * 0.16], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('interior_socket', drawerOff, [0, -0.012 * S, -L.drawerD * 0.48], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    addAutoCollider(animGroup, { name: 'col_coffee_table_main', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}