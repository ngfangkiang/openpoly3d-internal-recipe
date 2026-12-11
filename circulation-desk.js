// Asset: circulation_desk | Pack: school_campus | OpenPoly3D V1.0 Recipe
// Two-tier ergonomic library circulation desk with raised patron counter, ADA wing, book return flap, sliding staff drawer & outward rear cabinet door.
export const meta = {
    id: 'circulation_desk',
    name: 'Library Circulation Desk',
    pack: 'school_campus',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.35, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['circulation_counter', 'openable_drawer', 'book_return_chute', 'surface_placement'],
    sceneTags: ['library', 'circulation_desk', 'counter', 'school', 'campus', 'furniture', 'wood', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'oak_brass', options: ['oak_brass', 'walnut_heritage', 'modern_civic'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        widthSpan: { type: 'number', group: 'proportion', default: 2.20, min: 1.80, max: 2.60, step: 0.20 },
        hasTerminalAndLamp: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Campus Oak Circulation',
            values: { colorway: 'oak_brass', accentColor: '', widthSpan: 2.20, hasTerminalAndLamp: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Branch Counter',
            values: { colorway: 'modern_civic', accentColor: '', widthSpan: 1.80, hasTerminalAndLamp: false, openAmount: 0.0, nightMode: false, scale: 0.90 }
        },
        grand_max: {
            label: 'Grand Main Library Desk',
            values: { colorway: 'walnut_heritage', accentColor: '', widthSpan: 2.60, hasTerminalAndLamp: true, openAmount: 0.8, nightMode: false, scale: 1.08 }
        },
        night_or_state: {
            label: 'Evening Study Shift',
            values: { colorway: 'walnut_heritage', accentColor: '#FF9E2C', widthSpan: 2.40, hasTerminalAndLamp: true, openAmount: 0.4, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Clean Modern Civic Desk',
            values: { colorway: 'modern_civic', accentColor: '#00E5FF', widthSpan: 2.00, hasTerminalAndLamp: false, openAmount: 0.2, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['library_bookshelf_double', 'study_carrel_booth', 'book_return_cart', 'campus_reading_table'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, mountOnBounds,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['oak_brass', 'walnut_heritage', 'modern_civic'], 'oak_brass');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const widthSpan = clamp(options.widthSpan, 1.80, 2.60, 2.20);
    const hasTerminalAndLamp = options.hasTerminalAndLamp !== undefined ? Boolean(options.hasTerminalAndLamp) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, widthSpan, hasTerminalAndLamp, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: 'ergonomic_furniture', sceneTags: meta.sceneTags, colorway
    });
    const smoothVal = clamp(roleProfile.smoothness, 2.25, 2.60, 2.45);
    const bevSeg = roleProfile.bevelSegments || 2;

    const PALETTES = {
        oak_brass: {
            wood: '#9C6B3F', woodDark: '#6E4726', top: '#E8E1D3', brass: '#D4A24C',
            metal: '#3A414A', leather: '#3A5A46', shade: '#2E7D4F', glow: '#FF9E2C',
            signBg: '#2A3A32', signFg: '#F4DFB0', screenBg: '#122638', screenAccent: '#4DD8FF',
            bookA: '#C93B4B', bookB: '#2F6FD6', bookC: '#3B8C5A'
        },
        walnut_heritage: {
            wood: '#6B4226', woodDark: '#472B18', top: '#DFD6C5', brass: '#DCAA52',
            metal: '#2D323A', leather: '#6B2A2E', shade: '#226B42', glow: '#FFB03B',
            signBg: '#2B1D14', signFg: '#F2D59B', screenBg: '#142030', screenAccent: '#6CE5B1',
            bookA: '#9E313B', bookB: '#2B598A', bookC: '#8C6A2E'
        },
        modern_civic: {
            wood: '#C8A77E', woodDark: '#7C654B', top: '#EEF2F5', brass: '#B8C4D0',
            metal: '#38414C', leather: '#2F5678', shade: '#2F6FD6', glow: '#00E5FF',
            signBg: '#1F2A36', signFg: '#E6F4FA', screenBg: '#0E1C2B', screenAccent: '#00E5FF',
            bookA: '#D1495B', bookB: '#2B7A78', bookC: '#E3A72F'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.oak_brass;
    const glowHex = resolveHex(accentColor, pal.glow);

    const deskW = widthSpan * S;
    const adaW = clamp(deskW * 0.30, 0.56 * S, 0.78 * S, 0.64 * S);
    const highW = deskW - adaW;

    const L = strictLayout({
        S, deskW, deskD: 0.86 * S,
        workH: 0.76 * S, counterH: 1.06 * S,
        kickH: 0.11 * S, kickInset: 0.055 * S,
        topThick: 0.048 * S, ledgeD: 0.34 * S, ledgeOverhang: 0.075 * S,
        adaW, highW,
        highCenterX: adaW * 0.5,
        adaCenterX: -highW * 0.5,
        wallThick: 0.075 * S,
        pedestalW: clamp(deskW * 0.24, 0.44 * S, 0.56 * S, 0.48 * S),
        pedestalD: 0.58 * S,
        drawerH: 0.135 * S, drawerStroke: 0.30 * S,
        chuteW: 0.38 * S, chuteH: 0.125 * S,
        hasTerminalAndLamp
    });

    const matWood = makeMat('mat_desk_wood', 'wood_natural', { color: pal.wood, roughness: 0.72, metalness: 0.02 });
    const matWoodDark = makeMat('mat_desk_wood_dark', 'wood_natural', { color: pal.woodDark, roughness: 0.76, metalness: 0.02 });
    const matCounterTop = makeMat('mat_counter_top', 'stone_mineral', { color: pal.top, roughness: 0.34, metalness: 0.04 });
    const matBrass = makeMat('mat_desk_brass', 'metal_hardware', { color: pal.brass, roughness: 0.25, metalness: 0.56, hdrMetalness: 0.90 });
    const matMetal = makeMat('mat_desk_metal', 'metal_hardware', { color: pal.metal, roughness: 0.36, metalness: 0.50, hdrMetalness: 0.84 });
    const matLeather = makeMat('mat_desk_leather', 'secondary_trim', { color: pal.leather, roughness: 0.82, metalness: 0.02, microKind: 'leather' });
    const matShade = makeMat('mat_lamp_shade', 'glass_clear', {
        color: pal.shade, roughness: 0.14, metalness: 0.12,
        transparent: true, opacity: 0.82, depthWrite: false
    });
    const matBookA = makeMat('mat_book_a', 'cloth_accent', { color: pal.bookA, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold' });
    const matBookB = makeMat('mat_book_b', 'cloth_accent', { color: pal.bookB, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold' });
    const matBookC = makeMat('mat_book_c', 'cloth_accent', { color: pal.bookC, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold' });
    const matPages = makeMat('mat_book_pages', 'primary_surface', { color: '#F2EBD9', roughness: 0.88, metalness: 0.01 });
    const matGlow = makeMat('mat_desk_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const matSignDecal = makeCanvasDecal('decal_circulation_sign_mat', (ctx, w, h) => {
        ctx.fillStyle = pal.signBg;
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = pal.brass;
        ctx.lineWidth = 8;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = pal.signFg;
        ctx.font = 'bold 46px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('CIRCULATION DESK', w * 0.5, h * 0.42, w - 56);
        ctx.fillStyle = pal.brass;
        ctx.font = 'bold 22px sans-serif';
        ctx.fillText('CHECKOUT  •  RETURNS  •  INQUIRIES', w * 0.5, h * 0.74, w - 64);
    }, {
        width: 512, height: 160, roughness: 0.35, metalness: 0.15, transparent: false,
        dayEmissive: '#000000', dayEmissiveIntensity: 0,
        nightEmissive: pal.signFg, nightEmissiveIntensity: 0.18
    });

    const matReturnDecal = makeCanvasDecal('decal_return_sign_mat', (ctx, w, h) => {
        ctx.fillStyle = pal.signBg;
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = pal.brass;
        ctx.lineWidth = 6;
        ctx.strokeRect(6, 6, w - 12, h - 12);
        ctx.fillStyle = pal.signFg;
        ctx.font = 'bold 34px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('BOOK RETURN', w * 0.5, h * 0.52, w - 32);
    }, { width: 256, height: 80, roughness: 0.36, metalness: 0.14, transparent: false });

    const matScreenDecal = makeCanvasDecal('decal_terminal_screen_mat', (ctx, w, h) => {
        ctx.fillStyle = pal.screenBg;
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#1D3B56';
        ctx.fillRect(0, 0, w, 46);
        ctx.fillStyle = pal.screenAccent;
        ctx.font = 'bold 22px sans-serif';
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillText('LIBRARY ILS  //  CHECKOUT', 20, 24, w - 40);
        ctx.fillStyle = '#183047';
        ctx.fillRect(20, 64, w - 40, 148);
        ctx.fillStyle = '#D8F2FF';
        ctx.font = 'bold 18px monospace';
        ctx.fillText('PATRON: #4082-ACTIVE', 34, 94, w - 72);
        ctx.fillText('LOAN:   023.4  ART OF DESIGN', 34, 128, w - 72);
        ctx.fillText('DUE:    14 DAYS   [READY]', 34, 162, w - 72);
        ctx.fillStyle = pal.screenAccent;
        ctx.fillRect(20, 232, 160, 44);
        ctx.fillStyle = '#0D1E2E';
        ctx.font = 'bold 20px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('SCAN ITEM', 100, 255, 144);
        ctx.fillStyle = '#2B516E';
        ctx.fillRect(198, 232, 140, 44);
        ctx.fillStyle = '#E6F5FF';
        ctx.fillText('RECEIPT', 268, 255, 124);
    }, {
        width: 512, height: 320, roughness: 0.14, metalness: 0.06, transparent: false,
        dayEmissive: pal.screenAccent, dayEmissiveIntensity: 0.22,
        nightEmissive: pal.screenAccent, nightEmissiveIntensity: 0.85, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.oak_brass;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_desk_wood) matByName.mat_desk_wood.color.set(p.wood);
        if (matByName.mat_desk_wood_dark) matByName.mat_desk_wood_dark.color.set(p.woodDark);
        if (matByName.mat_counter_top) matByName.mat_counter_top.color.set(p.top);
        if (matByName.mat_desk_brass) matByName.mat_desk_brass.color.set(p.brass);
        if (matByName.mat_desk_metal) matByName.mat_desk_metal.color.set(p.metal);
        if (matByName.mat_desk_leather) matByName.mat_desk_leather.color.set(p.leather);
        if (matByName.mat_lamp_shade) matByName.mat_lamp_shade.color.set(p.shade);
        if (matByName.mat_book_a) matByName.mat_book_a.color.set(p.bookA);
        if (matByName.mat_book_b) matByName.mat_book_b.color.set(p.bookB);
        if (matByName.mat_book_c) matByName.mat_book_c.color.set(p.bookC);
        if (matByName.mat_desk_glow) {
            matByName.mat_desk_glow.color.set(g);
            setDayEmissive(matByName.mat_desk_glow, g, 0.22);
            setNightEmissive(matByName.mat_desk_glow, g, 1.55);
        }
        if (matByName.decal_terminal_screen_mat) {
            setDayEmissive(matByName.decal_terminal_screen_mat, p.screenAccent, 0.22);
            setNightEmissive(matByName.decal_terminal_screen_mat, g, 0.85);
        }
    });

    // 1. Primary Structure: Recessed Toe-Kick Plinth & Front/Side Modesty Walls
    const kickPlinth = markNamedPart(makeMesh(
        'desk_toe_kick_plinth',
        makeRoundedBox(L.deskW - L.kickInset * 2, L.kickH, L.deskD - L.kickInset * 2, 0.010 * S, 1, 2.5),
        matMetal
    ));
    kickPlinth.position.set(0, L.kickH * 0.5, 0);
    animGroup.add(kickPlinth);

    const frontKickTrim = makeMesh(
        'desk_front_kickplate',
        makeRoundedBox(L.deskW - L.kickInset * 2 + 0.012 * S, L.kickH * 0.72, 0.014 * S, 0.004 * S, 1, 2.5),
        matBrass
    );
    frontKickTrim.position.set(0, L.kickH * 0.42, (L.deskD - L.kickInset * 2) * 0.5 + 0.005 * S);
    animGroup.add(frontKickTrim);

    const frontWallZ = L.deskD * 0.5 - L.wallThick * 0.5;
    const highBodyH = L.counterH - L.topThick - L.kickH;
    const adaBodyH = L.workH - L.topThick - L.kickH;

    const frontHighWall = markNamedPart(makeMesh(
        'desk_front_high_wall',
        makeRoundedBox(L.highW, highBodyH, L.wallThick, 0.014 * S, bevSeg, smoothVal),
        matWood
    ));
    frontHighWall.position.set(L.highCenterX, L.kickH + highBodyH * 0.5, frontWallZ);
    animGroup.add(frontHighWall);

    const frontAdaWall = markNamedPart(makeMesh(
        'desk_front_ada_wall',
        makeRoundedBox(L.adaW + 0.02 * S, adaBodyH, L.wallThick, 0.014 * S, bevSeg, smoothVal),
        matWood
    ));
    frontAdaWall.position.set(L.adaCenterX + 0.008 * S, L.kickH + adaBodyH * 0.5, frontWallZ);
    animGroup.add(frontAdaWall);

    // Side End Panels (+X Full Height, -X ADA Height)
    const sideLeftWall = markNamedPart(makeMesh(
        'desk_side_wall_l',
        makeRoundedBox(L.wallThick, highBodyH, L.deskD - 0.02 * S, 0.014 * S, bevSeg, smoothVal),
        matWood
    ));
    sideLeftWall.position.set(L.deskW * 0.5 - L.wallThick * 0.5, L.kickH + highBodyH * 0.5, 0);
    animGroup.add(sideLeftWall);

    const sideRightWall = markNamedPart(makeMesh(
        'desk_side_wall_r',
        makeRoundedBox(L.wallThick, adaBodyH, L.deskD - 0.02 * S, 0.014 * S, bevSeg, smoothVal),
        matWood
    ));
    sideRightWall.position.set(-L.deskW * 0.5 + L.wallThick * 0.5, L.kickH + adaBodyH * 0.5, 0);
    animGroup.add(sideRightWall);

    // Inner step transition panel between raised counter and ADA wing
    const stepDivider = makeMesh(
        'desk_ada_step_divider',
        makeRoundedBox(0.055 * S, L.counterH - L.workH + 0.04 * S, L.ledgeD + 0.02 * S, 0.010 * S, bevSeg, smoothVal),
        matWoodDark
    );
    stepDivider.position.set(L.highCenterX - L.highW * 0.5 + 0.025 * S, L.workH + (L.counterH - L.workH) * 0.5 - 0.01 * S, L.deskD * 0.5 - L.ledgeD * 0.5);
    animGroup.add(stepDivider);

    // 2. Front Wainscoting Bays (+Z), Plaque Signboard & Book Return Chute
    const bayCount = 3;
    const bayGap = 0.032 * S;
    const bayW = (L.highW - bayGap * (bayCount + 1)) / bayCount;
    const bayH = highBodyH - 0.14 * S;
    const bayY = L.kickH + highBodyH * 0.5;
    let centerBayMesh = null;
    let leftBayX = 0;

    for (let i = 0; i < bayCount; i++) {
        const bx = (L.highCenterX - L.highW * 0.5) + bayGap + bayW * 0.5 + i * (bayW + bayGap);
        const bayMesh = makeMesh(
            `desk_front_wainscot_${i + 1}`,
            makeRecessedPanel(bayW, bayH, 0.036 * S, 0.038 * S, 0.018 * S, 0.008 * S, { face: '+z' }),
            matWoodDark
        );
        bayMesh.position.set(bx, bayY, L.deskD * 0.5 + 0.006 * S);
        animGroup.add(bayMesh);
        if (i === 1) centerBayMesh = bayMesh;
        if (i === 2) leftBayX = bx;
    }

    const adaBayMesh = makeMesh(
        'desk_front_wainscot_ada',
        makeRecessedPanel(L.adaW - 0.09 * S, adaBodyH - 0.12 * S, 0.036 * S, 0.035 * S, 0.016 * S, 0.007 * S, { face: '+z' }),
        matWoodDark
    );
    adaBayMesh.position.set(L.adaCenterX, L.kickH + adaBodyH * 0.5, L.deskD * 0.5 + 0.006 * S);
    animGroup.add(adaBayMesh);

    // Circulation Desk Front Plaque strictly in front of center wainscoting via mountOnBounds
    const plaqueW = Math.min(L.highW * 0.52, 0.72 * S);
    const plaqueH = 0.21 * S;
    const plaqueFrame = markNamedPart(makeMesh(
        'desk_front_plaque_frame',
        bakeConvexEdgeHighlight(makeRoundedBox(plaqueW, plaqueH, 0.024 * S, 0.008 * S, 2, 2.5)),
        matBrass
    ));
    mountOnBounds(plaqueFrame, centerBayMesh, '+z', -0.002 * S, [0, 0.16 * S, 0], animGroup);
    mountSurfaceDecal('decal_circulation_sign', plaqueFrame, matSignDecal, [plaqueW * 0.90, plaqueH * 0.80], {
        face: '+z', surfaceOffset: 0.0045
    });

    // Book Return Chute (Left +X Front Bay) with Hinged Push-In Flap
    const chuteY = L.kickH + highBodyH * 0.62;
    const chuteFrame = markNamedPart(makeMesh(
        'book_return_chute_frame',
        makeRecessedPanel(L.chuteW, L.chuteH, 0.048 * S, 0.024 * S, 0.038 * S, 0.007 * S, { face: '+z' }),
        matBrass
    ));
    chuteFrame.position.set(leftBayX, chuteY, L.deskD * 0.5 + 0.016 * S);
    animGroup.add(chuteFrame);

    const chuteFlapPivot = markNamedPart(mountPivotAtLocal(
        'book_return_flap_pivot', animGroup,
        [leftBayX, chuteY + L.chuteH * 0.34, L.deskD * 0.5 + 0.024 * S],
        { role: 'return_flap', kind: 'rigid_pivot', axes: ['x'], limitsDeg: { x: [-60, 0] }, defaultOpenRatio: openAmount }
    ));
    const chuteFlapOff = makeOffsetGroup(chuteFlapPivot, 'book_return_flap_offset', { rot: [-openAmount * 0.85, 0, 0] });
    const chuteFlap = makeMesh(
        'book_return_flap_plate',
        bakeConvexEdgeHighlight(makeRoundedBox(L.chuteW - 0.056 * S, L.chuteH - 0.052 * S, 0.014 * S, 0.004 * S, 1, 2.5)),
        matMetal
    );
    chuteFlap.position.set(0, -(L.chuteH - 0.052 * S) * 0.5, 0);
    const chuteHandle = makeMesh('book_return_flap_lip', makeRoundedBox(L.chuteW * 0.44, 0.014 * S, 0.018 * S, 0.004 * S, 1, 2.5), matBrass);
    chuteHandle.position.set(0, -(L.chuteH - 0.068 * S), 0.010 * S);
    chuteFlapOff.add(chuteFlap, chuteHandle);

    const returnLabelFrame = makeMesh('book_return_label_frame', makeRoundedBox(L.chuteW * 0.78, 0.068 * S, 0.016 * S, 0.005 * S, 1, 2.5), matBrass);
    returnLabelFrame.position.set(leftBayX, chuteY + L.chuteH * 0.5 + 0.048 * S, L.deskD * 0.5 + 0.026 * S);
    animGroup.add(returnLabelFrame);
    mountSurfaceDecal('decal_return_sign', returnLabelFrame, matReturnDecal, [L.chuteW * 0.70, 0.054 * S], {
        face: '+z', surfaceOffset: 0.0045
    });

    // Patron Bag / Purse Ledge Rail along Front
    const bagRailW = L.highW * 0.62;
    const bagRailX = L.highCenterX - L.highW * 0.14;
    const bagRailY = L.workH - 0.02 * S;
    const bagRailZ = L.deskD * 0.5 + 0.085 * S;
    const bagShelf = makeMesh(
        'desk_patron_bag_shelf',
        makeRoundedBox(bagRailW, 0.028 * S, 0.13 * S, 0.009 * S, bevSeg, smoothVal),
        matCounterTop
    );
    bagShelf.position.set(bagRailX, bagRailY, bagRailZ);
    animGroup.add(bagShelf);
    for (const sgn of [-1, 1]) {
        const bx = bagRailX + sgn * (bagRailW * 0.36);
        makeStrutBetween(`bag_shelf_bracket_${sgn > 0 ? 'l' : 'r'}`, [bx, bagRailY - 0.01 * S, bagRailZ + 0.02 * S], [bx, bagRailY - 0.12 * S, L.deskD * 0.5 - 0.01 * S], 0.012 * S, matBrass, { parent: animGroup, embed: 0.012 * S });
    }

    // 3. Ergonomic Worktop (0.76m) & Raised Patron Transaction Counter (1.06m)
    const worktopMesh = markNamedPart(makeMesh(
        'desk_staff_worktop',
        makeRoundedBox(L.deskW - 0.01 * S, L.topThick, L.deskD, 0.016 * S, bevSeg, smoothVal),
        matCounterTop
    ));
    worktopMesh.position.set(0, L.workH - L.topThick * 0.5, 0);
    animGroup.add(worktopMesh);

    const patronLedge = markNamedPart(makeMesh(
        'desk_patron_transaction_ledge',
        bakeConvexEdgeHighlight(makeRoundedBox(L.highW + 0.03 * S, L.topThick * 1.12, L.ledgeD, 0.018 * S, bevSeg, smoothVal)),
        matCounterTop
    ));
    patronLedge.position.set(L.highCenterX, L.counterH - L.topThick * 0.56, L.deskD * 0.5 - L.ledgeD * 0.5 + L.ledgeOverhang);
    animGroup.add(patronLedge);

    // Localized Under-Ledge Accent LED Strip (Night Mode Warm Highlight)
    const ledStrip = makeMesh(
        'desk_ledge_led_strip',
        makeRoundedBox(L.highW - 0.14 * S, 0.014 * S, 0.018 * S, 0.004 * S, 1, 2.5),
        matGlow, false
    );
    ledStrip.position.set(L.highCenterX, L.counterH - L.topThick * 1.12 - 0.007 * S, L.deskD * 0.5 + L.ledgeOverhang * 0.45);
    animGroup.add(ledStrip);

    // 4. Rear Staff Workstation (-Z): Left Cabinet (Outward Door) + Right Drawer Pedestal + Center Knee-Space
    const rearPedestalZ = -L.deskD * 0.5 + L.pedestalD * 0.5 + 0.01 * S;
    const pedH = L.workH - L.topThick - L.kickH;
    const pedY = L.kickH + pedH * 0.5;
    const leftPedX = L.deskW * 0.5 - L.wallThick - L.pedestalW * 0.5 + 0.01 * S;
    const rightPedX = -L.deskW * 0.5 + L.wallThick + L.pedestalW * 0.5 - 0.01 * S;

    // Left Pedestal (+X): True Recessed Cabinet Cavity Facing -Z + Outward-Swinging Rear Door
    const leftCabShell = markNamedPart(makeMesh(
        'desk_rear_cabinet_shell',
        makeRecessedPanel(L.pedestalW, pedH, L.pedestalD, 0.032 * S, L.pedestalD - 0.06 * S, 0.008 * S, { face: '-z' }),
        matWood
    ));
    leftCabShell.position.set(leftPedX, pedY, rearPedestalZ);
    animGroup.add(leftCabShell);

    const cabInteriorShelf = makeMesh(
        'desk_rear_cabinet_shelf',
        makeRoundedBox(L.pedestalW - 0.072 * S, 0.022 * S, L.pedestalD - 0.10 * S, 0.004 * S, 1, 2.5),
        matWoodDark
    );
    cabInteriorShelf.position.set(leftPedX, pedY, rearPedestalZ + 0.01 * S);
    animGroup.add(cabInteriorShelf);

    const doorW = L.pedestalW - 0.016 * S;
    const doorH = pedH - 0.016 * S;
    const doorHingeX = leftPedX + doorW * 0.5;
    const doorRearZ = -L.deskD * 0.5 + 0.012 * S;
    const doorLPivot = markNamedPart(mountPivotAtLocal(
        'door_l_pivot', animGroup, [doorHingeX, pedY, doorRearZ],
        { role: 'cabinet_door', kind: 'rigid_pivot', axes: ['y'], limitsDeg: { y: [0, 105] }, defaultOpenRatio: openAmount }
    ));
    const doorLOff = makeOffsetGroup(doorLPivot, 'door_l_open_offset', { rot: [0, openAmount * 1.15, 0] });
    const doorLMesh = makeMesh(
        'desk_rear_cabinet_door_l',
        makeRecessedPanel(doorW, doorH, 0.026 * S, 0.034 * S, 0.012 * S, 0.006 * S, { face: '-z' }),
        matWoodDark
    );
    doorLMesh.position.set(-doorW * 0.5, 0, -0.013 * S);
    const doorLPull = makeMesh('desk_rear_door_pull', bakeConvexEdgeHighlight(makeRoundedBox(0.020 * S, 0.12 * S, 0.024 * S, 0.005 * S, 1, 2.5)), matBrass);
    doorLPull.position.set(-doorW + 0.048 * S, 0.08 * S, -0.032 * S);
    doorLOff.add(doorLMesh, doorLPull);

    // Right Pedestal (-X): Lower Storage Cube + Upper Sliding Staff Utility Drawer (Prismatic Slide toward -Z)
    const lowerCubeH = pedH - L.drawerH - 0.022 * S;
    const rightLowerBody = markNamedPart(makeMesh(
        'desk_rear_pedestal_r',
        makeRoundedBox(L.pedestalW, lowerCubeH, L.pedestalD, 0.012 * S, bevSeg, smoothVal),
        matWood
    ));
    rightLowerBody.position.set(rightPedX, L.kickH + lowerCubeH * 0.5, rearPedestalZ);
    animGroup.add(rightLowerBody);

    const rightLowerTrim = makeMesh(
        'desk_rear_pedestal_r_panel',
        makeRecessedPanel(L.pedestalW - 0.04 * S, lowerCubeH - 0.04 * S, 0.024 * S, 0.028 * S, 0.010 * S, 0.005 * S, { face: '-z' }),
        matWoodDark
    );
    rightLowerTrim.position.set(rightPedX, L.kickH + lowerCubeH * 0.5, -L.deskD * 0.5 + 0.004 * S);
    animGroup.add(rightLowerTrim);

    const drawerY = L.workH - L.topThick - L.drawerH * 0.5 - 0.010 * S;
    const drawerW = L.pedestalW - 0.024 * S;
    const drawerD = L.pedestalD - 0.04 * S;
    const drawerPivot = markNamedPart(mountPivotAtLocal(
        'drawer_main_pivot', animGroup, [rightPedX, drawerY, -L.deskD * 0.5 + 0.014 * S],
        { role: 'drawer_slide', kind: 'prismatic_slide', axes: ['z'], limitsMeters: { z: [-L.drawerStroke, 0] }, defaultOpenRatio: openAmount }
    ));
    const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_slide_offset', { pos: [0, 0, -openAmount * L.drawerStroke] });
    const drawerBox = markNamedPart(makeMesh(
        'desk_staff_drawer_box',
        makeRecessedPanel(drawerW, L.drawerH - 0.012 * S, drawerD, 0.020 * S, (L.drawerH - 0.012 * S) * 0.76, 0.005 * S, { upAxis: '+y' }),
        matWood
    ));
    drawerBox.position.set(0, 0, drawerD * 0.5);
    const drawerFront = makeMesh(
        'desk_staff_drawer_front',
        bakeConvexEdgeHighlight(makeRoundedBox(drawerW + 0.014 * S, L.drawerH + 0.008 * S, 0.024 * S, 0.007 * S, 2, 2.5)),
        matWoodDark
    );
    drawerFront.position.set(0, 0, -0.010 * S);
    const drawerPull = makeMesh('desk_staff_drawer_pull', bakeConvexEdgeHighlight(makeRoundedBox(0.13 * S, 0.022 * S, 0.024 * S, 0.005 * S, 1, 2.5)), matBrass);
    drawerPull.position.set(0, 0, -0.028 * S);
    drawerOff.add(drawerBox, drawerFront, drawerPull);

    // Center Knee-Space Structural Apron Beam, Cable Tray & Louvered Acoustic Slats (-Z)
    const kneeSpanW = Math.max(0.55 * S, L.deskW - L.pedestalW * 2 - L.wallThick * 2 + 0.04 * S);
    const underBeam = makeMesh(
        'desk_knee_apron_beam',
        makeRoundedBox(kneeSpanW, 0.065 * S, 0.055 * S, 0.008 * S, 1, 2.5),
        matMetal
    );
    underBeam.position.set(0, L.workH - L.topThick - 0.032 * S, -L.deskD * 0.5 + 0.10 * S);
    animGroup.add(underBeam);

    const cableTray = makeMesh(
        'desk_rear_cable_tray',
        makeRecessedPanel(kneeSpanW * 0.78, 0.078 * S, 0.11 * S, 0.012 * S, 0.062 * S, 0.005 * S, { upAxis: '+y' }),
        matMetal
    );
    cableTray.position.set(0, L.workH - L.topThick - 0.095 * S, L.deskD * 0.5 - L.wallThick - 0.09 * S);
    animGroup.add(cableTray);

    const slatCount = 4;
    for (let s = 0; s < slatCount; s++) {
        const sy = L.kickH + 0.16 * S + s * 0.11 * S;
        const slat = makeMesh(`desk_rear_louver_${s + 1}`, makeRoundedBox(kneeSpanW * 0.86, 0.036 * S, 0.018 * S, 0.005 * S, 1, 2.5), matWoodDark);
        slat.position.set(0, sy, L.deskD * 0.5 - L.wallThick - 0.012 * S);
        animGroup.add(slat);
    }

    // 5. Desktop Details: Leather Blotter, Cable Grommet, Service Bell & Book Stack
    const blotterPad = makeMesh(
        'desk_leather_blotter',
        makeRoundedBox(0.62 * S, 0.008 * S, 0.36 * S, 0.004 * S, 1, 2.6),
        matLeather
    );
    blotterPad.position.set(-0.04 * S, L.workH + 0.004 * S, -0.14 * S);
    animGroup.add(blotterPad);

    const rGrommet = 0.034 * S;
    const grommetGeo = makeLatheProfile([[0, 0], [rGrommet, 0], [rGrommet, 0.010 * S], [rGrommet * 0.65, 0.010 * S], [0, 0.004 * S]], 12);
    const grommetMesh = makeMesh('desk_cable_grommet', grommetGeo, matBrass);
    grommetMesh.position.set(0.32 * S, L.workH, -0.02 * S);
    animGroup.add(grommetMesh);
    grommetGeo.dispose();

    // Brass Patron Service Bell on Raised Transaction Ledge
    const bellX = L.highCenterX - L.highW * 0.30;
    const bellZ = L.deskD * 0.5 - L.ledgeD * 0.42 + L.ledgeOverhang;
    const bellGeo = makeLatheProfile([
        [0, 0], [0.048 * S, 0], [0.046 * S, 0.014 * S], [0.040 * S, 0.032 * S],
        [0.024 * S, 0.046 * S], [0.008 * S, 0.052 * S], [0.008 * S, 0.062 * S], [0, 0.064 * S]
    ], 14);
    const serviceBell = makeMesh('desk_service_bell', bellGeo, matBrass);
    serviceBell.position.set(bellX, L.counterH, bellZ);
    animGroup.add(serviceBell);
    bellGeo.dispose();

    // Stacked Return Books on ADA Lowered Wing (Micro-Tilted for Cozy Realism)
    const bookX = L.adaCenterX - 0.04 * S;
    const bookZ = 0.14 * S;
    const bookConfigs = [
        { name: 'return_book_1', w: 0.24 * S, h: 0.040 * S, d: 0.17 * S, y: 0.020 * S, rotY: 0.14, mat: matBookA },
        { name: 'return_book_2', w: 0.22 * S, h: 0.034 * S, d: 0.16 * S, y: 0.057 * S, rotY: -0.09, mat: matBookB },
        { name: 'return_book_3', w: 0.20 * S, h: 0.030 * S, d: 0.15 * S, y: 0.089 * S, rotY: 0.22, mat: matBookC }
    ];
    for (const bk of bookConfigs) {
        const cover = makeMesh(bk.name, makeRoundedBox(bk.w, bk.h, bk.d, 0.006 * S, 1, 2.5), bk.mat);
        cover.position.set(bookX, L.workH + bk.y, bookZ);
        cover.rotation.y = bk.rotY;
        const pages = makeMesh(`${bk.name}_pages`, makeRoundedBox(bk.w - 0.016 * S, bk.h - 0.010 * S, bk.d - 0.012 * S, 0.003 * S, 1, 2.5), matPages);
        pages.position.set(0.006 * S, 0, 0);
        cover.add(pages);
        animGroup.add(cover);
    }

    // 6. Structure Toggle: Staff Checkout Terminal, Barcode Scanner & Banker's Lamp
    if (L.hasTerminalAndLamp) {
        const termX = 0.08 * S;
        const termZ = 0.05 * S;
        const monBase = makeMesh('terminal_stand_base', makeRoundedBox(0.22 * S, 0.020 * S, 0.18 * S, 0.008 * S, 2, 2.5), matMetal);
        monBase.position.set(termX, L.workH + 0.010 * S, termZ);
        animGroup.add(monBase);

        makeStrutBetween('terminal_stand_neck', [termX, L.workH + 0.018 * S, termZ + 0.04 * S], [termX, L.workH + 0.25 * S, termZ + 0.01 * S], 0.018 * S, matMetal, { parent: animGroup, embed: 0.012 * S });

        const monW = 0.44 * S, monH = 0.29 * S;
        const monChassis = markNamedPart(makeMesh(
            'terminal_monitor_chassis',
            bakeConvexEdgeHighlight(makeRoundedBox(monW, monH, 0.036 * S, 0.012 * S, 2, 2.5)),
            matMetal
        ));
        monChassis.position.set(termX, L.workH + 0.29 * S, termZ - 0.01 * S);
        monChassis.rotation.x = -0.10;
        animGroup.add(monChassis);
        mountSurfaceDecal('decal_terminal_screen', monChassis, matScreenDecal, [monW * 0.90, monH * 0.86], {
            face: '-z', surfaceOffset: 0.0045
        });

        const keyboard = makeMesh('terminal_keyboard', makeRoundedBox(0.36 * S, 0.018 * S, 0.13 * S, 0.006 * S, 1, 2.5), matMetal);
        keyboard.position.set(termX - 0.04 * S, L.workH + 0.016 * S, -0.18 * S);
        keyboard.rotation.x = -0.06;
        animGroup.add(keyboard);

        // Barcode Scanner Stand
        const scanX = termX - 0.30 * S;
        const scanZ = -0.08 * S;
        const scanBase = makeMesh('barcode_scanner_base', makeRoundedBox(0.095 * S, 0.020 * S, 0.11 * S, 0.007 * S, 1, 2.5), matMetal);
        scanBase.position.set(scanX, L.workH + 0.010 * S, scanZ);
        animGroup.add(scanBase);
        makeStrutBetween('barcode_scanner_stem', [scanX, L.workH + 0.018 * S, scanZ], [scanX + 0.015 * S, L.workH + 0.15 * S, scanZ - 0.02 * S], 0.010 * S, matMetal, { parent: animGroup });
        const scanHead = makeMesh('barcode_scanner_head', makeRoundedBox(0.055 * S, 0.044 * S, 0.095 * S, 0.012 * S, 2, 2.4), matMetal);
        scanHead.position.set(scanX + 0.02 * S, L.workH + 0.16 * S, scanZ - 0.04 * S);
        scanHead.rotation.x = 0.45;
        const scanLens = makeMesh('barcode_scanner_lens', makeRoundedBox(0.036 * S, 0.014 * S, 0.012 * S, 0.003 * S, 1, 2.5), matGlow, false);
        scanLens.position.set(0, -0.008 * S, -0.046 * S);
        scanHead.add(scanLens);
        animGroup.add(scanHead);

        // Classic Banker's Library Lamp on Raised Patron Ledge (+X Side)
        const lampX = L.highCenterX + L.highW * 0.34;
        const lampZ = L.deskD * 0.5 - L.ledgeD * 0.46 + L.ledgeOverhang;
        const lampBaseGeo = makeLatheProfile([
            [0, 0], [0.082 * S, 0], [0.078 * S, 0.022 * S], [0.056 * S, 0.038 * S],
            [0.020 * S, 0.048 * S], [0.016 * S, 0.25 * S], [0, 0.26 * S]
        ], 14);
        const lampBase = markNamedPart(makeMesh('banker_lamp_stand', lampBaseGeo, matBrass));
        lampBase.position.set(lampX, L.counterH, lampZ);
        animGroup.add(lampBase);
        lampBaseGeo.dispose();

        const lampShade = makeMesh(
            'banker_lamp_shade',
            makeRoundedBox(0.24 * S, 0.088 * S, 0.13 * S, 0.030 * S, 2, 2.2),
            matShade
        );
        lampShade.position.set(lampX, L.counterH + 0.275 * S, lampZ);
        lampShade.rotation.x = 0.18;
        const lampBulb = makeMesh('banker_lamp_bulb', new THREE.SphereGeometry(0.028 * S, 10, 8), matGlow, false);
        lampBulb.position.set(lampX, L.counterH + 0.258 * S, lampZ);
        animGroup.add(lampShade, lampBulb);
    }

    // 7. Standard Sockets & Colliders
    addSocket('tabletop_center', animGroup, [-0.04 * S, L.workH, -0.14 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('top_stack', animGroup, [L.highCenterX, L.counterH, L.deskD * 0.5 - L.ledgeD * 0.46 + L.ledgeOverhang], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('interior_socket', drawerOff, [0, -0.01 * S, drawerD * 0.45], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    addSocket('monitor_slot', animGroup, [0.08 * S, L.workH, 0.05 * S], [0, Math.PI, 0], { accepts: ['prop_small'] });

    addAutoCollider(animGroup, { name: 'col_circulation_desk_main', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}