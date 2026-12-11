// Asset: urban_cafe_table | Pack: retail_shop | OpenPoly3D V1.0 Recipe
// Archetype: ergonomic_furniture (#10) | Rig: static_diorama | Pivot: bottom-center
// Bistro cafe table with cast-iron scroll pedestal, round/square top, optional parasol & glowing lantern.

export const meta = {
    id: 'urban_cafe_table',
    name: 'Urban Cafe Table',
    pack: 'retail_shop',
    archetype: 'ergonomic_furniture',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.72, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['cafe_table', 'surface_placement', 'outdoor_seating'],
    sceneTags: ['cafe', 'bistro', 'table', 'urban', 'sidewalk', 'furniture', 'retail', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'parisian_marble', options: ['parisian_marble', 'espresso_walnut', 'terracotta_bistro'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        tableDiameter: { type: 'number', group: 'proportion', default: 0.78, min: 0.64, max: 0.94, step: 0.06 },
        tableShape: { type: 'select', group: 'structure', default: 'round', options: ['round', 'square'] },
        hasParasol: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Parisian Sidewalk Bistro', values: { colorway: 'parisian_marble', accentColor: '', tableDiameter: 0.78, tableShape: 'round', hasParasol: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Espresso Table', values: { colorway: 'espresso_walnut', accentColor: '', tableDiameter: 0.64, tableShape: 'round', hasParasol: false, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Grand Patio Square', values: { colorway: 'terracotta_bistro', accentColor: '', tableDiameter: 0.94, tableShape: 'square', hasParasol: true, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Evening Lantern Cafe', values: { colorway: 'parisian_marble', accentColor: '#FF9E2C', tableDiameter: 0.82, tableShape: 'round', hasParasol: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Square Walnut Cafe', values: { colorway: 'espresso_walnut', accentColor: '#00E5FF', tableDiameter: 0.84, tableShape: 'square', hasParasol: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['bistro_bentwood_chair', 'cafe_espresso_counter', 'sidewalk_menu_easel', 'potted_olive_planter'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeGroup, makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
        makeTaperedTube, makeStrutBetween, makeCanvasDecal, mountSurfaceDecal,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['parisian_marble', 'espresso_walnut', 'terracotta_bistro'], 'parisian_marble');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const tableDiameter = clamp(options.tableDiameter, 0.64, 0.94, 0.78);
    const tableShape = pick(options.tableShape, ['round', 'square'], 'round');
    const hasParasol = options.hasParasol !== undefined ? Boolean(options.hasParasol) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, tableDiameter, tableShape, hasParasol, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });
    const smoothVal = clamp(roleProfile.smoothness, 2.2, 2.6, 2.45);

    const PALETTES = {
        parisian_marble: {
            top: '#EFE8DC', topRough: 0.36, iron: '#2A3038', brass: '#D4A24C',
            wood: '#8A5A34', canopy: '#2D6A4F', valance: '#F4EDE1', ceramic: '#FFF6E5', glow: '#FF9E2C'
        },
        espresso_walnut: {
            top: '#6E4726', topRough: 0.72, iron: '#262930', brass: '#C89B48',
            wood: '#5A3A22', canopy: '#8F2D3A', valance: '#EFE6D5', ceramic: '#E8F0F2', glow: '#FFB347'
        },
        terracotta_bistro: {
            top: '#C86D4E', topRough: 0.78, iron: '#353C46', brass: '#D9AE5B',
            wood: '#9C6B3F', canopy: '#2B5E8C', valance: '#FFF4E0', ceramic: '#FFF6E5', glow: '#FF9E2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.parisian_marble;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        tableW: tableDiameter * S,
        rTop: tableDiameter * 0.5 * S,
        tableH: 0.76 * S,
        topThick: 0.044 * S,
        rPlinth: 0.095 * S,
        plinthH: 0.17 * S,
        rFootSpan: clamp(tableDiameter * 0.37, 0.24, 0.34, 0.29) * S,
        rCol: 0.036 * S,
        rPole: 0.022 * S,
        rCanopy: clamp(tableDiameter * 1.18, 0.78, 1.08, 0.92) * S,
        parasolHubY: 1.84 * S,
        parasolEaveY: 1.98 * S,
        parasolTopY: 2.32 * S,
        rLantern: 0.048 * S,
        lanternH: 0.165 * S,
        rSaucer: 0.062 * S,
        rCup: 0.036 * S
    });

    const matTop = makeMat('mat_cafe_top', 'primary_surface', {
        color: pal.top, roughness: pal.topRough, metalness: 0.03,
        microKind: colorway === 'espresso_walnut' ? 'wood' : 'stone'
    });
    const matIron = makeMat('mat_cafe_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.44, metalness: 0.52, hdrMetalness: 0.82
    });
    const matBrass = makeMat('mat_cafe_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matWood = makeMat('mat_cafe_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.72, metalness: 0.02, microKind: 'wood'
    });
    const matCanopy = makeMat('mat_cafe_canopy', 'cloth_accent', {
        color: pal.canopy, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matValance = makeMat('mat_cafe_valance', 'cloth_accent', {
        color: pal.valance, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matCeramic = makeMat('mat_cafe_ceramic', 'secondary_trim', {
        color: pal.ceramic, roughness: 0.22, metalness: 0.04
    });
    const matEspresso = makeMat('mat_cafe_espresso', 'secondary_trim', {
        color: '#2B180E', roughness: 0.14, metalness: 0.04
    });
    const matGlass = makeMat('mat_cafe_glass', 'glass_clear', {
        color: '#CFEFFF', roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.38, depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_cafe_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.04,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.25,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });

    const matMenuDecal = makeCanvasDecal('mat_cafe_menu_decal', (ctx, w, h) => {
        ctx.fillStyle = '#242A30';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 8;
        ctx.strokeRect(12, 12, w - 24, h - 24);
        ctx.fillStyle = '#FFF6E5';
        ctx.font = 'bold 42px Georgia, serif';
        ctx.textAlign = 'center';
        ctx.fillText('CAFE', w * 0.5, 68, w - 48);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(42, 84);
        ctx.lineTo(w - 42, 84);
        ctx.stroke();
        ctx.fillStyle = '#E8DFCF';
        ctx.font = '600 22px sans-serif';
        ctx.fillText('ESPRESSO', w * 0.5, 126, w - 44);
        ctx.fillText('CAFE LATTE', w * 0.5, 162, w - 44);
        ctx.fillText('CROISSANT', w * 0.5, 198, w - 44);
        ctx.fillStyle = '#D4A24C';
        ctx.font = 'bold 18px sans-serif';
        ctx.fillText('OPEN DAILY', w * 0.5, 232, w - 48);
    }, { size: 256, transparent: false, roughness: 0.78, metalness: 0.02 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive, setBasePbr }) => {
        const p = PALETTES[applied.colorway] || PALETTES.parisian_marble;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_cafe_top) {
            matByName.mat_cafe_top.color.set(p.top);
            setBasePbr(matByName.mat_cafe_top, { roughness: p.topRough });
        }
        if (matByName.mat_cafe_iron) matByName.mat_cafe_iron.color.set(p.iron);
        if (matByName.mat_cafe_brass) matByName.mat_cafe_brass.color.set(p.brass);
        if (matByName.mat_cafe_wood) matByName.mat_cafe_wood.color.set(p.wood);
        if (matByName.mat_cafe_canopy) matByName.mat_cafe_canopy.color.set(p.canopy);
        if (matByName.mat_cafe_valance) matByName.mat_cafe_valance.color.set(p.valance);
        if (matByName.mat_cafe_ceramic) matByName.mat_cafe_ceramic.color.set(p.ceramic);
        if (matByName.mat_cafe_glow) {
            matByName.mat_cafe_glow.color.set(g);
            setDayEmissive(matByName.mat_cafe_glow, g, 0.25);
            setNightEmissive(matByName.mat_cafe_glow, g, 1.65);
        }
    });

    const tableGroup = makeGroup('cafe_table_assembly');
    animGroup.add(tableGroup);

    // 1. Cast-Iron Bistro Pedestal & 4 Scroll Feet
    const plinthGeo = makeLatheProfile([
        [0, 0.032 * S],
        [L.rPlinth * 1.12, 0.032 * S],
        [L.rPlinth * 1.16, 0.056 * S],
        [L.rPlinth * 0.94, 0.088 * S],
        [L.rPlinth * 0.72, 0.135 * S],
        [L.rCol * 1.45, L.plinthH],
        [0, L.plinthH]
    ], 14);
    const plinthMesh = markNamedPart(makeMesh('pedestal_plinth', plinthGeo, matIron));
    tableGroup.add(plinthMesh);
    plinthGeo.dispose();

    const colTopY = L.tableH - L.topThick - 0.024 * S;
    const colGeo = makeLatheProfile([
        [0, L.plinthH - 0.015 * S],
        [L.rCol * 1.35, L.plinthH - 0.015 * S],
        [L.rCol * 1.12, L.plinthH + 0.04 * S],
        [L.rCol * 0.96, L.plinthH + 0.16 * S],
        [L.rCol * 1.24, L.tableH * 0.52],
        [L.rCol * 0.92, L.tableH * 0.62],
        [L.rCol * 1.04, colTopY - 0.04 * S],
        [L.rCol * 1.55, colTopY],
        [0, colTopY]
    ], 14);
    const colMesh = markNamedPart(makeMesh('pedestal_column', colGeo, matIron));
    tableGroup.add(colMesh);
    colGeo.dispose();

    const collarGeo = makeLatheProfile([
        [0, -0.018 * S],
        [L.rCol * 1.38, -0.018 * S],
        [L.rCol * 1.48, 0],
        [L.rCol * 1.38, 0.018 * S],
        [0, 0.018 * S]
    ], 14);
    const midCollar = markNamedPart(makeMesh('pedestal_brass_collar', collarGeo, matBrass));
    midCollar.position.set(0, L.tableH * 0.52, 0);
    tableGroup.add(midCollar);
    collarGeo.dispose();

    const footPadGeo = makeLatheProfile([
        [0, 0],
        [0.032 * S, 0],
        [0.034 * S, 0.014 * S],
        [0.024 * S, 0.026 * S],
        [0, 0.026 * S]
    ], 10);
    const spiderY = colTopY - 0.014 * S;
    for (let i = 0; i < 4; i++) {
        const ang = (i * Math.PI * 0.5) + Math.PI * 0.25;
        const ca = Math.cos(ang), sa = Math.sin(ang);
        const legPts = [
            [ca * (L.rPlinth * 0.58), 0.145 * S, sa * (L.rPlinth * 0.58)],
            [ca * (L.rFootSpan * 0.48), 0.128 * S, sa * (L.rFootSpan * 0.48)],
            [ca * (L.rFootSpan * 0.84), 0.068 * S, sa * (L.rFootSpan * 0.84)],
            [ca * L.rFootSpan, 0.018 * S, sa * L.rFootSpan]
        ];
        const legGeo = makeTaperedTube(legPts, [0.024 * S, 0.022 * S, 0.018 * S, 0.016 * S], 10, 8, {
            profile: 'rect', squareness: 0.65, aspect: 1.25, normalHint: [0, 1, 0]
        });
        const legMesh = markNamedPart(makeMesh(`pedestal_scroll_leg_${i}`, legGeo, matIron));
        const padMesh = makeMesh(`pedestal_foot_pad_${i}`, footPadGeo, matBrass);
        padMesh.position.set(ca * L.rFootSpan, 0, sa * L.rFootSpan);
        tableGroup.add(legMesh, padMesh);
        legGeo.dispose();

        makeStrutBetween(
            `pedestal_foot_brace_${i}`,
            [ca * (L.rPlinth * 0.80), 0.056 * S, sa * (L.rPlinth * 0.80)],
            [ca * (L.rFootSpan * 0.72), 0.072 * S, sa * (L.rFootSpan * 0.72)],
            0.010 * S, matIron, { parent: tableGroup, embed: 0.012 * S }
        );

        const armEndR = L.rTop * 0.66;
        makeStrutBetween(
            `table_spider_arm_${i}`,
            [ca * (L.rCol * 0.90), spiderY - 0.032 * S, sa * (L.rCol * 0.90)],
            [ca * armEndR, L.tableH - L.topThick + 0.008 * S, sa * armEndR],
            [0.015 * S, 0.012 * S], matIron, { parent: tableGroup, embed: 0.015 * S }
        );
    }
    footPadGeo.dispose();

    // Under-table brass bag hooks (visible on front & back 3/4)
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const hookPts = [
            [sgn * (L.rCol * 0.85), colTopY - 0.055 * S, 0],
            [sgn * (L.rCol + 0.034 * S), colTopY - 0.062 * S, 0],
            [sgn * (L.rCol + 0.044 * S), colTopY - 0.088 * S, 0],
            [sgn * (L.rCol + 0.026 * S), colTopY - 0.094 * S, 0]
        ];
        const hookGeo = makeTaperedTube(hookPts, 0.0065 * S, 8, 6);
        const hookMesh = makeMesh(`table_bag_hook_${tag}`, hookGeo, matBrass);
        tableGroup.add(hookMesh);
        hookGeo.dispose();
    }

    // 2. Tabletop Slab, Brass Rim Molding & Structural Under-Apron
    if (tableShape === 'round') {
        const slabGeo = makeLatheProfile([
            [0, L.tableH - L.topThick],
            [L.rTop - 0.014 * S, L.tableH - L.topThick],
            [L.rTop, L.tableH - L.topThick + 0.010 * S],
            [L.rTop, L.tableH - 0.010 * S],
            [L.rTop - 0.012 * S, L.tableH],
            [0, L.tableH]
        ], 28);
        const topMesh = markNamedPart(makeMesh('cafe_tabletop', slabGeo, matTop));
        tableGroup.add(topMesh);
        slabGeo.dispose();

        const rimGeo = makeLatheProfile([
            [L.rTop - 0.006 * S, L.tableH - L.topThick + 0.004 * S],
            [L.rTop + 0.008 * S, L.tableH - L.topThick + 0.006 * S],
            [L.rTop + 0.010 * S, L.tableH - L.topThick * 0.5],
            [L.rTop + 0.008 * S, L.tableH - 0.006 * S],
            [L.rTop - 0.006 * S, L.tableH - 0.004 * S]
        ], 28);
        const rimMesh = markNamedPart(makeMesh('tabletop_brass_rim', rimGeo, matBrass));
        tableGroup.add(rimMesh);
        rimGeo.dispose();

        const apronGeo = makeLatheProfile([
            [0, L.tableH - L.topThick - 0.028 * S],
            [L.rTop * 0.78, L.tableH - L.topThick - 0.028 * S],
            [L.rTop * 0.80, L.tableH - L.topThick + 0.004 * S],
            [0, L.tableH - L.topThick + 0.004 * S]
        ], 20);
        const apronMesh = makeMesh('tabletop_under_apron', apronGeo, matWood);
        tableGroup.add(apronMesh);
        apronGeo.dispose();
    } else {
        const topGeo = makeRoundedBox(L.tableW, L.topThick, L.tableW, 0.018 * S, 2, smoothVal);
        const topMesh = markNamedPart(makeMesh('cafe_tabletop', topGeo, matTop));
        topMesh.position.set(0, L.tableH - L.topThick * 0.5, 0);
        tableGroup.add(topMesh);

        const trimH = L.topThick - 0.010 * S;
        const trimY = L.tableH - L.topThick * 0.5;
        const trimSpan = L.tableW - 0.044 * S;
        for (const sgn of [-1, 1]) {
            const tagZ = sgn > 0 ? 'f' : 'b';
            const trimZ = makeMesh(`table_rim_z_${tagZ}`, bakeConvexEdgeHighlight(makeRoundedBox(trimSpan, trimH, 0.014 * S, 0.004 * S, 1, 2.5)), matBrass);
            trimZ.position.set(0, trimY, sgn * (L.rTop + 0.002 * S));
            const tagX = sgn > 0 ? 'l' : 'r';
            const trimX = makeMesh(`table_rim_x_${tagX}`, bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, trimH, trimSpan, 0.004 * S, 1, 2.5)), matBrass);
            trimX.position.set(sgn * (L.rTop + 0.002 * S), trimY, 0);
            tableGroup.add(trimZ, trimX);
        }
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const corner = makeMesh(`table_brass_corner_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, trimH + 0.004 * S, 0.044 * S, 0.010 * S, 2, 2.4)), matBrass);
                corner.position.set(sx * (L.rTop - 0.014 * S), trimY, sz * (L.rTop - 0.014 * S));
                tableGroup.add(corner);
            }
        }
        const apronMesh = makeMesh('tabletop_under_apron', makeRoundedBox(L.tableW * 0.74, 0.032 * S, L.tableW * 0.74, 0.008 * S, 1, 2.5), matWood);
        apronMesh.position.set(0, L.tableH - L.topThick - 0.012 * S, 0);
        tableGroup.add(apronMesh);
    }

    const grommetGeo = makeLatheProfile([
        [0, L.tableH - 0.004 * S],
        [0.036 * S, L.tableH - 0.004 * S],
        [0.038 * S, L.tableH + 0.006 * S],
        [0.028 * S, L.tableH + 0.010 * S],
        [0, L.tableH + 0.010 * S]
    ], 14);
    const grommetMesh = markNamedPart(makeMesh('tabletop_center_grommet', grommetGeo, matBrass));
    tableGroup.add(grommetMesh);
    grommetGeo.dispose();

    // 3. Asymmetric Bistro Tabletop Props (Lantern, Espresso Cup, Menu Stand, Napkin Caddy)
    const propR = L.rTop * 0.44;
    const lanX = propR * 0.92, lanZ = -propR * 0.62;
    const lanBaseGeo = makeLatheProfile([
        [0, 0],
        [L.rLantern * 1.06, 0],
        [L.rLantern * 1.08, 0.016 * S],
        [L.rLantern * 0.88, 0.030 * S],
        [0, 0.030 * S]
    ], 12);
    const lanBase = markNamedPart(makeMesh('cafe_lantern_base', lanBaseGeo, matBrass));
    lanBase.position.set(lanX, L.tableH - 0.002 * S, lanZ);
    const lanGlassGeo = makeLatheProfile([
        [0, 0.026 * S],
        [L.rLantern * 0.82, 0.026 * S],
        [L.rLantern * 0.90, L.lanternH * 0.54],
        [L.rLantern * 0.78, L.lanternH * 0.78],
        [0, L.lanternH * 0.78]
    ], 14);
    const lanGlass = makeMesh('cafe_lantern_glass', lanGlassGeo, matGlass, false);
    lanGlass.position.set(lanX, L.tableH - 0.002 * S, lanZ);
    const lanCapGeo = makeLatheProfile([
        [0, L.lanternH * 0.76],
        [L.rLantern * 1.05, L.lanternH * 0.76],
        [L.rLantern * 0.94, L.lanternH * 0.88],
        [L.rLantern * 0.34, L.lanternH * 0.96],
        [0, L.lanternH]
    ], 12);
    const lanCap = makeMesh('cafe_lantern_cap', lanCapGeo, matBrass);
    lanCap.position.set(lanX, L.tableH - 0.002 * S, lanZ);
    const lanCoreGeo = makeLatheProfile([
        [0, 0.032 * S],
        [0.016 * S, 0.032 * S],
        [0.018 * S, 0.072 * S],
        [0.010 * S, 0.098 * S],
        [0, 0.106 * S]
    ], 10);
    const lanCore = markNamedPart(makeMesh('cafe_lantern_core', lanCoreGeo, matGlow, false));
    lanCore.position.set(lanX, L.tableH - 0.002 * S, lanZ);
    tableGroup.add(lanBase, lanGlass, lanCap, lanCore);
    lanBaseGeo.dispose(); lanGlassGeo.dispose(); lanCapGeo.dispose(); lanCoreGeo.dispose();

    for (let i = 0; i < 3; i++) {
        const a = (i / 3) * Math.PI * 2 + 0.4;
        const gx = lanX + Math.cos(a) * L.rLantern * 0.94;
        const gz = lanZ + Math.sin(a) * L.rLantern * 0.94;
        makeStrutBetween(
            `cafe_lantern_guard_${i}`,
            [gx, L.tableH + 0.018 * S, gz],
            [gx, L.tableH + L.lanternH * 0.78, gz],
            0.004 * S, matBrass, { parent: tableGroup, embed: 0.006 * S }
        );
    }

    // Espresso Cup & Saucer
    const cupX = -propR * 0.96, cupZ = propR * 0.72;
    const saucerGeo = makeLatheProfile([
        [0, 0],
        [L.rSaucer * 0.65, 0],
        [L.rSaucer, 0.012 * S],
        [L.rSaucer * 0.94, 0.015 * S],
        [L.rSaucer * 0.56, 0.006 * S],
        [0, 0.006 * S]
    ], 16);
    const saucerMesh = markNamedPart(makeMesh('cafe_saucer', saucerGeo, matCeramic));
    saucerMesh.position.set(cupX, L.tableH - 0.002 * S, cupZ);
    const cupGeo = makeLatheProfile([
        [0, 0.006 * S],
        [L.rCup * 0.68, 0.006 * S],
        [L.rCup * 0.95, 0.036 * S],
        [L.rCup, 0.064 * S],
        [L.rCup * 0.88, 0.064 * S],
        [L.rCup * 0.84, 0.052 * S],
        [0, 0.052 * S]
    ], 16);
    const cupMesh = markNamedPart(makeMesh('cafe_espresso_cup', cupGeo, matCeramic));
    cupMesh.position.set(cupX, L.tableH - 0.002 * S, cupZ);
    const coffeeGeo = makeLatheProfile([
        [0, 0.051 * S],
        [L.rCup * 0.84, 0.051 * S],
        [L.rCup * 0.84, 0.056 * S],
        [0, 0.056 * S]
    ], 12);
    const coffeeMesh = makeMesh('cafe_espresso_liquid', coffeeGeo, matEspresso, false);
    coffeeMesh.position.set(cupX, L.tableH - 0.002 * S, cupZ);
    const handlePts = [
        [cupX + L.rCup * 0.82, L.tableH + 0.050 * S, cupZ],
        [cupX + L.rCup * 1.48, L.tableH + 0.048 * S, cupZ],
        [cupX + L.rCup * 1.44, L.tableH + 0.022 * S, cupZ],
        [cupX + L.rCup * 0.76, L.tableH + 0.018 * S, cupZ]
    ];
    const handleGeo = makeTaperedTube(handlePts, 0.0055 * S, 8, 6);
    const handleMesh = makeMesh('cafe_cup_handle', handleGeo, matCeramic);
    tableGroup.add(saucerMesh, cupMesh, coffeeMesh, handleMesh);
    saucerGeo.dispose(); cupGeo.dispose(); coffeeGeo.dispose(); handleGeo.dispose();

    // Wooden Menu Stand with Double-Sided 256px Chalkboard Decal
    const menuGroup = makeGroup('cafe_menu_stand');
    menuGroup.position.set(propR * 0.84, L.tableH - 0.002 * S, propR * 0.78);
    menuGroup.rotation.y = -0.36 + (rand() - 0.5) * 0.08;
    const menuBase = makeMesh('cafe_menu_base', makeRoundedBox(0.115 * S, 0.022 * S, 0.044 * S, 0.006 * S, 2, 2.5), matWood);
    menuBase.position.set(0, 0.011 * S, 0);
    const menuBoard = markNamedPart(makeMesh('cafe_menu_board', makeRoundedBox(0.105 * S, 0.138 * S, 0.014 * S, 0.004 * S, 1, 2.5), matIron));
    menuBoard.position.set(0, 0.084 * S, 0);
    menuGroup.add(menuBase, menuBoard);
    tableGroup.add(menuGroup);
    mountSurfaceDecal('cafe_menu_decal_front', menuBoard, matMenuDecal, [0.094 * S, 0.124 * S], { face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto' });
    mountSurfaceDecal('cafe_menu_decal_back', menuBoard, matMenuDecal, [0.094 * S, 0.124 * S], { face: '-z', surfaceOffset: 0.0045, conformToSurface: 'auto' });

    // Back-Left Ceramic Napkin Caddy (ensures back_34 & top_down balance)
    const caddyGroup = makeGroup('cafe_napkin_caddy');
    caddyGroup.position.set(-propR * 0.86, L.tableH - 0.002 * S, -propR * 0.72);
    caddyGroup.rotation.y = 0.28 + (rand() - 0.5) * 0.08;
    const caddyBox = markNamedPart(makeMesh('cafe_caddy_box', makeRecessedPanel(0.105 * S, 0.072 * S, 0.052 * S, 0.010 * S, 0.056 * S, 0.005 * S, { upAxis: '+y' }), matWood));
    caddyBox.position.set(0, 0.036 * S, 0);
    const napkinStack = makeMesh('cafe_napkin_stack', makeRoundedBox(0.082 * S, 0.088 * S, 0.026 * S, 0.005 * S, 1, 2.4), matValance);
    napkinStack.position.set(0, 0.052 * S, 0);
    caddyGroup.add(caddyBox, napkinStack);
    tableGroup.add(caddyGroup);

    // 4. Optional Sidewalk Cafe Parasol / Umbrella
    let parasolGroup = null;
    if (hasParasol) {
        parasolGroup = makeGroup('cafe_parasol_assembly');
        animGroup.add(parasolGroup);

        const poleGeo = makeLatheProfile([
            [0, L.tableH - 0.035 * S],
            [L.rPole, L.tableH - 0.035 * S],
            [L.rPole, L.parasolTopY - 0.04 * S],
            [L.rPole * 0.82, L.parasolTopY],
            [0, L.parasolTopY]
        ], 12);
        const poleMesh = markNamedPart(makeMesh('parasol_pole', poleGeo, matWood));
        parasolGroup.add(poleMesh);
        poleGeo.dispose();

        const couplerGeo = makeLatheProfile([
            [0, L.tableH + 0.54 * S],
            [L.rPole * 1.28, L.tableH + 0.54 * S],
            [L.rPole * 1.32, L.tableH + 0.58 * S],
            [L.rPole * 1.28, L.tableH + 0.62 * S],
            [0, L.tableH + 0.62 * S]
        ], 12);
        const couplerMesh = makeMesh('parasol_brass_coupler', couplerGeo, matBrass);
        parasolGroup.add(couplerMesh);
        couplerGeo.dispose();

        const runnerGeo = makeLatheProfile([
            [0, L.parasolHubY - 0.032 * S],
            [L.rPole * 1.75, L.parasolHubY - 0.032 * S],
            [L.rPole * 1.90, L.parasolHubY],
            [L.rPole * 1.75, L.parasolHubY + 0.032 * S],
            [0, L.parasolHubY + 0.032 * S]
        ], 12);
        const runnerMesh = markNamedPart(makeMesh('parasol_runner_hub', runnerGeo, matBrass));
        parasolGroup.add(runnerMesh);
        runnerGeo.dispose();

        const canopyGeo = makeLatheProfile([
            [L.rCanopy * 0.99, L.parasolEaveY - 0.012 * S],
            [L.rCanopy, L.parasolEaveY],
            [L.rCanopy * 0.72, L.parasolEaveY + 0.14 * S],
            [L.rCanopy * 0.36, L.parasolEaveY + 0.25 * S],
            [0.045 * S, L.parasolTopY - 0.02 * S],
            [0, L.parasolTopY],
            [0, L.parasolTopY - 0.035 * S],
            [L.rCanopy * 0.35, L.parasolEaveY + 0.22 * S],
            [L.rCanopy * 0.70, L.parasolEaveY + 0.115 * S],
            [L.rCanopy * 0.96, L.parasolEaveY - 0.012 * S]
        ], 8);
        const canopyMesh = markNamedPart(makeMesh('parasol_canopy', canopyGeo, matCanopy));
        parasolGroup.add(canopyMesh);
        canopyGeo.dispose();

        const valanceGeo = makeLatheProfile([
            [L.rCanopy * 0.995, L.parasolEaveY - 0.095 * S],
            [L.rCanopy * 1.008, L.parasolEaveY - 0.095 * S],
            [L.rCanopy * 1.010, L.parasolEaveY + 0.008 * S],
            [L.rCanopy * 0.995, L.parasolEaveY + 0.008 * S]
        ], 8);
        const valanceMesh = markNamedPart(makeMesh('parasol_valance', valanceGeo, matValance));
        parasolGroup.add(valanceMesh);
        valanceGeo.dispose();

        const finialGeo = makeLatheProfile([
            [0, L.parasolTopY - 0.015 * S],
            [0.056 * S, L.parasolTopY - 0.015 * S],
            [0.042 * S, L.parasolTopY + 0.018 * S],
            [0.028 * S, L.parasolTopY + 0.058 * S],
            [0.018 * S, L.parasolTopY + 0.092 * S],
            [0, L.parasolTopY + 0.112 * S]
        ], 12);
        const finialMesh = markNamedPart(makeMesh('parasol_finial', finialGeo, matBrass));
        parasolGroup.add(finialMesh);
        finialGeo.dispose();

        const bulbGeo = new THREE.SphereGeometry(0.016 * S, 8, 6);
        for (let i = 0; i < 8; i++) {
            const a = (i / 8) * Math.PI * 2;
            const ca = Math.cos(a), sa = Math.sin(a);
            makeStrutBetween(
                `parasol_rib_${i}`,
                [ca * (L.rPole * 0.9), L.parasolTopY - 0.03 * S, sa * (L.rPole * 0.9)],
                [ca * (L.rCanopy * 0.94), L.parasolEaveY - 0.004 * S, sa * (L.rCanopy * 0.94)],
                0.008 * S, matWood, { parent: parasolGroup, embed: 0.010 * S }
            );
            makeStrutBetween(
                `parasol_spreader_${i}`,
                [ca * (L.rPole * 1.5), L.parasolHubY, sa * (L.rPole * 1.5)],
                [ca * (L.rCanopy * 0.46), L.parasolEaveY + 0.155 * S, sa * (L.rCanopy * 0.46)],
                0.0065 * S, matBrass, { parent: parasolGroup, embed: 0.010 * S }
            );
            if (i % 2 === 0) {
                const bulb = makeMesh(`parasol_warm_bulb_${i}`, bulbGeo, matGlow, false);
                bulb.position.set(ca * (L.rCanopy * 0.48), L.parasolEaveY + 0.132 * S, sa * (L.rCanopy * 0.48));
                parasolGroup.add(bulb);
            }
        }
        bulbGeo.dispose();
    }

    // 5. Sockets & Analytical Colliders
    addSocket('tabletop_center', animGroup, [0, L.tableH, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('cup_slot', animGroup, [cupX, L.tableH, cupZ], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addAutoCollider(tableGroup, { name: 'col_cafe_table', type: 'box', parentNode: animGroup, layer: 'prop' });
    if (parasolGroup) {
        addAutoCollider(parasolGroup, { name: 'col_cafe_parasol', type: 'box', parentNode: animGroup, layer: 'prop' });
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