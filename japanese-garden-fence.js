// Asset: japanese_garden_fence | Pack: boundary_fence | OpenPoly3D V1.0 Recipe
// Modular 2.000m Japanese Garden & Shrine Fence (Kawara Roof / Bamboo Cap / Kumiko Lattice)
// Strict 2m seamless grid lock, shared world-height AO, asymmetric hanging andon lantern

export const meta = {
    id: 'japanese_garden_fence',
    name: 'Japanese Garden Fence',
    pack: 'boundary_fence',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'boundary_barrier', 'tiling_wall'],
    sceneTags: ['japanese', 'fence', 'garden', 'shrine', 'kawara', 'bamboo', 'modular', 'edo'],
    region: ['japan'],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'kyoto_cedar', options: ['kyoto_cedar', 'bamboo_zen', 'shrine_vermilion'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        fenceHeight: { type: 'number', group: 'proportion', default: 1.8, min: 1.4, max: 2.2, step: 0.2 },
        picketCount: { type: 'number', group: 'structure', default: 9, min: 7, max: 11, step: 2 },
        topTrimStyle: { type: 'select', group: 'structure', default: 'kawara_roof', options: ['kawara_roof', 'bamboo_cap', 'lattice_crest'] },
        hasLantern: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Kyoto Kawara Fence',
            values: { colorway: 'kyoto_cedar', accentColor: '', fenceHeight: 1.8, picketCount: 9, topTrimStyle: 'kawara_roof', hasLantern: true, nightMode: false }
        },
        compact_min: {
            label: 'Low Bamboo Garden',
            values: { colorway: 'bamboo_zen', accentColor: '', fenceHeight: 1.4, picketCount: 7, topTrimStyle: 'bamboo_cap', hasLantern: false, nightMode: false }
        },
        grand_max: {
            label: 'Tall Shrine Estate',
            values: { colorway: 'shrine_vermilion', accentColor: '', fenceHeight: 2.2, picketCount: 11, topTrimStyle: 'kawara_roof', hasLantern: true, nightMode: false }
        },
        night_or_state: {
            label: 'Lantern Dusk Wall',
            values: { colorway: 'kyoto_cedar', accentColor: '#FF9E2C', fenceHeight: 1.8, picketCount: 11, topTrimStyle: 'lattice_crest', hasLantern: true, nightMode: true }
        },
        alt_silhouette: {
            label: 'Zen Lattice Screen',
            values: { colorway: 'bamboo_zen', accentColor: '#56A846', fenceHeight: 2.0, picketCount: 9, topTrimStyle: 'lattice_crest', hasLantern: false, nightMode: false }
        }
    },
    relatedAssets: ['japanese_garden_gate', 'stone_toro_lantern', 'wooden_torii_arch', 'zen_bamboo_fountain'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, lodSeg, strictLayout,
        inferSpatialPropRoleProfile, makeMat, makeMesh, makeStrutBetween,
        makeRoundedBox, makeLatheProfile, makeCanvasDecal, mountSurfaceDecal,
        drawCivilizationMotif, bakeConvexEdgeHighlight, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['kyoto_cedar', 'bamboo_zen', 'shrine_vermilion'], 'kyoto_cedar');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const fenceHeight = clamp(options.fenceHeight, 1.4, 2.2, 1.8);
    const picketCount = clampInt(options.picketCount, 7, 11, 9);
    const topTrimStyle = pick(options.topTrimStyle, ['kawara_roof', 'bamboo_cap', 'lattice_crest'], 'kawara_roof');
    const hasLantern = options.hasLantern !== undefined ? Boolean(options.hasLantern) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, fenceHeight, picketCount, topTrimStyle, hasLantern, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        kyoto_cedar: {
            wood: '#5A3E2B',
            trim: '#9C6B3F',
            stone: '#7A828E',
            stoneCap: '#636B77',
            roof: '#3A414A',
            rope: '#2E2A27',
            metal: '#363C45',
            brass: '#D4A24C',
            lantern: '#FF9E2C',
            crestBg: '#3A414A'
        },
        bamboo_zen: {
            wood: '#B59A5A',
            trim: '#627D46',
            stone: '#737D75',
            stoneCap: '#59635B',
            roof: '#4A3D32',
            rope: '#2D2722',
            metal: '#3A4046',
            brass: '#C99A49',
            lantern: '#FFB347',
            crestBg: '#465838'
        },
        shrine_vermilion: {
            wood: '#C23B35',
            trim: '#3D2920',
            stone: '#8B929C',
            stoneCap: '#6E7580',
            roof: '#2E333B',
            rope: '#292421',
            metal: '#323740',
            brass: '#D4A24C',
            lantern: '#FF9E2C',
            crestBg: '#8E2924'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.kyoto_cedar;
    const glowHex = resolveHex(accentColor, pal.lantern);

    const isRoof = topTrimStyle === 'kawara_roof';
    const isLattice = topTrimStyle === 'lattice_crest';
    const roofCrownH = isRoof ? 0.28 : (isLattice ? 0.34 : 0.14);

    const L = strictLayout({
        wallW: 2.0,
        fenceH: fenceHeight,
        plinthH: 0.26,
        plinthCapH: 0.06,
        plinthD: 0.28,
        postX: 0.88,
        postW: 0.15,
        postD: 0.15,
        railD: 0.092,
        railH: 0.072,
        picketD: 0.042,
        bodyTopY: fenceHeight - roofCrownH,
        roofCrownH,
        picketCount,
        smoothness: roleProfile.smoothness || 2.45
    });

    const aoRange = [0, L.fenceH];
    const matStone = makeMat('mat_fence_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.02, aoYRange: aoRange
    });
    const matStoneCap = makeMat('mat_fence_stone_cap', 'stone_mineral', {
        color: pal.stoneCap, roughness: 0.84, metalness: 0.03, aoYRange: aoRange
    });
    const matWood = makeMat('mat_fence_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.74, metalness: 0.02, aoYRange: aoRange
    });
    const matTrim = makeMat('mat_fence_trim', 'wood_natural', {
        color: pal.trim, roughness: 0.70, metalness: 0.03, aoYRange: aoRange
    });
    const matRoof = makeMat('mat_fence_roof', 'stone_mineral', {
        color: pal.roof, roughness: 0.62, metalness: 0.05, microKind: 'roof_tiles', aoYRange: aoRange
    });
    const matRope = makeMat('mat_fence_rope', 'cloth_accent', {
        color: pal.rope, roughness: 0.86, metalness: 0.01, microKind: 'woven_basket'
    });
    const matMetal = makeMat('mat_fence_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88
    });
    const matBrass = makeMat('mat_fence_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.90
    });
    const matLantern = makeMat('mat_fence_lantern', 'emissive_core', {
        color: '#FFF6E5', roughness: 0.36, metalness: 0.02,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    const matWadang = makeCanvasDecal('mat_fence_wadang', (ctx, w, h) => {
        drawCivilizationMotif(ctx, w, h, 'east_asian_wadang', {
            bgColor: pal.crestBg,
            primaryColor: pal.brass,
            accentColor: '#FFF6E5'
        });
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.42, metalness: 0.18 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.kyoto_cedar;
        const g = rHex(applied.accentColor, p.lantern);
        if (matByName.mat_fence_stone) matByName.mat_fence_stone.color.set(p.stone);
        if (matByName.mat_fence_stone_cap) matByName.mat_fence_stone_cap.color.set(p.stoneCap);
        if (matByName.mat_fence_wood) matByName.mat_fence_wood.color.set(p.wood);
        if (matByName.mat_fence_trim) matByName.mat_fence_trim.color.set(p.trim);
        if (matByName.mat_fence_roof) matByName.mat_fence_roof.color.set(p.roof);
        if (matByName.mat_fence_rope) matByName.mat_fence_rope.color.set(p.rope);
        if (matByName.mat_fence_metal) matByName.mat_fence_metal.color.set(p.metal);
        if (matByName.mat_fence_brass) matByName.mat_fence_brass.color.set(p.brass);
        if (matByName.mat_fence_lantern) {
            setDayEmissive(matByName.mat_fence_lantern, g, 0.22);
            setNightEmissive(matByName.mat_fence_lantern, g, 1.55);
        }
    });

    // 1. Seamless 2.000m Stone Plinth Foundation (flatAxes: ['x'] for zero V-groove seam)
    const plinthBase = markNamedPart(makeMesh(
        'stone_plinth_base',
        makeRoundedBox(L.wallW, L.plinthH, L.plinthD, 0.012, { segments: 1, smoothness: L.smoothness, flatAxes: ['x'] }),
        matStone
    ));
    plinthBase.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinthBase);

    const plinthCap = markNamedPart(makeMesh(
        'stone_plinth_cap',
        bakeConvexEdgeHighlight(makeRoundedBox(1.994, L.plinthCapH, L.plinthD + 0.036, 0.010, { segments: 1, smoothness: L.smoothness })),
        matStoneCap
    ));
    plinthCap.position.set(0, L.plinthH + L.plinthCapH * 0.5, 0);
    animGroup.add(plinthCap);

    // Subtle dressed granite relief blocks on front & back of plinth (inboard of x = ±0.82)
    const ashlarSpecs = [
        [-0.56, 0.13, L.plinthD * 0.5 + 0.006, 0.36, 0.14],
        [0.42, 0.12, L.plinthD * 0.5 + 0.006, 0.44, 0.13],
        [-0.38, 0.13, -(L.plinthD * 0.5 + 0.006), 0.42, 0.13],
        [0.54, 0.12, -(L.plinthD * 0.5 + 0.006), 0.36, 0.14]
    ];
    for (let i = 0; i < ashlarSpecs.length; i++) {
        const [ax, ay, az, aw, ah] = ashlarSpecs[i];
        const block = makeMesh(`plinth_ashlar_${i + 1}`, makeRoundedBox(aw, ah, 0.020, 0.006, 1, 2.5), matStoneCap);
        block.position.set(ax, ay, az);
        animGroup.add(block);
    }

    // 2. Primary Timber Posts (inset inside x in [-0.96, +0.96]) + Metal Post Shoes
    const plinthTopY = L.plinthH + L.plinthCapH;
    const postBotY = plinthTopY - 0.018;
    const postTopY = isRoof ? (L.bodyTopY + 0.04) : (isLattice ? L.fenceH - 0.06 : L.bodyTopY + 0.03);
    const postH = postTopY - postBotY;
    const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW, postH, L.postD, 0.012, 2, L.smoothness));
    const shoeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW + 0.024, 0.11, L.postD + 0.024, 0.008, 1, 2.6));
    const collarBandGeo = makeRoundedBox(L.postW + 0.018, 0.036, L.postD + 0.018, 0.006, 1, 2.6);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const px = sgn * L.postX;

        const post = markNamedPart(makeMesh(`fence_post_${tag}`, postGeo, matTrim));
        post.position.set(px, postBotY + postH * 0.5, 0);
        animGroup.add(post);

        const shoe = makeMesh(`post_shoe_${tag}`, shoeGeo, matMetal);
        shoe.position.set(px, plinthTopY + 0.046, 0);
        animGroup.add(shoe);

        const collar = makeMesh(`post_brass_band_${tag}`, collarBandGeo, matBrass);
        collar.position.set(px, postTopY - 0.09, 0);
        animGroup.add(collar);
    }
    postGeo.dispose();
    shoeGeo.dispose();
    collarBandGeo.dispose();

    // 3. Seamless Continuous Horizontal Rails (w = 2.000m, flatAxes: ['x'])
    const railBotY = plinthTopY + 0.14;
    const railTopY = L.bodyTopY - 0.04;
    const railMidY = (railBotY + railTopY) * 0.5;
    const railGeo = makeRoundedBox(L.wallW, L.railH, L.railD, 0.008, { segments: 1, smoothness: L.smoothness, flatAxes: ['x'] });

    const railBot = markNamedPart(makeMesh('fence_rail_bot', railGeo, matTrim));
    railBot.position.set(0, railBotY, 0);
    const railMid = markNamedPart(makeMesh('fence_rail_mid', railGeo, matTrim));
    railMid.position.set(0, railMidY, 0);
    const railTop = markNamedPart(makeMesh('fence_rail_top', railGeo, matTrim));
    railTop.position.set(0, railTopY, 0);
    animGroup.add(railBot, railMid, railTop);
    railGeo.dispose();

    // 4. Vertical Cedar / Bamboo Pickets + Shuro-Nawa Rope Lashings
    const clearSpanW = (L.postX - L.postW * 0.5) * 2 - 0.05;
    const picketStep = clearSpanW / L.picketCount;
    const picketW = Math.min(0.115, picketStep * 0.72);
    const picketH = (railTopY - railBotY) + 0.14;
    const picketCenterY = (railTopY + railBotY) * 0.5;

    const isBambooStyle = colorway === 'bamboo_zen' || topTrimStyle === 'bamboo_cap';
    const rBamboo = picketW * 0.46;
    const picketGeo = isBambooStyle
        ? makeLatheProfile([
            [0, -picketH * 0.5],
            [rBamboo, -picketH * 0.5],
            [rBamboo * 0.96, -picketH * 0.18],
            [rBamboo * 1.07, -picketH * 0.16],
            [rBamboo * 0.96, -picketH * 0.14],
            [rBamboo * 0.96, picketH * 0.16],
            [rBamboo * 1.07, picketH * 0.18],
            [rBamboo * 0.96, picketH * 0.20],
            [rBamboo, picketH * 0.5],
            [0, picketH * 0.5]
        ], lodSeg(10, 6))
        : makeRoundedBox(picketW, picketH, L.picketD, 0.008, 1, 2.5);

    const ropeKnotGeo = makeRoundedBox(picketW + 0.022, L.railH + 0.022, L.railD + 0.018, 0.008, 1, 2.6);

    for (let i = 0; i < L.picketCount; i++) {
        const px = -clearSpanW * 0.5 + picketStep * (i + 0.5);
        const tiltZ = (rand() - 0.5) * 0.016;
        const picket = makeMesh(`fence_picket_${i + 1}`, picketGeo, matWood);
        picket.position.set(px, picketCenterY, 0);
        picket.rotation.z = tiltZ;
        animGroup.add(picket);

        if (i === 0 || i === L.picketCount - 1 || i === Math.floor(L.picketCount / 2) || i % 2 === 1) {
            const rope = makeMesh(`rope_lashing_${i + 1}`, ropeKnotGeo, matRope);
            rope.position.set(px, railMidY, 0);
            animGroup.add(rope);
        }
    }
    picketGeo.dispose();
    ropeKnotGeo.dispose();

    // Central crest medallion plaque (front & back for 4-view polish)
    const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18, 0.18, 0.024, 0.010, 1, 2.6));
    const plaqueF = markNamedPart(makeMesh('crest_plaque_front', plaqueGeo, matTrim));
    plaqueF.position.set(0, railMidY, L.railD * 0.5 + 0.010);
    animGroup.add(plaqueF);
    mountSurfaceDecal('crest_decal_front', plaqueF, matWadang, [0.135, 0.135], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045
    });

    const plaqueB = makeMesh('crest_plaque_back', plaqueGeo, matTrim);
    plaqueB.position.set(0, railMidY, -(L.railD * 0.5 + 0.010));
    animGroup.add(plaqueB);
    mountSurfaceDecal('crest_decal_back', plaqueB, matWadang, [0.135, 0.135], {
        face: '-z', shape: 'circle', surfaceOffset: 0.0045
    });
    plaqueGeo.dispose();

    // 5. Structural Top Treatment Variants (kawara_roof | bamboo_cap | lattice_crest)
    let topSocketY = L.fenceH;

    if (topTrimStyle === 'kawara_roof') {
        const eaveBaseY = L.bodyTopY + 0.02;
        const ridgeY = L.fenceH - 0.045;
        const slopeH = ridgeY - eaveBaseY;
        const halfRoofD = 0.29;
        const slopeLen = Math.hypot(halfRoofD, slopeH);
        const pitchRad = Math.atan2(slopeH, halfRoofD);

        // Continuous seamless ridge beam spanning x in [-1.000, +1.000]
        const ridgeBeam = markNamedPart(makeMesh(
            'kawara_ridge_beam',
            makeRoundedBox(L.wallW, 0.088, 0.105, 0.014, { segments: 1, smoothness: 2.5, flatAxes: ['x'] }),
            matRoof
        ));
        ridgeBeam.position.set(0, ridgeY, 0);
        animGroup.add(ridgeBeam);

        // Twin overhanging sloped clay-tile decks (strictly inset |x| <= 0.997)
        const deckGeo = makeRoundedBox(1.994, 0.044, slopeLen + 0.02, 0.008, 1, 2.5);
        const ribGeo = makeRoundedBox(0.042, 0.030, slopeLen + 0.01, 0.010, 1, 2.6);
        const eaveBossGeo = new THREE.CylinderGeometry(0.022, 0.022, 0.024, lodSeg(10, 6));
        eaveBossGeo.rotateX(Math.PI * 0.5);

        for (const zSgn of [-1, 1]) {
            const zTag = zSgn > 0 ? 'f' : 'b';
            const deck = markNamedPart(makeMesh(`kawara_eave_${zTag}`, deckGeo, matRoof));
            deck.position.set(0, eaveBaseY + slopeH * 0.5 - 0.01, zSgn * halfRoofD * 0.5);
            deck.rotation.x = zSgn * pitchRad;
            animGroup.add(deck);

            // Sculpted marugawara vertical tile ribs + circular eave end-caps
            for (let ri = 0; ri < 7; ri++) {
                const rx = -0.84 + ri * 0.28;
                const rib = makeMesh(`kawara_rib_${zTag}_${ri + 1}`, ribGeo, matRoof);
                rib.position.set(rx, eaveBaseY + slopeH * 0.5 + 0.016, zSgn * halfRoofD * 0.5);
                rib.rotation.x = zSgn * pitchRad;
                animGroup.add(rib);

                const boss = makeMesh(`kawara_boss_${zTag}_${ri + 1}`, eaveBossGeo, matBrass);
                boss.position.set(rx, eaveBaseY - 0.002, zSgn * (halfRoofD + 0.006));
                animGroup.add(boss);
            }

            // Diagonal timber knee braces under eaves on both posts (front & back)
            for (const xSgn of [-1, 1]) {
                const xTag = xSgn > 0 ? 'l' : 'r';
                makeStrutBetween(
                    `eave_brace_${zTag}_${xTag}`,
                    [xSgn * L.postX, railTopY - 0.14, zSgn * (L.postD * 0.42)],
                    [xSgn * L.postX, eaveBaseY + 0.01, zSgn * (halfRoofD * 0.72)],
                    0.022, matTrim, { embed: 0.018, radialSeg: 6, parent: animGroup }
                );
            }
        }
        deckGeo.dispose();
        ribGeo.dispose();
        eaveBossGeo.dispose();
        topSocketY = ridgeY + 0.044;

    } else if (topTrimStyle === 'bamboo_cap') {
        const capY = L.bodyTopY + 0.055;
        const rCoping = 0.048;

        // Horizontal split-bamboo coping rail (inset to 1.992m with end-caps)
        const copingGeo = makeLatheProfile([
            [0, -0.996],
            [rCoping, -0.996],
            [rCoping * 1.06, -0.50],
            [rCoping * 0.98, -0.48],
            [rCoping * 0.98, 0.0],
            [rCoping * 1.06, 0.02],
            [rCoping * 0.98, 0.04],
            [rCoping * 1.06, 0.50],
            [rCoping, 0.996],
            [0, 0.996]
        ], lodSeg(12, 8));
        copingGeo.rotateZ(-Math.PI * 0.5);
        const coping = markNamedPart(makeMesh('bamboo_coping_beam', copingGeo, matTrim));
        coping.position.set(0, capY, 0);
        animGroup.add(coping);
        copingGeo.dispose();

        // Decorative black rope bands wrapping the bamboo coping
        const bandGeo = new THREE.CylinderGeometry(rCoping + 0.008, rCoping + 0.008, 0.038, lodSeg(10, 6));
        bandGeo.rotateZ(Math.PI * 0.5);
        for (const [bi, bx] of [[-0.56], [0.0], [0.56]].entries()) {
            const b = makeMesh(`coping_rope_band_${bi + 1}`, bandGeo, matRope);
            b.position.set(bx, capY, 0);
            animGroup.add(b);
        }
        bandGeo.dispose();

        // Sculpted giboshi-inspired post caps & brass finials (strictly inside |x| <= 0.985)
        const capGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW + 0.036, 0.036, L.postD + 0.036, 0.008, 1, 2.5));
        const rFinial = 0.042;
        const finialGeo = makeLatheProfile([
            [0, 0],
            [rFinial, 0],
            [rFinial * 0.85, 0.025],
            [rFinial * 0.52, 0.055],
            [rFinial * 0.72, 0.088],
            [rFinial * 0.35, 0.125],
            [0, 0.145]
        ], lodSeg(12, 8));

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const px = sgn * L.postX;
            const pCap = markNamedPart(makeMesh(`post_cap_${tag}`, capGeo, matMetal));
            pCap.position.set(px, postTopY + 0.012, 0);
            const finial = makeMesh(`post_finial_${tag}`, finialGeo, matBrass);
            finial.position.set(px, postTopY + 0.026, 0);
            animGroup.add(pCap, finial);

            // Subtle front/back diagonal corner brackets
            for (const zSgn of [-1, 1]) {
                makeStrutBetween(
                    `cap_brace_${tag}_${zSgn > 0 ? 'f' : 'b'}`,
                    [px, railTopY - 0.12, zSgn * (L.postD * 0.44)],
                    [px, capY - 0.01, zSgn * (L.postD * 0.58)],
                    0.018, matTrim, { embed: 0.014, radialSeg: 6, parent: animGroup }
                );
            }
        }
        capGeo.dispose();
        finialGeo.dispose();
        topSocketY = capY + rCoping;

    } else {
        // lattice_crest: Open traditional kumiko wooden transom gallery + overhanging hinoki coping
        const crestTopY = L.fenceH - 0.032;
        const crestH = crestTopY - railTopY;
        const crestMidY = (crestTopY + railTopY) * 0.5;

        // Seamless top coping beam (w = 2.000m, flatAxes: ['x'])
        const crestBeam = markNamedPart(makeMesh(
            'lattice_coping_beam',
            makeRoundedBox(L.wallW, 0.064, L.postD + 0.06, 0.010, { segments: 1, smoothness: L.smoothness, flatAxes: ['x'] }),
            matTrim
        ));
        crestBeam.position.set(0, crestTopY, 0);
        animGroup.add(crestBeam);

        // Horizontal kumiko cross-bar (offset in Z by +0.012 vs verticals to prevent coplanar Z-fighting)
        const hBar = makeMesh('lattice_bar_h', makeRoundedBox(clearSpanW + 0.06, 0.026, 0.028, 0.005, 1, 2.5), matWood);
        hBar.position.set(0, crestMidY, 0.012);
        animGroup.add(hBar);

        const hBarBack = makeMesh('lattice_bar_h_back', makeRoundedBox(clearSpanW + 0.06, 0.026, 0.028, 0.005, 1, 2.5), matWood);
        hBarBack.position.set(0, crestMidY, -0.012);
        animGroup.add(hBarBack);

        // Vertical kumiko spindles
        const spindleCount = 7;
        const spindleGeo = makeRoundedBox(0.028, crestH + 0.02, 0.024, 0.005, 1, 2.5);
        for (let si = 0; si < spindleCount; si++) {
            const sx = -clearSpanW * 0.44 + (clearSpanW * 0.88) * (si / (spindleCount - 1));
            const sp = makeMesh(`lattice_spindle_${si + 1}`, spindleGeo, matWood);
            sp.position.set(sx, crestMidY, 0);
            animGroup.add(sp);
        }
        spindleGeo.dispose();

        // Decorative brass corner plates on posts
        const capPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW + 0.024, 0.026, L.postD + 0.08, 0.006, 1, 2.6));
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const plate = makeMesh(`lattice_post_cap_${tag}`, capPlateGeo, matBrass);
            plate.position.set(sgn * L.postX, crestTopY + 0.036, 0);
            animGroup.add(plate);
        }
        capPlateGeo.dispose();
        topSocketY = crestTopY + 0.032;
    }

    // 6. Hero Asymmetric Hanging Andon Post Lantern (mounted on left post +X = +0.88, +Z front)
    if (hasLantern) {
        const lx = L.postX;
        const armY = Math.min(railTopY - 0.02, L.fenceH - 0.34);
        const armOutZ = L.postD * 0.5 + 0.20;

        // Cantilevered iron bracket arm + diagonal support strut
        const armMesh = markNamedPart(makeMesh('lantern_bracket_arm', makeRoundedBox(0.032, 0.032, armOutZ + 0.04, 0.006, 1, 2.6), matMetal));
        armMesh.position.set(lx, armY, armOutZ * 0.5 + 0.01);
        animGroup.add(armMesh);

        makeStrutBetween(
            'lantern_bracket_brace',
            [lx, armY - 0.16, L.postD * 0.45],
            [lx, armY - 0.005, armOutZ - 0.04],
            0.014, matMetal, { embed: 0.016, radialSeg: 6, parent: animGroup }
        );

        const lanternZ = armOutZ - 0.02;
        const hookLink = makeMesh('lantern_hang_link', makeRoundedBox(0.020, 0.065, 0.020, 0.005, 1, 2.5), matBrass);
        hookLink.position.set(lx, armY - 0.042, lanternZ);
        animGroup.add(hookLink);

        const lanternCenterY = armY - 0.205;
        const lanW = 0.145;
        const lanH = 0.21;

        const lanCap = markNamedPart(makeMesh('lantern_roof_cap', bakeConvexEdgeHighlight(makeRoundedBox(lanW + 0.045, 0.038, lanW + 0.045, 0.008, 1, 2.5)), matTrim));
        lanCap.position.set(lx, lanternCenterY + lanH * 0.5 + 0.016, lanternZ);
        const lanBase = makeMesh('lantern_base_tray', bakeConvexEdgeHighlight(makeRoundedBox(lanW + 0.030, 0.030, lanW + 0.030, 0.008, 1, 2.5)), matTrim);
        lanBase.position.set(lx, lanternCenterY - lanH * 0.5 - 0.012, lanternZ);
        animGroup.add(lanCap, lanBase);

        // Glowing warm washi paper core (localized accent <= 10% surface area)
        const lanCore = markNamedPart(makeMesh('lantern_washi_core', makeRoundedBox(lanW - 0.016, lanH, lanW - 0.016, 0.008, 1, 2.5), matLantern, false));
        lanCore.position.set(lx, lanternCenterY, lanternZ);
        animGroup.add(lanCore);

        // 4 outer wooden frame mullions around washi core
        const mullionGeo = makeRoundedBox(0.020, lanH + 0.01, 0.020, 0.004, 1, 2.5);
        const mOff = lanW * 0.5 - 0.006;
        const mCoords = [[-mOff, -mOff], [mOff, -mOff], [-mOff, mOff], [mOff, mOff]];
        for (let mi = 0; mi < mCoords.length; mi++) {
            const mul = makeMesh(`lantern_mullion_${mi + 1}`, mullionGeo, matTrim);
            mul.position.set(lx + mCoords[mi][0], lanternCenterY, lanternZ + mCoords[mi][1]);
            animGroup.add(mul);
        }
        mullionGeo.dispose();
    }

    // 7. Standard 2m Modular Snap Sockets & Physics Collider
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('top_stack', animGroup, [0, topSocketY, 0], [0, 0, 0], { accepts: ['prop_small'] });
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