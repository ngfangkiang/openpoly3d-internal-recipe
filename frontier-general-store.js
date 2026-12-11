// Asset: frontier_general_store | Pack: wild_west | OpenPoly3D V1.0 Recipe
// Blueprint: Vinyl-chibi frontier general store with false-front facade, boardwalk porch, flared gable roof, recessed display bays, and asymmetric porch goods.

export const meta = {
    id: 'frontier_general_store',
    name: 'Frontier General Store',
    pack: 'wild_west',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.6, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['building_exterior', 'night_windows', 'equippable_sockets'],
    sceneTags: ['building', 'general_store', 'shop', 'wild_west', 'frontier', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'sunbleached_cedar', options: ['sunbleached_cedar', 'redwood_trading', 'sage_mercantile'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        footprintWidth: { type: 'number', group: 'proportion', default: 4.6, min: 4.0, max: 5.2, step: 0.3 },
        roofStyle: { type: 'select', group: 'structure', default: 'stepped_parapet', options: ['stepped_parapet', 'arched_crown'] },
        hasPorchGoods: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Sunbleached General Store',
            values: { colorway: 'sunbleached_cedar', accentColor: '', footprintWidth: 4.6, roofStyle: 'stepped_parapet', hasPorchGoods: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Outpost',
            values: { colorway: 'sunbleached_cedar', accentColor: '', footprintWidth: 4.0, roofStyle: 'stepped_parapet', hasPorchGoods: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Grand Trading Post',
            values: { colorway: 'redwood_trading', accentColor: '', footprintWidth: 5.2, roofStyle: 'arched_crown', hasPorchGoods: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Lantern Lit Mercantile',
            values: { colorway: 'sage_mercantile', accentColor: '#FF9E2C', footprintWidth: 4.6, roofStyle: 'arched_crown', hasPorchGoods: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Arched Bare Emporium',
            values: { colorway: 'redwood_trading', accentColor: '#FF9E2C', footprintWidth: 4.9, roofStyle: 'arched_crown', hasPorchGoods: false, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['frontier_wooden_barrel', 'western_hitching_post', 'desert_saguaro_cluster', 'frontier_sheriff_office'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeLatheProfile, makeFlaredRoof, evalFlaredRoofY, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['sunbleached_cedar', 'redwood_trading', 'sage_mercantile'], 'sunbleached_cedar');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const footprintWidth = clamp(options.footprintWidth, 4.0, 5.2, 4.6);
    const roofStyle = pick(options.roofStyle, ['stepped_parapet', 'arched_crown'], 'stepped_parapet');
    const hasPorchGoods = options.hasPorchGoods !== undefined ? Boolean(options.hasPorchGoods) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, footprintWidth, roofStyle, hasPorchGoods, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        sunbleached_cedar: {
            wall: '#C29263', trim: '#704829', awning: '#C93B4B', awningAlt: '#F4E8D4',
            roof: '#5E4B42', sand: '#DFBD85', stone: '#8B7D6B', glow: '#FF9E2C'
        },
        redwood_trading: {
            wall: '#9F593C', trim: '#5B3420', awning: '#2F6FD6', awningAlt: '#F2E8D8',
            roof: '#494246', sand: '#D7B27B', stone: '#7C746C', glow: '#FFB347'
        },
        sage_mercantile: {
            wall: '#8B9A7B', trim: '#5E442A', awning: '#D48A3B', awningAlt: '#F5EFE2',
            roof: '#4A5559', sand: '#DEC28E', stone: '#7A7F78', glow: '#FF9E2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.sunbleached_cedar;
    const glowHex = resolveHex(accentColor, pal.glow);

    const wallCenterZ = -0.35 * S;
    const wallD = 3.2 * S;
    const wallFrontZ = wallCenterZ + wallD * 0.5;
    const wallBackZ = wallCenterZ - wallD * 0.5;
    const plinthH = 0.24 * S;
    const porchH = 0.18 * S;
    const porchTopY = plinthH + porchH - 0.02 * S;
    const porchD = 1.14 * S;
    const porchFrontZ = wallFrontZ + porchD - 0.04 * S;
    const wallBaseY = porchTopY - 0.02 * S;
    const wallH = 2.65 * S;
    const roofBaseY = wallBaseY + wallH - 0.06 * S;
    const pitchH = 1.62 * S;
    const roofSag = clamp(roleProfile.roofSag || 0.08, 0.05, 0.12, 0.08) * S;

    const L = strictLayout({
        S,
        plinthW: (footprintWidth + 1.15) * S,
        plinthH,
        plinthD: 5.45 * S,
        wallW: footprintWidth * S,
        wallH,
        wallD,
        wallCenterZ,
        wallFrontZ,
        wallBackZ,
        wallBaseY,
        porchW: (footprintWidth + 0.28) * S,
        porchH,
        porchD,
        porchTopY,
        porchFrontZ,
        facadeW: (footprintWidth + 0.14) * S,
        facadeH: wallH + 1.38 * S,
        facadeD: 0.24 * S,
        facadeZ: wallFrontZ + 0.09 * S,
        roofW: (footprintWidth + 0.68) * S,
        roofD: wallD + 0.72 * S,
        roofBaseY,
        pitchH,
        roofThick: 0.15 * S,
        roofSag
    });

    const matSand = makeMat('mat_store_sand', 'stone_mineral', { color: pal.sand, roughness: 0.90, metalness: 0.02 });
    const matStone = makeMat('mat_store_stone', 'stone_mineral', { color: pal.stone, roughness: 0.88, metalness: 0.02 });
    const matWall = makeMat('mat_store_wall', 'wood_natural', { color: pal.wall, roughness: 0.76, metalness: 0.02 });
    const matTrim = makeMat('mat_store_trim', 'wood_natural', { color: pal.trim, roughness: 0.72, metalness: 0.03 });
    const matRoof = makeMat('mat_store_roof', 'primary_surface', { color: pal.roof, roughness: 0.62, metalness: 0.08, microKind: 'roof_tiles' });
    const matAwning = makeMat('mat_store_awning', 'cloth_accent', { color: pal.awning, roughness: 0.80, metalness: 0.02, microKind: 'cloth_fold' });
    const matAwningAlt = makeMat('mat_store_awning_alt', 'cloth_accent', { color: pal.awningAlt, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold' });
    const matCactus = makeMat('mat_store_cactus', 'primary_surface', { color: '#4B9446', roughness: 0.48, metalness: 0.02 });
    const matClay = makeMat('mat_store_terracotta', 'stone_mineral', { color: '#B66343', roughness: 0.80, metalness: 0.02 });
    const matIron = makeMat('mat_store_iron', 'metal_hardware', { color: '#383E46', roughness: 0.30, metalness: 0.56, hdrMetalness: 0.86 });
    const matBrass = makeMat('mat_store_brass', 'metal_hardware', { color: '#D4A24C', roughness: 0.26, metalness: 0.58, hdrMetalness: 0.90 });
    const matGlow = makeMat('mat_store_window_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.18,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.sunbleached_cedar;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_store_wall) matByName.mat_store_wall.color.set(p.wall);
        if (matByName.mat_store_trim) matByName.mat_store_trim.color.set(p.trim);
        if (matByName.mat_store_roof) matByName.mat_store_roof.color.set(p.roof);
        if (matByName.mat_store_awning) matByName.mat_store_awning.color.set(p.awning);
        if (matByName.mat_store_awning_alt) matByName.mat_store_awning_alt.color.set(p.awningAlt);
        if (matByName.mat_store_sand) matByName.mat_store_sand.color.set(p.sand);
        if (matByName.mat_store_stone) matByName.mat_store_stone.color.set(p.stone);
        if (matByName.mat_store_window_glow) {
            matByName.mat_store_window_glow.color.set(g);
            setDayEmissive(matByName.mat_store_window_glow, g, 0.18);
            setNightEmissive(matByName.mat_store_window_glow, g, 1.45);
        }
    });

    // Plinth & Raised Boardwalk Porch
    const plinth = markNamedPart(makeMesh('store_plinth', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.09 * S, 2, 2.4), matSand));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const foundation = makeMesh('store_stone_foundation', makeRoundedBox(L.wallW + 0.12 * S, 0.34 * S, L.wallD + 0.12 * S, 0.05 * S, 2, 2.45), matStone);
    foundation.position.set(0, L.plinthH + 0.15 * S, L.wallCenterZ);
    animGroup.add(foundation);

    const boardwalk = markNamedPart(makeMesh('store_boardwalk_deck', makeRoundedBox(L.porchW, L.porchH, L.porchD, 0.03 * S, 2, 2.5), matTrim));
    boardwalk.position.set(0, L.plinthH + L.porchH * 0.5 - 0.02 * S, L.wallFrontZ + L.porchD * 0.5 - 0.04 * S);
    animGroup.add(boardwalk);

    const porchStep = makeMesh('store_porch_step', makeRoundedBox(1.56 * S, 0.09 * S, 0.28 * S, 0.02 * S, 1, 2.5), matTrim);
    porchStep.position.set(0, L.plinthH + 0.035 * S, L.porchFrontZ + 0.15 * S);
    animGroup.add(porchStep);

    // Main Tapered Timber Body & Corner Posts
    const mainWalls = markNamedPart(makeMesh('store_main_walls', makeRoundedBox(L.wallW, L.wallH, L.wallD, 0.06 * S, 2, 2.45, 0.94), matWall));
    mainWalls.position.set(0, L.wallBaseY + L.wallH * 0.5, L.wallCenterZ);
    animGroup.add(mainWalls);

    const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.20 * S, L.wallH + 0.04 * S, 0.20 * S, 0.03 * S, 1, 2.55));
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const post = makeMesh(`store_corner_post_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, postGeo, matTrim);
            post.position.set(sx * (L.wallW * 0.48), L.wallBaseY + L.wallH * 0.5, L.wallCenterZ + sz * (L.wallD * 0.48));
            animGroup.add(post);
        }
    }
    postGeo.dispose();

    // Iconic Western False-Front Facade & Parapet Crown
    const falseFront = markNamedPart(makeMesh('store_false_front', makeRoundedBox(L.facadeW, L.facadeH, L.facadeD, 0.04 * S, 2, 2.5), matWall));
    falseFront.position.set(0, L.wallBaseY + L.facadeH * 0.5, L.facadeZ);
    animGroup.add(falseFront);

    const facadeTopY = L.wallBaseY + L.facadeH;
    const corniceCap = markNamedPart(makeMesh('store_parapet_cap', bakeConvexEdgeHighlight(makeRoundedBox(L.facadeW + 0.24 * S, 0.20 * S, L.facadeD + 0.16 * S, 0.035 * S, 2, 2.5)), matTrim));
    corniceCap.position.set(0, facadeTopY + 0.06 * S, L.facadeZ + 0.04 * S);
    animGroup.add(corniceCap);

    let crownHost = null;
    if (roofStyle === 'arched_crown') {
        const archPts = [[-0.95 * S, 0]];
        for (let k = 0; k <= 10; k++) {
            const ang = Math.PI - (k / 10) * Math.PI;
            archPts.push([Math.cos(ang) * 0.95 * S, 0.22 * S + Math.sin(ang) * 0.62 * S]);
        }
        archPts.push([0.95 * S, 0]);
        crownHost = markNamedPart(makeMesh('store_parapet_crown', makeBeveledExtrude(archPts, L.facadeD + 0.06 * S, 0.025 * S, { axis: 'z', cornerRadius: 0.02 * S }), matWall));
        crownHost.position.set(0, facadeTopY + 0.08 * S, L.facadeZ);
        animGroup.add(crownHost);

        const archTrimPts = [[-1.06 * S, 0]];
        for (let k = 0; k <= 10; k++) {
            const ang = Math.PI - (k / 10) * Math.PI;
            archTrimPts.push([Math.cos(ang) * 1.06 * S, 0.16 * S + Math.sin(ang) * 0.72 * S]);
        }
        archTrimPts.push([1.06 * S, 0]);
        const archTrim = makeMesh('store_parapet_arch_trim', makeBeveledExtrude(archTrimPts, L.facadeD * 0.65, 0.02 * S, { axis: 'z', cornerRadius: 0.02 * S }), matTrim);
        archTrim.position.set(0, facadeTopY + 0.08 * S, L.facadeZ - 0.05 * S);
        animGroup.add(archTrim);
    } else {
        crownHost = markNamedPart(makeMesh('store_parapet_crown', makeRoundedBox(2.05 * S, 0.56 * S, L.facadeD + 0.04 * S, 0.04 * S, 2, 2.5), matWall));
        crownHost.position.set(0, facadeTopY + 0.38 * S, L.facadeZ);
        animGroup.add(crownHost);

        const crownCap = makeMesh('store_parapet_crown_cap', bakeConvexEdgeHighlight(makeRoundedBox(2.26 * S, 0.16 * S, L.facadeD + 0.18 * S, 0.03 * S, 2, 2.5)), matTrim);
        crownCap.position.set(0, facadeTopY + 0.68 * S, L.facadeZ + 0.04 * S);
        animGroup.add(crownCap);
    }

    const corbelGeo = makeRoundedBox(0.14 * S, 0.24 * S, 0.20 * S, 0.02 * S, 1, 2.5);
    for (const sx of [-1, 1]) {
        const corbel = makeMesh(`store_parapet_bracket_${sx > 0 ? 'l' : 'r'}`, corbelGeo, matTrim);
        corbel.position.set(sx * (L.facadeW * 0.42), facadeTopY - 0.12 * S, L.facadeZ + L.facadeD * 0.5 + 0.06 * S);
        animGroup.add(corbel);
    }
    corbelGeo.dispose();

    // Main Flared Roof & Gables (ridgeAxis: 'x')
    const roofMesh = markNamedPart(makeMesh('store_flared_roof', makeFlaredRoof(L.roofW, L.pitchH, L.roofD, L.roofThick, L.roofSag, { ridgeAxis: 'x' }), matRoof));
    roofMesh.position.set(0, L.roofBaseY, L.wallCenterZ);
    animGroup.add(roofMesh);

    const ridgeBeam = makeMesh('store_ridge_beam', bakeConvexEdgeHighlight(makeRoundedBox(L.roofW + 0.12 * S, 0.20 * S, 0.22 * S, 0.035 * S, 2, 2.5)), matTrim);
    ridgeBeam.position.set(0, L.roofBaseY + L.pitchH + 0.05 * S, L.wallCenterZ);
    animGroup.add(ridgeBeam);

    const gHalfD = L.wallD * 0.47;
    const gablePts = [[-gHalfD, -0.02 * S]];
    for (let k = 0; k <= 8; k++) {
        const gz = -gHalfD + (k / 8) * gHalfD * 2;
        const gy = evalFlaredRoofY(L.wallW * 0.47, gz, L.roofW, L.pitchH, L.roofD, L.roofSag, 'x') + 0.03 * S;
        gablePts.push([gz, gy]);
    }
    gablePts.push([gHalfD, -0.02 * S]);
    const gableGeo = makeBeveledExtrude(gablePts, 0.18 * S, 0.02 * S, { axis: 'x', cornerRadius: 0.02 * S });
    for (const sgn of [-1, 1]) {
        const gable = makeMesh(`store_gable_${sgn > 0 ? 'l' : 'r'}`, gableGeo, matWall);
        gable.position.set(sgn * (L.wallW * 0.45), L.roofBaseY, L.wallCenterZ);
        animGroup.add(gable);
    }
    gableGeo.dispose();

    // Porch Columns, Header Beam & Striped Market Awning
    const porchPostH = 2.18 * S;
    const porchPostZ = L.porchFrontZ - 0.14 * S;
    const porchPostXs = [
        -L.porchW * 0.45,
        -0.82 * S,
        0.82 * S,
        L.porchW * 0.45
    ];
    const porchPostGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, porchPostH, 0.14 * S, 0.025 * S, 1, 2.5));
    for (const [idx, px] of porchPostXs.entries()) {
        const col = makeMesh(`store_porch_post_${idx + 1}`, porchPostGeo, matTrim);
        col.position.set(px, L.porchTopY + porchPostH * 0.5 - 0.02 * S, porchPostZ);
        animGroup.add(col);
    }
    porchPostGeo.dispose();

    const porchHeaderY = L.porchTopY + porchPostH - 0.04 * S;
    const porchBeam = makeMesh('store_porch_beam', bakeConvexEdgeHighlight(makeRoundedBox(L.porchW - 0.06 * S, 0.16 * S, 0.18 * S, 0.025 * S, 1, 2.5)), matTrim);
    porchBeam.position.set(0, porchHeaderY, porchPostZ);
    animGroup.add(porchBeam);

    const awningSlopeZ = L.facadeZ + L.facadeD * 0.5 + 0.56 * S;
    const awningBaseY = porchHeaderY + 0.24 * S;
    const stripeCount = 7;
    const totalAwningW = L.porchW + 0.08 * S;
    const stripeW = totalAwningW / stripeCount;
    const stripeGeo = makeRoundedBox(stripeW - 0.008 * S, 0.10 * S, 1.32 * S, 0.02 * S, 1, 2.45);
    for (let i = 0; i < stripeCount; i++) {
        const sx = -totalAwningW * 0.5 + stripeW * (i + 0.5);
        const stripe = makeMesh(`store_awning_stripe_${i + 1}`, stripeGeo, i % 2 === 0 ? matAwning : matAwningAlt);
        stripe.position.set(sx, awningBaseY, awningSlopeZ);
        stripe.rotation.x = 0.24;
        animGroup.add(stripe);
    }
    stripeGeo.dispose();

    const awningValance = markNamedPart(makeMesh('store_awning_valance', makeRoundedBox(totalAwningW, 0.22 * S, 0.06 * S, 0.018 * S, 1, 2.5), matAwning));
    awningValance.position.set(0, porchHeaderY + 0.02 * S, L.porchFrontZ + 0.08 * S);
    animGroup.add(awningValance);

    // Front Recessed Double Door & Storefront Display Windows
    const doorFrame = markNamedPart(makeMesh('store_front_door', makeRecessedPanel(1.18 * S, 1.88 * S, 0.26 * S, 0.10 * S, 0.18 * S, 0.02 * S), matTrim));
    doorFrame.position.set(0, L.wallBaseY + 0.94 * S, L.facadeZ + L.facadeD * 0.5 + 0.04 * S);
    animGroup.add(doorFrame);

    const doorLeafGeo = makeRoundedBox(0.46 * S, 1.66 * S, 0.05 * S, 0.015 * S, 1, 2.5);
    const handleGeo = makeRoundedBox(0.04 * S, 0.14 * S, 0.05 * S, 0.01 * S, 1, 2.5);
    for (const sgn of [-1, 1]) {
        const leaf = makeMesh(`store_door_leaf_${sgn > 0 ? 'l' : 'r'}`, doorLeafGeo, matWall);
        leaf.position.set(sgn * 0.245 * S, L.wallBaseY + 0.92 * S, L.facadeZ + L.facadeD * 0.5 + 0.03 * S);
        const handle = makeMesh(`store_door_handle_${sgn > 0 ? 'l' : 'r'}`, handleGeo, matBrass);
        handle.position.set(sgn * 0.08 * S, L.wallBaseY + 0.88 * S, L.facadeZ + L.facadeD * 0.5 + 0.07 * S);
        animGroup.add(leaf, handle);
    }
    doorLeafGeo.dispose();
    handleGeo.dispose();

    const dispFrameGeo = makeRecessedPanel(1.12 * S, 1.18 * S, 0.20 * S, 0.09 * S, 0.11 * S, 0.018 * S);
    const dispGlassGeo = makeRoundedBox(0.90 * S, 0.96 * S, 0.04 * S, 0.01 * S, 1, 2.6);
    const dispSillGeo = makeRoundedBox(1.24 * S, 0.10 * S, 0.26 * S, 0.02 * S, 1, 2.5);
    const dispX = L.wallW * 0.31;
    const dispY = L.wallBaseY + 1.18 * S;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const df = makeMesh(`store_display_win_${tag}`, dispFrameGeo, matTrim);
        df.position.set(sgn * dispX, dispY, L.facadeZ + L.facadeD * 0.5 + 0.04 * S);
        const dg = makeMesh(`store_display_glass_${tag}`, dispGlassGeo, matGlow, false);
        dg.position.set(sgn * dispX, dispY, L.facadeZ + L.facadeD * 0.5 + 0.06 * S);
        const ds = makeMesh(`store_display_sill_${tag}`, dispSillGeo, matTrim);
        ds.position.set(sgn * dispX, dispY - 0.60 * S, L.facadeZ + L.facadeD * 0.5 + 0.08 * S);
        animGroup.add(df, dg, ds);
    }
    dispFrameGeo.dispose();
    dispGlassGeo.dispose();
    dispSillGeo.dispose();

    // Side & Rear Windows + Rear Loading Dock (Back-3/4 Polish)
    const sideWinGeo = makeRecessedPanel(0.86 * S, 0.92 * S, 0.18 * S, 0.08 * S, 0.10 * S, 0.016 * S);
    const sideGlassGeo = makeRoundedBox(0.66 * S, 0.72 * S, 0.04 * S, 0.01 * S, 1, 2.6);
    const sideSillGeo = makeRoundedBox(0.98 * S, 0.09 * S, 0.22 * S, 0.02 * S, 1, 2.5);
    const sideWinY = L.wallBaseY + 1.48 * S;
    const taperAtWin = 1 - 0.06 * ((sideWinY - L.wallBaseY) / L.wallH);
    const slopeZ = Math.atan2(L.wallD * 0.5 * 0.06, L.wallH);
    const slopeX = Math.atan2(L.wallW * 0.5 * 0.06, L.wallH);
    for (const [wi, wx, wz, ry, tilt] of [
        ['l', L.wallW * 0.5 * taperAtWin + 0.02 * S, L.wallCenterZ, Math.PI * 0.5, -slopeX],
        ['r', -(L.wallW * 0.5 * taperAtWin + 0.02 * S), L.wallCenterZ, -Math.PI * 0.5, -slopeX],
        ['b', 0.85 * S, L.wallCenterZ - (L.wallD * 0.5 * taperAtWin + 0.02 * S), Math.PI, -slopeZ]
    ]) {
        const wf = makeMesh(`store_side_win_${wi}`, sideWinGeo, matTrim);
        wf.position.set(wx, sideWinY, wz);
        wf.rotation.set(0, ry, 0);
        wf.rotateX(tilt);
        const wg = makeMesh(`store_side_glass_${wi}`, sideGlassGeo, matGlow, false);
        wg.position.set(wx + Math.sin(ry) * 0.02 * S, sideWinY, wz + Math.cos(ry) * 0.02 * S);
        wg.rotation.set(0, ry, 0);
        wg.rotateX(tilt);
        const ws = makeMesh(`store_side_sill_${wi}`, sideSillGeo, matTrim);
        ws.position.set(wx + Math.sin(ry) * 0.04 * S, sideWinY - 0.46 * S, wz + Math.cos(ry) * 0.04 * S);
        ws.rotation.y = ry;
        animGroup.add(wf, wg, ws);
    }
    sideWinGeo.dispose();
    sideGlassGeo.dispose();
    sideSillGeo.dispose();

    const rearDock = makeMesh('store_rear_loading_dock', makeRoundedBox(1.52 * S, L.porchH, 0.56 * S, 0.03 * S, 1, 2.5), matTrim);
    rearDock.position.set(-0.72 * S, L.plinthH + L.porchH * 0.5 - 0.02 * S, L.wallBackZ - 0.24 * S);
    animGroup.add(rearDock);

    const rearDoor = makeMesh('store_rear_door', makeRecessedPanel(0.92 * S, 1.66 * S, 0.20 * S, 0.08 * S, 0.12 * S, 0.018 * S), matTrim);
    rearDoor.position.set(-0.72 * S, L.wallBaseY + 0.83 * S, L.wallBackZ - 0.03 * S);
    rearDoor.rotation.y = Math.PI;
    animGroup.add(rearDoor);

    // Main Storefront Signboard & 512px Civilization Motif Decals
    const signBoardW = Math.min(L.facadeW - 0.55 * S, 3.35 * S);
    const signBoard = markNamedPart(makeMesh('store_sign_board', bakeConvexEdgeHighlight(makeRoundedBox(signBoardW, 0.72 * S, 0.12 * S, 0.025 * S, 2, 2.5)), matTrim));
    signBoard.position.set(0, L.wallBaseY + L.wallH + 0.62 * S, L.facadeZ + L.facadeD * 0.5 + 0.05 * S);
    animGroup.add(signBoard);

    const signDecalMat = makeCanvasDecal('mat_store_sign_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#3B2516';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#E2B45A';
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(14, 14, w - 28, h - 28);
        ctx2d.strokeStyle = '#9C6B3F';
        ctx2d.lineWidth = 4;
        ctx2d.strokeRect(26, 26, w - 52, h - 52);
        ctx2d.fillStyle = '#FFF3D6';
        ctx2d.font = 'bold 54px Georgia, serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('GENERAL STORE', w * 0.5, h * 0.44, w - 84);
        ctx2d.fillStyle = '#E2B45A';
        ctx2d.font = 'bold 24px Georgia, serif';
        ctx2d.fillText('DRY GOODS  •  PROVISIONS', w * 0.5, h * 0.76, w - 96);
    }, { width: 512, height: 192, roughness: 0.42, metalness: 0.12, transparent: false });
    mountSurfaceDecal('store_sign_decal', signBoard, signDecalMat, [signBoardW - 0.14 * S, 0.58 * S], { face: '+z', surfaceOffset: 0.008 * S, parent: animGroup });

    const crestMat = makeCanvasDecal('mat_store_crest_decal', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'desert_sunburst', { bgColor: pal.trim, primaryColor: '#E8B84B', accentColor: pal.awning });
    }, { width: 512, height: 512, roughness: 0.38, metalness: 0.18, clipCircle: true });
    mountSurfaceDecal('store_parapet_crest', crownHost, crestMat, [0.42 * S, 0.42 * S], { face: '+z', shape: 'circle', surfaceOffset: 0.010 * S, parent: animGroup });

    // Asymmetric Hanging Porch Lantern (Right Entry Column)
    const lanX = 0.82 * S;
    const lanZ = porchPostZ + 0.18 * S;
    const lanY = porchHeaderY - 0.34 * S;
    makeStrutBetween('store_lantern_bracket', [lanX, porchHeaderY - 0.04 * S, porchPostZ], [lanX, porchHeaderY - 0.04 * S, lanZ + 0.06 * S], 0.018 * S, matIron, { parent: animGroup, embed: 0.02 * S });
    makeStrutBetween('store_lantern_chain', [lanX, porchHeaderY - 0.04 * S, lanZ], [lanX, lanY + 0.12 * S, lanZ], 0.010 * S, matIron, { parent: animGroup, embed: 0.015 * S });
    const rLantern = 0.11 * S;
    const lanternCap = makeMesh('store_porch_lantern_cap', makeLatheProfile([[0, 0], [rLantern * 1.15, 0], [rLantern * 0.45, 0.09 * S], [0, 0.11 * S]], 10), matIron);
    lanternCap.position.set(lanX, lanY + 0.05 * S, lanZ);
    const lanternGlobe = makeMesh('store_porch_lantern_globe', makeRoundedBox(rLantern * 1.45, 0.18 * S, rLantern * 1.45, 0.03 * S, 1, 2.4), matGlow, false);
    lanternGlobe.position.set(lanX, lanY - 0.04 * S, lanZ);
    animGroup.add(lanternCap, lanternGlobe);

    // Optional Hero Asymmetric Porch Goods, Barrel Cluster, Cactus & Stovepipe Chimney
    if (hasPorchGoods) {
        const chimX = -L.wallW * 0.30;
        const chimZ = L.wallCenterZ - 0.48 * S;
        const rPipe = 0.13 * S;
        const chimY0 = L.roofBaseY + evalFlaredRoofY(chimX, chimZ - L.wallCenterZ, L.roofW, L.pitchH, L.roofD, L.roofSag, 'x') - 0.18 * S;
        const chimH = 1.45 * S;
        const chimCollar = makeMesh('store_chimney_collar', makeRoundedBox(rPipe * 3.1, 0.22 * S, rPipe * 3.1, 0.03 * S, 1, 2.5), matIron);
        chimCollar.position.set(chimX, chimY0 + 0.18 * S, chimZ);
        const chimPipe = markNamedPart(makeMesh('store_chimney_pipe', makeLatheProfile([[0, 0], [rPipe, 0], [rPipe * 0.94, chimH], [0, chimH]], 12), matIron));
        chimPipe.position.set(chimX, chimY0 + 0.12 * S, chimZ);
        const chimCap = makeMesh('store_chimney_cap', makeLatheProfile([[0, 0], [rPipe * 1.65, 0], [rPipe * 0.35, 0.16 * S], [0, 0.18 * S]], 12), matIron);
        chimCap.position.set(chimX, chimY0 + chimH + 0.18 * S, chimZ);
        makeStrutBetween('store_chimney_cap_strut_l', [chimX - rPipe * 0.65, chimY0 + chimH + 0.08 * S, chimZ], [chimX - rPipe * 0.65, chimY0 + chimH + 0.22 * S, chimZ], 0.014 * S, matIron, { parent: animGroup, embed: 0.015 * S });
        makeStrutBetween('store_chimney_cap_strut_r', [chimX + rPipe * 0.65, chimY0 + chimH + 0.08 * S, chimZ], [chimX + rPipe * 0.65, chimY0 + chimH + 0.22 * S, chimZ], 0.014 * S, matIron, { parent: animGroup, embed: 0.015 * S });
        animGroup.add(chimCollar, chimPipe, chimCap);

        // Twin Supply Barrels on Right Porch (Strictly Clamped Inside Porch Footprint)
        const rBarrel = 0.23 * S;
        const barrelH = 0.68 * S;
        const barrelGeo = makeLatheProfile([
            [0, 0], [rBarrel * 0.84, 0], [rBarrel * 0.96, barrelH * 0.22],
            [rBarrel, barrelH * 0.50], [rBarrel * 0.96, barrelH * 0.78],
            [rBarrel * 0.84, barrelH], [0, barrelH]
        ], 14);
        const hoopGeo = makeLatheProfile([
            [0, 0], [rBarrel * 1.03, 0], [rBarrel * 1.03, 0.05 * S], [0, 0.05 * S]
        ], 14);
        const barrelBaseX = Math.min(L.porchW * 0.5 - rBarrel - 0.14 * S, L.wallW * 0.35);
        for (const [bi, bx, bz] of [
            [1, barrelBaseX, L.wallFrontZ + 0.42 * S],
            [2, barrelBaseX - rBarrel * 1.85, L.wallFrontZ + 0.34 * S]
        ]) {
            const barrel = makeMesh(`store_barrel_${bi}`, barrelGeo, matTrim);
            barrel.position.set(bx, L.porchTopY - 0.015 * S, bz);
            const hoopTop = makeMesh(`store_barrel_${bi}_hoop_top`, hoopGeo, matIron);
            hoopTop.position.set(bx, L.porchTopY + barrelH * 0.70, bz);
            const hoopBot = makeMesh(`store_barrel_${bi}_hoop_bot`, hoopGeo, matIron);
            hoopBot.position.set(bx, L.porchTopY + barrelH * 0.22, bz);
            animGroup.add(barrel, hoopTop, hoopBot);
        }
        barrelGeo.dispose();
        hoopGeo.dispose();

        // Wooden Supply Crates on Left Porch
        const crateX = -Math.min(L.porchW * 0.5 - 0.34 * S, L.wallW * 0.35);
        const crate1 = makeMesh('store_crate_1', makeRoundedBox(0.54 * S, 0.48 * S, 0.46 * S, 0.025 * S, 1, 2.5), matWall);
        crate1.position.set(crateX, L.porchTopY + 0.225 * S, L.wallFrontZ + 0.44 * S);
        crate1.rotation.y = 0.08;
        const crate2 = makeMesh('store_crate_2', makeRoundedBox(0.38 * S, 0.34 * S, 0.36 * S, 0.02 * S, 1, 2.5), matTrim);
        crate2.position.set(crateX + 0.04 * S, L.porchTopY + 0.46 * S + 0.155 * S, L.wallFrontZ + 0.42 * S);
        crate2.rotation.y = -0.18;
        animGroup.add(crate1, crate2);

        // Terracotta Pot + Chunky Vinyl Saguaro Cactus (Clamped Inside Plinth Bounds)
        const potX = Math.min(L.plinthW * 0.5 - 0.38 * S, L.porchW * 0.5 + 0.16 * S);
        const potZ = Math.min(L.plinthD * 0.5 - 0.42 * S, L.porchFrontZ - 0.18 * S);
        const rPot = 0.22 * S;
        const potH = 0.34 * S;
        const pot = makeMesh('store_cactus_pot', makeLatheProfile([
            [0, 0], [rPot * 0.74, 0], [rPot, potH * 0.82],
            [rPot * 1.12, potH * 0.86], [rPot * 1.12, potH], [0, potH]
        ], 12), matClay);
        pot.position.set(potX, L.plinthH - 0.015 * S, potZ);
        const rCactus = 0.115 * S;
        const cactusBody = makeMesh('store_cactus_body', makeRoundedBox(rCactus * 2.0, 0.96 * S, rCactus * 2.0, rCactus * 0.85, 2, 2.3), matCactus);
        cactusBody.position.set(potX, L.plinthH + potH + 0.40 * S, potZ);
        const cactusArmL = makeMesh('store_cactus_arm_l', makeRoundedBox(0.14 * S, 0.38 * S, 0.14 * S, 0.06 * S, 2, 2.3), matCactus);
        cactusArmL.position.set(potX + 0.18 * S, L.plinthH + potH + 0.48 * S, potZ);
        cactusArmL.rotation.z = -0.22;
        makeStrutBetween('store_cactus_bridge_l', [potX, L.plinthH + potH + 0.36 * S, potZ], [potX + 0.17 * S, L.plinthH + potH + 0.38 * S, potZ], 0.055 * S, matCactus, { parent: animGroup, embed: 0.02 * S });
        const cactusArmR = makeMesh('store_cactus_arm_r', makeRoundedBox(0.13 * S, 0.32 * S, 0.13 * S, 0.055 * S, 2, 2.3), matCactus);
        cactusArmR.position.set(potX - 0.17 * S, L.plinthH + potH + 0.62 * S, potZ);
        cactusArmR.rotation.z = 0.20;
        makeStrutBetween('store_cactus_bridge_r', [potX, L.plinthH + potH + 0.52 * S, potZ], [potX - 0.16 * S, L.plinthH + potH + 0.54 * S, potZ], 0.05 * S, matCactus, { parent: animGroup, embed: 0.02 * S });
        animGroup.add(pot, cactusBody, cactusArmL, cactusArmR);

        // Twin-Chain Hanging Side Trade Sign
        const sideSignX = -L.porchW * 0.45 - 0.42 * S;
        const sideSignY = porchHeaderY - 0.46 * S;
        makeStrutBetween('store_side_sign_arm', [-L.porchW * 0.45, porchHeaderY, porchPostZ], [sideSignX - 0.28 * S, porchHeaderY, porchPostZ], 0.028 * S, matIron, { parent: animGroup, embed: 0.03 * S });
        const sideSign = markNamedPart(makeMesh('store_side_sign_board', makeRoundedBox(0.62 * S, 0.42 * S, 0.09 * S, 0.02 * S, 2, 2.5), matTrim));
        sideSign.position.set(sideSignX, sideSignY, porchPostZ);
        animGroup.add(sideSign);
        for (const dx of [-0.18 * S, 0.18 * S]) {
            makeStrutBetween(`store_side_sign_chain_${dx > 0 ? 'l' : 'r'}`, [sideSignX + dx, porchHeaderY, porchPostZ], [sideSignX + dx, sideSignY + 0.20 * S, porchPostZ], 0.011 * S, matIron, { parent: animGroup, embed: 0.015 * S });
        }
        const openDecalMat = makeCanvasDecal('mat_store_open_decal', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#3B2516';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = '#E2B45A';
            ctx2d.lineWidth = 8;
            ctx2d.strokeRect(10, 10, w - 20, h - 20);
            ctx2d.fillStyle = '#FFF3D6';
            ctx2d.font = 'bold 64px Georgia, serif';
            ctx2d.textAlign = 'center';
            ctx2d.textBaseline = 'middle';
            ctx2d.fillText('OPEN', w * 0.5, h * 0.52, w - 40);
        }, { width: 256, height: 176, roughness: 0.42, metalness: 0.12, transparent: false });
        mountSurfaceDecal('store_side_sign_decal_f', sideSign, openDecalMat, [0.54 * S, 0.34 * S], { face: '+z', surfaceOffset: 0.006 * S, parent: animGroup });
        mountSurfaceDecal('store_side_sign_decal_b', sideSign, openDecalMat, [0.54 * S, 0.34 * S], { face: '-z', surfaceOffset: 0.006 * S, parent: animGroup });
    }

    // Standard Sockets & Analytical Collider
    addSocket('front_entry', animGroup, [0, L.porchTopY, L.porchFrontZ + 0.18 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('roof_mount', animGroup, [0, L.roofBaseY + L.pitchH + 0.16 * S, L.wallCenterZ], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('wall_mount', animGroup, [-0.82 * S, porchHeaderY - 0.32 * S, porchPostZ + 0.09 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addAutoCollider(animGroup, { name: 'col_store_main', type: 'box', parentNode: animGroup, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}