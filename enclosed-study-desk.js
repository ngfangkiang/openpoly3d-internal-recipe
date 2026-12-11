// Asset: enclosed_study_desk | Pack: school_campus | OpenPoly3D V1.0 Recipe
// Ergonomic privacy study carrel with swept side wings, sliding stationery drawer, flip-up power hatch, and optional upper hutch.
export const meta = {
    id: 'enclosed_study_desk',
    name: 'Enclosed Study Desk',
    pack: 'school_campus',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.90, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['workstation_desk', 'openable_drawer', 'surface_placement', 'privacy_carrel'],
    sceneTags: ['desk', 'study_carrel', 'furniture', 'school', 'library', 'workstation', 'wood', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'campus_oak', options: ['campus_oak', 'library_walnut', 'nordic_birch'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        widthSpan: { type: 'number', group: 'proportion', default: 1.24, min: 1.00, max: 1.48, step: 0.12 },
        hasUpperHutch: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.88, max: 1.12, step: 0.06 }
    },
    presets: {
        default_hero: { label: 'Campus Oak Carrel', values: { colorway: 'campus_oak', accentColor: '', widthSpan: 1.24, hasUpperHutch: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Study Booth', values: { colorway: 'nordic_birch', accentColor: '', widthSpan: 1.00, hasUpperHutch: false, openAmount: 0.0, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Wide Library Carrel', values: { colorway: 'library_walnut', accentColor: '', widthSpan: 1.48, hasUpperHutch: true, openAmount: 0.8, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Late Night Cramming', values: { colorway: 'library_walnut', accentColor: '#FF9E2C', widthSpan: 1.24, hasUpperHutch: true, openAmount: 0.4, nightMode: true, scale: 1.06 } },
        alt_silhouette: { label: 'Open-Top Nordic Carrel', values: { colorway: 'nordic_birch', accentColor: '#00E5FF', widthSpan: 1.36, hasUpperHutch: false, openAmount: 0.2, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['ergonomic_study_chair', 'campus_bookshelf_tall', 'library_reading_lamp', 'student_locker_bank'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeCanvasDecal, mountSurfaceDecal, mountOnBounds,
        mountPivotAtLocal, makeOffsetGroup, makeRoundedBox, makeBeveledExtrude,
        makeRecessedPanel, makeLatheProfile, makeStrutBetween,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['campus_oak', 'library_walnut', 'nordic_birch'], 'campus_oak');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const widthSpan = clamp(options.widthSpan, 1.00, 1.48, 1.24);
    const hasUpperHutch = options.hasUpperHutch !== undefined ? Boolean(options.hasUpperHutch) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.88, 1.12, 1.0);

    setAppliedOptions({ colorway, accentColor, widthSpan, hasUpperHutch, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });
    const smoothVal = clamp(roleProfile?.smoothness, 2.2, 2.6, 2.45);

    const PALETTES = {
        campus_oak: { wood: '#A47548', woodDark: '#724D2B', felt: '#4A5F6D', frame: '#343A44', hardware: '#D4A24C', pad: '#2E4A43', cork: '#C69963', bookA: '#C93B4B', bookB: '#2F6FD6', glow: '#FFF0B8' },
        library_walnut: { wood: '#6E4726', woodDark: '#4B2F18', felt: '#3D4C42', frame: '#262A32', hardware: '#D8A852', pad: '#5A3A22', cork: '#B88B56', bookA: '#3B8C5A', bookB: '#C93B4B', glow: '#FF9E2C' },
        nordic_birch: { wood: '#D8BC94', woodDark: '#B08F63', felt: '#5E6C7A', frame: '#48505C', hardware: '#B8C4D0', pad: '#2F6FD6', cork: '#CFA774', bookA: '#E29E38', bookB: '#3B8C5A', glow: '#D6F5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.campus_oak;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        deskW: widthSpan * S,
        deskH: 0.75 * S,
        deskD: 0.74 * S,
        topThick: 0.046 * S,
        panelThick: 0.040 * S,
        enclosureH: (hasUpperHutch ? 0.66 : 0.44) * S,
        hutchShelfY: (0.75 + 0.44) * S,
        hutchShelfD: 0.27 * S,
        apronH: 0.120 * S,
        legH: (0.75 - 0.046) * S,
        drawerW: Math.min(0.60 * S, (widthSpan - 0.34) * S),
        drawerH: 0.092 * S,
        drawerD: 0.44 * S,
        drawerStroke: 0.28 * S,
        hatchW: 0.22 * S,
        hatchD: 0.092 * S,
        hatchThick: 0.014 * S,
        rFoot: 0.022 * S,
        hasUpperHutch
    });

    const matWood = makeMat('mat_carrel_wood', 'wood_natural', { color: pal.wood, roughness: 0.72, metalness: 0.02, weathering: 'subtle' });
    const matWoodDark = makeMat('mat_carrel_wood_dark', 'wood_natural', { color: pal.woodDark, roughness: 0.76, metalness: 0.02 });
    const matFelt = makeMat('mat_carrel_felt', 'cloth_accent', { color: pal.felt, roughness: 0.88, metalness: 0.01, microKind: 'cloth_fold' });
    const matFrame = makeMat('mat_carrel_frame', 'metal_hardware', { color: pal.frame, roughness: 0.36, metalness: 0.50, hdrMetalness: 0.82 });
    const matHardware = makeMat('mat_carrel_hardware', 'metal_hardware', { color: pal.hardware, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90 });
    const matPad = makeMat('mat_carrel_pad', 'secondary_trim', { color: pal.pad, roughness: 0.80, metalness: 0.02, microKind: 'leather' });
    const matCork = makeMat('mat_carrel_cork', 'secondary_trim', { color: pal.cork, roughness: 0.86, metalness: 0.01, microKind: 'cork' });
    const matBookA = makeMat('mat_carrel_book_a', 'cloth_accent', { color: pal.bookA, roughness: 0.76, metalness: 0.02 });
    const matBookB = makeMat('mat_carrel_book_b', 'cloth_accent', { color: pal.bookB, roughness: 0.76, metalness: 0.02 });
    const matPaper = makeMat('mat_carrel_paper', 'primary_surface', { color: '#F4EFE4', roughness: 0.84, metalness: 0.0 });
    const matGlow = makeMat('mat_carrel_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const decalPinboard = makeCanvasDecal('decal_carrel_pinboard', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        // Timetable card
        ctx.fillStyle = '#FFFDF7';
        ctx.fillRect(28, 22, 178, 134);
        ctx.fillStyle = '#2F6FD6';
        ctx.fillRect(28, 22, 178, 28);
        ctx.fillStyle = '#FFFFFF';
        ctx.font = 'bold 16px sans-serif';
        ctx.fillText('STUDY SCHEDULE', 40, 42, 156);
        ctx.fillStyle = '#4A5568';
        for (let i = 0; i < 4; i++) {
            ctx.fillRect(40, 64 + i * 22, 150, 5);
            ctx.fillRect(40, 73 + i * 22, 108, 3);
        }
        // Sticky notes
        const notes = [
            { x: 228, y: 26, c: '#FFE46B', t: 'MATH CH.4' },
            { x: 344, y: 34, c: '#FF9E9E', t: 'QUIZ FRI' },
            { x: 256, y: 128, c: '#9EE6B8', t: 'NOTES OK' }
        ];
        for (const n of notes) {
            ctx.fillStyle = n.c;
            ctx.fillRect(n.x, n.y, 96, 86);
            ctx.fillStyle = '#C93B4B';
            ctx.beginPath();
            ctx.arc(n.x + 48, n.y + 10, 5, 0, Math.PI * 2);
            ctx.fill();
            ctx.fillStyle = '#2D3748';
            ctx.font = 'bold 13px sans-serif';
            ctx.fillText(n.t, n.x + 10, n.y + 46, 76);
        }
    }, { width: 512, height: 256, roughness: 0.78, metalness: 0.0 });

    const decalPlaque = makeCanvasDecal('decal_carrel_plaque', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#2B2620';
        ctx.fillRect(10, 10, w - 20, h - 20);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 6;
        ctx.strokeRect(16, 16, w - 32, h - 32);
        ctx.fillStyle = '#F7E7C4';
        ctx.font = 'bold 26px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('CARREL 04', w * 0.5, h * 0.50, w - 56);
        ctx.font = 'bold 15px sans-serif';
        ctx.fillStyle = '#D4A24C';
        ctx.fillText('QUIET STUDY ZONE', w * 0.5, h * 0.74, w - 56);
    }, { width: 256, height: 128, roughness: 0.34, metalness: 0.45 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.campus_oak;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_carrel_wood) matByName.mat_carrel_wood.color.set(p.wood);
        if (matByName.mat_carrel_wood_dark) matByName.mat_carrel_wood_dark.color.set(p.woodDark);
        if (matByName.mat_carrel_felt) matByName.mat_carrel_felt.color.set(p.felt);
        if (matByName.mat_carrel_frame) matByName.mat_carrel_frame.color.set(p.frame);
        if (matByName.mat_carrel_hardware) matByName.mat_carrel_hardware.color.set(p.hardware);
        if (matByName.mat_carrel_pad) matByName.mat_carrel_pad.color.set(p.pad);
        if (matByName.mat_carrel_cork) matByName.mat_carrel_cork.color.set(p.cork);
        if (matByName.mat_carrel_book_a) matByName.mat_carrel_book_a.color.set(p.bookA);
        if (matByName.mat_carrel_book_b) matByName.mat_carrel_book_b.color.set(p.bookB);
        if (matByName.mat_carrel_glow) {
            matByName.mat_carrel_glow.color.set(g);
            setDayEmissive(matByName.mat_carrel_glow, g, 0.22);
            setNightEmissive(matByName.mat_carrel_glow, g, 1.55);
        }
    });

    const innerW = L.deskW - L.panelThick * 2;
    const innerBackZ = -L.deskD * 0.5 + L.panelThick;

    // 1. Primary Tabletop & Edge Trim
    const tabletop = markNamedPart(makeMesh('carrel_tabletop', bakeConvexEdgeHighlight(makeRoundedBox(innerW + 0.016 * S, L.topThick, L.deskD, 0.012 * S, 2, smoothVal)), matWood));
    tabletop.position.set(0, L.deskH - L.topThick * 0.5, 0);
    animGroup.add(tabletop);

    const frontEdgeTrim = makeMesh('carrel_front_trim', makeRoundedBox(innerW + 0.008 * S, L.topThick * 0.72, 0.016 * S, 0.006 * S, 1, 2.5), matWoodDark);
    frontEdgeTrim.position.set(0, L.deskH - L.topThick * 0.5, L.deskD * 0.5 + 0.004 * S);
    animGroup.add(frontEdgeTrim);

    // 2. Sculpted Swept Privacy Side Wings (Left & Right)
    const wingBottomY = L.deskH - L.topThick - L.apronH + 0.01 * S;
    const wingTopY = L.deskH + L.enclosureH;
    const wingFrontLowY = L.deskH + 0.16 * S;
    const wingPts = [
        [-L.deskD * 0.5, wingBottomY],
        [L.deskD * 0.5, wingBottomY],
        [L.deskD * 0.5, wingFrontLowY],
        [L.deskD * 0.30, wingFrontLowY + 0.10 * S],
        [L.deskD * 0.06, wingTopY - 0.04 * S],
        [-L.deskD * 0.18, wingTopY],
        [-L.deskD * 0.5, wingTopY]
    ];
    const wingGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(wingPts, L.panelThick, 0.008 * S, {
        axis: 'x', cornerRadius: 0.04 * S, cornerSegments: 4, bevelSegments: 2
    }));

    const feltPts = [
        [-L.deskD * 0.5 + L.panelThick + 0.012 * S, L.deskH + 0.012 * S],
        [L.deskD * 0.42, L.deskH + 0.012 * S],
        [L.deskD * 0.42, wingFrontLowY - 0.018 * S],
        [L.deskD * 0.24, wingFrontLowY + 0.075 * S],
        [L.deskD * 0.04, wingTopY - 0.075 * S],
        [-L.deskD * 0.18, wingTopY - 0.036 * S],
        [-L.deskD * 0.5 + L.panelThick + 0.012 * S, wingTopY - 0.036 * S]
    ];
    const feltGeo = makeBeveledExtrude(feltPts, 0.014 * S, 0.004 * S, {
        axis: 'x', cornerRadius: 0.03 * S, cornerSegments: 3, bevelSegments: 1
    });

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const wingX = sgn * (L.deskW * 0.5 - L.panelThick * 0.5);
        const wing = markNamedPart(makeMesh(`carrel_wing_${tag}`, wingGeo, matWood));
        wing.position.set(wingX, 0, 0);
        animGroup.add(wing);

        const felt = makeMesh(`carrel_felt_${tag}`, feltGeo, matFelt);
        felt.position.set(sgn * (L.deskW * 0.5 - L.panelThick - 0.005 * S), 0, 0);
        animGroup.add(felt);
    }
    wingGeo.dispose();
    feltGeo.dispose();

    // 3. Back Privacy Wall & Back-3/4 Architectural Detail
    const backWallH = L.enclosureH + L.topThick + L.apronH - 0.01 * S;
    const backWallCenterY = wingBottomY + backWallH * 0.5;
    const backWall = markNamedPart(makeMesh('carrel_back_wall', makeRecessedPanel(L.deskW - 0.012 * S, backWallH, L.panelThick, 0.055 * S, 0.016 * S, 0.008 * S, { face: '-z' }), matWood));
    backWall.position.set(0, backWallCenterY, -L.deskD * 0.5 + L.panelThick * 0.5);
    animGroup.add(backWall);

    const backFeltH = L.enclosureH - 0.05 * S;
    const backFelt = makeMesh('carrel_felt_back', makeRoundedBox(innerW - 0.024 * S, backFeltH, 0.014 * S, 0.005 * S, 1, 2.5), matFelt);
    backFelt.position.set(0, L.deskH + backFeltH * 0.5 + 0.012 * S, innerBackZ + 0.007 * S);
    animGroup.add(backFelt);

    // Rear lower modesty apron + cable routing tray & vertical duct (Back-3/4 polish)
    const modestyH = 0.26 * S;
    const modestyY = L.deskH - L.topThick - L.apronH - modestyH * 0.5 + 0.02 * S;
    const modestyPanel = markNamedPart(makeMesh('carrel_rear_modesty', makeRecessedPanel(innerW - 0.04 * S, modestyH, 0.032 * S, 0.032 * S, 0.012 * S, 0.006 * S, { face: '-z' }), matWoodDark));
    modestyPanel.position.set(0, modestyY, -L.deskD * 0.5 + 0.065 * S);
    animGroup.add(modestyPanel);

    const cableTray = markNamedPart(makeMesh('carrel_rear_cable_tray', makeRecessedPanel(innerW * 0.58, 0.075 * S, 0.085 * S, 0.010 * S, 0.060 * S, 0.004 * S, { upAxis: '+y' }), matFrame));
    cableTray.position.set(0, L.deskH - L.topThick - 0.11 * S, -L.deskD * 0.5 + 0.115 * S);
    animGroup.add(cableTray);

    const rearDuct = makeMesh('carrel_rear_cable_duct', makeRoundedBox(0.068 * S, 0.52 * S, 0.026 * S, 0.008 * S, 1, 2.5), matFrame);
    rearDuct.position.set(0, 0.34 * S, -L.deskD * 0.5 + 0.042 * S);
    animGroup.add(rearDuct);

    const rearPlaqueFrame = markNamedPart(makeMesh('carrel_rear_plaque', makeRoundedBox(0.24 * S, 0.11 * S, 0.014 * S, 0.005 * S, 1, 2.5), matHardware));
    mountOnBounds(rearPlaqueFrame, backWall, '-z', 0.002 * S, [0, backWallH * 0.24, 0], animGroup);
    mountSurfaceDecal('carrel_rear_plaque_decal', rearPlaqueFrame, decalPlaque, [0.21 * S, 0.095 * S], { face: '-z', surfaceOffset: 0.0045 });

    // 4. Continuous Under-Desk Steel Leg Frame & Stretchers (Zero Orphaned Legs)
    const legX = L.deskW * 0.5 - 0.072 * S;
    const legZFront = L.deskD * 0.5 - 0.085 * S;
    const legZBack = -L.deskD * 0.5 + 0.085 * S;
    const legGeo = makeLatheProfile([[0, 0], [0.018 * S, 0], [0.022 * S, 0.05 * S], [0.028 * S, L.legH + 0.015 * S], [0, L.legH + 0.015 * S]], 10);
    const footGeo = makeLatheProfile([[0, 0], [L.rFoot, 0], [L.rFoot, 0.018 * S], [0.019 * S, 0.042 * S], [0, 0.042 * S]], 10);

    for (const sx of [-1, 1]) {
        const sideTag = sx > 0 ? 'l' : 'r';
        for (const sz of [-1, 1]) {
            const zTag = sz > 0 ? 'f' : 'b';
            const lx = sx * legX;
            const lz = sz > 0 ? legZFront : legZBack;
            const leg = markNamedPart(makeMesh(`carrel_leg_${sideTag}_${zTag}`, legGeo, matFrame));
            leg.position.set(lx, 0, lz);
            const foot = makeMesh(`carrel_foot_${sideTag}_${zTag}`, footGeo, matHardware);
            foot.position.set(lx, 0, lz);
            animGroup.add(leg, foot);
        }
        makeStrutBetween(`carrel_stretcher_side_${sideTag}`, [sx * legX, 0.16 * S, legZBack], [sx * legX, 0.16 * S, legZFront], 0.015 * S, matFrame, { parent: animGroup, embed: 0.016 * S });
        const underRail = makeMesh(`carrel_under_rail_${sideTag}`, makeRoundedBox(0.036 * S, 0.052 * S, L.deskD - 0.12 * S, 0.008 * S, 1, 2.5), matFrame);
        underRail.position.set(sx * legX, L.deskH - L.topThick - 0.026 * S, 0);
        animGroup.add(underRail);
    }
    makeStrutBetween('carrel_stretcher_rear', [-legX, 0.16 * S, legZBack], [legX, 0.16 * S, legZBack], 0.016 * S, matFrame, { parent: animGroup, embed: 0.016 * S });
    legGeo.dispose();
    footGeo.dispose();

    // 5. Joint 1: Under-Desk Sliding Stationery Drawer (prismatic_slide)
    const drawerCenterY = L.deskH - L.topThick - L.drawerH * 0.5 - 0.016 * S;
    const drawerFrontZ = L.deskD * 0.5 - 0.055 * S;
    const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_main_pivot', animGroup, [0, drawerCenterY, drawerFrontZ], {
        role: 'drawer_slide', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [0, L.drawerStroke] }, defaultOpenRatio: openAmount
    }));
    const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_slide_offset', { pos: [0, 0, openAmount * L.drawerStroke] });
    const drawerBox = markNamedPart(makeMesh('carrel_drawer_box', makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.018 * S, L.drawerH * 0.76, 0.005 * S, { upAxis: '+y' }), matWoodDark));
    drawerBox.position.set(0, 0, -L.drawerD * 0.5);
    const drawerFront = makeMesh('carrel_drawer_front', bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.018 * S, L.drawerH + 0.012 * S, 0.022 * S, 0.007 * S, 2, smoothVal)), matWood);
    drawerFront.position.set(0, 0, 0.008 * S);
    const drawerPull = makeMesh('carrel_drawer_pull', bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.020 * S, 0.022 * S, 0.006 * S, 1, 2.6)), matHardware);
    drawerPull.position.set(0, 0, 0.024 * S);
    drawerOff.add(drawerBox, drawerFront, drawerPull);

    // Side rails housing the drawer
    for (const sx of [-1, 1]) {
        const rail = makeMesh(`carrel_drawer_rail_${sx > 0 ? 'l' : 'r'}`, makeRoundedBox(0.018 * S, 0.032 * S, L.drawerD + 0.02 * S, 0.004 * S, 1, 2.5), matFrame);
        rail.position.set(sx * (L.drawerW * 0.5 + 0.012 * S), drawerCenterY, drawerFrontZ - L.drawerD * 0.5);
        animGroup.add(rail);
    }

    // 6. Joint 2: Flip-Up Power & USB Cable Grommet Hatch (rigid_pivot, stops clear of back wall)
    const hatchZ = innerBackZ + 0.075 * S;
    const powerBay = markNamedPart(makeMesh('carrel_power_bay', makeRecessedPanel(L.hatchW + 0.016 * S, 0.024 * S, L.hatchD + 0.016 * S, 0.012 * S, 0.018 * S, 0.004 * S, { upAxis: '+y' }), matFrame));
    powerBay.position.set(0, L.deskH - 0.006 * S, hatchZ + L.hatchD * 0.5);
    animGroup.add(powerBay);

    const powerLed = makeMesh('carrel_power_led', makeRoundedBox(0.022 * S, 0.006 * S, 0.008 * S, 0.002 * S, 1, 2.4), matGlow, false);
    powerLed.position.set(L.hatchW * 0.34, L.deskH + 0.004 * S, hatchZ + L.hatchD * 0.5);
    animGroup.add(powerLed);

    const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.deskH + 0.006 * S, hatchZ], {
        role: 'cable_hatch', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [-72, 0] }, defaultOpenRatio: openAmount
    }));
    const lidOff = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * (70 * Math.PI / 180), 0, 0] });
    const hatchLid = markNamedPart(makeMesh('carrel_power_hatch_lid', bakeConvexEdgeHighlight(makeRoundedBox(L.hatchW, L.hatchThick, L.hatchD, 0.005 * S, 2, 2.5)), matHardware));
    hatchLid.position.set(0, L.hatchThick * 0.5, L.hatchD * 0.5);
    lidOff.add(hatchLid);

    // 7. Cork Pinboard + Decal on Inner Back Wall
    const pinW = Math.min(0.68 * S, innerW * 0.62);
    const pinH = hasUpperHutch ? 0.28 * S : 0.24 * S;
    const pinY = L.deskH + (hasUpperHutch ? 0.22 * S : 0.20 * S);
    const pinFrame = markNamedPart(makeMesh('carrel_pinboard_frame', makeRoundedBox(pinW + 0.024 * S, pinH + 0.024 * S, 0.018 * S, 0.006 * S, 1, 2.5), matWoodDark));
    pinFrame.position.set(0, pinY, innerBackZ + 0.024 * S);
    const pinCork = makeMesh('carrel_pinboard_cork', makeRoundedBox(pinW, pinH, 0.012 * S, 0.004 * S, 1, 2.5), matCork);
    pinCork.position.set(0, pinY, innerBackZ + 0.032 * S);
    animGroup.add(pinFrame, pinCork);
    mountSurfaceDecal('carrel_pinboard_notes', pinCork, decalPinboard, [pinW * 0.92, pinH * 0.88], { face: '+z', surfaceOffset: 0.0045 });

    // 8. Conditional Upper Bookshelf Hutch, LED Task Bar & Study Books (Structure Knob)
    let hutchGroup = null;
    if (hasUpperHutch) {
        hutchGroup = animGroup;
        const shelfZ = innerBackZ + L.hutchShelfD * 0.5;
        const hutchShelf = markNamedPart(makeMesh('carrel_hutch_shelf', bakeConvexEdgeHighlight(makeRoundedBox(innerW + 0.012 * S, 0.034 * S, L.hutchShelfD, 0.009 * S, 2, smoothVal)), matWood));
        hutchShelf.position.set(0, L.hutchShelfY, shelfZ);
        const hutchLip = makeMesh('carrel_hutch_lip', makeRoundedBox(innerW - 0.02 * S, 0.024 * S, 0.016 * S, 0.005 * S, 1, 2.5), matWoodDark);
        hutchLip.position.set(0, L.hutchShelfY + 0.024 * S, innerBackZ + L.hutchShelfD - 0.012 * S);
        hutchGroup.add(hutchShelf, hutchLip);

        for (const sx of [-1, 1]) {
            const bracket = makeMesh(`carrel_hutch_bracket_${sx > 0 ? 'l' : 'r'}`, makeRoundedBox(0.022 * S, 0.075 * S, L.hutchShelfD * 0.72, 0.005 * S, 1, 2.5), matHardware);
            bracket.position.set(sx * (innerW * 0.5 - 0.014 * S), L.hutchShelfY - 0.048 * S, shelfZ - 0.01 * S);
            hutchGroup.add(bracket);
        }

        // Under-hutch LED Task Lamp Bar
        const lampW = innerW * 0.62;
        const lampHousing = markNamedPart(makeMesh('carrel_task_lamp_housing', makeRoundedBox(lampW, 0.024 * S, 0.054 * S, 0.008 * S, 2, 2.5), matFrame));
        lampHousing.position.set(0, L.hutchShelfY - 0.028 * S, innerBackZ + L.hutchShelfD * 0.58);
        const lampDiffuser = makeMesh('carrel_task_lamp_diffuser', makeRoundedBox(lampW - 0.03 * S, 0.010 * S, 0.036 * S, 0.004 * S, 1, 2.4), matGlow, false);
        lampDiffuser.position.set(0, L.hutchShelfY - 0.039 * S, innerBackZ + L.hutchShelfD * 0.58);
        hutchGroup.add(lampHousing, lampDiffuser);

        // Asymmetric Study Books + Brass Bookend on Left of Upper Shelf
        const shelfTopY = L.hutchShelfY + 0.017 * S;
        const books = [
            { x: -innerW * 0.36, w: 0.034 * S, h: 0.19 * S, d: 0.15 * S, m: matBookA, rz: 0.02 },
            { x: -innerW * 0.32, w: 0.030 * S, h: 0.175 * S, d: 0.145 * S, m: matBookB, rz: -0.015 },
            { x: -innerW * 0.275, w: 0.036 * S, h: 0.185 * S, d: 0.15 * S, m: matBookA, rz: -0.14 }
        ];
        books.forEach((b, idx) => {
            const book = makeMesh(`carrel_shelf_book_${idx + 1}`, makeRoundedBox(b.w, b.h, b.d, 0.005 * S, 1, 2.5), b.m);
            book.position.set(b.x, shelfTopY + b.h * 0.5 - 0.004 * S, shelfZ - 0.01 * S);
            book.rotation.set(0, (rand() - 0.5) * 0.06, b.rz);
            hutchGroup.add(book);
        });
        const bookend = makeMesh('carrel_bookend', makeRoundedBox(0.016 * S, 0.12 * S, 0.11 * S, 0.004 * S, 1, 2.5), matHardware);
        bookend.position.set(-innerW * 0.22, shelfTopY + 0.058 * S, shelfZ - 0.01 * S);
        hutchGroup.add(bookend);

        // Upper Canopy Cap Trim
        const topRail = makeMesh('carrel_hutch_top_rail', makeRoundedBox(L.deskW - 0.02 * S, 0.028 * S, 0.056 * S, 0.008 * S, 1, 2.5), matWoodDark);
        topRail.position.set(0, wingTopY + 0.008 * S, -L.deskD * 0.5 + 0.028 * S);
        hutchGroup.add(topRail);
    }

    // 9. Desktop Study Props (Leather Blotter, Closed Notebook, Turned Pen Cup)
    const padW = Math.min(0.64 * S, innerW * 0.56);
    const deskPad = markNamedPart(makeMesh('carrel_desk_pad', makeRoundedBox(padW, 0.008 * S, 0.34 * S, 0.004 * S, 1, 2.6), matPad));
    deskPad.position.set(-0.04 * S, L.deskH + 0.004 * S, 0.11 * S);
    animGroup.add(deskPad);

    const notebookCover = makeMesh('carrel_notebook_cover', makeRoundedBox(0.18 * S, 0.014 * S, 0.24 * S, 0.004 * S, 1, 2.5), matBookB);
    notebookCover.position.set(-0.08 * S, L.deskH + 0.015 * S, 0.10 * S);
    notebookCover.rotation.y = 0.08;
    const notebookPages = makeMesh('carrel_notebook_pages', makeRoundedBox(0.168 * S, 0.010 * S, 0.228 * S, 0.002 * S, 1, 2.5), matPaper);
    notebookPages.position.set(-0.078 * S, L.deskH + 0.015 * S, 0.10 * S);
    notebookPages.rotation.y = 0.08;
    animGroup.add(notebookCover, notebookPages);

    const cupX = innerW * 0.36;
    const cupZ = -0.10 * S;
    const cupGeo = makeLatheProfile([[0, 0], [0.034 * S, 0], [0.038 * S, 0.095 * S], [0.032 * S, 0.095 * S], [0.028 * S, 0.012 * S], [0, 0.012 * S]], 12);
    const penCup = markNamedPart(makeMesh('carrel_pen_cup', cupGeo, matWoodDark));
    penCup.position.set(cupX, L.deskH - 0.002 * S, cupZ);
    animGroup.add(penCup);
    cupGeo.dispose();

    const pencilGeo = makeLatheProfile([[0, 0], [0.0045 * S, 0], [0.0045 * S, 0.13 * S], [0, 0.148 * S]], 6);
    for (let i = 0; i < 2; i++) {
        const pen = makeMesh(`carrel_pencil_${i + 1}`, pencilGeo, i === 0 ? matHardware : matBookA);
        pen.position.set(cupX + (i === 0 ? -0.010 * S : 0.011 * S), L.deskH + 0.010 * S, cupZ + (i === 0 ? 0.006 * S : -0.007 * S));
        pen.rotation.set(i === 0 ? 0.16 : -0.14, 0, i === 0 ? 0.18 : -0.16);
        animGroup.add(pen);
    }
    pencilGeo.dispose();

    // 10. Sockets & Analytical Colliders
    addSocket('tabletop_center', animGroup, [0, L.deskH, 0.08 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('interior_socket', drawerOff, [0, -0.015 * S, -L.drawerD * 0.45], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    addSocket('top_stack', animGroup, [0.10 * S, hasUpperHutch ? L.hutchShelfY + 0.017 * S : L.deskH, hasUpperHutch ? innerBackZ + L.hutchShelfD * 0.5 : -0.14 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('cup_slot', animGroup, [innerW * 0.34, L.deskH, 0.14 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addAutoCollider([tabletop, backWall], { name: 'col_desk_main', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}