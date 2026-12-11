// Asset: urban_cafe_table | Pack: interior | OpenPoly3D V1.0 Recipe
// Role: Urban sidewalk bistro & cafe table with cast-iron scrolled pedestal, brass rim, bag hooks & optional latte/lantern/menu setting
export const meta = {
    id: 'urban_cafe_table',
    name: 'Urban Cafe Table',
    pack: 'interior',
    archetype: 'ergonomic_furniture',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.62, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['cafe_dining_table', 'surface_placement', 'sidewalk_seating_hub'],
    sceneTags: ['cafe', 'bistro', 'table', 'urban', 'coffee', 'furniture', 'interior', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'paris_marble', options: ['paris_marble', 'espresso_walnut', 'terracotta_bistro'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        tableSize: { type: 'number', group: 'proportion', default: 0.82, min: 0.68, max: 0.98, step: 0.06 },
        tableShape: { type: 'select', group: 'structure', default: 'round', options: ['round', 'square'] },
        hasTableSetting: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.92, max: 1.10, step: 0.02 }
    },
    presets: {
        default_hero: { label: 'Parisian Marble Bistro', values: { colorway: 'paris_marble', accentColor: '', tableSize: 0.82, tableShape: 'round', hasTableSetting: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Espresso Table', values: { colorway: 'espresso_walnut', accentColor: '', tableSize: 0.68, tableShape: 'round', hasTableSetting: false, nightMode: false, scale: 0.94 } },
        grand_max: { label: 'Terracotta Square Bistro', values: { colorway: 'terracotta_bistro', accentColor: '', tableSize: 0.98, tableShape: 'square', hasTableSetting: true, nightMode: false, scale: 1.08 } },
        night_or_state: { label: 'Evening Candlelight Cafe', values: { colorway: 'paris_marble', accentColor: '#FF9E2C', tableSize: 0.86, tableShape: 'round', hasTableSetting: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Clean Square Cafe Table', values: { colorway: 'espresso_walnut', accentColor: '#FFB347', tableSize: 0.84, tableShape: 'square', hasTableSetting: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['urban_bistro_chair', 'cafe_espresso_bar', 'sidewalk_menu_chalkboard', 'cafe_pastry_display'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, rand, strictLayout, inferSpatialPropRoleProfile,
        makeGroup, makeMat, makeMesh, makeRoundedBox, makeRecessedPanel,
        makeLatheProfile, makeTaperedTube, makeStrutBetween, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['paris_marble', 'espresso_walnut', 'terracotta_bistro'], 'paris_marble');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const tableSize = clamp(options.tableSize, 0.68, 0.98, 0.82);
    const tableShape = pick(options.tableShape, ['round', 'square'], 'round');
    const hasTableSetting = options.hasTableSetting !== undefined ? Boolean(options.hasTableSetting) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.92, 1.10, 1.0);

    setAppliedOptions({ colorway, accentColor, tableSize, tableShape, hasTableSetting, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        paris_marble: {
            top: '#F2ECE1', wood: '#6E4726', iron: '#2A3038', brass: '#D4A24C',
            ceramic: '#FFF6E5', coffee: '#3B2314', linen: '#E8DFCF', glow: '#FF9E2C', board: '#262C33'
        },
        espresso_walnut: {
            top: '#8A5A36', wood: '#57361C', iron: '#23262C', brass: '#C99642',
            ceramic: '#DCE6DF', coffee: '#331D10', linen: '#F3EAD8', glow: '#FFB347', board: '#22272E'
        },
        terracotta_bistro: {
            top: '#D47B5A', wood: '#75482B', iron: '#333A3F', brass: '#DEB056',
            ceramic: '#FFF5E4', coffee: '#3D2212', linen: '#EFE6D5', glow: '#FF8C32', board: '#2B3238'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.paris_marble;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        tableW: tableSize * S,
        rTop: tableSize * 0.5 * S,
        tableH: 0.74 * S,
        topThick: 0.044 * S,
        apronH: 0.036 * S,
        rCol: 0.044 * S,
        rBell: 0.095 * S,
        bellH: 0.21 * S,
        footSpan: Math.min(tableSize * 0.40, 0.34) * S,
        footPadH: 0.022 * S,
        rFootPad: 0.028 * S,
        spiderSpan: tableSize * 0.30 * S,
        smoothness: roleProfile.smoothness || 2.45
    });

    const matTop = makeMat('mat_cafe_top', 'primary_surface', {
        color: pal.top, roughness: 0.38, metalness: 0.04, microKind: colorway === 'espresso_walnut' ? 'wood' : 'stone'
    });
    const matWood = makeMat('mat_cafe_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.74, metalness: 0.02
    });
    const matIron = makeMat('mat_cafe_iron', 'secondary_trim', {
        color: pal.iron, roughness: 0.54, metalness: 0.44, hdrMetalness: 0.76, microKind: 'metal'
    });
    const matBrass = makeMat('mat_cafe_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matCeramic = makeMat('mat_cafe_ceramic', 'primary_surface', {
        color: pal.ceramic, roughness: 0.18, metalness: 0.04
    });
    const matCoffee = makeMat('mat_cafe_coffee', 'secondary_trim', {
        color: pal.coffee, roughness: 0.12, metalness: 0.05
    });
    const matLinen = makeMat('mat_cafe_linen', 'cloth_accent', {
        color: pal.linen, roughness: 0.88, metalness: 0.0, microKind: 'cloth_fold'
    });
    const matWax = makeMat('mat_cafe_wax', 'secondary_trim', {
        color: '#FFF4DC', roughness: 0.82, metalness: 0.0
    });
    const matBoard = makeMat('mat_cafe_board', 'secondary_trim', {
        color: pal.board, roughness: 0.78, metalness: 0.04
    });
    const matGlass = makeMat('mat_cafe_glass', 'glass_clear', {
        color: '#DDF2FA', roughness: 0.10, metalness: 0.10,
        transparent: true, opacity: 0.34, depthWrite: false, side: THREE.FrontSide
    });
    const matFlame = makeMat('mat_cafe_flame', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.04,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.85 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.85, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.paris_marble;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_cafe_top) matByName.mat_cafe_top.color.set(p.top);
        if (matByName.mat_cafe_wood) matByName.mat_cafe_wood.color.set(p.wood);
        if (matByName.mat_cafe_iron) matByName.mat_cafe_iron.color.set(p.iron);
        if (matByName.mat_cafe_brass) matByName.mat_cafe_brass.color.set(p.brass);
        if (matByName.mat_cafe_ceramic) matByName.mat_cafe_ceramic.color.set(p.ceramic);
        if (matByName.mat_cafe_linen) matByName.mat_cafe_linen.color.set(p.linen);
        if (matByName.mat_cafe_board) matByName.mat_cafe_board.color.set(p.board);
        if (matByName.mat_cafe_flame) {
            matByName.mat_cafe_flame.color.set(g);
            setDayEmissive(matByName.mat_cafe_flame, g, 0.35);
            setNightEmissive(matByName.mat_cafe_flame, g, 1.85);
        }
    });

    const topGroup = makeGroup('cafe_tabletop_group');
    const baseGroup = makeGroup('cafe_pedestal_group');
    animGroup.add(topGroup, baseGroup);

    const topBotY = L.tableH - L.topThick;

    if (tableShape === 'round') {
        const slabGeo = makeLatheProfile([
            [0, 0],
            [L.rTop - 0.010 * S, 0],
            [L.rTop, 0.008 * S],
            [L.rTop, L.topThick - 0.008 * S],
            [L.rTop - 0.010 * S, L.topThick],
            [0, L.topThick]
        ], 28);
        const topSlab = markNamedPart(makeMesh('table_top_slab', slabGeo, matTop));
        topSlab.position.set(0, topBotY, 0);
        topGroup.add(topSlab);
        slabGeo.dispose();

        const rimPts = [];
        const rimSegs = 28;
        const rRim = L.rTop + 0.002 * S;
        for (let i = 0; i < rimSegs; i++) {
            const a = (i / rimSegs) * Math.PI * 2;
            rimPts.push([Math.cos(a) * rRim, topBotY + L.topThick * 0.5, Math.sin(a) * rRim]);
        }
        const rimGeo = makeTaperedTube(rimPts, 0.015 * S, rimSegs * 2, 8, { closed: true, profile: 'd_trim', aspect: 1.15, normalHint: [0, 1, 0] });
        const brassRim = markNamedPart(makeMesh('table_brass_rim', rimGeo, matBrass));
        topGroup.add(brassRim);
        rimGeo.dispose();

        const apronGeo = makeLatheProfile([
            [0, 0],
            [L.rTop * 0.80, 0],
            [L.rTop * 0.84, L.apronH],
            [0, L.apronH]
        ], 20);
        const apronMesh = markNamedPart(makeMesh('table_under_apron', apronGeo, matWood));
        apronMesh.position.set(0, topBotY - L.apronH + 0.008 * S, 0);
        topGroup.add(apronMesh);
        apronGeo.dispose();
    } else {
        const topSlab = markNamedPart(makeMesh('table_top_slab', makeRoundedBox(L.tableW, L.topThick, L.tableW, 0.018 * S, 2, L.smoothness), matTop));
        topSlab.position.set(0, topBotY + L.topThick * 0.5, 0);
        topGroup.add(topSlab);

        const trimH = L.topThick - 0.012 * S;
        const trimThick = 0.012 * S;
        const trimLen = L.tableW - 0.028 * S;
        const edgeDefs = [
            { tag: 'f', pos: [0, topBotY + L.topThick * 0.5, L.rTop + 0.002 * S], size: [trimLen, trimH, trimThick] },
            { tag: 'b', pos: [0, topBotY + L.topThick * 0.5, -L.rTop - 0.002 * S], size: [trimLen, trimH, trimThick] },
            { tag: 'l', pos: [L.rTop + 0.002 * S, topBotY + L.topThick * 0.5, 0], size: [trimThick, trimH, trimLen] },
            { tag: 'r', pos: [-L.rTop - 0.002 * S, topBotY + L.topThick * 0.5, 0], size: [trimThick, trimH, trimLen] }
        ];
        for (const e of edgeDefs) {
            const bar = makeMesh(`table_brass_rim_${e.tag}`, bakeConvexEdgeHighlight(makeRoundedBox(e.size[0], e.size[1], e.size[2], 0.004 * S, 1, 2.5)), matBrass);
            bar.position.set(e.pos[0], e.pos[1], e.pos[2]);
            topGroup.add(bar);
        }
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const cap = makeMesh(`table_corner_cap_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, trimH + 0.004 * S, 0.036 * S, 0.008 * S, 1, 2.5)), matBrass);
                cap.position.set(sx * (L.rTop - 0.010 * S), topBotY + L.topThick * 0.5, sz * (L.rTop - 0.010 * S));
                topGroup.add(cap);
            }
        }

        const apronW = L.tableW * 0.80;
        const apronMesh = markNamedPart(makeMesh('table_under_apron', makeRoundedBox(apronW, L.apronH, apronW, 0.012 * S, 2, 2.5), matWood));
        apronMesh.position.set(0, topBotY - L.apronH * 0.5 + 0.008 * S, 0);
        topGroup.add(apronMesh);
    }

    const spiderY = topBotY - L.apronH - 0.004 * S;
    const spiderHubGeo = makeLatheProfile([
        [0, 0], [0.068 * S, 0], [0.072 * S, 0.018 * S], [0.056 * S, 0.028 * S], [0, 0.028 * S]
    ], 14);
    const spiderHub = markNamedPart(makeMesh('table_spider_plate', spiderHubGeo, matIron));
    spiderHub.position.set(0, spiderY - 0.012 * S, 0);
    topGroup.add(spiderHub);
    spiderHubGeo.dispose();

    const boltGeo = makeLatheProfile([[0, 0], [0.009 * S, 0], [0.009 * S, 0.010 * S], [0.006 * S, 0.014 * S], [0, 0.014 * S]], 6);
    for (let i = 0; i < 4; i++) {
        const ang = (i * Math.PI * 0.5) + Math.PI * 0.25;
        const bx = Math.cos(ang) * L.spiderSpan;
        const bz = Math.sin(ang) * L.spiderSpan;
        makeStrutBetween(`table_spider_arm_${i}`, [0, spiderY - 0.002 * S, 0], [bx, spiderY + 0.012 * S, bz], [0.014 * S, 0.011 * S], matIron, { parent: topGroup, embed: 0.012 * S });
        const bolt = makeMesh(`table_spider_bolt_${i}`, boltGeo, matBrass);
        bolt.position.set(bx * 0.82, spiderY - 0.006 * S, bz * 0.82);
        topGroup.add(bolt);
    }
    boltGeo.dispose();

    for (const sgn of [-1, 1]) {
        const hx = sgn * (L.rTop * 0.62);
        const hy = topBotY - L.apronH + 0.010 * S;
        const hookGeo = makeTaperedTube([
            [hx, hy + 0.012 * S, 0],
            [hx, hy - 0.026 * S, 0],
            [hx + sgn * 0.018 * S, hy - 0.044 * S, 0],
            [hx + sgn * 0.036 * S, hy - 0.032 * S, 0]
        ], [0.007 * S, 0.006 * S, 0.006 * S, 0.005 * S], 12, 6);
        const hook = markNamedPart(makeMesh(`table_bag_hook_${sgn > 0 ? 'l' : 'r'}`, hookGeo, matBrass));
        topGroup.add(hook);
        hookGeo.dispose();
    }

    const colTopY = spiderY + 0.006 * S;
    const colGeo = makeLatheProfile([
        [0, 0.04 * S],
        [L.rBell * 0.65, 0.04 * S],
        [L.rBell, 0.09 * S],
        [L.rBell * 0.82, L.bellH * 0.72],
        [L.rCol * 1.38, L.bellH],
        [L.rCol * 1.05, L.bellH + 0.035 * S],
        [L.rCol * 0.92, colTopY * 0.56],
        [L.rCol * 1.24, colTopY * 0.60],
        [L.rCol * 0.92, colTopY * 0.64],
        [L.rCol * 0.86, colTopY - 0.045 * S],
        [L.rCol * 1.25, colTopY - 0.015 * S],
        [L.rCol * 1.15, colTopY],
        [0, colTopY]
    ], 18);
    const colMesh = markNamedPart(makeMesh('table_pedestal_column', colGeo, matIron));
    baseGroup.add(colMesh);
    colGeo.dispose();

    const brassCollarGeo = makeLatheProfile([
        [0, 0], [L.rCol * 1.34, 0], [L.rCol * 1.42, 0.012 * S], [L.rCol * 1.34, 0.024 * S], [0, 0.024 * S]
    ], 18);
    const midCollar = markNamedPart(makeMesh('table_col_brass_ring', brassCollarGeo, matBrass));
    midCollar.position.set(0, colTopY * 0.60 - 0.012 * S, 0);
    const baseCollar = makeMesh('table_base_ring', brassCollarGeo, matBrass);
    baseCollar.position.set(0, L.bellH - 0.012 * S, 0);
    baseGroup.add(midCollar, baseCollar);
    brassCollarGeo.dispose();

    const footPadGeo = makeLatheProfile([
        [0, 0], [L.rFootPad, 0], [L.rFootPad * 0.96, L.footPadH * 0.55], [L.rFootPad * 0.72, L.footPadH], [0, L.footPadH]
    ], 12);
    for (let i = 0; i < 4; i++) {
        const ang = (i * Math.PI * 0.5) + Math.PI * 0.25;
        const ca = Math.cos(ang), sa = Math.sin(ang);
        const legPts = [
            [ca * (L.rBell * 0.55), L.bellH * 0.78, sa * (L.rBell * 0.55)],
            [ca * (L.footSpan * 0.42), L.bellH * 0.62, sa * (L.footSpan * 0.42)],
            [ca * (L.footSpan * 0.78), L.bellH * 0.28, sa * (L.footSpan * 0.78)],
            [ca * L.footSpan, L.footPadH * 0.65, sa * L.footSpan]
        ];
        const legGeo = makeTaperedTube(legPts, [0.024 * S, 0.021 * S, 0.017 * S, 0.015 * S], 16, 8, { profile: 'd_trim', aspect: 1.25, normalHint: [0, 1, 0] });
        const legMesh = markNamedPart(makeMesh(`table_foot_leg_${i}`, legGeo, matIron));
        baseGroup.add(legMesh);
        legGeo.dispose();

        const padMesh = makeMesh(`table_foot_pad_${i}`, footPadGeo, matBrass);
        padMesh.position.set(ca * L.footSpan, 0, sa * L.footSpan);
        baseGroup.add(padMesh);

        makeStrutBetween(
            `table_foot_gusset_${i}`,
            [ca * (L.rBell * 0.52), 0.075 * S, sa * (L.rBell * 0.52)],
            [ca * (L.footSpan * 0.68), L.bellH * 0.34, sa * (L.footSpan * 0.68)],
            0.010 * S, matIron, { parent: baseGroup, embed: 0.012 * S }
        );
    }
    footPadGeo.dispose();

    if (hasTableSetting) {
        const surfaceY = L.tableH - 0.002 * S;

        // 1. Brass & Glass Hurricane Candle Lantern (back-left)
        const lanGroup = makeGroup('cafe_lantern_group');
        const lanX = -L.rTop * 0.36, lanZ = -L.rTop * 0.24;
        lanGroup.position.set(lanX, surfaceY, lanZ);
        lanGroup.rotation.y = (rand() - 0.5) * 0.35;
        topGroup.add(lanGroup);

        const rLan = 0.048 * S;
        const lanH = 0.145 * S;
        const lanBaseGeo = makeLatheProfile([
            [0, 0], [rLan * 1.08, 0], [rLan * 1.12, 0.012 * S], [rLan * 0.96, 0.026 * S], [0, 0.026 * S]
        ], 16);
        const lanBase = markNamedPart(makeMesh('lantern_base', lanBaseGeo, matBrass));
        lanGroup.add(lanBase);
        lanBaseGeo.dispose();

        const candleGeo = makeLatheProfile([
            [0, 0.020 * S], [rLan * 0.46, 0.020 * S], [rLan * 0.44, 0.078 * S], [rLan * 0.36, 0.084 * S], [0, 0.080 * S]
        ], 12);
        const candle = makeMesh('lantern_candle', candleGeo, matWax);
        lanGroup.add(candle);
        candleGeo.dispose();

        const flameGeo = makeLatheProfile([
            [0, 0.080 * S], [0.009 * S, 0.088 * S], [0.011 * S, 0.098 * S], [0.005 * S, 0.112 * S], [0, 0.120 * S]
        ], 10);
        const flame = markNamedPart(makeMesh('lantern_flame', flameGeo, matFlame, false));
        lanGroup.add(flame);
        flameGeo.dispose();

        const glassGeo = makeLatheProfile([
            [0, 0.024 * S], [rLan * 0.86, 0.024 * S], [rLan * 0.90, lanH * 0.55], [rLan * 0.84, lanH - 0.012 * S], [0, lanH - 0.012 * S]
        ], 16);
        const glassMesh = markNamedPart(makeMesh('lantern_glass', glassGeo, matGlass, false));
        lanGroup.add(glassMesh);
        glassGeo.dispose();

        const capGeo = makeLatheProfile([
            [0, lanH - 0.018 * S], [rLan * 1.04, lanH - 0.018 * S], [rLan * 0.88, lanH + 0.004 * S], [rLan * 0.48, lanH + 0.014 * S], [0, lanH + 0.014 * S]
        ], 16);
        const lanCap = makeMesh('lantern_top_ring', capGeo, matBrass);
        lanGroup.add(lanCap);
        capGeo.dispose();

        for (let i = 0; i < 3; i++) {
            const a = (i / 3) * Math.PI * 2;
            const cx = Math.cos(a) * (rLan * 1.02), cz = Math.sin(a) * (rLan * 1.02);
            makeStrutBetween(`lantern_cage_${i}`, [cx, 0.018 * S, cz], [cx * 0.94, lanH - 0.010 * S, cz * 0.94], 0.004 * S, matBrass, { parent: lanGroup, embed: 0.006 * S });
        }
        const handleGeo = makeTaperedTube([
            [-rLan * 0.56, lanH + 0.002 * S, 0],
            [-rLan * 0.50, lanH + 0.042 * S, 0],
            [0, lanH + 0.056 * S, 0],
            [rLan * 0.50, lanH + 0.042 * S, 0],
            [rLan * 0.56, lanH + 0.002 * S, 0]
        ], 0.004 * S, 12, 6);
        const lanHandle = makeMesh('lantern_handle', handleGeo, matBrass);
        lanGroup.add(lanHandle);
        handleGeo.dispose();

        // 2. Ceramic Latte Cup, Saucer & Brass Spoon (front-right)
        const cupGroup = makeGroup('cafe_cup_group');
        const cupX = L.rTop * 0.34, cupZ = L.rTop * 0.26;
        cupGroup.position.set(cupX, surfaceY, cupZ);
        cupGroup.rotation.y = 0.55 + (rand() - 0.5) * 0.25;
        topGroup.add(cupGroup);

        const rSaucer = 0.072 * S;
        const saucerGeo = makeLatheProfile([
            [0, 0], [rSaucer * 0.56, 0], [rSaucer, 0.014 * S], [rSaucer * 0.96, 0.019 * S],
            [rSaucer * 0.52, 0.009 * S], [0, 0.009 * S]
        ], 18);
        const saucer = markNamedPart(makeMesh('cafe_saucer', saucerGeo, matCeramic));
        cupGroup.add(saucer);
        saucerGeo.dispose();

        const rCup = 0.044 * S;
        const cupH = 0.068 * S;
        const cupGeo = makeLatheProfile([
            [0, 0.006 * S], [rCup * 0.66, 0.006 * S], [rCup * 0.96, cupH * 0.45],
            [rCup, cupH], [rCup * 0.86, cupH], [rCup * 0.80, cupH - 0.014 * S], [0, cupH - 0.014 * S]
        ], 18);
        const cup = markNamedPart(makeMesh('cafe_cup', cupGeo, matCeramic));
        cupGroup.add(cup);
        cupGeo.dispose();

        const coffeeGeo = makeLatheProfile([
            [0, cupH - 0.016 * S], [rCup * 0.82, cupH - 0.016 * S], [rCup * 0.82, cupH - 0.008 * S], [0, cupH - 0.008 * S]
        ], 14);
        const coffee = makeMesh('cafe_coffee_surface', coffeeGeo, matCoffee);
        cupGroup.add(coffee);
        coffeeGeo.dispose();

        const foamGeo = makeLatheProfile([
            [0, cupH - 0.009 * S], [rCup * 0.34, cupH - 0.009 * S], [rCup * 0.28, cupH - 0.004 * S], [0, cupH - 0.004 * S]
        ], 10);
        const foam = makeMesh('cafe_latte_foam', foamGeo, matCeramic);
        cupGroup.add(foam);
        foamGeo.dispose();

        const cupHandleGeo = makeTaperedTube([
            [rCup * 0.86, cupH * 0.78, 0],
            [rCup * 1.44, cupH * 0.72, 0],
            [rCup * 1.40, cupH * 0.34, 0],
            [rCup * 0.74, cupH * 0.28, 0]
        ], 0.0065 * S, 12, 6);
        const cupHandle = makeMesh('cafe_cup_handle', cupHandleGeo, matCeramic);
        cupGroup.add(cupHandle);
        cupHandleGeo.dispose();

        const spoonGeo = makeTaperedTube([
            [-rSaucer * 0.85, 0.018 * S, rSaucer * 0.38],
            [-rSaucer * 0.25, 0.014 * S, rSaucer * 0.56],
            [rSaucer * 0.45, 0.015 * S, rSaucer * 0.52]
        ], [0.003 * S, 0.003 * S, 0.008 * S], 10, 6, { profile: 'ribbon', aspect: 0.4, normalHint: [0, 1, 0] });
        const spoon = makeMesh('cafe_spoon', spoonGeo, matBrass);
        cupGroup.add(spoon);
        spoonGeo.dispose();

        // 3. Brass & Chalkboard Menu Tent Stand with 512px Canvas Decal (back-right)
        const menuGroup = makeGroup('cafe_menu_group');
        menuGroup.position.set(L.rTop * 0.36, surfaceY, -L.rTop * 0.28);
        menuGroup.rotation.y = -0.32;
        topGroup.add(menuGroup);

        const standBase = makeMesh('menu_stand_base', bakeConvexEdgeHighlight(makeRoundedBox(0.115 * S, 0.018 * S, 0.052 * S, 0.005 * S, 2, 2.5)), matBrass);
        standBase.position.set(0, 0.009 * S, 0);
        menuGroup.add(standBase);

        const menuBoard = markNamedPart(makeMesh('menu_stand_board', makeRoundedBox(0.110 * S, 0.145 * S, 0.014 * S, 0.005 * S, 2, 2.5), matBoard));
        menuBoard.position.set(0, 0.082 * S, 0.004 * S);
        menuBoard.rotation.x = -0.18;
        menuGroup.add(menuBoard);

        makeStrutBetween('menu_stand_prop', [0, 0.014 * S, -0.018 * S], [0, 0.095 * S, -0.006 * S], 0.0045 * S, matBrass, { parent: menuGroup, embed: 0.006 * S });

        const matMenuDecal = makeCanvasDecal('decal_cafe_menu', (ctx, w, h) => {
            ctx.fillStyle = '#242A32';
            ctx.fillRect(0, 0, w, h);
            ctx.strokeStyle = '#D4A24C';
            ctx.lineWidth = Math.round(w * 0.03);
            ctx.strokeRect(w * 0.06, h * 0.05, w * 0.88, h * 0.90);
            ctx.fillStyle = '#E8C068';
            ctx.font = `bold ${Math.round(w * 0.13)}px Georgia, serif`;
            ctx.textAlign = 'center';
            ctx.fillText('CAFÉ NO. 04', w * 0.5, h * 0.24, w * 0.78);
            ctx.fillStyle = '#D4A24C';
            ctx.fillRect(w * 0.20, h * 0.30, w * 0.60, h * 0.016);
            ctx.fillStyle = '#F7EFE2';
            ctx.font = `bold ${Math.round(w * 0.085)}px sans-serif`;
            ctx.fillText('ESPRESSO', w * 0.5, h * 0.47, w * 0.76);
            ctx.fillText('OAT LATTE', w * 0.5, h * 0.62, w * 0.76);
            ctx.fillText('CROISSANT', w * 0.5, h * 0.77, w * 0.76);
            ctx.fillStyle = '#B8C4D0';
            ctx.font = `${Math.round(w * 0.065)}px sans-serif`;
            ctx.fillText('FRESH DAILY', w * 0.5, h * 0.89, w * 0.76);
        }, { width: 256, height: 340, roughness: 0.78, transparent: false });
        mountSurfaceDecal('menu_board_face', menuBoard, matMenuDecal, [0.096 * S, 0.130 * S], { face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto' });

        // 4. Wood Napkin & Sugar Caddy (front-left)
        const caddyGroup = makeGroup('cafe_caddy_group');
        caddyGroup.position.set(-L.rTop * 0.38, surfaceY, L.rTop * 0.28);
        caddyGroup.rotation.y = 0.24;
        topGroup.add(caddyGroup);

        const caddyTray = markNamedPart(makeMesh('caddy_tray', makeRecessedPanel(0.135 * S, 0.036 * S, 0.092 * S, 0.011 * S, 0.026 * S, 0.004 * S, { upAxis: '+y' }), matWood));
        caddyTray.position.set(0, 0.018 * S, 0);
        caddyGroup.add(caddyTray);

        const napkins = makeMesh('caddy_napkins', makeRoundedBox(0.056 * S, 0.058 * S, 0.064 * S, 0.008 * S, 2, 2.4), matLinen);
        napkins.position.set(-0.026 * S, 0.040 * S, 0);
        napkins.rotation.z = 0.06;
        caddyGroup.add(napkins);

        const rSugar = 0.024 * S;
        const sugarGeo = makeLatheProfile([
            [0, 0.010 * S], [rSugar * 0.88, 0.010 * S], [rSugar, 0.034 * S], [rSugar * 0.92, 0.062 * S], [0, 0.062 * S]
        ], 14);
        const sugarJar = makeMesh('sugar_jar', sugarGeo, matCeramic);
        sugarJar.position.set(0.032 * S, 0, 0);
        const sugarKnobGeo = makeLatheProfile([[0, 0.058 * S], [rSugar * 0.86, 0.060 * S], [0.009 * S, 0.074 * S], [0, 0.078 * S]], 10);
        const sugarLid = makeMesh('sugar_lid_knob', sugarKnobGeo, matBrass);
        sugarLid.position.set(0.032 * S, 0, 0);
        caddyGroup.add(sugarJar, sugarLid);
        sugarGeo.dispose();
        sugarKnobGeo.dispose();
    }

    addSocket('tabletop_center', animGroup, [0, L.tableH, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('cup_slot', animGroup, [L.rTop * 0.34, L.tableH, L.rTop * 0.26], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addAutoCollider(topGroup, { name: 'col_cafe_table_top', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider(baseGroup, { name: 'col_cafe_table_base', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}