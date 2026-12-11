// Asset: urban_brick_fence | Pack: boundary_fence | OpenPoly3D V1.0 Recipe
// 2.000m modular urban brick fence with stone coping, wrought-iron top trim, and optional post lantern.
export const meta = {
    id: 'urban_brick_fence',
    name: 'Urban Brick Fence',
    pack: 'boundary_fence',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'tiling_wall', 'urban_perimeter'],
    sceneTags: ['urban', 'brick', 'fence', 'boundary', 'modular', 'iron', 'city'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'red_brick', options: ['red_brick', 'brownstone_slate', 'weathered_ochre'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        fenceHeight: { type: 'number', group: 'proportion', default: 1.8, min: 1.4, max: 2.2, step: 0.2 },
        brickRows: { type: 'number', group: 'proportion', default: 4, min: 3, max: 6, step: 1 },
        topTrimStyle: { type: 'select', group: 'structure', default: 'spear_iron', options: ['spear_iron', 'arch_scroll', 'solid_brick'] },
        hasPostLantern: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Classic Brick & Spear Iron',
            values: { colorway: 'red_brick', accentColor: '', fenceHeight: 1.8, brickRows: 4, topTrimStyle: 'spear_iron', hasPostLantern: true, nightMode: false }
        },
        compact_min: {
            label: 'Low Solid Brick Wall',
            values: { colorway: 'red_brick', accentColor: '', fenceHeight: 1.4, brickRows: 3, topTrimStyle: 'solid_brick', hasPostLantern: false, nightMode: false }
        },
        grand_max: {
            label: 'Tall Brownstone Arch Fence',
            values: { colorway: 'brownstone_slate', accentColor: '', fenceHeight: 2.2, brickRows: 5, topTrimStyle: 'arch_scroll', hasPostLantern: true, nightMode: false }
        },
        night_or_state: {
            label: 'Lit Evening Perimeter',
            values: { colorway: 'red_brick', accentColor: '#FF9E2C', fenceHeight: 2.0, brickRows: 4, topTrimStyle: 'spear_iron', hasPostLantern: true, nightMode: true }
        },
        alt_silhouette: {
            label: 'Ochre High-Masonry Scroll',
            values: { colorway: 'weathered_ochre', accentColor: '#3FB950', fenceHeight: 1.6, brickRows: 6, topTrimStyle: 'arch_scroll', hasPostLantern: false, nightMode: false }
        }
    },
    relatedAssets: ['urban_brick_fence_gate', 'urban_brick_fence_corner', 'cast_iron_street_lamp', 'concrete_sidewalk_curb'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeStrutBetween, makeRoundedBox, makeRecessedPanel,
        makeBeveledExtrude, makeLatheProfile, makeTaperedTube, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['red_brick', 'brownstone_slate', 'weathered_ochre'], 'red_brick');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const fenceHeight = clamp(options.fenceHeight, 1.4, 2.2, 1.8);
    const brickRows = clampInt(options.brickRows, 3, 6, 4);
    const topTrimStyle = pick(options.topTrimStyle, ['spear_iron', 'arch_scroll', 'solid_brick'], 'spear_iron');
    const hasPostLantern = options.hasPostLantern !== undefined ? Boolean(options.hasPostLantern) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, fenceHeight, brickRows, topTrimStyle, hasPostLantern, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        red_brick: { brick: '#9E4B3B', brickAlt: '#823B2E', stone: '#B6B2A8', stoneDark: '#87837A', iron: '#343A42', brass: '#D4A24C', bulb: '#FF9E2C' },
        brownstone_slate: { brick: '#6E5046', brickAlt: '#563D35', stone: '#7C828C', stoneDark: '#595F68', iron: '#2A3038', brass: '#C99A4E', bulb: '#FFB74D' },
        weathered_ochre: { brick: '#B58958', brickAlt: '#946D42', stone: '#C9C0AE', stoneDark: '#9A9180', iron: '#383E3A', brass: '#CFA452', bulb: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.red_brick;
    const bulbHex = resolveHex(accentColor, pal.bulb);

    const plinthH = 0.22;
    const copingH = 0.085;
    const rawBrickH = 0.20 + brickRows * 0.135;
    const maxLowerBrickH = topTrimStyle === 'solid_brick' ? fenceHeight - plinthH - copingH - 0.28 : fenceHeight - plinthH - copingH - 0.36;
    const brickH = Math.min(rawBrickH, Math.max(0.46, maxLowerBrickH));
    const copingTopY = plinthH + brickH + copingH;

    const L = strictLayout({
        wallW: 2.0,
        fenceH: fenceHeight,
        wallD: 0.26,
        plinthH,
        brickH,
        copingH,
        copingTopY,
        pierW: 0.276,
        pierD: 0.36,
        pierX: 0.854,
        pierCapH: 0.075,
        pierShaftH: fenceHeight - 0.075,
        pierCapTopY: fenceHeight,
        spanW: 1.432,
        ironBotY: copingTopY + 0.07,
        ironTopY: fenceHeight - 0.12,
        rPicket: 0.013,
        rScroll: 0.009,
        smooth: roleProfile.smoothness || 2.4
    });

    const matBrick = makeMat('mat_fence_brick', 'stone_mineral', {
        color: pal.brick, roughness: 0.89, metalness: 0.02, microKind: 'stone',
        weathering: roleProfile.weatheringPreset, aoYRange: [0, L.fenceH]
    });
    const matBrickAlt = makeMat('mat_fence_brick_alt', 'stone_mineral', {
        color: pal.brickAlt, roughness: 0.86, metalness: 0.02, microKind: 'stone',
        weathering: roleProfile.weatheringPreset, aoYRange: [0, L.fenceH]
    });
    const matStone = makeMat('mat_fence_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.84, metalness: 0.03, microKind: 'stone',
        weathering: roleProfile.weatheringPreset, aoYRange: [0, L.fenceH]
    });
    const matStoneDark = makeMat('mat_fence_stone_dark', 'stone_mineral', {
        color: pal.stoneDark, roughness: 0.87, metalness: 0.03, microKind: 'stone',
        aoYRange: [0, L.fenceH]
    });
    const matIron = makeMat('mat_fence_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.32, metalness: 0.56, hdrMetalness: 0.88, microKind: 'metal'
    });
    const matBrass = makeMat('mat_fence_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.58, hdrMetalness: 0.90
    });
    const matGlass = makeMat('mat_lantern_glass', 'glass_clear', {
        color: '#DCEEF8', roughness: 0.12, metalness: 0.12, transparent: true, opacity: 0.56, depthWrite: false
    });
    const matBulb = makeMat('mat_lantern_bulb', 'emissive_core', {
        color: bulbHex, roughness: 0.14, metalness: 0.05,
        emissive: bulbHex, emissiveIntensity: nightMode ? 1.75 : 0.25,
        dayEmissive: bulbHex, dayEmissiveIntensity: 0.25,
        nightEmissive: bulbHex, nightEmissiveIntensity: 1.75,
        nightUseAccent: true
    });

    const plaqueDecalMat = makeCanvasDecal('mat_fence_plaque_decal', (ctx, w, h) => {
        ctx.fillStyle = '#252B32';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 10;
        ctx.strokeRect(12, 12, w - 24, h - 24);
        ctx.fillStyle = '#F2E7D0';
        ctx.font = 'bold 54px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('NO. 18', w * 0.5, h * 0.44, w - 48);
        ctx.fillStyle = '#D4A24C';
        ctx.font = 'bold 26px sans-serif';
        ctx.fillText('OAK LANE', w * 0.5, h * 0.74, w - 48);
    }, { width: 256, height: 160, roughness: 0.38, metalness: 0.35, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.red_brick;
        const bHex = rHex(applied.accentColor, p.bulb);
        if (matByName.mat_fence_brick) matByName.mat_fence_brick.color.set(p.brick);
        if (matByName.mat_fence_brick_alt) matByName.mat_fence_brick_alt.color.set(p.brickAlt);
        if (matByName.mat_fence_stone) matByName.mat_fence_stone.color.set(p.stone);
        if (matByName.mat_fence_stone_dark) matByName.mat_fence_stone_dark.color.set(p.stoneDark);
        if (matByName.mat_fence_iron) matByName.mat_fence_iron.color.set(p.iron);
        if (matByName.mat_fence_brass) matByName.mat_fence_brass.color.set(p.brass);
        if (matByName.mat_lantern_bulb) {
            matByName.mat_lantern_bulb.color.set(bHex);
            setDayEmissive(matByName.mat_lantern_bulb, bHex, 0.25);
            setNightEmissive(matByName.mat_lantern_bulb, bHex, 1.75);
        }
    });

    // Primary 2.000m grid-locked horizontal masonry courses (flat X mating faces)
    const plinth = markNamedPart(makeMesh(
        'fence_plinth',
        makeRoundedBox(L.wallW, L.plinthH, L.wallD + 0.06, 0.012, { segments: 1, smoothness: L.smooth, flatAxes: ['x'] }),
        matStoneDark
    ));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const brickWall = markNamedPart(makeMesh(
        'brick_wall_main',
        makeRoundedBox(L.wallW, L.brickH, L.wallD, 0.010, { segments: 1, smoothness: L.smooth, flatAxes: ['x'] }),
        matBrick
    ));
    brickWall.position.set(0, L.plinthH + L.brickH * 0.5, 0);
    animGroup.add(brickWall);

    const coping = markNamedPart(makeMesh(
        'brick_coping',
        bakeConvexEdgeHighlight(makeRoundedBox(L.wallW, L.copingH, L.wallD + 0.065, 0.014, { segments: 1, smoothness: L.smooth, flatAxes: ['x'] })),
        matStone
    ));
    coping.position.set(0, L.plinthH + L.brickH + L.copingH * 0.5, 0);
    animGroup.add(coping);

    // Recessed brick relief panels on both front (+Z) and back (-Z) faces
    const recessH = Math.max(0.24, L.brickH - 0.14);
    const recessGeo = makeRecessedPanel(L.spanW - 0.14, recessH, 0.036, 0.048, 0.016, 0.008);
    for (const [zSign, tag] of [[1, 'front'], [-1, 'back']]) {
        const panel = makeMesh(`brick_recess_${tag}`, recessGeo, matBrickAlt);
        panel.position.set(0, L.plinthH + L.brickH * 0.5, zSign * (L.wallD * 0.5 + 0.006));
        if (zSign < 0) panel.rotation.y = Math.PI;
        animGroup.add(panel);
    }
    recessGeo.dispose();

    // Deterministic protruding brick headers for anti-tiling rhythm (front & back, strictly inboard)
    const headerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.21, 0.072, 0.022, 0.006, 1, 2.4));
    const headerCoords = [
        [-0.46, 0.24, 1], [0.12, 0.52, 1], [0.48, 0.78, 1], [-0.18, 0.74, 1],
        [-0.42, 0.68, -1], [0.22, 0.30, -1], [0.46, 0.64, -1], [-0.14, 0.42, -1]
    ];
    for (let i = 0; i < headerCoords.length; i++) {
        const [hx, hyFrac, hzSign] = headerCoords[i];
        const hy = L.plinthH + 0.07 + hyFrac * Math.max(0.24, L.brickH - 0.14);
        const hMesh = makeMesh(`brick_header_${i + 1}`, headerGeo, i % 2 === 0 ? matBrickAlt : matBrick);
        hMesh.position.set(hx + (rand() - 0.5) * 0.03, hy, hzSign * (L.wallD * 0.5 + 0.011));
        hMesh.rotation.z = (rand() - 0.5) * 0.025;
        animGroup.add(hMesh);
    }
    headerGeo.dispose();

    // Left & Right framed brick piers (strictly inset within |x| <= 0.996m to prevent inter-tile Z-fighting)
    const pierGeo = makeRoundedBox(L.pierW, L.pierShaftH, L.pierD, 0.014, 2, L.smooth);
    const pierBaseGeo = makeRoundedBox(L.pierW + 0.008, L.plinthH + 0.04, L.pierD + 0.04, 0.014, 1, L.smooth);
    const pierCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pierW + 0.008, L.pierCapH, L.pierD + 0.044, 0.014, 2, L.smooth));
    const pierFinialGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pierW * 0.68, 0.046, L.pierD * 0.68, 0.010, { segments: 1, smoothness: 2.3, taper: 0.62 }));
    const quoinGeo = makeRoundedBox(L.pierW + 0.006, 0.095, L.pierD + 0.022, 0.009, 1, 2.4);

    let rightPierMesh = null;
    for (const sgn of [-1, 1]) {
        const tag = sgn < 0 ? 'l' : 'r';
        const px = sgn * L.pierX;

        const pier = markNamedPart(makeMesh(`fence_pier_${tag}`, pierGeo, matBrick));
        pier.position.set(px, L.pierShaftH * 0.5, 0);
        animGroup.add(pier);
        if (sgn > 0) rightPierMesh = pier;

        const pBase = makeMesh(`pier_base_${tag}`, pierBaseGeo, matStoneDark);
        pBase.position.set(px, (L.plinthH + 0.04) * 0.5, 0);
        animGroup.add(pBase);

        const pCap = markNamedPart(makeMesh(`pier_cap_${tag}`, pierCapGeo, matStone));
        pCap.position.set(px, L.pierShaftH + L.pierCapH * 0.5, 0);
        animGroup.add(pCap);

        if (!(sgn < 0 && hasPostLantern)) {
            const pFinial = makeMesh(`pier_finial_${tag}`, pierFinialGeo, matStone);
            pFinial.position.set(px, L.pierCapTopY + 0.020, 0);
            animGroup.add(pFinial);
        }

        for (let q = 0; q < 2; q++) {
            const qy = L.plinthH + 0.24 + q * (L.pierShaftH - L.plinthH - 0.44);
            const quoin = makeMesh(`pier_quoin_${tag}_${q + 1}`, quoinGeo, matStone);
            quoin.position.set(px, qy, 0);
            animGroup.add(quoin);
        }
    }
    pierGeo.dispose();
    pierBaseGeo.dispose();
    pierCapGeo.dispose();
    pierFinialGeo.dispose();
    quoinGeo.dispose();

    // Address plaque + decal on right pier front face (+Z) for hero asymmetry
    if (rightPierMesh) {
        const plaqueFrame = markNamedPart(makeMesh('pier_plaque_frame', makeRoundedBox(0.185, 0.125, 0.020, 0.006, 1, 2.4), matBrass));
        const plaqueY = Math.min(L.pierShaftH - 0.24, Math.max(L.plinthH + 0.56, L.fenceH * 0.62));
        plaqueFrame.position.set(L.pierX, plaqueY, L.pierD * 0.5 + 0.008);
        animGroup.add(plaqueFrame);
        mountSurfaceDecal('pier_plaque_decal', plaqueFrame, plaqueDecalMat, [0.165, 0.105], {
            face: '+z', surfaceOffset: 0.0035, conformToSurface: false
        });
    }

    // Upper section driven by topTrimStyle structure knob
    if (topTrimStyle === 'solid_brick') {
        const upperH = Math.max(0.22, L.fenceH - L.copingTopY - 0.08);
        const upperPanel = markNamedPart(makeMesh(
            'upper_brick_panel',
            makeRoundedBox(L.spanW + 0.04, upperH, L.wallD - 0.04, 0.010, 1, L.smooth),
            matBrick
        ));
        upperPanel.position.set(0, L.copingTopY + upperH * 0.5, 0);
        animGroup.add(upperPanel);

        const upperRecessGeo = makeRecessedPanel(L.spanW - 0.20, Math.max(0.14, upperH - 0.09), 0.032, 0.042, 0.014, 0.007);
        for (const [zSign, tag] of [[1, 'front'], [-1, 'back']]) {
            const uRec = makeMesh(`upper_brick_recess_${tag}`, upperRecessGeo, matBrickAlt);
            uRec.position.set(0, L.copingTopY + upperH * 0.5, zSign * ((L.wallD - 0.04) * 0.5 + 0.006));
            if (zSign < 0) uRec.rotation.y = Math.PI;
            animGroup.add(uRec);
        }
        upperRecessGeo.dispose();

        const topCornice = markNamedPart(makeMesh(
            'upper_coping_rail',
            bakeConvexEdgeHighlight(makeRoundedBox(L.wallW, 0.08, L.wallD + 0.02, 0.012, { segments: 1, smoothness: L.smooth, flatAxes: ['x'] })),
            matStone
        ));
        topCornice.position.set(0, L.copingTopY + upperH + 0.04, 0);
        animGroup.add(topCornice);
    } else {
        const railSpanW = L.spanW + 0.08;
        const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(railSpanW, 0.036, 0.042, 0.007, 1, 2.5));
        const botRail = markNamedPart(makeMesh('iron_rail_bottom', railGeo, matIron));
        botRail.position.set(0, L.ironBotY, 0);
        animGroup.add(botRail);

        const topRailY = topTrimStyle === 'arch_scroll' ? L.ironTopY - 0.06 : L.ironTopY;
        const topRail = markNamedPart(makeMesh('iron_rail_top', railGeo, matIron));
        topRail.position.set(0, topRailY, 0);
        animGroup.add(topRail);
        railGeo.dispose();

        const picketCount = 7;
        const picketStep = (L.spanW - 0.16) / (picketCount - 1);
        const picketStartX = -(L.spanW - 0.16) * 0.5;
        const collarGeo = new THREE.CylinderGeometry(L.rPicket * 1.48, L.rPicket * 1.48, 0.026, 8);
        const spearGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
            [[0, 0.105], [0.028, 0.032], [0.015, 0.0], [-0.015, 0.0], [-0.028, 0.032]],
            0.018, 0.004, { axis: 'z', cornerRadius: 0.003 }
        ));

        for (let i = 0; i < picketCount; i++) {
            const px = picketStartX + i * picketStep;
            const normX = Math.abs(px) / (L.spanW * 0.5);
            const archBoost = topTrimStyle === 'arch_scroll' ? (1 - normX * normX) * 0.11 : 0;
            const pBot = L.copingTopY - 0.012;
            const pTop = (topTrimStyle === 'spear_iron' ? topRailY + 0.04 : topRailY + archBoost);
            const pH = Math.max(0.18, pTop - pBot);

            const picketGeo = new THREE.CylinderGeometry(L.rPicket, L.rPicket, pH, 8);
            const picket = makeMesh(`iron_picket_${i + 1}`, picketGeo, matIron);
            picket.position.set(px, pBot + pH * 0.5, 0);
            animGroup.add(picket);
            picketGeo.dispose();

            const collar = makeMesh(`picket_collar_${i + 1}`, collarGeo, matBrass);
            collar.position.set(px, (L.ironBotY + topRailY) * 0.5, 0);
            animGroup.add(collar);

            if (topTrimStyle === 'spear_iron') {
                const spear = makeMesh(`picket_spear_${i + 1}`, spearGeo, matIron);
                spear.position.set(px, pTop - 0.006, 0);
                animGroup.add(spear);
            }
        }
        collarGeo.dispose();
        spearGeo.dispose();

        if (topTrimStyle === 'arch_scroll') {
            const archPts = [];
            for (let s = 0; s <= 12; s++) {
                const u = s / 12;
                const ax = -railSpanW * 0.5 + u * railSpanW;
                const nu = (u - 0.5) * 2;
                const ay = topRailY + (1 - nu * nu) * 0.125;
                archPts.push([ax, ay, 0]);
            }
            const archTube = markNamedPart(makeMesh(
                'iron_arch_crest',
                makeTaperedTube(archPts, 0.018, 16, 8, { profile: 'rect', aspect: 0.9, normalHint: [0, 1, 0] }),
                matIron
            ));
            animGroup.add(archTube);

            const scrollRingGeo = new THREE.TorusGeometry(0.056, L.rScroll, 6, 14);
            for (let i = 0; i < picketCount - 1; i++) {
                const sx = picketStartX + (i + 0.5) * picketStep;
                const scroll = makeMesh(`iron_scroll_ring_${i + 1}`, scrollRingGeo, matIron);
                scroll.position.set(sx, topRailY - 0.068, 0);
                animGroup.add(scroll);
            }
            scrollRingGeo.dispose();
        }
    }

    // Optional wrought-iron & glass post lantern on left pier cap
    if (hasPostLantern) {
        const lx = -L.pierX;
        const ly = L.pierCapTopY - 0.008;

        const pedGeo = makeLatheProfile([
            [0, 0.0], [0.088, 0.0], [0.082, 0.025], [0.048, 0.048], [0.034, 0.105], [0.064, 0.125], [0, 0.125]
        ], 12);
        const lanternBase = markNamedPart(makeMesh('lantern_pedestal', pedGeo, matIron));
        lanternBase.position.set(lx, ly, 0);
        animGroup.add(lanternBase);
        pedGeo.dispose();

        const glassBotY = ly + 0.12;
        const glassH = 0.21;
        const glassGeo = makeLatheProfile([
            [0, 0.0], [0.058, 0.0], [0.082, glassH], [0, glassH]
        ], 12);
        const lanternGlass = markNamedPart(makeMesh('lantern_glass', glassGeo, matGlass, false));
        lanternGlass.position.set(lx, glassBotY, 0);
        animGroup.add(lanternGlass);
        glassGeo.dispose();

        const bulbGeo = new THREE.SphereGeometry(0.036, 10, 8);
        const lanternBulb = markNamedPart(makeMesh('lantern_bulb', bulbGeo, matBulb, false));
        lanternBulb.position.set(lx, glassBotY + glassH * 0.48, 0);
        animGroup.add(lanternBulb);
        bulbGeo.dispose();

        for (let c = 0; c < 4; c++) {
            const ang = (c * Math.PI * 0.5) + Math.PI * 0.25;
            const ca = Math.cos(ang);
            const sa = Math.sin(ang);
            makeStrutBetween(
                `lantern_strut_${c + 1}`,
                [lx + ca * 0.062, glassBotY, sa * 0.062],
                [lx + ca * 0.088, glassBotY + glassH, sa * 0.088],
                0.007, matIron, { embed: 0.012, radialSeg: 6, parent: animGroup }
            );
        }

        const hoodGeo = makeLatheProfile([
            [0, 0.0], [0.112, 0.0], [0.095, 0.032], [0.056, 0.082], [0.022, 0.106], [0, 0.118]
        ], 12);
        const lanternHood = markNamedPart(makeMesh('lantern_hood', hoodGeo, matIron));
        lanternHood.position.set(lx, glassBotY + glassH - 0.006, 0);
        animGroup.add(lanternHood);
        hoodGeo.dispose();

        const finialGeo = makeLatheProfile([
            [0, 0.0], [0.018, 0.008], [0.022, 0.026], [0.008, 0.052], [0, 0.062]
        ], 10);
        const lanternFinial = makeMesh('lantern_finial', finialGeo, matBrass);
        lanternFinial.position.set(lx, glassBotY + glassH + 0.106, 0);
        animGroup.add(lanternFinial);
        finialGeo.dispose();
    }

    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('wall_mount', animGroup, [0, L.plinthH + L.brickH * 0.5, L.wallD * 0.5 + 0.012], [0, 0, 0], { accepts: ['prop_small'] });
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