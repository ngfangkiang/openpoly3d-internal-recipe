// Asset: console_table | Pack: interior | OpenPoly3D V1.0 Recipe
// Artisan entryway console table with turned legs, recessed paneled apron, sliding drawers, lower display shelf, and cozy entryway decor.
// Rig: hinge_mechanism (prismatic_slide drawers) | Pivot: bottom-center | Align: bottom-only

export const meta = {
    id: 'console_table',
    name: 'Artisan Entryway Console Table',
    pack: 'interior',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.78, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['console_table', 'openable_drawer', 'surface_placement', 'entryway_storage'],
    sceneTags: ['console_table', 'table', 'furniture', 'interior', 'entryway', 'wood', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'walnut_brass', options: ['walnut_brass', 'cream_oak', 'emerald_ebony'] },
        widthSpan: { type: 'number', group: 'proportion', default: 1.26, min: 0.96, max: 1.56, step: 0.10 },
        drawerCount: { type: 'integer', group: 'structure', default: 2, min: 2, max: 3, step: 1 },
        hasEntryDecor: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.90, max: 1.08, step: 0.04 }
    },
    presets: {
        default_hero: { label: 'Walnut Entryway Hero', values: { colorway: 'walnut_brass', widthSpan: 1.26, drawerCount: 2, hasEntryDecor: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Hallway Table', values: { colorway: 'cream_oak', widthSpan: 0.96, drawerCount: 2, hasEntryDecor: false, openAmount: 0.0, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Grand 3-Drawer Console', values: { colorway: 'emerald_ebony', widthSpan: 1.56, drawerCount: 3, hasEntryDecor: true, openAmount: 0.8, nightMode: false, scale: 1.08 } },
        night_or_state: { label: 'Warm Evening Foyer', values: { colorway: 'walnut_brass', widthSpan: 1.36, drawerCount: 3, hasEntryDecor: true, openAmount: 0.4, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Minimalist Oak Console', values: { colorway: 'cream_oak', widthSpan: 1.46, drawerCount: 3, hasEntryDecor: false, openAmount: 0.2, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['entryway_wall_mirror', 'artisan_accent_armchair', 'woven_umbrella_stand', 'ceramic_table_lamp'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, strictLayout,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeStrutBetween,
        makeCurvedPatch, makeCanvasDecal, mountSurfaceDecal,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['walnut_brass', 'cream_oak', 'emerald_ebony'], 'walnut_brass');
    const widthSpan = clamp(options.widthSpan, 0.96, 1.56, 1.26);
    const drawerCount = clampInt(options.drawerCount, 2, 3, 2);
    const hasEntryDecor = options.hasEntryDecor !== undefined ? Boolean(options.hasEntryDecor) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.90, 1.08, 1.0);

    setAppliedOptions({ colorway, widthSpan, drawerCount, hasEntryDecor, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        walnut_brass: {
            wood: '#855632', woodDark: '#5C391E', brass: '#D4A24C',
            ceramic: '#EDE3D2', fabric: '#F4ECDD', leather: '#4B5B50',
            rattan: '#C59E67', bookA: '#B8454C', bookB: '#335B7D',
            foliage: '#4C8B52', soil: '#463428', glow: '#FFB054'
        },
        cream_oak: {
            wood: '#CFA97A', woodDark: '#A67F52', brass: '#C7A05A',
            ceramic: '#5E8077', fabric: '#FFF8EC', leather: '#C47B4E',
            rattan: '#D6B686', bookA: '#3B6E8C', bookB: '#C98A42',
            foliage: '#569A5A', soil: '#4A382B', glow: '#FFD07A'
        },
        emerald_ebony: {
            wood: '#354842', woodDark: '#23302C', brass: '#DFB15B',
            ceramic: '#F2E7D8', fabric: '#EFE6D5', leather: '#7D4432',
            rattan: '#B9905B', bookA: '#C94B53', bookB: '#D4A24C',
            foliage: '#4E9458', soil: '#3C2E24', glow: '#FF9E3D'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.walnut_brass;
    const smoothVal = roleProfile.smoothness || 2.35;

    const tableW = widthSpan * S;
    const tableH = 0.78 * S;
    const tableD = 0.42 * S;
    const topThick = 0.044 * S;
    const underMoldH = 0.018 * S;
    const apronH = 0.148 * S;
    const apronY = tableH - topThick - underMoldH - apronH * 0.5 + 0.006 * S;
    const legH = tableH - topThick - 0.004 * S;
    const legInsetX = tableW * 0.5 - 0.068 * S;
    const legInsetZ = tableD * 0.5 - 0.064 * S;
    const shelfY = 0.19 * S;
    const shelfThick = 0.032 * S;
    const innerApronW = tableW - 0.18 * S;
    const dividerThick = 0.022 * S;
    const drawerGap = 0.010 * S;
    const drawerW = (innerApronW - dividerThick * (drawerCount - 1) - drawerGap * (drawerCount * 2)) / drawerCount;
    const drawerH = apronH - 0.034 * S;
    const drawerD = tableD - 0.115 * S;
    const drawerStroke = 0.21 * S;

    const L = strictLayout({
        S, tableW, tableH, tableD, topThick, underMoldH,
        apronH, apronY, legH, legInsetX, legInsetZ,
        shelfY, shelfThick, shelfTopY: shelfY + shelfThick * 0.5,
        innerApronW, dividerThick, drawerGap,
        drawerW, drawerH, drawerD, drawerStroke,
        rLegBot: 0.015 * S, rLegMid: 0.023 * S, rLegTop: 0.031 * S,
        rLampBase: 0.064 * S, rBowl: 0.062 * S, rPot: 0.044 * S, rBulb: 0.026 * S
    });

    const matWood = makeMat('mat_console_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.72, metalness: 0.02, aoMode: 'warm'
    });
    const matWoodDark = makeMat('mat_console_wood_dark', 'secondary_trim', {
        color: pal.woodDark, roughness: 0.76, metalness: 0.02, aoMode: 'warm'
    });
    const matBrass = makeMat('mat_console_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matCeramic = makeMat('mat_console_ceramic', 'primary_surface', {
        color: pal.ceramic, roughness: 0.16, metalness: 0.06, clearcoat: 0.55, clearcoatRoughness: 0.14
    });
    const matFabric = makeMat('mat_console_fabric', 'cloth_accent', {
        color: pal.fabric, roughness: 0.88, metalness: 0.0, microKind: 'cloth_fold'
    });
    const matLeather = makeMat('mat_console_leather', 'cloth_accent', {
        color: pal.leather, roughness: 0.78, metalness: 0.02, microKind: 'leather'
    });
    const matRattan = makeMat('mat_console_rattan', 'wood_natural', {
        color: pal.rattan, roughness: 0.86, metalness: 0.0, microKind: 'woven_basket'
    });
    const matBookA = makeMat('mat_console_book_a', 'cloth_accent', {
        color: pal.bookA, roughness: 0.78, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matBookB = makeMat('mat_console_book_b', 'cloth_accent', {
        color: pal.bookB, roughness: 0.78, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matPages = makeMat('mat_console_pages', 'secondary_trim', {
        color: '#F3E9D2', roughness: 0.86, metalness: 0.0
    });
    const matFoliage = makeMat('mat_console_foliage', 'organic_skin', {
        color: pal.foliage, roughness: 0.56, metalness: 0.02
    });
    const matSoil = makeMat('mat_console_soil', 'stone_mineral', {
        color: pal.soil, roughness: 0.92, metalness: 0.0
    });
    const matGlow = makeMat('mat_console_glow', 'emissive_core', {
        color: pal.glow, roughness: 0.14, metalness: 0.04,
        emissive: pal.glow, emissiveIntensity: nightMode ? 1.55 : 0.22,
        dayEmissive: pal.glow, dayEmissiveIntensity: 0.22,
        nightEmissive: pal.glow, nightEmissiveIntensity: 1.55
    });

    const matPlaqueDecal = makeCanvasDecal('mat_console_plaque_decal', (ctx, w, h) => {
        ctx.fillStyle = '#B88735';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#F3D287';
        ctx.lineWidth = Math.max(4, w * 0.025);
        ctx.strokeRect(w * 0.06, h * 0.12, w * 0.88, h * 0.76);
        ctx.fillStyle = '#3B2510';
        ctx.font = `700 ${Math.round(h * 0.34)}px Georgia, serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('ATELIER NO. 10', w * 0.5, h * 0.52, w * 0.78);
    }, { width: 256, height: 96, roughness: 0.30, metalness: 0.52, transparent: false });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.walnut_brass;
        if (matByName.mat_console_wood) matByName.mat_console_wood.color.set(p.wood);
        if (matByName.mat_console_wood_dark) matByName.mat_console_wood_dark.color.set(p.woodDark);
        if (matByName.mat_console_brass) matByName.mat_console_brass.color.set(p.brass);
        if (matByName.mat_console_ceramic) matByName.mat_console_ceramic.color.set(p.ceramic);
        if (matByName.mat_console_fabric) matByName.mat_console_fabric.color.set(p.fabric);
        if (matByName.mat_console_leather) matByName.mat_console_leather.color.set(p.leather);
        if (matByName.mat_console_rattan) matByName.mat_console_rattan.color.set(p.rattan);
        if (matByName.mat_console_book_a) matByName.mat_console_book_a.color.set(p.bookA);
        if (matByName.mat_console_book_b) matByName.mat_console_book_b.color.set(p.bookB);
        if (matByName.mat_console_foliage) matByName.mat_console_foliage.color.set(p.foliage);
        if (matByName.mat_console_glow) {
            matByName.mat_console_glow.color.set(p.glow);
            setDayEmissive(matByName.mat_console_glow, p.glow, 0.22);
            setNightEmissive(matByName.mat_console_glow, p.glow, 1.55);
        }
    });

    // 1. Primary Massing: Sculpted Tabletop + Stepped Under-Molding
    const topGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.tableW, L.topThick, L.tableD, 0.015 * S, 2, smoothVal));
    const tabletop = markNamedPart(makeMesh('console_tabletop', topGeo, matWood));
    tabletop.position.set(0, L.tableH - L.topThick * 0.5, 0);
    animGroup.add(tabletop);

    const underMold = markNamedPart(makeMesh(
        'console_under_molding',
        makeRoundedBox(L.tableW - 0.036 * S, L.underMoldH, L.tableD - 0.036 * S, 0.006 * S, 1, 2.5),
        matWoodDark
    ));
    underMold.position.set(0, L.tableH - L.topThick - L.underMoldH * 0.5 + 0.004 * S, 0);
    animGroup.add(underMold);

    // 2. Apron Carcass (Paneled Rear, Recessed Sides, Dust Floor, Front Rails & Dividers)
    const rearPanelW = L.tableW - 0.14 * S;
    const apronRear = markNamedPart(makeMesh(
        'console_apron_rear',
        makeRecessedPanel(rearPanelW, L.apronH, 0.034 * S, 0.024 * S, 0.015 * S, 0.005 * S),
        matWood
    ));
    apronRear.rotation.y = Math.PI;
    apronRear.position.set(0, L.apronY, -L.legInsetZ);
    animGroup.add(apronRear);

    // Rear brass cord-guide & wall-safety bracket for Back 3/4 polish
    for (const sx of [-1, 1]) {
        const bracket = makeMesh(
            `console_rear_bracket_${sx > 0 ? 'l' : 'r'}`,
            makeRoundedBox(0.036 * S, 0.028 * S, 0.016 * S, 0.004 * S, 1, 2.6),
            matBrass
        );
        bracket.position.set(sx * (rearPanelW * 0.34), L.apronY + L.apronH * 0.18, -L.legInsetZ - 0.022 * S);
        animGroup.add(bracket);
    }

    const sideApronD = L.tableD - 0.14 * S;
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const sideApron = markNamedPart(makeMesh(
            `console_apron_side_${tag}`,
            makeRecessedPanel(0.034 * S, L.apronH, sideApronD, 0.022 * S, 0.014 * S, 0.005 * S, { upAxis: sx > 0 ? '+x' : '-x' }),
            matWood
        ));
        sideApron.position.set(sx * L.legInsetX, L.apronY, 0);
        animGroup.add(sideApron);
    }

    const dustFloor = makeMesh(
        'console_apron_floor',
        makeRoundedBox(L.tableW - 0.16 * S, 0.018 * S, L.tableD - 0.15 * S, 0.005 * S, 1, 2.6),
        matWoodDark
    );
    dustFloor.position.set(0, L.apronY - L.apronH * 0.5 + 0.009 * S, 0);
    animGroup.add(dustFloor);

    const frontRailBot = markNamedPart(makeMesh(
        'console_front_rail_bot',
        makeRoundedBox(L.innerApronW + 0.04 * S, 0.024 * S, 0.032 * S, 0.006 * S, 1, 2.6),
        matWood
    ));
    frontRailBot.position.set(0, L.apronY - L.apronH * 0.5 + 0.012 * S, L.legInsetZ);
    animGroup.add(frontRailBot);

    // Front brass maker's medallion + Canvas Decal
    const plaqueFrame = makeMesh(
        'console_maker_plaque',
        makeRoundedBox(0.088 * S, 0.020 * S, 0.010 * S, 0.003 * S, 1, 2.6),
        matBrass
    );
    plaqueFrame.position.set(0, L.apronY - L.apronH * 0.5 + 0.012 * S, L.legInsetZ + 0.018 * S);
    animGroup.add(plaqueFrame);
    mountSurfaceDecal('console_maker_decal', plaqueFrame, matPlaqueDecal, [0.078 * S, 0.015 * S], {
        face: '+z', surfaceOffset: 0.0035, conformToSurface: false
    });

    // Vertical front stiles & internal drawer dividers
    for (const sx of [-1, 1]) {
        const stile = makeMesh(
            `console_front_stile_${sx > 0 ? 'l' : 'r'}`,
            makeRoundedBox(0.026 * S, L.apronH - 0.008 * S, 0.030 * S, 0.005 * S, 1, 2.6),
            matWoodDark
        );
        stile.position.set(sx * (L.innerApronW * 0.5 + 0.011 * S), L.apronY, L.legInsetZ);
        animGroup.add(stile);
    }

    for (let d = 1; d < drawerCount; d++) {
        const divX = -L.innerApronW * 0.5 + d * (L.drawerW + L.drawerGap * 2) + (d - 0.5) * L.dividerThick;
        const divider = makeMesh(
            `console_drawer_divider_${d}`,
            makeRoundedBox(L.dividerThick, L.apronH - 0.012 * S, L.tableD - 0.16 * S, 0.005 * S, 1, 2.6),
            matWoodDark
        );
        divider.position.set(divX, L.apronY, 0);
        animGroup.add(divider);
    }

    // 3. Turned Tapered Legs + Brass Ferrules + Corner Collar Rings
    const legGeo = makeLatheProfile([
        [0, 0], [L.rLegBot, 0], [L.rLegBot * 1.15, 0.055 * S],
        [L.rLegMid, L.shelfY], [L.rLegMid * 1.18, L.shelfY + 0.024 * S], [L.rLegMid * 1.04, L.shelfY + 0.044 * S],
        [L.rLegTop * 0.96, L.apronY - L.apronH * 0.5 - 0.025 * S],
        [L.rLegTop * 1.12, L.apronY - L.apronH * 0.5],
        [L.rLegTop, L.legH], [0, L.legH]
    ], 12);
    const ferruleGeo = makeLatheProfile([
        [0, 0], [L.rLegBot * 1.08, 0], [L.rLegBot * 1.24, 0.068 * S], [0, 0.068 * S]
    ], 12);
    const collarGeo = makeLatheProfile([
        [0, 0], [L.rLegMid * 1.26, 0], [L.rLegMid * 1.26, 0.016 * S], [0, 0.016 * S]
    ], 12);

    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const lx = sx * L.legInsetX;
            const lz = sz * L.legInsetZ;
            const leg = markNamedPart(makeMesh(`console_leg_${tag}`, legGeo, matWood));
            leg.position.set(lx, 0, lz);
            const ferrule = makeMesh(`console_ferrule_${tag}`, ferruleGeo, matBrass);
            ferrule.position.set(lx, 0, lz);
            const collar = makeMesh(`console_leg_collar_${tag}`, collarGeo, matBrass);
            collar.position.set(lx, L.shelfY - 0.008 * S, lz);
            animGroup.add(leg, ferrule, collar);
        }
    }
    legGeo.dispose(); ferruleGeo.dispose(); collarGeo.dispose();

    // 4. Lower Display Shelf + Perimeter Stretchers + Slatted Deck
    const shelfW = L.legInsetX * 2 - 0.016 * S;
    const shelfD = L.legInsetZ * 2 - 0.016 * S;
    const lowerShelf = markNamedPart(makeMesh(
        'console_lower_shelf',
        makeRecessedPanel(shelfW, L.shelfThick, shelfD, 0.032 * S, 0.012 * S, 0.005 * S, { upAxis: '+y' }),
        matWood
    ));
    lowerShelf.position.set(0, L.shelfY, 0);
    animGroup.add(lowerShelf);

    const slatCount = 5;
    for (let i = 0; i < slatCount; i++) {
        const t = (i / (slatCount - 1)) - 0.5;
        const slat = makeMesh(
            `console_shelf_slat_${i + 1}`,
            makeRoundedBox(shelfW - 0.068 * S, 0.010 * S, 0.026 * S, 0.003 * S, 1, 2.6),
            matWoodDark
        );
        slat.position.set(0, L.shelfY + 0.002 * S, t * (shelfD - 0.095 * S));
        animGroup.add(slat);
    }

    for (const sx of [-1, 1]) {
        makeStrutBetween(
            `console_stretcher_side_${sx > 0 ? 'l' : 'r'}`,
            [sx * L.legInsetX, L.shelfY, -L.legInsetZ],
            [sx * L.legInsetX, L.shelfY, L.legInsetZ],
            0.013 * S, matWoodDark, { parent: animGroup, embed: 0.016 * S }
        );
    }

    // 5. Articulated Sliding Drawers (prismatic_slide)
    const drawerCenterY = L.apronY + 0.006 * S;
    const drawerFrontZ = L.legInsetZ + 0.004 * S;
    let firstDrawerOff = null;
    const openRatios = [1.0, 0.52, 0.24];

    for (let i = 0; i < drawerCount; i++) {
        const dx = -L.innerApronW * 0.5 + L.drawerGap + L.drawerW * 0.5 + i * (L.drawerW + L.drawerGap * 2 + L.dividerThick);
        const slideRatio = openAmount * (openRatios[i] ?? 0.35);
        const dPivot = markNamedPart(mountPivotAtLocal(`drawer_${i + 1}_pivot`, animGroup, [dx, drawerCenterY, drawerFrontZ], {
            role: 'drawer_slide', kind: 'prismatic_slide', axes: ['z'],
            limitsMeters: { z: [0, L.drawerStroke] }, defaultOpenRatio: slideRatio
        }));
        const dOff = makeOffsetGroup(dPivot, `drawer_${i + 1}_offset`, { pos: [0, 0, slideRatio * L.drawerStroke] });
        if (i === 0) firstDrawerOff = dOff;

        const dBox = markNamedPart(makeMesh(
            `console_drawer_box_${i + 1}`,
            makeRecessedPanel(L.drawerW - 0.012 * S, L.drawerH - 0.008 * S, L.drawerD, 0.016 * S, (L.drawerH - 0.008 * S) * 0.78, 0.004 * S, { upAxis: '+y' }),
            matWoodDark
        ));
        dBox.position.set(0, -0.002 * S, -L.drawerD * 0.5 - 0.004 * S);

        const dFront = markNamedPart(makeMesh(
            `console_drawer_front_${i + 1}`,
            bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW, L.drawerH, 0.022 * S, 0.007 * S, 2, 2.4)),
            matWood
        ));
        dFront.position.set(0, 0, 0.006 * S);

        // Recessed front trim frame + chunky brass pull bar with twin rosettes
        const pullW = Math.min(0.14 * S, L.drawerW * 0.34);
        const pullBar = makeMesh(
            `console_drawer_pull_${i + 1}`,
            bakeConvexEdgeHighlight(makeRoundedBox(pullW, 0.016 * S, 0.014 * S, 0.005 * S, 1, 2.5)),
            matBrass
        );
        pullBar.position.set(0, 0, 0.032 * S);

        const rosGeo = makeLatheProfile([[0, 0], [0.013 * S, 0], [0.011 * S, 0.010 * S], [0.006 * S, 0.018 * S], [0, 0.018 * S]], 10);
        for (const px of [-1, 1]) {
            const ros = makeMesh(`console_drawer_rosette_${i + 1}_${px > 0 ? 'l' : 'r'}`, rosGeo, matBrass);
            ros.rotation.x = Math.PI * 0.5;
            ros.position.set(px * (pullW * 0.36), 0, 0.014 * S);
            dOff.add(ros);
        }
        rosGeo.dispose();

        const liner = makeMesh(
            `console_drawer_liner_${i + 1}`,
            makeRoundedBox(L.drawerW - 0.048 * S, 0.006 * S, L.drawerD - 0.040 * S, 0.002 * S, 1, 2.6),
            matFabric
        );
        liner.position.set(0, -L.drawerH * 0.33, -L.drawerD * 0.5 - 0.004 * S);

        dOff.add(dBox, dFront, pullBar, liner);
    }

    // 6. Hero Asymmetry & Entryway Storytelling Props
    if (hasEntryDecor) {
        // Left: Sculpted Ceramic Gourd Lamp + Pleated Shade + Warm Glowing Bulb
        const lampX = -L.tableW * 0.33;
        const lampZ = -L.tableD * 0.06;
        const lampBodyGeo = makeLatheProfile([
            [0, 0], [L.rLampBase * 0.72, 0], [L.rLampBase * 0.98, 0.055 * S],
            [L.rLampBase * 0.88, 0.12 * S], [L.rLampBase * 0.42, 0.175 * S],
            [L.rLampBase * 0.34, 0.205 * S], [0, 0.205 * S]
        ], 14);
        const lampBase = markNamedPart(makeMesh('console_lamp_base', lampBodyGeo, matCeramic));
        lampBase.position.set(lampX, L.tableH - 0.002 * S, lampZ);
        lampBodyGeo.dispose();

        const lampNeckGeo = makeLatheProfile([
            [0, 0], [0.026 * S, 0], [0.022 * S, 0.036 * S], [0.014 * S, 0.056 * S], [0, 0.056 * S]
        ], 10);
        const lampNeck = makeMesh('console_lamp_neck', lampNeckGeo, matBrass);
        lampNeck.position.set(lampX, L.tableH + 0.198 * S, lampZ);
        lampNeckGeo.dispose();

        const shadeGeo = makeLatheProfile([
            [0.072 * S, 0.155 * S], [0.118 * S, 0], [0.110 * S, 0], [0.065 * S, 0.150 * S], [0.072 * S, 0.155 * S]
        ], 16);
        const lampShade = markNamedPart(makeMesh('console_lamp_shade', shadeGeo, matFabric));
        lampShade.position.set(lampX, L.tableH + 0.215 * S, lampZ);
        shadeGeo.dispose();

        const finialGeo = makeLatheProfile([[0, 0], [0.012 * S, 0.008 * S], [0.008 * S, 0.024 * S], [0, 0.028 * S]], 8);
        const finial = makeMesh('console_lamp_finial', finialGeo, matBrass);
        finial.position.set(lampX, L.tableH + 0.368 * S, lampZ);
        finialGeo.dispose();

        const lampBulb = makeMesh('console_lamp_bulb', new THREE.SphereGeometry(L.rBulb, 10, 8), matGlow, false);
        lampBulb.position.set(lampX, L.tableH + 0.275 * S, lampZ);
        animGroup.add(lampBase, lampNeck, lampShade, finial, lampBulb);

        // Center-Right: Leather Runner + Sculpted Ceramic Key Catchall Bowl
        const runner = makeMesh(
            'console_leather_runner',
            makeRoundedBox(L.tableW * 0.26, 0.007 * S, L.tableD * 0.56, 0.003 * S, 1, 2.6),
            matLeather
        );
        runner.position.set(L.tableW * 0.05, L.tableH + 0.0035 * S, 0.02 * S);
        animGroup.add(runner);

        const bowlGeo = makeLatheProfile([
            [0, 0], [L.rBowl * 0.62, 0], [L.rBowl, 0.024 * S], [L.rBowl * 1.04, 0.036 * S],
            [L.rBowl * 0.90, 0.038 * S], [L.rBowl * 0.56, 0.010 * S], [0, 0.009 * S]
        ], 14);
        const catchall = markNamedPart(makeMesh('console_key_bowl', bowlGeo, matCeramic));
        catchall.position.set(L.tableW * 0.05, L.tableH + 0.006 * S, 0.02 * S);
        bowlGeo.dispose();
        animGroup.add(catchall);

        const keyFob = makeMesh('console_brass_key', makeRoundedBox(0.044 * S, 0.008 * S, 0.018 * S, 0.003 * S, 1, 2.5), matBrass);
        keyFob.position.set(L.tableW * 0.055, L.tableH + 0.018 * S, 0.018 * S);
        keyFob.rotation.y = 0.48;
        animGroup.add(keyFob);

        // Right: Stacked Art Books (micro-tilted) + Ceramic Succulent Planter
        const stackX = L.tableW * 0.31;
        const stackZ = -0.01 * S;
        const bookSpecs = [
            { w: 0.21 * S, h: 0.028 * S, d: 0.16 * S, y: L.tableH + 0.014 * S, rotY: (rand() - 0.5) * 0.08 + 0.04, mat: matBookA },
            { w: 0.18 * S, h: 0.024 * S, d: 0.14 * S, y: L.tableH + 0.040 * S, rotY: (rand() - 0.5) * 0.08 - 0.07, mat: matBookB }
        ];
        bookSpecs.forEach((b, idx) => {
            const cover = makeMesh(`console_book_cover_${idx + 1}`, makeRoundedBox(b.w, b.h, b.d, 0.005 * S, 1, 2.5), b.mat);
            cover.position.set(stackX, b.y, stackZ);
            cover.rotation.y = b.rotY;
            const pages = makeMesh(`console_book_pages_${idx + 1}`, makeRoundedBox(b.w - 0.014 * S, b.h - 0.010 * S, b.d - 0.012 * S, 0.002 * S, 1, 2.6), matPages);
            pages.position.set(stackX + 0.004 * S, b.y, stackZ + 0.004 * S);
            pages.rotation.y = b.rotY;
            animGroup.add(cover, pages);
        });

        const potY = L.tableH + 0.051 * S;
        const potGeo = makeLatheProfile([
            [0, 0], [L.rPot * 0.72, 0], [L.rPot, 0.052 * S], [L.rPot * 0.94, 0.072 * S],
            [L.rPot * 0.80, 0.072 * S], [L.rPot * 0.72, 0.052 * S], [0, 0.052 * S]
        ], 12);
        const pot = markNamedPart(makeMesh('console_succulent_pot', potGeo, matCeramic));
        pot.position.set(stackX, potY, stackZ);
        potGeo.dispose();

        const soilGeo = makeLatheProfile([[0, 0], [L.rPot * 0.78, 0], [L.rPot * 0.72, 0.014 * S], [0, 0.018 * S]], 10);
        const soil = makeMesh('console_succulent_soil', soilGeo, matSoil);
        soil.position.set(stackX, potY + 0.050 * S, stackZ);
        soilGeo.dispose();
        animGroup.add(pot, soil);

        const leafGeo = makeCurvedPatch(0.026 * S, 0.048 * S, 0.007 * S, 0.008 * S, 0.012 * S, { oval: 0.75 });
        for (let k = 0; k < 5; k++) {
            const ang = (k / 5) * Math.PI * 2 + 0.3;
            const leaf = makeMesh(`console_succulent_leaf_${k + 1}`, leafGeo, matFoliage);
            leaf.position.set(stackX + Math.sin(ang) * 0.018 * S, potY + 0.080 * S, stackZ + Math.cos(ang) * 0.018 * S);
            leaf.rotation.set(0.45, ang, 0);
            animGroup.add(leaf);
        }
        leafGeo.dispose();

        // Lower Shelf: Woven Rattan Storage Basket with Leather Handles
        const basketW = Math.min(0.36 * S, shelfW * 0.34);
        const basketH = 0.18 * S;
        const basketD = Math.min(0.24 * S, shelfD * 0.76);
        const basketX = -shelfW * 0.24;
        const basket = markNamedPart(makeMesh(
            'console_rattan_basket',
            makeRecessedPanel(basketW, basketH, basketD, 0.018 * S, basketH * 0.80, 0.006 * S, { upAxis: '+y' }),
            matRattan
        ));
        basket.position.set(basketX, L.shelfTopY + basketH * 0.5 - 0.003 * S, 0);
        basket.rotation.y = (rand() - 0.5) * 0.06;
        animGroup.add(basket);

        for (const hx of [-1, 1]) {
            const handle = makeMesh(
                `console_basket_handle_${hx > 0 ? 'l' : 'r'}`,
                makeRoundedBox(0.014 * S, 0.024 * S, 0.068 * S, 0.004 * S, 1, 2.5),
                matLeather
            );
            handle.position.set(basketX + hx * (basketW * 0.5 + 0.003 * S), L.shelfTopY + basketH * 0.72, 0);
            animGroup.add(handle);
        }
    }

    // 7. Standard Sockets & Physics Collider
    addSocket('tabletop_center', animGroup, [0, L.tableH, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('shelf_slot_1', animGroup, [shelfW * 0.22, L.shelfTopY, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    if (firstDrawerOff) {
        addSocket('interior_socket', firstDrawerOff, [0, -L.drawerH * 0.22, -L.drawerD * 0.45], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    }
    addAutoCollider(animGroup, { name: 'col_console_main', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}