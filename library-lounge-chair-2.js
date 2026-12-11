// Asset: library_lounge_chair | Pack: interior | OpenPoly3D V1.0 Recipe
// Archetype: ergonomic_furniture (seating_lounge) | Rig: hinge_mechanism
// Features: tufted wingback recliner, under-seat folio drawer, articulated brass reading lamp, leather book sling

export const meta = {
    id: 'library_lounge_chair',
    name: 'Library Lounge Chair',
    pack: 'interior',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.72, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['seating_lounge', 'reclining_backrest', 'openable_drawer', 'reading_lamp'],
    sceneTags: ['chair', 'lounge', 'library', 'furniture', 'interior', 'leather', 'wood', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'oxblood_walnut', options: ['oxblood_walnut', 'emerald_mahogany', 'cognac_oak'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        seatWidth: { type: 'number', group: 'proportion', default: 0.78, min: 0.66, max: 0.94, step: 0.04 },
        hasReadingLamp: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Oxblood Club Chair', values: { colorway: 'oxblood_walnut', accentColor: '', seatWidth: 0.78, hasReadingLamp: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Reading Nook', values: { colorway: 'cognac_oak', accentColor: '', seatWidth: 0.66, hasReadingLamp: false, openAmount: 0.0, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Grand Scholar Lounge', values: { colorway: 'emerald_mahogany', accentColor: '', seatWidth: 0.94, hasReadingLamp: true, openAmount: 0.8, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Midnight Study Lamp', values: { colorway: 'oxblood_walnut', accentColor: '#FF9E2C', seatWidth: 0.82, hasReadingLamp: true, openAmount: 0.4, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Wide Parlor Armchair', values: { colorway: 'emerald_mahogany', accentColor: '#FFD166', seatWidth: 0.86, hasReadingLamp: false, openAmount: 0.2, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['reading_side_table', 'library_bookshelf_tall', 'vintage_floor_globe', 'ottoman_footstool'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile,
        makeTaperedTube, makeStrutBetween, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['oxblood_walnut', 'emerald_mahogany', 'cognac_oak'], 'oxblood_walnut');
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
        oxblood_walnut: {
            leather: '#6B242B', pillow: '#E8D8BE', wood: '#5C3A21',
            brass: '#D4A24C', bronze: '#38322E', shade: '#2A6F4E',
            bookA: '#2B4A78', bookB: '#8C3B32', glow: '#FF9E2C'
        },
        emerald_mahogany: {
            leather: '#1F5442', pillow: '#D9B98B', wood: '#4D281D',
            brass: '#DFB15B', bronze: '#2E2B2A', shade: '#D49B42',
            bookA: '#6E2832', bookB: '#3A5874', glow: '#FFD166'
        },
        cognac_oak: {
            leather: '#9C5B32', pillow: '#3C5468', wood: '#8A5E36',
            brass: '#CFA052', bronze: '#3B3632', shade: '#2D6B59',
            bookA: '#4A5D3B', bookB: '#7A3E36', glow: '#FFB347'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.oxblood_walnut;
    const glowHex = resolveHex(accentColor, pal.glow);

    const seatW = seatWidth * S;
    const armW = 0.115 * S;
    const chairW = seatW + armW * 2;
    const seatD = 0.74 * S;
    const legH = 0.21 * S;
    const apronH = 0.13 * S;
    const cushionH = 0.13 * S;
    const seatBaseY = legH + apronH - 0.015 * S;
    const seatTopY = 0.45 * S;
    const armTopY = 0.65 * S;
    const backH = 0.64 * S;
    const backThick = 0.13 * S;
    const backHingeZ = -seatD * 0.5 + 0.10 * S;
    const drawerW = Math.min(seatW - 0.14 * S, 0.50 * S);
    const drawerH = 0.092 * S;
    const drawerD = 0.46 * S;
    const drawerStroke = 0.28 * S;

    const L = strictLayout({
        S, seatW, armW, chairW, seatD, legH, apronH, cushionH,
        seatBaseY, seatTopY, armTopY, backH, backThick, backHingeZ,
        drawerW, drawerH, drawerD, drawerStroke,
        baseReclineRad: 0.13, maxReclineRad: 0.30,
        smooth: roleProfile.smoothness || 2.35
    });

    const matLeather = makeMat('mat_chair_leather', 'primary_surface', {
        color: pal.leather, roughness: 0.68, metalness: 0.04,
        microKind: 'leather', weathering: 'subtle'
    });
    const matPillow = makeMat('mat_chair_velvet', 'cloth_accent', {
        color: pal.pillow, roughness: 0.86, metalness: 0.01,
        microKind: 'cloth_fold'
    });
    const matWood = makeMat('mat_chair_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.72, metalness: 0.02,
        microKind: 'wood', weathering: 'subtle'
    });
    const matBrass = makeMat('mat_chair_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.25, metalness: 0.56, hdrMetalness: 0.90
    });
    const matBronze = makeMat('mat_chair_bronze', 'secondary_trim', {
        color: pal.bronze, roughness: 0.38, metalness: 0.48, hdrMetalness: 0.82
    });
    const matShade = makeMat('mat_chair_shade', 'glass_clear', {
        color: pal.shade, roughness: 0.14, metalness: 0.12,
        transparent: true, opacity: 0.78, depthWrite: false
    });
    const matBookA = makeMat('mat_chair_book_a', 'secondary_trim', {
        color: pal.bookA, roughness: 0.82, metalness: 0.02, microKind: 'cloth'
    });
    const matBookB = makeMat('mat_chair_book_b', 'secondary_trim', {
        color: pal.bookB, roughness: 0.80, metalness: 0.02, microKind: 'leather'
    });
    const matPages = makeMat('mat_chair_pages', 'secondary_trim', {
        color: '#EFE4CC', roughness: 0.90, metalness: 0.0
    });
    const matGlow = makeMat('mat_chair_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.25,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    const matPlaque = makeCanvasDecal('mat_chair_plaque', (ctx, w, h) => {
        ctx.fillStyle = '#B8893A';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#4A3210';
        ctx.lineWidth = 8;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.strokeStyle = '#F2D388';
        ctx.lineWidth = 3;
        ctx.strokeRect(18, 18, w - 36, h - 36);
        ctx.fillStyle = '#2B1B08';
        ctx.font = 'bold 28px Georgia, serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('READING ROOM', w * 0.5, h * 0.38, w - 56);
        ctx.font = 'bold 20px Georgia, serif';
        ctx.fillText('EX LIBRIS · NO. 04', w * 0.5, h * 0.68, w - 56);
    }, { width: 256, height: 128, roughness: 0.28, metalness: 0.54, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.oxblood_walnut;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_chair_leather) matByName.mat_chair_leather.color.set(p.leather);
        if (matByName.mat_chair_velvet) matByName.mat_chair_velvet.color.set(p.pillow);
        if (matByName.mat_chair_wood) matByName.mat_chair_wood.color.set(p.wood);
        if (matByName.mat_chair_brass) matByName.mat_chair_brass.color.set(p.brass);
        if (matByName.mat_chair_shade) matByName.mat_chair_shade.color.set(p.shade);
        if (matByName.mat_chair_book_a) matByName.mat_chair_book_a.color.set(p.bookA);
        if (matByName.mat_chair_book_b) matByName.mat_chair_book_b.color.set(p.bookB);
        if (matByName.mat_chair_glow) {
            matByName.mat_chair_glow.color.set(g);
            setDayEmissive(matByName.mat_chair_glow, g, 0.25);
            setNightEmissive(matByName.mat_chair_glow, g, 1.65);
        }
    });

    // ---- 1. Turned Wood Legs, Brass Ferrules & Continuous Apron Frame ----
    const apronY = L.legH + L.apronH * 0.5 - 0.015 * S;
    const legSpanX = L.chairW * 0.5 - 0.085 * S;
    const legSpanZ = L.seatD * 0.5 - 0.085 * S;

    const legGeo = makeLatheProfile([
        [0, 0], [0.017 * S, 0], [0.021 * S, 0.045 * S], [0.028 * S, 0.10 * S],
        [0.023 * S, 0.135 * S], [0.032 * S, L.legH + 0.02 * S], [0, L.legH + 0.02 * S]
    ], 12);
    const ferruleGeo = makeLatheProfile([
        [0, 0], [0.0185 * S, 0], [0.0225 * S, 0.048 * S], [0, 0.048 * S]
    ], 12);

    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const lx = sx * legSpanX;
            const lz = sz * legSpanZ;
            const leg = markNamedPart(makeMesh(`chair_leg_${tag}`, legGeo, matWood));
            leg.position.set(lx, 0, lz);
            const fer = makeMesh(`chair_ferrule_${tag}`, ferruleGeo, matBrass);
            fer.position.set(lx, 0, lz);
            animGroup.add(leg, fer);
        }
        makeStrutBetween(
            `chair_stretcher_side_${sx > 0 ? 'l' : 'r'}`,
            [sx * legSpanX, 0.095 * S, -legSpanZ],
            [sx * legSpanX, 0.095 * S, legSpanZ],
            0.013 * S, matWood, { parent: animGroup, embed: 0.016 * S }
        );
    }
    makeStrutBetween(
        'chair_stretcher_cross',
        [-legSpanX, 0.095 * S, -0.02 * S],
        [legSpanX, 0.095 * S, -0.02 * S],
        0.014 * S, matWood, { parent: animGroup, embed: 0.016 * S }
    );
    legGeo.dispose();
    ferruleGeo.dispose();

    const baseDeck = markNamedPart(makeMesh('chair_seat_deck', makeRoundedBox(L.chairW - 0.04 * S, 0.032 * S, L.seatD - 0.04 * S, 0.010 * S, 2, L.smooth), matWood));
    baseDeck.position.set(0, L.seatBaseY, 0);
    animGroup.add(baseDeck);

    const apronBack = makeMesh('chair_apron_back', makeRecessedPanel(L.chairW - 0.08 * S, L.apronH, 0.038 * S, 0.020 * S, 0.014 * S, 0.005 * S, { upAxis: '-z' }), matWood);
    apronBack.position.set(0, apronY, -L.seatD * 0.5 + 0.045 * S);
    const apronBottom = makeMesh('chair_apron_bottom', makeRoundedBox(L.chairW - 0.08 * S, 0.022 * S, L.seatD - 0.10 * S, 0.006 * S, 1, 2.5), matWood);
    apronBottom.position.set(0, L.legH - 0.004 * S, -0.01 * S);
    animGroup.add(apronBack, apronBottom);

    const cheekW = Math.max(0.055 * S, (L.chairW - 0.08 * S - L.drawerW - 0.024 * S) * 0.5);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const apronSide = makeMesh(`chair_apron_side_${tag}`, makeRoundedBox(0.038 * S, L.apronH, L.seatD - 0.08 * S, 0.008 * S, 1, 2.5), matWood);
        apronSide.position.set(sgn * (L.chairW * 0.5 - 0.055 * S), apronY, 0);
        const frontCheek = makeMesh(`chair_apron_front_${tag}`, makeRoundedBox(cheekW, L.apronH, 0.036 * S, 0.007 * S, 1, 2.5), matWood);
        frontCheek.position.set(sgn * (L.drawerW * 0.5 + 0.012 * S + cheekW * 0.5), apronY, L.seatD * 0.5 - 0.048 * S);
        animGroup.add(apronSide, frontCheek);
    }

    // ---- 2. Under-Seat Prismatic Slide Folio Drawer ----
    const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_underseat_pivot', animGroup, [0, apronY - 0.006 * S, L.seatD * 0.5 - 0.04 * S], {
        role: 'drawer_slide', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [0, L.drawerStroke] }, defaultOpenRatio: openAmount
    }));
    const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_slide_offset', { pos: [0, 0, openAmount * L.drawerStroke] });
    const drawerBox = markNamedPart(makeMesh('chair_drawer_box', makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.018 * S, L.drawerH * 0.78, 0.005 * S, { upAxis: '+y' }), matWood));
    drawerBox.position.set(0, 0, -L.drawerD * 0.5);
    const drawerFront = makeMesh('chair_drawer_front', bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.016 * S, L.drawerH + 0.014 * S, 0.024 * S, 0.007 * S, 2, 2.4)), matWood);
    drawerFront.position.set(0, 0, 0.008 * S);
    const drawerPull = makeMesh('chair_drawer_pull', bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.024 * S, 0.022 * S, 0.008 * S, 2, 2.4)), matBrass);
    drawerPull.position.set(0, 0.004 * S, 0.026 * S);

    const folioCover = makeMesh('chair_drawer_folio', makeRoundedBox(0.22 * S, 0.032 * S, 0.28 * S, 0.006 * S, 2, 2.4), matBookA);
    folioCover.position.set(-0.04 * S, -0.012 * S, -L.drawerD * 0.48);
    folioCover.rotation.y = 0.06;
    const folioPages = makeMesh('chair_drawer_folio_pages', makeRoundedBox(0.205 * S, 0.022 * S, 0.265 * S, 0.003 * S, 1, 2.5), matPages);
    folioPages.position.set(-0.036 * S, -0.012 * S, -L.drawerD * 0.48);
    folioPages.rotation.y = 0.06;
    drawerOff.add(drawerBox, drawerFront, drawerPull, folioCover, folioPages);

    // ---- 3. Plump Tufted Seat Cushion, Piping & Sculpted Armrests ----
    const seatCushion = markNamedPart(makeMesh('chair_seat_cushion', makeRoundedBox(L.seatW + 0.02 * S, L.cushionH, L.seatD - 0.08 * S, 0.048 * S, 3, 2.2), matLeather));
    seatCushion.position.set(0, L.seatTopY - L.cushionH * 0.5, 0.03 * S);
    animGroup.add(seatCushion);

    const rPiping = 0.0075 * S;
    const pW = L.seatW * 0.5 - 0.018 * S;
    const pZf = L.seatD * 0.5 - 0.038 * S;
    const pZb = -L.seatD * 0.5 + 0.11 * S;
    const pY = L.seatTopY - 0.014 * S;
    const pipingGeo = makeTaperedTube([
        [-pW, pY, pZf], [pW, pY, pZf], [pW, pY, pZb], [-pW, pY, pZb]
    ], rPiping, 24, 6, { closed: true });
    animGroup.add(makeMesh('chair_seat_piping', pipingGeo, matPillow, false));

    const rButton = 0.012 * S;
    const btnGeo = makeLatheProfile([[0, 0], [rButton, 0.002 * S], [rButton * 0.88, 0.009 * S], [0, 0.012 * S]], 8);
    for (const bx of [-L.seatW * 0.24, 0, L.seatW * 0.24]) {
        for (const bz of [-0.08 * S, 0.12 * S]) {
            const btn = makeMesh(`chair_seat_tuft_${bx > 0 ? 'l' : bx < 0 ? 'r' : 'c'}_${bz > 0 ? 'f' : 'b'}`, btnGeo, matBrass, false);
            btn.position.set(bx, L.seatTopY - 0.004 * S, bz);
            animGroup.add(btn);
        }
    }

    const rStud = 0.007 * S;
    const studGeo = new THREE.SphereGeometry(rStud, 6, 5);
    const armWallH = L.armTopY - L.seatBaseY - 0.04 * S;
    const armRollGeo = makeLatheProfile([
        [0, 0], [0.056 * S, 0.01 * S], [0.062 * S, L.seatD * 0.45],
        [0.056 * S, L.seatD - 0.08 * S], [0, L.seatD - 0.07 * S]
    ], 12);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const ax = sgn * (L.seatW * 0.5 + L.armW * 0.5);
        const armWall = markNamedPart(makeMesh(`chair_arm_wall_${tag}`, makeRoundedBox(L.armW, armWallH, L.seatD - 0.07 * S, 0.026 * S, 2, 2.3), matLeather));
        armWall.position.set(ax, L.seatBaseY + armWallH * 0.5 - 0.005 * S, 0.01 * S);
        const armRoll = markNamedPart(makeMesh(`chair_arm_roll_${tag}`, armRollGeo, matLeather));
        armRoll.rotation.x = Math.PI * 0.5;
        armRoll.position.set(ax, L.armTopY - 0.032 * S, -L.seatD * 0.5 + 0.05 * S);
        const armCap = makeMesh(`chair_arm_wood_cap_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(L.armW + 0.012 * S, 0.032 * S, 0.042 * S, 0.010 * S, 2, 2.4)), matWood);
        armCap.position.set(ax, L.seatBaseY + 0.02 * S, L.seatD * 0.5 - 0.032 * S);
        animGroup.add(armWall, armRoll, armCap);

        for (let i = 0; i < 4; i++) {
            const stud = makeMesh(`chair_arm_stud_${tag}_${i}`, studGeo, matBrass, false);
            stud.position.set(ax, L.seatBaseY + 0.055 * S + i * 0.052 * S, L.seatD * 0.5 - 0.022 * S);
            animGroup.add(stud);
        }
    }
    armRollGeo.dispose();

    // ---- 4. Articulated Reclining Wingback Backrest + Back 3/4 Wainscoting ----
    const backrestPivot = markNamedPart(mountPivotAtLocal('backrest_pivot', animGroup, [0, L.seatBaseY + 0.04 * S, L.backHingeZ], {
        role: 'recline_hinge', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [-20, 0] }, defaultOpenRatio: openAmount
    }));
    const reclineAngle = -(L.baseReclineRad + openAmount * (L.maxReclineRad - L.baseReclineRad));
    const backrestOff = makeOffsetGroup(backrestPivot, 'backrest_recline_offset', { rot: [reclineAngle, 0, 0] });

    const backMain = markNamedPart(makeMesh('chair_backrest_main', makeRoundedBox(L.seatW + 0.05 * S, L.backH, L.backThick, 0.048 * S, 3, 2.2), matLeather));
    backMain.position.set(0, L.backH * 0.5, 0);
    const backCrest = markNamedPart(makeMesh('chair_backrest_crest', makeRoundedBox(L.seatW + 0.14 * S, 0.11 * S, L.backThick + 0.024 * S, 0.045 * S, 3, 2.2), matLeather));
    backCrest.position.set(0, L.backH - 0.03 * S, 0.012 * S);
    backrestOff.add(backMain, backCrest);

    const wingPts = [
        [0, 0.12 * S], [0.19 * S, 0.15 * S], [0.22 * S, 0.34 * S],
        [0.16 * S, 0.56 * S], [0.04 * S, L.backH - 0.02 * S], [-0.03 * S, L.backH - 0.04 * S],
        [-0.03 * S, 0.12 * S]
    ];
    const wingGeo = makeBeveledExtrude(wingPts, 0.072 * S, 0.018 * S, { axis: 'x', cornerRadius: 0.022 * S, cornerSegments: 3, bevelSegments: 2 });
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const wing = markNamedPart(makeMesh(`chair_wing_${tag}`, wingGeo, matLeather));
        wing.position.set(sgn * (L.seatW * 0.5 + 0.015 * S), 0.02 * S, 0.01 * S);
        backrestOff.add(wing);
    }
    wingGeo.dispose();

    const tuftCoords = [
        [-L.seatW * 0.22, L.backH * 0.34], [L.seatW * 0.22, L.backH * 0.34],
        [0, L.backH * 0.52],
        [-L.seatW * 0.22, L.backH * 0.70], [L.seatW * 0.22, L.backH * 0.70]
    ];
    for (let i = 0; i < tuftCoords.length; i++) {
        const [tx, ty] = tuftCoords[i];
        const bBtn = makeMesh(`chair_back_tuft_${i}`, btnGeo, matBrass, false);
        bBtn.rotation.x = Math.PI * 0.5;
        bBtn.position.set(tx, ty, L.backThick * 0.5 - 0.004 * S);
        backrestOff.add(bBtn);
    }
    btnGeo.dispose();

    const backWainscot = markNamedPart(makeMesh('chair_back_wainscot', makeRecessedPanel(L.seatW - 0.06 * S, L.backH - 0.14 * S, 0.028 * S, 0.032 * S, 0.014 * S, 0.006 * S, { upAxis: '-z' }), matWood));
    backWainscot.position.set(0, L.backH * 0.48, -L.backThick * 0.5 - 0.008 * S);
    const backCrestRail = makeMesh('chair_back_crest_rail', bakeConvexEdgeHighlight(makeRoundedBox(L.seatW * 0.56, 0.068 * S, 0.026 * S, 0.008 * S, 2, 2.4)), matWood);
    backCrestRail.position.set(0, L.backH - 0.075 * S, -L.backThick * 0.5 - 0.010 * S);
    backrestOff.add(backWainscot, backCrestRail);

    mountSurfaceDecal('chair_ex_libris_plaque', backCrestRail, matPlaque, [0.16 * S, 0.048 * S], {
        face: '-z', surfaceOffset: 0.0045, parent: backrestOff
    });

    for (const sgn of [-1, 1]) {
        const spineTrim = makeMesh(`chair_back_spine_trim_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.018 * S, L.backH - 0.16 * S, 0.016 * S, 0.005 * S, 1, 2.5), matBrass);
        spineTrim.position.set(sgn * (L.seatW * 0.5 - 0.022 * S), L.backH * 0.48, -L.backThick * 0.5 - 0.006 * S);
        backrestOff.add(spineTrim);
    }

    // Plump Lumbar Throw Pillow
    const pillow = markNamedPart(makeMesh('chair_lumbar_pillow', makeRoundedBox(L.seatW * 0.56, 0.21 * S, 0.11 * S, 0.042 * S, 3, 2.15), matPillow));
    pillow.position.set(0.015 * S, 0.16 * S, L.backThick * 0.5 + 0.048 * S);
    pillow.rotation.set(-0.18, (rand() - 0.5) * 0.06, -0.04);
    backrestOff.add(pillow);

    // ---- 5. Optional Articulated Brass Reading Lamp & Leather Book Sling ----
    if (hasReadingLamp) {
        const lampMountX = -(L.seatW * 0.5 + L.armW * 0.55);
        const lampMountZ = -L.seatD * 0.5 + 0.11 * S;
        const lampCollar = makeMesh('chair_lamp_collar', makeRoundedBox(0.052 * S, 0.068 * S, 0.052 * S, 0.010 * S, 2, 2.4), matBronze);
        lampCollar.position.set(lampMountX, L.armTopY - 0.015 * S, lampMountZ);
        animGroup.add(lampCollar);

        const lampPivot = markNamedPart(mountPivotAtLocal('lamp_arm_pivot', animGroup, [lampMountX, L.armTopY + 0.01 * S, lampMountZ], {
            role: 'reading_lamp_swing', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
            limitsDeg: { y: [-35, 35] }
        }));
        const lampOff = makeOffsetGroup(lampPivot, 'lamp_arm_offset', { rot: [0, 0.14, 0] });

        const lampStemPts = [
            [0, 0, 0], [0, 0.34 * S, -0.02 * S], [0.02 * S, 0.58 * S, 0.03 * S],
            [0.14 * S, 0.64 * S, 0.15 * S], [0.22 * S, 0.56 * S, 0.24 * S]
        ];
        const lampStem = markNamedPart(makeMesh('chair_lamp_stem', makeTaperedTube(lampStemPts, 0.011 * S, 18, 8), matBrass));
        const rFinial = 0.019 * S;
        const lampKnuckle = makeMesh('chair_lamp_knuckle', new THREE.SphereGeometry(rFinial, 10, 8), matBronze);
        lampKnuckle.position.set(0.14 * S, 0.64 * S, 0.15 * S);

        const shadeGeo = makeLatheProfile([
            [0, 0.095 * S], [0.026 * S, 0.095 * S], [0.044 * S, 0.072 * S],
            [0.092 * S, 0.0], [0.082 * S, 0.0], [0.036 * S, 0.066 * S], [0, 0.084 * S]
        ], 14);
        const lampShade = markNamedPart(makeMesh('chair_lamp_shade', shadeGeo, matShade));
        lampShade.position.set(0.225 * S, 0.49 * S, 0.25 * S);
        lampShade.rotation.set(0.28, 0, 0.22);

        const shadeRing = makeMesh('chair_lamp_rim', makeLatheProfile([
            [0.088 * S, 0], [0.096 * S, 0], [0.096 * S, 0.012 * S], [0.088 * S, 0.012 * S]
        ], 14), matBrass);
        shadeRing.position.copy(lampShade.position);
        shadeRing.rotation.copy(lampShade.rotation);

        const rBulb = 0.026 * S;
        const lampBulb = makeMesh('chair_lamp_bulb', new THREE.SphereGeometry(rBulb, 10, 8), matGlow, false);
        lampBulb.position.set(0.22 * S, 0.525 * S, 0.245 * S);
        lampOff.add(lampStem, lampKnuckle, lampShade, shadeRing, lampBulb);
        shadeGeo.dispose();

        // Asymmetric Left-Side Leather Magazine / Book Sling + 2 Tucked Books
        const slingX = L.seatW * 0.5 + L.armW + 0.016 * S;
        const slingPocket = markNamedPart(makeMesh('chair_book_sling', makeRecessedPanel(0.056 * S, 0.21 * S, 0.30 * S, 0.012 * S, 0.16 * S, 0.008 * S, { upAxis: '+y' }), matLeather));
        slingPocket.position.set(slingX, L.seatBaseY + 0.11 * S, 0.03 * S);
        const slingStrapF = makeMesh('chair_sling_strap_f', makeRoundedBox(0.042 * S, 0.09 * S, 0.022 * S, 0.005 * S, 1, 2.5), matBrass);
        slingStrapF.position.set(slingX - 0.012 * S, L.seatBaseY + 0.22 * S, 0.12 * S);
        const slingStrapB = makeMesh('chair_sling_strap_b', makeRoundedBox(0.042 * S, 0.09 * S, 0.022 * S, 0.005 * S, 1, 2.5), matBrass);
        slingStrapB.position.set(slingX - 0.012 * S, L.seatBaseY + 0.22 * S, -0.06 * S);

        const book1 = makeMesh('chair_sling_book_1', makeRoundedBox(0.024 * S, 0.22 * S, 0.16 * S, 0.005 * S, 2, 2.4), matBookB);
        book1.position.set(slingX - 0.004 * S, L.seatBaseY + 0.16 * S, 0.05 * S);
        book1.rotation.set(0.05, 0.02, -0.04);
        const book2 = makeMesh('chair_sling_book_2', makeRoundedBox(0.020 * S, 0.19 * S, 0.14 * S, 0.004 * S, 2, 2.4), matBookA);
        book2.position.set(slingX + 0.010 * S, L.seatBaseY + 0.15 * S, -0.03 * S);
        book2.rotation.set(-0.04, -0.03, -0.06);
        animGroup.add(slingPocket, slingStrapF, slingStrapB, book1, book2);
    }
    studGeo.dispose();

    // ---- 6. Strongly-Bound Sockets & Analytical Colliders ----
    addSocket('seat_point', animGroup, [0, L.seatTopY, 0.04 * S], [0, 0, 0], {
        accepts: ['character_rider', 'prop_small', 'pickup']
    });
    addSocket('interior_socket', drawerOff, [0, 0.01 * S, -L.drawerD * 0.48], [0, 0, 0], {
        accepts: ['pickup', 'prop_small', 'tome']
    });
    addSocket('top_stack', animGroup, [-(L.seatW * 0.5 + L.armW * 0.5), L.armTopY + 0.004 * S, 0.14 * S], [0, 0, 0], {
        accepts: ['prop_small', 'pickup']
    });

    addAutoCollider([baseDeck, seatCushion, apronBack], { name: 'col_chair_base', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider([backMain, backCrest], { name: 'col_chair_backrest', type: 'box', parentNode: backrestOff, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}