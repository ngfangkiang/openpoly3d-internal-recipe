// Asset: wooden_pergola_frame | Pack: nature | OpenPoly3D V1.0 Recipe
// Vinyl-chibi garden pergola pavilion with stone plinth, cantilevered sculpted rafters, trellis & hanging lantern.
// Static diorama architecture; walkable 6-collider layout with front_entry, roof_mount & tabletop_center sockets.

export const meta = {
    id: 'wooden_pergola_frame',
    name: 'Wooden Pergola Frame',
    pack: 'nature',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.9, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['building_exterior', 'garden_shelter', 'night_lanterns', 'equippable_sockets'],
    sceneTags: ['pergola', 'wooden', 'garden', 'pavilion', 'trellis', 'arbor', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'warm_cedar', options: ['warm_cedar', 'honey_teak', 'weathered_oak'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        spanWidth: { type: 'number', group: 'proportion', default: 3.6, min: 3.0, max: 4.4, step: 0.2 },
        hasSideTrellisAndBench: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Warm Cedar Pergola', values: { colorway: 'warm_cedar', accentColor: '', spanWidth: 3.6, hasSideTrellisAndBench: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Garden Arbor', values: { colorway: 'warm_cedar', accentColor: '', spanWidth: 3.0, hasSideTrellisAndBench: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Teak Pavilion', values: { colorway: 'honey_teak', accentColor: '', spanWidth: 4.4, hasSideTrellisAndBench: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Lantern Lit Pergola', values: { colorway: 'weathered_oak', accentColor: '#FF9E2C', spanWidth: 3.8, hasSideTrellisAndBench: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Open Courtyard Frame', values: { colorway: 'honey_teak', accentColor: '#FFBE42', spanWidth: 4.0, hasSideTrellisAndBench: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['garden_stone_bench', 'wooden_planter_box', 'hanging_garden_lantern', 'vine_trellis_arch'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeLatheProfile,
        makeSmoothBlob, makeStrutBetween, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, markNamedPart, addSocket, addCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['warm_cedar', 'honey_teak', 'weathered_oak'], 'warm_cedar');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const spanWidth = clamp(options.spanWidth, 3.0, 4.4, 3.6);
    const hasSideTrellisAndBench = options.hasSideTrellisAndBench !== undefined ? Boolean(options.hasSideTrellisAndBench) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, spanWidth, hasSideTrellisAndBench, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        warm_cedar: {
            wood: '#9C6B3F', woodDark: '#6E4726', stone: '#868D96', paver: '#A4A9B0',
            foliage: '#4E9E46', blossom: '#F597A4', glow: '#FF9E2C'
        },
        honey_teak: {
            wood: '#B87E43', woodDark: '#7C4E24', stone: '#8C897E', paver: '#B2AC9E',
            foliage: '#58AA48', blossom: '#FFD166', glow: '#FFBE42'
        },
        weathered_oak: {
            wood: '#88725C', woodDark: '#5B4B3C', stone: '#737B85', paver: '#949BA3',
            foliage: '#3D8446', blossom: '#D7A3F2', glow: '#FF9E2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.warm_cedar;
    const glowHex = resolveHex(accentColor, pal.glow);

    const spanDepth = 2.9;
    const rafterCount = spanWidth >= 4.0 ? 7 : (spanWidth >= 3.5 ? 6 : 5);
    const L = strictLayout({
        S,
        plinthW: (spanWidth + 0.84) * S,
        plinthH: 0.20 * S,
        plinthD: (spanDepth + 0.84) * S,
        deckW: (spanWidth + 0.56) * S,
        deckH: 0.05 * S,
        deckD: (spanDepth + 0.56) * S,
        deckTopY: 0.24 * S,
        postHalfX: (spanWidth * 0.5 - 0.22) * S,
        postHalfZ: (spanDepth * 0.5 - 0.22) * S,
        pedW: 0.44 * S,
        pedH: 0.44 * S,
        pedCapW: 0.50 * S,
        pedCapH: 0.07 * S,
        shoeW: 0.28 * S,
        shoeH: 0.13 * S,
        postW: 0.22 * S,
        postH: 2.38 * S,
        tieH: 0.17 * S,
        tieW: 0.15 * S,
        tieLen: (spanDepth + 0.54) * S,
        girderH: 0.21 * S,
        girderD: 0.17 * S,
        girderLen: (spanWidth + 0.78) * S,
        rafterCount,
        rafterH: 0.16 * S,
        rafterW: 0.10 * S,
        rafterLen: (spanDepth + 0.88) * S,
        purlinH: 0.07 * S,
        purlinD: 0.08 * S,
        purlinLen: (spanWidth + 0.62) * S,
        postBotY: 0.24 * S + 0.44 * S + 0.05 * S,
        tieCenterY: 0.24 * S + 0.44 * S + 0.05 * S + 2.38 * S - 0.14 * S,
        girderCenterY: 0.24 * S + 0.44 * S + 0.05 * S + 2.38 * S + 0.03 * S,
        rafterBotY: 0.24 * S + 0.44 * S + 0.05 * S + 2.38 * S + 0.12 * S,
        purlinCenterY: 0.24 * S + 0.44 * S + 0.05 * S + 2.38 * S + 0.12 * S + 0.16 * S + 0.025 * S,
        roofTopY: 0.24 * S + 0.44 * S + 0.05 * S + 2.38 * S + 0.12 * S + 0.16 * S + 0.065 * S
    });

    const matStone = makeMat('mat_pergola_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.02, microKind: 'stone', weathering: roleProfile.weatheringPreset
    });
    const matPaver = makeMat('mat_pergola_paver', 'stone_mineral', {
        color: pal.paver, roughness: 0.84, metalness: 0.02, microKind: 'stone'
    });
    const matTimber = makeMat('mat_pergola_timber', 'wood_natural', {
        color: pal.wood, roughness: 0.72, metalness: 0.03, microKind: 'wood'
    });
    const matTimberDark = makeMat('mat_pergola_timber_dark', 'secondary_trim', {
        color: pal.woodDark, roughness: 0.68, metalness: 0.04, microKind: 'wood'
    });
    const matIron = makeMat('mat_pergola_iron', 'metal_hardware', {
        color: '#3A414A', roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
    });
    const matBrass = makeMat('mat_pergola_brass', 'metal_hardware', {
        color: '#D4A24C', roughness: 0.26, metalness: 0.54, hdrMetalness: 0.86
    });
    const matFoliage = makeMat('mat_pergola_foliage', 'primary_surface', {
        color: pal.foliage, roughness: 0.80, metalness: 0.02
    });
    const matBlossom = makeMat('mat_pergola_blossom', 'cloth_accent', {
        color: pal.blossom, roughness: 0.50, metalness: 0.02
    });
    const matGlass = makeMat('mat_pergola_glass', 'glass_clear', {
        color: '#CFEFFF', roughness: 0.12, metalness: 0.12, transparent: true, opacity: 0.36, depthWrite: false
    });
    const matGlow = makeMat('mat_pergola_lantern_glow', 'emissive_core', {
        color: glowHex, roughness: 0.16, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.24,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.24,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.warm_cedar;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_pergola_timber) matByName.mat_pergola_timber.color.set(p.wood);
        if (matByName.mat_pergola_timber_dark) matByName.mat_pergola_timber_dark.color.set(p.woodDark);
        if (matByName.mat_pergola_stone) matByName.mat_pergola_stone.color.set(p.stone);
        if (matByName.mat_pergola_paver) matByName.mat_pergola_paver.color.set(p.paver);
        if (matByName.mat_pergola_foliage) matByName.mat_pergola_foliage.color.set(p.foliage);
        if (matByName.mat_pergola_blossom) matByName.mat_pergola_blossom.color.set(p.blossom);
        if (matByName.mat_pergola_lantern_glow) {
            matByName.mat_pergola_lantern_glow.color.set(g);
            setDayEmissive(matByName.mat_pergola_lantern_glow, g, 0.24);
            setNightEmissive(matByName.mat_pergola_lantern_glow, g, 1.55);
        }
    });

    const plinth = markNamedPart(makeMesh(
        'pergola_stone_plinth',
        bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.07 * S, 2, 2.4)),
        matStone
    ));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const paverDeck = markNamedPart(makeMesh(
        'pergola_paver_deck',
        makeRoundedBox(L.deckW, L.deckH, L.deckD, 0.025 * S, 2, 2.5),
        matPaver
    ));
    paverDeck.position.set(0, L.plinthH + L.deckH * 0.5 - 0.01 * S, 0);
    animGroup.add(paverDeck);

    const stepGeo = makeRoundedBox(0.86 * S, 0.09 * S, 0.28 * S, 0.025 * S, 2, 2.45);
    const frontStep = makeMesh('pergola_entry_step', stepGeo, matStone);
    frontStep.position.set(0, 0.045 * S, L.plinthD * 0.5 + 0.09 * S);
    animGroup.add(frontStep);
    stepGeo.dispose();

    const pedGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pedW, L.pedH, L.pedW, 0.045 * S, 2, 2.4, 0.90));
    const pedCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pedCapW, L.pedCapH, L.pedCapW, 0.024 * S, 2, 2.45));
    const shoeGeo = makeRoundedBox(L.shoeW, L.shoeH, L.shoeW, 0.02 * S, 1, 2.5);
    const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW, L.postH, L.postW, 0.032 * S, 2, 2.45));
    const collarGeo = makeRoundedBox(L.postW + 0.06 * S, 0.09 * S, L.postW + 0.06 * S, 0.022 * S, 2, 2.5);
    const boltGeo = makeRoundedBox(0.032 * S, 0.032 * S, 0.032 * S, 0.008 * S, 1, 2.5);

    const corners = [
        { tag: 'fl', sx: 1, sz: 1 },
        { tag: 'fr', sx: -1, sz: 1 },
        { tag: 'bl', sx: 1, sz: -1 },
        { tag: 'br', sx: -1, sz: -1 }
    ];

    for (const c of corners) {
        const px = c.sx * L.postHalfX;
        const pz = c.sz * L.postHalfZ;

        const ped = markNamedPart(makeMesh(`pergola_pedestal_${c.tag}`, pedGeo, matStone));
        ped.position.set(px, L.deckTopY + L.pedH * 0.5 - 0.015 * S, pz);
        animGroup.add(ped);

        const pedCap = makeMesh(`pergola_pedestal_cap_${c.tag}`, pedCapGeo, matPaver);
        pedCap.position.set(px, L.deckTopY + L.pedH + L.pedCapH * 0.5 - 0.02 * S, pz);
        animGroup.add(pedCap);

        const shoe = makeMesh(`pergola_post_shoe_${c.tag}`, shoeGeo, matIron);
        shoe.position.set(px, L.postBotY + L.shoeH * 0.5 - 0.015 * S, pz);
        animGroup.add(shoe);

        const bolt = makeMesh(`pergola_shoe_bolt_${c.tag}`, boltGeo, matBrass);
        bolt.position.set(px, L.postBotY + L.shoeH * 0.45, pz + c.sz * (L.shoeW * 0.5 + 0.008 * S));
        animGroup.add(bolt);

        const post = markNamedPart(makeMesh(`pergola_column_${c.tag}`, postGeo, matTimber));
        post.position.set(px, L.postBotY + L.postH * 0.5, pz);
        post.rotation.y = (rand() - 0.5) * 0.025;
        animGroup.add(post);

        const collar = makeMesh(`pergola_column_collar_${c.tag}`, collarGeo, matTimberDark);
        collar.position.set(px, L.tieCenterY - 0.24 * S, pz);
        animGroup.add(collar);

        const braceStartY = L.tieCenterY - 0.54 * S;
        makeStrutBetween(
            `pergola_brace_x_${c.tag}`,
            [px, braceStartY, pz],
            [px - c.sx * 0.46 * S, L.girderCenterY - 0.04 * S, pz],
            0.048 * S, matTimberDark, { parent: animGroup, embed: 0.03 * S }
        );
        makeStrutBetween(
            `pergola_brace_z_${c.tag}`,
            [px, braceStartY - 0.04 * S, pz],
            [px, L.tieCenterY - 0.02 * S, pz - c.sz * 0.44 * S],
            0.046 * S, matTimberDark, { parent: animGroup, embed: 0.03 * S }
        );
    }
    pedGeo.dispose(); pedCapGeo.dispose(); shoeGeo.dispose(); postGeo.dispose(); collarGeo.dispose(); boltGeo.dispose();

    const tieBeamGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.tieW, L.tieH, L.tieLen, 0.026 * S, 2, 2.45));
    for (const [tag, sx] of [['l', 1], ['r', -1]]) {
        const tb = markNamedPart(makeMesh(`pergola_tie_beam_${tag}`, tieBeamGeo, matTimberDark));
        tb.position.set(sx * L.postHalfX, L.tieCenterY, 0);
        animGroup.add(tb);
    }
    tieBeamGeo.dispose();

    const girderHalfL = L.girderLen * 0.5;
    const girderPts = [
        [-girderHalfL, L.girderH * 0.28],
        [-girderHalfL + 0.16 * S, 0],
        [girderHalfL - 0.16 * S, 0],
        [girderHalfL, L.girderH * 0.28],
        [girderHalfL, L.girderH],
        [-girderHalfL, L.girderH]
    ];
    const girderGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(girderPts, L.girderD, 0.022 * S, { axis: 'z', cornerRadius: 0.018 * S }));
    const bracketGeo = makeRoundedBox(0.28 * S, 0.24 * S, L.girderD + 0.04 * S, 0.016 * S, 1, 2.5);
    for (const [tag, sz] of [['front', 1], ['back', -1]]) {
        const gb = markNamedPart(makeMesh(`pergola_header_girder_${tag}`, girderGeo, matTimber));
        gb.position.set(0, L.girderCenterY - L.girderH * 0.5, sz * L.postHalfZ);
        animGroup.add(gb);
        for (const [cxTag, sx] of [['l', 1], ['r', -1]]) {
            const br = makeMesh(`pergola_corner_bracket_${tag}_${cxTag}`, bracketGeo, matIron);
            br.position.set(sx * L.postHalfX, L.girderCenterY, sz * L.postHalfZ);
            animGroup.add(br);
        }
    }
    girderGeo.dispose(); bracketGeo.dispose();

    const rafterHalfL = L.rafterLen * 0.5;
    const rafterPts = [
        [-rafterHalfL, L.rafterH * 0.34],
        [-rafterHalfL + 0.15 * S, 0],
        [rafterHalfL - 0.15 * S, 0],
        [rafterHalfL, L.rafterH * 0.34],
        [rafterHalfL, L.rafterH],
        [-rafterHalfL, L.rafterH]
    ];
    const rafterGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(rafterPts, L.rafterW, 0.018 * S, { axis: 'x', cornerRadius: 0.016 * S }));
    const rafterSpan = L.postHalfX * 2 + 0.34 * S;
    for (let i = 0; i < L.rafterCount; i++) {
        const u = L.rafterCount > 1 ? (i / (L.rafterCount - 1)) - 0.5 : 0;
        const rf = makeMesh(`pergola_rafter_${i + 1}`, rafterGeo, matTimber);
        rf.position.set(u * rafterSpan, L.rafterBotY, 0);
        rf.rotation.z = (rand() - 0.5) * 0.015;
        animGroup.add(rf);
    }
    rafterGeo.dispose();

    const purlinGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.purlinLen, L.purlinH, L.purlinD, 0.016 * S, 2, 2.5));
    const purlinCount = 4;
    const purlinSpanZ = L.postHalfZ * 2 + 0.24 * S;
    for (let i = 0; i < purlinCount; i++) {
        const u = (i / (purlinCount - 1)) - 0.5;
        const pr = makeMesh(`pergola_purlin_${i + 1}`, purlinGeo, matTimberDark);
        pr.position.set(0, L.purlinCenterY, u * purlinSpanZ);
        animGroup.add(pr);
    }
    purlinGeo.dispose();

    const plaqueBox = markNamedPart(makeMesh(
        'pergola_crest_plaque',
        bakeConvexEdgeHighlight(makeRoundedBox(0.56 * S, 0.30 * S, 0.06 * S, 0.018 * S, 2, 2.45)),
        matTimberDark
    ));
    plaqueBox.position.set(0, L.girderCenterY + 0.01 * S, L.postHalfZ + L.girderD * 0.5 + 0.025 * S);
    animGroup.add(plaqueBox);

    const crestDecalMat = makeCanvasDecal('mat_pergola_crest_decal', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'elven_filigree', {
            bgColor: pal.woodDark, primaryColor: '#E6C27A', accentColor: pal.foliage
        });
    }, { width: 512, height: 256, roughness: 0.36, metalness: 0.16 });
    mountSurfaceDecal('pergola_crest_decal', plaqueBox, crestDecalMat, [0.46 * S, 0.22 * S], {
        face: '+z', surfaceOffset: 0.005 * S, parent: animGroup
    });

    if (hasSideTrellisAndBench) {
        const trellisW = L.postHalfZ * 2 - L.postW - 0.04 * S;
        const trellisBotY = L.deckTopY + L.pedH + 0.18 * S;
        const trellisTopY = L.tieCenterY - 0.28 * S;
        const trellisH = trellisTopY - trellisBotY;
        const trellisMidY = (trellisBotY + trellisTopY) * 0.5;

        const railGeo = makeRoundedBox(0.06 * S, 0.07 * S, trellisW + 0.06 * S, 0.014 * S, 1, 2.5);
        for (const [rTag, ry] of [['bot', trellisBotY], ['top', trellisTopY]]) {
            const rl = makeMesh(`pergola_trellis_rail_${rTag}`, railGeo, matTimberDark);
            rl.position.set(L.postHalfX, ry, 0);
            animGroup.add(rl);
        }
        railGeo.dispose();

        const slatVGeo = makeRoundedBox(0.032 * S, trellisH + 0.02 * S, 0.048 * S, 0.01 * S, 1, 2.5);
        const slatHGeo = makeRoundedBox(0.032 * S, 0.048 * S, trellisW + 0.02 * S, 0.01 * S, 1, 2.5);
        for (let i = 0; i < 4; i++) {
            const uz = ((i + 0.5) / 4 - 0.5) * trellisW;
            const sv = makeMesh(`pergola_trellis_slat_v_${i + 1}`, slatVGeo, matTimber);
            sv.position.set(L.postHalfX - 0.016 * S, trellisMidY, uz);
            animGroup.add(sv);
        }
        for (let j = 0; j < 3; j++) {
            const uy = trellisBotY + ((j + 1) / 4) * trellisH;
            const sh = makeMesh(`pergola_trellis_slat_h_${j + 1}`, slatHGeo, matTimber);
            sh.position.set(L.postHalfX + 0.016 * S, uy, 0);
            animGroup.add(sh);
        }
        slatVGeo.dispose(); slatHGeo.dispose();

        const benchW = (L.postHalfX * 2 - L.pedW - 0.18 * S);
        const benchZ = -L.postHalfZ + 0.12 * S;
        const benchSeatY = L.deckTopY + 0.44 * S;
        const benchSeat = markNamedPart(makeMesh(
            'pergola_garden_bench_seat',
            bakeConvexEdgeHighlight(makeRoundedBox(benchW, 0.09 * S, 0.50 * S, 0.024 * S, 2, 2.45)),
            matTimber
        ));
        benchSeat.position.set(0, benchSeatY, benchZ);
        animGroup.add(benchSeat);

        const benchBack = makeMesh(
            'pergola_garden_bench_back',
            bakeConvexEdgeHighlight(makeRoundedBox(benchW - 0.04 * S, 0.24 * S, 0.07 * S, 0.02 * S, 2, 2.45)),
            matTimberDark
        );
        benchBack.position.set(0, benchSeatY + 0.34 * S, benchZ - 0.22 * S);
        benchBack.rotation.x = -0.12;
        animGroup.add(benchBack);

        const benchLegGeo = makeRoundedBox(0.11 * S, 0.44 * S, 0.42 * S, 0.02 * S, 2, 2.45);
        for (const [lTag, sx] of [['l', 1], ['r', -1]]) {
            const lx = sx * (benchW * 0.38);
            const leg = makeMesh(`pergola_bench_leg_${lTag}`, benchLegGeo, matStone);
            leg.position.set(lx, L.deckTopY + 0.21 * S, benchZ);
            animGroup.add(leg);
            makeStrutBetween(
                `pergola_bench_post_${lTag}`,
                [lx, benchSeatY, benchZ - 0.18 * S],
                [lx, benchSeatY + 0.38 * S, benchZ - 0.23 * S],
                0.032 * S, matTimberDark, { parent: animGroup, embed: 0.02 * S }
            );
        }
        benchLegGeo.dispose();

        const planterX = L.postHalfX - 0.34 * S;
        const planterZ = L.postHalfZ - 0.36 * S;
        const planterBox = markNamedPart(makeMesh(
            'pergola_corner_planter',
            bakeConvexEdgeHighlight(makeRoundedBox(0.56 * S, 0.42 * S, 0.56 * S, 0.04 * S, 2, 2.4, 1.06)),
            matTimberDark
        ));
        planterBox.position.set(planterX, L.deckTopY + 0.20 * S, planterZ);
        animGroup.add(planterBox);

        const vineClumps = [
            { pos: [planterX, L.deckTopY + 0.48 * S, planterZ], r: 0.26 * S, sc: [1.15, 0.85, 1.1] },
            { pos: [L.postHalfX - 0.12 * S, L.postBotY + 0.58 * S, L.postHalfZ - 0.10 * S], r: 0.22 * S, sc: [0.95, 1.25, 0.95] },
            { pos: [L.postHalfX + 0.06 * S, L.postBotY + 1.28 * S, L.postHalfZ - 0.08 * S], r: 0.24 * S, sc: [1.0, 1.18, 1.05] },
            { pos: [L.postHalfX - 0.05 * S, L.girderCenterY + 0.14 * S, L.postHalfZ + 0.04 * S], r: 0.30 * S, sc: [1.35, 0.78, 1.12] },
            { pos: [L.postHalfX - 0.56 * S, L.rafterBotY + 0.18 * S, L.postHalfZ - 0.18 * S], r: 0.27 * S, sc: [1.4, 0.72, 1.15] },
            { pos: [L.postHalfX + 0.04 * S, L.rafterBotY + 0.16 * S, L.postHalfZ - 0.72 * S], r: 0.25 * S, sc: [1.1, 0.75, 1.35] }
        ];
        for (const [vi, vc] of vineClumps.entries()) {
            const vGeo = makeSmoothBlob(vc.r, {
                wSeg: 10, hSeg: 8, amp: 0.14, scaleX: vc.sc[0], scaleY: vc.sc[1], scaleZ: vc.sc[2], seed: 101 + vi * 17
            });
            const vm = makeMesh(`pergola_vine_puff_${vi + 1}`, vGeo, matFoliage);
            vm.position.set(vc.pos[0], vc.pos[1], vc.pos[2]);
            animGroup.add(vm);
            vGeo.dispose();
        }

        const blossomGeo = makeSmoothBlob(0.068 * S, { wSeg: 7, hSeg: 6, amp: 0.10, scaleX: 1.1, scaleY: 0.85, scaleZ: 1.1 });
        for (const [bi, bp] of [
            [1, [planterX - 0.08 * S, L.deckTopY + 0.64 * S, planterZ + 0.12 * S]],
            [2, [L.postHalfX + 0.18 * S, L.postBotY + 1.38 * S, L.postHalfZ + 0.08 * S]],
            [3, [L.postHalfX - 0.36 * S, L.rafterBotY + 0.30 * S, L.postHalfZ + 0.10 * S]],
            [4, [L.postHalfX - 0.68 * S, L.rafterBotY + 0.28 * S, L.postHalfZ - 0.24 * S]]
        ]) {
            const bl = makeMesh(`pergola_vine_blossom_${bi}`, blossomGeo, matBlossom);
            bl.position.set(bp[0], bp[1], bp[2]);
            animGroup.add(bl);
        }
        blossomGeo.dispose();

        const lanX = -L.postHalfX + 0.42 * S;
        const lanZ = L.postHalfZ;
        const lanTopY = L.girderCenterY - L.girderH * 0.5;
        const lanBodyY = lanTopY - 0.46 * S;
        makeStrutBetween(
            'pergola_lantern_chain',
            [lanX, lanTopY + 0.02 * S, lanZ],
            [lanX, lanBodyY + 0.16 * S, lanZ],
            0.015 * S, matIron, { parent: animGroup, embed: 0.02 * S }
        );

        const capGeo = makeLatheProfile([
            [0, 0.0], [0.14 * S, 0.0], [0.12 * S, 0.05 * S], [0.05 * S, 0.12 * S], [0, 0.14 * S]
        ], 10);
        const lanCap = markNamedPart(makeMesh('pergola_lantern_cap', capGeo, matIron));
        lanCap.position.set(lanX, lanBodyY + 0.10 * S, lanZ);
        animGroup.add(lanCap);
        capGeo.dispose();

        const baseGeo = makeLatheProfile([
            [0, -0.05 * S], [0.09 * S, -0.02 * S], [0.11 * S, 0.02 * S], [0, 0.02 * S]
        ], 10);
        const lanBase = makeMesh('pergola_lantern_base', baseGeo, matIron);
        lanBase.position.set(lanX, lanBodyY - 0.11 * S, lanZ);
        animGroup.add(lanBase);
        baseGeo.dispose();

        const lanGlass = makeMesh('pergola_lantern_glass', makeRoundedBox(0.18 * S, 0.22 * S, 0.18 * S, 0.03 * S, 2, 2.4), matGlass, false);
        lanGlass.position.set(lanX, lanBodyY, lanZ);
        animGroup.add(lanGlass);

        const lanCore = makeMesh('pergola_lantern_core', makeSmoothBlob(0.055 * S, { wSeg: 8, hSeg: 6, amp: 0.05, scaleY: 1.35 }), matGlow, false);
        lanCore.position.set(lanX, lanBodyY - 0.01 * S, lanZ);
        animGroup.add(lanCore);
    }

    addSocket('front_entry', animGroup, [0, L.deckTopY, L.plinthD * 0.5 - 0.12 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('roof_mount', animGroup, [0, L.roofTopY, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('tabletop_center', animGroup, [0, L.deckTopY, 0.10 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addCollider({
        name: 'col_pergola_plinth', type: 'box', parentNode: animGroup,
        center: [0, L.deckTopY * 0.5, 0], halfExtents: [L.plinthW * 0.5, L.deckTopY * 0.5, L.plinthD * 0.5], layer: 'architecture'
    });
    addCollider({
        name: 'col_pergola_canopy', type: 'box', parentNode: animGroup,
        center: [0, (L.tieCenterY + L.roofTopY) * 0.5, 0],
        halfExtents: [L.girderLen * 0.5, (L.roofTopY - L.tieCenterY) * 0.5 + 0.06 * S, L.rafterLen * 0.5], layer: 'architecture'
    });
    for (const c of corners) {
        addCollider({
            name: `col_pergola_post_${c.tag}`, type: 'box', parentNode: animGroup,
            center: [c.sx * L.postHalfX, (L.deckTopY + L.tieCenterY) * 0.5, c.sz * L.postHalfZ],
            halfExtents: [L.pedW * 0.5, (L.tieCenterY - L.deckTopY) * 0.5, L.pedW * 0.5], layer: 'architecture'
        });
    }

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}