// Asset: cafe_round_table | Pack: interior | OpenPoly3D V1.0 Recipe
// Archetype: ergonomic_furniture | Rig: static_diorama | Pivot: bottom-center

export const meta = {
    id: 'cafe_round_table',
    name: 'Cafe Round Table',
    pack: 'interior',
    archetype: 'ergonomic_furniture',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.55, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['dining_table', 'surface_placement', 'cafe_seating_anchor'],
    sceneTags: ['cafe', 'bistro', 'table', 'round_table', 'furniture', 'interior', 'wood', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'walnut_bistro', options: ['walnut_bistro', 'parisian_marble', 'sage_oak'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        tableDiameter: { type: 'number', group: 'proportion', default: 0.80, min: 0.62, max: 1.00, step: 0.06 },
        baseStyle: { type: 'select', group: 'structure', default: 'pedestal_tripod', options: ['pedestal_tripod', 'four_splayed_legs'] },
        hasTabletopSet: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Walnut Bistro Round', values: { colorway: 'walnut_bistro', accentColor: '', tableDiameter: 0.80, baseStyle: 'pedestal_tripod', hasTabletopSet: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Espresso Table', values: { colorway: 'sage_oak', accentColor: '', tableDiameter: 0.62, baseStyle: 'pedestal_tripod', hasTabletopSet: false, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Grand Parisian Marble', values: { colorway: 'parisian_marble', accentColor: '', tableDiameter: 1.00, baseStyle: 'four_splayed_legs', hasTabletopSet: true, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Evening Candlelight Cafe', values: { colorway: 'walnut_bistro', accentColor: '#FF9E2C', tableDiameter: 0.86, baseStyle: 'pedestal_tripod', hasTabletopSet: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Clean Four-Leg Marble', values: { colorway: 'parisian_marble', accentColor: '#FFD166', tableDiameter: 0.86, baseStyle: 'four_splayed_legs', hasTabletopSet: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['cafe_bistro_chair', 'cafe_espresso_bar_counter', 'cafe_pendant_lamp', 'cafe_menu_chalkboard'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeGroup, makeMat, makeMesh, makeCanvasDecal, mountSurfaceDecal,
        makeRoundedBox, makeLatheProfile, makeTaperedTube, makeStrutBetween,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['walnut_bistro', 'parisian_marble', 'sage_oak'], 'walnut_bistro');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const tableDiameter = clamp(options.tableDiameter, 0.62, 1.00, 0.80);
    const baseStyle = pick(options.baseStyle, ['pedestal_tripod', 'four_splayed_legs'], 'pedestal_tripod');
    const hasTabletopSet = options.hasTabletopSet !== undefined ? Boolean(options.hasTabletopSet) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, tableDiameter, baseStyle, hasTabletopSet, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        walnut_bistro: {
            top: '#8A5630', apron: '#643C1E', iron: '#2C313A', brass: '#D4A24C',
            ceramic: '#FFF6E5', latte: '#C68B59', card: '#F7EFE0', glow: '#FF9E2C', topRough: 0.72
        },
        parisian_marble: {
            top: '#ECEAE4', apron: '#323741', iron: '#252932', brass: '#DCAD52',
            ceramic: '#2F5D50', latte: '#C99260', card: '#FFF9ED', glow: '#FFB84D', topRough: 0.44
        },
        sage_oak: {
            top: '#C9A272', apron: '#4A6B5D', iron: '#394645', brass: '#C79B4B',
            ceramic: '#F5EFE6', latte: '#B97A49', card: '#FBF5E9', glow: '#FFD166', topRough: 0.74
        }
    };
    const pal = PALETTES[colorway] || PALETTES.walnut_bistro;
    const glowHex = resolveHex(accentColor, pal.glow);

    const rTop = tableDiameter * 0.5 * S;
    const L = strictLayout({
        S,
        tableH: 0.74 * S,
        rTop,
        topThick: 0.044 * S,
        apronH: 0.068 * S,
        rApron: rTop * 0.72,
        spiderH: 0.026 * S,
        rPedestalTop: 0.042 * S,
        rPedestalWaist: 0.030 * S,
        rPedestalBase: 0.064 * S,
        rTripodSpread: Math.max(0.24 * S, rTop * 0.68),
        rSplayTop: rTop * 0.62,
        rSplayFoot: Math.max(0.26 * S, rTop * 0.76),
        footRingY: 0.22 * S,
        rLantern: 0.048 * S,
        lanternH: 0.148 * S,
        rSaucer: 0.064 * S,
        rCup: 0.040 * S,
        cupH: 0.062 * S,
        menuW: 0.105 * S,
        menuH: 0.138 * S
    });

    const smoothVal = roleProfile.smoothness || 2.4;
    const matTop = makeMat('mat_table_top', 'wood_natural', {
        color: pal.top, roughness: pal.topRough, metalness: 0.02,
        microKind: colorway === 'parisian_marble' ? 'stone' : 'wood'
    });
    const matApron = makeMat('mat_table_apron', 'wood_natural', {
        color: pal.apron, roughness: 0.76, metalness: 0.03
    });
    const matIron = makeMat('mat_table_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.40, metalness: 0.52, hdrMetalness: 0.84
    });
    const matBrass = makeMat('mat_table_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matCeramic = makeMat('mat_table_ceramic', 'primary_surface', {
        color: pal.ceramic, roughness: 0.34, metalness: 0.04
    });
    const matLatte = makeMat('mat_table_latte', 'secondary_trim', {
        color: pal.latte, roughness: 0.20, metalness: 0.02
    });
    const matGlass = makeMat('mat_table_glass', 'glass_clear', {
        color: '#E6F6FF', roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.36, depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_table_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.04,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.walnut_bistro;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_table_top) matByName.mat_table_top.color.set(p.top);
        if (matByName.mat_table_apron) matByName.mat_table_apron.color.set(p.apron);
        if (matByName.mat_table_iron) matByName.mat_table_iron.color.set(p.iron);
        if (matByName.mat_table_brass) matByName.mat_table_brass.color.set(p.brass);
        if (matByName.mat_table_ceramic) matByName.mat_table_ceramic.color.set(p.ceramic);
        if (matByName.mat_table_latte) matByName.mat_table_latte.color.set(p.latte);
        if (matByName.mat_table_glow) {
            matByName.mat_table_glow.color.set(g);
            setDayEmissive(matByName.mat_table_glow, g, 0.22);
            setNightEmissive(matByName.mat_table_glow, g, 1.55);
        }
    });

    // ---- 1. Primary Tabletop Assembly ----
    const topBotY = L.tableH - L.topThick;
    const topGeo = makeLatheProfile([
        [0, topBotY],
        [L.rTop - 0.016 * S, topBotY],
        [L.rTop - 0.005 * S, topBotY + 0.005 * S],
        [L.rTop, topBotY + 0.014 * S],
        [L.rTop, L.tableH - 0.012 * S],
        [L.rTop - 0.006 * S, L.tableH - 0.004 * S],
        [L.rTop - 0.018 * S, L.tableH],
        [0, L.tableH]
    ], 28);
    const topMesh = markNamedPart(makeMesh('table_top_slab', topGeo, matTop));
    animGroup.add(topMesh);

    const bandGeo = makeLatheProfile([
        [0, topBotY + 0.009 * S],
        [L.rTop + 0.005 * S, topBotY + 0.009 * S],
        [L.rTop + 0.007 * S, topBotY + 0.014 * S],
        [L.rTop + 0.007 * S, L.tableH - 0.014 * S],
        [L.rTop + 0.005 * S, L.tableH - 0.009 * S],
        [0, L.tableH - 0.009 * S]
    ], 28);
    const bandMesh = markNamedPart(makeMesh('table_top_brass_band', bandGeo, matBrass));
    animGroup.add(bandMesh);

    const rivetGeo = new THREE.SphereGeometry(0.0085 * S, 8, 6);
    const rivetY = topBotY + L.topThick * 0.5;
    for (let i = 0; i < 6; i++) {
        const ang = (i / 6) * Math.PI * 2 + Math.PI / 6;
        const riv = makeMesh(`table_rim_rivet_${i}`, rivetGeo, matBrass);
        riv.scale.set(1.0, 0.85, 1.0);
        riv.position.set(Math.cos(ang) * (L.rTop + 0.006 * S), rivetY, Math.sin(ang) * (L.rTop + 0.006 * S));
        animGroup.add(riv);
    }
    rivetGeo.dispose();

    const apronBotY = topBotY - L.apronH;
    const apronGeo = makeLatheProfile([
        [0, apronBotY],
        [L.rApron - 0.012 * S, apronBotY],
        [L.rApron, apronBotY + 0.012 * S],
        [L.rApron, topBotY + 0.008 * S],
        [0, topBotY + 0.008 * S]
    ], 24);
    const apronMesh = markNamedPart(makeMesh('table_under_apron', apronGeo, matApron));
    animGroup.add(apronMesh);

    const spiderY = apronBotY - L.spiderH * 0.5 + 0.008 * S;
    const spiderPlate = markNamedPart(makeMesh('table_spider_plate', bakeConvexEdgeHighlight(makeRoundedBox(L.rApron * 0.74, L.spiderH, L.rApron * 0.74, 0.008 * S, 2, smoothVal)), matIron));
    spiderPlate.position.set(0, spiderY, 0);
    animGroup.add(spiderPlate);

    for (let i = 0; i < 4; i++) {
        const ang = (i / 4) * Math.PI * 2 + Math.PI / 4;
        const pIn = [Math.cos(ang) * (L.rApron * 0.26), spiderY, Math.sin(ang) * (L.rApron * 0.26)];
        const pOut = [Math.cos(ang) * (L.rApron * 0.92), topBotY - 0.010 * S, Math.sin(ang) * (L.rApron * 0.92)];
        makeStrutBetween(`table_under_bracket_${i}`, pIn, pOut, 0.010 * S, matIron, { parent: animGroup, embed: 0.012 * S });
    }

    for (const sz of [1, -1]) {
        const tag = sz > 0 ? 'f' : 'b';
        const hookPts = [
            [0, topBotY - 0.008 * S, sz * (L.rApron - 0.014 * S)],
            [0, apronBotY - 0.018 * S, sz * (L.rApron + 0.012 * S)],
            [0, apronBotY - 0.036 * S, sz * (L.rApron + 0.030 * S)],
            [0, apronBotY - 0.022 * S, sz * (L.rApron + 0.044 * S)]
        ];
        const hookMesh = makeMesh(`table_bag_hook_${tag}`, makeTaperedTube(hookPts, [0.008 * S, 0.007 * S, 0.006 * S, 0.005 * S], 10, 6), matBrass);
        animGroup.add(hookMesh);
    }

    // ---- 2. Structural Base Assembly (Pedestal Tripod vs Four Splayed Legs) ----
    const baseGroup = makeGroup('table_base_group');
    animGroup.add(baseGroup);

    if (baseStyle === 'pedestal_tripod') {
        const colTopY = spiderY + 0.008 * S;
        const colBotY = 0.11 * S;
        const colH = colTopY - colBotY;
        const pedGeo = makeLatheProfile([
            [0, colBotY],
            [L.rPedestalBase * 1.12, colBotY],
            [L.rPedestalBase * 1.05, colBotY + colH * 0.14],
            [L.rPedestalWaist * 1.30, colBotY + colH * 0.30],
            [L.rPedestalWaist, colBotY + colH * 0.56],
            [L.rPedestalWaist * 1.45, colBotY + colH * 0.72],
            [L.rPedestalTop * 0.96, colBotY + colH * 0.86],
            [L.rPedestalTop * 1.42, colTopY],
            [0, colTopY]
        ], 18);
        baseGroup.add(markNamedPart(makeMesh('pedestal_column', pedGeo, matIron)));

        const collarTopGeo = makeLatheProfile([
            [0, colBotY + colH * 0.70],
            [L.rPedestalWaist * 1.58, colBotY + colH * 0.72],
            [L.rPedestalWaist * 1.58, colBotY + colH * 0.76],
            [0, colBotY + colH * 0.78]
        ], 18);
        const collarMidGeo = makeLatheProfile([
            [0, colBotY + colH * 0.28],
            [L.rPedestalWaist * 1.46, colBotY + colH * 0.30],
            [L.rPedestalWaist * 1.46, colBotY + colH * 0.34],
            [0, colBotY + colH * 0.36]
        ], 18);
        baseGroup.add(makeMesh('pedestal_brass_collar_top', collarTopGeo, matBrass));
        baseGroup.add(makeMesh('pedestal_brass_collar_mid', collarMidGeo, matBrass));

        const hubGeo = makeLatheProfile([
            [0, 0.075 * S],
            [L.rPedestalBase * 1.25, 0.085 * S],
            [L.rPedestalBase * 1.38, 0.115 * S],
            [L.rPedestalBase * 1.18, 0.165 * S],
            [0, 0.175 * S]
        ], 18);
        baseGroup.add(markNamedPart(makeMesh('pedestal_tripod_hub', hubGeo, matIron)));

        const footGeo = makeLatheProfile([
            [0, 0],
            [0.032 * S, 0],
            [0.034 * S, 0.012 * S],
            [0.025 * S, 0.036 * S],
            [0.020 * S, 0.044 * S],
            [0, 0.044 * S]
        ], 12);

        for (let i = 0; i < 3; i++) {
            const ang = (i / 3) * Math.PI * 2 + Math.PI / 6;
            const ca = Math.cos(ang), sa = Math.sin(ang);
            const legPts = [
                [ca * L.rPedestalBase * 0.75, 0.145 * S, sa * L.rPedestalBase * 0.75],
                [ca * L.rTripodSpread * 0.44, 0.148 * S, sa * L.rTripodSpread * 0.44],
                [ca * L.rTripodSpread * 0.78, 0.102 * S, sa * L.rTripodSpread * 0.78],
                [ca * L.rTripodSpread, 0.032 * S, sa * L.rTripodSpread]
            ];
            const legMesh = markNamedPart(makeMesh(`tripod_leg_${i}`, makeTaperedTube(legPts, [0.026 * S, 0.022 * S, 0.019 * S, 0.016 * S], 14, 8, { profile: 'd_trim', normalHint: [0, 1, 0] }), matIron));
            baseGroup.add(legMesh);

            const footMesh = makeMesh(`tripod_foot_pad_${i}`, footGeo, matBrass);
            footMesh.position.set(ca * L.rTripodSpread, 0, sa * L.rTripodSpread);
            baseGroup.add(footMesh);

            makeStrutBetween(
                `tripod_scroll_brace_${i}`,
                [ca * L.rPedestalBase * 0.80, 0.25 * S, sa * L.rPedestalBase * 0.80],
                [ca * L.rTripodSpread * 0.56, 0.132 * S, sa * L.rTripodSpread * 0.56],
                0.010 * S, matBrass, { parent: baseGroup, embed: 0.014 * S }
            );
        }
        footGeo.dispose();
    } else {
        const topAttachY = apronBotY + 0.024 * S;
        const botAttachY = 0.026 * S;
        const tRing = (L.footRingY - botAttachY) / (topAttachY - botAttachY);
        const rFootRing = L.rSplayFoot + (L.rSplayTop - L.rSplayFoot) * tRing;

        const ferruleGeo = makeLatheProfile([
            [0, 0],
            [0.018 * S, 0],
            [0.021 * S, 0.056 * S],
            [0, 0.056 * S]
        ], 12);
        const sleeveGeo = makeLatheProfile([
            [0, -0.020 * S],
            [0.024 * S, -0.016 * S],
            [0.024 * S, 0.016 * S],
            [0, 0.020 * S]
        ], 10);

        for (let i = 0; i < 4; i++) {
            const ang = (i / 4) * Math.PI * 2 + Math.PI / 4;
            const ca = Math.cos(ang), sa = Math.sin(ang);
            const pTop = [ca * L.rSplayTop, topAttachY, sa * L.rSplayTop];
            const pBot = [ca * L.rSplayFoot, botAttachY, sa * L.rSplayFoot];
            const leg = makeStrutBetween(`cafe_leg_${i}`, pBot, pTop, [0.018 * S, 0.026 * S], matApron, { parent: baseGroup, embed: 0.016 * S, radialSeg: 10 });
            markNamedPart(leg);

            const fer = makeMesh(`cafe_ferrule_${i}`, ferruleGeo, matBrass);
            fer.position.set(ca * L.rSplayFoot, 0, sa * L.rSplayFoot);
            baseGroup.add(fer);

            const sleeve = makeMesh(`cafe_leg_collar_${i}`, sleeveGeo, matBrass);
            sleeve.position.set(ca * rFootRing, L.footRingY, sa * rFootRing);
            baseGroup.add(sleeve);
        }
        ferruleGeo.dispose();
        sleeveGeo.dispose();

        const ringPts = [];
        for (let i = 0; i < 20; i++) {
            const a = (i / 20) * Math.PI * 2;
            ringPts.push([Math.cos(a) * rFootRing, L.footRingY, Math.sin(a) * rFootRing]);
        }
        const footRing = markNamedPart(makeMesh('cafe_footrest_ring', makeTaperedTube(ringPts, 0.011 * S, 24, 8, { closed: true }), matBrass));
        baseGroup.add(footRing);

        makeStrutBetween('cafe_cross_stretcher_x', [-rFootRing * 0.72, L.footRingY + 0.008 * S, -rFootRing * 0.72], [rFootRing * 0.72, L.footRingY + 0.008 * S, rFootRing * 0.72], 0.008 * S, matIron, { parent: baseGroup, embed: 0.012 * S });
        makeStrutBetween('cafe_cross_stretcher_z', [-rFootRing * 0.72, L.footRingY - 0.008 * S, rFootRing * 0.72], [rFootRing * 0.72, L.footRingY - 0.008 * S, -rFootRing * 0.72], 0.008 * S, matIron, { parent: baseGroup, embed: 0.012 * S });
    }

    // ---- 3. Optional Cozy Cafe Tabletop Props (Lantern + Latte + Menu Stand) ----
    if (hasTabletopSet) {
        const lx = -L.rTop * 0.24, lz = -L.rTop * 0.16;
        const lanternGrp = makeGroup('cafe_table_lantern');
        lanternGrp.position.set(lx, L.tableH, lz);
        animGroup.add(lanternGrp);

        const lanBaseGeo = makeLatheProfile([
            [0, 0],
            [L.rLantern * 1.06, 0],
            [L.rLantern * 1.02, 0.014 * S],
            [L.rLantern * 0.86, 0.026 * S],
            [0, 0.026 * S]
        ], 14);
        lanternGrp.add(markNamedPart(makeMesh('lantern_base', lanBaseGeo, matBrass)));

        const candleGeo = makeLatheProfile([
            [0, 0.020 * S],
            [L.rLantern * 0.42, 0.020 * S],
            [L.rLantern * 0.40, 0.072 * S],
            [L.rLantern * 0.18, 0.098 * S],
            [0, 0.106 * S]
        ], 10);
        lanternGrp.add(makeMesh('lantern_candle_core', candleGeo, matGlow, false));

        const glassGeo = makeLatheProfile([
            [0, 0.024 * S],
            [L.rLantern * 0.82, 0.024 * S],
            [L.rLantern * 0.90, 0.074 * S],
            [L.rLantern * 0.76, L.lanternH - 0.022 * S],
            [0, L.lanternH - 0.022 * S]
        ], 14);
        lanternGrp.add(makeMesh('lantern_glass', glassGeo, matGlass, false));

        const capGeo = makeLatheProfile([
            [0, L.lanternH - 0.028 * S],
            [L.rLantern * 0.96, L.lanternH - 0.026 * S],
            [L.rLantern * 0.72, L.lanternH - 0.008 * S],
            [L.rLantern * 0.24, L.lanternH + 0.008 * S],
            [0, L.lanternH + 0.014 * S]
        ], 14);
        lanternGrp.add(makeMesh('lantern_cap', capGeo, matBrass));

        for (let i = 0; i < 3; i++) {
            const a = (i / 3) * Math.PI * 2;
            const rRib = L.rLantern * 0.94;
            makeStrutBetween(`lantern_rib_${i}`, [Math.cos(a) * rRib, 0.014 * S, Math.sin(a) * rRib], [Math.cos(a) * rRib * 0.90, L.lanternH - 0.022 * S, Math.sin(a) * rRib * 0.90], 0.004 * S, matBrass, { parent: lanternGrp, embed: 0.006 * S, radialSeg: 6 });
        }

        // Ceramic Latte Cup & Saucer
        const cx = L.rTop * 0.36, cz = L.rTop * 0.20;
        const cupGrp = makeGroup('cafe_latte_set');
        cupGrp.position.set(cx, L.tableH, cz);
        cupGrp.rotation.y = -0.55;
        animGroup.add(cupGrp);

        const saucerGeo = makeLatheProfile([
            [0, 0],
            [L.rSaucer * 0.56, 0],
            [L.rSaucer, 0.014 * S],
            [L.rSaucer * 0.92, 0.018 * S],
            [L.rSaucer * 0.48, 0.007 * S],
            [0, 0.007 * S]
        ], 14);
        cupGrp.add(markNamedPart(makeMesh('cafe_saucer', saucerGeo, matCeramic)));

        const cupGeo = makeLatheProfile([
            [0, 0.005 * S],
            [L.rCup * 0.68, 0.005 * S],
            [L.rCup * 0.96, L.cupH * 0.52],
            [L.rCup, L.cupH],
            [L.rCup * 0.86, L.cupH],
            [L.rCup * 0.78, L.cupH * 0.78],
            [0, L.cupH * 0.78]
        ], 14);
        cupGrp.add(makeMesh('cafe_cup_body', cupGeo, matCeramic));

        const latteGeo = makeLatheProfile([
            [0, L.cupH * 0.82],
            [L.rCup * 0.87, L.cupH * 0.82],
            [L.rCup * 0.84, L.cupH * 0.88],
            [0, L.cupH * 0.88]
        ], 12);
        cupGrp.add(makeMesh('cafe_latte_surface', latteGeo, matLatte));

        const handlePts = [
            [L.rCup * 0.88, L.cupH * 0.80, 0],
            [L.rCup * 1.48, L.cupH * 0.74, 0],
            [L.rCup * 1.46, L.cupH * 0.34, 0],
            [L.rCup * 0.76, L.cupH * 0.24, 0]
        ];
        cupGrp.add(makeMesh('cafe_cup_handle', makeTaperedTube(handlePts, 0.0065 * S, 10, 6), matCeramic));

        // Tabletop Brass-Slot Menu Card with Canvas Decal
        const mx = -L.rTop * 0.28, mz = L.rTop * 0.30;
        const menuGrp = makeGroup('cafe_menu_stand');
        menuGrp.position.set(mx, L.tableH, mz);
        menuGrp.rotation.y = 0.38;
        animGroup.add(menuGrp);

        const menuSlot = makeMesh('menu_stand_base', bakeConvexEdgeHighlight(makeRoundedBox(L.menuW * 1.06, 0.020 * S, 0.036 * S, 0.006 * S, 2, smoothVal)), matBrass);
        menuSlot.position.set(0, 0.010 * S, 0);
        const menuBoard = markNamedPart(makeMesh('menu_stand_board', makeRoundedBox(L.menuW, L.menuH, 0.010 * S, 0.004 * S, 1, 2.5), matApron));
        menuBoard.position.set(0, 0.014 * S + L.menuH * 0.5, 0);
        menuGrp.add(menuSlot, menuBoard);

        const matMenuDecal = makeCanvasDecal('mat_cafe_menu_decal', (ctx, w, h) => {
            ctx.fillStyle = pal.card;
            ctx.fillRect(0, 0, w, h);
            ctx.strokeStyle = pal.brass;
            ctx.lineWidth = 10;
            ctx.strokeRect(14, 14, w - 28, h - 28);
            ctx.fillStyle = '#3B281E';
            ctx.textAlign = 'center';
            ctx.font = 'bold 34px Georgia, serif';
            ctx.fillText('BISTRO', w * 0.5, h * 0.24, w - 44);
            ctx.fillStyle = pal.brass;
            ctx.fillRect(w * 0.26, h * 0.30, w * 0.48, 4);
            ctx.fillStyle = '#4A3628';
            ctx.font = 'bold 20px sans-serif';
            ctx.fillText('ESPRESSO', w * 0.5, h * 0.48, w - 44);
            ctx.fillText('OAT LATTE', w * 0.5, h * 0.64, w - 44);
            ctx.fillText('CROISSANT', w * 0.5, h * 0.80, w - 44);
        }, { width: 256, height: 320, roughness: 0.86, metalness: 0.02, transparent: false });

        mountSurfaceDecal('menu_decal_front', menuBoard, matMenuDecal, [L.menuW * 0.88, L.menuH * 0.88], { face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto' });
        mountSurfaceDecal('menu_decal_back', menuBoard, matMenuDecal, [L.menuW * 0.88, L.menuH * 0.88], { face: '-z', surfaceOffset: 0.0045, conformToSurface: 'auto' });
    }

    // ---- 4. Sockets & Colliders ----
    addSocket('tabletop_center', animGroup, [0, L.tableH, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('cup_slot', animGroup, [L.rTop * 0.40, L.tableH, -L.rTop * 0.24], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addAutoCollider(topMesh, { name: 'col_cafe_table_top', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider(baseGroup, { name: 'col_cafe_table_base', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}