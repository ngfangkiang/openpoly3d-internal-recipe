// Asset: modular_fence_panel | Pack: boundary_fence | OpenPoly3D V1.0 Recipe
// Seamless 2.000m modular wrought-iron & stone plinth fence panel with configurable height, picket density, crest trim, and post lanterns.

export const meta = {
    id: 'modular_fence_panel',
    name: 'Modular Fence Panel',
    pack: 'boundary_fence',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'perimeter_barrier', 'tiling_fence'],
    sceneTags: ['fence', 'modular', 'boundary', 'wrought_iron', 'stone_plinth', 'perimeter'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'estate_iron', options: ['estate_iron', 'heritage_sandstone', 'industrial_slate', 'timber_ranch'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        fenceHeight: { type: 'number', group: 'proportion', default: 1.8, min: 1.3, max: 2.3, step: 0.1 },
        picketCount: { type: 'number', group: 'structure', default: 7, min: 5, max: 9, step: 2 },
        topTrimStyle: { type: 'select', group: 'structure', default: 'spear_finials', options: ['spear_finials', 'scroll_crest', 'flat_cap'] },
        hasPostLanterns: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Estate Iron Lanterns',
            values: { colorway: 'estate_iron', accentColor: '', fenceHeight: 1.8, picketCount: 7, topTrimStyle: 'spear_finials', hasPostLanterns: true, nightMode: false }
        },
        compact_min: {
            label: 'Low Ranch Barrier',
            values: { colorway: 'timber_ranch', accentColor: '', fenceHeight: 1.3, picketCount: 5, topTrimStyle: 'flat_cap', hasPostLanterns: false, nightMode: false }
        },
        grand_max: {
            label: 'Grand Heritage Crest',
            values: { colorway: 'heritage_sandstone', accentColor: '', fenceHeight: 2.3, picketCount: 9, topTrimStyle: 'scroll_crest', hasPostLanterns: true, nightMode: false }
        },
        night_or_state: {
            label: 'Lit Perimeter Night',
            values: { colorway: 'estate_iron', accentColor: '#FF9E2C', fenceHeight: 1.9, picketCount: 7, topTrimStyle: 'spear_finials', hasPostLanterns: true, nightMode: true }
        },
        alt_silhouette: {
            label: 'Industrial Scroll Fence',
            values: { colorway: 'industrial_slate', accentColor: '#00E5FF', fenceHeight: 2.0, picketCount: 9, topTrimStyle: 'scroll_crest', hasPostLanterns: false, nightMode: false }
        }
    },
    relatedAssets: ['modular_fence_gate', 'modular_fence_corner_post', 'modular_fence_damaged_panel', 'modular_fence_lantern_pillar'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['estate_iron', 'heritage_sandstone', 'industrial_slate', 'timber_ranch'], 'estate_iron');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const fenceHeight = clamp(options.fenceHeight, 1.3, 2.3, 1.8);
    const picketCount = clampInt(options.picketCount, 5, 9, 7);
    const topTrimStyle = pick(options.topTrimStyle, ['spear_finials', 'scroll_crest', 'flat_cap'], 'spear_finials');
    const hasPostLanterns = options.hasPostLanterns !== undefined ? Boolean(options.hasPostLanterns) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, fenceHeight, picketCount, topTrimStyle, hasPostLanterns, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        estate_iron: { stone: '#78808C', trim: '#59616E', iron: '#343B44', brass: '#D4A24C', glass: '#B8E4FA', glow: '#FF9E2C', plaqueBg: '#2F3640' },
        heritage_sandstone: { stone: '#C6AC84', trim: '#987E5A', iron: '#3A3E46', brass: '#DCAA4E', glass: '#C8ECFF', glow: '#FFB347', plaqueBg: '#4A3C2C' },
        industrial_slate: { stone: '#545C68', trim: '#3D444E', iron: '#2A3038', brass: '#9AA6B4', glass: '#8FD3F4', glow: '#00E5FF', plaqueBg: '#242930' },
        timber_ranch: { stone: '#8E623A', trim: '#6B4626', iron: '#383E46', brass: '#C89646', glass: '#CBE9F8', glow: '#FFA73B', plaqueBg: '#4E331B' }
    };
    const pal = PALETTES[colorway] || PALETTES.estate_iron;
    const glowHex = resolveHex(accentColor, pal.glow);
    const isTimber = colorway === 'timber_ranch';

    const L = strictLayout({
        panelW: 2.0,
        insetW: 1.992,
        fenceH: fenceHeight,
        plinthH: 0.36,
        plinthD: 0.26,
        dadoH: 0.10,
        copingH: 0.068,
        postW: 0.20,
        postD: 0.22,
        capW: 0.248,
        capD: 0.268,
        capH: 0.072,
        postX: 0.872,
        railD: 0.044,
        railH: 0.042,
        picketW: 0.026,
        picketD: 0.026,
        smoothness: roleProfile.smoothness || 2.45
    });

    const copingTopY = L.plinthH + L.copingH - 0.012;
    const postBaseY = copingTopY - 0.014;
    const postTopY = L.fenceH - (hasPostLanterns ? 0.28 : 0.14);
    const postH = Math.max(0.68, postTopY - postBaseY);
    const capY = postBaseY + postH + L.capH * 0.5 - 0.008;
    const capTopY = capY + L.capH * 0.5;
    const railSpanW = (L.postX - L.postW * 0.5) * 2 + 0.04;
    const botRailY = copingTopY + 0.14;
    const topRailY = postTopY - 0.14;
    const midRailY = botRailY + (topRailY - botRailY) * 0.48;
    const picketTopY = topTrimStyle === 'flat_cap' ? topRailY + 0.02 : topRailY + 0.14;
    const picketH = picketTopY - (copingTopY - 0.016);

    const matStone = makeMat('mat_fence_stone', isTimber ? 'wood_natural' : 'stone_mineral', {
        color: pal.stone,
        roughness: isTimber ? 0.74 : 0.88,
        metalness: 0.02,
        microTexture: true,
        microKind: isTimber ? 'wood' : 'stone',
        weathering: 'subtle',
        aoYRange: [0, L.fenceH]
    });
    const matTrim = makeMat('mat_fence_trim', 'secondary_trim', {
        color: pal.trim,
        roughness: isTimber ? 0.68 : 0.82,
        metalness: 0.04,
        microTexture: true,
        microKind: isTimber ? 'wood' : 'stone',
        aoYRange: [0, L.fenceH]
    });
    const matIron = makeMat('mat_fence_iron', 'metal_hardware', {
        color: pal.iron,
        roughness: 0.30,
        metalness: 0.56,
        hdrMetalness: 0.88,
        weathering: 'subtle'
    });
    const matBrass = makeMat('mat_fence_brass', 'metal_hardware', {
        color: pal.brass,
        roughness: 0.24,
        metalness: 0.58,
        hdrMetalness: 0.92
    });
    const matGlass = makeMat('mat_fence_glass', 'glass_clear', {
        color: pal.glass,
        roughness: 0.12,
        metalness: 0.10,
        transparent: true,
        opacity: 0.42,
        depthWrite: false,
        side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_fence_glow', 'emissive_core', {
        color: glowHex,
        roughness: 0.14,
        metalness: 0.05,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.65 : 0.22,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    const matPlaque = makeCanvasDecal('mat_fence_plaque', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = pal.plaqueBg;
        ctx.fillRect(4, 4, w - 8, h - 8);
        ctx.strokeStyle = pal.brass;
        ctx.lineWidth = 6;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = pal.brass;
        ctx.beginPath();
        ctx.arc(24, 24, 5, 0, Math.PI * 2);
        ctx.arc(w - 24, 24, 5, 0, Math.PI * 2);
        ctx.arc(24, h - 24, 5, 0, Math.PI * 2);
        ctx.arc(w - 24, h - 24, 5, 0, Math.PI * 2);
        ctx.fill();
        ctx.font = 'bold 34px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('SEC-02', w * 0.5, h * 0.48, w - 44);
        ctx.font = 'bold 16px sans-serif';
        ctx.fillStyle = '#E6EEF8';
        ctx.fillText('BOUNDARY', w * 0.5, h * 0.76, w - 52);
    }, { width: 256, height: 128, roughness: 0.42, metalness: 0.35, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.estate_iron;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_fence_stone) matByName.mat_fence_stone.color.set(p.stone);
        if (matByName.mat_fence_trim) matByName.mat_fence_trim.color.set(p.trim);
        if (matByName.mat_fence_iron) matByName.mat_fence_iron.color.set(p.iron);
        if (matByName.mat_fence_brass) matByName.mat_fence_brass.color.set(p.brass);
        if (matByName.mat_fence_glass) matByName.mat_fence_glass.color.set(p.glass);
        if (matByName.mat_fence_glow) {
            matByName.mat_fence_glow.color.set(g);
            setDayEmissive(matByName.mat_fence_glow, g, 0.22);
            setNightEmissive(matByName.mat_fence_glow, g, 1.65);
        }
    });

    // 1. Primary 2.000m Seamless Plinth Base & Stepped Trims
    const plinthBase = markNamedPart(makeMesh(
        'fence_plinth_base',
        makeRoundedBox(L.panelW, L.plinthH, L.plinthD, 0.014, { segments: 2, smoothness: L.smoothness, flatAxes: ['x'] }),
        matStone
    ));
    plinthBase.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinthBase);

    const plinthDado = markNamedPart(makeMesh(
        'fence_plinth_dado',
        makeRoundedBox(L.insetW, L.dadoH, L.plinthD + 0.044, 0.012, { segments: 2, smoothness: L.smoothness }),
        matTrim
    ));
    plinthDado.position.set(0, L.dadoH * 0.5, 0);
    animGroup.add(plinthDado);

    const plinthCoping = markNamedPart(makeMesh(
        'fence_plinth_coping',
        bakeConvexEdgeHighlight(makeRoundedBox(L.insetW, L.copingH, L.plinthD + 0.052, 0.014, { segments: 2, smoothness: L.smoothness })),
        matTrim
    ));
    plinthCoping.position.set(0, L.plinthH + L.copingH * 0.5 - 0.012, 0);
    animGroup.add(plinthCoping);

    // Deterministic chiseled ashlar relief blocks (front + back for 4-view polish, strictly inboard of x = ±0.75)
    const ashlarSpecs = [
        [-0.52, 0.22, L.plinthD * 0.5 + 0.004, 0.26, 0.11],
        [0.54, 0.21, L.plinthD * 0.5 + 0.004, 0.24, 0.10],
        [-0.46, 0.22, -(L.plinthD * 0.5 + 0.004), 0.28, 0.11],
        [0.48, 0.20, -(L.plinthD * 0.5 + 0.004), 0.22, 0.10]
    ];
    for (let i = 0; i < ashlarSpecs.length; i++) {
        const [ax, ay, az, aw, ah] = ashlarSpecs[i];
        const ashlar = makeMesh(`fence_ashlar_${i + 1}`, makeRoundedBox(aw, ah, 0.018, 0.006, 1, 2.4), matTrim);
        ashlar.position.set(ax, ay, az);
        animGroup.add(ashlar);
    }

    // Front identification plaque & back structural tie-plate
    const plaqueHost = markNamedPart(makeMesh(
        'fence_plaque_frame',
        bakeConvexEdgeHighlight(makeRoundedBox(0.26, 0.13, 0.022, 0.006, 1, 2.5)),
        matBrass
    ));
    plaqueHost.position.set(0, 0.22, L.plinthD * 0.5 + 0.006);
    animGroup.add(plaqueHost);
    mountSurfaceDecal('fence_plaque_decal', plaqueHost, matPlaque, [0.22, 0.105], {
        face: '+z',
        surfaceOffset: 0.0045,
        conformToSurface: 'auto'
    });

    const backPlate = makeMesh('fence_back_tieplate', bakeConvexEdgeHighlight(makeRoundedBox(0.22, 0.11, 0.018, 0.006, 1, 2.5)), matIron);
    backPlate.position.set(0, 0.22, -(L.plinthD * 0.5 + 0.005));
    animGroup.add(backPlate);

    // 2. End Piers, Capitals, & Lanterns / Stone Finials (strictly |x| <= 0.996m)
    const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW, postH, L.postD, 0.016, 2, L.smoothness));
    const postCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW + 0.024, 0.056, L.postD + 0.024, 0.010, 1, 2.5));
    const capGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.capW, L.capH, L.capD, 0.014, 2, L.smoothness));

    const finialGeo = makeLatheProfile([
        [0, 0.0],
        [0.072, 0.0],
        [0.072, 0.024],
        [0.054, 0.044],
        [0.030, 0.076],
        [0.044, 0.112],
        [0.036, 0.146],
        [0.014, 0.168],
        [0, 0.176]
    ], 12);

    const lanternBaseGeo = makeLatheProfile([
        [0, 0.0],
        [0.078, 0.0],
        [0.072, 0.024],
        [0.056, 0.044],
        [0, 0.044]
    ], 10);
    const lanternGlassGeo = makeRoundedBox(0.118, 0.152, 0.118, 0.014, 2, 2.4);
    const lanternCoreGeo = makeLatheProfile([
        [0, 0.0],
        [0.024, 0.008],
        [0.032, 0.042],
        [0.026, 0.078],
        [0.012, 0.098],
        [0, 0.106]
    ], 10);
    const lanternHoodGeo = makeLatheProfile([
        [0, 0.0],
        [0.098, 0.0],
        [0.088, 0.024],
        [0.042, 0.064],
        [0.018, 0.082],
        [0.024, 0.102],
        [0.010, 0.122],
        [0, 0.128]
    ], 8);
    const lanternStrutGeo = makeRoundedBox(0.014, 0.158, 0.014, 0.004, 1, 2.4);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const px = sgn * L.postX;

        const post = markNamedPart(makeMesh(`fence_post_${tag}`, postGeo, matStone));
        post.position.set(px, postBaseY + postH * 0.5, 0);
        animGroup.add(post);

        const collar = makeMesh(`fence_post_collar_${tag}`, postCollarGeo, matIron);
        collar.position.set(px, midRailY, 0);
        animGroup.add(collar);

        const cap = markNamedPart(makeMesh(`fence_post_cap_${tag}`, capGeo, matTrim));
        cap.position.set(px, capY, 0);
        animGroup.add(cap);

        if (hasPostLanterns) {
            const lBase = makeMesh(`fence_lantern_base_${tag}`, lanternBaseGeo, matIron);
            lBase.position.set(px, capTopY - 0.008, 0);
            animGroup.add(lBase);

            const glassCenterY = capTopY + 0.036 + 0.076;
            const lGlass = markNamedPart(makeMesh(`fence_lantern_glass_${tag}`, lanternGlassGeo, matGlass, false));
            lGlass.position.set(px, glassCenterY, 0);
            animGroup.add(lGlass);

            const lCore = markNamedPart(makeMesh(`fence_lantern_core_${tag}`, lanternCoreGeo, matGlow, false));
            lCore.position.set(px, capTopY + 0.052, 0);
            animGroup.add(lCore);

            const lHood = markNamedPart(makeMesh(`fence_lantern_hood_${tag}`, lanternHoodGeo, matIron));
            lHood.position.set(px, glassCenterY + 0.072, 0);
            animGroup.add(lHood);

            const cornerOffsets = [[-0.056, -0.056], [0.056, -0.056], [-0.056, 0.056], [0.056, 0.056]];
            for (let ci = 0; ci < cornerOffsets.length; ci++) {
                const strut = makeMesh(`fence_lantern_strut_${tag}_${ci + 1}`, lanternStrutGeo, matBrass);
                strut.position.set(px + cornerOffsets[ci][0], glassCenterY, cornerOffsets[ci][1]);
                animGroup.add(strut);
            }
        } else {
            const finial = markNamedPart(makeMesh(`fence_post_finial_${tag}`, finialGeo, matBrass));
            finial.position.set(px, capTopY - 0.008, 0);
            animGroup.add(finial);
        }
    }

    postGeo.dispose();
    postCollarGeo.dispose();
    capGeo.dispose();
    finialGeo.dispose();
    lanternBaseGeo.dispose();
    lanternGlassGeo.dispose();
    lanternCoreGeo.dispose();
    lanternHoodGeo.dispose();
    lanternStrutGeo.dispose();

    // 3. Horizontal Wrought-Iron Rails & Clamping Brackets
    const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(railSpanW, L.railH, L.railD, 0.008, 1, 2.5));
    const railDefs = [
        ['fence_rail_bot', botRailY],
        ['fence_rail_mid', midRailY],
        ['fence_rail_top', topRailY]
    ];
    for (const [rName, rY] of railDefs) {
        const rail = markNamedPart(makeMesh(rName, railGeo, matIron));
        rail.position.set(0, rY, 0);
        animGroup.add(rail);
    }
    railGeo.dispose();

    const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044, 0.068, 0.066, 0.008, 1, 2.5));
    const bracketX = L.postX - L.postW * 0.5 - 0.008;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        for (const [bTag, bY] of [['bot', botRailY], ['top', topRailY]]) {
            const brk = makeMesh(`fence_bracket_${bTag}_${tag}`, bracketGeo, matBrass);
            brk.position.set(sgn * bracketX, bY, 0);
            animGroup.add(brk);
        }
    }
    bracketGeo.dispose();

    // 4. Vertical Pickets, Forged Collars & Structural Top Trim Variants
    const innerSpan = (L.postX - L.postW * 0.5 - 0.09) * 2;
    const stepX = innerSpan / (picketCount - 1);
    const picketXs = [];
    for (let i = 0; i < picketCount; i++) {
        picketXs.push(-innerSpan * 0.5 + i * stepX);
    }

    const picketGeo = makeRoundedBox(L.picketW, picketH, L.picketD, 0.006, 1, 2.5);
    const picketCollarGeo = makeLatheProfile([
        [0, 0.0],
        [0.024, 0.0],
        [0.026, 0.014],
        [0.020, 0.028],
        [0.026, 0.042],
        [0.022, 0.052],
        [0, 0.052]
    ], 10);

    for (let i = 0; i < picketXs.length; i++) {
        const x = picketXs[i];
        const picket = makeMesh(`fence_picket_${i + 1}`, picketGeo, matIron);
        picket.position.set(x, copingTopY - 0.016 + picketH * 0.5, 0);
        animGroup.add(picket);

        const pCollar = makeMesh(`fence_picket_collar_${i + 1}`, picketCollarGeo, matBrass);
        pCollar.position.set(x, midRailY + L.railH * 0.5 + 0.004, 0);
        animGroup.add(pCollar);
    }
    picketGeo.dispose();
    picketCollarGeo.dispose();

    if (topTrimStyle === 'spear_finials') {
        const spearGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
            [0, 0.145],
            [0.036, 0.042],
            [0.022, 0.0],
            [-0.022, 0.0],
            [-0.036, 0.042]
        ], 0.022, 0.005, { axis: 'z', cornerRadius: 0.004 }));

        for (let i = 0; i < picketXs.length; i++) {
            const spear = makeMesh(`fence_spear_${i + 1}`, spearGeo, matBrass);
            spear.position.set(picketXs[i], picketTopY - 0.012, 0);
            animGroup.add(spear);
        }
        spearGeo.dispose();
    } else if (topTrimStyle === 'scroll_crest') {
        const bayW = stepX;
        const archPts = [
            [-bayW * 0.48, 0.0, 0],
            [-bayW * 0.34, 0.095, 0],
            [0, 0.138, 0],
            [bayW * 0.34, 0.095, 0],
            [bayW * 0.48, 0.0, 0]
        ];
        const scrollArchGeo = makeTaperedTube(archPts, 0.011, 14, 8, { profile: 'round', capEnds: true });
        for (let i = 0; i < picketXs.length - 1; i++) {
            const midX = (picketXs[i] + picketXs[i + 1]) * 0.5;
            const arch = makeMesh(`fence_scroll_arch_${i + 1}`, scrollArchGeo, matIron);
            arch.position.set(midX, topRailY + 0.012, 0);
            animGroup.add(arch);
        }
        scrollArchGeo.dispose();

        const crestRingGeo = new THREE.TorusGeometry(0.088, 0.014, 8, 18);
        const crestRing = markNamedPart(makeMesh('fence_crest_ring', crestRingGeo, matBrass));
        crestRing.position.set(0, topRailY + 0.125, 0);
        animGroup.add(crestRing);
        crestRingGeo.dispose();

        const crestBossGeo = makeLatheProfile([
            [0, -0.022],
            [0.032, -0.014],
            [0.038, 0.0],
            [0.032, 0.014],
            [0, 0.022]
        ], 10);
        const crestBoss = makeMesh('fence_crest_boss', crestBossGeo, matIron);
        crestBoss.rotation.x = Math.PI * 0.5;
        crestBoss.position.set(0, topRailY + 0.125, 0);
        animGroup.add(crestBoss);
        crestBossGeo.dispose();
    } else {
        const capRail = markNamedPart(makeMesh(
            'fence_top_cap_rail',
            bakeConvexEdgeHighlight(makeRoundedBox(railSpanW, 0.056, 0.076, 0.012, 2, 2.5)),
            matIron
        ));
        capRail.position.set(0, topRailY + 0.044, 0);
        animGroup.add(capRail);

        const rivetGeo = makeLatheProfile([
            [0, 0.0],
            [0.016, 0.0],
            [0.014, 0.010],
            [0, 0.014]
        ], 8);
        for (let i = 0; i < picketXs.length; i++) {
            const rivet = makeMesh(`fence_cap_rivet_${i + 1}`, rivetGeo, matBrass);
            rivet.position.set(picketXs[i], topRailY + 0.070, 0);
            animGroup.add(rivet);
        }
        rivetGeo.dispose();
    }

    // 5. Sockets & Analytical Collider
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall', 'modular_fence'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall', 'modular_fence'] });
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