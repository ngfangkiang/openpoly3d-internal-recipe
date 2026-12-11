// Asset: machicolation_overhang | Pack: dungeon_module | OpenPoly3D V1.0 Recipe
// Modular 2m medieval fortress machicolation battlement overhang with stepped corbels,
// open murder-hole drop chutes, rear wall-walk catwalk, and optional war-brazier & grates.

export const meta = {
    id: 'machicolation_overhang',
    name: 'Machicolation Overhang',
    pack: 'dungeon_module',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'defensive_overhang', 'tiling_wall'],
    sceneTags: ['castle', 'medieval', 'dungeon', 'machicolation', 'battlement', 'overhang', 'modular', 'fortress'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'castle_granite', options: ['castle_granite', 'sandstone_keep', 'obsidian_citadel'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wallHeight: { type: 'number', group: 'proportion', default: 3.0, min: 2.6, max: 3.4, step: 0.2 },
        overhangDepth: { type: 'number', group: 'proportion', default: 0.48, min: 0.36, max: 0.62, step: 0.06 },
        parapetStyle: { type: 'select', group: 'structure', default: 'crenellated', options: ['crenellated', 'hoarding_roof', 'arrow_slit'] },
        hasBrazierAndGrates: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Granite Crenellated Overhang',
            values: { colorway: 'castle_granite', accentColor: '', wallHeight: 3.0, overhangDepth: 0.48, parapetStyle: 'crenellated', hasBrazierAndGrates: true, nightMode: false }
        },
        compact_min: {
            label: 'Low Bare Battlement',
            values: { colorway: 'castle_granite', accentColor: '', wallHeight: 2.6, overhangDepth: 0.36, parapetStyle: 'crenellated', hasBrazierAndGrates: false, nightMode: false }
        },
        grand_max: {
            label: 'Tall Timber Hoarding Keep',
            values: { colorway: 'sandstone_keep', accentColor: '', wallHeight: 3.4, overhangDepth: 0.62, parapetStyle: 'hoarding_roof', hasBrazierAndGrates: true, nightMode: false }
        },
        night_or_state: {
            label: 'Citadel Night Watch',
            values: { colorway: 'obsidian_citadel', accentColor: '#FF8C24', wallHeight: 3.0, overhangDepth: 0.54, parapetStyle: 'crenellated', hasBrazierAndGrates: true, nightMode: true }
        },
        alt_silhouette: {
            label: 'Sandstone Arrow-Slit Gallery',
            values: { colorway: 'sandstone_keep', accentColor: '#3FB950', wallHeight: 3.2, overhangDepth: 0.48, parapetStyle: 'arrow_slit', hasBrazierAndGrates: true, nightMode: false }
        }
    },
    relatedAssets: ['fortress_corner_turret', 'portcullis_gatehouse_module', 'castle_curtain_wall_2m', 'siege_brazier_stand'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, rand,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeStrutBetween,
        makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeFaceted,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, markNamedPart,
        addSocket, addCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['castle_granite', 'sandstone_keep', 'obsidian_citadel'], 'castle_granite');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wallHeight = clamp(options.wallHeight, 2.6, 3.4, 3.0);
    const overhangDepth = clamp(options.overhangDepth, 0.36, 0.62, 0.48);
    const parapetStyle = pick(options.parapetStyle, ['crenellated', 'hoarding_roof', 'arrow_slit'], 'crenellated');
    const hasBrazierAndGrates = options.hasBrazierAndGrates !== undefined ? Boolean(options.hasBrazierAndGrates) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, wallHeight, overhangDepth, parapetStyle, hasBrazierAndGrates, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        castle_granite: {
            stone: '#77808C', trim: '#565E6A', darkStone: '#464D57',
            wood: '#7A5230', roofWood: '#5E3D24', iron: '#343B44', brass: '#D4A24C',
            heraldryBg: '#2F4D7A', flame: '#FF9E2C'
        },
        sandstone_keep: {
            stone: '#C6AA82', trim: '#967B58', darkStone: '#786145',
            wood: '#855834', roofWood: '#634126', iron: '#3A3E46', brass: '#D8A84E',
            heraldryBg: '#9B343E', flame: '#FF9E2C'
        },
        obsidian_citadel: {
            stone: '#484E5A', trim: '#343944', darkStone: '#262A33',
            wood: '#4E3828', roofWood: '#3A2A1E', iron: '#2A3038', brass: '#C9953F',
            heraldryBg: '#5A2B4C', flame: '#FF8C24'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.castle_granite;
    const flameHex = resolveHex(accentColor, pal.flame);
    const sm = roleProfile.smoothness || 2.45;
    const wMode = roleProfile.weatheringPreset || 'subtle';

    const deckY = wallHeight - 0.68;
    const corbelH = clamp(wallHeight * 0.21, 0.56, 0.70, 0.62);
    const merlonH = parapetStyle === 'crenellated' ? 0.46 : (parapetStyle === 'arrow_slit' ? 0.44 : 0.92);
    const L = strictLayout({
        wallW: 2.0,
        wallH: wallHeight,
        wallD: 0.36,
        wallFrontZ: 0.18,
        wallBackZ: -0.18,
        dadoH: 0.44,
        deckY,
        corbelH,
        corbelBaseY: deckY - corbelH,
        corbelW: 0.22,
        overhangD: overhangDepth,
        overhangFrontZ: 0.18 + overhangDepth,
        fasciaH: 0.16,
        fasciaD: 0.18,
        stringH: 0.12,
        breastworkH: 0.44,
        breastworkD: 0.22,
        merlonH,
        topY: wallHeight + merlonH,
        walkD: 0.34,
        walkThick: 0.10
    });

    const matStone = makeMat('mat_mach_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.89, metalness: 0.02,
        microTexture: true, microKind: 'stone', weathering: wMode, aoYRange: [0, L.topY]
    });
    const matTrim = makeMat('mat_mach_trim', 'stone_mineral', {
        color: pal.trim, roughness: 0.85, metalness: 0.04,
        microTexture: true, microKind: 'stone', weathering: wMode, aoYRange: [0, L.topY]
    });
    const matDarkStone = makeMat('mat_mach_dark_stone', 'stone_mineral', {
        color: pal.darkStone, roughness: 0.90, metalness: 0.02,
        microTexture: true, microKind: 'stone', aoYRange: [0, L.topY]
    });
    const matWood = makeMat('mat_mach_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.74, metalness: 0.02,
        microTexture: true, microKind: 'wood', weathering: wMode
    });
    const matRoofTile = makeMat('mat_mach_roof_tile', 'wood_natural', {
        color: pal.roofWood, roughness: 0.76, metalness: 0.03,
        microTexture: true, microKind: 'roof_tiles', weathering: wMode
    });
    const matIron = makeMat('mat_mach_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.31, metalness: 0.56, hdrMetalness: 0.88,
        microTexture: true, microKind: 'metal'
    });
    const matBrass = makeMat('mat_mach_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.58, hdrMetalness: 0.90
    });
    const matFlame = makeMat('mat_mach_flame', 'emissive_core', {
        color: flameHex, roughness: 0.14, metalness: 0.04,
        emissive: flameHex, emissiveIntensity: nightMode ? 1.65 : 0.35,
        dayEmissive: flameHex, dayEmissiveIntensity: 0.35,
        nightEmissive: flameHex, nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    const matHeraldry = makeCanvasDecal('mat_mach_heraldry', (ctx, w, h) => {
        drawCivilizationMotif(ctx, w, h, 'medieval_heraldry', {
            bgColor: pal.heraldryBg,
            primaryColor: pal.brass,
            accentColor: '#FFF6E5'
        });
    }, { size: 256, clipCircle: true, roughness: 0.52, metalness: 0.18 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.castle_granite;
        const f = rHex(applied.accentColor, p.flame);
        if (matByName.mat_mach_stone) matByName.mat_mach_stone.color.set(p.stone);
        if (matByName.mat_mach_trim) matByName.mat_mach_trim.color.set(p.trim);
        if (matByName.mat_mach_dark_stone) matByName.mat_mach_dark_stone.color.set(p.darkStone);
        if (matByName.mat_mach_wood) matByName.mat_mach_wood.color.set(p.wood);
        if (matByName.mat_mach_roof_tile) matByName.mat_mach_roof_tile.color.set(p.roofWood);
        if (matByName.mat_mach_brass) matByName.mat_mach_brass.color.set(p.brass);
        if (matByName.mat_mach_flame) {
            matByName.mat_mach_flame.color.set(f);
            setDayEmissive(matByName.mat_mach_flame, f, 0.35);
            setNightEmissive(matByName.mat_mach_flame, f, 1.65);
        }
    });

    // ---- Tier 1: Lower Fortress Wall, Battered Dado Plinth & Ashlar Relief ----
    const dadoPlinth = markNamedPart(makeMesh(
        'wall_dado_plinth',
        makeRoundedBox(L.wallW, L.dadoH, L.wallD + 0.08, 0.014, { segments: 1, smoothness: sm, flatAxes: ['x'] }),
        matTrim
    ));
    dadoPlinth.position.set(0, L.dadoH * 0.5, 0);
    animGroup.add(dadoPlinth);

    const shaftH = L.deckY - L.dadoH;
    const wallShaft = markNamedPart(makeMesh(
        'wall_shaft_main',
        makeRoundedBox(L.wallW, shaftH, L.wallD, 0.012, { segments: 1, smoothness: sm, flatAxes: ['x'] }),
        matStone
    ));
    wallShaft.position.set(0, L.dadoH + shaftH * 0.5, 0);
    animGroup.add(wallShaft);

    const alcoveH = clamp(shaftH * 0.44, 0.54, 0.84, 0.68);
    const lowerAlcove = markNamedPart(makeMesh(
        'wall_lower_alcove',
        makeRecessedPanel(1.04, alcoveH, 0.09, 0.075, 0.055, 0.010),
        matTrim
    ));
    lowerAlcove.position.set(0, L.dadoH + alcoveH * 0.5 + 0.14, L.wallFrontZ + 0.025);
    animGroup.add(lowerAlcove);

    const ashlarSpecs = [
        [-0.76, L.dadoH + 0.28, L.wallFrontZ + 0.008, 0.24, 0.14],
        [0.74, L.dadoH + 0.62, L.wallFrontZ + 0.008, 0.26, 0.13],
        [-0.74, L.corbelBaseY - 0.18, L.wallFrontZ + 0.008, 0.22, 0.14],
        [0.72, L.dadoH + 0.42, L.wallBackZ - 0.008, 0.26, 0.15],
        [-0.68, L.dadoH + 0.88, L.wallBackZ - 0.008, 0.24, 0.14]
    ];
    for (let i = 0; i < ashlarSpecs.length; i++) {
        const [ax, ay, az, aw, ah] = ashlarSpecs[i];
        const block = makeMesh(
            `wall_ashlar_${i + 1}`,
            bakeConvexEdgeHighlight(makeRoundedBox(aw, ah, 0.032, 0.008, 1, 2.5)),
            i % 2 === 0 ? matTrim : matDarkStone
        );
        block.position.set(ax, ay, az);
        block.rotation.z = (rand() - 0.5) * 0.035;
        animGroup.add(block);
    }

    // ---- Tier 2: Stepped Stone Corbels & Arched Machicolation Murder Holes ----
    const cProj = L.overhangD - 0.015;
    const corbelPts = [
        [-0.06, 0.0],
        [cProj * 0.28, 0.0],
        [cProj * 0.34, L.corbelH * 0.26],
        [cProj * 0.62, L.corbelH * 0.34],
        [cProj * 0.69, L.corbelH * 0.64],
        [cProj * 0.94, L.corbelH * 0.73],
        [cProj, L.corbelH],
        [-0.06, L.corbelH]
    ];
    const corbelGeo = bakeConvexEdgeHighlight(
        makeBeveledExtrude(corbelPts, L.corbelW, 0.012, { axis: 'x', cornerRadius: 0.012, bevelSegments: 2 })
    );
    const corbelXs = [-0.68, 0.0, 0.68];
    for (let i = 0; i < corbelXs.length; i++) {
        const corbel = markNamedPart(makeMesh(`machicolation_corbel_${i + 1}`, corbelGeo, matTrim));
        corbel.position.set(corbelXs[i], L.corbelBaseY, L.wallFrontZ);
        animGroup.add(corbel);
    }
    corbelGeo.dispose();

    const archSpan = 0.50;
    const archH = 0.20;
    const archPts = [
        [-archSpan * 0.5, 0.0],
        [-archSpan * 0.36, archH * 0.42],
        [-archSpan * 0.16, archH * 0.62],
        [archSpan * 0.16, archH * 0.62],
        [archSpan * 0.36, archH * 0.42],
        [archSpan * 0.5, 0.0],
        [archSpan * 0.5, archH],
        [-archSpan * 0.5, archH]
    ];
    const archGeo = bakeConvexEdgeHighlight(
        makeBeveledExtrude(archPts, L.fasciaD - 0.02, 0.010, { axis: 'z', cornerRadius: 0.008 })
    );
    for (const [bi, bx] of [[-1, -0.34], [1, 0.34]]) {
        const tag = bi < 0 ? 'l' : 'r';
        const archMesh = markNamedPart(makeMesh(`machicolation_arch_${tag}`, archGeo, matDarkStone));
        archMesh.position.set(bx, L.deckY - archH + 0.02, L.overhangFrontZ - L.fasciaD * 0.5);
        animGroup.add(archMesh);
    }
    archGeo.dispose();

    // Front fascia beam above corbels & arches (leaves open murder-hole drop chutes behind it!)
    const fasciaBeam = markNamedPart(makeMesh(
        'overhang_fascia_beam',
        makeRoundedBox(L.wallW, L.fasciaH, L.fasciaD, 0.012, { segments: 1, smoothness: sm, flatAxes: ['x'] }),
        matStone
    ));
    fasciaBeam.position.set(0, L.deckY + L.fasciaH * 0.5, L.overhangFrontZ - L.fasciaD * 0.5);
    animGroup.add(fasciaBeam);

    // Optional forged-iron murder-hole drop-chute grates recessed between corbels
    const chuteClearZ = L.overhangD - L.fasciaD;
    const chuteCenterZ = L.wallFrontZ + chuteClearZ * 0.5;
    if (hasBrazierAndGrates && chuteClearZ > 0.10) {
        const barGeo = makeRoundedBox(0.48, 0.026, 0.026, 0.005, 1, 2.6);
        const crossGeo = makeRoundedBox(0.028, 0.030, chuteClearZ + 0.03, 0.005, 1, 2.6);
        for (const [gi, gx] of [[1, -0.34], [2, 0.34]]) {
            for (const dz of [-chuteClearZ * 0.28, 0, chuteClearZ * 0.28]) {
                const bar = makeMesh(`murder_hole_bar_${gi}_${dz > 0 ? 'f' : (dz < 0 ? 'b' : 'm')}`, barGeo, matIron);
                bar.position.set(gx, L.deckY - 0.02, chuteCenterZ + dz);
                animGroup.add(bar);
            }
            const spine = makeMesh(`murder_hole_spine_${gi}`, crossGeo, matIron);
            spine.position.set(gx, L.deckY - 0.015, chuteCenterZ);
            animGroup.add(spine);
        }
        barGeo.dispose();
        crossGeo.dispose();
    }

    // ---- Tier 3: Projecting Stringcourse, Breastwork Parapet & Top Silhouette ----
    const stringY = L.deckY + L.fasciaH;
    const stringcourse = markNamedPart(makeMesh(
        'parapet_stringcourse',
        makeRoundedBox(L.wallW, L.stringH, L.breastworkD + 0.06, 0.014, { segments: 1, smoothness: sm, flatAxes: ['x'] }),
        matTrim
    ));
    stringcourse.position.set(0, stringY + L.stringH * 0.5, L.overhangFrontZ - L.breastworkD * 0.5 + 0.015);
    animGroup.add(stringcourse);

    const breastBaseY = stringY + L.stringH;
    const breastZ = L.overhangFrontZ - L.breastworkD * 0.5;
    const breastwork = markNamedPart(makeMesh(
        'parapet_breastwork',
        makeRoundedBox(L.wallW, L.breastworkH, L.breastworkD, 0.012, { segments: 1, smoothness: sm, flatAxes: ['x'] }),
        matStone
    ));
    breastwork.position.set(0, breastBaseY + L.breastworkH * 0.5, breastZ);
    animGroup.add(breastwork);

    // Sculpted stone heraldic boss + circular canvas crest decal on front breastwork
    const crestPlaque = markNamedPart(makeMesh(
        'parapet_crest_plaque',
        bakeConvexEdgeHighlight(makeRoundedBox(0.32, 0.32, 0.052, 0.012, 2, 2.5)),
        matTrim
    ));
    crestPlaque.position.set(0, breastBaseY + L.breastworkH * 0.5, L.overhangFrontZ + 0.018);
    animGroup.add(crestPlaque);

    mountSurfaceDecal('parapet_heraldry_decal', crestPlaque, matHeraldry, [0.24, 0.24], {
        face: '+z',
        shape: 'circle',
        surfaceOffset: 0.005,
        conformToSurface: 'auto'
    });

    const parapetTopY = breastBaseY + L.breastworkH;
    if (parapetStyle === 'crenellated') {
        const merlonW = 0.68;
        const capPts = [
            [-merlonW * 0.5 - 0.025, 0.0],
            [merlonW * 0.5 + 0.025, 0.0],
            [merlonW * 0.5 + 0.025, 0.055],
            [merlonW * 0.36, 0.11],
            [-merlonW * 0.36, 0.11],
            [-merlonW * 0.5 - 0.025, 0.055]
        ];
        const merlonGeo = makeRoundedBox(merlonW, L.merlonH - 0.08, L.breastworkD + 0.016, 0.014, 2, sm);
        const capGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(capPts, L.breastworkD + 0.06, 0.010, { axis: 'z', cornerRadius: 0.008 }));
        const slitGeo = makeRecessedPanel(0.16, 0.24, 0.045, 0.045, 0.032, 0.006);

        for (const sgn of [-1, 1]) {
            const tag = sgn < 0 ? 'l' : 'r';
            const mx = sgn * 0.58;
            const merlon = markNamedPart(makeMesh(`battlement_merlon_${tag}`, merlonGeo, matStone));
            merlon.position.set(mx, parapetTopY + (L.merlonH - 0.08) * 0.5 - 0.01, breastZ);
            animGroup.add(merlon);

            const cap = makeMesh(`battlement_cap_${tag}`, capGeo, matTrim);
            cap.position.set(mx, parapetTopY + L.merlonH - 0.10, breastZ);
            animGroup.add(cap);

            const slit = makeMesh(`merlon_arrow_slit_${tag}`, slitGeo, matDarkStone);
            slit.position.set(mx, parapetTopY + (L.merlonH - 0.08) * 0.5, L.overhangFrontZ + 0.012);
            animGroup.add(slit);
        }
        merlonGeo.dispose();
        capGeo.dispose();
        slitGeo.dispose();

        const embrasureSill = makeMesh(
            'embrasure_sill',
            makeRoundedBox(0.50, 0.055, L.breastworkD + 0.05, 0.010, 1, 2.5),
            matTrim
        );
        embrasureSill.position.set(0, parapetTopY + 0.02, breastZ);
        animGroup.add(embrasureSill);
    } else if (parapetStyle === 'arrow_slit') {
        const upperWall = markNamedPart(makeMesh(
            'gallery_upper_wall',
            makeRoundedBox(L.wallW, L.merlonH - 0.08, L.breastworkD - 0.014, 0.010, { segments: 1, smoothness: sm, flatAxes: ['x'] }),
            matStone
        ));
        upperWall.position.set(0, parapetTopY + (L.merlonH - 0.08) * 0.5, breastZ);
        animGroup.add(upperWall);

        const dripCornice = markNamedPart(makeMesh(
            'gallery_drip_cornice',
            makeRoundedBox(L.wallW, 0.10, L.breastworkD + 0.07, 0.014, { segments: 1, smoothness: sm, flatAxes: ['x'] }),
            matTrim
        ));
        dripCornice.position.set(0, parapetTopY + L.merlonH - 0.04, breastZ + 0.015);
        animGroup.add(dripCornice);

        const crossRecess = markNamedPart(makeMesh(
            'gallery_cross_embrasure',
            makeRecessedPanel(0.42, 0.32, 0.06, 0.06, 0.042, 0.008),
            matDarkStone
        ));
        crossRecess.position.set(0, parapetTopY + (L.merlonH - 0.08) * 0.5, L.overhangFrontZ + 0.008);
        animGroup.add(crossRecess);

        const shieldGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.30, 0.24, 0.036, 0.008, 1, 2.6));
        for (const sgn of [-1, 1]) {
            const shutter = makeMesh(`gallery_iron_shutter_${sgn < 0 ? 'l' : 'r'}`, shieldGeo, matIron);
            shutter.position.set(sgn * 0.62, parapetTopY + (L.merlonH - 0.08) * 0.5, L.overhangFrontZ + 0.012);
            animGroup.add(shutter);
        }
        shieldGeo.dispose();
    } else {
        // 'hoarding_roof': Medieval timber-framed defensive hoarding gallery
        const postH = 0.86;
        const rearDeckZ = L.wallBackZ - L.walkD * 0.5;
        const postGeo = makeRoundedBox(0.11, postH, 0.11, 0.012, 1, 2.5);
        for (const sgn of [-1, 1]) {
            const tag = sgn < 0 ? 'l' : 'r';
            const px = sgn * 0.80;
            const postF = markNamedPart(makeMesh(`hoarding_post_front_${tag}`, postGeo, matWood));
            postF.position.set(px, parapetTopY + postH * 0.5 - 0.02, breastZ);
            animGroup.add(postF);

            const postB = makeMesh(`hoarding_post_rear_${tag}`, makeRoundedBox(0.11, postH + L.breastworkH + 0.24, 0.11, 0.012, 1, 2.5), matWood);
            postB.position.set(px, L.deckY + (postH + L.breastworkH + 0.24) * 0.5 - 0.02, rearDeckZ - 0.06);
            animGroup.add(postB);

            const brace = makeStrutBetween(
                `hoarding_brace_${tag}`,
                [px, parapetTopY + 0.22, breastZ],
                [px - sgn * 0.28, parapetTopY + postH - 0.06, breastZ],
                0.034, matWood, { embed: 0.02, parent: animGroup }
            );
            brace.castShadow = true;
        }
        postGeo.dispose();

        const plateFront = makeMesh(
            'hoarding_plate_front',
            makeRoundedBox(1.992, 0.10, 0.12, 0.010, { segments: 1, smoothness: 2.5, flatAxes: ['x'] }),
            matWood
        );
        plateFront.position.set(0, parapetTopY + postH - 0.05, breastZ);
        animGroup.add(plateFront);

        const plateRear = makeMesh(
            'hoarding_plate_rear',
            makeRoundedBox(1.992, 0.11, 0.12, 0.010, { segments: 1, smoothness: 2.5, flatAxes: ['x'] }),
            matWood
        );
        plateRear.position.set(0, parapetTopY + postH + 0.14, rearDeckZ - 0.06);
        animGroup.add(plateRear);

        const roofSpanZ = (L.overhangFrontZ + 0.14) - (rearDeckZ - 0.18);
        const roofMidZ = ((L.overhangFrontZ + 0.14) + (rearDeckZ - 0.18)) * 0.5;
        const roofDeck = markNamedPart(makeMesh(
            'hoarding_pent_roof',
            makeRoundedBox(1.996, 0.09, roofSpanZ * 1.05, 0.014, { segments: 2, smoothness: 2.4, flatAxes: ['x'] }),
            matRoofTile
        ));
        roofDeck.position.set(0, parapetTopY + postH + 0.08, roofMidZ);
        roofDeck.rotation.x = 0.22;
        animGroup.add(roofDeck);

        const ridgeCap = makeMesh(
            'hoarding_ridge_cap',
            makeRoundedBox(1.992, 0.075, 0.14, 0.012, { segments: 1, smoothness: 2.5, flatAxes: ['x'] }),
            matIron
        );
        ridgeCap.position.set(0, parapetTopY + postH + 0.24, rearDeckZ - 0.08);
        animGroup.add(ridgeCap);
    }

    // ---- Back-3/4 & Top-Down Detail: Rear Wall-Walk Catwalk, Braces & Stone Ammo Pile ----
    const walkZ = L.wallBackZ - L.walkD * 0.5 + 0.02;
    const wallWalkDeck = markNamedPart(makeMesh(
        'rear_wall_walk_deck',
        makeRoundedBox(L.wallW, L.walkThick, L.walkD + 0.06, 0.010, { segments: 1, smoothness: 2.5, flatAxes: ['x'] }),
        matWood
    ));
    wallWalkDeck.position.set(0, L.deckY + L.walkThick * 0.5, walkZ);
    animGroup.add(wallWalkDeck);

    const rearCurb = makeMesh(
        'rear_walk_curb',
        makeRoundedBox(L.wallW, 0.075, 0.075, 0.010, { segments: 1, smoothness: 2.5, flatAxes: ['x'] }),
        matTrim
    );
    rearCurb.position.set(0, L.deckY + L.walkThick + 0.028, L.wallBackZ - L.walkD + 0.02);
    animGroup.add(rearCurb);

    for (let i = 0; i < corbelXs.length; i++) {
        makeStrutBetween(
            `rear_walk_brace_${i + 1}`,
            [corbelXs[i], L.deckY - 0.42, L.wallBackZ + 0.02],
            [corbelXs[i], L.deckY + 0.02, L.wallBackZ - L.walkD + 0.06],
            [0.042, 0.036], matWood, { embed: 0.025, parent: animGroup }
        );
    }

    // Asymmetric rear defensive ammo crate + faceted boulder stones on catwalk
    const crateY = L.deckY + L.walkThick;
    const ammoCrate = markNamedPart(makeMesh(
        'rear_ammo_crate',
        makeRecessedPanel(0.36, 0.20, 0.24, 0.035, 0.06, 0.008, { upAxis: '+y' }),
        matWood
    ));
    ammoCrate.position.set(0.56, crateY + 0.09, walkZ);
    animGroup.add(ammoCrate);

    const stoneOffsets = [[0.48, 0.20, -0.02, 0.062], [0.62, 0.21, 0.03, 0.058], [0.55, 0.26, -0.01, 0.054]];
    for (let i = 0; i < stoneOffsets.length; i++) {
        const [sx, sy, sz, rStone] = stoneOffsets[i];
        const boulder = makeMesh(`ammo_boulder_${i + 1}`, makeFaceted(new THREE.IcosahedronGeometry(rStone, 0)), matDarkStone);
        boulder.position.set(sx, crateY + sy, walkZ + sz);
        boulder.rotation.set(i * 0.7, i * 1.1, 0.3);
        animGroup.add(boulder);
    }

    // ---- Focal Hardware & Night Emissive: Hanging Wrought-Iron War Brazier ----
    if (hasBrazierAndGrates) {
        const bx = -0.56;
        const by = breastBaseY + L.breastworkH * 0.56;
        const bz = L.overhangFrontZ;

        const mountPlate = makeMesh('brazier_mount_plate', makeRoundedBox(0.11, 0.20, 0.036, 0.008, 1, 2.6), matIron);
        mountPlate.position.set(bx, by, bz + 0.008);
        animGroup.add(mountPlate);

        makeStrutBetween('brazier_arm_top', [bx, by + 0.06, bz], [bx, by + 0.09, bz + 0.26], 0.018, matIron, { embed: 0.015, parent: animGroup });
        makeStrutBetween('brazier_arm_strut', [bx, by - 0.07, bz], [bx, by + 0.07, bz + 0.20], 0.015, matIron, { embed: 0.015, parent: animGroup });

        const basketGeo = makeFaceted(new THREE.CylinderGeometry(0.105, 0.062, 0.14, 7));
        const brazierBasket = markNamedPart(makeMesh('war_brazier_basket', basketGeo, matIron));
        brazierBasket.position.set(bx, by + 0.14, bz + 0.26);
        animGroup.add(brazierBasket);
        basketGeo.dispose();

        const rimGeo = new THREE.TorusGeometry(0.108, 0.014, 6, 12);
        const brazierRim = makeMesh('war_brazier_rim', rimGeo, matBrass);
        brazierRim.position.set(bx, by + 0.205, bz + 0.26);
        brazierRim.rotation.x = Math.PI * 0.5;
        animGroup.add(brazierRim);
        rimGeo.dispose();

        const emberGeo = makeFaceted(new THREE.OctahedronGeometry(0.076, 1));
        const emberCore = markNamedPart(makeMesh('war_brazier_flame', emberGeo, matFlame, false));
        emberCore.position.set(bx, by + 0.24, bz + 0.26);
        emberCore.scale.set(1.0, 1.35, 1.0);
        animGroup.add(emberCore);
        emberGeo.dispose();
    }

    // ---- Sockets & Analytical Colliders ----
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('wall_mount', animGroup, [0, breastBaseY + L.breastworkH * 0.5, L.overhangFrontZ + 0.04], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('top_stack', animGroup, [-0.36, L.deckY + L.walkThick, walkZ], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addCollider({
        name: 'col_wall_lower',
        type: 'box',
        parentNode: animGroup,
        center: [0, L.deckY * 0.5, 0],
        halfExtents: [1.0, L.deckY * 0.5, (L.wallD + 0.08) * 0.5],
        layer: 'architecture'
    });
    addCollider({
        name: 'col_overhang_parapet',
        type: 'box',
        parentNode: animGroup,
        center: [0, (L.corbelBaseY + L.topY) * 0.5, (L.wallFrontZ + L.overhangFrontZ) * 0.5],
        halfExtents: [1.0, (L.topY - L.corbelBaseY) * 0.5, L.overhangD * 0.5],
        layer: 'architecture'
    });
    addCollider({
        name: 'col_rear_walkway',
        type: 'box',
        parentNode: animGroup,
        center: [0, L.deckY + L.walkThick * 0.5, walkZ],
        halfExtents: [1.0, L.walkThick * 0.5, L.walkD * 0.5],
        layer: 'architecture'
    });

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