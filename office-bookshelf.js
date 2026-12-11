// Asset: office_bookshelf | Pack: office_tech | OpenPoly3D V1.0 Recipe
// Blueprint: Executive modular office bookshelf with recessed twin-door credenza, prismatic utility drawer, open book tiers & under-shelf LEDs.
export const meta = {
    id: 'office_bookshelf',
    name: 'Executive Office Bookshelf',
    pack: 'office_tech',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.72, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['storage_bookshelf', 'openable_cabinet', 'openable_drawer', 'surface_placement'],
    sceneTags: ['bookshelf', 'bookcase', 'office', 'furniture', 'storage', 'cabinet', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'walnut_charcoal', options: ['walnut_charcoal', 'nordic_oak', 'studio_slate'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        widthSpan: { type: 'number', group: 'proportion', default: 1.05, min: 0.85, max: 1.25, step: 0.10 },
        shelfTiers: { type: 'number', group: 'structure', default: 3, min: 2, max: 4, step: 1 },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Walnut Executive Shelf', values: { colorway: 'walnut_charcoal', accentColor: '', widthSpan: 1.05, shelfTiers: 3, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Nordic Bookcase', values: { colorway: 'nordic_oak', accentColor: '', widthSpan: 0.85, shelfTiers: 2, openAmount: 0.0, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Tall Open Archive', values: { colorway: 'studio_slate', accentColor: '', widthSpan: 1.25, shelfTiers: 4, openAmount: 0.7, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Evening Study Glow', values: { colorway: 'walnut_charcoal', accentColor: '#FF9E2C', widthSpan: 1.05, shelfTiers: 3, openAmount: 0.4, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Wide Low Credenza', values: { colorway: 'nordic_oak', accentColor: '#00E5FF', widthSpan: 1.15, shelfTiers: 2, openAmount: 0.2, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['executive_office_desk', 'ergonomic_mesh_chair', 'rolling_file_pedestal', 'modern_conference_table'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['walnut_charcoal', 'nordic_oak', 'studio_slate'], 'walnut_charcoal');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const widthSpan = clamp(options.widthSpan, 0.85, 1.25, 1.05);
    const shelfTiers = clampInt(options.shelfTiers, 2, 4, 3);
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, widthSpan, shelfTiers, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        walnut_charcoal: {
            wood: '#7A4F2B', back: '#563922', frame: '#2E343E', hardware: '#D4A24C',
            bookA: '#2F5D8C', bookB: '#B84A39', bookC: '#3B7A57', box: '#DFD4C0',
            pot: '#F2EDE4', leaf: '#4D9452', glow: '#FF9E2C'
        },
        nordic_oak: {
            wood: '#CFA87A', back: '#B38E63', frame: '#444C58', hardware: '#B8C4D0',
            bookA: '#35699C', bookB: '#C96A4B', bookC: '#5A8F6B', box: '#F0EBE1',
            pot: '#3E4752', leaf: '#5AA45C', glow: '#FFF2A6'
        },
        studio_slate: {
            wood: '#464E5B', back: '#343A45', frame: '#22262E', hardware: '#C8D2DC',
            bookA: '#C93B4B', bookB: '#2F6FD6', bookC: '#D4A24C', box: '#D5DCE4',
            pot: '#E8EDF2', leaf: '#468B57', glow: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.walnut_charcoal;
    const glowHex = resolveHex(accentColor, pal.glow);

    const smooth = roleProfile.smoothness || 2.45;
    const bevSeg = Math.max(2, roleProfile.bevelSegments || 2);

    const L = strictLayout({
        S,
        shelfTiers,
        totalW: widthSpan * S,
        depth: 0.38 * S,
        legH: 0.14 * S,
        baseApronH: 0.042 * S,
        cabH: 0.54 * S,
        drawerBayH: 0.145 * S,
        tierH: 0.29 * S,
        boardT: 0.028 * S,
        topCapT: 0.036 * S,
        wallT: 0.026 * S,
        uprightW: 0.034 * S,
        uprightD: 0.036 * S,
        doorT: 0.022 * S,
        doorGap: 0.008 * S,
        drawerStroke: 0.24 * S,
        doorMaxRad: 1.65,
        cabBotY: 0.14 * S,
        drawerBayBotY: (0.14 + 0.54) * S,
        shelvesBotY: (0.14 + 0.54 + 0.145) * S,
        totalH: (0.14 + 0.54 + 0.145 + shelfTiers * 0.29 + 0.036) * S
    });

    const matWood = makeMat('mat_shelf_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.72, metalness: 0.02, weathering: roleProfile.weatheringPreset
    });
    const matBack = makeMat('mat_shelf_back', 'primary_surface', {
        color: pal.back, roughness: 0.78, metalness: 0.02, microKind: 'panel_lines'
    });
    const matFrame = makeMat('mat_shelf_frame', 'metal_hardware', {
        color: pal.frame, roughness: 0.34, metalness: 0.52, hdrMetalness: 0.86
    });
    const matHardware = makeMat('mat_shelf_hardware', 'metal_hardware', {
        color: pal.hardware, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matBookA = makeMat('mat_book_a', 'cloth_accent', {
        color: pal.bookA, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matBookB = makeMat('mat_book_b', 'cloth_accent', {
        color: pal.bookB, roughness: 0.80, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matBookC = makeMat('mat_book_c', 'cloth_accent', {
        color: pal.bookC, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matBox = makeMat('mat_archive_box', 'secondary_trim', {
        color: pal.box, roughness: 0.86, metalness: 0.01
    });
    const matPaper = makeMat('mat_book_pages', 'secondary_trim', {
        color: '#F5EFE2', roughness: 0.88, metalness: 0.0
    });
    const matPot = makeMat('mat_planter_pot', 'primary_surface', {
        color: pal.pot, roughness: 0.16, metalness: 0.04, surfaceFinish: 'glossy'
    });
    const matSoil = makeMat('mat_planter_soil', 'stone_mineral', {
        color: '#46362A', roughness: 0.92, metalness: 0.0
    });
    const matLeaf = makeMat('mat_planter_leaf', 'organic_skin', {
        color: pal.leaf, roughness: 0.50, metalness: 0.02
    });
    const matGlow = makeMat('mat_shelf_led', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.18,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const matArchiveLabel = makeCanvasDecal('mat_archive_label', (ctx, w, h) => {
        ctx.fillStyle = '#F7F2E6';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#3A414A';
        ctx.lineWidth = 8;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = '#2B313B';
        ctx.font = 'bold 42px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('ARCHIVE 01', w * 0.5, h * 0.40, w - 44);
        ctx.fillStyle = '#6C7480';
        ctx.font = 'bold 26px sans-serif';
        ctx.fillText('OPS & SPECS', w * 0.5, h * 0.72, w - 44);
    }, { width: 256, height: 128, roughness: 0.76, metalness: 0.02, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.walnut_charcoal;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_shelf_wood) matByName.mat_shelf_wood.color.set(p.wood);
        if (matByName.mat_shelf_back) matByName.mat_shelf_back.color.set(p.back);
        if (matByName.mat_shelf_frame) matByName.mat_shelf_frame.color.set(p.frame);
        if (matByName.mat_shelf_hardware) matByName.mat_shelf_hardware.color.set(p.hardware);
        if (matByName.mat_book_a) matByName.mat_book_a.color.set(p.bookA);
        if (matByName.mat_book_b) matByName.mat_book_b.color.set(p.bookB);
        if (matByName.mat_book_c) matByName.mat_book_c.color.set(p.bookC);
        if (matByName.mat_archive_box) matByName.mat_archive_box.color.set(p.box);
        if (matByName.mat_planter_pot) matByName.mat_planter_pot.color.set(p.pot);
        if (matByName.mat_planter_leaf) matByName.mat_planter_leaf.color.set(p.leaf);
        if (matByName.mat_shelf_led) {
            matByName.mat_shelf_led.color.set(g);
            setDayEmissive(matByName.mat_shelf_led, g, 0.18);
            setNightEmissive(matByName.mat_shelf_led, g, 1.45);
        }
    });

    // 1. Base Plinth Apron & Turned Legs with Brass Ferrules
    const baseFrame = markNamedPart(makeMesh('bookshelf_base_frame',
        bakeConvexEdgeHighlight(makeRoundedBox(L.totalW - 0.03 * S, L.baseApronH, L.depth - 0.03 * S, 0.008 * S, bevSeg, smooth)),
        matFrame));
    baseFrame.position.set(0, L.legH - L.baseApronH * 0.5 + 0.008 * S, 0);
    animGroup.add(baseFrame);

    const rLegBot = 0.015 * S;
    const rLegTop = 0.025 * S;
    const legGeo = makeLatheProfile([
        [0, 0], [rLegBot, 0], [rLegBot * 1.15, 0.032 * S],
        [rLegTop, L.legH + 0.008 * S], [0, L.legH + 0.008 * S]
    ], 10);
    const ferruleGeo = makeLatheProfile([
        [0, 0], [rLegBot * 1.06, 0], [rLegBot * 1.24, 0.042 * S], [0, 0.042 * S]
    ], 10);

    const legX = L.totalW * 0.5 - 0.075 * S;
    const legZ = L.depth * 0.5 - 0.065 * S;
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const leg = markNamedPart(makeMesh(`bookshelf_leg_${tag}`, legGeo, matWood));
            leg.position.set(sx * legX, 0, sz * legZ);
            const ferrule = makeMesh(`bookshelf_ferrule_${tag}`, ferruleGeo, matHardware);
            ferrule.position.set(sx * legX, 0, sz * legZ);
            animGroup.add(leg, ferrule);
        }
        makeStrutBetween(`bookshelf_side_stretcher_${sx > 0 ? 'l' : 'r'}`,
            [sx * legX, 0.065 * S, -legZ], [sx * legX, 0.065 * S, legZ],
            0.011 * S, matFrame, { parent: animGroup, embed: 0.014 * S });
    }
    makeStrutBetween('bookshelf_rear_stretcher',
        [-legX, 0.065 * S, -legZ], [legX, 0.065 * S, -legZ],
        0.011 * S, matFrame, { parent: animGroup, embed: 0.014 * S });
    legGeo.dispose();
    ferruleGeo.dispose();

    // 2. Lower Credenza Cabinet (True Recessed Cavity + Interior Shelf + Rear Service Panel)
    const cabBody = markNamedPart(makeMesh('bookshelf_cabinet_body',
        makeRecessedPanel(L.totalW, L.cabH, L.depth, L.wallT, L.depth - 0.032 * S, 0.008 * S, { upAxis: '+z' }),
        matWood));
    cabBody.position.set(0, L.cabBotY + L.cabH * 0.5, 0);
    animGroup.add(cabBody);

    const cabInnerW = L.totalW - L.wallT * 2 - 0.006 * S;
    const cabInnerD = L.depth - 0.055 * S;
    const cabInnerShelf = makeMesh('cabinet_inner_shelf',
        makeRoundedBox(cabInnerW, 0.020 * S, cabInnerD, 0.004 * S, 1, smooth), matWood);
    cabInnerShelf.position.set(0, L.cabBotY + L.cabH * 0.5, -0.012 * S);
    animGroup.add(cabInnerShelf);

    // Interior archive binders visible when doors open
    const innerMats = [matBookA, matBookB, matBookC, matBox];
    for (let i = 0; i < 4; i++) {
        const bx = -cabInnerW * 0.34 + i * (0.068 * S);
        const binder = makeMesh(`cabinet_inner_binder_${i + 1}`,
            makeRoundedBox(0.052 * S, 0.21 * S, 0.22 * S, 0.006 * S, 1, smooth), innerMats[i % innerMats.length]);
        binder.position.set(bx, L.cabBotY + L.wallT + 0.105 * S, -0.02 * S);
        animGroup.add(binder);
    }
    const innerBox = makeMesh('cabinet_inner_storage_box',
        makeRoundedBox(cabInnerW * 0.36, 0.14 * S, 0.23 * S, 0.008 * S, 1, smooth), matBox);
    innerBox.position.set(cabInnerW * 0.22, L.cabBotY + L.cabH * 0.5 + 0.080 * S, -0.02 * S);
    animGroup.add(innerBox);

    // Rear lower recessed service panel & cable grommet on -Z
    const rearServicePanel = makeMesh('cabinet_rear_service_panel',
        makeRecessedPanel(L.totalW * 0.72, L.cabH * 0.68, 0.022 * S, 0.022 * S, 0.012 * S, 0.004 * S, { upAxis: '-z' }),
        matBack);
    rearServicePanel.position.set(0, L.cabBotY + L.cabH * 0.5, -L.depth * 0.5 - 0.004 * S);
    const rearGrommet = makeMesh('cabinet_rear_cable_grommet',
        makeRoundedBox(0.095 * S, 0.042 * S, 0.014 * S, 0.008 * S, 1, smooth), matFrame);
    rearGrommet.position.set(0, L.cabBotY + L.cabH * 0.74, -L.depth * 0.5 - 0.010 * S);
    animGroup.add(rearServicePanel, rearGrommet);

    // Twin Front Hinged Cabinet Doors (+Z face, swinging outward)
    const doorW = (L.totalW - L.wallT * 2 - L.doorGap * 3) * 0.5;
    const doorH = L.cabH - L.wallT * 2 - L.doorGap * 2;
    const doorCenterY = L.cabBotY + L.cabH * 0.5;
    const doorZ = L.depth * 0.5 + L.doorT * 0.5 + 0.004 * S;

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const hingeX = sgn * (L.totalW * 0.5 - L.wallT - L.doorGap * 0.5);
        const doorPivot = markNamedPart(mountPivotAtLocal(`door_${side}_pivot`, animGroup, [hingeX, doorCenterY, doorZ], {
            role: 'cabinet_door', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
            limitsDeg: side === 'l' ? { y: [0, 105] } : { y: [-105, 0] },
            defaultOpenRatio: openAmount
        }));
        const doorOff = makeOffsetGroup(doorPivot, `door_${side}_open_offset`, {
            rot: [0, sgn * openAmount * L.doorMaxRad, 0]
        });
        const doorPanel = makeMesh(`cabinet_door_${side}_panel`,
            bakeConvexEdgeHighlight(makeRecessedPanel(doorW, doorH, L.doorT, 0.036 * S, 0.008 * S, 0.005 * S, { upAxis: '+z' })),
            matWood);
        doorPanel.position.set(-sgn * doorW * 0.5, 0, 0);
        const handle = makeMesh(`cabinet_door_${side}_handle`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.13 * S, 0.024 * S, 0.006 * S, 1, smooth)),
            matHardware);
        handle.position.set(-sgn * (doorW - 0.032 * S), 0.05 * S, L.doorT * 0.5 + 0.012 * S);
        doorOff.add(doorPanel, handle);

        for (const hy of [-0.15 * S, 0.15 * S]) {
            const hingeBarrel = makeMesh(`cabinet_hinge_${side}_${hy > 0 ? 'top' : 'bot'}`,
                new THREE.CylinderGeometry(0.007 * S, 0.007 * S, 0.032 * S, 8), matHardware);
            hingeBarrel.position.set(hingeX + sgn * 0.006 * S, doorCenterY + hy, L.depth * 0.5 + 0.004 * S);
            animGroup.add(hingeBarrel);
        }
    }

    // 3. Middle Utility Drawer Housing & Prismatic Slide Drawer
    const drawerBay = markNamedPart(makeMesh('bookshelf_drawer_housing',
        makeRecessedPanel(L.totalW, L.drawerBayH, L.depth, L.wallT * 0.85, L.depth - 0.030 * S, 0.006 * S, { upAxis: '+z' }),
        matWood));
    drawerBay.position.set(0, L.drawerBayBotY + L.drawerBayH * 0.5, 0);
    animGroup.add(drawerBay);

    const drawerW = L.totalW - L.wallT * 2 - 0.014 * S;
    const drawerH = L.drawerBayH - L.wallT * 1.7 - 0.010 * S;
    const drawerD = L.depth - 0.048 * S;
    const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_main_pivot', animGroup,
        [0, L.drawerBayBotY + L.drawerBayH * 0.5, L.depth * 0.5 - 0.012 * S], {
            role: 'drawer_slide', kind: 'prismatic_slide', axes: ['z'],
            limitsMeters: { z: [0, L.drawerStroke] }, defaultOpenRatio: openAmount
        }));
    const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_slide_offset', { pos: [0, 0, openAmount * L.drawerStroke] });
    const drawerBox = markNamedPart(makeMesh('bookshelf_drawer_box',
        makeRecessedPanel(drawerW, drawerH, drawerD, 0.016 * S, drawerH * 0.78, 0.004 * S, { upAxis: '+y' }),
        matWood));
    drawerBox.position.set(0, 0, -drawerD * 0.5);
    const drawerFront = makeMesh('bookshelf_drawer_front',
        bakeConvexEdgeHighlight(makeRoundedBox(drawerW + 0.016 * S, drawerH + 0.012 * S, 0.022 * S, 0.007 * S, bevSeg, smooth)),
        matWood);
    drawerFront.position.set(0, 0, 0.014 * S);
    const drawerPull = makeMesh('bookshelf_drawer_pull',
        bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.018 * S, 0.024 * S, 0.006 * S, 1, smooth)),
        matHardware);
    drawerPull.position.set(0, 0, 0.032 * S);
    const drawerPad = makeMesh('bookshelf_drawer_notepad',
        makeRoundedBox(0.16 * S, 0.018 * S, 0.21 * S, 0.004 * S, 1, smooth), matPaper);
    drawerPad.position.set(-drawerW * 0.22, -drawerH * 0.24, -drawerD * 0.45);
    drawerPad.rotation.y = 0.06;
    const drawerPen = makeMesh('bookshelf_drawer_pen',
        new THREE.CylinderGeometry(0.005 * S, 0.005 * S, 0.14 * S, 6), matHardware);
    drawerPen.rotation.set(Math.PI * 0.5, 0, 0.18);
    drawerPen.position.set(-drawerW * 0.04, -drawerH * 0.26, -drawerD * 0.45);
    drawerOff.add(drawerBox, drawerFront, drawerPull, drawerPad, drawerPen);

    // 4. Upper Open Shelving Frame (Metal Uprights, Side Rails, Top Cap, Rear X-Brace & Shelves)
    const upperH = L.shelfTiers * L.tierH;
    const upperMidY = L.shelvesBotY + upperH * 0.5;

    for (const sx of [-1, 1]) {
        const sTag = sx > 0 ? 'l' : 'r';
        const ux = sx * (L.totalW * 0.5 - L.uprightW * 0.5 - 0.008 * S);
        for (const sz of [-1, 1]) {
            const zTag = sz > 0 ? 'f' : 'b';
            const uz = sz * (L.depth * 0.5 - L.uprightD * 0.5 - 0.008 * S);
            const post = markNamedPart(makeMesh(`bookshelf_upright_${sTag}_${zTag}`,
                bakeConvexEdgeHighlight(makeRoundedBox(L.uprightW, upperH + 0.02 * S, L.uprightD, 0.007 * S, bevSeg, smooth)),
                matFrame));
            post.position.set(ux, upperMidY, uz);
            animGroup.add(post);
        }
        // Decorative side wooden cheek rails at each tier
        for (let t = 0; t < L.shelfTiers; t++) {
            const railY = L.shelvesBotY + (t + 0.5) * L.tierH;
            const sideRail = makeMesh(`bookshelf_side_rail_${sTag}_${t + 1}`,
                makeRoundedBox(0.016 * S, 0.026 * S, L.depth - L.uprightD * 2 - 0.01 * S, 0.004 * S, 1, smooth),
                matFrame);
            sideRail.position.set(ux, railY, 0);
            animGroup.add(sideRail);
        }
    }

    // Rear Architectural X-Brace & Partial Back Panel for BACK 3/4 Polish
    const braceX = L.totalW * 0.5 - L.uprightW - 0.008 * S;
    const braceZ = -L.depth * 0.5 + 0.022 * S;
    makeStrutBetween('bookshelf_rear_xbrace_a',
        [-braceX, L.shelvesBotY + 0.03 * S, braceZ], [braceX, L.shelvesBotY + upperH - 0.03 * S, braceZ],
        0.010 * S, matFrame, { parent: animGroup, embed: 0.015 * S });
    makeStrutBetween('bookshelf_rear_xbrace_b',
        [braceX, L.shelvesBotY + 0.03 * S, braceZ + 0.010 * S], [-braceX, L.shelvesBotY + upperH - 0.03 * S, braceZ + 0.010 * S],
        0.010 * S, matFrame, { parent: animGroup, embed: 0.015 * S });

    // Top Crown Cornice Cap
    const topCap = markNamedPart(makeMesh('bookshelf_top_cap',
        bakeConvexEdgeHighlight(makeRoundedBox(L.totalW + 0.024 * S, L.topCapT, L.depth + 0.018 * S, 0.010 * S, bevSeg, smooth)),
        matWood));
    topCap.position.set(0, L.totalH - L.topCapT * 0.5, 0);
    animGroup.add(topCap);

    // Bookend L-Profile Geometry
    const bookendPts = [
        [0, 0], [0.095 * S, 0], [0.095 * S, 0.012 * S],
        [0.016 * S, 0.012 * S], [0.016 * S, 0.14 * S], [0, 0.14 * S]
    ];
    const bookendGeo = makeBeveledExtrude(bookendPts, 0.11 * S, 0.003 * S, { axis: 'z', bevelSegments: 2 });

    const shelfW = L.totalW - L.uprightW * 2 - 0.012 * S;
    const shelfD = L.depth - 0.024 * S;
    const bookMats = [matBookA, matBookB, matBookC];

    for (let t = 0; t < L.shelfTiers; t++) {
        const tierBotY = L.shelvesBotY + t * L.tierH;
        const shelfTopY = t === 0 ? L.shelvesBotY : tierBotY + L.boardT;

        if (t > 0) {
            const shelfBoard = markNamedPart(makeMesh(`bookshelf_shelf_${t}`,
                bakeConvexEdgeHighlight(makeRoundedBox(shelfW + 0.016 * S, L.boardT, shelfD, 0.006 * S, bevSeg, smooth)),
                matWood));
            shelfBoard.position.set(0, tierBotY + L.boardT * 0.5, 0);
            animGroup.add(shelfBoard);
        }

        // Localized Under-Shelf LED Strip (mounted under ceiling of each tier)
        const ledCeilingY = t === L.shelfTiers - 1 ? L.totalH - L.topCapT : L.shelvesBotY + (t + 1) * L.tierH;
        const ledBar = makeMesh(`bookshelf_led_strip_${t + 1}`,
            makeRoundedBox(shelfW * 0.76, 0.009 * S, 0.012 * S, 0.003 * S, 1, smooth), matGlow, false);
        ledBar.position.set(0, ledCeilingY - 0.005 * S, L.depth * 0.5 - 0.048 * S);
        animGroup.add(ledBar);

        // Tier-Specific Stylized Office Props
        const propBaseY = shelfTopY - 0.002 * S;
        if (t % 2 === 0) {
            // Left cluster of standing hardcover books + metal bookend
            const bookCount = Math.max(4, Math.floor((shelfW / S) * 7.2));
            let curX = -shelfW * 0.44;
            for (let b = 0; b < bookCount; b++) {
                const bw = (0.026 + (b % 3) * 0.007) * S;
                const bh = (0.185 + ((b * 7 + t * 3) % 5) * 0.014) * S;
                const bd = (0.19 + (b % 2) * 0.025) * S;
                if (curX + bw > shelfW * 0.02) break;
                const cover = makeMesh(`shelf_${t + 1}_book_${b + 1}`,
                    makeRoundedBox(bw, bh, bd, 0.004 * S, 1, smooth), bookMats[(b + t) % bookMats.length]);
                cover.position.set(curX + bw * 0.5, propBaseY + bh * 0.5, -0.015 * S + (b % 2) * 0.012 * S);
                cover.rotation.z = (rand() - 0.5) * 0.035;
                animGroup.add(cover);
                curX += bw + 0.004 * S;
            }
            const bookend = makeMesh(`shelf_${t + 1}_bookend`, bookendGeo, matHardware);
            bookend.position.set(curX + 0.004 * S, propBaseY, -0.01 * S);
            animGroup.add(bookend);

            // Right archive storage box with crisp Canvas decal on tier 0, or horizontal stacked books
            if (t === 0) {
                const boxW = Math.min(0.28 * S, shelfW * 0.34);
                const boxH = 0.165 * S;
                const boxD = 0.25 * S;
                const archBox = markNamedPart(makeMesh('shelf_archive_box',
                    makeRoundedBox(boxW, boxH, boxD, 0.008 * S, bevSeg, smooth), matBox));
                archBox.position.set(shelfW * 0.26, propBaseY + boxH * 0.5, 0.01 * S);
                const archLid = makeMesh('shelf_archive_lid',
                    makeRoundedBox(boxW + 0.012 * S, 0.026 * S, boxD + 0.012 * S, 0.006 * S, 1, smooth), matBox);
                archLid.position.set(shelfW * 0.26, propBaseY + boxH + 0.006 * S, 0.01 * S);
                animGroup.add(archBox, archLid);
                mountSurfaceDecal('archive_box_label_decal', archBox, matArchiveLabel, [boxW * 0.62, boxH * 0.48], {
                    face: '+z', surfaceOffset: 0.0045 * S, offsetUV: [0, -0.008 * S]
                });
            } else {
                for (let k = 0; k < 3; k++) {
                    const sw = (0.21 - k * 0.018) * S;
                    const sh = 0.028 * S;
                    const sd = (0.16 - k * 0.010) * S;
                    const hBook = makeMesh(`shelf_${t + 1}_stack_book_${k + 1}`,
                        makeRoundedBox(sw, sh, sd, 0.005 * S, 1, smooth), bookMats[(k + 1) % bookMats.length]);
                    hBook.position.set(shelfW * 0.26, propBaseY + sh * 0.5 + k * sh, 0.01 * S);
                    hBook.rotation.y = (k - 1) * 0.06;
                    animGroup.add(hBook);
                }
            }
        } else {
            // Odd tier: right-side vertical ring binders + left-side ceramic succulent planter
            const binderCount = Math.max(3, Math.floor((shelfW / S) * 4.2));
            let bx = shelfW * 0.42;
            for (let b = 0; b < binderCount; b++) {
                const bw = 0.048 * S;
                const bh = 0.225 * S;
                const bd = 0.23 * S;
                if (bx - bw < -shelfW * 0.04) break;
                const binder = makeMesh(`shelf_${t + 1}_binder_${b + 1}`,
                    makeRoundedBox(bw, bh, bd, 0.006 * S, 1, smooth), bookMats[(b + 2) % bookMats.length]);
                binder.position.set(bx - bw * 0.5, propBaseY + bh * 0.5, -0.01 * S);
                const ring = makeMesh(`shelf_${t + 1}_binder_ring_${b + 1}`,
                    new THREE.TorusGeometry(0.010 * S, 0.0025 * S, 6, 10), matHardware);
                ring.position.set(bx - bw * 0.5, propBaseY + 0.065 * S, bd * 0.5 - 0.006 * S);
                animGroup.add(binder, ring);
                bx -= bw + 0.008 * S;
            }

            if (t === 1) {
                // Cozy Glazed Ceramic Office Planter & Stylized Succulent
                const px = -shelfW * 0.28;
                const pz = 0.015 * S;
                const rPotBot = 0.046 * S;
                const rPotTop = 0.062 * S;
                const potH = 0.095 * S;
                const potGeo = makeLatheProfile([
                    [0, 0], [rPotBot, 0], [rPotTop, potH * 0.85],
                    [rPotTop * 1.04, potH], [rPotTop * 0.88, potH],
                    [rPotTop * 0.84, potH * 0.78], [0, potH * 0.78]
                ], 14);
                const pot = markNamedPart(makeMesh('shelf_planter_pot', potGeo, matPot));
                pot.position.set(px, propBaseY, pz);
                const soil = makeMesh('shelf_planter_soil',
                    new THREE.CylinderGeometry(rPotTop * 0.85, rPotTop * 0.80, 0.014 * S, 12), matSoil);
                soil.position.set(px, propBaseY + potH * 0.82, pz);
                animGroup.add(pot, soil);
                potGeo.dispose();

                for (let p = 0; p < 6; p++) {
                    const ang = (p / 6) * Math.PI * 2 + 0.2;
                    const petal = makeMesh(`shelf_planter_leaf_${p + 1}`,
                        makeRoundedBox(0.026 * S, 0.052 * S, 0.014 * S, 0.006 * S, 1, 2.2), matLeaf);
                    petal.position.set(
                        px + Math.cos(ang) * 0.026 * S,
                        propBaseY + potH + 0.016 * S,
                        pz + Math.sin(ang) * 0.026 * S
                    );
                    petal.rotation.set(Math.sin(ang) * 0.55, -ang, -Math.cos(ang) * 0.55);
                    animGroup.add(petal);
                }
                const centerBud = makeMesh('shelf_planter_bud',
                    new THREE.SphereGeometry(0.020 * S, 8, 6), matLeaf);
                centerBud.scale.set(1.0, 1.25, 1.0);
                centerBud.position.set(px, propBaseY + potH + 0.024 * S, pz);
                animGroup.add(centerBud);
            }
        }
    }
    bookendGeo.dispose();

    // 5. Standard Hardware Interface Sockets & Physics Collider
    addSocket('top_stack', animGroup, [0, L.totalH, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('interior_socket', drawerOff, [0, -0.015 * S, -drawerD * 0.45], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    addSocket('shelf_slot_1', animGroup, [0, L.shelvesBotY + L.tierH + L.boardT, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup', 'tome'] });
    if (L.shelfTiers >= 3) {
        addSocket('shelf_slot_2', animGroup, [0, L.shelvesBotY + L.tierH * 2 + L.boardT, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup', 'tome'] });
    }

    addAutoCollider(animGroup, { name: 'col_bookshelf_main', type: 'box', parentNode: animGroup, layer: 'prop' });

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