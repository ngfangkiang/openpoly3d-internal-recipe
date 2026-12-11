// Asset: bamboo_garden_fence | Pack: boundary_fence | OpenPoly3D V1.0 Recipe
// Modular 2.000m seamless bamboo garden fence (Kenninji-gaki) with stone curb, internode culms, shuro-nawa lashings, trellis, and garden lantern.

export const meta = {
    id: 'bamboo_garden_fence',
    name: 'Bamboo Garden Fence',
    pack: 'boundary_fence',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'garden_boundary', 'tiling_fence'],
    sceneTags: ['bamboo', 'fence', 'garden', 'modular', 'zen', 'boundary', 'outdoor'],
    region: ['east_asia'],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'fresh_jade', options: ['fresh_jade', 'toasted_amber', 'weathered_ash'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        fenceHeight: { type: 'number', group: 'proportion', default: 1.6, min: 1.2, max: 2.0, step: 0.2 },
        picketCount: { type: 'integer', group: 'structure', default: 12, min: 8, max: 16, step: 2 },
        topTrimStyle: { type: 'select', group: 'structure', default: 'capped_trellis', options: ['open_culms', 'split_rail', 'capped_trellis'] },
        hasGardenLantern: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Jade Trellis & Lantern',
            values: { colorway: 'fresh_jade', accentColor: '', fenceHeight: 1.6, picketCount: 12, topTrimStyle: 'capped_trellis', hasGardenLantern: true, nightMode: false }
        },
        compact_min: {
            label: 'Low Open Culm Fence',
            values: { colorway: 'fresh_jade', accentColor: '', fenceHeight: 1.2, picketCount: 8, topTrimStyle: 'open_culms', hasGardenLantern: false, nightMode: false }
        },
        grand_max: {
            label: 'Tall Amber Estate Fence',
            values: { colorway: 'toasted_amber', accentColor: '', fenceHeight: 2.0, picketCount: 16, topTrimStyle: 'capped_trellis', hasGardenLantern: true, nightMode: false }
        },
        night_or_state: {
            label: 'Evening Lantern Glow',
            values: { colorway: 'fresh_jade', accentColor: '#FF9E2C', fenceHeight: 1.6, picketCount: 12, topTrimStyle: 'split_rail', hasGardenLantern: true, nightMode: true }
        },
        alt_silhouette: {
            label: 'Weathered Ash Garden Wall',
            values: { colorway: 'weathered_ash', accentColor: '#E8B84B', fenceHeight: 1.8, picketCount: 10, topTrimStyle: 'open_culms', hasGardenLantern: true, nightMode: false }
        }
    },
    relatedAssets: ['bamboo_garden_gate', 'stone_garden_lantern', 'wooden_garden_trellis', 'koi_pond_bridge'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, lodSeg, strictLayout,
        inferSpatialPropRoleProfile, makeMat, makeMesh, makeStrutBetween,
        makeRoundedBox, makeLatheProfile, makeTaperedTube, makeCurvedPatch, makeSmoothBlob,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['fresh_jade', 'toasted_amber', 'weathered_ash'], 'fresh_jade');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const fenceHeight = clamp(options.fenceHeight, 1.2, 2.0, 1.6);
    const picketCount = clampInt(options.picketCount, 8, 16, 12);
    const topTrimStyle = pick(options.topTrimStyle, ['open_culms', 'split_rail', 'capped_trellis'], 'capped_trellis');
    const hasGardenLantern = options.hasGardenLantern !== undefined ? Boolean(options.hasGardenLantern) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, fenceHeight, picketCount, topTrimStyle, hasGardenLantern, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        fresh_jade: {
            bamboo: '#749C4C',
            bambooAlt: '#8CAD58',
            post: '#5C442C',
            stone: '#7A8188',
            stoneTrim: '#5E656C',
            twine: '#2C2826',
            brass: '#C99848',
            foliage: '#4D8B3E',
            lantern: '#FFF0C8',
            glow: '#FF9E2C'
        },
        toasted_amber: {
            bamboo: '#B98C4E',
            bambooAlt: '#A3763B',
            post: '#4F3520',
            stone: '#877E74',
            stoneTrim: '#696057',
            twine: '#282220',
            brass: '#D4A24C',
            foliage: '#58823A',
            lantern: '#FFEBC2',
            glow: '#FFA63B'
        },
        weathered_ash: {
            bamboo: '#97947A',
            bambooAlt: '#828069',
            post: '#4B4842',
            stone: '#6F777E',
            stoneTrim: '#555C63',
            twine: '#252629',
            brass: '#B69258',
            foliage: '#4C7A4D',
            lantern: '#F7EBD2',
            glow: '#E8B84B'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.fresh_jade;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        fenceW: 2.0,
        fenceH: fenceHeight,
        plinthH: 0.16,
        plinthD: 0.22,
        postX: 0.942,
        rPost: 0.048,
        rPostCap: 0.052,
        railSpanW: 1.988,
        railH: 0.056,
        railD: 0.032,
        trellisRatio: 0.72,
        picketCount,
        smoothness: Math.min(2.6, Math.max(2.2, roleProfile.smoothness || 2.4))
    });

    const matStone = makeMat('mat_fence_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.02, aoYRange: [0, L.fenceH]
    });
    const matStoneTrim = makeMat('mat_fence_stone_trim', 'stone_mineral', {
        color: pal.stoneTrim, roughness: 0.85, metalness: 0.03, aoYRange: [0, L.fenceH]
    });
    const matBamboo = makeMat('mat_bamboo_primary', 'wood_natural', {
        color: pal.bamboo, roughness: 0.56, metalness: 0.03, microKind: 'wood', aoYRange: [0, L.fenceH]
    });
    const matBambooAlt = makeMat('mat_bamboo_alt', 'wood_natural', {
        color: pal.bambooAlt, roughness: 0.62, metalness: 0.02, microKind: 'wood', aoYRange: [0, L.fenceH]
    });
    const matPost = makeMat('mat_bamboo_post', 'wood_natural', {
        color: pal.post, roughness: 0.74, metalness: 0.02, microKind: 'bark', aoYRange: [0, L.fenceH]
    });
    const matTwine = makeMat('mat_fence_twine', 'cloth_accent', {
        color: pal.twine, roughness: 0.88, metalness: 0.0, microKind: 'woven_basket'
    });
    const matBrass = makeMat('mat_fence_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
    });
    const matFoliage = makeMat('mat_fence_foliage', 'primary_surface', {
        color: pal.foliage, roughness: 0.64, metalness: 0.02
    });
    const matLanternCore = makeMat('mat_lantern_core', 'emissive_core', {
        color: pal.lantern, roughness: 0.36, metalness: 0.02,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.14,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.14,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    const matPlaqueDecal = makeCanvasDecal('mat_garden_plaque_decal', (ctx, w, h) => {
        drawCivilizationMotif(ctx, w, h, 'east_asian_wadang', {
            bgColor: '#3E2B1B',
            primaryColor: '#E5C58A',
            accentColor: '#749C4C',
            transparentBg: false
        });
    }, { size: 256, roughness: 0.68, metalness: 0.04, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.fresh_jade;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_fence_stone) matByName.mat_fence_stone.color.set(p.stone);
        if (matByName.mat_fence_stone_trim) matByName.mat_fence_stone_trim.color.set(p.stoneTrim);
        if (matByName.mat_bamboo_primary) matByName.mat_bamboo_primary.color.set(p.bamboo);
        if (matByName.mat_bamboo_alt) matByName.mat_bamboo_alt.color.set(p.bambooAlt);
        if (matByName.mat_bamboo_post) matByName.mat_bamboo_post.color.set(p.post);
        if (matByName.mat_fence_twine) matByName.mat_fence_twine.color.set(p.twine);
        if (matByName.mat_fence_brass) matByName.mat_fence_brass.color.set(p.brass);
        if (matByName.mat_fence_foliage) matByName.mat_fence_foliage.color.set(p.foliage);
        if (matByName.mat_lantern_core) {
            matByName.mat_lantern_core.color.set(p.lantern);
            setDayEmissive(matByName.mat_lantern_core, g, 0.14);
            setNightEmissive(matByName.mat_lantern_core, g, 1.55);
        }
    });

    // 1. Stone Curb Plinth (strict 2.000m flush X mating slab + inset coping & relief blocks)
    const plinthGeo = makeRoundedBox(L.fenceW, L.plinthH, L.plinthD, 0.012, { segments: 1, smoothness: L.smoothness, flatAxes: ['x'] });
    const plinthMesh = markNamedPart(makeMesh('fence_stone_plinth', plinthGeo, matStone));
    plinthMesh.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinthMesh);
    plinthGeo.dispose();

    const copingGeo = bakeConvexEdgeHighlight(makeRoundedBox(1.988, 0.032, L.plinthD + 0.024, 0.008, 1, L.smoothness));
    const copingMesh = markNamedPart(makeMesh('fence_plinth_coping', copingGeo, matStoneTrim));
    copingMesh.position.set(0, L.plinthH - 0.012, 0);
    animGroup.add(copingMesh);
    copingGeo.dispose();

    const reliefSpecs = [
        [-0.64, 0.072, L.plinthD * 0.5 + 0.008, 0.34, 0.095],
        [0.42, 0.074, L.plinthD * 0.5 + 0.008, 0.38, 0.092],
        [-0.36, 0.074, -(L.plinthD * 0.5 + 0.008), 0.36, 0.094],
        [0.58, 0.072, -(L.plinthD * 0.5 + 0.008), 0.32, 0.096]
    ];
    for (let i = 0; i < reliefSpecs.length; i++) {
        const [rx, ry, rz, rw, rh] = reliefSpecs[i];
        const bGeo = makeRoundedBox(rw, rh, 0.022, 0.006, 1, 2.4);
        const block = makeMesh(`plinth_ashlar_${i + 1}`, bGeo, matStoneTrim);
        block.position.set(rx, ry, rz);
        animGroup.add(block);
        bGeo.dispose();
    }

    // 2. Sculpted End Posts with Internode Rings, Copper Ferrules & Beveled Caps (|x| <= 0.996m)
    const postH = L.fenceH - L.plinthH + 0.04;
    const postLathePts = [
        [0, 0],
        [L.rPost * 1.04, 0],
        [L.rPost * 1.02, postH * 0.14],
        [L.rPost * 0.96, postH * 0.30],
        [L.rPost * 1.05, postH * 0.33],
        [L.rPost * 0.95, postH * 0.36],
        [L.rPost * 0.94, postH * 0.64],
        [L.rPost * 1.03, postH * 0.67],
        [L.rPost * 0.93, postH * 0.70],
        [L.rPost * 0.92, postH * 0.96],
        [L.rPost * 0.86, postH],
        [0, postH]
    ];
    const postGeo = makeLatheProfile(postLathePts, lodSeg(10, 8));
    const capGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.rPostCap, 0],
        [L.rPostCap, 0.018],
        [L.rPostCap * 0.82, 0.044],
        [L.rPostCap * 0.25, 0.058],
        [0, 0.060]
    ], lodSeg(10, 8)));
    const ferruleGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.rPost * 1.12, 0],
        [L.rPost * 1.14, 0.032],
        [L.rPost * 1.10, 0.064],
        [0, 0.064]
    ], lodSeg(10, 8)));

    let postRightMesh = null;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const px = sgn * L.postX;
        const post = markNamedPart(makeMesh(`fence_post_${tag}`, postGeo, matPost));
        post.position.set(px, L.plinthH - 0.02, 0);
        animGroup.add(post);
        if (sgn < 0) postRightMesh = post;

        const cap = markNamedPart(makeMesh(`fence_post_cap_${tag}`, capGeo, matBrass));
        cap.position.set(px, L.plinthH - 0.02 + postH - 0.008, 0);
        animGroup.add(cap);

        const ferrule = makeMesh(`fence_post_ferrule_${tag}`, ferruleGeo, matBrass);
        ferrule.position.set(px, L.plinthH + 0.012, 0);
        animGroup.add(ferrule);
    }
    postGeo.dispose();
    capGeo.dispose();
    ferruleGeo.dispose();

    // 3. Segmented Bamboo Culm Pickets with Internode Rings & Subtle Organic Micro-Tilt
    const culmTopY = topTrimStyle === 'capped_trellis'
        ? L.fenceH * L.trellisRatio
        : (topTrimStyle === 'split_rail' ? L.fenceH - 0.035 : L.fenceH - 0.02);
    const culmBaseY = L.plinthH - 0.02;
    const culmH = Math.max(0.55, culmTopY - culmBaseY);
    const usableSpan = (L.postX - L.rPost - 0.035) * 2;
    const stepX = usableSpan / L.picketCount;
    const rCulm = clamp(stepX * 0.44, 0.026, 0.044, 0.034);

    const culmPts = [
        [0, 0],
        [rCulm * 1.03, 0],
        [rCulm * 0.98, culmH * 0.22],
        [rCulm * 1.08, culmH * 0.25],
        [rCulm * 0.96, culmH * 0.28],
        [rCulm * 0.95, culmH * 0.56],
        [rCulm * 1.06, culmH * 0.59],
        [rCulm * 0.94, culmH * 0.62],
        [rCulm * 0.92, culmH * 0.86],
        [rCulm * 1.02, culmH * 0.89],
        [rCulm * 0.90, culmH * 0.92],
        [rCulm * 0.84, culmH],
        [0, culmH]
    ];
    const culmGeo = makeLatheProfile(culmPts, lodSeg(8, 6));
    const culmXs = [];
    for (let i = 0; i < L.picketCount; i++) {
        const cx = -usableSpan * 0.5 + stepX * (i + 0.5);
        culmXs.push(cx);
        const hJitter = 1.0 + (rand() - 0.5) * 0.045;
        const rJitter = 1.0 + (rand() - 0.5) * 0.06;
        const matUse = (i % 2 === 0) ? matBamboo : matBambooAlt;
        const culm = makeMesh(`bamboo_culm_${i + 1}`, culmGeo, matUse);
        culm.position.set(cx, culmBaseY, (rand() - 0.5) * 0.008);
        culm.scale.set(rJitter, hJitter, rJitter);
        culm.rotation.set((rand() - 0.5) * 0.035, rand() * Math.PI * 2, (rand() - 0.5) * 0.032);
        animGroup.add(culm);
    }
    culmGeo.dispose();

    // 4. Front & Back Split-Bamboo Horizontal Cross-Rails + Shuro-Nawa Twine Lashings
    const railZ = rCulm + L.railD * 0.36;
    const railLowY = L.plinthH + culmH * 0.24;
    const railHighY = L.plinthH + culmH * 0.78;
    const railYs = [railLowY, railHighY];

    const railGeo = makeRoundedBox(L.railSpanW, L.railH, L.railD, 0.010, { segments: 1, smoothness: L.smoothness });
    const twineWrapGeo = makeRoundedBox(0.056, L.railH + 0.022, (railZ + L.railD * 0.5) * 2 + 0.016, 0.008, 1, 2.3);
    const knotTasselGeo = makeRoundedBox(0.022, 0.065, 0.018, 0.005, 1, 2.2);

    const bindXs = [-L.postX, -0.32, 0.32, L.postX];
    for (let ri = 0; ri < railYs.length; ri++) {
        const ry = railYs[ri];
        const rTag = ri === 0 ? 'low' : 'high';
        for (const zSgn of [-1, 1]) {
            const faceTag = zSgn > 0 ? 'f' : 'b';
            const rail = markNamedPart(makeMesh(`bamboo_rail_${rTag}_${faceTag}`, railGeo, matBambooAlt));
            rail.position.set(0, ry, zSgn * railZ);
            animGroup.add(rail);
        }
        for (let bi = 0; bi < bindXs.length; bi++) {
            const bx = bindXs[bi];
            const wrap = makeMesh(`twine_lashing_${rTag}_${bi + 1}`, twineWrapGeo, matTwine);
            wrap.position.set(bx, ry, 0);
            animGroup.add(wrap);

            const tasselF = makeMesh(`twine_knot_${rTag}_${bi + 1}`, knotTasselGeo, matTwine);
            tasselF.position.set(bx + 0.006, ry - L.railH * 0.72, railZ + L.railD * 0.56);
            tasselF.rotation.z = (bi % 2 === 0 ? 1 : -1) * 0.14;
            animGroup.add(tasselF);
        }
    }
    railGeo.dispose();
    twineWrapGeo.dispose();
    knotTasselGeo.dispose();

    // 5. Top Trim Style Variants (split_rail | capped_trellis | open_culms crown collars)
    if (topTrimStyle === 'split_rail') {
        const capRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.railSpanW, 0.072, rCulm * 2 + 0.052, 0.018, 2, L.smoothness));
        const capRail = markNamedPart(makeMesh('fence_top_coping_rail', capRailGeo, matBamboo));
        capRail.position.set(0, L.fenceH - 0.036, 0);
        animGroup.add(capRail);
        capRailGeo.dispose();

        const saddleGeo = makeRoundedBox(0.052, 0.088, rCulm * 2 + 0.068, 0.008, 1, 2.3);
        for (let si = 0; si < 3; si++) {
            const sx = -0.58 + si * 0.58;
            const saddle = makeMesh(`top_rail_binding_${si + 1}`, saddleGeo, matTwine);
            saddle.position.set(sx, L.fenceH - 0.036, 0);
            animGroup.add(saddle);
        }
        saddleGeo.dispose();
    } else if (topTrimStyle === 'capped_trellis') {
        const trellisBotY = culmTopY - 0.01;
        const trellisTopY = L.fenceH - 0.044;

        const midBeamGeo = makeRoundedBox(L.railSpanW - 0.02, 0.054, rCulm * 2 + 0.036, 0.012, 1, L.smoothness);
        const midBeam = markNamedPart(makeMesh('trellis_mid_beam', midBeamGeo, matPost));
        midBeam.position.set(0, trellisBotY, 0);
        animGroup.add(midBeam);
        midBeamGeo.dispose();

        const topBeamGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.railSpanW, 0.068, rCulm * 2 + 0.054, 0.016, 2, L.smoothness));
        const topBeam = markNamedPart(makeMesh('trellis_top_beam', topBeamGeo, matPost));
        topBeam.position.set(0, trellisTopY, 0);
        animGroup.add(topBeam);
        topBeamGeo.dispose();

        const latticeBays = 6;
        const spanHalf = L.postX - L.rPost - 0.02;
        const bayW = (spanHalf * 2) / latticeBays;
        const rSlat = 0.013;
        for (let bi = 0; bi < latticeBays; bi++) {
            const x0 = -spanHalf + bi * bayW;
            const x1 = x0 + bayW;
            // Offset crossing diagonals by 0.014m in Z so zero coplanar Z-fighting
            makeStrutBetween(`trellis_diag_a_${bi + 1}`, [x0, trellisBotY, 0.007], [x1, trellisTopY, 0.007], rSlat, matBamboo, {
                embed: 0.014, radialSeg: 6, parent: animGroup
            });
            makeStrutBetween(`trellis_diag_b_${bi + 1}`, [x1, trellisBotY, -0.007], [x0, trellisTopY, -0.007], rSlat, matBambooAlt, {
                embed: 0.014, radialSeg: 6, parent: animGroup
            });
        }

        const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068, 0.082, rCulm * 2 + 0.066, 0.008, 1, 2.6));
        for (const sgn of [-1, 1]) {
            const bTag = sgn > 0 ? 'l' : 'r';
            const brk = makeMesh(`trellis_corner_bracket_${bTag}`, bracketGeo, matBrass);
            brk.position.set(sgn * (L.postX - 0.04), trellisTopY, 0);
            animGroup.add(brk);
        }
        bracketGeo.dispose();
    } else {
        const crownCollarGeo = makeLatheProfile([
            [0, 0],
            [rCulm * 1.12, 0],
            [rCulm * 1.14, 0.016],
            [rCulm * 1.04, 0.028],
            [0, 0.028]
        ], lodSeg(8, 6));
        for (let i = 0; i < culmXs.length; i += 2) {
            const collar = makeMesh(`culm_crown_collar_${i + 1}`, crownCollarGeo, matTwine);
            collar.position.set(culmXs[i], culmTopY - 0.045, 0);
            animGroup.add(collar);
        }
        crownCollarGeo.dispose();
    }

    // 6. Asymmetric Hanging Bamboo & Washi Garden Lantern (strictly within |x| <= 0.96m)
    if (hasGardenLantern) {
        const lx = L.postX - 0.14;
        const armBaseY = Math.min(L.fenceH - 0.18, Math.max(0.95, L.fenceH * 0.80));
        const armPts = [
            [L.postX, armBaseY - 0.04, 0.01],
            [L.postX - 0.06, armBaseY + 0.04, 0.09],
            [lx, armBaseY + 0.07, 0.21],
            [lx, armBaseY + 0.02, 0.25]
        ];
        const armGeo = makeTaperedTube(armPts, [0.020, 0.018, 0.015, 0.013], lodSeg(10, 6), lodSeg(8, 6));
        const armMesh = markNamedPart(makeMesh('lantern_hanger_arm', armGeo, matPost));
        animGroup.add(armMesh);
        armGeo.dispose();

        const hookGeo = new THREE.TorusGeometry(0.024, 0.0055, 6, 12);
        const hookMesh = makeMesh('lantern_brass_hook', hookGeo, matBrass);
        hookMesh.position.set(lx, armBaseY - 0.005, 0.246);
        animGroup.add(hookMesh);
        hookGeo.dispose();

        const lanternTopY = armBaseY - 0.032;
        const lanternRoofGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0],
            [0.108, 0],
            [0.098, 0.018],
            [0.056, 0.052],
            [0.020, 0.068],
            [0, 0.072]
        ], lodSeg(8, 6)));
        const lanternRoof = markNamedPart(makeMesh('lantern_wood_roof', lanternRoofGeo, matPost));
        lanternRoof.position.set(lx, lanternTopY - 0.058, 0.246);
        animGroup.add(lanternRoof);
        lanternRoofGeo.dispose();

        const rLantern = 0.064;
        const coreH = 0.17;
        const lanternCoreGeo = makeLatheProfile([
            [0, 0],
            [rLantern * 0.78, 0],
            [rLantern, coreH * 0.35],
            [rLantern, coreH * 0.68],
            [rLantern * 0.82, coreH],
            [0, coreH]
        ], lodSeg(10, 8));
        const lanternCore = markNamedPart(makeMesh('lantern_washi_core', lanternCoreGeo, matLanternCore, false));
        lanternCore.position.set(lx, lanternTopY - 0.052 - coreH, 0.246);
        animGroup.add(lanternCore);
        lanternCoreGeo.dispose();

        const baseCapGeo = makeLatheProfile([
            [0, 0],
            [0.022, 0],
            [0.068, 0.022],
            [0.076, 0.036],
            [0, 0.036]
        ], lodSeg(8, 6));
        const baseCap = makeMesh('lantern_base_finial', baseCapGeo, matBrass);
        baseCap.position.set(lx, lanternTopY - 0.052 - coreH - 0.028, 0.246);
        animGroup.add(baseCap);
        baseCapGeo.dispose();

        const ribGeo = makeRoundedBox(0.010, coreH + 0.008, 0.010, 0.003, 1, 2.2);
        for (let k = 0; k < 4; k++) {
            const ang = (k * Math.PI) * 0.5 + Math.PI * 0.25;
            const rib = makeMesh(`lantern_rib_${k + 1}`, ribGeo, matPost);
            rib.position.set(
                lx + Math.cos(ang) * (rLantern + 0.004),
                lanternTopY - 0.052 - coreH * 0.5,
                0.246 + Math.sin(ang) * (rLantern + 0.004)
            );
            animGroup.add(rib);
        }
        ribGeo.dispose();
    }

    // 7. Carved Garden Emblem Plaque + Surface Decal on Right Post (unobstructed +Z face)
    const plaqueY = Math.min(L.fenceH - 0.30, L.plinthH + culmH * 0.52);
    const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.082, 0.112, 0.018, 0.005, 1, 2.4));
    const plaqueBoard = markNamedPart(makeMesh('garden_emblem_plaque', plaqueGeo, matPost));
    plaqueBoard.position.set(-L.postX, plaqueY, L.rPost + 0.006);
    animGroup.add(plaqueBoard);
    plaqueGeo.dispose();

    mountSurfaceDecal('garden_plaque_decal', plaqueBoard, matPlaqueDecal, [0.066, 0.092], {
        face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto'
    });

    // 8. Asymmetric Mossy Stones & Bamboo Sprout Leaf Cluster at Right Base (Diorama & Top-Down Polish)
    const mossGeoA = makeSmoothBlob(0.075, { wSeg: 8, hSeg: 6, amp: 0.14, scaleX: 1.5, scaleY: 0.65, scaleZ: 1.1, seed: 11 });
    const mossA = makeMesh('base_moss_tuft_1', mossGeoA, matFoliage);
    mossA.position.set(-0.62, L.plinthH + 0.012, L.plinthD * 0.5 - 0.03);
    animGroup.add(mossA);
    mossGeoA.dispose();

    const mossGeoB = makeSmoothBlob(0.058, { wSeg: 8, hSeg: 6, amp: 0.12, scaleX: 1.3, scaleY: 0.6, scaleZ: 1.2, seed: 29 });
    const mossB = makeMesh('base_moss_tuft_2', mossGeoB, matFoliage);
    mossB.position.set(-0.48, L.plinthH + 0.008, -(L.plinthD * 0.5 - 0.03));
    animGroup.add(mossB);
    mossGeoB.dispose();

    const leafGeo = makeCurvedPatch(0.044, 0.145, 0.008, 0.35, 0.55, { segX: 4, segY: 6, oval: 0.88 });
    const leafSpecs = [
        [-0.64, L.plinthH + 0.07, L.plinthD * 0.5 + 0.015, 0.42, 0.28, -0.35],
        [-0.58, L.plinthH + 0.09, L.plinthD * 0.5 + 0.012, 0.32, -0.35, 0.28],
        [-0.50, L.plinthH + 0.06, -(L.plinthD * 0.5 + 0.012), -0.38, Math.PI + 0.25, 0.22]
    ];
    for (let li = 0; li < leafSpecs.length; li++) {
        const [lxPos, lyPos, lzPos, rx, ry, rz] = leafSpecs[li];
        const leaf = makeMesh(`bamboo_sprout_leaf_${li + 1}`, leafGeo, matFoliage);
        leaf.position.set(lxPos, lyPos, lzPos);
        leaf.rotation.set(rx, ry, rz);
        animGroup.add(leaf);
    }
    leafGeo.dispose();

    // 9. Standard 2m Modular Snap Sockets & Analytical Architecture Collider
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addAutoCollider(animGroup, { name: 'col_fence_main', type: 'box', parentNode: animGroup, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'locked',
        rigMetrics: {}
    });
}