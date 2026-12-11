// Asset: artisan_tea_table | Pack: interior | OpenPoly3D V1.0 Recipe
// Cozy artisan low tea table with turned splayed legs, slatted lower shelf, sliding utensil drawer, and optional gongfu tea service + warmer lantern.
// Rig: hinge_mechanism (prismatic_slide drawer) | Pivot: bottom-center | Align: bottom-only

export const meta = {
    id: 'artisan_tea_table',
    name: 'Artisan Tea Table',
    pack: 'interior',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.80, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['tea_table', 'openable_drawer', 'surface_placement'],
    sceneTags: ['tea_table', 'coffee_table', 'furniture', 'interior', 'wood', 'cozy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'warm_walnut', options: ['warm_walnut', 'kyoto_cedar', 'jade_lacquer'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        widthSpan: { type: 'number', group: 'proportion', default: 1.12, min: 0.90, max: 1.36, step: 0.08 },
        hasTeaService: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Walnut Gongfu Tea Table', values: { colorway: 'warm_walnut', accentColor: '', widthSpan: 1.12, hasTeaService: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Cedar Table', values: { colorway: 'kyoto_cedar', accentColor: '', widthSpan: 0.90, hasTeaService: false, openAmount: 0.0, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Grand Tea Lounge', values: { colorway: 'jade_lacquer', accentColor: '', widthSpan: 1.36, hasTeaService: true, openAmount: 0.8, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Evening Candle Tea', values: { colorway: 'warm_walnut', accentColor: '#FF9E2C', widthSpan: 1.16, hasTeaService: true, openAmount: 0.4, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Minimal Tea Surface', values: { colorway: 'kyoto_cedar', accentColor: '#FFD166', widthSpan: 1.24, hasTeaService: false, openAmount: 0.2, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['floor_tea_cushion', 'ceramic_tea_set', 'shoji_room_divider', 'bamboo_tea_cabinet'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, mountOnBounds,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
        makeStrutBetween, makeSmoothBlob, makeCanvasDecal, mountSurfaceDecal,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['warm_walnut', 'kyoto_cedar', 'jade_lacquer'], 'warm_walnut');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const widthSpan = clamp(options.widthSpan, 0.90, 1.36, 1.12);
    const hasTeaService = options.hasTeaService !== undefined ? Boolean(options.hasTeaService) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, widthSpan, hasTeaService, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        warm_walnut: { wood: '#8B5A34', woodDark: '#5C391E', brass: '#D4A24C', ceramic: '#C8D8C4', clay: '#B55B3E', cloth: '#E8DEC8', tea: '#6B3E1E', glow: '#FF9E2C' },
        kyoto_cedar: { wood: '#C99B68', woodDark: '#8A623A', brass: '#C7A96B', ceramic: '#EFE7DA', clay: '#9E4C36', cloth: '#4F6D5A', tea: '#5B4622', glow: '#FFB84D' },
        jade_lacquer: { wood: '#2E473E', woodDark: '#1E302A', brass: '#DFB15B', ceramic: '#F2EBD9', clay: '#C46348', cloth: '#C93B4B', tea: '#5A3218', glow: '#FFAD33' }
    };
    const pal = PALETTES[colorway] || PALETTES.warm_walnut;
    const glowHex = resolveHex(accentColor, pal.glow);

    const tableW = widthSpan * S;
    const tableD = 0.66 * S;
    const tableH = 0.44 * S;
    const topThick = 0.048 * S;
    const apronH = 0.112 * S;
    const apronY = tableH - topThick - apronH * 0.5 + 0.006 * S;
    const shelfY = 0.145 * S;
    const shelfTopY = shelfY + 0.022 * S;
    const legH = tableH - topThick + 0.014 * S;
    const drawerW = clamp(widthSpan * 0.38, 0.34, 0.48, 0.42) * S;
    const drawerH = 0.088 * S;
    const drawerD = tableD - 0.15 * S;

    const L = strictLayout({
        S, tableW, tableD, tableH, topThick, apronH, apronY,
        shelfY, shelfTopY, legH, drawerW, drawerH, drawerD,
        drawerStroke: 0.24 * S,
        legInsetX: tableW * 0.5 - 0.085 * S,
        legInsetZ: tableD * 0.5 - 0.085 * S,
        smooth: roleProfile.smoothness || 2.4
    });

    const matWood = makeMat('mat_tea_wood', 'wood_natural', { color: pal.wood, roughness: 0.72, metalness: 0.03 });
    const matWoodDark = makeMat('mat_tea_wood_dark', 'secondary_trim', { color: pal.woodDark, roughness: 0.76, metalness: 0.02, microKind: 'wood' });
    const matBrass = makeMat('mat_tea_brass', 'metal_hardware', { color: pal.brass, roughness: 0.25, metalness: 0.56, hdrMetalness: 0.90 });
    const matCeramic = makeMat('mat_tea_ceramic', 'primary_surface', { color: pal.ceramic, roughness: 0.20, metalness: 0.06 });
    const matClay = makeMat('mat_tea_clay', 'stone_mineral', { color: pal.clay, roughness: 0.62, metalness: 0.03 });
    const matCloth = makeMat('mat_tea_cloth', 'cloth_accent', { color: pal.cloth, roughness: 0.88, metalness: 0.01, microKind: 'cloth_fold' });
    const matTeaLiquid = makeMat('mat_tea_liquid', 'primary_surface', { color: pal.tea, roughness: 0.10, metalness: 0.08 });
    const matGlass = makeMat('mat_tea_glass', 'glass_clear', {
        color: '#FFF4DE', roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.34, depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_tea_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.04,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });

    const matPlaqueDecal = makeCanvasDecal('mat_tea_plaque_decal', (ctx, w, h) => {
        ctx.fillStyle = '#3B2814';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#E6C27A';
        ctx.lineWidth = 8;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = '#F5DDA6';
        ctx.font = 'bold 34px Georgia, serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('TEA HOUSE', w * 0.5, h * 0.38, w - 36);
        ctx.font = '20px Georgia, serif';
        ctx.fillText('ARTISAN WORKSHOP', w * 0.5, h * 0.72, w - 36);
    }, { width: 256, height: 128, roughness: 0.32, metalness: 0.48, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.warm_walnut;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_tea_wood) matByName.mat_tea_wood.color.set(p.wood);
        if (matByName.mat_tea_wood_dark) matByName.mat_tea_wood_dark.color.set(p.woodDark);
        if (matByName.mat_tea_brass) matByName.mat_tea_brass.color.set(p.brass);
        if (matByName.mat_tea_ceramic) matByName.mat_tea_ceramic.color.set(p.ceramic);
        if (matByName.mat_tea_clay) matByName.mat_tea_clay.color.set(p.clay);
        if (matByName.mat_tea_cloth) matByName.mat_tea_cloth.color.set(p.cloth);
        if (matByName.mat_tea_glow) {
            matByName.mat_tea_glow.color.set(g);
            setDayEmissive(matByName.mat_tea_glow, g, 0.28);
            setNightEmissive(matByName.mat_tea_glow, g, 1.65);
        }
    });

    // Primary Tabletop & Under-Molding
    const topMesh = markNamedPart(makeMesh('tea_tabletop', bakeConvexEdgeHighlight(makeRoundedBox(L.tableW, L.topThick, L.tableD, 0.018 * S, 2, L.smooth)), matWood));
    topMesh.position.set(0, L.tableH - L.topThick * 0.5, 0);
    const underTrim = makeMesh('tea_top_undermold', makeRoundedBox(L.tableW - 0.05 * S, 0.018 * S, L.tableD - 0.05 * S, 0.006 * S, 1, 2.5), matWoodDark);
    underTrim.position.set(0, L.tableH - L.topThick - 0.005 * S, 0);
    animGroup.add(topMesh, underTrim);

    // Woven Table Runner (Inset cleanly on tabletop)
    const runnerMesh = markNamedPart(makeMesh('tea_cloth_runner', makeRoundedBox(L.tableW * 0.72, 0.007 * S, L.tableD * 0.56, 0.003 * S, 1, 2.5), matCloth));
    runnerMesh.position.set(0, L.tableH + 0.0035 * S, 0);
    animGroup.add(runnerMesh);
    for (const sgn of [-1, 1]) {
        const trimBand = makeMesh(`tea_runner_trim_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.018 * S, 0.009 * S, L.tableD * 0.56 + 0.004 * S, 0.003 * S, 1, 2.5), matBrass);
        trimBand.position.set(sgn * (L.tableW * 0.36 - 0.024 * S), L.tableH + 0.0045 * S, 0);
        animGroup.add(trimBand);
    }

    // Continuous Apron Frame (Rear recessed panel, Side recessed panels, Front flanking stiles + drawer cradle)
    const apronBack = markNamedPart(makeMesh('tea_apron_back', makeRecessedPanel(L.tableW - 0.14 * S, L.apronH, 0.036 * S, 0.022 * S, 0.014 * S, 0.005 * S), matWoodDark));
    apronBack.rotation.y = Math.PI;
    apronBack.position.set(0, L.apronY, -L.legInsetZ);
    animGroup.add(apronBack);

    const rearPlaque = makeMesh('tea_rear_plaque', bakeConvexEdgeHighlight(makeRoundedBox(0.17 * S, 0.054 * S, 0.012 * S, 0.004 * S, 1, 2.5)), matBrass);
    mountOnBounds(rearPlaque, apronBack, '-z', 0.002 * S, [0, 0, 0], animGroup);
    mountSurfaceDecal('tea_rear_plaque_decal', rearPlaque, matPlaqueDecal, [0.152 * S, 0.044 * S], { face: '-z', surfaceOffset: 0.0045 });

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const sideApron = markNamedPart(makeMesh(
            `tea_apron_side_${tag}`,
            makeRecessedPanel(0.036 * S, L.apronH, L.tableD - 0.14 * S, 0.020 * S, 0.014 * S, 0.005 * S, { upAxis: sgn > 0 ? '+x' : '-x' }),
            matWoodDark
        ));
        sideApron.position.set(sgn * L.legInsetX, L.apronY, 0);
        animGroup.add(sideApron);

        const frontStileW = Math.max(0.08 * S, (L.tableW - 0.14 * S - L.drawerW - 0.024 * S) * 0.5);
        const stileX = sgn * (L.drawerW * 0.5 + 0.012 * S + frontStileW * 0.5);
        const frontStile = makeMesh(`tea_apron_front_${tag}`, makeRoundedBox(frontStileW, L.apronH, 0.036 * S, 0.007 * S, 1, 2.5), matWoodDark);
        frontStile.position.set(stileX, L.apronY, L.legInsetZ);
        animGroup.add(frontStile);
    }

    const drawerCradleBot = makeMesh('tea_drawer_cradle_bot', makeRoundedBox(L.drawerW + 0.03 * S, 0.016 * S, L.drawerD, 0.005 * S, 1, 2.5), matWoodDark);
    drawerCradleBot.position.set(0, L.apronY - L.apronH * 0.5 + 0.008 * S, 0);
    animGroup.add(drawerCradleBot);

    // 4 Turned Artisan Legs, Brass Ferrules, Corner Brackets & Stretchers
    const legGeo = makeLatheProfile([
        [0, 0], [0.017 * S, 0], [0.020 * S, 0.055 * S],
        [0.027 * S, L.shelfY], [0.032 * S, L.legH * 0.72],
        [0.036 * S, L.legH], [0, L.legH]
    ], 12);
    const ferruleGeo = makeLatheProfile([
        [0, 0], [0.019 * S, 0], [0.0225 * S, 0.052 * S], [0, 0.052 * S]
    ], 12);
    const cornerBracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.058 * S, 0.044 * S, 0.058 * S, 0.008 * S, 1, 2.5));

    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const lx = sx * L.legInsetX;
            const lz = sz * L.legInsetZ;
            const leg = markNamedPart(makeMesh(`tea_leg_${tag}`, legGeo, matWood));
            leg.position.set(lx, 0, lz);
            const ferrule = makeMesh(`tea_ferrule_${tag}`, ferruleGeo, matBrass);
            ferrule.position.set(lx, 0, lz);
            const bracket = makeMesh(`tea_corner_bracket_${tag}`, cornerBracketGeo, matBrass);
            bracket.position.set(lx, L.apronY + L.apronH * 0.22, lz);
            animGroup.add(leg, ferrule, bracket);
        }
        makeStrutBetween(
            `tea_stretcher_side_${sx > 0 ? 'l' : 'r'}`,
            [sx * L.legInsetX, L.shelfY, -L.legInsetZ],
            [sx * L.legInsetX, L.shelfY, L.legInsetZ],
            0.014 * S, matWoodDark, { parent: animGroup, embed: 0.015 * S }
        );
    }
    legGeo.dispose(); ferruleGeo.dispose(); cornerBracketGeo.dispose();

    for (const sz of [-1, 1]) {
        makeStrutBetween(
            `tea_stretcher_cross_${sz > 0 ? 'f' : 'b'}`,
            [-L.legInsetX, L.shelfY + 0.006 * S, sz * L.legInsetZ],
            [L.legInsetX, L.shelfY + 0.006 * S, sz * L.legInsetZ],
            0.013 * S, matWoodDark, { parent: animGroup, embed: 0.015 * S }
        );
    }

    // Slatted Lower Storage Shelf & Lower Shelf Tea Caddy Props
    const slatCount = 5;
    const slatSpanZ = L.tableD - 0.22 * S;
    const slatGeo = makeRoundedBox(L.tableW - 0.21 * S, 0.014 * S, 0.056 * S, 0.004 * S, 1, 2.5);
    for (let i = 0; i < slatCount; i++) {
        const frac = i / (slatCount - 1) - 0.5;
        const slat = makeMesh(`tea_shelf_slat_${i}`, slatGeo, matWood);
        slat.position.set(0, L.shelfTopY - 0.005 * S, frac * slatSpanZ);
        animGroup.add(slat);
    }
    slatGeo.dispose();

    const caddyGeo = makeLatheProfile([
        [0, 0], [0.044 * S, 0], [0.048 * S, 0.02 * S], [0.048 * S, 0.115 * S], [0.042 * S, 0.125 * S], [0, 0.125 * S]
    ], 14);
    const caddyLidGeo = makeLatheProfile([
        [0, 0], [0.046 * S, 0], [0.046 * S, 0.022 * S], [0.016 * S, 0.026 * S], [0.018 * S, 0.038 * S], [0, 0.040 * S]
    ], 14);
    const teaCaddy = markNamedPart(makeMesh('tea_shelf_caddy', caddyGeo, matCeramic));
    teaCaddy.position.set(-L.tableW * 0.26, L.shelfTopY, -0.04 * S);
    const teaCaddyLid = makeMesh('tea_shelf_caddy_lid', caddyLidGeo, matBrass);
    teaCaddyLid.position.set(-L.tableW * 0.26, L.shelfTopY + 0.118 * S, -0.04 * S);
    animGroup.add(teaCaddy, teaCaddyLid);
    caddyGeo.dispose(); caddyLidGeo.dispose();

    const scrollGeo = makeTaperedTube(
        [[-0.10 * S, 0, 0], [0, 0.002 * S, 0], [0.10 * S, 0, 0]],
        0.022 * S, 10, 10, { capEnds: true }
    );
    const teaScroll = makeMesh('tea_shelf_scroll', scrollGeo, matCloth);
    teaScroll.position.set(L.tableW * 0.18, L.shelfTopY + 0.020 * S, 0.03 * S);
    teaScroll.rotation.y = 0.22 + (rand() - 0.5) * 0.08;
    const scrollBand = makeMesh('tea_shelf_scroll_band', makeRoundedBox(0.024 * S, 0.048 * S, 0.048 * S, 0.006 * S, 1, 2.5), matBrass);
    scrollBand.position.copy(teaScroll.position);
    scrollBand.rotation.copy(teaScroll.rotation);
    animGroup.add(teaScroll, scrollBand);
    scrollGeo.dispose();

    // Articulated Front Utensil Drawer (prismatic_slide, zeroed pivot + offset group)
    const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_main_pivot', animGroup, [0, L.apronY, L.legInsetZ], {
        role: 'drawer_slide', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [0, L.drawerStroke] }, defaultOpenRatio: openAmount
    }));
    const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_slide_offset', { pos: [0, 0, openAmount * L.drawerStroke] });
    const drawerBox = markNamedPart(makeMesh(
        'tea_drawer_box',
        makeRecessedPanel(L.drawerW - 0.016 * S, L.drawerH, L.drawerD, 0.016 * S, L.drawerH * 0.76, 0.004 * S, { upAxis: '+y' }),
        matWood
    ));
    drawerBox.position.set(0, 0, -L.drawerD * 0.5 + 0.004 * S);
    const drawerFront = makeMesh('tea_drawer_front', bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.012 * S, L.drawerH + 0.012 * S, 0.022 * S, 0.007 * S, 2, 2.5)), matWood);
    drawerFront.position.set(0, 0, 0.010 * S);
    const drawerPull = makeMesh('tea_drawer_pull', bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.020 * S, 0.022 * S, 0.006 * S, 1, 2.5)), matBrass);
    drawerPull.position.set(0, 0, 0.026 * S);
    const scoopGeo = makeTaperedTube([[-0.075 * S, 0, 0], [0, 0.005 * S, 0.008 * S], [0.075 * S, 0.010 * S, 0]], [0.006 * S, 0.009 * S, 0.014 * S], 10, 8, { capEnds: true });
    const drawerScoop = makeMesh('tea_drawer_scoop', scoopGeo, matWoodDark);
    drawerScoop.position.set(0, -L.drawerH * 0.20, -L.drawerD * 0.36);
    drawerScoop.rotation.y = 0.18;
    drawerOff.add(drawerBox, drawerFront, drawerPull, drawerScoop);
    scoopGeo.dispose();

    // Optional Gongfu Tea Service & Glowing Tea-Warmer Lantern (Structure Knob)
    if (hasTeaService) {
        const trayX = -L.tableW * 0.14;
        const trayZ = -0.01 * S;
        const trayBaseY = L.tableH + 0.007 * S;
        const trayYaw = (rand() - 0.5) * 0.06;

        const teaTray = markNamedPart(makeMesh(
            'tea_bamboo_tray',
            makeRecessedPanel(0.36 * S, 0.024 * S, 0.24 * S, 0.016 * S, 0.012 * S, 0.004 * S, { upAxis: '+y' }),
            matWoodDark
        ));
        teaTray.position.set(trayX, trayBaseY + 0.012 * S, trayZ);
        teaTray.rotation.y = trayYaw;
        animGroup.add(teaTray);

        const traySurfaceY = trayBaseY + 0.012 * S;
        const potX = trayX - 0.065 * S;
        const potZ = trayZ - 0.015 * S;

        const potBodyGeo = makeLatheProfile([
            [0, 0], [0.044 * S, 0], [0.064 * S, 0.028 * S], [0.068 * S, 0.056 * S],
            [0.050 * S, 0.086 * S], [0.036 * S, 0.095 * S], [0, 0.095 * S]
        ], 16);
        const potLidGeo = makeLatheProfile([
            [0, 0], [0.038 * S, 0], [0.032 * S, 0.016 * S], [0.012 * S, 0.022 * S],
            [0.015 * S, 0.032 * S], [0, 0.036 * S]
        ], 14);
        const teaPot = markNamedPart(makeMesh('tea_pot_body', potBodyGeo, matClay));
        teaPot.position.set(potX, traySurfaceY, potZ);
        const teaPotLid = makeMesh('tea_pot_lid', potLidGeo, matClay);
        teaPotLid.position.set(potX, traySurfaceY + 0.090 * S, potZ);
        potBodyGeo.dispose(); potLidGeo.dispose();

        const spoutGeo = makeTaperedTube([
            [0.048 * S, 0.034 * S, 0], [0.078 * S, 0.056 * S, 0], [0.098 * S, 0.088 * S, 0]
        ], [0.015 * S, 0.011 * S, 0.008 * S], 10, 10, { capEnds: true });
        const potSpout = makeMesh('tea_pot_spout', spoutGeo, matClay);
        potSpout.position.set(potX, traySurfaceY, potZ);

        const handleGeo = makeTaperedTube([
            [-0.046 * S, 0.076 * S, 0], [-0.088 * S, 0.068 * S, 0],
            [-0.092 * S, 0.042 * S, 0], [-0.048 * S, 0.026 * S, 0]
        ], [0.008 * S, 0.009 * S, 0.009 * S, 0.008 * S], 12, 8, { capEnds: true });
        const potHandle = makeMesh('tea_pot_handle', handleGeo, matClay);
        potHandle.position.set(potX, traySurfaceY, potZ);
        animGroup.add(teaPot, teaPotLid, potSpout, potHandle);
        spoutGeo.dispose(); handleGeo.dispose();

        const cupGeo = makeLatheProfile([
            [0, 0], [0.018 * S, 0], [0.028 * S, 0.018 * S], [0.031 * S, 0.044 * S],
            [0.026 * S, 0.044 * S], [0.022 * S, 0.016 * S], [0, 0.014 * S]
        ], 14);
        const liquidGeo = makeLatheProfile([[0, 0], [0.024 * S, 0], [0.024 * S, 0.004 * S], [0, 0.004 * S]], 12);
        const cupPositions = [
            [trayX + 0.072 * S, trayZ + 0.032 * S],
            [trayX + 0.095 * S, trayZ - 0.048 * S]
        ];
        for (let i = 0; i < cupPositions.length; i++) {
            const [cx, cz] = cupPositions[i];
            const cup = markNamedPart(makeMesh(`tea_cup_${i + 1}`, cupGeo, matCeramic));
            cup.position.set(cx, traySurfaceY, cz);
            const liq = makeMesh(`tea_liquid_${i + 1}`, liquidGeo, matTeaLiquid);
            liq.position.set(cx, traySurfaceY + 0.032 * S, cz);
            animGroup.add(cup, liq);
        }
        cupGeo.dispose(); liquidGeo.dispose();

        // Asymmetric Hero Accent: Brass & Glass Tea-Warmer Lantern on Right Side
        const lx = L.tableW * 0.25;
        const lz = -0.08 * S;
        const warmerBaseGeo = makeLatheProfile([
            [0, 0], [0.056 * S, 0], [0.060 * S, 0.018 * S], [0.052 * S, 0.034 * S], [0, 0.034 * S]
        ], 14);
        const warmerGlassGeo = makeLatheProfile([
            [0, 0], [0.046 * S, 0], [0.050 * S, 0.045 * S], [0.044 * S, 0.092 * S], [0, 0.092 * S]
        ], 14);
        const warmerCapGeo = makeLatheProfile([
            [0, 0], [0.052 * S, 0], [0.056 * S, 0.014 * S], [0.038 * S, 0.024 * S], [0, 0.024 * S]
        ], 14);
        const warmerBase = markNamedPart(makeMesh('tea_warmer_base', warmerBaseGeo, matBrass));
        warmerBase.position.set(lx, trayBaseY, lz);
        const warmerFlame = makeMesh('tea_warmer_flame', makeSmoothBlob(0.018 * S, { wSeg: 10, hSeg: 8, scaleX: 0.78, scaleY: 1.45, scaleZ: 0.78, amp: 0.06 }), matGlow, false);
        warmerFlame.position.set(lx, trayBaseY + 0.056 * S, lz);
        const warmerGlass = makeMesh('tea_warmer_glass', warmerGlassGeo, matGlass, false);
        warmerGlass.position.set(lx, trayBaseY + 0.028 * S, lz);
        const warmerCap = makeMesh('tea_warmer_cap', warmerCapGeo, matBrass);
        warmerCap.position.set(lx, trayBaseY + 0.114 * S, lz);
        animGroup.add(warmerBase, warmerFlame, warmerGlass, warmerCap);
        warmerBaseGeo.dispose(); warmerGlassGeo.dispose(); warmerCapGeo.dispose();
    }

    addSocket('tabletop_center', animGroup, [0, L.tableH, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('slot_1', animGroup, [L.tableW * 0.24, L.tableH, 0.14 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('interior_socket', drawerOff, [0, -0.014 * S, -L.drawerD * 0.44], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    addAutoCollider(animGroup, { name: 'col_tea_table_main', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}