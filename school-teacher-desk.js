// Asset: school_teacher_desk | Pack: school_campus | OpenPoly3D V1.0 Recipe
export const meta = {
    id: 'school_teacher_desk',
    name: 'School Teacher Desk',
    pack: 'school_campus',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['workstation_desk', 'openable_drawer', 'openable_cabinet', 'surface_placement'],
    sceneTags: ['desk', 'teacher', 'school', 'classroom', 'furniture', 'campus', 'wood', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'classic_oak', options: ['classic_oak', 'maple_chalk', 'academy_walnut'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        widthSpan: { type: 'number', group: 'proportion', default: 1.45, min: 1.25, max: 1.70, step: 0.05 },
        hasTeacherProps: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Classic Oak Classroom', values: { colorway: 'classic_oak', accentColor: '', widthSpan: 1.45, hasTeacherProps: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Homeroom', values: { colorway: 'maple_chalk', accentColor: '', widthSpan: 1.25, hasTeacherProps: false, openAmount: 0.0, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Headmaster Open Desk', values: { colorway: 'academy_walnut', accentColor: '', widthSpan: 1.70, hasTeacherProps: true, openAmount: 0.8, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Evening Grading', values: { colorway: 'classic_oak', accentColor: '#FF9E2C', widthSpan: 1.50, hasTeacherProps: true, openAmount: 0.4, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Clean Maple Desk', values: { colorway: 'maple_chalk', accentColor: '#00E5FF', widthSpan: 1.60, hasTeacherProps: false, openAmount: 0.2, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['classroom_student_desk', 'classroom_chalkboard_easel', 'teacher_swivel_chair', 'school_bookshelf_cabinet'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, mountOnBounds,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['classic_oak', 'maple_chalk', 'academy_walnut'], 'classic_oak');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const widthSpan = clamp(options.widthSpan, 1.25, 1.70, 1.45);
    const hasTeacherProps = options.hasTeacherProps !== undefined ? Boolean(options.hasTeacherProps) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, widthSpan, hasTeacherProps, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        classic_oak: { wood: '#9C6B3F', woodDark: '#6E4726', brass: '#D4A24C', iron: '#3A414A', blotter: '#2E6F40', shade: '#2D7D46', bookA: '#C93B4B', bookB: '#2F6FD6', glow: '#FF9E2C' },
        maple_chalk: { wood: '#D6B384', woodDark: '#9A7248', brass: '#B8C4D0', iron: '#4A5260', blotter: '#3B6E8C', shade: '#3B8C5A', bookA: '#E07A3B', bookB: '#4A5E9E', glow: '#FFF2A6' },
        academy_walnut: { wood: '#6B4426', woodDark: '#472B17', brass: '#D8AB54', iron: '#2A2F38', blotter: '#6E2A35', shade: '#2B6E4F', bookA: '#2F6FD6', bookB: '#C93B4B', glow: '#FFAA3B' }
    };
    const pal = PALETTES[colorway] || PALETTES.classic_oak;
    const glowHex = resolveHex(accentColor, pal.glow);
    const smoothVal = clamp(roleProfile.smoothness, 2.2, 2.6, 2.45);

    const deskW = widthSpan * S;
    const deskH = 0.76 * S;
    const deskD = 0.76 * S;
    const topThick = 0.052 * S;
    const apronH = 0.135 * S;
    const pedW = 0.43 * S;
    const pedD = deskD - 0.12 * S;
    const plinthH = 0.085 * S;
    const pedH = deskH - topThick - plinthH + 0.008 * S;
    const pedX = deskW * 0.5 - pedW * 0.5 - 0.06 * S;
    const kneeW = deskW - pedW - 0.22 * S;
    const centerDrawerW = Math.min(0.58 * S, kneeW - 0.06 * S);

    const L = strictLayout({
        S, deskW, deskH, deskD, topThick, apronH,
        legH: deskH - topThick + 0.012 * S,
        pedW, pedH, pedD, plinthH, pedX,
        pedY: plinthH + pedH * 0.5,
        pedFrontZ: pedD * 0.5,
        centerDrawerW,
        centerDrawerH: 0.105 * S,
        centerDrawerD: 0.48 * S,
        centerDrawerX: -pedW * 0.5 - 0.02 * S,
        pedDrawerW: pedW - 0.06 * S,
        pedDrawerH: 0.14 * S,
        pedDrawerD: pedD - 0.08 * S,
        cabinetH: pedH - 0.195 * S,
        drawerStroke: 0.30 * S,
        doorMaxRad: 1.48,
        leftLegX: -deskW * 0.5 + 0.095 * S,
        frontLegZ: deskD * 0.5 - 0.10 * S,
        backLegZ: -deskD * 0.5 + 0.10 * S,
        apronY: deskH - topThick - apronH * 0.5 + 0.006 * S
    });

    const matWood = makeMat('mat_desk_wood', 'wood_natural', { color: pal.wood, roughness: 0.72, metalness: 0.02 });
    const matWoodDark = makeMat('mat_desk_wood_dark', 'wood_natural', { color: pal.woodDark, roughness: 0.76, metalness: 0.02 });
    const matBrass = makeMat('mat_desk_brass', 'metal_hardware', { color: pal.brass, roughness: 0.25, metalness: 0.56, hdrMetalness: 0.90 });
    const matIron = makeMat('mat_desk_iron', 'metal_hardware', { color: pal.iron, roughness: 0.36, metalness: 0.52, hdrMetalness: 0.84 });
    const matBlotter = makeMat('mat_desk_blotter', 'secondary_trim', { color: pal.blotter, roughness: 0.84, metalness: 0.02, microKind: 'leather' });
    const matPaper = makeMat('mat_desk_paper', 'primary_surface', { color: '#F6EFE2', roughness: 0.88, metalness: 0.0 });
    const matBookA = makeMat('mat_book_cover_a', 'cloth_accent', { color: pal.bookA, roughness: 0.78, metalness: 0.02, microKind: 'cloth_fold' });
    const matBookB = makeMat('mat_book_cover_b', 'cloth_accent', { color: pal.bookB, roughness: 0.78, metalness: 0.02, microKind: 'cloth_fold' });
    const matApple = makeMat('mat_teacher_apple', 'organic_skin', { color: '#D62828', roughness: 0.18, metalness: 0.04, clearcoat: 0.45, clearcoatRoughness: 0.14 });
    const matLeaf = makeMat('mat_apple_leaf', 'cloth_accent', { color: '#4E9A36', roughness: 0.68, metalness: 0.02 });
    const matLampShade = makeMat('mat_lamp_shade', 'glass_clear', {
        color: pal.shade, roughness: 0.12, metalness: 0.08,
        emissive: pal.shade, emissiveIntensity: nightMode ? 0.45 : 0.04,
        dayEmissive: pal.shade, dayEmissiveIntensity: 0.04,
        nightEmissive: pal.shade, nightEmissiveIntensity: 0.45
    });
    const matGlow = makeMat('mat_lamp_bulb', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.04,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.20,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.20,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const decalNameplateMat = makeCanvasDecal('decal_teacher_nameplate', (ctx, w, h) => {
        ctx.fillStyle = '#2B241E';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 10;
        ctx.strokeRect(12, 12, w - 24, h - 24);
        ctx.fillStyle = '#F5E6C4';
        ctx.font = 'bold 46px Georgia, serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('ROOM 104 · TEACHER', w * 0.5, h * 0.52, w - 64);
    }, { width: 512, height: 160, roughness: 0.34, metalness: 0.35, transparent: false });

    const decalGradebookMat = makeCanvasDecal('decal_gradebook_page', (ctx, w, h) => {
        ctx.fillStyle = '#FAF3E3';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#9BB8D3';
        ctx.lineWidth = 3;
        for (let y = 76; y < h - 36; y += 34) {
            ctx.beginPath(); ctx.moveTo(28, y); ctx.lineTo(w - 28, y); ctx.stroke();
        }
        ctx.strokeStyle = '#D96B6B';
        ctx.lineWidth = 4;
        ctx.beginPath(); ctx.moveTo(w * 0.5, 20); ctx.lineTo(w * 0.5, h - 20); ctx.stroke();
        ctx.fillStyle = '#334155';
        ctx.font = 'bold 28px sans-serif';
        ctx.textAlign = 'left';
        ctx.fillText('ATTENDANCE', 42, 54, w * 0.42);
        ctx.fillText('LESSON PLAN', w * 0.54, 54, w * 0.42);
        ctx.fillStyle = '#C93B4B';
        ctx.font = 'bold 34px Georgia, serif';
        ctx.fillText('A+', w * 0.78, 172, 80);
    }, { width: 512, height: 384, roughness: 0.86, metalness: 0.0, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.classic_oak;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_desk_wood) matByName.mat_desk_wood.color.set(p.wood);
        if (matByName.mat_desk_wood_dark) matByName.mat_desk_wood_dark.color.set(p.woodDark);
        if (matByName.mat_desk_brass) matByName.mat_desk_brass.color.set(p.brass);
        if (matByName.mat_desk_iron) matByName.mat_desk_iron.color.set(p.iron);
        if (matByName.mat_desk_blotter) matByName.mat_desk_blotter.color.set(p.blotter);
        if (matByName.mat_book_cover_a) matByName.mat_book_cover_a.color.set(p.bookA);
        if (matByName.mat_book_cover_b) matByName.mat_book_cover_b.color.set(p.bookB);
        if (matByName.mat_lamp_shade) {
            matByName.mat_lamp_shade.color.set(p.shade);
            setDayEmissive(matByName.mat_lamp_shade, p.shade, 0.04);
            setNightEmissive(matByName.mat_lamp_shade, p.shade, 0.45);
        }
        if (matByName.mat_lamp_bulb) {
            matByName.mat_lamp_bulb.color.set(g);
            setDayEmissive(matByName.mat_lamp_bulb, g, 0.20);
            setNightEmissive(matByName.mat_lamp_bulb, g, 1.55);
        }
    });

    const topGroup = [];
    const tabletop = markNamedPart(makeMesh('desk_tabletop', bakeConvexEdgeHighlight(makeRoundedBox(L.deskW, L.topThick, L.deskD, 0.016 * S, 2, smoothVal)), matWood));
    tabletop.position.set(0, L.deskH - L.topThick * 0.5, 0);
    const subTopTrim = makeMesh('desk_under_molding', makeRoundedBox(L.deskW - 0.04 * S, 0.018 * S, L.deskD - 0.04 * S, 0.006 * S, 1, 2.5), matWoodDark);
    subTopTrim.position.set(0, L.deskH - L.topThick - 0.005 * S, 0);
    animGroup.add(tabletop, subTopTrim);
    topGroup.push(tabletop, subTopTrim);

    const blotter = markNamedPart(makeMesh('desk_leather_blotter', makeRoundedBox(L.deskW * 0.46, 0.008 * S, L.deskD * 0.52, 0.004 * S, 1, 2.6), matBlotter));
    blotter.position.set(L.centerDrawerX, L.deskH + 0.004 * S, 0.06 * S);
    animGroup.add(blotter);

    const modestyW = L.deskW - 0.22 * S;
    const modestyH = L.deskH - L.topThick - 0.16 * S;
    const modestyY = L.deskH - L.topThick - modestyH * 0.5 + 0.006 * S;
    const modestyPanel = markNamedPart(makeMesh('desk_modesty_panel', makeRecessedPanel(modestyW, modestyH, 0.042 * S, 0.045 * S, 0.020 * S, 0.006 * S, { upAxis: '-z' }), matWood));
    modestyPanel.position.set(0, modestyY, L.backLegZ + 0.01 * S);
    const cableTray = makeMesh('desk_rear_cable_tray', makeRecessedPanel(L.deskW * 0.42, 0.075 * S, 0.085 * S, 0.012 * S, 0.060 * S, 0.005 * S, { upAxis: '+y' }), matIron);
    cableTray.position.set(L.centerDrawerX, L.apronY - 0.055 * S, L.backLegZ + 0.065 * S);
    animGroup.add(modestyPanel, cableTray);

    const plaqueFrame = markNamedPart(makeMesh('teacher_nameplate_frame', bakeConvexEdgeHighlight(makeRoundedBox(0.34 * S, 0.115 * S, 0.018 * S, 0.006 * S, 2, 2.5)), matBrass));
    mountOnBounds(plaqueFrame, modestyPanel, '-z', 0.002 * S, [0, 0.07 * S, 0], animGroup);
    mountSurfaceDecal('teacher_nameplate_decal', plaqueFrame, decalNameplateMat, [0.30 * S, 0.088 * S], { face: '-z', surfaceOffset: 0.0045 });

    const leftApron = makeMesh('desk_apron_left', makeRoundedBox(0.036 * S, L.apronH, L.deskD - 0.16 * S, 0.008 * S, 1, 2.5), matWood);
    leftApron.position.set(L.leftLegX, L.apronY, 0);
    const frontKneeRail = makeMesh('desk_front_knee_rail', makeRoundedBox(L.pedX - L.pedW * 0.5 - L.leftLegX, 0.028 * S, 0.036 * S, 0.006 * S, 1, 2.5), matWoodDark);
    frontKneeRail.position.set((L.leftLegX + (L.pedX - L.pedW * 0.5)) * 0.5, L.apronY - L.apronH * 0.5 - 0.008 * S, L.frontLegZ);
    animGroup.add(leftApron, frontKneeRail);
    topGroup.push(leftApron, frontKneeRail);

    const legGeo = makeLatheProfile([[0, 0], [0.020 * S, 0], [0.024 * S, 0.05 * S], [0.034 * S, L.legH * 0.72], [0.038 * S, L.legH], [0, L.legH]], 10);
    const ferruleGeo = makeLatheProfile([[0, 0], [0.021 * S, 0], [0.026 * S, 0.065 * S], [0, 0.065 * S]], 10);
    const leftLegGroup = [];
    for (const sz of [-1, 1]) {
        const lz = sz > 0 ? L.frontLegZ : L.backLegZ;
        const tag = sz > 0 ? 'lf' : 'lb';
        const leg = markNamedPart(makeMesh(`desk_leg_${tag}`, legGeo, matWoodDark));
        leg.position.set(L.leftLegX, 0, lz);
        const fer = makeMesh(`desk_ferrule_${tag}`, ferruleGeo, matBrass);
        fer.position.set(L.leftLegX, 0, lz);
        animGroup.add(leg, fer);
        leftLegGroup.push(leg, fer);
    }
    const leftStretcher = makeStrutBetween('desk_stretcher_left', [L.leftLegX, 0.16 * S, L.backLegZ], [L.leftLegX, 0.16 * S, L.frontLegZ], 0.017 * S, matWoodDark, { parent: animGroup, embed: 0.015 * S });
    const leftUpperRail = makeStrutBetween('desk_bag_hook_rail', [L.leftLegX - 0.028 * S, L.deskH - 0.24 * S, L.backLegZ + 0.08 * S], [L.leftLegX - 0.028 * S, L.deskH - 0.24 * S, L.frontLegZ - 0.08 * S], 0.009 * S, matBrass, { parent: animGroup, embed: 0.008 * S });
    leftLegGroup.push(leftStretcher, leftUpperRail);
    legGeo.dispose(); ferruleGeo.dispose();

    const pedGroup = [];
    const pedUpperH = L.pedDrawerH + 0.04 * S;
    const pedUpperBox = markNamedPart(makeMesh('pedestal_upper_housing', makeRoundedBox(L.pedW, pedUpperH, L.pedD, 0.010 * S, 2, 2.5), matWood));
    pedUpperBox.position.set(L.pedX, L.deskH - L.topThick - pedUpperH * 0.5 + 0.008 * S, 0);
    const pedCabinetShell = markNamedPart(makeMesh('pedestal_cabinet_shell', makeRecessedPanel(L.pedW, L.cabinetH, L.pedD, 0.028 * S, L.pedD - 0.06 * S, 0.006 * S, { upAxis: '+z' }), matWood));
    pedCabinetShell.position.set(L.pedX, L.plinthH + L.cabinetH * 0.5, 0);
    const pedShelf = makeMesh('pedestal_interior_shelf', makeRoundedBox(L.pedW - 0.065 * S, 0.020 * S, L.pedD - 0.09 * S, 0.004 * S, 1, 2.5), matWoodDark);
    pedShelf.position.set(L.pedX, L.plinthH + L.cabinetH * 0.48, -0.02 * S);
    const pedPlinth = makeMesh('pedestal_plinth', makeRoundedBox(L.pedW - 0.024 * S, 0.032 * S, L.pedD - 0.024 * S, 0.006 * S, 1, 2.5), matWoodDark);
    pedPlinth.position.set(L.pedX, L.plinthH - 0.012 * S, 0);
    animGroup.add(pedUpperBox, pedCabinetShell, pedShelf, pedPlinth);
    pedGroup.push(pedUpperBox, pedCabinetShell, pedPlinth);

    const binderA = makeMesh('cabinet_binder_a', makeRoundedBox(0.055 * S, 0.16 * S, 0.22 * S, 0.006 * S, 1, 2.5), matBookB);
    binderA.position.set(L.pedX - 0.08 * S, L.plinthH + L.cabinetH * 0.48 + 0.09 * S, -0.04 * S);
    const binderB = makeMesh('cabinet_binder_b', makeRoundedBox(0.050 * S, 0.15 * S, 0.21 * S, 0.006 * S, 1, 2.5), matBookA);
    binderB.position.set(L.pedX - 0.015 * S, L.plinthH + L.cabinetH * 0.48 + 0.085 * S, -0.05 * S);
    binderB.rotation.z = -0.08;
    animGroup.add(binderA, binderB);

    const footGeo = makeLatheProfile([[0, 0], [0.019 * S, 0], [0.024 * S, 0.042 * S], [0.028 * S, L.plinthH + 0.012 * S], [0, L.plinthH + 0.012 * S]], 10);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const ft = makeMesh(`pedestal_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matBrass);
            ft.position.set(L.pedX + sx * (L.pedW * 0.5 - 0.055 * S), 0, sz * (L.pedD * 0.5 - 0.06 * S));
            animGroup.add(ft);
            pedGroup.push(ft);
        }
    }
    footGeo.dispose();

    const centerDrawerPivot = markNamedPart(mountPivotAtLocal('drawer_center_pivot', animGroup, [L.centerDrawerX, L.apronY, L.frontLegZ], {
        role: 'drawer_slide', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [0, L.drawerStroke] }, defaultOpenRatio: openAmount
    }));
    const centerDrawerOff = makeOffsetGroup(centerDrawerPivot, 'drawer_center_offset', { pos: [0, 0, openAmount * L.drawerStroke] });
    const centerBox = markNamedPart(makeMesh('desk_center_drawer_box', makeRecessedPanel(L.centerDrawerW, L.centerDrawerH, L.centerDrawerD, 0.020 * S, L.centerDrawerH * 0.76, 0.005 * S, { upAxis: '+y' }), matWood));
    centerBox.position.set(0, 0, -L.centerDrawerD * 0.5);
    const centerFront = makeMesh('desk_center_drawer_front', bakeConvexEdgeHighlight(makeRoundedBox(L.centerDrawerW + 0.018 * S, L.centerDrawerH + 0.014 * S, 0.022 * S, 0.007 * S, 2, 2.5)), matWoodDark);
    centerFront.position.set(0, 0, 0.010 * S);
    const centerPull = makeMesh('desk_center_drawer_pull', bakeConvexEdgeHighlight(makeRoundedBox(0.13 * S, 0.022 * S, 0.024 * S, 0.006 * S, 1, 2.6)), matBrass);
    centerPull.position.set(0, 0, 0.028 * S);
    const chalkDivider = makeMesh('drawer_chalk_divider', makeRoundedBox(0.014 * S, L.centerDrawerH * 0.55, L.centerDrawerD - 0.06 * S, 0.003 * S, 1, 2.5), matWoodDark);
    chalkDivider.position.set(-L.centerDrawerW * 0.22, -0.010 * S, -L.centerDrawerD * 0.5);
    centerDrawerOff.add(centerBox, centerFront, centerPull, chalkDivider);

    const pedDrawerY = L.deskH - L.topThick - pedUpperH * 0.5 + 0.004 * S;
    const pedDrawerPivot = markNamedPart(mountPivotAtLocal('drawer_pedestal_pivot', animGroup, [L.pedX, pedDrawerY, L.pedFrontZ], {
        role: 'drawer_slide', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [0, L.drawerStroke] }, defaultOpenRatio: openAmount * 0.65
    }));
    const pedDrawerOff = makeOffsetGroup(pedDrawerPivot, 'drawer_pedestal_offset', { pos: [0, 0, openAmount * 0.65 * L.drawerStroke] });
    const pedBox = markNamedPart(makeMesh('pedestal_drawer_box', makeRecessedPanel(L.pedDrawerW, L.pedDrawerH, L.pedDrawerD, 0.020 * S, L.pedDrawerH * 0.78, 0.005 * S, { upAxis: '+y' }), matWood));
    pedBox.position.set(0, 0, -L.pedDrawerD * 0.5);
    const pedFront = makeMesh('pedestal_drawer_front', bakeConvexEdgeHighlight(makeRoundedBox(L.pedW - 0.020 * S, L.pedDrawerH + 0.014 * S, 0.024 * S, 0.007 * S, 2, 2.5)), matWoodDark);
    pedFront.position.set(0, 0, 0.012 * S);
    const pedPull = makeMesh('pedestal_drawer_pull', bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.022 * S, 0.024 * S, 0.006 * S, 1, 2.6)), matBrass);
    pedPull.position.set(0, 0, 0.030 * S);
    const pedLockGeo = makeLatheProfile([[0, 0], [0.012 * S, 0], [0.012 * S, 0.008 * S], [0, 0.008 * S]], 10);
    const pedLock = makeMesh('pedestal_drawer_lock', pedLockGeo, matBrass);
    pedLock.rotation.x = Math.PI * 0.5;
    pedLock.position.set(0, 0.044 * S, 0.022 * S);
    pedLockGeo.dispose();
    pedDrawerOff.add(pedBox, pedFront, pedPull, pedLock);

    const doorW = L.pedW - 0.026 * S;
    const doorH = L.cabinetH - 0.026 * S;
    const doorPivot = markNamedPart(mountPivotAtLocal('door_cabinet_pivot', animGroup, [L.pedX + doorW * 0.5, L.plinthH + L.cabinetH * 0.5, L.pedFrontZ + 0.004 * S], {
        role: 'cabinet_door', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [0, 105] }, defaultOpenRatio: openAmount
    }));
    const doorOff = makeOffsetGroup(doorPivot, 'door_cabinet_offset', { rot: [0, openAmount * L.doorMaxRad, 0] });
    const doorPanel = markNamedPart(makeMesh('pedestal_cabinet_door', makeRecessedPanel(doorW, doorH, 0.024 * S, 0.036 * S, 0.012 * S, 0.006 * S, { upAxis: '+z' }), matWoodDark));
    doorPanel.position.set(-doorW * 0.5, 0, 0.010 * S);
    const doorKnobGeo = makeLatheProfile([[0, 0], [0.009 * S, 0], [0.007 * S, 0.014 * S], [0.016 * S, 0.024 * S], [0.014 * S, 0.032 * S], [0, 0.034 * S]], 10);
    const doorKnob = makeMesh('pedestal_door_knob', doorKnobGeo, matBrass);
    doorKnob.rotation.x = Math.PI * 0.5;
    doorKnob.position.set(-doorW + 0.048 * S, doorH * 0.24, 0.020 * S);
    doorKnobGeo.dispose();
    for (const sy of [-1, 1]) {
        const hinge = makeMesh(`cabinet_hinge_${sy > 0 ? 'top' : 'bot'}`, makeRoundedBox(0.016 * S, 0.042 * S, 0.014 * S, 0.004 * S, 1, 2.5), matBrass);
        hinge.position.set(-0.006 * S, sy * (doorH * 0.34), 0.018 * S);
        doorOff.add(hinge);
    }
    doorOff.add(doorPanel, doorKnob);

    if (hasTeacherProps) {
        const gradebookY = L.deskH + 0.008 * S;
        const gbCover = markNamedPart(makeMesh('teacher_gradebook_cover', makeRoundedBox(0.32 * S, 0.010 * S, 0.23 * S, 0.004 * S, 1, 2.5), matBookB));
        gbCover.position.set(L.centerDrawerX - 0.04 * S, gradebookY + 0.003 * S, 0.08 * S);
        gbCover.rotation.y = (rand() - 0.5) * 0.08;
        const gbPages = makeMesh('teacher_gradebook_pages', makeRoundedBox(0.30 * S, 0.012 * S, 0.21 * S, 0.003 * S, 1, 2.5), matPaper);
        gbPages.position.set(0, 0.008 * S, 0);
        gbCover.add(gbPages);
        animGroup.add(gbCover);
        mountSurfaceDecal('gradebook_page_decal', gbPages, decalGradebookMat, [0.28 * S, 0.19 * S], { face: '+y', surfaceOffset: 0.0035, parent: gbCover });

        const bx = L.pedX + 0.03 * S;
        const bz = -L.deskD * 0.16;
        const book1 = makeMesh('teacher_textbook_bot', makeRoundedBox(0.24 * S, 0.042 * S, 0.18 * S, 0.006 * S, 2, 2.5), matBookA);
        book1.position.set(bx, L.deskH + 0.019 * S, bz);
        book1.rotation.y = 0.12;
        const book2 = makeMesh('teacher_textbook_top', makeRoundedBox(0.22 * S, 0.036 * S, 0.165 * S, 0.006 * S, 2, 2.5), matBookB);
        book2.position.set(bx - 0.01 * S, L.deskH + 0.056 * S, bz + 0.006 * S);
        book2.rotation.y = -0.09;
        animGroup.add(book1, book2);

        const rApple = 0.040 * S;
        const appleGeo = makeLatheProfile([[0, 0], [rApple * 0.55, 0.004 * S], [rApple * 0.96, rApple * 0.55], [rApple, rApple * 1.15], [rApple * 0.72, rApple * 1.62], [rApple * 0.22, rApple * 1.72], [0, rApple * 1.54]], 12);
        const apple = markNamedPart(makeMesh('teacher_apple', appleGeo, matApple));
        apple.position.set(bx - 0.015 * S, L.deskH + 0.072 * S, bz + 0.01 * S);
        const stem = makeMesh('teacher_apple_stem', makeRoundedBox(0.006 * S, 0.026 * S, 0.006 * S, 0.002 * S, 1, 2.5), matWoodDark);
        stem.position.set(bx - 0.015 * S, L.deskH + 0.072 * S + rApple * 1.72, bz + 0.01 * S);
        stem.rotation.z = 0.18;
        const leaf = makeMesh('teacher_apple_leaf', makeRoundedBox(0.028 * S, 0.006 * S, 0.015 * S, 0.003 * S, 1, 2.5), matLeaf);
        leaf.position.set(bx - 0.001 * S, L.deskH + 0.072 * S + rApple * 1.78, bz + 0.015 * S);
        leaf.rotation.set(0.2, 0.4, 0.35);
        animGroup.add(apple, stem, leaf);
        appleGeo.dispose();

        const cx = L.pedX - 0.12 * S;
        const cz = -L.deskD * 0.25;
        const cupGeo = makeLatheProfile([[0, 0], [0.036 * S, 0], [0.042 * S, 0.095 * S], [0.035 * S, 0.095 * S], [0.030 * S, 0.012 * S], [0, 0.012 * S]], 12);
        const pencilCup = markNamedPart(makeMesh('teacher_pencil_cup', cupGeo, matWoodDark));
        pencilCup.position.set(cx, L.deskH - 0.002 * S, cz);
        const pencilA = makeMesh('teacher_pencil_a', makeRoundedBox(0.009 * S, 0.155 * S, 0.009 * S, 0.003 * S, 1, 2.5), matBrass);
        pencilA.position.set(cx - 0.010 * S, L.deskH + 0.080 * S, cz + 0.006 * S);
        pencilA.rotation.set(0.14, 0, 0.18);
        const pencilB = makeMesh('teacher_pencil_b', makeRoundedBox(0.009 * S, 0.145 * S, 0.009 * S, 0.003 * S, 1, 2.5), matBookA);
        pencilB.position.set(cx + 0.012 * S, L.deskH + 0.076 * S, cz - 0.008 * S);
        pencilB.rotation.set(-0.12, 0.3, -0.16);
        const ruler = makeMesh('teacher_wood_ruler', makeRoundedBox(0.28 * S, 0.008 * S, 0.034 * S, 0.003 * S, 1, 2.5), matBrass);
        ruler.position.set(L.centerDrawerX + 0.22 * S, L.deskH + 0.004 * S, 0.16 * S);
        ruler.rotation.y = -0.18;
        animGroup.add(pencilCup, pencilA, pencilB, ruler);
        cupGeo.dispose();

        const lx = -L.deskW * 0.37;
        const lz = -L.deskD * 0.24;
        const lampBaseGeo = makeLatheProfile([[0, 0], [0.080 * S, 0], [0.076 * S, 0.018 * S], [0.056 * S, 0.032 * S], [0.024 * S, 0.042 * S], [0, 0.042 * S]], 14);
        const lampBase = markNamedPart(makeMesh('teacher_lamp_base', lampBaseGeo, matBrass));
        lampBase.position.set(lx, L.deskH - 0.002 * S, lz);
        animGroup.add(lampBase);
        lampBaseGeo.dispose();
        makeStrutBetween('teacher_lamp_stem', [lx, L.deskH + 0.032 * S, lz], [lx + 0.02 * S, L.deskH + 0.31 * S, lz + 0.03 * S], 0.012 * S, matBrass, { parent: animGroup });
        const lampHood = markNamedPart(makeMesh('teacher_banker_shade', bakeConvexEdgeHighlight(makeRoundedBox(0.22 * S, 0.078 * S, 0.12 * S, 0.026 * S, 2, 2.3)), matLampShade));
        lampHood.position.set(lx + 0.04 * S, L.deskH + 0.33 * S, lz + 0.06 * S);
        lampHood.rotation.set(0.24, 0.28, -0.06);
        const lampBulb = makeMesh('teacher_lamp_bulb', new THREE.SphereGeometry(0.028 * S, 10, 8), matGlow, false);
        lampBulb.position.set(lx + 0.045 * S, L.deskH + 0.305 * S, lz + 0.068 * S);
        animGroup.add(lampHood, lampBulb);
    }

    addSocket('tabletop_center', animGroup, [0, L.deskH, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('interior_socket', centerDrawerOff, [0, -0.018 * S, -L.centerDrawerD * 0.48], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    addSocket('slot_1', pedDrawerOff, [0, -0.022 * S, -L.pedDrawerD * 0.48], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    addSocket('slot_2', animGroup, [L.pedX, L.plinthH + L.cabinetH * 0.48 + 0.012 * S, 0], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });

    addAutoCollider(topGroup, { name: 'col_desk_top', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider(pedGroup, { name: 'col_desk_pedestal', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider(leftLegGroup, { name: 'col_desk_left_frame', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}