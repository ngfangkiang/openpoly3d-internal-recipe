// Asset: wooden_picket_fence | Pack: boundary_fence | OpenPoly3D V1.0 Recipe
// 2m modular vinyl-diorama wooden picket fence with sculpted posts, iron hardware, optional flower box & solar post lantern
export const meta = {
    id: 'wooden_picket_fence',
    name: 'Wooden Picket Fence',
    pack: 'boundary_fence',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'boundary_barrier', 'tiling_fence'],
    sceneTags: ['fence', 'picket', 'wood', 'garden', 'cottage', 'boundary', 'modular'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'cottage_white', options: ['cottage_white', 'warm_cedar', 'sage_garden'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        fenceHeight: { type: 'number', group: 'proportion', default: 1.15, min: 0.95, max: 1.45, step: 0.1 },
        picketCount: { type: 'integer', group: 'proportion', default: 9, min: 7, max: 11, step: 2 },
        topTrimStyle: { type: 'select', group: 'structure', default: 'gothic_point', options: ['gothic_point', 'scalloped_arch', 'flat_dogear'] },
        hasFlowerBox: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Cottage White Picket', values: { colorway: 'cottage_white', accentColor: '', fenceHeight: 1.15, picketCount: 9, topTrimStyle: 'gothic_point', hasFlowerBox: true, nightMode: false } },
        compact_min: { label: 'Low Cedar Ranch', values: { colorway: 'warm_cedar', accentColor: '', fenceHeight: 0.95, picketCount: 7, topTrimStyle: 'flat_dogear', hasFlowerBox: false, nightMode: false } },
        grand_max: { label: 'Tall Scalloped Garden', values: { colorway: 'cottage_white', accentColor: '', fenceHeight: 1.45, picketCount: 11, topTrimStyle: 'scalloped_arch', hasFlowerBox: true, nightMode: false } },
        night_or_state: { label: 'Lit Sage Dusk', values: { colorway: 'sage_garden', accentColor: '#FF9E2C', fenceHeight: 1.25, picketCount: 9, topTrimStyle: 'gothic_point', hasFlowerBox: true, nightMode: true } },
        alt_silhouette: { label: 'Tall Dog-Ear Timber', values: { colorway: 'warm_cedar', accentColor: '#FF6B8B', fenceHeight: 1.35, picketCount: 11, topTrimStyle: 'flat_dogear', hasFlowerBox: false, nightMode: false } }
    },
    relatedAssets: ['wooden_picket_gate', 'cottage_mailbox_post', 'stone_garden_wall', 'wooden_garden_arch'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, rand, strictLayout,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeStrutBetween,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile, makeSmoothBlob, makeFaceted,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['cottage_white', 'warm_cedar', 'sage_garden'], 'cottage_white');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const fenceHeight = clamp(options.fenceHeight, 0.95, 1.45, 1.15);
    const picketCount = clampInt(options.picketCount, 7, 11, 9);
    const topTrimStyle = pick(options.topTrimStyle, ['gothic_point', 'scalloped_arch', 'flat_dogear'], 'gothic_point');
    const hasFlowerBox = options.hasFlowerBox !== undefined ? Boolean(options.hasFlowerBox) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, fenceHeight, picketCount, topTrimStyle, hasFlowerBox, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        cottage_white: { wood: '#F2ECE1', trim: '#C9B59C', stone: '#8B919A', iron: '#343B44', foliage: '#4E9A48', blossom: '#E85D75', glow: '#FF9E2C', boxWood: '#9C6B3F' },
        warm_cedar: { wood: '#A87143', trim: '#744A29', stone: '#7C828B', iron: '#2F353E', foliage: '#498F42', blossom: '#F2B84B', glow: '#FF9E2C', boxWood: '#6E4726' },
        sage_garden: { wood: '#9EB39E', trim: '#6B7E6C', stone: '#868C94', iron: '#363C45', foliage: '#3F8A4E', blossom: '#F0718A', glow: '#FF9E2C', boxWood: '#8A5E3B' }
    };
    const pal = PALETTES[colorway] || PALETTES.cottage_white;
    const glowHex = resolveHex(accentColor, pal.glow);
    const blossomHex = resolveHex(accentColor, pal.blossom);

    const smoothVal = clamp(roleProfile.smoothness, 2.2, 2.65, 2.4);
    const postH = fenceHeight + 0.08;
    const L = strictLayout({
        spanW: 2.0,
        fenceH: fenceHeight,
        postH,
        postW: 0.132,
        postD: 0.132,
        postX: 0.914,
        plinthW: 0.160,
        plinthH: 0.110,
        plinthD: 0.160,
        capW: 0.164,
        capH: 0.056,
        capD: 0.164,
        railH: 0.072,
        railD: 0.056,
        railZ: -0.022,
        lowerRailY: Math.max(0.24, fenceHeight * 0.23),
        upperRailY: fenceHeight * 0.72,
        picketBaseY: 0.075,
        picketD: 0.028,
        picketZ: 0.014,
        picketSpanW: 1.62,
        boxW: 0.72,
        boxH: 0.155,
        boxD: 0.155
    });

    const matWood = makeMat('mat_fence_wood', 'wood_natural', { color: pal.wood, roughness: 0.72, metalness: 0.02, microKind: 'wood', aoYRange: [0, L.postH + 0.25] });
    const matTrim = makeMat('mat_fence_trim', 'secondary_trim', { color: pal.trim, roughness: 0.78, metalness: 0.02, microKind: 'wood', aoYRange: [0, L.postH + 0.25] });
    const matBoxWood = makeMat('mat_flower_box_wood', 'wood_natural', { color: pal.boxWood, roughness: 0.74, metalness: 0.02, microKind: 'wood' });
    const matStone = makeMat('mat_fence_stone', 'stone_mineral', { color: pal.stone, roughness: 0.88, metalness: 0.02, aoYRange: [0, L.postH + 0.25] });
    const matIron = makeMat('mat_fence_iron', 'metal_hardware', { color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88 });
    const matSoil = makeMat('mat_flower_soil', 'stone_mineral', { color: '#4B3626', roughness: 0.92, metalness: 0.0 });
    const matFoliage = makeMat('mat_fence_foliage', 'primary_surface', { color: pal.foliage, roughness: 0.62, metalness: 0.0 });
    const matBlossom = makeMat('mat_fence_blossom', 'cloth_accent', { color: blossomHex, roughness: 0.44, metalness: 0.02 });
    const matGlass = makeMat('mat_lantern_glass', 'glass_clear', { color: '#DCEEF8', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.42, depthWrite: false });
    const matGlow = makeMat('mat_lantern_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.60 : 0.25,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25, nightEmissive: glowHex, nightEmissiveIntensity: 1.60, nightUseAccent: true
    });

    const matPlaqueDecal = makeCanvasDecal('mat_fence_plaque_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#C89B4B';
        ctx.fillRect(10, 10, w - 20, h - 20);
        ctx.strokeStyle = '#5B3E16';
        ctx.lineWidth = 10;
        ctx.strokeRect(18, 18, w - 36, h - 36);
        ctx.fillStyle = '#33230D';
        ctx.font = 'bold 104px Georgia, serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('24', w * 0.5, h * 0.54, w - 56);
    }, { width: 256, height: 256, roughness: 0.34, metalness: 0.48, transparent: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.cottage_white;
        const gHex = rHex(applied.accentColor, p.glow);
        const bHex = rHex(applied.accentColor, p.blossom);
        if (matByName.mat_fence_wood) matByName.mat_fence_wood.color.set(p.wood);
        if (matByName.mat_fence_trim) matByName.mat_fence_trim.color.set(p.trim);
        if (matByName.mat_flower_box_wood) matByName.mat_flower_box_wood.color.set(p.boxWood);
        if (matByName.mat_fence_stone) matByName.mat_fence_stone.color.set(p.stone);
        if (matByName.mat_fence_foliage) matByName.mat_fence_foliage.color.set(p.foliage);
        if (matByName.mat_fence_blossom) matByName.mat_fence_blossom.color.set(bHex);
        if (matByName.mat_lantern_glow) {
            matByName.mat_lantern_glow.color.set(gHex);
            setDayEmissive(matByName.mat_lantern_glow, gHex, 0.25);
            setNightEmissive(matByName.mat_lantern_glow, gHex, 1.60);
        }
    });

    // Primary: Corner posts, stone footers, neck collars, molded caps & finials (all strictly within |x| <= 0.996m)
    const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW, L.postH - 0.05, L.postD, 0.012, 2, smoothVal));
    const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.014, 2, 2.5));
    const collarGeo = makeRoundedBox(L.postW + 0.018, 0.036, L.postD + 0.018, 0.008, 1, smoothVal);
    const capGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.capW, L.capH, L.capD, 0.012, 2, smoothVal));

    for (const sgn of [-1, 1]) {
        const tag = sgn < 0 ? 'l' : 'r';
        const px = sgn * L.postX;

        const plinth = markNamedPart(makeMesh(`post_plinth_${tag}`, plinthGeo, matStone));
        plinth.position.set(px, L.plinthH * 0.5, 0);
        animGroup.add(plinth);

        const post = markNamedPart(makeMesh(`fence_post_${tag}`, postGeo, matWood));
        post.position.set(px, 0.05 + (L.postH - 0.05) * 0.5, 0);
        animGroup.add(post);

        const collar = makeMesh(`post_collar_${tag}`, collarGeo, matTrim);
        collar.position.set(px, L.postH - 0.055, 0);
        animGroup.add(collar);

        const cap = markNamedPart(makeMesh(`post_cap_${tag}`, capGeo, matTrim));
        cap.position.set(px, L.postH + L.capH * 0.5 - 0.016, 0);
        animGroup.add(cap);
    }
    postGeo.dispose();
    plinthGeo.dispose();
    collarGeo.dispose();
    capGeo.dispose();

    // Right post finial (matches topTrimStyle)
    const capTopY = L.postH + L.capH - 0.016;
    if (topTrimStyle === 'scalloped_arch') {
        const ballFinialGeo = makeLatheProfile([
            [0, 0], [0.044, 0], [0.042, 0.018], [0.026, 0.032], [0.046, 0.062],
            [0.048, 0.086], [0.032, 0.112], [0.012, 0.124], [0, 0.128]
        ], 14);
        const finialR = markNamedPart(makeMesh('post_finial_r', ballFinialGeo, matWood));
        finialR.position.set(L.postX, capTopY - 0.010, 0);
        animGroup.add(finialR);
        ballFinialGeo.dispose();
    } else if (topTrimStyle === 'gothic_point') {
        const pyrGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.ConeGeometry(0.088, 0.095, 4)));
        const finialR = markNamedPart(makeMesh('post_finial_r', pyrGeo, matWood));
        finialR.rotation.y = Math.PI * 0.25;
        finialR.position.set(L.postX, capTopY + 0.036, 0);
        animGroup.add(finialR);
        pyrGeo.dispose();
    } else {
        const flatCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.116, 0.034, 0.116, 0.008, 1, 2.4));
        const finialR = markNamedPart(makeMesh('post_finial_r', flatCapGeo, matWood));
        finialR.position.set(L.postX, capTopY + 0.008, 0);
        animGroup.add(finialR);
        flatCapGeo.dispose();
    }

    // Asymmetric hero accent: Solar cottage lantern on left post cap
    const lx = -L.postX;
    const lanBaseGeo = makeRoundedBox(0.124, 0.032, 0.124, 0.008, 1, 2.5);
    const lanBase = markNamedPart(makeMesh('post_lantern_base', lanBaseGeo, matIron));
    lanBase.position.set(lx, capTopY + 0.006, 0);
    animGroup.add(lanBase);
    lanBaseGeo.dispose();

    const lanGlassGeo = makeRoundedBox(0.088, 0.118, 0.088, 0.010, 1, 2.4);
    const lanGlass = markNamedPart(makeMesh('post_lantern_glass', lanGlassGeo, matGlass, false));
    lanGlass.position.set(lx, capTopY + 0.072, 0);
    animGroup.add(lanGlass);
    lanGlassGeo.dispose();

    const lanCoreGeo = makeLatheProfile([
        [0, 0], [0.022, 0.008], [0.028, 0.034], [0.020, 0.062], [0.008, 0.076], [0, 0.080]
    ], 10);
    const lanCore = markNamedPart(makeMesh('post_lantern_core', lanCoreGeo, matGlow, false));
    lanCore.position.set(lx, capTopY + 0.030, 0);
    animGroup.add(lanCore);
    lanCoreGeo.dispose();

    const lanRoofGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.ConeGeometry(0.104, 0.072, 4)));
    const lanRoof = markNamedPart(makeMesh('post_lantern_roof', lanRoofGeo, matIron));
    lanRoof.rotation.y = Math.PI * 0.25;
    lanRoof.position.set(lx, capTopY + 0.156, 0);
    animGroup.add(lanRoof);
    lanRoofGeo.dispose();

    const lanTipGeo = makeLatheProfile([[0, 0], [0.018, 0.006], [0.020, 0.020], [0.008, 0.036], [0, 0.042]], 10);
    const lanTip = makeMesh('post_lantern_finial', lanTipGeo, matIron);
    lanTip.position.set(lx, capTopY + 0.184, 0);
    animGroup.add(lanTip);
    lanTipGeo.dispose();

    // Right post brass house-number plaque + canvas decal
    const plaquePlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.094, 0.094, 0.018, 0.005, 1, 2.5));
    const plaquePlate = markNamedPart(makeMesh('post_number_plaque', plaquePlateGeo, matIron));
    plaquePlate.position.set(L.postX, L.upperRailY + 0.06, L.postD * 0.5 + 0.005);
    animGroup.add(plaquePlate);
    plaquePlateGeo.dispose();
    mountSurfaceDecal('post_plaque_decal', plaquePlate, matPlaqueDecal, [0.082, 0.082], {
        face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto'
    });

    // Primary: Seamless 2.000m horizontal rails (flatAxes: ['x'] for zero V-groove seam gaps at x = ±1.000m)
    const railGeo = makeRoundedBox(L.spanW, L.railH, L.railD, 0.008, { segments: 1, smoothness: smoothVal, flatAxes: ['x'] });
    const railLower = markNamedPart(makeMesh('fence_rail_lower', railGeo, matTrim));
    railLower.position.set(0, L.lowerRailY, L.railZ);
    const railUpper = markNamedPart(makeMesh('fence_rail_upper', railGeo, matTrim));
    railUpper.position.set(0, L.upperRailY, L.railZ);
    animGroup.add(railLower, railUpper);
    railGeo.dispose();

    // Back-view carpentry detail: diagonal timber brace + 4 wrought-iron corner L-brackets
    makeStrutBetween(
        'fence_back_brace',
        [-L.postX + 0.09, L.lowerRailY, L.railZ - 0.016],
        [L.postX - 0.09, L.upperRailY, L.railZ - 0.016],
        0.022, matTrim, { embed: 0.016, radialSeg: 6, parent: animGroup }
    );

    const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.115, 0.056, 0.020, 0.004, 1, 2.6));
    for (const [bIdx, sx, ry] of [
        ['ll', -1, L.lowerRailY], ['ul', -1, L.upperRailY],
        ['lr', 1, L.lowerRailY], ['ur', 1, L.upperRailY]
    ]) {
        const br = makeMesh(`iron_bracket_${bIdx}`, bracketGeo, matIron);
        br.position.set(sx * (L.postX - 0.048), ry, L.railZ - L.railD * 0.5 - 0.004);
        animGroup.add(br);
    }
    bracketGeo.dispose();

    // Primary/Secondary: Sculpted wooden pickets with style-driven tips + subtle handcrafted micro-variation
    const pitchX = L.picketSpanW / picketCount;
    const picketW = clamp(pitchX * 0.64, 0.088, 0.132, 0.110);
    const halfPW = picketW * 0.5;
    const rNail = 0.010;
    const nailGeo = new THREE.CylinderGeometry(rNail, rNail, 0.012, 6);
    nailGeo.rotateX(Math.PI * 0.5);

    for (let i = 0; i < picketCount; i++) {
        const u = picketCount > 1 ? (i / (picketCount - 1)) * 2 - 1 : 0; // [-1, +1]
        const px = -L.picketSpanW * 0.5 + (i + 0.5) * pitchX;
        const scallopDip = topTrimStyle === 'scalloped_arch' ? (1 - u * u) * 0.11 : 0;
        const jitterH = (rand() - 0.5) * 0.012;
        const pH = Math.max(0.68, L.fenceH - L.picketBaseY - scallopDip + jitterH);

        let pts;
        if (topTrimStyle === 'gothic_point') {
            const shoulderY = pH - picketW * 0.72;
            pts = [
                [-halfPW, 0], [halfPW, 0], [halfPW, shoulderY],
                [halfPW * 0.76, shoulderY + picketW * 0.34], [0, pH],
                [-halfPW * 0.76, shoulderY + picketW * 0.34], [-halfPW, shoulderY]
            ];
        } else if (topTrimStyle === 'scalloped_arch') {
            const shoulderY = pH - halfPW * 0.92;
            pts = [
                [-halfPW, 0], [halfPW, 0], [halfPW, shoulderY],
                [halfPW * 0.86, pH - halfPW * 0.35], [halfPW * 0.48, pH - halfPW * 0.08],
                [0, pH], [-halfPW * 0.48, pH - halfPW * 0.08],
                [-halfPW * 0.86, pH - halfPW * 0.35], [-halfPW, shoulderY]
            ];
        } else {
            const chamf = picketW * 0.22;
            pts = [
                [-halfPW, 0], [halfPW, 0], [halfPW, pH - chamf],
                [halfPW - chamf, pH], [-halfPW + chamf, pH], [-halfPW, pH - chamf]
            ];
        }

        const pGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(pts, L.picketD, 0.005, { axis: 'z', cornerRadius: 0.004 }));
        const picket = markNamedPart(makeMesh(`fence_picket_${i + 1}`, pGeo, matWood));
        picket.position.set(px, L.picketBaseY, L.picketZ);
        picket.rotation.z = (rand() - 0.5) * 0.028;
        picket.rotation.y = (rand() - 0.5) * 0.022;
        animGroup.add(picket);
        pGeo.dispose();

        const nailTop = makeMesh(`picket_nail_top_${i + 1}`, nailGeo, matIron, false);
        nailTop.position.set(px, L.upperRailY, L.picketZ + L.picketD * 0.5 + 0.003);
        const nailBot = makeMesh(`picket_nail_bot_${i + 1}`, nailGeo, matIron, false);
        nailBot.position.set(px, L.lowerRailY, L.picketZ + L.picketD * 0.5 + 0.003);
        animGroup.add(nailTop, nailBot);
    }
    nailGeo.dispose();

    // Optional Structure: Hanging wooden flower box with foliage clumps & blossoms
    if (hasFlowerBox) {
        const boxY = L.upperRailY - 0.07;
        const boxZ = L.picketZ + L.picketD * 0.5 + L.boxD * 0.5 - 0.008;

        const boxGeo = bakeConvexEdgeHighlight(makeRecessedPanel(L.boxW, L.boxH, L.boxD, 0.020, 0.085, 0.007, { upAxis: '+y' }));
        const flowerBox = markNamedPart(makeMesh('flower_box_body', boxGeo, matBoxWood));
        flowerBox.position.set(0, boxY, boxZ);
        animGroup.add(flowerBox);
        boxGeo.dispose();

        const soilGeo = makeRoundedBox(L.boxW - 0.044, 0.056, L.boxD - 0.044, 0.010, 1, 2.2);
        const soil = makeMesh('flower_box_soil', soilGeo, matSoil);
        soil.position.set(0, boxY + L.boxH * 0.5 - 0.042, boxZ);
        animGroup.add(soil);
        soilGeo.dispose();

        const hookGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026, 0.095, 0.076, 0.005, 1, 2.5));
        for (const sgn of [-1, 1]) {
            const tag = sgn < 0 ? 'l' : 'r';
            const hook = makeMesh(`flower_box_hook_${tag}`, hookGeo, matIron);
            hook.position.set(sgn * (L.boxW * 0.34), boxY + L.boxH * 0.5 + 0.012, L.picketZ + 0.010);
            animGroup.add(hook);
        }
        hookGeo.dispose();

        const foliageOffsets = [[-0.24, 0.01], [-0.12, -0.015], [0.0, 0.012], [0.13, -0.01], [0.24, 0.008]];
        for (let fi = 0; fi < foliageOffsets.length; fi++) {
            const [fx, fz] = foliageOffsets[fi];
            const fGeo = makeSmoothBlob(0.076 + (fi % 2) * 0.014, { wSeg: 10, hSeg: 8, amp: 0.14, freq: 3.2, scaleX: 1.15, scaleY: 0.82, scaleZ: 1.05, seed: 41 + fi * 17 });
            const bush = makeMesh(`flower_foliage_${fi + 1}`, fGeo, matFoliage);
            bush.position.set(fx, boxY + L.boxH * 0.5 + 0.024, boxZ + fz);
            animGroup.add(bush);
            fGeo.dispose();
        }

        const blossomCoords = [[-0.25, 0.088, 0.022], [-0.15, 0.096, -0.018], [-0.04, 0.102, 0.028], [0.07, 0.095, -0.020], [0.17, 0.098, 0.018], [0.26, 0.086, -0.012]];
        const rBlossom = 0.032;
        const blossomGeo = makeFaceted(new THREE.DodecahedronGeometry(rBlossom, 0));
        for (let bi = 0; bi < blossomCoords.length; bi++) {
            const [bx, by, bz] = blossomCoords[bi];
            const fl = makeMesh(`flower_blossom_${bi + 1}`, blossomGeo, matBlossom);
            fl.position.set(bx, boxY + L.boxH * 0.5 + by - 0.016, boxZ + bz);
            fl.rotation.set(rand() * 0.6, rand() * Math.PI, rand() * 0.6);
            animGroup.add(fl);
        }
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