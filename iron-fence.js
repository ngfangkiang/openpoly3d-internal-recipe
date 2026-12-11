// Asset: iron_fence | Pack: boundary_fence | OpenPoly3D V1.0 Recipe
// 2.000m modular wrought-iron estate fence with continuous stone plinth, fluted piers, sculpted finials, scrollwork frieze, and optional pillar lantern.
// Grid-locked 2.0m seamless tiling (flatAxes: ['x']), shared aoYRange continuity, and 4-view studio detail.

export const meta = {
    id: 'iron_fence',
    name: 'Wrought Iron Fence',
    pack: 'boundary_fence',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'perimeter_barrier', 'tiling_fence', 'night_lantern'],
    sceneTags: ['fence', 'iron', 'wrought_iron', 'boundary', 'modular', 'estate', 'victorian', 'stone_plinth'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'victorian_black', options: ['victorian_black', 'estate_bronze', 'weathered_verdigris'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        fenceHeight: { type: 'number', group: 'proportion', default: 1.9, min: 1.5, max: 2.4, step: 0.1 },
        picketCount: { type: 'number', group: 'structure', default: 9, min: 7, max: 11, step: 2 },
        topTrimStyle: { type: 'select', group: 'structure', default: 'spearhead', options: ['spearhead', 'fleur_crest', 'barbed_scroll'] },
        hasLanternPost: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Victorian Estate', values: { colorway: 'victorian_black', accentColor: '', fenceHeight: 1.9, picketCount: 9, topTrimStyle: 'spearhead', hasLanternPost: true, nightMode: false } },
        compact_min: { label: 'Low Garden Rail', values: { colorway: 'victorian_black', accentColor: '', fenceHeight: 1.5, picketCount: 7, topTrimStyle: 'spearhead', hasLanternPost: false, nightMode: false } },
        grand_max: { label: 'Grand Manor Fence', values: { colorway: 'estate_bronze', accentColor: '', fenceHeight: 2.4, picketCount: 11, topTrimStyle: 'fleur_crest', hasLanternPost: true, nightMode: false } },
        night_or_state: { label: 'Gaslight Night', values: { colorway: 'victorian_black', accentColor: '#FF9E2C', fenceHeight: 2.0, picketCount: 9, topTrimStyle: 'fleur_crest', hasLanternPost: true, nightMode: true } },
        alt_silhouette: { label: 'Verdigris Spiked', values: { colorway: 'weathered_verdigris', accentColor: '#4CE0B3', fenceHeight: 2.2, picketCount: 9, topTrimStyle: 'barbed_scroll', hasLanternPost: false, nightMode: false } }
    },
    relatedAssets: ['iron_estate_gate', 'iron_fence_corner_pillar', 'stone_garden_lamp_post', 'ornate_park_bench'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeLatheProfile,
        makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['victorian_black', 'estate_bronze', 'weathered_verdigris'], 'victorian_black');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const fenceHeight = clamp(options.fenceHeight, 1.5, 2.4, 1.9);
    const rawPickets = clampInt(options.picketCount, 7, 11, 9);
    const picketCount = rawPickets % 2 === 0 ? rawPickets + 1 : rawPickets;
    const topTrimStyle = pick(options.topTrimStyle, ['spearhead', 'fleur_crest', 'barbed_scroll'], 'spearhead');
    const hasLanternPost = options.hasLanternPost !== undefined ? Boolean(options.hasLanternPost) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, fenceHeight, picketCount, topTrimStyle, hasLanternPost, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        victorian_black: {
            stone: '#7A828E', trim: '#565E6A', iron: '#2B313A',
            brass: '#D4A24C', glass: '#BFE4F7', glow: '#FF9E2C'
        },
        estate_bronze: {
            stone: '#B9A68B', trim: '#84725A', iron: '#3B3028',
            brass: '#DFB15B', glass: '#CBE9F8', glow: '#FFB347'
        },
        weathered_verdigris: {
            stone: '#6B7774', trim: '#4B5754', iron: '#334A47',
            brass: '#78B6A4', glass: '#A7E6DB', glow: '#4CE0B3'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.victorian_black;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        tileW: 2.0,
        fenceH: fenceHeight,
        plinthH: 0.34,
        plinthD: 0.28,
        copingH: 0.065,
        copingD: 0.32,
        postX: 0.855,
        postW: 0.24,
        postD: 0.24,
        postCapW: 0.276,
        postCapD: 0.276,
        postCapH: 0.068,
        postTopY: fenceHeight - 0.08,
        spanHalfX: 0.745,
        railThickZ: 0.044,
        railH: 0.046,
        railBotY: 0.48,
        railTopY: fenceHeight - 0.26,
        railFriezeY: fenceHeight - 0.44,
        picketW: 0.024,
        picketD: 0.024,
        rFinial: 0.026,
        finialH: 0.17,
        lanternH: 0.34,
        lanternW: 0.16,
        picketCount,
        hasLanternPost
    });

    const aoMaxY = L.fenceH + (hasLanternPost ? L.lanternH + 0.12 : 0.16);
    const matStone = makeMat('mat_fence_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.02,
        microTexture: true, microKind: 'stone', aoYRange: [0, aoMaxY]
    });
    const matTrim = makeMat('mat_fence_trim', 'stone_mineral', {
        color: pal.trim, roughness: 0.84, metalness: 0.04,
        microTexture: true, microKind: 'stone', aoYRange: [0, aoMaxY]
    });
    const matIron = makeMat('mat_fence_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.34, metalness: 0.56, hdrMetalness: 0.88,
        microTexture: true, microKind: 'metal', weathering: roleProfile.weatheringPreset
    });
    const matBrass = makeMat('mat_fence_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.25, metalness: 0.58, hdrMetalness: 0.90
    });
    const matGlass = makeMat('mat_fence_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.12, metalness: 0.12,
        transparent: true, opacity: 0.46, depthWrite: false
    });
    const matGlow = makeMat('mat_fence_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.04,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.25,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    const decalPlaqueMat = makeCanvasDecal('mat_fence_plaque', (ctx, w, h) => {
        ctx.fillStyle = '#2B313A';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 10;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.lineWidth = 3;
        ctx.strokeRect(22, 22, w - 44, h - 44);
        ctx.fillStyle = '#D4A24C';
        ctx.font = 'bold 34px Georgia, serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('EST. 1894', w * 0.5, h * 0.42, w - 56);
        ctx.font = '600 20px sans-serif';
        ctx.fillStyle = '#E5CFA0';
        ctx.fillText('MANOR BOUNDARY', w * 0.5, h * 0.72, w - 56);
    }, { width: 256, height: 128, roughness: 0.36, metalness: 0.48, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.victorian_black;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_fence_stone) matByName.mat_fence_stone.color.set(p.stone);
        if (matByName.mat_fence_trim) matByName.mat_fence_trim.color.set(p.trim);
        if (matByName.mat_fence_iron) matByName.mat_fence_iron.color.set(p.iron);
        if (matByName.mat_fence_brass) matByName.mat_fence_brass.color.set(p.brass);
        if (matByName.mat_fence_glass) matByName.mat_fence_glass.color.set(p.glass);
        if (matByName.mat_fence_glow) {
            matByName.mat_fence_glow.color.set(g);
            setDayEmissive(matByName.mat_fence_glow, g, 0.25);
            setNightEmissive(matByName.mat_fence_glow, g, 1.65);
        }
    });

    // 1. Continuous 2.000m Stone Plinth & Coping (flatAxes: ['x'] for seamless modular tiling)
    const plinthGeo = makeRoundedBox(L.tileW, L.plinthH, L.plinthD, 0.012, { segments: 2, smoothness: 2.5, flatAxes: ['x'] });
    const plinthMesh = markNamedPart(makeMesh('fence_stone_plinth', plinthGeo, matStone));
    plinthMesh.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinthMesh);

    const copingGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.tileW - 0.006, L.copingH, L.copingD, 0.012, { segments: 2, smoothness: 2.5, flatAxes: ['x'] }));
    const copingMesh = markNamedPart(makeMesh('fence_stone_coping', copingGeo, matTrim));
    copingMesh.position.set(0, L.plinthH + L.copingH * 0.5, 0);
    animGroup.add(copingMesh);

    const ashlarSpecs = [
        [-0.46, 0.17, L.plinthD * 0.5 + 0.006, 0.26, 0.13],
        [0.32, 0.15, L.plinthD * 0.5 + 0.006, 0.30, 0.12],
        [-0.28, 0.16, -L.plinthD * 0.5 - 0.006, 0.28, 0.12],
        [0.48, 0.18, -L.plinthD * 0.5 - 0.006, 0.24, 0.13]
    ];
    for (let i = 0; i < ashlarSpecs.length; i++) {
        const [ax, ay, az, aw, ah] = ashlarSpecs[i];
        const block = makeMesh(`plinth_ashlar_${i + 1}`, makeRoundedBox(aw, ah, 0.018, 0.005, 1, 2.4), matTrim);
        block.position.set(ax, ay, az);
        animGroup.add(block);
    }

    // 2. Twin Corner Stone Pillars (inset strictly within |x| <= 0.996m to prevent inter-tile Z-fighting)
    const pillarBaseY = L.plinthH + L.copingH;
    const pillarShaftH = L.postTopY - pillarBaseY - L.postCapH;
    const pillarShaftGeo = makeRoundedBox(L.postW, pillarShaftH, L.postD, 0.014, 2, 2.5);
    const pillarBaseCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW + 0.024, 0.075, L.postD + 0.024, 0.010, 2, 2.5));
    const pillarNeckGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW + 0.018, 0.052, L.postD + 0.018, 0.008, 2, 2.5));
    const pillarCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postCapW, L.postCapH, L.postCapD, 0.012, 2, 2.5));

    let rightPillarShaft = null;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const px = sgn * L.postX;

        const baseCollar = makeMesh(`pillar_base_${tag}`, pillarBaseCollarGeo, matTrim);
        baseCollar.position.set(px, pillarBaseY + 0.032, 0);
        animGroup.add(baseCollar);

        const shaft = markNamedPart(makeMesh(`pillar_shaft_${tag}`, pillarShaftGeo, matStone));
        shaft.position.set(px, pillarBaseY + pillarShaftH * 0.5, 0);
        animGroup.add(shaft);
        if (sgn < 0) rightPillarShaft = shaft;

        const neck = makeMesh(`pillar_neck_${tag}`, pillarNeckGeo, matTrim);
        neck.position.set(px, L.postTopY - L.postCapH - 0.022, 0);
        animGroup.add(neck);

        const cap = markNamedPart(makeMesh(`pillar_cap_${tag}`, pillarCapGeo, matTrim));
        cap.position.set(px, L.postTopY - L.postCapH * 0.5, 0);
        animGroup.add(cap);

        // Side iron anchor brackets tying horizontal rails into pillars
        for (const [bi, by] of [[1, L.railBotY], [2, L.railFriezeY], [3, L.railTopY]]) {
            const bracket = makeMesh(`rail_bracket_${tag}_${bi}`, makeRoundedBox(0.045, 0.068, 0.064, 0.008, 1, 2.6), matIron);
            bracket.position.set(px - sgn * (L.postW * 0.5 + 0.008), by, 0);
            animGroup.add(bracket);
        }
    }
    pillarShaftGeo.dispose();
    pillarBaseCollarGeo.dispose();
    pillarNeckGeo.dispose();
    pillarCapGeo.dispose();

    // Estate heritage plaque on right pillar front face (+Z)
    if (rightPillarShaft) {
        mountSurfaceDecal('fence_estate_plaque', rightPillarShaft, decalPlaqueMat, [0.16, 0.08], {
            face: '+z', surfaceOffset: 0.0045, offsetUV: [0, 0.14], conformToSurface: 'auto'
        });
    }

    // 3. Pillar Finial Orbs & Optional Wrought-Iron Gaslight Lantern (Asymmetric Hero Accent on +X Left Pillar)
    const orbProfile = [
        [0, 0], [0.068, 0], [0.072, 0.025], [0.042, 0.045],
        [0.074, 0.095], [0.078, 0.132], [0.056, 0.168], [0.022, 0.188], [0, 0.198]
    ];
    const orbFinialGeo = bakeConvexEdgeHighlight(makeLatheProfile(orbProfile, 16));
    const rightOrb = markNamedPart(makeMesh('pillar_finial_orb_r', orbFinialGeo, matTrim));
    rightOrb.position.set(-L.postX, L.postTopY - 0.006, 0);
    animGroup.add(rightOrb);

    if (hasLanternPost) {
        const lx = L.postX;
        const lBaseY = L.postTopY - 0.006;

        const lanternPedestal = markNamedPart(makeMesh('lantern_pedestal', makeLatheProfile([
            [0, 0], [0.078, 0], [0.074, 0.026], [0.046, 0.052], [0.058, 0.082], [0, 0.082]
        ], 12), matIron));
        lanternPedestal.position.set(lx, lBaseY, 0);
        animGroup.add(lanternPedestal);

        const glassBaseY = lBaseY + 0.078;
        const glassH = L.lanternH * 0.56;
        const lanternGlass = markNamedPart(makeMesh('lantern_glass_body', makeRoundedBox(L.lanternW * 0.78, glassH, L.lanternW * 0.78, 0.012, 2, 2.4, 1.18), matGlass, false));
        lanternGlass.position.set(lx, glassBaseY + glassH * 0.5, 0);
        animGroup.add(lanternGlass);

        const flameCore = markNamedPart(makeMesh('lantern_flame_core', makeFaceted(new THREE.OctahedronGeometry(0.036, 1)), matGlow, false));
        flameCore.scale.set(0.85, 1.45, 0.85);
        flameCore.position.set(lx, glassBaseY + glassH * 0.46, 0);
        animGroup.add(flameCore);

        const brassRing = makeMesh('lantern_brass_collar', makeLatheProfile([
            [0, 0], [0.054, 0], [0.058, 0.018], [0.048, 0.024], [0, 0.024]
        ], 12), matBrass);
        brassRing.position.set(lx, glassBaseY - 0.006, 0);
        animGroup.add(brassRing);

        // 4 corner cage ribs around lantern glass
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const ribPts = [
                    [lx + sx * 0.056, glassBaseY - 0.005, sz * 0.056],
                    [lx + sx * 0.076, glassBaseY + glassH + 0.006, sz * 0.076]
                ];
                const rib = makeMesh(`lantern_rib_${sx > 0 ? 'p' : 'n'}${sz > 0 ? 'p' : 'n'}`, makeTaperedTube(ribPts, 0.0085, 4, 6), matIron);
                animGroup.add(rib);
            }
        }

        const hoodBaseY = glassBaseY + glassH - 0.004;
        const lanternHood = markNamedPart(makeMesh('lantern_pagoda_hood', makeLatheProfile([
            [0, 0], [0.118, 0], [0.112, 0.018], [0.076, 0.058], [0.038, 0.098], [0.014, 0.135], [0, 0.155]
        ], 8), matIron));
        lanternHood.position.set(lx, hoodBaseY, 0);
        lanternHood.rotation.y = Math.PI * 0.25;
        animGroup.add(lanternHood);

        const spireKnob = makeMesh('lantern_brass_spire', makeLatheProfile([
            [0, 0], [0.016, 0], [0.022, 0.018], [0.009, 0.045], [0, 0.056]
        ], 10), matBrass);
        spireKnob.position.set(lx, hoodBaseY + 0.145, 0);
        animGroup.add(spireKnob);
    } else {
        const leftOrb = markNamedPart(makeMesh('pillar_finial_orb_l', orbFinialGeo, matTrim));
        leftOrb.position.set(L.postX, L.postTopY - 0.006, 0);
        animGroup.add(leftOrb);
    }
    orbFinialGeo.dispose();

    // 4. Horizontal Wrought-Iron Rails (spanning cleanly between pillars with embedded ends)
    const railSpanW = L.postX * 2 - L.postW * 0.72;
    const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(railSpanW, L.railH, L.railThickZ, 0.008, 2, 2.6));
    const railBot = markNamedPart(makeMesh('fence_rail_bottom', railGeo, matIron));
    railBot.position.set(0, L.railBotY, 0);
    const railFrieze = markNamedPart(makeMesh('fence_rail_frieze', railGeo, matIron));
    railFrieze.position.set(0, L.railFriezeY, 0);
    const railTop = markNamedPart(makeMesh('fence_rail_top', railGeo, matIron));
    railTop.position.set(0, L.railTopY, 0);
    animGroup.add(railBot, railFrieze, railTop);
    railGeo.dispose();

    // 5. Vertical Iron Pickets, Brass Collars & Sculpted Top Finials
    const picketBotY = L.plinthH + L.copingH - 0.014;
    const picketTopY = L.railTopY + 0.028;
    const picketH = picketTopY - picketBotY;
    const picketGeo = makeRoundedBox(L.picketW, picketH, L.picketD, 0.004, 1, 2.6);
    const collarGeo = makeLatheProfile([
        [0, 0], [0.019, 0], [0.023, 0.012], [0.019, 0.026], [0, 0.026]
    ], 10);

    // Build finial geometry per topTrimStyle
    let finialGeo;
    if (topTrimStyle === 'fleur_crest') {
        finialGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
            [-0.012, 0.0], [0.012, 0.0], [0.018, 0.036], [0.046, 0.068], [0.036, 0.095],
            [0.016, 0.082], [0.024, 0.132], [0.0, 0.195], [-0.024, 0.132],
            [-0.016, 0.082], [-0.036, 0.095], [-0.046, 0.068], [-0.018, 0.036]
        ], 0.018, 0.004, { axis: 'z', cornerRadius: 0.004 }));
    } else if (topTrimStyle === 'barbed_scroll') {
        finialGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
            [-0.012, 0.0], [0.012, 0.0], [0.020, 0.048], [0.044, 0.038], [0.026, 0.088],
            [0.014, 0.130], [0.0, 0.205], [-0.014, 0.130], [-0.026, 0.088],
            [-0.044, 0.038], [-0.020, 0.048]
        ], 0.018, 0.004, { axis: 'z', cornerRadius: 0.003 }));
    } else {
        finialGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0], [0.014, 0], [0.024, 0.026], [0.015, 0.046],
            [0.030, 0.084], [0.018, 0.136], [0.005, 0.176], [0, 0.188]
        ], 8));
    }

    const usableSpan = L.spanHalfX * 2 - 0.14;
    const stepX = usableSpan / (picketCount - 1);
    const midIdx = Math.floor(picketCount / 2);

    for (let i = 0; i < picketCount; i++) {
        const px = -usableSpan * 0.5 + i * stepX;
        const isCenter = i === midIdx;
        const heightBoost = isCenter && topTrimStyle === 'fleur_crest' ? 0.055 : 0.0;

        const picket = makeMesh(`fence_picket_${i + 1}`, picketGeo, matIron);
        picket.position.set(px, picketBotY + picketH * 0.5, 0);
        animGroup.add(picket);

        const collar = makeMesh(`picket_collar_${i + 1}`, collarGeo, matBrass);
        collar.position.set(px, L.railTopY + 0.014, 0);
        animGroup.add(collar);

        const finial = makeMesh(`picket_finial_${i + 1}`, finialGeo, isCenter ? matBrass : matIron);
        finial.position.set(px, picketTopY - 0.006 + heightBoost, 0);
        if (isCenter) finial.scale.set(1.16, 1.18, 1.0);
        animGroup.add(finial);
    }
    picketGeo.dispose();
    collarGeo.dispose();
    finialGeo.dispose();

    // 6. Ornamental Frieze Rings & Style-Driven Scrollwork
    const friezeMidY = (L.railFriezeY + L.railTopY) * 0.5;
    const rRing = Math.min((L.railTopY - L.railFriezeY) * 0.38, stepX * 0.42);
    const ringGeo = new THREE.TorusGeometry(rRing, 0.009, 6, 14);
    for (let i = 0; i < picketCount - 1; i++) {
        const rx = -usableSpan * 0.5 + (i + 0.5) * stepX;
        const ring = makeMesh(`frieze_ring_${i + 1}`, ringGeo, matIron);
        ring.position.set(rx, friezeMidY, 0);
        animGroup.add(ring);
    }
    ringGeo.dispose();

    if (topTrimStyle === 'fleur_crest' || topTrimStyle === 'barbed_scroll') {
        const archPts = [];
        const archSegs = 12;
        for (let s = 0; s <= archSegs; s++) {
            const t = s / archSegs;
            const ang = Math.PI * (1 - t);
            archPts.push([Math.cos(ang) * 0.44, L.railTopY - 0.01 + Math.sin(ang) * 0.14, 0]);
        }
        const crestArch = markNamedPart(makeMesh('fence_crest_arch', makeTaperedTube(archPts, 0.011, 14, 8), matIron));
        animGroup.add(crestArch);
    }

    // Central Heraldic Diamond Medallion (both front & back relief via centered extrude)
    const crestY = (L.railBotY + L.railFriezeY) * 0.52;
    const crestGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [0, 0.16], [0.11, 0.04], [0.08, -0.11], [0, -0.17], [-0.08, -0.11], [-0.11, 0.04]
    ], 0.036, 0.008, { axis: 'z', cornerRadius: 0.010 }));
    const crestMesh = markNamedPart(makeMesh('fence_center_crest', crestGeo, matIron));
    crestMesh.position.set(0, crestY, 0);
    animGroup.add(crestMesh);
    crestGeo.dispose();

    const bossGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [0, 0.088], [0.058, 0.02], [0.042, -0.058], [0, -0.092], [-0.042, -0.058], [-0.058, 0.02]
    ], 0.046, 0.006, { axis: 'z', cornerRadius: 0.008 }));
    const crestBoss = makeMesh('fence_crest_medallion', bossGeo, matBrass);
    crestBoss.position.set(0, crestY, 0);
    animGroup.add(crestBoss);
    bossGeo.dispose();

    // Decorative S-scrolls flanking the central medallion
    for (const sgn of [-1, 1]) {
        const scrollPts = [
            [sgn * 0.09, crestY + 0.08, 0],
            [sgn * 0.24, crestY + 0.14, 0],
            [sgn * 0.34, crestY + 0.02, 0],
            [sgn * 0.26, crestY - 0.12, 0],
            [sgn * 0.10, crestY - 0.08, 0]
        ];
        const scroll = makeMesh(`fence_scroll_${sgn > 0 ? 'l' : 'r'}`, makeTaperedTube(scrollPts, 0.0095, 14, 8), matIron);
        animGroup.add(scroll);
    }

    // 7. Standard 2.0m Snap Sockets & Architecture Collider
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addAutoCollider(animGroup, { name: 'col_fence_main', type: 'box', parentNode: animGroup, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}