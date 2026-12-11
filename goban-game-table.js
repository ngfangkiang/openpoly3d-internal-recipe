// Asset: goban_game_table | Pack: interior | OpenPoly3D V1.0 Recipe
export const meta = {
    id: 'goban_game_table',
    name: 'Artisan Go Board Game Table',
    pack: 'interior',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.78, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['game_table', 'openable_drawer', 'surface_placement'],
    sceneTags: ['go_board', 'goban', 'table', 'furniture', 'interior', 'east_asian', 'wood', 'vinyl_chibi'],
    region: ['east_asia'],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'kaya_walnut', options: ['kaya_walnut', 'lacquer_crimson', 'bamboo_jade'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        widthSpan: { type: 'number', group: 'proportion', default: 1.06, min: 0.92, max: 1.24, step: 0.08 },
        hasLanternAndTea: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Kaya & Walnut Goban', values: { colorway: 'kaya_walnut', accentColor: '', widthSpan: 1.06, hasLanternAndTea: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Bamboo Table', values: { colorway: 'bamboo_jade', accentColor: '', widthSpan: 0.92, hasLanternAndTea: false, openAmount: 0.0, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Grand Crimson Salon', values: { colorway: 'lacquer_crimson', accentColor: '', widthSpan: 1.24, hasLanternAndTea: true, openAmount: 0.8, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Evening Match Glow', values: { colorway: 'kaya_walnut', accentColor: '#FF9E2C', widthSpan: 1.08, hasLanternAndTea: true, openAmount: 0.4, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Tournament Clean', values: { colorway: 'bamboo_jade', accentColor: '#00E5FF', widthSpan: 1.14, hasLanternAndTea: false, openAmount: 0.2, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['zabuton_floor_stool', 'shoji_tea_cabinet', 'lantern_floor_stand', 'antique_scroll_rack'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['kaya_walnut', 'lacquer_crimson', 'bamboo_jade'], 'kaya_walnut');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const widthSpan = clamp(options.widthSpan, 0.92, 1.24, 1.06);
    const hasLanternAndTea = options.hasLanternAndTea !== undefined ? Boolean(options.hasLanternAndTea) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, widthSpan, hasLanternAndTea, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        kaya_walnut: { kaya: '#E0B46A', frame: '#5E3B22', bowl: '#7D4424', trim: '#D4A24C', ceramic: '#E8E2D0', tea: '#6B8E3A', glow: '#FF9E2C' },
        lacquer_crimson: { kaya: '#E6BD74', frame: '#6E2228', bowl: '#3B231C', trim: '#E0B052', ceramic: '#F2E7D5', tea: '#8C6A2E', glow: '#FFB347' },
        bamboo_jade: { kaya: '#DFC58C', frame: '#4C5E4A', bowl: '#8B653E', trim: '#B8C4D0', ceramic: '#C8DFD4', tea: '#5B8C4A', glow: '#FFE8A3' }
    };
    const pal = PALETTES[colorway] || PALETTES.kaya_walnut;
    const glowHex = resolveHex(accentColor, pal.glow);

    const tableW = widthSpan * S;
    const tableD = 0.84 * S;
    const frameThick = 0.048 * S;
    const frameTopY = 0.715 * S;
    const boardW = 0.50 * S;
    const boardD = 0.54 * S;
    const boardThick = 0.044 * S;
    const boardTopY = frameTopY + boardThick - 0.008 * S;
    const apronH = 0.125 * S;
    const apronY = frameTopY - frameThick - apronH * 0.5 + 0.006 * S;
    const legH = frameTopY - frameThick + 0.015 * S;
    const drawerW = 0.34 * S;
    const drawerH = 0.095 * S;
    const drawerD = 0.29 * S;
    const drawerStroke = 0.21 * S;
    const decalW = boardW * 0.94;
    const decalD = boardD * 0.94;
    const gridFrac = 440 / 512;
    const rStone = (decalW * gridFrac / 18) * 0.45;
    const rBowl = 0.066 * S;
    const rLid = 0.062 * S;
    const wingX = boardW * 0.5 + (tableW - boardW) * 0.25;

    const L = strictLayout({
        S, tableW, tableD, frameThick, frameTopY,
        boardW, boardD, boardThick, boardTopY,
        apronH, apronY, legH,
        drawerW, drawerH, drawerD, drawerStroke,
        decalW, decalD, gridFrac, rStone, rBowl, rLid, wingX,
        stretcherY: 0.16 * S,
        legInsetX: tableW * 0.5 - 0.075 * S,
        legInsetZ: tableD * 0.5 - 0.075 * S
    });

    const matKaya = makeMat('mat_goban_kaya', 'wood_natural', { color: pal.kaya, roughness: 0.62, metalness: 0.02, microKind: 'wood', weathering: roleProfile.weatheringPreset });
    const matFrame = makeMat('mat_goban_frame', 'primary_surface', { color: pal.frame, roughness: 0.72, metalness: 0.03, microKind: 'wood', weathering: roleProfile.weatheringPreset });
    const matBowl = makeMat('mat_goban_bowl', 'secondary_trim', { color: pal.bowl, roughness: 0.42, metalness: 0.04, microKind: 'wood' });
    const matTrim = makeMat('mat_goban_trim', 'metal_hardware', { color: pal.trim, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90 });
    const matStoneB = makeMat('mat_goban_stone_b', 'stone_mineral', { color: '#24272D', roughness: 0.22, metalness: 0.06 });
    const matStoneW = makeMat('mat_goban_stone_w', 'stone_mineral', { color: '#F5EFE2', roughness: 0.14, metalness: 0.04 });
    const matCeramic = makeMat('mat_goban_ceramic', 'secondary_trim', { color: pal.ceramic, roughness: 0.18, metalness: 0.04 });
    const matTea = makeMat('mat_goban_tea', 'secondary_trim', { color: pal.tea, roughness: 0.10, metalness: 0.08 });
    const matGlow = makeMat('mat_goban_glow', 'emissive_core', {
        color: glowHex, roughness: 0.34, metalness: 0.0,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    const matGrid = makeCanvasDecal('mat_goban_grid_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const pad = 36;
        const span = w - pad * 2;
        const step = span / 18;

        ctx.strokeStyle = 'rgba(130, 86, 36, 0.16)';
        ctx.lineWidth = 2;
        for (let i = 0; i < 28; i++) {
            const gx = (i / 27) * w;
            ctx.beginPath();
            ctx.moveTo(gx, 8);
            ctx.lineTo(gx + Math.sin(i * 1.3) * 4, h - 8);
            ctx.stroke();
        }

        ctx.strokeStyle = '#231C15';
        ctx.lineWidth = 3.2;
        ctx.strokeRect(pad, pad, span, span);

        ctx.lineWidth = 1.7;
        for (let i = 1; i < 18; i++) {
            const pos = pad + i * step;
            ctx.beginPath();
            ctx.moveTo(pos, pad);
            ctx.lineTo(pos, pad + span);
            ctx.moveTo(pad, pos);
            ctx.lineTo(pad + span, pos);
            ctx.stroke();
        }

        ctx.fillStyle = '#1C1610';
        const hoshi = [3, 9, 15];
        for (const hx of hoshi) {
            for (const hz of hoshi) {
                ctx.beginPath();
                ctx.arc(pad + hx * step, pad + hz * step, 4.4, 0, Math.PI * 2);
                ctx.fill();
            }
        }
    }, { width: 512, height: 512, roughness: 0.56, metalness: 0.02, transparent: true, alphaTest: 0.08 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.kaya_walnut;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_goban_kaya) matByName.mat_goban_kaya.color.set(p.kaya);
        if (matByName.mat_goban_frame) matByName.mat_goban_frame.color.set(p.frame);
        if (matByName.mat_goban_bowl) matByName.mat_goban_bowl.color.set(p.bowl);
        if (matByName.mat_goban_trim) matByName.mat_goban_trim.color.set(p.trim);
        if (matByName.mat_goban_ceramic) matByName.mat_goban_ceramic.color.set(p.ceramic);
        if (matByName.mat_goban_tea) matByName.mat_goban_tea.color.set(p.tea);
        if (matByName.mat_goban_glow) {
            matByName.mat_goban_glow.color.set(g);
            setDayEmissive(matByName.mat_goban_glow, g, 0.28);
            setNightEmissive(matByName.mat_goban_glow, g, 1.55);
        }
    });

    // Primary massing: hardwood frame + thick raised Kaya Goban slab + 19x19 grid decal
    const frameMesh = markNamedPart(makeMesh('goban_table_frame', bakeConvexEdgeHighlight(makeRoundedBox(L.tableW, L.frameThick, L.tableD, 0.016 * S, 2, roleProfile.smoothness)), matFrame));
    frameMesh.position.set(0, L.frameTopY - L.frameThick * 0.5, 0);
    animGroup.add(frameMesh);

    const boardSlab = markNamedPart(makeMesh('goban_board_slab', bakeConvexEdgeHighlight(makeRoundedBox(L.boardW, L.boardThick, L.boardD, 0.012 * S, 2, 2.5)), matKaya));
    boardSlab.position.set(0, L.boardTopY - L.boardThick * 0.5, 0);
    animGroup.add(boardSlab);

    const gridDecal = mountSurfaceDecal('goban_grid_decal', boardSlab, matGrid, [L.decalW, L.decalD], {
        face: '+y', surfaceOffset: 0.0045, conformToSurface: 'auto'
    });
    if (gridDecal) markNamedPart(gridDecal);

    // Brass corner accent brackets around outer table frame
    const cornerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, L.frameThick + 0.006 * S, 0.056 * S, 0.008 * S, 1, 2.5));
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const corner = makeMesh(`goban_corner_trim_${tag}`, cornerGeo, matTrim);
            corner.position.set(sx * (L.tableW * 0.5 - 0.022 * S), L.frameTopY - L.frameThick * 0.5, sz * (L.tableD * 0.5 - 0.022 * S));
            animGroup.add(corner);
        }
    }
    cornerGeo.dispose();

    // Perimeter aprons with clean open center bays for front (+Z) and rear (-Z) stone drawers
    const cheekW = (L.tableW - 0.14 * S - L.drawerW - 0.028 * S) * 0.5;
    for (const sz of [-1, 1]) {
        const zTag = sz > 0 ? 'f' : 'b';
        const az = sz * (L.tableD * 0.5 - 0.065 * S);
        for (const sx of [-1, 1]) {
            const xTag = sx > 0 ? 'l' : 'r';
            const cheek = makeMesh(`goban_apron_${zTag}_${xTag}`, makeRecessedPanel(cheekW, L.apronH, 0.036 * S, 0.018 * S, 0.014 * S, 0.005 * S), matFrame);
            if (sz < 0) cheek.rotation.y = Math.PI;
            cheek.position.set(sx * (L.drawerW * 0.5 + 0.014 * S + cheekW * 0.5), L.apronY, az);
            animGroup.add(cheek);
        }
    }
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const sideApron = markNamedPart(makeMesh(`goban_apron_side_${tag}`, makeRecessedPanel(0.038 * S, L.apronH, L.tableD - 0.15 * S, 0.020 * S, 0.014 * S, 0.005 * S, { upAxis: sx > 0 ? '+x' : '-x' }), matFrame));
        sideApron.position.set(sx * (L.tableW * 0.5 - 0.065 * S), L.apronY, 0);
        animGroup.add(sideApron);
    }

    // Four sculpted turned Kuchinashi-inspired legs + brass ferrules + H-stretchers + slatted lower shelf
    const legGeo = makeLatheProfile([
        [0, 0], [0.022 * S, 0], [0.026 * S, 0.05 * S], [0.030 * S, 0.24 * S],
        [0.038 * S, L.legH - 0.12 * S], [0.044 * S, L.legH - 0.06 * S],
        [0.036 * S, L.legH], [0, L.legH]
    ], 12);
    const ferruleGeo = makeLatheProfile([
        [0, 0], [0.0245 * S, 0], [0.0285 * S, 0.055 * S], [0.027 * S, 0.062 * S], [0, 0.062 * S]
    ], 12);

    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const lx = sx * L.legInsetX;
            const lz = sz * L.legInsetZ;
            const leg = markNamedPart(makeMesh(`goban_leg_${tag}`, legGeo, matFrame));
            leg.position.set(lx, 0, lz);
            const fer = makeMesh(`goban_ferrule_${tag}`, ferruleGeo, matTrim);
            fer.position.set(lx, 0, lz);
            animGroup.add(leg, fer);
        }
        makeStrutBetween(`goban_stretcher_${sx > 0 ? 'l' : 'r'}`, [sx * L.legInsetX, L.stretcherY, -L.legInsetZ], [sx * L.legInsetX, L.stretcherY, L.legInsetZ], 0.017 * S, matFrame, { parent: animGroup, embed: 0.015 * S });
    }
    legGeo.dispose();
    ferruleGeo.dispose();

    const crossZ = L.tableD * 0.24;
    makeStrutBetween('goban_stretcher_cross_f', [-L.legInsetX, L.stretcherY, crossZ], [L.legInsetX, L.stretcherY, crossZ], 0.015 * S, matFrame, { parent: animGroup, embed: 0.015 * S });
    makeStrutBetween('goban_stretcher_cross_b', [-L.legInsetX, L.stretcherY, -crossZ], [L.legInsetX, L.stretcherY, -crossZ], 0.015 * S, matFrame, { parent: animGroup, embed: 0.015 * S });

    const slatGeo = makeRoundedBox(L.tableW * 0.62, 0.016 * S, 0.082 * S, 0.005 * S, 1, 2.5);
    for (let i = -1; i <= 1; i++) {
        const slat = makeMesh(`goban_shelf_slat_${i + 2}`, slatGeo, matKaya);
        slat.position.set(0, L.stretcherY + 0.014 * S, i * 0.115 * S);
        animGroup.add(slat);
    }
    slatGeo.dispose();

    // Shared biconvex Go stone geometry (watertight lathe)
    const stoneGeo = makeLatheProfile([
        [0, 0], [L.rStone * 0.62, 0.0012 * S], [L.rStone, 0.0046 * S],
        [L.rStone * 0.62, 0.0082 * S], [0, 0.0094 * S]
    ], 10);

    // Twin player drawers (front +Z and rear -Z) with prismatic_slide joints + spare stones inside
    const buildDrawer = (sideTag, dirZ) => {
        const pivotZ = dirZ * (L.tableD * 0.5 - 0.055 * S);
        const pivot = markNamedPart(mountPivotAtLocal(`drawer_${sideTag}_pivot`, animGroup, [0, L.apronY, pivotZ], {
            role: 'drawer_slide', kind: 'prismatic_slide', axes: ['z'],
            limitsMeters: { z: dirZ > 0 ? [0, L.drawerStroke] : [-L.drawerStroke, 0] },
            defaultOpenRatio: openAmount
        }));
        const off = makeOffsetGroup(pivot, `drawer_${sideTag}_offset`, { pos: [0, 0, dirZ * openAmount * L.drawerStroke] });
        const box = markNamedPart(makeMesh(`goban_drawer_box_${sideTag}`, makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.018 * S, L.drawerH * 0.76, 0.005 * S, { upAxis: '+y' }), matKaya));
        box.position.set(0, 0, -dirZ * L.drawerD * 0.5);
        const face = makeMesh(`goban_drawer_face_${sideTag}`, bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.014 * S, L.drawerH + 0.012 * S, 0.022 * S, 0.007 * S, 2, 2.5)), matFrame);
        face.position.set(0, 0, dirZ * 0.008 * S);
        const pull = makeMesh(`goban_drawer_pull_${sideTag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.018 * S, 0.020 * S, 0.005 * S, 1, 2.6)), matTrim);
        pull.position.set(0, 0, dirZ * 0.024 * S);
        off.add(box, face, pull);

        const stoneMat = dirZ > 0 ? matStoneB : matStoneW;
        for (let i = 0; i < 3; i++) {
            const st = makeMesh(`goban_drawer_stone_${sideTag}_${i}`, stoneGeo, stoneMat);
            st.position.set((i - 1) * 0.042 * S + (rand() - 0.5) * 0.01 * S, -L.drawerH * 0.25, -dirZ * (0.10 * S + i * 0.035 * S));
            off.add(st);
        }
        return off;
    };

    const drawerFrontOff = buildDrawer('front', 1);
    const drawerBackOff = buildDrawer('back', -1);

    // Sculpted 3D Go stones arranged on exact 19x19 intersections (classic opening fuseki + skirmish)
    const stonePlacements = [
        { ix: 3, iz: 3, c: 'b' }, { ix: 15, iz: 3, c: 'w' }, { ix: 15, iz: 15, c: 'b' }, { ix: 3, iz: 15, c: 'w' },
        { ix: 5, iz: 3, c: 'w' }, { ix: 3, iz: 5, c: 'b' }, { ix: 4, iz: 4, c: 'w' }, { ix: 4, iz: 5, c: 'b' },
        { ix: 13, iz: 3, c: 'b' }, { ix: 15, iz: 5, c: 'w' }, { ix: 14, iz: 4, c: 'b' }, { ix: 16, iz: 4, c: 'w' },
        { ix: 9, iz: 9, c: 'b' }, { ix: 10, iz: 9, c: 'w' }, { ix: 9, iz: 10, c: 'w' }, { ix: 10, iz: 10, c: 'b' }
    ];
    for (let i = 0; i < stonePlacements.length; i++) {
        const sp = stonePlacements[i];
        const u = ((sp.ix / 18) - 0.5) * L.gridFrac;
        const v = ((sp.iz / 18) - 0.5) * L.gridFrac;
        const st = makeMesh(`go_stone_${sp.c}_${i}`, stoneGeo, sp.c === 'b' ? matStoneB : matStoneW);
        st.position.set(u * L.decalW, L.boardTopY + 0.0038 * S, v * L.decalD);
        animGroup.add(st);
    }

    // Twin turned wooden Go stone bowls (Goke): closed on left wing, open + inverted prisoner lid on right wing
    const bowlGeo = makeLatheProfile([
        [0, 0], [L.rBowl * 0.55, 0], [L.rBowl * 0.92, 0.022 * S], [L.rBowl, 0.052 * S],
        [L.rBowl * 0.86, 0.078 * S], [L.rBowl * 0.72, 0.082 * S],
        [L.rBowl * 0.62, 0.074 * S], [L.rBowl * 0.62, 0.020 * S], [0, 0.016 * S]
    ], 14);
    const lidGeo = makeLatheProfile([
        [0, 0], [L.rLid * 0.68, 0], [L.rLid, 0.008 * S], [L.rLid * 0.94, 0.020 * S],
        [L.rLid * 0.45, 0.028 * S], [0, 0.030 * S]
    ], 14);
    const moundGeo = makeLatheProfile([
        [0, 0], [L.rBowl * 0.64, 0], [L.rBowl * 0.58, 0.018 * S], [0, 0.028 * S]
    ], 10);

    const bowlL = markNamedPart(makeMesh('goke_bowl_l', bowlGeo, matBowl));
    bowlL.position.set(L.wingX, L.frameTopY - 0.004 * S, 0.15 * S);
    const lidL = makeMesh('goke_lid_l', lidGeo, matBowl);
    lidL.position.set(L.wingX, L.frameTopY + 0.072 * S, 0.15 * S);
    animGroup.add(bowlL, lidL);

    const bowlR = markNamedPart(makeMesh('goke_bowl_r', bowlGeo, matBowl));
    bowlR.position.set(-L.wingX, L.frameTopY - 0.004 * S, -0.10 * S);
    const moundR = makeMesh('goke_stones_mound_r', moundGeo, matStoneB);
    moundR.position.set(-L.wingX, L.frameTopY + 0.048 * S, -0.10 * S);
    const lidR = makeMesh('goke_lid_r_inverted', lidGeo, matBowl);
    lidR.rotation.x = Math.PI;
    lidR.position.set(-L.wingX, L.frameTopY + 0.026 * S, 0.075 * S);
    animGroup.add(bowlR, moundR, lidR);

    for (let i = 0; i < 2; i++) {
        const cap = makeMesh(`goke_captured_stone_${i}`, stoneGeo, matStoneW);
        cap.position.set(-L.wingX + (i === 0 ? -0.015 * S : 0.016 * S), L.frameTopY + 0.014 * S, 0.075 * S + (i === 0 ? -0.008 * S : 0.010 * S));
        animGroup.add(cap);
    }

    bowlGeo.dispose();
    lidGeo.dispose();
    moundGeo.dispose();
    stoneGeo.dispose();

    // Optional structure props: Andon shoji table lantern (rear-left) + ceramic teacup on saucer (front-right)
    if (hasLanternAndTea) {
        const lx = L.wingX;
        const lz = -0.21 * S;
        const lanW = 0.115 * S;
        const lanH = 0.195 * S;
        const lanBase = markNamedPart(makeMesh('andon_lantern_base', bakeConvexEdgeHighlight(makeRoundedBox(lanW, 0.022 * S, lanW, 0.006 * S, 1, 2.5)), matFrame));
        lanBase.position.set(lx, L.frameTopY + 0.009 * S, lz);
        const lanCap = makeMesh('andon_lantern_cap', bakeConvexEdgeHighlight(makeRoundedBox(lanW + 0.010 * S, 0.018 * S, lanW + 0.010 * S, 0.006 * S, 1, 2.5)), matFrame);
        lanCap.position.set(lx, L.frameTopY + lanH + 0.008 * S, lz);
        const lanCore = markNamedPart(makeMesh('andon_washi_core', makeRoundedBox(lanW * 0.78, lanH - 0.022 * S, lanW * 0.78, 0.008 * S, 1, 2.5), matGlow, false));
        lanCore.position.set(lx, L.frameTopY + lanH * 0.5 + 0.010 * S, lz);
        animGroup.add(lanBase, lanCap, lanCore);

        const postOff = lanW * 0.42;
        for (const px of [-1, 1]) {
            for (const pz of [-1, 1]) {
                makeStrutBetween(`andon_post_${px > 0 ? 'l' : 'r'}_${pz > 0 ? 'f' : 'b'}`, [lx + px * postOff, L.frameTopY + 0.014 * S, lz + pz * postOff], [lx + px * postOff, L.frameTopY + lanH + 0.004 * S, lz + pz * postOff], 0.0065 * S, matFrame, { parent: animGroup, embed: 0.006 * S });
            }
        }

        const tx = -L.wingX;
        const tz = 0.255 * S;
        const saucerGeo = makeLatheProfile([[0, 0], [0.036 * S, 0], [0.050 * S, 0.008 * S], [0.044 * S, 0.011 * S], [0.030 * S, 0.005 * S], [0, 0.005 * S]], 12);
        const cupGeo = makeLatheProfile([[0, 0], [0.024 * S, 0], [0.033 * S, 0.024 * S], [0.035 * S, 0.062 * S], [0.030 * S, 0.062 * S], [0.028 * S, 0.018 * S], [0, 0.014 * S]], 12);
        const teaGeo = makeLatheProfile([[0, 0], [0.031 * S, 0], [0.031 * S, 0.004 * S], [0, 0.004 * S]], 10);

        const saucer = makeMesh('tea_saucer', saucerGeo, matBowl);
        saucer.position.set(tx, L.frameTopY - 0.003 * S, tz);
        const cup = markNamedPart(makeMesh('tea_cup', cupGeo, matCeramic));
        cup.position.set(tx, L.frameTopY + 0.002 * S, tz);
        cup.rotation.y = (rand() - 0.5) * 0.5;
        const tea = makeMesh('tea_liquid', teaGeo, matTea, false);
        tea.position.set(tx, L.frameTopY + 0.046 * S, tz);
        animGroup.add(saucer, cup, tea);

        saucerGeo.dispose();
        cupGeo.dispose();
        teaGeo.dispose();
    }

    addSocket('tabletop_center', animGroup, [0, L.boardTopY, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('interior_socket', drawerFrontOff, [0, -0.015 * S, -L.drawerD * 0.5], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    addSocket('slot_1', drawerBackOff, [0, -0.015 * S, L.drawerD * 0.5], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    addSocket('cup_slot', animGroup, [-L.wingX, L.frameTopY, 0.255 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addAutoCollider(animGroup, { name: 'col_goban_table', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}