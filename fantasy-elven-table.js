// Asset: fantasy_elven_table | Pack: fantasy_elven | OpenPoly3D V1.0 Recipe
// Sculpted elven council table with ogival beveled top, curved cabriole legs, gilded vine stretchers, recessed parchment drawer, and optional starlight candelabra.

export const meta = {
    id: 'fantasy_elven_table',
    name: 'Fantasy Elven Table',
    pack: 'fantasy_elven',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.05, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['workstation_desk', 'openable_drawer', 'surface_placement'],
    sceneTags: ['table', 'furniture', 'fantasy', 'elven', 'wood', 'filigree', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'silverwood_gold', options: ['silverwood_gold', 'heartwood_emerald', 'moonlit_ebony'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        widthSpan: { type: 'number', group: 'proportion', default: 1.65, min: 1.30, max: 2.00, step: 0.15 },
        hasCandelabra: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Silverwood Council Table', values: { colorway: 'silverwood_gold', accentColor: '', widthSpan: 1.65, hasCandelabra: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Heartwood Desk', values: { colorway: 'heartwood_emerald', accentColor: '', widthSpan: 1.30, hasCandelabra: false, openAmount: 0.0, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Grand Banquet Table', values: { colorway: 'silverwood_gold', accentColor: '', widthSpan: 2.00, hasCandelabra: true, openAmount: 0.8, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Moonlit Starlight Study', values: { colorway: 'moonlit_ebony', accentColor: '#00E5FF', widthSpan: 1.65, hasCandelabra: true, openAmount: 0.4, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Clean Sylvan Table', values: { colorway: 'heartwood_emerald', accentColor: '#FF9E2C', widthSpan: 1.80, hasCandelabra: false, openAmount: 0.2, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['elven_highback_chair', 'elven_starlight_lantern', 'elven_arcane_lectern', 'elven_leaf_bookshelf'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
        makeFaceted, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['silverwood_gold', 'heartwood_emerald', 'moonlit_ebony'], 'silverwood_gold');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const widthSpan = clamp(options.widthSpan, 1.30, 2.00, 1.65);
    const hasCandelabra = options.hasCandelabra !== undefined ? Boolean(options.hasCandelabra) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, widthSpan, hasCandelabra, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        silverwood_gold: {
            wood: '#D7CCB8', woodDark: '#9A8B74', gold: '#D8A94E',
            cloth: '#2E6B57', stone: '#E6EBF0', parchment: '#EFE3C6', glow: '#7CF3FF'
        },
        heartwood_emerald: {
            wood: '#8A5B36', woodDark: '#5B3920', gold: '#D4A24C',
            cloth: '#1F5C42', stone: '#D5D8DC', parchment: '#F2E5C4', glow: '#78FFB8'
        },
        moonlit_ebony: {
            wood: '#3E4352', woodDark: '#262A36', gold: '#C5D1E0',
            cloth: '#3A3266', stone: '#AEB8C9', parchment: '#E8DEC5', glow: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.silverwood_gold;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        tableW: widthSpan * S,
        tableH: 0.76 * S,
        tableD: 0.88 * S,
        topThick: 0.056 * S,
        apronH: 0.125 * S,
        legTopY: 0.715 * S,
        legInsetX: 0.14 * S,
        legInsetZ: 0.13 * S,
        stretcherY: 0.21 * S,
        drawerW: 0.46 * S,
        drawerH: 0.094 * S,
        drawerD: 0.54 * S,
        drawerStroke: 0.30 * S,
        rMedallion: 0.165 * S,
        runnerW: 0.24 * S,
        runnerX: -widthSpan * 0.24 * S
    });

    const apronY = L.tableH - L.topThick - L.apronH * 0.5 + 0.008 * S;
    const smoothVal = roleProfile ? roleProfile.smoothness : 2.4;

    const matWood = makeMat('mat_elven_wood', 'wood_natural', { color: pal.wood, roughness: 0.72, metalness: 0.02, microKind: 'wood' });
    const matWoodDark = makeMat('mat_elven_wood_dark', 'primary_surface', { color: pal.woodDark, roughness: 0.76, metalness: 0.02, microKind: 'wood' });
    const matGold = makeMat('mat_elven_gold', 'metal_hardware', { color: pal.gold, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90 });
    const matCloth = makeMat('mat_elven_cloth', 'cloth_accent', { color: pal.cloth, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold' });
    const matStone = makeMat('mat_elven_stone', 'stone_mineral', { color: pal.stone, roughness: 0.86, metalness: 0.03 });
    const matParchment = makeMat('mat_elven_parchment', 'secondary_trim', { color: pal.parchment, roughness: 0.82, metalness: 0.01 });
    const matGlass = makeMat('mat_elven_glass', 'glass_clear', {
        color: '#C8F0FF', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.40, depthWrite: false
    });
    const matGlow = makeMat('mat_elven_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.26,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.26,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    const decalFiligree = makeCanvasDecal('decal_elven_filigree', (ctx, w, h) => {
        drawCivilizationMotif(ctx, w, h, 'elven_filigree', {
            bgColor: pal.stone, primaryColor: pal.gold, accentColor: pal.cloth, transparentBg: false
        });
    }, { size: 512, clipCircle: true, roughness: 0.34, metalness: 0.36 });

    const decalBackCrest = makeCanvasDecal('decal_elven_crest', (ctx, w, h) => {
        drawCivilizationMotif(ctx, w, h, 'elven_filigree', {
            bgColor: pal.woodDark, primaryColor: pal.gold, accentColor: glowHex, transparentBg: true
        });
    }, { width: 512, height: 192, roughness: 0.32, metalness: 0.42 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.silverwood_gold;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_elven_wood) matByName.mat_elven_wood.color.set(p.wood);
        if (matByName.mat_elven_wood_dark) matByName.mat_elven_wood_dark.color.set(p.woodDark);
        if (matByName.mat_elven_gold) matByName.mat_elven_gold.color.set(p.gold);
        if (matByName.mat_elven_cloth) matByName.mat_elven_cloth.color.set(p.cloth);
        if (matByName.mat_elven_stone) matByName.mat_elven_stone.color.set(p.stone);
        if (matByName.mat_elven_parchment) matByName.mat_elven_parchment.color.set(p.parchment);
        if (matByName.mat_elven_glow) {
            matByName.mat_elven_glow.color.set(g);
            setDayEmissive(matByName.mat_elven_glow, g, 0.26);
            setNightEmissive(matByName.mat_elven_glow, g, 1.55);
        }
    });

    // 1. Primary Shaped Elven Ogival Tabletop & Gilded Rim Molding
    const hw = L.tableW * 0.5;
    const hd = L.tableD * 0.5;
    const topPts = [
        [-hw * 0.86, -hd],
        [hw * 0.86, -hd],
        [hw, -hd * 0.62],
        [hw, hd * 0.62],
        [hw * 0.86, hd],
        [-hw * 0.86, hd],
        [-hw, hd * 0.62],
        [-hw, -hd * 0.62]
    ];
    const topGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(topPts, L.topThick, 0.014 * S, {
        axis: 'y', cornerRadius: 0.06 * S, cornerSegments: 4, bevelSegments: 2
    }));
    const topMesh = markNamedPart(makeMesh('table_top_slab', topGeo, matWood));
    topMesh.position.set(0, L.tableH - L.topThick * 0.5, 0);
    animGroup.add(topMesh);

    const rimPts = topPts.map(([x, z]) => [x * 1.012, z * 1.014]);
    const rimGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(rimPts, L.topThick * 0.34, 0.006 * S, {
        axis: 'y', cornerRadius: 0.06 * S, cornerSegments: 4, bevelSegments: 2
    }));
    const rimMesh = markNamedPart(makeMesh('table_gilded_rim', rimGeo, matGold));
    rimMesh.position.set(0, L.tableH - L.topThick * 0.56, 0);
    animGroup.add(rimMesh);

    // 2. Center Moonstone Medallion & Circular Filigree Decal
    const medGeo = makeLatheProfile([
        [0, 0], [L.rMedallion * 1.06, 0], [L.rMedallion * 1.04, 0.008 * S],
        [L.rMedallion, 0.010 * S], [0, 0.010 * S]
    ], 24);
    const medRingGeo = makeLatheProfile([
        [0, 0], [L.rMedallion * 1.13, 0], [L.rMedallion * 1.11, 0.007 * S],
        [L.rMedallion * 1.02, 0.008 * S], [0, 0.008 * S]
    ], 24);
    const medRing = makeMesh('table_medallion_bezel', medRingGeo, matGold);
    medRing.position.set(0.06 * S, L.tableH - 0.002 * S, 0);
    const medDisc = markNamedPart(makeMesh('table_medallion_stone', medGeo, matStone));
    medDisc.position.set(0.06 * S, L.tableH, 0);
    animGroup.add(medRing, medDisc);
    medGeo.dispose();
    medRingGeo.dispose();

    const decalDiam = L.rMedallion * 1.76;
    mountSurfaceDecal('table_filigree_decal', medDisc, decalFiligree, [decalDiam, decalDiam], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0045
    });

    // 3. Asymmetric Embroidered Table Runner & Tassels
    const runnerTop = markNamedPart(makeMesh('table_runner_top', makeRoundedBox(L.runnerW, 0.010 * S, L.tableD + 0.022 * S, 0.004 * S, 2, smoothVal), matCloth));
    runnerTop.position.set(L.runnerX, L.tableH + 0.005 * S, 0);
    const runnerTrimL = makeMesh('table_runner_trim_l', makeRoundedBox(0.014 * S, 0.012 * S, L.tableD + 0.024 * S, 0.004 * S, 1, 2.5), matGold);
    runnerTrimL.position.set(L.runnerX + L.runnerW * 0.44, L.tableH + 0.006 * S, 0);
    const runnerTrimR = makeMesh('table_runner_trim_r', makeRoundedBox(0.014 * S, 0.012 * S, L.tableD + 0.024 * S, 0.004 * S, 1, 2.5), matGold);
    runnerTrimR.position.set(L.runnerX - L.runnerW * 0.44, L.tableH + 0.006 * S, 0);
    animGroup.add(runnerTop, runnerTrimL, runnerTrimR);

    const tasselGeo = makeLatheProfile([[0, 0], [0.014 * S, 0.014 * S], [0.009 * S, 0.044 * S], [0.012 * S, 0.056 * S], [0, 0.062 * S]], 10);
    for (const sz of [-1, 1]) {
        const tag = sz > 0 ? 'front' : 'back';
        const drape = makeMesh(`table_runner_drape_${tag}`, makeRoundedBox(L.runnerW, 0.16 * S, 0.012 * S, 0.005 * S, 2, 2.4), matCloth);
        drape.position.set(L.runnerX, L.tableH - 0.078 * S, sz * (hd + 0.012 * S));
        drape.rotation.x = sz * 0.04;
        const drapeHem = makeMesh(`table_runner_hem_${tag}`, makeRoundedBox(L.runnerW + 0.006 * S, 0.018 * S, 0.016 * S, 0.005 * S, 1, 2.5), matGold);
        drapeHem.position.set(L.runnerX, L.tableH - 0.155 * S, sz * (hd + 0.015 * S));
        const tassel = makeMesh(`table_runner_tassel_${tag}`, tasselGeo, matGold);
        tassel.position.set(L.runnerX, L.tableH - 0.215 * S, sz * (hd + 0.016 * S));
        animGroup.add(drape, drapeHem, tassel);
    }
    tasselGeo.dispose();

    // 4. Sculpted Apron Frame (Front Flanks, Recessed Back Panel, Recessed Side Panels)
    const innerSpanX = L.tableW - L.legInsetX * 2 - 0.04 * S;
    const apronBack = markNamedPart(makeMesh('table_apron_back', makeRecessedPanel(innerSpanX, L.apronH, 0.042 * S, 0.024 * S, 0.018 * S, 0.006 * S, { upAxis: '-z' }), matWoodDark));
    apronBack.position.set(0, apronY, -hd + L.legInsetZ);
    animGroup.add(apronBack);

    const backCrestBar = makeMesh('table_back_filigree_bar', bakeConvexEdgeHighlight(makeRoundedBox(innerSpanX * 0.42, L.apronH * 0.48, 0.014 * S, 0.005 * S, 2, 2.5)), matGold);
    backCrestBar.position.set(0, apronY, -hd + L.legInsetZ - 0.018 * S);
    animGroup.add(backCrestBar);
    mountSurfaceDecal('table_back_crest_decal', apronBack, decalBackCrest, [innerSpanX * 0.36, L.apronH * 0.56], {
        face: '-z', surfaceOffset: 0.0045
    });

    const sideSpanZ = L.tableD - L.legInsetZ * 2 - 0.02 * S;
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const sideApron = markNamedPart(makeMesh(`table_apron_side_${tag}`, makeRecessedPanel(0.040 * S, L.apronH, sideSpanZ, 0.022 * S, 0.016 * S, 0.006 * S, { upAxis: sx > 0 ? '+x' : '-x' }), matWoodDark));
        sideApron.position.set(sx * (hw - L.legInsetX), apronY, 0);
        const sideTrim = makeMesh(`table_side_trim_${tag}`, makeRoundedBox(0.012 * S, 0.018 * S, sideSpanZ * 0.72, 0.004 * S, 1, 2.5), matGold);
        sideTrim.position.set(sx * (hw - L.legInsetX + 0.018 * S), apronY - L.apronH * 0.38, 0);
        animGroup.add(sideApron, sideTrim);
    }

    const drawerGapHalf = L.drawerW * 0.5 + 0.014 * S;
    const flankW = Math.max(0.14 * S, (innerSpanX * 0.5) - drawerGapHalf);
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const fx = sx * (drawerGapHalf + flankW * 0.5);
        const frontFlank = makeMesh(`table_apron_front_${tag}`, makeRecessedPanel(flankW, L.apronH, 0.040 * S, 0.020 * S, 0.014 * S, 0.005 * S, { upAxis: '+z' }), matWoodDark);
        frontFlank.position.set(fx, apronY, hd - L.legInsetZ);
        const flankBead = makeMesh(`table_front_bead_${tag}`, makeRoundedBox(flankW * 0.78, 0.016 * S, 0.014 * S, 0.004 * S, 1, 2.5), matGold);
        flankBead.position.set(fx, apronY - L.apronH * 0.38, hd - L.legInsetZ + 0.018 * S);
        animGroup.add(frontFlank, flankBead);
    }

    const drawerHousing = makeMesh('table_drawer_housing', makeRoundedBox(L.drawerW + 0.04 * S, L.apronH * 0.92, L.drawerD + 0.04 * S, 0.008 * S, 1, 2.5), matWoodDark);
    drawerHousing.position.set(0, apronY + 0.01 * S, hd - L.legInsetZ - L.drawerD * 0.5 - 0.01 * S);
    animGroup.add(drawerHousing);

    // 5. Four Organic Curved Cabriole Elven Legs + Gilded Collars/Ferrules + Arched Vine Stretchers
    const ferruleGeo = makeLatheProfile([
        [0, 0], [0.032 * S, 0], [0.028 * S, 0.022 * S], [0.024 * S, 0.068 * S], [0.027 * S, 0.078 * S], [0, 0.078 * S]
    ], 12);
    const capitalGeo = makeLatheProfile([
        [0, 0], [0.036 * S, 0], [0.046 * S, 0.035 * S], [0.052 * S, 0.062 * S], [0, 0.062 * S]
    ], 12);

    const legX = hw - L.legInsetX;
    const legZ = hd - L.legInsetZ;

    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const bx = sx * legX;
            const bz = sz * legZ;
            const legPts = [
                [bx + sx * 0.018 * S, 0.01 * S, bz + sz * 0.018 * S],
                [bx - sx * 0.014 * S, L.stretcherY, bz - sz * 0.012 * S],
                [bx + sx * 0.026 * S, L.legTopY * 0.68, bz + sz * 0.022 * S],
                [bx, L.legTopY, bz]
            ];
            const legGeo = makeTaperedTube(legPts, [0.023 * S, 0.025 * S, 0.036 * S, 0.042 * S], 14, 10, { capEnds: true });
            const leg = markNamedPart(makeMesh(`table_leg_${tag}`, legGeo, matWood));
            const fer = makeMesh(`table_ferrule_${tag}`, ferruleGeo, matGold);
            fer.position.set(bx + sx * 0.018 * S, 0, bz + sz * 0.018 * S);
            const cap = makeMesh(`table_capital_${tag}`, capitalGeo, matGold);
            cap.position.set(bx, L.legTopY - 0.066 * S, bz);
            animGroup.add(leg, fer, cap);
        }

        const sideTag = sx > 0 ? 'l' : 'r';
        const sxPos = sx * (legX - 0.014 * S);
        const sideArchPts = [
            [sxPos, L.stretcherY, -legZ + 0.012 * S],
            [sxPos, L.stretcherY + 0.055 * S, -legZ * 0.38],
            [sxPos, L.stretcherY + 0.075 * S, 0],
            [sxPos, L.stretcherY + 0.055 * S, legZ * 0.38],
            [sxPos, L.stretcherY, legZ - 0.012 * S]
        ];
        const sideStretcher = markNamedPart(makeMesh(`table_stretcher_side_${sideTag}`, makeTaperedTube(sideArchPts, [0.020 * S, 0.018 * S, 0.022 * S, 0.018 * S, 0.020 * S], 14, 8, { capEnds: true }), matWoodDark));
        animGroup.add(sideStretcher);
    }
    ferruleGeo.dispose();
    capitalGeo.dispose();

    const centerStretcherPts = [
        [-(legX - 0.012 * S), L.stretcherY + 0.072 * S, 0],
        [-(legX * 0.45), L.stretcherY + 0.038 * S, 0],
        [0, L.stretcherY + 0.058 * S, 0],
        [legX * 0.45, L.stretcherY + 0.038 * S, 0],
        [legX - 0.012 * S, L.stretcherY + 0.072 * S, 0]
    ];
    const centerStretcher = markNamedPart(makeMesh('table_stretcher_center', makeTaperedTube(centerStretcherPts, [0.020 * S, 0.018 * S, 0.026 * S, 0.018 * S, 0.020 * S], 16, 8, { capEnds: true }), matWoodDark));
    const finialGeo = makeLatheProfile([
        [0, 0], [0.038 * S, 0.008 * S], [0.022 * S, 0.035 * S], [0.034 * S, 0.068 * S],
        [0.014 * S, 0.112 * S], [0, 0.132 * S]
    ], 12);
    const lotusFinial = markNamedPart(makeMesh('table_stretcher_finial', finialGeo, matGold));
    lotusFinial.position.set(0, L.stretcherY + 0.065 * S, 0);
    animGroup.add(centerStretcher, lotusFinial);
    finialGeo.dispose();

    // 6. Articulated Recessed Parchment Drawer (prismatic_slide)
    const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_main_pivot', animGroup, [0, apronY - 0.004 * S, hd - L.legInsetZ], {
        role: 'drawer_slide', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [0, L.drawerStroke] }, defaultOpenRatio: openAmount
    }));
    const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_slide_offset', { pos: [0, 0, openAmount * L.drawerStroke] });
    const drawerBox = markNamedPart(makeMesh('table_drawer_box', makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.020 * S, L.drawerH * 0.76, 0.005 * S, { upAxis: '+y' }), matWood));
    drawerBox.position.set(0, 0, -L.drawerD * 0.5);
    const drawerFront = makeMesh('table_drawer_front', bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.018 * S, L.drawerH + 0.014 * S, 0.024 * S, 0.008 * S, 2, 2.5)), matWood);
    drawerFront.position.set(0, 0, 0.008 * S);
    const drawerPull = makeMesh('table_drawer_pull', bakeConvexEdgeHighlight(makeTaperedTube([
        [-0.065 * S, 0, 0.016 * S], [-0.035 * S, -0.010 * S, 0.036 * S], [0, -0.014 * S, 0.042 * S],
        [0.035 * S, -0.010 * S, 0.036 * S], [0.065 * S, 0, 0.016 * S]
    ], 0.007 * S, 12, 8, { capEnds: true })), matGold);
    const drawerScroll = makeMesh('table_drawer_scroll', makeLatheProfile([[0, 0], [0.018 * S, 0], [0.018 * S, 0.28 * S], [0, 0.28 * S]], 10), matParchment);
    drawerScroll.rotation.z = Math.PI * 0.5;
    drawerScroll.position.set(0.14 * S, -0.014 * S, -L.drawerD * 0.42);
    drawerOff.add(drawerBox, drawerFront, drawerPull, drawerScroll);

    for (const sx of [-1, 1]) {
        const stud = makeMesh(`table_drawer_stud_${sx > 0 ? 'l' : 'r'}`, makeRoundedBox(0.026 * S, 0.026 * S, 0.012 * S, 0.006 * S, 1, 2.4), matGold);
        stud.position.set(sx * (L.drawerW * 0.42), 0, 0.020 * S);
        stud.rotation.z = Math.PI * 0.25;
        drawerOff.add(stud);
    }

    // 7. Optional Elven Starlight Candelabra & Scribe Scroll Ensemble
    if (hasCandelabra) {
        const cx = L.tableW * 0.29;
        const cz = -L.tableD * 0.14;
        const rLantern = 0.072 * S;
        const candBaseGeo = makeLatheProfile([
            [0, 0], [0.088 * S, 0], [0.082 * S, 0.018 * S], [0.042 * S, 0.042 * S],
            [0.018 * S, 0.115 * S], [0.028 * S, 0.155 * S], [0.056 * S, 0.175 * S], [0, 0.175 * S]
        ], 14);
        const candBase = markNamedPart(makeMesh('elven_candelabra_base', candBaseGeo, matGold));
        candBase.position.set(cx, L.tableH, cz);
        animGroup.add(candBase);
        candBaseGeo.dispose();

        const coreGeo = makeFaceted(makeLatheProfile([
            [0, 0], [0.032 * S, 0.055 * S], [0.026 * S, 0.105 * S], [0, 0.145 * S]
        ], 6));
        const starCore = markNamedPart(makeMesh('elven_starlight_core', coreGeo, matGlow, false));
        starCore.position.set(cx, L.tableH + 0.172 * S, cz);
        animGroup.add(starCore);

        const glassBellGeo = makeLatheProfile([
            [0, 0], [rLantern * 0.72, 0], [rLantern, 0.065 * S], [rLantern * 0.86, 0.145 * S],
            [rLantern * 0.36, 0.195 * S], [0, 0.205 * S]
        ], 14);
        const glassBell = makeMesh('elven_lantern_glass', glassBellGeo, matGlass, false);
        glassBell.position.set(cx, L.tableH + 0.168 * S, cz);
        animGroup.add(glassBell);
        glassBellGeo.dispose();

        const crownCapGeo = makeLatheProfile([[0, 0], [0.042 * S, 0], [0.024 * S, 0.024 * S], [0.008 * S, 0.068 * S], [0, 0.078 * S]], 10);
        const crownCap = makeMesh('elven_lantern_crown', crownCapGeo, matGold);
        crownCap.position.set(cx, L.tableH + 0.362 * S, cz);
        animGroup.add(crownCap);
        crownCapGeo.dispose();

        for (let i = 0; i < 3; i++) {
            const ang = (i * Math.PI * 2) / 3 + 0.35;
            const ca = Math.cos(ang), sa = Math.sin(ang);
            const ribPts = [
                [cx + ca * 0.052 * S, L.tableH + 0.168 * S, cz + sa * 0.052 * S],
                [cx + ca * (rLantern + 0.012 * S), L.tableH + 0.245 * S, cz + sa * (rLantern + 0.012 * S)],
                [cx + ca * 0.036 * S, L.tableH + 0.365 * S, cz + sa * 0.036 * S]
            ];
            const rib = makeMesh(`elven_lantern_rib_${i}`, makeTaperedTube(ribPts, [0.007 * S, 0.006 * S, 0.005 * S], 10, 6, { capEnds: true }), matGold);
            animGroup.add(rib);
        }

        // Companion Scribe Scroll & Inkwell with subtle organic tilt
        const tiltY = (rand() - 0.5) * 0.14 + 0.18;
        const scrollSheet = markNamedPart(makeMesh('table_parchment_sheet', makeRoundedBox(0.26 * S, 0.006 * S, 0.18 * S, 0.003 * S, 1, 2.5), matParchment));
        scrollSheet.position.set(L.tableW * 0.08, L.tableH + 0.003 * S, L.tableD * 0.24);
        scrollSheet.rotation.y = tiltY;
        const rollerGeo = makeLatheProfile([[0, 0], [0.015 * S, 0], [0.015 * S, 0.21 * S], [0, 0.21 * S]], 10);
        const scrollRoller = makeMesh('table_scroll_roller', rollerGeo, matWoodDark);
        scrollRoller.rotation.set(Math.PI * 0.5, 0, -tiltY);
        scrollRoller.position.set(L.tableW * 0.08 - Math.cos(tiltY) * 0.125 * S, L.tableH + 0.015 * S, L.tableD * 0.24 + Math.sin(tiltY) * 0.125 * S - 0.105 * S);
        const inkGeo = makeLatheProfile([[0, 0], [0.026 * S, 0], [0.030 * S, 0.026 * S], [0.014 * S, 0.052 * S], [0.018 * S, 0.062 * S], [0, 0.062 * S]], 10);
        const inkwell = makeMesh('table_scribe_inkwell', inkGeo, matGold);
        inkwell.position.set(L.tableW * 0.25, L.tableH, L.tableD * 0.20);
        animGroup.add(scrollSheet, scrollRoller, inkwell);
        rollerGeo.dispose();
        inkGeo.dispose();
    }

    addSocket('tabletop_center', animGroup, [0.06 * S, L.tableH, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup', 'tome'] });
    addSocket('slot_1', animGroup, [L.runnerX, L.tableH + 0.010 * S, 0.04 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('slot_2', animGroup, [L.tableW * 0.28, L.tableH, L.tableD * 0.16], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('interior_socket', drawerOff, [0, -0.015 * S, -L.drawerD * 0.44], [0, 0, 0], { accepts: ['pickup', 'prop_small', 'tome'] });
    addAutoCollider(animGroup, { name: 'col_elven_table_main', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}