// Asset: graveyard_iron_fence | Pack: boundary_fence | OpenPoly3D V1.0 Recipe
// 2m modular gothic graveyard wrought-iron fence with stone piers, spear/fleur finials, scrollwork, and optional lantern.
// Grid-locked 2.000m width (alignMode: 'locked'), static_diorama rig, shared aoYRange masonry, and 4-view detail.

export const meta = {
    id: 'graveyard_iron_fence',
    name: 'Graveyard Iron Fence',
    pack: 'boundary_fence',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'perimeter_barrier', 'tiling_fence'],
    sceneTags: ['graveyard', 'cemetery', 'gothic', 'iron', 'fence', 'modular', 'boundary'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'weathered_crypt', options: ['weathered_crypt', 'mossy_abbey', 'obsidian_manor'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        fenceHeight: { type: 'number', group: 'proportion', default: 2.1, min: 1.7, max: 2.5, step: 0.2 },
        picketCount: { type: 'number', group: 'proportion', default: 7, min: 5, max: 9, step: 2 },
        topTrimStyle: { type: 'select', group: 'structure', default: 'spear_scroll', options: ['spear_scroll', 'fleur_crest', 'spiked_plain'] },
        hasLantern: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Crypt Spear & Scroll', values: { colorway: 'weathered_crypt', accentColor: '', fenceHeight: 2.1, picketCount: 7, topTrimStyle: 'spear_scroll', hasLantern: true, nightMode: false } },
        compact_min: { label: 'Low Spiked Fence', values: { colorway: 'weathered_crypt', accentColor: '', fenceHeight: 1.7, picketCount: 5, topTrimStyle: 'spiked_plain', hasLantern: false, nightMode: false } },
        grand_max: { label: 'Tall Manor Fleur', values: { colorway: 'obsidian_manor', accentColor: '#D4A24C', fenceHeight: 2.5, picketCount: 9, topTrimStyle: 'fleur_crest', hasLantern: true, nightMode: false } },
        night_or_state: { label: 'Spectral Night Watch', values: { colorway: 'weathered_crypt', accentColor: '#00E5FF', fenceHeight: 2.1, picketCount: 7, topTrimStyle: 'fleur_crest', hasLantern: true, nightMode: true } },
        alt_silhouette: { label: 'Mossy Abbey Wall', values: { colorway: 'mossy_abbey', accentColor: '#FF9E2C', fenceHeight: 2.3, picketCount: 7, topTrimStyle: 'spiked_plain', hasLantern: true, nightMode: false } }
    },
    relatedAssets: ['graveyard_iron_gate', 'gothic_stone_tombstone', 'crypt_mausoleum_entrance', 'wrought_iron_street_lamp'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile, makeMat, makeMesh, makeGroup,
        makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile,
        makeTaperedTube, makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['weathered_crypt', 'mossy_abbey', 'obsidian_manor'], 'weathered_crypt');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const fenceHeight = clamp(options.fenceHeight, 1.7, 2.5, 2.1);
    const picketCount = clampInt(options.picketCount, 5, 9, 7);
    const topTrimStyle = pick(options.topTrimStyle, ['spear_scroll', 'fleur_crest', 'spiked_plain'], 'spear_scroll');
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
        weathered_crypt: { stone: '#6E7580', trim: '#4F5560', iron: '#343A42', brass: '#C49A48', moss: '#4C6B47', glow: '#FF9E2C', plaqueBg: '#464C56', plaqueInk: '#C8CFD8' },
        mossy_abbey: { stone: '#68736B', trim: '#48524B', iron: '#30363C', brass: '#B68E45', moss: '#3F7241', glow: '#FF9E2C', plaqueBg: '#3E4841', plaqueInk: '#C4D0C6' },
        obsidian_manor: { stone: '#4B505B', trim: '#343842', iron: '#282D35', brass: '#D4A24C', moss: '#3B5843', glow: '#00E5FF', plaqueBg: '#2C303A', plaqueInk: '#DEC58B' }
    };
    const pal = PALETTES[colorway] || PALETTES.weathered_crypt;
    const glowHex = resolveHex(accentColor, pal.glow);

    const hasScrollwork = topTrimStyle !== 'spiked_plain';
    const isFleur = topTrimStyle === 'fleur_crest';

    const L = strictLayout({
        wallW: 2.0,
        pierW: 0.26,
        pierD: 0.34,
        pierX: 0.87,
        pierBaseH: 0.28,
        pierCapH: 0.12,
        pierRoofH: 0.14,
        plinthH: 0.36,
        plinthD: 0.24,
        copingH: 0.075,
        copingD: 0.29,
        innerSpan: 1.48,
        fenceH: fenceHeight,
        pillarH: fenceHeight + 0.08,
        railBotY: 0.56,
        railMidY: 0.435 + (fenceHeight - 0.435) * 0.46,
        railTopY: fenceHeight - 0.22,
        railFriezeY: fenceHeight - 0.42,
        picketTopY: fenceHeight - 0.04,
        picketHalfSpan: 0.64,
        picketW: 0.028,
        railD: 0.044,
        railH: 0.036,
        smooth: roleProfile.smoothness || 2.45
    });

    const matStone = makeMat('mat_fence_stone', 'stone_mineral', {
        color: pal.stone,
        roughness: 0.89,
        metalness: 0.02,
        microTexture: true,
        microKind: 'stone',
        weathering: roleProfile.weatheringPreset || 'subtle',
        aoYRange: [0, L.pillarH + L.pierRoofH]
    });
    const matTrim = makeMat('mat_fence_stone_trim', 'stone_mineral', {
        color: pal.trim,
        roughness: 0.84,
        metalness: 0.04,
        microTexture: true,
        microKind: 'stone',
        weathering: roleProfile.weatheringPreset || 'subtle',
        aoYRange: [0, L.pillarH + L.pierRoofH]
    });
    const matIron = makeMat('mat_fence_iron', 'metal_hardware', {
        color: pal.iron,
        roughness: 0.34,
        metalness: 0.56,
        hdrMetalness: 0.88,
        microTexture: true,
        microKind: 'metal',
        weathering: roleProfile.weatheringPreset || 'subtle'
    });
    const matBrass = makeMat('mat_fence_brass', 'metal_hardware', {
        color: pal.brass,
        roughness: 0.26,
        metalness: 0.58,
        hdrMetalness: 0.90
    });
    const matMoss = makeMat('mat_fence_moss', 'secondary_trim', {
        color: pal.moss,
        roughness: 0.88,
        metalness: 0.02,
        microTexture: true,
        microKind: 'bark'
    });
    const matGlass = makeMat('mat_fence_glass', 'glass_clear', {
        color: '#C8E6F5',
        roughness: 0.12,
        metalness: 0.12,
        transparent: true,
        opacity: 0.34,
        depthWrite: false
    });
    const matGlow = makeMat('mat_fence_glow', 'emissive_core', {
        color: glowHex,
        roughness: 0.14,
        metalness: 0.04,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.85 : 0.28,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.85,
        nightUseAccent: true
    });

    const matPlaqueDecal = makeCanvasDecal('mat_fence_plaque_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = pal.plaqueBg;
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = pal.plaqueInk;
        ctx.lineWidth = 8;
        ctx.strokeRect(14, 14, w - 28, h - 28);
        ctx.lineWidth = 3;
        ctx.strokeRect(24, 24, w - 48, h - 48);

        ctx.strokeStyle = pal.plaqueInk;
        ctx.lineWidth = 7;
        ctx.beginPath();
        ctx.moveTo(w * 0.5, h * 0.20);
        ctx.lineTo(w * 0.5, h * 0.58);
        ctx.moveTo(w * 0.34, h * 0.34);
        ctx.lineTo(w * 0.66, h * 0.34);
        ctx.stroke();

        ctx.fillStyle = pal.plaqueInk;
        ctx.font = 'bold 34px Georgia, serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('SECT IV', w * 0.5, h * 0.72, w - 64);
        ctx.font = '600 22px Georgia, serif';
        ctx.fillText('MDCCCIV', w * 0.5, h * 0.84, w - 64);
    }, { width: 256, height: 256, roughness: 0.82, metalness: 0.04, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.weathered_crypt;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_fence_stone) matByName.mat_fence_stone.color.set(p.stone);
        if (matByName.mat_fence_stone_trim) matByName.mat_fence_stone_trim.color.set(p.trim);
        if (matByName.mat_fence_iron) matByName.mat_fence_iron.color.set(p.iron);
        if (matByName.mat_fence_brass) matByName.mat_fence_brass.color.set(p.brass);
        if (matByName.mat_fence_moss) matByName.mat_fence_moss.color.set(p.moss);
        if (matByName.mat_fence_glow) {
            matByName.mat_fence_glow.color.set(g);
            setDayEmissive(matByName.mat_fence_glow, g, 0.28);
            setNightEmissive(matByName.mat_fence_glow, g, 1.85);
        }
    });

    // 1. Stone Corner Piers (x = ±1.000 flat mating faces, all trims inset |x| <= 0.996)
    const pierShaftH = L.pillarH - L.pierCapH;
    const pierShaftGeo = makeRoundedBox(L.pierW, pierShaftH, L.pierD, 0.012, { segments: 1, smoothness: L.smooth, flatAxes: ['x'] });
    const pierBaseGeo = makeRoundedBox(L.pierW - 0.008, L.pierBaseH, L.pierD + 0.048, 0.014, 2, L.smooth);
    const pierCapitalGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pierW - 0.008, L.pierCapH, L.pierD + 0.056, 0.014, 2, L.smooth));
    const pierRoofGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pierW - 0.024, L.pierRoofH, L.pierD - 0.024, 0.014, { segments: 2, smoothness: 2.3, taper: 0.42, taperAnchor: 'bottom' }));
    const panelH = Math.max(0.55, pierShaftH - L.pierBaseH - 0.28);
    const pierPanelGeo = makeRecessedPanel(L.pierW - 0.08, panelH, 0.048, 0.028, 0.024, 0.008, { upAxis: '+z' });
    const pierPanelBackGeo = makeRecessedPanel(L.pierW - 0.08, panelH, 0.048, 0.028, 0.024, 0.008, { upAxis: '-z' });

    const rFinialBase = 0.048;
    const pierFinialGeo = makeLatheProfile([
        [0, 0],
        [rFinialBase, 0],
        [rFinialBase * 0.92, 0.032],
        [rFinialBase * 0.54, 0.058],
        [rFinialBase * 0.82, 0.11],
        [rFinialBase * 0.72, 0.155],
        [rFinialBase * 0.26, 0.20],
        [0, 0.255]
    ], 10);

    for (const sgn of [-1, 1]) {
        const tag = sgn < 0 ? 'l' : 'r';
        const px = sgn * L.pierX;

        const pier = markNamedPart(makeMesh(`stone_pier_${tag}`, pierShaftGeo, matStone));
        pier.position.set(px, pierShaftH * 0.5, 0);
        animGroup.add(pier);

        const baseCollar = makeMesh(`pier_base_${tag}`, pierBaseGeo, matTrim);
        baseCollar.position.set(px, L.pierBaseH * 0.5, 0);
        animGroup.add(baseCollar);

        const panelY = L.pierBaseH + 0.14 + panelH * 0.5;
        const panelF = makeMesh(`pier_panel_front_${tag}`, pierPanelGeo, matTrim);
        panelF.position.set(px, panelY, L.pierD * 0.5 + 0.010);
        animGroup.add(panelF);

        const panelB = makeMesh(`pier_panel_back_${tag}`, pierPanelBackGeo, matTrim);
        panelB.position.set(px, panelY, -L.pierD * 0.5 - 0.010);
        animGroup.add(panelB);

        const capital = markNamedPart(makeMesh(`pier_capital_${tag}`, pierCapitalGeo, matTrim));
        capital.position.set(px, pierShaftH + L.pierCapH * 0.5, 0);
        animGroup.add(capital);

        const roofCap = makeMesh(`pier_roof_cap_${tag}`, pierRoofGeo, matStone);
        roofCap.position.set(px, L.pillarH + L.pierRoofH * 0.5 - 0.008, 0);
        animGroup.add(roofCap);

        if (hasScrollwork) {
            const finial = markNamedPart(makeMesh(`pier_finial_${tag}`, pierFinialGeo, isFleur ? matBrass : matIron));
            finial.position.set(px, L.pillarH + L.pierRoofH - 0.018, 0);
            animGroup.add(finial);
        }
    }

    pierShaftGeo.dispose();
    pierBaseGeo.dispose();
    pierCapitalGeo.dispose();
    pierRoofGeo.dispose();
    pierPanelGeo.dispose();
    pierPanelBackGeo.dispose();
    pierFinialGeo.dispose();

    // Right pier stone plaque + carved gothic decal
    const plaqueHost = markNamedPart(makeMesh('pier_plaque_r', bakeConvexEdgeHighlight(makeRoundedBox(0.165, 0.21, 0.026, 0.008, 1, 2.5)), matTrim));
    plaqueHost.position.set(L.pierX, L.pierBaseH + 0.14 + panelH * 0.58, L.pierD * 0.5 + 0.022);
    animGroup.add(plaqueHost);
    mountSurfaceDecal('pier_plaque_decal', plaqueHost, matPlaqueDecal, [0.142, 0.184], {
        face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: animGroup
    });

    // 2. Center Low Stone Plinth Wall + Coping + Chiseled Ashlar Relief Stones
    const plinthBase = markNamedPart(makeMesh('fence_plinth_base', makeRoundedBox(L.innerSpan + 0.024, L.plinthH, L.plinthD, 0.014, 2, L.smooth), matStone));
    plinthBase.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinthBase);

    const plinthCoping = markNamedPart(makeMesh('fence_plinth_coping', bakeConvexEdgeHighlight(makeRoundedBox(L.innerSpan + 0.024, L.copingH, L.copingD, 0.014, 2, L.smooth)), matTrim));
    plinthCoping.position.set(0, L.plinthH + L.copingH * 0.5, 0);
    animGroup.add(plinthCoping);

    const ashlarGeo = makeRoundedBox(0.24, 0.115, 0.022, 0.008, 1, 2.4);
    const ashlarSpecs = [
        [-0.44, 0.14, L.plinthD * 0.5 + 0.006, 0.022],
        [0.12, 0.24, L.plinthD * 0.5 + 0.006, -0.018],
        [0.48, 0.12, -L.plinthD * 0.5 - 0.006, 0.020],
        [-0.22, 0.23, -L.plinthD * 0.5 - 0.006, -0.024]
    ];
    for (let i = 0; i < ashlarSpecs.length; i++) {
        const s = ashlarSpecs[i];
        const block = makeMesh(`plinth_ashlar_${i + 1}`, ashlarGeo, matTrim);
        block.position.set(s[0], s[1], s[2]);
        block.rotation.z = s[3] + (rand() - 0.5) * 0.015;
        animGroup.add(block);
    }
    ashlarGeo.dispose();

    // 3. Horizontal Wrought-Iron Rails & Pier Collar Brackets
    const railLen = L.innerSpan + 0.04;
    const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(railLen, L.railH, L.railD, 0.008, 1, 2.6));
    const railYs = hasScrollwork
        ? [
            ['bot', L.railBotY],
            ['mid', L.railMidY],
            ['frieze', L.railFriezeY],
            ['top', L.railTopY]
        ]
        : [
            ['bot', L.railBotY],
            ['mid', L.railMidY],
            ['top', L.railTopY]
        ];

    const bracketGeo = makeRoundedBox(0.036, 0.082, 0.088, 0.008, 1, 2.5);
    for (const [rTag, ry] of railYs) {
        const rail = markNamedPart(makeMesh(`iron_rail_${rTag}`, railGeo, matIron));
        rail.position.set(0, ry, 0);
        animGroup.add(rail);

        if (rTag === 'bot' || rTag === 'top') {
            for (const sgn of [-1, 1]) {
                const b = makeMesh(`rail_collar_${rTag}_${sgn < 0 ? 'l' : 'r'}`, bracketGeo, matIron);
                b.position.set(sgn * (L.innerSpan * 0.5 - 0.006), ry, 0);
                animGroup.add(b);
            }
        }
    }
    railGeo.dispose();
    bracketGeo.dispose();

    // 4. Vertical Wrought-Iron Pickets + Forged Collars + Spear / Fleur-de-Lis Finials
    const picketBotY = L.plinthH + L.copingH - 0.016;
    const picketH = L.picketTopY - picketBotY;
    const picketGeo = makeRoundedBox(L.picketW, picketH, L.picketW, 0.006, 1, 2.6);
    const collarGeo = makeRoundedBox(L.picketW + 0.022, 0.034, L.picketW + 0.022, 0.006, 1, 2.4);

    const spearPts = [
        [-0.014, 0.0],
        [-0.036, 0.052],
        [-0.020, 0.092],
        [0.0, 0.185],
        [0.020, 0.092],
        [0.036, 0.052],
        [0.014, 0.0]
    ];
    const fleurPts = [
        [-0.016, 0.0],
        [-0.022, 0.032],
        [-0.062, 0.058],
        [-0.048, 0.118],
        [-0.024, 0.095],
        [-0.030, 0.145],
        [0.0, 0.220],
        [0.030, 0.145],
        [0.024, 0.095],
        [0.048, 0.118],
        [0.062, 0.058],
        [0.022, 0.032],
        [0.016, 0.0]
    ];
    const finialGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(isFleur ? fleurPts : spearPts, 0.024, 0.006, { axis: 'z', cornerRadius: 0.004 }));

    const picketXs = [];
    for (let i = 0; i < picketCount; i++) {
        const t = picketCount > 1 ? i / (picketCount - 1) : 0.5;
        const px = -L.picketHalfSpan + t * (L.picketHalfSpan * 2);
        picketXs.push(px);

        const isCenter = i === Math.floor(picketCount * 0.5);
        const extraH = isCenter && hasScrollwork ? 0.055 : 0.0;

        const bar = makeMesh(`iron_picket_${i + 1}`, picketGeo, matIron);
        bar.position.set(px, picketBotY + picketH * 0.5, 0);
        animGroup.add(bar);

        const collar = makeMesh(`picket_collar_${i + 1}`, collarGeo, isFleur && isCenter ? matBrass : matIron);
        collar.position.set(px, L.railTopY, 0);
        animGroup.add(collar);

        const finial = makeMesh(`picket_finial_${i + 1}`, finialGeo, isFleur && isCenter ? matBrass : matIron);
        finial.position.set(px, L.picketTopY - 0.012 + extraH * 0.4, 0);
        if (isCenter && hasScrollwork) finial.scale.set(1.18, 1.18, 1.12);
        animGroup.add(finial);
    }
    picketGeo.dispose();
    collarGeo.dispose();
    finialGeo.dispose();

    // 5. Gothic Scrollwork Frieze & Center Crest Medallion
    if (hasScrollwork) {
        const bandMidY = (L.railFriezeY + L.railTopY) * 0.5;
        const bandHalfH = (L.railTopY - L.railFriezeY) * 0.42;
        for (let i = 0; i < picketXs.length - 1; i++) {
            const x0 = picketXs[i];
            const x1 = picketXs[i + 1];
            const xm = (x0 + x1) * 0.5;
            const halfGap = (x1 - x0) * 0.48;
            const scrollPts = [
                [x0 + 0.008, bandMidY - bandHalfH * 0.72, 0],
                [x0 + halfGap * 0.45, bandMidY + bandHalfH * 0.92, 0],
                [xm, bandMidY + bandHalfH * 0.20, 0],
                [x1 - halfGap * 0.45, bandMidY - bandHalfH * 0.92, 0],
                [x1 - 0.008, bandMidY + bandHalfH * 0.72, 0]
            ];
            const scrollGeo = makeTaperedTube(scrollPts, 0.011, 12, 6, { profile: 'round' });
            const scroll = makeMesh(`iron_scroll_${i + 1}`, scrollGeo, matIron);
            animGroup.add(scroll);
            scrollGeo.dispose();
        }

        const crestPts = [
            [0, 0.14], [0.11, 0], [0, -0.14], [-0.11, 0]
        ];
        const crestHole = [
            [0, 0.075], [-0.055, 0], [0, -0.075], [0.055, 0]
        ];
        const crestGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(crestPts, 0.032, 0.006, { axis: 'z', cornerRadius: 0.010, holes: [crestHole] }));
        const crest = markNamedPart(makeMesh('iron_center_crest', crestGeo, isFleur ? matBrass : matIron));
        crest.position.set(0, L.railMidY, 0);
        animGroup.add(crest);
        crestGeo.dispose();
    }

    // 6. Optional Asymmetric Hanging Wrought-Iron Graveyard Lantern (Left Pier Front)
    if (hasLantern) {
        const lanternGrp = makeGroup('graveyard_lantern_group');
        const lx = -L.pierX;
        const mountY = L.pillarH - 0.36;
        const mountZ = L.pierD * 0.5 + 0.008;

        const wallPlate = markNamedPart(makeMesh('lantern_wall_plate', bakeConvexEdgeHighlight(makeRoundedBox(0.085, 0.22, 0.026, 0.008, 1, 2.5)), matIron));
        wallPlate.position.set(lx, mountY, mountZ + 0.008);
        lanternGrp.add(wallPlate);

        const armPts = [
            [lx, mountY + 0.06, mountZ + 0.01],
            [lx, mountY + 0.12, mountZ + 0.11],
            [lx, mountY + 0.10, mountZ + 0.22],
            [lx, mountY + 0.04, mountZ + 0.25]
        ];
        const armGeo = makeTaperedTube(armPts, [0.014, 0.012, 0.011, 0.010], 10, 6);
        const arm = makeMesh('lantern_bracket_arm', armGeo, matIron);
        lanternGrp.add(arm);
        armGeo.dispose();

        const bracePts = [
            [lx, mountY - 0.07, mountZ + 0.01],
            [lx, mountY + 0.01, mountZ + 0.09],
            [lx, mountY + 0.09, mountZ + 0.16]
        ];
        const braceGeo = makeTaperedTube(bracePts, 0.009, 8, 6);
        const brace = makeMesh('lantern_bracket_brace', braceGeo, matIron);
        lanternGrp.add(brace);
        braceGeo.dispose();

        const hangZ = mountZ + 0.245;
        const capTopY = mountY + 0.01;
        const rLantern = 0.078;

        const capGeo = makeLatheProfile([
            [0, 0],
            [rLantern * 1.18, 0],
            [rLantern * 1.06, 0.022],
            [rLantern * 0.52, 0.068],
            [rLantern * 0.22, 0.088],
            [0, 0.102]
        ], 6);
        const lCap = markNamedPart(makeMesh('lantern_cap', capGeo, matIron));
        lCap.position.set(lx, capTopY - 0.085, hangZ);
        lanternGrp.add(lCap);
        capGeo.dispose();

        const baseGeo = makeLatheProfile([
            [0, 0],
            [rLantern * 0.26, 0.018],
            [rLantern * 0.78, 0.048],
            [rLantern * 0.94, 0.066],
            [0, 0.066]
        ], 6);
        const lBase = makeMesh('lantern_base', baseGeo, matIron);
        lBase.position.set(lx, capTopY - 0.285, hangZ);
        lanternGrp.add(lBase);
        baseGeo.dispose();

        const glassGeo = makeLatheProfile([
            [0, 0],
            [rLantern * 0.72, 0],
            [rLantern * 0.86, 0.145],
            [0, 0.145]
        ], 6);
        const lGlass = makeMesh('lantern_glass', glassGeo, matGlass, false);
        lGlass.position.set(lx, capTopY - 0.222, hangZ);
        lanternGrp.add(lGlass);
        glassGeo.dispose();

        const strutGeo = new THREE.CylinderGeometry(0.007, 0.007, 0.155, 6);
        for (let k = 0; k < 4; k++) {
            const ang = (k / 4) * Math.PI * 2 + Math.PI * 0.25;
            const st = makeMesh(`lantern_cage_${k + 1}`, strutGeo, matBrass);
            st.position.set(lx + Math.cos(ang) * rLantern * 0.86, capTopY - 0.150, hangZ + Math.sin(ang) * rLantern * 0.86);
            lanternGrp.add(st);
        }
        strutGeo.dispose();

        const coreGeo = makeFaceted(new THREE.OctahedronGeometry(0.036, 0));
        const lCore = markNamedPart(makeMesh('lantern_glow_core', coreGeo, matGlow, false));
        lCore.position.set(lx, capTopY - 0.155, hangZ);
        lCore.scale.set(0.85, 1.35, 0.85);
        lanternGrp.add(lCore);
        coreGeo.dispose();

        animGroup.add(lanternGrp);
    }

    // 7. Ground Moss Clumps (Asymmetric Base Detail strictly within |x| <= 0.96)
    const mossSpecs = [
        [L.pierX - 0.13, 0.038, L.pierD * 0.5 + 0.015, 0.095, 0.055, 0.075],
        [-L.pierX + 0.14, 0.032, -L.pierD * 0.5 - 0.012, 0.085, 0.048, 0.068]
    ];
    for (let i = 0; i < mossSpecs.length; i++) {
        const m = mossSpecs[i];
        const blobGeo = makeSmoothBlob(1.0, { wSeg: 8, hSeg: 6, amp: 0.18, freq: 2.2, scaleX: m[3], scaleY: m[4], scaleZ: m[5], seed: 19 + i * 7 });
        const clump = makeMesh(`base_moss_clump_${i + 1}`, blobGeo, matMoss);
        clump.position.set(m[0], m[1], m[2]);
        animGroup.add(clump);
        blobGeo.dispose();
    }

    // 8. Standard Modular Snap Sockets & Analytical Collider
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('wall_mount', animGroup, [0, L.railMidY, L.railD * 0.5 + 0.02], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addAutoCollider(animGroup, { name: 'col_graveyard_fence_main', type: 'box', parentNode: animGroup, layer: 'architecture' });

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