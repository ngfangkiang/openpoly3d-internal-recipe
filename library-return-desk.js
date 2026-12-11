// Asset: library_return_desk | Pack: school_campus | OpenPoly3D V1.0 Recipe
// Archetype: ergonomic_furniture (#10) | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
    id: 'library_return_desk',
    name: 'Library Return Desk',
    pack: 'school_campus',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.05, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['library_counter', 'book_return_chute', 'openable_drawer', 'surface_placement'],
    sceneTags: ['library', 'return_desk', 'furniture', 'school_campus', 'wood', 'books', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'oak_emerald', options: ['oak_emerald', 'birch_navy', 'mahogany_brass'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        widthSpan: { type: 'number', group: 'proportion', default: 1.45, min: 1.20, max: 1.75, step: 0.05 },
        hasReturnHutch: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Oak & Emerald Return Desk',
            values: { colorway: 'oak_emerald', accentColor: '', widthSpan: 1.45, hasReturnHutch: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Birch Counter',
            values: { colorway: 'birch_navy', accentColor: '', widthSpan: 1.20, hasReturnHutch: false, openAmount: 0.0, nightMode: false, scale: 0.90 }
        },
        grand_max: {
            label: 'Grand Mahogany Open',
            values: { colorway: 'mahogany_brass', accentColor: '', widthSpan: 1.75, hasReturnHutch: true, openAmount: 0.75, nightMode: false, scale: 1.10 }
        },
        night_or_state: {
            label: 'Late Study Hours',
            values: { colorway: 'oak_emerald', accentColor: '#FF9E2C', widthSpan: 1.50, hasReturnHutch: true, openAmount: 0.4, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Open Flat Counter',
            values: { colorway: 'birch_navy', accentColor: '#00E5FF', widthSpan: 1.60, hasReturnHutch: false, openAmount: 0.2, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['library_reading_table', 'library_book_cart', 'campus_study_carrel', 'wooden_card_catalog'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeGroup, makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, mountOnBounds,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['oak_emerald', 'birch_navy', 'mahogany_brass'], 'oak_emerald');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const widthSpan = clamp(options.widthSpan, 1.20, 1.75, 1.45);
    const hasReturnHutch = options.hasReturnHutch !== undefined ? Boolean(options.hasReturnHutch) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, widthSpan, hasReturnHutch, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: 'ergonomic_furniture',
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        oak_emerald: {
            wood: '#9C6B3F',
            woodDark: '#6E4726',
            brass: '#D4A24C',
            steel: '#3A414A',
            felt: '#2E6F40',
            shade: '#2B8A5B',
            bookA: '#C93B4B',
            bookB: '#2F6FD6',
            bookC: '#D48A2C',
            glow: '#FF9E2C'
        },
        birch_navy: {
            wood: '#D6B68B',
            woodDark: '#9A784F',
            brass: '#C4CFD9',
            steel: '#333C4A',
            felt: '#2A4B7C',
            shade: '#3C78C8',
            bookA: '#D1495B',
            bookB: '#3B8C5A',
            bookC: '#7D4E9E',
            glow: '#FFF2A6'
        },
        mahogany_brass: {
            wood: '#6B3626',
            woodDark: '#472116',
            brass: '#DFAC4E',
            steel: '#2A2D34',
            felt: '#7A2838',
            shade: '#2F7D56',
            bookA: '#2F6FD6',
            bookB: '#3B8C5A',
            bookC: '#B85D3B',
            glow: '#FFB347'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.oak_emerald;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        deskW: widthSpan * S,
        deskH: 0.78 * S,
        deskD: 0.76 * S,
        plinthH: 0.08 * S,
        topThick: 0.052 * S,
        bodyH: 0.648 * S,
        bodyD: 0.68 * S,
        returnBayW: Math.min(0.58 * S, widthSpan * 0.42 * S),
        chuteW: 0.38 * S,
        chuteH: 0.125 * S,
        drawerW: 0.42 * S,
        drawerH: 0.30 * S,
        drawerD: 0.46 * S,
        drawerStroke: 0.30 * S,
        hutchH: 0.28 * S,
        hutchD: 0.26 * S,
        hutchTopThick: 0.036 * S,
        smooth: roleProfile.smoothness || 2.4
    });

    const matWood = makeMat('mat_desk_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.72, metalness: 0.02, weathering: roleProfile.weatheringPreset
    });
    const matWoodDark = makeMat('mat_desk_wood_dark', 'secondary_trim', {
        color: pal.woodDark, roughness: 0.76, metalness: 0.03, weathering: roleProfile.weatheringPreset
    });
    const matBrass = makeMat('mat_desk_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.25, metalness: 0.56, hdrMetalness: 0.90
    });
    const matSteel = makeMat('mat_desk_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.34, metalness: 0.52, hdrMetalness: 0.85
    });
    const matFelt = makeMat('mat_desk_felt', 'cloth_accent', {
        color: pal.felt, roughness: 0.86, metalness: 0.01, microKind: 'cloth_fold'
    });
    const matBookA = makeMat('mat_book_cover_a', 'primary_surface', {
        color: pal.bookA, roughness: 0.62, metalness: 0.02, microKind: 'leather'
    });
    const matBookB = makeMat('mat_book_cover_b', 'primary_surface', {
        color: pal.bookB, roughness: 0.64, metalness: 0.02, microKind: 'leather'
    });
    const matBookC = makeMat('mat_book_cover_c', 'primary_surface', {
        color: pal.bookC, roughness: 0.66, metalness: 0.02, microKind: 'leather'
    });
    const matPages = makeMat('mat_book_pages', 'secondary_trim', {
        color: '#F5ECD8', roughness: 0.88, metalness: 0.0
    });
    const matLampShade = makeMat('mat_lamp_shade', 'glass_clear', {
        color: pal.shade, roughness: 0.14, metalness: 0.08,
        transparent: true, opacity: 0.84, depthWrite: false,
        emissive: pal.shade, emissiveIntensity: nightMode ? 0.32 : 0.04,
        dayEmissive: pal.shade, dayEmissiveIntensity: 0.04,
        nightEmissive: pal.shade, nightEmissiveIntensity: 0.32
    });
    const matGlow = makeMat('mat_desk_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const matPlaqueDecal = makeCanvasDecal('mat_return_plaque_decal', (ctx, w, h) => {
        ctx.fillStyle = '#1E352B';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#DFAC4E';
        ctx.lineWidth = Math.max(6, Math.round(h * 0.05));
        ctx.strokeRect(14, 14, w - 28, h - 28);
        ctx.fillStyle = '#F7E7B8';
        ctx.font = `bold ${Math.round(h * 0.30)}px Georgia, serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('BOOK RETURN', w * 0.5, h * 0.38, w * 0.82);
        ctx.fillStyle = '#DFAC4E';
        ctx.font = `bold ${Math.round(h * 0.16)}px sans-serif`;
        ctx.fillText('DROP & CHECK-IN DESK', w * 0.5, h * 0.70, w * 0.80);
    }, { width: 512, height: 192, roughness: 0.32, metalness: 0.22, transparent: false });

    const matScreenDecal = makeCanvasDecal('mat_terminal_screen_decal', (ctx, w, h) => {
        ctx.fillStyle = '#10212B';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#1D5B4C';
        ctx.fillRect(0, 0, w, Math.round(h * 0.22));
        ctx.fillStyle = '#EAF7F2';
        ctx.font = `bold ${Math.round(h * 0.11)}px sans-serif`;
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillText('LIBRARY RETURN KIOSK', w * 0.06, h * 0.11, w * 0.88);
        ctx.fillStyle = '#56D39A';
        ctx.font = `bold ${Math.round(h * 0.14)}px monospace`;
        ctx.fillText('RETURN OK', w * 0.06, h * 0.40, w * 0.55);
        ctx.fillStyle = '#C9E2EC';
        ctx.font = `${Math.round(h * 0.09)}px monospace`;
        ctx.fillText('ITEMS SCANNED: 03', w * 0.06, h * 0.58, w * 0.62);
        ctx.fillText('RECEIPT: READY', w * 0.06, h * 0.72, w * 0.62);
        ctx.fillStyle = '#FF9E2C';
        ctx.fillRect(w * 0.06, h * 0.84, w * 0.62, h * 0.06);
        for (let i = 0; i < 8; i++) {
            ctx.fillStyle = i % 2 === 0 ? '#E6F1F5' : '#56D39A';
            ctx.fillRect(w * (0.74 + i * 0.025), h * 0.35, w * 0.014, h * 0.42);
        }
    }, {
        width: 512, height: 320, roughness: 0.16, metalness: 0.08, transparent: false,
        dayEmissive: '#3C7872', dayEmissiveIntensity: 0.18,
        nightEmissive: '#56D39A', nightEmissiveIntensity: 0.55
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.oak_emerald;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_desk_wood) matByName.mat_desk_wood.color.set(p.wood);
        if (matByName.mat_desk_wood_dark) matByName.mat_desk_wood_dark.color.set(p.woodDark);
        if (matByName.mat_desk_brass) matByName.mat_desk_brass.color.set(p.brass);
        if (matByName.mat_desk_steel) matByName.mat_desk_steel.color.set(p.steel);
        if (matByName.mat_desk_felt) matByName.mat_desk_felt.color.set(p.felt);
        if (matByName.mat_book_cover_a) matByName.mat_book_cover_a.color.set(p.bookA);
        if (matByName.mat_book_cover_b) matByName.mat_book_cover_b.color.set(p.bookB);
        if (matByName.mat_book_cover_c) matByName.mat_book_cover_c.color.set(p.bookC);
        if (matByName.mat_lamp_shade) {
            matByName.mat_lamp_shade.color.set(p.shade);
            setDayEmissive(matByName.mat_lamp_shade, p.shade, 0.04);
            setNightEmissive(matByName.mat_lamp_shade, p.shade, 0.32);
        }
        if (matByName.mat_desk_glow) {
            matByName.mat_desk_glow.color.set(g);
            setDayEmissive(matByName.mat_desk_glow, g, 0.22);
            setNightEmissive(matByName.mat_desk_glow, g, 1.45);
        }
    });

    const deskBodyGroup = makeGroup('desk_body_group');
    animGroup.add(deskBodyGroup);

    // 1. Recessed Toe-Kick Plinth & Brass Kickplate
    const plinth = markNamedPart(makeMesh('desk_plinth', makeRoundedBox(L.deskW - 0.08 * S, L.plinthH, L.bodyD - 0.06 * S, 0.010 * S, 2, L.smooth), matWoodDark));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    const kickplate = makeMesh('desk_kickplate_front', makeRoundedBox(L.deskW - 0.12 * S, L.plinthH * 0.72, 0.014 * S, 0.004 * S, 1, 2.5), matBrass);
    kickplate.position.set(0, L.plinthH * 0.42, (L.bodyD - 0.06 * S) * 0.5 + 0.004 * S);
    deskBodyGroup.add(plinth, kickplate);

    const bodyMidY = L.plinthH + L.bodyH * 0.5;
    const bodyFrontZ = L.bodyD * 0.5;
    const bodyRearZ = -L.bodyD * 0.5;
    const rightBayCenterX = L.deskW * 0.5 - L.returnBayW * 0.5 - 0.03 * S;
    const leftBayW = L.deskW - L.returnBayW - 0.06 * S;
    const leftBayCenterX = -L.deskW * 0.5 + leftBayW * 0.5 + 0.03 * S;

    // 2. Main Desk Carcass: Right Return Pedestal (+X) + Left Wainscoted Patron Panel & Knee-Well (-X)
    const rightPedestalRear = makeMesh('return_pedestal_shell', makeRecessedPanel(L.returnBayW, L.bodyH, L.bodyD, 0.036 * S, 0.22 * S, 0.008 * S, { face: '-z' }), matWood);
    rightPedestalRear.position.set(rightBayCenterX, bodyMidY, 0);
    deskBodyGroup.add(rightPedestalRear);

    const innerShelf = makeMesh('rear_cabinet_shelf', makeRoundedBox(L.returnBayW - 0.09 * S, 0.024 * S, 0.19 * S, 0.005 * S, 1, 2.5), matWoodDark);
    innerShelf.position.set(rightBayCenterX, bodyMidY, bodyRearZ + 0.115 * S);
    deskBodyGroup.add(innerShelf);

    const leftFrontWallThick = 0.075 * S;
    const leftFrontPanel = markNamedPart(makeMesh('desk_front_wainscot', makeRecessedPanel(leftBayW, L.bodyH, leftFrontWallThick, 0.055 * S, 0.028 * S, 0.008 * S, { face: '+z' }), matWood));
    leftFrontPanel.position.set(leftBayCenterX, bodyMidY, bodyFrontZ - leftFrontWallThick * 0.5);
    deskBodyGroup.add(leftFrontPanel);

    const leftSideWall = makeMesh('desk_side_panel_r', makeRecessedPanel(0.056 * S, L.bodyH, L.bodyD, 0.045 * S, 0.022 * S, 0.007 * S, { face: '-x' }), matWood);
    leftSideWall.position.set(-L.deskW * 0.5 + 0.03 * S + 0.028 * S, bodyMidY, 0);
    const rightSideTrim = makeMesh('desk_side_panel_l', makeRecessedPanel(0.044 * S, L.bodyH, L.bodyD - 0.04 * S, 0.042 * S, 0.018 * S, 0.007 * S, { face: '+x' }), matWoodDark);
    rightSideTrim.position.set(L.deskW * 0.5 - 0.018 * S, bodyMidY, 0);
    deskBodyGroup.add(leftSideWall, rightSideTrim);

    // Sculpted Corner Pilasters (continuous from plinth to tabletop)
    const pilasterGeo = makeLatheProfile([
        [0, 0], [0.026 * S, 0], [0.028 * S, 0.04 * S], [0.021 * S, 0.08 * S],
        [0.021 * S, L.bodyH - 0.07 * S], [0.028 * S, L.bodyH - 0.03 * S], [0.026 * S, L.bodyH], [0, L.bodyH]
    ], 10);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const pil = makeMesh(`desk_pilaster_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, pilasterGeo, matWoodDark);
            pil.position.set(sx * (L.deskW * 0.5 - 0.032 * S), L.plinthH, sz * (L.bodyD * 0.5 - 0.024 * S));
            deskBodyGroup.add(pil);
        }
    }
    pilasterGeo.dispose();

    // 3. Front Brass "BOOK RETURN" Plaque (strictly proud of wainscoting via mountOnBounds + mountSurfaceDecal)
    const plaqueW = Math.min(0.46 * S, leftBayW * 0.72);
    const plaqueH = 0.16 * S;
    const plaqueFrame = markNamedPart(makeMesh('front_return_plaque', bakeConvexEdgeHighlight(makeRoundedBox(plaqueW, plaqueH, 0.018 * S, 0.005 * S, 2, 2.5)), matBrass));
    mountOnBounds(plaqueFrame, leftFrontPanel, '+z', -0.004 * S, [0, 0.12 * S, 0], deskBodyGroup);
    mountSurfaceDecal('decal_return_plaque', plaqueFrame, matPlaqueDecal, [plaqueW * 0.90, plaqueH * 0.82], {
        face: '+z', surfaceOffset: 0.0045
    });

    // 4. Patron-Side Recessed Book-Drop Chute & Hinged Brass Flap (+X upper front)
    const chuteY = L.plinthH + L.bodyH - L.chuteH * 0.5 - 0.06 * S;
    const chuteAlcove = markNamedPart(makeMesh('book_chute_alcove', makeRecessedPanel(L.chuteW + 0.06 * S, L.chuteH + 0.05 * S, 0.16 * S, 0.028 * S, 0.125 * S, 0.007 * S, { face: '+z' }), matWoodDark));
    chuteAlcove.position.set(rightBayCenterX, chuteY, bodyFrontZ - 0.068 * S);
    const chuteBezel = makeMesh('book_chute_bezel', bakeConvexEdgeHighlight(makeRecessedPanel(L.chuteW + 0.04 * S, L.chuteH + 0.035 * S, 0.026 * S, 0.022 * S, 0.020 * S, 0.005 * S, { face: '+z', omitBack: true })), matBrass);
    chuteBezel.position.set(rightBayCenterX, chuteY, bodyFrontZ + 0.012 * S);
    deskBodyGroup.add(chuteAlcove, chuteBezel);

    const flapPivot = markNamedPart(mountPivotAtLocal('flap_return_pivot', animGroup, [rightBayCenterX, chuteY + L.chuteH * 0.44, bodyFrontZ + 0.008 * S], {
        role: 'chute_flap', kind: 'rigid_pivot', axes: ['x'],
        limitsDeg: { x: [0, 52] }, defaultOpenRatio: openAmount
    }));
    const flapOff = makeOffsetGroup(flapPivot, 'flap_return_offset', { rot: [openAmount * (46 * Math.PI / 180), 0, 0] });
    const flapMesh = markNamedPart(makeMesh('book_chute_flap', bakeConvexEdgeHighlight(makeRoundedBox(L.chuteW - 0.016 * S, L.chuteH * 0.84, 0.014 * S, 0.004 * S, 2, 2.5)), matBrass));
    flapMesh.position.set(0, -L.chuteH * 0.44, 0);
    const flapGrip = makeMesh('book_chute_flap_bar', makeRoundedBox(L.chuteW * 0.55, 0.016 * S, 0.016 * S, 0.004 * S, 1, 2.5), matSteel);
    flapGrip.position.set(0, -L.chuteH * 0.72, 0.009 * S);
    flapOff.add(flapMesh, flapGrip);

    // 5. Pull-Out Book Return Bin Drawer (prismatic_slide, +X lower front)
    const drawerY = L.plinthH + L.drawerH * 0.5 + 0.045 * S;
    const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_return_pivot', animGroup, [rightBayCenterX, drawerY, bodyFrontZ + 0.010 * S], {
        role: 'drawer_slide', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [0, L.drawerStroke] }, defaultOpenRatio: openAmount
    }));
    const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_return_offset', { pos: [0, 0, openAmount * L.drawerStroke] });
    const drawerBox = markNamedPart(makeMesh('return_bin_box', makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.022 * S, L.drawerH * 0.80, 0.006 * S, { upAxis: '+y' }), matWood));
    drawerBox.position.set(0, 0, -L.drawerD * 0.5 - 0.006 * S);
    const binFelt = makeMesh('return_bin_felt', makeRoundedBox(L.drawerW - 0.056 * S, 0.014 * S, L.drawerD - 0.056 * S, 0.004 * S, 1, 2.5), matFelt);
    binFelt.position.set(0, -L.drawerH * 0.34, -L.drawerD * 0.5 - 0.006 * S);
    const drawerFront = makeMesh('return_bin_front', bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.024 * S, L.drawerH + 0.018 * S, 0.026 * S, 0.008 * S, 2, 2.5)), matWood);
    drawerFront.position.set(0, 0, 0.006 * S);
    const drawerPull = makeMesh('return_bin_pull', bakeConvexEdgeHighlight(makeRoundedBox(0.13 * S, 0.024 * S, 0.024 * S, 0.006 * S, 1, 2.5)), matBrass);
    drawerPull.position.set(0, 0.055 * S, 0.026 * S);
    const drawerCardFrame = makeMesh('return_bin_card_holder', makeRoundedBox(0.11 * S, 0.056 * S, 0.010 * S, 0.003 * S, 1, 2.5), matBrass);
    drawerCardFrame.position.set(0, -0.035 * S, 0.021 * S);
    drawerOff.add(drawerBox, binFelt, drawerFront, drawerPull, drawerCardFrame);

    // Returned books nestled inside the sliding bin
    const binBook1 = makeMesh('bin_book_1', makeRoundedBox(0.16 * S, 0.034 * S, 0.22 * S, 0.005 * S, 1, 2.4), matBookA);
    binBook1.position.set(-0.04 * S, -L.drawerH * 0.25, -L.drawerD * 0.46);
    binBook1.rotation.y = (rand() - 0.5) * 0.16;
    const binBook2 = makeMesh('bin_book_2', makeRoundedBox(0.15 * S, 0.030 * S, 0.20 * S, 0.005 * S, 1, 2.4), matBookB);
    binBook2.position.set(0.03 * S, -L.drawerH * 0.14, -L.drawerD * 0.48);
    binBook2.rotation.y = (rand() - 0.5) * 0.20;
    drawerOff.add(binBook1, binBook2);

    // 6. Rear Librarian Side (-Z): Outward-Swinging Service Door, Cable Tray & Louvered Vent
    const rearDoorW = L.returnBayW - 0.08 * S;
    const rearDoorH = L.bodyH - 0.08 * S;
    const doorHingeX = rightBayCenterX + rearDoorW * 0.5;
    const doorLPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', animGroup, [doorHingeX, bodyMidY, bodyRearZ - 0.008 * S], {
        role: 'service_door', kind: 'rigid_pivot', axes: ['y'],
        limitsDeg: { y: [-105, 0] }, defaultOpenRatio: openAmount
    }));
    const doorLOff = makeOffsetGroup(doorLPivot, 'door_l_offset', { rot: [0, -openAmount * (88 * Math.PI / 180), 0] });
    const rearDoorMesh = markNamedPart(makeMesh('rear_service_door', makeRecessedPanel(rearDoorW, rearDoorH, 0.026 * S, 0.042 * S, 0.012 * S, 0.005 * S, { face: '-z' }), matWood));
    rearDoorMesh.position.set(-rearDoorW * 0.5, 0, -0.013 * S);
    const rearDoorHandle = makeMesh('rear_service_door_handle', makeRoundedBox(0.020 * S, 0.11 * S, 0.024 * S, 0.005 * S, 1, 2.5), matBrass);
    rearDoorHandle.position.set(-rearDoorW + 0.045 * S, 0.04 * S, -0.032 * S);
    doorLOff.add(rearDoorMesh, rearDoorHandle);

    // Rear knee-well apron, cable routing tray & louvered modesty panel on -X librarian side
    const rearModesty = makeMesh('rear_modesty_panel', makeRecessedPanel(leftBayW - 0.08 * S, L.bodyH * 0.44, 0.032 * S, 0.028 * S, 0.014 * S, 0.005 * S, { face: '-z' }), matWoodDark);
    rearModesty.position.set(leftBayCenterX, L.plinthH + L.bodyH * 0.72, bodyFrontZ - leftFrontWallThick - 0.020 * S);
    const cableTray = markNamedPart(makeMesh('rear_cable_tray', makeRecessedPanel(leftBayW * 0.72, 0.085 * S, 0.095 * S, 0.012 * S, 0.068 * S, 0.005 * S, { upAxis: '+y' }), matSteel));
    cableTray.position.set(leftBayCenterX, L.deskH - L.topThick - 0.085 * S, -0.08 * S);
    deskBodyGroup.add(rearModesty, cableTray);

    // 7. Thick Beveled Tabletop, Desk Blotter & Cable Grommet
    const tabletop = markNamedPart(makeMesh('desk_tabletop', bakeConvexEdgeHighlight(makeRoundedBox(L.deskW, L.topThick, L.deskD, 0.018 * S, 2, L.smooth)), matWood));
    tabletop.position.set(0, L.deskH - L.topThick * 0.5, 0);
    const blotter = makeMesh('desk_felt_blotter', makeRoundedBox(leftBayW * 0.68, 0.009 * S, L.deskD * 0.46, 0.004 * S, 1, 2.6), matFelt);
    blotter.position.set(leftBayCenterX, L.deskH + 0.0045 * S, -0.05 * S);
    const grommetGeo = makeLatheProfile([[0, 0], [0.028 * S, 0], [0.028 * S, 0.008 * S], [0.018 * S, 0.008 * S], [0.018 * S, 0.002 * S], [0, 0.002 * S]], 12);
    const grommet = makeMesh('desk_cable_grommet', grommetGeo, matBrass);
    grommet.position.set(leftBayCenterX + leftBayW * 0.24, L.deskH + 0.001 * S, -L.deskD * 0.30);
    deskBodyGroup.add(tabletop, blotter, grommet);
    grommetGeo.dispose();

    // 8. Upper Transaction Hutch, Banker's Lamp, Return Terminal & Returned Book Stack (structure knob)
    const hutchGroup = makeGroup('desk_hutch_group');
    animGroup.add(hutchGroup);
    if (hasReturnHutch) {
        const hutchW = L.deskW * 0.78;
        const hutchZ = L.deskD * 0.5 - L.hutchD * 0.5 - 0.02 * S;
        const hutchTopY = L.deskH + L.hutchH;

        for (const sgn of [-1, 1]) {
            const riser = makeMesh(`hutch_riser_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.044 * S, L.hutchH, L.hutchD - 0.03 * S, 0.010 * S, 2, L.smooth), matWoodDark);
            riser.position.set(sgn * (hutchW * 0.5 - 0.045 * S), L.deskH + L.hutchH * 0.5 - 0.008 * S, hutchZ);
            hutchGroup.add(riser);
        }
        const hutchFrontApron = makeMesh('hutch_front_screen', makeRecessedPanel(hutchW - 0.10 * S, L.hutchH * 0.56, 0.028 * S, 0.022 * S, 0.012 * S, 0.005 * S, { face: '+z' }), matWood);
        hutchFrontApron.position.set(0, L.deskH + L.hutchH * 0.68, hutchZ + L.hutchD * 0.5 - 0.032 * S);
        const hutchTop = markNamedPart(makeMesh('hutch_counter_top', bakeConvexEdgeHighlight(makeRoundedBox(hutchW + 0.04 * S, L.hutchTopThick, L.hutchD + 0.02 * S, 0.012 * S, 2, L.smooth)), matWood));
        hutchTop.position.set(0, hutchTopY, hutchZ);
        hutchGroup.add(hutchFrontApron, hutchTop);

        // Brass stanchion guard rail along upper hutch edge
        const railY = hutchTopY + L.hutchTopThick * 0.5 + 0.046 * S;
        const railZ = hutchZ + L.hutchD * 0.42;
        makeStrutBetween('hutch_rail_bar', [-hutchW * 0.42, railY, railZ], [hutchW * 0.42, railY, railZ], 0.009 * S, matBrass, { parent: hutchGroup, embed: 0.006 * S });
        for (const px of [-hutchW * 0.40, 0, hutchW * 0.40]) {
            makeStrutBetween(`hutch_rail_post_${px < 0 ? 'r' : px > 0 ? 'l' : 'c'}`, [px, hutchTopY + L.hutchTopThick * 0.35, railZ], [px, railY + 0.004 * S, railZ], 0.008 * S, matBrass, { parent: hutchGroup, embed: 0.008 * S });
        }

        // Classic Banker's Desk Lamp (-X side of tabletop)
        const lampX = leftBayCenterX - leftBayW * 0.24;
        const lampZ = -0.10 * S;
        const lampBaseGeo = makeLatheProfile([[0, 0], [0.068 * S, 0], [0.064 * S, 0.018 * S], [0.036 * S, 0.034 * S], [0.016 * S, 0.042 * S], [0, 0.042 * S]], 12);
        const lampBase = markNamedPart(makeMesh('bankers_lamp_base', lampBaseGeo, matBrass));
        lampBase.position.set(lampX, L.deskH - 0.004 * S, lampZ);
        hutchGroup.add(lampBase);
        lampBaseGeo.dispose();
        makeStrutBetween('bankers_lamp_stem', [lampX, L.deskH + 0.032 * S, lampZ], [lampX + 0.015 * S, L.deskH + 0.28 * S, lampZ - 0.01 * S], 0.010 * S, matBrass, { parent: hutchGroup });
        const lampShade = makeMesh('bankers_lamp_shade', makeRoundedBox(0.18 * S, 0.072 * S, 0.11 * S, 0.022 * S, 2, 2.2), matLampShade);
        lampShade.position.set(lampX + 0.02 * S, L.deskH + 0.295 * S, lampZ - 0.01 * S);
        lampShade.rotation.x = 0.22;
        const lampBulb = makeMesh('bankers_lamp_bulb', new THREE.SphereGeometry(0.024 * S, 8, 6), matGlow, false);
        lampBulb.position.set(lampX + 0.02 * S, L.deskH + 0.278 * S, lampZ - 0.01 * S);
        hutchGroup.add(lampShade, lampBulb);

        // Self-Check / Return Terminal Monitor (+X side of tabletop, angled toward librarian -Z/+X)
        const termX = rightBayCenterX;
        const termZ = -0.12 * S;
        const termBase = makeMesh('terminal_stand_base', makeRoundedBox(0.15 * S, 0.018 * S, 0.13 * S, 0.006 * S, 2, 2.5), matSteel);
        termBase.position.set(termX, L.deskH + 0.009 * S, termZ);
        makeStrutBetween('terminal_stand_neck', [termX, L.deskH + 0.014 * S, termZ], [termX, L.deskH + 0.15 * S, termZ + 0.015 * S], 0.014 * S, matSteel, { parent: hutchGroup });
        const termHousing = markNamedPart(makeMesh('return_terminal_housing', bakeConvexEdgeHighlight(makeRoundedBox(0.28 * S, 0.19 * S, 0.034 * S, 0.010 * S, 2, 2.4)), matSteel));
        termHousing.position.set(termX, L.deskH + 0.19 * S, termZ + 0.01 * S);
        termHousing.rotation.set(-0.22, Math.PI - 0.26, 0);
        hutchGroup.add(termBase, termHousing);
        mountSurfaceDecal('decal_terminal_screen', termHousing, matScreenDecal, [0.24 * S, 0.15 * S], {
            face: '+z', surfaceOffset: 0.0045
        });

        // Stacked Returned Books on the Hutch Counter (+X)
        const bookMats = [matBookA, matBookB, matBookC];
        let stackY = hutchTopY + L.hutchTopThick * 0.5;
        for (let i = 0; i < 3; i++) {
            const bW = (0.19 - i * 0.012) * S;
            const bH = 0.032 * S;
            const bD = (0.145 - i * 0.008) * S;
            const bx = hutchW * 0.28 + (rand() - 0.5) * 0.012 * S;
            const bz = hutchZ - 0.01 * S;
            const yaw = (rand() - 0.5) * 0.18;
            const cover = makeMesh(`returned_book_${i + 1}`, makeRoundedBox(bW, bH, bD, 0.005 * S, 1, 2.4), bookMats[i]);
            cover.position.set(bx, stackY + bH * 0.5 - 0.002 * S, bz);
            cover.rotation.y = yaw;
            const pages = makeMesh(`returned_book_pages_${i + 1}`, makeRoundedBox(bW - 0.014 * S, bH - 0.008 * S, bD - 0.010 * S, 0.002 * S, 1, 2.5), matPages);
            pages.position.set(bx + Math.cos(yaw) * 0.006 * S, stackY + bH * 0.5 - 0.002 * S, bz - Math.sin(yaw) * 0.006 * S);
            pages.rotation.y = yaw;
            hutchGroup.add(cover, pages);
            stackY += bH - 0.002 * S;
        }
    }

    // 9. Sockets & Analytical Colliders
    addSocket('tabletop_center', animGroup, [0, L.deskH, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup', 'tome'] });
    addSocket('slot_1', animGroup, [leftBayCenterX, L.deskH, -0.05 * S], [0, 0, 0], { accepts: ['prop_small', 'tome', 'pickup'] });
    addSocket('interior_socket', drawerOff, [0, -0.04 * S, -L.drawerD * 0.45], [0, 0, 0], { accepts: ['pickup', 'prop_small', 'tome'] });
    addSocket('top_stack', animGroup, hasReturnHutch ? [-L.deskW * 0.16, L.deskH + L.hutchH + L.hutchTopThick * 0.5, L.deskD * 0.5 - L.hutchD * 0.5 - 0.02 * S] : [rightBayCenterX, L.deskH, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup', 'tome'] });

    addAutoCollider(deskBodyGroup, { name: 'col_desk_body', type: 'box', parentNode: animGroup, layer: 'prop' });
    if (hasReturnHutch) {
        addAutoCollider(hutchGroup, { name: 'col_desk_hutch', type: 'box', parentNode: animGroup, layer: 'prop' });
    }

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