// Asset: fortified_wall_straight | Pack: modular_building_kit | OpenPoly3D V1.0 Recipe
export const meta = {
    id: 'fortified_wall_straight',
    name: 'Fortified Wall Straight',
    pack: 'modular_building_kit',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'tiling_wall', 'rampart_walkway', 'defensive_cover'],
    sceneTags: ['fortified', 'wall', 'castle', 'medieval', 'modular', 'battlement', 'stone', 'rampart'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'citadel_granite', options: ['citadel_granite', 'sandstone_bastion', 'obsidian_keep'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wallHeight: { type: 'number', group: 'proportion', default: 3.0, min: 2.6, max: 3.6, step: 0.2 },
        topTrimStyle: { type: 'select', group: 'structure', default: 'crenellated', options: ['crenellated', 'machicolated', 'timber_hoarding'] },
        hasRampartWalkway: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Citadel Crenellated Wall', values: { colorway: 'citadel_granite', accentColor: '', wallHeight: 3.0, topTrimStyle: 'crenellated', hasRampartWalkway: true, nightMode: false } },
        compact_min: { label: 'Low Bare Curtain Wall', values: { colorway: 'citadel_granite', accentColor: '', wallHeight: 2.6, topTrimStyle: 'crenellated', hasRampartWalkway: false, nightMode: false } },
        grand_max: { label: 'Tall Machicolated Bastion', values: { colorway: 'sandstone_bastion', accentColor: '', wallHeight: 3.6, topTrimStyle: 'machicolated', hasRampartWalkway: true, nightMode: false } },
        night_or_state: { label: 'Obsidian Keep Night Watch', values: { colorway: 'obsidian_keep', accentColor: '#FF9E2C', wallHeight: 3.2, topTrimStyle: 'machicolated', hasRampartWalkway: true, nightMode: true } },
        alt_silhouette: { label: 'Timber Hoarding Rampart', values: { colorway: 'sandstone_bastion', accentColor: '#00E5FF', wallHeight: 3.0, topTrimStyle: 'timber_hoarding', hasRampartWalkway: true, nightMode: false } }
    },
    relatedAssets: ['fortified_wall_corner', 'fortified_gatehouse_arch', 'fortified_watchtower_keep', 'wooden_siege_barricade'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeStrutBetween,
        makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeFaceted,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, markNamedPart,
        addSocket, addCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['citadel_granite', 'sandstone_bastion', 'obsidian_keep'], 'citadel_granite');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wallHeight = clamp(options.wallHeight, 2.6, 3.6, 3.0);
    const topTrimStyle = pick(options.topTrimStyle, ['crenellated', 'machicolated', 'timber_hoarding'], 'crenellated');
    const hasRampartWalkway = options.hasRampartWalkway !== undefined ? Boolean(options.hasRampartWalkway) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, wallHeight, topTrimStyle, hasRampartWalkway, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: 'modular_2m_kit',
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        citadel_granite: {
            stone: '#7A828E', trim: '#5B6370', stoneDark: '#484F5A',
            wood: '#8A5C35', woodDark: '#5E3D22', iron: '#383F49',
            brass: '#D4A24C', heraldry: '#2F6FD6', ember: '#FF9E2C'
        },
        sandstone_bastion: {
            stone: '#C9AE82', trim: '#A68B60', stoneDark: '#7C6645',
            wood: '#7E522B', woodDark: '#56361A', iron: '#3A3E46',
            brass: '#D8A648', heraldry: '#C93B4B', ember: '#FF9E2C'
        },
        obsidian_keep: {
            stone: '#4B515C', trim: '#353A44', stoneDark: '#262A32',
            wood: '#5A3E2A', woodDark: '#3E2A1C', iron: '#2A3038',
            brass: '#C69644', heraldry: '#8C3B4A', ember: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.citadel_granite;
    const emberHex = resolveHex(accentColor, pal.ember);

    const dadoH = 0.56;
    const corniceH = 0.22;
    const parapetH = 0.36;
    const merlonH = topTrimStyle === 'machicolated' ? 0.50 : (topTrimStyle === 'timber_hoarding' ? 0.62 : 0.44);
    const shaftH = wallHeight - dadoH - corniceH - parapetH;
    const shaftTopY = dadoH + shaftH;
    const corniceTopY = shaftTopY + corniceH;
    const parapetTopY = corniceTopY + parapetH;
    const totalH = parapetTopY + merlonH;

    const L = strictLayout({
        wallW: 2.0,
        wallD: 0.44,
        dadoH,
        dadoD: 0.54,
        ledgeH: 0.08,
        shaftH,
        shaftTopY,
        corniceH,
        corniceD: 0.58,
        corniceTopY,
        parapetH,
        parapetD: 0.34,
        parapetTopY,
        merlonH,
        totalH,
        walkwayY: shaftTopY - 0.14,
        walkwayD: 0.54,
        smooth: clamp(roleProfile.smoothness, 2.2, 2.7, 2.45)
    });

    const matStone = makeMat('mat_fw_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.02,
        microTexture: true, microKind: 'stone', weathering: roleProfile.weatheringPreset || 'subtle',
        aoYRange: [0, L.totalH]
    });
    const matTrim = makeMat('mat_fw_trim', 'stone_mineral', {
        color: pal.trim, roughness: 0.82, metalness: 0.04,
        microTexture: true, microKind: 'stone', weathering: roleProfile.weatheringPreset || 'subtle',
        aoYRange: [0, L.totalH]
    });
    const matStoneDark = makeMat('mat_fw_stone_dark', 'stone_mineral', {
        color: pal.stoneDark, roughness: 0.90, metalness: 0.02,
        aoYRange: [0, L.totalH]
    });
    const matWood = makeMat('mat_fw_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.72, metalness: 0.03,
        microTexture: true, microKind: 'wood', weathering: 'subtle'
    });
    const matWoodDark = makeMat('mat_fw_wood_dark', 'wood_natural', {
        color: pal.woodDark, roughness: 0.76, metalness: 0.03,
        microTexture: true, microKind: 'wood'
    });
    const matIron = makeMat('mat_fw_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.86,
        microTexture: true, microKind: 'metal'
    });
    const matBrass = makeMat('mat_fw_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.58, hdrMetalness: 0.90
    });
    const matEmber = makeMat('mat_fw_ember', 'emissive_core', {
        color: emberHex, roughness: 0.12, metalness: 0.05,
        emissive: emberHex, emissiveIntensity: nightMode ? 1.65 : 0.28,
        dayEmissive: emberHex, dayEmissiveIntensity: 0.28,
        nightEmissive: emberHex, nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    const matCrestDecal = makeCanvasDecal('mat_fw_crest_decal', (ctx, w, h) => {
        drawCivilizationMotif(ctx, w, h, 'medieval_heraldry', {
            bgColor: pal.heraldry,
            primaryColor: pal.brass,
            accentColor: '#FFF6E5',
            transparentBg: true
        });
    }, { width: 256, height: 256, roughness: 0.55, metalness: 0.18, alphaTest: 0.35 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.citadel_granite;
        const eHex = rHex(applied.accentColor, p.ember);
        if (matByName.mat_fw_stone) matByName.mat_fw_stone.color.set(p.stone);
        if (matByName.mat_fw_trim) matByName.mat_fw_trim.color.set(p.trim);
        if (matByName.mat_fw_stone_dark) matByName.mat_fw_stone_dark.color.set(p.stoneDark);
        if (matByName.mat_fw_wood) matByName.mat_fw_wood.color.set(p.wood);
        if (matByName.mat_fw_wood_dark) matByName.mat_fw_wood_dark.color.set(p.woodDark);
        if (matByName.mat_fw_iron) matByName.mat_fw_iron.color.set(p.iron);
        if (matByName.mat_fw_brass) matByName.mat_fw_brass.color.set(p.brass);
        if (matByName.mat_fw_ember) {
            matByName.mat_fw_ember.color.set(eHex);
            setDayEmissive(matByName.mat_fw_ember, eHex, 0.28);
            setNightEmissive(matByName.mat_fw_ember, eHex, 1.65);
        }
    });

    // 1. Primary 3-Tier Seamless 2.000m Wall Core (flatAxes: ['x'] at x = ±1.000m)
    const dadoMesh = markNamedPart(makeMesh(
        'wall_dado_base',
        makeRoundedBox(L.wallW, L.dadoH - L.ledgeH, L.dadoD, 0.014, { segments: 1, smoothness: L.smooth, flatAxes: ['x'] }),
        matTrim
    ));
    dadoMesh.position.set(0, (L.dadoH - L.ledgeH) * 0.5, 0);
    animGroup.add(dadoMesh);

    const dadoLedge = markNamedPart(makeMesh(
        'wall_dado_ledge',
        bakeConvexEdgeHighlight(makeRoundedBox(L.wallW, L.ledgeH, L.dadoD + 0.04, 0.014, { segments: 1, smoothness: L.smooth, flatAxes: ['x'] })),
        matStoneDark
    ));
    dadoLedge.position.set(0, L.dadoH - L.ledgeH * 0.5, 0);
    animGroup.add(dadoLedge);

    const shaftMesh = markNamedPart(makeMesh(
        'wall_shaft_main',
        makeRoundedBox(L.wallW, L.shaftH, L.wallD, 0.012, { segments: 1, smoothness: L.smooth, flatAxes: ['x'] }),
        matStone
    ));
    shaftMesh.position.set(0, L.dadoH + L.shaftH * 0.5, 0);
    animGroup.add(shaftMesh);

    const corniceMesh = markNamedPart(makeMesh(
        'wall_cornice_band',
        bakeConvexEdgeHighlight(makeRoundedBox(L.wallW, L.corniceH, L.corniceD, 0.016, { segments: 1, smoothness: L.smooth, flatAxes: ['x'] })),
        matTrim
    ));
    corniceMesh.position.set(0, L.shaftTopY + L.corniceH * 0.5, 0.02);
    animGroup.add(corniceMesh);

    const parapetZ = (L.wallD - L.parapetD) * 0.5 + 0.05;
    const parapetBase = markNamedPart(makeMesh(
        'wall_parapet_base',
        makeRoundedBox(L.wallW, L.parapetH, L.parapetD, 0.014, { segments: 1, smoothness: L.smooth, flatAxes: ['x'] }),
        matStone
    ));
    parapetBase.position.set(0, L.corniceTopY + L.parapetH * 0.5, parapetZ);
    animGroup.add(parapetBase);

    // 2. Secondary Front Architectural Articulation (strictly inside |x| <= 0.96m)
    const buttressH = L.shaftH - 0.10;
    const buttressGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24, buttressH, 0.14, 0.014, 2, L.smooth));
    const buttressCapGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        [[-0.135, 0], [0.135, 0], [0.095, 0.11], [-0.095, 0.11]],
        0.16, 0.012, { axis: 'z', cornerRadius: 0.01 }
    ));
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const bx = sgn * 0.74;
        const buttress = markNamedPart(makeMesh(`wall_buttress_${tag}`, buttressGeo, matTrim));
        buttress.position.set(bx, L.dadoH + buttressH * 0.5, L.wallD * 0.5 + 0.05);
        animGroup.add(buttress);

        const cap = makeMesh(`wall_buttress_cap_${tag}`, buttressCapGeo, matStoneDark);
        cap.position.set(bx, L.dadoH + buttressH - 0.01, L.wallD * 0.5 + 0.055);
        animGroup.add(cap);
    }
    buttressGeo.dispose();
    buttressCapGeo.dispose();

    // Central Recessed Arrow-Slit Embrasure on +Z outer face (recess back plane proud of wall)
    const slitY = L.dadoH + L.shaftH * 0.56;
    const slitH = Math.min(0.92, L.shaftH * 0.56);
    const arrowSlitFrame = markNamedPart(makeMesh(
        'arrow_slit_frame',
        makeRecessedPanel(0.42, slitH, 0.14, 0.09, 0.08, 0.012, { upAxis: '+z' }),
        matTrim
    ));
    arrowSlitFrame.position.set(0, slitY, L.wallD * 0.5 + 0.03);
    animGroup.add(arrowSlitFrame);

    const slitBackPlate = makeMesh(
        'arrow_slit_recess_back',
        makeRoundedBox(0.22, slitH - 0.18, 0.02, 0.004, 1, 2.4),
        matStoneDark
    );
    slitBackPlate.position.set(0, slitY, L.wallD * 0.5 + 0.026);
    animGroup.add(slitBackPlate);

    const slitBarV = makeMesh('arrow_slit_bar_v', makeRoundedBox(0.032, slitH - 0.16, 0.034, 0.006, 1, 2.5), matIron);
    slitBarV.position.set(0, slitY, L.wallD * 0.5 + 0.055);
    const slitBarH = makeMesh('arrow_slit_bar_h', makeRoundedBox(0.24, 0.032, 0.034, 0.006, 1, 2.5), matIron);
    slitBarH.position.set(0, slitY + slitH * 0.12, L.wallD * 0.5 + 0.058);
    animGroup.add(slitBarV, slitBarH);

    const slitSill = makeMesh('arrow_slit_sill', bakeConvexEdgeHighlight(makeRoundedBox(0.50, 0.075, 0.16, 0.012, 1, 2.5)), matStoneDark);
    slitSill.position.set(0, slitY - slitH * 0.5 - 0.03, L.wallD * 0.5 + 0.045);
    const slitLintel = makeMesh('arrow_slit_lintel', bakeConvexEdgeHighlight(makeRoundedBox(0.52, 0.09, 0.16, 0.012, 1, 2.5)), matStoneDark);
    slitLintel.position.set(0, slitY + slitH * 0.5 + 0.035, L.wallD * 0.5 + 0.045);
    animGroup.add(slitSill, slitLintel);

    // Heraldic Shield Plaque Boss + Surface Decal below embrasure
    const plaqueBoss = markNamedPart(makeMesh(
        'heraldic_plaque_boss',
        bakeConvexEdgeHighlight(makeRoundedBox(0.32, 0.34, 0.052, 0.014, 2, 2.4)),
        matTrim
    ));
    plaqueBoss.position.set(0, L.dadoH + 0.24, L.wallD * 0.5 + 0.018);
    animGroup.add(plaqueBoss);
    mountSurfaceDecal('heraldic_crest_decal', plaqueBoss, matCrestDecal, [0.24, 0.26], {
        face: '+z',
        surfaceOffset: 0.0045,
        conformToSurface: 'auto'
    });

    // Stepped Stone Corbels supporting the Cornice
    const corbelGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        [[-0.07, 0.0], [0.07, 0.0], [0.09, 0.24], [-0.09, 0.24]],
        0.14, 0.010, { axis: 'z', cornerRadius: 0.01 }
    ));
    const corbelXs = [-0.74, -0.26, 0.26, 0.74];
    for (let i = 0; i < corbelXs.length; i++) {
        const corbel = makeMesh(`wall_corbel_${i + 1}`, corbelGeo, matStoneDark);
        corbel.position.set(corbelXs[i], L.shaftTopY - 0.22, L.wallD * 0.5 + 0.06);
        animGroup.add(corbel);
    }
    corbelGeo.dispose();

    // Deterministic Anti-Tiling Protruding Ashlar Stones (inboard of |x| <= 0.84m)
    const ashlarSpecs = [
        [-0.44, L.dadoH + 0.34, L.wallD * 0.5 + 0.008, 0.22, 0.13],
        [0.44, L.dadoH + 0.62, L.wallD * 0.5 + 0.008, 0.24, 0.14],
        [-0.42, L.shaftTopY - 0.36, L.wallD * 0.5 + 0.008, 0.20, 0.12],
        [0.45, L.dadoH + 0.26, L.wallD * 0.5 + 0.008, 0.20, 0.12],
        [-0.64, L.dadoH + 0.52, -L.wallD * 0.5 - 0.008, 0.24, 0.14],
        [0.64, L.dadoH + 0.86, -L.wallD * 0.5 - 0.008, 0.22, 0.13]
    ];
    for (let i = 0; i < ashlarSpecs.length; i++) {
        const [ax, ay, az, aw, ah] = ashlarSpecs[i];
        const stoneBlock = makeMesh(`wall_ashlar_${i + 1}`, makeRoundedBox(aw, ah, 0.036, 0.009, 1, 2.5), i % 2 === 0 ? matTrim : matStoneDark);
        stoneBlock.position.set(ax, ay, az);
        stoneBlock.rotation.z = (rand() - 0.5) * 0.035;
        animGroup.add(stoneBlock);
    }

    // 3. Top Trim / Battlement Structure (knob-driven silhouette variation, strictly |x| <= 0.96m)
    if (topTrimStyle === 'crenellated') {
        const merlonW = 0.62;
        const merlonGeo = bakeConvexEdgeHighlight(makeRoundedBox(merlonW, L.merlonH - 0.07, L.parapetD - 0.02, 0.016, 2, L.smooth));
        const capGeo = bakeConvexEdgeHighlight(makeRoundedBox(merlonW + 0.06, 0.08, L.parapetD + 0.05, 0.014, 2, L.smooth));
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const mx = sgn * 0.56;
            const merlon = markNamedPart(makeMesh(`wall_merlon_${tag}`, merlonGeo, matStone));
            merlon.position.set(mx, L.parapetTopY + (L.merlonH - 0.07) * 0.5, parapetZ);
            animGroup.add(merlon);

            const cap = makeMesh(`wall_merlon_cap_${tag}`, capGeo, matTrim);
            cap.position.set(mx, L.parapetTopY + L.merlonH - 0.04, parapetZ);
            animGroup.add(cap);
        }
        merlonGeo.dispose();
        capGeo.dispose();

        const embrasureSill = makeMesh('wall_embrasure_sill', makeRoundedBox(0.46, 0.055, L.parapetD + 0.04, 0.010, 1, 2.5), matStoneDark);
        embrasureSill.position.set(0, L.parapetTopY + 0.022, parapetZ);
        animGroup.add(embrasureSill);
    } else if (topTrimStyle === 'machicolated') {
        const merlonXs = [-0.66, 0.0, 0.66];
        const merlonW = 0.44;
        const merlonGeo = bakeConvexEdgeHighlight(makeRoundedBox(merlonW, L.merlonH - 0.09, L.parapetD + 0.02, 0.016, 2, L.smooth));
        const capGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
            [[-0.25, 0], [0.25, 0], [0.20, 0.10], [-0.20, 0.10]],
            L.parapetD + 0.07, 0.012, { axis: 'z', cornerRadius: 0.01 }
        ));
        const spikeGeo = makeFaceted(new THREE.ConeGeometry(0.032, 0.16, 6));
        for (let i = 0; i < merlonXs.length; i++) {
            const mx = merlonXs[i];
            const merlon = markNamedPart(makeMesh(`wall_mach_merlon_${i + 1}`, merlonGeo, matStone));
            merlon.position.set(mx, L.parapetTopY + (L.merlonH - 0.09) * 0.5, parapetZ + 0.02);
            animGroup.add(merlon);

            const cap = makeMesh(`wall_mach_cap_${i + 1}`, capGeo, matStoneDark);
            cap.position.set(mx, L.parapetTopY + L.merlonH - 0.095, parapetZ + 0.02);
            animGroup.add(cap);

            const spike = makeMesh(`wall_mach_spike_${i + 1}`, spikeGeo, matIron);
            spike.position.set(mx, L.parapetTopY + L.merlonH + 0.07, parapetZ + 0.02);
            animGroup.add(spike);
        }
        merlonGeo.dispose();
        capGeo.dispose();
        spikeGeo.dispose();
    } else {
        // timber_hoarding: overhanging timber defensive gallery + pitched plank roof
        const postGeo = makeRoundedBox(0.11, L.merlonH - 0.12, 0.11, 0.012, 1, 2.5);
        for (const px of [-0.76, 0.0, 0.76]) {
            const post = makeMesh(`hoarding_post_${px < 0 ? 'r' : (px > 0 ? 'l' : 'c')}`, postGeo, matWoodDark);
            post.position.set(px, L.parapetTopY + (L.merlonH - 0.12) * 0.5, parapetZ + 0.02);
            animGroup.add(post);
        }
        postGeo.dispose();

        const frontBaffle = markNamedPart(makeMesh(
            'hoarding_front_baffle',
            makeRoundedBox(1.94, 0.28, 0.06, 0.010, 1, 2.5),
            matWood
        ));
        frontBaffle.position.set(0, L.parapetTopY + 0.16, parapetZ + 0.14);
        animGroup.add(frontBaffle);

        const roofSlab = markNamedPart(makeMesh(
            'hoarding_roof_slab',
            bakeConvexEdgeHighlight(makeRoundedBox(1.96, 0.09, 0.64, 0.014, 1, 2.5)),
            matWoodDark
        ));
        roofSlab.position.set(0, L.parapetTopY + L.merlonH - 0.06, parapetZ - 0.02);
        roofSlab.rotation.x = 0.24;
        animGroup.add(roofSlab);

        const roofRidge = makeMesh('hoarding_roof_ridge', makeRoundedBox(1.96, 0.06, 0.09, 0.010, 1, 2.5), matIron);
        roofRidge.position.set(0, L.parapetTopY + L.merlonH + 0.01, parapetZ - 0.28);
        animGroup.add(roofRidge);
    }

    // 4. Back-3/4 Architectural Detail (always present even in compact_min)
    const rearNicheH = Math.min(1.02, L.shaftH * 0.62);
    const rearNiche = markNamedPart(makeMesh(
        'rear_arch_niche',
        makeRecessedPanel(0.76, rearNicheH, 0.14, 0.10, 0.08, 0.012, { upAxis: '-z' }),
        matTrim
    ));
    rearNiche.position.set(0, L.dadoH + rearNicheH * 0.5 + 0.08, -L.wallD * 0.5 - 0.03);
    animGroup.add(rearNiche);

    const rearKeystone = makeMesh(
        'rear_niche_keystone',
        bakeConvexEdgeHighlight(makeRoundedBox(0.16, 0.14, 0.08, 0.010, 1, 2.5)),
        matStoneDark
    );
    rearKeystone.position.set(0, L.dadoH + rearNicheH + 0.08, -L.wallD * 0.5 - 0.075);
    animGroup.add(rearKeystone);

    const rearCurb = makeMesh(
        'rear_plinth_curb',
        makeRoundedBox(L.wallW, 0.12, 0.12, 0.012, { segments: 1, smoothness: 2.5, flatAxes: ['x'] }),
        matStoneDark
    );
    rearCurb.position.set(0, 0.06, -L.dadoD * 0.5 - 0.04);
    animGroup.add(rearCurb);

    // 5. Optional Rear Timber Rampart Walkway + Iron Wall Braziers (structure toggle)
    if (hasRampartWalkway) {
        const deckZ = -L.wallD * 0.5 - L.walkwayD * 0.5 + 0.02;
        const deckSlab = markNamedPart(makeMesh(
            'rampart_walkway_deck',
            makeRoundedBox(L.wallW, 0.09, L.walkwayD, 0.012, { segments: 1, smoothness: 2.5, flatAxes: ['x'] }),
            matWood
        ));
        deckSlab.position.set(0, L.walkwayY, deckZ);
        animGroup.add(deckSlab);

        const ledgerBeam = makeMesh(
            'rampart_ledger_beam',
            makeRoundedBox(L.wallW, 0.12, 0.11, 0.012, { segments: 1, smoothness: 2.5, flatAxes: ['x'] }),
            matWoodDark
        );
        ledgerBeam.position.set(0, L.walkwayY - 0.09, -L.wallD * 0.5 - 0.04);
        animGroup.add(ledgerBeam);

        const outerBeam = makeMesh(
            'rampart_outer_beam',
            makeRoundedBox(L.wallW, 0.11, 0.09, 0.012, { segments: 1, smoothness: 2.5, flatAxes: ['x'] }),
            matWoodDark
        );
        outerBeam.position.set(0, L.walkwayY - 0.09, -L.wallD * 0.5 - L.walkwayD + 0.08);
        animGroup.add(outerBeam);

        const braceXs = [-0.72, 0.0, 0.72];
        for (let i = 0; i < braceXs.length; i++) {
            const bx = braceXs[i];
            makeStrutBetween(
                `rampart_knee_brace_${i + 1}`,
                [bx, L.walkwayY - 0.54, -L.wallD * 0.5 + 0.02],
                [bx, L.walkwayY - 0.08, -L.wallD * 0.5 - L.walkwayD + 0.10],
                0.048,
                matWoodDark,
                { embed: 0.03, radialSeg: 6, parent: animGroup }
            );
            const strap = makeMesh(`rampart_iron_strap_${i + 1}`, makeRoundedBox(0.10, 0.04, 0.13, 0.006, 1, 2.5), matIron);
            strap.position.set(bx, L.walkwayY + 0.035, -L.wallD * 0.5 - L.walkwayD + 0.09);
            animGroup.add(strap);
        }

        // Twin Forged Iron Brazier Sconces on Front Buttresses (localized <= 10% emissive accent)
        const bowlGeo = makeFaceted(new THREE.CylinderGeometry(0.085, 0.048, 0.10, 6));
        const emberGeo = makeFaceted(new THREE.OctahedronGeometry(0.056, 0));
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const sx = sgn * 0.74;
            const sy = L.dadoH + buttressH * 0.68;
            const sz = L.wallD * 0.5 + 0.15;

            const bracket = makeMesh(`brazier_bracket_${tag}`, makeRoundedBox(0.055, 0.18, 0.12, 0.008, 1, 2.6), matIron);
            bracket.position.set(sx, sy - 0.04, sz - 0.02);
            animGroup.add(bracket);

            const bowl = markNamedPart(makeMesh(`brazier_bowl_${tag}`, bowlGeo, matIron));
            bowl.position.set(sx, sy + 0.06, sz + 0.04);
            animGroup.add(bowl);

            const ember = makeMesh(`brazier_ember_${tag}`, emberGeo, matEmber, false);
            ember.position.set(sx, sy + 0.13, sz + 0.04);
            animGroup.add(ember);
        }
        bowlGeo.dispose();
        emberGeo.dispose();
    }

    // 6. Standard Modular 2m Sockets & Analytical Colliders
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('wall_mount', animGroup, [0, L.dadoH + 0.24, L.wallD * 0.5 + 0.05], [0, 0, 0], { accepts: ['prop_small', 'shield'] });
    if (hasRampartWalkway) {
        addSocket('top_stack', animGroup, [0, L.walkwayY + 0.045, -L.wallD * 0.5 - L.walkwayD * 0.5], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    }

    addCollider({
        name: 'col_wall_main',
        type: 'box',
        parentNode: animGroup,
        center: [0, L.totalH * 0.5, 0],
        halfExtents: [1.0, L.totalH * 0.5, L.dadoD * 0.5],
        layer: 'architecture'
    });
    if (hasRampartWalkway) {
        addCollider({
            name: 'col_rampart_walkway',
            type: 'box',
            parentNode: animGroup,
            center: [0, L.walkwayY, -L.wallD * 0.5 - L.walkwayD * 0.5 + 0.02],
            halfExtents: [1.0, 0.06, L.walkwayD * 0.5],
            layer: 'architecture'
        });
    }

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