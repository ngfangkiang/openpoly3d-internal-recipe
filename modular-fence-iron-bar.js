// Asset: modular_fence_iron_bar | Pack: boundary_fence | OpenPoly3D V1.0 Recipe
// Blueprint: 2.000m locked-grid wrought-iron bar fence on dressed stone plinth with sculpted finials & optional post lantern.

export const meta = {
    id: 'modular_fence_iron_bar',
    name: 'Modular Iron Bar Fence',
    pack: 'boundary_fence',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'perimeter_barrier', 'tiling_fence'],
    sceneTags: ['fence', 'iron', 'bar', 'modular', 'boundary', 'barrier', 'estate'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'estate_iron', options: ['estate_iron', 'verdigris_bronze', 'foundry_slate'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wallHeight: { type: 'number', group: 'proportion', default: 2.0, min: 1.6, max: 2.6, step: 0.2 },
        picketCount: { type: 'number', group: 'structure', default: 7, min: 5, max: 9, step: 1 },
        topTrimStyle: { type: 'select', group: 'structure', default: 'spear_crest', options: ['spear_crest', 'scroll_arch', 'plain_bar'] },
        hasPostLantern: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Estate Spear Fence',
            values: { colorway: 'estate_iron', accentColor: '', wallHeight: 2.0, picketCount: 7, topTrimStyle: 'spear_crest', hasPostLantern: true, nightMode: false }
        },
        compact_min: {
            label: 'Low Plain Barrier',
            values: { colorway: 'foundry_slate', accentColor: '', wallHeight: 1.6, picketCount: 5, topTrimStyle: 'plain_bar', hasPostLantern: false, nightMode: false }
        },
        grand_max: {
            label: 'Grand Verdigris Scroll',
            values: { colorway: 'verdigris_bronze', accentColor: '', wallHeight: 2.6, picketCount: 9, topTrimStyle: 'scroll_arch', hasPostLantern: true, nightMode: false }
        },
        night_or_state: {
            label: 'Lit Estate Night',
            values: { colorway: 'estate_iron', accentColor: '#FF9E2C', wallHeight: 2.2, picketCount: 7, topTrimStyle: 'spear_crest', hasPostLantern: true, nightMode: true }
        },
        alt_silhouette: {
            label: 'Bronze Scroll Section',
            values: { colorway: 'verdigris_bronze', accentColor: '#56E0C2', wallHeight: 2.0, picketCount: 8, topTrimStyle: 'scroll_arch', hasPostLantern: false, nightMode: false }
        }
    },
    relatedAssets: ['modular_iron_fence_gate', 'modular_iron_fence_corner', 'modular_stone_gatehouse_pillar', 'wrought_iron_street_lantern'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, lodSeg,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeStrutBetween, makeCanvasDecal, mountSurfaceDecal,
        makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile, makeFaceted,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['estate_iron', 'verdigris_bronze', 'foundry_slate'], 'estate_iron');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wallHeight = clamp(options.wallHeight, 1.6, 2.6, 2.0);
    const picketCount = clampInt(options.picketCount, 5, 9, 7);
    const topTrimStyle = pick(options.topTrimStyle, ['spear_crest', 'scroll_arch', 'plain_bar'], 'spear_crest');
    const hasPostLantern = options.hasPostLantern !== undefined ? Boolean(options.hasPostLantern) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, wallHeight, picketCount, topTrimStyle, hasPostLantern, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        estate_iron: { stone: '#7C848E', trim: '#5B626E', iron: '#353C46', brass: '#D4A24C', glass: '#B8E4F8', glow: '#FF9E2C' },
        verdigris_bronze: { stone: '#9B9486', trim: '#6F6A5F', iron: '#3D5652', brass: '#C99B52', glass: '#C6F2E8', glow: '#56E0C2' },
        foundry_slate: { stone: '#626872', trim: '#464C56', iron: '#2C313A', brass: '#B68A4A', glass: '#A8D2EC', glow: '#FF8A3D' }
    };
    const pal = PALETTES[colorway] || PALETTES.estate_iron;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        wallW: 2.0,
        wallH: wallHeight,
        plinthH: 0.36,
        plinthCapH: 0.068,
        plinthD: 0.30,
        postX: 0.88,
        postW: 0.165,
        postBaseW: 0.195,
        postCapW: 0.206,
        postCapH: 0.075,
        railSpanW: 1.76,
        railH: 0.056,
        railD: 0.058,
        picketW: 0.032,
        picketD: 0.032,
        picketStartY: 0.415,
        railBotY: 0.56,
        railMidY: 0.428 + (wallHeight - 0.428) * 0.44,
        railTopY: wallHeight - 0.24,
        railCrestY: wallHeight - 0.40,
        picketTopY: topTrimStyle === 'plain_bar' ? wallHeight - 0.18 : wallHeight - 0.16,
        postTopY: wallHeight - 0.14
    });

    const smoothVal = roleProfile.smoothness || 2.5;
    const stoneRough = Math.max(0.84, roleProfile.roughnessLadder?.primary ?? 0.88);
    const ironRough = Math.min(0.34, roleProfile.roughnessLadder?.metal ?? 0.30);

    const matStone = makeMat('mat_fence_stone', 'stone_mineral', {
        color: pal.stone, roughness: stoneRough, metalness: 0.02, aoYRange: [0, L.wallH]
    });
    const matTrim = makeMat('mat_fence_trim', 'stone_mineral', {
        color: pal.trim, roughness: Math.max(0.80, stoneRough - 0.04), metalness: 0.04, aoYRange: [0, L.wallH]
    });
    const matIron = makeMat('mat_fence_iron', 'metal_hardware', {
        color: pal.iron, roughness: ironRough, metalness: 0.56, hdrMetalness: 0.88, aoYRange: [0, L.wallH]
    });
    const matBrass = makeMat('mat_fence_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.90
    });
    const matGlass = makeMat('mat_fence_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.10, metalness: 0.14,
        transparent: true, opacity: 0.40, depthWrite: false, side: THREE.FrontSide
    });
    const matEmissive = makeMat('mat_fence_emissive', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    const plaqueDecalMat = makeCanvasDecal('mat_fence_plaque_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#2B3038';
        ctx.fillRect(10, 10, w - 20, h - 20);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 8;
        ctx.strokeRect(18, 18, w - 36, h - 36);
        ctx.fillStyle = '#E6C27A';
        ctx.font = 'bold 42px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('EST. 1894', w * 0.5, h * 0.42, w - 64);
        ctx.font = 'bold 26px sans-serif';
        ctx.fillText('WARD II', w * 0.5, h * 0.68, w - 64);
    }, { width: 256, height: 128, roughness: 0.36, metalness: 0.42 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.estate_iron;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_fence_stone) matByName.mat_fence_stone.color.set(p.stone);
        if (matByName.mat_fence_trim) matByName.mat_fence_trim.color.set(p.trim);
        if (matByName.mat_fence_iron) matByName.mat_fence_iron.color.set(p.iron);
        if (matByName.mat_fence_brass) matByName.mat_fence_brass.color.set(p.brass);
        if (matByName.mat_fence_glass) matByName.mat_fence_glass.color.set(p.glass);
        if (matByName.mat_fence_emissive) {
            matByName.mat_fence_emissive.color.set(g);
            setDayEmissive(matByName.mat_fence_emissive, g, 0.28);
            setNightEmissive(matByName.mat_fence_emissive, g, 1.65);
        }
    });

    // 1. Primary 2.000m Locked-Grid Stone Plinth & Coping
    const plinthBase = markNamedPart(makeMesh(
        'fence_plinth_base',
        makeRoundedBox(L.wallW, L.plinthH, L.plinthD, 0.012, { segments: 1, smoothness: smoothVal, flatAxes: ['x'] }),
        matStone
    ));
    plinthBase.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinthBase);

    const plinthCap = markNamedPart(makeMesh(
        'fence_plinth_cap',
        bakeConvexEdgeHighlight(makeRoundedBox(L.wallW - 0.008, L.plinthCapH, L.plinthD + 0.044, 0.014, 1, smoothVal)),
        matTrim
    ));
    plinthCap.position.set(0, L.plinthH + L.plinthCapH * 0.5, 0);
    animGroup.add(plinthCap);

    // Front & back recessed stone panels (strictly proud of plinth face for zero Z-fighting)
    const recessFront = makeMesh('plinth_recess_front', makeRecessedPanel(1.36, 0.22, 0.036, 0.032, 0.014, 0.006, { face: '+z' }), matTrim);
    recessFront.position.set(0, L.plinthH * 0.5, L.plinthD * 0.5 + 0.010);
    const recessBack = makeMesh('plinth_recess_back', makeRecessedPanel(1.36, 0.22, 0.036, 0.032, 0.014, 0.006, { face: '-z' }), matTrim);
    recessBack.position.set(0, L.plinthH * 0.5, -(L.plinthD * 0.5 + 0.010));
    animGroup.add(recessFront, recessBack);

    const ashlarGeo = makeRoundedBox(0.24, 0.10, 0.018, 0.006, 1, 2.5);
    const ashlarSpecs = [
        [-0.56, 0.14, L.plinthD * 0.5 + 0.008],
        [0.54, 0.22, L.plinthD * 0.5 + 0.008],
        [-0.52, 0.21, -(L.plinthD * 0.5 + 0.008)],
        [0.56, 0.13, -(L.plinthD * 0.5 + 0.008)]
    ];
    for (let i = 0; i < ashlarSpecs.length; i++) {
        const block = makeMesh(`plinth_ashlar_${i + 1}`, ashlarGeo, matStone);
        block.position.set(ashlarSpecs[i][0], ashlarSpecs[i][1], ashlarSpecs[i][2]);
        animGroup.add(block);
    }
    ashlarGeo.dispose();

    const plaqueMesh = markNamedPart(makeMesh(
        'plinth_estate_plaque',
        bakeConvexEdgeHighlight(makeRoundedBox(0.32, 0.15, 0.022, 0.006, 1, 2.6)),
        matBrass
    ));
    plaqueMesh.position.set(0, L.plinthH * 0.5, L.plinthD * 0.5 + 0.028);
    animGroup.add(plaqueMesh);
    mountSurfaceDecal('plinth_estate_decal', plaqueMesh, plaqueDecalMat, [0.28, 0.13], {
        face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto'
    });

    // 2. End Posts (Strictly inset within |x| <= 0.992m)
    const plinthTopY = L.plinthH + L.plinthCapH;
    const postShaftH = L.postTopY - plinthTopY;
    const postBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postBaseW, 0.11, L.postBaseW, 0.014, 1, smoothVal));
    const postShaftGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW, postShaftH, L.postW, 0.016, 2, smoothVal));
    const postCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postBaseW, 0.056, L.postBaseW, 0.012, 1, smoothVal));
    const postCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postCapW, L.postCapH, L.postCapW, 0.016, 2, smoothVal));
    const finialSegs = lodSeg(10, 8);
    const postFinialGeo = makeLatheProfile([
        [0, 0.0], [0.056, 0.0], [0.056, 0.024], [0.030, 0.048],
        [0.058, 0.095], [0.052, 0.138], [0.024, 0.172], [0.009, 0.215], [0, 0.228]
    ], finialSegs);

    for (const sgn of [-1, 1]) {
        const tag = sgn < 0 ? 'l' : 'r';
        const px = sgn * L.postX;

        const pBase = makeMesh(`post_base_${tag}`, postBaseGeo, matIron);
        pBase.position.set(px, plinthTopY + 0.045, 0);
        const pShaft = markNamedPart(makeMesh(`post_shaft_${tag}`, postShaftGeo, matIron));
        pShaft.position.set(px, plinthTopY + postShaftH * 0.5, 0);
        const pCollar = makeMesh(`post_collar_${tag}`, postCollarGeo, matBrass);
        pCollar.position.set(px, L.postTopY - 0.075, 0);
        const pCap = markNamedPart(makeMesh(`post_cap_${tag}`, postCapGeo, matIron));
        pCap.position.set(px, L.postTopY + L.postCapH * 0.5 - 0.01, 0);
        animGroup.add(pBase, pShaft, pCollar, pCap);

        // Put brass finial on right post, and on left post when lantern is disabled
        if (sgn > 0 || !hasPostLantern) {
            const finial = makeMesh(`post_finial_${tag}`, postFinialGeo, matBrass);
            finial.position.set(px, L.postTopY + L.postCapH - 0.018, 0);
            animGroup.add(finial);
        }
    }
    postBaseGeo.dispose();
    postShaftGeo.dispose();
    postCollarGeo.dispose();
    postCapGeo.dispose();
    postFinialGeo.dispose();

    // 3. Horizontal Wrought-Iron Crossbars & Mounting Brackets
    const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.railSpanW, L.railH, L.railD, 0.010, 1, 2.5));
    const railBot = markNamedPart(makeMesh('rail_bottom', railGeo, matIron));
    railBot.position.set(0, L.railBotY, 0);
    const railMid = markNamedPart(makeMesh('rail_mid', railGeo, matIron));
    railMid.position.set(0, L.railMidY, 0);
    const railTop = markNamedPart(makeMesh('rail_top', railGeo, matIron));
    railTop.position.set(0, L.railTopY, 0);
    animGroup.add(railBot, railMid, railTop);

    if (topTrimStyle !== 'plain_bar') {
        const railCrest = markNamedPart(makeMesh('rail_crest', railGeo, matIron));
        railCrest.position.set(0, L.railCrestY, 0);
        animGroup.add(railCrest);
    }
    railGeo.dispose();

    const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068, 0.092, 0.088, 0.010, 1, 2.5));
    let bracketIdx = 0;
    for (const sgn of [-1, 1]) {
        for (const ry of [L.railBotY, L.railTopY]) {
            bracketIdx += 1;
            const br = makeMesh(`rail_bracket_${bracketIdx}`, bracketGeo, matBrass);
            br.position.set(sgn * (L.postX - L.postW * 0.5 - 0.02), ry, 0);
            animGroup.add(br);
        }
    }
    bracketGeo.dispose();

    // 4. Vertical Iron Pickets, Collars & Top Trim Styles
    const innerSpan = (L.postX - L.postW * 0.5) * 2.0;
    const stepX = innerSpan / (picketCount + 1);
    const picketH = L.picketTopY - L.picketStartY;

    const picketGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.picketW, picketH, L.picketD, 0.008, 1, 2.6));
    const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056, 0.044, 0.068, 0.008, 1, 2.5));
    const spearGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [0.0, 0.165], [0.042, 0.065], [0.022, 0.022], [0.032, 0.0],
        [-0.032, 0.0], [-0.022, 0.022], [-0.042, 0.065]
    ], 0.024, 0.005, { axis: 'z', cornerRadius: 0.004 }));
    const acornGeo = makeLatheProfile([
        [0, 0.0], [0.026, 0.0], [0.034, 0.028], [0.030, 0.068], [0.012, 0.098], [0, 0.108]
    ], lodSeg(8, 6));

    const picketXs = [];
    for (let i = 0; i < picketCount; i++) {
        const px = -innerSpan * 0.5 + stepX * (i + 1);
        picketXs.push(px);

        const bar = makeMesh(`picket_bar_${i + 1}`, picketGeo, matIron);
        bar.position.set(px, L.picketStartY + picketH * 0.5, 0);
        const col = makeMesh(`picket_collar_${i + 1}`, collarGeo, matBrass);
        col.position.set(px, L.railMidY, 0);
        animGroup.add(bar, col);

        if (topTrimStyle === 'spear_crest') {
            const spear = makeMesh(`picket_spear_${i + 1}`, spearGeo, matIron);
            spear.position.set(px, L.picketTopY - 0.012, 0);
            animGroup.add(spear);
        } else if (topTrimStyle === 'scroll_arch') {
            const acorn = makeMesh(`picket_acorn_${i + 1}`, acornGeo, matBrass);
            acorn.position.set(px, L.picketTopY - 0.010, 0);
            animGroup.add(acorn);
        }
    }
    picketGeo.dispose();
    collarGeo.dispose();
    spearGeo.dispose();
    acornGeo.dispose();

    // Frieze rings between rail_crest and rail_top for spear_crest & scroll_arch
    if (topTrimStyle !== 'plain_bar') {
        const ringR = Math.min(0.064, (L.railTopY - L.railCrestY) * 0.44);
        const ringGeo = new THREE.TorusGeometry(ringR, 0.012, 6, lodSeg(12, 8));
        const ringY = (L.railCrestY + L.railTopY) * 0.5;
        for (let i = 0; i < picketXs.length - 1; i++) {
            const mx = (picketXs[i] + picketXs[i + 1]) * 0.5;
            const ring = makeMesh(`frieze_ring_${i + 1}`, ringGeo, topTrimStyle === 'scroll_arch' ? matBrass : matIron);
            ring.position.set(mx, ringY, 0);
            animGroup.add(ring);
        }
        ringGeo.dispose();
    }

    // Center ornamental estate medallion for scroll_arch silhouette
    if (topTrimStyle === 'scroll_arch') {
        const medFrameGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
            [0, 0.22], [0.16, 0], [0, -0.22], [-0.16, 0]
        ], 0.044, 0.008, { axis: 'z', cornerRadius: 0.018 }));
        const medFrame = markNamedPart(makeMesh('center_medallion_frame', medFrameGeo, matIron));
        medFrame.position.set(0, L.railMidY, 0);
        const medCrestGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
            [0, 0.13], [0.095, 0], [0, -0.13], [-0.095, 0]
        ], 0.060, 0.006, { axis: 'z', cornerRadius: 0.012 }));
        const medCrest = makeMesh('center_medallion_crest', medCrestGeo, matBrass);
        medCrest.position.set(0, L.railMidY, 0);
        animGroup.add(medFrame, medCrest);
        medFrameGeo.dispose();
        medCrestGeo.dispose();
    }

    // 5. Asymmetric Hero Accent: Left Post Wrought-Iron Lantern (Strictly inside |x| <= 0.978m)
    if (hasPostLantern) {
        const lx = -L.postX;
        const lBaseY = L.postTopY + L.postCapH - 0.012;

        const lanPedGeo = makeLatheProfile([
            [0, 0.0], [0.068, 0.0], [0.064, 0.026], [0.042, 0.048], [0.056, 0.072], [0, 0.072]
        ], lodSeg(10, 8));
        const lanPed = markNamedPart(makeMesh('lantern_pedestal', lanPedGeo, matIron));
        lanPed.position.set(lx, lBaseY, 0);
        animGroup.add(lanPed);
        lanPedGeo.dispose();

        const lanGlassGeo = makeLatheProfile([
            [0, 0.0], [0.048, 0.0], [0.064, 0.155], [0.054, 0.175], [0, 0.175]
        ], lodSeg(8, 6));
        const lanGlass = markNamedPart(makeMesh('lantern_glass', lanGlassGeo, matGlass, false));
        lanGlass.position.set(lx, lBaseY + 0.066, 0);
        animGroup.add(lanGlass);
        lanGlassGeo.dispose();

        const lanCore = markNamedPart(makeMesh('lantern_flame_core', makeFaceted(new THREE.OctahedronGeometry(0.032, 0)), matEmissive, false));
        lanCore.position.set(lx, lBaseY + 0.145, 0);
        animGroup.add(lanCore);

        const ribBotY = lBaseY + 0.062;
        const ribTopY = lBaseY + 0.244;
        for (let r = 0; r < 4; r++) {
            const ang = (r + 0.5) * Math.PI * 0.5;
            const c = Math.cos(ang);
            const s = Math.sin(ang);
            makeStrutBetween(
                `lantern_cage_rib_${r + 1}`,
                [lx + c * 0.052, ribBotY, s * 0.052],
                [lx + c * 0.070, ribTopY, s * 0.070],
                0.008,
                matIron,
                { embed: 0.012, radialSeg: 6, parent: animGroup }
            );
        }

        const lanRoofGeo = makeLatheProfile([
            [0, 0.0], [0.094, 0.0], [0.088, 0.018], [0.052, 0.058],
            [0.022, 0.092], [0.008, 0.125], [0, 0.136]
        ], lodSeg(10, 8));
        const lanRoof = markNamedPart(makeMesh('lantern_roof', lanRoofGeo, matIron));
        lanRoof.position.set(lx, ribTopY - 0.008, 0);
        animGroup.add(lanRoof);
        lanRoofGeo.dispose();

        const lanTipGeo = makeLatheProfile([
            [0, 0.0], [0.018, 0.0], [0.016, 0.020], [0.006, 0.042], [0, 0.048]
        ], 8);
        const lanTip = makeMesh('lantern_brass_tip', lanTipGeo, matBrass);
        lanTip.position.set(lx, ribTopY + 0.118, 0);
        animGroup.add(lanTip);
        lanTipGeo.dispose();
    }

    // 6. Standard 2m Modular Snap Sockets & Analytical Collider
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