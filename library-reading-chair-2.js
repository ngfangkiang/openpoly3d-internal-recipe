// Asset: library_reading_chair | Pack: interior | OpenPoly3D V1.0 Recipe
// Archetype: ergonomic_furniture (seating_lounge) | Rig: hinge_mechanism
// Features: Wingback tufted upholstery, under-seat sliding book drawer, side book rack, articulated brass reading lamp
export const meta = {
    id: 'library_reading_chair',
    name: 'Library Reading Chair',
    pack: 'interior',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.65, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['seating_chair', 'openable_drawer', 'reading_lamp'],
    sceneTags: ['chair', 'library', 'reading', 'wingback', 'furniture', 'interior', 'wood', 'leather', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'oxford_leather', options: ['oxford_leather', 'emerald_velvet', 'walnut_linen'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        seatWidth: { type: 'number', group: 'proportion', default: 0.78, min: 0.66, max: 0.94, step: 0.04 },
        hasReadingLamp: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Oxford Leather Wingback', values: { colorway: 'oxford_leather', accentColor: '', seatWidth: 0.78, hasReadingLamp: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Linen Reader', values: { colorway: 'walnut_linen', accentColor: '', seatWidth: 0.66, hasReadingLamp: false, openAmount: 0.0, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Grand Emerald Study', values: { colorway: 'emerald_velvet', accentColor: '', seatWidth: 0.94, hasReadingLamp: true, openAmount: 0.8, nightMode: false, scale: 1.12 } },
        night_or_state: { label: 'Late Night Reading', values: { colorway: 'oxford_leather', accentColor: '#FF9E2C', seatWidth: 0.82, hasReadingLamp: true, openAmount: 0.4, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Classic Lounge No Lamp', values: { colorway: 'emerald_velvet', accentColor: '#00E5FF', seatWidth: 0.86, hasReadingLamp: false, openAmount: 0.2, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['library_oak_bookshelf', 'library_study_desk', 'library_reading_lamp', 'library_rolling_ladder'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, mountOnBounds,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile,
        makeTaperedTube, makeSubdividedSheet, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['oxford_leather', 'emerald_velvet', 'walnut_linen'], 'oxford_leather');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const seatWidth = clamp(options.seatWidth, 0.66, 0.94, 0.78);
    const hasReadingLamp = options.hasReadingLamp !== undefined ? Boolean(options.hasReadingLamp) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, seatWidth, hasReadingLamp, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        oxford_leather: {
            upholstery: '#6E3524', wood: '#6B4226', brass: '#D4A24C',
            throwCloth: '#C93B4B', shade: '#24583B', bookA: '#2F5D8A', bookB: '#8C333B',
            pages: '#F2E5C9', glow: '#FF9E2C', micro: 'leather'
        },
        emerald_velvet: {
            upholstery: '#235947', wood: '#593720', brass: '#DCAD56',
            throwCloth: '#D9A74A', shade: '#1E3C5C', bookA: '#7A3548', bookB: '#3B6E52',
            pages: '#F4EBD6', glow: '#FFD27A', micro: 'cloth_fold'
        },
        walnut_linen: {
            upholstery: '#C4B39A', wood: '#875832', brass: '#B89B62',
            throwCloth: '#3B5C78', shade: '#3A4652', bookA: '#9C4A36', bookB: '#4B6B4D',
            pages: '#F6EFE0', glow: '#FFE4A3', micro: 'cloth_fold'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.oxford_leather;
    const glowHex = resolveHex(accentColor, pal.glow);

    const chairW = seatWidth * S;
    const chairD = 0.76 * S;
    const legH = 0.21 * S;
    const apronH = 0.145 * S;
    const apronY = legH + apronH * 0.5;
    const cushionH = 0.115 * S;
    const seatTopY = legH + apronH + cushionH - 0.010 * S;
    const armThick = 0.095 * S;
    const seatInnerW = chairW - armThick * 2 + 0.02 * S;
    const seatInnerD = chairD - 0.14 * S;
    const armTopY = seatTopY + 0.21 * S;
    const backTopY = 1.12 * S;
    const backZ = -chairD * 0.5 + 0.09 * S;
    const drawerW = seatInnerW - 0.08 * S;
    const drawerH = apronH - 0.032 * S;
    const drawerD = chairD - 0.20 * S;

    const L = strictLayout({
        S, chairW, chairD, legH, apronH, apronY, cushionH, seatTopY,
        armThick, seatInnerW, seatInnerD, armTopY, backTopY, backZ,
        drawerW, drawerH, drawerD, drawerStroke: 0.28 * S,
        legInsetX: chairW * 0.5 - 0.065 * S,
        legInsetZ: chairD * 0.5 - 0.075 * S,
        smooth: roleProfile.smoothness || 2.35
    });

    const matUpholstery = makeMat('mat_chair_upholstery', 'primary_surface', {
        color: pal.upholstery, roughness: colorway === 'oxford_leather' ? 0.72 : 0.84, metalness: 0.02,
        microKind: pal.micro, weathering: 'subtle'
    });
    const matWood = makeMat('mat_chair_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.68, metalness: 0.03, weathering: 'subtle'
    });
    const matBrass = makeMat('mat_chair_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matThrow = makeMat('mat_chair_throw', 'cloth_accent', {
        color: pal.throwCloth, roughness: 0.88, metalness: 0.01, microKind: 'cloth_fold'
    });
    const matShade = makeMat('mat_lamp_shade', 'secondary_trim', {
        color: pal.shade, roughness: 0.28, metalness: 0.14, clearcoat: 0.35, clearcoatRoughness: 0.22
    });
    const matBookA = makeMat('mat_book_a', 'secondary_trim', {
        color: pal.bookA, roughness: 0.78, metalness: 0.02, microKind: 'leather'
    });
    const matBookB = makeMat('mat_book_b', 'cloth_accent', {
        color: pal.bookB, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matPages = makeMat('mat_book_pages', 'secondary_trim', {
        color: pal.pages, roughness: 0.90, metalness: 0.01
    });
    const matGlow = makeMat('mat_lamp_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.25,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const plaqueDecalMat = makeCanvasDecal('decal_ex_libris', (ctx, w, h) => {
        ctx.fillStyle = '#2B2016';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = Math.max(4, w * 0.025);
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = '#F5DFA8';
        ctx.font = `bold ${Math.round(h * 0.34)}px Georgia, serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('EX LIBRIS · 04', w * 0.5, h * 0.52, w * 0.82);
    }, { width: 256, height: 96, roughness: 0.32, metalness: 0.42, transparent: false });

    const rearPlateDecalMat = makeCanvasDecal('decal_reading_room', (ctx, w, h) => {
        ctx.fillStyle = '#231B14';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = Math.max(4, w * 0.022);
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = '#F2D694';
        ctx.font = `bold ${Math.round(h * 0.32)}px Georgia, serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('READING ROOM', w * 0.5, h * 0.52, w * 0.84);
    }, { width: 256, height: 96, roughness: 0.34, metalness: 0.44, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.oxford_leather;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_chair_upholstery) matByName.mat_chair_upholstery.color.set(p.upholstery);
        if (matByName.mat_chair_wood) matByName.mat_chair_wood.color.set(p.wood);
        if (matByName.mat_chair_brass) matByName.mat_chair_brass.color.set(p.brass);
        if (matByName.mat_chair_throw) matByName.mat_chair_throw.color.set(p.throwCloth);
        if (matByName.mat_lamp_shade) matByName.mat_lamp_shade.color.set(p.shade);
        if (matByName.mat_book_a) matByName.mat_book_a.color.set(p.bookA);
        if (matByName.mat_book_b) matByName.mat_book_b.color.set(p.bookB);
        if (matByName.mat_lamp_glow) {
            matByName.mat_lamp_glow.color.set(g);
            setDayEmissive(matByName.mat_lamp_glow, g, 0.25);
            setNightEmissive(matByName.mat_lamp_glow, g, 1.55);
        }
    });

    // 1. Turned Walnut Legs, Brass Ferrules & Continuous Stretcher Frame
    const legGeo = makeLatheProfile([
        [0, 0], [0.017 * S, 0], [0.021 * S, 0.045 * S], [0.018 * S, 0.075 * S],
        [0.030 * S, 0.145 * S], [0.024 * S, 0.185 * S], [0.032 * S, L.legH + 0.025 * S], [0, L.legH + 0.025 * S]
    ], 12);
    const ferruleGeo = makeLatheProfile([
        [0, 0], [0.019 * S, 0], [0.023 * S, 0.048 * S], [0.019 * S, 0.052 * S], [0, 0.052 * S]
    ], 12);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const lx = sx * L.legInsetX;
            const lz = sz * L.legInsetZ;
            const leg = markNamedPart(makeMesh(`chair_leg_${tag}`, legGeo, matWood));
            leg.position.set(lx, 0, lz);
            const fer = makeMesh(`chair_ferrule_${tag}`, ferruleGeo, matBrass);
            fer.position.set(lx, 0, lz);
            animGroup.add(leg, fer);
        }
        makeStrutBetween(
            `chair_stretcher_side_${sx > 0 ? 'l' : 'r'}`,
            [sx * L.legInsetX, 0.105 * S, -L.legInsetZ],
            [sx * L.legInsetX, 0.105 * S, L.legInsetZ],
            0.013 * S, matWood, { parent: animGroup, embed: 0.015 * S }
        );
    }
    makeStrutBetween(
        'chair_stretcher_rear',
        [-L.legInsetX, 0.105 * S, -L.legInsetZ],
        [L.legInsetX, 0.105 * S, -L.legInsetZ],
        0.013 * S, matWood, { parent: animGroup, embed: 0.015 * S }
    );
    makeStrutBetween(
        'chair_stretcher_mid',
        [-L.legInsetX, 0.118 * S, 0.02 * S],
        [L.legInsetX, 0.118 * S, 0.02 * S],
        0.011 * S, matWood, { parent: animGroup, embed: 0.015 * S }
    );
    legGeo.dispose();
    ferruleGeo.dispose();

    // 2. Continuous Structural Apron Frame & Under-Seat Cavity
    const apronDeck = markNamedPart(makeMesh('chair_apron_floor', makeRoundedBox(L.chairW - 0.05 * S, 0.024 * S, L.chairD - 0.06 * S, 0.008 * S, 2, 2.5), matWood));
    apronDeck.position.set(0, L.legH + 0.012 * S, 0);
    const apronRear = makeMesh('chair_apron_rear', makeRoundedBox(L.chairW - 0.05 * S, L.apronH, 0.036 * S, 0.008 * S, 2, 2.5), matWood);
    apronRear.position.set(0, L.apronY, -L.chairD * 0.5 + 0.048 * S);
    const apronTopRail = makeMesh('chair_apron_front_rail', makeRoundedBox(L.chairW - 0.05 * S, 0.028 * S, 0.040 * S, 0.008 * S, 2, 2.5), matWood);
    apronTopRail.position.set(0, L.legH + L.apronH - 0.010 * S, L.chairD * 0.5 - 0.048 * S);
    animGroup.add(apronDeck, apronRear, apronTopRail);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const sideApron = makeMesh(`chair_apron_side_${tag}`, makeRoundedBox(0.042 * S, L.apronH, L.chairD - 0.06 * S, 0.009 * S, 2, 2.5), matWood);
        sideApron.position.set(sgn * (L.chairW * 0.5 - 0.045 * S), L.apronY, 0);
        const cornerBlock = makeMesh(`chair_front_stiles_${tag}`, makeRoundedBox(0.055 * S, L.apronH, 0.055 * S, 0.010 * S, 2, 2.5), matWood);
        cornerBlock.position.set(sgn * (L.chairW * 0.5 - 0.055 * S), L.apronY, L.chairD * 0.5 - 0.058 * S);
        animGroup.add(sideApron, cornerBlock);
    }

    // 3. Under-Seat Sliding Book Drawer (Prismatic Slide Joint)
    const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_book_pivot', animGroup, [0, L.apronY - 0.006 * S, L.chairD * 0.5 - 0.042 * S], {
        role: 'drawer_slide', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [0, L.drawerStroke] }, defaultOpenRatio: openAmount
    }));
    const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_book_offset', { pos: [0, 0, openAmount * L.drawerStroke] });
    const drawerBox = markNamedPart(makeMesh(
        'chair_drawer_box',
        makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.020 * S, L.drawerH * 0.76, 0.005 * S, { upAxis: '+y' }),
        matWood
    ));
    drawerBox.position.set(0, 0, -L.drawerD * 0.5);
    const drawerFront = makeMesh(
        'chair_drawer_front',
        bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.018 * S, L.drawerH + 0.008 * S, 0.024 * S, 0.007 * S, 2, 2.5)),
        matWood
    );
    drawerFront.position.set(0, 0, 0.008 * S);
    const drawerPull = makeMesh(
        'chair_drawer_pull',
        bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.026 * S, 0.022 * S, 0.008 * S, 2, 2.4)),
        matBrass
    );
    drawerPull.position.set(0, -0.008 * S, 0.026 * S);
    const drawerLabelFrame = makeMesh('chair_drawer_label_frame', makeRoundedBox(0.125 * S, 0.036 * S, 0.008 * S, 0.003 * S, 1, 2.6), matBrass);
    drawerLabelFrame.position.set(0, 0.026 * S, 0.022 * S);
    drawerOff.add(drawerBox, drawerFront, drawerPull, drawerLabelFrame);
    mountSurfaceDecal('chair_drawer_plaque', drawerLabelFrame, plaqueDecalMat, [0.108 * S, 0.028 * S], {
        face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: drawerOff
    });

    // Tucked Leather Journal inside Drawer
    const journalCover = makeMesh('drawer_journal_cover', makeRoundedBox(0.19 * S, 0.034 * S, 0.25 * S, 0.006 * S, 2, 2.5), matBookA);
    journalCover.position.set(-0.04 * S, -0.018 * S, -L.drawerD * 0.42);
    journalCover.rotation.y = 0.08;
    const journalPages = makeMesh('drawer_journal_pages', makeRoundedBox(0.175 * S, 0.024 * S, 0.235 * S, 0.003 * S, 1, 2.6), matPages);
    journalPages.position.set(-0.032 * S, -0.018 * S, -L.drawerD * 0.42);
    journalPages.rotation.y = 0.08;
    drawerOff.add(journalCover, journalPages);

    // 4. Plump Sculpted Seat Cushion & Piping
    const seatCushion = markNamedPart(makeMesh(
        'chair_seat_cushion',
        makeRoundedBox(L.seatInnerW, L.cushionH, L.seatInnerD, 0.046 * S, 3, 2.2),
        matUpholstery
    ));
    seatCushion.position.set(0, L.seatTopY - L.cushionH * 0.5, 0.03 * S);
    animGroup.add(seatCushion);

    const weltPts = [
        [-L.seatInnerW * 0.46, L.seatTopY - 0.018 * S, L.seatInnerD * 0.46 + 0.03 * S],
        [L.seatInnerW * 0.46, L.seatTopY - 0.018 * S, L.seatInnerD * 0.46 + 0.03 * S],
        [L.seatInnerW * 0.46, L.seatTopY - 0.018 * S, -L.seatInnerD * 0.40 + 0.03 * S],
        [-L.seatInnerW * 0.46, L.seatTopY - 0.018 * S, -L.seatInnerD * 0.40 + 0.03 * S]
    ];
    const seatWelt = makeMesh('chair_seat_piping', makeTaperedTube(weltPts, 0.009 * S, 24, 8, { closed: true }), matBrass);
    animGroup.add(seatWelt);

    // Cozy Lumbar Pillow with subtle organic tilt
    const lumbarPillow = markNamedPart(makeMesh(
        'chair_lumbar_pillow',
        makeRoundedBox(L.seatInnerW * 0.62, 0.21 * S, 0.11 * S, 0.048 * S, 3, 2.15),
        matThrow
    ));
    lumbarPillow.position.set(0.02 * S, L.seatTopY + 0.105 * S, L.backZ + 0.135 * S);
    lumbarPillow.rotation.set(-0.22, -0.05, 0.04);
    animGroup.add(lumbarPillow);

    // 5. High Wingback Backrest, Button Tufting & Detailed Rear Wainscoting (-Z)
    const backH = L.backTopY - (L.legH + L.apronH);
    const backCenterY = L.legH + L.apronH + backH * 0.5;
    const backCore = markNamedPart(makeMesh(
        'chair_back_cushion',
        makeRoundedBox(L.chairW - 0.08 * S, backH, 0.135 * S, 0.044 * S, 3, 2.25, 0.94),
        matUpholstery
    ));
    backCore.position.set(0, backCenterY, L.backZ);
    backCore.rotation.x = -0.11;
    animGroup.add(backCore);

    const crownCrest = makeMesh(
        'chair_crown_crest',
        bakeConvexEdgeHighlight(makeRoundedBox(L.chairW - 0.12 * S, 0.068 * S, 0.125 * S, 0.028 * S, 2, 2.2)),
        matWood
    );
    crownCrest.position.set(0, L.backTopY + 0.012 * S, L.backZ - 0.042 * S);
    crownCrest.rotation.x = -0.11;
    animGroup.add(crownCrest);

    // 6 Chunky Brass/Leather Tuft Buttons on Front Backrest
    const tuftGeo = makeLatheProfile([[0, 0], [0.015 * S, 0], [0.016 * S, 0.008 * S], [0.010 * S, 0.014 * S], [0, 0.016 * S]], 10);
    const tuftRows = [
        { y: L.seatTopY + 0.26 * S, xs: [-0.14 * S, 0, 0.14 * S] },
        { y: L.seatTopY + 0.44 * S, xs: [-0.16 * S, 0, 0.16 * S] }
    ];
    let tuftIdx = 0;
    for (const row of tuftRows) {
        const dz = (row.y - backCenterY) * Math.sin(-0.11);
        for (const tx of row.xs) {
            tuftIdx += 1;
            const tuft = makeMesh(`chair_tuft_btn_${tuftIdx}`, tuftGeo, matBrass);
            tuft.position.set(tx, row.y, L.backZ + 0.060 * S + dz);
            tuft.rotation.x = Math.PI * 0.5 - 0.11;
            animGroup.add(tuft);
        }
    }
    tuftGeo.dispose();

    // Detailed Back 3/4 Wainscoting Panel, Grab Handle & Brass Room Plate (-Z)
    const rearPanelH = backH - 0.12 * S;
    const rearPanel = markNamedPart(makeMesh(
        'chair_rear_wainscot',
        makeRecessedPanel(L.chairW - 0.15 * S, rearPanelH, 0.036 * S, 0.042 * S, 0.018 * S, 0.007 * S),
        matWood
    ));
    rearPanel.rotation.set(0.11, Math.PI, 0);
    rearPanel.position.set(0, backCenterY - 0.01 * S, L.backZ - 0.070 * S);
    animGroup.add(rearPanel);

    const rearHandle = makeMesh(
        'chair_rear_handle',
        bakeConvexEdgeHighlight(makeRoundedBox(0.22 * S, 0.022 * S, 0.038 * S, 0.008 * S, 2, 2.5)),
        matBrass
    );
    rearHandle.position.set(0, L.backTopY - 0.11 * S, L.backZ - 0.112 * S);
    animGroup.add(rearHandle);

    const rearPlate = makeMesh('chair_rear_plate_frame', makeRoundedBox(0.17 * S, 0.056 * S, 0.010 * S, 0.003 * S, 1, 2.6), matBrass);
    mountOnBounds(rearPlate, rearPanel, '-z', 0.002 * S, [0, 0.06 * S, 0], animGroup);
    mountSurfaceDecal('chair_rear_plate_decal', rearPlate, rearPlateDecalMat, [0.152 * S, 0.044 * S], {
        face: '-z', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: animGroup
    });

    // 6. Sculpted Wingback Ears, Rolled Armrests & Turned Front Arm Posts
    const wingPts = [
        [0.0, 0.0], [0.16 * S, 0.02 * S], [0.22 * S, 0.14 * S],
        [0.20 * S, 0.34 * S], [0.14 * S, 0.48 * S], [0.0, 0.50 * S]
    ];
    const wingGeo = makeBeveledExtrude(wingPts, 0.068 * S, 0.018 * S, { axis: 'x', cornerRadius: 0.032 * S, bevelSegments: 2 });
    const armPostGeo = makeLatheProfile([
        [0, 0], [0.026 * S, 0], [0.020 * S, 0.06 * S], [0.028 * S, 0.16 * S],
        [0.022 * S, 0.25 * S], [0.030 * S, 0.30 * S], [0, 0.30 * S]
    ], 10);
    const armScrollGeo = makeLatheProfile([
        [0, 0], [0.052 * S, 0], [0.056 * S, 0.022 * S], [0.046 * S, 0.034 * S], [0, 0.034 * S]
    ], 12);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const armX = sgn * (L.chairW * 0.5 - L.armThick * 0.5);

        const wing = markNamedPart(makeMesh(`chair_wing_${tag}`, wingGeo, matUpholstery));
        wing.position.set(armX, L.armTopY - 0.04 * S, L.backZ - 0.01 * S);
        wing.rotation.y = sgn * 0.16;

        const armSide = makeMesh(`chair_arm_panel_${tag}`, makeRoundedBox(L.armThick * 0.84, L.armTopY - (L.legH + L.apronH), L.chairD - 0.14 * S, 0.020 * S, 2, 2.35), matUpholstery);
        armSide.position.set(armX, (L.armTopY + L.legH + L.apronH) * 0.5, 0.01 * S);

        const armRoll = markNamedPart(makeMesh(`chair_arm_roll_${tag}`, makeRoundedBox(L.armThick * 1.15, 0.092 * S, L.chairD - 0.10 * S, 0.042 * S, 3, 2.2), matUpholstery));
        armRoll.position.set(armX, L.armTopY, 0.02 * S);

        const armFrontCap = makeMesh(`chair_arm_scroll_${tag}`, armScrollGeo, matWood);
        armFrontCap.position.set(armX, L.armTopY, L.chairD * 0.5 - 0.045 * S);
        armFrontCap.rotation.x = Math.PI * 0.5;

        const armPost = makeMesh(`chair_arm_post_${tag}`, armPostGeo, matWood);
        armPost.position.set(armX, L.legH + L.apronH - 0.015 * S, L.chairD * 0.5 - 0.068 * S);

        const rearStile = makeMesh(`chair_rear_stile_${tag}`, makeRoundedBox(0.046 * S, backH + 0.06 * S, 0.048 * S, 0.012 * S, 2, 2.4), matWood);
        rearStile.position.set(sgn * (L.chairW * 0.5 - 0.050 * S), backCenterY, L.backZ - 0.056 * S);
        rearStile.rotation.x = -0.11;

        animGroup.add(wing, armSide, armRoll, armFrontCap, armPost, rearStile);
    }
    wingGeo.dispose();
    armPostGeo.dispose();
    armScrollGeo.dispose();

    // 7. Hero Asymmetry: Draped Reading Throw & Right-Side Built-in Book Rack (-X)
    const throwSheet = markNamedPart(makeMesh(
        'chair_throw_blanket',
        makeSubdividedSheet(0.24 * S, 0.34 * S, 0.016 * S, { segX: 8, segY: 8, curveZ: 0.05 * S, pleatAmp: 0.008 * S, pleatCount: 3, centered: false }),
        matThrow
    ));
    throwSheet.position.set(-(L.chairW * 0.5 + 0.006 * S), L.armTopY + 0.028 * S, 0.06 * S);
    throwSheet.rotation.set(0.04, -Math.PI * 0.5, 0.10);
    const throwTopFold = makeMesh('chair_throw_top_fold', makeRoundedBox(0.115 * S, 0.022 * S, 0.24 * S, 0.010 * S, 2, 2.2), matThrow);
    throwTopFold.position.set(-(L.chairW * 0.5 - L.armThick * 0.5), L.armTopY + 0.046 * S, 0.06 * S);
    animGroup.add(throwSheet, throwTopFold);

    // Side Magazine/Book Rack Pocket on Right Apron (-X)
    const rackX = -(L.chairW * 0.5 + 0.036 * S);
    const rackFloor = makeMesh('chair_book_rack_floor', makeRoundedBox(0.088 * S, 0.018 * S, 0.32 * S, 0.006 * S, 2, 2.5), matWood);
    rackFloor.position.set(rackX, L.legH + 0.04 * S, -0.02 * S);
    const rackOuter = makeMesh('chair_book_rack_outer', makeRoundedBox(0.018 * S, 0.16 * S, 0.32 * S, 0.006 * S, 2, 2.5), matWood);
    rackOuter.position.set(rackX - 0.040 * S, L.legH + 0.115 * S, -0.02 * S);
    const rackRailBrass = makeMesh('chair_book_rack_rail', makeRoundedBox(0.014 * S, 0.016 * S, 0.33 * S, 0.005 * S, 1, 2.6), matBrass);
    rackRailBrass.position.set(rackX - 0.040 * S, L.legH + 0.21 * S, -0.02 * S);
    animGroup.add(rackFloor, rackOuter, rackRailBrass);
    for (const bz of [-0.15 * S, 0.11 * S]) {
        makeStrutBetween(`chair_book_rack_stay_${bz > 0 ? 'f' : 'b'}`, [rackX + 0.03 * S, L.legH + 0.18 * S, bz], [rackX - 0.04 * S, L.legH + 0.21 * S, bz], 0.008 * S, matBrass, { parent: animGroup, embed: 0.012 * S });
    }

    const tiltA = (rand() - 0.5) * 0.05;
    const tiltB = (rand() - 0.5) * 0.05;
    const rackBookA = makeMesh('chair_rack_book_a', makeRoundedBox(0.032 * S, 0.22 * S, 0.16 * S, 0.005 * S, 2, 2.5), matBookB);
    rackBookA.position.set(rackX - 0.008 * S, L.legH + 0.155 * S, -0.06 * S);
    rackBookA.rotation.set(0.05 + tiltA, 0, 0.06);
    const rackBookB = makeMesh('chair_rack_book_b', makeRoundedBox(0.026 * S, 0.19 * S, 0.14 * S, 0.004 * S, 2, 2.5), matBookA);
    rackBookB.position.set(rackX + 0.014 * S, L.legH + 0.140 * S, 0.04 * S);
    rackBookB.rotation.set(-0.04 + tiltB, 0, -0.04);
    animGroup.add(rackBookA, rackBookB);

    // 8. Articulated Brass Reading Lamp (Structure Knob: hasReadingLamp)
    if (hasReadingLamp) {
        const mountX = L.chairW * 0.5 - 0.032 * S;
        const mountY = L.armTopY + 0.18 * S;
        const mountZ = L.backZ - 0.04 * S;

        const lampClamp = markNamedPart(makeMesh('lamp_mount_clamp', makeRoundedBox(0.058 * S, 0.068 * S, 0.064 * S, 0.012 * S, 2, 2.5), matBrass));
        lampClamp.position.set(mountX, mountY, mountZ);
        animGroup.add(lampClamp);

        const stemPts = [
            [mountX, mountY, mountZ],
            [mountX + 0.06 * S, mountY + 0.20 * S, mountZ - 0.02 * S],
            [mountX + 0.07 * S, L.backTopY + 0.16 * S, mountZ + 0.03 * S],
            [mountX - 0.04 * S, L.backTopY + 0.21 * S, mountZ + 0.16 * S],
            [mountX - 0.10 * S, L.backTopY + 0.15 * S, mountZ + 0.24 * S]
        ];
        const lampStem = markNamedPart(makeMesh('lamp_gooseneck_stem', makeTaperedTube(stemPts, [0.013 * S, 0.011 * S, 0.010 * S, 0.009 * S, 0.009 * S], 20, 10), matBrass));
        animGroup.add(lampStem);

        const headOrigin = stemPts[stemPts.length - 1];
        const lampHeadPivot = markNamedPart(mountPivotAtLocal('lamp_head_pivot', animGroup, headOrigin, {
            role: 'lamp_tilt', kind: 'rigid_pivot', axes: ['x'],
            limitsDeg: { x: [-25, 30] }, defaultOpenRatio: openAmount
        }));
        const lampHeadOff = makeOffsetGroup(lampHeadPivot, 'lamp_head_offset', { rot: [0.22 + openAmount * 0.20, 0, -0.18] });

        const knuckle = makeMesh('lamp_knuckle', makeRoundedBox(0.030 * S, 0.030 * S, 0.030 * S, 0.010 * S, 2, 2.3), matBrass);
        const shadeGeo = makeLatheProfile([
            [0.018 * S, 0.010 * S], [0.038 * S, -0.010 * S], [0.095 * S, -0.105 * S],
            [0.086 * S, -0.108 * S], [0.030 * S, -0.018 * S], [0, -0.015 * S]
        ], 16);
        const lampShade = markNamedPart(makeMesh('lamp_bell_shade', shadeGeo, matShade));
        const lampFinial = makeMesh('lamp_finial', makeLatheProfile([[0, 0], [0.016 * S, 0.008 * S], [0.012 * S, 0.026 * S], [0, 0.034 * S]], 10), matBrass);
        lampFinial.position.set(0, 0.008 * S, 0);
        const lampBulb = makeMesh('lamp_emissive_bulb', new THREE.SphereGeometry(0.030 * S, 10, 8), matGlow, false);
        lampBulb.position.set(0, -0.068 * S, 0);
        lampHeadOff.add(knuckle, lampShade, lampFinial, lampBulb);
        shadeGeo.dispose();
    }

    // 9. Strongly-Bound Sockets & Analytical Physics Colliders
    addSocket('seat_point', animGroup, [0, L.seatTopY, 0.04 * S], [0, 0, 0], { accepts: ['character_rider', 'character_driver', 'prop_small'] });
    addSocket('interior_socket', drawerOff, [0, -0.012 * S, -L.drawerD * 0.45], [0, 0, 0], { accepts: ['pickup', 'prop_small', 'tome'] });
    addSocket('slot_1', animGroup, [rackX, L.legH + 0.16 * S, -0.02 * S], [0, -Math.PI * 0.5, 0], { accepts: ['tome', 'prop_small'] });

    addAutoCollider(animGroup, { name: 'col_chair_main', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider(drawerOff, { name: 'col_chair_drawer', type: 'box', parentNode: drawerOff, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}