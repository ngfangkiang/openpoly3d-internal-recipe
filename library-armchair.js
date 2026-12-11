// Asset: library_armchair | Pack: interior | OpenPoly3D V1.0 Recipe
// Sculpted wingback library reading armchair with tufted leather, turned wood legs, optional ottoman & reading sconce.
// Ergonomic seat height 0.45m, 4-view detail including recessed rear wainscoting + Ex-Libris brass plaque.

export const meta = {
    id: 'library_armchair',
    name: 'Library Armchair',
    pack: 'interior',
    archetype: 'ergonomic_furniture',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.72, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['seating_chair', 'reading_lounge', 'prop_placement'],
    sceneTags: ['armchair', 'wingback', 'library', 'furniture', 'interior', 'leather', 'reading', 'cozy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'oxblood_walnut', options: ['oxblood_walnut', 'emerald_mahogany', 'cognac_oak'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        seatWidth: { type: 'number', group: 'proportion', default: 0.78, min: 0.68, max: 0.92, step: 0.04 },
        hasFootstool: { type: 'boolean', group: 'structure', default: true },
        hasThrowAndBook: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Oxblood Wingback Set', values: { colorway: 'oxblood_walnut', accentColor: '', seatWidth: 0.78, hasFootstool: true, hasThrowAndBook: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Study Chair', values: { colorway: 'cognac_oak', accentColor: '', seatWidth: 0.68, hasFootstool: false, hasThrowAndBook: false, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Grand Emerald Lounge', values: { colorway: 'emerald_mahogany', accentColor: '', seatWidth: 0.92, hasFootstool: true, hasThrowAndBook: true, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Midnight Reading Nook', values: { colorway: 'oxblood_walnut', accentColor: '#FF9E2C', seatWidth: 0.82, hasFootstool: true, hasThrowAndBook: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Emerald Reading Chair', values: { colorway: 'emerald_mahogany', accentColor: '#D4A24C', seatWidth: 0.78, hasFootstool: false, hasThrowAndBook: true, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['library_bookshelf', 'reading_floor_lamp', 'side_end_table', 'scholar_writing_desk'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeGroup, mountOnBounds,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel,
        makeLatheProfile, makeTaperedTube, makeSubdividedSheet, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['oxblood_walnut', 'emerald_mahogany', 'cognac_oak'], 'oxblood_walnut');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const seatWidth = clamp(options.seatWidth, 0.68, 0.92, 0.78);
    const hasFootstool = options.hasFootstool !== undefined ? Boolean(options.hasFootstool) : true;
    const hasThrowAndBook = options.hasThrowAndBook !== undefined ? Boolean(options.hasThrowAndBook) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, seatWidth, hasFootstool, hasThrowAndBook, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        oxblood_walnut: {
            leather: '#6E262B', leatherDark: '#4B171B', wood: '#5C3820',
            brass: '#D4A24C', throwCloth: '#C9B38C', bookCover: '#2B4C3F', glow: '#FF9E2C'
        },
        emerald_mahogany: {
            leather: '#245844', leatherDark: '#173A2C', wood: '#4E2A1E',
            brass: '#DCB05A', throwCloth: '#D8C5A0', bookCover: '#7B2B32', glow: '#FFB84D'
        },
        cognac_oak: {
            leather: '#A05B2E', leatherDark: '#6E3A1A', wood: '#7D5330',
            brass: '#C99848', throwCloth: '#3B4E5C', bookCover: '#4C3658', glow: '#FFAE42'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.oxblood_walnut;
    const glowHex = resolveHex(accentColor, pal.glow);

    const smooth = clamp(roleProfile.smoothness, 2.15, 2.55, 2.25);
    const L = strictLayout({
        S,
        seatW: seatWidth * S,
        seatD: 0.58 * S,
        chairW: (seatWidth + 0.18) * S,
        chairD: 0.78 * S,
        legH: 0.21 * S,
        apronH: 0.11 * S,
        cushionH: 0.13 * S,
        seatY: 0.45 * S,
        armW: 0.11 * S,
        armH: 0.34 * S,
        armTopY: 0.62 * S,
        armX: (seatWidth * 0.5 + 0.045) * S,
        backH: 0.70 * S,
        backD: 0.15 * S,
        backTilt: -0.15,
        backBaseY: 0.32 * S,
        backBaseZ: -0.24 * S,
        stoolW: Math.min(seatWidth * 0.68, 0.56) * S,
        stoolD: 0.42 * S,
        stoolLegH: 0.19 * S,
        stoolApronH: 0.08 * S,
        stoolCushionH: 0.12 * S,
        stoolZ: 0.64 * S
    });

    const matLeather = makeMat('mat_chair_leather', 'primary_surface', {
        color: pal.leather, roughness: 0.56, metalness: 0.04,
        microKind: 'leather', weathering: 'subtle', aoMode: 'warm'
    });
    const matLeatherDark = makeMat('mat_chair_piping', 'secondary_trim', {
        color: pal.leatherDark, roughness: 0.48, metalness: 0.05,
        microKind: 'leather', aoMode: 'warm'
    });
    const matWood = makeMat('mat_chair_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.72, metalness: 0.02, aoMode: 'warm'
    });
    const matBrass = makeMat('mat_chair_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matThrow = makeMat('mat_chair_throw', 'cloth_accent', {
        color: pal.throwCloth, roughness: 0.88, metalness: 0.0,
        microKind: 'cloth_fold', aoMode: 'warm'
    });
    const matBookCover = makeMat('mat_book_cover', 'secondary_trim', {
        color: pal.bookCover, roughness: 0.74, metalness: 0.03,
        microKind: 'leather'
    });
    const matBookPages = makeMat('mat_book_pages', 'cloth_accent', {
        color: '#F3E8D2', roughness: 0.90, metalness: 0.0
    });
    const matLampGlass = makeMat('mat_lamp_glass', 'glass_clear', {
        color: '#FFF4DC', roughness: 0.12, metalness: 0.10,
        transparent: true, opacity: 0.46, depthWrite: false, side: THREE.FrontSide
    });
    const matLampGlow = makeMat('mat_lamp_glow', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.20,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.20,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const matPlaqueDecal = makeCanvasDecal('mat_exlibris_plaque', (ctx, w, h) => {
        ctx.fillStyle = '#B8893A';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#4A2F14';
        ctx.lineWidth = 10;
        ctx.strokeRect(14, 14, w - 28, h - 28);
        ctx.lineWidth = 4;
        ctx.strokeRect(26, 26, w - 52, h - 52);
        ctx.fillStyle = '#341F0D';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.font = 'bold 46px Georgia, serif';
        ctx.fillText('EX LIBRIS', w * 0.5, h * 0.36, w * 0.78);
        ctx.font = 'italic 30px Georgia, serif';
        ctx.fillText('READING ROOM · NO. 04', w * 0.5, h * 0.66, w * 0.78);
    }, { width: 512, height: 256, roughness: 0.28, metalness: 0.52, transparent: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.oxblood_walnut;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_chair_leather) matByName.mat_chair_leather.color.set(p.leather);
        if (matByName.mat_chair_piping) matByName.mat_chair_piping.color.set(p.leatherDark);
        if (matByName.mat_chair_wood) matByName.mat_chair_wood.color.set(p.wood);
        if (matByName.mat_chair_brass) matByName.mat_chair_brass.color.set(p.brass);
        if (matByName.mat_chair_throw) matByName.mat_chair_throw.color.set(p.throwCloth);
        if (matByName.mat_book_cover) matByName.mat_book_cover.color.set(p.bookCover);
        if (matByName.mat_lamp_glow) {
            matByName.mat_lamp_glow.color.set(g);
            setDayEmissive(matByName.mat_lamp_glow, g, 0.20);
            setNightEmissive(matByName.mat_lamp_glow, g, 1.55);
        }
    });

    const chairGroup = makeGroup('chair_body_group');
    animGroup.add(chairGroup);

    // 1. Turned Legs, Brass Ferrules & Stretcher Frame
    const rLegTop = 0.032 * S;
    const rLegMid = 0.026 * S;
    const rLegFoot = 0.017 * S;
    const legGeo = makeLatheProfile([
        [0, 0],
        [rLegFoot, 0],
        [rLegFoot * 1.18, 0.035 * S],
        [rLegFoot * 0.95, 0.065 * S],
        [rLegMid * 1.15, 0.115 * S],
        [rLegMid * 0.92, 0.155 * S],
        [rLegTop, L.legH + 0.022 * S],
        [0, L.legH + 0.022 * S]
    ], 12);
    const ferruleGeo = makeLatheProfile([
        [0, 0],
        [rLegFoot * 1.06, 0],
        [rLegFoot * 1.24, 0.040 * S],
        [0, 0.040 * S]
    ], 12);

    const legX = L.seatW * 0.5 - 0.025 * S;
    const legZf = L.seatD * 0.5 - 0.045 * S;
    const legZb = -L.seatD * 0.5 + 0.020 * S;
    const legCoords = [
        ['l_f', legX, legZf], ['r_f', -legX, legZf],
        ['l_b', legX, legZb], ['r_b', -legX, legZb]
    ];
    for (const [tag, lx, lz] of legCoords) {
        const leg = markNamedPart(makeMesh(`chair_leg_${tag}`, legGeo, matWood));
        leg.position.set(lx, 0, lz);
        const fer = makeMesh(`chair_ferrule_${tag}`, ferruleGeo, matBrass);
        fer.position.set(lx, 0, lz);
        chairGroup.add(leg, fer);
    }
    legGeo.dispose();
    ferruleGeo.dispose();

    const stretcherY = 0.095 * S;
    makeStrutBetween('chair_stretcher_l', [legX, stretcherY, legZb], [legX, stretcherY, legZf], 0.013 * S, matWood, { parent: chairGroup, embed: 0.016 * S });
    makeStrutBetween('chair_stretcher_r', [-legX, stretcherY, legZb], [-legX, stretcherY, legZf], 0.013 * S, matWood, { parent: chairGroup, embed: 0.016 * S });
    makeStrutBetween('chair_stretcher_mid', [-legX, stretcherY, (legZf + legZb) * 0.5], [legX, stretcherY, (legZf + legZb) * 0.5], 0.012 * S, matWood, { parent: chairGroup, embed: 0.016 * S });

    // 2. Continuous Wood Seat Apron & Upholstered Seat Deck
    const apronY = L.legH + L.apronH * 0.5;
    const apronBase = markNamedPart(makeMesh('chair_wood_apron', bakeConvexEdgeHighlight(makeRoundedBox(L.seatW + 0.06 * S, L.apronH, L.seatD + 0.04 * S, 0.014 * S, 2, 2.5)), matWood));
    apronBase.position.set(0, apronY, 0.01 * S);
    chairGroup.add(apronBase);

    const apronTrim = makeMesh('chair_apron_brass_strip', makeRoundedBox(L.seatW + 0.072 * S, 0.016 * S, 0.016 * S, 0.005 * S, 1, 2.6), matBrass);
    apronTrim.position.set(0, apronY - 0.018 * S, L.seatD * 0.5 + 0.03 * S);
    chairGroup.add(apronTrim);

    // 3. Plump Tufted Seat Cushion & Welt Piping
    const cushionY = L.seatY - L.cushionH * 0.5;
    const seatCushion = markNamedPart(makeMesh('chair_seat_cushion', makeRoundedBox(L.seatW - 0.01 * S, L.cushionH, L.seatD + 0.02 * S, 0.048 * S, 3, smooth), matLeather));
    seatCushion.position.set(0, cushionY, 0.025 * S);
    chairGroup.add(seatCushion);

    const cushionWelt = makeMesh('chair_seat_welt', makeRoundedBox(L.seatW + 0.004 * S, 0.018 * S, L.seatD + 0.032 * S, 0.009 * S, 2, 2.4), matLeatherDark);
    cushionWelt.position.set(0, L.seatY - 0.024 * S, 0.025 * S);
    chairGroup.add(cushionWelt);

    // 4. Reclined Wingback Backrest, Sculpted Wings & Diamond Tufting
    const backGroup = makeGroup('chair_backrest_group');
    backGroup.position.set(0, L.backBaseY, L.backBaseZ);
    backGroup.rotation.x = L.backTilt;
    chairGroup.add(backGroup);

    const backMain = markNamedPart(makeMesh('chair_backrest_main', makeRoundedBox(L.seatW + 0.04 * S, L.backH, L.backD, 0.056 * S, 3, smooth), matLeather));
    backMain.position.set(0, L.backH * 0.5, 0);
    backGroup.add(backMain);

    const crestPts = [
        [-L.seatW * 0.50, L.backH - 0.03 * S, 0.01 * S],
        [-L.seatW * 0.25, L.backH + 0.035 * S, 0.015 * S],
        [0, L.backH + 0.055 * S, 0.018 * S],
        [L.seatW * 0.25, L.backH + 0.035 * S, 0.015 * S],
        [L.seatW * 0.50, L.backH - 0.03 * S, 0.01 * S]
    ];
    const crestArch = markNamedPart(makeMesh('chair_crest_arch', makeTaperedTube(crestPts, [0.036 * S, 0.044 * S, 0.048 * S, 0.044 * S, 0.036 * S], 14, 10), matLeather));
    backGroup.add(crestArch);

    const crestWoodTrim = makeMesh('chair_crest_wood_trim', makeTaperedTube(crestPts.map(([x, y, z]) => [x, y + 0.022 * S, z - 0.028 * S]), [0.018 * S, 0.022 * S, 0.024 * S, 0.022 * S, 0.018 * S], 14, 8), matWood);
    backGroup.add(crestWoodTrim);

    // Diamond Tuft Buttons on Front of Backrest
    const rTuft = 0.016 * S;
    const tuftGeo = makeLatheProfile([[0, 0], [rTuft, 0.004 * S], [rTuft * 0.85, 0.012 * S], [0, 0.015 * S]], 8);
    const tuftRows = [
        { y: L.backH * 0.30, xs: [-0.18 * L.seatW, 0, 0.18 * L.seatW] },
        { y: L.backH * 0.52, xs: [-0.28 * L.seatW, -0.09 * L.seatW, 0.09 * L.seatW, 0.28 * L.seatW] },
        { y: L.backH * 0.74, xs: [-0.18 * L.seatW, 0, 0.18 * L.seatW] }
    ];
    let tuftIdx = 0;
    for (const row of tuftRows) {
        for (const tx of row.xs) {
            tuftIdx += 1;
            const btn = makeMesh(`chair_tuft_btn_${tuftIdx}`, tuftGeo, matLeatherDark);
            btn.rotation.x = Math.PI * 0.5;
            btn.position.set(tx, row.y, L.backD * 0.5 - 0.004 * S);
            backGroup.add(btn);
        }
    }
    tuftGeo.dispose();

    // Sculpted Wingback Ears (Left & Right)
    const wingPts = [
        [-0.02 * S, 0.12 * S],
        [0.14 * S, 0.16 * S],
        [0.21 * S, 0.34 * S],
        [0.22 * S, 0.54 * S],
        [0.14 * S, L.backH - 0.04 * S],
        [0.01 * S, L.backH + 0.01 * S],
        [-0.03 * S, L.backH - 0.05 * S]
    ];
    const wingGeo = makeBeveledExtrude(wingPts, 0.068 * S, 0.018 * S, { axis: 'x', cornerRadius: 0.024 * S, bevelSegments: 2 });
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const wing = markNamedPart(makeMesh(`chair_wing_${tag}`, wingGeo, matLeather));
        wing.position.set(sgn * (L.seatW * 0.5 + 0.018 * S), 0.02 * S, 0.01 * S);
        wing.rotation.y = -sgn * 0.18;
        backGroup.add(wing);
    }
    wingGeo.dispose();

    // 5. Rear 3/4 Polish: Recessed Wood Wainscoting, Brass Bar & Ex-Libris Plaque
    const rearPanelW = L.seatW * 0.78;
    const rearPanelH = L.backH * 0.74;
    const rearPanel = markNamedPart(makeMesh(
        'chair_rear_wainscot',
        makeRecessedPanel(rearPanelW, rearPanelH, 0.036 * S, 0.032 * S, 0.016 * S, 0.006 * S, { face: '-z' }),
        matWood
    ));
    rearPanel.position.set(0, L.backH * 0.48, -L.backD * 0.5 - 0.008 * S);
    backGroup.add(rearPanel);

    const plaqueW = Math.min(rearPanelW * 0.52, 0.28 * S);
    const plaqueH = 0.11 * S;
    const rearPlaque = markNamedPart(makeMesh('chair_rear_plaque', bakeConvexEdgeHighlight(makeRoundedBox(plaqueW, plaqueH, 0.012 * S, 0.004 * S, 1, 2.6)), matBrass));
    mountOnBounds(rearPlaque, rearPanel, '-z', 0.002 * S, [0, rearPanelH * 0.18, 0], backGroup);
    mountSurfaceDecal('chair_rear_plaque_decal', rearPlaque, matPlaqueDecal, [plaqueW * 0.88, plaqueH * 0.82], {
        face: '-z', surfaceOffset: 0.0045, parent: backGroup
    });

    const rearPull = makeMesh('chair_rear_brass_bar', makeRoundedBox(rearPanelW * 0.42, 0.018 * S, 0.024 * S, 0.006 * S, 1, 2.5), matBrass);
    rearPull.position.set(0, L.backH * 0.88, -L.backD * 0.5 - 0.022 * S);
    backGroup.add(rearPull);

    // 6. Rolled Armrests & Brass Nailhead Trim
    const rArmRoll = 0.062 * S;
    const armLen = L.seatD + 0.04 * S;
    const armRollGeo = makeLatheProfile([
        [0, -armLen * 0.5],
        [rArmRoll * 0.96, -armLen * 0.5],
        [rArmRoll, -armLen * 0.42],
        [rArmRoll * 1.04, armLen * 0.35],
        [rArmRoll * 1.08, armLen * 0.46],
        [rArmRoll * 0.92, armLen * 0.5],
        [0, armLen * 0.5]
    ], 14);
    const rStud = 0.0085 * S;
    const studGeo = makeLatheProfile([[0, 0], [rStud, 0.002 * S], [rStud * 0.72, 0.007 * S], [0, 0.008 * S]], 8);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const armPanel = markNamedPart(makeMesh(`chair_arm_panel_${tag}`, makeRoundedBox(L.armW, L.armH, armLen - 0.04 * S, 0.024 * S, 2, smooth), matLeather));
        armPanel.position.set(sgn * L.armX, L.legH + L.apronH + L.armH * 0.44, 0.01 * S);
        chairGroup.add(armPanel);

        const armRoll = markNamedPart(makeMesh(`chair_arm_roll_${tag}`, armRollGeo, matLeather));
        armRoll.rotation.x = Math.PI * 0.5;
        armRoll.position.set(sgn * (L.armX + 0.022 * S), L.armTopY, 0.03 * S);
        chairGroup.add(armRoll);

        const scrollCap = makeMesh(`chair_arm_scroll_${tag}`, makeRoundedBox(L.armW * 1.05, L.armH * 0.82, 0.026 * S, 0.012 * S, 2, 2.4), matLeatherDark);
        scrollCap.position.set(sgn * (L.armX + 0.008 * S), L.legH + L.apronH + L.armH * 0.48, armLen * 0.5 + 0.012 * S);
        chairGroup.add(scrollCap);

        for (let i = 0; i < 4; i++) {
            const stud = makeMesh(`chair_arm_stud_${tag}_${i + 1}`, studGeo, matBrass);
            stud.rotation.x = Math.PI * 0.5;
            stud.position.set(
                sgn * (L.armX + 0.008 * S),
                L.legH + L.apronH + 0.06 * S + i * 0.062 * S,
                armLen * 0.5 + 0.025 * S
            );
            chairGroup.add(stud);
        }
    }
    armRollGeo.dispose();
    studGeo.dispose();

    // 7. Structure Knob: Matching Tufted Ottoman / Footstool
    let stoolGroup = null;
    if (hasFootstool) {
        stoolGroup = makeGroup('footstool_group');
        stoolGroup.position.set(0, 0, L.stoolZ);
        animGroup.add(stoolGroup);

        const sLegGeo = makeLatheProfile([
            [0, 0], [0.015 * S, 0], [0.019 * S, 0.04 * S],
            [0.024 * S, 0.11 * S], [0.028 * S, L.stoolLegH + 0.018 * S], [0, L.stoolLegH + 0.018 * S]
        ], 10);
        const sFerGeo = makeLatheProfile([[0, 0], [0.016 * S, 0], [0.020 * S, 0.034 * S], [0, 0.034 * S]], 10);
        const slx = L.stoolW * 0.5 - 0.042 * S;
        const slz = L.stoolD * 0.5 - 0.042 * S;
        for (const [tag, x, z] of [['lf', slx, slz], ['rf', -slx, slz], ['lb', slx, -slz], ['rb', -slx, -slz]]) {
            const sLeg = makeMesh(`stool_leg_${tag}`, sLegGeo, matWood);
            sLeg.position.set(x, 0, z);
            const sFer = makeMesh(`stool_ferrule_${tag}`, sFerGeo, matBrass);
            sFer.position.set(x, 0, z);
            stoolGroup.add(sLeg, sFer);
        }
        sLegGeo.dispose();
        sFerGeo.dispose();

        const stoolApron = markNamedPart(makeMesh('stool_wood_apron', makeRoundedBox(L.stoolW, L.stoolApronH, L.stoolD, 0.012 * S, 2, 2.5), matWood));
        stoolApron.position.set(0, L.stoolLegH + L.stoolApronH * 0.5, 0);
        const stoolCushion = markNamedPart(makeMesh('stool_cushion', makeRoundedBox(L.stoolW + 0.03 * S, L.stoolCushionH, L.stoolD + 0.03 * S, 0.044 * S, 3, smooth), matLeather));
        stoolCushion.position.set(0, L.stoolLegH + L.stoolApronH + L.stoolCushionH * 0.45, 0);
        stoolGroup.add(stoolApron, stoolCushion);

        const sTuftGeo = makeLatheProfile([[0, 0], [0.014 * S, 0.003 * S], [0, 0.012 * S]], 8);
        for (const [idx, [tx, tz]] of [[-0.12 * S, -0.07 * S], [0.12 * S, -0.07 * S], [-0.12 * S, 0.07 * S], [0.12 * S, 0.07 * S]].entries()) {
            const st = makeMesh(`stool_tuft_${idx + 1}`, sTuftGeo, matLeatherDark);
            st.position.set(tx, L.stoolLegH + L.stoolApronH + L.stoolCushionH * 0.90, tz);
            stoolGroup.add(st);
        }
        sTuftGeo.dispose();
    }

    // 8. Structure Knob: Draped Throw Blanket, Hardcover Tome & Clip-On Reading Lamp
    if (hasThrowAndBook) {
        const throwDrape = markNamedPart(makeMesh('chair_throw_blanket', makeSubdividedSheet(0.28 * S, 0.40 * S, 0.016 * S, {
            segX: 8, segY: 10, topWidthRatio: 0.92, bottomWidthRatio: 1.06,
            curveZ: 0.04 * S, wrapCurvX: 1.2, pleatAmp: 0.008 * S, pleatCount: 3, centered: false
        }), matThrow));
        throwDrape.rotation.set(0.05, Math.PI * 0.5, -0.08);
        throwDrape.position.set(L.armX + 0.088 * S, L.armTopY + 0.042 * S, 0.06 * S);
        chairGroup.add(throwDrape);

        const throwCap = makeMesh('chair_throw_top_fold', makeRoundedBox(0.16 * S, 0.022 * S, 0.27 * S, 0.010 * S, 2, 2.2), matThrow);
        throwCap.position.set(L.armX + 0.018 * S, L.armTopY + rArmRoll + 0.004 * S, 0.06 * S);
        throwCap.rotation.z = -0.10;
        chairGroup.add(throwCap);

        // Hardcover Library Book on Right Armrest
        const bookGroup = makeGroup('reading_book_group');
        bookGroup.position.set(-L.armX - 0.01 * S, L.armTopY + rArmRoll + 0.018 * S, 0.14 * S);
        bookGroup.rotation.set(0, 0.22 + (rand() - 0.5) * 0.06, 0.04);
        chairGroup.add(bookGroup);

        const bookCover = markNamedPart(makeMesh('reading_book_cover', makeRoundedBox(0.15 * S, 0.032 * S, 0.21 * S, 0.006 * S, 2, 2.5), matBookCover));
        const bookPages = makeMesh('reading_book_pages', makeRoundedBox(0.136 * S, 0.022 * S, 0.194 * S, 0.003 * S, 1, 2.6), matBookPages);
        bookPages.position.set(0.008 * S, 0, 0);
        const bookSpineTrim = makeMesh('reading_book_spine_brass', makeRoundedBox(0.014 * S, 0.034 * S, 0.17 * S, 0.004 * S, 1, 2.6), matBrass);
        bookSpineTrim.position.set(-0.072 * S, 0, 0);
        bookGroup.add(bookCover, bookPages, bookSpineTrim);

        // Brass Clip-On Library Reading Lamp on Upper-Right Wingback
        const lampMountX = -(L.seatW * 0.5 + 0.045 * S);
        const lampMountY = L.backH * 0.84;
        const lampMountZ = 0.04 * S;
        const lampClamp = markNamedPart(makeMesh('reading_lamp_clamp', makeRoundedBox(0.046 * S, 0.054 * S, 0.056 * S, 0.010 * S, 2, 2.5), matBrass));
        lampClamp.position.set(lampMountX, lampMountY, lampMountZ);
        backGroup.add(lampClamp);

        const neckPts = [
            [lampMountX, lampMountY + 0.02 * S, lampMountZ],
            [lampMountX - 0.05 * S, lampMountY + 0.14 * S, lampMountZ + 0.06 * S],
            [lampMountX - 0.02 * S, lampMountY + 0.20 * S, lampMountZ + 0.18 * S],
            [lampMountX + 0.06 * S, lampMountY + 0.15 * S, lampMountZ + 0.24 * S]
        ];
        const lampNeck = makeMesh('reading_lamp_gooseneck', makeTaperedTube(neckPts, [0.009 * S, 0.008 * S, 0.008 * S, 0.009 * S], 12, 8), matBrass);
        backGroup.add(lampNeck);

        const rShadeTop = 0.022 * S;
        const rShadeBot = 0.062 * S;
        const shadeGeo = makeLatheProfile([
            [0, 0.078 * S],
            [rShadeTop, 0.078 * S],
            [rShadeBot, 0],
            [rShadeBot - 0.007 * S, 0],
            [rShadeTop - 0.005 * S, 0.070 * S],
            [0, 0.070 * S]
        ], 14);
        const lampHeadX = lampMountX + 0.065 * S;
        const lampHeadY = lampMountY + 0.085 * S;
        const lampHeadZ = lampMountZ + 0.245 * S;
        const lampShade = markNamedPart(makeMesh('reading_lamp_shade', shadeGeo, matBrass));
        lampShade.position.set(lampHeadX, lampHeadY, lampHeadZ);
        lampShade.rotation.set(0.32, 0, 0.24);
        backGroup.add(lampShade);
        shadeGeo.dispose();

        const lampBulb = makeMesh('reading_lamp_bulb', makeLatheProfile([[0, 0], [0.024 * S, 0.016 * S], [0.020 * S, 0.036 * S], [0, 0.042 * S]], 10), matLampGlow, false);
        lampBulb.position.set(lampHeadX, lampHeadY + 0.015 * S, lampHeadZ);
        lampBulb.rotation.set(0.32, 0, 0.24);
        const lampDiffuser = makeMesh('reading_lamp_glass', makeLatheProfile([[0, 0], [rShadeBot * 0.86, 0.006 * S], [0, 0.014 * S]], 12), matLampGlass, false);
        lampDiffuser.position.set(lampHeadX + 0.004 * S, lampHeadY + 0.002 * S, lampHeadZ + 0.004 * S);
        lampDiffuser.rotation.set(0.32, 0, 0.24);
        backGroup.add(lampBulb, lampDiffuser);
    }

    // 9. Standard Sockets & Analytical Colliders
    addSocket('seat_point', animGroup, [0, L.seatY, 0.04 * S], [0, 0, 0], {
        accepts: ['character_rider', 'character_driver', 'prop_small']
    });
    addSocket('cup_slot', animGroup, [-L.armX, L.armTopY + rArmRoll, 0.14 * S], [0, 0, 0], {
        accepts: ['prop_small', 'pickup', 'tome']
    });

    addAutoCollider(chairGroup, { name: 'col_armchair_main', type: 'box', parentNode: animGroup, layer: 'prop' });
    if (stoolGroup) {
        addAutoCollider(stoolGroup, { name: 'col_footstool_main', type: 'box', parentNode: animGroup, layer: 'prop' });
    }

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}