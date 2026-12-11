// Asset: instructor_desk | Pack: school_campus | OpenPoly3D V1.0 Recipe
// Ergonomic classroom instructor desk with 3-tier pedestal, dual prismatic drawers,
// back wainscoting with mounted brass faculty plaque, and toggleable desktop lectern + banker's lamp.

export const meta = {
    id: 'instructor_desk',
    name: 'Instructor Desk',
    pack: 'school_campus',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.05, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['workstation_desk', 'openable_drawer', 'surface_placement', 'lectern_stand'],
    sceneTags: ['desk', 'instructor', 'classroom', 'school', 'lectern', 'campus', 'wood', 'furniture', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'heritage_oak', options: ['heritage_oak', 'campus_maple', 'academy_slate'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        widthSpan: { type: 'number', group: 'proportion', default: 1.50, min: 1.25, max: 1.75, step: 0.10 },
        hasLecternRiser: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Heritage Oak Desk', values: { colorway: 'heritage_oak', accentColor: '', widthSpan: 1.50, hasLecternRiser: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Maple Desk', values: { colorway: 'campus_maple', accentColor: '', widthSpan: 1.25, hasLecternRiser: false, openAmount: 0.0, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Grand Academy Desk', values: { colorway: 'academy_slate', accentColor: '', widthSpan: 1.75, hasLecternRiser: true, openAmount: 0.8, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Late Grading Session', values: { colorway: 'heritage_oak', accentColor: '#FF9E2C', widthSpan: 1.55, hasLecternRiser: true, openAmount: 0.4, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Open Seminar Table', values: { colorway: 'campus_maple', accentColor: '#00E5FF', widthSpan: 1.60, hasLecternRiser: false, openAmount: 0.6, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['classroom_chalkboard', 'student_desk_chair', 'campus_podium_lectern', 'classroom_globe_stand'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile,
        makeGroup, makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, mountOnBounds,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['heritage_oak', 'campus_maple', 'academy_slate'], 'heritage_oak');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const widthSpan = clamp(options.widthSpan, 1.25, 1.75, 1.50);
    const hasLecternRiser = options.hasLecternRiser !== undefined ? Boolean(options.hasLecternRiser) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, widthSpan, hasLecternRiser, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        heritage_oak: {
            wood: '#8E5B32',
            woodDark: '#5E3B1E',
            brass: '#D4A24C',
            iron: '#343A44',
            blotter: '#2D5446',
            shade: '#1F6B4E',
            bookA: '#9E313B',
            bookB: '#2E568A',
            apple: '#C93B4B',
            glow: '#FF9E2C'
        },
        campus_maple: {
            wood: '#CFA674',
            woodDark: '#8F6B43',
            brass: '#C9B27C',
            iron: '#454D5A',
            blotter: '#2F5E8E',
            shade: '#2E5E99',
            bookA: '#3B7A57',
            bookB: '#B85C38',
            apple: '#D9434E',
            glow: '#FFE08A'
        },
        academy_slate: {
            wood: '#4B525E',
            woodDark: '#2E333C',
            brass: '#C5CFD9',
            iron: '#22262E',
            blotter: '#6B2F3A',
            shade: '#2B3E54',
            bookA: '#C93B4B',
            bookB: '#3D7A68',
            apple: '#C93B4B',
            glow: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.heritage_oak;
    const glowHex = resolveHex(accentColor, pal.glow);
    const smooth = clamp(roleProfile.smoothness, 2.25, 2.65, 2.45);

    const deskW = widthSpan * S;
    const deskD = 0.76 * S;
    const deskH = 0.76 * S;
    const topThick = 0.056 * S;
    const plinthH = 0.068 * S;
    const pedW = 0.44 * S;
    const pedD = deskD - 0.10 * S;
    const pedH = deskH - topThick - plinthH + 0.012 * S;
    const pedX = deskW * 0.5 - pedW * 0.5 - 0.06 * S;
    const leftLegX = -deskW * 0.5 + 0.095 * S;
    const kneeLeftX = leftLegX + 0.03 * S;
    const kneeRightX = pedX - pedW * 0.5;
    const kneeW = kneeRightX - kneeLeftX;
    const kneeCenterX = (kneeLeftX + kneeRightX) * 0.5;

    const L = strictLayout({
        S, deskW, deskD, deskH, topThick, plinthH,
        pedW, pedD, pedH, pedX, leftLegX, kneeLeftX, kneeRightX, kneeW, kneeCenterX,
        apronH: 0.115 * S,
        legH: deskH - topThick + 0.012 * S,
        drawerW: pedW - 0.064 * S,
        drawerD: pedD - 0.08 * S,
        drawerTopH: 0.135 * S,
        drawerMidH: 0.155 * S,
        drawerBotH: 0.225 * S,
        drawerStroke: 0.30 * S,
        modestyBotY: 0.14 * S,
        modestyH: deskH - topThick - 0.14 * S + 0.012 * S,
        modestyZ: -deskD * 0.5 + 0.075 * S,
        lecternW: Math.min(0.46 * S, kneeW * 0.62),
        lecternD: 0.32 * S,
        lecternH: 0.165 * S,
        rLegTop: 0.032 * S,
        rLegBot: 0.019 * S,
        rGrommet: 0.036 * S,
        rApple: 0.038 * S,
        rCup: 0.036 * S,
        rBulb: 0.024 * S
    });

    const matWood = makeMat('mat_desk_wood', 'wood_natural', { color: pal.wood, roughness: 0.72, metalness: 0.02, microKind: 'wood' });
    const matWoodDark = makeMat('mat_desk_wood_dark', 'wood_natural', { color: pal.woodDark, roughness: 0.76, metalness: 0.02, microKind: 'wood' });
    const matBrass = makeMat('mat_desk_brass', 'metal_hardware', { color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90 });
    const matIron = makeMat('mat_desk_iron', 'metal_hardware', { color: pal.iron, roughness: 0.36, metalness: 0.50, hdrMetalness: 0.84 });
    const matBlotter = makeMat('mat_desk_blotter', 'secondary_trim', { color: pal.blotter, roughness: 0.82, metalness: 0.02, microKind: 'leather' });
    const matShade = makeMat('mat_lamp_shade', 'secondary_trim', { color: pal.shade, roughness: 0.16, metalness: 0.08, clearcoat: 0.65, clearcoatRoughness: 0.14 });
    const matBookA = makeMat('mat_book_cover_a', 'cloth_accent', { color: pal.bookA, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold' });
    const matBookB = makeMat('mat_book_cover_b', 'cloth_accent', { color: pal.bookB, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold' });
    const matPaper = makeMat('mat_paper', 'primary_surface', { color: '#F6F0E0', roughness: 0.88, metalness: 0.0 });
    const matApple = makeMat('mat_apple', 'organic_skin', { color: pal.apple, roughness: 0.28, metalness: 0.02 });
    const matLeaf = makeMat('mat_apple_leaf', 'cloth_accent', { color: '#4B9642', roughness: 0.66, metalness: 0.02 });
    const matGlow = makeMat('mat_desk_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.25,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    const matPlaqueDecal = makeCanvasDecal('mat_faculty_plaque_decal', (ctx, w, h) => {
        ctx.fillStyle = '#2B2318';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 10;
        ctx.strokeRect(14, 14, w - 28, h - 28);
        ctx.lineWidth = 3;
        ctx.strokeRect(26, 26, w - 52, h - 52);
        ctx.fillStyle = '#F3D48B';
        ctx.font = 'bold 46px Georgia, serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('FACULTY LECTERN', w * 0.5, h * 0.40, w - 84);
        ctx.fillStyle = '#C9A86A';
        ctx.font = 'bold 28px sans-serif';
        ctx.fillText('HALL 204 · DEPARTMENT OF SCIENCE', w * 0.5, h * 0.68, w - 96);
    }, { width: 512, height: 192, roughness: 0.34, metalness: 0.45, transparent: false });

    const matNotesDecal = makeCanvasDecal('mat_lecture_notes_decal', (ctx, w, h) => {
        ctx.fillStyle = '#FAF4E6';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#E2D8C3';
        ctx.fillRect(w * 0.492, 0, w * 0.016, h);
        ctx.fillStyle = '#2A3545';
        ctx.font = 'bold 26px sans-serif';
        ctx.textAlign = 'left';
        ctx.fillText('LECTURE 04', 28, 48, w * 0.42);
        ctx.fillStyle = '#6D7A8C';
        ctx.font = '18px sans-serif';
        ctx.fillText('SYSTEMS & DESIGN', 28, 76, w * 0.42);
        ctx.strokeStyle = '#8C9AB0';
        ctx.lineWidth = 4;
        for (let i = 0; i < 8; i++) {
            const ly = 112 + i * 30;
            ctx.beginPath();
            ctx.moveTo(28, ly);
            ctx.lineTo(w * 0.44 - (i % 3 === 2 ? 40 : 0), ly);
            ctx.stroke();
        }
        ctx.strokeStyle = '#2F6FD6';
        ctx.lineWidth = 5;
        ctx.strokeRect(w * 0.56, 44, w * 0.36, 128);
        ctx.beginPath();
        ctx.arc(w * 0.74, 108, 38, 0, Math.PI * 2);
        ctx.stroke();
        ctx.strokeStyle = '#C93B4B';
        ctx.beginPath();
        ctx.moveTo(w * 0.62, 108);
        ctx.lineTo(w * 0.86, 108);
        ctx.stroke();
        ctx.strokeStyle = '#8C9AB0';
        ctx.lineWidth = 4;
        for (let i = 0; i < 5; i++) {
            const ly = 206 + i * 30;
            ctx.beginPath();
            ctx.moveTo(w * 0.56, ly);
            ctx.lineTo(w * 0.92 - (i % 2 === 1 ? 32 : 0), ly);
            ctx.stroke();
        }
    }, { width: 512, height: 384, roughness: 0.86, metalness: 0.0, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.heritage_oak;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_desk_wood) matByName.mat_desk_wood.color.set(p.wood);
        if (matByName.mat_desk_wood_dark) matByName.mat_desk_wood_dark.color.set(p.woodDark);
        if (matByName.mat_desk_brass) matByName.mat_desk_brass.color.set(p.brass);
        if (matByName.mat_desk_iron) matByName.mat_desk_iron.color.set(p.iron);
        if (matByName.mat_desk_blotter) matByName.mat_desk_blotter.color.set(p.blotter);
        if (matByName.mat_lamp_shade) matByName.mat_lamp_shade.color.set(p.shade);
        if (matByName.mat_book_cover_a) matByName.mat_book_cover_a.color.set(p.bookA);
        if (matByName.mat_book_cover_b) matByName.mat_book_cover_b.color.set(p.bookB);
        if (matByName.mat_apple) matByName.mat_apple.color.set(p.apple);
        if (matByName.mat_desk_glow) {
            matByName.mat_desk_glow.color.set(g);
            setDayEmissive(matByName.mat_desk_glow, g, 0.25);
            setNightEmissive(matByName.mat_desk_glow, g, 1.55);
        }
    });

    // 1. Primary Tabletop & Stepped Under-Molding
    const topMesh = markNamedPart(makeMesh('desk_tabletop', bakeConvexEdgeHighlight(makeRoundedBox(L.deskW, L.topThick, L.deskD, 0.018 * S, 2, smooth)), matWood));
    topMesh.position.set(0, L.deskH - L.topThick * 0.5, 0);
    const subTrim = makeMesh('desk_top_subtrim', makeRoundedBox(L.deskW - 0.044 * S, 0.022 * S, L.deskD - 0.044 * S, 0.008 * S, 1, 2.5), matWoodDark);
    subTrim.position.set(0, L.deskH - L.topThick - 0.006 * S, 0);
    animGroup.add(topMesh, subTrim);

    // Leather Desk Blotter Pad & Brass Cable Grommet
    const blotterW = Math.min(0.62 * S, L.kneeW * 0.78);
    const blotter = markNamedPart(makeMesh('desk_leather_blotter', makeRoundedBox(blotterW, 0.010 * S, 0.36 * S, 0.004 * S, 1, 2.6), matBlotter));
    blotter.position.set(L.kneeCenterX, L.deskH + 0.003 * S, 0.11 * S);
    animGroup.add(blotter);

    const grommetGeo = makeLatheProfile([[0, 0], [L.rGrommet, 0], [L.rGrommet, 0.008 * S], [L.rGrommet * 0.72, 0.010 * S], [L.rGrommet * 0.68, 0.003 * S], [0, 0.003 * S]], 12);
    const grommet = makeMesh('desk_cable_grommet', grommetGeo, matIron);
    grommet.position.set(L.pedX + L.pedW * 0.22, L.deskH - 0.001 * S, -L.deskD * 0.34);
    const grommetLed = makeMesh('desk_power_led', makeRoundedBox(0.014 * S, 0.006 * S, 0.006 * S, 0.002 * S, 1, 2.4), matGlow, false);
    grommetLed.position.set(L.pedX + L.pedW * 0.22, L.deskH + 0.006 * S, -L.deskD * 0.34 + L.rGrommet + 0.010 * S);
    animGroup.add(grommet, grommetLed);
    grommetGeo.dispose();

    // 2. Left Frame: Turned Legs, Brass Ferrules, Stretcher & Continuous Apron
    const leftFrameGroup = makeGroup('desk_left_frame');
    animGroup.add(leftFrameGroup);

    const legGeo = makeLatheProfile([
        [0, 0], [L.rLegBot, 0], [L.rLegBot * 1.15, 0.05 * S], [L.rLegTop * 0.92, L.legH * 0.74],
        [L.rLegTop * 1.06, L.legH * 0.80], [L.rLegTop, L.legH], [0, L.legH]
    ], 12);
    const ferruleGeo = makeLatheProfile([[0, 0], [L.rLegBot + 0.003 * S, 0], [L.rLegBot * 1.20 + 0.003 * S, 0.062 * S], [0, 0.062 * S]], 12);

    const legZFront = L.deskD * 0.5 - 0.095 * S;
    const legZBack = -L.deskD * 0.5 + 0.095 * S;
    for (const [tag, lz] of [['f', legZFront], ['b', legZBack]]) {
        const leg = markNamedPart(makeMesh(`desk_leg_l_${tag}`, legGeo, matWood));
        leg.position.set(L.leftLegX, 0, lz);
        const fer = makeMesh(`desk_ferrule_l_${tag}`, ferruleGeo, matBrass);
        fer.position.set(L.leftLegX, 0, lz);
        leftFrameGroup.add(leg, fer);
    }
    legGeo.dispose();
    ferruleGeo.dispose();

    const apronY = L.deskH - L.topThick - L.apronH * 0.5 + 0.006 * S;
    const leftSideApron = markNamedPart(makeMesh('desk_apron_side_l', makeRoundedBox(0.036 * S, L.apronH, L.deskD - 0.18 * S, 0.008 * S, 1, 2.5), matWood));
    leftSideApron.position.set(L.leftLegX, apronY, 0);
    const frontApron = markNamedPart(makeMesh('desk_apron_front', makeRoundedBox(L.kneeW + 0.05 * S, L.apronH * 0.78, 0.036 * S, 0.008 * S, 1, 2.5), matWood));
    frontApron.position.set(L.kneeCenterX, apronY + L.apronH * 0.11, legZFront);
    const apronBrassStrip = makeMesh('desk_apron_trim', makeRoundedBox(L.kneeW * 0.62, 0.014 * S, 0.010 * S, 0.003 * S, 1, 2.5), matBrass);
    apronBrassStrip.position.set(L.kneeCenterX, apronY + L.apronH * 0.11, legZFront + 0.018 * S);
    leftFrameGroup.add(leftSideApron, frontApron, apronBrassStrip);

    makeStrutBetween('desk_stretcher_l', [L.leftLegX, 0.16 * S, legZBack], [L.leftLegX, 0.16 * S, legZFront], 0.016 * S, matIron, { parent: leftFrameGroup, embed: 0.018 * S });
    makeStrutBetween('desk_footrest_rail', [L.leftLegX, 0.16 * S, -0.06 * S], [L.pedX - L.pedW * 0.5, 0.16 * S, -0.06 * S], 0.015 * S, matIron, { parent: leftFrameGroup, embed: 0.018 * S });

    // 3. Back (-Z) Classroom-Facing Wainscoted Modesty Panel, Brass Plaque & Cable Tray
    const modestyW = (L.pedX - L.pedW * 0.5) - L.leftLegX + 0.04 * S;
    const modestyCenterX = (L.leftLegX + (L.pedX - L.pedW * 0.5)) * 0.5;
    const modestyY = L.modestyBotY + L.modestyH * 0.5;

    const modestyPanel = markNamedPart(makeMesh(
        'desk_modesty_panel',
        makeRecessedPanel(modestyW, L.modestyH, 0.042 * S, 0.048 * S, 0.018 * S, 0.007 * S, { face: '-z' }),
        matWood
    ));
    modestyPanel.position.set(modestyCenterX, modestyY, L.modestyZ);
    animGroup.add(modestyPanel);

    const plaqueW = Math.min(0.42 * S, modestyW - 0.14 * S);
    const plaqueH = 0.14 * S;
    const plaqueFrame = markNamedPart(makeMesh('desk_faculty_plaque', bakeConvexEdgeHighlight(makeRoundedBox(plaqueW, plaqueH, 0.014 * S, 0.005 * S, 1, 2.5)), matBrass));
    mountOnBounds(plaqueFrame, modestyPanel, '-z', 0.002 * S, [0, 0.04 * S, 0], animGroup);
    mountSurfaceDecal('desk_faculty_plaque_decal', plaqueFrame, matPlaqueDecal, [plaqueW * 0.88, plaqueH * 0.80], { face: '-z', surfaceOffset: 0.0045 });

    const cableTray = markNamedPart(makeMesh(
        'desk_rear_cable_tray',
        makeRecessedPanel(L.kneeW * 0.64, 0.075 * S, 0.085 * S, 0.012 * S, 0.060 * S, 0.005 * S, { upAxis: '+y' }),
        matIron
    ));
    cableTray.position.set(L.kneeCenterX, apronY - 0.045 * S, L.modestyZ + 0.068 * S);
    animGroup.add(cableTray);

    // 4. Right-Side 3-Drawer Pedestal (Recessed Carcass + Prismatic Drawers)
    const pedGroup = makeGroup('desk_pedestal_group');
    animGroup.add(pedGroup);

    const pedPlinth = markNamedPart(makeMesh('desk_pedestal_plinth', makeRoundedBox(L.pedW - 0.028 * S, L.plinthH + 0.010 * S, L.pedD - 0.036 * S, 0.008 * S, 1, 2.5), matWoodDark));
    pedPlinth.position.set(L.pedX, L.plinthH * 0.5 + 0.005 * S, 0);
    const pedCarcass = markNamedPart(makeMesh(
        'desk_pedestal_carcass',
        makeRecessedPanel(L.pedW, L.pedH, L.pedD, 0.026 * S, L.pedD - 0.048 * S, 0.008 * S, { face: '+z' }),
        matWood
    ));
    pedCarcass.position.set(L.pedX, L.plinthH + L.pedH * 0.5, 0);
    const pedSidePanel = makeMesh(
        'desk_pedestal_outer_panel',
        makeRecessedPanel(0.018 * S, L.pedH - 0.08 * S, L.pedD - 0.10 * S, 0.032 * S, 0.010 * S, 0.004 * S, { face: '+x' }),
        matWoodDark
    );
    pedSidePanel.position.set(L.pedX + L.pedW * 0.5 + 0.004 * S, L.plinthH + L.pedH * 0.5, 0);
    pedGroup.add(pedPlinth, pedCarcass, pedSidePanel);

    const pedFrontZ = L.pedD * 0.5;
    const pedTopInnerY = L.plinthH + L.pedH - 0.030 * S;
    const topDrawerY = pedTopInnerY - L.drawerTopH * 0.5;
    const midDrawerY = topDrawerY - L.drawerTopH * 0.5 - L.drawerMidH * 0.5 - 0.014 * S;
    const botDrawerY = midDrawerY - L.drawerMidH * 0.5 - L.drawerBotH * 0.5 - 0.014 * S;

    // Top Prismatic Drawer (Full Stroke)
    const drawerTopPivot = markNamedPart(mountPivotAtLocal('drawer_top_pivot', animGroup, [L.pedX, topDrawerY, pedFrontZ], {
        role: 'drawer_slide', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [0, L.drawerStroke] }, defaultOpenRatio: openAmount
    }));
    const drawerTopOff = makeOffsetGroup(drawerTopPivot, 'drawer_top_offset', [0, 0, 0], [0, 0, openAmount * L.drawerStroke]);
    const drawerTopBox = markNamedPart(makeMesh(
        'desk_drawer_top_box',
        makeRecessedPanel(L.drawerW, L.drawerTopH - 0.014 * S, L.drawerD, 0.018 * S, (L.drawerTopH - 0.014 * S) * 0.78, 0.005 * S, { upAxis: '+y' }),
        matWoodDark
    ));
    drawerTopBox.position.set(0, 0, -L.drawerD * 0.5);
    const drawerTopFront = makeMesh('desk_drawer_top_front', bakeConvexEdgeHighlight(makeRoundedBox(L.pedW - 0.022 * S, L.drawerTopH, 0.024 * S, 0.007 * S, 2, smooth)), matWood);
    drawerTopFront.position.set(0, 0, 0.010 * S);
    const drawerTopPull = makeMesh('desk_drawer_top_pull', bakeConvexEdgeHighlight(makeRoundedBox(0.115 * S, 0.022 * S, 0.022 * S, 0.006 * S, 1, 2.5)), matBrass);
    drawerTopPull.position.set(0, 0, 0.028 * S);
    const drawerKeyhole = makeMesh('desk_drawer_lock', makeRoundedBox(0.022 * S, 0.022 * S, 0.008 * S, 0.004 * S, 1, 2.4), matBrass);
    drawerKeyhole.position.set(L.pedW * 0.30, 0.024 * S, 0.022 * S);
    const chalkStickA = makeMesh('desk_drawer_chalk_a', makeRoundedBox(0.082 * S, 0.014 * S, 0.014 * S, 0.005 * S, 1, 2.4), matPaper);
    chalkStickA.position.set(-0.06 * S, -L.drawerTopH * 0.28, -0.10 * S);
    chalkStickA.rotation.y = 0.08;
    const chalkStickB = makeMesh('desk_drawer_chalk_b', makeRoundedBox(0.078 * S, 0.014 * S, 0.014 * S, 0.005 * S, 1, 2.4), matPaper);
    chalkStickB.position.set(-0.05 * S, -L.drawerTopH * 0.28, -0.13 * S);
    chalkStickB.rotation.y = -0.05;
    drawerTopOff.add(drawerTopBox, drawerTopFront, drawerTopPull, drawerKeyhole, chalkStickA, chalkStickB);

    // Middle Prismatic Drawer (Staggered Stroke)
    const drawerMidPivot = markNamedPart(mountPivotAtLocal('drawer_mid_pivot', animGroup, [L.pedX, midDrawerY, pedFrontZ], {
        role: 'drawer_slide', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [0, L.drawerStroke * 0.85] }, defaultOpenRatio: openAmount * 0.45
    }));
    const drawerMidOff = makeOffsetGroup(drawerMidPivot, 'drawer_mid_offset', [0, 0, 0], [0, 0, openAmount * 0.45 * L.drawerStroke]);
    const drawerMidBox = markNamedPart(makeMesh(
        'desk_drawer_mid_box',
        makeRecessedPanel(L.drawerW, L.drawerMidH - 0.014 * S, L.drawerD, 0.018 * S, (L.drawerMidH - 0.014 * S) * 0.78, 0.005 * S, { upAxis: '+y' }),
        matWoodDark
    ));
    drawerMidBox.position.set(0, 0, -L.drawerD * 0.5);
    const drawerMidFront = makeMesh('desk_drawer_mid_front', bakeConvexEdgeHighlight(makeRoundedBox(L.pedW - 0.022 * S, L.drawerMidH, 0.024 * S, 0.007 * S, 2, smooth)), matWood);
    drawerMidFront.position.set(0, 0, 0.010 * S);
    const drawerMidPull = makeMesh('desk_drawer_mid_pull', bakeConvexEdgeHighlight(makeRoundedBox(0.115 * S, 0.022 * S, 0.022 * S, 0.006 * S, 1, 2.5)), matBrass);
    drawerMidPull.position.set(0, 0, 0.028 * S);
    drawerMidOff.add(drawerMidBox, drawerMidFront, drawerMidPull);

    // Bottom Deep File Drawer Front
    const drawerBotFront = markNamedPart(makeMesh('desk_drawer_bot_front', bakeConvexEdgeHighlight(makeRoundedBox(L.pedW - 0.022 * S, L.drawerBotH, 0.024 * S, 0.007 * S, 2, smooth)), matWood));
    drawerBotFront.position.set(L.pedX, botDrawerY, pedFrontZ + 0.010 * S);
    const drawerBotPull = makeMesh('desk_drawer_bot_pull', bakeConvexEdgeHighlight(makeRoundedBox(0.115 * S, 0.022 * S, 0.022 * S, 0.006 * S, 1, 2.5)), matBrass);
    drawerBotPull.position.set(L.pedX, botDrawerY + 0.016 * S, pedFrontZ + 0.028 * S);
    pedGroup.add(drawerBotFront, drawerBotPull);

    // 5. Tabletop Academic Props (Always Present: Textbook Stack + Pen Cup)
    const bookX = L.pedX - 0.02 * S;
    const bookZ = -0.02 * S;
    const bookGroup = makeGroup('desk_textbook_stack');
    bookGroup.position.set(bookX, L.deskH, bookZ);
    animGroup.add(bookGroup);

    const bookBotCover = markNamedPart(makeMesh('desk_book_bottom', makeRoundedBox(0.24 * S, 0.036 * S, 0.18 * S, 0.005 * S, 1, 2.5), matBookB));
    bookBotCover.position.set(0, 0.017 * S, 0);
    bookBotCover.rotation.y = (rand() - 0.5) * 0.06;
    const bookBotPages = makeMesh('desk_book_bottom_pages', makeRoundedBox(0.228 * S, 0.026 * S, 0.172 * S, 0.002 * S, 1, 2.4), matPaper);
    bookBotPages.position.set(0.008 * S, 0.017 * S, 0);
    bookBotPages.rotation.y = bookBotCover.rotation.y;

    const bookTopCover = makeMesh('desk_book_top', makeRoundedBox(0.21 * S, 0.032 * S, 0.16 * S, 0.005 * S, 1, 2.5), matBookA);
    bookTopCover.position.set(-0.006 * S, 0.050 * S, 0.005 * S);
    bookTopCover.rotation.y = 0.16 + (rand() - 0.5) * 0.06;
    const bookTopPages = makeMesh('desk_book_top_pages', makeRoundedBox(0.198 * S, 0.022 * S, 0.152 * S, 0.002 * S, 1, 2.4), matPaper);
    bookTopPages.position.set(-0.001 * S, 0.050 * S, 0.005 * S);
    bookTopPages.rotation.y = bookTopCover.rotation.y;
    bookGroup.add(bookBotCover, bookBotPages, bookTopCover, bookTopPages);

    const cupX = L.pedX + 0.11 * S;
    const cupZ = 0.21 * S;
    const cupGeo = makeLatheProfile([
        [0, 0], [L.rCup * 0.90, 0], [L.rCup, 0.095 * S], [L.rCup * 0.84, 0.095 * S],
        [L.rCup * 0.80, 0.020 * S], [0, 0.020 * S]
    ], 12);
    const penCup = markNamedPart(makeMesh('desk_pen_cup', cupGeo, matIron));
    penCup.position.set(cupX, L.deskH - 0.002 * S, cupZ);
    animGroup.add(penCup);
    cupGeo.dispose();

    makeStrutBetween('desk_pencil_a', [cupX - 0.008 * S, L.deskH + 0.025 * S, cupZ - 0.006 * S], [cupX - 0.024 * S, L.deskH + 0.155 * S, cupZ - 0.020 * S], 0.005 * S, matBrass, { parent: animGroup, embed: 0.004 * S });
    makeStrutBetween('desk_pencil_b', [cupX + 0.008 * S, L.deskH + 0.025 * S, cupZ + 0.006 * S], [cupX + 0.026 * S, L.deskH + 0.148 * S, cupZ + 0.018 * S], 0.005 * S, matBookA, { parent: animGroup, embed: 0.004 * S });

    // 6. Structure Knob: Desktop Lectern Riser + Open Lecture Binder + Banker's Lamp + Teacher's Apple
    if (hasLecternRiser) {
        const lecX = L.kneeCenterX + 0.03 * S;
        const lecZ = -0.15 * S;
        const lecGroup = makeGroup('desk_lectern_riser');
        lecGroup.position.set(lecX, L.deskH, lecZ);
        animGroup.add(lecGroup);

        for (const sgn of [-1, 1]) {
            const cheek = makeMesh(`desk_lectern_cheek_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.024 * S, L.lecternH * 0.72, L.lecternD * 0.86, 0.006 * S, 1, 2.5), matWoodDark);
            cheek.position.set(sgn * (L.lecternW * 0.5 - 0.036 * S), L.lecternH * 0.35, 0);
            lecGroup.add(cheek);
        }
        const lecBack = makeMesh('desk_lectern_back', makeRoundedBox(L.lecternW - 0.04 * S, L.lecternH * 0.76, 0.024 * S, 0.006 * S, 1, 2.5), matWoodDark);
        lecBack.position.set(0, L.lecternH * 0.37, -L.lecternD * 0.38);
        lecGroup.add(lecBack);

        const deckGroup = makeGroup('desk_lectern_deck_tilt');
        deckGroup.position.set(0, L.lecternH * 0.62, 0);
        deckGroup.rotation.x = 0.28;
        lecGroup.add(deckGroup);

        const lecDeck = markNamedPart(makeMesh('desk_lectern_deck', bakeConvexEdgeHighlight(makeRoundedBox(L.lecternW, 0.024 * S, L.lecternD, 0.008 * S, 2, smooth)), matWood));
        const lecStopLip = makeMesh('desk_lectern_book_lip', bakeConvexEdgeHighlight(makeRoundedBox(L.lecternW - 0.03 * S, 0.026 * S, 0.018 * S, 0.005 * S, 1, 2.5)), matBrass);
        lecStopLip.position.set(0, 0.018 * S, L.lecternD * 0.5 - 0.014 * S);

        const notesW = L.lecternW * 0.78;
        const notesD = L.lecternD * 0.74;
        const lectureNotes = markNamedPart(makeMesh('desk_lecture_binder', makeRoundedBox(notesW, 0.014 * S, notesD, 0.003 * S, 1, 2.4), matPaper));
        lectureNotes.position.set(0, 0.018 * S, -0.012 * S);
        deckGroup.add(lecDeck, lecStopLip, lectureNotes);
        mountSurfaceDecal('desk_lecture_notes_decal', lectureNotes, matNotesDecal, [notesW * 0.92, notesD * 0.90], { face: '+y', surfaceOffset: 0.0045 });

        // Banker's Brass Reading Lamp (Back-Left Corner)
        const lampX = L.leftLegX + 0.06 * S;
        const lampZ = -L.deskD * 0.28;
        const lampBaseGeo = makeLatheProfile([
            [0, 0], [0.072 * S, 0], [0.068 * S, 0.016 * S], [0.044 * S, 0.026 * S], [0.022 * S, 0.042 * S], [0, 0.042 * S]
        ], 14);
        const lampBase = markNamedPart(makeMesh('desk_lamp_base', lampBaseGeo, matBrass));
        lampBase.position.set(lampX, L.deskH - 0.002 * S, lampZ);
        animGroup.add(lampBase);
        lampBaseGeo.dispose();

        const elbowPos = [lampX - 0.03 * S, L.deskH + 0.23 * S, lampZ - 0.03 * S];
        const headPos = [lampX + 0.06 * S, L.deskH + 0.34 * S, lampZ + 0.06 * S];
        makeStrutBetween('desk_lamp_stem_low', [lampX, L.deskH + 0.032 * S, lampZ], elbowPos, 0.010 * S, matBrass, { parent: animGroup, embed: 0.008 * S });
        makeStrutBetween('desk_lamp_stem_up', elbowPos, headPos, 0.009 * S, matBrass, { parent: animGroup, embed: 0.008 * S });

        const lampHeadGroup = makeGroup('desk_lamp_head');
        lampHeadGroup.position.set(headPos[0], headPos[1], headPos[2]);
        lampHeadGroup.rotation.set(0.28, -0.45, -0.18);
        animGroup.add(lampHeadGroup);

        const lampShade = markNamedPart(makeMesh('desk_lamp_shade', bakeConvexEdgeHighlight(makeRoundedBox(0.185 * S, 0.068 * S, 0.105 * S, 0.022 * S, 2, 2.3)), matShade));
        const lampBulb = makeMesh('desk_lamp_bulb', new THREE.SphereGeometry(L.rBulb, 10, 8), matGlow, false);
        lampBulb.position.set(0, -0.026 * S, 0);
        lampHeadGroup.add(lampShade, lampBulb);

        // Teacher's Red Apple beside Lectern
        const appleX = L.leftLegX + 0.14 * S;
        const appleZ = 0.16 * S;
        const appleGeo = makeLatheProfile([
            [0, 0.004 * S], [L.rApple * 0.62, 0], [L.rApple, L.rApple * 0.68],
            [L.rApple * 0.92, L.rApple * 1.48], [L.rApple * 0.44, L.rApple * 1.82], [0, L.rApple * 1.62]
        ], 12);
        const appleMesh = makeMesh('desk_teacher_apple', appleGeo, matApple);
        appleMesh.position.set(appleX, L.deskH - 0.002 * S, appleZ);
        const appleLeaf = makeMesh('desk_apple_leaf', makeRoundedBox(0.024 * S, 0.005 * S, 0.013 * S, 0.002 * S, 1, 2.4), matLeaf);
        appleLeaf.position.set(appleX + 0.012 * S, L.deskH + L.rApple * 1.86, appleZ);
        appleLeaf.rotation.set(0.2, 0.4, -0.35);
        animGroup.add(appleMesh, appleLeaf);
        appleGeo.dispose();
        makeStrutBetween('desk_apple_stem', [appleX, L.deskH + L.rApple * 1.54, appleZ], [appleX + 0.004 * S, L.deskH + L.rApple * 2.02, appleZ], 0.003 * S, matWoodDark, { parent: animGroup, embed: 0.003 * S });
    }

    // 7. Standard Hardware Sockets & Analytical Colliders
    addSocket('tabletop_center', animGroup, [0, L.deskH, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup', 'tome'] });
    addSocket('interior_socket', drawerTopOff, [0, -0.02 * S, -L.drawerD * 0.46], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    addSocket('cup_slot', animGroup, [L.kneeCenterX + 0.24 * S, L.deskH, 0.18 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('monitor_slot', animGroup, [L.kneeCenterX, L.deskH, -L.deskD * 0.26], [0, 0, 0], { accepts: ['prop_small'] });

    addAutoCollider(topMesh, { name: 'col_desk_tabletop', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider(pedGroup, { name: 'col_desk_pedestal', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider(leftFrameGroup, { name: 'col_desk_left_frame', type: 'box', parentNode: animGroup, layer: 'prop' });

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