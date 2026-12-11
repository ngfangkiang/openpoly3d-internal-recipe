// Asset: artisan_coffee_table | Pack: interior | OpenPoly3D V1.0 Recipe
// Mid-century artisan coffee table with turned brass-ferruled legs, slatted lower shelf, sliding drawer, and cozy vignette.

export const meta = {
    id: 'artisan_coffee_table',
    name: 'Artisan Coffee Table',
    pack: 'interior',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.85, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['coffee_table', 'openable_drawer', 'surface_placement', 'lower_shelf_storage'],
    sceneTags: ['coffee_table', 'table', 'furniture', 'interior', 'living_room', 'wood', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'walnut_brass', options: ['walnut_brass', 'nordic_oak', 'espresso_chrome'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        widthSpan: { type: 'number', group: 'proportion', default: 1.20, min: 0.95, max: 1.45, step: 0.05 },
        shelfStyle: { type: 'select', group: 'structure', default: 'slatted_with_decor', options: ['slatted_with_decor', 'slatted_clean', 'open_minimal'] },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Walnut Living Room', values: { colorway: 'walnut_brass', accentColor: '', widthSpan: 1.20, shelfStyle: 'slatted_with_decor', openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Minimalist', values: { colorway: 'nordic_oak', accentColor: '', widthSpan: 0.95, shelfStyle: 'open_minimal', openAmount: 0.0, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Wide Open Lounge', values: { colorway: 'espresso_chrome', accentColor: '', widthSpan: 1.45, shelfStyle: 'slatted_with_decor', openAmount: 0.8, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Evening Candlelight', values: { colorway: 'walnut_brass', accentColor: '#FF9E2C', widthSpan: 1.25, shelfStyle: 'slatted_with_decor', openAmount: 0.4, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Nordic Slatted Clean', values: { colorway: 'nordic_oak', accentColor: '#00E5FF', widthSpan: 1.30, shelfStyle: 'slatted_clean', openAmount: 0.2, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['cozy_lounge_sofa', 'midcentury_floor_lamp', 'ceramic_tea_set', 'woven_living_rug'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['walnut_brass', 'nordic_oak', 'espresso_chrome'], 'walnut_brass');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const widthSpan = clamp(options.widthSpan, 0.95, 1.45, 1.20);
    const shelfStyle = pick(options.shelfStyle, ['slatted_with_decor', 'slatted_clean', 'open_minimal'], 'slatted_with_decor');
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, widthSpan, shelfStyle, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        walnut_brass: {
            wood: '#8A5A33', woodDark: '#5E3A1E', metal: '#D4A24C',
            leather: '#4B5B52', ceramic: '#FFF4E4', clothA: '#C93B4B', clothB: '#2F6FD6',
            paper: '#F6ECD9', glass: '#B8E3F5', glow: '#FF9E2C'
        },
        nordic_oak: {
            wood: '#D6B68B', woodDark: '#A98357', metal: '#B8C4D0',
            leather: '#5A6B7C', ceramic: '#F2F6FA', clothA: '#3B8C5A', clothB: '#D97B38',
            paper: '#FFF8EB', glass: '#CDEBF8', glow: '#FFE08A'
        },
        espresso_chrome: {
            wood: '#46372E', woodDark: '#2E231D', metal: '#C6D1DC',
            leather: '#6A3B2E', ceramic: '#E8ECF0', clothA: '#2F6FD6', clothB: '#C93B4B',
            paper: '#EFE5D4', glass: '#A7DDF5', glow: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.walnut_brass;
    const glowHex = resolveHex(accentColor, pal.glow);

    const hasLowerShelf = shelfStyle !== 'open_minimal';
    const hasTableDecor = shelfStyle === 'slatted_with_decor';
    const tableW = widthSpan * S;
    const tableD = 0.64 * S;
    const tableH = 0.45 * S;
    const topThick = 0.044 * S;
    const apronH = 0.112 * S;
    const legInset = 0.088 * S;
    const drawerW = Math.min(0.48 * S, tableW * 0.44);

    const L = strictLayout({
        S, tableW, tableD, tableH, topThick, apronH,
        apronY: tableH - topThick - apronH * 0.5 + 0.006 * S,
        legH: tableH - topThick + 0.012 * S,
        legX: tableW * 0.5 - legInset,
        legZ: tableD * 0.5 - legInset,
        shelfY: 0.145 * S,
        drawerW,
        drawerH: apronH - 0.024 * S,
        drawerD: tableD - 0.175 * S,
        drawerStroke: 0.24 * S,
        hasLowerShelf: hasLowerShelf ? 1 : 0,
        hasTableDecor: hasTableDecor ? 1 : 0
    });

    const sm = roleProfile.smoothness || 2.4;
    const matWood = makeMat('mat_table_wood', 'wood_natural', { color: pal.wood, roughness: 0.72, metalness: 0.02 });
    const matWoodDark = makeMat('mat_table_wood_dark', 'wood_natural', { color: pal.woodDark, roughness: 0.76, metalness: 0.02 });
    const matMetal = makeMat('mat_table_metal', 'metal_hardware', { color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90 });
    const matLeather = makeMat('mat_table_leather', 'secondary_trim', { color: pal.leather, roughness: 0.80, metalness: 0.02, microKind: 'leather' });
    const matCeramic = makeMat('mat_table_ceramic', 'primary_surface', { color: pal.ceramic, roughness: 0.34, metalness: 0.04 });
    const matCoffee = makeMat('mat_table_coffee', 'primary_surface', { color: '#3B2314', roughness: 0.12, metalness: 0.08 });
    const matClothA = makeMat('mat_table_cloth_a', 'cloth_accent', { color: pal.clothA, roughness: 0.86, metalness: 0.01, microKind: 'cloth_fold' });
    const matClothB = makeMat('mat_table_cloth_b', 'cloth_accent', { color: pal.clothB, roughness: 0.86, metalness: 0.01, microKind: 'cloth_fold' });
    const matPaper = makeMat('mat_table_paper', 'secondary_trim', { color: pal.paper, roughness: 0.88, metalness: 0.0 });
    const matGlass = makeMat('mat_table_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.34, side: THREE.FrontSide, depthWrite: false
    });
    const matGlow = makeMat('mat_table_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.04,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });

    const matBookDecal = makeCanvasDecal('mat_book_cover_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = '#E8C57B';
        ctx.lineWidth = Math.max(4, w * 0.025);
        ctx.strokeRect(w * 0.08, h * 0.08, w * 0.84, h * 0.84);
        ctx.fillStyle = '#FFF6E5';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.font = `bold ${Math.round(w * 0.14)}px sans-serif`;
        ctx.fillText('NORDIC', w * 0.5, h * 0.34, w * 0.72);
        ctx.font = `bold ${Math.round(w * 0.11)}px sans-serif`;
        ctx.fillText('LIVING', w * 0.5, h * 0.50, w * 0.72);
        ctx.fillStyle = '#E8C57B';
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.70, w * 0.09, 0, Math.PI * 2);
        ctx.fill();
    }, { size: 512, roughness: 0.65, metalness: 0.05 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.walnut_brass;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_table_wood) matByName.mat_table_wood.color.set(p.wood);
        if (matByName.mat_table_wood_dark) matByName.mat_table_wood_dark.color.set(p.woodDark);
        if (matByName.mat_table_metal) matByName.mat_table_metal.color.set(p.metal);
        if (matByName.mat_table_leather) matByName.mat_table_leather.color.set(p.leather);
        if (matByName.mat_table_ceramic) matByName.mat_table_ceramic.color.set(p.ceramic);
        if (matByName.mat_table_cloth_a) matByName.mat_table_cloth_a.color.set(p.clothA);
        if (matByName.mat_table_cloth_b) matByName.mat_table_cloth_b.color.set(p.clothB);
        if (matByName.mat_table_paper) matByName.mat_table_paper.color.set(p.paper);
        if (matByName.mat_table_glass) matByName.mat_table_glass.color.set(p.glass);
        if (matByName.mat_table_glow) {
            matByName.mat_table_glow.color.set(g);
            setDayEmissive(matByName.mat_table_glow, g, 0.28);
            setNightEmissive(matByName.mat_table_glow, g, 1.65);
        }
    });

    // Primary tabletop + subtle stepped under-bevel plinth
    const topMesh = markNamedPart(makeMesh('table_top', bakeConvexEdgeHighlight(makeRoundedBox(L.tableW, L.topThick, L.tableD, 0.018 * S, 2, sm)), matWood));
    topMesh.position.set(0, L.tableH - L.topThick * 0.5, 0);
    const topUnderPlinth = makeMesh('table_top_under_plinth', makeRoundedBox(L.tableW - 0.045 * S, 0.016 * S, L.tableD - 0.045 * S, 0.007 * S, 1, 2.5), matWoodDark);
    topUnderPlinth.position.set(0, L.tableH - L.topThick - 0.004 * S, 0);
    animGroup.add(topMesh, topUnderPlinth);

    // Continuous apron box framing (front recessed bay, solid sides, detailed recessed back)
    const apronBackZ = -L.tableD * 0.5 + 0.068 * S;
    const apronFrontZ = L.tableD * 0.5 - 0.068 * S;
    const apronBack = markNamedPart(makeMesh('table_apron_back', makeRecessedPanel(L.tableW - 0.145 * S, L.apronH, 0.030 * S, 0.020 * S, 0.013 * S, 0.005 * S), matWood));
    apronBack.rotation.y = Math.PI;
    apronBack.position.set(0, L.apronY, apronBackZ);
    const backBadge = makeMesh('table_rear_brass_badge', bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.032 * S, 0.010 * S, 0.004 * S, 1, 2.5)), matMetal);
    backBadge.position.set(0, L.apronY, apronBackZ - 0.008 * S);
    animGroup.add(apronBack, backBadge);

    const apronWingW = Math.max(0.08 * S, (L.tableW - 0.145 * S - L.drawerW - 0.016 * S) * 0.5);
    const wingCenterX = L.drawerW * 0.5 + 0.008 * S + apronWingW * 0.5;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const sideApron = markNamedPart(makeMesh(`table_apron_side_${tag}`, makeRecessedPanel(L.tableD - 0.145 * S, L.apronH, 0.030 * S, 0.020 * S, 0.012 * S, 0.005 * S), matWood));
        sideApron.rotation.y = sgn * Math.PI * 0.5;
        sideApron.position.set(sgn * (L.tableW * 0.5 - 0.068 * S), L.apronY, 0);
        const frontWing = makeMesh(`table_apron_front_${tag}`, makeRoundedBox(apronWingW, L.apronH, 0.028 * S, 0.006 * S, 1, 2.5), matWood);
        frontWing.position.set(sgn * wingCenterX, L.apronY, apronFrontZ);
        const bracket = makeMesh(`table_corner_bracket_${tag}_f`, bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.036 * S, 0.032 * S, 0.006 * S, 1, 2.5)), matMetal);
        bracket.position.set(sgn * (L.tableW * 0.5 - 0.072 * S), L.apronY - L.apronH * 0.35, apronFrontZ - 0.004 * S);
        const bracketB = makeMesh(`table_corner_bracket_${tag}_b`, bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.036 * S, 0.032 * S, 0.006 * S, 1, 2.5)), matMetal);
        bracketB.position.set(sgn * (L.tableW * 0.5 - 0.072 * S), L.apronY - L.apronH * 0.35, apronBackZ + 0.004 * S);
        animGroup.add(sideApron, frontWing, bracket, bracketB);
    }

    // Recessed drawer bay floor & under-apron night accent strip
    const bayFloor = makeMesh('table_drawer_bay_floor', makeRoundedBox(L.drawerW + 0.03 * S, 0.014 * S, L.tableD - 0.15 * S, 0.004 * S, 1, 2.5), matWoodDark);
    bayFloor.position.set(0, L.apronY - L.apronH * 0.5 + 0.007 * S, 0);
    const underLed = makeMesh('table_under_glow_strip', makeRoundedBox(L.drawerW * 0.85, 0.008 * S, 0.012 * S, 0.003 * S, 1, 2.5), matGlow, false);
    underLed.position.set(0, L.apronY - L.apronH * 0.5 - 0.003 * S, apronFrontZ - 0.025 * S);
    animGroup.add(bayFloor, underLed);

    // Turned legs + brass ferrules & collars + perimeter stretchers
    const legGeo = makeLatheProfile([[0, 0], [0.015 * S, 0], [0.019 * S, 0.048 * S], [0.027 * S, L.legH], [0, L.legH]], 12);
    const ferruleGeo = makeLatheProfile([[0, 0], [0.0165 * S, 0], [0.0205 * S, 0.056 * S], [0, 0.056 * S]], 12);
    const collarGeo = makeLatheProfile([[0, 0], [0.029 * S, 0], [0.030 * S, 0.022 * S], [0, 0.022 * S]], 12);
    const collarY = L.apronY - L.apronH * 0.5 - 0.018 * S;

    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const lx = sx * L.legX;
            const lz = sz * L.legZ;
            const leg = markNamedPart(makeMesh(`table_leg_${tag}`, legGeo, matWood));
            leg.position.set(lx, 0, lz);
            const ferrule = makeMesh(`table_ferrule_${tag}`, ferruleGeo, matMetal);
            ferrule.position.set(lx, 0, lz);
            const collar = makeMesh(`table_collar_${tag}`, collarGeo, matMetal);
            collar.position.set(lx, collarY, lz);
            animGroup.add(leg, ferrule, collar);
        }
        makeStrutBetween(`table_stretcher_side_${sx > 0 ? 'l' : 'r'}`, [sx * L.legX, L.shelfY, -L.legZ], [sx * L.legX, L.shelfY, L.legZ], 0.013 * S, matWoodDark, { parent: animGroup, embed: 0.014 * S });
    }
    makeStrutBetween('table_stretcher_front', [-L.legX, L.shelfY, L.legZ], [L.legX, L.shelfY, L.legZ], 0.014 * S, matWoodDark, { parent: animGroup, embed: 0.014 * S });
    makeStrutBetween('table_stretcher_back', [-L.legX, L.shelfY, -L.legZ], [L.legX, L.shelfY, -L.legZ], 0.014 * S, matWoodDark, { parent: animGroup, embed: 0.014 * S });
    legGeo.dispose(); ferruleGeo.dispose(); collarGeo.dispose();

    // Optional lower slatted storage shelf (structure knob)
    if (hasLowerShelf) {
        const slatSpanX = L.legX * 2 - 0.05 * S;
        const slatSpanZ = L.legZ * 2 - 0.05 * S;
        const slatCount = 6;
        const slatW = slatSpanX;
        const slatD = (slatSpanZ / slatCount) * 0.68;
        const slatY = L.shelfY + 0.020 * S;
        for (let i = 0; i < slatCount; i++) {
            const frac = (i / (slatCount - 1)) - 0.5;
            const sz = frac * (slatSpanZ - slatD);
            const slat = makeMesh(`table_shelf_slat_${i + 1}`, makeRoundedBox(slatW, 0.016 * S, slatD, 0.005 * S, 1, 2.5), matWood);
            slat.position.set(0, slatY, sz);
            animGroup.add(slat);
        }
        for (const sx of [-1, 1]) {
            const cleat = makeMesh(`table_shelf_cleat_${sx > 0 ? 'l' : 'r'}`, makeRoundedBox(0.026 * S, 0.018 * S, slatSpanZ + 0.01 * S, 0.005 * S, 1, 2.5), matWoodDark);
            cleat.position.set(sx * (L.legX - 0.032 * S), L.shelfY + 0.008 * S, 0);
            animGroup.add(cleat);
        }
        const lowerBook = makeMesh('table_shelf_magazine', makeRoundedBox(0.24 * S, 0.026 * S, 0.18 * S, 0.006 * S, 1, 2.4), matClothB);
        lowerBook.position.set(-L.tableW * 0.18, slatY + 0.021 * S, 0.02 * S);
        lowerBook.rotation.y = 0.08;
        animGroup.add(lowerBook);
    }

    // Articulated sliding front drawer (prismatic_slide)
    const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_main_pivot', animGroup, [0, L.apronY, apronFrontZ], {
        role: 'drawer_slide', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [0, L.drawerStroke] }, defaultOpenRatio: openAmount
    }));
    const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_slide_offset', { pos: [0, 0, openAmount * L.drawerStroke] });
    const drawerBox = markNamedPart(makeMesh('table_drawer_box', makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.016 * S, L.drawerH * 0.78, 0.004 * S, { upAxis: '+y' }), matWoodDark));
    drawerBox.position.set(0, 0, -L.drawerD * 0.5);
    const drawerFront = markNamedPart(makeMesh('table_drawer_front', bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.014 * S, L.drawerH + 0.012 * S, 0.022 * S, 0.007 * S, 2, sm)), matWood));
    drawerFront.position.set(0, 0, 0.009 * S);
    const drawerPlate = makeMesh('table_drawer_escutcheon', bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.030 * S, 0.006 * S, 0.002 * S, 1, 2.5)), matMetal);
    drawerPlate.position.set(0, 0, 0.021 * S);
    const drawerPull = makeMesh('table_drawer_pull', bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.018 * S, 0.016 * S, 0.006 * S, 1, 2.5)), matMetal);
    drawerPull.position.set(0, 0, 0.036 * S);
    for (const sx of [-1, 1]) {
        const post = makeMesh(`table_drawer_pull_post_${sx > 0 ? 'l' : 'r'}`, makeRoundedBox(0.012 * S, 0.012 * S, 0.018 * S, 0.003 * S, 1, 2.5), matMetal);
        post.position.set(sx * 0.042 * S, 0, 0.027 * S);
        drawerOff.add(post);
    }
    const drawerNotebook = makeMesh('table_drawer_notebook', makeRoundedBox(0.15 * S, 0.018 * S, 0.11 * S, 0.004 * S, 1, 2.4), matPaper);
    drawerNotebook.position.set(0.04 * S, -L.drawerH * 0.24, -L.drawerD * 0.44);
    drawerNotebook.rotation.y = 0.14;
    drawerOff.add(drawerBox, drawerFront, drawerPlate, drawerPull, drawerNotebook);

    // Optional cozy tabletop vignette (structure knob)
    if (hasTableDecor) {
        const trayX = -L.tableW * 0.22;
        const trayZ = 0.03 * S;
        const trayW = 0.34 * S;
        const trayD = 0.24 * S;
        const trayH = 0.026 * S;
        const tray = markNamedPart(makeMesh('decor_serving_tray', makeRecessedPanel(trayW, trayH, trayD, 0.014 * S, 0.018 * S, 0.004 * S, { upAxis: '+y' }), matLeather));
        tray.position.set(trayX, L.tableH + trayH * 0.5 - 0.002 * S, trayZ);
        tray.rotation.y = (rand() - 0.5) * 0.08;
        animGroup.add(tray);

        for (const sx of [-1, 1]) {
            const handle = makeMesh(`decor_tray_handle_${sx > 0 ? 'l' : 'r'}`, bakeConvexEdgeHighlight(makeRoundedBox(0.012 * S, 0.016 * S, 0.075 * S, 0.005 * S, 1, 2.5)), matMetal);
            handle.position.set(sx * (trayW * 0.5 + 0.002 * S), 0.008 * S, 0);
            tray.add(handle);
        }

        // Ceramic coffee mug + coaster inside tray
        const trayFloorY = -trayH * 0.5 + 0.009 * S;
        const coaster = makeMesh('decor_mug_coaster', makeLatheProfile([[0, 0], [0.052 * S, 0], [0.052 * S, 0.006 * S], [0, 0.006 * S]], 14), matWoodDark);
        coaster.position.set(-0.07 * S, trayFloorY, 0.02 * S);
        const mugGeo = makeLatheProfile([
            [0, 0], [0.034 * S, 0], [0.042 * S, 0.016 * S], [0.044 * S, 0.078 * S],
            [0.039 * S, 0.084 * S], [0.034 * S, 0.080 * S], [0.033 * S, 0.068 * S], [0, 0.068 * S]
        ], 14);
        const mug = markNamedPart(makeMesh('decor_coffee_mug', mugGeo, matCeramic));
        mug.position.set(-0.07 * S, trayFloorY + 0.005 * S, 0.02 * S);
        const mugHandleGeo = makeTaperedTube([
            [0.040 * S, 0.062 * S, 0], [0.066 * S, 0.056 * S, 0],
            [0.066 * S, 0.026 * S, 0], [0.038 * S, 0.020 * S, 0]
        ], 0.0065 * S, 10, 8);
        const mugHandle = makeMesh('decor_mug_handle', mugHandleGeo, matCeramic);
        mug.add(mugHandle);
        const coffeeDisc = makeMesh('decor_mug_coffee', makeLatheProfile([[0, 0], [0.035 * S, 0], [0.035 * S, 0.004 * S], [0, 0.004 * S]], 12), matCoffee);
        coffeeDisc.position.set(0, 0.068 * S, 0);
        mug.add(coffeeDisc);
        tray.add(coaster, mug);
        mugGeo.dispose(); mugHandleGeo.dispose();

        // Warm glass candle lantern inside tray
        const candleBase = makeMesh('decor_candle_base', makeLatheProfile([[0, 0], [0.046 * S, 0], [0.046 * S, 0.012 * S], [0, 0.012 * S]], 14), matMetal);
        candleBase.position.set(0.075 * S, trayFloorY, -0.015 * S);
        const candleWax = makeMesh('decor_candle_wax', makeLatheProfile([[0, 0], [0.028 * S, 0], [0.028 * S, 0.052 * S], [0, 0.052 * S]], 12), matPaper);
        candleWax.position.set(0, 0.010 * S, 0);
        const candleFlame = makeMesh('decor_candle_flame', makeLatheProfile([[0, 0], [0.010 * S, 0.008 * S], [0.006 * S, 0.024 * S], [0, 0.032 * S]], 10), matGlow, false);
        candleFlame.position.set(0, 0.060 * S, 0);
        const candleGlass = makeMesh('decor_candle_glass', makeLatheProfile([[0, 0], [0.042 * S, 0], [0.045 * S, 0.055 * S], [0.040 * S, 0.110 * S], [0, 0.110 * S]], 14), matGlass, false);
        candleGlass.position.set(0, 0.010 * S, 0);
        candleBase.add(candleWax, candleFlame, candleGlass);
        tray.add(candleBase);

        // Stacked hardcover art books on +X side with 512px cover decal
        const bookX = L.tableW * 0.24;
        const bookZ = -0.04 * S;
        const bookBot = markNamedPart(makeMesh('decor_art_book_bottom', makeRoundedBox(0.26 * S, 0.030 * S, 0.20 * S, 0.006 * S, 2, 2.5), matClothB));
        bookBot.position.set(bookX, L.tableH + 0.014 * S, bookZ);
        bookBot.rotation.y = -0.09;
        const bookBotPages = makeMesh('decor_art_book_bottom_pages', makeRoundedBox(0.246 * S, 0.022 * S, 0.188 * S, 0.003 * S, 1, 2.5), matPaper);
        bookBotPages.position.set(0.009 * S, 0, 0);
        bookBot.add(bookBotPages);

        const bookTop = markNamedPart(makeMesh('decor_art_book_top', makeRoundedBox(0.22 * S, 0.026 * S, 0.17 * S, 0.005 * S, 2, 2.5), matClothA));
        bookTop.position.set(bookX - 0.01 * S, L.tableH + 0.042 * S, bookZ + 0.01 * S);
        bookTop.rotation.y = 0.06;
        const bookTopPages = makeMesh('decor_art_book_top_pages', makeRoundedBox(0.208 * S, 0.018 * S, 0.158 * S, 0.003 * S, 1, 2.5), matPaper);
        bookTopPages.position.set(0.008 * S, 0, 0);
        bookTop.add(bookTopPages);
        animGroup.add(bookBot, bookTop);

        mountSurfaceDecal('decor_art_book_cover_decal', bookTop, matBookDecal, [0.16 * S, 0.13 * S], {
            face: '+y', surfaceOffset: 0.0045, conformToSurface: 'auto'
        });
    }

    // Standard sockets & analytical collider
    addSocket('tabletop_center', animGroup, [0, L.tableH, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('slot_1', animGroup, [-L.tableW * 0.26, L.tableH, 0.02 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('slot_2', animGroup, [L.tableW * 0.26, L.tableH, -0.02 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('interior_socket', drawerOff, [0, -L.drawerH * 0.20, -L.drawerD * 0.44], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    addAutoCollider(animGroup, { name: 'col_coffee_table_main', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}