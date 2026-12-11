// Asset: bakery_prep_table | Pack: retail_shop | OpenPoly3D V1.0 Recipe
// Artisan vinyl-chibi bakery prep table with sliding drawers, marble pastry slab & optional overhead rack.
export const meta = {
    id: 'bakery_prep_table',
    name: 'Bakery Prep Table',
    pack: 'retail_shop',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.05, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['workstation_desk', 'openable_drawer', 'surface_placement', 'crafting_prep'],
    sceneTags: ['bakery', 'kitchen', 'prep_table', 'patisserie', 'furniture', 'retail_shop', 'wood', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'artisan_oak', options: ['artisan_oak', 'patisserie_marble', 'bistro_steel'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        widthSpan: { type: 'number', group: 'proportion', default: 1.55, min: 1.30, max: 1.80, step: 0.05 },
        hasOverheadRack: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.05, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Artisan Oak Prep', values: { colorway: 'artisan_oak', accentColor: '', widthSpan: 1.55, hasOverheadRack: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Pastry Bench', values: { colorway: 'patisserie_marble', accentColor: '', widthSpan: 1.30, hasOverheadRack: false, openAmount: 0.0, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Wide Bistro Station', values: { colorway: 'bistro_steel', accentColor: '', widthSpan: 1.80, hasOverheadRack: true, openAmount: 0.8, nightMode: false, scale: 1.05 } },
        night_or_state: { label: 'Early Morning Bake', values: { colorway: 'artisan_oak', accentColor: '#FF9E2C', widthSpan: 1.50, hasOverheadRack: true, openAmount: 0.4, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Open Marble Island', values: { colorway: 'patisserie_marble', accentColor: '#FFE082', widthSpan: 1.65, hasOverheadRack: false, openAmount: 0.2, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['pastry_display_case', 'artisan_bread_rack', 'espresso_counter_bar', 'bakery_brick_oven'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeSmoothBlob, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['artisan_oak', 'patisserie_marble', 'bistro_steel'], 'artisan_oak');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const widthSpan = clamp(options.widthSpan, 1.30, 1.80, 1.55);
    const hasOverheadRack = options.hasOverheadRack !== undefined ? Boolean(options.hasOverheadRack) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.05, 1.0);

    setAppliedOptions({ colorway, accentColor, widthSpan, hasOverheadRack, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        artisan_oak: {
            wood: '#A67242', woodDark: '#6E4726', frame: '#4A5D52', metal: '#D4A24C',
            steel: '#B8C4D0', marble: '#F3EFE8', cloth: '#E8DFCF', basket: '#C79B5E',
            dough: '#F4DEC0', ceramic: '#FFF6E5', glow: '#FF9E2C'
        },
        patisserie_marble: {
            wood: '#D6B68C', woodDark: '#8C6239', frame: '#EFEAE0', metal: '#D4A24C',
            steel: '#C4CED8', marble: '#F7F5F0', cloth: '#C95A63', basket: '#CFA66B',
            dough: '#F5E1C4', ceramic: '#8FD3F4', glow: '#FFE082'
        },
        bistro_steel: {
            wood: '#855834', woodDark: '#4D321C', frame: '#3A414A', metal: '#B8C4D0',
            steel: '#CBD4DE', marble: '#E9ECEF', cloth: '#3B6E8C', basket: '#B8894D',
            dough: '#F2D9B8', ceramic: '#C93B4B', glow: '#FFAE42'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.artisan_oak;
    const glowHex = resolveHex(accentColor, pal.glow);

    const tableW = widthSpan * S;
    const tableD = 0.78 * S;
    const tableH = 0.80 * S;
    const topThick = 0.062 * S;
    const apronH = 0.165 * S;
    const shelfY = 0.22 * S;
    const legInsetX = 0.095 * S;
    const legInsetZ = 0.095 * S;
    const drawerBayW = (tableW - 0.34 * S) * 0.5;

    const L = strictLayout({
        S, tableW, tableD, tableH, topThick, apronH, shelfY,
        legH: tableH - topThick + 0.015 * S,
        legInsetX, legInsetZ,
        apronY: tableH - topThick - apronH * 0.5 + 0.008 * S,
        drawerW: drawerBayW - 0.024 * S,
        drawerH: apronH - 0.032 * S,
        drawerD: tableD - 0.19 * S,
        drawerStroke: 0.30 * S,
        backsplashH: 0.095 * S,
        rackTopY: tableH + 0.64 * S,
        rackZ: -tableD * 0.5 + 0.11 * S,
        rackShelfD: 0.24 * S
    });

    const sm = roleProfile.smoothness || 2.45;
    const matWood = makeMat('mat_prep_wood', 'wood_natural', { color: pal.wood, roughness: 0.72, metalness: 0.02 });
    const matWoodDark = makeMat('mat_prep_wood_dark', 'wood_natural', { color: pal.woodDark, roughness: 0.76, metalness: 0.02 });
    const matFrame = makeMat('mat_prep_frame', 'primary_surface', { color: pal.frame, roughness: 0.46, metalness: 0.08 });
    const matMetal = makeMat('mat_prep_metal', 'metal_hardware', { color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90 });
    const matSteel = makeMat('mat_prep_steel', 'metal_hardware', { color: pal.steel, roughness: 0.26, metalness: 0.54, hdrMetalness: 0.88 });
    const matMarble = makeMat('mat_prep_marble', 'stone_mineral', { color: pal.marble, roughness: 0.18, metalness: 0.04 });
    const matCloth = makeMat('mat_prep_cloth', 'cloth_accent', { color: pal.cloth, roughness: 0.88, metalness: 0.0, microKind: 'cloth_fold' });
    const matBasket = makeMat('mat_prep_basket', 'secondary_trim', { color: pal.basket, roughness: 0.86, metalness: 0.02, microKind: 'woven_basket' });
    const matDough = makeMat('mat_prep_dough', 'organic_skin', { color: pal.dough, roughness: 0.84, metalness: 0.0 });
    const matCeramic = makeMat('mat_prep_ceramic', 'secondary_trim', { color: pal.ceramic, roughness: 0.20, metalness: 0.06 });
    const matCork = makeMat('mat_prep_cork', 'wood_natural', { color: '#B5895A', roughness: 0.88, metalness: 0.0, microKind: 'cork' });
    const matGlow = makeMat('mat_prep_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.20,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.20,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const matDecalFlour = makeCanvasDecal('decal_drawer_flour', (ctx, w, h) => {
        ctx.fillStyle = '#2B241D';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 10;
        ctx.strokeRect(12, 12, w - 24, h - 24);
        ctx.fillStyle = '#FFF6E5';
        ctx.font = 'bold 54px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('TOOLS', w * 0.5, h * 0.52, w - 44);
    }, { width: 256, height: 128, roughness: 0.42, metalness: 0.18 });

    const matDecalPastry = makeCanvasDecal('decal_drawer_pastry', (ctx, w, h) => {
        ctx.fillStyle = '#2B241D';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 10;
        ctx.strokeRect(12, 12, w - 24, h - 24);
        ctx.fillStyle = '#FFF6E5';
        ctx.font = 'bold 50px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('PASTRY', w * 0.5, h * 0.52, w - 44);
    }, { width: 256, height: 128, roughness: 0.42, metalness: 0.18 });

    const matDecalScale = makeCanvasDecal('decal_scale_dial', (ctx, w, h) => {
        const cx = w * 0.5, cy = h * 0.5, rad = w * 0.46;
        ctx.fillStyle = '#FFF9EC';
        ctx.beginPath();
        ctx.arc(cx, cy, rad, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#3A322B';
        ctx.lineWidth = 6;
        ctx.stroke();
        for (let i = 0; i < 12; i++) {
            const ang = (i / 12) * Math.PI * 2 - Math.PI * 0.5;
            ctx.beginPath();
            ctx.moveTo(cx + Math.cos(ang) * rad * 0.72, cy + Math.sin(ang) * rad * 0.72);
            ctx.lineTo(cx + Math.cos(ang) * rad * 0.88, cy + Math.sin(ang) * rad * 0.88);
            ctx.strokeStyle = i % 3 === 0 ? '#C93B4B' : '#3A322B';
            ctx.lineWidth = i % 3 === 0 ? 7 : 4;
            ctx.stroke();
        }
        ctx.strokeStyle = '#C93B4B';
        ctx.lineWidth = 7;
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.lineTo(cx + rad * 0.55, cy - rad * 0.42);
        ctx.stroke();
        ctx.fillStyle = '#D4A24C';
        ctx.beginPath();
        ctx.arc(cx, cy, 14, 0, Math.PI * 2);
        ctx.fill();
    }, { size: 256, clipCircle: true, roughness: 0.18, metalness: 0.08 });

    const matDecalSign = makeCanvasDecal('decal_bakery_sign', (ctx, w, h) => {
        ctx.fillStyle = '#2B2D33';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 10;
        ctx.strokeRect(14, 14, w - 28, h - 28);
        ctx.fillStyle = '#FFF6E5';
        ctx.font = 'bold 54px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('BOULANGERIE', w * 0.5, h * 0.40, w - 56);
        ctx.fillStyle = '#FFCA6B';
        ctx.font = 'bold 28px sans-serif';
        ctx.fillText('ARTISAN PREP · FRESH DAILY', w * 0.5, h * 0.72, w - 56);
    }, { width: 512, height: 192, roughness: 0.55, metalness: 0.05 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.artisan_oak;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_prep_wood) matByName.mat_prep_wood.color.set(p.wood);
        if (matByName.mat_prep_wood_dark) matByName.mat_prep_wood_dark.color.set(p.woodDark);
        if (matByName.mat_prep_frame) matByName.mat_prep_frame.color.set(p.frame);
        if (matByName.mat_prep_metal) matByName.mat_prep_metal.color.set(p.metal);
        if (matByName.mat_prep_steel) matByName.mat_prep_steel.color.set(p.steel);
        if (matByName.mat_prep_marble) matByName.mat_prep_marble.color.set(p.marble);
        if (matByName.mat_prep_cloth) matByName.mat_prep_cloth.color.set(p.cloth);
        if (matByName.mat_prep_basket) matByName.mat_prep_basket.color.set(p.basket);
        if (matByName.mat_prep_ceramic) matByName.mat_prep_ceramic.color.set(p.ceramic);
        if (matByName.mat_prep_glow) {
            matByName.mat_prep_glow.color.set(g);
            setDayEmissive(matByName.mat_prep_glow, g, 0.20);
            setNightEmissive(matByName.mat_prep_glow, g, 1.55);
        }
    });

    const baseColliderNodes = [];

    // 1. Primary Butcher-Block Tabletop & Backsplash
    const topMesh = markNamedPart(makeMesh('prep_tabletop', bakeConvexEdgeHighlight(makeRoundedBox(L.tableW, L.topThick, L.tableD, 0.020 * S, 2, sm)), matWood));
    topMesh.position.set(0, L.tableH - L.topThick * 0.5, 0);
    animGroup.add(topMesh);
    baseColliderNodes.push(topMesh);

    const topUnderTrim = makeMesh('prep_top_under_trim', makeRoundedBox(L.tableW - 0.036 * S, 0.022 * S, L.tableD - 0.036 * S, 0.008 * S, 1, 2.5), matWoodDark);
    topUnderTrim.position.set(0, L.tableH - L.topThick - 0.006 * S, 0);
    animGroup.add(topUnderTrim);

    const backsplash = markNamedPart(makeMesh('prep_backsplash', bakeConvexEdgeHighlight(makeRoundedBox(L.tableW - 0.024 * S, L.backsplashH, 0.032 * S, 0.010 * S, 2, 2.5)), matWoodDark));
    backsplash.position.set(0, L.tableH + L.backsplashH * 0.5 - 0.010 * S, -L.tableD * 0.5 + 0.026 * S);
    animGroup.add(backsplash);

    // 2. Structural Apron Box, Side Panels & Detailed Rear Panel (-Z)
    const apronBack = markNamedPart(makeMesh('prep_apron_back', makeRecessedPanel(L.tableW - 0.14 * S, L.apronH, 0.044 * S, 0.026 * S, 0.018 * S, 0.006 * S, { upAxis: '-z' }), matFrame));
    apronBack.position.set(0, L.apronY, -L.tableD * 0.5 + L.legInsetZ);
    animGroup.add(apronBack);

    const rearRail = makeMesh('prep_rear_utility_rail', makeRoundedBox(L.tableW * 0.62, 0.024 * S, 0.022 * S, 0.006 * S, 1, 2.5), matSteel);
    rearRail.position.set(0, L.apronY, -L.tableD * 0.5 + L.legInsetZ - 0.032 * S);
    animGroup.add(rearRail);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const rBrk = makeMesh(`prep_rear_rail_brk_${tag}`, makeRoundedBox(0.024 * S, 0.036 * S, 0.036 * S, 0.006 * S, 1, 2.5), matMetal);
        rBrk.position.set(sgn * L.tableW * 0.27, L.apronY, -L.tableD * 0.5 + L.legInsetZ - 0.018 * S);
        animGroup.add(rBrk);
    }

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const sideApron = markNamedPart(makeMesh(`prep_apron_side_${tag}`, makeRecessedPanel(0.042 * S, L.apronH, L.tableD - L.legInsetZ * 2, 0.024 * S, 0.016 * S, 0.006 * S, { upAxis: sgn > 0 ? '+x' : '-x' }), matFrame));
        sideApron.position.set(sgn * (L.tableW * 0.5 - L.legInsetX), L.apronY, 0);
        animGroup.add(sideApron);
    }

    const frontMullion = makeMesh('prep_front_mullion', makeRoundedBox(0.046 * S, L.apronH, 0.044 * S, 0.008 * S, 1, 2.5), matFrame);
    frontMullion.position.set(0, L.apronY, L.tableD * 0.5 - L.legInsetZ);
    const apronBotRail = makeMesh('prep_front_bot_rail', makeRoundedBox(L.tableW - L.legInsetX * 2, 0.024 * S, 0.042 * S, 0.006 * S, 1, 2.5), matFrame);
    apronBotRail.position.set(0, L.apronY - L.apronH * 0.5 + 0.008 * S, L.tableD * 0.5 - L.legInsetZ);
    animGroup.add(frontMullion, apronBotRail);

    // 3. Turned Legs, Brass Feet & Lower Slatted Shelf
    const legGeo = makeLatheProfile([
        [0, 0], [0.026 * S, 0], [0.028 * S, 0.05 * S], [0.036 * S, 0.16 * S],
        [0.042 * S, L.shelfY], [0.036 * S, 0.34 * S], [0.044 * S, L.legH - 0.10 * S],
        [0.046 * S, L.legH], [0, L.legH]
    ], 12);
    const ferruleGeo = makeLatheProfile([
        [0, 0], [0.029 * S, 0], [0.031 * S, 0.058 * S], [0.026 * S, 0.068 * S], [0, 0.068 * S]
    ], 12);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const lx = sx * (L.tableW * 0.5 - L.legInsetX);
            const lz = sz * (L.tableD * 0.5 - L.legInsetZ);
            const leg = markNamedPart(makeMesh(`prep_leg_${tag}`, legGeo, matFrame));
            leg.position.set(lx, 0, lz);
            const foot = makeMesh(`prep_foot_${tag}`, ferruleGeo, matMetal);
            foot.position.set(lx, 0, lz);
            animGroup.add(leg, foot);
            baseColliderNodes.push(leg);
        }
        makeStrutBetween(`prep_side_stretcher_${sx > 0 ? 'l' : 'r'}`,
            [sx * (L.tableW * 0.5 - L.legInsetX), L.shelfY, -L.tableD * 0.5 + L.legInsetZ],
            [sx * (L.tableW * 0.5 - L.legInsetX), L.shelfY, L.tableD * 0.5 - L.legInsetZ],
            0.020 * S, matFrame, { parent: animGroup, embed: 0.018 * S }
        );
    }
    legGeo.dispose();
    ferruleGeo.dispose();

    for (const sz of [-1, 1]) {
        const tag = sz > 0 ? 'f' : 'b';
        const rail = makeMesh(`prep_shelf_rail_${tag}`, makeRoundedBox(L.tableW - L.legInsetX * 2 + 0.02 * S, 0.038 * S, 0.034 * S, 0.008 * S, 1, 2.5), matFrame);
        rail.position.set(0, L.shelfY, sz * (L.tableD * 0.5 - L.legInsetZ));
        animGroup.add(rail);
    }

    const slatCount = 5;
    const shelfSpanD = L.tableD - L.legInsetZ * 2 - 0.04 * S;
    const slatW = L.tableW - L.legInsetX * 2 - 0.02 * S;
    const slatD = (shelfSpanD / slatCount) * 0.78;
    for (let i = 0; i < slatCount; i++) {
        const u = slatCount > 1 ? i / (slatCount - 1) - 0.5 : 0;
        const slat = makeMesh(`prep_shelf_slat_${i}`, makeRoundedBox(slatW, 0.022 * S, slatD, 0.006 * S, 1, 2.5), matWood);
        slat.position.set(0, L.shelfY + 0.020 * S, u * (shelfSpanD - slatD));
        animGroup.add(slat);
    }

    // 4. Dual Sliding Utensil & Pastry Drawers (prismatic_slide)
    let drawerOffL = null;
    for (const sgn of [1, -1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const dx = sgn * (L.drawerW * 0.5 + 0.042 * S);
        const slideRatio = sgn > 0 ? openAmount : openAmount * 0.55;
        const dPivot = markNamedPart(mountPivotAtLocal(`drawer_${tag}_pivot`, animGroup, [dx, L.apronY + 0.004 * S, L.tableD * 0.5 - L.legInsetZ], {
            role: 'drawer_slide', kind: 'prismatic_slide', axes: ['z'],
            limitsMeters: { z: [0, L.drawerStroke] }, defaultOpenRatio: slideRatio
        }));
        const dOff = makeOffsetGroup(dPivot, `drawer_${tag}_offset`, { pos: [0, 0, slideRatio * L.drawerStroke] });
        if (sgn > 0) drawerOffL = dOff;

        const dBox = markNamedPart(makeMesh(`prep_drawer_box_${tag}`, makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.020 * S, L.drawerH * 0.76, 0.005 * S, { upAxis: '+y' }), matWood));
        dBox.position.set(0, 0, -L.drawerD * 0.5 + 0.005 * S);
        const dFront = markNamedPart(makeMesh(`prep_drawer_front_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.022 * S, L.drawerH + 0.016 * S, 0.026 * S, 0.008 * S, 2, 2.5)), matFrame));
        dFront.position.set(0, 0, 0.012 * S);
        const dPull = makeMesh(`prep_drawer_pull_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.115 * S, 0.024 * S, 0.028 * S, 0.008 * S, 2, 2.5)), matMetal);
        dPull.position.set(0, -0.012 * S, 0.032 * S);
        dOff.add(dBox, dFront, dPull);

        mountSurfaceDecal(`decal_drawer_label_${tag}`, dFront, sgn > 0 ? matDecalFlour : matDecalPastry, [0.11 * S, 0.042 * S], {
            face: '+z', surfaceOffset: 0.0045, offsetUV: [0, 0.034 * S], parent: dOff
        });

        if (sgn > 0) {
            const scraperBlade = makeMesh('drawer_dough_scraper', makeRoundedBox(0.11 * S, 0.008 * S, 0.08 * S, 0.003 * S, 1, 2.5), matSteel);
            scraperBlade.position.set(-0.08 * S, -L.drawerH * 0.25, -L.drawerD * 0.35);
            scraperBlade.rotation.y = 0.22;
            const scraperGrip = makeMesh('drawer_scraper_grip', makeRoundedBox(0.115 * S, 0.020 * S, 0.024 * S, 0.007 * S, 1, 2.5), matWoodDark);
            scraperGrip.position.set(-0.08 * S, -L.drawerH * 0.22, -L.drawerD * 0.35 + 0.036 * S);
            scraperGrip.rotation.y = 0.22;
            dOff.add(scraperBlade, scraperGrip);
        }
    }

    // 5. Side Linen Towel Rail (+X Asymmetry)
    const railX = L.tableW * 0.5 + 0.042 * S;
    const railY = L.apronY + 0.012 * S;
    for (const sz of [-1, 1]) {
        const brk = makeMesh(`towel_rail_brk_${sz > 0 ? 'f' : 'b'}`, makeRoundedBox(0.068 * S, 0.024 * S, 0.024 * S, 0.006 * S, 1, 2.5), matMetal);
        brk.position.set(L.tableW * 0.5 + 0.014 * S, railY, sz * 0.17 * S);
        animGroup.add(brk);
    }
    makeStrutBetween('side_towel_rail', [railX, railY, -0.20 * S], [railX, railY, 0.20 * S], 0.011 * S, matMetal, { parent: animGroup, embed: 0.005 * S });
    const towelMesh = markNamedPart(makeMesh('side_linen_towel', makeRoundedBox(0.032 * S, 0.24 * S, 0.19 * S, 0.014 * S, 2, 2.3), matCloth));
    towelMesh.position.set(railX + 0.004 * S, railY - 0.105 * S, 0.02 * S);
    towelMesh.rotation.z = 0.04;
    animGroup.add(towelMesh);

    // 6. Tabletop Artisan Baking Props (Marble Slab, Rolling Pin, Dough, Flour Jar, Vintage Scale)
    const slabW = L.tableW * 0.46;
    const slabD = L.tableD * 0.62;
    const slabH = 0.022 * S;
    const slabX = -L.tableW * 0.14;
    const slabZ = 0.04 * S;
    const marbleSlab = markNamedPart(makeMesh('pastry_marble_slab', bakeConvexEdgeHighlight(makeRoundedBox(slabW, slabH, slabD, 0.008 * S, 2, 2.6)), matMarble));
    marbleSlab.position.set(slabX, L.tableH + slabH * 0.5 - 0.004 * S, slabZ);
    animGroup.add(marbleSlab);

    const slabTopY = L.tableH + slabH - 0.004 * S;
    const rPin = 0.026 * S;
    const pinGeo = makeLatheProfile([
        [0, -0.21 * S], [0.012 * S, -0.21 * S], [0.014 * S, -0.14 * S],
        [rPin, -0.13 * S], [rPin, 0.13 * S],
        [0.014 * S, 0.14 * S], [0.012 * S, 0.21 * S], [0, 0.21 * S]
    ], 12);
    const rollingPin = markNamedPart(makeMesh('prop_rolling_pin', pinGeo, matWoodDark));
    rollingPin.rotation.set(0, 0.34, Math.PI * 0.5);
    rollingPin.position.set(slabX + 0.10 * S, slabTopY + rPin - 0.003 * S, slabZ + 0.11 * S);
    animGroup.add(rollingPin);
    pinGeo.dispose();

    const doughMesh = markNamedPart(makeMesh('prop_dough_mound', makeSmoothBlob(0.105 * S, { wSeg: 14, hSeg: 10, amp: 0.05, scaleX: 1.15, scaleY: 0.58, scaleZ: 0.98, seed: 17 }), matDough));
    doughMesh.position.set(slabX - 0.08 * S, slabTopY + 0.036 * S, slabZ - 0.03 * S);
    animGroup.add(doughMesh);

    const jarX = L.tableW * 0.33;
    const jarZ = -0.11 * S;
    const jarGeo = makeLatheProfile([
        [0, 0], [0.068 * S, 0], [0.078 * S, 0.05 * S], [0.076 * S, 0.155 * S],
        [0.058 * S, 0.185 * S], [0.064 * S, 0.198 * S], [0, 0.198 * S]
    ], 14);
    const flourJar = markNamedPart(makeMesh('prop_flour_jar', jarGeo, matCeramic));
    flourJar.position.set(jarX, L.tableH - 0.004 * S, jarZ);
    const lidGeo = makeLatheProfile([[0, 0], [0.056 * S, 0], [0.060 * S, 0.032 * S], [0.048 * S, 0.042 * S], [0, 0.042 * S]], 12);
    const flourLid = makeMesh('prop_flour_lid', lidGeo, matCork);
    flourLid.position.set(jarX, L.tableH + 0.186 * S, jarZ);
    animGroup.add(flourJar, flourLid);
    jarGeo.dispose();
    lidGeo.dispose();

    const scaleX = L.tableW * 0.25;
    const scaleZ = 0.13 * S;
    const scaleBody = markNamedPart(makeMesh('prop_bakery_scale', bakeConvexEdgeHighlight(makeRoundedBox(0.145 * S, 0.145 * S, 0.125 * S, 0.022 * S, 2, 2.4)), matCeramic));
    scaleBody.position.set(scaleX, L.tableH + 0.068 * S, scaleZ);
    const scaleBezel = makeMesh('prop_scale_bezel', makeLatheProfile([[0, 0], [0.056 * S, 0], [0.056 * S, 0.018 * S], [0.048 * S, 0.022 * S], [0, 0.022 * S]], 14), matMetal);
    scaleBezel.rotation.x = Math.PI * 0.5;
    scaleBezel.position.set(scaleX, L.tableH + 0.072 * S, scaleZ + 0.056 * S);
    const scaleStem = makeMesh('prop_scale_stem', makeLatheProfile([[0, 0], [0.016 * S, 0], [0.016 * S, 0.042 * S], [0, 0.042 * S]], 10), matMetal);
    scaleStem.position.set(scaleX, L.tableH + 0.135 * S, scaleZ);
    const scalePan = makeMesh('prop_scale_pan', makeLatheProfile([[0, 0], [0.045 * S, 0], [0.088 * S, 0.026 * S], [0.082 * S, 0.032 * S], [0.040 * S, 0.010 * S], [0, 0.010 * S]], 14), matMetal);
    scalePan.position.set(scaleX, L.tableH + 0.172 * S, scaleZ);
    animGroup.add(scaleBody, scaleBezel, scaleStem, scalePan);

    mountSurfaceDecal('decal_bakery_scale_face', scaleBezel, matDecalScale, [0.092 * S, 0.092 * S], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0035, parent: animGroup
    });

    // 7. Lower Shelf Storage (Flour Sack & Woven Proofing Bannetons)
    const shelfTopY = L.shelfY + 0.031 * S;
    const sackX = -L.tableW * 0.24;
    const sackBody = markNamedPart(makeMesh('prop_flour_sack', makeSmoothBlob(0.175 * S, { wSeg: 14, hSeg: 12, amp: 0.07, scaleX: 1.05, scaleY: 0.92, scaleZ: 0.85, seed: 42 }), matCloth));
    sackBody.position.set(sackX, shelfTopY + 0.135 * S, 0.02 * S);
    const sackTieGeo = makeLatheProfile([[0, 0], [0.058 * S, 0], [0.044 * S, 0.028 * S], [0.078 * S, 0.076 * S], [0.062 * S, 0.082 * S], [0, 0.055 * S]], 12);
    const sackTop = makeMesh('prop_flour_sack_tie', sackTieGeo, matCloth);
    sackTop.position.set(sackX, shelfTopY + 0.265 * S, 0.02 * S);
    sackTop.rotation.z = 0.08;
    const sackCord = makeMesh('prop_flour_sack_cord', makeLatheProfile([[0, 0], [0.048 * S, 0], [0.052 * S, 0.018 * S], [0, 0.018 * S]], 10), matWoodDark);
    sackCord.position.set(sackX, shelfTopY + 0.278 * S, 0.02 * S);
    animGroup.add(sackBody, sackTop, sackCord);
    sackTieGeo.dispose();

    const bGeo = makeLatheProfile([
        [0, 0], [0.095 * S, 0], [0.128 * S, 0.055 * S], [0.138 * S, 0.095 * S],
        [0.124 * S, 0.102 * S], [0.114 * S, 0.060 * S], [0.085 * S, 0.018 * S], [0, 0.018 * S]
    ], 14);
    const ban1 = markNamedPart(makeMesh('prop_banneton_1', bGeo, matBasket));
    ban1.position.set(L.tableW * 0.22, shelfTopY - 0.004 * S, 0.04 * S);
    const ban2 = makeMesh('prop_banneton_2', bGeo, matBasket);
    ban2.position.set(L.tableW * 0.23, shelfTopY + 0.072 * S, 0.03 * S);
    ban2.rotation.set(0.06, 0.45, -0.05);
    animGroup.add(ban1, ban2);
    bGeo.dispose();

    // 8. Optional Overhead Utensil & Work-Lamp Rack (Structure Knob)
    const rackColliderNodes = [];
    if (hasOverheadRack) {
        const postX = L.tableW * 0.5 - 0.11 * S;
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            makeStrutBetween(`rack_post_${tag}`, [sgn * postX, L.tableH - 0.015 * S, L.rackZ], [sgn * postX, L.rackTopY, L.rackZ], 0.018 * S, matSteel, { parent: animGroup, embed: 0.008 * S });
            const flange = makeMesh(`rack_flange_${tag}`, makeLatheProfile([[0, 0], [0.042 * S, 0], [0.036 * S, 0.022 * S], [0, 0.022 * S]], 10), matMetal);
            flange.position.set(sgn * postX, L.tableH - 0.002 * S, L.rackZ);
            animGroup.add(flange);
            rackColliderNodes.push(flange);
        }

        const rackShelf = markNamedPart(makeMesh('rack_top_shelf', bakeConvexEdgeHighlight(makeRoundedBox(L.tableW - 0.10 * S, 0.032 * S, L.rackShelfD, 0.010 * S, 2, 2.5)), matWood));
        rackShelf.position.set(0, L.rackTopY, L.rackZ + 0.04 * S);
        animGroup.add(rackShelf);
        rackColliderNodes.push(rackShelf);

        const lightHousing = makeMesh('rack_light_housing', makeRoundedBox(L.tableW * 0.62, 0.022 * S, 0.044 * S, 0.006 * S, 1, 2.5), matFrame);
        lightHousing.position.set(0, L.rackTopY - 0.024 * S, L.rackZ + 0.07 * S);
        const lightStrip = markNamedPart(makeMesh('rack_light_strip', makeRoundedBox(L.tableW * 0.56, 0.010 * S, 0.026 * S, 0.004 * S, 1, 2.5), matGlow, false));
        lightStrip.position.set(0, L.rackTopY - 0.035 * S, L.rackZ + 0.07 * S);
        animGroup.add(lightHousing, lightStrip);

        const signBoard = markNamedPart(makeMesh('rack_sign_board', bakeConvexEdgeHighlight(makeRoundedBox(0.46 * S, 0.155 * S, 0.024 * S, 0.008 * S, 2, 2.5)), matFrame));
        signBoard.position.set(0, L.rackTopY + 0.088 * S, L.rackZ + L.rackShelfD * 0.5 + 0.035 * S);
        animGroup.add(signBoard);
        rackColliderNodes.push(signBoard);
        mountSurfaceDecal('decal_rack_bakery_sign', signBoard, matDecalSign, [0.41 * S, 0.125 * S], {
            face: '+z', surfaceOffset: 0.0045, parent: animGroup
        });

        const barY = L.rackTopY - 0.068 * S;
        const barZ = L.rackZ + 0.125 * S;
        makeStrutBetween('rack_utensil_bar', [-postX + 0.02 * S, barY, barZ], [postX - 0.02 * S, barY, barZ], 0.009 * S, matMetal, { parent: animGroup, embed: 0.006 * S });
        for (const sgn of [-1, 1]) {
            makeStrutBetween(`rack_bar_drop_${sgn > 0 ? 'l' : 'r'}`, [sgn * (postX - 0.05 * S), L.rackTopY - 0.01 * S, barZ], [sgn * (postX - 0.05 * S), barY, barZ], 0.008 * S, matMetal, { parent: animGroup, embed: 0.006 * S });
        }

        // Hanging Utensils (Bread Peel, Ladle, Whisk)
        const peelX = -L.tableW * 0.26;
        const peelHandle = makeMesh('rack_peel_handle', makeRoundedBox(0.022 * S, 0.16 * S, 0.014 * S, 0.005 * S, 1, 2.5), matWoodDark);
        peelHandle.position.set(peelX, barY - 0.09 * S, barZ);
        const peelHead = makeMesh('rack_peel_head', makeRoundedBox(0.11 * S, 0.13 * S, 0.012 * S, 0.010 * S, 2, 2.5), matWood);
        peelHead.position.set(peelX, barY - 0.21 * S, barZ);
        animGroup.add(peelHandle, peelHead);

        const whiskX = L.tableW * 0.26;
        const whiskHandle = makeMesh('rack_whisk_handle', makeRoundedBox(0.022 * S, 0.11 * S, 0.022 * S, 0.008 * S, 1, 2.5), matSteel);
        whiskHandle.position.set(whiskX, barY - 0.065 * S, barZ);
        const whiskBulb = makeMesh('rack_whisk_bulb', makeLatheProfile([[0, 0], [0.036 * S, 0.04 * S], [0.026 * S, 0.10 * S], [0.009 * S, 0.13 * S], [0, 0.13 * S]], 10), matSteel);
        whiskBulb.position.set(whiskX, barY - 0.235 * S, barZ);
        animGroup.add(whiskHandle, whiskBulb);
    } else {
        const backAccent = makeMesh('backsplash_night_strip', makeRoundedBox(L.tableW * 0.36, 0.012 * S, 0.012 * S, 0.004 * S, 1, 2.5), matGlow, false);
        backAccent.position.set(0, L.tableH + L.backsplashH - 0.022 * S, -L.tableD * 0.5 + 0.046 * S);
        animGroup.add(backAccent);
    }

    // 9. Sockets & Colliders
    addSocket('tabletop_center', animGroup, [0, L.tableH, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('interior_socket', drawerOffL, [0, -0.02 * S, -L.drawerD * 0.45], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    addSocket('slot_1', animGroup, [0, L.shelfY + 0.032 * S, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('top_stack', animGroup, [0, hasOverheadRack ? L.rackTopY + 0.016 * S : L.tableH, hasOverheadRack ? L.rackZ + 0.04 * S : 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addAutoCollider(baseColliderNodes, { name: 'col_prep_table_base', type: 'box', parentNode: animGroup, layer: 'prop' });
    if (hasOverheadRack && rackColliderNodes.length > 0) {
        addAutoCollider(rackColliderNodes, { name: 'col_prep_overhead_rack', type: 'box', parentNode: animGroup, layer: 'prop' });
    }

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}