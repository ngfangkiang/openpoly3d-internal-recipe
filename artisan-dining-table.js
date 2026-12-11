// Asset: artisan_dining_table | Pack: interior | OpenPoly3D V1.0 Recipe
// Ergonomic hardwood dining table with sliding cutlery drawer, H-stretcher frame, and optional place settings.
export const meta = {
    id: 'artisan_dining_table',
    name: 'Artisan Dining Table',
    pack: 'interior',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.25, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['dining_table', 'openable_drawer', 'surface_placement'],
    sceneTags: ['dining_table', 'table', 'furniture', 'interior', 'wood', 'dining_room', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'warm_walnut', options: ['warm_walnut', 'nordic_oak', 'espresso_brass'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        tableLength: { type: 'number', group: 'proportion', default: 1.80, min: 1.40, max: 2.20, step: 0.20 },
        hasTableSetting: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.90, max: 1.10, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Warm Walnut Feast', values: { colorway: 'warm_walnut', accentColor: '', tableLength: 1.80, hasTableSetting: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Nordic Table', values: { colorway: 'nordic_oak', accentColor: '', tableLength: 1.40, hasTableSetting: false, openAmount: 0.0, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Grand Banquet Open', values: { colorway: 'espresso_brass', accentColor: '', tableLength: 2.20, hasTableSetting: true, openAmount: 0.8, nightMode: false, scale: 1.05 } },
        night_or_state: { label: 'Candlelight Dinner', values: { colorway: 'warm_walnut', accentColor: '#FF9E2C', tableLength: 2.00, hasTableSetting: true, openAmount: 0.4, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Minimal Espresso Slab', values: { colorway: 'espresso_brass', accentColor: '#FFF2A6', tableLength: 1.60, hasTableSetting: false, openAmount: 0.2, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['artisan_dining_chair', 'sideboard_credenza', 'pendant_dining_lamp', 'ceramic_tableware_set'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeCanvasDecal, mountSurfaceDecal, mountOnBounds,
        mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeSmoothBlob, makeStrutBetween,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['warm_walnut', 'nordic_oak', 'espresso_brass'], 'warm_walnut');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const tableLength = clamp(options.tableLength, 1.40, 2.20, 1.80);
    const hasTableSetting = options.hasTableSetting !== undefined ? Boolean(options.hasTableSetting) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.90, 1.10, 1.0);

    setAppliedOptions({ colorway, accentColor, tableLength, hasTableSetting, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        warm_walnut: { top: '#8E5B34', frame: '#6A4122', brass: '#D4A24C', iron: '#3A414A', linen: '#EFE6D5', ceramic: '#FFF7EA', fruitA: '#C94B3B', fruitB: '#E2A83B', glow: '#FF9E2C' },
        nordic_oak: { top: '#CFA97E', frame: '#B28A5E', brass: '#C4CCD4', iron: '#4B5360', linen: '#DCE6EE', ceramic: '#F8FBFF', fruitA: '#56A846', fruitB: '#E8B84B', glow: '#FFE599' },
        espresso_brass: { top: '#4D3628', frame: '#36241B', brass: '#DCAA52', iron: '#2A2F36', linen: '#8A3B42', ceramic: '#F4EDE1', fruitA: '#D97B29', fruitB: '#6B8E4E', glow: '#FFAA3B' }
    };
    const pal = PALETTES[colorway] || PALETTES.warm_walnut;
    const glowHex = resolveHex(accentColor, pal.glow);
    const smooth = clamp(roleProfile.smoothness, 2.2, 2.6, 2.45);

    const tableW = tableLength * S;
    const tableH = 0.76 * S;
    const tableD = 0.94 * S;
    const topThick = 0.056 * S;
    const underLipH = 0.020 * S;
    const apronH = 0.118 * S;
    const apronInsetX = 0.11 * S;
    const apronInsetZ = 0.095 * S;
    const legH = tableH - topThick - underLipH + 0.016 * S;
    const apronY = tableH - topThick - underLipH - apronH * 0.5 + 0.008 * S;
    const legX = tableW * 0.5 - apronInsetX;
    const legZ = tableD * 0.5 - apronInsetZ;
    const drawerW = Math.min(0.48 * S, (legX * 2 - 0.18 * S) * 0.44);
    const drawerH = apronH - 0.022 * S;
    const drawerD = 0.44 * S;
    const drawerStroke = 0.28 * S;

    const L = strictLayout({
        S, tableW, tableH, tableD, topThick, underLipH, apronH,
        apronInsetX, apronInsetZ, legH, apronY, legX, legZ,
        drawerW, drawerH, drawerD, drawerStroke,
        stretcherY: 0.185 * S,
        runnerW: tableW + 0.016 * S,
        runnerD: 0.30 * S,
        rLegBot: 0.020 * S,
        rLegMid: 0.031 * S,
        rLegTop: 0.036 * S,
        rPlate: 0.125 * S,
        rBowl: 0.115 * S,
        rLantern: 0.068 * S
    });

    const matTop = makeMat('mat_table_top', 'wood_natural', { color: pal.top, roughness: 0.68, metalness: 0.02, microKind: 'wood', weathering: roleProfile.weatheringPreset });
    const matFrame = makeMat('mat_table_frame', 'primary_surface', { color: pal.frame, roughness: 0.74, metalness: 0.02, microKind: 'wood', weathering: roleProfile.weatheringPreset });
    const matBrass = makeMat('mat_table_brass', 'metal_hardware', { color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90 });
    const matIron = makeMat('mat_table_iron', 'secondary_trim', { color: pal.iron, roughness: 0.44, metalness: 0.50, hdrMetalness: 0.82 });
    const matLinen = makeMat('mat_table_linen', 'cloth_accent', { color: pal.linen, roughness: 0.88, metalness: 0.01, microKind: 'cloth_fold' });
    const matCeramic = makeMat('mat_table_ceramic', 'secondary_trim', { color: pal.ceramic, roughness: 0.16, metalness: 0.04 });
    const matFruitA = makeMat('mat_table_fruit_a', 'organic_skin', { color: pal.fruitA, roughness: 0.42, metalness: 0.02 });
    const matFruitB = makeMat('mat_table_fruit_b', 'organic_skin', { color: pal.fruitB, roughness: 0.44, metalness: 0.02 });
    const matGlass = makeMat('mat_lantern_glass', 'glass_clear', {
        color: '#E6F4FF', roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.36, side: THREE.FrontSide, depthWrite: false
    });
    const matGlow = makeMat('mat_candle_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.04,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.60 : 0.30,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.30,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.60, nightUseAccent: true
    });

    const matPlaqueDecal = makeCanvasDecal('mat_maker_plaque', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#3B2A18';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#E6C27A';
        ctx.lineWidth = 8;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = '#F5DDA4';
        ctx.font = 'bold 42px Georgia, serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('ARTISAN JOINERY', w * 0.5, h * 0.40, w - 44);
        ctx.font = '600 24px sans-serif';
        ctx.fillText('HANDCRAFTED · EST. 1928', w * 0.5, h * 0.72, w - 44);
    }, { width: 512, height: 192, roughness: 0.32, metalness: 0.45, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.warm_walnut;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_table_top) matByName.mat_table_top.color.set(p.top);
        if (matByName.mat_table_frame) matByName.mat_table_frame.color.set(p.frame);
        if (matByName.mat_table_brass) matByName.mat_table_brass.color.set(p.brass);
        if (matByName.mat_table_iron) matByName.mat_table_iron.color.set(p.iron);
        if (matByName.mat_table_linen) matByName.mat_table_linen.color.set(p.linen);
        if (matByName.mat_table_ceramic) matByName.mat_table_ceramic.color.set(p.ceramic);
        if (matByName.mat_table_fruit_a) matByName.mat_table_fruit_a.color.set(p.fruitA);
        if (matByName.mat_table_fruit_b) matByName.mat_table_fruit_b.color.set(p.fruitB);
        if (matByName.mat_candle_glow) {
            matByName.mat_candle_glow.color.set(g);
            setDayEmissive(matByName.mat_candle_glow, g, 0.30);
            setNightEmissive(matByName.mat_candle_glow, g, 1.60);
        }
    });

    // Primary tabletop slab & stepped underside bevel lip
    const topGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.tableW, L.topThick, L.tableD, 0.022 * S, 2, smooth));
    const tabletop = markNamedPart(makeMesh('tabletop_slab', topGeo, matTop));
    tabletop.position.set(0, L.tableH - L.topThick * 0.5, 0);
    const underLip = makeMesh('tabletop_under_lip', makeRoundedBox(L.tableW - 0.06 * S, L.underLipH, L.tableD - 0.06 * S, 0.008 * S, 1, 2.55), matFrame);
    underLip.position.set(0, L.tableH - L.topThick - L.underLipH * 0.5 + 0.004 * S, 0);
    animGroup.add(tabletop, underLip);

    // Subtle inlaid brass corner dovetail accents on tabletop edges
    for (const sx of [-1, 1]) {
        const keyBar = makeMesh(`tabletop_key_${sx > 0 ? 'l' : 'r'}`, makeRoundedBox(0.065 * S, 0.006 * S, 0.022 * S, 0.002 * S, 1, 2.6), matBrass);
        keyBar.position.set(sx * (L.tableW * 0.5 - 0.14 * S), L.tableH + 0.001 * S, 0);
        animGroup.add(keyBar);
    }

    // Structural 4-sided apron frame (rear paneled face for back-3/4 interest)
    const apronSpanX = L.legX * 2 - 0.06 * S;
    const apronSpanZ = L.legZ * 2 - 0.06 * S;
    const apronBack = markNamedPart(makeMesh('apron_back', makeRecessedPanel(apronSpanX, L.apronH, 0.036 * S, 0.024 * S, 0.015 * S, 0.005 * S), matFrame));
    apronBack.rotation.y = Math.PI;
    apronBack.position.set(0, L.apronY, -L.legZ);
    animGroup.add(apronBack);

    const plaqueFrame = makeMesh('rear_maker_plaque', makeRoundedBox(0.18 * S, 0.058 * S, 0.010 * S, 0.003 * S, 1, 2.6), matBrass);
    mountOnBounds(plaqueFrame, apronBack, '-z', 0.002 * S, [0, 0, 0], animGroup);
    mountSurfaceDecal('rear_maker_plaque_decal', plaqueFrame, matPlaqueDecal, [0.162 * S, 0.048 * S], {
        face: '-z', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: animGroup
    });

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const sideApron = markNamedPart(makeMesh(`apron_side_${tag}`, makeRecessedPanel(apronSpanZ, L.apronH, 0.036 * S, 0.022 * S, 0.014 * S, 0.005 * S), matFrame));
        sideApron.rotation.y = sgn > 0 ? Math.PI * 0.5 : -Math.PI * 0.5;
        sideApron.position.set(sgn * L.legX, L.apronY, 0);
        animGroup.add(sideApron);
    }

    // Front split apron flanking the center drawer bay
    const frontSideW = Math.max(0.12 * S, (apronSpanX - L.drawerW - 0.036 * S) * 0.5);
    const frontSideX = L.drawerW * 0.5 + 0.018 * S + frontSideW * 0.5;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const frontApron = makeMesh(`apron_front_${tag}`, makeRoundedBox(frontSideW, L.apronH, 0.036 * S, 0.007 * S, 1, 2.55), matFrame);
        frontApron.position.set(sgn * frontSideX, L.apronY, L.legZ);
        animGroup.add(frontApron);
    }
    const drawerBayHousing = makeMesh('drawer_bay_housing', makeRecessedPanel(L.drawerW + 0.036 * S, L.apronH, L.drawerD + 0.06 * S, 0.014 * S, L.drawerD + 0.02 * S, 0.005 * S, { upAxis: '+z' }), matFrame);
    drawerBayHousing.position.set(0, L.apronY, L.legZ - (L.drawerD + 0.06 * S) * 0.5 + 0.012 * S);
    animGroup.add(drawerBayHousing);

    // Four turned artisan legs with upper mortise blocks, brass ferrules, and floor glides
    const legGeo = makeLatheProfile([
        [0, 0],
        [L.rLegBot * 0.92, 0],
        [L.rLegBot, 0.020 * S],
        [L.rLegBot * 1.18, 0.095 * S],
        [L.rLegMid, 0.34 * S],
        [L.rLegMid * 1.12, 0.44 * S],
        [L.rLegMid * 0.96, 0.47 * S],
        [L.rLegTop, L.legH - 0.13 * S],
        [L.rLegTop, L.legH],
        [0, L.legH]
    ], 12);
    const ferruleGeo = makeLatheProfile([
        [0, 0.008 * S],
        [L.rLegBot * 1.06, 0.008 * S],
        [L.rLegBot * 1.24, 0.088 * S],
        [0, 0.088 * S]
    ], 12);
    const glideGeo = makeLatheProfile([
        [0, 0],
        [L.rLegBot * 0.98, 0],
        [L.rLegBot * 0.98, 0.012 * S],
        [0, 0.012 * S]
    ], 10);

    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const lx = sx * L.legX;
            const lz = sz * L.legZ;
            const leg = markNamedPart(makeMesh(`table_leg_${tag}`, legGeo, matFrame));
            leg.position.set(lx, 0, lz);
            const block = makeMesh(`leg_capital_${tag}`, makeRoundedBox(0.082 * S, L.apronH + 0.016 * S, 0.082 * S, 0.010 * S, 1, 2.55), matFrame);
            block.position.set(lx, L.apronY, lz);
            const ferrule = makeMesh(`leg_ferrule_${tag}`, ferruleGeo, matBrass);
            ferrule.position.set(lx, 0, lz);
            const glide = makeMesh(`leg_glide_${tag}`, glideGeo, matIron);
            glide.position.set(lx, 0, lz);
            const cornerPlate = makeMesh(`apron_bracket_${tag}`, makeRoundedBox(0.090 * S, 0.022 * S, 0.090 * S, 0.005 * S, 1, 2.6), matBrass);
            cornerPlate.position.set(lx, L.apronY - L.apronH * 0.5 - 0.002 * S, lz);
            animGroup.add(leg, block, ferrule, glide, cornerPlate);
        }
        // End trestle stretchers connecting front & rear legs
        makeStrutBetween(`stretcher_side_${sx > 0 ? 'l' : 'r'}`, [sx * L.legX, L.stretcherY, -L.legZ], [sx * L.legX, L.stretcherY, L.legZ], 0.018 * S, matFrame, { parent: animGroup, embed: 0.018 * S });
        const collar = makeMesh(`stretcher_collar_${sx > 0 ? 'l' : 'r'}`, makeRoundedBox(0.044 * S, 0.044 * S, 0.068 * S, 0.008 * S, 1, 2.55), matBrass);
        collar.position.set(sx * L.legX, L.stretcherY, 0);
        animGroup.add(collar);
    }
    // Center longitudinal H-stretcher beam
    makeStrutBetween('stretcher_center_beam', [-L.legX, L.stretcherY, 0], [L.legX, L.stretcherY, 0], 0.020 * S, matFrame, { parent: animGroup, embed: 0.018 * S });
    legGeo.dispose();
    ferruleGeo.dispose();
    glideGeo.dispose();

    // Articulated center cutlery/linen drawer (prismatic_slide on +Z)
    const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_center_pivot', animGroup, [0, L.apronY, L.legZ], {
        role: 'drawer_slide', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [0, L.drawerStroke] }, defaultOpenRatio: openAmount
    }));
    const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_slide_offset', { pos: [0, 0, openAmount * L.drawerStroke] });
    const drawerBox = markNamedPart(makeMesh('table_drawer_box', makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.018 * S, L.drawerH * 0.78, 0.005 * S, { upAxis: '+y' }), matTop));
    drawerBox.position.set(0, 0, -L.drawerD * 0.5);
    const drawerFront = makeMesh('table_drawer_front', bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.022 * S, L.drawerH + 0.016 * S, 0.024 * S, 0.007 * S, 2, smooth)), matTop);
    drawerFront.position.set(0, 0, 0.010 * S);
    const pullBar = makeMesh('table_drawer_pull', bakeConvexEdgeHighlight(makeRoundedBox(0.13 * S, 0.018 * S, 0.020 * S, 0.006 * S, 1, 2.6)), matBrass);
    pullBar.position.set(0, 0, 0.036 * S);
    const drawerDivider = makeMesh('drawer_cutlery_divider', makeRoundedBox(0.012 * S, L.drawerH * 0.55, L.drawerD - 0.05 * S, 0.003 * S, 1, 2.6), matFrame);
    drawerDivider.position.set(0, -L.drawerH * 0.08, -L.drawerD * 0.5);
    const drawerLinen = makeMesh('drawer_folded_linen', makeRoundedBox(L.drawerW * 0.36, 0.028 * S, L.drawerD * 0.55, 0.009 * S, 1, 2.4), matLinen);
    drawerLinen.position.set(-L.drawerW * 0.22, -L.drawerH * 0.20, -L.drawerD * 0.48);
    drawerOff.add(drawerBox, drawerFront, pullBar, drawerDivider, drawerLinen);

    for (const sgn of [-1, 1]) {
        const pullPost = makeMesh(`drawer_pull_post_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.016 * S, 0.016 * S, 0.022 * S, 0.004 * S, 1, 2.6), matBrass);
        pullPost.position.set(sgn * 0.046 * S, 0, 0.025 * S);
        drawerOff.add(pullPost);
    }

    // Optional tertiary storytelling: woven table runner, brass lantern, fruit bowl & 4 place settings
    if (hasTableSetting) {
        const runnerTop = markNamedPart(makeMesh('table_runner_top', makeRoundedBox(L.runnerW, 0.008 * S, L.runnerD, 0.003 * S, 1, 2.5), matLinen));
        runnerTop.position.set(0, L.tableH + 0.004 * S, 0);
        animGroup.add(runnerTop);

        for (const sgn of [-1, 1]) {
            const drop = makeMesh(`table_runner_drop_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.010 * S, 0.14 * S, L.runnerD, 0.004 * S, 1, 2.5), matLinen);
            drop.position.set(sgn * (L.tableW * 0.5 + 0.008 * S), L.tableH - 0.068 * S, 0);
            animGroup.add(drop);
        }

        // Centerpiece brass & glass candle lantern (warm nightMode focal glow)
        const lx = -0.16 * S, lz = -0.02 * S;
        const lanternBaseGeo = makeLatheProfile([[0, 0], [L.rLantern, 0], [L.rLantern * 0.92, 0.024 * S], [0, 0.024 * S]], 12);
        const lanternBase = markNamedPart(makeMesh('lantern_base', lanternBaseGeo, matBrass));
        lanternBase.position.set(lx, L.tableH + 0.008 * S, lz);
        const lanternGlassGeo = makeLatheProfile([[L.rLantern * 0.72, 0.022 * S], [L.rLantern * 0.78, 0.095 * S], [L.rLantern * 0.68, 0.165 * S], [0, 0.165 * S]], 12);
        const lanternGlass = makeMesh('lantern_glass', lanternGlassGeo, matGlass, false);
        lanternGlass.position.set(lx, L.tableH + 0.008 * S, lz);
        const lanternCapGeo = makeLatheProfile([[0, 0.160 * S], [L.rLantern * 0.86, 0.160 * S], [L.rLantern * 0.44, 0.205 * S], [0, 0.215 * S]], 12);
        const lanternCap = makeMesh('lantern_cap', lanternCapGeo, matBrass);
        lanternCap.position.set(lx, L.tableH + 0.008 * S, lz);
        const candleWax = makeMesh('lantern_candle_wax', makeRoundedBox(0.036 * S, 0.070 * S, 0.036 * S, 0.014 * S, 1, 2.4), matCeramic);
        candleWax.position.set(lx, L.tableH + 0.065 * S, lz);
        const candleFlame = makeMesh('lantern_candle_flame', makeSmoothBlob(0.018 * S, { wSeg: 8, hSeg: 6, amp: 0.10, scaleX: 0.75, scaleY: 1.45, scaleZ: 0.75, seed: 11 }), matGlow, false);
        candleFlame.position.set(lx, L.tableH + 0.114 * S, lz);
        animGroup.add(lanternBase, lanternGlass, lanternCap, candleWax, candleFlame);
        lanternBaseGeo.dispose();
        lanternGlassGeo.dispose();
        lanternCapGeo.dispose();

        // Glazed ceramic fruit bowl with 3 stylized fruits
        const bx = 0.19 * S, bz = 0.02 * S;
        const bowlGeo = makeLatheProfile([
            [0, 0], [L.rBowl * 0.48, 0], [L.rBowl * 0.92, 0.040 * S], [L.rBowl, 0.072 * S],
            [L.rBowl * 0.88, 0.072 * S], [L.rBowl * 0.76, 0.036 * S], [L.rBowl * 0.40, 0.016 * S], [0, 0.016 * S]
        ], 14);
        const fruitBowl = markNamedPart(makeMesh('center_fruit_bowl', bowlGeo, matCeramic));
        fruitBowl.position.set(bx, L.tableH + 0.008 * S, bz);
        animGroup.add(fruitBowl);
        bowlGeo.dispose();

        const fruitOffsets = [[-0.036, 0.052, 0.022, matFruitA, 3], [0.038, 0.050, 0.018, matFruitB, 7], [0.002, 0.058, -0.032, matFruitA, 13]];
        for (const [idx, [fx, fy, fz, fMat, fSeed]] of fruitOffsets.entries()) {
            const fruit = makeMesh(`bowl_fruit_${idx + 1}`, makeSmoothBlob(0.036 * S, { wSeg: 8, hSeg: 6, amp: 0.06, scaleY: 0.92, seed: fSeed }), fMat);
            fruit.position.set(bx + fx * S, L.tableH + fy * S, bz + fz * S);
            fruit.rotation.set((rand() - 0.5) * 0.12, rand() * Math.PI, (rand() - 0.5) * 0.12);
            animGroup.add(fruit);
        }

        // 4 Ceramic place settings (plates + folded napkins + tumblers)
        const plateGeo = makeLatheProfile([
            [0, 0], [L.rPlate * 0.62, 0], [L.rPlate, 0.018 * S],
            [L.rPlate * 0.92, 0.020 * S], [L.rPlate * 0.58, 0.008 * S], [0, 0.008 * S]
        ], 14);
        const cupGeo = makeLatheProfile([
            [0, 0], [0.028 * S, 0], [0.034 * S, 0.076 * S],
            [0.028 * S, 0.076 * S], [0.022 * S, 0.010 * S], [0, 0.010 * S]
        ], 10);
        const seatX = Math.min(L.tableW * 0.27, 0.50 * S);
        const seatZ = L.tableD * 0.5 - 0.19 * S;
        let seatIdx = 0;
        for (const sz of [-1, 1]) {
            for (const sx of [-1, 1]) {
                seatIdx++;
                const px = sx * seatX;
                const pz = sz * seatZ;
                const plate = makeMesh(`place_plate_${seatIdx}`, plateGeo, matCeramic);
                plate.position.set(px, L.tableH + 0.001 * S, pz);
                const napkin = makeMesh(`place_napkin_${seatIdx}`, makeRoundedBox(0.085 * S, 0.014 * S, 0.145 * S, 0.006 * S, 1, 2.4), matLinen);
                napkin.position.set(px + sx * 0.165 * S, L.tableH + 0.007 * S, pz);
                napkin.rotation.y = (rand() - 0.5) * 0.08;
                const cup = makeMesh(`place_cup_${seatIdx}`, cupGeo, matCeramic);
                cup.position.set(px - sx * 0.145 * S, L.tableH + 0.001 * S, pz - sz * 0.085 * S);
                animGroup.add(plate, napkin, cup);
            }
        }
        plateGeo.dispose();
        cupGeo.dispose();
    }

    // Standard ergonomic furniture sockets
    addSocket('tabletop_center', animGroup, [0, L.tableH, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('interior_socket', drawerOff, [0, -0.015 * S, -L.drawerD * 0.45], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    const slotX = Math.min(L.tableW * 0.27, 0.50 * S);
    const slotZ = L.tableD * 0.5 - 0.19 * S;
    addSocket('slot_1', animGroup, [slotX, L.tableH, slotZ], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('slot_2', animGroup, [-slotX, L.tableH, slotZ], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('slot_3', animGroup, [slotX, L.tableH, -slotZ], [0, Math.PI, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('slot_4', animGroup, [-slotX, L.tableH, -slotZ], [0, Math.PI, 0], { accepts: ['prop_small', 'pickup'] });

    // Low-poly analytical physics colliders
    addAutoCollider([tabletop, underLip, apronBack], { name: 'col_table_top', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider(animGroup, { name: 'col_table_bounds', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}