// Asset: school_bookshelf | Pack: school_campus | OpenPoly3D V1.0 Recipe
export const meta = {
    id: 'school_bookshelf',
    name: 'School Bookshelf',
    pack: 'school_campus',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.78, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['storage_cabinet', 'openable_doors', 'openable_drawer', 'surface_placement'],
    sceneTags: ['bookshelf', 'school', 'classroom', 'library', 'furniture', 'wood', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'oak_classroom', options: ['oak_classroom', 'maple_library', 'navy_academy'] },
        widthSpan: { type: 'number', group: 'proportion', default: 1.05, min: 0.85, max: 1.30, step: 0.05 },
        shelfTiers: { type: 'number', group: 'structure', default: 3, min: 2, max: 4, step: 1 },
        hasReadingLamp: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.1 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Oak Classroom Shelf', values: { colorway: 'oak_classroom', widthSpan: 1.05, shelfTiers: 3, hasReadingLamp: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Junior Shelf', values: { colorway: 'maple_library', widthSpan: 0.85, shelfTiers: 2, hasReadingLamp: false, openAmount: 0.0, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Grand Library Case', values: { colorway: 'navy_academy', widthSpan: 1.30, shelfTiers: 4, hasReadingLamp: true, openAmount: 0.7, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Evening Study Shelf', values: { colorway: 'oak_classroom', widthSpan: 1.15, shelfTiers: 3, hasReadingLamp: true, openAmount: 0.4, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Open Reading Rack', values: { colorway: 'maple_library', widthSpan: 1.20, shelfTiers: 3, hasReadingLamp: false, openAmount: 0.2, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['classroom_student_desk', 'school_chalkboard_easel', 'library_reading_table', 'campus_hallway_locker'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, mountOnBounds,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['oak_classroom', 'maple_library', 'navy_academy'], 'oak_classroom');
    const widthSpan = clamp(options.widthSpan, 0.85, 1.30, 1.05);
    const shelfTiers = clampInt(options.shelfTiers, 2, 4, 3);
    const hasReadingLamp = options.hasReadingLamp !== undefined ? Boolean(options.hasReadingLamp) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, widthSpan, shelfTiers, hasReadingLamp, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        oak_classroom: {
            wood: '#9C6B3F', darkWood: '#6E4726', brass: '#D4A24C', iron: '#3A414A',
            shade: '#2B7A56', bookA: '#C93B4B', bookB: '#2F6FD6', bookC: '#3B8C5A',
            bookD: '#D48A3B', page: '#F6EEDB', glow: '#FF9E2C'
        },
        maple_library: {
            wood: '#D6B180', darkWood: '#987246', brass: '#C8A45D', iron: '#4B525E',
            shade: '#2E6F9E', bookA: '#D15B47', bookB: '#3A828C', bookC: '#6D8F4E',
            bookD: '#8E5B9A', page: '#FAF4E6', glow: '#FFD27A'
        },
        navy_academy: {
            wood: '#3D4E68', darkWood: '#273347', brass: '#DFB054', iron: '#2A2F38',
            shade: '#B83B48', bookA: '#C9483B', bookB: '#4B78B8', bookC: '#3E8464',
            bookD: '#C49A3F', page: '#F2EAD8', glow: '#FFB14A'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.oak_classroom;

    const bayH = 0.285 * S;
    const footH = 0.055 * S;
    const plinthH = 0.065 * S;
    const lowerCabH = 0.44 * S;
    const drawerTierH = 0.145 * S;
    const upperH = shelfTiers * bayH + 0.04 * S;
    const crownH = 0.095 * S;
    const lowerCabBotY = footH + plinthH;
    const lowerCabTopY = lowerCabBotY + lowerCabH;
    const drawerTopY = lowerCabTopY + drawerTierH;
    const upperTopY = drawerTopY + upperH;

    const L = strictLayout({
        S,
        shelfTiers,
        hasReadingLamp,
        cabW: widthSpan * S,
        cabD: 0.36 * S,
        wallT: 0.032 * S,
        backT: 0.022 * S,
        footH,
        plinthH,
        lowerCabH,
        drawerTierH,
        bayH,
        upperH,
        crownH,
        lowerCabBotY,
        lowerCabTopY,
        drawerTopY,
        upperTopY,
        totalH: upperTopY + crownH,
        innerW: widthSpan * S - 0.064 * S,
        drawerW: widthSpan * S - 0.096 * S,
        drawerH: 0.105 * S,
        drawerD: 0.29 * S,
        drawerStroke: 0.21 * S,
        doorThick: 0.022 * S,
        doorGap: 0.008 * S,
        smooth: roleProfile.smoothness || 2.45
    });

    const matWood = makeMat('mat_shelf_wood', 'wood_natural', { color: pal.wood, roughness: 0.72, metalness: 0.02 });
    const matDarkWood = makeMat('mat_shelf_dark_wood', 'wood_natural', { color: pal.darkWood, roughness: 0.76, metalness: 0.02 });
    const matBrass = makeMat('mat_shelf_brass', 'metal_hardware', { color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90 });
    const matIron = makeMat('mat_shelf_iron', 'metal_hardware', { color: pal.iron, roughness: 0.36, metalness: 0.50, hdrMetalness: 0.84 });
    const matShade = makeMat('mat_lamp_shade', 'primary_surface', { color: pal.shade, roughness: 0.14, metalness: 0.12, hdrClearcoat: 0.65 });
    const matBookA = makeMat('mat_book_a', 'cloth_accent', { color: pal.bookA, roughness: 0.80, metalness: 0.02, microKind: 'cloth_fold' });
    const matBookB = makeMat('mat_book_b', 'primary_surface', { color: pal.bookB, roughness: 0.78, metalness: 0.02, microKind: 'leather' });
    const matBookC = makeMat('mat_book_c', 'secondary_trim', { color: pal.bookC, roughness: 0.79, metalness: 0.02, microKind: 'cloth_fold' });
    const matBookD = makeMat('mat_book_d', 'secondary_trim', { color: pal.bookD, roughness: 0.76, metalness: 0.02, microKind: 'leather' });
    const matPage = makeMat('mat_book_page', 'secondary_trim', { color: pal.page, roughness: 0.86, metalness: 0.01 });
    const matGlow = makeMat('mat_shelf_glow', 'emissive_core', {
        color: pal.glow, roughness: 0.12, metalness: 0.05,
        emissive: pal.glow, emissiveIntensity: nightMode ? 1.50 : 0.20,
        dayEmissive: pal.glow, dayEmissiveIntensity: 0.20,
        nightEmissive: pal.glow, nightEmissiveIntensity: 1.50
    });

    const matPlaqueDecal = makeCanvasDecal('mat_shelf_plaque_decal', (ctx, w, h) => {
        ctx.fillStyle = '#232830';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#DFB054';
        ctx.lineWidth = Math.max(4, w * 0.018);
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = '#F7E7B8';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.font = `bold ${Math.round(h * 0.34)}px Georgia, serif`;
        ctx.fillText('SCHOOL LIBRARY', w * 0.5, h * 0.38, w * 0.84);
        ctx.fillStyle = '#D4A24C';
        ctx.font = `bold ${Math.round(h * 0.22)}px sans-serif`;
        ctx.fillText('000 - 999  ·  CLASSROOM', w * 0.5, h * 0.72, w * 0.84);
    }, { width: 512, height: 128, roughness: 0.30, metalness: 0.25, transparent: false });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.oak_classroom;
        if (matByName.mat_shelf_wood) matByName.mat_shelf_wood.color.set(p.wood);
        if (matByName.mat_shelf_dark_wood) matByName.mat_shelf_dark_wood.color.set(p.darkWood);
        if (matByName.mat_shelf_brass) matByName.mat_shelf_brass.color.set(p.brass);
        if (matByName.mat_shelf_iron) matByName.mat_shelf_iron.color.set(p.iron);
        if (matByName.mat_lamp_shade) matByName.mat_lamp_shade.color.set(p.shade);
        if (matByName.mat_book_a) matByName.mat_book_a.color.set(p.bookA);
        if (matByName.mat_book_b) matByName.mat_book_b.color.set(p.bookB);
        if (matByName.mat_book_c) matByName.mat_book_c.color.set(p.bookC);
        if (matByName.mat_book_d) matByName.mat_book_d.color.set(p.bookD);
        if (matByName.mat_book_page) matByName.mat_book_page.color.set(p.page);
        if (matByName.mat_shelf_glow) {
            matByName.mat_shelf_glow.color.set(p.glow);
            setDayEmissive(matByName.mat_shelf_glow, p.glow, 0.20);
            setNightEmissive(matByName.mat_shelf_glow, p.glow, 1.50);
        }
    });

    // 1. Turned Bun Feet & Recessed Plinth Base
    const footGeo = makeLatheProfile([
        [0, 0], [0.022 * S, 0], [0.032 * S, L.footH * 0.45],
        [0.026 * S, L.footH * 0.85], [0.028 * S, L.footH + 0.015 * S], [0, L.footH + 0.015 * S]
    ], 12);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const foot = markNamedPart(makeMesh(`shelf_foot_${tag}`, footGeo, matDarkWood));
            foot.position.set(sx * (L.cabW * 0.5 - 0.075 * S), 0, sz * (L.cabD * 0.5 - 0.07 * S));
            animGroup.add(foot);
        }
    }
    footGeo.dispose();

    const plinth = markNamedPart(makeMesh('shelf_plinth_base', makeRoundedBox(L.cabW - 0.024 * S, L.plinthH, L.cabD - 0.024 * S, 0.008 * S, 2, L.smooth), matDarkWood));
    plinth.position.set(0, L.footH + L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    // 2. Lower Cabinet Cavity + Interior Shelf + Stored Supplies
    const lowerCab = markNamedPart(makeMesh(
        'shelf_lower_cabinet',
        makeRecessedPanel(L.cabW, L.lowerCabH, L.cabD, L.wallT, L.cabD - L.backT - 0.012 * S, 0.008 * S, { upAxis: '+z' }),
        matWood
    ));
    lowerCab.position.set(0, L.lowerCabBotY + L.lowerCabH * 0.5, 0);
    animGroup.add(lowerCab);

    const innerShelfY = L.lowerCabBotY + L.lowerCabH * 0.5;
    const innerCabShelf = makeMesh('shelf_cabinet_inner_board', makeRoundedBox(L.innerW + 0.014 * S, 0.018 * S, L.cabD - L.backT - 0.04 * S, 0.004 * S, 1, 2.5), matDarkWood);
    innerCabShelf.position.set(0, innerShelfY, -0.006 * S);
    animGroup.add(innerCabShelf);

    const supplyBin = makeMesh('shelf_supply_bin', makeRecessedPanel(L.innerW * 0.36, 0.13 * S, L.cabD * 0.62, 0.012 * S, 0.105 * S, 0.005 * S, { upAxis: '+y' }), matBookB);
    supplyBin.position.set(L.innerW * 0.22, L.lowerCabBotY + L.wallT + 0.064 * S, -0.01 * S);
    const paperStack = makeMesh('shelf_art_paper_stack', makeRoundedBox(L.innerW * 0.34, 0.055 * S, L.cabD * 0.58, 0.004 * S, 1, 2.6), matPage);
    paperStack.position.set(-L.innerW * 0.20, innerShelfY + 0.036 * S, -0.01 * S);
    animGroup.add(supplyBin, paperStack);

    // 3. Articulated Twin Lower Cabinet Doors (Swinging Outward +Z)
    const doorW = (L.innerW + 0.016 * S - L.doorGap) * 0.5;
    const doorH = L.lowerCabH - 0.034 * S;
    const doorCenterY = L.lowerCabBotY + L.lowerCabH * 0.5;
    const doorZ = L.cabD * 0.5 + 0.005 * S;
    const doorSwingRad = openAmount * (92 * Math.PI / 180);

    const knobGeo = makeLatheProfile([
        [0, 0], [0.007 * S, 0], [0.007 * S, 0.010 * S],
        [0.015 * S, 0.016 * S], [0.013 * S, 0.025 * S], [0, 0.026 * S]
    ], 10);

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const hingeX = sgn * (doorW + L.doorGap * 0.5);
        const pivot = markNamedPart(mountPivotAtLocal(`door_${side}_pivot`, animGroup, [hingeX, doorCenterY, doorZ], {
            role: 'cabinet_door', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
            limitsDeg: side === 'l' ? { y: [0, 105] } : { y: [-105, 0] },
            defaultOpenRatio: openAmount
        }));
        const off = makeOffsetGroup(pivot, `door_${side}_offset`, { rot: [0, sgn * doorSwingRad, 0] });

        const doorPanel = markNamedPart(makeMesh(
            `shelf_door_panel_${side}`,
            makeRecessedPanel(doorW, doorH, L.doorThick, 0.034 * S, 0.009 * S, 0.005 * S, { upAxis: '+z' }),
            matWood
        ));
        doorPanel.position.set(-sgn * doorW * 0.5, 0, L.doorThick * 0.5);

        const knob = makeMesh(`shelf_door_knob_${side}`, knobGeo, matBrass);
        knob.rotation.x = Math.PI * 0.5;
        knob.position.set(-sgn * (doorW - 0.042 * S), 0.03 * S, L.doorThick + 0.002 * S);

        for (const hy of [-doorH * 0.33, doorH * 0.33]) {
            const hinge = makeMesh(`shelf_door_hinge_${side}_${hy > 0 ? 'top' : 'bot'}`, makeRoundedBox(0.014 * S, 0.042 * S, 0.016 * S, 0.004 * S, 1, 2.5), matBrass);
            hinge.position.set(-sgn * 0.004 * S, hy, L.doorThick * 0.45);
            off.add(hinge);
        }
        off.add(doorPanel, knob);
    }
    knobGeo.dispose();

    // 4. Mid-Height Waist Ledge & Prismatic Slide-Out Catalog Drawer
    const drawerFrame = markNamedPart(makeMesh(
        'shelf_drawer_housing',
        makeRecessedPanel(L.cabW + 0.018 * S, L.drawerTierH, L.cabD + 0.014 * S, 0.024 * S, L.cabD - L.backT - 0.01 * S, 0.008 * S, { upAxis: '+z' }),
        matDarkWood
    ));
    drawerFrame.position.set(0, L.lowerCabTopY + L.drawerTierH * 0.5, 0.004 * S);
    animGroup.add(drawerFrame);

    const drawerY = L.lowerCabTopY + L.drawerTierH * 0.5;
    const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_catalog_pivot', animGroup, [0, drawerY, L.cabD * 0.5 + 0.006 * S], {
        role: 'drawer_slide', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [0, L.drawerStroke] }, defaultOpenRatio: openAmount
    }));
    const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_catalog_offset', { pos: [0, 0, openAmount * L.drawerStroke] });

    const drawerBox = markNamedPart(makeMesh(
        'shelf_catalog_drawer_box',
        makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.018 * S, L.drawerH * 0.78, 0.005 * S, { upAxis: '+y' }),
        matWood
    ));
    drawerBox.position.set(0, 0, -L.drawerD * 0.5);

    const drawerFront = makeMesh('shelf_catalog_drawer_front', bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.024 * S, L.drawerH + 0.010 * S, 0.022 * S, 0.006 * S, 2, L.smooth)), matWood);
    drawerFront.position.set(0, 0, 0.008 * S);

    const drawerPull = makeMesh('shelf_catalog_drawer_pull', bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.036 * S, 0.018 * S, 0.005 * S, 1, 2.5)), matBrass);
    drawerPull.position.set(0, 0, 0.024 * S);

    const cardStackL = makeMesh('shelf_index_cards_l', makeRoundedBox(L.drawerW * 0.40, L.drawerH * 0.62, L.drawerD * 0.68, 0.004 * S, 1, 2.5), matPage);
    cardStackL.position.set(L.drawerW * 0.22, -0.006 * S, -L.drawerD * 0.5);
    const cardStackR = makeMesh('shelf_index_cards_r', makeRoundedBox(L.drawerW * 0.40, L.drawerH * 0.62, L.drawerD * 0.68, 0.004 * S, 1, 2.5), matPage);
    cardStackR.position.set(-L.drawerW * 0.22, -0.006 * S, -L.drawerD * 0.5);
    drawerOff.add(drawerBox, drawerFront, drawerPull, cardStackL, cardStackR);

    // 5. Upper Open Bookshelf Carcass (Sides, Recessed Back, Rear Detail)
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const sideStile = markNamedPart(makeMesh(`shelf_upper_side_${tag}`, makeRoundedBox(L.wallT, L.upperH, L.cabD, 0.008 * S, 2, L.smooth), matWood));
        sideStile.position.set(sgn * (L.cabW * 0.5 - L.wallT * 0.5), L.drawerTopY + L.upperH * 0.5, 0);
        animGroup.add(sideStile);
    }

    const backBoard = markNamedPart(makeMesh('shelf_upper_back', makeRoundedBox(L.innerW + 0.018 * S, L.upperH - 0.01 * S, L.backT, 0.004 * S, 1, 2.5), matDarkWood));
    backBoard.position.set(0, L.drawerTopY + L.upperH * 0.5, -L.cabD * 0.5 + L.backT * 0.5 + 0.008 * S);
    animGroup.add(backBoard);

    // Rear Paneling & Anti-Tip Wall Brackets (Rich BACK 3/4 View)
    const rearStile = makeMesh('shelf_rear_mullion', makeRoundedBox(0.044 * S, L.upperH + L.lowerCabH, 0.016 * S, 0.004 * S, 1, 2.5), matWood);
    rearStile.position.set(0, L.lowerCabBotY + (L.upperH + L.lowerCabH) * 0.5, -L.cabD * 0.5 - 0.004 * S);
    animGroup.add(rearStile);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const bracket = makeMesh(`shelf_rear_bracket_${tag}`, makeRoundedBox(0.055 * S, 0.055 * S, 0.028 * S, 0.006 * S, 1, 2.5), matIron);
        bracket.position.set(sgn * (L.cabW * 0.34), L.upperTopY - 0.08 * S, -L.cabD * 0.5 - 0.008 * S);
        animGroup.add(bracket);
    }

    // 6. Shelf Boards, Textbooks, Bookends & Classroom Curios
    const bookMats = [matBookA, matBookB, matBookC, matBookD];
    const shelfD = L.cabD - L.backT - 0.032 * S;
    const shelfZ = 0.008 * S;

    for (let t = 0; t < L.shelfTiers; t++) {
        const bayBotY = L.drawerTopY + 0.018 * S + t * L.bayH;
        if (t > 0) {
            const board = markNamedPart(makeMesh(`shelf_board_t${t}`, makeRoundedBox(L.innerW + 0.016 * S, 0.024 * S, shelfD, 0.006 * S, 1, L.smooth), matWood));
            board.position.set(0, bayBotY - 0.012 * S, shelfZ);
            animGroup.add(board);
        }

        const usableW = L.innerW - 0.06 * S;
        const leftStart = -usableW * 0.5;
        let cursorX = leftStart + (t % 2 === 0 ? 0.01 * S : 0.03 * S);
        const maxBookX = t === L.shelfTiers - 1 ? usableW * 0.22 : usableW * 0.44;
        let bIdx = 0;

        while (cursorX < maxBookX && bIdx < 9) {
            const bThick = (0.026 + rand() * 0.022) * S;
            const bHeight = (0.165 + rand() * 0.068) * S;
            const bDepth = (0.175 + rand() * 0.042) * S;
            if (cursorX + bThick > maxBookX) break;

            const bMat = bookMats[(t * 3 + bIdx) % bookMats.length];
            const book = makeMesh(`shelf_book_t${t}_${bIdx}`, makeRoundedBox(bThick, bHeight, bDepth, 0.005 * S, 1, 2.4), bMat);
            const tiltZ = (rand() - 0.5) * 0.05;
            book.rotation.set(0, (rand() - 0.5) * 0.04, tiltZ);
            book.position.set(cursorX + bThick * 0.5, bayBotY + bHeight * 0.5 - 0.002 * S, shelfZ - 0.012 * S + (rand() - 0.5) * 0.018 * S);
            animGroup.add(book);

            cursorX += bThick + (0.004 + rand() * 0.004) * S;
            bIdx++;
        }

        // Brass Bookend & Leaning Volume
        const endX = cursorX + 0.022 * S;
        if (endX < usableW * 0.45) {
            const bookendV = makeMesh(`shelf_bookend_t${t}`, makeRoundedBox(0.012 * S, 0.11 * S, 0.11 * S, 0.004 * S, 1, 2.5), matBrass);
            bookendV.position.set(endX, bayBotY + 0.054 * S, shelfZ);
            animGroup.add(bookendV);
        }

        // Horizontal Stack or Classroom Curio on the Top Shelf Bay
        if (t === L.shelfTiers - 1) {
            const stackX = usableW * 0.34;
            for (let s = 0; s < 2; s++) {
                const flatBook = makeMesh(`shelf_flat_book_${s}`, makeRoundedBox(0.16 * S, 0.026 * S, 0.21 * S, 0.005 * S, 1, 2.4), bookMats[(s + 1) % bookMats.length]);
                flatBook.rotation.y = (s === 0 ? 0.08 : -0.11);
                flatBook.position.set(stackX, bayBotY + 0.012 * S + s * 0.026 * S, shelfZ);
                animGroup.add(flatBook);
            }
            const cupGeo = makeLatheProfile([[0, 0], [0.026 * S, 0], [0.032 * S, 0.085 * S], [0.026 * S, 0.085 * S], [0.022 * S, 0.012 * S], [0, 0.012 * S]], 10);
            const pencilCup = makeMesh('shelf_pencil_cup', cupGeo, matShade);
            pencilCup.position.set(stackX, bayBotY + 0.050 * S, shelfZ);
            animGroup.add(pencilCup);
            cupGeo.dispose();
        }

        if (t < 3) {
            addSocket(`shelf_slot_${t + 1}`, animGroup, [0, bayBotY, shelfZ], [0, 0, 0], { accepts: ['prop_small', 'pickup', 'tome'] });
        }
    }

    // 7. Stepped Crown Cornice & Front Header Plaque
    const crownFrieze = markNamedPart(makeMesh('shelf_crown_frieze', makeRoundedBox(L.cabW + 0.016 * S, L.crownH * 0.56, L.cabD + 0.016 * S, 0.008 * S, 2, L.smooth), matWood));
    crownFrieze.position.set(0, L.upperTopY + L.crownH * 0.28, 0);

    const crownCap = markNamedPart(makeMesh('shelf_crown_cap', makeRoundedBox(L.cabW + 0.056 * S, L.crownH * 0.44, L.cabD + 0.052 * S, 0.012 * S, 2, L.smooth), matDarkWood));
    crownCap.position.set(0, L.upperTopY + L.crownH * 0.78, 0);
    animGroup.add(crownFrieze, crownCap);

    const plaqueW = Math.min(0.42 * S, L.cabW * 0.48);
    const plaqueH = L.crownH * 0.46;
    const plaqueFrame = markNamedPart(makeMesh('shelf_header_plaque', bakeConvexEdgeHighlight(makeRoundedBox(plaqueW, plaqueH, 0.014 * S, 0.004 * S, 1, 2.5)), matBrass));
    mountOnBounds(plaqueFrame, crownFrieze, '+z', 0.002 * S, [0, 0, 0], animGroup);
    mountSurfaceDecal('shelf_header_decal', plaqueFrame, matPlaqueDecal, [plaqueW * 0.90, plaqueH * 0.80], { face: '+z', surfaceOffset: 0.0045 });

    // 8. Optional Classic Brass Library Reading Lamp (Asymmetric Top Accent)
    if (L.hasReadingLamp) {
        const lx = -L.cabW * 0.26;
        const lz = 0.02 * S;
        const lampBase = markNamedPart(makeMesh('shelf_lamp_base', makeRoundedBox(0.11 * S, 0.024 * S, 0.11 * S, 0.008 * S, 2, L.smooth), matBrass));
        lampBase.position.set(lx, L.totalH + 0.010 * S, lz);
        animGroup.add(lampBase);

        makeStrutBetween('shelf_lamp_stem_low', [lx, L.totalH + 0.018 * S, lz], [lx, L.totalH + 0.16 * S, lz - 0.02 * S], 0.009 * S, matBrass, { parent: animGroup, embed: 0.01 * S });
        makeStrutBetween('shelf_lamp_stem_arm', [lx, L.totalH + 0.16 * S, lz - 0.02 * S], [lx + 0.04 * S, L.totalH + 0.20 * S, lz + 0.07 * S], 0.008 * S, matBrass, { parent: animGroup, embed: 0.01 * S });

        const shadeGeo = makeLatheProfile([
            [0.022 * S, 0.075 * S], [0.068 * S, 0], [0.060 * S, 0], [0.018 * S, 0.068 * S]
        ], 12);
        const lampShade = markNamedPart(makeMesh('shelf_lamp_shade', shadeGeo, matShade));
        lampShade.position.set(lx + 0.045 * S, L.totalH + 0.145 * S, lz + 0.08 * S);
        lampShade.rotation.set(0.35, 0, 0.18);

        const bulb = makeMesh('shelf_lamp_bulb', new THREE.SphereGeometry(0.024 * S, 8, 6), matGlow, false);
        bulb.position.set(lx + 0.048 * S, L.totalH + 0.160 * S, lz + 0.085 * S);
        animGroup.add(lampShade, bulb);
        shadeGeo.dispose();
    }

    // 9. Sockets & Analytical Colliders
    addSocket('interior_socket', animGroup, [0, L.lowerCabBotY + L.wallT, 0], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    addSocket('tabletop_center', animGroup, [0, L.drawerTopY, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('top_stack', animGroup, [L.cabW * 0.14, L.totalH, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addAutoCollider(animGroup, { name: 'col_bookshelf_main', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}