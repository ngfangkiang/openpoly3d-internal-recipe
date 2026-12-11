// Asset: wooden_lectern_stand | Pack: school_campus | OpenPoly3D V1.0 Recipe
// Archetype: ergonomic_furniture (campus_public_fixture) | Rig: hinge_mechanism
// Features: Hinged sloped desk lid with recessed bay, rear prismatic notes drawer, gooseneck mic, reading lamp & crest plaque

export const meta = {
    id: 'wooden_lectern_stand',
    name: 'Wooden Lectern Stand',
    pack: 'school_campus',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.55, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['speaking_podium', 'openable_lid', 'openable_drawer', 'surface_placement'],
    sceneTags: ['lectern', 'podium', 'furniture', 'school', 'campus', 'wood', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'mahogany_brass', options: ['mahogany_brass', 'warm_oak', 'ebony_academy'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        deskWidth: { type: 'number', group: 'proportion', default: 0.68, min: 0.56, max: 0.82, step: 0.06 },
        rigStyle: { type: 'select', group: 'structure', default: 'full_podium', options: ['full_podium', 'classic_lamp', 'minimal_stand'] },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.88, max: 1.14, step: 0.04 }
    },
    presets: {
        default_hero: {
            label: 'Mahogany Grand Lectern',
            values: { colorway: 'mahogany_brass', accentColor: '', deskWidth: 0.68, rigStyle: 'full_podium', openAmount: 0.0, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Oak Stand',
            values: { colorway: 'warm_oak', accentColor: '', deskWidth: 0.56, rigStyle: 'minimal_stand', openAmount: 0.0, nightMode: false, scale: 0.90 }
        },
        grand_max: {
            label: 'Open Ebony Auditorium',
            values: { colorway: 'ebony_academy', accentColor: '', deskWidth: 0.82, rigStyle: 'full_podium', openAmount: 0.7, nightMode: false, scale: 1.12 }
        },
        night_or_state: {
            label: 'Evening Lecture Hall',
            values: { colorway: 'mahogany_brass', accentColor: '#FF9E2C', deskWidth: 0.72, rigStyle: 'classic_lamp', openAmount: 0.35, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Warm Oak Classic Lamp',
            values: { colorway: 'warm_oak', accentColor: '#00E5FF', deskWidth: 0.64, rigStyle: 'classic_lamp', openAmount: 0.0, nightMode: false, scale: 1.04 }
        }
    },
    relatedAssets: ['campus_chalkboard_easel', 'lecture_hall_chair', 'wooden_bookcase_tall', 'vintage_study_globe'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, rand,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, mountOnBounds,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['mahogany_brass', 'warm_oak', 'ebony_academy'], 'mahogany_brass');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const deskWidth = clamp(options.deskWidth, 0.56, 0.82, 0.68);
    const rigStyle = pick(options.rigStyle, ['full_podium', 'classic_lamp', 'minimal_stand'], 'full_podium');
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.88, 1.14, 1.0);

    setAppliedOptions({ colorway, accentColor, deskWidth, rigStyle, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });
    const smooth = clamp(roleProfile.smoothness, 2.25, 2.65, 2.45);
    const weather = roleProfile.weatheringPreset || 'subtle';

    const PALETTES = {
        mahogany_brass: { wood: '#7B4229', darkWood: '#4E2818', brass: '#D4A24C', iron: '#353C46', leather: '#2E4B3E', paper: '#F7EED8', glow: '#FFAD42', plaqueBg: '#3A1E14' },
        warm_oak: { wood: '#A67546', darkWood: '#6E4A28', brass: '#CFA355', iron: '#3E4550', leather: '#2C4257', paper: '#FAF3E3', glow: '#FFE28A', plaqueBg: '#2A3A4A' },
        ebony_academy: { wood: '#3A3E48', darkWood: '#23262E', brass: '#D9AE59', iron: '#525A66', leather: '#6B2834', paper: '#F5EFE2', glow: '#5CE6FF', plaqueBg: '#242934' }
    };
    const pal = PALETTES[colorway] || PALETTES.mahogany_brass;
    const glowHex = resolveHex(accentColor, pal.glow);

    const hasLamp = rigStyle === 'full_podium' || rigStyle === 'classic_lamp';
    const hasMic = rigStyle === 'full_podium';
    const hasShelfProps = rigStyle !== 'minimal_stand';

    const L = strictLayout({
        S,
        deskW: deskWidth * S,
        deskD: 0.48 * S,
        baseW: (deskWidth + 0.06) * S,
        baseD: 0.54 * S,
        footH: 0.028 * S,
        plinthBotH: 0.055 * S,
        plinthTopH: 0.042 * S,
        bodyW: (deskWidth - 0.14) * S,
        bodyD: 0.36 * S,
        bodyH: 0.80 * S,
        wallThick: 0.032 * S,
        pilasterW: 0.046 * S,
        wellH: 0.105 * S,
        lidThick: 0.028 * S,
        slopeRad: -0.20,
        openMaxRad: -0.44,
        drawerW: (deskWidth - 0.24) * S,
        drawerH: 0.088 * S,
        drawerD: 0.27 * S,
        drawerStroke: 0.20 * S,
        shelfY: 0.46 * S,
        hasLamp: hasLamp ? 1 : 0,
        hasMic: hasMic ? 1 : 0,
        hasShelfProps: hasShelfProps ? 1 : 0
    });

    const plinthBotY = L.footH;
    const plinthTopY = plinthBotY + L.plinthBotH;
    const bodyBaseY = plinthTopY + L.plinthTopH;
    const bodyTopY = bodyBaseY + L.bodyH;
    const wellTopY = bodyTopY + L.wellH;

    const matWood = makeMat('mat_lectern_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.72, metalness: 0.03, weathering: weather
    });
    const matDarkWood = makeMat('mat_lectern_dark_wood', 'secondary_trim', {
        color: pal.darkWood, roughness: 0.76, metalness: 0.03, microKind: 'wood', weathering: weather
    });
    const matBrass = makeMat('mat_lectern_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matIron = makeMat('mat_lectern_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.34, metalness: 0.52, hdrMetalness: 0.84
    });
    const matLeather = makeMat('mat_lectern_leather', 'cloth_accent', {
        color: pal.leather, roughness: 0.84, metalness: 0.02, microKind: 'leather'
    });
    const matPaper = makeMat('mat_lectern_paper', 'primary_surface', {
        color: pal.paper, roughness: 0.88, metalness: 0.0
    });
    const matGlow = makeMat('mat_lectern_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    const matCrestDecal = makeCanvasDecal('mat_lectern_crest', (ctx, w, h) => {
        ctx.fillStyle = pal.plaqueBg;
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = pal.brass;
        ctx.lineWidth = 10;
        ctx.strokeRect(14, 14, w - 28, h - 28);
        ctx.lineWidth = 3;
        ctx.strokeRect(26, 26, w - 52, h - 52);

        const cx = w * 0.5;
        const cy = h * 0.40;
        ctx.beginPath();
        ctx.moveTo(cx, cy - 64);
        ctx.lineTo(cx + 54, cy - 42);
        ctx.lineTo(cx + 46, cy + 20);
        ctx.quadraticCurveTo(cx, cy + 72, cx, cy + 72);
        ctx.quadraticCurveTo(cx, cy + 72, cx - 46, cy + 20);
        ctx.lineTo(cx - 54, cy - 42);
        ctx.closePath();
        ctx.fillStyle = pal.brass;
        ctx.fill();
        ctx.strokeStyle = '#FFF3D1';
        ctx.lineWidth = 4;
        ctx.stroke();

        ctx.fillStyle = pal.plaqueBg;
        ctx.fillRect(cx - 26, cy - 18, 22, 34);
        ctx.fillRect(cx + 4, cy - 18, 22, 34);
        ctx.fillStyle = '#FFF3D1';
        ctx.fillRect(cx - 2, cy - 22, 4, 42);

        ctx.fillStyle = '#FFF3D1';
        ctx.font = 'bold 34px Georgia, serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('ORATORIUM', cx, h * 0.74, w - 76);

        ctx.fillStyle = pal.brass;
        ctx.font = '600 18px Georgia, serif';
        ctx.fillText('ACADEMIA · EST. 1924', cx, h * 0.85, w - 84);
    }, { width: 512, height: 384, roughness: 0.36, metalness: 0.35, transparent: false });

    const matNotesDecal = makeCanvasDecal('mat_lectern_notes', (ctx, w, h) => {
        ctx.fillStyle = '#FAF2DE';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#C9B794';
        ctx.lineWidth = 4;
        ctx.strokeRect(8, 8, w - 16, h - 16);
        ctx.fillStyle = '#5A3A22';
        ctx.font = 'bold 20px Georgia, serif';
        ctx.textAlign = 'left';
        ctx.fillText('KEYNOTE NOTES', 24, 38, w - 48);
        ctx.fillStyle = '#B8893A';
        ctx.fillRect(24, 48, w - 48, 3);
        ctx.fillStyle = '#4A433B';
        for (let i = 0; i < 8; i++) {
            const lw = (i % 3 === 2) ? w * 0.55 : w * 0.78;
            ctx.fillRect(24, 68 + i * 20, lw - 24, 5);
        }
    }, { width: 256, height: 256, roughness: 0.86, metalness: 0.0, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.mahogany_brass;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_lectern_wood) matByName.mat_lectern_wood.color.set(p.wood);
        if (matByName.mat_lectern_dark_wood) matByName.mat_lectern_dark_wood.color.set(p.darkWood);
        if (matByName.mat_lectern_brass) matByName.mat_lectern_brass.color.set(p.brass);
        if (matByName.mat_lectern_iron) matByName.mat_lectern_iron.color.set(p.iron);
        if (matByName.mat_lectern_leather) matByName.mat_lectern_leather.color.set(p.leather);
        if (matByName.mat_lectern_glow) {
            matByName.mat_lectern_glow.color.set(g);
            setDayEmissive(matByName.mat_lectern_glow, g, 0.22);
            setNightEmissive(matByName.mat_lectern_glow, g, 1.55);
        }
    });

    // ---- 1. Stepped Plinth Base & Turned Leveling Feet ----
    const footGeo = makeLatheProfile([
        [0, 0], [0.022 * S, 0], [0.026 * S, 0.012 * S], [0.020 * S, L.footH + 0.014 * S], [0, L.footH + 0.014 * S]
    ], 10);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const foot = makeMesh(`lectern_foot_${tag}`, footGeo, matIron);
            foot.position.set(sx * (L.baseW * 0.5 - 0.055 * S), 0, sz * (L.baseD * 0.5 - 0.055 * S));
            animGroup.add(foot);
        }
    }
    footGeo.dispose();

    const plinthBot = markNamedPart(makeMesh(
        'lectern_plinth_lower',
        bakeConvexEdgeHighlight(makeRoundedBox(L.baseW, L.plinthBotH, L.baseD, 0.014 * S, 2, smooth)),
        matDarkWood
    ));
    plinthBot.position.set(0, plinthBotY + L.plinthBotH * 0.5, 0);

    const plinthTop = markNamedPart(makeMesh(
        'lectern_plinth_upper',
        bakeConvexEdgeHighlight(makeRoundedBox(L.baseW - 0.06 * S, L.plinthTopH, L.baseD - 0.06 * S, 0.012 * S, 2, smooth)),
        matWood
    ));
    plinthTop.position.set(0, plinthTopY + L.plinthTopH * 0.5 - 0.004 * S, 0);

    const brassTrimBase = makeMesh(
        'lectern_plinth_brass_trim',
        makeRoundedBox(L.baseW - 0.044 * S, 0.012 * S, L.baseD - 0.044 * S, 0.004 * S, 1, 2.5),
        matBrass
    );
    brassTrimBase.position.set(0, plinthTopY + 0.004 * S, 0);
    animGroup.add(plinthBot, plinthTop, brassTrimBase);

    // ---- 2. Pedestal Column, Front Wainscoting & Open Rear Alcove ----
    const frontPanelD = 0.042 * S;
    const frontPanel = markNamedPart(makeMesh(
        'lectern_front_panel',
        makeRecessedPanel(L.bodyW - 0.04 * S, L.bodyH - 0.02 * S, frontPanelD, 0.042 * S, 0.018 * S, 0.006 * S, { upAxis: '+z' }),
        matWood
    ));
    frontPanel.position.set(0, bodyBaseY + L.bodyH * 0.5, L.bodyD * 0.5 - frontPanelD * 0.5);
    animGroup.add(frontPanel);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const sideW = L.wallThick;
        const sidePanel = markNamedPart(makeMesh(
            `lectern_side_panel_${tag}`,
            makeRecessedPanel(sideW, L.bodyH - 0.02 * S, L.bodyD - 0.02 * S, 0.036 * S, 0.012 * S, 0.005 * S, { upAxis: sgn > 0 ? '+x' : '-x' }),
            matWood
        ));
        sidePanel.position.set(sgn * (L.bodyW * 0.5 - sideW * 0.5), bodyBaseY + L.bodyH * 0.5, 0);
        animGroup.add(sidePanel);

        const pilFront = makeMesh(
            `lectern_pilaster_front_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(L.pilasterW, L.bodyH + 0.014 * S, L.pilasterW, 0.010 * S, 2, smooth)),
            matDarkWood
        );
        pilFront.position.set(sgn * (L.bodyW * 0.5 - L.pilasterW * 0.35), bodyBaseY + L.bodyH * 0.5, L.bodyD * 0.5 - L.pilasterW * 0.35);

        const pilRear = makeMesh(
            `lectern_pilaster_rear_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(L.pilasterW * 0.85, L.bodyH + 0.014 * S, L.pilasterW * 0.85, 0.009 * S, 2, smooth)),
            matDarkWood
        );
        pilRear.position.set(sgn * (L.bodyW * 0.5 - L.pilasterW * 0.35), bodyBaseY + L.bodyH * 0.5, -L.bodyD * 0.5 + L.pilasterW * 0.35);

        const capCollar = makeMesh(
            `lectern_pilaster_collar_${tag}`,
            makeRoundedBox(L.pilasterW + 0.012 * S, 0.024 * S, L.pilasterW + 0.012 * S, 0.005 * S, 1, 2.5),
            matBrass
        );
        capCollar.position.set(sgn * (L.bodyW * 0.5 - L.pilasterW * 0.35), bodyTopY - 0.016 * S, L.bodyD * 0.5 - L.pilasterW * 0.35);
        animGroup.add(pilFront, pilRear, capCollar);
    }

    // Front Crest Plaque strictly proud of wainscoting via mountOnBounds + mountSurfaceDecal
    const plaqueW = Math.min(L.bodyW * 0.54, 0.28 * S);
    const plaqueH = 0.21 * S;
    const plaqueFrame = markNamedPart(makeMesh(
        'lectern_crest_plaque',
        bakeConvexEdgeHighlight(makeRoundedBox(plaqueW, plaqueH, 0.018 * S, 0.005 * S, 2, smooth)),
        matBrass
    ));
    mountOnBounds(plaqueFrame, frontPanel, '+z', 0.003 * S, [0, 0.10 * S, 0], animGroup);
    mountSurfaceDecal('lectern_crest_decal', plaqueFrame, matCrestDecal, [plaqueW * 0.88, plaqueH * 0.84], {
        face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto'
    });

    const studGeo = new THREE.CylinderGeometry(0.007 * S, 0.007 * S, 0.010 * S, 8);
    studGeo.rotateX(Math.PI * 0.5);
    for (const sx of [-1, 1]) {
        for (const sy of [-1, 1]) {
            const stud = makeMesh(`lectern_plaque_stud_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`, studGeo, matBrass);
            stud.position.set(
                plaqueFrame.position.x + sx * (plaqueW * 0.5 - 0.016 * S),
                plaqueFrame.position.y + sy * (plaqueH * 0.5 - 0.016 * S),
                plaqueFrame.position.z + 0.008 * S
            );
            animGroup.add(stud);
        }
    }
    studGeo.dispose();

    // Rear Open Speaker Shelf, Inner Divider, Cable Channel & Shelf Props (-Z Detail)
    const innerW = L.bodyW - L.wallThick * 2 + 0.012 * S;
    const innerD = L.bodyD - frontPanelD - 0.02 * S;
    const shelfBoard = markNamedPart(makeMesh(
        'lectern_rear_shelf',
        makeRoundedBox(innerW, 0.028 * S, innerD, 0.006 * S, 1, 2.5),
        matWood
    ));
    shelfBoard.position.set(0, L.shelfY, -frontPanelD * 0.5);

    const shelfLip = makeMesh(
        'lectern_rear_shelf_lip',
        makeRoundedBox(innerW - 0.02 * S, 0.014 * S, 0.014 * S, 0.004 * S, 1, 2.5),
        matBrass
    );
    shelfLip.position.set(0, L.shelfY + 0.014 * S, -L.bodyD * 0.5 + 0.024 * S);

    const drawerShelf = makeMesh(
        'lectern_drawer_runner_shelf',
        makeRoundedBox(innerW, 0.024 * S, innerD, 0.005 * S, 1, 2.5),
        matDarkWood
    );
    drawerShelf.position.set(0, bodyTopY - L.drawerH - 0.036 * S, -frontPanelD * 0.5);

    const cableChannel = makeMesh(
        'lectern_rear_cable_channel',
        makeRoundedBox(0.038 * S, L.bodyH - 0.10 * S, 0.024 * S, 0.006 * S, 1, 2.5),
        matIron
    );
    cableChannel.position.set(innerW * 0.34, bodyBaseY + L.bodyH * 0.48, L.bodyD * 0.5 - frontPanelD - 0.014 * S);
    animGroup.add(shelfBoard, shelfLip, drawerShelf, cableChannel);

    if (hasShelfProps) {
        const book1 = makeMesh('lectern_shelf_tome_a', bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.040 * S, 0.22 * S, 0.006 * S, 2, smooth)), matLeather);
        book1.position.set(-innerW * 0.18, L.shelfY + 0.034 * S, -0.02 * S);
        book1.rotation.y = (rand() - 0.5) * 0.09;
        const book1Pages = makeMesh('lectern_shelf_tome_a_pages', makeRoundedBox(0.165 * S, 0.030 * S, 0.205 * S, 0.003 * S, 1, 2.5), matPaper);
        book1Pages.position.set(0.006 * S, 0, -0.006 * S);
        book1.add(book1Pages);

        const book2 = makeMesh('lectern_shelf_tome_b', bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.032 * S, 0.20 * S, 0.005 * S, 2, smooth)), matDarkWood);
        book2.position.set(-innerW * 0.16, L.shelfY + 0.068 * S, -0.01 * S);
        book2.rotation.y = 0.14 + (rand() - 0.5) * 0.06;

        const carafeGeo = makeLatheProfile([
            [0, 0], [0.034 * S, 0], [0.042 * S, 0.04 * S], [0.036 * S, 0.11 * S],
            [0.020 * S, 0.15 * S], [0.026 * S, 0.18 * S], [0.022 * S, 0.18 * S], [0, 0.175 * S]
        ], 12);
        const carafe = makeMesh('lectern_water_carafe', carafeGeo, matBrass);
        carafe.position.set(innerW * 0.20, L.shelfY + 0.014 * S, -0.03 * S);
        animGroup.add(book1, book2, carafe);
        carafeGeo.dispose();
    }

    // ---- 3. Articulated Rear Speaker Notes Drawer (prismatic_slide along -Z) ----
    const drawerCenterY = bodyTopY - L.drawerH * 0.5 - 0.020 * S;
    const drawerPivot = markNamedPart(mountPivotAtLocal(
        'drawer_notes_pivot',
        animGroup,
        [0, drawerCenterY, -L.bodyD * 0.5 + 0.024 * S],
        {
            role: 'drawer_slide',
            kind: 'prismatic_slide',
            axes: ['z'],
            limitsMeters: { z: [-L.drawerStroke, 0] },
            defaultOpenRatio: openAmount
        }
    ));
    const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_slide_offset', { pos: [0, 0, -openAmount * L.drawerStroke] });
    const drawerBox = markNamedPart(makeMesh(
        'lectern_notes_drawer_box',
        makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.018 * S, L.drawerH * 0.76, 0.005 * S, { upAxis: '+y' }),
        matWood
    ));
    drawerBox.position.set(0, 0, L.drawerD * 0.5);
    const drawerFront = makeMesh(
        'lectern_notes_drawer_front',
        bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.018 * S, L.drawerH + 0.012 * S, 0.022 * S, 0.006 * S, 2, smooth)),
        matDarkWood
    );
    drawerFront.position.set(0, 0, -0.006 * S);
    const drawerHandle = makeMesh(
        'lectern_notes_drawer_handle',
        bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.018 * S, 0.024 * S, 0.005 * S, 1, 2.5)),
        matBrass
    );
    drawerHandle.position.set(0, 0, -0.022 * S);
    drawerOff.add(drawerBox, drawerFront, drawerHandle);

    // ---- 4. Upper Cornice & Recessed Storage Well (True +Y Cavity) ----
    const crownMolding = markNamedPart(makeMesh(
        'lectern_crown_molding',
        bakeConvexEdgeHighlight(makeRoundedBox(L.deskW - 0.02 * S, 0.036 * S, L.deskD - 0.02 * S, 0.010 * S, 2, smooth)),
        matDarkWood
    ));
    crownMolding.position.set(0, bodyTopY + 0.012 * S, 0);

    const upperWell = markNamedPart(makeMesh(
        'lectern_storage_well',
        makeRecessedPanel(L.deskW - 0.04 * S, L.wellH, L.deskD - 0.04 * S, 0.028 * S, L.wellH * 0.74, 0.006 * S, { upAxis: '+y' }),
        matWood
    ));
    upperWell.position.set(0, bodyTopY + L.wellH * 0.5, 0);

    const wellFelt = makeMesh(
        'lectern_well_felt_liner',
        makeRoundedBox(L.deskW - 0.11 * S, 0.008 * S, L.deskD - 0.11 * S, 0.003 * S, 1, 2.5),
        matLeather
    );
    wellFelt.position.set(0, bodyTopY + L.wellH * 0.28, 0);
    animGroup.add(crownMolding, upperWell, wellFelt);

    // Brass hinge knuckles along rear rim (Z <= 0)
    const knuckleGeo = new THREE.CylinderGeometry(0.009 * S, 0.009 * S, 0.056 * S, 8);
    knuckleGeo.rotateZ(Math.PI * 0.5);
    const hingeZ = -L.deskD * 0.5 + 0.026 * S;
    for (const sgn of [-1, 1]) {
        const hingeKnuckle = makeMesh(`lectern_hinge_knuckle_${sgn > 0 ? 'l' : 'r'}`, knuckleGeo, matBrass);
        hingeKnuckle.position.set(sgn * (L.deskW * 0.30), wellTopY, hingeZ);
        animGroup.add(hingeKnuckle);
    }
    knuckleGeo.dispose();

    // ---- 5. Articulated Sloped Reading Desk Lid (lid_pivot at rear rim Z <= 0) ----
    const lidPivot = markNamedPart(mountPivotAtLocal(
        'lid_pivot',
        animGroup,
        [0, wellTopY, hingeZ],
        {
            role: 'lid_hinge',
            kind: 'rigid_pivot',
            order: 'XYZ',
            axes: ['x'],
            limitsDeg: { x: [-40, 0] },
            defaultOpenRatio: openAmount
        }
    ));
    const lidOff = makeOffsetGroup(lidPivot, 'lid_slope_offset', {
        rot: [L.slopeRad + openAmount * L.openMaxRad, 0, 0]
    });

    const lidCenterZ = L.deskD * 0.5 - 0.026 * S;
    const deskSlab = markNamedPart(makeMesh(
        'lectern_reading_desk',
        bakeConvexEdgeHighlight(makeRoundedBox(L.deskW + 0.02 * S, L.lidThick, L.deskD + 0.02 * S, 0.011 * S, 2, smooth)),
        matWood
    ));
    deskSlab.position.set(0, L.lidThick * 0.5, lidCenterZ);

    const blotterW = L.deskW - 0.10 * S;
    const blotterD = L.deskD - 0.12 * S;
    const blotter = markNamedPart(makeMesh(
        'lectern_leather_blotter',
        makeRoundedBox(blotterW, 0.008 * S, blotterD, 0.004 * S, 1, 2.5),
        matLeather
    ));
    blotter.position.set(0, L.lidThick + 0.004 * S, lidCenterZ - 0.01 * S);

    const bookStop = markNamedPart(makeMesh(
        'lectern_book_stop_ledge',
        bakeConvexEdgeHighlight(makeRoundedBox(L.deskW - 0.04 * S, 0.032 * S, 0.024 * S, 0.006 * S, 2, smooth)),
        matDarkWood
    ));
    bookStop.position.set(0, L.lidThick + 0.016 * S, 0.010 * S);

    const bookStopTrim = makeMesh(
        'lectern_book_stop_brass',
        makeRoundedBox(L.deskW - 0.08 * S, 0.008 * S, 0.010 * S, 0.003 * S, 1, 2.5),
        matBrass
    );
    bookStopTrim.position.set(0, L.lidThick + 0.033 * S, 0.010 * S);

    // Lecture Notes Folio resting on the sloped blotter
    const folioW = Math.min(blotterW * 0.52, 0.25 * S);
    const folioD = Math.min(blotterD * 0.72, 0.28 * S);
    const notesFolio = markNamedPart(makeMesh(
        'lectern_notes_folio',
        makeRoundedBox(folioW, 0.010 * S, folioD, 0.003 * S, 1, 2.5),
        matPaper
    ));
    notesFolio.position.set(-0.02 * S, L.lidThick + 0.012 * S, lidCenterZ - 0.02 * S);
    notesFolio.rotation.y = 0.04;
    mountSurfaceDecal('lectern_notes_decal', notesFolio, matNotesDecal, [folioW * 0.90, folioD * 0.90], {
        face: '+y', surfaceOffset: 0.0045, conformToSurface: 'auto'
    });

    lidOff.add(deskSlab, blotter, bookStop, bookStopTrim, notesFolio);

    // ---- 6. Optional Brass Reading Lamp Bar (classic_lamp / full_podium) ----
    if (hasLamp) {
        const lampZ = L.deskD - 0.055 * S;
        const lampBarW = Math.min(L.deskW * 0.46, 0.28 * S);
        const lampH = 0.095 * S;
        for (const sgn of [-1, 1]) {
            const px = sgn * (lampBarW * 0.44);
            const postBase = makeMesh(`lectern_lamp_base_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.026 * S, 0.014 * S, 0.026 * S, 0.004 * S, 1, 2.5), matBrass);
            postBase.position.set(px, L.lidThick + 0.007 * S, lampZ);
            lidOff.add(postBase);
            makeStrutBetween(
                `lectern_lamp_post_${sgn > 0 ? 'l' : 'r'}`,
                [px, L.lidThick + 0.010 * S, lampZ],
                [px, L.lidThick + lampH, lampZ - 0.022 * S],
                0.006 * S, matBrass, { parent: lidOff, embed: 0.006 * S }
            );
        }
        const lampHood = markNamedPart(makeMesh(
            'lectern_reading_lamp_hood',
            bakeConvexEdgeHighlight(makeRoundedBox(lampBarW + 0.024 * S, 0.026 * S, 0.044 * S, 0.009 * S, 2, smooth)),
            matBrass
        ));
        lampHood.position.set(0, L.lidThick + lampH + 0.006 * S, lampZ - 0.032 * S);
        lampHood.rotation.x = 0.28;

        const lampDiffuser = makeMesh(
            'lectern_reading_lamp_diffuser',
            makeRoundedBox(lampBarW - 0.016 * S, 0.010 * S, 0.024 * S, 0.004 * S, 1, 2.4),
            matGlow, false
        );
        lampDiffuser.position.set(0, -0.010 * S, -0.004 * S);
        lampHood.add(lampDiffuser);
        lidOff.add(lampHood);
    }

    // ---- 7. Optional Gooseneck Microphone (full_podium) ----
    if (hasMic) {
        const micX = L.deskW * 0.34;
        const micZ = L.deskD - 0.068 * S;
        const rMicBase = 0.026 * S;
        const micBaseGeo = makeLatheProfile([
            [0, 0], [rMicBase, 0], [rMicBase * 0.92, 0.016 * S], [rMicBase * 0.55, 0.026 * S], [0, 0.026 * S]
        ], 10);
        const micBase = markNamedPart(makeMesh('lectern_mic_base', micBaseGeo, matBrass));
        micBase.position.set(micX, L.lidThick - 0.002 * S, micZ);
        micBaseGeo.dispose();

        const micPts = [
            [micX, L.lidThick + 0.020 * S, micZ],
            [micX + 0.015 * S, L.lidThick + 0.14 * S, micZ + 0.01 * S],
            [micX - 0.018 * S, L.lidThick + 0.25 * S, micZ - 0.055 * S],
            [micX - 0.065 * S, L.lidThick + 0.275 * S, micZ - 0.135 * S]
        ];
        const micNeck = markNamedPart(makeMesh(
            'lectern_mic_gooseneck',
            makeTaperedTube(micPts, [0.0065 * S, 0.0058 * S, 0.0052 * S, 0.0050 * S], 14, 8),
            matIron
        ));

        const micHeadGeo = makeLatheProfile([
            [0, 0], [0.008 * S, 0], [0.014 * S, 0.018 * S], [0.015 * S, 0.044 * S], [0.010 * S, 0.056 * S], [0, 0.060 * S]
        ], 10);
        const micHead = markNamedPart(makeMesh('lectern_mic_capsule', micHeadGeo, matIron));
        micHead.position.set(micX - 0.065 * S, L.lidThick + 0.275 * S, micZ - 0.135 * S);
        micHead.rotation.set(-1.35, 0.42, 0);
        micHeadGeo.dispose();

        const micLedRing = makeMesh('lectern_mic_led_ring', new THREE.TorusGeometry(0.010 * S, 0.0028 * S, 6, 12), matGlow, false);
        micLedRing.rotation.x = Math.PI * 0.5;
        micLedRing.position.set(0, 0.008 * S, 0);
        micHead.add(micLedRing);

        lidOff.add(micBase, micNeck, micHead);
    }

    // ---- 8. Standard Sockets & Analytical Colliders ----
    addSocket('tabletop_center', lidOff, [0, L.lidThick + 0.012 * S, lidCenterZ], [0, 0, 0], { accepts: ['prop_small', 'pickup', 'tome'] });
    addSocket('top_stack', lidOff, [0, L.lidThick + 0.012 * S, lidCenterZ], [0, 0, 0], { accepts: ['prop_small', 'pickup', 'tome'] });
    addSocket('interior_socket', animGroup, [0, bodyTopY + L.wellH * 0.35, 0], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    addSocket('slot_1', drawerOff, [0, -0.012 * S, L.drawerD * 0.5], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    addSocket('slot_2', animGroup, [0, L.shelfY + 0.016 * S, -0.02 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup', 'tome'] });

    addAutoCollider([plinthBot, frontPanel, upperWell], { name: 'col_lectern_body', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider([deskSlab, bookStop], { name: 'col_lectern_lid', type: 'box', parentNode: lidOff, layer: 'prop' });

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