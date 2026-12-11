// Asset: cozy_end_table | Pack: interior | OpenPoly3D V1.0 Recipe
// Cozy artisan wooden end table with articulated prismatic drawer, lower slatted shelf, ceramic lamp, and rear maker's plaque.
export const meta = {
    id: 'cozy_end_table',
    name: 'Cozy Artisan End Table',
    pack: 'interior',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.45, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['end_table', 'openable_drawer', 'surface_placement', 'accent_lighting'],
    sceneTags: ['end_table', 'side_table', 'nightstand', 'furniture', 'living_room', 'wood', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'walnut_brass', options: ['walnut_brass', 'nordic_oak', 'sage_cream'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        widthSpan: { type: 'number', group: 'proportion', default: 0.56, min: 0.46, max: 0.68, step: 0.04 },
        hasDecorSet: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Walnut Artisan Side Table', values: { colorway: 'walnut_brass', accentColor: '', widthSpan: 0.56, hasDecorSet: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Nordic Nightstand', values: { colorway: 'nordic_oak', accentColor: '', widthSpan: 0.46, hasDecorSet: false, openAmount: 0.0, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Wide Open Sage Table', values: { colorway: 'sage_cream', accentColor: '', widthSpan: 0.68, hasDecorSet: true, openAmount: 0.8, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Warm Evening Lamp', values: { colorway: 'walnut_brass', accentColor: '#FF9E2C', widthSpan: 0.56, hasDecorSet: true, openAmount: 0.4, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Minimal Sage End Table', values: { colorway: 'sage_cream', accentColor: '#00E5FF', widthSpan: 0.62, hasDecorSet: false, openAmount: 0.2, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['cozy_living_sofa', 'artisan_table_lamp', 'woven_floor_rug', 'nordic_coffee_table'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, rand, inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['walnut_brass', 'nordic_oak', 'sage_cream'], 'walnut_brass');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const widthSpan = clamp(options.widthSpan, 0.46, 0.68, 0.56);
    const hasDecorSet = options.hasDecorSet !== undefined ? Boolean(options.hasDecorSet) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, widthSpan, hasDecorSet, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        walnut_brass: {
            wood: '#855632', woodDark: '#5E3A1E', trim: '#D4A24C',
            ceramic: '#E8DFD1', linen: '#F5ECDC', felt: '#3B5C4F',
            bookA: '#B84A39', bookB: '#2F5D8C', bookC: '#4D7358',
            rubber: '#2E3238', glow: '#FF9E2C'
        },
        nordic_oak: {
            wood: '#CFA878', woodDark: '#A67E50', trim: '#C0C8D2',
            ceramic: '#4E758A', linen: '#FAF4E8', felt: '#506478',
            bookA: '#D17A47', bookB: '#3E6B5E', bookC: '#7D5A7E',
            rubber: '#3C424A', glow: '#FFF0A8'
        },
        sage_cream: {
            wood: '#6C8474', woodDark: '#52685A', trim: '#D8B162',
            ceramic: '#F2E8D8', linen: '#FFF8EC', felt: '#8C6A4A',
            bookA: '#C2594E', bookB: '#4A6FA5', bookC: '#C89B4F',
            rubber: '#343A38', glow: '#FFB85C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.walnut_brass;
    const glowHex = resolveHex(accentColor, pal.glow);

    const tableW = widthSpan * S;
    const tableD = 0.48 * S;
    const tableH = 0.62 * S;
    const topThick = 0.036 * S;
    const apronH = 0.145 * S;
    const apronY = tableH - topThick - apronH * 0.5 + 0.004 * S;
    const legH = tableH - topThick + 0.012 * S;
    const legInsetX = tableW * 0.5 - 0.068 * S;
    const legInsetZ = tableD * 0.5 - 0.064 * S;
    const shelfY = 0.155 * S;
    const shelfThick = 0.022 * S;
    const drawerW = tableW - 0.125 * S;
    const drawerH = apronH - 0.028 * S;
    const drawerD = tableD - 0.105 * S;
    const drawerStroke = 0.24 * S;

    const L = strictLayout({
        S, tableW, tableD, tableH, topThick, apronH, apronY, legH,
        legInsetX, legInsetZ, shelfY, shelfThick,
        drawerW, drawerH, drawerD, drawerStroke,
        smooth: roleProfile.smoothness || 2.35
    });

    const matWood = makeMat('mat_endtable_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.72, metalness: 0.02, weathering: 'subtle'
    });
    const matWoodDark = makeMat('mat_endtable_wood_dark', 'wood_natural', {
        color: pal.woodDark, roughness: 0.76, metalness: 0.02, weathering: 'subtle'
    });
    const matTrim = makeMat('mat_endtable_brass', 'metal_hardware', {
        color: pal.trim, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matCeramic = makeMat('mat_endtable_ceramic', 'primary_surface', {
        color: pal.ceramic, roughness: 0.34, metalness: 0.04, clearcoat: 0.35, clearcoatRoughness: 0.20
    });
    const matLinen = makeMat('mat_endtable_linen', 'cloth_accent', {
        color: pal.linen, roughness: 0.86, metalness: 0.01, microKind: 'cloth_fold',
        dayEmissive: glowHex, dayEmissiveIntensity: 0.0,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.28,
        emissive: glowHex, emissiveIntensity: nightMode ? 0.28 : 0.0, nightUseAccent: true
    });
    const matFelt = makeMat('mat_endtable_felt', 'cloth_accent', {
        color: pal.felt, roughness: 0.88, metalness: 0.01, microKind: 'cloth_fold'
    });
    const matBookA = makeMat('mat_endtable_book_a', 'secondary_trim', {
        color: pal.bookA, roughness: 0.80, metalness: 0.02, microKind: 'leather'
    });
    const matBookB = makeMat('mat_endtable_book_b', 'secondary_trim', {
        color: pal.bookB, roughness: 0.80, metalness: 0.02, microKind: 'leather'
    });
    const matBookC = makeMat('mat_endtable_book_c', 'secondary_trim', {
        color: pal.bookC, roughness: 0.80, metalness: 0.02, microKind: 'leather'
    });
    const matPages = makeMat('mat_endtable_pages', 'secondary_trim', {
        color: '#F2E7D3', roughness: 0.85, metalness: 0.01
    });
    const matRubber = makeMat('mat_endtable_rubber', 'secondary_trim', {
        color: pal.rubber, roughness: 0.88, metalness: 0.02, microKind: 'rubber'
    });
    const matCoffee = makeMat('mat_endtable_coffee', 'primary_surface', {
        color: '#3B2314', roughness: 0.14, metalness: 0.05
    });
    const matGlow = makeMat('mat_endtable_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.85 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.85, nightUseAccent: true
    });

    const matMakerBadge = makeCanvasDecal('mat_endtable_maker_badge', (ctx, w, h) => {
        ctx.fillStyle = '#3A281A';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = Math.max(4, w * 0.025);
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = '#E8C578';
        ctx.font = `bold ${Math.round(h * 0.30)}px Georgia, serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('ARTISAN WORKSHOP', w * 0.5, h * 0.38, w * 0.84);
        ctx.font = `${Math.round(h * 0.20)}px sans-serif`;
        ctx.fillStyle = '#D4B483';
        ctx.fillText('EST. 1968 · NO. 042', w * 0.5, h * 0.70, w * 0.80);
    }, { width: 256, height: 128, roughness: 0.32, metalness: 0.45, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.walnut_brass;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_endtable_wood) matByName.mat_endtable_wood.color.set(p.wood);
        if (matByName.mat_endtable_wood_dark) matByName.mat_endtable_wood_dark.color.set(p.woodDark);
        if (matByName.mat_endtable_brass) matByName.mat_endtable_brass.color.set(p.trim);
        if (matByName.mat_endtable_ceramic) matByName.mat_endtable_ceramic.color.set(p.ceramic);
        if (matByName.mat_endtable_linen) {
            matByName.mat_endtable_linen.color.set(p.linen);
            setDayEmissive(matByName.mat_endtable_linen, g, 0.0);
            setNightEmissive(matByName.mat_endtable_linen, g, 0.28);
        }
        if (matByName.mat_endtable_felt) matByName.mat_endtable_felt.color.set(p.felt);
        if (matByName.mat_endtable_book_a) matByName.mat_endtable_book_a.color.set(p.bookA);
        if (matByName.mat_endtable_book_b) matByName.mat_endtable_book_b.color.set(p.bookB);
        if (matByName.mat_endtable_book_c) matByName.mat_endtable_book_c.color.set(p.bookC);
        if (matByName.mat_endtable_glow) {
            matByName.mat_endtable_glow.color.set(g);
            setDayEmissive(matByName.mat_endtable_glow, g, 0.22);
            setNightEmissive(matByName.mat_endtable_glow, g, 1.85);
        }
    });

    // --- 1. Tabletop & Under-Bevel Apron Molding ---
    const topGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.tableW, L.topThick, L.tableD, 0.015 * S, 2, L.smooth));
    const topMesh = markNamedPart(makeMesh('endtable_top', topGeo, matWood));
    topMesh.position.set(0, L.tableH - L.topThick * 0.5, 0);
    animGroup.add(topMesh);

    const topBevelGeo = makeRoundedBox(L.tableW - 0.032 * S, 0.016 * S, L.tableD - 0.032 * S, 0.006 * S, 1, 2.5);
    const topBevel = makeMesh('endtable_top_underbevel', topBevelGeo, matWoodDark);
    topBevel.position.set(0, L.tableH - L.topThick - 0.005 * S, 0);
    animGroup.add(topBevel);

    // --- 2. Open-Front Carcass Box (Recessed Rear Panel, Side Aprons, Bottom Deck) ---
    const carcassW = L.tableW - 0.072 * S;
    const carcassD = L.tableD - 0.072 * S;

    const apronBackGeo = makeRecessedPanel(carcassW, L.apronH, 0.028 * S, 0.022 * S, 0.012 * S, 0.005 * S);
    const apronBack = markNamedPart(makeMesh('endtable_apron_back', apronBackGeo, matWood));
    apronBack.rotation.y = Math.PI;
    apronBack.position.set(0, L.apronY, -carcassD * 0.5 + 0.014 * S);
    animGroup.add(apronBack);

    mountSurfaceDecal('endtable_maker_badge', apronBack, matMakerBadge, [0.11 * S, 0.052 * S], {
        face: '+z', surfaceOffset: 0.0045, offsetUV: [0, 0.004 * S]
    });

    const grommetGeo = makeLatheProfile([
        [0, 0], [0.018 * S, 0], [0.018 * S, 0.006 * S], [0.011 * S, 0.008 * S], [0, 0.008 * S]
    ], 12);
    const rearGrommet = makeMesh('endtable_rear_grommet', grommetGeo, matTrim);
    rearGrommet.rotation.x = -Math.PI * 0.5;
    rearGrommet.position.set(carcassW * 0.30, L.apronY, -carcassD * 0.5 - 0.001 * S);
    animGroup.add(rearGrommet);
    grommetGeo.dispose();

    const sideApronGeo = makeRoundedBox(0.026 * S, L.apronH, carcassD - 0.020 * S, 0.006 * S, 1, 2.5);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const sideApron = markNamedPart(makeMesh(`endtable_apron_side_${tag}`, sideApronGeo, matWood));
        sideApron.position.set(sgn * (carcassW * 0.5 - 0.013 * S), L.apronY, 0);
        animGroup.add(sideApron);
    }
    sideApronGeo.dispose();

    const carcassBotGeo = makeRoundedBox(carcassW - 0.016 * S, 0.020 * S, carcassD - 0.016 * S, 0.005 * S, 1, 2.5);
    const carcassBot = markNamedPart(makeMesh('endtable_carcass_bottom', carcassBotGeo, matWoodDark));
    carcassBot.position.set(0, L.apronY - L.apronH * 0.5 + 0.008 * S, 0);
    animGroup.add(carcassBot);

    const frontRailGeo = makeRoundedBox(carcassW - 0.028 * S, 0.018 * S, 0.022 * S, 0.004 * S, 1, 2.5);
    const frontDustRail = makeMesh('endtable_front_dust_rail', frontRailGeo, matWoodDark);
    frontDustRail.position.set(0, L.apronY - L.apronH * 0.5 + 0.010 * S, carcassD * 0.5 - 0.012 * S);
    animGroup.add(frontDustRail);

    // --- 3. Four Turned Splayed Legs + Corner Mounting Blocks + Brass Ferrules + Glides ---
    const rLegBot = 0.014 * S;
    const rLegTop = 0.024 * S;
    const legGeo = makeLatheProfile([
        [0, 0.006 * S], [rLegBot, 0.006 * S], [rLegBot * 1.08, 0.055 * S],
        [rLegTop * 0.88, L.legH * 0.72], [rLegTop, L.legH], [0, L.legH]
    ], 12);
    const ferruleGeo = makeLatheProfile([
        [0, 0.005 * S], [rLegBot * 1.06, 0.005 * S], [rLegBot * 1.18, 0.056 * S], [0, 0.056 * S]
    ], 12);
    const glideGeo = makeLatheProfile([
        [0, 0], [rLegBot * 0.92, 0], [rLegBot * 0.96, 0.008 * S], [0, 0.008 * S]
    ], 10);
    const cornerBlockGeo = makeRoundedBox(0.054 * S, 0.042 * S, 0.054 * S, 0.007 * S, 1, 2.4);

    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const lx = sx * L.legInsetX;
            const lz = sz * L.legInsetZ;

            const block = makeMesh(`endtable_corner_block_${tag}`, cornerBlockGeo, matWoodDark);
            block.position.set(lx, L.apronY - L.apronH * 0.5 + 0.014 * S, lz);
            const leg = markNamedPart(makeMesh(`endtable_leg_${tag}`, legGeo, matWood));
            leg.position.set(lx, 0, lz);
            const fer = makeMesh(`endtable_ferrule_${tag}`, ferruleGeo, matTrim);
            fer.position.set(lx, 0, lz);
            const glide = makeMesh(`endtable_glide_${tag}`, glideGeo, matRubber);
            glide.position.set(lx, 0, lz);
            animGroup.add(block, leg, fer, glide);
        }
    }
    legGeo.dispose(); ferruleGeo.dispose(); glideGeo.dispose(); cornerBlockGeo.dispose();

    // --- 4. Continuous Lower Stretchers, Slatted Shelf & Brass Gallery Rail ---
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        makeStrutBetween(
            `endtable_stretcher_side_${tag}`,
            [sx * L.legInsetX, L.shelfY, -L.legInsetZ],
            [sx * L.legInsetX, L.shelfY, L.legInsetZ],
            0.013 * S, matWoodDark, { parent: animGroup, embed: 0.015 * S }
        );
    }
    for (const sz of [-1, 1]) {
        const tag = sz > 0 ? 'f' : 'b';
        makeStrutBetween(
            `endtable_stretcher_cross_${tag}`,
            [-L.legInsetX, L.shelfY, sz * L.legInsetZ],
            [L.legInsetX, L.shelfY, sz * L.legInsetZ],
            0.013 * S, matWoodDark, { parent: animGroup, embed: 0.015 * S }
        );
    }

    const shelfW = L.legInsetX * 2 - 0.024 * S;
    const shelfD = L.legInsetZ * 2 - 0.024 * S;
    const shelfFrameGeo = makeRoundedBox(shelfW, L.shelfThick, shelfD, 0.007 * S, 2, 2.5);
    const shelfFrame = markNamedPart(makeMesh('endtable_lower_shelf', shelfFrameGeo, matWood));
    shelfFrame.position.set(0, L.shelfY + 0.004 * S, 0);
    animGroup.add(shelfFrame);

    const slatCount = 4;
    const slatW = (shelfW - 0.056 * S) / slatCount - 0.012 * S;
    const slatGeo = makeRoundedBox(slatW, 0.008 * S, shelfD - 0.036 * S, 0.003 * S, 1, 2.4);
    for (let i = 0; i < slatCount; i++) {
        const u = (i + 0.5) / slatCount - 0.5;
        const slat = makeMesh(`endtable_shelf_slat_${i + 1}`, slatGeo, matWoodDark);
        slat.position.set(u * (shelfW - 0.044 * S), L.shelfY + L.shelfThick * 0.5 + 0.006 * S, 0);
        animGroup.add(slat);
    }
    slatGeo.dispose();

    const galleryY = L.shelfY + 0.052 * S;
    makeStrutBetween(
        'endtable_gallery_rail_back',
        [-L.legInsetX, galleryY, -L.legInsetZ],
        [L.legInsetX, galleryY, -L.legInsetZ],
        0.0055 * S, matTrim, { parent: animGroup, embed: 0.014 * S }
    );
    for (const sx of [-1, 1]) {
        makeStrutBetween(
            `endtable_gallery_rail_${sx > 0 ? 'l' : 'r'}`,
            [sx * L.legInsetX, galleryY, -L.legInsetZ],
            [sx * L.legInsetX, galleryY, L.legInsetZ * 0.55],
            0.0055 * S, matTrim, { parent: animGroup, embed: 0.014 * S }
        );
        const postGeo = makeLatheProfile([[0, 0], [0.0065 * S, 0], [0.0055 * S, 0.044 * S], [0, 0.048 * S]], 8);
        const post = makeMesh(`endtable_gallery_post_${sx > 0 ? 'l' : 'r'}`, postGeo, matTrim);
        post.position.set(sx * L.legInsetX, L.shelfY + L.shelfThick * 0.5, L.legInsetZ * 0.55);
        animGroup.add(post);
        postGeo.dispose();
    }

    // --- 5. Articulated Prismatic Sliding Drawer ---
    const drawerPivot = markNamedPart(mountPivotAtLocal(
        'drawer_main_pivot',
        animGroup,
        [0, L.apronY, carcassD * 0.5 - 0.006 * S],
        {
            role: 'drawer_slide',
            kind: 'prismatic_slide',
            axes: ['z'],
            limitsMeters: { z: [0, L.drawerStroke] },
            defaultOpenRatio: openAmount
        }
    ));
    const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_slide_offset', { pos: [0, 0, openAmount * L.drawerStroke] });

    const drawerBoxGeo = makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.016 * S, L.drawerH * 0.78, 0.005 * S, { upAxis: '+y' });
    const drawerBox = markNamedPart(makeMesh('endtable_drawer_box', drawerBoxGeo, matWoodDark));
    drawerBox.position.set(0, 0, -L.drawerD * 0.5);

    const drawerLinerGeo = makeRoundedBox(L.drawerW - 0.036 * S, 0.006 * S, L.drawerD - 0.036 * S, 0.002 * S, 1, 2.4);
    const drawerLiner = makeMesh('endtable_drawer_felt_liner', drawerLinerGeo, matFelt);
    drawerLiner.position.set(0, -L.drawerH * 0.28, -L.drawerD * 0.5);

    const drawerFrontGeo = bakeConvexEdgeHighlight(makeRecessedPanel(L.drawerW + 0.022 * S, L.drawerH + 0.010 * S, 0.022 * S, 0.018 * S, 0.008 * S, 0.005 * S));
    const drawerFront = markNamedPart(makeMesh('endtable_drawer_front', drawerFrontGeo, matWood));
    drawerFront.position.set(0, 0, 0.009 * S);

    const pullBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.115 * S, 0.018 * S, 0.018 * S, 0.006 * S, 2, 2.5));
    const drawerPull = markNamedPart(makeMesh('endtable_drawer_pull', pullBarGeo, matTrim));
    drawerPull.position.set(0, 0, 0.032 * S);

    const rosetteGeo = makeLatheProfile([[0, 0], [0.012 * S, 0], [0.010 * S, 0.016 * S], [0, 0.016 * S]], 10);
    for (const sx of [-1, 1]) {
        const ros = makeMesh(`endtable_pull_rosette_${sx > 0 ? 'l' : 'r'}`, rosetteGeo, matTrim);
        ros.rotation.x = Math.PI * 0.5;
        ros.position.set(sx * 0.042 * S, 0, 0.014 * S);
        drawerOff.add(ros);
    }
    rosetteGeo.dispose();

    // Small leather journal tucked inside the drawer
    const journalCoverGeo = makeRoundedBox(0.13 * S, 0.018 * S, 0.17 * S, 0.004 * S, 1, 2.4);
    const journal = makeMesh('endtable_drawer_journal', journalCoverGeo, matBookA);
    journal.position.set(-0.04 * S, -L.drawerH * 0.28 + 0.012 * S, -L.drawerD * 0.48);
    journal.rotation.y = 0.14;
    drawerOff.add(drawerBox, drawerLiner, drawerFront, drawerPull, journal);

    // --- 6. Cozy Decor Set (Table Lamp, Coaster & Mug, Lower Shelf Book Stack) ---
    if (hasDecorSet) {
        // 6A. Asymmetric Glazed Ceramic & Linen Table Lamp
        const lampX = -L.tableW * 0.20;
        const lampZ = -L.tableD * 0.15;
        const lampBaseGeo = makeLatheProfile([
            [0, 0], [0.056 * S, 0], [0.062 * S, 0.016 * S], [0.076 * S, 0.068 * S],
            [0.068 * S, 0.125 * S], [0.034 * S, 0.165 * S], [0.022 * S, 0.185 * S], [0, 0.185 * S]
        ], 16);
        const lampBase = markNamedPart(makeMesh('endtable_lamp_base', lampBaseGeo, matCeramic));
        lampBase.position.set(lampX, L.tableH - 0.002 * S, lampZ);

        const lampFootGeo = makeLatheProfile([[0, 0], [0.059 * S, 0], [0.060 * S, 0.014 * S], [0, 0.014 * S]], 14);
        const lampFoot = makeMesh('endtable_lamp_brass_foot', lampFootGeo, matTrim);
        lampFoot.position.set(lampX, L.tableH - 0.002 * S, lampZ);

        const lampNeckGeo = makeLatheProfile([
            [0, 0], [0.024 * S, 0], [0.015 * S, 0.055 * S], [0.018 * S, 0.068 * S], [0, 0.068 * S]
        ], 12);
        const lampNeck = makeMesh('endtable_lamp_neck', lampNeckGeo, matTrim);
        lampNeck.position.set(lampX, L.tableH + 0.175 * S, lampZ);

        const rShadeBot = 0.105 * S;
        const rShadeTop = 0.068 * S;
        const shadeH = 0.145 * S;
        const shadeGeo = makeLatheProfile([
            [rShadeBot, 0], [rShadeTop, shadeH], [rShadeTop - 0.008 * S, shadeH], [rShadeBot - 0.008 * S, 0]
        ], 18);
        const lampShade = markNamedPart(makeMesh('endtable_lamp_shade', shadeGeo, matLinen));
        lampShade.position.set(lampX, L.tableH + 0.215 * S, lampZ);

        const finialGeo = makeLatheProfile([
            [0, 0], [0.016 * S, 0], [0.010 * S, 0.014 * S], [0.014 * S, 0.026 * S], [0, 0.036 * S]
        ], 10);
        const lampFinial = makeMesh('endtable_lamp_finial', finialGeo, matTrim);
        lampFinial.position.set(lampX, L.tableH + 0.356 * S, lampZ);

        const rBulb = 0.026 * S;
        const lampBulb = makeMesh('endtable_lamp_bulb', new THREE.SphereGeometry(rBulb, 10, 8), matGlow, false);
        lampBulb.position.set(lampX, L.tableH + 0.268 * S, lampZ);

        animGroup.add(lampBase, lampFoot, lampNeck, lampShade, lampFinial, lampBulb);
        lampBaseGeo.dispose(); lampFootGeo.dispose(); lampNeckGeo.dispose(); shadeGeo.dispose(); finialGeo.dispose();

        // 6B. Coaster & Cozy Ceramic Mug
        const mugX = L.tableW * 0.24;
        const mugZ = L.tableD * 0.16;
        const coasterGeo = makeLatheProfile([[0, 0], [0.052 * S, 0], [0.050 * S, 0.009 * S], [0, 0.009 * S]], 14);
        const coaster = makeMesh('endtable_coaster', coasterGeo, matWoodDark);
        coaster.position.set(mugX, L.tableH - 0.001 * S, mugZ);

        const rMug = 0.038 * S;
        const mugGeo = makeLatheProfile([
            [0, 0], [rMug * 0.88, 0], [rMug, 0.018 * S], [rMug, 0.088 * S],
            [rMug * 0.86, 0.088 * S], [rMug * 0.84, 0.072 * S], [0, 0.072 * S]
        ], 14);
        const mug = markNamedPart(makeMesh('endtable_mug', mugGeo, matCeramic));
        mug.position.set(mugX, L.tableH + 0.007 * S, mugZ);

        const mugHandleGeo = makeTaperedTube([
            [rMug * 0.88, 0.068 * S, 0],
            [rMug * 1.48, 0.062 * S, 0],
            [rMug * 1.48, 0.028 * S, 0],
            [rMug * 0.88, 0.022 * S, 0]
        ], 0.0065 * S, 10, 8);
        const mugHandle = makeMesh('endtable_mug_handle', mugHandleGeo, matCeramic);
        mugHandle.position.set(mugX, L.tableH + 0.007 * S, mugZ);
        mugHandle.rotation.y = -0.45;

        const coffeeGeo = makeLatheProfile([[0, 0], [rMug * 0.83, 0], [rMug * 0.83, 0.004 * S], [0, 0.004 * S]], 12);
        const coffee = makeMesh('endtable_mug_coffee', coffeeGeo, matCoffee);
        coffee.position.set(mugX, L.tableH + 0.078 * S, mugZ);

        animGroup.add(coaster, mug, mugHandle, coffee);
        coasterGeo.dispose(); mugGeo.dispose(); mugHandleGeo.dispose(); coffeeGeo.dispose();

        // 6C. Lower Shelf Stacked Hardcover Books + Brass Trinket Dish
        const shelfTopY = L.shelfY + L.shelfThick * 0.5 + 0.010 * S;
        const books = [
            { name: 'book_1', w: 0.18 * S, h: 0.028 * S, d: 0.23 * S, mat: matBookB, yaw: 0.08 },
            { name: 'book_2', w: 0.165 * S, h: 0.025 * S, d: 0.215 * S, mat: matBookA, yaw: -0.06 },
            { name: 'book_3', w: 0.15 * S, h: 0.022 * S, d: 0.195 * S, mat: matBookC, yaw: 0.11 }
        ];
        let curY = shelfTopY;
        const bookStackX = -L.tableW * 0.14;
        const bookStackZ = 0.01 * S;
        for (const b of books) {
            const cover = makeMesh(`endtable_${b.name}`, makeRoundedBox(b.w, b.h, b.d, 0.004 * S, 1, 2.4), b.mat);
            cover.position.set(bookStackX, curY + b.h * 0.5, bookStackZ);
            cover.rotation.y = b.yaw + (rand() - 0.5) * 0.04;
            const pages = makeMesh(`endtable_${b.name}_pages`, makeRoundedBox(b.w - 0.012 * S, b.h - 0.006 * S, b.d - 0.012 * S, 0.002 * S, 1, 2.4), matPages);
            pages.position.set(0.005 * S, 0, 0);
            cover.add(pages);
            animGroup.add(cover);
            curY += b.h;
        }

        const dishGeo = makeLatheProfile([
            [0, 0], [0.044 * S, 0], [0.060 * S, 0.018 * S], [0.054 * S, 0.020 * S],
            [0.038 * S, 0.006 * S], [0, 0.006 * S]
        ], 14);
        const trinketDish = makeMesh('endtable_trinket_dish', dishGeo, matTrim);
        trinketDish.position.set(L.tableW * 0.20, shelfTopY, -0.02 * S);
        animGroup.add(trinketDish);
        dishGeo.dispose();
    }

    // --- 7. Sockets & Analytical Collider ---
    addSocket('tabletop_center', animGroup, [0, L.tableH, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('interior_socket', drawerOff, [0, -L.drawerH * 0.22, -L.drawerD * 0.5], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    addSocket('slot_1', animGroup, [0, L.shelfY + L.shelfThick * 0.5 + 0.010 * S, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addAutoCollider(animGroup, { name: 'col_end_table_main', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'bottom-only',
        rigMetrics: {}
    });
}