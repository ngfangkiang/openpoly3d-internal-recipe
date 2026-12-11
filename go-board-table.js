// Asset: go_board_table | Pack: interior | OpenPoly3D V1.0 Recipe
// Seated artisan Go (Goban) board table with 19x19 inlaid board, sliding kifu drawer, turned goke bowls & shoji lantern.
// Rig: hinge_mechanism (prismatic_slide drawer) | Pivot: bottom-center | Align: bottom-only

export const meta = {
    id: 'go_board_table',
    name: 'Artisan Go Board Table',
    pack: 'interior',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.85, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['game_table', 'openable_drawer', 'surface_placement'],
    sceneTags: ['go_board', 'goban', 'table', 'furniture', 'interior', 'wood', 'east_asian', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'kaya_gold', options: ['kaya_gold', 'rosewood_lacquer', 'ebony_celadon'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        widthSpan: { type: 'number', group: 'proportion', default: 1.16, min: 0.96, max: 1.36, step: 0.10 },
        hasMatchSet: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Golden Kaya Match Table', values: { colorway: 'kaya_gold', accentColor: '', widthSpan: 1.16, hasMatchSet: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Rosewood Table', values: { colorway: 'rosewood_lacquer', accentColor: '', widthSpan: 0.96, hasMatchSet: false, openAmount: 0.0, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Grand Ebony Salon', values: { colorway: 'ebony_celadon', accentColor: '', widthSpan: 1.36, hasMatchSet: true, openAmount: 0.8, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Lanternlit Evening Match', values: { colorway: 'kaya_gold', accentColor: '#FF9E2C', widthSpan: 1.26, hasMatchSet: true, openAmount: 0.4, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Clear Rosewood Goban', values: { colorway: 'rosewood_lacquer', accentColor: '#00E5FF', widthSpan: 1.16, hasMatchSet: false, openAmount: 0.2, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['japanese_zabuton_cushion', 'ceramic_tea_set_tray', 'shoji_floor_lantern', 'folding_byobu_screen'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['kaya_gold', 'rosewood_lacquer', 'ebony_celadon'], 'kaya_gold');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const widthSpan = clamp(options.widthSpan, 0.96, 1.36, 1.16);
    const hasMatchSet = options.hasMatchSet !== undefined ? Boolean(options.hasMatchSet) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, widthSpan, hasMatchSet, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        kaya_gold: { kaya: '#D6A860', frame: '#5E3A20', brass: '#D4A24C', bowl: '#7A381D', ceramic: '#A8C6B4', scroll: '#F2E5C9', glow: '#FF9E2C' },
        rosewood_lacquer: { kaya: '#C99652', frame: '#4C1F1A', brass: '#DFB35B', bowl: '#2B1D1B', ceramic: '#EFE6D5', scroll: '#F4EAD6', glow: '#FFB84D' },
        ebony_celadon: { kaya: '#DFBA78', frame: '#292C33', brass: '#C4CFD9', bowl: '#4E3020', ceramic: '#84B59F', scroll: '#EAE2CE', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.kaya_gold;
    const glowHex = resolveHex(accentColor, pal.glow);

    const tableW = widthSpan * S;
    const tableD = 0.78 * S;
    const tableH = 0.74 * S;
    const gobanRise = 0.032 * S;
    const frameThick = 0.048 * S;
    const frameTopY = tableH - gobanRise;
    const boardW = Math.min(0.55 * S, tableW * 0.53);
    const boardD = boardW * 1.07;
    const boardThick = gobanRise + 0.026 * S;
    const apronH = 0.125 * S;
    const apronY = frameTopY - frameThick - apronH * 0.5 + 0.008 * S;
    const legH = frameTopY - frameThick + 0.018 * S;
    const wingW = (tableW - boardW) * 0.5;
    const wingX = boardW * 0.5 + wingW * 0.52;
    const drawerW = Math.min(0.42 * S, tableW * 0.42);

    const L = strictLayout({
        S, tableW, tableD, tableH, gobanRise, frameThick, frameTopY,
        boardW, boardD, boardThick, apronH, apronY, legH, wingW, wingX,
        drawerW, drawerH: 0.098 * S, drawerD: 0.46 * S, drawerStroke: 0.28 * S,
        stretcherY: 0.17 * S,
        rBowl: Math.min(0.066 * S, wingW * 0.34),
        rStone: ((boardW * 0.88) / 18) * 0.45,
        rCup: 0.032 * S,
        smooth: roleProfile.smoothness || 2.45
    });

    const matKaya = makeMat('mat_goban_kaya', 'wood_natural', { color: pal.kaya, roughness: 0.64, metalness: 0.02, microKind: 'wood' });
    const matFrame = makeMat('mat_table_frame', 'primary_surface', { color: pal.frame, roughness: 0.74, metalness: 0.03, microKind: 'wood' });
    const matBrass = makeMat('mat_table_brass', 'metal_hardware', { color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90 });
    const matBowl = makeMat('mat_goke_bowl', 'secondary_trim', { color: pal.bowl, roughness: 0.40, metalness: 0.04, clearcoat: 0.25, microKind: 'wood' });
    const matStoneBlack = makeMat('mat_stone_black', 'stone_mineral', { color: '#1F2329', roughness: 0.42, metalness: 0.04 });
    const matStoneWhite = makeMat('mat_stone_white', 'stone_mineral', { color: '#F6F2E8', roughness: 0.16, metalness: 0.05 });
    const matCeramic = makeMat('mat_tea_ceramic', 'cloth_accent', { color: pal.ceramic, roughness: 0.22, metalness: 0.04 });
    const matScroll = makeMat('mat_kifu_scroll', 'cloth_accent', { color: pal.scroll, roughness: 0.84, metalness: 0.01, microKind: 'cloth_fold' });
    const matLanternGlow = makeMat('mat_lantern_glow', 'emissive_core', {
        color: glowHex, roughness: 0.34, metalness: 0.02,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const matGridDecal = makeCanvasDecal('mat_goban_grid', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const pad = w * 0.045;
        const span = w - pad * 2;
        const step = span / 18;
        ctx.strokeStyle = 'rgba(28, 22, 16, 0.92)';
        ctx.lineWidth = Math.max(2, w * 0.0055);
        ctx.strokeRect(pad, pad, span, span);
        ctx.lineWidth = Math.max(1.2, w * 0.003);
        ctx.beginPath();
        for (let i = 1; i < 18; i++) {
            const p = pad + i * step;
            ctx.moveTo(p, pad);
            ctx.lineTo(p, pad + span);
            ctx.moveTo(pad, p);
            ctx.lineTo(pad + span, p);
        }
        ctx.stroke();
        ctx.fillStyle = 'rgba(24, 18, 12, 0.96)';
        const hoshi = [3, 9, 15];
        const rDot = w * 0.0085;
        for (const gx of hoshi) {
            for (const gz of hoshi) {
                ctx.beginPath();
                ctx.arc(pad + gx * step, pad + gz * step, rDot, 0, Math.PI * 2);
                ctx.fill();
            }
        }
    }, { size: 512, roughness: 0.48, metalness: 0.02, transparent: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.kaya_gold;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_goban_kaya) matByName.mat_goban_kaya.color.set(p.kaya);
        if (matByName.mat_table_frame) matByName.mat_table_frame.color.set(p.frame);
        if (matByName.mat_table_brass) matByName.mat_table_brass.color.set(p.brass);
        if (matByName.mat_goke_bowl) matByName.mat_goke_bowl.color.set(p.bowl);
        if (matByName.mat_tea_ceramic) matByName.mat_tea_ceramic.color.set(p.ceramic);
        if (matByName.mat_lantern_glow) {
            matByName.mat_lantern_glow.color.set(g);
            setDayEmissive(matByName.mat_lantern_glow, g, 0.22);
            setNightEmissive(matByName.mat_lantern_glow, g, 1.45);
        }
    });

    // Primary Massing: Table Frame + Raised Kaya Goban Slab + 19x19 Grid Decal
    const tableFrame = markNamedPart(makeMesh('table_frame_top', makeRoundedBox(L.tableW, L.frameThick, L.tableD, 0.016 * S, 2, L.smooth), matFrame));
    tableFrame.position.set(0, L.frameTopY - L.frameThick * 0.5, 0);
    animGroup.add(tableFrame);

    const gobanSlab = markNamedPart(makeMesh('goban_board_slab', bakeConvexEdgeHighlight(makeRoundedBox(L.boardW, L.boardThick, L.boardD, 0.012 * S, 2, 2.55)), matKaya));
    gobanSlab.position.set(0, L.tableH - L.boardThick * 0.5, 0);
    animGroup.add(gobanSlab);

    mountSurfaceDecal('goban_grid_decal', gobanSlab, matGridDecal, [L.boardW * 0.90, L.boardD * 0.90], {
        face: '+y', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: animGroup
    });

    // 4 Brass Corner Guards on Table Frame
    const cornerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, L.frameThick + 0.008 * S, 0.056 * S, 0.006 * S, 1, 2.5));
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const guard = makeMesh(`table_corner_brass_${tag}`, cornerGeo, matBrass);
            guard.position.set(sx * (L.tableW * 0.5 - 0.022 * S), L.frameTopY - L.frameThick * 0.5, sz * (L.tableD * 0.5 - 0.022 * S));
            animGroup.add(guard);
        }
    }
    cornerGeo.dispose();

    // Aprons: Rear Recessed Panel + Rear Scroll Cubby + Side Aprons + Front Flanking Aprons
    const apronBack = markNamedPart(makeMesh('table_apron_back', makeRecessedPanel(L.tableW - 0.14 * S, L.apronH, 0.044 * S, 0.024 * S, 0.018 * S, 0.006 * S), matFrame));
    apronBack.rotation.y = Math.PI;
    apronBack.position.set(0, L.apronY, -L.tableD * 0.5 + 0.065 * S);
    animGroup.add(apronBack);

    const scrollShelf = makeMesh('table_rear_scroll_shelf', makeRecessedPanel(L.tableW * 0.48, 0.072 * S, 0.105 * S, 0.012 * S, 0.055 * S, 0.005 * S, { upAxis: '+y' }), matFrame);
    scrollShelf.position.set(0, L.apronY - 0.058 * S, -L.tableD * 0.5 + 0.115 * S);
    animGroup.add(scrollShelf);

    const scrollGeo = makeLatheProfile([[0, 0], [0.018 * S, 0], [0.018 * S, 0.24 * S], [0, 0.24 * S]], 10);
    for (const [idx, zOff] of [-0.022 * S, 0.020 * S].entries()) {
        const scr = makeMesh(`table_rear_scroll_${idx + 1}`, scrollGeo, matScroll);
        scr.rotation.z = Math.PI * 0.5;
        scr.position.set(0.12 * S - idx * 0.015 * S, L.apronY - 0.048 * S, -L.tableD * 0.5 + 0.115 * S + zOff);
        animGroup.add(scr);
    }
    scrollGeo.dispose();

    const frontFlankW = Math.max(0.08 * S, (L.tableW - 0.18 * S - L.drawerW - 0.028 * S) * 0.5);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const sideApron = makeMesh(`table_apron_side_${tag}`, makeRoundedBox(0.036 * S, L.apronH, L.tableD - 0.14 * S, 0.008 * S, 1, 2.5), matFrame);
        sideApron.position.set(sgn * (L.tableW * 0.5 - 0.078 * S), L.apronY, 0);
        const frontFlank = makeMesh(`table_apron_front_${tag}`, makeRoundedBox(frontFlankW, L.apronH, 0.036 * S, 0.006 * S, 1, 2.5), matFrame);
        frontFlank.position.set(sgn * (L.drawerW * 0.5 + frontFlankW * 0.5 + 0.014 * S), L.apronY, L.tableD * 0.5 - 0.065 * S);
        animGroup.add(sideApron, frontFlank);
    }

    // 4 Turned Legs + Brass Ferrules + Stretchers + Slatted Lower Shelf
    const legGeo = makeLatheProfile([
        [0, 0], [0.020 * S, 0], [0.028 * S, 0.042 * S], [0.022 * S, 0.085 * S],
        [0.027 * S, L.stretcherY], [0.034 * S, L.legH * 0.72], [0.038 * S, L.legH], [0, L.legH]
    ], 12);
    const ferruleGeo = makeLatheProfile([
        [0, 0], [0.022 * S, 0], [0.030 * S, 0.042 * S], [0.024 * S, 0.068 * S], [0, 0.068 * S]
    ], 12);

    const legX = L.tableW * 0.5 - 0.082 * S;
    const legZ = L.tableD * 0.5 - 0.082 * S;
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const leg = markNamedPart(makeMesh(`table_leg_${tag}`, legGeo, matFrame));
            leg.position.set(sx * legX, 0, sz * legZ);
            const fer = makeMesh(`table_ferrule_${tag}`, ferruleGeo, matBrass);
            fer.position.set(sx * legX, 0, sz * legZ);
            animGroup.add(leg, fer);
        }
        makeStrutBetween(
            `table_stretcher_side_${sx > 0 ? 'l' : 'r'}`,
            [sx * legX, L.stretcherY, -legZ], [sx * legX, L.stretcherY, legZ],
            0.017 * S, matFrame, { parent: animGroup, embed: 0.015 * S }
        );
    }
    legGeo.dispose();
    ferruleGeo.dispose();

    makeStrutBetween('table_stretcher_center', [-legX, L.stretcherY, 0], [legX, L.stretcherY, 0], 0.016 * S, matFrame, { parent: animGroup, embed: 0.015 * S });
    for (const [idx, zOff] of [-0.14 * S, 0, 0.14 * S].entries()) {
        const slat = makeMesh(`table_lower_slat_${idx + 1}`, makeRoundedBox(legX * 2 - 0.03 * S, 0.016 * S, 0.072 * S, 0.005 * S, 1, 2.5), matFrame);
        slat.position.set(0, L.stretcherY + 0.018 * S, zOff);
        animGroup.add(slat);
    }

    // Articulated Front Sliding Drawer (prismatic_slide)
    const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_main_pivot', animGroup, [0, L.apronY, L.tableD * 0.5 - 0.055 * S], {
        role: 'drawer_slide', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [0, L.drawerStroke] }, defaultOpenRatio: openAmount
    }));
    const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_slide_offset', { pos: [0, 0, openAmount * L.drawerStroke] });

    const drawerBox = markNamedPart(makeMesh('table_drawer_box', makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.018 * S, L.drawerH * 0.76, 0.005 * S, { upAxis: '+y' }), matFrame));
    drawerBox.position.set(0, 0, -L.drawerD * 0.5);
    const drawerFront = makeMesh('table_drawer_front', bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.018 * S, L.drawerH + 0.014 * S, 0.024 * S, 0.007 * S, 2, 2.5)), matFrame);
    drawerFront.position.set(0, 0, 0.010 * S);
    const drawerEscutcheon = makeMesh('table_drawer_escutcheon', bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.032 * S, 0.010 * S, 0.004 * S, 1, 2.5)), matBrass);
    drawerEscutcheon.position.set(0, 0, 0.024 * S);
    const drawerPull = makeMesh('table_drawer_pull', bakeConvexEdgeHighlight(makeRoundedBox(0.064 * S, 0.014 * S, 0.016 * S, 0.005 * S, 1, 2.5)), matBrass);
    drawerPull.position.set(0, -0.008 * S, 0.034 * S);
    const kifuBook = makeMesh('drawer_kifu_book', makeRoundedBox(0.16 * S, 0.016 * S, 0.21 * S, 0.004 * S, 1, 2.5), matScroll);
    kifuBook.position.set(0.02 * S, -L.drawerH * 0.30, -L.drawerD * 0.36);
    kifuBook.rotation.y = 0.08;
    drawerOff.add(drawerBox, drawerFront, drawerEscutcheon, drawerPull, kifuBook);

    // Optional Match Set: Twin Turned Goke Bowls, Lids, Mid-Game Go Stones, Shoji Lantern & Teacup
    if (hasMatchSet) {
        const rB = L.rBowl;
        const bowlGeo = makeLatheProfile([
            [0, 0], [rB * 0.62, 0], [rB * 0.96, 0.032 * S], [rB, 0.056 * S],
            [rB * 0.88, 0.082 * S], [rB * 0.72, 0.086 * S], [rB * 0.66, 0.068 * S], [0, 0.062 * S]
        ], 14);
        const moundGeo = makeLatheProfile([
            [0, 0.060 * S], [rB * 0.64, 0.062 * S], [rB * 0.44, 0.076 * S], [0, 0.080 * S]
        ], 12);
        const lidGeo = makeLatheProfile([
            [0, 0], [rB * 0.42, 0], [rB * 0.82, 0.014 * S], [rB * 0.86, 0.022 * S],
            [rB * 0.74, 0.022 * S], [rB * 0.42, 0.008 * S], [0, 0.006 * S]
        ], 12);

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const bx = sgn * L.wingX;
            const bz = sgn > 0 ? 0.06 * S : -0.06 * S;
            const bowl = markNamedPart(makeMesh(`goke_bowl_${tag}`, bowlGeo, matBowl));
            bowl.position.set(bx, L.frameTopY - 0.003 * S, bz);
            const mound = makeMesh(`goke_stones_${tag}`, moundGeo, sgn > 0 ? matStoneBlack : matStoneWhite);
            mound.position.set(bx, L.frameTopY - 0.003 * S, bz);
            const lid = makeMesh(`goke_lid_${tag}`, lidGeo, matBowl);
            lid.position.set(bx, L.frameTopY - 0.002 * S, bz + sgn * 0.16 * S);
            animGroup.add(bowl, mound, lid);
        }
        bowlGeo.dispose();
        moundGeo.dispose();
        lidGeo.dispose();

        // Mid-Game Biconvex Go Stones on Exact 19x19 Grid Intersections
        const rS = L.rStone;
        const stoneH = Math.max(0.007 * S, rS * 0.56);
        const stoneGeo = makeLatheProfile([
            [0, 0], [rS * 0.68, stoneH * 0.12], [rS, stoneH * 0.48],
            [rS * 0.68, stoneH * 0.88], [0, stoneH]
        ], 8);
        const gridStepX = (L.boardW * 0.88) / 18;
        const gridStepZ = (L.boardD * 0.88) / 18;
        const placements = [
            [-6, -6, 'b'], [-6, -5, 'w'], [-5, -6, 'w'], [-4, -6, 'b'],
            [6, 6, 'w'], [6, 5, 'b'], [5, 6, 'b'], [4, 5, 'w'],
            [-6, 6, 'b'], [-5, 5, 'w'], [6, -6, 'w'], [5, -5, 'b'],
            [0, 0, 'b'], [1, 0, 'w']
        ];
        for (const [idx, [gx, gz, side]] of placements.entries()) {
            const st = makeMesh(`go_stone_${side}_${idx + 1}`, stoneGeo, side === 'b' ? matStoneBlack : matStoneWhite);
            st.position.set(gx * gridStepX, L.tableH - 0.001 * S, gz * gridStepZ);
            animGroup.add(st);
        }
        stoneGeo.dispose();

        // Miniature Shoji Table Lantern (Back-Left Wing, Localized Night Emissive)
        const lanX = L.wingX;
        const lanZ = -L.tableD * 0.30;
        const lanBase = markNamedPart(makeMesh('lantern_base', makeRoundedBox(0.115 * S, 0.020 * S, 0.115 * S, 0.006 * S, 1, 2.5), matFrame));
        lanBase.position.set(lanX, L.frameTopY + 0.008 * S, lanZ);
        const lanCore = markNamedPart(makeMesh('lantern_shoji_core', makeRoundedBox(0.082 * S, 0.135 * S, 0.082 * S, 0.006 * S, 1, 2.5), matLanternGlow, false));
        lanCore.position.set(lanX, L.frameTopY + 0.084 * S, lanZ);
        const lanCap = makeMesh('lantern_cap', bakeConvexEdgeHighlight(makeRoundedBox(0.122 * S, 0.018 * S, 0.122 * S, 0.006 * S, 1, 2.5)), matFrame);
        lanCap.position.set(lanX, L.frameTopY + 0.158 * S, lanZ);
        const lanFinial = makeMesh('lantern_finial', makeRoundedBox(0.026 * S, 0.020 * S, 0.026 * S, 0.006 * S, 1, 2.5), matBrass);
        lanFinial.position.set(lanX, L.frameTopY + 0.174 * S, lanZ);
        animGroup.add(lanBase, lanCore, lanCap, lanFinial);

        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                makeStrutBetween(
                    `lantern_post_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`,
                    [lanX + sx * 0.046 * S, L.frameTopY + 0.014 * S, lanZ + sz * 0.046 * S],
                    [lanX + sx * 0.046 * S, L.frameTopY + 0.154 * S, lanZ + sz * 0.046 * S],
                    0.0055 * S, matFrame, { parent: animGroup, embed: 0.006 * S }
                );
            }
        }

        // Celadon Teacup & Saucer (Front-Right Wing)
        const cupX = -L.wingX;
        const cupZ = L.tableD * 0.28;
        const saucerGeo = makeLatheProfile([[0, 0], [L.rCup * 1.35, 0], [L.rCup * 1.55, 0.010 * S], [L.rCup * 1.30, 0.012 * S], [0, 0.006 * S]], 12);
        const cupGeo = makeLatheProfile([[0, 0.006 * S], [L.rCup * 0.72, 0.008 * S], [L.rCup, 0.052 * S], [L.rCup * 0.86, 0.054 * S], [L.rCup * 0.74, 0.016 * S], [0, 0.014 * S]], 12);
        const saucer = makeMesh('tea_saucer', saucerGeo, matFrame);
        saucer.position.set(cupX, L.frameTopY - 0.002 * S, cupZ);
        const teacup = makeMesh('tea_cup', cupGeo, matCeramic);
        teacup.position.set(cupX, L.frameTopY - 0.002 * S, cupZ);
        animGroup.add(saucer, teacup);
        saucerGeo.dispose();
        cupGeo.dispose();
    }

    // Standard Sockets & Analytical Collider
    addSocket('tabletop_center', animGroup, [0, L.tableH, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('interior_socket', drawerOff, [0, -0.02 * S, -L.drawerD * 0.45], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    addSocket('cup_slot', animGroup, [-L.wingX, L.frameTopY, L.tableD * 0.28], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addAutoCollider(animGroup, { name: 'col_go_table_main', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}