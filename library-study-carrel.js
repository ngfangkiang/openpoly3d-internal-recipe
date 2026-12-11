// Asset: library_study_carrel | Pack: school_campus | OpenPoly3D V1.0 Recipe
// Archetype: ergonomic_furniture | Rig: hinge_mechanism | Pivot: bottom-center (bottom-only)
// Features: curved privacy wings, acoustic felt liners, sliding drawer, upper book hutch, banker lamp, dual-side decals

export const meta = {
    id: 'library_study_carrel',
    name: 'Library Study Carrel',
    pack: 'school_campus',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.88, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['workstation_desk', 'openable_drawer', 'surface_placement', 'reading_light'],
    sceneTags: ['library', 'study', 'carrel', 'desk', 'school', 'campus', 'wood', 'furniture', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'oak_brass', options: ['oak_brass', 'walnut_emerald', 'birch_slate'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        widthSpan: { type: 'number', group: 'proportion', default: 1.15, min: 0.95, max: 1.35, step: 0.08 },
        studyKit: { type: 'select', group: 'structure', default: 'full_hutch', options: ['full_hutch', 'shelf_only', 'open_desk'] },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Classic Oak Carrel',
            values: { colorway: 'oak_brass', accentColor: '', widthSpan: 1.15, studyKit: 'full_hutch', openAmount: 0.0, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Open Carrel',
            values: { colorway: 'birch_slate', accentColor: '', widthSpan: 0.95, studyKit: 'open_desk', openAmount: 0.0, nightMode: false, scale: 0.90 }
        },
        grand_max: {
            label: 'Grand Scholar Carrel',
            values: { colorway: 'walnut_emerald', accentColor: '', widthSpan: 1.35, studyKit: 'full_hutch', openAmount: 0.8, nightMode: false, scale: 1.10 }
        },
        night_or_state: {
            label: 'Late Night Reading',
            values: { colorway: 'walnut_emerald', accentColor: '#FF9E2C', widthSpan: 1.23, studyKit: 'full_hutch', openAmount: 0.4, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Nordic Shelf Carrel',
            values: { colorway: 'birch_slate', accentColor: '#00E5FF', widthSpan: 1.15, studyKit: 'shelf_only', openAmount: 0.2, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['library_reading_chair', 'rolling_book_cart', 'tall_oak_bookshelf', 'campus_checkout_desk'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, mountOnBounds,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile,
        makeTaperedTube, makeStrutBetween, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['oak_brass', 'walnut_emerald', 'birch_slate'], 'oak_brass');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const widthSpan = clamp(options.widthSpan, 0.95, 1.35, 1.15);
    const studyKit = pick(options.studyKit, ['full_hutch', 'shelf_only', 'open_desk'], 'full_hutch');
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, widthSpan, studyKit, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        oak_brass: {
            wood: '#9C6B3F', woodDark: '#6E4726', felt: '#486A5C', metal: '#D4A24C',
            frame: '#3A414A', leather: '#5A3A22', shade: '#2D6E4E', page: '#F5ECDC',
            bookA: '#B83D4B', bookB: '#2F5FA8', bookC: '#3B7A57', glow: '#FF9E2C'
        },
        walnut_emerald: {
            wood: '#6E4726', woodDark: '#472D18', felt: '#2E5B47', metal: '#D9AE54',
            frame: '#2C313A', leather: '#3B4D46', shade: '#1F6B48', page: '#F6EEDF',
            bookA: '#9E3240', bookB: '#C78A38', bookC: '#34588C', glow: '#FFB347'
        },
        birch_slate: {
            wood: '#D6B98E', woodDark: '#A38358', felt: '#3D5270', metal: '#B8C4D0',
            frame: '#3C434F', leather: '#475366', shade: '#2F6FD6', page: '#F7F4EC',
            bookA: '#C94B56', bookB: '#3E8264', bookC: '#D4943A', glow: '#AEEBFF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.oak_brass;
    const glowHex = resolveHex(accentColor, pal.glow);

    const deskW = widthSpan * S;
    const panelThick = 0.038 * S;
    const innerW = deskW - panelThick * 2;
    const deskD = 0.74 * S;
    const deskH = 0.75 * S;
    const topThick = 0.044 * S;
    const carrelH = 1.32 * S;
    const footH = 0.045 * S;
    const apronH = 0.112 * S;
    const drawerW = Math.min(0.46 * S, innerW * 0.48);
    const drawerH = 0.088 * S;
    const drawerD = 0.46 * S;

    const L = strictLayout({
        S, deskW, panelThick, innerW, deskD, halfD: deskD * 0.5, deskH, topThick,
        carrelH, footH, apronH, drawerW, drawerH, drawerD, drawerStroke: 0.28 * S,
        shelfY: 1.07 * S, shelfD: 0.25 * S, shelfThick: 0.030 * S,
        hasUpperShelf: studyKit !== 'open_desk',
        hasBankerLamp: studyKit === 'full_hutch',
        sm: roleProfile.smoothness || 2.45
    });

    const matWood = makeMat('mat_carrel_wood', 'wood_natural', { color: pal.wood, roughness: 0.72, metalness: 0.02, weathering: 'subtle' });
    const matWoodDark = makeMat('mat_carrel_wood_dark', 'wood_natural', { color: pal.woodDark, roughness: 0.76, metalness: 0.02 });
    const matFelt = makeMat('mat_carrel_felt', 'cloth_accent', { color: pal.felt, roughness: 0.88, metalness: 0.0, microKind: 'cloth_fold' });
    const matMetal = makeMat('mat_carrel_metal', 'metal_hardware', { color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90 });
    const matFrame = makeMat('mat_carrel_frame', 'metal_hardware', { color: pal.frame, roughness: 0.34, metalness: 0.52, hdrMetalness: 0.84 });
    const matLeather = makeMat('mat_carrel_leather', 'secondary_trim', { color: pal.leather, roughness: 0.80, metalness: 0.02, microKind: 'leather' });
    const matShade = makeMat('mat_carrel_shade', 'glass_clear', { color: pal.shade, roughness: 0.14, metalness: 0.18, clearcoat: 0.65, clearcoatRoughness: 0.12 });
    const matPage = makeMat('mat_carrel_page', 'primary_surface', { color: pal.page, roughness: 0.86, metalness: 0.0 });
    const matBookA = makeMat('mat_carrel_book_a', 'primary_surface', { color: pal.bookA, roughness: 0.70, metalness: 0.02, microKind: 'leather' });
    const matBookB = makeMat('mat_carrel_book_b', 'secondary_trim', { color: pal.bookB, roughness: 0.72, metalness: 0.02, microKind: 'cloth_fold' });
    const matBookC = makeMat('mat_carrel_book_c', 'cloth_accent', { color: pal.bookC, roughness: 0.74, metalness: 0.02, microKind: 'cloth_fold' });
    const matGlow = makeMat('mat_carrel_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const noticeDecalMat = makeCanvasDecal('decal_study_notice', (ctx, w, h) => {
        ctx.fillStyle = '#F7F1E1';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = pal.felt;
        ctx.fillRect(0, 0, w, Math.round(h * 0.26));
        ctx.fillStyle = '#FFF6E5';
        ctx.font = 'bold 28px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('QUIET STUDY · CARREL 04B', w * 0.5, Math.round(h * 0.18), w - 28);
        ctx.fillStyle = '#4A3A2C';
        ctx.font = 'bold 20px sans-serif';
        ctx.textAlign = 'left';
        ctx.fillText('LIBRARY HOURS: 08:00 - 22:00', 26, Math.round(h * 0.44), w - 52);
        ctx.fillStyle = '#7A6855';
        ctx.font = '18px sans-serif';
        ctx.fillText('• Keep voices & devices silent', 26, Math.round(h * 0.62), w - 52);
        ctx.fillText('• Power & USB-C dock on right', 26, Math.round(h * 0.78), w - 52);
        ctx.fillStyle = '#FFE074';
        ctx.fillRect(w - 118, h - 86, 92, 68);
        ctx.fillStyle = '#B83D4B';
        ctx.beginPath();
        ctx.arc(w - 72, h - 78, 7, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#3E3326';
        ctx.font = 'bold 14px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('EXAM WEEK', w - 72, h - 46, 80);
    }, { width: 512, height: 256, roughness: 0.84, metalness: 0.0, transparent: false });

    const plaqueDecalMat = makeCanvasDecal('decal_rear_plaque', (ctx, w, h) => {
        ctx.fillStyle = '#2B241D';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 10;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = '#F2D086';
        ctx.font = 'bold 34px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('CARREL 04B', w * 0.5, h * 0.58, w - 44);
        ctx.font = '18px sans-serif';
        ctx.fillText('CAMPUS CENTRAL LIBRARY', w * 0.5, h * 0.82, w - 44);
    }, { width: 512, height: 192, roughness: 0.32, metalness: 0.48, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.oak_brass;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_carrel_wood) matByName.mat_carrel_wood.color.set(p.wood);
        if (matByName.mat_carrel_wood_dark) matByName.mat_carrel_wood_dark.color.set(p.woodDark);
        if (matByName.mat_carrel_felt) matByName.mat_carrel_felt.color.set(p.felt);
        if (matByName.mat_carrel_metal) matByName.mat_carrel_metal.color.set(p.metal);
        if (matByName.mat_carrel_frame) matByName.mat_carrel_frame.color.set(p.frame);
        if (matByName.mat_carrel_leather) matByName.mat_carrel_leather.color.set(p.leather);
        if (matByName.mat_carrel_shade) matByName.mat_carrel_shade.color.set(p.shade);
        if (matByName.mat_carrel_book_a) matByName.mat_carrel_book_a.color.set(p.bookA);
        if (matByName.mat_carrel_book_b) matByName.mat_carrel_book_b.color.set(p.bookB);
        if (matByName.mat_carrel_book_c) matByName.mat_carrel_book_c.color.set(p.bookC);
        if (matByName.mat_carrel_glow) {
            matByName.mat_carrel_glow.color.set(g);
            setDayEmissive(matByName.mat_carrel_glow, g, 0.22);
            setNightEmissive(matByName.mat_carrel_glow, g, 1.55);
        }
    });

    // 1. Primary Structure: Sculpted Curved Privacy Side Walls & Brass Leveling Feet
    const sidePts = [
        [-L.halfD, L.footH],
        [L.halfD, L.footH],
        [L.halfD, L.deskH + 0.02 * S],
        [L.halfD * 0.78, L.deskH + 0.16 * S],
        [L.halfD * 0.36, L.carrelH - 0.07 * S],
        [L.halfD * 0.08, L.carrelH],
        [-L.halfD, L.carrelH]
    ];
    const sideWallGeo = makeBeveledExtrude(sidePts, L.panelThick, 0.008 * S, {
        axis: 'x', cornerRadius: 0.032 * S, cornerSegments: 4, bevelSegments: 2
    });
    const footGeo = makeLatheProfile([
        [0, 0], [0.024 * S, 0], [0.024 * S, 0.012 * S],
        [0.016 * S, 0.016 * S], [0.016 * S, L.footH + 0.016 * S], [0, L.footH + 0.016 * S]
    ], 10);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const wx = sgn * (L.deskW * 0.5 - L.panelThick * 0.5);
        const wall = markNamedPart(makeMesh(`carrel_wall_${tag}`, sideWallGeo, matWood));
        wall.position.set(wx, 0, 0);
        animGroup.add(wall);

        for (const sz of [-1, 1]) {
            const ft = makeMesh(`carrel_foot_${tag}_${sz > 0 ? 'f' : 'b'}`, footGeo, matMetal);
            ft.position.set(wx, 0, sz * (L.halfD - 0.08 * S));
            animGroup.add(ft);
        }

        // Inner acoustic felt side liner
        const feltSide = makeMesh(`carrel_felt_${tag}`, makeRoundedBox(0.014 * S, L.carrelH - L.deskH - 0.11 * S, L.deskD * 0.56, 0.006 * S, 1, L.sm), matFelt);
        feltSide.position.set(sgn * (L.innerW * 0.5 - 0.006 * S), L.deskH + (L.carrelH - L.deskH) * 0.5 - 0.01 * S, -L.halfD * 0.34);
        animGroup.add(feltSide);
    }
    sideWallGeo.dispose();
    footGeo.dispose();

    // 2. Back Privacy Wall (Recessed Rear Wainscoting for BACK 3/4) + Top Cap + Rear Plaque & Cable Channel
    const backWallH = L.carrelH - 0.16 * S;
    const backPanel = markNamedPart(makeMesh('carrel_back_panel', makeRecessedPanel(
        L.innerW + 0.016 * S, backWallH, L.panelThick, 0.055 * S, 0.016 * S, 0.006 * S, { upAxis: '-z' }
    ), matWood));
    backPanel.position.set(0, 0.16 * S + backWallH * 0.5, -L.halfD + L.panelThick * 0.5);
    animGroup.add(backPanel);

    const topCap = markNamedPart(makeMesh('carrel_top_cap', makeRoundedBox(L.deskW + 0.018 * S, 0.032 * S, L.panelThick + 0.022 * S, 0.010 * S, 2, L.sm), matWoodDark));
    topCap.position.set(0, L.carrelH + 0.012 * S, -L.halfD + L.panelThick * 0.5);
    animGroup.add(topCap);

    // Rear brass number plaque on -Z top rail
    const rearPlaque = makeMesh('carrel_rear_plaque', bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.085 * S, 0.012 * S, 0.004 * S, 1, 2.5)), matMetal);
    mountOnBounds(rearPlaque, backPanel, '-z', 0.002 * S, [0, backWallH * 0.34, 0], animGroup);
    mountSurfaceDecal('carrel_rear_plaque_decal', rearPlaque, plaqueDecalMat, [0.215 * S, 0.068 * S], {
        face: '-z', surfaceOffset: 0.0045, conformToSurface: 'auto'
    });

    // Rear cable management tray & modesty stretcher
    const rearCableTray = makeMesh('carrel_rear_cable_tray', makeRecessedPanel(L.innerW * 0.62, 0.075 * S, 0.075 * S, 0.010 * S, 0.058 * S, 0.004 * S, { upAxis: '+y' }), matFrame);
    rearCableTray.position.set(0, L.deskH - 0.14 * S, -L.halfD - 0.028 * S);
    const footrestBar = makeMesh('carrel_footrest_bar', makeRoundedBox(L.innerW + 0.02 * S, 0.038 * S, 0.048 * S, 0.010 * S, 2, L.sm), matWoodDark);
    footrestBar.position.set(0, 0.19 * S, -L.halfD + 0.16 * S);
    const footrestGuard = makeMesh('carrel_footrest_brass_guard', makeRoundedBox(L.innerW * 0.54, 0.012 * S, 0.052 * S, 0.004 * S, 1, 2.5), matMetal);
    footrestGuard.position.set(0, 0.212 * S, -L.halfD + 0.16 * S);
    animGroup.add(rearCableTray, footrestBar, footrestGuard);

    // Inner back acoustic felt liner & pinned quiet-study notice card
    const feltBack = makeMesh('carrel_felt_back', makeRoundedBox(L.innerW - 0.03 * S, L.carrelH - L.deskH - 0.09 * S, 0.016 * S, 0.006 * S, 1, L.sm), matFelt);
    feltBack.position.set(0, L.deskH + (L.carrelH - L.deskH) * 0.5 - 0.005 * S, -L.halfD + L.panelThick + 0.007 * S);
    animGroup.add(feltBack);

    const noticeCard = makeMesh('carrel_notice_card', makeRoundedBox(0.32 * S, 0.16 * S, 0.008 * S, 0.003 * S, 1, 2.6), matWoodDark);
    mountOnBounds(noticeCard, feltBack, '+z', 0.002 * S, [L.innerW * 0.18, -0.09 * S, 0], animGroup);
    mountSurfaceDecal('carrel_notice_decal', noticeCard, noticeDecalMat, [0.295 * S, 0.142 * S], {
        face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto'
    });

    // 3. Ergonomic Desktop, Leather Blotter, Open Study Book & Recessed Power Dock
    const desktop = markNamedPart(makeMesh('carrel_desktop', makeRoundedBox(L.innerW + 0.02 * S, L.topThick, L.deskD - 0.04 * S, 0.014 * S, 2, L.sm), matWood));
    desktop.position.set(0, L.deskH - L.topThick * 0.5, 0.01 * S);
    animGroup.add(desktop);

    const blotter = makeMesh('carrel_desk_blotter', makeRoundedBox(L.innerW * 0.52, 0.007 * S, L.deskD * 0.48, 0.004 * S, 1, 2.6), matLeather);
    blotter.position.set(-0.04 * S, L.deskH + 0.0035 * S, 0.08 * S);
    animGroup.add(blotter);

    // Open textbook resting on the blotter
    const bookGroup = makeMesh('carrel_open_book_cover', makeRoundedBox(0.28 * S, 0.008 * S, 0.20 * S, 0.003 * S, 1, 2.5), matBookB);
    bookGroup.position.set(-0.06 * S, L.deskH + 0.011 * S, 0.08 * S);
    bookGroup.rotation.y = (rand() - 0.5) * 0.09;
    const pageL = makeMesh('carrel_open_book_page_l', makeRoundedBox(0.128 * S, 0.012 * S, 0.186 * S, 0.004 * S, 1, 2.5), matPage);
    pageL.position.set(-0.068 * S, 0.008 * S, 0);
    pageL.rotation.z = 0.05;
    const pageR = makeMesh('carrel_open_book_page_r', makeRoundedBox(0.128 * S, 0.012 * S, 0.186 * S, 0.004 * S, 1, 2.5), matPage);
    pageR.position.set(0.068 * S, 0.008 * S, 0);
    pageR.rotation.z = -0.05;
    bookGroup.add(pageL, pageR);
    animGroup.add(bookGroup);

    // Recessed Power / USB-C Desktop Dock + Brass Cable Grommet
    const powerDock = markNamedPart(makeMesh('carrel_power_dock', makeRecessedPanel(0.15 * S, 0.022 * S, 0.065 * S, 0.012 * S, 0.012 * S, 0.004 * S, { upAxis: '+y' }), matFrame));
    powerDock.position.set(L.innerW * 0.34, L.deskH + 0.003 * S, -L.halfD + 0.11 * S);
    const grommetGeo = makeLatheProfile([[0, 0], [0.026 * S, 0], [0.026 * S, 0.012 * S], [0.018 * S, 0.012 * S], [0.018 * S, 0.004 * S], [0, 0.004 * S]], 12);
    const grommet = makeMesh('carrel_cable_grommet', grommetGeo, matMetal);
    grommet.position.set(-L.innerW * 0.36, L.deskH - 0.002 * S, -L.halfD + 0.10 * S);
    animGroup.add(powerDock, grommet);
    grommetGeo.dispose();

    // 4. Under-Desk Apron & Articulated Sliding Stationery Drawer (prismatic_slide)
    const apronY = L.deskH - L.topThick - L.apronH * 0.5 + 0.006 * S;
    const frontApronRail = makeMesh('carrel_apron_rail', makeRoundedBox(L.innerW + 0.016 * S, 0.028 * S, 0.036 * S, 0.006 * S, 1, 2.5), matWoodDark);
    frontApronRail.position.set(0, L.deskH - L.topThick - 0.012 * S, L.halfD - 0.06 * S);
    animGroup.add(frontApronRail);

    const drawerX = L.innerW * 0.5 - L.drawerW * 0.5 - 0.045 * S;
    const drawerHousing = makeMesh('carrel_drawer_housing', makeRecessedPanel(L.drawerW + 0.036 * S, L.drawerH + 0.030 * S, L.drawerD + 0.04 * S, 0.016 * S, L.drawerD * 0.92, 0.005 * S, { upAxis: '+z' }), matWoodDark);
    drawerHousing.position.set(drawerX, apronY, L.halfD - L.drawerD * 0.5 - 0.05 * S);
    animGroup.add(drawerHousing);

    const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_main_pivot', animGroup, [drawerX, apronY, L.halfD - 0.045 * S], {
        role: 'drawer_slide', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [0, L.drawerStroke] }, defaultOpenRatio: openAmount
    }));
    const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_slide_offset', { pos: [0, 0, openAmount * L.drawerStroke] });

    const drawerBox = markNamedPart(makeMesh('carrel_drawer_box', makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.018 * S, L.drawerH * 0.78, 0.005 * S, { upAxis: '+y' }), matWood));
    drawerBox.position.set(0, 0, -L.drawerD * 0.5);
    const drawerFront = makeMesh('carrel_drawer_front', bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.020 * S, L.drawerH + 0.016 * S, 0.022 * S, 0.007 * S, 2, L.sm)), matWood);
    drawerFront.position.set(0, 0, 0.006 * S);
    const drawerPull = makeMesh('carrel_drawer_pull', bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.024 * S, 0.024 * S, 0.008 * S, 2, 2.5)), matMetal);
    drawerPull.position.set(0, 0.002 * S, 0.024 * S);
    // Interior storytelling props inside drawer cavity
    const drawerNote = makeMesh('carrel_drawer_notebook', makeRoundedBox(0.14 * S, 0.014 * S, 0.19 * S, 0.004 * S, 1, 2.5), matBookA);
    drawerNote.position.set(-0.05 * S, -L.drawerH * 0.28, -L.drawerD * 0.42);
    drawerNote.rotation.y = 0.08;
    const drawerPencil = makeMesh('carrel_drawer_pencil', makeRoundedBox(0.010 * S, 0.010 * S, 0.16 * S, 0.004 * S, 1, 2.5), matMetal);
    drawerPencil.position.set(0.08 * S, -L.drawerH * 0.30, -L.drawerD * 0.38);
    drawerPencil.rotation.y = -0.14;
    drawerOff.add(drawerBox, drawerFront, drawerPull, drawerNote, drawerPencil);

    // 5. Structure Variant A: Upper Recessed Book Hutch, Brass Brackets, Books & Under-Shelf Task Light
    if (L.hasUpperShelf) {
        const shelfZ = -L.halfD + L.panelThick + L.shelfD * 0.5 - 0.005 * S;
        const upperShelf = markNamedPart(makeMesh('carrel_upper_shelf', makeRoundedBox(L.innerW + 0.016 * S, L.shelfThick, L.shelfD, 0.009 * S, 2, L.sm), matWood));
        upperShelf.position.set(0, L.shelfY, shelfZ);
        animGroup.add(upperShelf);

        for (const sgn of [-1, 1]) {
            const bx = sgn * (L.innerW * 0.5 - 0.018 * S);
            makeStrutBetween(`carrel_shelf_bracket_${sgn > 0 ? 'l' : 'r'}`,
                [bx, L.shelfY - 0.095 * S, -L.halfD + L.panelThick + 0.02 * S],
                [bx, L.shelfY - 0.010 * S, shelfZ + L.shelfD * 0.28],
                0.009 * S, matMetal, { parent: animGroup, embed: 0.012 * S });
        }

        // Under-shelf LED task light bar (localized <= 10% accent emissive)
        const ledHousing = makeMesh('carrel_led_bar_housing', makeRoundedBox(L.innerW * 0.56, 0.016 * S, 0.032 * S, 0.004 * S, 1, 2.5), matFrame);
        ledHousing.position.set(0, L.shelfY - L.shelfThick * 0.5 - 0.006 * S, shelfZ + 0.02 * S);
        const ledStrip = makeMesh('carrel_led_bar_strip', makeRoundedBox(L.innerW * 0.50, 0.008 * S, 0.018 * S, 0.003 * S, 1, 2.5), matGlow, false);
        ledStrip.position.set(0, L.shelfY - L.shelfThick * 0.5 - 0.013 * S, shelfZ + 0.02 * S);
        animGroup.add(ledHousing, ledStrip);

        // Hardcover library textbooks + brass L-bookend on upper shelf
        const bookMats = [matBookA, matBookB, matBookC, matBookA, matBookB];
        const bookH = [0.21, 0.19, 0.22, 0.18, 0.20];
        const bookT = [0.034, 0.028, 0.038, 0.030, 0.032];
        let curX = -L.innerW * 0.5 + 0.048 * S;
        for (let i = 0; i < bookMats.length; i++) {
            const bw = bookT[i] * S;
            const bh = bookH[i] * S;
            const bd = 0.165 * S;
            const bk = makeMesh(`carrel_shelf_book_${i + 1}`, makeRoundedBox(bw, bh, bd, 0.005 * S, 1, 2.5), bookMats[i]);
            const isLast = i === bookMats.length - 1;
            bk.position.set(curX + bw * 0.5 + (isLast ? 0.014 * S : 0), L.shelfY + L.shelfThick * 0.5 + bh * 0.5 - 0.002 * S, shelfZ - 0.01 * S);
            if (isLast) bk.rotation.z = -0.14;
            animGroup.add(bk);
            curX += bw + 0.004 * S;
        }
        const bookendV = makeMesh('carrel_bookend_v', makeRoundedBox(0.012 * S, 0.13 * S, 0.11 * S, 0.004 * S, 1, 2.5), matMetal);
        bookendV.position.set(curX + 0.042 * S, L.shelfY + L.shelfThick * 0.5 + 0.063 * S, shelfZ - 0.01 * S);
        const bookendBase = makeMesh('carrel_bookend_base', makeRoundedBox(0.08 * S, 0.010 * S, 0.11 * S, 0.003 * S, 1, 2.5), matMetal);
        bookendBase.position.set(curX + 0.076 * S, L.shelfY + L.shelfThick * 0.5 + 0.005 * S, shelfZ - 0.01 * S);
        animGroup.add(bookendV, bookendBase);

        // Ceramic pen cup on right side of upper shelf
        const cupGeo = makeLatheProfile([
            [0, 0], [0.034 * S, 0], [0.038 * S, 0.095 * S],
            [0.031 * S, 0.095 * S], [0.028 * S, 0.014 * S], [0, 0.014 * S]
        ], 12);
        const penCup = makeMesh('carrel_pen_cup', cupGeo, matLeather);
        penCup.position.set(L.innerW * 0.34, L.shelfY + L.shelfThick * 0.5 - 0.002 * S, shelfZ + 0.01 * S);
        animGroup.add(penCup);
        cupGeo.dispose();
    }

    // 6. Structure Variant B: Classic Articulated Banker's Reading Lamp
    if (L.hasBankerLamp) {
        const lx = -L.innerW * 0.34;
        const lz = -L.halfD + 0.18 * S;
        const lampBaseGeo = makeLatheProfile([
            [0, 0], [0.072 * S, 0], [0.068 * S, 0.018 * S],
            [0.052 * S, 0.028 * S], [0.018 * S, 0.042 * S], [0, 0.042 * S]
        ], 14);
        const lampBase = markNamedPart(makeMesh('carrel_lamp_base', lampBaseGeo, matMetal));
        lampBase.position.set(lx, L.deskH - 0.002 * S, lz);
        animGroup.add(lampBase);
        lampBaseGeo.dispose();

        const stemPts = [
            [lx, L.deskH + 0.032 * S, lz],
            [lx - 0.018 * S, L.deskH + 0.15 * S, lz - 0.016 * S],
            [lx + 0.015 * S, L.deskH + 0.25 * S, lz + 0.024 * S]
        ];
        const lampStem = makeMesh('carrel_lamp_stem', makeTaperedTube(stemPts, [0.011 * S, 0.009 * S, 0.008 * S], 12, 8), matMetal);
        animGroup.add(lampStem);

        const lampHeadPivot = markNamedPart(mountPivotAtLocal('lamp_head_pivot', animGroup, [lx + 0.018 * S, L.deskH + 0.255 * S, lz + 0.028 * S], {
            role: 'lamp_tilt', kind: 'rigid_pivot', axes: ['x'], limitsDeg: { x: [-30, 25] }
        }));
        const lampHeadOff = makeOffsetGroup(lampHeadPivot, 'lamp_head_offset', { rot: [0.22, 0.28, 0] });

        const shadeShell = makeMesh('carrel_lamp_shade', makeRoundedBox(0.18 * S, 0.068 * S, 0.095 * S, 0.026 * S, 2, 2.2), matShade);
        shadeShell.position.set(0, 0.010 * S, 0.038 * S);
        const bulbGeo = new THREE.SphereGeometry(0.026 * S, 10, 8);
        const lampBulb = makeMesh('carrel_lamp_bulb', bulbGeo, matGlow, false);
        lampBulb.position.set(0, -0.014 * S, 0.038 * S);
        lampBulb.scale.set(1.8, 0.7, 0.9);
        for (const sgn of [-1, 1]) {
            const cap = makeMesh(`carrel_lamp_cap_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.016 * S, 0.044 * S, 0.056 * S, 0.006 * S, 1, 2.5), matMetal);
            cap.position.set(sgn * 0.092 * S, 0.010 * S, 0.038 * S);
            lampHeadOff.add(cap);
        }
        lampHeadOff.add(shadeShell, lampBulb);
    }

    // 7. Standard Sockets & Analytical Colliders
    addSocket('tabletop_center', animGroup, [0, L.deskH + 0.008 * S, 0.06 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup', 'tome'] });
    addSocket('interior_socket', drawerOff, [0, -0.015 * S, -L.drawerD * 0.45], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    addSocket('top_stack', animGroup, [0, L.hasUpperShelf ? L.shelfY + L.shelfThick * 0.5 : L.carrelH + 0.028 * S, -L.halfD + 0.14 * S], [0, 0, 0], { accepts: ['prop_small', 'tome', 'pickup'] });
    addSocket('cup_slot', animGroup, [L.innerW * 0.30, L.deskH, 0.14 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addAutoCollider(animGroup, { name: 'col_carrel_main', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider(drawerOff, { name: 'col_carrel_drawer', type: 'box', parentNode: drawerOff, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}