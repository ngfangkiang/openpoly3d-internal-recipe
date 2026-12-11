// Asset: student_desk_unit | Pack: school_campus | OpenPoly3D V1.0 Recipe
// Ergonomic classroom student desk with hinged flip-top cubby, prismatic stationery drawer, and modular book hutch.
// Rig: hinge_mechanism | Pivot: bottom-center | Align: bottom-only

export const meta = {
    id: 'student_desk_unit',
    name: 'Student Desk Unit',
    pack: 'school_campus',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.72, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['workstation_desk', 'openable_drawer', 'surface_placement'],
    sceneTags: ['desk', 'student', 'school', 'classroom', 'campus', 'furniture', 'study', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'campus_maple', options: ['campus_maple', 'classic_oak', 'modern_mint'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        widthSpan: { type: 'number', group: 'proportion', default: 0.88, min: 0.74, max: 1.04, step: 0.06 },
        hasBookHutch: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Campus Maple Desk', values: { colorway: 'campus_maple', accentColor: '', widthSpan: 0.88, hasBookHutch: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Classroom Desk', values: { colorway: 'classic_oak', accentColor: '', widthSpan: 0.74, hasBookHutch: false, openAmount: 0.0, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Wide Open Study Unit', values: { colorway: 'modern_mint', accentColor: '', widthSpan: 1.04, hasBookHutch: true, openAmount: 0.8, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Late Night Cramming', values: { colorway: 'campus_maple', accentColor: '#FF9E2C', widthSpan: 0.96, hasBookHutch: true, openAmount: 0.4, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Open-Top Mint Desk', values: { colorway: 'modern_mint', accentColor: '#00E5FF', widthSpan: 0.88, hasBookHutch: false, openAmount: 0.6, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['classroom_student_chair', 'campus_locker_bank', 'lecture_podium_stand', 'school_chalkboard_wall'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, mountOnBounds,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['campus_maple', 'classic_oak', 'modern_mint'], 'campus_maple');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const widthSpan = clamp(options.widthSpan, 0.74, 1.04, 0.88);
    const hasBookHutch = options.hasBookHutch !== undefined ? Boolean(options.hasBookHutch) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, widthSpan, hasBookHutch, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        campus_maple: {
            wood: '#D5A974', woodDark: '#A87846', frame: '#485464', brass: '#D4A24C',
            pad: '#2F6FD6', accent: '#C93B4B', book2: '#3B8C5A', glow: '#FF9E2C'
        },
        classic_oak: {
            wood: '#9C6B3F', woodDark: '#6E4726', frame: '#363C45', brass: '#D4A24C',
            pad: '#3B8C5A', accent: '#C93B4B', book2: '#2F6FD6', glow: '#FF9E2C'
        },
        modern_mint: {
            wood: '#E3CFAF', woodDark: '#BDA27B', frame: '#3E7A72', brass: '#C4CFD9',
            pad: '#4A5568', accent: '#E07A5F', book2: '#2F6FD6', glow: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.campus_maple;
    const glowHex = resolveHex(accentColor, pal.glow);

    const deskW = widthSpan * S;
    const deskH = 0.75 * S;
    const deskD = 0.62 * S;
    const lidThick = 0.028 * S;
    const rearDeckD = 0.16 * S;
    const lidHingeZ = -deskD * 0.5 + rearDeckD + 0.014 * S;
    const lidD = deskD * 0.5 - lidHingeZ;
    const wellH = 0.092 * S;
    const drawerH = 0.070 * S;
    const wellTopY = deskH - lidThick;
    const wellCenterY = wellTopY - wellH * 0.5 + 0.004 * S;
    const wellFloorY = wellTopY - wellH + 0.020 * S;
    const drawerCenterY = wellTopY - wellH - drawerH * 0.5 - 0.006 * S;
    const hutchH = 0.25 * S;
    const hutchD = rearDeckD - 0.016 * S;
    const hutchZ = -deskD * 0.5 + rearDeckD * 0.5;

    const L = strictLayout({
        S, deskW, deskH, deskD, lidThick, rearDeckD, lidHingeZ, lidD,
        wellH, wellTopY, wellCenterY, wellFloorY,
        drawerW: deskW * 0.52, drawerH, drawerD: 0.36 * S,
        drawerCenterY, drawerStroke: 0.22 * S,
        legInsetX: deskW * 0.5 - 0.068 * S, legInsetZ: deskD * 0.5 - 0.068 * S,
        legTopY: deskH - lidThick - wellH * 0.35,
        hutchW: deskW - 0.04 * S, hutchH, hutchD, hutchZ,
        hutchTopY: deskH + hutchH,
        smooth: roleProfile.smoothness || 2.45
    });

    const matWood = makeMat('mat_desk_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.72, metalness: 0.02, weathering: 'subtle'
    });
    const matWoodDark = makeMat('mat_desk_wood_dark', 'wood_natural', {
        color: pal.woodDark, roughness: 0.76, metalness: 0.02, weathering: 'subtle'
    });
    const matFrame = makeMat('mat_desk_frame', 'metal_hardware', {
        color: pal.frame, roughness: 0.34, metalness: 0.50, hdrMetalness: 0.84
    });
    const matBrass = makeMat('mat_desk_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matPad = makeMat('mat_desk_pad', 'secondary_trim', {
        color: pal.pad, roughness: 0.80, metalness: 0.02, microKind: 'leather'
    });
    const matRubber = makeMat('mat_desk_rubber', 'secondary_trim', {
        color: '#2B3038', roughness: 0.88, metalness: 0.01, microKind: 'rubber'
    });
    const matBookA = makeMat('mat_book_a', 'cloth_accent', {
        color: pal.accent, roughness: 0.78, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matBookB = makeMat('mat_book_b', 'cloth_accent', {
        color: pal.book2, roughness: 0.78, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matPaper = makeMat('mat_paper', 'primary_surface', {
        color: '#F5EFE2', roughness: 0.86, metalness: 0.0
    });
    const matGlow = makeMat('mat_lamp_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.25,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const matPlaqueDecal = makeCanvasDecal('mat_desk_plaque', (ctx, w, h) => {
        ctx.fillStyle = '#2B3340';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 14;
        ctx.strokeRect(12, 12, w - 24, h - 24);
        ctx.fillStyle = '#FFF6E5';
        ctx.font = 'bold 74px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('CLASS 2B', w * 0.5, h * 0.36, w - 64);
        ctx.fillStyle = '#D4A24C';
        ctx.font = 'bold 52px sans-serif';
        ctx.fillText('DESK #07', w * 0.5, h * 0.72, w - 64);
    }, { width: 512, height: 256, roughness: 0.32, metalness: 0.15, transparent: false });

    const matScheduleDecal = makeCanvasDecal('mat_study_schedule', (ctx, w, h) => {
        ctx.fillStyle = '#FFF8EA';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#2F6FD6';
        ctx.fillRect(0, 0, w, 54);
        ctx.fillStyle = '#FFFFFF';
        ctx.font = 'bold 28px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('STUDY PLAN', w * 0.5, 28, w - 24);
        ctx.strokeStyle = '#CBD5E1';
        ctx.lineWidth = 3;
        for (let r = 0; r < 4; r++) {
            const y = 76 + r * 42;
            ctx.beginPath();
            ctx.moveTo(18, y);
            ctx.lineTo(w - 18, y);
            ctx.stroke();
        }
        ctx.fillStyle = '#C93B4B';
        ctx.beginPath();
        ctx.arc(w - 30, 26, 9, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#334155';
        ctx.font = 'bold 20px sans-serif';
        ctx.textAlign = 'left';
        ctx.fillText('09:00  MATH', 24, 98, w - 48);
        ctx.fillText('11:00  SCIENCE', 24, 140, w - 48);
        ctx.fillText('14:00  ART LAB', 24, 182, w - 48);
        ctx.fillText('16:00  CLUB', 24, 224, w - 48);
    }, { width: 256, height: 256, roughness: 0.78, metalness: 0.0, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.campus_maple;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_desk_wood) matByName.mat_desk_wood.color.set(p.wood);
        if (matByName.mat_desk_wood_dark) matByName.mat_desk_wood_dark.color.set(p.woodDark);
        if (matByName.mat_desk_frame) matByName.mat_desk_frame.color.set(p.frame);
        if (matByName.mat_desk_brass) matByName.mat_desk_brass.color.set(p.brass);
        if (matByName.mat_desk_pad) matByName.mat_desk_pad.color.set(p.pad);
        if (matByName.mat_book_a) matByName.mat_book_a.color.set(p.accent);
        if (matByName.mat_book_b) matByName.mat_book_b.color.set(p.book2);
        if (matByName.mat_lamp_glow) {
            matByName.mat_lamp_glow.color.set(g);
            setDayEmissive(matByName.mat_lamp_glow, g, 0.25);
            setNightEmissive(matByName.mat_lamp_glow, g, 1.55);
        }
    });

    // 1. Structural Steel Frame, Telescopic Legs & Rear Modesty Panel
    const rLegOut = 0.022 * S;
    const rLegIn = 0.017 * S;
    const legGeo = makeLatheProfile([
        [0, 0],
        [rLegIn * 1.02, 0.012 * S],
        [rLegIn, 0.34 * S],
        [rLegOut, 0.35 * S],
        [rLegOut, L.legTopY],
        [0, L.legTopY]
    ], 12);
    const footGeo = makeLatheProfile([
        [0, 0],
        [rLegOut * 1.24, 0.004 * S],
        [rLegOut * 1.18, 0.028 * S],
        [rLegIn * 1.05, 0.036 * S],
        [0, 0.036 * S]
    ], 12);
    const collarGeo = makeLatheProfile([
        [0, 0],
        [rLegOut * 1.18, 0.004 * S],
        [rLegOut * 1.18, 0.028 * S],
        [0, 0.032 * S]
    ], 10);

    for (const sx of [-1, 1]) {
        const sTag = sx > 0 ? 'l' : 'r';
        for (const sz of [-1, 1]) {
            const zTag = sz > 0 ? 'f' : 'b';
            const lx = sx * L.legInsetX;
            const lz = sz * L.legInsetZ;
            const leg = markNamedPart(makeMesh(`desk_leg_${sTag}_${zTag}`, legGeo, matFrame));
            leg.position.set(lx, 0, lz);
            const foot = makeMesh(`desk_foot_${sTag}_${zTag}`, footGeo, matRubber);
            foot.position.set(lx, 0, lz);
            const collar = makeMesh(`desk_leg_collar_${sTag}_${zTag}`, collarGeo, matBrass);
            collar.position.set(lx, 0.335 * S, lz);
            animGroup.add(leg, foot, collar);
        }
        makeStrutBetween(
            `desk_stretcher_${sTag}`,
            [sx * L.legInsetX, 0.14 * S, -L.legInsetZ],
            [sx * L.legInsetX, 0.14 * S, L.legInsetZ],
            0.014 * S, matFrame, { parent: animGroup, embed: 0.016 * S }
        );
        const sideBeam = makeMesh(`desk_side_beam_${sTag}`, makeRoundedBox(0.032 * S, 0.042 * S, L.deskD - 0.10 * S, 0.008 * S, 2, L.smooth), matFrame);
        sideBeam.position.set(sx * L.legInsetX, L.wellTopY - L.wellH + 0.014 * S, 0);
        animGroup.add(sideBeam);
    }
    legGeo.dispose();
    footGeo.dispose();
    collarGeo.dispose();

    makeStrutBetween(
        'desk_rear_crossbar',
        [-L.legInsetX, 0.24 * S, -L.legInsetZ],
        [L.legInsetX, 0.24 * S, -L.legInsetZ],
        0.014 * S, matFrame, { parent: animGroup, embed: 0.018 * S }
    );

    const modestyPanel = markNamedPart(makeMesh(
        'desk_rear_modesty_panel',
        makeRecessedPanel(L.deskW - 0.15 * S, 0.22 * S, 0.026 * S, 0.020 * S, 0.012 * S, 0.005 * S),
        matWoodDark
    ));
    modestyPanel.rotation.y = Math.PI;
    modestyPanel.position.set(0, L.wellTopY - L.wellH - 0.10 * S, -L.legInsetZ + 0.006 * S);
    animGroup.add(modestyPanel);

    const rearCableTray = makeMesh(
        'desk_rear_cable_tray',
        makeRecessedPanel(L.deskW * 0.56, 0.056 * S, 0.072 * S, 0.010 * S, 0.044 * S, 0.004 * S, { upAxis: '+y' }),
        matFrame
    );
    rearCableTray.position.set(0, L.wellTopY - L.wellH - 0.028 * S, -L.legInsetZ + 0.052 * S);
    animGroup.add(rearCableTray);

    // 2. Fixed Rear Deck Strip & Recessed Under-Lid Storage Cubby
    const rearDeck = markNamedPart(makeMesh(
        'desk_rear_deck',
        bakeConvexEdgeHighlight(makeRoundedBox(L.deskW, L.lidThick, L.rearDeckD, 0.010 * S, 2, L.smooth)),
        matWood
    ));
    rearDeck.position.set(0, L.deskH - L.lidThick * 0.5, L.hutchZ);
    animGroup.add(rearDeck);

    const rGrommet = 0.024 * S;
    const grommetGeo = makeLatheProfile([
        [0, 0], [rGrommet, 0], [rGrommet, 0.008 * S], [rGrommet * 0.72, 0.010 * S], [0, 0.010 * S]
    ], 12);
    const grommet = makeMesh('desk_cable_grommet', grommetGeo, matBrass);
    grommet.position.set(L.deskW * 0.34, L.deskH - 0.003 * S, L.hutchZ + 0.01 * S);
    animGroup.add(grommet);
    grommetGeo.dispose();

    const cubbyBox = markNamedPart(makeMesh(
        'desk_cubby_well',
        makeRecessedPanel(L.deskW - 0.06 * S, L.wellH, L.deskD - 0.04 * S, 0.024 * S, L.wellH * 0.78, 0.006 * S, { upAxis: '+y' }),
        matWoodDark
    ));
    cubbyBox.position.set(0, L.wellCenterY, 0);
    animGroup.add(cubbyBox);

    // Interior cubby props (visible when flip-top lid opens)
    const innerNotebook = makeMesh('cubby_notebook', makeRoundedBox(0.22 * S, 0.018 * S, 0.16 * S, 0.005 * S, 2, 2.5), matBookB);
    innerNotebook.position.set(-0.11 * S, L.wellFloorY + 0.009 * S, L.lidHingeZ + L.lidD * 0.52);
    innerNotebook.rotation.y = (rand() - 0.5) * 0.14;
    const innerPages = makeMesh('cubby_notebook_pages', makeRoundedBox(0.205 * S, 0.012 * S, 0.148 * S, 0.003 * S, 1, 2.5), matPaper);
    innerPages.position.set(0.004 * S, 0, 0.004 * S);
    innerNotebook.add(innerPages);

    const innerPencilCase = makeMesh('cubby_pencil_case', makeRoundedBox(0.18 * S, 0.036 * S, 0.068 * S, 0.012 * S, 2, 2.3), matBookA);
    innerPencilCase.position.set(0.14 * S, L.wellFloorY + 0.018 * S, L.lidHingeZ + L.lidD * 0.44);
    innerPencilCase.rotation.y = 0.12 + (rand() - 0.5) * 0.08;
    const caseZip = makeMesh('cubby_case_zipper', makeRoundedBox(0.16 * S, 0.006 * S, 0.008 * S, 0.002 * S, 1, 2.5), matBrass);
    caseZip.position.set(0, 0.018 * S, 0);
    innerPencilCase.add(caseZip);
    animGroup.add(innerNotebook, innerPencilCase);

    // Front Desk Number Plaque (strictly mounted via mountOnBounds + mountSurfaceDecal)
    const plaqueFrame = markNamedPart(makeMesh(
        'desk_front_plaque_frame',
        bakeConvexEdgeHighlight(makeRoundedBox(0.13 * S, 0.062 * S, 0.010 * S, 0.003 * S, 1, 2.5)),
        matBrass
    ));
    mountOnBounds(plaqueFrame, cubbyBox, '+z', 0.002 * S, [-L.deskW * 0.32, 0, 0], animGroup);
    mountSurfaceDecal('desk_front_plaque_decal', plaqueFrame, matPlaqueDecal, [0.114 * S, 0.048 * S], {
        face: '+z', surfaceOffset: 0.0045
    });

    // Side Backpack Hook (Hero Asymmetry on -X side)
    const hookPlate = makeMesh('desk_bag_hook_plate', makeRoundedBox(0.012 * S, 0.062 * S, 0.042 * S, 0.004 * S, 1, 2.5), matBrass);
    hookPlate.position.set(-L.deskW * 0.5 + 0.026 * S, L.wellCenterY, 0.04 * S);
    const rHook = 0.0065 * S;
    const hookGeo = makeTaperedTube([
        [0, 0.012 * S, 0],
        [-0.026 * S, 0.008 * S, 0],
        [-0.036 * S, -0.022 * S, 0],
        [-0.056 * S, -0.028 * S, 0],
        [-0.064 * S, -0.006 * S, 0]
    ], rHook, 12, 8);
    const bagHook = markNamedPart(makeMesh('desk_bag_hook', hookGeo, matBrass));
    bagHook.position.set(-L.deskW * 0.5 + 0.024 * S, L.wellCenterY, 0.04 * S);
    animGroup.add(hookPlate, bagHook);
    hookGeo.dispose();

    // 3. Hinged Flip-Top Desktop Lid (lid_pivot at Z <= 0, clear of rear hutch)
    const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.deskH - L.lidThick * 0.5, L.lidHingeZ], {
        role: 'lid_hinge', kind: 'rigid_pivot', axes: ['x'],
        limitsDeg: { x: [-48, 0] }, defaultOpenRatio: openAmount
    }));
    const lidOff = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * (42 * Math.PI / 180), 0, 0] });

    const lidSlab = markNamedPart(makeMesh(
        'desk_flip_lid',
        bakeConvexEdgeHighlight(makeRoundedBox(L.deskW, L.lidThick, L.lidD, 0.011 * S, 2, L.smooth)),
        matWood
    ));
    lidSlab.position.set(0, 0, L.lidD * 0.5);
    lidOff.add(lidSlab);

    const pencilRail = makeMesh('desk_pencil_stop_rail', makeRoundedBox(L.deskW * 0.72, 0.012 * S, 0.018 * S, 0.004 * S, 1, 2.5), matWoodDark);
    pencilRail.position.set(0, L.lidThick * 0.5 + 0.004 * S, 0.028 * S);
    const deskBlotter = markNamedPart(makeMesh('desk_blotter_pad', makeRoundedBox(L.deskW * 0.62, 0.006 * S, L.lidD * 0.64, 0.003 * S, 1, 2.6), matPad));
    deskBlotter.position.set(0, L.lidThick * 0.5 + 0.003 * S, L.lidD * 0.54);
    const lidLipPull = makeMesh('desk_lid_front_lip', makeRoundedBox(0.11 * S, 0.012 * S, 0.014 * S, 0.004 * S, 1, 2.5), matBrass);
    lidLipPull.position.set(0, -L.lidThick * 0.25, L.lidD + 0.004 * S);
    lidOff.add(pencilRail, deskBlotter, lidLipPull);

    const hingeBarrelGeo = makeLatheProfile([[0, -0.028 * S], [0.008 * S, -0.028 * S], [0.008 * S, 0.028 * S], [0, 0.028 * S]], 10);
    for (const sx of [-1, 1]) {
        const hMesh = makeMesh(`desk_lid_hinge_${sx > 0 ? 'l' : 'r'}`, hingeBarrelGeo, matBrass);
        hMesh.rotation.z = Math.PI * 0.5;
        hMesh.position.set(sx * L.deskW * 0.28, L.deskH - L.lidThick * 0.25, L.lidHingeZ - 0.004 * S);
        animGroup.add(hMesh);
    }
    hingeBarrelGeo.dispose();

    // 4. Pull-Out Stationery Drawer (prismatic_slide)
    const drawerShroud = makeMesh(
        'desk_drawer_housing',
        makeRecessedPanel(L.drawerW + 0.036 * S, L.drawerH + 0.024 * S, L.drawerD + 0.02 * S, 0.014 * S, L.drawerD * 0.90, 0.004 * S, { upAxis: '+z' }),
        matFrame
    );
    drawerShroud.position.set(0, L.drawerCenterY, L.deskD * 0.5 - 0.05 * S - L.drawerD * 0.5);
    animGroup.add(drawerShroud);

    const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_main_pivot', animGroup, [0, L.drawerCenterY, L.deskD * 0.5 - 0.045 * S], {
        role: 'drawer_slide', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [0, L.drawerStroke] }, defaultOpenRatio: openAmount
    }));
    const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_slide_offset', { pos: [0, 0, openAmount * L.drawerStroke] });

    const drawerBox = markNamedPart(makeMesh(
        'desk_drawer_box',
        makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.016 * S, L.drawerH * 0.76, 0.005 * S, { upAxis: '+y' }),
        matWood
    ));
    drawerBox.position.set(0, 0, -L.drawerD * 0.5);
    const drawerFront = makeMesh(
        'desk_drawer_front',
        bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.018 * S, L.drawerH + 0.010 * S, 0.020 * S, 0.007 * S, 2, L.smooth)),
        matWood
    );
    drawerFront.position.set(0, 0, 0.006 * S);
    const drawerHandle = makeMesh('desk_drawer_handle', bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.016 * S, 0.022 * S, 0.005 * S, 1, 2.5)), matBrass);
    drawerHandle.position.set(0, 0, 0.022 * S);
    const rulerProp = makeMesh('drawer_ruler', makeRoundedBox(0.20 * S, 0.006 * S, 0.028 * S, 0.002 * S, 1, 2.5), matBrass);
    rulerProp.position.set(-0.04 * S, -L.drawerH * 0.30, -L.drawerD * 0.45);
    rulerProp.rotation.y = 0.08;
    const eraserProp = makeMesh('drawer_eraser', makeRoundedBox(0.045 * S, 0.014 * S, 0.024 * S, 0.004 * S, 1, 2.5), matPaper);
    eraserProp.position.set(0.09 * S, -L.drawerH * 0.25, -L.drawerD * 0.36);
    eraserProp.rotation.y = -0.22;
    drawerOff.add(drawerBox, drawerFront, drawerHandle, rulerProp, eraserProp);

    // 5. Optional Upper Book Hutch, Textbooks, Pen Cup & Articulated Study Lamp
    let hutchGroup = null;
    if (hasBookHutch) {
        hutchGroup = K.makeGroup('desk_book_hutch_group');
        animGroup.add(hutchGroup);

        const hutchBack = markNamedPart(makeMesh(
            'hutch_back_panel',
            makeRecessedPanel(L.hutchW - 0.032 * S, L.hutchH - 0.016 * S, 0.024 * S, 0.018 * S, 0.010 * S, 0.004 * S),
            matWoodDark
        ));
        hutchBack.rotation.y = Math.PI;
        hutchBack.position.set(0, L.deskH + L.hutchH * 0.5, L.hutchZ - L.hutchD * 0.5 + 0.014 * S);
        hutchGroup.add(hutchBack);

        for (const sx of [-1, 1]) {
            const cheek = makeMesh(
                `hutch_side_${sx > 0 ? 'l' : 'r'}`,
                makeRoundedBox(0.024 * S, L.hutchH, L.hutchD, 0.007 * S, 2, L.smooth),
                matWood
            );
            cheek.position.set(sx * (L.hutchW * 0.5 - 0.012 * S), L.deskH + L.hutchH * 0.5, L.hutchZ);
            hutchGroup.add(cheek);
        }

        const hutchTop = markNamedPart(makeMesh(
            'hutch_top_shelf',
            bakeConvexEdgeHighlight(makeRoundedBox(L.hutchW + 0.012 * S, 0.022 * S, L.hutchD + 0.008 * S, 0.008 * S, 2, L.smooth)),
            matWood
        ));
        hutchTop.position.set(0, L.hutchTopY - 0.004 * S, L.hutchZ);
        const hutchDiv = makeMesh('hutch_mid_divider', makeRoundedBox(0.018 * S, L.hutchH - 0.024 * S, L.hutchD - 0.018 * S, 0.005 * S, 1, 2.5), matWoodDark);
        hutchDiv.position.set(L.hutchW * 0.14, L.deskH + L.hutchH * 0.5, L.hutchZ + 0.004 * S);
        hutchGroup.add(hutchTop, hutchDiv);

        // Schedule board mounted strictly on the front of the hutch back panel
        const boardFrame = makeMesh('hutch_schedule_board', makeRoundedBox(0.17 * S, 0.14 * S, 0.010 * S, 0.003 * S, 1, 2.5), matBrass);
        boardFrame.position.set(-L.hutchW * 0.06, L.deskH + L.hutchH * 0.52, L.hutchZ - L.hutchD * 0.5 + 0.032 * S);
        hutchGroup.add(boardFrame);
        mountSurfaceDecal('hutch_schedule_decal', boardFrame, matScheduleDecal, [0.154 * S, 0.124 * S], {
            face: '+z', surfaceOffset: 0.0045
        });

        // Tilted textbooks inside left hutch bay
        const bookSpecs = [
            { x: -L.hutchW * 0.40, h: 0.18 * S, w: 0.030 * S, tilt: 0.03, mat: matBookA },
            { x: -L.hutchW * 0.35, h: 0.165 * S, w: 0.026 * S, tilt: -0.02, mat: matBookB },
            { x: -L.hutchW * 0.30, h: 0.155 * S, w: 0.028 * S, tilt: -0.08, mat: matPad }
        ];
        bookSpecs.forEach((b, idx) => {
            const bk = makeMesh(`hutch_book_${idx + 1}`, makeRoundedBox(b.w, b.h, L.hutchD * 0.72, 0.005 * S, 1, 2.5), b.mat);
            bk.position.set(b.x, L.deskH + b.h * 0.5 - 0.002 * S, L.hutchZ + 0.010 * S);
            bk.rotation.z = b.tilt;
            hutchGroup.add(bk);
        });

        // Pen cup + pencils in right hutch bay
        const rCup = 0.032 * S;
        const cupGeo = makeLatheProfile([
            [0, 0], [rCup * 0.86, 0], [rCup, 0.088 * S], [rCup * 0.84, 0.088 * S], [rCup * 0.76, 0.012 * S], [0, 0.012 * S]
        ], 12);
        const penCup = markNamedPart(makeMesh('hutch_pen_cup', cupGeo, matFrame));
        const cupX = L.hutchW * 0.32;
        const cupZ = L.hutchZ + 0.012 * S;
        penCup.position.set(cupX, L.deskH - 0.002 * S, cupZ);
        hutchGroup.add(penCup);
        cupGeo.dispose();

        const pencilGeo = makeLatheProfile([[0, 0], [0.004 * S, 0], [0.004 * S, 0.125 * S], [0, 0.140 * S]], 6);
        for (let i = 0; i < 3; i++) {
            const pMat = i === 0 ? matBrass : (i === 1 ? matBookA : matBookB);
            const pencil = makeMesh(`hutch_pencil_${i + 1}`, pencilGeo, pMat);
            pencil.position.set(cupX + (i - 1) * 0.009 * S, L.deskH + 0.012 * S, cupZ + (i === 1 ? -0.008 * S : 0.006 * S));
            pencil.rotation.set(0.14 * (i - 1), 0, -0.16 + i * 0.15);
            hutchGroup.add(pencil);
        }
        pencilGeo.dispose();

        // Compact articulated study lamp perched on top-left of hutch
        const lampX = -L.hutchW * 0.34;
        const lampY = L.hutchTopY + 0.006 * S;
        const lampZ = L.hutchZ;
        const lampBase = markNamedPart(makeMesh('study_lamp_base', makeRoundedBox(0.105 * S, 0.018 * S, 0.095 * S, 0.007 * S, 2, 2.5), matFrame));
        lampBase.position.set(lampX, lampY + 0.008 * S, lampZ);
        hutchGroup.add(lampBase);
        makeStrutBetween('study_lamp_arm_low', [lampX, lampY + 0.014 * S, lampZ], [lampX - 0.03 * S, lampY + 0.15 * S, lampZ - 0.02 * S], 0.0075 * S, matBrass, { parent: hutchGroup });
        makeStrutBetween('study_lamp_arm_up', [lampX - 0.03 * S, lampY + 0.15 * S, lampZ - 0.02 * S], [lampX + 0.06 * S, lampY + 0.22 * S, lampZ + 0.07 * S], 0.0065 * S, matBrass, { parent: hutchGroup });

        const shadeGeo = makeLatheProfile([
            [0, 0.068 * S], [0.024 * S, 0.066 * S], [0.064 * S, 0], [0.056 * S, 0], [0.018 * S, 0.058 * S], [0, 0.058 * S]
        ], 12);
        const lampShade = markNamedPart(makeMesh('study_lamp_shade', shadeGeo, matFrame));
        lampShade.position.set(lampX + 0.068 * S, lampY + 0.172 * S, lampZ + 0.078 * S);
        lampShade.rotation.set(0.36, 0, -0.22);
        const rBulb = 0.022 * S;
        const lampBulb = makeMesh('study_lamp_bulb', new THREE.SphereGeometry(rBulb, 8, 6), matGlow, false);
        lampBulb.position.set(lampX + 0.072 * S, lampY + 0.184 * S, lampZ + 0.082 * S);
        hutchGroup.add(lampShade, lampBulb);
        shadeGeo.dispose();
    }

    // 6. Standard Sockets & Analytical Colliders
    addSocket('tabletop_center', lidOff, [0, L.lidThick * 0.5, L.lidD * 0.5], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('top_stack', lidOff, [0, L.lidThick * 0.5, L.lidD * 0.5], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('interior_socket', animGroup, [0, L.wellFloorY + 0.006 * S, L.lidHingeZ + L.lidD * 0.5], [0, 0, 0], { accepts: ['pickup', 'prop_small', 'vfx_status'] });
    addSocket('slot_1', drawerOff, [0, -L.drawerH * 0.28, -L.drawerD * 0.48], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    addSocket(
        'cup_slot',
        animGroup,
        hasBookHutch ? [L.hutchW * 0.28, L.hutchTopY + 0.007 * S, L.hutchZ] : [L.deskW * 0.34, L.deskH, L.hutchZ],
        [0, 0, 0],
        { accepts: ['prop_small', 'pickup'] }
    );

    addAutoCollider(animGroup, { name: 'col_desk_main', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}