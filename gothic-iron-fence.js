// Asset: gothic_iron_fence | Pack: boundary_fence | OpenPoly3D V1.0 Recipe
// 2.0m Modular Gothic Wrought-Iron & Ashlar Stone Fence Segment (Static Diorama)
// Seamless x=±1.0m flat mating ends, continuous vertical AO, sculpted pickets & optional pier lantern

export const meta = {
    id: 'gothic_iron_fence',
    name: 'Gothic Iron Fence',
    pack: 'boundary_fence',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'perimeter_barrier', 'tiling_fence'],
    sceneTags: ['gothic', 'fence', 'iron', 'modular', 'manor', 'graveyard', 'victorian'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'obsidian_cathedral', options: ['obsidian_cathedral', 'verdigris_manor', 'gilded_abbey'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        fenceHeight: { type: 'number', group: 'proportion', default: 2.2, min: 1.8, max: 2.6, step: 0.2 },
        picketCount: { type: 'number', group: 'structure', default: 7, min: 5, max: 9, step: 2 },
        topTrimStyle: { type: 'select', group: 'structure', default: 'fleur_spear', options: ['fleur_spear', 'gothic_scroll', 'spiked_crest'] },
        hasPierLantern: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Cathedral Fleur Fence', values: { colorway: 'obsidian_cathedral', accentColor: '', fenceHeight: 2.2, picketCount: 7, topTrimStyle: 'fleur_spear', hasPierLantern: true, nightMode: false } },
        compact_min: { label: 'Low Spiked Perimeter', values: { colorway: 'obsidian_cathedral', accentColor: '', fenceHeight: 1.8, picketCount: 5, topTrimStyle: 'spiked_crest', hasPierLantern: false, nightMode: false } },
        grand_max: { label: 'Grand Gilded Scroll Fence', values: { colorway: 'gilded_abbey', accentColor: '', fenceHeight: 2.6, picketCount: 9, topTrimStyle: 'gothic_scroll', hasPierLantern: true, nightMode: false } },
        night_or_state: { label: 'Lantern Lit Midnight', values: { colorway: 'obsidian_cathedral', accentColor: '#FF9E2C', fenceHeight: 2.2, picketCount: 7, topTrimStyle: 'gothic_scroll', hasPierLantern: true, nightMode: true } },
        alt_silhouette: { label: 'Verdigris Manor Crest', values: { colorway: 'verdigris_manor', accentColor: '#38E8C6', fenceHeight: 2.4, picketCount: 7, topTrimStyle: 'spiked_crest', hasPierLantern: true, nightMode: false } }
    },
    relatedAssets: ['gothic_iron_gate', 'gothic_stone_pillar', 'gothic_street_lantern', 'gothic_graveyard_arch'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeStrutBetween,
        makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile, makeTaperedTube, makeFaceted,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['obsidian_cathedral', 'verdigris_manor', 'gilded_abbey'], 'obsidian_cathedral');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const fenceHeight = clamp(options.fenceHeight, 1.8, 2.6, 2.2);
    const rawPickets = clampInt(options.picketCount, 5, 9, 7);
    const picketCount = rawPickets % 2 === 0 ? rawPickets + 1 : rawPickets;
    const topTrimStyle = pick(options.topTrimStyle, ['fleur_spear', 'gothic_scroll', 'spiked_crest'], 'fleur_spear');
    const hasPierLantern = options.hasPierLantern !== undefined ? Boolean(options.hasPierLantern) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, fenceHeight, picketCount, topTrimStyle, hasPierLantern, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        obsidian_cathedral: { stone: '#686F7A', stoneTrim: '#4E5460', iron: '#2F343D', brass: '#C89B4B', glass: '#B8DCF2', flame: '#FF9E2C' },
        verdigris_manor: { stone: '#6A7570', stoneTrim: '#4B5652', iron: '#334644', brass: '#7FA896', glass: '#9CE5DC', flame: '#38E8C6' },
        gilded_abbey: { stone: '#A99C8A', stoneTrim: '#7D7162', iron: '#353840', brass: '#D8A94E', glass: '#F5E4B8', flame: '#FFB443' }
    };
    const pal = PALETTES[colorway] || PALETTES.obsidian_cathedral;
    const flameHex = resolveHex(accentColor, pal.flame);

    const smooth = clamp(roleProfile.smoothness, 2.2, 2.65, 2.45);
    const L = strictLayout({
        wallW: 2.0,
        fenceH: fenceHeight,
        plinthH: 0.42,
        plinthD: 0.30,
        footingH: 0.09,
        copingH: 0.075,
        pierX: 0.855,
        pierW: 0.24,
        pierD: 0.29,
        pierH: fenceHeight * 0.78,
        railBotY: 0.62,
        railMidY: 0.62 + (fenceHeight - 0.96) * 0.54,
        railTopY: fenceHeight - 0.34,
        bayHalfW: 0.67,
        picketCount,
        hasPierLantern
    });

    const matStone = makeMat('mat_fence_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.89, metalness: 0.02,
        aoYRange: [0, L.fenceH], weathering: roleProfile.weatheringPreset
    });
    const matStoneTrim = makeMat('mat_fence_stone_trim', 'stone_mineral', {
        color: pal.stoneTrim, roughness: 0.84, metalness: 0.04,
        aoYRange: [0, L.fenceH], weathering: roleProfile.weatheringPreset
    });
    const matIron = makeMat('mat_fence_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88,
        microTexture: true, microKind: 'metal'
    });
    const matBrass = makeMat('mat_fence_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.90
    });
    const matGlass = makeMat('mat_fence_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.12, metalness: 0.14,
        transparent: true, opacity: 0.42, depthWrite: false
    });
    const matFlame = makeMat('mat_fence_flame', 'emissive_core', {
        color: flameHex, roughness: 0.12, metalness: 0.04,
        emissive: flameHex, emissiveIntensity: nightMode ? 1.65 : 0.35,
        dayEmissive: flameHex, dayEmissiveIntensity: 0.35,
        nightEmissive: flameHex, nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    const matCrestDecal = makeCanvasDecal('mat_fence_crest_decal', (ctx, w, h) => {
        drawCivilizationMotif(ctx, w, h, 'medieval_heraldry', {
            bgColor: pal.stoneTrim,
            primaryColor: pal.brass,
            accentColor: pal.iron,
            transparentBg: true
        });
    }, { size: 256, roughness: 0.62, metalness: 0.28, alphaTest: 0.25 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.obsidian_cathedral;
        const f = rHex(applied.accentColor, p.flame);
        if (matByName.mat_fence_stone) matByName.mat_fence_stone.color.set(p.stone);
        if (matByName.mat_fence_stone_trim) matByName.mat_fence_stone_trim.color.set(p.stoneTrim);
        if (matByName.mat_fence_iron) matByName.mat_fence_iron.color.set(p.iron);
        if (matByName.mat_fence_brass) matByName.mat_fence_brass.color.set(p.brass);
        if (matByName.mat_fence_glass) matByName.mat_fence_glass.color.set(p.glass);
        if (matByName.mat_fence_flame) {
            matByName.mat_fence_flame.color.set(f);
            setDayEmissive(matByName.mat_fence_flame, f, 0.35);
            setNightEmissive(matByName.mat_fence_flame, f, 1.65);
        }
    });

    // 1. Primary: 3-Tier Seamless 2.000m Stone Plinth (flat x=±1.000m mating faces)
    const footing = markNamedPart(makeMesh(
        'fence_plinth_footing',
        makeRoundedBox(L.wallW, L.footingH, L.plinthD + 0.044, 0.010, { segments: 1, smoothness: smooth, flatAxes: ['x'] }),
        matStoneTrim
    ));
    footing.position.set(0, L.footingH * 0.5, 0);
    animGroup.add(footing);

    const plinthBodyH = L.plinthH - L.footingH;
    const plinthWall = markNamedPart(makeMesh(
        'fence_plinth_wall',
        makeRoundedBox(L.wallW, plinthBodyH, L.plinthD, 0.010, { segments: 1, smoothness: smooth, flatAxes: ['x'] }),
        matStone
    ));
    plinthWall.position.set(0, L.footingH + plinthBodyH * 0.5, 0);
    animGroup.add(plinthWall);

    const coping = markNamedPart(makeMesh(
        'fence_plinth_coping',
        makeRoundedBox(L.wallW, L.copingH, L.plinthD + 0.052, 0.012, { segments: 1, smoothness: smooth, flatAxes: ['x'] }),
        matStoneTrim
    ));
    coping.position.set(0, L.plinthH + L.copingH * 0.5, 0);
    animGroup.add(coping);

    // Protruding ashlar relief stones on front & back plinth (inboard of x=±0.70m)
    const ashlarSpecs = [
        [-0.50, 0.22, L.plinthD * 0.5 + 0.006, 0.24, 0.11],
        [0.48, 0.29, L.plinthD * 0.5 + 0.006, 0.22, 0.10],
        [-0.44, 0.28, -(L.plinthD * 0.5 + 0.006), 0.25, 0.11],
        [0.46, 0.20, -(L.plinthD * 0.5 + 0.006), 0.21, 0.10]
    ];
    for (let i = 0; i < ashlarSpecs.length; i++) {
        const [ax, ay, az, aw, ah] = ashlarSpecs[i];
        const stone = makeMesh(`plinth_ashlar_${i + 1}`, makeRoundedBox(aw, ah, 0.020, 0.005, 1, 2.4), matStoneTrim);
        stone.position.set(ax, ay, az);
        stone.rotation.z = (rand() - 0.5) * 0.03;
        animGroup.add(stone);
    }

    // Center plinth heraldry plaque + decal (front & back stone boss)
    const crestPlaque = markNamedPart(makeMesh(
        'fence_crest_plaque',
        bakeConvexEdgeHighlight(makeRoundedBox(0.28, 0.26, 0.028, 0.008, 1, 2.5)),
        matStoneTrim
    ));
    crestPlaque.position.set(0, L.footingH + plinthBodyH * 0.5, L.plinthD * 0.5 + 0.014);
    animGroup.add(crestPlaque);
    mountSurfaceDecal('fence_crest_decal', crestPlaque, matCrestDecal, [0.22, 0.22], {
        face: '+z', shape: 'rect', surfaceOffset: 0.0045, conformToSurface: 'auto'
    });

    const backPlaque = makeMesh(
        'fence_crest_plaque_back',
        makeRoundedBox(0.26, 0.24, 0.024, 0.008, 1, 2.5),
        matStoneTrim
    );
    backPlaque.position.set(0, L.footingH + plinthBodyH * 0.5, -(L.plinthD * 0.5 + 0.012));
    animGroup.add(backPlaque);

    // 2. Primary: Twin Gothic Stone End Piers (strictly inset |x| <= 0.996m)
    const pierBaseY = L.plinthH + L.copingH - 0.015;
    const pierShaftH = L.pierH - pierBaseY - 0.14;
    const pierCapBaseY = pierBaseY + pierShaftH + 0.085;
    const pierCapGeo = makeLatheProfile([
        [0.0, 0.0],
        [0.132, 0.0],
        [0.128, 0.032],
        [0.095, 0.075],
        [0.052, 0.135],
        [0.024, 0.155],
        [0.0, 0.165]
    ], 8);
    const finialOrbGeo = makeLatheProfile([
        [0.0, 0.0],
        [0.034, 0.0],
        [0.042, 0.028],
        [0.058, 0.070],
        [0.052, 0.112],
        [0.022, 0.148],
        [0.014, 0.195],
        [0.0, 0.255]
    ], 10);

    for (const sgn of [-1, 1]) {
        const tag = sgn < 0 ? 'l' : 'r';
        const px = sgn * L.pierX;

        const shaft = markNamedPart(makeMesh(
            `pier_shaft_${tag}`,
            makeRoundedBox(L.pierW, pierShaftH, L.pierD, 0.012, 1, smooth),
            matStone
        ));
        shaft.position.set(px, pierBaseY + pierShaftH * 0.5, 0);
        animGroup.add(shaft);

        const collar = makeMesh(
            `pier_collar_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(L.pierW + 0.036, 0.090, L.pierD + 0.038, 0.010, 1, smooth)),
            matStoneTrim
        );
        collar.position.set(px, pierBaseY + pierShaftH + 0.042, 0);
        animGroup.add(collar);

        const cap = markNamedPart(makeMesh(`pier_cap_${tag}`, pierCapGeo, matStoneTrim));
        cap.position.set(px, pierCapBaseY, 0);
        cap.rotation.y = Math.PI * 0.125;
        animGroup.add(cap);

        // Recessed lancet panels on both front (+Z) and back (-Z) faces of each pier
        const lancetH = Math.max(0.42, pierShaftH * 0.62);
        const lancetFront = makeMesh(
            `pier_lancet_f_${tag}`,
            makeRecessedPanel(0.14, lancetH, 0.034, 0.022, 0.018, 0.004, { face: '+z' }),
            matStoneTrim
        );
        lancetFront.position.set(px, pierBaseY + pierShaftH * 0.52, L.pierD * 0.5 + 0.016);
        animGroup.add(lancetFront);

        const lancetBack = makeMesh(
            `pier_lancet_b_${tag}`,
            makeRecessedPanel(0.14, lancetH, 0.034, 0.022, 0.018, 0.004, { face: '-z' }),
            matStoneTrim
        );
        lancetBack.position.set(px, pierBaseY + pierShaftH * 0.52, -(L.pierD * 0.5 + 0.016));
        animGroup.add(lancetBack);

        // Right pier gets stone spire orb finial; left pier gets lantern (or matching orb if lantern disabled)
        if (sgn > 0 || !L.hasPierLantern) {
            const orb = makeMesh(`pier_finial_orb_${tag}`, finialOrbGeo, sgn > 0 ? matStoneTrim : matIron);
            orb.position.set(px, pierCapBaseY + 0.145, 0);
            animGroup.add(orb);
        }
    }
    pierCapGeo.dispose();
    finialOrbGeo.dispose();

    // 3. Primary: Seamless Horizontal Wrought-Iron Rails (flat x=±1.000m)
    const railDefs = [
        ['fence_rail_bot', L.railBotY, 0.048, 0.048],
        ['fence_rail_mid', L.railMidY, 0.040, 0.044],
        ['fence_rail_top', L.railTopY, 0.052, 0.050]
    ];
    for (const [rName, ry, rh, rd] of railDefs) {
        const rail = markNamedPart(makeMesh(
            rName,
            bakeConvexEdgeHighlight(makeRoundedBox(L.wallW, rh, rd, 0.006, { segments: 1, smoothness: 2.5, flatAxes: ['x'] })),
            matIron
        ));
        rail.position.set(0, ry, 0);
        animGroup.add(rail);
    }

    // 4. Secondary: Wrought-Iron Vertical Pickets, Cast Collars & Sculpted Spearhead Finials
    const collarGeo = makeLatheProfile([
        [0.0, -0.022],
        [0.024, -0.022],
        [0.030, -0.008],
        [0.030, 0.008],
        [0.024, 0.022],
        [0.0, 0.022]
    ], 8);
    const spearGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [0.0, 0.24],
        [0.046, 0.11],
        [0.024, 0.06],
        [0.054, 0.032],
        [0.018, 0.0],
        [-0.018, 0.0],
        [-0.054, 0.032],
        [-0.024, 0.06],
        [-0.046, 0.11]
    ], 0.022, 0.005, { axis: 'z', cornerRadius: 0.004, bevelSegments: 2 }));

    const picketPositionsX = [];
    const stepX = (L.bayHalfW * 2) / (L.picketCount + 1);
    const midIdx = (L.picketCount - 1) * 0.5;
    const picketBaseY = L.plinthH + L.copingH - 0.025;

    for (let i = 0; i < L.picketCount; i++) {
        const px = -L.bayHalfW + stepX * (i + 1);
        picketPositionsX.push(px);
        const distNorm = Math.abs(i - midIdx) / Math.max(1, midIdx);
        const archLift = (1.0 - distNorm * distNorm) * 0.16;
        const picketTopY = L.railTopY + 0.09 + archLift;
        const picketH = picketTopY - picketBaseY;

        const bar = makeMesh(
            `fence_picket_${i + 1}`,
            makeRoundedBox(0.028, picketH, 0.028, 0.005, 1, 2.4),
            matIron
        );
        bar.position.set(px, picketBaseY + picketH * 0.5, 0);
        animGroup.add(bar);

        const colMid = makeMesh(`picket_collar_mid_${i + 1}`, collarGeo, matBrass);
        colMid.position.set(px, L.railMidY, 0);
        animGroup.add(colMid);

        const colTop = makeMesh(`picket_collar_top_${i + 1}`, collarGeo, matBrass);
        colTop.position.set(px, L.railTopY, 0);
        animGroup.add(colTop);

        const spear = makeMesh(`picket_spear_${i + 1}`, spearGeo, i === midIdx ? matBrass : matIron);
        spear.position.set(px, picketTopY - 0.015, 0);
        if (i === midIdx) spear.scale.set(1.22, 1.25, 1.15);
        animGroup.add(spear);
    }
    collarGeo.dispose();
    spearGeo.dispose();

    // 5. Secondary: Structure-Driven Top Trim & Filigree Variants
    if (topTrimStyle === 'fleur_spear') {
        // Pointed gothic tracery arches between adjacent pickets below top rail
        for (let i = 0; i < picketPositionsX.length - 1; i++) {
            const x0 = picketPositionsX[i];
            const x1 = picketPositionsX[i + 1];
            const xm = (x0 + x1) * 0.5;
            const archY0 = L.railTopY - 0.24;
            const archPeakY = L.railTopY - 0.02;
            const archGeo = makeTaperedTube([
                [x0, archY0, 0],
                [x0 + (xm - x0) * 0.45, archY0 + 0.15, 0],
                [xm, archPeakY, 0],
                [x1 - (x1 - xm) * 0.45, archY0 + 0.15, 0],
                [x1, archY0, 0]
            ], 0.011, 12, 6);
            animGroup.add(makeMesh(`gothic_tracery_arch_${i + 1}`, archGeo, matIron));
            archGeo.dispose();
        }
        // Center gilded fleur-de-lis scroll wings flanking the central hero picket
        for (const sgn of [-1, 1]) {
            const wingGeo = makeTaperedTube([
                [0, L.railTopY + 0.04, 0],
                [sgn * 0.075, L.railTopY + 0.14, 0],
                [sgn * 0.135, L.railTopY + 0.19, 0],
                [sgn * 0.105, L.railTopY + 0.09, 0]
            ], [0.013, 0.011, 0.008, 0.006], 10, 6);
            animGroup.add(makeMesh(`hero_fleur_wing_${sgn < 0 ? 'l' : 'r'}`, wingGeo, matBrass));
            wingGeo.dispose();
        }
    } else if (topTrimStyle === 'gothic_scroll') {
        // Ornate wrought-iron C-scrolls in upper frieze + central gothic rosette medallion
        const friezeMidY = (L.railMidY + L.railTopY) * 0.5;
        const friezeHalfH = (L.railTopY - L.railMidY) * 0.36;
        for (let i = 0; i < picketPositionsX.length - 1; i++) {
            const x0 = picketPositionsX[i] + 0.02;
            const x1 = picketPositionsX[i + 1] - 0.02;
            const xm = (x0 + x1) * 0.5;
            const scrollGeo = makeTaperedTube([
                [x0, friezeMidY - friezeHalfH * 0.6, 0],
                [xm - (xm - x0) * 0.25, friezeMidY + friezeHalfH, 0],
                [xm, friezeMidY, 0],
                [xm + (x1 - xm) * 0.25, friezeMidY - friezeHalfH, 0],
                [x1, friezeMidY + friezeHalfH * 0.6, 0]
            ], 0.010, 12, 6);
            animGroup.add(makeMesh(`gothic_scroll_volute_${i + 1}`, scrollGeo, matIron));
            scrollGeo.dispose();
        }
        const rosetteRing = markNamedPart(makeMesh(
            'center_rosette_ring',
            new THREE.TorusGeometry(0.115, 0.014, 7, 16),
            matBrass
        ));
        rosetteRing.position.set(0, friezeMidY, 0);
        animGroup.add(rosetteRing);

        const rosetteBoss = makeMesh(
            'center_rosette_boss',
            makeFaceted(new THREE.OctahedronGeometry(0.048, 0)),
            matBrass
        );
        rosetteBoss.position.set(0, friezeMidY, 0);
        animGroup.add(rosetteBoss);
    } else {
        // Spiked medieval anti-climb cresting barbs + lower X-brace security struts
        const barbGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
            [0.0, 0.13],
            [0.028, 0.02],
            [0.012, 0.0],
            [-0.012, 0.0],
            [-0.028, 0.02]
        ], 0.016, 0.003, { axis: 'z', cornerRadius: 0.002, bevelSegments: 1 }));
        for (let i = 0; i < picketPositionsX.length - 1; i++) {
            const xm = (picketPositionsX[i] + picketPositionsX[i + 1]) * 0.5;
            const barb = makeMesh(`crest_barb_${i + 1}`, barbGeo, matBrass);
            barb.position.set(xm, L.railTopY + 0.02, 0);
            animGroup.add(barb);
        }
        barbGeo.dispose();

        for (const sgn of [-1, 1]) {
            const tag = sgn < 0 ? 'l' : 'r';
            const xOuter = sgn * (L.bayHalfW - 0.04);
            const xInner = sgn * 0.18;
            animGroup.add(makeStrutBetween(
                `lower_xbrace_a_${tag}`,
                [xOuter, L.railBotY + 0.02, 0],
                [xInner, L.railMidY - 0.02, 0],
                0.012, matIron, { embed: 0.012, radialSeg: 6 }
            ));
            animGroup.add(makeStrutBetween(
                `lower_xbrace_b_${tag}`,
                [xInner, L.railBotY + 0.02, 0],
                [xOuter, L.railMidY - 0.02, 0],
                0.012, matIron, { embed: 0.012, radialSeg: 6 }
            ));
        }
    }

    // 6. Secondary/Tertiary: Hero Asymmetric Gothic Pier Lantern (Left Pier, strictly inside x >= -0.975m)
    if (L.hasPierLantern) {
        const lx = -L.pierX;
        const lBaseY = pierCapBaseY + 0.145;
        const lanternNeckGeo = makeLatheProfile([
            [0.0, 0.0],
            [0.056, 0.0],
            [0.040, 0.045],
            [0.072, 0.095],
            [0.088, 0.115],
            [0.0, 0.115]
        ], 8);
        const lanternNeck = markNamedPart(makeMesh('pier_lantern_base', lanternNeckGeo, matIron));
        lanternNeck.position.set(lx, lBaseY, 0);
        animGroup.add(lanternNeck);
        lanternNeckGeo.dispose();

        const glassBotY = lBaseY + 0.110;
        const glassH = 0.22;
        const lanternGlass = markNamedPart(makeMesh(
            'pier_lantern_glass',
            makeRoundedBox(0.135, glassH, 0.135, 0.008, 1, 2.2),
            matGlass,
            false
        ));
        lanternGlass.position.set(lx, glassBotY + glassH * 0.5, 0);
        animGroup.add(lanternGlass);

        const lanternFlame = markNamedPart(makeMesh(
            'pier_lantern_flame',
            makeFaceted(new THREE.OctahedronGeometry(0.044, 0)),
            matFlame,
            false
        ));
        lanternFlame.position.set(lx, glassBotY + glassH * 0.48, 0);
        animGroup.add(lanternFlame);

        const cageCorners = [[-1, -1], [1, -1], [1, 1], [-1, 1]];
        for (let ci = 0; ci < cageCorners.length; ci++) {
            const [cx, cz] = cageCorners[ci];
            animGroup.add(makeStrutBetween(
                `lantern_cage_rib_${ci + 1}`,
                [lx + cx * 0.076, glassBotY - 0.008, cz * 0.076],
                [lx + cx * 0.088, glassBotY + glassH + 0.010, cz * 0.088],
                0.009, matIron, { embed: 0.008, radialSeg: 6 }
            ));
        }

        const lanternRoofGeo = makeLatheProfile([
            [0.0, 0.0],
            [0.112, 0.0],
            [0.106, 0.028],
            [0.068, 0.095],
            [0.028, 0.155],
            [0.012, 0.215],
            [0.0, 0.255]
        ], 8);
        const lanternRoof = markNamedPart(makeMesh('pier_lantern_roof', lanternRoofGeo, matIron));
        lanternRoof.position.set(lx, glassBotY + glassH + 0.004, 0);
        lanternRoof.rotation.y = Math.PI * 0.125;
        animGroup.add(lanternRoof);
        lanternRoofGeo.dispose();
    }

    // 7. Tertiary: Front & Back Chunky Iron Rivet Bosses along Top & Bottom Rails
    const rivetGeo = new THREE.CylinderGeometry(0.013, 0.015, 0.012, 6);
    rivetGeo.rotateX(Math.PI * 0.5);
    const rivetXs = [-0.54, 0.0, 0.54];
    for (let ri = 0; ri < rivetXs.length; ri++) {
        for (const zSgn of [-1, 1]) {
            const rTop = makeMesh(`rail_rivet_top_${ri + 1}_${zSgn > 0 ? 'f' : 'b'}`, rivetGeo, matBrass);
            rTop.position.set(rivetXs[ri], L.railTopY, zSgn * 0.028);
            animGroup.add(rTop);
        }
    }
    rivetGeo.dispose();

    // 8. Modular 2.0m Snap Sockets & Analytical Collider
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