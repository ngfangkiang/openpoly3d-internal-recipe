// Asset: library_lounge_chair | Pack: interior | OpenPoly3D V1.0 Recipe
// Ergonomic wingback library lounge chair with slide-out folio drawer, rear brass Ex Libris plaque,
// draped knit throw, side book caddy, and optional articulated brass reading lamp.

export const meta = {
    id: 'library_lounge_chair',
    name: 'Library Lounge Chair',
    pack: 'interior',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.65, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['seating_lounge', 'openable_drawer', 'reading_lamp'],
    sceneTags: ['chair', 'lounge', 'library', 'wingback', 'reading', 'furniture', 'interior', 'wood', 'leather', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'oxblood_walnut', options: ['oxblood_walnut', 'emerald_oak', 'cognac_birch'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        widthSpan: { type: 'number', group: 'proportion', default: 0.86, min: 0.76, max: 1.00, step: 0.04 },
        hasReadingLamp: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.90, max: 1.10, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Oxblood Walnut Wingback', values: { colorway: 'oxblood_walnut', accentColor: '', widthSpan: 0.86, hasReadingLamp: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Cognac Reading Chair', values: { colorway: 'cognac_birch', accentColor: '', widthSpan: 0.76, hasReadingLamp: false, openAmount: 0.0, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Grand Emerald Open Folio', values: { colorway: 'emerald_oak', accentColor: '', widthSpan: 1.00, hasReadingLamp: true, openAmount: 0.8, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Midnight Study Lamp', values: { colorway: 'oxblood_walnut', accentColor: '#FF9E2C', widthSpan: 0.88, hasReadingLamp: true, openAmount: 0.4, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Club Emerald Armchair', values: { colorway: 'emerald_oak', accentColor: '#FFF2A6', widthSpan: 0.94, hasReadingLamp: false, openAmount: 0.2, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['library_reading_table', 'library_bookcase_tall', 'library_banker_lamp', 'library_rolling_ladder'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeGroup, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeBeveledExtrude,
        makeTaperedTube, makeSubdividedSheet, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, mountOnBounds,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['oxblood_walnut', 'emerald_oak', 'cognac_birch'], 'oxblood_walnut');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const widthSpan = clamp(options.widthSpan, 0.76, 1.00, 0.86);
    const hasReadingLamp = options.hasReadingLamp !== undefined ? Boolean(options.hasReadingLamp) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.90, 1.10, 1.0);

    setAppliedOptions({ colorway, accentColor, widthSpan, hasReadingLamp, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        oxblood_walnut: {
            leather: '#6E262B', wood: '#6E4726', fabric: '#D4B98C',
            brass: '#D4A24C', shade: '#244A3B', book: '#2F5D50', glow: '#FF9E2C'
        },
        emerald_oak: {
            leather: '#245943', wood: '#8C5E35', fabric: '#E6D7B9',
            brass: '#D9AD5B', shade: '#2D3A46', book: '#8C2D38', glow: '#FFD166'
        },
        cognac_birch: {
            leather: '#A65B32', wood: '#C9A77C', fabric: '#3B536E',
            brass: '#B8C4D0', shade: '#3A414A', book: '#5A3A22', glow: '#FFF2A6'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.oxblood_walnut;
    const glowHex = resolveHex(accentColor, pal.glow);

    const chairW = widthSpan * S;
    const chairD = 0.78 * S;
    const seatY = 0.45 * S;
    const cushionH = 0.135 * S;
    const apronH = 0.115 * S;
    const apronTopY = seatY - cushionH + 0.015 * S;
    const apronBotY = apronTopY - apronH;
    const apronMidY = (apronTopY + apronBotY) * 0.5;
    const armW = 0.105 * S;
    const innerSeatW = chairW - armW * 2;

    const L = strictLayout({
        S,
        chairW,
        chairD,
        seatY,
        cushionH,
        apronH,
        apronTopY,
        apronBotY,
        apronMidY,
        legH: apronTopY - 0.010 * S,
        legX: chairW * 0.5 - 0.072 * S,
        legZ: chairD * 0.5 - 0.078 * S,
        armW,
        armTopY: seatY + 0.195 * S,
        innerSeatW,
        backH: 0.66 * S,
        backThick: 0.11 * S,
        backPivotY: apronTopY + 0.02 * S,
        backPivotZ: -chairD * 0.5 + 0.10 * S,
        drawerW: innerSeatW * 0.78,
        drawerH: apronH * 0.74,
        drawerD: chairD * 0.62,
        drawerStroke: 0.26 * S,
        plaqueW: 0.16 * S,
        plaqueH: 0.068 * S,
        smooth: roleProfile.smoothness || 2.3
    });

    const matLeather = makeMat('mat_chair_upholstery', 'primary_surface', {
        color: pal.leather, roughness: 0.72, metalness: 0.02, microKind: 'leather', weathering: 'subtle'
    });
    const matWood = makeMat('mat_chair_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.68, metalness: 0.02, microKind: 'wood', weathering: 'subtle'
    });
    const matFabric = makeMat('mat_chair_fabric', 'cloth_accent', {
        color: pal.fabric, roughness: 0.88, metalness: 0.0, microKind: 'cloth_fold'
    });
    const matBrass = makeMat('mat_chair_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matShade = makeMat('mat_chair_shade', 'secondary_trim', {
        color: pal.shade, roughness: 0.30, metalness: 0.42, hdrMetalness: 0.76
    });
    const matBook = makeMat('mat_chair_book', 'secondary_trim', {
        color: pal.book, roughness: 0.76, metalness: 0.02, microKind: 'leather'
    });
    const matPages = makeMat('mat_chair_pages', 'secondary_trim', {
        color: '#EFE6D2', roughness: 0.86, metalness: 0.0
    });
    const matGlow = makeMat('mat_chair_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const matPlaqueDecal = makeCanvasDecal('mat_chair_plaque_decal', (ctx, w, h) => {
        ctx.fillStyle = '#2B2014';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#D9B15F';
        ctx.lineWidth = Math.max(4, w * 0.024);
        ctx.strokeRect(w * 0.06, h * 0.12, w * 0.88, h * 0.76);
        ctx.fillStyle = '#F2D28B';
        ctx.font = `bold ${Math.round(h * 0.28)}px Georgia, serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('EX LIBRIS', w * 0.5, h * 0.40, w * 0.78);
        ctx.font = `600 ${Math.round(h * 0.18)}px Georgia, serif`;
        ctx.fillStyle = '#D9B15F';
        ctx.fillText('READING ROOM · NO. 04', w * 0.5, h * 0.70, w * 0.78);
    }, { width: 512, height: 256, roughness: 0.30, metalness: 0.45, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.oxblood_walnut;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_chair_upholstery) matByName.mat_chair_upholstery.color.set(p.leather);
        if (matByName.mat_chair_wood) matByName.mat_chair_wood.color.set(p.wood);
        if (matByName.mat_chair_fabric) matByName.mat_chair_fabric.color.set(p.fabric);
        if (matByName.mat_chair_brass) matByName.mat_chair_brass.color.set(p.brass);
        if (matByName.mat_chair_shade) matByName.mat_chair_shade.color.set(p.shade);
        if (matByName.mat_chair_book) matByName.mat_chair_book.color.set(p.book);
        if (matByName.mat_chair_glow) {
            matByName.mat_chair_glow.color.set(g);
            setDayEmissive(matByName.mat_chair_glow, g, 0.22);
            setNightEmissive(matByName.mat_chair_glow, g, 1.55);
        }
    });

    // 1. Turned Walnut Legs, Brass Ferrules & Continuous H-Stretchers
    const legGeo = makeLatheProfile([
        [0, 0], [0.017 * S, 0], [0.020 * S, 0.055 * S], [0.025 * S, 0.11 * S],
        [0.021 * S, 0.135 * S], [0.028 * S, 0.165 * S], [0.032 * S, L.legH], [0, L.legH]
    ], 12);
    const ferruleGeo = makeLatheProfile([
        [0, 0], [0.019 * S, 0], [0.022 * S, 0.052 * S], [0.019 * S, 0.056 * S], [0, 0.056 * S]
    ], 12);
    const collarGeo = makeLatheProfile([
        [0, 0], [0.029 * S, 0], [0.031 * S, 0.014 * S], [0.029 * S, 0.026 * S], [0, 0.026 * S]
    ], 12);

    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const lx = sx * L.legX;
            const lz = sz * L.legZ;
            const leg = markNamedPart(makeMesh(`chair_leg_${tag}`, legGeo, matWood));
            leg.position.set(lx, 0, lz);
            const fer = makeMesh(`chair_ferrule_${tag}`, ferruleGeo, matBrass);
            fer.position.set(lx, 0, lz);
            const col = makeMesh(`chair_leg_collar_${tag}`, collarGeo, matBrass);
            col.position.set(lx, 0.138 * S, lz);
            animGroup.add(leg, fer, col);
        }
        makeStrutBetween(
            `chair_stretcher_side_${sx > 0 ? 'l' : 'r'}`,
            [sx * L.legX, 0.115 * S, -L.legZ],
            [sx * L.legX, 0.115 * S, L.legZ],
            0.015 * S, matWood, { parent: animGroup, embed: 0.016 * S }
        );
    }
    makeStrutBetween(
        'chair_stretcher_cross',
        [-L.legX, 0.115 * S, -0.02 * S],
        [L.legX, 0.115 * S, -0.02 * S],
        0.014 * S, matWood, { parent: animGroup, embed: 0.016 * S }
    );
    legGeo.dispose(); ferruleGeo.dispose(); collarGeo.dispose();

    // 2. Under-Seat Walnut Apron Frame & Recessed Drawer Bay
    const seatDeck = markNamedPart(makeMesh('chair_seat_deck', makeRoundedBox(L.chairW - 0.04 * S, 0.028 * S, L.chairD - 0.04 * S, 0.008 * S, 2, 2.5), matWood));
    seatDeck.position.set(0, L.apronTopY - 0.010 * S, 0);
    animGroup.add(seatDeck);

    const apronBack = makeMesh('chair_apron_back', makeRecessedPanel(L.chairW - 0.09 * S, L.apronH, 0.036 * S, 0.022 * S, 0.014 * S, 0.005 * S), matWood);
    apronBack.rotation.y = Math.PI;
    apronBack.position.set(0, L.apronMidY, -L.chairD * 0.5 + 0.055 * S);
    animGroup.add(apronBack);

    const frontCheekW = (L.chairW - L.drawerW - 0.09 * S) * 0.5;
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const sideApron = makeMesh(`chair_apron_side_${tag}`, makeRoundedBox(0.036 * S, L.apronH, L.chairD - 0.10 * S, 0.008 * S, 1, 2.5), matWood);
        sideApron.position.set(sx * (L.chairW * 0.5 - 0.055 * S), L.apronMidY, 0);
        const frontCheek = makeMesh(`chair_apron_front_${tag}`, makeRoundedBox(frontCheekW, L.apronH, 0.036 * S, 0.007 * S, 1, 2.5), matWood);
        frontCheek.position.set(sx * (L.drawerW * 0.5 + frontCheekW * 0.5 + 0.008 * S), L.apronMidY, L.chairD * 0.5 - 0.055 * S);
        animGroup.add(sideApron, frontCheek);
    }

    // 3. Articulated Under-Seat Folio Drawer (prismatic_slide)
    const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_folio_pivot', animGroup, [0, L.apronMidY - 0.006 * S, L.chairD * 0.5 - 0.055 * S], {
        role: 'drawer_slide', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [0, L.drawerStroke] }, defaultOpenRatio: openAmount
    }));
    const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_folio_offset', { pos: [0, 0, openAmount * L.drawerStroke] });
    const drawerBox = markNamedPart(makeMesh(
        'chair_folio_drawer_box',
        makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.018 * S, L.drawerH * 0.76, 0.005 * S, { upAxis: '+y' }),
        matWood
    ));
    drawerBox.position.set(0, 0, -L.drawerD * 0.5);
    const drawerFront = makeMesh('chair_folio_drawer_front', bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.014 * S, L.drawerH + 0.010 * S, 0.022 * S, 0.007 * S, 2, 2.5)), matWood);
    drawerFront.position.set(0, 0, 0.008 * S);
    const drawerPull = makeMesh('chair_folio_drawer_pull', bakeConvexEdgeHighlight(makeRoundedBox(0.095 * S, 0.024 * S, 0.022 * S, 0.007 * S, 1, 2.5)), matBrass);
    drawerPull.position.set(0, 0.004 * S, 0.024 * S);

    const folio1 = makeMesh('chair_drawer_folio_1', makeRoundedBox(L.drawerW * 0.42, 0.022 * S, L.drawerD * 0.54, 0.005 * S, 1, 2.5), matBook);
    folio1.position.set(-L.drawerW * 0.18, -L.drawerH * 0.16, -L.drawerD * 0.48);
    folio1.rotation.y = 0.06;
    const folio2 = makeMesh('chair_drawer_folio_2', makeRoundedBox(L.drawerW * 0.36, 0.018 * S, L.drawerD * 0.46, 0.004 * S, 1, 2.5), matPages);
    folio2.position.set(L.drawerW * 0.19, -L.drawerH * 0.18, -L.drawerD * 0.50);
    folio2.rotation.y = -0.05;
    drawerOff.add(drawerBox, drawerFront, drawerPull, folio1, folio2);

    // 4. Plump Seat Cushion, Piping & Ergonomic Armrests
    const seatCushion = markNamedPart(makeMesh(
        'chair_seat_cushion',
        makeRoundedBox(L.innerSeatW + 0.016 * S, L.cushionH, L.chairD - 0.10 * S, 0.048 * S, 3, 2.2),
        matLeather
    ));
    seatCushion.position.set(0, L.seatY - L.cushionH * 0.5, 0.025 * S);
    animGroup.add(seatCushion);

    const frontBolster = makeMesh(
        'chair_seat_front_piping',
        makeTaperedTube([
            [-L.innerSeatW * 0.46, L.seatY - 0.014 * S, L.chairD * 0.5 - 0.042 * S],
            [0, L.seatY - 0.010 * S, L.chairD * 0.5 - 0.032 * S],
            [L.innerSeatW * 0.46, L.seatY - 0.014 * S, L.chairD * 0.5 - 0.042 * S]
        ], 0.010 * S, 12, 8),
        matLeather
    );
    animGroup.add(frontBolster);

    const studGeo = new THREE.SphereGeometry(0.0075 * S, 8, 6);
    const armH = L.armTopY - L.apronTopY;
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const armX = sx * (L.chairW * 0.5 - L.armW * 0.5);
        const sidePanel = markNamedPart(makeMesh(
            `chair_arm_panel_${tag}`,
            makeRecessedPanel(L.armW * 0.84, armH, L.chairD - 0.12 * S, 0.024 * S, 0.016 * S, 0.006 * S, { upAxis: sx > 0 ? '+x' : '-x' }),
            matWood
        ));
        sidePanel.position.set(armX, L.apronTopY + armH * 0.5 - 0.01 * S, -0.01 * S);

        const armCap = makeMesh(
            `chair_arm_pad_${tag}`,
            makeRoundedBox(L.armW + 0.018 * S, 0.068 * S, L.chairD - 0.08 * S, 0.028 * S, 2, 2.25),
            matLeather
        );
        armCap.position.set(armX, L.armTopY - 0.012 * S, 0.01 * S);

        const frontPost = makeMesh(
            `chair_arm_post_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(L.armW * 0.72, armH + 0.02 * S, 0.048 * S, 0.014 * S, 2, 2.4)),
            matWood
        );
        frontPost.position.set(armX, L.apronTopY + armH * 0.5 - 0.01 * S, L.chairD * 0.5 - 0.068 * S);
        animGroup.add(sidePanel, armCap, frontPost);

        for (let i = 0; i < 4; i++) {
            const st = makeMesh(`chair_arm_stud_${tag}_${i}`, studGeo, matBrass, false);
            const sy = L.apronTopY + 0.055 * S + i * 0.062 * S;
            st.position.set(armX, sy, L.chairD * 0.5 - 0.042 * S);
            animGroup.add(st);
        }
    }

    // 5. Reclined Wingback Backrest, Tufting, Rear Wainscoting & Ex Libris Plaque
    const backGroup = makeGroup('chair_backrest_assembly');
    backGroup.position.set(0, L.backPivotY, L.backPivotZ);
    backGroup.rotation.x = -0.17;
    animGroup.add(backGroup);

    const backShell = markNamedPart(makeMesh(
        'chair_back_shell',
        makeRoundedBox(L.chairW - 0.06 * S, L.backH, L.backThick * 0.55, 0.026 * S, 2, 2.35, 0.94),
        matWood
    ));
    backShell.position.set(0, L.backH * 0.5, -0.022 * S);
    backGroup.add(backShell);

    const backRearPanel = makeMesh(
        'chair_back_rear_wainscot',
        makeRecessedPanel(L.chairW - 0.14 * S, L.backH - 0.12 * S, 0.026 * S, 0.032 * S, 0.014 * S, 0.006 * S, { upAxis: '-z' }),
        matWood
    );
    backRearPanel.position.set(0, L.backH * 0.5, -0.048 * S);
    backGroup.add(backRearPanel);

    const plaqueBezel = makeMesh(
        'chair_back_plaque_bezel',
        bakeConvexEdgeHighlight(makeRoundedBox(L.plaqueW + 0.016 * S, L.plaqueH + 0.014 * S, 0.014 * S, 0.004 * S, 1, 2.6)),
        matBrass
    );
    mountOnBounds(plaqueBezel, backRearPanel, '-z', 0.002 * S, [0, L.backH * 0.24, 0], backGroup);
    mountSurfaceDecal('chair_back_plaque_decal', plaqueBezel, matPlaqueDecal, [L.plaqueW * 0.92, L.plaqueH * 0.84], {
        face: '-z', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: backGroup
    });

    const backCushion = markNamedPart(makeMesh(
        'chair_back_cushion',
        makeRoundedBox(L.innerSeatW + 0.03 * S, L.backH - 0.03 * S, L.backThick, 0.048 * S, 3, 2.2),
        matLeather
    ));
    backCushion.position.set(0, L.backH * 0.5 + 0.01 * S, 0.038 * S);
    backGroup.add(backCushion);

    const crownCrest = makeMesh(
        'chair_back_crown_rail',
        bakeConvexEdgeHighlight(makeRoundedBox(L.chairW - 0.08 * S, 0.046 * S, 0.068 * S, 0.018 * S, 2, 2.4)),
        matWood
    );
    crownCrest.position.set(0, L.backH + 0.005 * S, 0.002 * S);
    backGroup.add(crownCrest);

    const tuftGeo = new THREE.SphereGeometry(0.015 * S, 10, 8);
    const tuftRows = [L.backH * 0.40, L.backH * 0.68];
    const tuftCols = [-L.innerSeatW * 0.26, 0, L.innerSeatW * 0.26];
    for (const [ri, ty] of tuftRows.entries()) {
        for (const [ci, tx] of tuftCols.entries()) {
            const tuft = makeMesh(`chair_back_tuft_${ri}_${ci}`, tuftGeo, matBrass, false);
            tuft.scale.set(1.0, 1.0, 0.55);
            tuft.position.set(tx, ty, 0.086 * S);
            backGroup.add(tuft);
        }
    }

    const wingPts = [
        [0, 0],
        [0.14 * S, 0.02 * S],
        [0.24 * S, 0.16 * S],
        [0.22 * S, 0.36 * S],
        [0.10 * S, 0.46 * S],
        [0, 0.47 * S]
    ];
    const wingGeo = makeBeveledExtrude(wingPts, 0.048 * S, 0.014 * S, {
        axis: 'x', cornerRadius: 0.035 * S, cornerSegments: 4, bevelSegments: 2
    });
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const wing = markNamedPart(makeMesh(`chair_wing_${tag}`, wingGeo, matLeather));
        wing.position.set(sx * (L.chairW * 0.5 - 0.048 * S), L.backH * 0.26, 0.02 * S);
        backGroup.add(wing);

        for (let k = 0; k < 3; k++) {
            const ws = makeMesh(`chair_wing_stud_${tag}_${k}`, studGeo, matBrass, false);
            ws.position.set(sx * (L.chairW * 0.5 - 0.048 * S), L.backH * 0.42 + k * 0.08 * S, 0.235 * S - k * 0.015 * S);
            backGroup.add(ws);
        }
    }
    studGeo.dispose(); tuftGeo.dispose(); wingGeo.dispose();

    // 6. Cozy Lumbar Pillow, Draped Reading Throw (Left) & Leather Book Caddy (Right)
    const lumbarPillow = markNamedPart(makeMesh(
        'chair_lumbar_pillow',
        makeRoundedBox(L.innerSeatW * 0.68, 0.19 * S, 0.115 * S, 0.046 * S, 3, 2.15),
        matFabric
    ));
    lumbarPillow.position.set(0.015 * S, L.seatY + 0.088 * S, -L.chairD * 0.20);
    lumbarPillow.rotation.set(-0.14, 0.04, 0.03);
    animGroup.add(lumbarPillow);

    const throwTop = makeMesh(
        'chair_throw_blanket_top',
        makeRoundedBox(L.armW + 0.042 * S, 0.028 * S, 0.28 * S, 0.012 * S, 2, 2.2),
        matFabric
    );
    throwTop.position.set(L.chairW * 0.5 - L.armW * 0.5, L.armTopY + 0.022 * S, 0.07 * S);
    throwTop.rotation.y = 0.04;
    const throwDrape = makeMesh(
        'chair_throw_blanket_drape',
        makeSubdividedSheet(0.26 * S, 0.24 * S, 0.018 * S, {
            segX: 8, segY: 8, topWidthRatio: 1.0, bottomWidthRatio: 1.06,
            pleatAmp: 0.008 * S, pleatCount: 3, centered: false
        }),
        matFabric
    );
    throwDrape.rotation.y = Math.PI * 0.5;
    throwDrape.position.set(L.chairW * 0.5 + 0.014 * S, L.armTopY + 0.014 * S, 0.07 * S);
    animGroup.add(throwTop, throwDrape);

    const caddyX = -L.chairW * 0.5 - 0.022 * S;
    const bookCaddy = markNamedPart(makeMesh(
        'chair_side_book_caddy',
        makeRecessedPanel(0.058 * S, 0.19 * S, 0.24 * S, 0.014 * S, 0.15 * S, 0.006 * S, { upAxis: '+y' }),
        matLeather
    ));
    bookCaddy.position.set(caddyX, L.apronTopY + 0.125 * S, 0.04 * S);
    const sideBookCover = makeMesh('chair_caddy_book_cover', makeRoundedBox(0.032 * S, 0.185 * S, 0.145 * S, 0.005 * S, 1, 2.5), matBook);
    sideBookCover.position.set(caddyX, L.apronTopY + 0.165 * S, 0.045 * S);
    sideBookCover.rotation.set(0.07, 0.0, 0.04);
    const sideBookPages = makeMesh('chair_caddy_book_pages', makeRoundedBox(0.024 * S, 0.174 * S, 0.136 * S, 0.003 * S, 1, 2.6), matPages);
    sideBookPages.position.set(caddyX - 0.002 * S, L.apronTopY + 0.168 * S, 0.049 * S);
    sideBookPages.rotation.set(0.07, 0.0, 0.04);
    animGroup.add(bookCaddy, sideBookCover, sideBookPages);

    // 7. Optional Articulated Brass Library Reading Lamp (Structure Knob)
    if (hasReadingLamp) {
        const lampBaseX = -L.chairW * 0.5 + 0.035 * S;
        const lampBaseY = L.armTopY - 0.02 * S;
        const lampBaseZ = -L.chairD * 0.5 + 0.12 * S;

        const lampClamp = markNamedPart(makeMesh(
            'chair_lamp_mount',
            bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.068 * S, 0.064 * S, 0.012 * S, 2, 2.5)),
            matBrass
        ));
        lampClamp.position.set(lampBaseX, lampBaseY, lampBaseZ);
        animGroup.add(lampClamp);

        const stemPts = [
            [lampBaseX, lampBaseY + 0.02 * S, lampBaseZ],
            [lampBaseX - 0.035 * S, lampBaseY + 0.28 * S, lampBaseZ - 0.03 * S],
            [lampBaseX - 0.02 * S, lampBaseY + 0.52 * S, lampBaseZ + 0.04 * S],
            [lampBaseX + 0.10 * S, lampBaseY + 0.59 * S, lampBaseZ + 0.20 * S]
        ];
        const lampStem = makeMesh('chair_lamp_stem', makeTaperedTube(stemPts, [0.014 * S, 0.011 * S, 0.010 * S, 0.009 * S], 18, 10), matBrass);
        animGroup.add(lampStem);

        const headPos = stemPts[3];
        const lampPivot = markNamedPart(mountPivotAtLocal('lamp_head_pivot', animGroup, headPos, {
            role: 'lamp_aim', kind: 'rigid_pivot', order: 'YXZ', axes: ['x', 'y'],
            limitsDeg: { x: [-35, 35], y: [-45, 45] }
        }));
        const lampOff = makeOffsetGroup(lampPivot, 'lamp_head_offset', { rot: [0.32, 0.22, -0.18] });

        const knuckle = makeMesh('chair_lamp_knuckle', new THREE.SphereGeometry(0.018 * S, 10, 8), matBrass);
        const shadeGeo = makeLatheProfile([
            [0.024 * S, 0.01 * S], [0.095 * S, -0.095 * S], [0.086 * S, -0.095 * S], [0.018 * S, 0.002 * S]
        ], 16);
        const shade = markNamedPart(makeMesh('chair_lamp_shade', shadeGeo, matShade));
        const rBulb = 0.026 * S;
        const bulb = makeMesh('chair_lamp_bulb', new THREE.SphereGeometry(rBulb, 10, 8), matGlow, false);
        bulb.position.set(0, -0.048 * S, 0);
        lampOff.add(knuckle, shade, bulb);
        shadeGeo.dispose();
    }

    // 8. Standard Sockets & Analytical Colliders
    addSocket('seat_point', animGroup, [0, L.seatY, 0.04 * S], [0, 0, 0], { accepts: ['character_rider', 'prop_small'] });
    addSocket('interior_socket', drawerOff, [0, 0.008 * S, -L.drawerD * 0.45], [0, 0, 0], { accepts: ['pickup', 'prop_small', 'tome'] });
    addSocket('armrest_r_slot', animGroup, [-L.chairW * 0.5 + L.armW * 0.5, L.armTopY + 0.022 * S, 0.16 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addCollider({
        name: 'col_chair_base', type: 'box', parentNode: animGroup,
        center: [0, L.armTopY * 0.5, 0],
        halfExtents: [L.chairW * 0.52, L.armTopY * 0.5, L.chairD * 0.5],
        layer: 'prop'
    });
    addCollider({
        name: 'col_chair_back', type: 'box', parentNode: animGroup,
        center: [0, L.backPivotY + L.backH * 0.5, L.backPivotZ - 0.02 * S],
        halfExtents: [L.chairW * 0.5, L.backH * 0.52, 0.12 * S],
        rot: [-0.17, 0, 0],
        layer: 'prop'
    });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}