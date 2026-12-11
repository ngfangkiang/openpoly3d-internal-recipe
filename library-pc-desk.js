// Asset: library_pc_desk | Pack: school_campus | OpenPoly3D V1.0 Recipe
// Ergonomic library PC study carrel with sliding keyboard tray, recessed PC tower pedestal,
// articulated OPAC monitor, banker's lamp, and toggleable privacy hutch with reference books.

export const meta = {
    id: 'library_pc_desk',
    name: 'Library PC Desk',
    pack: 'school_campus',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.95, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['workstation_desk', 'openable_drawer', 'computer_terminal', 'surface_placement'],
    sceneTags: ['library', 'desk', 'computer', 'workstation', 'campus', 'study', 'furniture', 'wood', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'classic_oak', options: ['classic_oak', 'campus_birch', 'modern_slate'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        widthSpan: { type: 'number', group: 'proportion', default: 1.36, min: 1.15, max: 1.60, step: 0.05 },
        hasPrivacyHutch: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Classic Oak Study Carrel',
            values: { colorway: 'classic_oak', accentColor: '', widthSpan: 1.36, hasPrivacyHutch: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Open Terminal',
            values: { colorway: 'campus_birch', accentColor: '', widthSpan: 1.15, hasPrivacyHutch: false, openAmount: 0.0, nightMode: false, scale: 0.90 }
        },
        grand_max: {
            label: 'Wide Open-Tray Carrel',
            values: { colorway: 'modern_slate', accentColor: '', widthSpan: 1.60, hasPrivacyHutch: true, openAmount: 0.8, nightMode: false, scale: 1.10 }
        },
        night_or_state: {
            label: 'Late Night Catalog Study',
            values: { colorway: 'classic_oak', accentColor: '#FF9E2C', widthSpan: 1.40, hasPrivacyHutch: true, openAmount: 0.4, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Birch Reading Table',
            values: { colorway: 'campus_birch', accentColor: '#00E5FF', widthSpan: 1.45, hasPrivacyHutch: false, openAmount: 0.2, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['library_reading_chair', 'campus_book_cart', 'oak_library_bookshelf', 'study_carrel_lamp'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, mountOnBounds,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile,
        makeTaperedTube, makeStrutBetween, makeCanvasDecal, mountSurfaceDecal,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['classic_oak', 'campus_birch', 'modern_slate'], 'classic_oak');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const widthSpan = clamp(options.widthSpan, 1.15, 1.60, 1.36);
    const hasPrivacyHutch = options.hasPrivacyHutch !== undefined ? Boolean(options.hasPrivacyHutch) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, widthSpan, hasPrivacyHutch, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        classic_oak: {
            wood: '#946238', woodDark: '#684020', trim: '#D4A24C', frame: '#2E343E',
            pcShell: '#E7E0D2', pcDark: '#3A414A', pad: '#2E5A44', shade: '#1E8A54',
            bookA: '#9E333E', bookB: '#2A558C', bookC: '#C88D32', glow: '#FFAE42', screenGlow: '#7CE8FF'
        },
        campus_birch: {
            wood: '#D6B68A', woodDark: '#A88456', trim: '#B8C4D0', frame: '#47505E',
            pcShell: '#F0F2F5', pcDark: '#3F4754', pad: '#2F6FD6', shade: '#2D8878',
            bookA: '#C93B4B', bookB: '#3B8C5A', bookC: '#D49A3A', glow: '#FFE89E', screenGlow: '#70E4FF'
        },
        modern_slate: {
            wood: '#4B5360', woodDark: '#313742', trim: '#C2CDD8', frame: '#20242B',
            pcShell: '#2E333C', pcDark: '#1C2026', pad: '#3A4E48', shade: '#247BA0',
            bookA: '#C94B4B', bookB: '#3E6FB8', bookC: '#D6A13C', glow: '#00E5FF', screenGlow: '#66F0FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.classic_oak;
    const glowHex = resolveHex(accentColor, pal.glow);
    const screenAccentHex = resolveHex(accentColor, pal.screenGlow);

    const deskW = widthSpan * S;
    const deskD = 0.76 * S;
    const deskH = 0.75 * S;
    const topThick = 0.052 * S;
    const pedW = 0.34 * S;
    const pedX = -(deskW * 0.5 - pedW * 0.5 - 0.045 * S);
    const leftLegX = deskW * 0.5 - 0.08 * S;
    const kneeLeftX = leftLegX - 0.03 * S;
    const kneeRightX = pedX + pedW * 0.5 + 0.015 * S;
    const kneeW = Math.max(0.56 * S, kneeLeftX - kneeRightX);
    const kneeCenterX = (kneeLeftX + kneeRightX) * 0.5;

    const L = strictLayout({
        S,
        deskW,
        deskH,
        deskD,
        topThick,
        apronH: 0.125 * S,
        legH: deskH - topThick,
        leftLegX,
        pedW,
        pedX,
        pedH: deskH - topThick - 0.045 * S,
        pedFootH: 0.045 * S,
        pedD: deskD - 0.10 * S,
        kneeW,
        kneeCenterX,
        drawerW: pedW - 0.05 * S,
        drawerH: 0.135 * S,
        drawerD: deskD - 0.16 * S,
        drawerStroke: 0.28 * S,
        trayW: Math.min(0.64 * S, kneeW - 0.08 * S),
        trayH: 0.024 * S,
        trayD: 0.30 * S,
        trayStroke: 0.24 * S,
        hutchH: 0.44 * S,
        hutchPanelThick: 0.032 * S,
        shelfD: 0.24 * S,
        smooth: roleProfile.smoothness || 2.45
    });

    const matWood = makeMat('mat_desk_wood', 'wood_natural', { color: pal.wood, roughness: 0.72, metalness: 0.02 });
    const matWoodDark = makeMat('mat_desk_wood_dark', 'wood_natural', { color: pal.woodDark, roughness: 0.76, metalness: 0.02 });
    const matTrim = makeMat('mat_desk_trim', 'metal_hardware', { color: pal.trim, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90 });
    const matFrame = makeMat('mat_desk_frame', 'metal_hardware', { color: pal.frame, roughness: 0.36, metalness: 0.50, hdrMetalness: 0.84 });
    const matPcShell = makeMat('mat_pc_shell', 'primary_surface', { color: pal.pcShell, roughness: 0.46, metalness: 0.04 });
    const matPcDark = makeMat('mat_pc_dark', 'secondary_trim', { color: pal.pcDark, roughness: 0.52, metalness: 0.08, microKind: 'panel_lines' });
    const matPad = makeMat('mat_desk_pad', 'secondary_trim', { color: pal.pad, roughness: 0.84, metalness: 0.02, microKind: 'leather' });
    const matBookA = makeMat('mat_book_a', 'cloth_accent', { color: pal.bookA, roughness: 0.82, metalness: 0.01, microKind: 'cloth_fold' });
    const matBookB = makeMat('mat_book_b', 'cloth_accent', { color: pal.bookB, roughness: 0.82, metalness: 0.01, microKind: 'cloth_fold' });
    const matBookC = makeMat('mat_book_c', 'cloth_accent', { color: pal.bookC, roughness: 0.82, metalness: 0.01, microKind: 'cloth_fold' });
    const matPaper = makeMat('mat_book_paper', 'primary_surface', { color: '#F5EEDB', roughness: 0.88, metalness: 0.0 });
    const matLampShade = makeMat('mat_lamp_shade', 'glass_clear', {
        color: pal.shade, roughness: 0.14, metalness: 0.08,
        emissive: pal.shade, emissiveIntensity: nightMode ? 0.55 : 0.08,
        dayEmissive: pal.shade, dayEmissiveIntensity: 0.08,
        nightEmissive: pal.shade, nightEmissiveIntensity: 0.55
    });
    const matGlow = makeMat('mat_desk_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.24,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.24,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const matScreenDecal = makeCanvasDecal('mat_opac_screen', (ctx, w, h) => {
        ctx.fillStyle = '#0F1B2B';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#1B3352';
        ctx.fillRect(0, 0, w, 54);
        ctx.fillStyle = '#D4A24C';
        ctx.fillRect(0, 52, w, 4);
        ctx.fillStyle = '#F5EEDB';
        ctx.font = 'bold 22px sans-serif';
        ctx.fillText('CENTRAL LIBRARY OPAC', 22, 35, w - 120);
        ctx.fillStyle = '#6AE3FF';
        ctx.font = 'bold 16px monospace';
        ctx.fillText('PC-04', w - 82, 34, 70);

        ctx.fillStyle = '#FFFFFF';
        ctx.fillRect(22, 74, w - 140, 34);
        ctx.fillStyle = '#2F6FD6';
        ctx.fillRect(w - 110, 74, 88, 34);
        ctx.fillStyle = '#263240';
        ctx.font = '16px sans-serif';
        ctx.fillText('Search: Digital Architecture...', 32, 97, w - 160);
        ctx.fillStyle = '#FFFFFF';
        ctx.font = 'bold 15px sans-serif';
        ctx.fillText('SEARCH', w - 98, 96, 70);

        const rows = [
            ['QA 76.9', 'Procedural 3D Systems', 'AVAILABLE'],
            ['NA 2542', 'Modern Campus Libraries', 'SHELF B-4'],
            ['TK 5105', 'Open Network Protocols', 'AVAILABLE']
        ];
        rows.forEach((r, idx) => {
            const ry = 128 + idx * 54;
            ctx.fillStyle = idx % 2 === 0 ? '#162840' : '#1D3350';
            ctx.fillRect(22, ry, w - 44, 44);
            ctx.fillStyle = '#FFD166';
            ctx.font = 'bold 15px monospace';
            ctx.fillText(r[0], 34, ry + 27, 90);
            ctx.fillStyle = '#EAF4FF';
            ctx.font = '16px sans-serif';
            ctx.fillText(r[1], 130, ry + 27, 230);
            ctx.fillStyle = r[2] === 'AVAILABLE' ? '#4CE08A' : '#6AE3FF';
            ctx.font = 'bold 13px sans-serif';
            ctx.fillText(r[2], w - 122, ry + 27, 94);
        });
        ctx.fillStyle = '#8FA8C8';
        ctx.font = '13px monospace';
        ctx.fillText('STATUS: ONLINE  |  SESSION 45 MIN  |  QUIET ZONE', 22, h - 14, w - 44);
    }, {
        width: 512, height: 320, transparent: false, roughness: 0.14, metalness: 0.08,
        emissive: screenAccentHex, emissiveIntensity: nightMode ? 1.10 : 0.32,
        dayEmissive: screenAccentHex, dayEmissiveIntensity: 0.32,
        nightEmissive: screenAccentHex, nightEmissiveIntensity: 1.10
    });

    const matPlaqueDecal = makeCanvasDecal('mat_station_plaque', (ctx, w, h) => {
        ctx.fillStyle = '#2A2118';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 8;
        ctx.strokeRect(8, 8, w - 16, h - 16);
        ctx.fillStyle = '#F7E7C2';
        ctx.font = 'bold 40px serif';
        ctx.textAlign = 'center';
        ctx.fillText('STATION 04', w * 0.5, h * 0.54, w - 36);
        ctx.fillStyle = '#D4A24C';
        ctx.font = 'bold 18px sans-serif';
        ctx.fillText('CATALOG TERMINAL', w * 0.5, h * 0.80, w - 36);
    }, { width: 256, height: 128, transparent: false, roughness: 0.28, metalness: 0.35 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.classic_oak;
        const g = rHex(applied.accentColor, p.glow);
        const sg = rHex(applied.accentColor, p.screenGlow);
        if (matByName.mat_desk_wood) matByName.mat_desk_wood.color.set(p.wood);
        if (matByName.mat_desk_wood_dark) matByName.mat_desk_wood_dark.color.set(p.woodDark);
        if (matByName.mat_desk_trim) matByName.mat_desk_trim.color.set(p.trim);
        if (matByName.mat_desk_frame) matByName.mat_desk_frame.color.set(p.frame);
        if (matByName.mat_pc_shell) matByName.mat_pc_shell.color.set(p.pcShell);
        if (matByName.mat_pc_dark) matByName.mat_pc_dark.color.set(p.pcDark);
        if (matByName.mat_desk_pad) matByName.mat_desk_pad.color.set(p.pad);
        if (matByName.mat_book_a) matByName.mat_book_a.color.set(p.bookA);
        if (matByName.mat_book_b) matByName.mat_book_b.color.set(p.bookB);
        if (matByName.mat_book_c) matByName.mat_book_c.color.set(p.bookC);
        if (matByName.mat_lamp_shade) {
            matByName.mat_lamp_shade.color.set(p.shade);
            setDayEmissive(matByName.mat_lamp_shade, p.shade, 0.08);
            setNightEmissive(matByName.mat_lamp_shade, p.shade, 0.55);
        }
        if (matByName.mat_desk_glow) {
            matByName.mat_desk_glow.color.set(g);
            setDayEmissive(matByName.mat_desk_glow, g, 0.24);
            setNightEmissive(matByName.mat_desk_glow, g, 1.55);
        }
        if (matByName.mat_opac_screen) {
            setDayEmissive(matByName.mat_opac_screen, sg, 0.32);
            setNightEmissive(matByName.mat_opac_screen, sg, 1.10);
        }
    });

    // 1. Primary Tabletop, Edge Moulding & Leather Blotter
    const topMesh = markNamedPart(makeMesh(
        'desk_tabletop',
        bakeConvexEdgeHighlight(makeRoundedBox(L.deskW, L.topThick, L.deskD, 0.016 * S, 2, L.smooth)),
        matWood
    ));
    topMesh.position.set(0, L.deskH - L.topThick * 0.5, 0);
    animGroup.add(topMesh);

    const underTrim = makeMesh(
        'desk_top_bezel_trim',
        makeRoundedBox(L.deskW - 0.03 * S, 0.016 * S, L.deskD - 0.03 * S, 0.006 * S, 1, 2.5),
        matWoodDark
    );
    underTrim.position.set(0, L.deskH - L.topThick - 0.004 * S, 0);
    animGroup.add(underTrim);

    const deskBlotter = makeMesh(
        'desk_leather_blotter',
        makeRoundedBox(L.kneeW * 0.76, 0.007 * S, L.deskD * 0.44, 0.003 * S, 1, 2.6),
        matPad
    );
    deskBlotter.position.set(L.kneeCenterX, L.deskH + 0.0035 * S, 0.11 * S);
    animGroup.add(deskBlotter);

    const grommetGeo = makeLatheProfile([[0, 0], [0.034 * S, 0], [0.034 * S, 0.008 * S], [0.024 * S, 0.008 * S], [0.024 * S, 0.003 * S], [0, 0.003 * S]], 12);
    const grommet = makeMesh('desk_cable_grommet', grommetGeo, matTrim);
    grommet.position.set(L.pedX + 0.05 * S, L.deskH - 0.001 * S, -L.deskD * 0.30);
    animGroup.add(grommet);
    grommetGeo.dispose();

    // 2. Left Leg Assembly & Stretcher Frame (Continuous Floor-to-Apron Support)
    const legGeo = makeLatheProfile([
        [0, 0], [0.020 * S, 0], [0.023 * S, 0.055 * S], [0.032 * S, L.legH - 0.03 * S],
        [0.036 * S, L.legH + 0.01 * S], [0, L.legH + 0.01 * S]
    ], 12);
    const ferruleGeo = makeLatheProfile([
        [0, 0], [0.021 * S, 0], [0.025 * S, 0.062 * S], [0, 0.062 * S]
    ], 12);
    for (const sz of [-1, 1]) {
        const tag = sz > 0 ? 'f' : 'b';
        const lz = sz * (L.deskD * 0.5 - 0.095 * S);
        const leg = markNamedPart(makeMesh(`desk_leg_l_${tag}`, legGeo, matWoodDark));
        leg.position.set(L.leftLegX, 0, lz);
        const fer = makeMesh(`desk_ferrule_l_${tag}`, ferruleGeo, matTrim);
        fer.position.set(L.leftLegX, 0, lz);
        animGroup.add(leg, fer);
    }
    legGeo.dispose();
    ferruleGeo.dispose();

    const leftApronY = L.deskH - L.topThick - L.apronH * 0.5 + 0.006 * S;
    const leftSidePanel = markNamedPart(makeMesh(
        'desk_left_side_panel',
        makeRecessedPanel(0.036 * S, 0.44 * S, L.deskD - 0.21 * S, 0.030 * S, 0.014 * S, 0.005 * S, { upAxis: '+x' }),
        matWood
    ));
    leftSidePanel.position.set(L.leftLegX, L.deskH - L.topThick - 0.22 * S, 0);
    animGroup.add(leftSidePanel);

    makeStrutBetween(
        'desk_left_stretcher',
        [L.leftLegX, 0.16 * S, -L.deskD * 0.5 + 0.095 * S],
        [L.leftLegX, 0.16 * S, L.deskD * 0.5 - 0.095 * S],
        0.016 * S, matFrame, { parent: animGroup, embed: 0.018 * S }
    );

    // 3. Rear Modesty Panel, Cable Channel & Outlet Box (Back 3/4 Polish)
    const modestyH = 0.44 * S;
    const modestyW = L.kneeW + 0.08 * S;
    const modestyPanel = markNamedPart(makeMesh(
        'desk_rear_modesty_panel',
        makeRecessedPanel(modestyW, modestyH, 0.036 * S, 0.034 * S, 0.016 * S, 0.006 * S, { upAxis: '-z' }),
        matWood
    ));
    modestyPanel.position.set(L.kneeCenterX, L.deskH - L.topThick - modestyH * 0.5 + 0.008 * S, -L.deskD * 0.5 + 0.085 * S);
    animGroup.add(modestyPanel);

    const cableTray = makeMesh(
        'desk_rear_cable_tray',
        makeRecessedPanel(modestyW * 0.72, 0.085 * S, 0.095 * S, 0.012 * S, 0.068 * S, 0.005 * S, { upAxis: '+y' }),
        matFrame
    );
    cableTray.position.set(L.kneeCenterX, L.deskH - L.topThick - 0.15 * S, -L.deskD * 0.5 + 0.025 * S);
    animGroup.add(cableTray);

    const powerBox = makeMesh(
        'desk_rear_power_box',
        makeRoundedBox(0.14 * S, 0.08 * S, 0.032 * S, 0.006 * S, 1, 2.5),
        matPcDark
    );
    powerBox.position.set(L.kneeCenterX - 0.12 * S, L.deskH - L.topThick - 0.28 * S, -L.deskD * 0.5 + 0.056 * S);
    animGroup.add(powerBox);

    const powerCord = makeMesh(
        'desk_rear_power_cord',
        makeTaperedTube([
            [L.pedX, 0.34 * S, -L.deskD * 0.5 + 0.06 * S],
            [L.pedX + 0.14 * S, 0.38 * S, -L.deskD * 0.5 + 0.02 * S],
            [L.kneeCenterX - 0.12 * S, L.deskH - L.topThick - 0.28 * S, -L.deskD * 0.5 + 0.04 * S]
        ], 0.008 * S, 12, 8),
        matFrame
    );
    animGroup.add(powerCord);

    // 4. Right Pedestal Cabinet (Drawer Bay + Recessed PC Tower Bay + Rear Vent Louvers)
    const pedBaseY = L.pedFootH;
    const pedFootGeo = makeLatheProfile([[0, 0], [0.022 * S, 0], [0.026 * S, L.pedFootH + 0.012 * S], [0, L.pedFootH + 0.012 * S]], 10);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const pf = makeMesh(`pedestal_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, pedFootGeo, matTrim);
            pf.position.set(L.pedX + sx * (L.pedW * 0.5 - 0.045 * S), 0, sz * (L.pedD * 0.5 - 0.055 * S));
            animGroup.add(pf);
        }
    }
    pedFootGeo.dispose();

    const pedFloor = makeMesh(
        'pedestal_floor_plinth',
        makeRoundedBox(L.pedW, 0.032 * S, L.pedD, 0.008 * S, 1, 2.5),
        matWoodDark
    );
    pedFloor.position.set(L.pedX, pedBaseY + 0.016 * S, 0);
    animGroup.add(pedFloor);

    const pedBodyH = L.pedH - 0.032 * S;
    const pedSideW = 0.028 * S;
    for (const sx of [-1, 1]) {
        const sideWall = makeMesh(
            `pedestal_side_${sx > 0 ? 'l' : 'r'}`,
            makeRoundedBox(pedSideW, pedBodyH, L.pedD, 0.006 * S, 1, 2.5),
            matWood
        );
        sideWall.position.set(L.pedX + sx * (L.pedW * 0.5 - pedSideW * 0.5), pedBaseY + 0.032 * S + pedBodyH * 0.5, 0);
        animGroup.add(sideWall);
    }

    const pedMidDividerY = L.deskH - L.topThick - L.drawerH - 0.034 * S;
    const pedDivider = makeMesh(
        'pedestal_mid_divider',
        makeRoundedBox(L.pedW - pedSideW * 1.8, 0.024 * S, L.pedD - 0.02 * S, 0.005 * S, 1, 2.5),
        matWoodDark
    );
    pedDivider.position.set(L.pedX, pedMidDividerY, 0);
    animGroup.add(pedDivider);

    const pedBack = makeMesh(
        'pedestal_rear_vent_panel',
        makeRecessedPanel(L.pedW - 0.016 * S, pedBodyH, 0.030 * S, 0.032 * S, 0.014 * S, 0.005 * S, { upAxis: '-z' }),
        matWoodDark
    );
    pedBack.position.set(L.pedX, pedBaseY + 0.032 * S + pedBodyH * 0.5, -L.pedD * 0.5 + 0.015 * S);
    animGroup.add(pedBack);

    for (let i = 0; i < 4; i++) {
        const louver = makeMesh(
            `pedestal_rear_louver_${i + 1}`,
            makeRoundedBox(L.pedW * 0.56, 0.012 * S, 0.016 * S, 0.003 * S, 1, 2.5),
            matFrame
        );
        louver.position.set(L.pedX, pedBaseY + 0.14 * S + i * 0.055 * S, -L.pedD * 0.5 - 0.002 * S);
        animGroup.add(louver);
    }

    // 5. Recessed Desktop PC Tower inside Lower Pedestal Bay
    const pcW = 0.21 * S;
    const pcH = 0.42 * S;
    const pcD = 0.46 * S;
    const pcY = pedBaseY + 0.032 * S + pcH * 0.5 + 0.008 * S;
    const pcZ = 0.02 * S;
    const pcCase = markNamedPart(makeMesh(
        'pc_tower_chassis',
        bakeConvexEdgeHighlight(makeRoundedBox(pcW, pcH, pcD, 0.014 * S, 2, 2.4)),
        matPcShell
    ));
    pcCase.position.set(L.pedX, pcY, pcZ);
    animGroup.add(pcCase);

    const pcFrontBezel = makeMesh(
        'pc_tower_front_bezel',
        makeRecessedPanel(pcW - 0.024 * S, pcH - 0.03 * S, 0.026 * S, 0.016 * S, 0.012 * S, 0.005 * S, { upAxis: '+z' }),
        matPcDark
    );
    pcFrontBezel.position.set(L.pedX, pcY, pcZ + pcD * 0.5 - 0.004 * S);
    animGroup.add(pcFrontBezel);

    const pcDriveSlot = makeMesh(
        'pc_tower_optical_slot',
        makeRoundedBox(pcW * 0.64, 0.022 * S, 0.016 * S, 0.004 * S, 1, 2.5),
        matFrame
    );
    pcDriveSlot.position.set(L.pedX, pcY + pcH * 0.28, pcZ + pcD * 0.5 + 0.005 * S);
    animGroup.add(pcDriveSlot);

    const pcPowerLed = makeMesh(
        'pc_tower_power_led',
        makeRoundedBox(0.026 * S, 0.012 * S, 0.012 * S, 0.004 * S, 1, 2.5),
        matGlow,
        false
    );
    pcPowerLed.position.set(L.pedX + pcW * 0.24, pcY + pcH * 0.16, pcZ + pcD * 0.5 + 0.006 * S);
    animGroup.add(pcPowerLed);

    for (let i = 0; i < 4; i++) {
        const vent = makeMesh(
            `pc_tower_front_vent_${i + 1}`,
            makeRoundedBox(pcW * 0.62, 0.010 * S, 0.012 * S, 0.003 * S, 1, 2.5),
            matFrame
        );
        vent.position.set(L.pedX, pcY - pcH * 0.06 - i * 0.032 * S, pcZ + pcD * 0.5 + 0.004 * S);
        animGroup.add(vent);
    }

    // 6. Sliding Supply Drawer (prismatic_slide, Zeroed Pivot + OffsetGroup)
    const drawerCenterY = pedMidDividerY + 0.012 * S + L.drawerH * 0.5 + 0.006 * S;
    const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_supply_pivot', animGroup, [L.pedX, drawerCenterY, L.pedD * 0.5 - 0.01 * S], {
        role: 'drawer_slide',
        kind: 'prismatic_slide',
        axes: ['z'],
        limitsMeters: { z: [0, L.drawerStroke] },
        defaultOpenRatio: openAmount
    }));
    const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_supply_offset', { pos: [0, 0, openAmount * L.drawerStroke] });
    const drawerBox = markNamedPart(makeMesh(
        'desk_drawer_box',
        makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.018 * S, L.drawerH * 0.78, 0.005 * S, { upAxis: '+y' }),
        matWood
    ));
    drawerBox.position.set(0, 0, -L.drawerD * 0.5);
    const drawerFront = makeMesh(
        'desk_drawer_front',
        bakeConvexEdgeHighlight(makeRoundedBox(L.pedW - 0.016 * S, L.drawerH + 0.016 * S, 0.024 * S, 0.007 * S, 2, L.smooth)),
        matWood
    );
    drawerFront.position.set(0, 0, 0.008 * S);
    const drawerLabelFrame = makeMesh(
        'desk_drawer_label_pull',
        bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.044 * S, 0.020 * S, 0.005 * S, 1, 2.5)),
        matTrim
    );
    drawerLabelFrame.position.set(0, 0.004 * S, 0.024 * S);
    const drawerCard = makeMesh(
        'desk_drawer_index_card',
        makeRoundedBox(0.078 * S, 0.024 * S, 0.006 * S, 0.002 * S, 1, 2.5),
        matPaper
    );
    drawerCard.position.set(0, 0.004 * S, 0.032 * S);
    drawerOff.add(drawerBox, drawerFront, drawerLabelFrame, drawerCard);

    // 7. Sliding Under-Desk Keyboard Tray (prismatic_slide + Keyboard & Mouse)
    const trayY = L.deskH - L.topThick - 0.068 * S;
    for (const sx of [-1, 1]) {
        const rail = makeMesh(
            `keyboard_rail_${sx > 0 ? 'l' : 'r'}`,
            makeRoundedBox(0.018 * S, 0.056 * S, L.trayD + 0.06 * S, 0.004 * S, 1, 2.5),
            matFrame
        );
        rail.position.set(L.kneeCenterX + sx * (L.trayW * 0.5 + 0.012 * S), trayY + 0.032 * S, L.deskD * 0.5 - L.trayD * 0.5 - 0.05 * S);
        animGroup.add(rail);
    }

    const trayPivot = markNamedPart(mountPivotAtLocal('tray_keyboard_pivot', animGroup, [L.kneeCenterX, trayY, L.deskD * 0.5 - 0.05 * S], {
        role: 'tray_slide',
        kind: 'prismatic_slide',
        axes: ['z'],
        limitsMeters: { z: [0, L.trayStroke] },
        defaultOpenRatio: openAmount
    }));
    const trayOff = makeOffsetGroup(trayPivot, 'tray_keyboard_offset', { pos: [0, 0, openAmount * L.trayStroke] });
    const traySlab = markNamedPart(makeMesh(
        'keyboard_tray_slab',
        bakeConvexEdgeHighlight(makeRoundedBox(L.trayW, L.trayH, L.trayD, 0.008 * S, 2, L.smooth)),
        matWoodDark
    ));
    traySlab.position.set(0, 0, -L.trayD * 0.5);
    const trayWristLip = makeMesh(
        'keyboard_tray_wrist_lip',
        makeRoundedBox(L.trayW - 0.02 * S, 0.012 * S, 0.028 * S, 0.005 * S, 1, 2.5),
        matPad
    );
    trayWristLip.position.set(0, L.trayH * 0.5 + 0.004 * S, -0.024 * S);

    const kbW = Math.min(0.38 * S, L.trayW * 0.62);
    const kbBody = markNamedPart(makeMesh(
        'pc_keyboard_body',
        bakeConvexEdgeHighlight(makeRoundedBox(kbW, 0.020 * S, 0.135 * S, 0.006 * S, 2, 2.4)),
        matPcShell
    ));
    kbBody.position.set(-L.trayW * 0.14, L.trayH * 0.5 + 0.010 * S, -L.trayD * 0.52);
    kbBody.rotation.x = 0.06;

    const kbKeyDeck = makeMesh(
        'pc_keyboard_keys',
        makeRoundedBox(kbW - 0.024 * S, 0.010 * S, 0.098 * S, 0.003 * S, 1, 2.5),
        matPcDark
    );
    kbKeyDeck.position.set(-L.trayW * 0.14, L.trayH * 0.5 + 0.020 * S, -L.trayD * 0.52);
    kbKeyDeck.rotation.x = 0.06;

    const mousePad = makeMesh(
        'pc_mouse_pad',
        makeRoundedBox(0.15 * S, 0.005 * S, 0.17 * S, 0.002 * S, 1, 2.5),
        matPad
    );
    mousePad.position.set(L.trayW * 0.28, L.trayH * 0.5 + 0.0025 * S, -L.trayD * 0.52);

    const mouseBody = markNamedPart(makeMesh(
        'pc_mouse_body',
        bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.028 * S, 0.092 * S, 0.016 * S, 2, 2.2)),
        matPcShell
    ));
    mouseBody.position.set(L.trayW * 0.28, L.trayH * 0.5 + 0.017 * S, -L.trayD * 0.52);
    trayOff.add(traySlab, trayWristLip, kbBody, kbKeyDeck, mousePad, mouseBody);

    // 8. Articulated Library OPAC Monitor (monitor_tilt_pivot + 512px Screen Decal)
    const monX = L.kneeCenterX;
    const monZ = -0.17 * S;
    const monBase = makeMesh(
        'monitor_stand_base',
        bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.020 * S, 0.18 * S, 0.008 * S, 2, 2.5)),
        matFrame
    );
    monBase.position.set(monX, L.deskH + 0.010 * S, monZ);
    animGroup.add(monBase);

    makeStrutBetween(
        'monitor_stand_neck',
        [monX, L.deskH + 0.012 * S, monZ - 0.03 * S],
        [monX, L.deskH + 0.22 * S, monZ - 0.045 * S],
        [0.022 * S, 0.018 * S], matFrame, { parent: animGroup, embed: 0.012 * S }
    );

    const monPivot = markNamedPart(mountPivotAtLocal('monitor_tilt_pivot', animGroup, [monX, L.deskH + 0.23 * S, monZ - 0.015 * S], {
        role: 'monitor_tilt',
        kind: 'rigid_pivot',
        axes: ['x'],
        limitsDeg: { x: [-15, 20] }
    }));
    const monOff = makeOffsetGroup(monPivot, 'monitor_tilt_offset', { rot: [-0.05, 0, 0] });

    const monW = 0.52 * S;
    const monH = 0.34 * S;
    const monD = 0.046 * S;
    const monHousing = markNamedPart(makeMesh(
        'monitor_bezel_housing',
        makeRecessedPanel(monW, monH, monD, 0.026 * S, 0.018 * S, 0.008 * S, { upAxis: '+z' }),
        matPcShell
    ));
    monHousing.position.set(0, 0.04 * S, 0.022 * S);

    const monScreenBacking = makeMesh(
        'monitor_screen_plate',
        makeRoundedBox(monW - 0.054 * S, monH - 0.054 * S, 0.010 * S, 0.003 * S, 1, 2.5),
        matPcDark
    );
    monScreenBacking.position.set(0, 0.04 * S, 0.022 * S + monD * 0.5 - 0.017 * S);

    const monRearHub = makeMesh(
        'monitor_rear_vesa_hub',
        makeRoundedBox(0.18 * S, 0.14 * S, 0.026 * S, 0.008 * S, 2, 2.4),
        matPcDark
    );
    monRearHub.position.set(0, 0.04 * S, -0.008 * S);

    const monLed = makeMesh(
        'monitor_status_led',
        makeRoundedBox(0.018 * S, 0.008 * S, 0.008 * S, 0.003 * S, 1, 2.5),
        matGlow,
        false
    );
    monLed.position.set(monW * 0.38, 0.04 * S - monH * 0.44, 0.022 * S + monD * 0.5 + 0.002 * S);

    monOff.add(monHousing, monScreenBacking, monRearHub, monLed);
    mountSurfaceDecal('monitor_opac_decal', monScreenBacking, matScreenDecal, [monW - 0.062 * S, monH - 0.062 * S], {
        face: '+z', surfaceOffset: 0.0045, parent: monOff
    });

    // 9. Emerald Banker's Desk Lamp (Back-Left Accent)
    const lampX = L.leftLegX - 0.12 * S;
    const lampZ = -L.deskD * 0.24;
    const lampBaseGeo = makeLatheProfile([
        [0, 0], [0.072 * S, 0], [0.068 * S, 0.018 * S], [0.044 * S, 0.032 * S], [0.018 * S, 0.044 * S], [0, 0.044 * S]
    ], 14);
    const lampBase = markNamedPart(makeMesh('banker_lamp_base', lampBaseGeo, matTrim));
    lampBase.position.set(lampX, L.deskH, lampZ);
    animGroup.add(lampBase);
    lampBaseGeo.dispose();

    const lampStem = makeMesh(
        'banker_lamp_stem',
        makeTaperedTube([
            [lampX, L.deskH + 0.036 * S, lampZ],
            [lampX + 0.01 * S, L.deskH + 0.18 * S, lampZ - 0.015 * S],
            [lampX - 0.02 * S, L.deskH + 0.29 * S, lampZ + 0.025 * S]
        ], 0.010 * S, 10, 8),
        matTrim
    );
    animGroup.add(lampStem);

    const lampShade = markNamedPart(makeMesh(
        'banker_lamp_shade',
        makeRoundedBox(0.18 * S, 0.068 * S, 0.11 * S, 0.026 * S, 2, 2.2),
        matLampShade
    ));
    lampShade.position.set(lampX - 0.035 * S, L.deskH + 0.295 * S, lampZ + 0.045 * S);
    lampShade.rotation.set(0.24, -0.45, -0.10);
    animGroup.add(lampShade);

    const lampBulb = makeMesh(
        'banker_lamp_bulb',
        new THREE.SphereGeometry(0.024 * S, 8, 6),
        matGlow,
        false
    );
    lampBulb.position.set(lampX - 0.035 * S, L.deskH + 0.272 * S, lampZ + 0.045 * S);
    animGroup.add(lampBulb);

    // 10. Desktop Library Props (Brass Pen Cup + Pencils + Stacked Reference Books)
    const cupX = L.pedX + 0.06 * S;
    const cupZ = 0.16 * S;
    const cupGeo = makeLatheProfile([
        [0, 0], [0.036 * S, 0], [0.040 * S, 0.095 * S], [0.034 * S, 0.095 * S], [0.030 * S, 0.014 * S], [0, 0.014 * S]
    ], 12);
    const penCup = makeMesh('desk_pen_cup', cupGeo, matTrim);
    penCup.position.set(cupX, L.deskH, cupZ);
    animGroup.add(penCup);
    cupGeo.dispose();

    makeStrutBetween('desk_pencil_1', [cupX - 0.008 * S, L.deskH + 0.018 * S, cupZ], [cupX - 0.032 * S, L.deskH + 0.145 * S, cupZ + 0.012 * S], 0.0045 * S, matBookC, { parent: animGroup });
    makeStrutBetween('desk_pencil_2', [cupX + 0.006 * S, L.deskH + 0.018 * S, cupZ - 0.005 * S], [cupX + 0.028 * S, L.deskH + 0.138 * S, cupZ - 0.018 * S], 0.0045 * S, matBookB, { parent: animGroup });

    const deskBook1 = makeMesh('desk_book_bottom', makeRoundedBox(0.17 * S, 0.032 * S, 0.23 * S, 0.005 * S, 1, 2.5), matBookA);
    deskBook1.position.set(L.pedX - 0.02 * S, L.deskH + 0.016 * S, -0.05 * S);
    deskBook1.rotation.y = (rand() - 0.5) * 0.08 + 0.08;
    const deskBook2 = makeMesh('desk_book_top', makeRoundedBox(0.15 * S, 0.026 * S, 0.20 * S, 0.005 * S, 1, 2.5), matBookB);
    deskBook2.position.set(L.pedX - 0.015 * S, L.deskH + 0.045 * S, -0.055 * S);
    deskBook2.rotation.y = -0.14 + (rand() - 0.5) * 0.06;
    animGroup.add(deskBook1, deskBook2);

    // 11. Structure Knob: Library Study-Carrel Privacy Hutch + Reference Bookshelf + Station Plaque
    let topStackY = L.deskH;
    let topStackZ = -0.10 * S;
    if (hasPrivacyHutch) {
        const hutchBackY = L.deskH + L.hutchH * 0.5 - 0.008 * S;
        const hutchBackZ = -L.deskD * 0.5 + L.hutchPanelThick * 0.5 + 0.012 * S;
        const hutchBack = markNamedPart(makeMesh(
            'carrel_hutch_back',
            makeRecessedPanel(L.deskW - 0.04 * S, L.hutchH, L.hutchPanelThick, 0.032 * S, 0.012 * S, 0.005 * S, { upAxis: '-z' }),
            matWood
        ));
        hutchBack.position.set(0, hutchBackY, hutchBackZ);
        animGroup.add(hutchBack);

        const wingPts = [
            [-L.deskD * 0.5 + 0.012 * S, 0],
            [L.deskD * 0.42, 0],
            [L.deskD * 0.42, 0.14 * S],
            [L.deskD * 0.10, L.hutchH],
            [-L.deskD * 0.5 + 0.012 * S, L.hutchH]
        ];
        const wingGeo = makeBeveledExtrude(wingPts, L.hutchPanelThick, 0.005 * S, { axis: 'x', cornerRadius: 0.025 * S, cornerSegments: 3 });
        for (const sx of [-1, 1]) {
            const wing = markNamedPart(makeMesh(`carrel_hutch_wing_${sx > 0 ? 'l' : 'r'}`, wingGeo, matWood));
            wing.position.set(sx * (L.deskW * 0.5 - L.hutchPanelThick * 0.5 - 0.018 * S), L.deskH - 0.008 * S, 0);
            animGroup.add(wing);
        }
        wingGeo.dispose();

        const shelfY = L.deskH + L.hutchH - 0.018 * S;
        const shelfZ = -L.deskD * 0.5 + L.shelfD * 0.5 + 0.014 * S;
        const upperShelf = markNamedPart(makeMesh(
            'carrel_upper_shelf',
            bakeConvexEdgeHighlight(makeRoundedBox(L.deskW - 0.05 * S, 0.034 * S, L.shelfD, 0.008 * S, 2, L.smooth)),
            matWoodDark
        ));
        upperShelf.position.set(0, shelfY, shelfZ);
        animGroup.add(upperShelf);

        const taskLight = makeMesh(
            'carrel_under_shelf_light',
            makeRoundedBox(L.deskW * 0.46, 0.012 * S, 0.022 * S, 0.004 * S, 1, 2.5),
            matGlow,
            false
        );
        taskLight.position.set(L.kneeCenterX, shelfY - 0.020 * S, shelfZ + L.shelfD * 0.25);
        animGroup.add(taskLight);

        const plaqueFrame = makeMesh(
            'carrel_station_plaque_frame',
            bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.052 * S, 0.014 * S, 0.004 * S, 1, 2.5)),
            matTrim
        );
        mountOnBounds(plaqueFrame, upperShelf, '+z', 0.003 * S, [L.pedX, 0, 0], animGroup);
        mountSurfaceDecal('carrel_station_plaque_decal', plaqueFrame, matPlaqueDecal, [0.144 * S, 0.042 * S], {
            face: '+z', surfaceOffset: 0.0045, parent: animGroup
        });

        const shelfTopY = shelfY + 0.017 * S;
        const bookMats = [matBookA, matBookB, matBookC, matBookA, matBookB];
        const bookStartX = -L.deskW * 0.34;
        for (let i = 0; i < 5; i++) {
            const bH = (0.17 + (i % 3) * 0.024) * S;
            const bW = (0.030 + (i % 2) * 0.008) * S;
            const bk = makeMesh(`shelf_book_${i + 1}`, makeRoundedBox(bW, bH, 0.14 * S, 0.004 * S, 1, 2.5), bookMats[i]);
            bk.position.set(bookStartX + i * 0.040 * S, shelfTopY + bH * 0.5 - 0.002 * S, shelfZ);
            bk.rotation.z = (i === 4 ? -0.14 : (rand() - 0.5) * 0.04);
            animGroup.add(bk);
        }
        const bookend = makeMesh('shelf_bookend_brass', makeRoundedBox(0.018 * S, 0.13 * S, 0.11 * S, 0.004 * S, 1, 2.5), matTrim);
        bookend.position.set(bookStartX - 0.032 * S, shelfTopY + 0.064 * S, shelfZ);
        animGroup.add(bookend);

        topStackY = shelfTopY;
        topStackZ = shelfZ;
    }

    // 12. Standard Sockets & Analytical Colliders
    addSocket('tabletop_center', animGroup, [L.kneeCenterX, L.deskH, 0.10 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup', 'tome'] });
    addSocket('monitor_slot', animGroup, [monX, L.deskH, monZ], [0, 0, 0], { accepts: ['prop_small'] });
    addSocket('cup_slot', animGroup, [cupX, L.deskH, cupZ], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('interior_socket', drawerOff, [0, -0.02 * S, -L.drawerD * 0.45], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    addSocket('top_stack', animGroup, [0.15 * S, topStackY, topStackZ], [0, 0, 0], { accepts: ['prop_small', 'tome', 'pickup'] });

    addAutoCollider(animGroup, { name: 'col_library_pc_desk', type: 'box', parentNode: animGroup, layer: 'prop' });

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