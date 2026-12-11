// Asset: artisan_side_table | Pack: interior | OpenPoly3D V1.0 Recipe
// Archetype: ergonomic_furniture | Rig: hinge_mechanism (prismatic_slide drawer)

export const meta = {
    id: 'artisan_side_table',
    name: 'Artisan Side Table',
    pack: 'interior',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.45, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['side_table', 'openable_drawer', 'surface_placement', 'accent_lighting'],
    sceneTags: ['side_table', 'nightstand', 'furniture', 'interior', 'wood', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'walnut_brass', options: ['walnut_brass', 'nordic_oak', 'sage_cream'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        widthSpan: { type: 'number', group: 'proportion', default: 0.54, min: 0.46, max: 0.64, step: 0.02 },
        accessoryLayout: { type: 'select', group: 'structure', default: 'cozy_full', options: ['cozy_full', 'shelf_only', 'minimal_top'] },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.90, max: 1.10, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Walnut Artisan Table', values: { colorway: 'walnut_brass', accentColor: '', widthSpan: 0.54, accessoryLayout: 'cozy_full', openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Minimalist', values: { colorway: 'nordic_oak', accentColor: '', widthSpan: 0.46, accessoryLayout: 'minimal_top', openAmount: 0.0, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Wide Sage Nightstand', values: { colorway: 'sage_cream', accentColor: '', widthSpan: 0.64, accessoryLayout: 'cozy_full', openAmount: 0.8, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Warm Bedside Glow', values: { colorway: 'walnut_brass', accentColor: '#FF9E2C', widthSpan: 0.56, accessoryLayout: 'cozy_full', openAmount: 0.4, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Nordic Shelf Table', values: { colorway: 'nordic_oak', accentColor: '#00E5FF', widthSpan: 0.58, accessoryLayout: 'shelf_only', openAmount: 0.2, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['cozy_reading_armchair', 'artisan_floor_lamp', 'midcentury_coffee_table', 'ceramic_table_lamp'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeCanvasDecal, mountSurfaceDecal, mountOnBounds,
        mountPivotAtLocal, makeOffsetGroup, makeRoundedBox, makeRecessedPanel,
        makeLatheProfile, makeTaperedTube, makeStrutBetween, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['walnut_brass', 'nordic_oak', 'sage_cream'], 'walnut_brass');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const widthSpan = clamp(options.widthSpan, 0.46, 0.64, 0.54);
    const accessoryLayout = pick(options.accessoryLayout, ['cozy_full', 'shelf_only', 'minimal_top'], 'cozy_full');
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.90, 1.10, 1.0);

    setAppliedOptions({ colorway, accentColor, widthSpan, accessoryLayout, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });
    const smooth = clamp(roleProfile.smoothness, 2.25, 2.60, 2.45);
    const hasLowerShelf = accessoryLayout !== 'minimal_top';
    const hasTableProps = accessoryLayout === 'cozy_full';

    const PALETTES = {
        walnut_brass: { wood: '#8B5A32', trimWood: '#643D1E', brass: '#D4A24C', ceramic: '#E8DFD1', shade: '#FFF6E5', bookA: '#3B6E5C', bookB: '#B84A39', glow: '#FF9E2C' },
        nordic_oak: { wood: '#CFA97E', trimWood: '#A88055', brass: '#C0C9D4', ceramic: '#2F6FD6', shade: '#F8F4EC', bookA: '#4A5D73', bookB: '#D4A24C', glow: '#FFF2A6' },
        sage_cream: { wood: '#7C947D', trimWood: '#596E5B', brass: '#D4A24C', ceramic: '#FFF6E5', shade: '#F5EAD6', bookA: '#C96A4B', bookB: '#475A6E', glow: '#FFB85C' }
    };
    const pal = PALETTES[colorway] || PALETTES.walnut_brass;
    const glowHex = resolveHex(accentColor, pal.glow);

    const tableW = widthSpan * S;
    const tableH = 0.69 * S;
    const tableD = 0.46 * S;
    const topThick = 0.040 * S;
    const cabW = tableW - 0.048 * S;
    const cabH = 0.175 * S;
    const cabD = tableD - 0.048 * S;
    const cabCenterY = tableH - topThick - cabH * 0.5 + 0.008 * S;
    const wallT = 0.024 * S;

    const L = strictLayout({
        S, tableW, tableH, tableD, topThick, cabW, cabH, cabD, cabCenterY, wallT,
        legH: cabCenterY - cabH * 0.5 + 0.024 * S,
        legInsetX: cabW * 0.5 - 0.036 * S,
        legInsetZ: cabD * 0.5 - 0.036 * S,
        shelfY: 0.175 * S,
        shelfW: cabW - 0.036 * S,
        shelfD: cabD - 0.036 * S,
        drawerW: cabW - 2 * wallT - 0.014 * S,
        drawerH: cabH - 2 * wallT - 0.014 * S,
        drawerD: cabD - 0.048 * S,
        drawerStroke: 0.24 * S,
        rLegBot: 0.015 * S,
        rLegTop: 0.026 * S,
        rMug: 0.038 * S
    });

    const matWood = makeMat('mat_table_wood', 'wood_natural', { color: pal.wood, roughness: 0.72, metalness: 0.02 });
    const matTrimWood = makeMat('mat_table_trim_wood', 'wood_natural', { color: pal.trimWood, roughness: 0.76, metalness: 0.02 });
    const matBrass = makeMat('mat_table_brass', 'metal_hardware', { color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90 });
    const matCeramic = makeMat('mat_table_ceramic', 'primary_surface', { color: pal.ceramic, roughness: 0.34, metalness: 0.04 });
    const matShade = makeMat('mat_lamp_shade', 'cloth_accent', { color: pal.shade, roughness: 0.86, metalness: 0.0, microKind: 'cloth_fold' });
    const matBookA = makeMat('mat_book_a', 'secondary_trim', { color: pal.bookA, roughness: 0.78, metalness: 0.02, microKind: 'leather' });
    const matBookB = makeMat('mat_book_b', 'secondary_trim', { color: pal.bookB, roughness: 0.78, metalness: 0.02, microKind: 'leather' });
    const matPages = makeMat('mat_book_pages', 'secondary_trim', { color: '#F3EAD8', roughness: 0.88, metalness: 0.0 });
    const matCoffee = makeMat('mat_coffee_brew', 'glass_clear', { color: '#3B2314', roughness: 0.14, metalness: 0.05 });
    const matGlow = makeMat('mat_lamp_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22, nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const matPlaqueDecal = makeCanvasDecal('mat_makers_plaque_decal', (ctx, w, h) => {
        ctx.fillStyle = '#3B2A1A';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = Math.max(4, w * 0.025);
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = '#F5DCA0';
        ctx.font = `bold ${Math.round(h * 0.32)}px serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('ARTISAN WORKSHOP', w * 0.5, h * 0.38, w * 0.82);
        ctx.font = `${Math.round(h * 0.22)}px sans-serif`;
        ctx.fillText('NO. 104 · SOLID TIMBER', w * 0.5, h * 0.68, w * 0.80);
    }, { width: 256, height: 128, roughness: 0.32, metalness: 0.45, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.walnut_brass;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_table_wood) matByName.mat_table_wood.color.set(p.wood);
        if (matByName.mat_table_trim_wood) matByName.mat_table_trim_wood.color.set(p.trimWood);
        if (matByName.mat_table_brass) matByName.mat_table_brass.color.set(p.brass);
        if (matByName.mat_table_ceramic) matByName.mat_table_ceramic.color.set(p.ceramic);
        if (matByName.mat_lamp_shade) matByName.mat_lamp_shade.color.set(p.shade);
        if (matByName.mat_book_a) matByName.mat_book_a.color.set(p.bookA);
        if (matByName.mat_book_b) matByName.mat_book_b.color.set(p.bookB);
        if (matByName.mat_lamp_glow) {
            matByName.mat_lamp_glow.color.set(g);
            setDayEmissive(matByName.mat_lamp_glow, g, 0.22);
            setNightEmissive(matByName.mat_lamp_glow, g, 1.55);
        }
    });

    // Primary: Tabletop + under-bevel trim + recessed drawer cabinet
    const topMesh = markNamedPart(makeMesh('table_top_slab', bakeConvexEdgeHighlight(makeRoundedBox(L.tableW, L.topThick, L.tableD, 0.014 * S, 2, smooth)), matWood));
    topMesh.position.set(0, L.tableH - L.topThick * 0.5, 0);
    const topTrimBand = makeMesh('table_top_trim_band', makeRoundedBox(L.tableW - 0.024 * S, 0.014 * S, L.tableD - 0.024 * S, 0.005 * S, 1, smooth), matTrimWood);
    topTrimBand.position.set(0, L.tableH - L.topThick - 0.004 * S, 0);
    const cabinetBox = markNamedPart(makeMesh('table_cabinet_box', makeRecessedPanel(L.cabW, L.cabH, L.cabD, L.wallT, L.cabD - 0.032 * S, 0.007 * S, { upAxis: '+z' }), matWood));
    cabinetBox.position.set(0, L.cabCenterY, 0);
    animGroup.add(topMesh, topTrimBand, cabinetBox);

    // Back 3/4 Detail: Wainscoting panel, brass cable grommet, maker's brass plaque
    const backWainscot = markNamedPart(makeMesh('table_back_wainscot', makeRecessedPanel(L.cabW - 0.06 * S, L.cabH - 0.036 * S, 0.018 * S, 0.016 * S, 0.008 * S, 0.004 * S, { upAxis: '-z' }), matTrimWood));
    backWainscot.position.set(0, L.cabCenterY, -L.cabD * 0.5 - 0.004 * S);
    animGroup.add(backWainscot);

    const gromGeo = makeLatheProfile([[0, 0], [0.020 * S, 0], [0.020 * S, 0.010 * S], [0.012 * S, 0.010 * S], [0.012 * S, 0.004 * S], [0, 0.004 * S]], 12);
    const backGrommet = makeMesh('table_back_grommet', gromGeo, matBrass);
    backGrommet.rotation.x = -Math.PI * 0.5;
    backGrommet.position.set(L.cabW * 0.30, L.cabCenterY + 0.025 * S, -L.cabD * 0.5 - 0.005 * S);
    animGroup.add(backGrommet);
    gromGeo.dispose();

    const plaquePlate = makeMesh('table_back_plaque_plate', makeRoundedBox(0.115 * S, 0.048 * S, 0.008 * S, 0.003 * S, 1, 2.5), matBrass);
    mountOnBounds(plaquePlate, backWainscot, '-z', 0.002 * S, [-L.cabW * 0.08, -0.008 * S, 0], animGroup);
    mountSurfaceDecal('table_back_plaque_decal', plaquePlate, matPlaqueDecal, [0.104 * S, 0.040 * S], { face: '-z', surfaceOffset: 0.0042 * S, conformToSurface: 'auto', parent: animGroup });

    // Secondary: Turned tapered legs, brass ferrules, upper brass collars & perimeter stretchers
    const legGeo = makeLatheProfile([
        [0, 0], [L.rLegBot, 0], [L.rLegBot * 1.12, 0.06 * S],
        [L.rLegTop * 0.88, L.legH * 0.72], [L.rLegTop, L.legH], [0, L.legH]
    ], 12);
    const ferruleGeo = makeLatheProfile([
        [0, 0], [L.rLegBot + 0.003 * S, 0], [L.rLegBot * 1.15 + 0.003 * S, 0.062 * S], [0, 0.062 * S]
    ], 12);
    const collarGeo = makeLatheProfile([
        [0, 0], [L.rLegTop + 0.004 * S, 0], [L.rLegTop + 0.006 * S, 0.016 * S], [L.rLegTop + 0.003 * S, 0.024 * S], [0, 0.024 * S]
    ], 12);

    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const lx = sx * L.legInsetX;
            const lz = sz * L.legInsetZ;
            const leg = markNamedPart(makeMesh(`table_leg_${tag}`, legGeo, matTrimWood));
            leg.position.set(lx, 0, lz);
            const ferrule = makeMesh(`table_ferrule_${tag}`, ferruleGeo, matBrass);
            ferrule.position.set(lx, 0, lz);
            const collar = makeMesh(`table_leg_collar_${tag}`, collarGeo, matBrass);
            collar.position.set(lx, L.cabCenterY - L.cabH * 0.5 - 0.018 * S, lz);
            animGroup.add(leg, ferrule, collar);
        }
        makeStrutBetween(
            `table_stretcher_${sx > 0 ? 'l' : 'r'}`,
            [sx * L.legInsetX, L.shelfY, -L.legInsetZ],
            [sx * L.legInsetX, L.shelfY, L.legInsetZ],
            0.011 * S, matTrimWood, { parent: animGroup, embed: 0.014 * S }
        );
    }
    makeStrutBetween('table_stretcher_back', [-L.legInsetX, L.shelfY, -L.legInsetZ], [L.legInsetX, L.shelfY, -L.legInsetZ], 0.011 * S, matTrimWood, { parent: animGroup, embed: 0.014 * S });
    if (hasLowerShelf) {
        makeStrutBetween('table_stretcher_front', [-L.legInsetX, L.shelfY, L.legInsetZ], [L.legInsetX, L.shelfY, L.legInsetZ], 0.011 * S, matTrimWood, { parent: animGroup, embed: 0.014 * S });
    }
    legGeo.dispose(); ferruleGeo.dispose(); collarGeo.dispose();

    // Articulated Sliding Drawer (prismatic_slide, zeroed pivot + offset sink)
    const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_main_pivot', animGroup, [0, L.cabCenterY, L.cabD * 0.5], {
        role: 'drawer_slide', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [0, L.drawerStroke] }, defaultOpenRatio: openAmount
    }));
    const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_slide_offset', { pos: [0, 0, openAmount * L.drawerStroke] });

    const drawerBox = markNamedPart(makeMesh('table_drawer_box', makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.016 * S, L.drawerH * 0.78, 0.005 * S, { upAxis: '+y' }), matTrimWood));
    drawerBox.position.set(0, 0, -L.drawerD * 0.5 - 0.004 * S);
    const drawerFront = markNamedPart(makeMesh('table_drawer_front', bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.018 * S, L.drawerH + 0.014 * S, 0.022 * S, 0.007 * S, 2, smooth)), matWood));
    drawerFront.position.set(0, 0, 0.008 * S);
    const drawerBackplate = makeMesh('table_drawer_backplate', makeRoundedBox(0.14 * S, 0.030 * S, 0.008 * S, 0.004 * S, 1, 2.5), matBrass);
    drawerBackplate.position.set(0, 0, 0.022 * S);

    const postGeo = makeLatheProfile([[0, 0], [0.007 * S, 0], [0.005 * S, 0.018 * S], [0, 0.018 * S]], 8);
    for (const sgn of [-1, 1]) {
        const post = makeMesh(`table_drawer_post_${sgn > 0 ? 'l' : 'r'}`, postGeo, matBrass);
        post.rotation.x = Math.PI * 0.5;
        post.position.set(sgn * 0.048 * S, 0, 0.024 * S);
        drawerOff.add(post);
    }
    postGeo.dispose();

    const pullBar = markNamedPart(makeMesh('table_drawer_pull_bar', bakeConvexEdgeHighlight(makeRoundedBox(0.118 * S, 0.014 * S, 0.014 * S, 0.005 * S, 2, 2.6)), matBrass));
    pullBar.position.set(0, 0, 0.042 * S);

    // Interior notebook inside drawer
    const nbY = -L.drawerH * 0.5 + 0.022 * S;
    const nbCover = makeMesh('drawer_notebook_cover', makeRoundedBox(0.14 * S, 0.014 * S, 0.19 * S, 0.004 * S, 1, 2.4), matBookA);
    nbCover.position.set(-0.04 * S, nbY, -L.drawerD * 0.45);
    nbCover.rotation.y = 0.08;
    const nbPages = makeMesh('drawer_notebook_pages', makeRoundedBox(0.132 * S, 0.010 * S, 0.182 * S, 0.002 * S, 1, 2.5), matPages);
    nbPages.position.set(-0.036 * S, nbY, -L.drawerD * 0.45);
    nbPages.rotation.y = 0.08;

    drawerOff.add(drawerBox, drawerFront, drawerBackplate, pullBar, nbCover, nbPages);

    // Structural Option 1: Lower display shelf + stacked books + brass catch-all tray
    if (hasLowerShelf) {
        const lowerShelf = markNamedPart(makeMesh('table_lower_shelf', makeRecessedPanel(L.shelfW, 0.026 * S, L.shelfD, 0.018 * S, 0.010 * S, 0.005 * S, { upAxis: '+y' }), matWood));
        lowerShelf.position.set(0, L.shelfY + 0.006 * S, 0);
        animGroup.add(lowerShelf);

        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const brk = makeMesh(`shelf_bracket_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, makeRoundedBox(0.022 * S, 0.014 * S, 0.022 * S, 0.003 * S, 1, 2.5), matBrass);
                brk.position.set(sx * (L.shelfW * 0.5 - 0.010 * S), L.shelfY - 0.008 * S, sz * (L.shelfD * 0.5 - 0.010 * S));
                animGroup.add(brk);
            }
        }

        const shelfTopY = L.shelfY + 0.011 * S;
        const bk1Cover = makeMesh('shelf_book_low_cover', makeRoundedBox(0.165 * S, 0.026 * S, 0.22 * S, 0.005 * S, 1, 2.4), matBookA);
        bk1Cover.position.set(-L.shelfW * 0.20, shelfTopY + 0.013 * S, 0.01 * S);
        bk1Cover.rotation.y = 0.06;
        const bk1Pages = makeMesh('shelf_book_low_pages', makeRoundedBox(0.156 * S, 0.020 * S, 0.212 * S, 0.002 * S, 1, 2.5), matPages);
        bk1Pages.position.set(-L.shelfW * 0.20 + 0.004 * S, shelfTopY + 0.013 * S, 0.01 * S);
        bk1Pages.rotation.y = 0.06;

        const bk2Cover = makeMesh('shelf_book_top_cover', makeRoundedBox(0.145 * S, 0.022 * S, 0.195 * S, 0.005 * S, 1, 2.4), matBookB);
        bk2Cover.position.set(-L.shelfW * 0.19, shelfTopY + 0.037 * S, -0.005 * S);
        bk2Cover.rotation.y = -0.09;
        const bk2Pages = makeMesh('shelf_book_top_pages', makeRoundedBox(0.136 * S, 0.016 * S, 0.186 * S, 0.002 * S, 1, 2.5), matPages);
        bk2Pages.position.set(-L.shelfW * 0.19 + 0.004 * S, shelfTopY + 0.037 * S, -0.005 * S);
        bk2Pages.rotation.y = -0.09;

        const trayGeo = makeLatheProfile([
            [0, 0], [0.062 * S, 0], [0.078 * S, 0.014 * S], [0.075 * S, 0.022 * S],
            [0.068 * S, 0.022 * S], [0.056 * S, 0.007 * S], [0, 0.007 * S]
        ], 16);
        const catchTray = makeMesh('shelf_brass_tray', trayGeo, matBrass);
        catchTray.position.set(L.shelfW * 0.24, shelfTopY, 0.02 * S);
        animGroup.add(bk1Cover, bk1Pages, bk2Cover, bk2Pages, catchTray);
        trayGeo.dispose();
    }

    // Structural Option 2: Asymmetric ceramic bedside lamp + coffee mug on coaster
    if (hasTableProps) {
        const lx = -L.tableW * 0.22;
        const lz = -L.tableD * 0.16;
        const baseY = L.tableH - 0.003 * S;

        const lampBaseGeo = makeLatheProfile([
            [0, 0], [0.052 * S, 0], [0.068 * S, 0.045 * S], [0.062 * S, 0.105 * S],
            [0.032 * S, 0.150 * S], [0.024 * S, 0.165 * S], [0, 0.165 * S]
        ], 16);
        const lampBase = markNamedPart(makeMesh('table_lamp_base', lampBaseGeo, matCeramic));
        lampBase.position.set(lx, baseY, lz);

        const lampCollarGeo = makeLatheProfile([
            [0, 0], [0.028 * S, 0], [0.024 * S, 0.018 * S], [0.010 * S, 0.022 * S],
            [0.010 * S, 0.072 * S], [0, 0.072 * S]
        ], 12);
        const lampCollar = makeMesh('table_lamp_stem', lampCollarGeo, matBrass);
        lampCollar.position.set(lx, baseY + 0.158 * S, lz);

        const shadeGeo = makeLatheProfile([
            [0.078 * S, 0.145 * S], [0.118 * S, 0], [0.110 * S, 0], [0.072 * S, 0.140 * S], [0.078 * S, 0.145 * S]
        ], 18);
        const lampShade = markNamedPart(makeMesh('table_lamp_shade', shadeGeo, matShade));
        lampShade.position.set(lx, baseY + 0.195 * S, lz);

        const finialGeo = makeLatheProfile([
            [0, 0], [0.014 * S, 0], [0.010 * S, 0.012 * S], [0.012 * S, 0.024 * S], [0, 0.032 * S]
        ], 10);
        const lampFinial = makeMesh('table_lamp_finial', finialGeo, matBrass);
        lampFinial.position.set(lx, baseY + 0.335 * S, lz);

        const lampBulb = makeMesh('table_lamp_bulb', new THREE.SphereGeometry(0.028 * S, 10, 8), matGlow, false);
        lampBulb.position.set(lx, baseY + 0.242 * S, lz);

        makeStrutBetween('table_lamp_pull_chain', [lx + 0.026 * S, baseY + 0.210 * S, lz + 0.022 * S], [lx + 0.026 * S, baseY + 0.142 * S, lz + 0.022 * S], 0.0025 * S, matBrass, { parent: animGroup, embed: 0.004 * S });
        const pullBead = makeMesh('table_lamp_pull_bead', new THREE.SphereGeometry(0.007 * S, 8, 6), matBrass);
        pullBead.position.set(lx + 0.026 * S, baseY + 0.140 * S, lz + 0.022 * S);

        animGroup.add(lampBase, lampCollar, lampShade, lampFinial, lampBulb, pullBead);
        lampBaseGeo.dispose(); lampCollarGeo.dispose(); shadeGeo.dispose(); finialGeo.dispose();

        // Coaster + ceramic mug
        const mx = L.tableW * 0.24;
        const mz = L.tableD * 0.16;
        const coasterGeo = makeLatheProfile([[0, 0], [0.050 * S, 0], [0.048 * S, 0.008 * S], [0, 0.008 * S]], 16);
        const coaster = makeMesh('table_coaster', coasterGeo, matShade);
        coaster.position.set(mx, L.tableH - 0.001 * S, mz);

        const mugGeo = makeLatheProfile([
            [0, 0], [L.rMug * 0.90, 0], [L.rMug, 0.015 * S], [L.rMug, 0.082 * S],
            [L.rMug * 0.86, 0.082 * S], [L.rMug * 0.84, 0.010 * S], [0, 0.010 * S]
        ], 16);
        const mugBody = markNamedPart(makeMesh('table_mug_body', mugGeo, matCeramic));
        mugBody.position.set(mx, L.tableH + 0.006 * S, mz);

        const handleGeo = makeTaperedTube([
            [L.rMug * 0.82, 0.064 * S, 0],
            [L.rMug + 0.024 * S, 0.058 * S, 0],
            [L.rMug + 0.026 * S, 0.036 * S, 0],
            [L.rMug * 0.82, 0.022 * S, 0]
        ], 0.006 * S, 10, 8);
        const mugHandle = makeMesh('table_mug_handle', handleGeo, matCeramic);
        mugHandle.position.set(mx, L.tableH + 0.006 * S, mz);
        mugHandle.rotation.y = -0.35;

        const coffeeGeo = makeLatheProfile([[0, 0], [L.rMug * 0.84, 0], [L.rMug * 0.84, 0.005 * S], [0, 0.005 * S]], 12);
        const coffeeSurface = makeMesh('table_mug_coffee', coffeeGeo, matCoffee);
        coffeeSurface.position.set(mx, L.tableH + 0.072 * S, mz);

        animGroup.add(coaster, mugBody, mugHandle, coffeeSurface);
        coasterGeo.dispose(); mugGeo.dispose(); handleGeo.dispose(); coffeeGeo.dispose();
    }

    // Standard Sockets & Analytical Colliders
    addSocket('tabletop_center', animGroup, [0, L.tableH, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('interior_socket', drawerOff, [0, -0.015 * S, -L.drawerD * 0.45], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    if (hasLowerShelf) {
        addSocket('slot_1', animGroup, [0, L.shelfY + 0.012 * S, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    }
    addAutoCollider(animGroup, { name: 'col_side_table_main', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider(drawerOff, { name: 'col_side_table_drawer', type: 'box', parentNode: drawerOff, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}