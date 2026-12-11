// Asset: modular_stone_corner_post | Pack: boundary_fence | OpenPoly3D V1.0 Recipe
export const meta = {
    id: 'modular_stone_corner_post',
    name: 'Modular Stone Corner Post',
    pack: 'boundary_fence',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'corner_junction', 'perimeter_barrier', 'night_beacon'],
    sceneTags: ['stone', 'corner', 'post', 'fence', 'modular', 'medieval', 'boundary'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'castle_granite', options: ['castle_granite', 'sandstone_estate', 'mossy_basalt'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        postHeight: { type: 'number', group: 'proportion', default: 2.0, min: 1.6, max: 2.6, step: 0.2 },
        topTrimStyle: { type: 'select', group: 'structure', default: 'lantern_finial', options: ['pyramid_cap', 'lantern_finial', 'orb_finial'] },
        hasIronRails: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Lantern Corner Post', values: { colorway: 'castle_granite', accentColor: '', postHeight: 2.0, topTrimStyle: 'lantern_finial', hasIronRails: true, nightMode: false } },
        compact_min: { label: 'Low Bare Pyramid Post', values: { colorway: 'castle_granite', accentColor: '', postHeight: 1.6, topTrimStyle: 'pyramid_cap', hasIronRails: false, nightMode: false } },
        grand_max: { label: 'Tall Estate Corner Pier', values: { colorway: 'sandstone_estate', accentColor: '', postHeight: 2.6, topTrimStyle: 'lantern_finial', hasIronRails: true, nightMode: false } },
        night_or_state: { label: 'Lit Watch Lantern', values: { colorway: 'castle_granite', accentColor: '#FF9E2C', postHeight: 2.2, topTrimStyle: 'lantern_finial', hasIronRails: true, nightMode: true } },
        alt_silhouette: { label: 'Mossy Orb Monolith', values: { colorway: 'mossy_basalt', accentColor: '#3FB950', postHeight: 2.0, topTrimStyle: 'orb_finial', hasIronRails: false, nightMode: false } }
    },
    relatedAssets: ['modular_stone_fence_wall', 'modular_wrought_iron_gate', 'modular_stone_pillar_end', 'cobblestone_garden_lantern'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeLatheProfile, makeFaceted, bakeConvexEdgeHighlight, makeCanvasDecal,
        mountSurfaceDecal, drawCivilizationMotif, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['castle_granite', 'sandstone_estate', 'mossy_basalt'], 'castle_granite');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const postHeight = clamp(options.postHeight, 1.6, 2.6, 2.0);
    const topTrimStyle = pick(options.topTrimStyle, ['pyramid_cap', 'lantern_finial', 'orb_finial'], 'lantern_finial');
    const hasIronRails = options.hasIronRails !== undefined ? Boolean(options.hasIronRails) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, postHeight, topTrimStyle, hasIronRails, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        castle_granite: { stone: '#78808C', trim: '#565E6B', cap: '#8B94A1', iron: '#343A44', brass: '#D4A24C', flame: '#FF9E2C', crestBg: '#464D58' },
        sandstone_estate: { stone: '#C6AC85', trim: '#967C58', cap: '#D7C09D', iron: '#3A3E46', brass: '#CFA049', flame: '#FFB347', crestBg: '#7A6244' },
        mossy_basalt: { stone: '#5F6D65', trim: '#435049', cap: '#728279', iron: '#2C333A', brass: '#BFA054', flame: '#3FB950', crestBg: '#37443D' }
    };
    const pal = PALETTES[colorway] || PALETTES.castle_granite;
    const flameHex = resolveHex(accentColor, pal.flame);

    const plinthBotH = 0.16;
    const plinthMidH = 0.10;
    const neckH = 0.08;
    const corniceH = 0.14;
    const capBaseH = 0.08;
    const shaftBotY = plinthBotH + plinthMidH;
    const shaftTopY = postHeight - neckH - corniceH - capBaseH;
    const wingH = Math.min(0.86, postHeight * 0.43);
    const finialExtraH = topTrimStyle === 'lantern_finial' ? 0.56 : 0.34;

    const L = strictLayout({
        wallW: 2.0,
        pierW: 0.58,
        pierD: 0.58,
        postH: postHeight,
        totalH: postHeight + finialExtraH,
        plinthBotH,
        plinthMidH,
        shaftBotY,
        shaftTopY,
        shaftH: shaftTopY - shaftBotY,
        neckH,
        corniceH,
        capBaseH,
        wingH,
        wingD: 0.28,
        wingDadoH: 0.18,
        wingCopingH: 0.09,
        returnEndZ: -0.72,
        railBotY: wingH + 0.12,
        railTopY: Math.min(shaftTopY - 0.08, wingH + 0.58),
        smoothness: roleProfile.smoothness || 2.4
    });

    const matStone = makeMat('mat_stone_body', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.02, aoYRange: [0, L.totalH]
    });
    const matTrim = makeMat('mat_stone_trim', 'stone_mineral', {
        color: pal.trim, roughness: 0.85, metalness: 0.03, aoYRange: [0, L.totalH]
    });
    const matCap = makeMat('mat_stone_cap', 'stone_mineral', {
        color: pal.cap, roughness: 0.84, metalness: 0.03, aoYRange: [0, L.totalH]
    });
    const matIron = makeMat('mat_iron_work', 'metal_hardware', {
        color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88
    });
    const matBrass = makeMat('mat_brass_accent', 'metal_hardware', {
        color: pal.brass, roughness: 0.25, metalness: 0.58, hdrMetalness: 0.90
    });
    const matGlass = makeMat('mat_lantern_glass', 'glass_clear', {
        color: '#CFEAF8', roughness: 0.10, metalness: 0.14,
        transparent: true, opacity: 0.42, depthWrite: false, side: THREE.FrontSide
    });
    const matFlame = makeMat('mat_lantern_core', 'emissive_core', {
        color: flameHex, roughness: 0.12, metalness: 0.05,
        emissive: flameHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: flameHex, dayEmissiveIntensity: 0.28,
        nightEmissive: flameHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const matCrestDecal = makeCanvasDecal('decal_post_crest', (ctx, w, h) => {
        drawCivilizationMotif(ctx, w, h, 'medieval_heraldry', {
            bgColor: pal.crestBg, primaryColor: pal.cap, accentColor: pal.brass, transparentBg: false
        });
        ctx.strokeStyle = pal.brass;
        ctx.lineWidth = Math.max(4, w * 0.03);
        ctx.strokeRect(w * 0.06, h * 0.06, w * 0.88, h * 0.88);
    }, { size: 256, roughness: 0.62, metalness: 0.18, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.castle_granite;
        const f = rHex(applied.accentColor, p.flame);
        if (matByName.mat_stone_body) matByName.mat_stone_body.color.set(p.stone);
        if (matByName.mat_stone_trim) matByName.mat_stone_trim.color.set(p.trim);
        if (matByName.mat_stone_cap) matByName.mat_stone_cap.color.set(p.cap);
        if (matByName.mat_iron_work) matByName.mat_iron_work.color.set(p.iron);
        if (matByName.mat_brass_accent) matByName.mat_brass_accent.color.set(p.brass);
        if (matByName.mat_lantern_core) {
            matByName.mat_lantern_core.color.set(f);
            setDayEmissive(matByName.mat_lantern_core, f, 0.28);
            setNightEmissive(matByName.mat_lantern_core, f, 1.55);
        }
    });

    // 1. Primary Mass: Monumental Stepped Stone Corner Pier
    const pierMeshes = [];
    const plinthBot = markNamedPart(makeMesh('post_plinth_bot', bakeConvexEdgeHighlight(makeRoundedBox(L.pierW + 0.16, L.plinthBotH, L.pierD + 0.16, 0.016, 2, L.smoothness)), matTrim));
    plinthBot.position.set(0, L.plinthBotH * 0.5, 0);
    animGroup.add(plinthBot);
    pierMeshes.push(plinthBot);

    const plinthMid = markNamedPart(makeMesh('post_plinth_mid', bakeConvexEdgeHighlight(makeRoundedBox(L.pierW + 0.08, L.plinthMidH, L.pierD + 0.08, 0.014, 2, L.smoothness)), matCap));
    plinthMid.position.set(0, L.plinthBotH + L.plinthMidH * 0.5, 0);
    animGroup.add(plinthMid);
    pierMeshes.push(plinthMid);

    const pierShaft = markNamedPart(makeMesh('post_shaft', bakeConvexEdgeHighlight(makeRoundedBox(L.pierW, L.shaftH, L.pierD, 0.014, 2, L.smoothness)), matStone));
    pierShaft.position.set(0, L.shaftBotY + L.shaftH * 0.5, 0);
    animGroup.add(pierShaft);
    pierMeshes.push(pierShaft);

    const pierNeck = markNamedPart(makeMesh('post_neck_collar', bakeConvexEdgeHighlight(makeRoundedBox(L.pierW + 0.06, L.neckH, L.pierD + 0.06, 0.012, 2, L.smoothness)), matTrim));
    pierNeck.position.set(0, L.shaftTopY + L.neckH * 0.5, 0);
    animGroup.add(pierNeck);

    const pierCornice = markNamedPart(makeMesh('post_cornice', bakeConvexEdgeHighlight(makeRoundedBox(L.pierW + 0.18, L.corniceH, L.pierD + 0.18, 0.018, 2, L.smoothness)), matCap));
    pierCornice.position.set(0, L.shaftTopY + L.neckH + L.corniceH * 0.5, 0);
    animGroup.add(pierCornice);
    pierMeshes.push(pierCornice);

    const capBase = markNamedPart(makeMesh('post_cap_plinth', bakeConvexEdgeHighlight(makeRoundedBox(L.pierW + 0.04, L.capBaseH, L.pierD + 0.04, 0.014, 2, L.smoothness)), matTrim));
    capBase.position.set(0, L.postH - L.capBaseH * 0.5, 0);
    animGroup.add(capBase);

    // 2. Secondary Detail: Corner Quoins, Recessed Panels & Heraldic Medallion
    const quoinGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11, 0.15, 0.11, 0.010, 1, 2.5));
    const quoinYSteps = [0.22, 0.50, 0.78];
    const cornerSigns = [[-1, 1], [1, 1], [-1, -1], [1, -1]];
    for (let qi = 0; qi < quoinYSteps.length; qi++) {
        const qy = L.shaftBotY + L.shaftH * quoinYSteps[qi];
        for (let ci = 0; ci < cornerSigns.length; ci++) {
            const [sx, sz] = cornerSigns[ci];
            const quoin = makeMesh(`post_quoin_${qi + 1}_${ci + 1}`, quoinGeo, qi % 2 === 0 ? matTrim : matCap);
            quoin.position.set(sx * (L.pierW * 0.5 - 0.032), qy, sz * (L.pierD * 0.5 - 0.032));
            animGroup.add(quoin);
        }
    }
    quoinGeo.dispose();

    const panelH = Math.max(0.46, L.shaftH * 0.58);
    const panelY = L.shaftBotY + L.shaftH * 0.52;
    const frontPanelGeo = makeRecessedPanel(L.pierW - 0.22, panelH, 0.048, 0.042, 0.018, 0.008, { face: '+z' });
    const frontPanel = markNamedPart(makeMesh('post_panel_front', frontPanelGeo, matTrim));
    frontPanel.position.set(0, panelY, L.pierD * 0.5 + 0.004);
    animGroup.add(frontPanel);
    frontPanelGeo.dispose();

    const backPanelGeo = makeRecessedPanel(L.pierW - 0.22, Math.max(0.32, panelH * 0.72), 0.048, 0.040, 0.018, 0.008, { face: '-z' });
    const backPanel = markNamedPart(makeMesh('post_panel_back', backPanelGeo, matTrim));
    backPanel.position.set(0, Math.max(panelY, L.wingH + 0.28), -(L.pierD * 0.5 + 0.004));
    animGroup.add(backPanel);
    backPanelGeo.dispose();

    const medallion = markNamedPart(makeMesh('post_crest_medallion', bakeConvexEdgeHighlight(makeRoundedBox(0.22, 0.26, 0.018, 0.006, 1, 2.6)), matBrass));
    medallion.position.set(0, panelY, L.pierD * 0.5 + 0.016);
    animGroup.add(medallion);
    mountSurfaceDecal('post_crest_decal', medallion, matCrestDecal, [0.18, 0.22], { face: '+z', surfaceOffset: 0.0045 });

    // 3. Modular 2.000m Flanking Stone Dwarf-Walls (Exact x = ±1.000m Flat Mating Faces)
    const wingMeshes = [];
    const pierHalfW = L.pierW * 0.5;
    const wingSpanW = L.wallW * 0.5 - (pierHalfW - 0.02);
    const wingWallH = L.wingH - L.wingCopingH;

    const wingWallGeo = makeRoundedBox(wingSpanW, wingWallH, L.wingD, 0.010, { segments: 1, smoothness: 2.5, flatAxes: ['x'] });
    const wingDadoGeo = makeRoundedBox(wingSpanW, L.wingDadoH, L.wingD + 0.04, 0.010, { segments: 1, smoothness: 2.5, flatAxes: ['x'] });
    const wingCopingGeo = makeRoundedBox(wingSpanW, L.wingCopingH, L.wingD + 0.06, 0.012, { segments: 1, smoothness: 2.5, flatAxes: ['x'] });
    const ashlarGeo = makeRoundedBox(0.22, 0.12, 0.020, 0.006, 1, 2.5);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const wingX = sgn * (L.wallW * 0.5 - wingSpanW * 0.5);

        const wallMesh = markNamedPart(makeMesh(`wing_wall_${tag}`, wingWallGeo, matStone));
        wallMesh.position.set(wingX, wingWallH * 0.5, 0);
        animGroup.add(wallMesh);
        wingMeshes.push(wallMesh);

        const dadoMesh = makeMesh(`wing_dado_${tag}`, wingDadoGeo, matTrim);
        dadoMesh.position.set(wingX, L.wingDadoH * 0.5, 0);
        animGroup.add(dadoMesh);

        const copingMesh = markNamedPart(makeMesh(`wing_coping_${tag}`, wingCopingGeo, matCap));
        copingMesh.position.set(wingX, wingWallH + L.wingCopingH * 0.5, 0);
        animGroup.add(copingMesh);
        wingMeshes.push(copingMesh);

        const ashlarF = makeMesh(`wing_ashlar_front_${tag}`, ashlarGeo, matTrim);
        ashlarF.position.set(sgn * 0.62, L.wingDadoH + (wingWallH - L.wingDadoH) * 0.52, L.wingD * 0.5 + 0.006);
        animGroup.add(ashlarF);

        const ashlarB = makeMesh(`wing_ashlar_back_${tag}`, ashlarGeo, matCap);
        ashlarB.position.set(sgn * 0.72, L.wingDadoH + (wingWallH - L.wingDadoH) * 0.36, -(L.wingD * 0.5 + 0.006));
        animGroup.add(ashlarB);
    }
    wingWallGeo.dispose();
    wingDadoGeo.dispose();
    wingCopingGeo.dispose();
    ashlarGeo.dispose();

    // 4. 90-Degree Corner Return Buttress (-Z Face for Unmistakable Corner Post Silhouette)
    const retSpanZ = Math.abs(L.returnEndZ) - (L.pierD * 0.5 - 0.02);
    const retCenterZ = L.returnEndZ + retSpanZ * 0.5;
    const retWall = markNamedPart(makeMesh('corner_return_wall', makeRoundedBox(L.wingD, wingWallH, retSpanZ, 0.010, { segments: 1, smoothness: 2.5, flatAxes: ['z'] }), matStone));
    retWall.position.set(0, wingWallH * 0.5, retCenterZ);
    animGroup.add(retWall);

    const retDado = makeMesh('corner_return_dado', makeRoundedBox(L.wingD + 0.04, L.wingDadoH, retSpanZ, 0.010, { segments: 1, smoothness: 2.5, flatAxes: ['z'] }), matTrim);
    retDado.position.set(0, L.wingDadoH * 0.5, retCenterZ);
    animGroup.add(retDado);

    const retCoping = markNamedPart(makeMesh('corner_return_coping', makeRoundedBox(L.wingD + 0.06, L.wingCopingH, retSpanZ, 0.012, { segments: 1, smoothness: 2.5, flatAxes: ['z'] }), matCap));
    retCoping.position.set(0, wingWallH + L.wingCopingH * 0.5, retCenterZ);
    animGroup.add(retCoping);

    // 5. Optional Wrought-Iron Spear Picket Rails (Structure Knob: hasIronRails)
    if (hasIronRails) {
        const railSpanW = 0.68;
        const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(railSpanW, 0.032, 0.032, 0.006, 1, 2.6));
        const rPicket = 0.014;
        const picketH = (L.railTopY - L.wingH) + 0.14;
        const picketGeo = new THREE.CylinderGeometry(rPicket, rPicket, picketH, 8);
        const spearGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([[-0.022, 0], [0.022, 0], [0.012, 0.048], [0, 0.095], [-0.012, 0.048]], 0.014, 0.003, { axis: 'z', cornerRadius: 0.003 }));
        const ringGeo = new THREE.TorusGeometry(0.042, 0.009, 6, 12);
        const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.045, 0.064, 0.056, 0.006, 1, 2.5));

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const railX = sgn * (pierHalfW + railSpanW * 0.5 - 0.01);

            const railBot = markNamedPart(makeMesh(`iron_rail_bot_${tag}`, railGeo, matIron));
            railBot.position.set(railX, L.railBotY, 0);
            animGroup.add(railBot);

            const railTop = markNamedPart(makeMesh(`iron_rail_top_${tag}`, railGeo, matIron));
            railTop.position.set(railX, L.railTopY, 0);
            animGroup.add(railTop);

            const clampBot = makeMesh(`iron_clamp_bot_${tag}`, clampGeo, matBrass);
            clampBot.position.set(sgn * (pierHalfW + 0.012), L.railBotY, 0);
            const clampTop = makeMesh(`iron_clamp_top_${tag}`, clampGeo, matBrass);
            clampTop.position.set(sgn * (pierHalfW + 0.012), L.railTopY, 0);
            animGroup.add(clampBot, clampTop);

            for (let pi = 0; pi < 3; pi++) {
                const px = sgn * (pierHalfW + 0.14 + pi * 0.21);
                const picket = makeMesh(`iron_picket_${tag}_${pi + 1}`, picketGeo, matIron);
                picket.position.set(px, L.wingH - 0.015 + picketH * 0.5, 0);
                animGroup.add(picket);

                const spear = makeMesh(`iron_spear_${tag}_${pi + 1}`, spearGeo, pi === 1 ? matBrass : matIron);
                spear.position.set(px, L.wingH - 0.015 + picketH - 0.005, 0);
                animGroup.add(spear);
            }

            const scrollRing = makeMesh(`iron_scroll_ring_${tag}`, ringGeo, matBrass);
            scrollRing.position.set(sgn * (pierHalfW + 0.35), (L.railBotY + L.railTopY) * 0.5, 0);
            animGroup.add(scrollRing);
        }
        railGeo.dispose();
        picketGeo.dispose();
        spearGeo.dispose();
        ringGeo.dispose();
        clampGeo.dispose();
    }

    // 6. Selectable Top Finial (Structure Knob: topTrimStyle)
    if (topTrimStyle === 'pyramid_cap') {
        const pyrGeo = makeFaceted(new THREE.ConeGeometry(L.pierW * 0.56, 0.24, 4));
        pyrGeo.rotateY(Math.PI * 0.25);
        const pyrCap = markNamedPart(makeMesh('post_pyramid_cap', bakeConvexEdgeHighlight(pyrGeo), matCap));
        pyrCap.position.set(0, L.postH + 0.115, 0);
        animGroup.add(pyrCap);
        pierMeshes.push(pyrCap);

        const spireKnob = makeMesh('post_pyramid_knob', new THREE.SphereGeometry(0.048, 10, 8), matBrass);
        spireKnob.position.set(0, L.postH + 0.255, 0);
        animGroup.add(spireKnob);
    } else if (topTrimStyle === 'orb_finial') {
        const rOrb = 0.145;
        const orbProfile = [
            [0, 0], [0.16, 0], [0.16, 0.04], [0.09, 0.07], [0.075, 0.11],
            [0.12, 0.16], [rOrb, 0.23], [0.125, 0.30], [0.065, 0.35], [0, 0.37]
        ];
        const orbMesh = markNamedPart(makeMesh('post_orb_finial', makeLatheProfile(orbProfile, 16), matCap));
        orbMesh.position.set(0, L.postH - 0.008, 0);
        animGroup.add(orbMesh);
        pierMeshes.push(orbMesh);

        const orbCollar = makeMesh('post_orb_collar', new THREE.TorusGeometry(0.088, 0.016, 8, 16), matBrass);
        orbCollar.rotation.x = Math.PI * 0.5;
        orbCollar.position.set(0, L.postH + 0.095, 0);
        animGroup.add(orbCollar);
    } else {
        // lantern_finial: Forged wrought-iron 4-strut carriage lantern with glass panes & emissive core
        const lBase = markNamedPart(makeMesh('lantern_base', bakeConvexEdgeHighlight(makeRoundedBox(0.30, 0.06, 0.30, 0.010, 1, 2.6)), matIron));
        lBase.position.set(0, L.postH + 0.025, 0);
        animGroup.add(lBase);
        pierMeshes.push(lBase);

        const strutGeo = new THREE.CylinderGeometry(0.014, 0.014, 0.32, 6);
        for (const [sx, sz] of [[-1, 1], [1, 1], [-1, -1], [1, -1]]) {
            const strut = makeMesh(`lantern_strut_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, strutGeo, matIron);
            strut.position.set(sx * 0.115, L.postH + 0.20, sz * 0.115);
            animGroup.add(strut);
        }
        strutGeo.dispose();

        const lGlass = markNamedPart(makeMesh('lantern_glass_housing', makeRoundedBox(0.20, 0.28, 0.20, 0.012, 1, 2.6), matGlass, false));
        lGlass.position.set(0, L.postH + 0.20, 0);
        animGroup.add(lGlass);

        const lCore = markNamedPart(makeMesh('lantern_flame_core', makeFaceted(new THREE.OctahedronGeometry(0.068, 0)), matFlame, false));
        lCore.position.set(0, L.postH + 0.19, 0);
        animGroup.add(lCore);

        const lHoodGeo = makeFaceted(new THREE.ConeGeometry(0.24, 0.15, 4));
        lHoodGeo.rotateY(Math.PI * 0.25);
        const lHood = markNamedPart(makeMesh('lantern_roof_hood', bakeConvexEdgeHighlight(lHoodGeo), matIron));
        lHood.position.set(0, L.postH + 0.42, 0);
        animGroup.add(lHood);
        pierMeshes.push(lHood);

        const lSpire = makeMesh('lantern_finial_spire', new THREE.SphereGeometry(0.036, 10, 8), matBrass);
        lSpire.position.set(0, L.postH + 0.515, 0);
        animGroup.add(lSpire);
    }

    // 7. Standard Modular 2m Sockets & Analytical Colliders
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_back', animGroup, [0, 0, L.returnEndZ], [0, Math.PI, 0], { accepts: ['modular_wall'] });
    addSocket('top_stack', animGroup, [0, L.postH, 0], [0, 0, 0], { accepts: ['prop_small'] });

    addAutoCollider(pierMeshes, { name: 'col_corner_pier', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(wingMeshes, { name: 'col_modular_wings', type: 'box', parentNode: animGroup, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}