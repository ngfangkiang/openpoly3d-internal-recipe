// Asset: library_checkout_desk | Pack: school_campus | OpenPoly3D V1.0 Recipe
// Two-tier library checkout counter with hinged book-return flap, sliding rear drawer,
// outward-swinging rear return-bin door, checkout terminal, and banker's lamp.

export const meta = {
    id: 'library_checkout_desk',
    name: 'Library Checkout Desk',
    pack: 'school_campus',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.25, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['checkout_counter', 'book_return_slot', 'openable_drawer', 'surface_placement'],
    sceneTags: ['library', 'checkout', 'desk', 'counter', 'school', 'campus', 'books', 'furniture', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'heritage_oak', options: ['heritage_oak', 'campus_walnut', 'modern_maple'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        widthSpan: { type: 'number', group: 'proportion', default: 1.85, min: 1.55, max: 2.20, step: 0.05 },
        hasTerminalAndLamp: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Heritage Oak Counter', values: { colorway: 'heritage_oak', accentColor: '', widthSpan: 1.85, hasTerminalAndLamp: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Maple Desk', values: { colorway: 'modern_maple', accentColor: '', widthSpan: 1.55, hasTerminalAndLamp: false, openAmount: 0.0, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Grand Walnut Open', values: { colorway: 'campus_walnut', accentColor: '', widthSpan: 2.20, hasTerminalAndLamp: true, openAmount: 0.8, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Evening Study Shift', values: { colorway: 'heritage_oak', accentColor: '#FF9E2C', widthSpan: 1.95, hasTerminalAndLamp: true, openAmount: 0.4, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Clean Circulation Desk', values: { colorway: 'campus_walnut', accentColor: '#00E5FF', widthSpan: 1.75, hasTerminalAndLamp: false, openAmount: 0.3, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['campus_study_carrel', 'library_book_cart', 'oak_reading_table', 'campus_bookshelf_tall'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, rand, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, mountOnBounds,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeBeveledExtrude, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart,
        addSocket, addCollider, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['heritage_oak', 'campus_walnut', 'modern_maple'], 'heritage_oak');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const widthSpan = clamp(options.widthSpan, 1.55, 2.20, 1.85);
    const hasTerminalAndLamp = options.hasTerminalAndLamp !== undefined ? Boolean(options.hasTerminalAndLamp) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, widthSpan, hasTerminalAndLamp, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        heritage_oak: { wood: '#9A6B3E', woodDark: '#6A4424', top: '#7C512D', brass: '#D4A24C', metal: '#363D46', pad: '#2E5A46', glass: '#1E8A58', glow: '#FF9E2C', uiBg: '#16302B' },
        campus_walnut: { wood: '#6F482A', woodDark: '#472C19', top: '#5B3920', brass: '#C99B49', metal: '#2D323A', pad: '#7D2E38', glass: '#207C5B', glow: '#FFB84D', uiBg: '#1D2838' },
        modern_maple: { wood: '#CFA97A', woodDark: '#9A754A', top: '#B99264', brass: '#B8C4D0', metal: '#434B56', pad: '#2F5E8E', glass: '#2B8E9C', glow: '#00E5FF', uiBg: '#16283B' }
    };
    const pal = PALETTES[colorway] || PALETTES.heritage_oak;
    const glowHex = resolveHex(accentColor, pal.glow);
    const smooth = clamp(roleProfile.smoothness, 2.25, 2.60, 2.45);

    const deskW = widthSpan * S;
    const deskD = 0.82 * S;
    const plinthH = 0.09 * S;
    const workH = 0.76 * S;
    const counterH = 1.04 * S;
    const topThick = 0.048 * S;
    const ledgeD = 0.34 * S;
    const bodyH = counterH - plinthH - topThick;
    const pedestalW = clamp(deskW * 0.28, 0.42 * S, 0.56 * S, 0.50 * S);
    const pedestalX = deskW * 0.5 - pedestalW * 0.5 - 0.04 * S;
    const frontWallZ = deskD * 0.5 - 0.055 * S;
    const rearWallZ = -deskD * 0.5 + 0.045 * S;
    const drawerH = 0.145 * S;
    const drawerW = pedestalW - 0.07 * S;
    const drawerD = 0.44 * S;
    const drawerStroke = 0.28 * S;
    const cabinetH = workH - plinthH - topThick - 0.04 * S;
    const doorW = pedestalW - 0.06 * S;
    const doorH = cabinetH - 0.04 * S;
    const bayW = (deskW - 0.24 * S) / 3;
    const bayH = bodyH - 0.11 * S;
    const plaqueW = Math.min(bayW * 0.84, 0.48 * S);
    const plaqueH = 0.13 * S;
    const slotW = Math.min(bayW * 0.68, 0.34 * S);
    const slotH = 0.095 * S;
    const monW = 0.38 * S;
    const monH = 0.24 * S;

    const L = strictLayout({
        S, deskW, deskD, plinthH, workH, counterH, topThick, ledgeD, bodyH,
        pedestalW, pedestalX, frontWallZ, rearWallZ,
        drawerH, drawerW, drawerD, drawerStroke,
        cabinetH, doorW, doorH, bayW, bayH,
        plaqueW, plaqueH, slotW, slotH, monW, monH,
        ledgeZ: deskD * 0.5 - ledgeD * 0.5 + 0.025 * S
    });

    const matWood = makeMat('mat_desk_wood', 'wood_natural', { color: pal.wood, roughness: 0.72, metalness: 0.02 });
    const matWoodDark = makeMat('mat_desk_wood_dark', 'wood_natural', { color: pal.woodDark, roughness: 0.76, metalness: 0.02 });
    const matTop = makeMat('mat_desk_top', 'wood_natural', { color: pal.top, roughness: 0.62, metalness: 0.03 });
    const matBrass = makeMat('mat_desk_brass', 'metal_hardware', { color: pal.brass, roughness: 0.25, metalness: 0.56, hdrMetalness: 0.90 });
    const matMetal = makeMat('mat_desk_metal', 'metal_hardware', { color: pal.metal, roughness: 0.36, metalness: 0.50, hdrMetalness: 0.82 });
    const matPad = makeMat('mat_desk_pad', 'secondary_trim', { color: pal.pad, roughness: 0.84, metalness: 0.02, microKind: 'leather' });
    const matEmerald = makeMat('mat_banker_glass', 'glass_clear', { color: pal.glass, roughness: 0.12, metalness: 0.14, transparent: true, opacity: 0.84, depthWrite: false });
    const matBookRed = makeMat('mat_book_red', 'cloth_accent', { color: '#B83A44', roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold' });
    const matBookBlue = makeMat('mat_book_blue', 'cloth_accent', { color: '#2F5FA8', roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold' });
    const matBookGold = makeMat('mat_book_gold', 'cloth_accent', { color: '#C68A32', roughness: 0.80, metalness: 0.03, microKind: 'leather' });
    const matPaper = makeMat('mat_paper', 'primary_surface', { color: '#F3EAD8', roughness: 0.88, metalness: 0.0 });
    const matGlow = makeMat('mat_desk_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22, nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const matSignDecal = makeCanvasDecal('mat_checkout_sign', (ctx, w, h) => {
        ctx.fillStyle = '#241B14';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#E0B45A';
        ctx.lineWidth = 8;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = '#F7E7C4';
        ctx.font = 'bold 44px Georgia, serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('CHECKOUT', w * 0.5, h * 0.36, w - 48);
        ctx.fillStyle = '#D4A24C';
        ctx.font = '600 24px sans-serif';
        ctx.fillText('BOOKS & RETURNS', w * 0.5, h * 0.70, w - 48);
    }, { width: 512, height: 192, roughness: 0.42, metalness: 0.22 });

    const matReturnDecal = makeCanvasDecal('mat_return_label', (ctx, w, h) => {
        ctx.fillStyle = '#241B14';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 6;
        ctx.strokeRect(6, 6, w - 12, h - 12);
        ctx.fillStyle = '#F5E5C0';
        ctx.font = 'bold 34px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('BOOK RETURN', w * 0.5, h * 0.52, w - 28);
    }, { width: 320, height: 96, roughness: 0.44, metalness: 0.20 });

    const matScreenDecal = makeCanvasDecal('mat_terminal_screen', (ctx, w, h) => {
        ctx.fillStyle = pal.uiBg;
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#244A42';
        ctx.fillRect(0, 0, w, 54);
        ctx.fillStyle = '#EAF7F0';
        ctx.font = 'bold 24px monospace';
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillText('CAMPUS LIBRARY POS v4.2', 20, 28, w - 40);
        ctx.fillStyle = '#3BD6A6';
        ctx.fillRect(24, 78, w - 48, 34);
        ctx.fillStyle = '#10241F';
        ctx.font = 'bold 18px monospace';
        ctx.fillText('STATUS: READY TO SCAN ISBN', 36, 96, w - 72);
        ctx.fillStyle = '#D8EFE8';
        ctx.font = '18px monospace';
        ctx.fillText('978-0-14-312774  CHECKED OUT', 26, 146, w - 52);
        ctx.fillText('978-0-30-747427  RETURNED OK', 26, 182, w - 52);
        ctx.fillText('978-0-06-231609  DUE 14 DAYS', 26, 218, w - 52);
        ctx.fillStyle = '#FF9E2C';
        ctx.fillRect(24, 254, 160, 38);
        ctx.fillStyle = '#1C140C';
        ctx.font = 'bold 18px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('ISSUE SLIP', 104, 274, 140);
    }, {
        width: 512, height: 320, transparent: false, roughness: 0.16, metalness: 0.08,
        emissive: '#38B89A', emissiveIntensity: nightMode ? 0.72 : 0.24,
        dayEmissive: '#38B89A', dayEmissiveIntensity: 0.24, nightEmissive: '#4CE0BA', nightEmissiveIntensity: 0.72
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.heritage_oak;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_desk_wood) matByName.mat_desk_wood.color.set(p.wood);
        if (matByName.mat_desk_wood_dark) matByName.mat_desk_wood_dark.color.set(p.woodDark);
        if (matByName.mat_desk_top) matByName.mat_desk_top.color.set(p.top);
        if (matByName.mat_desk_brass) matByName.mat_desk_brass.color.set(p.brass);
        if (matByName.mat_desk_metal) matByName.mat_desk_metal.color.set(p.metal);
        if (matByName.mat_desk_pad) matByName.mat_desk_pad.color.set(p.pad);
        if (matByName.mat_banker_glass) matByName.mat_banker_glass.color.set(p.glass);
        if (matByName.mat_desk_glow) {
            matByName.mat_desk_glow.color.set(g);
            setDayEmissive(matByName.mat_desk_glow, g, 0.22);
            setNightEmissive(matByName.mat_desk_glow, g, 1.55);
        }
    });

    // 1. Continuous Grounded Plinth & Brass Kickplate
    const plinth = markNamedPart(makeMesh('desk_plinth_base', makeRoundedBox(L.deskW - 0.06 * S, L.plinthH, L.deskD - 0.08 * S, 0.012 * S, 2, smooth), matWoodDark));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    const kickplate = makeMesh('desk_front_kickplate', bakeConvexEdgeHighlight(makeRoundedBox(L.deskW - 0.12 * S, L.plinthH * 0.62, 0.014 * S, 0.004 * S, 1, 2.5)), matBrass);
    kickplate.position.set(0, L.plinthH * 0.36, (L.deskD - 0.08 * S) * 0.5 + 0.004 * S);
    animGroup.add(plinth, kickplate);

    // 2. Main Front Wall & Side Panels (Primary Carcass)
    const frontWallCore = markNamedPart(makeMesh('desk_front_wall_core', makeRoundedBox(L.deskW - 0.02 * S, L.bodyH, 0.09 * S, 0.012 * S, 2, smooth), matWood));
    frontWallCore.position.set(0, L.plinthH + L.bodyH * 0.5 - 0.006 * S, L.frontWallZ);
    animGroup.add(frontWallCore);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const sidePanel = markNamedPart(makeMesh(`desk_side_panel_${tag}`, makeRecessedPanel(0.06 * S, L.bodyH, L.deskD - 0.04 * S, 0.055 * S, 0.022 * S, 0.008 * S, { face: sgn > 0 ? '+x' : '-x' }), matWood));
        sidePanel.position.set(sgn * (L.deskW * 0.5 - 0.03 * S), L.plinthH + L.bodyH * 0.5 - 0.006 * S, 0);
        animGroup.add(sidePanel);
    }

    // Front 3-Bay Wainscoting & Pilasters (+Z)
    const bayCenters = [-L.bayW - 0.04 * S, 0, L.bayW + 0.04 * S];
    let centerBayMesh = null;
    for (let i = 0; i < 3; i++) {
        const bx = bayCenters[i];
        const isReturnBay = i === 0;
        const panelH = isReturnBay ? L.bayH * 0.60 : L.bayH;
        const panelY = isReturnBay ? L.plinthH + panelH * 0.5 + 0.04 * S : L.plinthH + L.bodyH * 0.5;
        const bay = makeMesh(`desk_front_bay_${i + 1}`, makeRecessedPanel(L.bayW - 0.02 * S, panelH, 0.032 * S, 0.036 * S, 0.016 * S, 0.006 * S, { face: '+z' }), matWoodDark);
        bay.position.set(bx, panelY, L.frontWallZ + 0.048 * S);
        animGroup.add(bay);
        if (i === 1) centerBayMesh = bay;
    }

    const pilasterXs = [-L.deskW * 0.5 + 0.045 * S, -L.bayW * 0.5 - 0.02 * S, L.bayW * 0.5 + 0.02 * S, L.deskW * 0.5 - 0.045 * S];
    for (let i = 0; i < pilasterXs.length; i++) {
        const pil = makeMesh(`desk_pilaster_${i + 1}`, bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, L.bodyH + 0.01 * S, 0.038 * S, 0.008 * S, 2, 2.5)), matWood);
        pil.position.set(pilasterXs[i], L.plinthH + L.bodyH * 0.5, L.frontWallZ + 0.054 * S);
        const cap = makeMesh(`desk_pilaster_cap_${i + 1}`, makeRoundedBox(0.064 * S, 0.028 * S, 0.048 * S, 0.006 * S, 1, 2.5), matBrass);
        cap.position.set(pilasterXs[i], L.plinthH + L.bodyH - 0.018 * S, L.frontWallZ + 0.056 * S);
        animGroup.add(pil, cap);
    }

    // Center Front Brass Signage Plaque (Mounted strictly proud of wainscoting via mountOnBounds)
    const plaqueFrame = markNamedPart(makeMesh('desk_front_sign_plaque', bakeConvexEdgeHighlight(makeRoundedBox(L.plaqueW, L.plaqueH, 0.022 * S, 0.006 * S, 2, 2.5)), matBrass));
    mountOnBounds(plaqueFrame, centerBayMesh, '+z', 0.002 * S, [0, L.bayH * 0.20, 0], animGroup);
    mountSurfaceDecal('desk_front_sign_decal', plaqueFrame, matSignDecal, [L.plaqueW * 0.90, L.plaqueH * 0.82], { face: '+z', surfaceOffset: 0.0045 });

    // Front Book-Return Chute & Articulated Brass Flap (-X Front Bay, +Z)
    const slotX = bayCenters[0];
    const slotY = L.plinthH + L.bodyH * 0.78;
    const chuteSurround = markNamedPart(makeMesh('book_return_surround', makeRecessedPanel(L.slotW + 0.05 * S, L.slotH + 0.045 * S, 0.065 * S, 0.024 * S, 0.050 * S, 0.006 * S, { face: '+z' }), matBrass));
    chuteSurround.position.set(slotX, slotY, L.frontWallZ + 0.042 * S);
    animGroup.add(chuteSurround);

    const returnLabelPlate = makeMesh('book_return_label_plate', makeRoundedBox(L.slotW * 0.88, 0.042 * S, 0.014 * S, 0.004 * S, 1, 2.5), matBrass);
    returnLabelPlate.position.set(slotX, slotY + L.slotH * 0.5 + 0.052 * S, L.frontWallZ + 0.056 * S);
    animGroup.add(returnLabelPlate);
    mountSurfaceDecal('book_return_label_decal', returnLabelPlate, matReturnDecal, [L.slotW * 0.80, 0.034 * S], { face: '+z', surfaceOffset: 0.0045 });

    const returnFlapPivot = markNamedPart(mountPivotAtLocal('return_flap_pivot', animGroup, [slotX, slotY + L.slotH * 0.45, L.frontWallZ + 0.068 * S], {
        role: 'flap_hinge', kind: 'rigid_pivot', axes: ['x'],
        limitsDeg: { x: [0, 58] }, defaultOpenRatio: openAmount
    }));
    const returnFlapOff = makeOffsetGroup(returnFlapPivot, 'return_flap_offset', { rot: [openAmount * 0.72, 0, 0] });
    const returnFlapLeaf = markNamedPart(makeMesh('book_return_flap', bakeConvexEdgeHighlight(makeRoundedBox(L.slotW - 0.01 * S, L.slotH - 0.01 * S, 0.014 * S, 0.004 * S, 1, 2.5)), matBrass));
    returnFlapLeaf.position.set(0, -(L.slotH - 0.01 * S) * 0.5, 0);
    const flapLip = makeMesh('book_return_flap_lip', makeRoundedBox(L.slotW * 0.55, 0.014 * S, 0.016 * S, 0.004 * S, 1, 2.5), matMetal);
    flapLip.position.set(0, -(L.slotH - 0.025 * S), 0.010 * S);
    returnFlapOff.add(returnFlapLeaf, flapLip);

    // 3. Two-Tier Countertops (Lower Librarian Worktop + Upper Patron Ledge)
    const worktopD = L.deskD - 0.14 * S;
    const worktop = markNamedPart(makeMesh('desk_librarian_worktop', bakeConvexEdgeHighlight(makeRoundedBox(L.deskW - 0.08 * S, L.topThick, worktopD, 0.014 * S, 2, smooth)), matTop));
    worktop.position.set(0, L.workH - L.topThick * 0.5, -0.05 * S);
    const blotterPad = makeMesh('desk_leather_blotter', makeRoundedBox(L.deskW * 0.36, 0.008 * S, 0.34 * S, 0.004 * S, 1, 2.6), matPad);
    blotterPad.position.set(-0.04 * S, L.workH + 0.004 * S, -0.14 * S);
    animGroup.add(worktop, blotterPad);

    const patronLedge = markNamedPart(makeMesh('desk_patron_ledge', bakeConvexEdgeHighlight(makeRoundedBox(L.deskW + 0.05 * S, L.topThick, L.ledgeD, 0.016 * S, 2, smooth)), matTop));
    patronLedge.position.set(0, L.counterH - L.topThick * 0.5, L.ledgeZ);
    const underLedBar = makeMesh('desk_under_ledge_led', makeRoundedBox(L.deskW - 0.22 * S, 0.014 * S, 0.018 * S, 0.005 * S, 1, 2.4), matGlow, false);
    underLedBar.position.set(0, L.counterH - L.topThick - 0.008 * S, L.frontWallZ + 0.082 * S);
    animGroup.add(patronLedge, underLedBar);

    const corbelPts = [[0, 0], [0.095 * S, 0], [0.095 * S, -0.03 * S], [0.045 * S, -0.08 * S], [0.025 * S, -0.14 * S], [0, -0.14 * S]];
    const corbelGeo = makeBeveledExtrude(corbelPts, 0.038 * S, 0.005 * S, { axis: 'x', cornerRadius: 0.008 * S });
    for (const cx of [-L.deskW * 0.38, 0, L.deskW * 0.38]) {
        const corbel = makeMesh(`desk_ledge_corbel_${cx < 0 ? 'r' : (cx > 0 ? 'l' : 'c')}`, corbelGeo, matWoodDark);
        corbel.position.set(cx, L.counterH - L.topThick + 0.004 * S, L.frontWallZ + 0.036 * S);
        animGroup.add(corbel);
    }
    corbelGeo.dispose();

    // 4. Rear Librarian Workstation (-Z): Left Pedestal (Sliding Drawer + Cubby), Center Knee-Space, Right Return Cabinet (Outward Door)
    const leftPedestal = markNamedPart(makeMesh('desk_pedestal_l', makeRecessedPanel(L.pedestalW, L.cabinetH, L.deskD - 0.18 * S, 0.034 * S, 0.36 * S, 0.006 * S, { face: '-z' }), matWood));
    leftPedestal.position.set(L.pedestalX, L.plinthH + L.cabinetH * 0.5, -0.04 * S);
    const leftShelf = makeMesh('desk_cubby_shelf_l', makeRoundedBox(L.pedestalW - 0.06 * S, 0.024 * S, 0.42 * S, 0.005 * S, 1, 2.5), matWoodDark);
    leftShelf.position.set(L.pedestalX, L.plinthH + L.cabinetH - L.drawerH - 0.045 * S, -0.08 * S);
    animGroup.add(leftPedestal, leftShelf);

    // Sliding Librarian Drawer (-Z outward prismatic_slide)
    const drawerY = L.plinthH + L.cabinetH - L.drawerH * 0.5 - 0.015 * S;
    const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_main_pivot', animGroup, [L.pedestalX, drawerY, L.rearWallZ - 0.01 * S], {
        role: 'drawer_slide', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [-L.drawerStroke, 0] }, defaultOpenRatio: openAmount
    }));
    const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_slide_offset', { pos: [0, 0, -openAmount * L.drawerStroke] });
    const drawerBox = markNamedPart(makeMesh('desk_drawer_box', makeRecessedPanel(L.drawerW, L.drawerH - 0.012 * S, L.drawerD, 0.018 * S, L.drawerH * 0.72, 0.005 * S, { upAxis: '+y' }), matWoodDark));
    drawerBox.position.set(0, 0, L.drawerD * 0.5);
    const drawerFront = makeMesh('desk_drawer_front', bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.02 * S, L.drawerH, 0.024 * S, 0.006 * S, 2, 2.5)), matWood);
    drawerFront.position.set(0, 0, -0.006 * S);
    const drawerPull = makeMesh('desk_drawer_pull', bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.022 * S, 0.024 * S, 0.005 * S, 1, 2.5)), matBrass);
    drawerPull.position.set(0, 0, -0.024 * S);
    const indexCards = makeMesh('desk_drawer_index_cards', makeRoundedBox(L.drawerW * 0.52, 0.055 * S, 0.14 * S, 0.004 * S, 1, 2.4), matPaper);
    indexCards.position.set(-0.04 * S, -0.012 * S, 0.16 * S);
    drawerOff.add(drawerBox, drawerFront, drawerPull, indexCards);

    // Lower Cubby Books (+X Rear Pedestal)
    const cubbyMats = [matBookRed, matBookBlue, matBookGold];
    for (let i = 0; i < 3; i++) {
        const bk = makeMesh(`cubby_book_${i + 1}`, makeRoundedBox(0.042 * S, 0.21 * S, 0.16 * S, 0.006 * S, 1, 2.4), cubbyMats[i]);
        bk.position.set(L.pedestalX - 0.10 * S + i * 0.052 * S, L.plinthH + 0.125 * S, -0.14 * S);
        bk.rotation.z = (rand() - 0.5) * 0.08;
        animGroup.add(bk);
    }

    // Center Knee-Space Rear Cable Channel & Footrest Stretcher
    const cableTray = markNamedPart(makeMesh('desk_rear_cable_tray', makeRecessedPanel(L.deskW - L.pedestalW * 2 - 0.16 * S, 0.075 * S, 0.095 * S, 0.012 * S, 0.058 * S, 0.005 * S, { upAxis: '+y' }), matMetal));
    cableTray.position.set(0, L.workH - L.topThick - 0.065 * S, 0.14 * S);
    animGroup.add(cableTray);
    makeStrutBetween('desk_footrest_bar', [-L.pedestalX + L.pedestalW * 0.45, L.plinthH + 0.09 * S, -0.06 * S], [L.pedestalX - L.pedestalW * 0.45, L.plinthH + 0.09 * S, -0.06 * S], 0.018 * S, matBrass, { parent: animGroup, embed: 0.02 * S });

    // Right Rear Pedestal (-X): Book-Return Collection Cabinet + Outward-Swinging Service Door (-Z)
    const rightPedestal = markNamedPart(makeMesh('desk_pedestal_r', makeRecessedPanel(L.pedestalW, L.cabinetH, L.deskD - 0.18 * S, 0.034 * S, 0.36 * S, 0.006 * S, { face: '-z' }), matWood));
    rightPedestal.position.set(-L.pedestalX, L.plinthH + L.cabinetH * 0.5, -0.04 * S);
    const returnBin = makeMesh('book_return_inner_bin', makeRecessedPanel(L.pedestalW - 0.10 * S, 0.24 * S, 0.32 * S, 0.016 * S, 0.18 * S, 0.006 * S, { upAxis: '+y' }), matPad);
    returnBin.position.set(-L.pedestalX, L.plinthH + 0.14 * S, -0.06 * S);
    animGroup.add(rightPedestal, returnBin);

    // Door hinged on +X inner edge of right pedestal; leaf extends toward -X so negative Y rotation swings OUTWARD toward -Z
    const doorHingeX = -L.pedestalX + L.pedestalW * 0.5 - 0.028 * S;
    const doorRPivot = markNamedPart(mountPivotAtLocal('door_r_pivot', animGroup, [doorHingeX, L.plinthH + L.cabinetH * 0.5, L.rearWallZ - 0.014 * S], {
        role: 'cabinet_door', kind: 'rigid_pivot', axes: ['y'],
        limitsDeg: { y: [-105, 0] }, defaultOpenRatio: openAmount
    }));
    const doorROff = makeOffsetGroup(doorRPivot, 'door_r_offset', { rot: [0, -openAmount * 1.15, 0] });
    const doorRPanel = markNamedPart(makeMesh('desk_return_door_r', makeRecessedPanel(L.doorW, L.doorH, 0.026 * S, 0.032 * S, 0.012 * S, 0.005 * S, { face: '-z' }), matWood));
    doorRPanel.position.set(-L.doorW * 0.5, 0, 0);
    const doorRHandle = makeMesh('desk_return_door_handle', bakeConvexEdgeHighlight(makeRoundedBox(0.020 * S, 0.11 * S, 0.024 * S, 0.005 * S, 1, 2.5)), matBrass);
    doorRHandle.position.set(-L.doorW + 0.055 * S, 0.06 * S, -0.020 * S);
    doorROff.add(doorRPanel, doorRHandle);

    // 5. Always-On Library Countertop Props (Stacked Books, Brass Service Bell, Date Stamp)
    const stackX = -L.deskW * 0.30;
    const stackZ = L.ledgeZ;
    const bookSpecs = [
        { w: 0.22 * S, h: 0.034 * S, d: 0.16 * S, mat: matBookBlue, yaw: 0.08 },
        { w: 0.20 * S, h: 0.030 * S, d: 0.15 * S, mat: matBookRed, yaw: -0.14 },
        { w: 0.18 * S, h: 0.028 * S, d: 0.14 * S, mat: matBookGold, yaw: 0.22 }
    ];
    let curBookY = L.counterH;
    for (let i = 0; i < bookSpecs.length; i++) {
        const bs = bookSpecs[i];
        const bk = makeMesh(`ledge_book_${i + 1}`, makeRoundedBox(bs.w, bs.h, bs.d, 0.005 * S, 1, 2.4), bs.mat);
        bk.position.set(stackX, curBookY + bs.h * 0.5 - 0.002 * S, stackZ);
        bk.rotation.y = bs.yaw;
        animGroup.add(bk);
        curBookY += bs.h - 0.002 * S;
    }

    const bellGeo = makeLatheProfile([[0, 0], [0.046 * S, 0], [0.044 * S, 0.012 * S], [0.036 * S, 0.036 * S], [0.018 * S, 0.050 * S], [0.010 * S, 0.058 * S], [0, 0.060 * S]], 12);
    const deskBell = makeMesh('desk_service_bell', bellGeo, matBrass);
    deskBell.position.set(L.deskW * 0.22, L.counterH - 0.002 * S, L.ledgeZ + 0.04 * S);
    animGroup.add(deskBell);
    bellGeo.dispose();

    const stampBase = makeMesh('desk_date_stamp_base', makeRoundedBox(0.068 * S, 0.022 * S, 0.042 * S, 0.005 * S, 1, 2.4), matMetal);
    stampBase.position.set(-0.24 * S, L.workH + 0.010 * S, -0.12 * S);
    const stampKnobGeo = makeLatheProfile([[0, 0], [0.012 * S, 0], [0.009 * S, 0.028 * S], [0.018 * S, 0.052 * S], [0, 0.060 * S]], 10);
    const stampKnob = makeMesh('desk_date_stamp_knob', stampKnobGeo, matWoodDark);
    stampKnob.position.set(-0.24 * S, L.workH + 0.018 * S, -0.12 * S);
    animGroup.add(stampBase, stampKnob);
    stampKnobGeo.dispose();

    // 6. Optional Structure: Librarian Checkout Terminal + Emerald Banker's Lamp
    if (hasTerminalAndLamp) {
        const monX = L.deskW * 0.22;
        const monZ = -0.02 * S;
        const monStandBase = makeMesh('terminal_stand_base', makeRoundedBox(0.18 * S, 0.018 * S, 0.14 * S, 0.006 * S, 1, 2.5), matMetal);
        monStandBase.position.set(monX, L.workH + 0.008 * S, monZ);
        animGroup.add(monStandBase);
        makeStrutBetween('terminal_stand_neck', [monX, L.workH + 0.012 * S, monZ + 0.02 * S], [monX, L.workH + 0.19 * S, monZ + 0.01 * S], 0.018 * S, matMetal, { parent: animGroup, embed: 0.01 * S });

        const monitorBody = markNamedPart(makeMesh('terminal_monitor_body', bakeConvexEdgeHighlight(makeRoundedBox(L.monW, L.monH, 0.036 * S, 0.010 * S, 2, 2.5)), matMetal));
        monitorBody.position.set(monX, L.workH + 0.21 * S, monZ);
        monitorBody.rotation.x = 0.12;
        animGroup.add(monitorBody);
        mountSurfaceDecal('terminal_screen_decal', monitorBody, matScreenDecal, [L.monW * 0.90, L.monH * 0.82], { face: '-z', surfaceOffset: 0.0045 });

        const keyboard = makeMesh('terminal_keyboard', makeRoundedBox(0.32 * S, 0.018 * S, 0.115 * S, 0.005 * S, 1, 2.5), matMetal);
        keyboard.position.set(monX, L.workH + 0.008 * S, monZ - 0.18 * S);
        keyboard.rotation.x = 0.06;
        const scannerCradle = makeMesh('barcode_scanner_cradle', makeRoundedBox(0.065 * S, 0.035 * S, 0.075 * S, 0.006 * S, 1, 2.5), matMetal);
        scannerCradle.position.set(monX - 0.24 * S, L.workH + 0.016 * S, monZ - 0.06 * S);
        const scannerHead = makeMesh('barcode_scanner_head', makeRoundedBox(0.052 * S, 0.036 * S, 0.072 * S, 0.008 * S, 2, 2.4), matMetal);
        scannerHead.position.set(monX - 0.24 * S, L.workH + 0.115 * S, monZ - 0.075 * S);
        scannerHead.rotation.x = 0.35;
        const scannerLed = makeMesh('barcode_scanner_led', makeRoundedBox(0.032 * S, 0.010 * S, 0.008 * S, 0.003 * S, 1, 2.4), matGlow, false);
        scannerLed.position.set(monX - 0.24 * S, L.workH + 0.110 * S, monZ - 0.110 * S);
        animGroup.add(keyboard, scannerCradle, scannerHead, scannerLed);
        makeStrutBetween('barcode_scanner_handle', [monX - 0.24 * S, L.workH + 0.025 * S, monZ - 0.06 * S], [monX - 0.24 * S, L.workH + 0.11 * S, monZ - 0.065 * S], 0.014 * S, matMetal, { parent: animGroup, embed: 0.008 * S });

        // Classic Emerald Banker's Lamp on Patron Ledge (+X Side)
        const lampX = L.deskW * 0.38;
        const lampZ = L.ledgeZ;
        const lampBaseGeo = makeLatheProfile([[0, 0], [0.075 * S, 0], [0.072 * S, 0.018 * S], [0.048 * S, 0.032 * S], [0.018 * S, 0.042 * S], [0, 0.044 * S]], 12);
        const lampBase = markNamedPart(makeMesh('banker_lamp_base', lampBaseGeo, matBrass));
        lampBase.position.set(lampX, L.counterH - 0.002 * S, lampZ);
        animGroup.add(lampBase);
        lampBaseGeo.dispose();

        makeStrutBetween('banker_lamp_stem', [lampX, L.counterH + 0.032 * S, lampZ], [lampX, L.counterH + 0.24 * S, lampZ + 0.01 * S], 0.011 * S, matBrass, { parent: animGroup, embed: 0.012 * S });
        const lampShade = markNamedPart(makeMesh('banker_lamp_shade', makeRoundedBox(0.21 * S, 0.078 * S, 0.115 * S, 0.028 * S, 2, 2.2), matEmerald));
        lampShade.position.set(lampX, L.counterH + 0.255 * S, lampZ - 0.01 * S);
        lampShade.rotation.x = -0.18;
        const lampBulb = makeMesh('banker_lamp_bulb', new THREE.SphereGeometry(0.026 * S, 8, 6), matGlow, false);
        lampBulb.position.set(lampX, L.counterH + 0.238 * S, lampZ - 0.01 * S);
        animGroup.add(lampShade, lampBulb);
        for (const sgn of [-1, 1]) {
            const cap = makeMesh(`banker_lamp_cap_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.016 * S, 0.056 * S, 0.088 * S, 0.006 * S, 1, 2.4), matBrass);
            cap.position.set(lampX + sgn * 0.105 * S, L.counterH + 0.255 * S, lampZ - 0.01 * S);
            cap.rotation.x = -0.18;
            animGroup.add(cap);
        }
    }

    // 7. Standard Sockets & Analytical Colliders
    addSocket('tabletop_center', animGroup, [-0.04 * S, L.workH, -0.14 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('top_stack', animGroup, [0, L.counterH, L.ledgeZ], [0, 0, 0], { accepts: ['prop_small', 'pickup', 'tome'] });
    addSocket('interior_socket', drawerOff, [0, -0.01 * S, L.drawerD * 0.48], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    addSocket('monitor_slot', animGroup, [L.deskW * 0.22, L.workH, -0.02 * S], [0, Math.PI, 0], { accepts: ['prop_small'] });

    addAutoCollider([plinth, frontWallCore, leftPedestal, rightPedestal, worktop], { name: 'col_desk_body', type: 'box', parentNode: animGroup, layer: 'prop' });
    addCollider({
        name: 'col_patron_ledge', type: 'box', parentNode: animGroup,
        center: [0, L.counterH - L.topThick * 0.5, L.ledgeZ],
        halfExtents: [(L.deskW + 0.05 * S) * 0.5, L.topThick * 0.5, L.ledgeD * 0.5],
        layer: 'prop'
    });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}