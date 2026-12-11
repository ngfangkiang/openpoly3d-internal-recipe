// Asset: modular_fence_corner_post | Pack: boundary_fence | OpenPoly3D V1.0 Recipe
// Archetype: modular_2m_kit | Rig: static_diorama | 2.000m Grid-Locked L-Corner Fence Post
// Proportions: 90-deg corner stone pier + +X main iron wing + +Z return wing

export const meta = {
    id: 'modular_fence_corner_post',
    name: 'Modular Fence Corner Post',
    pack: 'boundary_fence',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'corner_junction', 'tiling_fence'],
    sceneTags: ['fence', 'corner', 'post', 'boundary', 'modular', 'iron', 'stone', 'estate'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'estate_granite', options: ['estate_granite', 'sandstone_manor', 'mossy_courtyard'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wallHeight: { type: 'number', group: 'proportion', default: 2.0, min: 1.6, max: 2.4, step: 0.2 },
        picketRows: { type: 'number', group: 'proportion', default: 6, min: 4, max: 8, step: 1 },
        topTrimStyle: { type: 'select', group: 'structure', default: 'lantern_cap', options: ['lantern_cap', 'spear_finial', 'flat_capstone'] },
        hasCornerBrace: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Estate Lantern Corner', values: { colorway: 'estate_granite', accentColor: '', wallHeight: 2.0, picketRows: 6, topTrimStyle: 'lantern_cap', hasCornerBrace: true, nightMode: false } },
        compact_min: { label: 'Low Capstone Corner', values: { colorway: 'estate_granite', accentColor: '', wallHeight: 1.6, picketRows: 4, topTrimStyle: 'flat_capstone', hasCornerBrace: false, nightMode: false } },
        grand_max: { label: 'Grand Manor Corner', values: { colorway: 'sandstone_manor', accentColor: '', wallHeight: 2.4, picketRows: 8, topTrimStyle: 'lantern_cap', hasCornerBrace: true, nightMode: false } },
        night_or_state: { label: 'Lit Estate Night', values: { colorway: 'estate_granite', accentColor: '#FF9E2C', wallHeight: 2.2, picketRows: 7, topTrimStyle: 'lantern_cap', hasCornerBrace: true, nightMode: true } },
        alt_silhouette: { label: 'Mossy Spear Corner', values: { colorway: 'mossy_courtyard', accentColor: '#3FB950', wallHeight: 2.0, picketRows: 5, topTrimStyle: 'spear_finial', hasCornerBrace: true, nightMode: false } }
    },
    relatedAssets: ['modular_fence_straight_panel', 'modular_fence_iron_gate', 'modular_fence_end_pillar', 'modular_cobble_walkway_2m'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, rand,
        inferSpatialPropRoleProfile, makeMat, makeMesh, makeCanvasDecal,
        mountSurfaceDecal, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
        makeTaperedTube, makeStrutBetween, makeFaceted, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['estate_granite', 'sandstone_manor', 'mossy_courtyard'], 'estate_granite');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wallHeight = clamp(options.wallHeight, 1.6, 2.4, 2.0);
    const picketRows = clampInt(options.picketRows, 4, 8, 6);
    const topTrimStyle = pick(options.topTrimStyle, ['lantern_cap', 'spear_finial', 'flat_capstone'], 'lantern_cap');
    const hasCornerBrace = options.hasCornerBrace !== undefined ? Boolean(options.hasCornerBrace) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, wallHeight, picketRows, topTrimStyle, hasCornerBrace, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: 'modular_2m_kit', sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        estate_granite: { stone: '#767E8A', trim: '#535A66', iron: '#2F353E', brass: '#D4A24C', glass: '#B8E4F8', glow: '#FF9E2C' },
        sandstone_manor: { stone: '#C5AC84', trim: '#927A58', iron: '#35383E', brass: '#D8A852', glass: '#D2ECFA', glow: '#FFB347' },
        mossy_courtyard: { stone: '#647368', trim: '#48544B', iron: '#2A3036', brass: '#C49A4A', glass: '#AEE4D2', glow: '#3FB950' }
    };
    const pal = PALETTES[colorway] || PALETTES.estate_granite;
    const glowHex = resolveHex(accentColor, pal.glow);

    const postH = wallHeight;
    const curbH = 0.34;
    const copingH = 0.06;
    const copingTopY = curbH + copingH;
    const railTopY = postH - 0.34;
    const railBotY = copingTopY + 0.14;
    const railMidY = (railBotY + railTopY) * 0.5;

    const L = strictLayout({
        tileW: 2.0,
        postH,
        pierW: 0.52,
        pierHalfW: 0.26,
        pierX: -0.74,
        pierZ: 0.0,
        shaftW: 0.44,
        curbH,
        copingH,
        copingTopY,
        curbD: 0.28,
        wingXStart: -0.48,
        wingXEnd: 1.0,
        wingXLen: 1.48,
        wingZStart: 0.26,
        wingZEnd: 1.0,
        wingZLen: 0.74,
        railBotY,
        railMidY,
        railTopY,
        picketCountX: picketRows,
        picketCountZ: Math.max(2, Math.round(picketRows * 0.5)),
        smoothness: roleProfile.smoothness || 2.5
    });

    const matStone = makeMat('mat_fence_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.02,
        aoYRange: [0, L.postH], microTexture: true, microKind: 'stone'
    });
    const matTrim = makeMat('mat_fence_trim', 'stone_mineral', {
        color: pal.trim, roughness: 0.84, metalness: 0.04,
        aoYRange: [0, L.postH], microTexture: true, microKind: 'stone'
    });
    const matIron = makeMat('mat_fence_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88,
        microTexture: true, microKind: 'metal'
    });
    const matBrass = makeMat('mat_fence_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matGlass = makeMat('mat_fence_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.12, metalness: 0.10,
        transparent: true, opacity: 0.42, depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_fence_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.04,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.60 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.60, nightUseAccent: true
    });

    const matEmblemDecal = makeCanvasDecal('mat_fence_emblem', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 10;
        ctx.strokeRect(20, 20, w - 40, h - 40);
        ctx.fillStyle = '#2C323B';
        ctx.fillRect(30, 30, w - 60, h - 60);
        ctx.strokeStyle = '#E8C57B';
        ctx.lineWidth = 5;
        ctx.beginPath();
        ctx.moveTo(w * 0.5, 48);
        ctx.lineTo(w * 0.72, h * 0.42);
        ctx.lineTo(w * 0.5, h - 48);
        ctx.lineTo(w * 0.28, h * 0.42);
        ctx.closePath();
        ctx.stroke();
        ctx.fillStyle = '#E8C57B';
        ctx.font = 'bold 42px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('B-01', w * 0.5, h * 0.48, w - 96);
    }, { width: 256, height: 256, roughness: 0.34, metalness: 0.48, transparent: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.estate_granite;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_fence_stone) matByName.mat_fence_stone.color.set(p.stone);
        if (matByName.mat_fence_trim) matByName.mat_fence_trim.color.set(p.trim);
        if (matByName.mat_fence_iron) matByName.mat_fence_iron.color.set(p.iron);
        if (matByName.mat_fence_brass) matByName.mat_fence_brass.color.set(p.brass);
        if (matByName.mat_fence_glass) matByName.mat_fence_glass.color.set(p.glass);
        if (matByName.mat_fence_glow) {
            matByName.mat_fence_glow.color.set(g);
            setDayEmissive(matByName.mat_fence_glow, g, 0.28);
            setNightEmissive(matByName.mat_fence_glow, g, 1.60);
        }
    });

    // ---- 1. Corner Pier Assembly (X in [-1.000, -0.480], Z in [-0.260, +0.260]) ----
    const pierPlinth = markNamedPart(makeMesh(
        'corner_pier_plinth',
        makeRoundedBox(L.pierW, L.curbH, L.pierW, 0.012, { segments: 1, smoothness: L.smoothness, flatAxes: ['x'] }),
        matTrim
    ));
    pierPlinth.position.set(L.pierX, L.curbH * 0.5, L.pierZ);
    animGroup.add(pierPlinth);

    const collarH = 0.08;
    const pierCollar = makeMesh(
        'corner_pier_collar',
        bakeConvexEdgeHighlight(makeRoundedBox(L.pierW - 0.032, collarH, L.pierW - 0.032, 0.012, 2, L.smoothness)),
        matTrim
    );
    pierCollar.position.set(L.pierX, L.curbH + collarH * 0.5, L.pierZ);
    animGroup.add(pierCollar);

    const shaftBotY = L.curbH + collarH;
    const neckH = 0.07;
    const capH = 0.11;
    const shaftTopY = L.postH - neckH - capH;
    const shaftH = shaftTopY - shaftBotY;
    const shaftMidY = (shaftBotY + shaftTopY) * 0.5;

    const pierShaft = markNamedPart(makeMesh(
        'corner_pier_shaft',
        makeRoundedBox(L.shaftW, shaftH, L.shaftW, 0.014, 2, L.smoothness),
        matStone
    ));
    pierShaft.position.set(L.pierX, shaftMidY, L.pierZ);
    animGroup.add(pierShaft);

    const panelH = Math.max(0.42, shaftH - 0.20);
    const panelW = L.shaftW - 0.12;
    const recessFrontGeo = makeRecessedPanel(panelW, panelH, 0.032, 0.04, 0.012, 0.008, { face: '+z' });
    const recessBackGeo = makeRecessedPanel(panelW, panelH, 0.032, 0.04, 0.012, 0.008, { face: '-z' });
    const recessLeftGeo = makeRecessedPanel(0.032, panelH, panelW, 0.04, 0.012, 0.008, { face: '-x' });
    const recessRightGeo = makeRecessedPanel(0.032, panelH, panelW, 0.04, 0.012, 0.008, { face: '+x' });

    const pierPanelFront = makeMesh('pier_recess_front', recessFrontGeo, matTrim);
    pierPanelFront.position.set(L.pierX, shaftMidY, L.pierZ + L.shaftW * 0.5 + 0.004);
    const pierPanelBack = makeMesh('pier_recess_back', recessBackGeo, matTrim);
    pierPanelBack.position.set(L.pierX, shaftMidY, L.pierZ - L.shaftW * 0.5 - 0.004);
    const pierPanelLeft = makeMesh('pier_recess_left', recessLeftGeo, matTrim);
    pierPanelLeft.position.set(L.pierX - L.shaftW * 0.5 - 0.004, shaftMidY, L.pierZ);
    const pierPanelRight = makeMesh('pier_recess_right', recessRightGeo, matTrim);
    pierPanelRight.position.set(L.pierX + L.shaftW * 0.5 + 0.004, shaftMidY, L.pierZ);
    animGroup.add(pierPanelFront, pierPanelBack, pierPanelLeft, pierPanelRight);
    recessFrontGeo.dispose();
    recessBackGeo.dispose();
    recessLeftGeo.dispose();
    recessRightGeo.dispose();

    const plaqueBase = markNamedPart(makeMesh(
        'pier_emblem_plaque',
        bakeConvexEdgeHighlight(makeRoundedBox(0.20, 0.20, 0.022, 0.008, 1, 2.5)),
        matIron
    ));
    plaqueBase.position.set(L.pierX, shaftMidY + 0.06, L.pierZ + L.shaftW * 0.5 + 0.020);
    animGroup.add(plaqueBase);
    mountSurfaceDecal('pier_emblem_decal', plaqueBase, matEmblemDecal, [0.16, 0.16], {
        face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: animGroup
    });

    const pierNeck = makeMesh(
        'corner_pier_neck',
        bakeConvexEdgeHighlight(makeRoundedBox(L.shaftW + 0.036, neckH, L.shaftW + 0.036, 0.010, 1, L.smoothness)),
        matTrim
    );
    pierNeck.position.set(L.pierX, shaftTopY + neckH * 0.5, L.pierZ);
    animGroup.add(pierNeck);

    // Cornice cap strictly inset to |x| <= 0.996m (pierX - 0.256 = -0.996)
    const pierCap = markNamedPart(makeMesh(
        'corner_pier_cap',
        bakeConvexEdgeHighlight(makeRoundedBox(0.512, capH, 0.512, 0.014, 2, L.smoothness)),
        matTrim
    ));
    pierCap.position.set(L.pierX, L.postH - capH * 0.5, L.pierZ);
    animGroup.add(pierCap);

    // ---- 2. Structure Knob: topTrimStyle (lantern_cap | spear_finial | flat_capstone) ----
    if (topTrimStyle === 'lantern_cap') {
        const lBaseH = 0.06;
        const lanternBase = markNamedPart(makeMesh(
            'lantern_pedestal',
            bakeConvexEdgeHighlight(makeRoundedBox(0.28, lBaseH, 0.28, 0.012, 2, 2.4)),
            matIron
        ));
        lanternBase.position.set(L.pierX, L.postH + lBaseH * 0.5 - 0.008, L.pierZ);
        animGroup.add(lanternBase);

        const cageBotY = L.postH + lBaseH - 0.008;
        const cageH = 0.28;
        const cageTopY = cageBotY + cageH;
        const cOff = 0.095;
        let idx = 1;
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                makeStrutBetween(
                    `lantern_strut_${idx++}`,
                    [L.pierX + sx * cOff, cageBotY, L.pierZ + sz * cOff],
                    [L.pierX + sx * (cOff + 0.018), cageTopY, L.pierZ + sz * (cOff + 0.018)],
                    [0.012, 0.012], matIron, { embed: 0.012, radialSeg: 6, parent: animGroup }
                );
            }
        }

        const lanternGlass = markNamedPart(makeMesh(
            'lantern_glass_housing',
            makeRoundedBox(0.175, cageH - 0.02, 0.175, 0.012, 1, 2.4),
            matGlass, false
        ));
        lanternGlass.position.set(L.pierX, cageBotY + cageH * 0.5, L.pierZ);
        animGroup.add(lanternGlass);

        const lanternCore = markNamedPart(makeMesh(
            'lantern_glow_core',
            makeFaceted(new THREE.OctahedronGeometry(0.056, 0)),
            matGlow, false
        ));
        lanternCore.position.set(L.pierX, cageBotY + cageH * 0.5, L.pierZ);
        animGroup.add(lanternCore);

        const roofGeo = makeLatheProfile([
            [0.0, 0.0], [0.165, 0.0], [0.155, 0.032], [0.095, 0.095], [0.032, 0.135], [0.0, 0.145]
        ], 4);
        const lanternRoof = markNamedPart(makeMesh('lantern_roof', bakeConvexEdgeHighlight(roofGeo), matIron));
        lanternRoof.rotation.y = Math.PI * 0.25;
        lanternRoof.position.set(L.pierX, cageTopY - 0.008, L.pierZ);
        animGroup.add(lanternRoof);
        roofGeo.dispose();

        const finialGeo = makeLatheProfile([
            [0.0, 0.0], [0.028, 0.0], [0.032, 0.025], [0.012, 0.062], [0.0, 0.082]
        ], 10);
        const lanternFinial = makeMesh('lantern_finial_tip', finialGeo, matBrass);
        lanternFinial.position.set(L.pierX, cageTopY + 0.132, L.pierZ);
        animGroup.add(lanternFinial);
        finialGeo.dispose();
    } else if (topTrimStyle === 'spear_finial') {
        const plinthStep = markNamedPart(makeMesh(
            'finial_stone_plinth',
            bakeConvexEdgeHighlight(makeRoundedBox(0.34, 0.075, 0.34, 0.012, 2, 2.5)),
            matStone
        ));
        plinthStep.position.set(L.pierX, L.postH + 0.030, L.pierZ);
        animGroup.add(plinthStep);

        const obeliskGeo = makeLatheProfile([
            [0.0, 0.0], [0.105, 0.0], [0.092, 0.045], [0.068, 0.095],
            [0.088, 0.155], [0.046, 0.285], [0.018, 0.365], [0.0, 0.420]
        ], 8);
        const obelisk = markNamedPart(makeMesh('pier_spear_finial', bakeConvexEdgeHighlight(obeliskGeo), matIron));
        obelisk.position.set(L.pierX, L.postH + 0.060, L.pierZ);
        animGroup.add(obelisk);
        obeliskGeo.dispose();

        const brassRingGeo = makeLatheProfile([
            [0.0, 0.0], [0.108, 0.0], [0.114, 0.022], [0.102, 0.044], [0.0, 0.044]
        ], 12);
        const brassRing = makeMesh('finial_brass_collar', brassRingGeo, matBrass);
        brassRing.position.set(L.pierX, L.postH + 0.064, L.pierZ);
        animGroup.add(brassRing);
        brassRingGeo.dispose();

        const studGeo = makeRoundedBox(0.056, 0.044, 0.056, 0.010, 1, 2.4);
        let si = 1;
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const stud = makeMesh(`cap_corner_stud_${si++}`, studGeo, matBrass);
                stud.position.set(L.pierX + sx * 0.19, L.postH + 0.016, L.pierZ + sz * 0.19);
                animGroup.add(stud);
            }
        }
        studGeo.dispose();
    } else {
        const capTop = markNamedPart(makeMesh(
            'flat_capstone_tier',
            bakeConvexEdgeHighlight(makeRoundedBox(0.40, 0.068, 0.40, 0.012, 2, 2.5)),
            matStone
        ));
        capTop.position.set(L.pierX, L.postH + 0.028, L.pierZ);
        animGroup.add(capTop);

        const capBadgeGeo = makeLatheProfile([
            [0.0, 0.0], [0.095, 0.0], [0.092, 0.018], [0.072, 0.028], [0.0, 0.028]
        ], 12);
        const capBadge = makeMesh('capstone_survey_medallion', capBadgeGeo, matBrass);
        capBadge.position.set(L.pierX, L.postH + 0.058, L.pierZ);
        animGroup.add(capBadge);
        capBadgeGeo.dispose();
    }

    // ---- 3. +X Main Fence Wing (X in [-0.480, +1.000], Z centered at 0) ----
    const wingXMid = (L.wingXStart + L.wingXEnd) * 0.5;
    const wingXCurb = markNamedPart(makeMesh(
        'wing_x_curb',
        makeRoundedBox(L.wingXLen, L.curbH, L.curbD, 0.010, { segments: 1, smoothness: L.smoothness, flatAxes: ['x'] }),
        matStone
    ));
    wingXCurb.position.set(wingXMid, L.curbH * 0.5, 0);
    animGroup.add(wingXCurb);

    const wingXCopingLen = L.wingXLen - 0.006;
    const wingXCoping = markNamedPart(makeMesh(
        'wing_x_coping',
        makeRoundedBox(wingXCopingLen, L.copingH, L.curbD + 0.036, 0.010, { segments: 1, smoothness: L.smoothness, flatAxes: ['x'] }),
        matTrim
    ));
    wingXCoping.position.set(L.wingXEnd - wingXCopingLen * 0.5, L.curbH + L.copingH * 0.5, 0);
    animGroup.add(wingXCoping);

    const railXSpan = L.wingXLen + 0.04;
    const railXGeo = makeRoundedBox(railXSpan, 0.042, 0.046, 0.008, { segments: 1, smoothness: 2.5, flatAxes: ['x'] });
    for (const [rName, rY] of [['wing_x_rail_bot', L.railBotY], ['wing_x_rail_mid', L.railMidY], ['wing_x_rail_top', L.railTopY]]) {
        const rail = markNamedPart(makeMesh(rName, railXGeo, matIron));
        rail.position.set(L.wingXEnd - railXSpan * 0.5, rY, 0);
        animGroup.add(rail);
    }
    railXGeo.dispose();

    const picketH = (L.railTopY + 0.085) - (L.copingTopY - 0.015);
    const picketCenterY = (L.copingTopY - 0.015) + picketH * 0.5;
    const picketGeo = makeRoundedBox(0.028, picketH, 0.028, 0.006, 1, 2.4);
    const spearGeo = makeLatheProfile([
        [0.0, 0.0], [0.020, 0.0], [0.028, 0.032], [0.015, 0.088], [0.0, 0.132]
    ], 4);

    const xInnerStart = L.wingXStart + 0.13;
    const xInnerEnd = L.wingXEnd - 0.11;
    const xStep = (xInnerEnd - xInnerStart) / Math.max(1, L.picketCountX - 1);
    for (let i = 0; i < L.picketCountX; i++) {
        const px = xInnerStart + i * xStep;
        const picket = makeMesh(`wing_x_picket_${i + 1}`, picketGeo, matIron);
        picket.position.set(px, picketCenterY, 0);
        const spear = makeMesh(`wing_x_spear_${i + 1}`, spearGeo, i % 2 === 0 ? matBrass : matIron);
        spear.position.set(px, L.railTopY + 0.075, 0);
        spear.rotation.y = Math.PI * 0.25;
        animGroup.add(picket, spear);
    }

    // ---- 4. +Z 90-Deg Return Fence Wing (Z in [+0.260, +1.000], X centered at pierX) ----
    const wingZMid = (L.wingZStart + L.wingZEnd) * 0.5;
    const wingZCurb = markNamedPart(makeMesh(
        'wing_z_curb',
        makeRoundedBox(L.curbD, L.curbH, L.wingZLen, 0.010, { segments: 1, smoothness: L.smoothness, flatAxes: ['z'] }),
        matStone
    ));
    wingZCurb.position.set(L.pierX, L.curbH * 0.5, wingZMid);
    animGroup.add(wingZCurb);

    const wingZCopingLen = L.wingZLen - 0.006;
    const wingZCoping = markNamedPart(makeMesh(
        'wing_z_coping',
        makeRoundedBox(L.curbD + 0.036, L.copingH, wingZCopingLen, 0.010, { segments: 1, smoothness: L.smoothness, flatAxes: ['z'] }),
        matTrim
    ));
    wingZCoping.position.set(L.pierX, L.curbH + L.copingH * 0.5, L.wingZEnd - wingZCopingLen * 0.5);
    animGroup.add(wingZCoping);

    const railZSpan = L.wingZLen + 0.04;
    const railZGeo = makeRoundedBox(0.046, 0.042, railZSpan, 0.008, { segments: 1, smoothness: 2.5, flatAxes: ['z'] });
    for (const [rName, rY] of [['wing_z_rail_bot', L.railBotY], ['wing_z_rail_mid', L.railMidY], ['wing_z_rail_top', L.railTopY]]) {
        const rail = markNamedPart(makeMesh(rName, railZGeo, matIron));
        rail.position.set(L.pierX, rY, L.wingZEnd - railZSpan * 0.5);
        animGroup.add(rail);
    }
    railZGeo.dispose();

    const zInnerStart = L.wingZStart + 0.14;
    const zInnerEnd = L.wingZEnd - 0.11;
    const zStep = (zInnerEnd - zInnerStart) / Math.max(1, L.picketCountZ - 1);
    for (let i = 0; i < L.picketCountZ; i++) {
        const pz = zInnerStart + i * zStep;
        const picket = makeMesh(`wing_z_picket_${i + 1}`, picketGeo, matIron);
        picket.position.set(L.pierX, picketCenterY, pz);
        const spear = makeMesh(`wing_z_spear_${i + 1}`, spearGeo, i % 2 === 0 ? matBrass : matIron);
        spear.position.set(L.pierX, L.railTopY + 0.075, pz);
        spear.rotation.y = Math.PI * 0.25;
        animGroup.add(picket, spear);
    }
    picketGeo.dispose();
    spearGeo.dispose();

    // ---- 5. Anti-Tiling Ashlar Relief Stones on Curbs ----
    const ashlarGeo = makeRoundedBox(0.22, 0.12, 0.022, 0.006, 1, 2.5);
    const ashlarPositions = [
        [-0.14, 0.16, L.curbD * 0.5 + 0.005, 0],
        [0.48, 0.20, L.curbD * 0.5 + 0.005, 0],
        [0.18, 0.15, -(L.curbD * 0.5 + 0.005), 0],
        [L.pierX + L.curbD * 0.5 + 0.005, 0.17, 0.62, Math.PI * 0.5]
    ];
    for (let i = 0; i < ashlarPositions.length; i++) {
        const [ax, ay, az, aRotY] = ashlarPositions[i];
        const stone = makeMesh(`curb_ashlar_${i + 1}`, ashlarGeo, matTrim);
        stone.position.set(ax, ay, az);
        stone.rotation.set((rand() - 0.5) * 0.03, aRotY, (rand() - 0.5) * 0.03);
        animGroup.add(stone);
    }
    ashlarGeo.dispose();

    // ---- 6. Structure Knob: hasCornerBrace (forged collar, scroll brackets & bolts) ----
    if (hasCornerBrace) {
        const bandW = L.shaftW + 0.024;
        const ironBand = markNamedPart(makeMesh(
            'pier_iron_collar_band',
            bakeConvexEdgeHighlight(makeRoundedBox(bandW, 0.052, bandW, 0.008, 1, 2.6)),
            matIron
        ));
        ironBand.position.set(L.pierX, L.railTopY, L.pierZ);
        animGroup.add(ironBand);

        const scrollXGeo = makeTaperedTube([
            [L.pierX + L.shaftW * 0.5 - 0.02, L.railTopY - 0.28, 0],
            [L.wingXStart + 0.09, L.railTopY - 0.21, 0],
            [L.wingXStart + 0.19, L.railTopY - 0.09, 0],
            [L.wingXStart + 0.26, L.railTopY + 0.01, 0]
        ], [0.016, 0.014, 0.013, 0.015], 12, 8, { profile: 'rect', aspect: 0.7 });
        const scrollX = markNamedPart(makeMesh('corner_brace_scroll_x', scrollXGeo, matIron));
        animGroup.add(scrollX);
        scrollXGeo.dispose();

        const scrollZGeo = makeTaperedTube([
            [L.pierX, L.railTopY - 0.28, L.pierZ + L.shaftW * 0.5 - 0.02],
            [L.pierX, L.railTopY - 0.21, L.wingZStart + 0.09],
            [L.pierX, L.railTopY - 0.09, L.wingZStart + 0.19],
            [L.pierX, L.railTopY + 0.01, L.wingZStart + 0.26]
        ], [0.016, 0.014, 0.013, 0.015], 12, 8, { profile: 'rect', aspect: 0.7 });
        const scrollZ = markNamedPart(makeMesh('corner_brace_scroll_z', scrollZGeo, matIron));
        animGroup.add(scrollZ);
        scrollZGeo.dispose();

        const rBolt = 0.016;
        const boltGeo = makeRoundedBox(rBolt * 2, rBolt * 2, rBolt * 2, 0.005, 1, 2.4);
        const boltCoords = [
            [L.pierX, L.railTopY, L.pierZ + bandW * 0.5 + 0.006],
            [L.pierX, L.railTopY, L.pierZ - bandW * 0.5 - 0.006],
            [L.pierX - bandW * 0.5 - 0.006, L.railTopY, L.pierZ],
            [L.pierX + bandW * 0.5 + 0.006, L.railTopY, L.pierZ]
        ];
        for (let i = 0; i < boltCoords.length; i++) {
            const bolt = makeMesh(`collar_brass_bolt_${i + 1}`, boltGeo, matBrass);
            bolt.position.set(boltCoords[i][0], boltCoords[i][1], boltCoords[i][2]);
            animGroup.add(bolt);
        }
        boltGeo.dispose();
    }

    // ---- 7. Modular 2m Snap Sockets & Analytical Colliders ----
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_fence', 'modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_fence', 'modular_wall'] });
    addSocket('snap_corner_return', animGroup, [L.pierX, 0, 1.0], [0, 0, 0], { accepts: ['modular_fence', 'modular_wall'] });

    addAutoCollider([pierPlinth, pierShaft, pierCap], { name: 'col_corner_pier', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider([wingXCurb, wingXCoping], { name: 'col_wing_x', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider([wingZCurb, wingZCoping], { name: 'col_wing_z', type: 'box', parentNode: animGroup, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}