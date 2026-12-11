// Asset: library_oak_table | Pack: school_campus | OpenPoly3D V1.0 Recipe
// Classic turned-leg oak library reading table with twin sliding study drawers,
// recessed wainscoting aprons, brass H-stretcher, and optional banker's lamp kit.

export const meta = {
    id: 'library_oak_table',
    name: 'Library Oak Table',
    pack: 'school_campus',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.15, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['reading_table', 'openable_drawer', 'surface_placement'],
    sceneTags: ['table', 'library', 'oak', 'furniture', 'study', 'school', 'wood', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'aged_oak', options: ['aged_oak', 'honey_oak', 'dark_walnut'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        widthSpan: { type: 'number', group: 'proportion', default: 1.80, min: 1.40, max: 2.20, step: 0.20 },
        hasBankerLamps: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Aged Oak Reading Table', values: { colorway: 'aged_oak', accentColor: '', widthSpan: 1.80, hasBankerLamps: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Study Table', values: { colorway: 'honey_oak', accentColor: '', widthSpan: 1.40, hasBankerLamps: false, openAmount: 0.0, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Grand Archive Table', values: { colorway: 'dark_walnut', accentColor: '', widthSpan: 2.20, hasBankerLamps: true, openAmount: 0.8, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Midnight Archive Study', values: { colorway: 'aged_oak', accentColor: '#FFB347', widthSpan: 1.80, hasBankerLamps: true, openAmount: 0.4, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Open Honey Oak Table', values: { colorway: 'honey_oak', accentColor: '#2E9E6B', widthSpan: 2.00, hasBankerLamps: false, openAmount: 0.2, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['library_reading_chair', 'tall_oak_bookshelf', 'rolling_library_ladder', 'librarian_catalog_cabinet'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeCanvasDecal, mountSurfaceDecal, mountOnBounds,
        mountPivotAtLocal, makeOffsetGroup, makeRoundedBox, makeRecessedPanel,
        makeLatheProfile, makeStrutBetween, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['aged_oak', 'honey_oak', 'dark_walnut'], 'aged_oak');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const widthSpan = clamp(options.widthSpan, 1.40, 2.20, 1.80);
    const hasBankerLamps = options.hasBankerLamps !== undefined ? Boolean(options.hasBankerLamps) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, widthSpan, hasBankerLamps, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: 'ergonomic_furniture', sceneTags: meta.sceneTags, colorway
    });
    const smooth = clamp(roleProfile.smoothness, 2.15, 2.6, 2.35);

    const PALETTES = {
        aged_oak: { wood: '#946338', woodDark: '#6B4322', brass: '#D4A24C', iron: '#363C45', leather: '#2B5343', shade: '#1F7A4C', bookA: '#9E313D', bookB: '#2A4E7C', glow: '#FFA940' },
        honey_oak: { wood: '#C48E54', woodDark: '#8F6032', brass: '#DFB35C', iron: '#434A54', leather: '#6E3B2B', shade: '#2A8F5E', bookA: '#3B6E52', bookB: '#8C4A2F', glow: '#FFD166' },
        dark_walnut: { wood: '#5B3A24', woodDark: '#3E2516', brass: '#CFA049', iron: '#2A2F37', leather: '#4B2832', shade: '#196643', bookA: '#7A283B', bookB: '#354F6B', glow: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.aged_oak;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        tableW: widthSpan * S,
        tableH: 0.76 * S,
        tableD: 0.94 * S,
        topThick: 0.062 * S,
        subTopThick: 0.022 * S,
        apronH: 0.135 * S,
        apronInsetX: 0.095 * S,
        apronInsetZ: 0.085 * S,
        legH: 0.692 * S,
        stretcherY: 0.17 * S,
        drawerW: Math.min(0.46, widthSpan * 0.27) * S,
        drawerH: 0.102 * S,
        drawerD: 0.44 * S,
        drawerStroke: 0.28 * S
    });

    const matOak = makeMat('mat_table_oak', 'wood_natural', { color: pal.wood, roughness: 0.72, metalness: 0.03 });
    const matOakDark = makeMat('mat_table_oak_dark', 'wood_natural', { color: pal.woodDark, roughness: 0.76, metalness: 0.03 });
    const matBrass = makeMat('mat_table_brass', 'metal_hardware', { color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90 });
    const matIron = makeMat('mat_table_iron', 'metal_hardware', { color: pal.iron, roughness: 0.36, metalness: 0.52, hdrMetalness: 0.82 });
    const matLeather = makeMat('mat_table_leather', 'secondary_trim', { color: pal.leather, roughness: 0.80, metalness: 0.02, microKind: 'leather' });
    const matPaper = makeMat('mat_table_paper', 'primary_surface', { color: '#F3E8D2', roughness: 0.88, metalness: 0.0 });
    const matBookA = makeMat('mat_table_book_a', 'cloth_accent', { color: pal.bookA, roughness: 0.85, metalness: 0.02, microKind: 'cloth_fold' });
    const matBookB = makeMat('mat_table_book_b', 'cloth_accent', { color: pal.bookB, roughness: 0.85, metalness: 0.02, microKind: 'cloth_fold' });
    const matShade = makeMat('mat_lamp_shade', 'glass_clear', {
        color: pal.shade, roughness: 0.12, metalness: 0.12, transparent: true, opacity: 0.88, depthWrite: false,
        emissive: pal.shade, emissiveIntensity: nightMode ? 0.55 : 0.06,
        dayEmissive: pal.shade, dayEmissiveIntensity: 0.06, nightEmissive: pal.shade, nightEmissiveIntensity: 0.55
    });
    const matGlow = makeMat('mat_lamp_glow', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22, nightEmissive: glowHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });

    const plaqueDecalMat = makeCanvasDecal('decal_library_plaque', (ctx, w, h) => {
        ctx.fillStyle = '#C99842';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#4B3214';
        ctx.lineWidth = Math.max(4, w * 0.022);
        ctx.strokeRect(w * 0.05, h * 0.10, w * 0.90, h * 0.80);
        ctx.fillStyle = '#2B1B0A';
        ctx.font = `bold ${Math.round(h * 0.34)}px Georgia, serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('READING TABLE 04', w * 0.5, h * 0.39, w * 0.82);
        ctx.font = `600 ${Math.round(h * 0.20)}px Georgia, serif`;
        ctx.fillText('ARCHIVES · QUIET STUDY', w * 0.5, h * 0.72, w * 0.82);
    }, { width: 512, height: 192, roughness: 0.32, metalness: 0.45, transparent: false });

    const pageDecalMat = makeCanvasDecal('decal_open_book', (ctx, w, h) => {
        ctx.fillStyle = '#F5EBDA';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#C9B99B';
        ctx.fillRect(w * 0.49, 0, w * 0.02, h);
        ctx.fillStyle = '#5B4A38';
        for (let side = 0; side < 2; side++) {
            const x0 = side === 0 ? w * 0.08 : w * 0.56;
            for (let row = 0; row < 8; row++) {
                const lw = (row === 7 ? 0.22 : 0.34) * w;
                ctx.fillRect(x0, h * (0.14 + row * 0.095), lw, h * 0.032);
            }
        }
    }, { width: 256, height: 192, roughness: 0.88, metalness: 0.0, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.aged_oak;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_table_oak) matByName.mat_table_oak.color.set(p.wood);
        if (matByName.mat_table_oak_dark) matByName.mat_table_oak_dark.color.set(p.woodDark);
        if (matByName.mat_table_brass) matByName.mat_table_brass.color.set(p.brass);
        if (matByName.mat_table_iron) matByName.mat_table_iron.color.set(p.iron);
        if (matByName.mat_table_leather) matByName.mat_table_leather.color.set(p.leather);
        if (matByName.mat_table_book_a) matByName.mat_table_book_a.color.set(p.bookA);
        if (matByName.mat_table_book_b) matByName.mat_table_book_b.color.set(p.bookB);
        if (matByName.mat_lamp_shade) {
            matByName.mat_lamp_shade.color.set(p.shade);
            setDayEmissive(matByName.mat_lamp_shade, p.shade, 0.06);
            setNightEmissive(matByName.mat_lamp_shade, p.shade, 0.55);
        }
        if (matByName.mat_lamp_glow) {
            matByName.mat_lamp_glow.color.set(g);
            setDayEmissive(matByName.mat_lamp_glow, g, 0.22);
            setNightEmissive(matByName.mat_lamp_glow, g, 1.65);
        }
    });

    // Primary Massing: Thick Molded Oak Tabletop & Sub-Top Molding
    const topMesh = markNamedPart(makeMesh('table_top_main', bakeConvexEdgeHighlight(makeRoundedBox(L.tableW, L.topThick, L.tableD, 0.022 * S, 2, smooth)), matOak));
    topMesh.position.set(0, L.tableH - L.topThick * 0.5, 0);
    const subTop = makeMesh('table_top_molding', makeRoundedBox(L.tableW - 0.056 * S, L.subTopThick, L.tableD - 0.056 * S, 0.008 * S, 2, smooth), matOakDark);
    subTop.position.set(0, L.tableH - L.topThick - L.subTopThick * 0.5 + 0.006 * S, 0);
    animGroup.add(topMesh, subTop);

    // Twin Inlaid Leather Reading Blotters
    const blotterW = L.tableW * 0.34;
    const blotterD = L.tableD * 0.34;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const blotter = makeMesh(`table_blotter_${tag}`, makeRoundedBox(blotterW, 0.008 * S, blotterD, 0.004 * S, 1, 2.5), matLeather);
        blotter.position.set(sgn * L.tableW * 0.24, L.tableH + 0.003 * S, L.tableD * 0.21);
        animGroup.add(blotter);
    }

    // Recessed Apron Rails (Front, Back Wainscoting, Left & Right Sides)
    const apronY = L.tableH - L.topThick - L.subTopThick - L.apronH * 0.5 + 0.012 * S;
    const legSpanX = L.tableW * 0.5 - L.apronInsetX;
    const legSpanZ = L.tableD * 0.5 - L.apronInsetZ;
    const apronBackW = legSpanX * 2 - 0.06 * S;
    const apronSideD = legSpanZ * 2 - 0.06 * S;

    const apronBack = markNamedPart(makeMesh('table_apron_back', makeRecessedPanel(apronBackW, L.apronH, 0.042 * S, 0.026 * S, 0.016 * S, 0.006 * S, { face: '-z' }), matOak));
    apronBack.position.set(0, apronY, -legSpanZ);
    const apronFrontBacker = makeMesh('table_apron_front_backer', makeRoundedBox(apronBackW, L.apronH - 0.012 * S, 0.032 * S, 0.006 * S, 1, 2.5), matOakDark);
    apronFrontBacker.position.set(0, apronY, legSpanZ - 0.028 * S);
    const apronFrontCenter = makeMesh('table_apron_front_center', makeRecessedPanel(Math.max(0.16 * S, apronBackW - L.drawerW * 2 - 0.16 * S), L.apronH, 0.042 * S, 0.022 * S, 0.014 * S, 0.006 * S, { face: '+z' }), matOak);
    apronFrontCenter.position.set(0, apronY, legSpanZ);
    animGroup.add(apronBack, apronFrontBacker, apronFrontCenter);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const sideApron = markNamedPart(makeMesh(`table_apron_side_${tag}`, makeRecessedPanel(0.042 * S, L.apronH, apronSideD, 0.024 * S, 0.015 * S, 0.006 * S, { face: sgn > 0 ? '+x' : '-x' }), matOak));
        sideApron.position.set(sgn * legSpanX, apronY, 0);
        // Brass bag hook under side apron
        const hookPlate = makeMesh(`table_bag_hook_plate_${tag}`, makeRoundedBox(0.014 * S, 0.048 * S, 0.036 * S, 0.004 * S, 1, 2.4), matBrass);
        hookPlate.position.set(sgn * (legSpanX + 0.022 * S), apronY - 0.01 * S, 0.08 * S);
        const hookPeg = makeMesh(`table_bag_hook_peg_${tag}`, makeRoundedBox(0.034 * S, 0.014 * S, 0.014 * S, 0.005 * S, 1, 2.4), matBrass);
        hookPeg.position.set(sgn * (legSpanX + 0.038 * S), apronY - 0.022 * S, 0.08 * S);
        animGroup.add(sideApron, hookPlate, hookPeg);
    }

    // Rear Under-Table Iron Conduit Channel (BACK 3/4 Detail)
    const rearConduit = makeMesh('table_rear_conduit', makeRecessedPanel(apronBackW * 0.62, 0.056 * S, 0.072 * S, 0.010 * S, 0.042 * S, 0.004 * S, { upAxis: '+y' }), matIron);
    rearConduit.position.set(0, apronY - L.apronH * 0.52, -legSpanZ + 0.068 * S);
    animGroup.add(rearConduit);

    // 4 Turned Oak Legs, Brass Ferrules, Corner Gussets & H-Stretcher Frame
    const legGeo = makeLatheProfile([
        [0, 0], [0.024 * S, 0], [0.028 * S, 0.06 * S], [0.034 * S, 0.14 * S],
        [0.044 * S, 0.175 * S], [0.032 * S, 0.21 * S], [0.042 * S, 0.44 * S],
        [0.052 * S, 0.50 * S], [0.046 * S, 0.54 * S], [0.048 * S, L.legH], [0, L.legH]
    ], 12);
    const ferruleGeo = makeLatheProfile([
        [0, 0], [0.026 * S, 0], [0.031 * S, 0.068 * S], [0.029 * S, 0.076 * S], [0, 0.076 * S]
    ], 12);
    const gussetGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.068 * S, 0.068 * S, 0.008 * S, 1, 2.4));

    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const lx = sx * legSpanX;
            const lz = sz * legSpanZ;
            const leg = markNamedPart(makeMesh(`table_leg_${tag}`, legGeo, matOak));
            leg.position.set(lx, 0, lz);
            const fer = makeMesh(`table_ferrule_${tag}`, ferruleGeo, matBrass);
            fer.position.set(lx, 0, lz);
            const gusset = makeMesh(`table_corner_gusset_${tag}`, gussetGeo, matOakDark);
            gusset.position.set(lx, apronY + 0.02 * S, lz);
            const cornerPlate = makeMesh(`table_corner_brass_${tag}`, makeRoundedBox(0.076 * S, 0.022 * S, 0.076 * S, 0.005 * S, 1, 2.4), matBrass);
            cornerPlate.position.set(lx, apronY - L.apronH * 0.42, lz);
            animGroup.add(leg, fer, gusset, cornerPlate);
        }
        makeStrutBetween(`table_stretcher_side_${sx > 0 ? 'l' : 'r'}`, [sx * legSpanX, L.stretcherY, -legSpanZ], [sx * legSpanX, L.stretcherY, legSpanZ], 0.024 * S, matOakDark, { parent: animGroup, embed: 0.02 * S });
    }
    legGeo.dispose();
    ferruleGeo.dispose();
    gussetGeo.dispose();

    // Central Footrest Stretcher Beam + Brass Kick Strip
    const centerBeam = markNamedPart(makeMesh('table_stretcher_center', makeRoundedBox(legSpanX * 2 + 0.02 * S, 0.052 * S, 0.064 * S, 0.012 * S, 2, smooth), matOak));
    centerBeam.position.set(0, L.stretcherY, 0);
    const kickRail = makeMesh('table_stretcher_brass_rail', makeRoundedBox(legSpanX * 2 - 0.08 * S, 0.010 * S, 0.032 * S, 0.004 * S, 1, 2.5), matBrass);
    kickRail.position.set(0, L.stretcherY + 0.029 * S, 0);
    animGroup.add(centerBeam, kickRail);

    // Twin Pull-Out Library Study Drawers (prismatic_slide via makeOffsetGroup)
    const drawerOffsetX = legSpanX - L.drawerW * 0.5 - 0.065 * S;
    let drawerLOff = null;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const dPivot = markNamedPart(mountPivotAtLocal(`drawer_${tag}_pivot`, animGroup, [sgn * drawerOffsetX, apronY, legSpanZ + 0.012 * S], {
            role: 'drawer_slide', kind: 'prismatic_slide', axes: ['z'],
            limitsMeters: { z: [0, L.drawerStroke] }, defaultOpenRatio: openAmount
        }));
        const dOff = makeOffsetGroup(dPivot, `drawer_${tag}_offset`, { pos: [0, 0, openAmount * L.drawerStroke] });
        if (sgn > 0) drawerLOff = dOff;

        const dBox = markNamedPart(makeMesh(`drawer_box_${tag}`, makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.018 * S, L.drawerH * 0.78, 0.005 * S, { upAxis: '+y' }), matOakDark));
        dBox.position.set(0, 0, -L.drawerD * 0.5);
        const dFront = makeMesh(`drawer_front_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.018 * S, L.drawerH + 0.012 * S, 0.024 * S, 0.008 * S, 2, smooth)), matOak);
        dFront.position.set(0, 0, 0.008 * S);
        const dPull = makeMesh(`drawer_pull_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.095 * S, 0.024 * S, 0.022 * S, 0.008 * S, 1, 2.4)), matBrass);
        dPull.position.set(0, -0.006 * S, 0.026 * S);
        const dLabel = makeMesh(`drawer_label_${tag}`, makeRoundedBox(0.064 * S, 0.028 * S, 0.008 * S, 0.003 * S, 1, 2.4), matBrass);
        dLabel.position.set(0, 0.026 * S, 0.021 * S);
        dOff.add(dBox, dFront, dPull, dLabel);

        // Interior Library Index Cards inside Left Drawer
        if (sgn > 0) {
            const cardStack = makeMesh('drawer_index_cards', makeRoundedBox(0.14 * S, 0.026 * S, 0.095 * S, 0.004 * S, 1, 2.4), matPaper);
            cardStack.position.set(-0.04 * S, -L.drawerH * 0.20, -L.drawerD * 0.40);
            cardStack.rotation.y = 0.06;
            dOff.add(cardStack);
        }
    }

    // Optional Library Kit: Center Divider Rail, Brass Plaque, Banker's Lamp & Book Stack
    if (hasBankerLamps) {
        const divW = L.tableW * 0.76;
        const divH = 0.095 * S;
        const divider = markNamedPart(makeMesh('table_center_divider', makeRoundedBox(divW, divH, 0.036 * S, 0.008 * S, 2, smooth), matOakDark));
        divider.position.set(0, L.tableH + divH * 0.5 - 0.006 * S, 0);
        const divCap = makeMesh('table_divider_brass_cap', makeRoundedBox(divW + 0.012 * S, 0.014 * S, 0.042 * S, 0.005 * S, 1, 2.5), matBrass);
        divCap.position.set(0, L.tableH + divH - 0.002 * S, 0);
        animGroup.add(divider, divCap);

        // Brass Reading Table Plaque mounted cleanly in front of divider
        const plaqueFrame = makeMesh('table_plaque_frame', makeRoundedBox(0.18 * S, 0.064 * S, 0.010 * S, 0.003 * S, 1, 2.4), matBrass);
        mountOnBounds(plaqueFrame, divider, '+z', 0.002 * S, [0, 0, 0], animGroup);
        mountSurfaceDecal('table_plaque_decal', plaqueFrame, plaqueDecalMat, [0.165 * S, 0.054 * S], { face: '+z', surfaceOffset: 0.003 * S });

        // Classic Emerald-Glass Banker's Lamp (Asymmetric Left-Center)
        const lampX = -L.tableW * 0.24;
        const lampZ = -0.09 * S;
        const lampBaseGeo = makeLatheProfile([[0, 0], [0.072 * S, 0], [0.068 * S, 0.018 * S], [0.044 * S, 0.032 * S], [0.018 * S, 0.045 * S], [0, 0.045 * S]], 12);
        const lampBase = markNamedPart(makeMesh('banker_lamp_base', lampBaseGeo, matBrass));
        lampBase.position.set(lampX, L.tableH - 0.004 * S, lampZ);
        animGroup.add(lampBase);
        lampBaseGeo.dispose();

        makeStrutBetween('banker_lamp_stem', [lampX, L.tableH + 0.032 * S, lampZ], [lampX, L.tableH + 0.28 * S, lampZ - 0.02 * S], 0.011 * S, matBrass, { parent: animGroup });
        makeStrutBetween('banker_lamp_arm', [lampX, L.tableH + 0.275 * S, lampZ - 0.02 * S], [lampX, L.tableH + 0.30 * S, lampZ + 0.05 * S], 0.009 * S, matBrass, { parent: animGroup });

        const lampShade = markNamedPart(makeMesh('banker_lamp_shade', makeRoundedBox(0.22 * S, 0.072 * S, 0.125 * S, 0.026 * S, 2, 2.2), matShade));
        lampShade.position.set(lampX, L.tableH + 0.295 * S, lampZ + 0.062 * S);
        lampShade.rotation.x = 0.22;
        const lampBulb = makeMesh('banker_lamp_bulb', new THREE.SphereGeometry(0.028 * S, 10, 8), matGlow, false);
        lampBulb.position.set(lampX, L.tableH + 0.272 * S, lampZ + 0.065 * S);
        const pullChain = makeMesh('banker_lamp_chain', makeRoundedBox(0.008 * S, 0.085 * S, 0.008 * S, 0.003 * S, 1, 2.2), matBrass);
        pullChain.position.set(lampX + 0.05 * S, L.tableH + 0.22 * S, lampZ + 0.03 * S);
        animGroup.add(lampShade, lampBulb, pullChain);

        // Asymmetric Hardcover Book Stack & Open Reading Tome (Right Side)
        const bx = L.tableW * 0.29;
        const bz = -0.14 * S;
        const bookSpecs = [
            { w: 0.21 * S, h: 0.034 * S, d: 0.155 * S, mat: matBookA, yaw: -0.12 + (rand() - 0.5) * 0.06 },
            { w: 0.19 * S, h: 0.030 * S, d: 0.145 * S, mat: matBookB, yaw: 0.08 + (rand() - 0.5) * 0.06 },
            { w: 0.17 * S, h: 0.026 * S, d: 0.132 * S, mat: matBookA, yaw: -0.05 + (rand() - 0.5) * 0.06 }
        ];
        let curBookY = L.tableH - 0.002 * S;
        bookSpecs.forEach((b, idx) => {
            const cover = makeMesh(`library_book_${idx + 1}`, makeRoundedBox(b.w, b.h, b.d, 0.006 * S, 1, 2.4), b.mat);
            cover.position.set(bx, curBookY + b.h * 0.5, bz);
            cover.rotation.y = b.yaw;
            const pages = makeMesh(`library_book_pages_${idx + 1}`, makeRoundedBox(b.w - 0.014 * S, b.h - 0.008 * S, b.d - 0.012 * S, 0.002 * S, 1, 2.4), matPaper);
            pages.position.set(bx + 0.004 * S, curBookY + b.h * 0.5, bz);
            pages.rotation.y = b.yaw;
            animGroup.add(cover, pages);
            curBookY += b.h - 0.001 * S;
        });

        // Open Study Book on Right Blotter with Printed Page Decal
        const openBook = markNamedPart(makeMesh('library_open_book', makeRoundedBox(0.28 * S, 0.018 * S, 0.20 * S, 0.005 * S, 1, 2.4), matBookB));
        openBook.position.set(L.tableW * 0.23, L.tableH + 0.015 * S, L.tableD * 0.21);
        openBook.rotation.y = -0.14;
        animGroup.add(openBook);
        mountSurfaceDecal('library_open_book_pages', openBook, pageDecalMat, [0.255 * S, 0.180 * S], { face: '+y', surfaceOffset: 0.003 * S });
    }

    // Standard Sockets & Analytical Collider
    addSocket('tabletop_center', animGroup, [0, L.tableH, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup', 'tome'] });
    addSocket('slot_1', animGroup, [-L.tableW * 0.24, L.tableH, L.tableD * 0.21], [0, 0, 0], { accepts: ['tome', 'prop_small', 'pickup'] });
    addSocket('slot_2', animGroup, [L.tableW * 0.24, L.tableH, L.tableD * 0.21], [0, 0, 0], { accepts: ['tome', 'prop_small', 'pickup'] });
    if (drawerLOff) {
        addSocket('interior_socket', drawerLOff, [0, -0.015 * S, -L.drawerD * 0.45], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    }
    addAutoCollider(animGroup, { name: 'col_library_table_main', type: 'box', parentNode: animGroup, layer: 'prop' });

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