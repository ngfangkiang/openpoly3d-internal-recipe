// Asset: library_study_booth | Pack: school_campus | OpenPoly3D V1.0 Recipe
// Archetype: ergonomic_furniture (#10) | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
    id: 'library_study_booth',
    name: 'Library Study Booth',
    pack: 'school_campus',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.05, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['workstation_desk', 'openable_drawer', 'surface_placement', 'seating_lounge', 'reading_light'],
    sceneTags: ['library', 'study_booth', 'carrel', 'desk', 'furniture', 'school_campus', 'wood', 'acoustic', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'oak_sage', options: ['oak_sage', 'walnut_burgundy', 'birch_cobalt'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        boothWidth: { type: 'number', group: 'proportion', default: 1.24, min: 1.04, max: 1.48, step: 0.08 },
        hasOverheadHutch: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Oak & Sage Study Carrel', values: { colorway: 'oak_sage', accentColor: '', boothWidth: 1.24, hasOverheadHutch: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Open Carrel', values: { colorway: 'birch_cobalt', accentColor: '', boothWidth: 1.04, hasOverheadHutch: false, openAmount: 0.0, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Wide Walnut Booth Open', values: { colorway: 'walnut_burgundy', accentColor: '', boothWidth: 1.48, hasOverheadHutch: true, openAmount: 0.85, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Late Night Cram Session', values: { colorway: 'walnut_burgundy', accentColor: '#FF9E2C', boothWidth: 1.28, hasOverheadHutch: true, openAmount: 0.35, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Low-Profile Birch Desk', values: { colorway: 'birch_cobalt', accentColor: '#00E5FF', boothWidth: 1.36, hasOverheadHutch: false, openAmount: 0.25, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['campus_book_cart', 'library_checkout_kiosk', 'reading_room_bookshelf', 'campus_notice_board'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeGroup, makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, mountOnBounds,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['oak_sage', 'walnut_burgundy', 'birch_cobalt'], 'oak_sage');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const boothWidth = clamp(options.boothWidth, 1.04, 1.48, 1.24);
    const hasOverheadHutch = options.hasOverheadHutch !== undefined ? Boolean(options.hasOverheadHutch) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, boothWidth, hasOverheadHutch, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        oak_sage: {
            wood: '#B07D4F', woodDark: '#724C2B', felt: '#567862', leather: '#3B5246',
            brass: '#D4A24C', steel: '#414954', cork: '#C89B63', ceramic: '#F2ECE1',
            bookA: '#C93B4B', bookB: '#2F6FD6', bookC: '#3B8C5A', glow: '#FFAD42'
        },
        walnut_burgundy: {
            wood: '#7A4D2B', woodDark: '#4D2F19', felt: '#7C3542', leather: '#4A262D',
            brass: '#D9A74A', steel: '#333842', cork: '#BA8B55', ceramic: '#EFE6D8',
            bookA: '#2F6FD6', bookB: '#3B8C5A', bookC: '#B87B32', glow: '#FF9E2C'
        },
        birch_cobalt: {
            wood: '#D6B68B', woodDark: '#9A7850', felt: '#3D5F8A', leather: '#293F5E',
            brass: '#C6CED8', steel: '#3B4452', cork: '#CEA572', ceramic: '#F7F9FC',
            bookA: '#C93B4B', bookB: '#E09F3E', bookC: '#2E7D6B', glow: '#FFF0A8'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.oak_sage;
    const glowHex = resolveHex(accentColor, pal.glow);

    const boothW = boothWidth * S;
    const boothD = 0.84 * S;
    const sideT = 0.052 * S;
    const rearT = 0.056 * S;
    const innerW = boothW - sideT * 2;
    const rearInnerZ = -boothD * 0.5 + rearT;
    const deskD = 0.66 * S;
    const deskFrontZ = rearInnerZ + deskD;
    const drawerW = 0.34 * S;
    const drawerH = 0.115 * S;
    const drawerD = 0.50 * S;
    const drawerX = -(innerW * 0.5 - drawerW * 0.5 - 0.025 * S);
    const chairX = Math.max(0.15 * S, innerW * 0.16);
    const chairZ = deskFrontZ + 0.14 * S;

    const L = strictLayout({
        S, boothW, boothD, sideT, rearT, innerW, rearInnerZ,
        plinthH: 0.09 * S,
        wallH: (hasOverheadHutch ? 1.50 : 1.18) * S,
        deskH: 0.75 * S,
        deskD, deskFrontZ,
        deskCenterZ: rearInnerZ + deskD * 0.5,
        topThick: 0.046 * S,
        apronH: 0.13 * S,
        hutchShelfY: 1.19 * S,
        hutchDepth: 0.27 * S,
        drawerW, drawerH, drawerD, drawerX,
        drawerStroke: 0.28 * S,
        chairX, chairZ,
        seatH: 0.45 * S,
        chairW: 0.40 * S,
        chairD: 0.38 * S,
        hasOverheadHutch: hasOverheadHutch ? 1 : 0
    });

    const smooth = roleProfile.smoothness || 2.4;
    const matWood = makeMat('mat_booth_wood', 'wood_natural', { color: pal.wood, roughness: 0.72, metalness: 0.02, weathering: 'subtle' });
    const matWoodDark = makeMat('mat_booth_wood_dark', 'wood_natural', { color: pal.woodDark, roughness: 0.76, metalness: 0.02, weathering: 'subtle' });
    const matFelt = makeMat('mat_booth_felt', 'cloth_accent', { color: pal.felt, roughness: 0.88, metalness: 0.0, microKind: 'cloth_fold' });
    const matLeather = makeMat('mat_booth_leather', 'secondary_trim', { color: pal.leather, roughness: 0.80, metalness: 0.02, microKind: 'leather' });
    const matCork = makeMat('mat_booth_cork', 'secondary_trim', { color: pal.cork, roughness: 0.90, metalness: 0.0, microKind: 'cork' });
    const matBrass = makeMat('mat_booth_brass', 'metal_hardware', { color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90 });
    const matSteel = makeMat('mat_booth_steel', 'metal_hardware', { color: pal.steel, roughness: 0.34, metalness: 0.52, hdrMetalness: 0.84 });
    const matPaper = makeMat('mat_booth_paper', 'primary_surface', { color: '#F6F1E5', roughness: 0.84, metalness: 0.0 });
    const matCeramic = makeMat('mat_booth_ceramic', 'primary_surface', { color: pal.ceramic, roughness: 0.16, metalness: 0.04 });
    const matBookA = makeMat('mat_booth_book_a', 'cloth_accent', { color: pal.bookA, roughness: 0.74, metalness: 0.02, microKind: 'leather' });
    const matBookB = makeMat('mat_booth_book_b', 'cloth_accent', { color: pal.bookB, roughness: 0.74, metalness: 0.02, microKind: 'leather' });
    const matBookC = makeMat('mat_booth_book_c', 'cloth_accent', { color: pal.bookC, roughness: 0.74, metalness: 0.02, microKind: 'leather' });
    const matLeaf = makeMat('mat_booth_leaf', 'organic_skin', { color: '#4E9A54', roughness: 0.58, metalness: 0.0 });
    const matGlow = makeMat('mat_booth_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.25,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const plaqueDecalMat = makeCanvasDecal('decal_booth_plaque', (ctx, w, h) => {
        ctx.fillStyle = '#2B241E';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 10;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = '#F5E6C4';
        ctx.font = 'bold 44px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('BOOTH 04', w * 0.5, h * 0.42, w - 44);
        ctx.fillStyle = '#D4A24C';
        ctx.font = '600 22px sans-serif';
        ctx.fillText('QUIET STUDY ZONE', w * 0.5, h * 0.76, w - 44);
    }, { width: 256, height: 128, roughness: 0.32, metalness: 0.22, transparent: false });

    const notesDecalMat = makeCanvasDecal('decal_cork_notes', (ctx, w, h) => {
        ctx.fillStyle = '#C4955D';
        ctx.fillRect(0, 0, w, h);
        const cards = [
            { x: 24, y: 24, cw: 142, ch: 112, bg: '#FFF7D6', title: 'EXAMS', line1: 'CH.4-7 NOTES', line2: 'FRI 09:00', pin: '#C93B4B' },
            { x: 184, y: 34, cw: 136, ch: 104, bg: '#E4F2FE', title: 'HOURS', line1: 'OPEN 24 HRS', line2: 'SILENT FLOOR', pin: '#2F6FD6' },
            { x: 342, y: 20, cw: 144, ch: 120, bg: '#E8F6E8', title: 'BOOKS', line1: 'REF 302.14', line2: 'RETURN TUE', pin: '#3B8C5A' }
        ];
        for (const c of cards) {
            ctx.fillStyle = 'rgba(30,20,10,0.18)';
            ctx.fillRect(c.x + 5, c.y + 6, c.cw, c.ch);
            ctx.fillStyle = c.bg;
            ctx.fillRect(c.x, c.y, c.cw, c.ch);
            ctx.fillStyle = c.pin;
            ctx.beginPath();
            ctx.arc(c.x + c.cw * 0.5, c.y + 12, 7, 0, Math.PI * 2);
            ctx.fill();
            ctx.fillStyle = '#2B303A';
            ctx.font = 'bold 20px sans-serif';
            ctx.textAlign = 'center';
            ctx.fillText(c.title, c.x + c.cw * 0.5, c.y + 42, c.cw - 16);
            ctx.font = '600 15px sans-serif';
            ctx.fillStyle = '#4B5563';
            ctx.fillText(c.line1, c.x + c.cw * 0.5, c.y + 72, c.cw - 16);
            ctx.fillText(c.line2, c.x + c.cw * 0.5, c.y + 96, c.cw - 16);
        }
    }, { width: 512, height: 160, roughness: 0.86, metalness: 0.0, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.oak_sage;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_booth_wood) matByName.mat_booth_wood.color.set(p.wood);
        if (matByName.mat_booth_wood_dark) matByName.mat_booth_wood_dark.color.set(p.woodDark);
        if (matByName.mat_booth_felt) matByName.mat_booth_felt.color.set(p.felt);
        if (matByName.mat_booth_leather) matByName.mat_booth_leather.color.set(p.leather);
        if (matByName.mat_booth_brass) matByName.mat_booth_brass.color.set(p.brass);
        if (matByName.mat_booth_steel) matByName.mat_booth_steel.color.set(p.steel);
        if (matByName.mat_booth_ceramic) matByName.mat_booth_ceramic.color.set(p.ceramic);
        if (matByName.mat_booth_book_a) matByName.mat_booth_book_a.color.set(p.bookA);
        if (matByName.mat_booth_book_b) matByName.mat_booth_book_b.color.set(p.bookB);
        if (matByName.mat_booth_book_c) matByName.mat_booth_book_c.color.set(p.bookC);
        if (matByName.mat_booth_glow) {
            matByName.mat_booth_glow.color.set(g);
            setDayEmissive(matByName.mat_booth_glow, g, 0.25);
            setNightEmissive(matByName.mat_booth_glow, g, 1.55);
        }
    });

    // ---- 1. Base Plinth Feet & Continuous Perimeter Rails ----
    const boothBodyGroup = makeGroup('booth_body_group');
    animGroup.add(boothBodyGroup);

    const footGeo = makeLatheProfile([[0, 0], [0.022 * S, 0], [0.026 * S, 0.035 * S], [0.032 * S, L.plinthH + 0.015 * S], [0, L.plinthH + 0.015 * S]], 10);
    const ferruleGeo = makeLatheProfile([[0, 0], [0.023 * S, 0], [0.027 * S, 0.038 * S], [0, 0.038 * S]], 10);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const fx = sx * (L.boothW * 0.5 - 0.045 * S);
            const fz = sz * (L.boothD * 0.5 - 0.065 * S);
            const foot = makeMesh(`booth_foot_${tag}`, footGeo, matWoodDark);
            foot.position.set(fx, 0, fz);
            const fer = makeMesh(`booth_ferrule_${tag}`, ferruleGeo, matBrass);
            fer.position.set(fx, 0, fz);
            boothBodyGroup.add(foot, fer);
        }
        const sideRail = makeMesh(`booth_base_rail_${sx > 0 ? 'l' : 'r'}`, makeRoundedBox(L.sideT + 0.008 * S, 0.056 * S, L.boothD - 0.04 * S, 0.008 * S, 2, smooth), matWoodDark);
        sideRail.position.set(sx * (L.boothW * 0.5 - L.sideT * 0.5), L.plinthH, 0);
        boothBodyGroup.add(sideRail);
    }
    footGeo.dispose();
    ferruleGeo.dispose();

    const rearBaseRail = makeMesh('booth_base_rail_back', makeRoundedBox(L.boothW - 0.02 * S, 0.062 * S, L.rearT + 0.012 * S, 0.008 * S, 2, smooth), matWoodDark);
    rearBaseRail.position.set(0, L.plinthH, -L.boothD * 0.5 + L.rearT * 0.5);
    boothBodyGroup.add(rearBaseRail);

    // ---- 2. Rear Privacy Wall & Sculpted Side Carrel Wings ----
    const rearWallH = L.wallH - L.plinthH;
    const rearWall = markNamedPart(makeMesh('booth_rear_wall', bakeConvexEdgeHighlight(makeRoundedBox(L.boothW - 0.016 * S, rearWallH, L.rearT, 0.014 * S, 2, smooth)), matWood));
    rearWall.position.set(0, L.plinthH + rearWallH * 0.5, -L.boothD * 0.5 + L.rearT * 0.5);
    boothBodyGroup.add(rearWall);

    const wingTopZ = hasOverheadHutch ? L.boothD * 0.24 : L.boothD * 0.14;
    const sideWingPts = [
        [-L.boothD * 0.5, L.plinthH],
        [L.boothD * 0.5, L.plinthH],
        [L.boothD * 0.5, L.deskH + 0.16 * S],
        [wingTopZ + 0.12 * S, L.deskH + 0.34 * S],
        [wingTopZ, L.wallH],
        [-L.boothD * 0.5, L.wallH]
    ];
    const sideWingGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(sideWingPts, L.sideT, 0.009 * S, {
        axis: 'x', cornerRadius: 0.032 * S, bevelSegments: 2
    }));
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const wing = markNamedPart(makeMesh(`booth_side_wing_${tag}`, sideWingGeo, matWood));
        wing.position.set(sx * (L.boothW * 0.5 - L.sideT * 0.5), 0, 0);
        boothBodyGroup.add(wing);
    }
    sideWingGeo.dispose();

    const topTrimBar = makeMesh('booth_rear_top_cap', bakeConvexEdgeHighlight(makeRoundedBox(L.boothW + 0.018 * S, 0.034 * S, L.rearT + 0.022 * S, 0.009 * S, 2, smooth)), matWoodDark);
    topTrimBar.position.set(0, L.wallH + 0.010 * S, -L.boothD * 0.5 + L.rearT * 0.5);
    boothBodyGroup.add(topTrimBar);

    // ---- 3. Interior Acoustic Felt Panels & Vertical Wood Battens ----
    const feltBotY = L.deskH + 0.02 * S;
    const feltTopY = hasOverheadHutch ? (L.hutchShelfY - 0.025 * S) : (L.wallH - 0.045 * S);
    const feltH = feltTopY - feltBotY;
    const feltBack = markNamedPart(makeMesh('booth_acoustic_back', makeRoundedBox(L.innerW - 0.024 * S, feltH, 0.018 * S, 0.006 * S, 2, 2.2), matFelt));
    feltBack.position.set(0, feltBotY + feltH * 0.5, L.rearInnerZ + 0.008 * S);
    boothBodyGroup.add(feltBack);

    const battenCount = Math.max(6, Math.round(boothWidth * 7));
    for (let i = 0; i < battenCount; i++) {
        const u = (i + 0.5) / battenCount - 0.5;
        const bx = u * (L.innerW - 0.08 * S);
        const batten = makeMesh(`booth_acoustic_batten_${i + 1}`, makeRoundedBox(0.014 * S, feltH - 0.02 * S, 0.012 * S, 0.003 * S, 1, 2.5), matWoodDark);
        batten.position.set(bx, feltBotY + feltH * 0.5, L.rearInnerZ + 0.020 * S);
        boothBodyGroup.add(batten);
    }

    const sideFeltD = L.deskD - 0.14 * S;
    const sideFeltH = Math.min(feltH, 0.34 * S);
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const sideFelt = makeMesh(`booth_acoustic_side_${tag}`, makeRoundedBox(0.016 * S, sideFeltH, sideFeltD, 0.006 * S, 2, 2.2), matFelt);
        sideFelt.position.set(sx * (L.innerW * 0.5 - 0.008 * S), feltBotY + sideFeltH * 0.5, L.rearInnerZ + sideFeltD * 0.5 + 0.03 * S);
        boothBodyGroup.add(sideFelt);
    }

    // ---- 4. Desktop Slab, Front Apron, Power Hub & Sliding Drawer ----
    const tabletop = markNamedPart(makeMesh('booth_tabletop', bakeConvexEdgeHighlight(makeRoundedBox(L.innerW + 0.016 * S, L.topThick, L.deskD, 0.014 * S, 2, smooth)), matWood));
    tabletop.position.set(0, L.deskH - L.topThick * 0.5, L.deskCenterZ);
    boothBodyGroup.add(tabletop);

    const apronY = L.deskH - L.topThick - L.apronH * 0.5 + 0.006 * S;
    const underDeskBeam = makeMesh('booth_under_beam', makeRoundedBox(L.innerW + 0.012 * S, 0.044 * S, 0.044 * S, 0.006 * S, 1, 2.5), matWoodDark);
    underDeskBeam.position.set(0, L.deskH - L.topThick - 0.02 * S, L.rearInnerZ + 0.06 * S);
    boothBodyGroup.add(underDeskBeam);

    const housingWallX = L.drawerX + L.drawerW * 0.5 + 0.016 * S;
    const drawerHousingSide = makeMesh('booth_drawer_housing_inner', makeRoundedBox(0.024 * S, L.apronH + 0.016 * S, L.drawerD + 0.03 * S, 0.005 * S, 1, 2.5), matWoodDark);
    drawerHousingSide.position.set(housingWallX, apronY - 0.004 * S, L.deskFrontZ - L.drawerD * 0.5 - 0.02 * S);
    const drawerHousingBot = makeMesh('booth_drawer_housing_bot', makeRoundedBox(L.drawerW + 0.038 * S, 0.018 * S, L.drawerD + 0.03 * S, 0.004 * S, 1, 2.5), matWoodDark);
    drawerHousingBot.position.set(L.drawerX, apronY - L.apronH * 0.5 - 0.008 * S, L.deskFrontZ - L.drawerD * 0.5 - 0.02 * S);
    boothBodyGroup.add(drawerHousingSide, drawerHousingBot);

    const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_main_pivot', animGroup, [L.drawerX, apronY, L.deskFrontZ - 0.018 * S], {
        role: 'drawer_slide', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [0, L.drawerStroke] }, defaultOpenRatio: openAmount
    }));
    const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_slide_offset', { pos: [0, 0, openAmount * L.drawerStroke] });
    const drawerBox = markNamedPart(makeMesh('booth_drawer_box', makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.018 * S, L.drawerH * 0.78, 0.005 * S, { upAxis: '+y' }), matWood));
    drawerBox.position.set(0, 0, -L.drawerD * 0.5);
    const drawerFront = makeMesh('booth_drawer_front', bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.018 * S, L.drawerH + 0.014 * S, 0.022 * S, 0.007 * S, 2, smooth)), matWood);
    drawerFront.position.set(0, 0, 0.008 * S);
    const drawerPull = makeMesh('booth_drawer_pull', bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.018 * S, 0.022 * S, 0.005 * S, 1, 2.6)), matBrass);
    drawerPull.position.set(0, 0, 0.024 * S);
    drawerOff.add(drawerBox, drawerFront, drawerPull);

    // Desk blotter pad, recessed power/USB hub, open notebook & ceramic mug
    const blotterW = Math.min(0.56 * S, L.innerW * 0.48);
    const blotter = markNamedPart(makeMesh('booth_desk_blotter', makeRoundedBox(blotterW, 0.008 * S, 0.34 * S, 0.004 * S, 1, 2.6), matLeather));
    blotter.position.set(0.06 * S, L.deskH + 0.004 * S, L.deskCenterZ + 0.07 * S);
    boothBodyGroup.add(blotter);

    const powerHub = markNamedPart(makeMesh('booth_power_hub', makeRecessedPanel(0.15 * S, 0.022 * S, 0.072 * S, 0.012 * S, 0.012 * S, 0.004 * S, { upAxis: '+y' }), matSteel));
    powerHub.position.set(L.innerW * 0.28, L.deskH + 0.006 * S, L.rearInnerZ + 0.08 * S);
    const powerLed = makeMesh('booth_power_led', makeRoundedBox(0.014 * S, 0.006 * S, 0.006 * S, 0.002 * S, 1, 2.5), matGlow, false);
    powerLed.position.set(L.innerW * 0.28 + 0.048 * S, L.deskH + 0.016 * S, L.rearInnerZ + 0.08 * S);
    boothBodyGroup.add(powerHub, powerLed);

    const noteGroup = makeGroup('booth_notebook_group');
    noteGroup.position.set(0.04 * S, L.deskH + 0.008 * S, L.deskCenterZ + 0.06 * S);
    noteGroup.rotation.y = (rand() - 0.5) * 0.08;
    const noteCover = makeMesh('booth_notebook_cover', makeRoundedBox(0.26 * S, 0.008 * S, 0.185 * S, 0.003 * S, 1, 2.5), matBookB);
    noteCover.position.set(0, 0.004 * S, 0);
    const notePageL = makeMesh('booth_notebook_page_l', makeRoundedBox(0.118 * S, 0.008 * S, 0.172 * S, 0.002 * S, 1, 2.5), matPaper);
    notePageL.position.set(-0.062 * S, 0.011 * S, 0);
    const notePageR = makeMesh('booth_notebook_page_r', makeRoundedBox(0.118 * S, 0.008 * S, 0.172 * S, 0.002 * S, 1, 2.5), matPaper);
    notePageR.position.set(0.062 * S, 0.011 * S, 0);
    noteGroup.add(noteCover, notePageL, notePageR);
    boothBodyGroup.add(noteGroup);

    const mugGeo = makeLatheProfile([
        [0, 0], [0.032 * S, 0], [0.036 * S, 0.012 * S], [0.038 * S, 0.088 * S],
        [0.032 * S, 0.090 * S], [0.030 * S, 0.018 * S], [0, 0.018 * S]
    ], 12);
    const mug = makeMesh('booth_study_mug', mugGeo, matCeramic);
    mug.position.set(-L.innerW * 0.32, L.deskH, L.deskCenterZ + 0.04 * S);
    const mugHandle = makeMesh('booth_mug_handle', new THREE.TorusGeometry(0.022 * S, 0.0055 * S, 6, 12, Math.PI), matCeramic);
    mugHandle.position.set(-L.innerW * 0.32 - 0.035 * S, L.deskH + 0.048 * S, L.deskCenterZ + 0.04 * S);
    mugHandle.rotation.z = Math.PI * 0.5;
    boothBodyGroup.add(mug, mugHandle);
    mugGeo.dispose();

    // ---- 5. Front Booth Number Plaque (Mounted Cleanly on Left Wing Edge) ----
    const plaqueFrame = makeMesh('booth_number_plaque', bakeConvexEdgeHighlight(makeRoundedBox(0.012 * S, 0.072 * S, 0.145 * S, 0.004 * S, 1, 2.5)), matBrass);
    plaqueFrame.position.set(L.boothW * 0.5 + 0.006 * S, L.deskH + 0.10 * S, L.boothD * 0.32);
    boothBodyGroup.add(plaqueFrame);
    mountSurfaceDecal('booth_plaque_face', plaqueFrame, plaqueDecalMat, [0.132 * S, 0.062 * S], {
        face: '+x', surfaceOffset: 0.0045, conformToSurface: 'auto'
    });

    // ---- 6. Structure Toggle: Overhead Bookshelf Hutch vs Compact Desk Lamp ----
    if (hasOverheadHutch) {
        const hutchShelf = markNamedPart(makeMesh('booth_hutch_shelf', bakeConvexEdgeHighlight(makeRoundedBox(L.innerW + 0.014 * S, 0.032 * S, L.hutchDepth, 0.008 * S, 2, smooth)), matWood));
        hutchShelf.position.set(0, L.hutchShelfY, L.rearInnerZ + L.hutchDepth * 0.5);
        const hutchLip = makeMesh('booth_hutch_front_lip', makeRoundedBox(L.innerW - 0.01 * S, 0.026 * S, 0.016 * S, 0.004 * S, 1, 2.5), matWoodDark);
        hutchLip.position.set(0, L.hutchShelfY + 0.016 * S, L.rearInnerZ + L.hutchDepth - 0.008 * S);
        boothBodyGroup.add(hutchShelf, hutchLip);

        for (const sx of [-1, 1]) {
            makeStrutBetween(`booth_hutch_bracket_${sx > 0 ? 'l' : 'r'}`,
                [sx * (L.innerW * 0.5 - 0.012 * S), L.hutchShelfY - 0.10 * S, L.rearInnerZ + 0.03 * S],
                [sx * (L.innerW * 0.5 - 0.012 * S), L.hutchShelfY - 0.012 * S, L.rearInnerZ + L.hutchDepth - 0.04 * S],
                0.009 * S, matBrass, { parent: boothBodyGroup, embed: 0.012 * S }
            );
        }

        // Under-shelf warm LED reading light bar
        const lightBarW = L.innerW * 0.58;
        const lightHousing = markNamedPart(makeMesh('booth_light_housing', makeRoundedBox(lightBarW, 0.022 * S, 0.036 * S, 0.006 * S, 2, 2.5), matBrass));
        lightHousing.position.set(0, L.hutchShelfY - 0.024 * S, L.rearInnerZ + L.hutchDepth * 0.62);
        const lightDiffuser = makeMesh('booth_light_diffuser', makeRoundedBox(lightBarW - 0.024 * S, 0.010 * S, 0.022 * S, 0.003 * S, 1, 2.5), matGlow, false);
        lightDiffuser.position.set(0, L.hutchShelfY - 0.034 * S, L.rearInnerZ + L.hutchDepth * 0.62);
        boothBodyGroup.add(lightHousing, lightDiffuser);

        // Cork pinboard with study notes decal
        const corkW = Math.min(0.62 * S, L.innerW * 0.56);
        const corkH = 0.21 * S;
        const corkFrame = markNamedPart(makeMesh('booth_cork_board', makeRecessedPanel(corkW, corkH, 0.022 * S, 0.014 * S, 0.008 * S, 0.004 * S, { upAxis: '+z' }), matWoodDark));
        corkFrame.position.set(-0.04 * S, feltBotY + feltH * 0.54, L.rearInnerZ + 0.032 * S);
        const corkPanel = makeMesh('booth_cork_surface', makeRoundedBox(corkW - 0.032 * S, corkH - 0.032 * S, 0.012 * S, 0.003 * S, 1, 2.5), matCork);
        corkPanel.position.set(-0.04 * S, feltBotY + feltH * 0.54, L.rearInnerZ + 0.036 * S);
        boothBodyGroup.add(corkFrame, corkPanel);
        mountSurfaceDecal('booth_cork_notes_decal', corkPanel, notesDecalMat, [corkW - 0.044 * S, corkH - 0.044 * S], {
            face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto'
        });

        // Shelf books + brass bookend + tiny potted succulent (asymmetric hero detail)
        const bookSpecs = [
            { w: 0.034, h: 0.21, d: 0.16, mat: matBookA, tilt: 0.0 },
            { w: 0.028, h: 0.185, d: 0.15, mat: matBookB, tilt: 0.02 },
            { w: 0.038, h: 0.225, d: 0.165, mat: matBookC, tilt: -0.015 },
            { w: 0.026, h: 0.175, d: 0.145, mat: matBookA, tilt: 0.03 },
            { w: 0.032, h: 0.195, d: 0.155, mat: matLeather, tilt: 0.18 }
        ];
        let bxCursor = -L.innerW * 0.44;
        for (let i = 0; i < bookSpecs.length; i++) {
            const b = bookSpecs[i];
            const bw = b.w * S, bh = b.h * S, bd = b.d * S;
            const book = makeMesh(`booth_shelf_book_${i + 1}`, makeRoundedBox(bw, bh, bd, 0.005 * S, 1, 2.4), b.mat);
            book.position.set(bxCursor + bw * 0.5 + (i === 4 ? 0.022 * S : 0), L.hutchShelfY + 0.016 * S + bh * 0.5, L.rearInnerZ + 0.12 * S);
            book.rotation.z = -b.tilt;
            boothBodyGroup.add(book);
            bxCursor += bw + 0.005 * S;
        }
        const bookend = makeMesh('booth_brass_bookend', makeRoundedBox(0.012 * S, 0.12 * S, 0.11 * S, 0.003 * S, 1, 2.5), matBrass);
        bookend.position.set(bxCursor + 0.048 * S, L.hutchShelfY + 0.076 * S, L.rearInnerZ + 0.12 * S);
        boothBodyGroup.add(bookend);

        const potGeo = makeLatheProfile([[0, 0], [0.032 * S, 0], [0.044 * S, 0.075 * S], [0.038 * S, 0.078 * S], [0, 0.068 * S]], 10);
        const pot = makeMesh('booth_succulent_pot', potGeo, matCeramic);
        pot.position.set(L.innerW * 0.36, L.hutchShelfY + 0.016 * S, L.rearInnerZ + 0.13 * S);
        boothBodyGroup.add(pot);
        potGeo.dispose();
        for (let i = 0; i < 6; i++) {
            const ang = (i / 6) * Math.PI * 2 + 0.25;
            const leaf = makeMesh(`booth_succulent_leaf_${i + 1}`, makeRoundedBox(0.018 * S, 0.042 * S, 0.012 * S, 0.006 * S, 1, 2.2), matLeaf);
            leaf.position.set(L.innerW * 0.36 + Math.cos(ang) * 0.018 * S, L.hutchShelfY + 0.102 * S, L.rearInnerZ + 0.13 * S + Math.sin(ang) * 0.018 * S);
            leaf.rotation.set(Math.sin(ang) * 0.45, -ang, -Math.cos(ang) * 0.45);
            boothBodyGroup.add(leaf);
        }
    } else {
        // Compact arched brass desk lamp when hutch is omitted
        const lx = -L.innerW * 0.34, lz = L.rearInnerZ + 0.12 * S;
        const lampBase = markNamedPart(makeMesh('booth_desk_lamp_base', makeRoundedBox(0.12 * S, 0.022 * S, 0.12 * S, 0.009 * S, 2, 2.5), matSteel));
        lampBase.position.set(lx, L.deskH + 0.011 * S, lz);
        boothBodyGroup.add(lampBase);
        makeStrutBetween('booth_lamp_arm_low', [lx, L.deskH + 0.018 * S, lz], [lx - 0.025 * S, L.deskH + 0.22 * S, lz - 0.02 * S], 0.009 * S, matBrass, { parent: boothBodyGroup });
        makeStrutBetween('booth_lamp_arm_up', [lx - 0.025 * S, L.deskH + 0.22 * S, lz - 0.02 * S], [lx + 0.075 * S, L.deskH + 0.32 * S, lz + 0.07 * S], 0.008 * S, matBrass, { parent: boothBodyGroup });
        const shadeGeo = makeLatheProfile([[0, 0.08 * S], [0.026 * S, 0.08 * S], [0.076 * S, 0], [0.066 * S, 0], [0.020 * S, 0.072 * S], [0, 0.072 * S]], 12);
        const shade = makeMesh('booth_desk_lamp_shade', shadeGeo, matSteel);
        shade.position.set(lx + 0.082 * S, L.deskH + 0.255 * S, lz + 0.078 * S);
        shade.rotation.set(0.30, 0, -0.22);
        const bulb = makeMesh('booth_desk_lamp_bulb', new THREE.SphereGeometry(0.024 * S, 8, 6), matGlow, false);
        bulb.position.set(lx + 0.086 * S, L.deskH + 0.272 * S, lz + 0.082 * S);
        boothBodyGroup.add(shade, bulb);
        shadeGeo.dispose();
    }

    // ---- 7. Back-3/4 Polish: Rear Wainscoting, Cable Channel & Louvered Vents ----
    const rearOuterZ = -L.boothD * 0.5;
    const wainsW = (L.boothW - 0.16 * S) * 0.48;
    const wainsH = Math.min(0.64 * S, rearWallH * 0.52);
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const wains = makeMesh(`booth_rear_wainscot_${tag}`, makeRecessedPanel(wainsW, wainsH, 0.024 * S, 0.028 * S, 0.012 * S, 0.005 * S, { upAxis: '-z' }), matWoodDark);
        wains.position.set(sx * (wainsW * 0.5 + 0.02 * S), L.deskH + 0.18 * S, rearOuterZ - 0.008 * S);
        const cornerBracket = makeMesh(`booth_rear_bracket_${tag}`, makeRoundedBox(0.048 * S, 0.048 * S, 0.014 * S, 0.004 * S, 1, 2.5), matBrass);
        cornerBracket.position.set(sx * (L.boothW * 0.5 - 0.055 * S), L.wallH - 0.06 * S, rearOuterZ - 0.008 * S);
        boothBodyGroup.add(wains, cornerBracket);
    }
    const cableChannel = markNamedPart(makeMesh('booth_rear_cable_channel', makeRecessedPanel(L.boothW * 0.62, 0.11 * S, 0.042 * S, 0.014 * S, 0.024 * S, 0.005 * S, { upAxis: '-z' }), matSteel));
    cableChannel.position.set(0, L.deskH - 0.14 * S, rearOuterZ - 0.018 * S);
    boothBodyGroup.add(cableChannel);
    for (let i = 0; i < 4; i++) {
        const louver = makeMesh(`booth_rear_vent_${i + 1}`, makeRoundedBox(0.24 * S, 0.010 * S, 0.012 * S, 0.002 * S, 1, 2.5), matSteel);
        louver.position.set(0, L.plinthH + 0.18 * S + i * 0.028 * S, rearOuterZ - 0.009 * S);
        louver.rotation.x = 0.25;
        boothBodyGroup.add(louver);
    }

    // ---- 8. Matching Tucked-In Library Chair (Ergonomic Seat at y = 0.45 * S) ----
    const chairGroup = makeGroup('booth_chair_group');
    chairGroup.position.set(L.chairX, 0, L.chairZ);
    chairGroup.rotation.y = -0.10;
    animGroup.add(chairGroup);

    const cSeatBaseY = L.seatH - 0.052 * S;
    const cLegGeo = makeLatheProfile([[0, 0], [0.013 * S, 0], [0.016 * S, 0.04 * S], [0.021 * S, cSeatBaseY + 0.01 * S], [0, cSeatBaseY + 0.01 * S]], 8);
    const cFerGeo = makeLatheProfile([[0, 0], [0.014 * S, 0], [0.017 * S, 0.042 * S], [0, 0.042 * S]], 8);
    const legOffX = L.chairW * 0.5 - 0.042 * S;
    const legOffZ = L.chairD * 0.5 - 0.042 * S;
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const cLeg = makeMesh(`chair_leg_${tag}`, cLegGeo, matWoodDark);
            cLeg.position.set(sx * legOffX, 0, sz * legOffZ);
            const cFer = makeMesh(`chair_ferrule_${tag}`, cFerGeo, matBrass);
            cFer.position.set(sx * legOffX, 0, sz * legOffZ);
            chairGroup.add(cLeg, cFer);
        }
        makeStrutBetween(`chair_stretcher_side_${sx > 0 ? 'l' : 'r'}`, [sx * legOffX, 0.16 * S, -legOffZ], [sx * legOffX, 0.16 * S, legOffZ], 0.011 * S, matWoodDark, { parent: chairGroup, embed: 0.012 * S });
    }
    makeStrutBetween('chair_stretcher_cross', [-legOffX, 0.16 * S, 0], [legOffX, 0.16 * S, 0], 0.011 * S, matWoodDark, { parent: chairGroup, embed: 0.012 * S });
    cLegGeo.dispose();
    cFerGeo.dispose();

    const chairSeatFrame = makeMesh('chair_seat_frame', makeRoundedBox(L.chairW, 0.032 * S, L.chairD, 0.010 * S, 2, smooth), matWoodDark);
    chairSeatFrame.position.set(0, cSeatBaseY + 0.016 * S, 0);
    const chairCushion = markNamedPart(makeMesh('chair_seat_cushion', makeRoundedBox(L.chairW - 0.016 * S, 0.034 * S, L.chairD - 0.016 * S, 0.014 * S, 2, 2.2), matFelt));
    chairCushion.position.set(0, L.seatH - 0.017 * S, 0);
    chairGroup.add(chairSeatFrame, chairCushion);

    const backTopY = L.seatH + 0.35 * S;
    for (const sx of [-1, 1]) {
        makeStrutBetween(`chair_stile_${sx > 0 ? 'l' : 'r'}`,
            [sx * legOffX, cSeatBaseY + 0.01 * S, legOffZ],
            [sx * legOffX, backTopY, legOffZ + 0.045 * S],
            0.016 * S, matWoodDark, { parent: chairGroup, embed: 0.012 * S }
        );
    }
    const chairBackrest = markNamedPart(makeMesh('chair_backrest', bakeConvexEdgeHighlight(makeRoundedBox(L.chairW - 0.01 * S, 0.16 * S, 0.032 * S, 0.012 * S, 2, 2.2)), matFelt));
    chairBackrest.position.set(0, backTopY - 0.075 * S, legOffZ + 0.036 * S);
    chairBackrest.rotation.x = 0.12;
    const chairTopRail = makeMesh('chair_top_rail', bakeConvexEdgeHighlight(makeRoundedBox(L.chairW + 0.012 * S, 0.028 * S, 0.038 * S, 0.009 * S, 2, smooth)), matWoodDark);
    chairTopRail.position.set(0, backTopY + 0.005 * S, legOffZ + 0.045 * S);
    chairGroup.add(chairBackrest, chairTopRail);

    // ---- 9. Sockets & Analytical Colliders ----
    addSocket('tabletop_center', animGroup, [0, L.deskH, L.deskCenterZ], [0, 0, 0], { accepts: ['prop_small', 'pickup', 'tome'] });
    addSocket('seat_point', animGroup, [L.chairX, L.seatH, L.chairZ], [0, Math.PI, 0], { accepts: ['character_driver', 'prop_small'] });
    addSocket('interior_socket', drawerOff, [0, -0.015 * S, -L.drawerD * 0.45], [0, 0, 0], { accepts: ['pickup', 'prop_small', 'tome'] });
    addSocket('top_stack', animGroup, [0, hasOverheadHutch ? L.wallH : L.deskH, L.rearInnerZ + 0.14 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addAutoCollider(boothBodyGroup, { name: 'col_booth_body', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider(chairGroup, { name: 'col_booth_chair', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}