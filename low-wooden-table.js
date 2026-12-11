// Asset: low_wooden_table | Pack: interior | OpenPoly3D V1.0 Recipe
// Blueprint: Low wooden artisan coffee/tea table with turned splayed legs, brass ferrules,
// sliding prismatic drawer, optional slatted lower shelf + woven basket, and tabletop tea/candle vignette.

export const meta = {
    id: 'low_wooden_table',
    name: 'Low Wooden Table',
    pack: 'interior',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.78, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['coffee_table', 'openable_drawer', 'surface_placement'],
    sceneTags: ['table', 'low_table', 'coffee_table', 'wooden', 'furniture', 'interior', 'cozy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'warm_oak', options: ['warm_oak', 'walnut_brass', 'nordic_birch'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        widthSpan: { type: 'number', group: 'proportion', default: 1.20, min: 0.95, max: 1.45, step: 0.10 },
        hasLowerShelf: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Warm Oak Coffee Table', values: { colorway: 'warm_oak', accentColor: '', widthSpan: 1.20, hasLowerShelf: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Birch Tea Table', values: { colorway: 'nordic_birch', accentColor: '', widthSpan: 0.95, hasLowerShelf: false, openAmount: 0.0, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Wide Walnut Open Drawer', values: { colorway: 'walnut_brass', accentColor: '', widthSpan: 1.45, hasLowerShelf: true, openAmount: 0.8, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Candlelit Evening Table', values: { colorway: 'walnut_brass', accentColor: '#FF9E2C', widthSpan: 1.25, hasLowerShelf: true, openAmount: 0.4, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Open-Frame Nordic Table', values: { colorway: 'nordic_birch', accentColor: '#56A846', widthSpan: 1.35, hasLowerShelf: false, openAmount: 0.2, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['floor_cushion_set', 'wooden_tea_tray', 'cozy_reading_armchair', 'ceramic_table_lamp'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, rand, strictLayout,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, mountOnBounds,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['warm_oak', 'walnut_brass', 'nordic_birch'], 'warm_oak');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const widthSpan = clamp(options.widthSpan, 0.95, 1.45, 1.20);
    const hasLowerShelf = options.hasLowerShelf !== undefined ? Boolean(options.hasLowerShelf) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, widthSpan, hasLowerShelf, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });
    const smooth = clamp(roleProfile.smoothness, 2.2, 2.55, 2.35);

    const PALETTES = {
        warm_oak: { wood: '#9C6B3F', woodDark: '#6E4726', brass: '#D4A24C', cloth: '#3B6E5C', basket: '#C79B63', ceramic: '#FFF6E5', leather: '#5A3A22', glow: '#FF9E2C' },
        walnut_brass: { wood: '#6B4226', woodDark: '#472B18', brass: '#DCA94F', cloth: '#8E3B46', basket: '#A97B48', ceramic: '#E8DFD1', leather: '#3F2718', glow: '#FF9E2C' },
        nordic_birch: { wood: '#D9BC92', woodDark: '#B38E5D', brass: '#B8C4D0', cloth: '#3A6EA5', basket: '#D1B382', ceramic: '#F7FAFC', leather: '#7A5434', glow: '#FFF0A8' }
    };
    const pal = PALETTES[colorway] || PALETTES.warm_oak;
    const glowHex = resolveHex(accentColor, pal.glow);

    const tableW = widthSpan * S;
    const tableH = 0.42 * S;
    const tableD = 0.68 * S;
    const topThick = 0.048 * S;
    const endCapW = 0.075 * S;
    const apronH = 0.112 * S;
    const apronY = tableH - topThick - apronH * 0.5 + 0.010 * S;
    const legInsetX = 0.088 * S;
    const legInsetZ = 0.088 * S;
    const drawerW = Math.min(0.44 * S, tableW * 0.38);
    const drawerH = 0.086 * S;
    const drawerD = tableD - 0.17 * S;
    const frontRailW = Math.max(0.06 * S, (tableW * 0.5 - legInsetX) - (drawerW * 0.5 + 0.014 * S));

    const L = strictLayout({
        S, tableW, tableH, tableD, topThick, endCapW, apronH, apronY,
        legH: tableH - topThick + 0.014 * S,
        legInsetX, legInsetZ,
        shelfY: 0.132 * S,
        drawerW, drawerH, drawerD,
        drawerStroke: 0.26 * S,
        frontRailW
    });

    const matWood = makeMat('mat_table_wood', 'wood_natural', { color: pal.wood, roughness: 0.72, metalness: 0.02, aoMode: 'warm' });
    const matWoodDark = makeMat('mat_table_wood_dark', 'wood_natural', { color: pal.woodDark, roughness: 0.76, metalness: 0.02, aoMode: 'warm' });
    const matBrass = makeMat('mat_table_brass', 'metal_hardware', { color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90 });
    const matCloth = makeMat('mat_table_cloth', 'cloth_accent', { color: pal.cloth, roughness: 0.88, metalness: 0.0, microKind: 'cloth_fold' });
    const matBasket = makeMat('mat_table_basket', 'secondary_trim', { color: pal.basket, roughness: 0.84, metalness: 0.02, microKind: 'woven_basket' });
    const matLeather = makeMat('mat_table_leather', 'secondary_trim', { color: pal.leather, roughness: 0.70, metalness: 0.03, microKind: 'leather' });
    const matCeramic = makeMat('mat_table_ceramic', 'primary_surface', { color: pal.ceramic, roughness: 0.28, metalness: 0.04 });
    const matGlass = makeMat('mat_table_glass', 'glass_clear', { color: '#DCEFF7', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.34, depthWrite: false });
    const matGlow = makeMat('mat_table_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.04,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.30,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.30,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    const matPlaqueDecal = makeCanvasDecal('mat_table_plaque_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = '#3B2512';
        ctx.lineWidth = 6;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = '#2B1A0C';
        ctx.font = 'bold 34px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('ARTISAN WOOD', w * 0.5, h * 0.38, w - 40);
        ctx.font = '600 22px sans-serif';
        ctx.fillText('NO. 104 · CRAFT', w * 0.5, h * 0.72, w - 40);
    }, { width: 256, height: 128, roughness: 0.34, metalness: 0.42 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.warm_oak;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_table_wood) matByName.mat_table_wood.color.set(p.wood);
        if (matByName.mat_table_wood_dark) matByName.mat_table_wood_dark.color.set(p.woodDark);
        if (matByName.mat_table_brass) matByName.mat_table_brass.color.set(p.brass);
        if (matByName.mat_table_cloth) matByName.mat_table_cloth.color.set(p.cloth);
        if (matByName.mat_table_basket) matByName.mat_table_basket.color.set(p.basket);
        if (matByName.mat_table_leather) matByName.mat_table_leather.color.set(p.leather);
        if (matByName.mat_table_ceramic) matByName.mat_table_ceramic.color.set(p.ceramic);
        if (matByName.mat_table_glow) {
            matByName.mat_table_glow.color.set(g);
            setDayEmissive(matByName.mat_table_glow, g, 0.30);
            setNightEmissive(matByName.mat_table_glow, g, 1.55);
        }
    });

    // Primary: Tabletop plank + contrasting breadboard end-caps
    const topCenterW = L.tableW - L.endCapW * 2;
    const topSlab = markNamedPart(makeMesh('table_top_slab', bakeConvexEdgeHighlight(makeRoundedBox(topCenterW, L.topThick, L.tableD, 0.018 * S, 2, smooth)), matWood));
    topSlab.position.set(0, L.tableH - L.topThick * 0.5, 0);
    animGroup.add(topSlab);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const cap = markNamedPart(makeMesh(`table_endcap_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(L.endCapW + 0.008 * S, L.topThick + 0.004 * S, L.tableD + 0.004 * S, 0.016 * S, 2, smooth)), matWoodDark));
        cap.position.set(sgn * (topCenterW * 0.5 + L.endCapW * 0.5 - 0.004 * S), L.tableH - L.topThick * 0.5, 0);
        animGroup.add(cap);
    }

    // Woven table runner
    const runner = markNamedPart(makeMesh('table_top_runner', makeRoundedBox(L.tableW * 0.36, 0.010 * S, L.tableD - 0.04 * S, 0.004 * S, 1, 2.5), matCloth));
    runner.position.set(-L.tableW * 0.08, L.tableH + 0.003 * S, 0);
    animGroup.add(runner);

    // Secondary: Recessed rear & side aprons + front drawer frame rails
    const apronBack = markNamedPart(makeMesh('table_apron_back', makeRecessedPanel(L.tableW - L.legInsetX * 2, L.apronH, 0.036 * S, 0.022 * S, 0.014 * S, 0.005 * S, { upAxis: '-z' }), matWood));
    apronBack.position.set(0, L.apronY, -L.tableD * 0.5 + L.legInsetZ);
    animGroup.add(apronBack);

    const plaqueFrame = makeMesh('table_maker_plaque', bakeConvexEdgeHighlight(makeRoundedBox(0.13 * S, 0.048 * S, 0.010 * S, 0.003 * S, 1, 2.5)), matBrass);
    mountOnBounds(plaqueFrame, apronBack, '-z', 0.002 * S, [0, 0, 0], animGroup);
    mountSurfaceDecal('table_maker_decal', plaqueFrame, matPlaqueDecal, [0.11 * S, 0.038 * S], { face: '-z', surfaceOffset: 0.0045 });

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const sideApron = makeMesh(`table_apron_side_${tag}`, makeRecessedPanel(0.036 * S, L.apronH, L.tableD - L.legInsetZ * 2, 0.022 * S, 0.014 * S, 0.005 * S, { upAxis: sgn > 0 ? '+x' : '-x' }), matWood);
        sideApron.position.set(sgn * (L.tableW * 0.5 - L.legInsetX), L.apronY, 0);
        animGroup.add(sideApron);

        const frontRail = makeMesh(`table_apron_front_${tag}`, makeRoundedBox(L.frontRailW, L.apronH, 0.036 * S, 0.007 * S, 1, smooth), matWood);
        frontRail.position.set(sgn * (L.drawerW * 0.5 + 0.014 * S + L.frontRailW * 0.5), L.apronY, L.tableD * 0.5 - L.legInsetZ);
        animGroup.add(frontRail);
    }

    const frontTopRail = makeMesh('table_apron_front_top', makeRoundedBox(L.drawerW + 0.04 * S, 0.022 * S, 0.036 * S, 0.005 * S, 1, smooth), matWoodDark);
    frontTopRail.position.set(0, L.apronY + L.apronH * 0.5 - 0.011 * S, L.tableD * 0.5 - L.legInsetZ);
    animGroup.add(frontTopRail);

    // Turned wooden legs, brass ferrules, and corner hardware brackets
    const legGeo = makeLatheProfile([[0, 0.016 * S], [0.019 * S, 0.016 * S], [0.022 * S, 0.06 * S], [0.032 * S, L.legH - 0.04 * S], [0.035 * S, L.legH], [0, L.legH]], 12);
    const ferruleGeo = makeLatheProfile([[0, 0], [0.021 * S, 0], [0.023 * S, 0.052 * S], [0.021 * S, 0.056 * S], [0, 0.056 * S]], 12);
    const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.064 * S, 0.046 * S, 0.064 * S, 0.008 * S, 1, 2.5));

    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const lx = sx * (L.tableW * 0.5 - L.legInsetX);
            const lz = sz * (L.tableD * 0.5 - L.legInsetZ);
            const leg = markNamedPart(makeMesh(`table_leg_${tag}`, legGeo, matWoodDark));
            leg.position.set(lx, 0, lz);
            const fer = makeMesh(`table_ferrule_${tag}`, ferruleGeo, matBrass);
            fer.position.set(lx, 0, lz);
            const brk = makeMesh(`table_corner_bracket_${tag}`, bracketGeo, matBrass);
            brk.position.set(lx, L.apronY + L.apronH * 0.22, lz);
            animGroup.add(leg, fer, brk);
        }
        const sxPos = sx * (L.tableW * 0.5 - L.legInsetX);
        makeStrutBetween(
            `table_stretcher_${sx > 0 ? 'l' : 'r'}`,
            [sxPos, L.shelfY, -L.tableD * 0.5 + L.legInsetZ],
            [sxPos, L.shelfY, L.tableD * 0.5 - L.legInsetZ],
            0.016 * S, matWoodDark, { parent: animGroup, embed: 0.015 * S }
        );
    }
    makeStrutBetween(
        'table_stretcher_back',
        [-L.tableW * 0.5 + L.legInsetX, L.shelfY, -L.tableD * 0.5 + L.legInsetZ],
        [L.tableW * 0.5 - L.legInsetX, L.shelfY, -L.tableD * 0.5 + L.legInsetZ],
        0.015 * S, matWoodDark, { parent: animGroup, embed: 0.015 * S }
    );
    legGeo.dispose();
    ferruleGeo.dispose();
    bracketGeo.dispose();

    // Articulated front storage drawer (prismatic_slide)
    const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_main_pivot', animGroup, [0, L.apronY - 0.006 * S, L.tableD * 0.5 - L.legInsetZ + 0.012 * S], {
        role: 'drawer_slide', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [0, L.drawerStroke] }, defaultOpenRatio: openAmount
    }));
    const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_slide_offset', { pos: [0, 0, openAmount * L.drawerStroke] });
    const drawerBox = markNamedPart(makeMesh('table_drawer_box', makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.018 * S, L.drawerH * 0.78, 0.005 * S, { upAxis: '+y' }), matWood));
    drawerBox.position.set(0, 0, -L.drawerD * 0.5);
    const drawerFront = makeMesh('table_drawer_front', bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.018 * S, L.drawerH + 0.010 * S, 0.022 * S, 0.007 * S, 2, smooth)), matWoodDark);
    drawerFront.position.set(0, 0, 0.008 * S);
    const drawerPull = makeMesh('table_drawer_pull', bakeConvexEdgeHighlight(makeRoundedBox(0.115 * S, 0.018 * S, 0.016 * S, 0.006 * S, 1, 2.5)), matBrass);
    drawerPull.position.set(0, 0, 0.032 * S);
    const drawerPostGeo = makeRoundedBox(0.012 * S, 0.012 * S, 0.022 * S, 0.003 * S, 1, 2.5);
    const drawerPostL = makeMesh('table_drawer_post_l', drawerPostGeo, matBrass);
    drawerPostL.position.set(0.042 * S, 0, 0.022 * S);
    const drawerPostR = makeMesh('table_drawer_post_r', drawerPostGeo, matBrass);
    drawerPostR.position.set(-0.042 * S, 0, 0.022 * S);
    drawerPostGeo.dispose();

    const drawerBook = makeMesh('table_drawer_journal', makeRoundedBox(0.16 * S, 0.024 * S, 0.22 * S, 0.005 * S, 1, 2.5), matLeather);
    drawerBook.position.set(-0.06 * S, -L.drawerH * 0.5 + 0.026 * S, -L.drawerD * 0.45);
    drawerBook.rotation.y = (rand() - 0.5) * 0.14;
    drawerOff.add(drawerBox, drawerFront, drawerPull, drawerPostL, drawerPostR, drawerBook);

    // Optional structure: Slatted lower shelf + cozy woven storage basket
    if (hasLowerShelf) {
        makeStrutBetween(
            'table_stretcher_front',
            [-L.tableW * 0.5 + L.legInsetX, L.shelfY, L.tableD * 0.5 - L.legInsetZ],
            [L.tableW * 0.5 - L.legInsetX, L.shelfY, L.tableD * 0.5 - L.legInsetZ],
            0.015 * S, matWoodDark, { parent: animGroup, embed: 0.015 * S }
        );
        const slatSpanW = L.tableW - L.legInsetX * 2 + 0.012 * S;
        const slatCount = 5;
        const slatD = 0.062 * S;
        const usableD = L.tableD - L.legInsetZ * 2 - 0.04 * S;
        const slatGeo = bakeConvexEdgeHighlight(makeRoundedBox(slatSpanW, 0.018 * S, slatD, 0.005 * S, 1, smooth));
        for (let i = 0; i < slatCount; i++) {
            const frac = slatCount > 1 ? i / (slatCount - 1) - 0.5 : 0;
            const slat = makeMesh(`table_shelf_slat_${i}`, slatGeo, matWood);
            slat.position.set(0, L.shelfY + 0.012 * S, frac * usableD);
            animGroup.add(slat);
        }
        slatGeo.dispose();

        const basketW = 0.28 * S, basketH = 0.105 * S, basketD = 0.24 * S;
        const basketX = -L.tableW * 0.20;
        const basketY = L.shelfY + 0.020 * S + basketH * 0.5;
        const basket = markNamedPart(makeMesh('table_woven_basket', makeRecessedPanel(basketW, basketH, basketD, 0.020 * S, basketH * 0.80, 0.007 * S, { upAxis: '+y' }), matBasket));
        basket.position.set(basketX, basketY, 0.02 * S);
        basket.rotation.y = 0.06;
        const handleGeo = makeRoundedBox(0.018 * S, 0.016 * S, 0.075 * S, 0.005 * S, 1, 2.5);
        for (const sgn of [-1, 1]) {
            const hMesh = makeMesh(`table_basket_handle_${sgn > 0 ? 'l' : 'r'}`, handleGeo, matLeather);
            hMesh.position.set(sgn * (basketW * 0.5 + 0.004 * S), basketH * 0.26, 0);
            basket.add(hMesh);
        }
        handleGeo.dispose();
        animGroup.add(basket);
    }

    // Tertiary: Tabletop artisan vignette (coasters, ceramic tea mug, brass-and-glass candle lantern)
    const coasterGeo = makeLatheProfile([[0, 0], [0.052 * S, 0], [0.054 * S, 0.008 * S], [0.048 * S, 0.010 * S], [0, 0.010 * S]], 12);
    const coaster1 = makeMesh('table_coaster_mug', coasterGeo, matWoodDark);
    coaster1.position.set(L.tableW * 0.24, L.tableH - 0.001 * S, L.tableD * 0.14);
    const coaster2 = makeMesh('table_coaster_spare', coasterGeo, matWoodDark);
    coaster2.position.set(L.tableW * 0.31, L.tableH - 0.001 * S, -L.tableD * 0.06);
    coasterGeo.dispose();
    animGroup.add(coaster1, coaster2);

    const mugX = L.tableW * 0.24, mugZ = L.tableD * 0.14;
    const mugGeo = makeLatheProfile([
        [0, 0], [0.036 * S, 0], [0.042 * S, 0.020 * S], [0.040 * S, 0.088 * S],
        [0.034 * S, 0.088 * S], [0.033 * S, 0.016 * S], [0, 0.016 * S]
    ], 14);
    const mug = markNamedPart(makeMesh('table_ceramic_mug', mugGeo, matCeramic));
    mug.position.set(mugX, L.tableH + 0.008 * S, mugZ);
    mug.rotation.y = 0.42;
    const mugHandleGeo = makeTaperedTube([
        [0.034 * S, 0.068 * S, 0], [0.062 * S, 0.064 * S, 0],
        [0.064 * S, 0.038 * S, 0], [0.034 * S, 0.028 * S, 0]
    ], 0.007 * S, 10, 6);
    const mugHandle = makeMesh('table_mug_handle', mugHandleGeo, matCeramic);
    mug.add(mugHandle);
    animGroup.add(mug);
    mugGeo.dispose();
    mugHandleGeo.dispose();

    // Brass-and-glass candle lantern (localized nightMode emissive accent)
    const lanX = -L.tableW * 0.14, lanZ = -L.tableD * 0.10;
    const lanBaseGeo = makeLatheProfile([[0, 0], [0.056 * S, 0], [0.058 * S, 0.016 * S], [0.048 * S, 0.024 * S], [0, 0.024 * S]], 12);
    const lanBase = markNamedPart(makeMesh('table_lantern_base', lanBaseGeo, matBrass));
    lanBase.position.set(lanX, L.tableH + 0.006 * S, lanZ);
    const waxGeo = makeLatheProfile([[0, 0], [0.028 * S, 0], [0.027 * S, 0.052 * S], [0, 0.052 * S]], 10);
    const candleWax = makeMesh('table_candle_wax', waxGeo, matCeramic);
    candleWax.position.set(0, 0.020 * S, 0);
    const flameGeo = makeLatheProfile([[0, 0], [0.011 * S, 0.008 * S], [0.008 * S, 0.022 * S], [0, 0.034 * S]], 8);
    const candleFlame = makeMesh('table_candle_flame', flameGeo, matGlow, false);
    candleFlame.position.set(0, 0.070 * S, 0);
    const glassGeo = makeLatheProfile([[0.044 * S, 0.018 * S], [0.048 * S, 0.065 * S], [0.042 * S, 0.125 * S], [0.040 * S, 0.125 * S], [0.045 * S, 0.065 * S], [0.041 * S, 0.018 * S]], 12);
    const lanGlass = makeMesh('table_lantern_glass', glassGeo, matGlass, false);
    const lanRimGeo = makeLatheProfile([[0.039 * S, 0.120 * S], [0.046 * S, 0.122 * S], [0.046 * S, 0.132 * S], [0.039 * S, 0.132 * S]], 12);
    const lanRim = makeMesh('table_lantern_rim', lanRimGeo, matBrass);
    lanBase.add(candleWax, candleFlame, lanGlass, lanRim);
    animGroup.add(lanBase);
    lanBaseGeo.dispose();
    waxGeo.dispose();
    flameGeo.dispose();
    glassGeo.dispose();
    lanRimGeo.dispose();

    // Sockets & Collider
    addSocket('tabletop_center', animGroup, [0, L.tableH, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('cup_slot', animGroup, [L.tableW * 0.31, L.tableH + 0.009 * S, -L.tableD * 0.06], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('interior_socket', drawerOff, [0.06 * S, -L.drawerH * 0.25, -L.drawerD * 0.45], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    addAutoCollider(animGroup, { name: 'col_low_table_main', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}