// Asset: classroom_book_rack | Pack: school_campus | OpenPoly3D V1.0 Recipe
// Archetype: ergonomic_furniture | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
    id: 'classroom_book_rack',
    name: 'Classroom Book Rack',
    pack: 'school_campus',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.85, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['storage_display', 'openable_drawer', 'surface_placement'],
    sceneTags: ['book_rack', 'bookshelf', 'classroom', 'school', 'library', 'furniture', 'wood', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'maple_classroom', options: ['maple_classroom', 'oak_library', 'mint_kindergarten'] },
        widthSpan: { type: 'number', group: 'proportion', default: 1.15, min: 0.90, max: 1.40, step: 0.05 },
        shelfTiers: { type: 'number', group: 'structure', default: 3, min: 2, max: 4, step: 1 },
        hasHeaderBoard: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Maple Classroom Rack',
            values: { colorway: 'maple_classroom', widthSpan: 1.15, shelfTiers: 3, hasHeaderBoard: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Reading Corner',
            values: { colorway: 'mint_kindergarten', widthSpan: 0.90, shelfTiers: 2, hasHeaderBoard: false, openAmount: 0.0, nightMode: false, scale: 0.90 }
        },
        grand_max: {
            label: 'Tall Library Bookcase',
            values: { colorway: 'oak_library', widthSpan: 1.40, shelfTiers: 4, hasHeaderBoard: true, openAmount: 0.8, nightMode: false, scale: 1.10 }
        },
        night_or_state: {
            label: 'After-Hours Study Glow',
            values: { colorway: 'oak_library', widthSpan: 1.20, shelfTiers: 3, hasHeaderBoard: true, openAmount: 0.4, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Open Mint Cubby Rack',
            values: { colorway: 'mint_kindergarten', widthSpan: 1.30, shelfTiers: 4, hasHeaderBoard: false, openAmount: 0.2, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['classroom_student_desk', 'teacher_podium_lectern', 'school_chalkboard_stand', 'campus_study_chair'],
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

    const colorway = pick(options.colorway, ['maple_classroom', 'oak_library', 'mint_kindergarten'], 'maple_classroom');
    const widthSpan = clamp(options.widthSpan, 0.90, 1.40, 1.15);
    const shelfTiers = clampInt(options.shelfTiers, 2, 4, 3);
    const hasHeaderBoard = options.hasHeaderBoard !== undefined ? Boolean(options.hasHeaderBoard) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, widthSpan, shelfTiers, hasHeaderBoard, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        maple_classroom: {
            wood: '#C8965E', woodDark: '#8F6034', trim: '#2E6B52', metal: '#D4A24C',
            frameDark: '#3A414A', paper: '#FFF6E5', boardBg: '#2B5B45', glow: '#FF9E2C',
            books: ['#C93B4B', '#2F6FD6', '#3B8C5A', '#E09B3D', '#7B4FA3', '#2F8F9D']
        },
        oak_library: {
            wood: '#8A5B36', woodDark: '#5C3A1E', trim: '#7A2E3A', metal: '#C99A49',
            frameDark: '#2E333B', paper: '#F7ECD8', boardBg: '#3D271C', glow: '#FFB347',
            books: ['#9E313D', '#2A558C', '#386B4C', '#C48435', '#613E75', '#3A6B78']
        },
        mint_kindergarten: {
            wood: '#DEC196', woodDark: '#B38D5D', trim: '#4CA892', metal: '#B8C4D0',
            frameDark: '#475461', paper: '#FFFBF2', boardBg: '#347A6B', glow: '#FFF0A6',
            books: ['#E85D68', '#4A8FE7', '#56B870', '#F0B44C', '#9B6FD6', '#46B3C2']
        }
    };
    const pal = PALETTES[colorway] || PALETTES.maple_classroom;

    const legH = 0.14 * S;
    const plinthH = 0.038 * S;
    const baseBoxH = 0.25 * S;
    const tierH = 0.30 * S;
    const crownH = 0.044 * S;
    const rackW = widthSpan * S;
    const rackD = 0.42 * S;
    const sideThick = 0.036 * S;
    const backThick = 0.028 * S;
    const innerW = rackW - sideThick * 2;
    const innerD = rackD - backThick;
    const shelfBaseY = legH + baseBoxH;
    const rackH = shelfBaseY + shelfTiers * tierH + crownH;

    const L = strictLayout({
        S, rackW, rackH, rackD, legH, plinthH, baseBoxH, tierH, crownH,
        sideThick, backThick, innerW, innerD, shelfBaseY, shelfTiers,
        shelfThick: 0.026 * S,
        drawerW: innerW - 0.056 * S,
        drawerH: baseBoxH - plinthH - 0.046 * S,
        drawerD: rackD - 0.072 * S,
        drawerStroke: 0.25 * S,
        headerW: Math.min(rackW * 0.72, 0.86 * S),
        headerH: 0.22 * S,
        headerD: 0.032 * S,
        rRod: 0.0075 * S,
        rLegBot: 0.017 * S,
        rLegTop: 0.028 * S
    });

    const sm = roleProfile.smoothness || 2.4;
    const matWood = makeMat('mat_rack_wood', 'wood_natural', { color: pal.wood, roughness: 0.72, metalness: 0.02 });
    const matWoodDark = makeMat('mat_rack_wood_dark', 'wood_natural', { color: pal.woodDark, roughness: 0.76, metalness: 0.02 });
    const matTrim = makeMat('mat_rack_trim', 'secondary_trim', { color: pal.trim, roughness: 0.54, metalness: 0.05 });
    const matMetal = makeMat('mat_rack_metal', 'metal_hardware', { color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90 });
    const matFrameDark = makeMat('mat_rack_frame_dark', 'metal_hardware', { color: pal.frameDark, roughness: 0.34, metalness: 0.50, hdrMetalness: 0.84 });
    const matPaper = makeMat('mat_rack_paper', 'primary_surface', { color: pal.paper, roughness: 0.86, metalness: 0.01 });
    const matGlow = makeMat('mat_rack_glow', 'emissive_core', {
        color: pal.glow, roughness: 0.12, metalness: 0.05,
        emissive: pal.glow, emissiveIntensity: nightMode ? 1.55 : 0.25,
        dayEmissive: pal.glow, dayEmissiveIntensity: 0.25,
        nightEmissive: pal.glow, nightEmissiveIntensity: 1.55
    });

    const bookMats = pal.books.map((hex, idx) =>
        makeMat(`mat_book_cover_${idx}`, 'cloth_accent', {
            color: hex, roughness: 0.80, metalness: 0.02, microKind: 'cloth_fold'
        })
    );

    const matHeaderDecal = makeCanvasDecal('mat_header_sign_decal', (ctx, w, h) => {
        ctx.fillStyle = pal.boardBg;
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#E8C678';
        ctx.lineWidth = 8;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.strokeStyle = 'rgba(255,246,229,0.45)';
        ctx.lineWidth = 2;
        ctx.strokeRect(20, 20, w - 40, h - 40);

        ctx.fillStyle = '#FFF6E5';
        ctx.font = 'bold 48px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('CLASS LIBRARY', w * 0.5, h * 0.42, w - 76);

        ctx.fillStyle = '#F2C96B';
        ctx.font = 'bold 26px sans-serif';
        ctx.fillText('READING CORNER  •  ROOM 3A', w * 0.5, h * 0.74, w - 88);
    }, {
        width: 512, height: 192, roughness: 0.56, metalness: 0.04, transparent: false
    });

    const matBackTag = makeCanvasDecal('mat_back_inventory_decal', (ctx, w, h) => {
        ctx.fillStyle = '#D4A24C';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#5C3A1E';
        ctx.lineWidth = 6;
        ctx.strokeRect(6, 6, w - 12, h - 12);
        ctx.fillStyle = '#2B2219';
        ctx.font = 'bold 34px monospace';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('EDU-RACK #04', w * 0.5, h * 0.5, w - 28);
    }, {
        width: 256, height: 96, roughness: 0.30, metalness: 0.48, transparent: false
    });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.maple_classroom;
        if (matByName.mat_rack_wood) matByName.mat_rack_wood.color.set(p.wood);
        if (matByName.mat_rack_wood_dark) matByName.mat_rack_wood_dark.color.set(p.woodDark);
        if (matByName.mat_rack_trim) matByName.mat_rack_trim.color.set(p.trim);
        if (matByName.mat_rack_metal) matByName.mat_rack_metal.color.set(p.metal);
        if (matByName.mat_rack_frame_dark) matByName.mat_rack_frame_dark.color.set(p.frameDark);
        if (matByName.mat_rack_paper) matByName.mat_rack_paper.color.set(p.paper);
        p.books.forEach((hex, idx) => {
            if (matByName[`mat_book_cover_${idx}`]) matByName[`mat_book_cover_${idx}`].color.set(hex);
        });
        if (matByName.mat_rack_glow) {
            matByName.mat_rack_glow.color.set(p.glow);
            setDayEmissive(matByName.mat_rack_glow, p.glow, 0.25);
            setNightEmissive(matByName.mat_rack_glow, p.glow, 1.55);
        }
    });

    // 1. Splayed Turned Wooden Legs, Brass Ferrules & Continuous Apron Stretcher
    const legGeo = makeLatheProfile([
        [0, 0], [L.rLegBot, 0], [L.rLegBot * 1.15, 0.032 * S],
        [L.rLegTop, L.legH + 0.016 * S], [0, L.legH + 0.016 * S]
    ], 10);
    const ferruleGeo = makeLatheProfile([
        [0, 0], [L.rLegBot * 1.05, 0], [L.rLegBot * 1.24, 0.038 * S], [0, 0.038 * S]
    ], 10);

    const legX = L.rackW * 0.5 - 0.075 * S;
    const legZ = L.rackD * 0.5 - 0.072 * S;
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const leg = markNamedPart(makeMesh(`rack_leg_${tag}`, legGeo, matWoodDark));
            leg.position.set(sx * legX, 0, sz * legZ);
            leg.rotation.set(sz * 0.06, 0, -sx * 0.06);
            const fer = makeMesh(`rack_ferrule_${tag}`, ferruleGeo, matMetal);
            fer.position.set(sx * legX, 0, sz * legZ);
            fer.rotation.set(sz * 0.06, 0, -sx * 0.06);
            animGroup.add(leg, fer);
        }
        makeStrutBetween(
            `rack_leg_stretcher_${sx > 0 ? 'l' : 'r'}`,
            [sx * legX, 0.062 * S, -legZ],
            [sx * legX, 0.062 * S, legZ],
            0.012 * S, matWoodDark, { parent: animGroup, embed: 0.012 * S }
        );
    }
    makeStrutBetween('rack_leg_stretcher_rear', [-legX, 0.062 * S, -legZ], [legX, 0.062 * S, -legZ], 0.012 * S, matWoodDark, { parent: animGroup, embed: 0.014 * S });
    legGeo.dispose();
    ferruleGeo.dispose();

    // 2. Bottom Plinth & Recessed Lower Drawer Cabinet Bay
    const plinth = markNamedPart(makeMesh(
        'rack_bottom_plinth',
        bakeConvexEdgeHighlight(makeRoundedBox(L.rackW + 0.020 * S, L.plinthH, L.rackD + 0.020 * S, 0.010 * S, 2, sm)),
        matWoodDark
    ));
    plinth.position.set(0, L.legH + L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const bayH = L.baseBoxH - L.plinthH;
    const bayCenterY = L.legH + L.plinthH + bayH * 0.5;
    const drawerBay = markNamedPart(makeMesh(
        'rack_drawer_bay',
        makeRecessedPanel(L.innerW + 0.010 * S, bayH + 0.008 * S, L.rackD - 0.022 * S, 0.016 * S, L.rackD - 0.056 * S, 0.005 * S, { upAxis: '+z' }),
        matWoodDark
    ));
    drawerBay.position.set(0, bayCenterY, -0.006 * S);
    animGroup.add(drawerBay);

    // 3. Articulated Prismatic Pull-Out Classroom Supply Drawer (Openable)
    const drawerPivot = markNamedPart(mountPivotAtLocal(
        'drawer_supply_pivot', animGroup,
        [0, bayCenterY, L.rackD * 0.5 - 0.024 * S],
        {
            role: 'drawer_slide', kind: 'prismatic_slide', axes: ['z'],
            limitsMeters: { z: [0, L.drawerStroke] }, defaultOpenRatio: openAmount
        }
    ));
    const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_supply_offset', { pos: [0, 0, openAmount * L.drawerStroke] });

    const drawerBox = markNamedPart(makeMesh(
        'rack_drawer_box',
        makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.016 * S, L.drawerH * 0.78, 0.005 * S, { upAxis: '+y' }),
        matWood
    ));
    drawerBox.position.set(0, 0, -L.drawerD * 0.5);

    const drawerFront = makeMesh(
        'rack_drawer_front',
        bakeConvexEdgeHighlight(makeRoundedBox(L.innerW - 0.018 * S, bayH - 0.014 * S, 0.024 * S, 0.008 * S, 2, sm)),
        matTrim
    );
    drawerFront.position.set(0, 0, 0.014 * S);

    const pullBar = makeMesh(
        'rack_drawer_pull',
        bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.024 * S, 0.026 * S, 0.008 * S, 1, 2.5)),
        matMetal
    );
    pullBar.position.set(0, 0.008 * S, 0.036 * S);

    const labelFrame = makeMesh(
        'rack_drawer_label_plate',
        makeRoundedBox(0.12 * S, 0.044 * S, 0.008 * S, 0.003 * S, 1, 2.5),
        matMetal
    );
    labelFrame.position.set(-L.innerW * 0.28, 0, 0.028 * S);

    // Interior drawer supplies visible when openAmount > 0
    const drawerNotebook = makeMesh(
        'drawer_interior_notebook',
        makeRoundedBox(0.20 * S, 0.024 * S, 0.15 * S, 0.005 * S, 1, 2.5),
        bookMats[1]
    );
    drawerNotebook.position.set(-L.drawerW * 0.22, -L.drawerH * 0.26, -L.drawerD * 0.48);
    drawerNotebook.rotation.y = 0.08;

    const chalkBox = makeMesh(
        'drawer_interior_chalk_tray',
        makeRecessedPanel(0.16 * S, 0.045 * S, 0.12 * S, 0.010 * S, 0.034 * S, 0.003 * S, { upAxis: '+y' }),
        matWoodDark
    );
    chalkBox.position.set(L.drawerW * 0.20, -L.drawerH * 0.18, -L.drawerD * 0.42);
    drawerOff.add(drawerBox, drawerFront, pullBar, labelFrame, drawerNotebook, chalkBox);

    // 4. Left & Right Upright Side Cheeks + Recessed Side Panels
    const sideH = L.rackH - L.legH - L.plinthH - L.crownH + 0.020 * S;
    const sideCenterY = L.legH + L.plinthH + sideH * 0.5 - 0.010 * S;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const sx = sgn * (L.rackW * 0.5 - L.sideThick * 0.5);
        const sideWall = markNamedPart(makeMesh(
            `rack_side_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(L.sideThick, sideH, L.rackD - 0.008 * S, 0.010 * S, 2, sm)),
            matWood
        ));
        sideWall.position.set(sx, sideCenterY, 0);

        const sideTrim = makeMesh(
            `rack_side_recess_${tag}`,
            makeRecessedPanel(0.014 * S, sideH * 0.72, L.rackD * 0.64, 0.026 * S, 0.008 * S, 0.004 * S, { upAxis: sgn > 0 ? '+x' : '-x' }),
            matWoodDark
        );
        sideTrim.position.set(sx + sgn * (L.sideThick * 0.5 + 0.002 * S), sideCenterY + 0.04 * S, 0);
        animGroup.add(sideWall, sideTrim);
    }

    // 5. Recessed Architectural Back Wall, Rear Cross-Braces & Inventory Tag (Back 3/4 Polish)
    const backH = L.rackH - L.legH - L.plinthH - L.crownH + 0.016 * S;
    const backWall = markNamedPart(makeMesh(
        'rack_back_panel',
        makeRecessedPanel(L.innerW + 0.016 * S, backH, L.backThick, 0.045 * S, 0.012 * S, 0.005 * S, { upAxis: '-z' }),
        matWood
    ));
    backWall.position.set(0, sideCenterY, -L.rackD * 0.5 + L.backThick * 0.5 + 0.004 * S);
    animGroup.add(backWall);

    for (let b = 0; b < 2; b++) {
        const braceY = L.shelfBaseY + (b === 0 ? 0.14 * S : (L.shelfTiers - 0.45) * L.tierH);
        const rearBrace = makeMesh(
            `rack_rear_brace_${b + 1}`,
            makeRoundedBox(L.rackW - 0.04 * S, 0.044 * S, 0.016 * S, 0.005 * S, 1, 2.5),
            matWoodDark
        );
        rearBrace.position.set(0, braceY, -L.rackD * 0.5 - 0.002 * S);
        animGroup.add(rearBrace);
    }

    const backPlate = makeMesh(
        'rack_rear_tag_plate',
        makeRoundedBox(0.16 * S, 0.062 * S, 0.010 * S, 0.003 * S, 1, 2.5),
        matMetal
    );
    backPlate.position.set(L.rackW * 0.24, L.rackH - L.crownH - 0.11 * S, -L.rackD * 0.5 - 0.002 * S);
    animGroup.add(backPlate);
    mountSurfaceDecal('rack_rear_tag_decal', backPlate, matBackTag, [0.146 * S, 0.052 * S], {
        face: '-z', surfaceOffset: 0.0045, conformToSurface: 'auto'
    });

    // 6. Shelf Tiers, Front Brass Retaining Rods, Label Rails & Stylized Classroom Books
    const shelfSlotPos = [];
    for (let t = 0; t < L.shelfTiers; t++) {
        const deckTopY = L.shelfBaseY + t * L.tierH;
        const deckCenterY = deckTopY - L.shelfThick * 0.5;
        const shelfDeck = markNamedPart(makeMesh(
            `rack_shelf_tier_${t + 1}`,
            bakeConvexEdgeHighlight(makeRoundedBox(L.innerW + 0.014 * S, L.shelfThick, L.innerD - 0.014 * S, 0.006 * S, 1, sm)),
            matWood
        ));
        shelfDeck.position.set(0, deckCenterY, 0.008 * S);
        animGroup.add(shelfDeck);

        // Front category accent strip tucked cleanly under shelf front
        const strip = makeMesh(
            `rack_shelf_strip_${t + 1}`,
            makeRoundedBox(L.innerW * 0.56, 0.016 * S, 0.010 * S, 0.003 * S, 1, 2.5),
            matTrim
        );
        strip.position.set(0, deckCenterY, L.rackD * 0.5 - 0.008 * S);
        animGroup.add(strip);

        // Brass retaining rail across the front of each shelf tier
        const rodY = deckTopY + 0.068 * S;
        const rodZ = L.rackD * 0.5 - 0.032 * S;
        makeStrutBetween(
            `rack_retaining_rod_${t + 1}`,
            [-L.innerW * 0.5, rodY, rodZ],
            [L.innerW * 0.5, rodY, rodZ],
            L.rRod, matMetal, { parent: animGroup, embed: 0.012 * S }
        );

        // Book clusters + intentional open socket bay on lower 2 tiers
        const leftLimit = -L.innerW * 0.5 + 0.028 * S;
        const rightLimit = L.innerW * 0.5 - 0.028 * S;
        const reserveRightSlot = t < 2;
        const fillRight = reserveRightSlot ? rightLimit - 0.24 * S : rightLimit;

        if (reserveRightSlot) {
            shelfSlotPos.push([rightLimit - 0.11 * S, deckTopY, 0.02 * S]);
        }

        let cursorX = leftLimit;
        let bookIdx = 0;
        while (cursorX + 0.045 * S < fillRight && bookIdx < 16) {
            const isLeaned = bookIdx > 2 && cursorX + 0.11 * S > fillRight && !reserveRightSlot;
            const bThick = (0.028 + rand() * 0.018) * S;
            const bHeight = (0.175 + rand() * 0.068) * S;
            const bDepth = (0.205 + rand() * 0.045) * S;
            const coverMat = bookMats[(t * 3 + bookIdx) % bookMats.length];

            const bx = cursorX + bThick * 0.5;
            const bz = -L.rackD * 0.5 + L.backThick + bDepth * 0.5 + 0.018 * S + (rand() - 0.5) * 0.016 * S;
            const tiltZ = isLeaned ? -0.18 : (rand() - 0.5) * 0.035;

            const bookMesh = makeMesh(
                `rack_book_t${t + 1}_${bookIdx + 1}`,
                makeRoundedBox(bThick, bHeight, bDepth, 0.004 * S, 1, 2.4),
                coverMat
            );
            bookMesh.position.set(bx + (isLeaned ? 0.022 * S : 0), deckTopY + bHeight * 0.5 - 0.004 * S, bz);
            bookMesh.rotation.z = tiltZ;
            animGroup.add(bookMesh);

            // Cream page block inset on top for crisp top-down detail
            const pageTop = makeMesh(
                `rack_book_pages_t${t + 1}_${bookIdx + 1}`,
                makeRoundedBox(bThick * 0.72, 0.008 * S, bDepth * 0.88, 0.002 * S, 1, 2.5),
                matPaper
            );
            pageTop.position.set(bx + (isLeaned ? 0.022 * S : 0), deckTopY + bHeight - 0.002 * S, bz - 0.004 * S);
            pageTop.rotation.z = tiltZ;
            animGroup.add(pageTop);

            cursorX += bThick + (0.005 + rand() * 0.006) * S;
            bookIdx++;
        }

        // L-shaped metallic bookend next to the open slot on lower tiers
        if (reserveRightSlot) {
            const beX = cursorX + 0.016 * S;
            const beVert = makeMesh(`rack_bookend_v_${t + 1}`, makeRoundedBox(0.012 * S, 0.13 * S, 0.14 * S, 0.003 * S, 1, 2.5), matFrameDark);
            beVert.position.set(beX, deckTopY + 0.062 * S, -0.02 * S);
            const beFoot = makeMesh(`rack_bookend_f_${t + 1}`, makeRoundedBox(0.065 * S, 0.010 * S, 0.14 * S, 0.003 * S, 1, 2.5), matFrameDark);
            beFoot.position.set(beX + 0.028 * S, deckTopY + 0.004 * S, -0.02 * S);
            animGroup.add(beVert, beFoot);
        }
    }

    // 7. Crown Top Cap + Top-Down Classroom Props (Pencil Cup & Stacked Folios)
    const crownCap = markNamedPart(makeMesh(
        'rack_crown_top',
        bakeConvexEdgeHighlight(makeRoundedBox(L.rackW + 0.028 * S, L.crownH, L.rackD + 0.024 * S, 0.012 * S, 2, sm)),
        matWoodDark
    ));
    crownCap.position.set(0, L.rackH - L.crownH * 0.5, 0);
    animGroup.add(crownCap);

    // Pencil cup on right side of crown
    const cupX = L.rackW * 0.36;
    const cupZ = 0.04 * S;
    const cupGeo = makeLatheProfile([
        [0, 0], [0.042 * S, 0], [0.048 * S, 0.105 * S], [0.040 * S, 0.105 * S],
        [0.036 * S, 0.014 * S], [0, 0.014 * S]
    ], 12);
    const pencilCup = makeMesh('rack_top_pencil_cup', cupGeo, matTrim);
    pencilCup.position.set(cupX, L.rackH - 0.004 * S, cupZ);
    animGroup.add(pencilCup);
    cupGeo.dispose();

    for (let p = 0; p < 3; p++) {
        const ang = p * 2.1 + 0.3;
        const pen = makeMesh(
            `rack_top_pencil_${p + 1}`,
            makeRoundedBox(0.011 * S, 0.14 * S, 0.011 * S, 0.003 * S, 1, 2.4),
            bookMats[p % bookMats.length]
        );
        pen.position.set(cupX + Math.cos(ang) * 0.016 * S, L.rackH + 0.068 * S, cupZ + Math.sin(ang) * 0.016 * S);
        pen.rotation.set(Math.sin(ang) * 0.14, 0, -Math.cos(ang) * 0.14);
        animGroup.add(pen);
    }

    // Stacked flat notebooks on left side of crown
    const stackX = -L.rackW * 0.32;
    for (let k = 0; k < 2; k++) {
        const folio = makeMesh(
            `rack_top_folio_${k + 1}`,
            makeRoundedBox((0.22 - k * 0.025) * S, 0.026 * S, (0.17 - k * 0.018) * S, 0.005 * S, 1, 2.5),
            bookMats[(k + 2) % bookMats.length]
        );
        folio.position.set(stackX, L.rackH + 0.011 * S + k * 0.024 * S, 0.02 * S);
        folio.rotation.y = (k === 0 ? 0.09 : -0.14);
        animGroup.add(folio);
    }

    // 8. Optional Header Signboard + Clip-On Brass Reading Lamp (Structure Knob)
    if (hasHeaderBoard) {
        const postSpanX = L.headerW * 0.36;
        const postH = 0.09 * S;
        for (const sx of [-1, 1]) {
            const post = makeMesh(
                `rack_header_post_${sx > 0 ? 'l' : 'r'}`,
                makeRoundedBox(0.036 * S, postH, 0.036 * S, 0.007 * S, 1, 2.5),
                matWoodDark
            );
            post.position.set(sx * postSpanX, L.rackH + postH * 0.5 - 0.010 * S, -0.05 * S);
            animGroup.add(post);
        }

        const headerFrame = markNamedPart(makeMesh(
            'rack_header_board',
            bakeConvexEdgeHighlight(makeRoundedBox(L.headerW, L.headerH, L.headerD, 0.010 * S, 2, sm)),
            matWood
        ));
        headerFrame.position.set(0, L.rackH + postH + L.headerH * 0.5 - 0.024 * S, -0.05 * S);
        animGroup.add(headerFrame);

        const plaquePlate = makeMesh(
            'rack_header_plaque_plate',
            makeRoundedBox(L.headerW - 0.052 * S, L.headerH - 0.046 * S, 0.010 * S, 0.004 * S, 1, 2.5),
            matFrameDark
        );
        mountOnBounds(plaquePlate, headerFrame, '+z', 0.002 * S, [0, 0, 0], animGroup);
        mountSurfaceDecal('rack_header_sign_decal', plaquePlate, matHeaderDecal, [L.headerW - 0.064 * S, L.headerH - 0.056 * S], {
            face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto'
        });

        // Clip-on brass reading lamp mounted to upper-right of header board
        const lampBaseX = L.headerW * 0.42;
        const lampBaseY = L.rackH + postH + L.headerH - 0.026 * S;
        const lampClamp = makeMesh('rack_lamp_clamp', makeRoundedBox(0.052 * S, 0.044 * S, 0.056 * S, 0.008 * S, 1, 2.5), matFrameDark);
        lampClamp.position.set(lampBaseX, lampBaseY, -0.05 * S);
        animGroup.add(lampClamp);

        const elbowPos = [lampBaseX + 0.03 * S, lampBaseY + 0.13 * S, 0.04 * S];
        const headPos = [lampBaseX - 0.05 * S, lampBaseY + 0.09 * S, 0.18 * S];
        makeStrutBetween('rack_lamp_arm_1', [lampBaseX, lampBaseY + 0.01 * S, -0.04 * S], elbowPos, 0.008 * S, matMetal, { parent: animGroup, embed: 0.008 * S });
        makeStrutBetween('rack_lamp_arm_2', elbowPos, headPos, 0.007 * S, matMetal, { parent: animGroup, embed: 0.008 * S });

        const shadeGeo = makeLatheProfile([
            [0.022 * S, 0.072 * S], [0.068 * S, 0], [0.060 * S, 0], [0.018 * S, 0.064 * S]
        ], 12);
        const shade = markNamedPart(makeMesh('rack_lamp_shade', shadeGeo, matFrameDark));
        shade.position.set(headPos[0], headPos[1] - 0.036 * S, headPos[2] + 0.01 * S);
        shade.rotation.set(0.42, 0, 0.14);
        const bulb = makeMesh('rack_lamp_bulb', new THREE.SphereGeometry(0.022 * S, 8, 6), matGlow, false);
        bulb.position.set(headPos[0], headPos[1] - 0.028 * S, headPos[2] + 0.005 * S);
        animGroup.add(shade, bulb);
        shadeGeo.dispose();
    }

    // 9. Standard Sockets & Colliders
    addSocket('top_stack', animGroup, [0, L.rackH, 0.06 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('interior_socket', drawerOff, [0, -0.015 * S, -L.drawerD * 0.45], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    shelfSlotPos.forEach((pos, idx) => {
        addSocket(`shelf_slot_${idx + 1}`, animGroup, pos, [0, 0, 0], { accepts: ['prop_small', 'pickup', 'tome'] });
    });

    addAutoCollider(animGroup, { name: 'col_book_rack_main', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider(drawerOff, { name: 'col_book_rack_drawer', type: 'box', parentNode: drawerOff, layer: 'prop' });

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