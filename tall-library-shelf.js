// Asset: tall_library_shelf | Pack: school_campus | OpenPoly3D V1.0 Recipe
// Tall scholar bookcase with recessed cabinet doors, sliding index drawer, curated books, sconces & optional rolling brass ladder.

export const meta = {
    id: 'tall_library_shelf',
    name: 'Tall Library Shelf',
    pack: 'school_campus',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.90, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['bookcase_storage', 'openable_cabinet', 'openable_drawer', 'display_shelf'],
    sceneTags: ['library', 'bookshelf', 'shelf', 'bookcase', 'school', 'campus', 'books', 'wood', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'mahogany_brass', options: ['mahogany_brass', 'oak_ivory', 'midnight_walnut'] },
        widthSpan: { type: 'number', group: 'proportion', default: 1.20, min: 0.95, max: 1.50, step: 0.05 },
        shelfTiers: { type: 'number', group: 'structure', default: 4, min: 3, max: 5, step: 1 },
        hasRollingLadder: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Classic Mahogany Archive',
            values: { colorway: 'mahogany_brass', widthSpan: 1.20, shelfTiers: 4, hasRollingLadder: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Study Bookcase',
            values: { colorway: 'oak_ivory', widthSpan: 0.95, shelfTiers: 3, hasRollingLadder: false, openAmount: 0.0, nightMode: false, scale: 0.90 }
        },
        grand_max: {
            label: 'Grand Five-Tier Archive',
            values: { colorway: 'midnight_walnut', widthSpan: 1.50, shelfTiers: 5, hasRollingLadder: true, openAmount: 0.75, nightMode: false, scale: 1.10 }
        },
        night_or_state: {
            label: 'Late Night Reading Hall',
            values: { colorway: 'mahogany_brass', widthSpan: 1.25, shelfTiers: 4, hasRollingLadder: true, openAmount: 0.40, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Clean Oak Open Library',
            values: { colorway: 'oak_ivory', widthSpan: 1.35, shelfTiers: 4, hasRollingLadder: false, openAmount: 0.25, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['library_reading_desk', 'library_study_chair', 'globe_pedestal_stand', 'antique_card_catalog'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeGroup, mountPivotAtLocal, makeOffsetGroup, mountOnBounds,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['mahogany_brass', 'oak_ivory', 'midnight_walnut'], 'mahogany_brass');
    const widthSpan = clamp(options.widthSpan, 0.95, 1.50, 1.20);
    const shelfTiers = clampInt(options.shelfTiers, 3, 5, 4);
    const hasRollingLadder = options.hasRollingLadder !== undefined ? Boolean(options.hasRollingLadder) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, widthSpan, shelfTiers, hasRollingLadder, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        mahogany_brass: {
            wood: '#6E3F24', woodDark: '#4D2A17', brass: '#D4A24C', iron: '#343A44',
            bookA: '#9E2B37', bookB: '#28527A', bookC: '#2D6A4F', bookD: '#C58B32',
            paper: '#F4EBD9', shade: '#1E6B47', glow: '#FF9E2C'
        },
        oak_ivory: {
            wood: '#B98A58', woodDark: '#8A623A', brass: '#CFA45A', iron: '#4B525E',
            bookA: '#C94A4A', bookB: '#35699E', bookC: '#4D7C5B', bookD: '#D99B43',
            paper: '#FBF5E8', shade: '#2D6D7A', glow: '#FFE299'
        },
        midnight_walnut: {
            wood: '#463730', woodDark: '#2E231F', brass: '#C9A458', iron: '#252A32',
            bookA: '#8B2635', bookB: '#264673', bookC: '#3B6E5C', bookD: '#B57B36',
            paper: '#EAE0CE', shade: '#8C3B2B', glow: '#FFB347'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.mahogany_brass;

    const shelfW = widthSpan * S;
    const baseD = 0.44 * S;
    const upperD = 0.34 * S;
    const plinthH = 0.08 * S;
    const cabH = 0.50 * S;
    const drawerBandH = 0.14 * S;
    const waistLedgeH = 0.036 * S;
    const tierH = 0.305 * S;
    const upperH = shelfTiers * tierH + 0.04 * S;
    const crownH = 0.11 * S;
    const wallT = 0.042 * S;
    const backThick = 0.028 * S;
    const rearZ = -baseD * 0.5;
    const lowerFrontZ = baseD * 0.5;
    const upperFrontZ = rearZ + upperD;
    const upperCenterZ = rearZ + upperD * 0.5;
    const lowerTopY = plinthH + cabH;
    const drawerCenterY = lowerTopY + drawerBandH * 0.5;
    const waistTopY = lowerTopY + drawerBandH + waistLedgeH;
    const upperTopY = waistTopY + upperH;
    const totalH = upperTopY + crownH;
    const innerW = shelfW - wallT * 2;

    const L = strictLayout({
        S, shelfW, baseD, upperD, plinthH, cabH, drawerBandH, waistLedgeH,
        tierH, upperH, crownH, wallT, backThick,
        rearZ, lowerFrontZ, upperFrontZ, upperCenterZ,
        lowerTopY, drawerCenterY, waistTopY, upperTopY, totalH, innerW,
        doorW: innerW * 0.5 - 0.006 * S,
        doorH: cabH - 0.046 * S,
        doorT: 0.024 * S,
        drawerW: Math.min(innerW * 0.62, 0.54 * S),
        drawerH: drawerBandH - 0.032 * S,
        drawerD: baseD - 0.07 * S,
        drawerStroke: 0.24 * S,
        shelfTiers,
        ladderTravel: Math.max(0.10 * S, shelfW * 0.28),
        rKnob: 0.015 * S,
        rRail: 0.011 * S,
        rBulb: 0.022 * S,
        smooth: roleProfile.smoothness || 2.35
    });

    const matWood = makeMat('mat_shelf_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.72, metalness: 0.03, weathering: roleProfile.weatheringPreset
    });
    const matWoodDark = makeMat('mat_shelf_dark', 'primary_surface', {
        color: pal.woodDark, roughness: 0.78, metalness: 0.02, microKind: 'wood', weathering: roleProfile.weatheringPreset
    });
    const matBrass = makeMat('mat_shelf_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matIron = makeMat('mat_shelf_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.34, metalness: 0.52, hdrMetalness: 0.84
    });
    const matBookA = makeMat('mat_book_crimson', 'cloth_accent', {
        color: pal.bookA, roughness: 0.80, metalness: 0.02, microKind: 'leather'
    });
    const matBookB = makeMat('mat_book_navy', 'cloth_accent', {
        color: pal.bookB, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matBookC = makeMat('mat_book_forest', 'cloth_accent', {
        color: pal.bookC, roughness: 0.81, metalness: 0.02, microKind: 'leather'
    });
    const matBookD = makeMat('mat_book_ochre', 'secondary_trim', {
        color: pal.bookD, roughness: 0.79, metalness: 0.02, microKind: 'leather'
    });
    const matPaper = makeMat('mat_book_paper', 'secondary_trim', {
        color: pal.paper, roughness: 0.88, metalness: 0.0
    });
    const matShade = makeMat('mat_lamp_shade', 'glass_clear', {
        color: pal.shade, roughness: 0.16, metalness: 0.08, clearcoat: 0.65, clearcoatRoughness: 0.14
    });
    const matGlow = makeMat('mat_lamp_glow', 'emissive_core', {
        color: pal.glow, roughness: 0.12, metalness: 0.04,
        emissive: pal.glow, emissiveIntensity: nightMode ? 1.65 : 0.20,
        dayEmissive: pal.glow, dayEmissiveIntensity: 0.20,
        nightEmissive: pal.glow, nightEmissiveIntensity: 1.65
    });

    const plaqueDecalMat = makeCanvasDecal('decal_archive_plaque', (ctx, w, h) => {
        ctx.fillStyle = '#3B2816';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#E5BE67';
        ctx.lineWidth = Math.max(4, w * 0.022);
        ctx.strokeRect(w * 0.04, h * 0.10, w * 0.92, h * 0.80);
        ctx.fillStyle = '#F5DCA0';
        ctx.font = `bold ${Math.round(h * 0.44)}px Georgia, serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('ARCHIVE IV', w * 0.5, h * 0.53, w * 0.82);
    }, { width: 512, height: 128, roughness: 0.30, metalness: 0.42, transparent: false });

    const drawerLabelMat = makeCanvasDecal('decal_drawer_card', (ctx, w, h) => {
        ctx.fillStyle = '#F6EDD9';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#8B6B43';
        ctx.lineWidth = Math.max(3, w * 0.02);
        ctx.strokeRect(w * 0.05, h * 0.10, w * 0.90, h * 0.80);
        ctx.fillStyle = '#2C2118';
        ctx.font = `bold ${Math.round(h * 0.44)}px Georgia, serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('INDEX A - Z', w * 0.5, h * 0.53, w * 0.80);
    }, { width: 256, height: 96, roughness: 0.82, metalness: 0.0, transparent: false });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.mahogany_brass;
        if (matByName.mat_shelf_wood) matByName.mat_shelf_wood.color.set(p.wood);
        if (matByName.mat_shelf_dark) matByName.mat_shelf_dark.color.set(p.woodDark);
        if (matByName.mat_shelf_brass) matByName.mat_shelf_brass.color.set(p.brass);
        if (matByName.mat_shelf_iron) matByName.mat_shelf_iron.color.set(p.iron);
        if (matByName.mat_book_crimson) matByName.mat_book_crimson.color.set(p.bookA);
        if (matByName.mat_book_navy) matByName.mat_book_navy.color.set(p.bookB);
        if (matByName.mat_book_forest) matByName.mat_book_forest.color.set(p.bookC);
        if (matByName.mat_book_ochre) matByName.mat_book_ochre.color.set(p.bookD);
        if (matByName.mat_book_paper) matByName.mat_book_paper.color.set(p.paper);
        if (matByName.mat_lamp_shade) matByName.mat_lamp_shade.color.set(p.shade);
        if (matByName.mat_lamp_glow) {
            matByName.mat_lamp_glow.color.set(p.glow);
            setDayEmissive(matByName.mat_lamp_glow, p.glow, 0.20);
            setNightEmissive(matByName.mat_lamp_glow, p.glow, 1.65);
        }
    });

    const bookMats = [matBookA, matBookB, matBookC, matBookD];

    // 1. Plinth & Turned Bun Feet
    const plinth = markNamedPart(makeMesh(
        'shelf_plinth_base',
        bakeConvexEdgeHighlight(makeRoundedBox(L.shelfW + 0.028 * S, L.plinthH, L.baseD + 0.024 * S, 0.012 * S, 2, L.smooth)),
        matWoodDark
    ));
    plinth.position.set(0, L.plinthH * 0.5, 0.006 * S);
    animGroup.add(plinth);

    const footGeo = makeLatheProfile([
        [0, 0], [0.024 * S, 0], [0.036 * S, 0.018 * S], [0.032 * S, 0.038 * S], [0.022 * S, 0.052 * S], [0, 0.052 * S]
    ], 10);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const foot = makeMesh(`shelf_bun_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matBrass);
            foot.position.set(sx * (L.shelfW * 0.5 - 0.05 * S), 0, sz * (L.baseD * 0.5 - 0.05 * S));
            animGroup.add(foot);
        }
    }
    footGeo.dispose();

    // 2. Lower Cabinet (True Recessed Cavity + Interior Folios)
    const lowerCarcass = markNamedPart(makeMesh(
        'shelf_lower_cabinet',
        makeRecessedPanel(L.shelfW, L.cabH, L.baseD, L.wallT, L.baseD - L.backThick, 0.008 * S, { upAxis: '+z' }),
        matWood
    ));
    lowerCarcass.position.set(0, L.plinthH + L.cabH * 0.5 - 0.004 * S, 0);
    animGroup.add(lowerCarcass);

    const lowerMidShelf = makeMesh(
        'shelf_lower_mid_board',
        makeRoundedBox(L.innerW + 0.012 * S, 0.022 * S, L.baseD - L.backThick - 0.04 * S, 0.005 * S, 1, 2.5),
        matWoodDark
    );
    lowerMidShelf.position.set(0, L.plinthH + L.cabH * 0.48, -0.01 * S);
    animGroup.add(lowerMidShelf);

    const lowerDivider = makeMesh(
        'shelf_lower_center_stile',
        makeRoundedBox(0.026 * S, L.cabH - 0.03 * S, 0.034 * S, 0.005 * S, 1, 2.5),
        matWoodDark
    );
    lowerDivider.position.set(0, L.plinthH + L.cabH * 0.5, L.lowerFrontZ - 0.022 * S);
    animGroup.add(lowerDivider);

    // Interior archival boxes & folios visible when cabinet doors open
    const archiveBoxL = makeMesh('cabinet_archive_box_l', makeRoundedBox(L.innerW * 0.34, 0.14 * S, 0.24 * S, 0.008 * S, 1, 2.5), matBookB);
    archiveBoxL.position.set(L.innerW * 0.24, L.plinthH + 0.082 * S, -0.02 * S);
    const archiveBoxR = makeMesh('cabinet_archive_box_r', makeRoundedBox(L.innerW * 0.32, 0.11 * S, 0.23 * S, 0.008 * S, 1, 2.5), matBookC);
    archiveBoxR.position.set(-L.innerW * 0.24, L.plinthH + 0.068 * S, -0.02 * S);
    const folioStack = makeMesh('cabinet_folio_stack', makeRoundedBox(L.innerW * 0.30, 0.075 * S, 0.22 * S, 0.006 * S, 1, 2.5), matBookA);
    folioStack.position.set(-L.innerW * 0.22, L.plinthH + L.cabH * 0.48 + 0.048 * S, -0.02 * S);
    animGroup.add(archiveBoxL, archiveBoxR, folioStack);

    // Dual Outward-Swinging Cabinet Doors (+Z outward: L hinge at +X opens +Y; R hinge at -X opens -Y)
    const knobGeo = makeLatheProfile([
        [0, 0], [L.rKnob * 0.45, 0], [L.rKnob * 0.42, 0.012 * S], [L.rKnob, 0.020 * S],
        [L.rKnob * 0.85, 0.030 * S], [0, 0.032 * S]
    ], 10);
    const hingeGeo = makeLatheProfile([
        [0, -0.022 * S], [0.009 * S, -0.022 * S], [0.009 * S, 0.022 * S], [0, 0.022 * S]
    ], 8);

    const openRad = openAmount * 1.65;
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const hingeX = sgn * (L.innerW * 0.5 + 0.004 * S);
        const doorPivot = markNamedPart(mountPivotAtLocal(`door_${side}_pivot`, animGroup, [hingeX, L.plinthH + L.cabH * 0.5, L.lowerFrontZ + 0.006 * S], {
            role: 'cabinet_door', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
            limitsDeg: { y: side === 'l' ? [0, 105] : [-105, 0] }, defaultOpenRatio: openAmount
        }));
        const doorOff = makeOffsetGroup(doorPivot, `door_${side}_open_offset`, {
            rot: [0, sgn * openRad, 0]
        });

        const doorPanel = markNamedPart(makeMesh(
            `cabinet_door_${side}`,
            makeRecessedPanel(L.doorW, L.doorH, L.doorT, 0.034 * S, 0.011 * S, 0.006 * S, { upAxis: '+z' }),
            matWood
        ));
        doorPanel.position.set(-sgn * (L.doorW * 0.5 + 0.002 * S), 0, L.doorT * 0.5);

        const doorInnerTrim = makeMesh(
            `cabinet_door_inlay_${side}`,
            makeRoundedBox(L.doorW - 0.09 * S, L.doorH - 0.09 * S, 0.008 * S, 0.004 * S, 1, 2.5),
            matWoodDark
        );
        doorInnerTrim.position.set(-sgn * (L.doorW * 0.5 + 0.002 * S), 0, L.doorT * 0.5 - 0.001 * S);

        const knob = makeMesh(`cabinet_door_knob_${side}`, knobGeo, matBrass);
        knob.rotation.x = Math.PI * 0.5;
        knob.position.set(-sgn * (L.doorW - 0.045 * S), 0.03 * S, L.doorT - 0.002 * S);

        const hingeTop = makeMesh(`cabinet_hinge_top_${side}`, hingeGeo, matBrass);
        hingeTop.position.set(0, L.doorH * 0.34, 0.004 * S);
        const hingeBot = makeMesh(`cabinet_hinge_bot_${side}`, hingeGeo, matBrass);
        hingeBot.position.set(0, -L.doorH * 0.34, 0.004 * S);

        doorOff.add(doorPanel, doorInnerTrim, knob, hingeTop, hingeBot);
    }
    knobGeo.dispose();
    hingeGeo.dispose();

    // 3. Waist Index Drawer Housing + Sliding Catalog Drawer + Proud Ledge
    const drawerBandCarcass = makeMesh(
        'shelf_drawer_housing',
        makeRecessedPanel(L.shelfW, L.drawerBandH, L.baseD, L.wallT, L.baseD - L.backThick, 0.007 * S, { upAxis: '+z' }),
        matWoodDark
    );
    drawerBandCarcass.position.set(0, L.drawerCenterY, 0);
    animGroup.add(drawerBandCarcass);

    const sideCheekW = Math.max(0.04 * S, (L.innerW - L.drawerW) * 0.5 - 0.008 * S);
    for (const sgn of [-1, 1]) {
        const cheek = makeMesh(`shelf_drawer_cheek_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(sideCheekW, L.drawerBandH - 0.022 * S, 0.036 * S, 0.006 * S, 1, 2.5), matWood);
        cheek.position.set(sgn * (L.drawerW * 0.5 + sideCheekW * 0.5 + 0.006 * S), L.drawerCenterY, L.lowerFrontZ - 0.022 * S);
        animGroup.add(cheek);
    }

    const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_index_pivot', animGroup, [0, L.drawerCenterY, L.lowerFrontZ - 0.012 * S], {
        role: 'drawer_slide', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [0, L.drawerStroke] }, defaultOpenRatio: openAmount
    }));
    const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_index_offset', {
        pos: [0, 0, openAmount * L.drawerStroke]
    });
    const drawerBox = markNamedPart(makeMesh(
        'index_drawer_box',
        makeRecessedPanel(L.drawerW - 0.012 * S, L.drawerH, L.drawerD, 0.018 * S, L.drawerH * 0.76, 0.005 * S, { upAxis: '+y' }),
        matWood
    ));
    drawerBox.position.set(0, 0, -L.drawerD * 0.5);

    const indexCards = makeMesh('index_drawer_cards', makeRoundedBox(L.drawerW * 0.78, L.drawerH * 0.56, L.drawerD * 0.70, 0.005 * S, 1, 2.4), matPaper);
    indexCards.position.set(0, 0.006 * S, -L.drawerD * 0.5);

    const drawerFront = makeMesh(
        'index_drawer_front',
        bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.014 * S, L.drawerH + 0.010 * S, 0.024 * S, 0.007 * S, 2, L.smooth)),
        matWood
    );
    drawerFront.position.set(0, 0, 0.010 * S);

    const labelPlate = makeMesh('index_drawer_label_frame', makeRoundedBox(0.115 * S, 0.044 * S, 0.010 * S, 0.004 * S, 1, 2.5), matBrass);
    mountOnBounds(labelPlate, drawerFront, '+z', 0.002 * S, [0, 0.016 * S, 0], drawerOff);
    mountSurfaceDecal('index_drawer_card_decal', labelPlate, drawerLabelMat, [0.095 * S, 0.032 * S], { face: '+z', surfaceOffset: 0.003 * S, parent: drawerOff });

    const pullGeo = makeTaperedTube([
        [-0.046 * S, -0.024 * S, 0.020 * S],
        [-0.040 * S, -0.024 * S, 0.042 * S],
        [0, -0.024 * S, 0.046 * S],
        [0.040 * S, -0.024 * S, 0.042 * S],
        [0.046 * S, -0.024 * S, 0.020 * S]
    ], 0.0065 * S, 12, 8);
    const drawerPull = makeMesh('index_drawer_pull', pullGeo, matBrass);
    drawerOff.add(drawerBox, indexCards, drawerFront, drawerPull);

    const waistLedge = markNamedPart(makeMesh(
        'shelf_waist_ledge',
        bakeConvexEdgeHighlight(makeRoundedBox(L.shelfW + 0.042 * S, L.waistLedgeH, L.baseD + 0.032 * S, 0.010 * S, 2, L.smooth)),
        matWoodDark
    ));
    waistLedge.position.set(0, L.waistTopY - L.waistLedgeH * 0.5, 0.008 * S);
    animGroup.add(waistLedge);

    // 4. Upper Bookcase Carcass, Pilasters & Horizontal Shelves
    const upperCarcass = markNamedPart(makeMesh(
        'shelf_upper_carcass',
        makeRecessedPanel(L.shelfW, L.upperH, L.upperD, L.wallT, L.upperD - L.backThick, 0.008 * S, { upAxis: '+z' }),
        matWood
    ));
    upperCarcass.position.set(0, L.waistTopY + L.upperH * 0.5 - 0.004 * S, L.upperCenterZ);
    animGroup.add(upperCarcass);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const pilaster = markNamedPart(makeMesh(
            `shelf_pilaster_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.048 * S, L.upperH - 0.02 * S, 0.022 * S, 0.007 * S, 2, L.smooth)),
            matWoodDark
        ));
        pilaster.position.set(sgn * (L.shelfW * 0.5 - 0.024 * S), L.waistTopY + L.upperH * 0.5, L.upperFrontZ + 0.008 * S);
        animGroup.add(pilaster);

        const capTrim = makeMesh(
            `shelf_pilaster_cap_${tag}`,
            makeRoundedBox(0.060 * S, 0.032 * S, 0.032 * S, 0.006 * S, 1, 2.5),
            matBrass
        );
        capTrim.position.set(sgn * (L.shelfW * 0.5 - 0.024 * S), L.upperTopY - 0.028 * S, L.upperFrontZ + 0.010 * S);
        animGroup.add(capTrim);
    }

    const shelfBoardThick = 0.024 * S;
    const tierFloorYs = [];
    for (let t = 0; t < L.shelfTiers; t++) {
        const floorY = L.waistTopY + 0.018 * S + t * L.tierH;
        tierFloorYs.push(floorY);
        if (t > 0) {
            const board = makeMesh(
                `shelf_tier_board_${t}`,
                makeRoundedBox(L.innerW + 0.014 * S, shelfBoardThick, L.upperD - L.backThick - 0.012 * S, 0.005 * S, 1, 2.5),
                matWood
            );
            board.position.set(0, floorY - shelfBoardThick * 0.5, L.upperCenterZ + 0.006 * S);
            const brassLip = makeMesh(
                `shelf_tier_lip_${t}`,
                makeRoundedBox(L.innerW - 0.008 * S, 0.010 * S, 0.010 * S, 0.003 * S, 1, 2.6),
                matBrass
            );
            brassLip.position.set(0, floorY - shelfBoardThick * 0.5, L.upperFrontZ - 0.003 * S);
            animGroup.add(board, brassLip);
        }
    }

    // 5. Curated Books & Scholarly Props Across Every Tier
    const bookGroup = makeGroup('shelf_books_group');
    animGroup.add(bookGroup);
    const usableW = L.innerW - 0.04 * S;
    const bookBaseZ = L.upperCenterZ + 0.012 * S;
    let bookIdx = 0;

    for (let t = 0; t < L.shelfTiers; t++) {
        const yBase = tierFloorYs[t];
        let cursorX = -usableW * 0.5;
        const maxX = usableW * 0.5;

        // Reserve a small display alcove on tier 1 (second from bottom) for a brass globe + leaning stack
        const hasPropAlcove = (t === 1);
        const alcoveStartX = hasPropAlcove ? -0.14 * S : 99;
        const alcoveEndX = hasPropAlcove ? 0.14 * S : -99;

        while (cursorX < maxX - 0.055 * S) {
            if (hasPropAlcove && cursorX + 0.04 * S > alcoveStartX && cursorX < alcoveEndX) {
                cursorX = alcoveEndX + 0.012 * S;
                continue;
            }
            const remaining = (hasPropAlcove && cursorX < alcoveStartX) ? (alcoveStartX - cursorX) : (maxX - cursorX);
            if (remaining < 0.045 * S) break;

            // Occasional horizontal stack of 2 flat books
            if (remaining > 0.17 * S && rand() < 0.24) {
                const stackW = (0.14 + rand() * 0.04) * S;
                const stackD = (0.19 + rand() * 0.03) * S;
                let stackY = yBase;
                for (let s = 0; s < 2; s++) {
                    const bh = (0.032 + rand() * 0.012) * S;
                    const bw = stackW * (1 - s * 0.08);
                    const bMat = bookMats[(bookIdx + s) % bookMats.length];
                    const flatBook = makeMesh(`shelf_book_flat_${t}_${bookIdx++}`, makeRoundedBox(bw, bh, stackD, 0.005 * S, 1, 2.4), bMat);
                    flatBook.position.set(cursorX + stackW * 0.5, stackY + bh * 0.5, bookBaseZ + (rand() - 0.5) * 0.016 * S);
                    flatBook.rotation.y = (rand() - 0.5) * 0.08;
                    bookGroup.add(flatBook);
                    stackY += bh;
                }
                cursorX += stackW + 0.018 * S;
                continue;
            }

            // Standing book volume (chunky stylized vinyl proportions)
            const bw = (0.032 + rand() * 0.022) * S;
            const bh = (0.175 + rand() * 0.068) * S;
            const bd = (0.175 + rand() * 0.042) * S;
            if (cursorX + bw > maxX) break;

            const isLeaning = remaining > bw + 0.06 * S && rand() < 0.14;
            const tiltZ = isLeaning ? -0.18 : (rand() - 0.5) * 0.035;
            const bMat = bookMats[bookIdx % bookMats.length];
            const bookMesh = makeMesh(`shelf_book_${t}_${bookIdx++}`, makeRoundedBox(bw, bh, bd, 0.005 * S, 1, 2.4), bMat);
            bookMesh.position.set(cursorX + bw * 0.5 + (isLeaning ? 0.016 * S : 0), yBase + bh * 0.5, bookBaseZ + (rand() - 0.5) * 0.018 * S);
            bookMesh.rotation.z = tiltZ;
            bookGroup.add(bookMesh);

            cursorX += bw + (isLeaning ? 0.038 * S : 0.004 * S);
        }

        // Scholarly miniature brass globe in the tier 1 display alcove
        if (hasPropAlcove) {
            const globePedGeo = makeLatheProfile([
                [0, 0], [0.048 * S, 0], [0.044 * S, 0.014 * S], [0.016 * S, 0.028 * S],
                [0.012 * S, 0.064 * S], [0.020 * S, 0.072 * S], [0, 0.072 * S]
            ], 10);
            const globePed = makeMesh('shelf_globe_stand', globePedGeo, matBrass);
            globePed.position.set(0, yBase, bookBaseZ);
            const rGlobe = 0.068 * S;
            const globeOrb = makeMesh('shelf_globe_orb', new THREE.SphereGeometry(rGlobe, 12, 10), matBookB);
            globeOrb.position.set(0, yBase + 0.068 * S + rGlobe, bookBaseZ);
            const globeRing = makeMesh('shelf_globe_meridian', new THREE.TorusGeometry(rGlobe + 0.010 * S, 0.006 * S, 6, 18), matBrass);
            globeRing.position.copy(globeOrb.position);
            globeRing.rotation.set(0.25, 0.4, 0.35);
            bookGroup.add(globePed, globeOrb, globeRing);
            globePedGeo.dispose();
        }
    }

    // 6. Stepped Crown Cornice, Archive Plaque & Twin Reading Sconces
    const crownFrieze = markNamedPart(makeMesh(
        'shelf_crown_frieze',
        bakeConvexEdgeHighlight(makeRoundedBox(L.shelfW + 0.026 * S, L.crownH * 0.62, L.upperD + 0.024 * S, 0.009 * S, 2, L.smooth)),
        matWoodDark
    ));
    crownFrieze.position.set(0, L.upperTopY + L.crownH * 0.31 - 0.004 * S, L.upperCenterZ + 0.008 * S);

    const crownCap = markNamedPart(makeMesh(
        'shelf_crown_cap',
        bakeConvexEdgeHighlight(makeRoundedBox(L.shelfW + 0.076 * S, L.crownH * 0.44, L.upperD + 0.068 * S, 0.012 * S, 2, L.smooth)),
        matWood
    ));
    crownCap.position.set(0, L.upperTopY + L.crownH * 0.78 - 0.004 * S, L.upperCenterZ + 0.022 * S);
    animGroup.add(crownFrieze, crownCap);

    const plaqueFrame = markNamedPart(makeMesh(
        'shelf_archive_plaque_frame',
        bakeConvexEdgeHighlight(makeRoundedBox(0.28 * S, 0.062 * S, 0.016 * S, 0.005 * S, 2, 2.5)),
        matBrass
    ));
    mountOnBounds(plaqueFrame, crownFrieze, '+z', 0.003 * S, [0, 0, 0], animGroup);
    mountSurfaceDecal('shelf_archive_plaque_decal', plaqueFrame, plaqueDecalMat, [0.245 * S, 0.048 * S], {
        face: '+z', surfaceOffset: 0.0035 * S, parent: animGroup
    });

    // Twin Brass Reading Sconces Mounted on Crown Front
    const sconceOffsetX = L.shelfW * 0.32;
    const sconceBaseY = L.upperTopY + L.crownH * 0.34;
    const sconceBaseZ = L.upperFrontZ + 0.020 * S;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const sx = sgn * sconceOffsetX;
        const backplate = makeMesh(`sconce_plate_${tag}`, makeRoundedBox(0.056 * S, 0.048 * S, 0.016 * S, 0.006 * S, 1, 2.5), matBrass);
        backplate.position.set(sx, sconceBaseY, sconceBaseZ);

        const armGeo = makeTaperedTube([
            [sx, sconceBaseY, sconceBaseZ],
            [sx, sconceBaseY + 0.045 * S, sconceBaseZ + 0.075 * S],
            [sx, sconceBaseY + 0.032 * S, sconceBaseZ + 0.165 * S],
            [sx, sconceBaseY - 0.018 * S, sconceBaseZ + 0.195 * S]
        ], 0.008 * S, 12, 8);
        const armMesh = makeMesh(`sconce_arm_${tag}`, armGeo, matBrass);

        const shadeMesh = markNamedPart(makeMesh(
            `sconce_shade_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.145 * S, 0.052 * S, 0.074 * S, 0.018 * S, 2, 2.3)),
            matShade
        ));
        shadeMesh.position.set(sx, sconceBaseY - 0.028 * S, sconceBaseZ + 0.198 * S);
        shadeMesh.rotation.x = 0.24;

        const bulbMesh = makeMesh(`sconce_bulb_${tag}`, new THREE.SphereGeometry(L.rBulb, 8, 6), matGlow, false);
        bulbMesh.position.set(sx, sconceBaseY - 0.044 * S, sconceBaseZ + 0.194 * S);
        animGroup.add(backplate, armMesh, shadeMesh, bulbMesh);
    }

    // 7. Optional Rolling Brass Library Ladder (Hero Asymmetry)
    let ladderPivot = null;
    if (hasRollingLadder) {
        const railY = L.upperTopY - 0.028 * S;
        const railZ = L.upperFrontZ + 0.055 * S;
        makeStrutBetween('ladder_brass_rail', [-L.shelfW * 0.48, railY, railZ], [L.shelfW * 0.48, railY, railZ], L.rRail, matBrass, { parent: animGroup, embed: 0.008 * S });
        for (const bx of [-L.shelfW * 0.44, 0, L.shelfW * 0.44]) {
            makeStrutBetween(`ladder_rail_bracket_${bx === 0 ? 'c' : (bx > 0 ? 'l' : 'r')}`, [bx, railY, L.upperFrontZ - 0.005 * S], [bx, railY, railZ], 0.008 * S, matBrass, { parent: animGroup, embed: 0.010 * S });
        }

        const ladderX = L.shelfW * 0.22;
        ladderPivot = markNamedPart(mountPivotAtLocal('ladder_slide_pivot', animGroup, [ladderX, 0, 0], {
            role: 'ladder_slide', kind: 'prismatic_slide', axes: ['x'],
            limitsMeters: { x: [-L.ladderTravel, L.ladderTravel] }, defaultOpenRatio: 0
        }));

        const ladderHalfW = 0.175 * S;
        const botY = 0.018 * S;
        const botZ = L.lowerFrontZ + 0.28 * S;
        const topY = railY + 0.012 * S;
        const topZ = railZ + 0.016 * S;

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const rx = sgn * ladderHalfW;
            makeStrutBetween(`ladder_stile_${tag}`, [rx, botY, botZ], [rx, topY, topZ], 0.017 * S, matWoodDark, { parent: ladderPivot, embed: 0.012 * S });

            const hookGeo = makeTaperedTube([
                [rx, topY - 0.03 * S, topZ],
                [rx, topY + 0.034 * S, topZ - 0.008 * S],
                [rx, topY + 0.038 * S, railZ - 0.014 * S],
                [rx, topY - 0.014 * S, railZ - 0.022 * S]
            ], 0.009 * S, 10, 8);
            const hook = makeMesh(`ladder_hook_${tag}`, hookGeo, matBrass);
            const shoe = makeMesh(`ladder_shoe_${tag}`, makeRoundedBox(0.038 * S, 0.024 * S, 0.056 * S, 0.006 * S, 1, 2.5), matIron);
            shoe.position.set(rx, 0.012 * S, botZ);
            ladderPivot.add(hook, shoe);
        }

        const rungCount = Math.max(5, L.shelfTiers + 2);
        for (let r = 0; r < rungCount; r++) {
            const u = (r + 0.65) / (rungCount + 0.35);
            const ry = botY + (topY - botY) * u;
            const rz = botZ + (topZ - botZ) * u;
            const rung = makeMesh(`ladder_rung_${r}`, makeRoundedBox(ladderHalfW * 2 - 0.012 * S, 0.022 * S, 0.052 * S, 0.006 * S, 1, 2.5), matWood);
            rung.position.set(0, ry, rz);
            ladderPivot.add(rung);
        }
    }

    // 8. Rear Paneling, Wainscoting & Anti-Tip Wall Brackets (Back 3/4 Polish)
    const rearUpperPanel = makeMesh(
        'shelf_rear_upper_wainscot',
        makeRecessedPanel(L.shelfW - 0.08 * S, L.upperH - 0.08 * S, 0.016 * S, 0.045 * S, 0.008 * S, 0.004 * S, { upAxis: '+z' }),
        matWoodDark
    );
    rearUpperPanel.rotation.y = Math.PI;
    rearUpperPanel.position.set(0, L.waistTopY + L.upperH * 0.5, L.rearZ - 0.006 * S);

    const rearLowerPanel = makeMesh(
        'shelf_rear_lower_wainscot',
        makeRecessedPanel(L.shelfW - 0.08 * S, L.cabH - 0.06 * S, 0.016 * S, 0.042 * S, 0.008 * S, 0.004 * S, { upAxis: '+z' }),
        matWoodDark
    );
    rearLowerPanel.rotation.y = Math.PI;
    rearLowerPanel.position.set(0, L.plinthH + L.cabH * 0.5, L.rearZ - 0.006 * S);
    animGroup.add(rearUpperPanel, rearLowerPanel);

    for (const sgn of [-1, 1]) {
        const bracket = makeMesh(`shelf_rear_anchor_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.055 * S, 0.036 * S, 0.024 * S, 0.005 * S, 1, 2.5), matIron);
        bracket.position.set(sgn * (L.shelfW * 0.36), L.upperTopY - 0.06 * S, L.rearZ - 0.010 * S);
        animGroup.add(bracket);
    }

    // 9. Standard Sockets & Analytical Colliders
    addSocket('tabletop_center', animGroup, [0, L.waistTopY, L.upperFrontZ + 0.05 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('interior_socket', animGroup, [0, L.plinthH + 0.03 * S, 0], [0, 0, 0], { accepts: ['pickup', 'prop_small', 'tome'] });
    addSocket('slot_1', animGroup, [0, tierFloorYs[1], bookBaseZ], [0, 0, 0], { accepts: ['prop_small', 'pickup', 'tome'] });
    addSocket('slot_2', drawerOff, [0, 0, -L.drawerD * 0.5], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    addSocket('top_stack', animGroup, [0, L.totalH, L.upperCenterZ], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addAutoCollider([plinth, lowerCarcass, waistLedge], { name: 'col_shelf_lower', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider([upperCarcass, crownCap], { name: 'col_shelf_upper', type: 'box', parentNode: animGroup, layer: 'prop' });
    if (ladderPivot) {
        addAutoCollider(ladderPivot, { name: 'col_shelf_ladder', type: 'box', parentNode: ladderPivot, layer: 'prop' });
    }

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