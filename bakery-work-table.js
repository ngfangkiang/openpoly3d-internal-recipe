// Asset: bakery_work_table | Pack: retail_shop | OpenPoly3D V1.0 Recipe
// Archetype: ergonomic_furniture | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
    id: 'bakery_work_table',
    name: 'Bakery Work Table',
    pack: 'retail_shop',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.05, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['workstation_desk', 'openable_drawer', 'surface_placement', 'crafting_station'],
    sceneTags: ['bakery', 'work_table', 'kitchen', 'pastry', 'furniture', 'retail_shop', 'wood', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'artisan_maple', options: ['artisan_maple', 'patisserie_cream', 'bistro_stainless'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        widthSpan: { type: 'number', group: 'proportion', default: 1.50, min: 1.20, max: 1.80, step: 0.10 },
        hasOverheadRack: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.88, max: 1.06, step: 0.02 }
    },
    presets: {
        default_hero: { label: 'Artisan Maple Bench', values: { colorway: 'artisan_maple', accentColor: '', widthSpan: 1.50, hasOverheadRack: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Pastry Table', values: { colorway: 'patisserie_cream', accentColor: '', widthSpan: 1.20, hasOverheadRack: false, openAmount: 0.0, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Grand Boulangerie Island', values: { colorway: 'bistro_stainless', accentColor: '', widthSpan: 1.80, hasOverheadRack: true, openAmount: 0.8, nightMode: false, scale: 1.05 } },
        night_or_state: { label: 'Pre-Dawn Bake Shift', values: { colorway: 'artisan_maple', accentColor: '#FF9E2C', widthSpan: 1.60, hasOverheadRack: true, openAmount: 0.4, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Open Patisserie Bench', values: { colorway: 'patisserie_cream', accentColor: '#FF9E2C', widthSpan: 1.50, hasOverheadRack: false, openAmount: 0.2, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['artisan_brick_oven', 'pastry_display_case', 'bakery_cooling_rack', 'bread_basket_stand'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeCanvasDecal, mountSurfaceDecal, mountOnBounds,
        mountPivotAtLocal, makeOffsetGroup, makeRoundedBox, makeRecessedPanel,
        makeLatheProfile, makeSmoothBlob, makeStrutBetween, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['artisan_maple', 'patisserie_cream', 'bistro_stainless'], 'artisan_maple');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const widthSpan = clamp(options.widthSpan, 1.20, 1.80, 1.50);
    const hasOverheadRack = options.hasOverheadRack !== undefined ? Boolean(options.hasOverheadRack) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.88, 1.06, 1.0);

    setAppliedOptions({ colorway, accentColor, widthSpan, hasOverheadRack, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        artisan_maple: {
            top: '#C8925A', frame: '#6E4726', metal: '#D4A24C', iron: '#343A44',
            marble: '#EDE9E2', cloth: '#C93B4B', ceramic: '#FFF6E5', dough: '#F2DCBA',
            bread: '#C47B35', glow: '#FF9E2C'
        },
        patisserie_cream: {
            top: '#D9AE7E', frame: '#EFE6D8', metal: '#C89B4B', iron: '#4A5260',
            marble: '#F5F3EF', cloth: '#3B8C5A', ceramic: '#E3EEF5', dough: '#F5E4C8',
            bread: '#C9823C', glow: '#FFAE42'
        },
        bistro_stainless: {
            top: '#B5895A', frame: '#4C5460', metal: '#B8C4D0', iron: '#2A3038',
            marble: '#E6E9EC', cloth: '#2F6FD6', ceramic: '#F4F6F8', dough: '#F0DAB6',
            bread: '#BC722E', glow: '#FFD27D'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.artisan_maple;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        tableW: widthSpan * S,
        tableH: 0.80 * S,
        tableD: 0.78 * S,
        topThick: 0.068 * S,
        backsplashH: 0.092 * S,
        apronH: 0.165 * S,
        legH: 0.742 * S,
        shelfY: 0.21 * S,
        drawerH: 0.125 * S,
        drawerD: 0.56 * S,
        drawerStroke: 0.30 * S,
        rackH: 0.82 * S,
        hasOverheadRack
    });

    const smooth = clamp(roleProfile.smoothness, 2.25, 2.65, 2.45);
    const matTop = makeMat('mat_bakery_top', 'wood_natural', { color: pal.top, roughness: 0.68, metalness: 0.03 });
    const matFrame = makeMat('mat_bakery_frame', 'primary_surface', { color: pal.frame, roughness: 0.62, metalness: 0.05, microKind: 'wood' });
    const matMetal = makeMat('mat_bakery_metal', 'metal_hardware', { color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90 });
    const matIron = makeMat('mat_bakery_iron', 'secondary_trim', { color: pal.iron, roughness: 0.38, metalness: 0.48, hdrMetalness: 0.82 });
    const matMarble = makeMat('mat_bakery_marble', 'stone_mineral', { color: pal.marble, roughness: 0.36, metalness: 0.04 });
    const matCloth = makeMat('mat_bakery_cloth', 'cloth_accent', { color: pal.cloth, roughness: 0.88, metalness: 0.0, microKind: 'cloth_fold' });
    const matCeramic = makeMat('mat_bakery_ceramic', 'secondary_trim', { color: pal.ceramic, roughness: 0.26, metalness: 0.06 });
    const matDough = makeMat('mat_bakery_dough', 'organic_skin', { color: pal.dough, roughness: 0.86, metalness: 0.0, microKind: 'cork' });
    const matBread = makeMat('mat_bakery_bread', 'wood_natural', { color: pal.bread, roughness: 0.80, metalness: 0.0, microKind: 'cork' });
    const matWicker = makeMat('mat_bakery_wicker', 'wood_natural', { color: '#C29B63', roughness: 0.84, metalness: 0.0, microKind: 'woven_basket' });
    const matGlow = makeMat('mat_bakery_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const decalPlaqueMat = makeCanvasDecal('mat_bakery_plaque_decal', (ctx, w, h) => {
        ctx.fillStyle = '#3B2818';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 10;
        ctx.strokeRect(14, 14, w - 28, h - 28);
        ctx.fillStyle = '#FFF6E5';
        ctx.font = 'bold 42px Georgia, serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('BOULANGERIE', w * 0.5, h * 0.40, w - 56);
        ctx.fillStyle = '#D4A24C';
        ctx.font = 'bold 24px sans-serif';
        ctx.fillText('ARTISAN WORKBENCH', w * 0.5, h * 0.68, w - 64);
    }, { width: 512, height: 192, roughness: 0.34, metalness: 0.32 });

    const decalTimerMat = makeCanvasDecal('mat_bakery_timer_decal', (ctx, w, h) => {
        const cx = w * 0.5, cy = h * 0.5, rad = w * 0.45;
        ctx.fillStyle = '#FFF8EC';
        ctx.beginPath(); ctx.arc(cx, cy, rad, 0, Math.PI * 2); ctx.fill();
        ctx.strokeStyle = '#3A414A';
        ctx.lineWidth = 8;
        ctx.stroke();
        for (let i = 0; i < 12; i++) {
            const a = (i / 12) * Math.PI * 2 - Math.PI * 0.5;
            const rIn = i % 3 === 0 ? rad * 0.72 : rad * 0.82;
            ctx.beginPath();
            ctx.moveTo(cx + Math.cos(a) * rIn, cy + Math.sin(a) * rIn);
            ctx.lineTo(cx + Math.cos(a) * rad * 0.90, cy + Math.sin(a) * rad * 0.90);
            ctx.strokeStyle = i % 3 === 0 ? '#C93B4B' : '#3A414A';
            ctx.lineWidth = i % 3 === 0 ? 6 : 3;
            ctx.stroke();
        }
        ctx.strokeStyle = '#C93B4B';
        ctx.lineWidth = 7;
        ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(cx + rad * 0.52, cy - rad * 0.28); ctx.stroke();
        ctx.fillStyle = '#3A414A';
        ctx.beginPath(); ctx.arc(cx, cy, 10, 0, Math.PI * 2); ctx.fill();
    }, { size: 256, clipCircle: true, roughness: 0.16, metalness: 0.08 });

    const decalCanisterMat = makeCanvasDecal('mat_bakery_flour_label', (ctx, w, h) => {
        const cx = w * 0.5, cy = h * 0.5, rad = w * 0.46;
        ctx.fillStyle = '#F6E8CF';
        ctx.beginPath(); ctx.arc(cx, cy, rad, 0, Math.PI * 2); ctx.fill();
        ctx.strokeStyle = '#9C6B3F';
        ctx.lineWidth = 8;
        ctx.stroke();
        ctx.fillStyle = '#5A3A22';
        ctx.font = 'bold 46px Georgia, serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('FLOUR', cx, cy - 8, w * 0.72);
        ctx.fillStyle = '#C93B4B';
        ctx.font = 'bold 22px sans-serif';
        ctx.fillText('TYPE 55', cx, cy + 34, w * 0.65);
    }, { size: 256, clipCircle: true, roughness: 0.45, metalness: 0.04 });

    const decalSignMat = makeCanvasDecal('mat_bakery_sign_decal', (ctx, w, h) => {
        ctx.fillStyle = '#2B241E';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 8;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = '#FFF6E5';
        ctx.font = 'bold 44px Georgia, serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('ARTISAN BAKERY', w * 0.5, h * 0.38, w - 44);
        ctx.fillStyle = '#FF9E2C';
        ctx.font = 'bold 22px sans-serif';
        ctx.fillText('FRESH SOURDOUGH · PASTRY', w * 0.5, h * 0.72, w - 48);
    }, { width: 512, height: 144, roughness: 0.38, metalness: 0.16 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.artisan_maple;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_bakery_top) matByName.mat_bakery_top.color.set(p.top);
        if (matByName.mat_bakery_frame) matByName.mat_bakery_frame.color.set(p.frame);
        if (matByName.mat_bakery_metal) matByName.mat_bakery_metal.color.set(p.metal);
        if (matByName.mat_bakery_iron) matByName.mat_bakery_iron.color.set(p.iron);
        if (matByName.mat_bakery_marble) matByName.mat_bakery_marble.color.set(p.marble);
        if (matByName.mat_bakery_cloth) matByName.mat_bakery_cloth.color.set(p.cloth);
        if (matByName.mat_bakery_ceramic) matByName.mat_bakery_ceramic.color.set(p.ceramic);
        if (matByName.mat_bakery_glow) {
            matByName.mat_bakery_glow.color.set(g);
            setDayEmissive(matByName.mat_bakery_glow, g, 0.22);
            setNightEmissive(matByName.mat_bakery_glow, g, 1.55);
        }
    });

    // ---- 1. Butcher-Block Tabletop & Backsplash ----
    const topMesh = markNamedPart(makeMesh('table_butcher_top', bakeConvexEdgeHighlight(makeRoundedBox(L.tableW, L.topThick, L.tableD, 0.018 * S, 2, smooth)), matTop));
    topMesh.position.set(0, L.tableH - L.topThick * 0.5, 0);
    animGroup.add(topMesh);

    const backsplash = markNamedPart(makeMesh('table_backsplash', bakeConvexEdgeHighlight(makeRoundedBox(L.tableW - 0.024 * S, L.backsplashH, 0.036 * S, 0.009 * S, 2, 2.5)), matTop));
    backsplash.position.set(0, L.tableH + L.backsplashH * 0.5 - 0.014 * S, -L.tableD * 0.5 + 0.022 * S);
    animGroup.add(backsplash);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const cornerGuard = makeMesh(`table_corner_guard_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, L.topThick + 0.006 * S, 0.056 * S, 0.010 * S, 2, 2.5)), matMetal);
        cornerGuard.position.set(sgn * (L.tableW * 0.5 - 0.022 * S), L.tableH - L.topThick * 0.5, L.tableD * 0.5 - 0.022 * S);
        animGroup.add(cornerGuard);
    }

    // ---- 2. Structural Apron, Rear Wainscoting & 4 Turned Legs ----
    const apronY = L.tableH - L.topThick - L.apronH * 0.5 + 0.008 * S;
    const legInsetX = L.tableW * 0.5 - 0.085 * S;
    const legInsetZ = L.tableD * 0.5 - 0.085 * S;

    const apronBack = markNamedPart(makeMesh('table_apron_back', makeRecessedPanel(L.tableW - 0.14 * S, L.apronH, 0.042 * S, 0.024 * S, 0.018 * S, 0.006 * S), matFrame));
    apronBack.rotation.y = Math.PI;
    apronBack.position.set(0, apronY, -legInsetZ);
    animGroup.add(apronBack);

    const rearPlaque = markNamedPart(makeMesh('table_rear_plaque', bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.11 * S, 0.014 * S, 0.004 * S, 1, 2.5)), matMetal));
    mountOnBounds(rearPlaque, apronBack, '-z', -0.002 * S, [0, 0, 0], animGroup);
    mountSurfaceDecal('table_rear_plaque_face', rearPlaque, decalPlaqueMat, [0.29 * S, 0.095 * S], { face: '-z', surfaceOffset: 0.0045 });

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const sideApron = makeMesh(`table_apron_side_${tag}`, makeRecessedPanel(0.042 * S, L.apronH, L.tableD - 0.14 * S, 0.022 * S, 0.016 * S, 0.005 * S, { upAxis: sgn > 0 ? '+x' : '-x' }), matFrame);
        sideApron.position.set(sgn * legInsetX, apronY, 0);
        animGroup.add(sideApron);
    }

    const frontBotRail = makeMesh('table_front_bot_rail', makeRoundedBox(L.tableW - 0.14 * S, 0.028 * S, 0.042 * S, 0.006 * S, 1, 2.5), matFrame);
    frontBotRail.position.set(0, apronY - L.apronH * 0.5 + 0.014 * S, legInsetZ);
    const centerStile = makeMesh('table_front_center_stile', makeRoundedBox(0.052 * S, L.apronH, 0.046 * S, 0.007 * S, 1, 2.5), matFrame);
    centerStile.position.set(0, apronY, legInsetZ);
    animGroup.add(frontBotRail, centerStile);

    const legGeo = makeLatheProfile([
        [0, 0], [0.024 * S, 0], [0.028 * S, 0.06 * S], [0.036 * S, L.shelfY],
        [0.042 * S, L.shelfY + 0.03 * S], [0.038 * S, L.legH - 0.18 * S],
        [0.046 * S, L.legH - 0.14 * S], [0.046 * S, L.legH], [0, L.legH]
    ], 12);
    const ferruleGeo = makeLatheProfile([[0, 0], [0.027 * S, 0], [0.030 * S, 0.058 * S], [0, 0.058 * S]], 12);

    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const lx = sx * legInsetX;
            const lz = sz * legInsetZ;
            const leg = markNamedPart(makeMesh(`table_leg_${tag}`, legGeo, matFrame));
            leg.position.set(lx, 0, lz);
            const fer = makeMesh(`table_ferrule_${tag}`, ferruleGeo, matMetal);
            fer.position.set(lx, 0, lz);
            animGroup.add(leg, fer);
        }
    }
    legGeo.dispose();
    ferruleGeo.dispose();

    // ---- 3. Lower Slatted Shelf & Continuous Stretchers ----
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        makeStrutBetween(`table_stretcher_side_${tag}`, [sgn * legInsetX, L.shelfY, -legInsetZ], [sgn * legInsetX, L.shelfY, legInsetZ], 0.018 * S, matFrame, { parent: animGroup, embed: 0.015 * S });
        makeStrutBetween(`table_stretcher_span_${sgn > 0 ? 'f' : 'b'}`, [-legInsetX, L.shelfY, sgn * legInsetZ], [legInsetX, L.shelfY, sgn * legInsetZ], 0.018 * S, matFrame, { parent: animGroup, embed: 0.015 * S });
    }
    const slatCount = 5;
    const slatSpanZ = (legInsetZ * 2 - 0.08 * S);
    for (let i = 0; i < slatCount; i++) {
        const tz = -slatSpanZ * 0.44 + (i / (slatCount - 1)) * slatSpanZ * 0.88;
        const slat = makeMesh(`table_shelf_slat_${i}`, makeRoundedBox(legInsetX * 2 - 0.04 * S, 0.024 * S, 0.082 * S, 0.005 * S, 1, 2.5), matTop);
        slat.position.set(0, L.shelfY + 0.016 * S, tz);
        animGroup.add(slat);
    }

    // Side Towel Bar (+X side) + Draped Baker's Linen Towel
    const barX = L.tableW * 0.5 + 0.048 * S;
    const barY = apronY + 0.01 * S;
    makeStrutBetween('table_towel_bracket_f', [legInsetX, barY, 0.16 * S], [barX, barY, 0.16 * S], 0.009 * S, matMetal, { parent: animGroup, embed: 0.012 * S });
    makeStrutBetween('table_towel_bracket_b', [legInsetX, barY, -0.16 * S], [barX, barY, -0.16 * S], 0.009 * S, matMetal, { parent: animGroup, embed: 0.012 * S });
    makeStrutBetween('table_towel_bar', [barX, barY, -0.19 * S], [barX, barY, 0.19 * S], 0.011 * S, matMetal, { parent: animGroup, embed: 0.005 * S });
    const towelMesh = markNamedPart(makeMesh('table_linen_towel', makeRoundedBox(0.036 * S, 0.24 * S, 0.19 * S, 0.014 * S, 2, 2.3), matCloth));
    towelMesh.position.set(barX + 0.006 * S, barY - 0.105 * S, 0.02 * S);
    towelMesh.rotation.z = 0.06;
    animGroup.add(towelMesh);

    // ---- 4. Twin Articulated Prismatic-Slide Drawers (Utensil + Flour) ----
    const bayW = (L.tableW - 0.26 * S) * 0.5 - 0.024 * S;
    const drawerCenterX = bayW * 0.5 + 0.038 * S;
    const drawerY = apronY + 0.008 * S;

    // Left Drawer (+X): Pastry Utensil Drawer
    const drawerUtensilPivot = markNamedPart(mountPivotAtLocal('drawer_utensil_pivot', animGroup, [drawerCenterX, drawerY, legInsetZ], {
        role: 'drawer_slide', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [0, L.drawerStroke] }, defaultOpenRatio: openAmount
    }));
    const drawerUtensilOff = makeOffsetGroup(drawerUtensilPivot, 'drawer_utensil_offset', { pos: [0, 0, openAmount * L.drawerStroke] });
    const utensilBox = markNamedPart(makeMesh('drawer_utensil_box', makeRecessedPanel(bayW - 0.016 * S, L.drawerH, L.drawerD, 0.020 * S, L.drawerH * 0.76, 0.005 * S, { upAxis: '+y' }), matTop));
    utensilBox.position.set(0, 0, -L.drawerD * 0.5);
    const utensilFront = makeMesh('drawer_utensil_front', bakeConvexEdgeHighlight(makeRoundedBox(bayW + 0.010 * S, L.drawerH + 0.010 * S, 0.024 * S, 0.008 * S, 2, 2.5)), matFrame);
    utensilFront.position.set(0, 0, 0.012 * S);
    const utensilPull = makeMesh('drawer_utensil_pull', bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.026 * S, 0.026 * S, 0.008 * S, 1, 2.5)), matMetal);
    utensilPull.position.set(0, 0.006 * S, 0.030 * S);
    const scraperBlade = makeMesh('drawer_pastry_scraper', makeRoundedBox(0.11 * S, 0.014 * S, 0.08 * S, 0.003 * S, 1, 2.5), matMetal);
    scraperBlade.position.set(-0.04 * S, -0.028 * S, -L.drawerD * 0.35);
    scraperBlade.rotation.y = 0.22;
    drawerUtensilOff.add(utensilBox, utensilFront, utensilPull, scraperBlade);

    // Right Drawer (-X): Sifted Flour Drawer
    const drawerFlourPivot = markNamedPart(mountPivotAtLocal('drawer_flour_pivot', animGroup, [-drawerCenterX, drawerY, legInsetZ], {
        role: 'drawer_slide', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [0, L.drawerStroke] }, defaultOpenRatio: openAmount * 0.85
    }));
    const drawerFlourOff = makeOffsetGroup(drawerFlourPivot, 'drawer_flour_offset', { pos: [0, 0, openAmount * 0.85 * L.drawerStroke] });
    const flourBox = markNamedPart(makeMesh('drawer_flour_box', makeRecessedPanel(bayW - 0.016 * S, L.drawerH, L.drawerD, 0.020 * S, L.drawerH * 0.76, 0.005 * S, { upAxis: '+y' }), matTop));
    flourBox.position.set(0, 0, -L.drawerD * 0.5);
    const flourFront = makeMesh('drawer_flour_front', bakeConvexEdgeHighlight(makeRoundedBox(bayW + 0.010 * S, L.drawerH + 0.010 * S, 0.024 * S, 0.008 * S, 2, 2.5)), matFrame);
    flourFront.position.set(0, 0, 0.012 * S);
    const flourPull = makeMesh('drawer_flour_pull', bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.026 * S, 0.026 * S, 0.008 * S, 1, 2.5)), matMetal);
    flourPull.position.set(0, 0.006 * S, 0.030 * S);
    const flourMound = makeMesh('drawer_flour_mound', makeSmoothBlob(0.11 * S, { wSeg: 10, hSeg: 8, amp: 0.06, scaleX: 1.35, scaleY: 0.34, scaleZ: 1.25, seed: 19 }), matDough);
    flourMound.position.set(0, -0.018 * S, -L.drawerD * 0.42);
    drawerFlourOff.add(flourBox, flourFront, flourPull, flourMound);

    // ---- 5. Countertop Baking Props (Marble Slab, Dough, Rolling Pin, Bowl, Canister, Timer) ----
    const slabX = -L.tableW * 0.14;
    const slabZ = 0.06 * S;
    const marbleSlab = markNamedPart(makeMesh('prop_marble_slab', bakeConvexEdgeHighlight(makeRoundedBox(0.50 * S, 0.020 * S, 0.40 * S, 0.007 * S, 2, 2.6)), matMarble));
    marbleSlab.position.set(slabX, L.tableH + 0.008 * S, slabZ);
    animGroup.add(marbleSlab);

    const doughMesh = markNamedPart(makeMesh('prop_dough_mound', makeSmoothBlob(0.105 * S, { wSeg: 12, hSeg: 10, amp: 0.07, scaleX: 1.25, scaleY: 0.58, scaleZ: 1.05, seed: 7 }), matDough));
    doughMesh.position.set(slabX - 0.04 * S, L.tableH + 0.058 * S, slabZ - 0.02 * S);
    animGroup.add(doughMesh);

    const pinGeo = makeLatheProfile([
        [0, -0.19 * S], [0.014 * S, -0.19 * S], [0.016 * S, -0.12 * S], [0.010 * S, -0.11 * S],
        [0.028 * S, -0.10 * S], [0.030 * S, 0], [0.028 * S, 0.10 * S],
        [0.010 * S, 0.11 * S], [0.016 * S, 0.12 * S], [0.014 * S, 0.19 * S], [0, 0.19 * S]
    ], 12);
    const rollingPin = markNamedPart(makeMesh('prop_rolling_pin', pinGeo, matTop));
    rollingPin.rotation.set(0, 0.34, -Math.PI * 0.5);
    rollingPin.position.set(slabX + 0.09 * S, L.tableH + 0.044 * S, slabZ + 0.11 * S);
    animGroup.add(rollingPin);
    pinGeo.dispose();

    // Stainless Mixing Bowl + Whisk
    const bowlX = L.tableW * 0.27;
    const bowlZ = 0.02 * S;
    const bowlGeo = makeLatheProfile([
        [0, 0], [0.085 * S, 0], [0.135 * S, 0.07 * S], [0.148 * S, 0.135 * S],
        [0.136 * S, 0.135 * S], [0.124 * S, 0.072 * S], [0.076 * S, 0.014 * S], [0, 0.014 * S]
    ], 16);
    const mixingBowl = markNamedPart(makeMesh('prop_mixing_bowl', bowlGeo, matMetal));
    mixingBowl.position.set(bowlX, L.tableH - 0.004 * S, bowlZ);
    animGroup.add(mixingBowl);
    bowlGeo.dispose();
    makeStrutBetween('prop_whisk_handle', [bowlX - 0.02 * S, L.tableH + 0.03 * S, bowlZ], [bowlX + 0.12 * S, L.tableH + 0.20 * S, bowlZ - 0.06 * S], [0.012 * S, 0.010 * S], matFrame, { parent: animGroup, embed: 0.006 * S });

    // Glazed Ceramic Flour Canister + Circular Label
    const canX = L.tableW * 0.35;
    const canZ = -L.tableD * 0.25;
    const canGeo = makeLatheProfile([
        [0, 0], [0.078 * S, 0], [0.084 * S, 0.03 * S], [0.084 * S, 0.175 * S],
        [0.072 * S, 0.19 * S], [0.082 * S, 0.205 * S], [0.076 * S, 0.22 * S],
        [0.024 * S, 0.23 * S], [0.026 * S, 0.255 * S], [0, 0.26 * S]
    ], 14);
    const flourCanister = markNamedPart(makeMesh('prop_flour_canister', canGeo, matCeramic));
    flourCanister.position.set(canX, L.tableH - 0.004 * S, canZ);
    animGroup.add(flourCanister);
    canGeo.dispose();
    mountSurfaceDecal('prop_flour_canister_label', flourCanister, decalCanisterMat, [0.092 * S, 0.092 * S], { face: '+z', shape: 'circle', surfaceOffset: 0.0045, offsetUV: [0, -0.02 * S] });

    // Vintage Brass Baker's Timer + Circular Dial + Night Indicator
    const timX = -L.tableW * 0.36;
    const timZ = -L.tableD * 0.24;
    const timerBody = markNamedPart(makeMesh('prop_baker_timer', bakeConvexEdgeHighlight(makeRoundedBox(0.115 * S, 0.115 * S, 0.058 * S, 0.028 * S, 2, 2.2)), matMetal));
    timerBody.position.set(timX, L.tableH + 0.054 * S, timZ);
    timerBody.rotation.y = 0.28;
    const timerLed = makeMesh('prop_timer_led', new THREE.SphereGeometry(0.011 * S, 8, 6), matGlow, false);
    timerLed.position.set(0, 0.056 * S, 0);
    timerBody.add(timerLed);
    animGroup.add(timerBody);
    mountSurfaceDecal('prop_baker_timer_dial', timerBody, decalTimerMat, [0.086 * S, 0.086 * S], { face: '+z', shape: 'circle', surfaceOffset: 0.0045 });

    // ---- 6. Lower Shelf Proofing Baskets & Stacked Sheet Pans ----
    const shelfTopY = L.shelfY + 0.026 * S;
    const bannetGeo = makeLatheProfile([
        [0, 0], [0.095 * S, 0], [0.125 * S, 0.035 * S], [0.135 * S, 0.085 * S],
        [0.122 * S, 0.085 * S], [0.112 * S, 0.038 * S], [0.085 * S, 0.014 * S], [0, 0.014 * S]
    ], 14);
    const bannet1 = markNamedPart(makeMesh('prop_banneton_1', bannetGeo, matWicker));
    bannet1.position.set(-L.tableW * 0.26, shelfTopY, 0.02 * S);
    const loafMesh = makeMesh('prop_sourdough_loaf', makeSmoothBlob(0.10 * S, { wSeg: 12, hSeg: 8, amp: 0.06, scaleX: 1.15, scaleY: 0.65, scaleZ: 1.05, seed: 31 }), matBread);
    loafMesh.position.set(-L.tableW * 0.26, shelfTopY + 0.072 * S, 0.02 * S);
    const bannet2 = makeMesh('prop_banneton_2', bannetGeo, matWicker);
    bannet2.position.set(-L.tableW * 0.02, shelfTopY, -0.06 * S);
    animGroup.add(bannet1, loafMesh, bannet2);
    bannetGeo.dispose();

    for (let p = 0; p < 2; p++) {
        const pan = makeMesh(`prop_sheet_pan_${p}`, makeRecessedPanel(0.38 * S - p * 0.014 * S, 0.024 * S, 0.28 * S - p * 0.014 * S, 0.014 * S, 0.018 * S, 0.004 * S, { upAxis: '+y' }), matMetal);
        pan.position.set(L.tableW * 0.24, shelfTopY + 0.012 * S + p * 0.028 * S, 0.03 * S);
        pan.rotation.y = p * 0.05;
        animGroup.add(pan);
    }

    // ---- 7. Optional Overhead Wrought-Iron Pot Rack & Pendant Work Lamps ----
    if (L.hasOverheadRack) {
        const postX = L.tableW * 0.44;
        const postZ = -L.tableD * 0.34;
        const rackTopY = L.tableH + L.rackH;
        const rackFrontZ = 0.08 * S;

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            makeStrutBetween(`rack_post_${tag}`, [sgn * postX, L.tableH - 0.015 * S, postZ], [sgn * postX, rackTopY, postZ], 0.018 * S, matIron, { parent: animGroup, embed: 0.012 * S });
            makeStrutBetween(`rack_arm_${tag}`, [sgn * postX, rackTopY, postZ], [sgn * postX, rackTopY, rackFrontZ], 0.016 * S, matIron, { parent: animGroup, embed: 0.010 * S });
            makeStrutBetween(`rack_brace_${tag}`, [sgn * postX, rackTopY - 0.22 * S, postZ], [sgn * postX, rackTopY, postZ + 0.22 * S], 0.011 * S, matIron, { parent: animGroup, embed: 0.010 * S });
        }
        makeStrutBetween('rack_bar_front', [-postX, rackTopY, rackFrontZ], [postX, rackTopY, rackFrontZ], 0.016 * S, matIron, { parent: animGroup, embed: 0.010 * S });
        makeStrutBetween('rack_bar_back', [-postX, rackTopY, postZ], [postX, rackTopY, postZ], 0.016 * S, matIron, { parent: animGroup, embed: 0.010 * S });
        makeStrutBetween('rack_bar_mid', [-postX, rackTopY, (postZ + rackFrontZ) * 0.5], [postX, rackTopY, (postZ + rackFrontZ) * 0.5], 0.012 * S, matMetal, { parent: animGroup, embed: 0.010 * S });

        const signBoard = markNamedPart(makeMesh('rack_signboard', bakeConvexEdgeHighlight(makeRoundedBox(0.52 * S, 0.145 * S, 0.022 * S, 0.006 * S, 2, 2.5)), matIron));
        signBoard.position.set(0, rackTopY + 0.078 * S, rackFrontZ);
        animGroup.add(signBoard);
        mountSurfaceDecal('rack_signboard_face', signBoard, decalSignMat, [0.48 * S, 0.125 * S], { face: '+z', surfaceOffset: 0.0045 });

        // Twin Hanging Enamel Pendant Work Lamps
        const shadeGeo = makeLatheProfile([
            [0, 0.095 * S], [0.024 * S, 0.095 * S], [0.042 * S, 0.068 * S],
            [0.096 * S, 0], [0.084 * S, 0], [0.032 * S, 0.064 * S], [0, 0.082 * S]
        ], 14);
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const lx = sgn * L.tableW * 0.24;
            const lz = (postZ + rackFrontZ) * 0.5 + 0.03 * S;
            makeStrutBetween(`rack_lamp_stem_${tag}`, [lx, rackTopY, lz], [lx, rackTopY - 0.14 * S, lz], 0.008 * S, matMetal, { parent: animGroup, embed: 0.008 * S });
            const shade = markNamedPart(makeMesh(`rack_lamp_shade_${tag}`, shadeGeo, matIron));
            shade.position.set(lx, rackTopY - 0.22 * S, lz);
            const bulb = makeMesh(`rack_lamp_bulb_${tag}`, new THREE.SphereGeometry(0.030 * S, 8, 6), matGlow, false);
            bulb.position.set(lx, rackTopY - 0.21 * S, lz);
            animGroup.add(shade, bulb);
        }
        shadeGeo.dispose();

        // Hanging Copper Skillet on Rack Mid Bar
        const skilletX = 0.0;
        const skilletZ = (postZ + rackFrontZ) * 0.5;
        makeStrutBetween('rack_skillet_hook', [skilletX, rackTopY, skilletZ], [skilletX, rackTopY - 0.08 * S, skilletZ], 0.007 * S, matMetal, { parent: animGroup, embed: 0.006 * S });
        makeStrutBetween('rack_skillet_handle', [skilletX, rackTopY - 0.07 * S, skilletZ], [skilletX, rackTopY - 0.21 * S, skilletZ], 0.011 * S, matIron, { parent: animGroup, embed: 0.008 * S });
        const panGeo = makeLatheProfile([
            [0, 0], [0.092 * S, 0], [0.105 * S, 0.034 * S], [0.094 * S, 0.034 * S],
            [0.084 * S, 0.008 * S], [0, 0.008 * S]
        ], 14);
        const skilletPan = makeMesh('rack_hanging_skillet', panGeo, matMetal);
        skilletPan.rotation.x = Math.PI * 0.5;
        skilletPan.position.set(skilletX, rackTopY - 0.29 * S, skilletZ - 0.016 * S);
        animGroup.add(skilletPan);
        panGeo.dispose();
    }

    // ---- 8. Standard Sockets & Colliders ----
    addSocket('tabletop_center', animGroup, [0, L.tableH, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('interior_socket', drawerUtensilOff, [0, -0.02 * S, -L.drawerD * 0.45], [0, 0, 0], { accepts: ['pickup', 'prop_small', 'tool'] });
    addSocket('slot_1', drawerFlourOff, [0, -0.02 * S, -L.drawerD * 0.45], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    addSocket('top_stack', animGroup, [0, shelfTopY, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addAutoCollider(animGroup, { name: 'col_bakery_table_main', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}