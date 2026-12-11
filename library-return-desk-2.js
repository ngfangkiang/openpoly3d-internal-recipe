// Asset: library_return_desk | Pack: school_campus | OpenPoly3D V1.0 Recipe
// Role: Ergonomic circulation & book-drop return counter with hinged drop flap, pull-out return bin, outward rear service door & check-in terminal.

export const meta = {
    id: 'library_return_desk',
    name: 'Library Return Desk',
    pack: 'school_campus',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.15, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['workstation_desk', 'book_return_chute', 'openable_drawer', 'openable_door', 'surface_placement'],
    sceneTags: ['library', 'desk', 'counter', 'book_drop', 'school_campus', 'furniture', 'wood', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'oak_brass', options: ['oak_brass', 'walnut_emerald', 'birch_modern'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        widthSpan: { type: 'number', group: 'proportion', default: 1.80, min: 1.50, max: 2.10, step: 0.15 },
        hasScannerTerminal: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Classic Oak Return Desk',
            values: { colorway: 'oak_brass', accentColor: '', widthSpan: 1.80, hasScannerTerminal: true, openAmount: 0.0, nightMode: false, scale: 1.00 }
        },
        compact_min: {
            label: 'Compact Reading Counter',
            values: { colorway: 'birch_modern', accentColor: '', widthSpan: 1.50, hasScannerTerminal: false, openAmount: 0.0, nightMode: false, scale: 0.90 }
        },
        grand_max: {
            label: 'Grand Open Circulation Desk',
            values: { colorway: 'walnut_emerald', accentColor: '', widthSpan: 2.10, hasScannerTerminal: true, openAmount: 0.8, nightMode: false, scale: 1.10 }
        },
        night_or_state: {
            label: 'Evening Study Check-In',
            values: { colorway: 'oak_brass', accentColor: '#FF9E2C', widthSpan: 1.95, hasScannerTerminal: true, openAmount: 0.4, nightMode: true, scale: 1.00 }
        },
        alt_silhouette: {
            label: 'Traditional Timber Counter',
            values: { colorway: 'walnut_emerald', accentColor: '#00E5FF', widthSpan: 1.65, hasScannerTerminal: false, openAmount: 0.2, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['campus_book_cart', 'library_study_carrel', 'wooden_bookshelf_tall', 'librarian_swivel_chair'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, rand, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, mountOnBounds,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['oak_brass', 'walnut_emerald', 'birch_modern'], 'oak_brass');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const widthSpan = clamp(options.widthSpan, 1.50, 2.10, 1.80);
    const hasScannerTerminal = options.hasScannerTerminal !== undefined ? Boolean(options.hasScannerTerminal) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, widthSpan, hasScannerTerminal, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        oak_brass: {
            wood: '#9C6B3F', woodDark: '#6E4726', brass: '#D4A24C', iron: '#3A414A',
            pad: '#2E5A44', shade: '#2D8A56', glow: '#FF9E2C', uiBg: '#182430', uiAccent: '#42E8D0',
            bookA: '#C93B4B', bookB: '#2F6FD6', bookC: '#3B8C5A'
        },
        walnut_emerald: {
            wood: '#684327', woodDark: '#472B17', brass: '#DEB056', iron: '#2B3038',
            pad: '#1E4A3B', shade: '#1F7A4C', glow: '#FFB142', uiBg: '#141E28', uiAccent: '#5EF2B8',
            bookA: '#B83242', bookB: '#2D5DA8', bookC: '#8E5A2B'
        },
        birch_modern: {
            wood: '#D6B68B', woodDark: '#9A7850', brass: '#B8C4D0', iron: '#434B56',
            pad: '#2F5C8F', shade: '#3A82C4', glow: '#00E5FF', uiBg: '#16202C', uiAccent: '#00E5FF',
            bookA: '#D9534F', bookB: '#337AB7', bookC: '#E2A43B'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.oak_brass;
    const glowHex = resolveHex(accentColor, pal.glow);

    const deskW = widthSpan * S;
    const deskH = 0.76 * S;
    const deskD = 0.84 * S;
    const counterH = 1.02 * S;
    const counterD = 0.30 * S;
    const plinthH = 0.085 * S;
    const topThick = 0.052 * S;
    const sideThick = 0.055 * S;
    const pedW = clamp(deskW * 0.27, 0.40 * S, 0.56 * S, 0.48 * S);
    const pedD = deskD - 0.10 * S;
    const pedH = deskH - topThick - plinthH;
    const leftPedX = deskW * 0.5 - sideThick - pedW * 0.5;
    const rightPedX = -deskW * 0.5 + sideThick + pedW * 0.5;
    const counterZ = deskD * 0.5 - counterD * 0.5;
    const flapW = pedW * 0.74;
    const flapH = 0.115 * S;
    const flapY = counterH - 0.165 * S;
    const returnDrawerH = pedH * 0.78;
    const returnDrawerD = pedD * 0.82;
    const supplyDrawerH = 0.125 * S;
    const doorH = pedH - supplyDrawerH - 0.036 * S;

    const L = strictLayout({
        S, deskW, deskH, deskD, counterH, counterD, counterZ,
        plinthH, topThick, sideThick, pedW, pedD, pedH,
        leftPedX, rightPedX, flapW, flapH, flapY,
        returnDrawerH, returnDrawerD, returnStroke: 0.34 * S,
        supplyDrawerH, supplyStroke: 0.26 * S, doorH,
        shelfMidY: plinthH + doorH * 0.48,
        smoothness: roleProfile.smoothness || 2.45
    });

    const matWood = makeMat('mat_desk_wood', 'wood_natural', { color: pal.wood, roughness: 0.72, metalness: 0.03 });
    const matWoodDark = makeMat('mat_desk_wood_dark', 'wood_natural', { color: pal.woodDark, roughness: 0.76, metalness: 0.02 });
    const matBrass = makeMat('mat_desk_brass', 'metal_hardware', { color: pal.brass, roughness: 0.25, metalness: 0.56, hdrMetalness: 0.90 });
    const matIron = makeMat('mat_desk_iron', 'metal_hardware', { color: pal.iron, roughness: 0.36, metalness: 0.52, hdrMetalness: 0.84 });
    const matPad = makeMat('mat_desk_pad', 'secondary_trim', { color: pal.pad, roughness: 0.84, metalness: 0.02, microKind: 'leather' });
    const matBookA = makeMat('mat_book_red', 'cloth_accent', { color: pal.bookA, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold' });
    const matBookB = makeMat('mat_book_blue', 'cloth_accent', { color: pal.bookB, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold' });
    const matBookC = makeMat('mat_book_green', 'cloth_accent', { color: pal.bookC, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold' });
    const matPages = makeMat('mat_book_pages', 'primary_surface', { color: '#F3EAD8', roughness: 0.90, metalness: 0.0 });
    const matShade = makeMat('mat_lamp_shade', 'glass_clear', {
        color: pal.shade, roughness: 0.12, metalness: 0.08, transparent: true, opacity: 0.84, depthWrite: false,
        emissive: pal.shade, emissiveIntensity: nightMode ? 0.28 : 0.04,
        dayEmissive: pal.shade, dayEmissiveIntensity: 0.04, nightEmissive: pal.shade, nightEmissiveIntensity: 0.28
    });
    const matGlow = makeMat('mat_desk_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.25,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25, nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const decalDropMat = makeCanvasDecal('decal_book_drop', (ctx, w, h) => {
        ctx.fillStyle = '#1D252C';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = pal.brass;
        ctx.lineWidth = 6;
        ctx.strokeRect(8, 8, w - 16, h - 16);
        ctx.fillStyle = '#FFF6E5';
        ctx.font = 'bold 34px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('BOOK DROP', w * 0.5, h * 0.42, w - 32);
        ctx.fillStyle = pal.brass;
        ctx.font = 'bold 18px sans-serif';
        ctx.fillText('SLIDE BOOKS IN ▼', w * 0.5, h * 0.74, w - 32);
    }, { width: 256, height: 128, roughness: 0.34, metalness: 0.28, transparent: false });

    const decalPlaqueMat = makeCanvasDecal('decal_return_plaque', (ctx, w, h) => {
        ctx.fillStyle = '#202A32';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = pal.brass;
        ctx.lineWidth = 10;
        ctx.strokeRect(12, 12, w - 24, h - 24);
        ctx.strokeStyle = 'rgba(255,246,229,0.28)';
        ctx.lineWidth = 2;
        ctx.strokeRect(24, 24, w - 48, h - 48);
        ctx.fillStyle = '#FFF6E5';
        ctx.font = 'bold 50px serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('RETURN DESK', w * 0.5, h * 0.40, w - 64);
        ctx.fillStyle = pal.brass;
        ctx.font = 'bold 24px sans-serif';
        ctx.fillText('CHECK-IN · RENEWALS · HOLDS', w * 0.5, h * 0.70, w - 64);
    }, { width: 512, height: 256, roughness: 0.32, metalness: 0.26, transparent: false });

    const decalScreenMat = makeCanvasDecal('decal_terminal_ui', (ctx, w, h) => {
        ctx.fillStyle = pal.uiBg;
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#243648';
        ctx.fillRect(0, 0, w, 62);
        ctx.fillStyle = pal.uiAccent;
        ctx.font = 'bold 26px monospace';
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillText('LIB-OS // CHECK-IN', 24, 32, w - 48);
        ctx.fillStyle = '#E6F4F1';
        ctx.font = 'bold 22px sans-serif';
        ctx.fillText('STATUS: READY TO SCAN', 28, 108, w - 56);
        for (let i = 0; i < 3; i++) {
            const ry = 148 + i * 54;
            ctx.fillStyle = 'rgba(255,255,255,0.08)';
            ctx.fillRect(26, ry, w - 52, 42);
            ctx.fillStyle = pal.uiAccent;
            ctx.fillRect(26, ry, 8, 42);
            ctx.fillStyle = '#DCE8F0';
            ctx.font = '18px monospace';
            ctx.fillText(`ITEM #0${i + 1} · RETURNED OK`, 48, ry + 22, w - 84);
        }
        ctx.fillStyle = '#FFF6E5';
        for (let b = 0; b < 22; b++) {
            const bw = (b % 3 === 0) ? 7 : 3;
            ctx.fillRect(42 + b * 19, h - 54, bw, 32);
        }
    }, {
        width: 512, height: 384, roughness: 0.16, metalness: 0.05, transparent: false,
        emissive: '#FFFFFF', emissiveIntensity: nightMode ? 0.85 : 0.18,
        dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.18, nightEmissive: '#FFFFFF', nightEmissiveIntensity: 0.85
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.oak_brass;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_desk_wood) matByName.mat_desk_wood.color.set(p.wood);
        if (matByName.mat_desk_wood_dark) matByName.mat_desk_wood_dark.color.set(p.woodDark);
        if (matByName.mat_desk_brass) matByName.mat_desk_brass.color.set(p.brass);
        if (matByName.mat_desk_iron) matByName.mat_desk_iron.color.set(p.iron);
        if (matByName.mat_desk_pad) matByName.mat_desk_pad.color.set(p.pad);
        if (matByName.mat_book_red) matByName.mat_book_red.color.set(p.bookA);
        if (matByName.mat_book_blue) matByName.mat_book_blue.color.set(p.bookB);
        if (matByName.mat_book_green) matByName.mat_book_green.color.set(p.bookC);
        if (matByName.mat_lamp_shade) {
            matByName.mat_lamp_shade.color.set(p.shade);
            setDayEmissive(matByName.mat_lamp_shade, p.shade, 0.04);
            setNightEmissive(matByName.mat_lamp_shade, p.shade, 0.28);
        }
        if (matByName.mat_desk_glow) {
            matByName.mat_desk_glow.color.set(g);
            setDayEmissive(matByName.mat_desk_glow, g, 0.25);
            setNightEmissive(matByName.mat_desk_glow, g, 1.45);
        }
    });

    // ---- 1. Base Plinth & Toe-Kick ----
    const plinthBase = markNamedPart(makeMesh('desk_plinth_base', makeRoundedBox(L.deskW - 0.04 * S, L.plinthH, L.deskD - 0.06 * S, 0.010 * S, 2, L.smoothness), matWoodDark));
    plinthBase.position.set(0, L.plinthH * 0.5, -0.015 * S);
    const kickPlate = makeMesh('desk_front_kickplate', makeRoundedBox(L.deskW - 0.08 * S, L.plinthH * 0.72, 0.014 * S, 0.004 * S, 1, 2.5), matBrass);
    kickPlate.position.set(0, L.plinthH * 0.42, L.deskD * 0.5 - 0.045 * S);
    animGroup.add(plinthBase, kickPlate);

    // ---- 2. Main Librarian Work Surface & Raised Front Patron Counter ----
    const tabletop = markNamedPart(makeMesh('desk_tabletop', bakeConvexEdgeHighlight(makeRoundedBox(L.deskW, L.topThick, L.deskD, 0.018 * S, 2, L.smoothness)), matWood));
    tabletop.position.set(0, L.deskH - L.topThick * 0.5, 0);
    animGroup.add(tabletop);

    const blotterPad = makeMesh('desk_blotter_pad', makeRoundedBox(L.deskW * 0.36, 0.008 * S, L.deskD * 0.44, 0.004 * S, 1, 2.6), matPad);
    blotterPad.position.set(0, L.deskH + 0.004 * S, -0.10 * S);
    animGroup.add(blotterPad);

    const riserH = L.counterH - L.deskH - L.topThick * 0.7;
    const frontWallH = L.counterH - L.plinthH - L.topThick * 0.85;
    const frontWallY = L.plinthH + frontWallH * 0.5;
    const frontWallZ = L.deskD * 0.5 - 0.042 * S;

    const frontWallCore = markNamedPart(makeMesh('desk_front_wall_core', makeRoundedBox(L.deskW - 0.04 * S, frontWallH, 0.056 * S, 0.010 * S, 2, L.smoothness), matWood));
    frontWallCore.position.set(0, frontWallY, frontWallZ);
    animGroup.add(frontWallCore);

    const patronTop = markNamedPart(makeMesh('patron_counter_top', bakeConvexEdgeHighlight(makeRoundedBox(L.deskW + 0.03 * S, L.topThick * 0.92, L.counterD, 0.018 * S, 2, L.smoothness)), matWoodDark));
    patronTop.position.set(0, L.counterH - L.topThick * 0.46, L.counterZ + 0.015 * S);
    const patronBrassRail = makeMesh('patron_brass_edge_trim', makeRoundedBox(L.deskW + 0.01 * S, 0.014 * S, 0.014 * S, 0.004 * S, 1, 2.5), matBrass);
    patronBrassRail.position.set(0, L.counterH - L.topThick * 0.92, L.deskD * 0.5 + 0.012 * S);
    animGroup.add(patronTop, patronBrassRail);

    // Side structural gable panels connecting plinth, worktop, and patron counter
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const sx = sgn * (L.deskW * 0.5 - L.sideThick * 0.5);
        const sideLow = markNamedPart(makeMesh(`desk_side_panel_${tag}`, makeRoundedBox(L.sideThick, L.pedH + 0.012 * S, L.deskD - 0.04 * S, 0.010 * S, 2, L.smoothness), matWood));
        sideLow.position.set(sx, L.plinthH + L.pedH * 0.5, 0);
        const sideUp = makeMesh(`desk_side_riser_${tag}`, makeRoundedBox(L.sideThick * 0.96, riserH + 0.03 * S, L.counterD - 0.03 * S, 0.010 * S, 2, L.smoothness), matWood);
        sideUp.position.set(sx, L.deskH + riserH * 0.5 - 0.008 * S, L.counterZ);
        const sideTrim = makeMesh(`desk_side_wainscot_${tag}`, makeRecessedPanel(0.022 * S, L.pedH * 0.72, L.deskD * 0.66, 0.032 * S, 0.012 * S, 0.005 * S, { face: sgn > 0 ? '+x' : '-x' }), matWoodDark);
        sideTrim.position.set(sgn * (L.deskW * 0.5 + 0.006 * S), L.plinthH + L.pedH * 0.5, -0.02 * S);
        animGroup.add(sideLow, sideUp, sideTrim);
    }

    // ---- 3. Front Facade Wainscoting Bays, Plaques & Articulated Book-Drop Flap ----
    const centerBayW = L.deskW - 2 * L.pedW - 2 * L.sideThick - 0.06 * S;
    const centerWainscot = markNamedPart(makeMesh('front_wainscot_center', makeRecessedPanel(centerBayW, frontWallH * 0.76, 0.028 * S, 0.042 * S, 0.016 * S, 0.006 * S, { face: '+z' }), matWoodDark));
    centerWainscot.position.set(0, frontWallY - 0.015 * S, L.deskD * 0.5 - 0.008 * S);
    animGroup.add(centerWainscot);

    const rightWainscot = makeMesh('front_wainscot_right', makeRecessedPanel(L.pedW * 0.84, frontWallH * 0.76, 0.028 * S, 0.036 * S, 0.016 * S, 0.006 * S, { face: '+z' }), matWoodDark);
    rightWainscot.position.set(L.rightPedX, frontWallY - 0.015 * S, L.deskD * 0.5 - 0.008 * S);
    animGroup.add(rightWainscot);

    const leftLowerPanel = makeMesh('front_wainscot_left_low', makeRecessedPanel(L.pedW * 0.84, frontWallH * 0.44, 0.028 * S, 0.034 * S, 0.015 * S, 0.006 * S, { face: '+z' }), matWoodDark);
    leftLowerPanel.position.set(L.leftPedX, L.plinthH + frontWallH * 0.27, L.deskD * 0.5 - 0.008 * S);
    animGroup.add(leftLowerPanel);

    // Proud center institutional RETURN DESK plaque via mountOnBounds + mountSurfaceDecal
    const plaqueFrame = markNamedPart(makeMesh('front_return_plaque_frame', bakeConvexEdgeHighlight(makeRoundedBox(Math.min(centerBayW * 0.78, 0.56 * S), 0.24 * S, 0.022 * S, 0.008 * S, 2, 2.5)), matBrass));
    mountOnBounds(plaqueFrame, centerWainscot, '+z', 0.002 * S, [0, 0.14 * S, 0], animGroup);
    mountSurfaceDecal('front_return_plaque_decal', plaqueFrame, decalPlaqueMat, [Math.min(centerBayW * 0.72, 0.51 * S), 0.205 * S], { face: '+z', surfaceOffset: 0.0045 });

    // Book-Drop Recessed Chute Throat + Articulated Flap (lid_pivot)
    const chuteHousing = markNamedPart(makeMesh('book_drop_chute_housing', makeRecessedPanel(L.flapW + 0.08 * S, L.flapH + 0.07 * S, 0.16 * S, 0.032 * S, 0.135 * S, 0.008 * S, { face: '+z' }), matIron));
    chuteHousing.position.set(L.leftPedX, L.flapY, L.deskD * 0.5 - 0.068 * S);
    const chuteRim = makeMesh('book_drop_brass_bezel', makeRecessedPanel(L.flapW + 0.095 * S, L.flapH + 0.085 * S, 0.024 * S, 0.030 * S, 0.020 * S, 0.006 * S, { face: '+z' }), matBrass);
    chuteRim.position.set(L.leftPedX, L.flapY, L.deskD * 0.5 + 0.006 * S);
    animGroup.add(chuteHousing, chuteRim);

    const dropSignFrame = makeMesh('book_drop_sign_frame', makeRoundedBox(L.flapW + 0.04 * S, 0.092 * S, 0.018 * S, 0.006 * S, 1, 2.5), matBrass);
    mountOnBounds(dropSignFrame, frontWallCore, '+z', 0.002 * S, [L.leftPedX, L.flapY + L.flapH * 0.5 + 0.088 * S - frontWallY, 0], animGroup);
    mountSurfaceDecal('book_drop_sign_decal', dropSignFrame, decalDropMat, [L.flapW + 0.012 * S, 0.072 * S], { face: '+z', surfaceOffset: 0.0045 });

    const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [L.leftPedX, L.flapY + L.flapH * 0.44, L.deskD * 0.5 + 0.002 * S], {
        role: 'book_drop_flap', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [-65, 0] }, defaultOpenRatio: openAmount
    }));
    const lidOff = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.05, 0, 0] });
    const dropFlap = markNamedPart(makeMesh('book_drop_flap', bakeConvexEdgeHighlight(makeRoundedBox(L.flapW - 0.008 * S, L.flapH - 0.008 * S, 0.018 * S, 0.005 * S, 2, 2.5)), matBrass));
    dropFlap.position.set(0, -L.flapH * 0.44, 0.004 * S);
    const flapLip = makeMesh('book_drop_flap_lip', makeRoundedBox(L.flapW * 0.65, 0.014 * S, 0.018 * S, 0.004 * S, 1, 2.5), matIron);
    flapLip.position.set(0, -L.flapH * 0.78, 0.016 * S);
    lidOff.add(dropFlap, flapLip);

    // ---- 4. Rear Librarian Side (-Z): Knee Space, Cable Trough, Pull-Out Return Bin & Pedestal ----
    const modestyPanel = makeMesh('desk_rear_modesty', makeRecessedPanel(centerBayW + 0.04 * S, L.pedH * 0.78, 0.032 * S, 0.032 * S, 0.014 * S, 0.005 * S, { face: '-z' }), matWoodDark);
    modestyPanel.position.set(0, L.plinthH + L.pedH * 0.56, 0.14 * S);
    const cableTray = markNamedPart(makeMesh('desk_rear_cable_tray', makeRecessedPanel(centerBayW * 0.76, 0.085 * S, 0.105 * S, 0.012 * S, 0.068 * S, 0.005 * S, { upAxis: '+y' }), matIron));
    cableTray.position.set(0, L.deskH - L.topThick - 0.075 * S, 0.08 * S);
    animGroup.add(modestyPanel, cableTray);

    // Left Pedestal (+X) Housing for Pull-Out Return Bin
    const leftPedInnerWall = makeMesh('pedestal_left_inner_wall', makeRoundedBox(0.036 * S, L.pedH, L.pedD, 0.008 * S, 1, 2.5), matWood);
    leftPedInnerWall.position.set(L.leftPedX - L.pedW * 0.5 - 0.012 * S, L.plinthH + L.pedH * 0.5, -0.02 * S);
    animGroup.add(leftPedInnerWall);

    const returnDrawerPivot = markNamedPart(mountPivotAtLocal('drawer_return_pivot', animGroup, [L.leftPedX, L.plinthH + L.returnDrawerH * 0.5 + 0.025 * S, -L.deskD * 0.5 + 0.035 * S], {
        role: 'drawer_slide', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [-L.returnStroke, 0] }, defaultOpenRatio: openAmount
    }));
    const returnDrawerOff = makeOffsetGroup(returnDrawerPivot, 'drawer_return_offset', { pos: [0, 0, -openAmount * L.returnStroke] });
    const returnBinBox = markNamedPart(makeMesh('return_bin_box', makeRecessedPanel(L.pedW - 0.045 * S, L.returnDrawerH, L.returnDrawerD, 0.024 * S, L.returnDrawerH * 0.80, 0.006 * S, { upAxis: '+y' }), matWoodDark));
    returnBinBox.position.set(0, 0, L.returnDrawerD * 0.5);
    const returnBinFront = makeMesh('return_bin_front', bakeConvexEdgeHighlight(makeRoundedBox(L.pedW - 0.012 * S, L.returnDrawerH + 0.02 * S, 0.028 * S, 0.008 * S, 2, 2.5)), matWood);
    returnBinFront.position.set(0, 0, -0.008 * S);
    const returnBinPull = makeMesh('return_bin_pull', bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.024 * S, 0.026 * S, 0.006 * S, 1, 2.6)), matBrass);
    returnBinPull.position.set(0, L.returnDrawerH * 0.28, -0.028 * S);
    const binCushion = makeMesh('return_bin_cushion', makeRoundedBox(L.pedW - 0.11 * S, 0.035 * S, L.returnDrawerD - 0.08 * S, 0.010 * S, 1, 2.5), matPad);
    binCushion.position.set(0, -L.returnDrawerH * 0.26, L.returnDrawerD * 0.5);
    const binBook1 = makeMesh('return_bin_book_1', makeRoundedBox(0.17 * S, 0.032 * S, 0.23 * S, 0.005 * S, 1, 2.4), matBookA);
    binBook1.position.set(-0.04 * S, -L.returnDrawerH * 0.18, L.returnDrawerD * 0.48);
    binBook1.rotation.y = 0.14;
    const binBook2 = makeMesh('return_bin_book_2', makeRoundedBox(0.16 * S, 0.028 * S, 0.22 * S, 0.005 * S, 1, 2.4), matBookB);
    binBook2.position.set(0.05 * S, -L.returnDrawerH * 0.11, L.returnDrawerD * 0.52);
    binBook2.rotation.y = -0.18;
    returnDrawerOff.add(returnBinBox, returnBinFront, returnBinPull, binCushion, binBook1, binBook2);

    // Right Pedestal (-X): Recessed Shelf Cavity + Outward-Swinging Rear Door + Upper Supply Drawer
    const rightPedShell = markNamedPart(makeMesh('pedestal_right_cavity', makeRecessedPanel(L.pedW, L.doorH + 0.02 * S, L.pedD, 0.032 * S, L.pedD * 0.80, 0.006 * S, { face: '-z' }), matWood));
    rightPedShell.position.set(L.rightPedX, L.plinthH + L.doorH * 0.5 + 0.006 * S, -0.015 * S);
    const rightShelf = makeMesh('pedestal_right_shelf', makeRoundedBox(L.pedW - 0.07 * S, 0.022 * S, L.pedD * 0.72, 0.004 * S, 1, 2.5), matWoodDark);
    rightShelf.position.set(L.rightPedX, L.shelfMidY, -0.02 * S);
    animGroup.add(rightPedShell, rightShelf);

    const doorHingeX = L.rightPedX - L.pedW * 0.5 + 0.014 * S;
    const doorRPivot = markNamedPart(mountPivotAtLocal('door_r_pivot', animGroup, [doorHingeX, L.plinthH + L.doorH * 0.5 + 0.006 * S, -L.deskD * 0.5 + 0.028 * S], {
        role: 'cabinet_door', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [0, 105] }, defaultOpenRatio: openAmount
    }));
    const doorROff = makeOffsetGroup(doorRPivot, 'door_r_open_offset', { rot: [0, openAmount * 1.65, 0] });
    const doorLeafW = L.pedW - 0.024 * S;
    const doorLeaf = markNamedPart(makeMesh('pedestal_right_door', bakeConvexEdgeHighlight(makeRoundedBox(doorLeafW, L.doorH - 0.008 * S, 0.024 * S, 0.007 * S, 2, 2.5)), matWood));
    doorLeaf.position.set(doorLeafW * 0.5, 0, -0.012 * S);
    const doorPull = makeMesh('pedestal_right_door_pull', makeRoundedBox(0.022 * S, 0.11 * S, 0.024 * S, 0.006 * S, 1, 2.5), matBrass);
    doorPull.position.set(doorLeafW - 0.048 * S, 0.06 * S, -0.030 * S);
    doorROff.add(doorLeaf, doorPull);

    const supplyY = L.deskH - L.topThick - L.supplyDrawerH * 0.5 - 0.012 * S;
    const supplyPivot = markNamedPart(mountPivotAtLocal('drawer_supply_pivot', animGroup, [L.rightPedX, supplyY, -L.deskD * 0.5 + 0.032 * S], {
        role: 'drawer_slide', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [-L.supplyStroke, 0] }, defaultOpenRatio: openAmount
    }));
    const supplyOff = makeOffsetGroup(supplyPivot, 'drawer_supply_offset', { pos: [0, 0, -openAmount * L.supplyStroke] });
    const supplyBox = makeMesh('supply_drawer_box', makeRecessedPanel(L.pedW - 0.05 * S, L.supplyDrawerH - 0.012 * S, L.pedD * 0.78, 0.018 * S, L.supplyDrawerH * 0.74, 0.005 * S, { upAxis: '+y' }), matWoodDark);
    supplyBox.position.set(0, 0, L.pedD * 0.39);
    const supplyFront = makeMesh('supply_drawer_front', bakeConvexEdgeHighlight(makeRoundedBox(L.pedW - 0.016 * S, L.supplyDrawerH, 0.026 * S, 0.007 * S, 2, 2.5)), matWood);
    supplyFront.position.set(0, 0, -0.008 * S);
    const supplyPull = makeMesh('supply_drawer_pull', makeRoundedBox(0.11 * S, 0.020 * S, 0.024 * S, 0.005 * S, 1, 2.5), matBrass);
    supplyPull.position.set(0, 0, -0.026 * S);
    supplyOff.add(supplyBox, supplyFront, supplyPull);

    // ---- 5. Returned Books, Date Stamp & Classic Banker's Lamp ----
    const bookMats = [matBookA, matBookB, matBookC];
    const stackX = L.leftPedX * 0.86;
    let bookY = L.counterH;
    for (let i = 0; i < 3; i++) {
        const bw = (0.21 - i * 0.014) * S;
        const bh = 0.034 * S;
        const bd = (0.16 - i * 0.008) * S;
        const yaw = (rand() - 0.5) * 0.14;
        const cover = makeMesh(`returned_book_${i + 1}`, makeRoundedBox(bw, bh, bd, 0.005 * S, 1, 2.4), bookMats[i % 3]);
        cover.position.set(stackX + (i - 1) * 0.008 * S, bookY + bh * 0.5 - 0.002 * S, L.counterZ + 0.01 * S);
        cover.rotation.y = yaw;
        const pages = makeMesh(`returned_book_pages_${i + 1}`, makeRoundedBox(bw - 0.012 * S, bh * 0.74, bd - 0.014 * S, 0.003 * S, 1, 2.5), matPages);
        pages.position.set(stackX + (i - 1) * 0.008 * S + 0.005 * S, bookY + bh * 0.5 - 0.002 * S, L.counterZ + 0.01 * S);
        pages.rotation.y = yaw;
        animGroup.add(cover, pages);
        bookY += bh - 0.002 * S;
    }

    // Librarian Date Stamp & Ink Pad on worktop
    const stampX = L.leftPedX * 0.56;
    const stampZ = -0.14 * S;
    const stampGeo = makeLatheProfile([[0, 0], [0.024 * S, 0], [0.022 * S, 0.018 * S], [0.010 * S, 0.048 * S], [0.018 * S, 0.082 * S], [0, 0.092 * S]], 10);
    const stampMesh = makeMesh('librarian_date_stamp', stampGeo, matWoodDark);
    stampMesh.position.set(stampX, L.deskH - 0.002 * S, stampZ);
    const inkPad = makeMesh('librarian_ink_pad', makeRoundedBox(0.09 * S, 0.018 * S, 0.065 * S, 0.005 * S, 1, 2.5), matIron);
    inkPad.position.set(stampX + 0.085 * S, L.deskH + 0.007 * S, stampZ + 0.02 * S);
    animGroup.add(stampMesh, inkPad);
    stampGeo.dispose();

    // Classic Banker's Lamp on right patron counter
    const lampX = L.rightPedX * 0.92;
    const lampZ = L.counterZ + 0.01 * S;
    const lampBaseGeo = makeLatheProfile([[0, 0], [0.072 * S, 0], [0.064 * S, 0.022 * S], [0.024 * S, 0.042 * S], [0, 0.048 * S]], 12);
    const lampBase = markNamedPart(makeMesh('bankers_lamp_base', lampBaseGeo, matBrass));
    lampBase.position.set(lampX, L.counterH - 0.003 * S, lampZ);
    animGroup.add(lampBase);
    lampBaseGeo.dispose();
    makeStrutBetween('bankers_lamp_stem', [lampX, L.counterH + 0.036 * S, lampZ], [lampX, L.counterH + 0.255 * S, lampZ - 0.02 * S], 0.011 * S, matBrass, { parent: animGroup });
    const lampHood = markNamedPart(makeMesh('bankers_lamp_hood', makeRoundedBox(0.20 * S, 0.076 * S, 0.115 * S, 0.024 * S, 2, 2.2), matShade));
    lampHood.position.set(lampX, L.counterH + 0.265 * S, lampZ - 0.025 * S);
    lampHood.rotation.x = 0.18;
    const lampBulb = makeMesh('bankers_lamp_bulb', new THREE.SphereGeometry(0.026 * S, 8, 6), matGlow, false);
    lampBulb.position.set(lampX, L.counterH + 0.245 * S, lampZ - 0.025 * S);
    animGroup.add(lampHood, lampBulb);

    // ---- 6. Optional Barcode Check-In Terminal & Counter Scan Bed (Structure Knob) ----
    if (hasScannerTerminal) {
        const termX = -0.14 * S;
        const termZ = -0.02 * S;
        const standBase = makeMesh('terminal_stand_base', makeRoundedBox(0.18 * S, 0.018 * S, 0.16 * S, 0.006 * S, 1, 2.5), matIron);
        standBase.position.set(termX, L.deskH + 0.008 * S, termZ);
        animGroup.add(standBase);
        makeStrutBetween('terminal_stand_neck', [termX, L.deskH + 0.016 * S, termZ + 0.02 * S], [termX, L.deskH + 0.22 * S, termZ + 0.05 * S], 0.016 * S, matIron, { parent: animGroup });

        const monitorBody = markNamedPart(makeMesh('checkin_terminal_monitor', bakeConvexEdgeHighlight(makeRoundedBox(0.38 * S, 0.27 * S, 0.038 * S, 0.012 * S, 2, 2.6)), matIron));
        monitorBody.position.set(termX, L.deskH + 0.265 * S, termZ + 0.025 * S);
        monitorBody.rotation.set(-0.22, Math.PI, 0);
        animGroup.add(monitorBody);
        mountSurfaceDecal('checkin_terminal_screen', monitorBody, decalScreenMat, [0.335 * S, 0.225 * S], { face: '+z', surfaceOffset: 0.0045 });

        // Recessed barcode scan bed + localized laser line
        const scanPad = markNamedPart(makeMesh('barcode_scanner_bed', makeRecessedPanel(0.18 * S, 0.024 * S, 0.14 * S, 0.018 * S, 0.012 * S, 0.004 * S, { upAxis: '+y' }), matIron));
        scanPad.position.set(0.22 * S, L.deskH + 0.010 * S, -0.08 * S);
        const scanBeam = makeMesh('barcode_scanner_beam', makeRoundedBox(0.12 * S, 0.006 * S, 0.012 * S, 0.002 * S, 1, 2.4), matGlow, false);
        scanBeam.position.set(0.22 * S, L.deskH + 0.014 * S, -0.08 * S);
        animGroup.add(scanPad, scanBeam);

        // Countertop brass tabletop sign stand
        const signBase = makeMesh('counter_sign_base', makeRoundedBox(0.26 * S, 0.022 * S, 0.075 * S, 0.006 * S, 1, 2.5), matWoodDark);
        signBase.position.set(0.08 * S, L.counterH + 0.010 * S, L.counterZ + 0.01 * S);
        const signPlate = makeMesh('counter_sign_plate', makeRoundedBox(0.23 * S, 0.088 * S, 0.014 * S, 0.004 * S, 1, 2.5), matBrass);
        signPlate.position.set(0.08 * S, L.counterH + 0.056 * S, L.counterZ + 0.01 * S);
        signPlate.rotation.x = -0.18;
        animGroup.add(signBase, signPlate);
    }

    // ---- 7. Sockets & Analytical Collider ----
    addSocket('tabletop_center', animGroup, [0, L.deskH, -0.10 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup', 'tome'] });
    addSocket('top_stack', animGroup, [0, L.counterH, L.counterZ], [0, 0, 0], { accepts: ['prop_small', 'pickup', 'tome'] });
    addSocket('interior_socket', returnDrawerOff, [0, -0.02 * S, L.returnDrawerD * 0.45], [0, 0, 0], { accepts: ['pickup', 'prop_small', 'tome'] });
    addSocket('slot_1', animGroup, [L.rightPedX, L.shelfMidY + 0.02 * S, -0.02 * S], [0, 0, 0], { accepts: ['prop_small', 'tome'] });

    addAutoCollider(animGroup, { name: 'col_library_return_desk', type: 'box', parentNode: animGroup, layer: 'prop' });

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