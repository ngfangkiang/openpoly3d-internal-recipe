// Asset: fantasy_elven_fence | Pack: boundary_fence | OpenPoly3D V1.0 Recipe
// Blueprint: 2.000m locked elven boundary fence with moonstone posts, leaf-spear pickets, central filigree arch & variant crown trims.

export const meta = {
    id: 'fantasy_elven_fence',
    name: 'Fantasy Elven Fence',
    pack: 'boundary_fence',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'tiling_fence', 'elven_boundary'],
    sceneTags: ['fantasy', 'elven', 'fence', 'modular', 'boundary', 'garden', 'sylvan'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'sylvan_ivory', options: ['sylvan_ivory', 'moonlit_silver', 'autumn_grove'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        fenceHeight: { type: 'number', group: 'proportion', default: 1.55, min: 1.25, max: 1.85, step: 0.15 },
        picketCount: { type: 'integer', group: 'structure', default: 5, min: 3, max: 7, step: 1 },
        topTrimStyle: { type: 'select', group: 'structure', default: 'arch_filigree', options: ['arch_filigree', 'moon_lanterns', 'vine_trellis'] },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Sylvan Ivory Arch', values: { colorway: 'sylvan_ivory', accentColor: '', fenceHeight: 1.55, picketCount: 5, topTrimStyle: 'arch_filigree', nightMode: false } },
        compact_min: { label: 'Low Garden Rail', values: { colorway: 'sylvan_ivory', accentColor: '', fenceHeight: 1.25, picketCount: 3, topTrimStyle: 'arch_filigree', nightMode: false } },
        grand_max: { label: 'Grand Autumn Lanterns', values: { colorway: 'autumn_grove', accentColor: '', fenceHeight: 1.85, picketCount: 7, topTrimStyle: 'moon_lanterns', nightMode: false } },
        night_or_state: { label: 'Moonlit Silver Night', values: { colorway: 'moonlit_silver', accentColor: '#3CEBFF', fenceHeight: 1.55, picketCount: 5, topTrimStyle: 'moon_lanterns', nightMode: true } },
        alt_silhouette: { label: 'Living Vine Trellis', values: { colorway: 'sylvan_ivory', accentColor: '#72F59A', fenceHeight: 1.70, picketCount: 4, topTrimStyle: 'vine_trellis', nightMode: false } }
    },
    relatedAssets: ['fantasy_elven_arch_gate', 'fantasy_elven_lantern_post', 'fantasy_elven_gazebo', 'fantasy_elven_stone_bridge'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile, makeMat, makeMesh, makeStrutBetween,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile,
        makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['sylvan_ivory', 'moonlit_silver', 'autumn_grove'], 'sylvan_ivory');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const fenceHeight = clamp(options.fenceHeight, 1.25, 1.85, 1.55);
    const picketCount = clampInt(options.picketCount, 3, 7, 5);
    const topTrimStyle = pick(options.topTrimStyle, ['arch_filigree', 'moon_lanterns', 'vine_trellis'], 'arch_filigree');
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, fenceHeight, picketCount, topTrimStyle, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        sylvan_ivory: {
            stone: '#E5E1D6', trim: '#C6C0B0', wood: '#54735D',
            metal: '#D8B25C', leaf: '#4D9652', crystal: '#3CEBFF', glass: '#B5EEFF'
        },
        moonlit_silver: {
            stone: '#CBD3DF', trim: '#8F9CB0', wood: '#43516E',
            metal: '#C8D4E3', leaf: '#478C7A', crystal: '#B86BFF', glass: '#C9C4FF'
        },
        autumn_grove: {
            stone: '#D8C2A2', trim: '#AD926F', wood: '#6E452B',
            metal: '#C98F47', leaf: '#D47B36', crystal: '#FF9E2C', glass: '#FFE0A6'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.sylvan_ivory;
    const crystalHex = resolveHex(accentColor, pal.crystal);

    const postBaseH = 0.30;
    const postCapH = 0.085;
    const postTopY = fenceHeight - 0.18;
    const L = strictLayout({
        spanW: 2.0,
        fenceH: fenceHeight,
        plinthH: 0.24,
        plinthCapH: 0.055,
        plinthD: 0.28,
        postX: 0.905,
        postBaseW: 0.184,
        postBaseH,
        postBaseD: 0.30,
        postShaftW: 0.146,
        postShaftD: 0.156,
        postShaftH: postTopY - postBaseH - postCapH + 0.02,
        postCapW: 0.176,
        postCapH,
        postCapD: 0.186,
        postTopY,
        railBotY: 0.40,
        railMidY: 0.40 + (postTopY - 0.56) * 0.46,
        railTopY: postTopY - 0.16,
        railH: 0.056,
        railD: 0.064,
        picketSpanX: 1.32,
        picketTopY: postTopY - 0.02,
        rPicket: 0.017,
        rGem: 0.048,
        rLantern: 0.068,
        smooth: clamp(roleProfile.smoothness, 2.2, 2.6, 2.4)
    });

    const matStone = makeMat('mat_elven_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.86, metalness: 0.02, aoYRange: [0, L.fenceH]
    });
    const matTrim = makeMat('mat_elven_trim', 'stone_mineral', {
        color: pal.trim, roughness: 0.82, metalness: 0.04, aoYRange: [0, L.fenceH]
    });
    const matWood = makeMat('mat_elven_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.72, metalness: 0.03, microKind: 'bark'
    });
    const matMetal = makeMat('mat_elven_filigree', 'metal_hardware', {
        color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88
    });
    const matLeaf = makeMat('mat_elven_leaf', 'cloth_accent', {
        color: pal.leaf, roughness: 0.48, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matCrystal = makeMat('mat_elven_crystal', 'emissive_core', {
        color: crystalHex, roughness: 0.12, metalness: 0.14,
        emissive: crystalHex, emissiveIntensity: nightMode ? 1.55 : 0.30,
        dayEmissive: crystalHex, dayEmissiveIntensity: 0.30,
        nightEmissive: crystalHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });
    const matGlass = makeMat('mat_elven_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.10, metalness: 0.10,
        transparent: true, opacity: 0.42, depthWrite: false
    });

    const decalCrest = makeCanvasDecal('decal_elven_crest', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'elven_filigree', {
            bgColor: pal.trim, primaryColor: pal.metal, accentColor: crystalHex, transparentBg: true
        });
    }, { width: 256, height: 128, roughness: 0.34, metalness: 0.45 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.sylvan_ivory;
        const cHex = rHex(applied.accentColor, p.crystal);
        if (matByName.mat_elven_stone) matByName.mat_elven_stone.color.set(p.stone);
        if (matByName.mat_elven_trim) matByName.mat_elven_trim.color.set(p.trim);
        if (matByName.mat_elven_wood) matByName.mat_elven_wood.color.set(p.wood);
        if (matByName.mat_elven_filigree) matByName.mat_elven_filigree.color.set(p.metal);
        if (matByName.mat_elven_leaf) matByName.mat_elven_leaf.color.set(p.leaf);
        if (matByName.mat_elven_glass) matByName.mat_elven_glass.color.set(p.glass);
        if (matByName.mat_elven_crystal) {
            matByName.mat_elven_crystal.color.set(cHex);
            setDayEmissive(matByName.mat_elven_crystal, cHex, 0.30);
            setNightEmissive(matByName.mat_elven_crystal, cHex, 1.55);
        }
    });

    const plinthMain = markNamedPart(makeMesh(
        'fence_plinth_base',
        makeRoundedBox(L.spanW, L.plinthH, L.plinthD, 0.014, { segments: 2, smoothness: L.smooth, flatAxes: ['x'] }),
        matStone
    ));
    plinthMain.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinthMain);

    const plinthCap = markNamedPart(makeMesh(
        'fence_plinth_cap',
        makeRoundedBox(L.spanW, L.plinthCapH, L.plinthD - 0.06, 0.012, { segments: 2, smoothness: L.smooth, flatAxes: ['x'] }),
        matTrim
    ));
    plinthCap.position.set(0, L.plinthH + L.plinthCapH * 0.5, 0);
    animGroup.add(plinthCap);

    const plinthTablet = markNamedPart(makeMesh(
        'fence_plinth_tablet',
        bakeConvexEdgeHighlight(makeRoundedBox(0.42, 0.15, L.plinthD + 0.024, 0.012, 2, L.smooth)),
        matTrim
    ));
    plinthTablet.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinthTablet);

    mountSurfaceDecal('decal_crest_front', plinthTablet, decalCrest, [0.34, 0.11], {
        face: '+z', shape: 'rect', surfaceOffset: 0.0045, conformToSurface: 'auto'
    });
    mountSurfaceDecal('decal_crest_back', plinthTablet, decalCrest, [0.34, 0.11], {
        face: '-z', shape: 'rect', surfaceOffset: 0.0045, conformToSurface: 'auto'
    });

    const ashlarGeo = makeRoundedBox(0.18, 0.085, 0.018, 0.006, 1, L.smooth);
    const ashlarSpecs = [
        [-0.56, 0.12, L.plinthD * 0.5 + 0.004],
        [0.54, 0.10, L.plinthD * 0.5 + 0.004],
        [-0.52, 0.11, -L.plinthD * 0.5 - 0.004],
        [0.58, 0.13, -L.plinthD * 0.5 - 0.004]
    ];
    for (let i = 0; i < ashlarSpecs.length; i++) {
        const st = makeMesh(`plinth_ashlar_${i + 1}`, ashlarGeo, matTrim);
        st.position.set(ashlarSpecs[i][0], ashlarSpecs[i][1], ashlarSpecs[i][2]);
        animGroup.add(st);
    }
    ashlarGeo.dispose();

    const railBot = markNamedPart(makeMesh(
        'fence_rail_bottom',
        makeRoundedBox(L.spanW, L.railH, L.railD, 0.012, { segments: 2, smoothness: L.smooth, flatAxes: ['x'] }),
        matWood
    ));
    railBot.position.set(0, L.railBotY, 0);
    animGroup.add(railBot);

    const railTop = markNamedPart(makeMesh(
        'fence_rail_top',
        makeRoundedBox(L.spanW, L.railH, L.railD, 0.012, { segments: 2, smoothness: L.smooth, flatAxes: ['x'] }),
        matWood
    ));
    railTop.position.set(0, L.railTopY, 0);
    animGroup.add(railTop);

    const railMid = markNamedPart(makeMesh(
        'fence_rail_mid_filigree',
        bakeConvexEdgeHighlight(makeRoundedBox(L.postX * 2 - L.postShaftW + 0.02, 0.034, 0.044, 0.008, 2, L.smooth)),
        matMetal
    ));
    railMid.position.set(0, L.railMidY, 0);
    animGroup.add(railMid);

    const postShaftGeo = makeRoundedBox(L.postShaftW, L.postShaftH, L.postShaftD, 0.018, { segments: 2, smoothness: L.smooth, taper: 0.90 });
    const postFluteGeo = makeRecessedPanel(0.082, L.postShaftH * 0.72, 0.026, 0.015, 0.012, 0.004);
    const finialBudGeo = makeLatheProfile([
        [0, 0], [0.056, 0.008], [0.064, 0.042], [0.046, 0.095],
        [0.026, 0.145], [0.010, 0.175], [0, 0.195]
    ], 12, null, 38);
    const rivetGeo = new THREE.SphereGeometry(0.014, 8, 6);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const px = sgn * L.postX;

        const pBase = markNamedPart(makeMesh(
            `post_base_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(L.postBaseW, L.postBaseH, L.postBaseD, 0.014, 2, L.smooth)),
            matTrim
        ));
        pBase.position.set(px, L.postBaseH * 0.5, 0);
        animGroup.add(pBase);

        const pShaft = markNamedPart(makeMesh(`post_shaft_${tag}`, postShaftGeo, matStone));
        pShaft.position.set(px, L.postBaseH - 0.01 + L.postShaftH * 0.5, 0);
        animGroup.add(pShaft);

        const fluteY = L.postBaseH + L.postShaftH * 0.5;
        const fluteF = makeMesh(`post_flute_front_${tag}`, postFluteGeo, matTrim);
        fluteF.position.set(px, fluteY, L.postShaftD * 0.5 + 0.007);
        const fluteB = makeMesh(`post_flute_back_${tag}`, postFluteGeo, matTrim);
        fluteB.position.set(px, fluteY, -(L.postShaftD * 0.5 + 0.007));
        fluteB.rotation.y = Math.PI;
        animGroup.add(fluteF, fluteB);

        const pCap = markNamedPart(makeMesh(
            `post_capital_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(L.postCapW, L.postCapH, L.postCapD, 0.014, 2, L.smooth)),
            matMetal
        ));
        pCap.position.set(px, L.postTopY - L.postCapH * 0.5, 0);
        animGroup.add(pCap);

        const pCrownStone = makeMesh(
            `post_crown_collar_${tag}`,
            makeRoundedBox(L.postCapW - 0.028, 0.038, L.postCapD - 0.028, 0.010, 2, L.smooth),
            matStone
        );
        pCrownStone.position.set(px, L.postTopY + 0.016, 0);
        animGroup.add(pCrownStone);

        for (const [ryIdx, ry] of [[1, L.railBotY], [2, L.railTopY]]) {
            const collar = makeMesh(`rail_collar_${tag}_${ryIdx}`, makeRoundedBox(0.055, L.railH + 0.022, L.railD + 0.026, 0.008, 1, L.smooth), matMetal);
            collar.position.set(px - sgn * (L.postShaftW * 0.5 + 0.018), ry, 0);
            animGroup.add(collar);

            for (const zSgn of [-1, 1]) {
                const riv = makeMesh(`rail_rivet_${tag}_${ryIdx}_${zSgn > 0 ? 'f' : 'b'}`, rivetGeo, matMetal);
                riv.position.set(px - sgn * (L.postShaftW * 0.5 + 0.018), ry, zSgn * (L.railD * 0.5 + 0.012));
                animGroup.add(riv);
            }
        }

        if (topTrimStyle === 'moon_lanterns') {
            const baseY = L.postTopY + 0.032;
            const lanternH = 0.21;
            const lBase = markNamedPart(makeMesh(
                `lantern_base_${tag}`,
                makeLatheProfile([[0, 0], [0.062, 0.006], [0.054, 0.032], [0, 0.036]], 8, null, 35),
                matMetal
            ));
            lBase.position.set(px, baseY, 0);
            animGroup.add(lBase);

            const lGlass = makeMesh(
                `lantern_glass_${tag}`,
                makeLatheProfile([[0, 0.028], [0.048, 0.032], [0.056, lanternH * 0.65], [0.044, lanternH], [0, lanternH + 0.004]], 8, null, 35),
                matGlass, false
            );
            lGlass.position.set(px, baseY, 0);
            animGroup.add(lGlass);

            const lCore = markNamedPart(makeMesh(
                `lantern_crystal_${tag}`,
                makeFaceted(new THREE.OctahedronGeometry(0.034, 0)),
                matCrystal, false
            ));
            lCore.scale.set(0.85, 1.45, 0.85);
            lCore.position.set(px, baseY + lanternH * 0.52, 0);
            animGroup.add(lCore);

            for (let ri = 0; ri < 4; ri++) {
                const ang = (ri * Math.PI * 0.5) + Math.PI * 0.25;
                const pA = [px + Math.cos(ang) * 0.054, baseY + 0.026, Math.sin(ang) * 0.054];
                const pB = [px + Math.cos(ang) * 0.048, baseY + lanternH + 0.008, Math.sin(ang) * 0.048];
                makeStrutBetween(`lantern_rib_${tag}_${ri + 1}`, pA, pB, 0.008, matMetal, { embed: 0.01, radialSeg: 6, parent: animGroup });
            }

            const lRoof = markNamedPart(makeMesh(
                `lantern_roof_${tag}`,
                makeLatheProfile([
                    [0, 0], [L.rLantern + 0.012, 0.006], [L.rLantern * 0.72, 0.044],
                    [0.026, 0.095], [0.008, 0.135], [0, 0.155]
                ], 8, null, 38),
                matMetal
            ));
            lRoof.position.set(px, baseY + lanternH - 0.006, 0);
            animGroup.add(lRoof);
        } else {
            const finial = markNamedPart(makeMesh(`post_finial_${tag}`, finialBudGeo, matMetal));
            finial.position.set(px, L.postTopY + 0.03, 0);
            animGroup.add(finial);
        }
    }
    postShaftGeo.dispose();
    postFluteGeo.dispose();
    finialBudGeo.dispose();
    rivetGeo.dispose();

    const picketShaftLen = L.picketTopY - L.plinthH - 0.04;
    const picketShaftGeo = makeLatheProfile([
        [0, 0], [L.rPicket * 1.18, 0.015], [L.rPicket, picketShaftLen * 0.45],
        [L.rPicket * 1.32, picketShaftLen * 0.52], [L.rPicket * 0.92, picketShaftLen * 0.96],
        [0, picketShaftLen]
    ], 10, null, 40);

    const spearLeafPts = [
        [0, 0], [0.034, 0.042], [0.028, 0.105], [0, 0.175], [-0.028, 0.105], [-0.034, 0.042]
    ];
    const picketTipGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(spearLeafPts, 0.022, 0.006, { axis: 'z', cornerRadius: 0.005 }));
    const picketRingGeo = new THREE.TorusGeometry(L.rPicket * 1.45, 0.008, 6, 12);

    for (let i = 0; i < picketCount; i++) {
        const u = picketCount === 1 ? 0.5 : i / (picketCount - 1);
        const px = (u - 0.5) * L.picketSpanX;
        const archLift = Math.sin(u * Math.PI) * 0.095;

        const pShaft = markNamedPart(makeMesh(`picket_shaft_${i + 1}`, picketShaftGeo, matMetal));
        pShaft.position.set(px, L.plinthH + 0.03 + archLift * 0.35, 0);
        animGroup.add(pShaft);

        const pTip = makeMesh(`picket_leaf_tip_${i + 1}`, picketTipGeo, matMetal);
        pTip.position.set(px, L.plinthH + 0.03 + archLift * 0.35 + picketShaftLen - 0.012, 0);
        animGroup.add(pTip);

        const pRing = makeMesh(`picket_collar_${i + 1}`, picketRingGeo, matWood);
        pRing.rotation.x = Math.PI * 0.5;
        pRing.position.set(px, L.railMidY, 0);
        animGroup.add(pRing);
    }
    picketShaftGeo.dispose();
    picketTipGeo.dispose();
    picketRingGeo.dispose();

    const archOuterPts = [
        [-0.36, 0.0], [-0.30, 0.13], [-0.17, 0.24], [0.0, 0.31],
        [0.17, 0.24], [0.30, 0.13], [0.36, 0.0],
        [0.29, 0.0], [0.23, 0.10], [0.13, 0.18], [0.0, 0.23],
        [-0.13, 0.18], [-0.23, 0.10], [-0.29, 0.0]
    ];
    const archGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(archOuterPts, 0.044, 0.008, { axis: 'z', cornerRadius: 0.008 }));
    const centerArch = markNamedPart(makeMesh('elven_center_arch', archGeo, matMetal));
    centerArch.position.set(0, L.railTopY + 0.015, 0);
    animGroup.add(centerArch);
    archGeo.dispose();

    const gemBezelGeo = new THREE.TorusGeometry(L.rGem + 0.014, 0.012, 8, 16);
    const gemBezel = markNamedPart(makeMesh('elven_gem_bezel', gemBezelGeo, matMetal));
    gemBezel.position.set(0, L.railTopY + 0.145, 0);
    animGroup.add(gemBezel);
    gemBezelGeo.dispose();

    const centerGem = markNamedPart(makeMesh(
        'elven_center_crystal',
        makeFaceted(new THREE.OctahedronGeometry(L.rGem, 0)),
        matCrystal, false
    ));
    centerGem.scale.set(0.86, 1.28, 0.68);
    centerGem.position.set(0, L.railTopY + 0.145, 0);
    animGroup.add(centerGem);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const scrollPts = [
            [sgn * (L.postX - 0.06), L.railBotY + 0.04, 0],
            [sgn * (L.postX - 0.16), L.railBotY + 0.13, 0],
            [sgn * (L.postX - 0.11), L.railMidY - 0.05, 0],
            [sgn * (L.postX - 0.22), L.railMidY - 0.01, 0]
        ];
        const scrollMesh = makeMesh(
            `filigree_scroll_${tag}`,
            makeTaperedTube(scrollPts, [0.014, 0.012, 0.011, 0.009], 12, 8),
            matMetal
        );
        animGroup.add(scrollMesh);

        if (topTrimStyle === 'arch_filigree') {
            const wingPts = [
                [sgn * (L.postX - 0.04), L.postTopY - 0.04, 0],
                [sgn * 0.66, L.railTopY + 0.14, 0],
                [sgn * 0.46, L.railTopY + 0.19, 0],
                [sgn * 0.31, L.railTopY + 0.12, 0]
            ];
            const wingArc = markNamedPart(makeMesh(
                `crest_wing_arc_${tag}`,
                makeTaperedTube(wingPts, [0.016, 0.014, 0.012, 0.010], 14, 8),
                matMetal
            ));
            animGroup.add(wingArc);
        }
    }

    if (topTrimStyle === 'vine_trellis') {
        const vinePts = [
            [-L.postX + 0.05, L.plinthH + 0.08, 0.062],
            [-0.78, L.railBotY + 0.18, 0.055],
            [-0.56, L.railMidY + 0.12, -0.042],
            [-0.28, L.railTopY + 0.04, 0.044],
            [0.08, L.railTopY + 0.14, -0.036],
            [0.44, L.railTopY + 0.03, 0.048],
            [0.74, L.railMidY + 0.18, 0.052]
        ];
        const mainVine = markNamedPart(makeMesh(
            'elven_living_vine',
            makeTaperedTube(vinePts, [0.022, 0.019, 0.017, 0.015, 0.014, 0.012, 0.009], 20, 8),
            matWood
        ));
        animGroup.add(mainVine);

        const leafPts = [[0, 0], [0.036, 0.028], [0.028, 0.074], [0, 0.105], [-0.028, 0.074], [-0.036, 0.028]];
        const leafGeo = makeBeveledExtrude(leafPts, 0.010, 0.003, { axis: 'z', cornerRadius: 0.004 });
        const blossomGeo = makeFaceted(new THREE.OctahedronGeometry(0.022, 0));

        const leafAnchors = [
            [-0.76, L.railBotY + 0.22, 0.068, 0.35],
            [-0.54, L.railMidY + 0.14, -0.052, -0.42],
            [-0.32, L.railTopY + 0.06, 0.056, 0.25],
            [0.14, L.railTopY + 0.16, -0.048, -0.30],
            [0.46, L.railTopY + 0.05, 0.058, 0.45],
            [0.70, L.railMidY + 0.20, 0.062, -0.25]
        ];
        for (let li = 0; li < leafAnchors.length; li++) {
            const [lx, ly, lz, rz] = leafAnchors[li];
            const leaf = makeMesh(`vine_leaf_${li + 1}`, leafGeo, matLeaf);
            leaf.position.set(lx, ly, lz);
            leaf.rotation.set((rand() - 0.5) * 0.22, (rand() - 0.5) * 0.35, rz + (rand() - 0.5) * 0.15);
            animGroup.add(leaf);
        }

        const blossomCoords = [[-0.28, L.railTopY + 0.07, 0.058], [0.46, L.railTopY + 0.06, 0.062]];
        for (let bi = 0; bi < blossomCoords.length; bi++) {
            const bl = makeMesh(`vine_blossom_${bi + 1}`, blossomGeo, matCrystal, false);
            bl.position.set(blossomCoords[bi][0], blossomCoords[bi][1], blossomCoords[bi][2]);
            animGroup.add(bl);
        }
        leafGeo.dispose();
        blossomGeo.dispose();
    }

    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addAutoCollider(animGroup, { name: 'col_fence_main', type: 'box', parentNode: animGroup, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}