// Asset: modular_sandstone_wall_corner | Pack: modular_building_kit | OpenPoly3D V1.0 Recipe
// 2m-locked L-shaped stylized sandstone fortress wall corner with bastion pier, recessed niches, and corner brazier.
// Static diorama modular kit with 3 top trim silhouettes, shared world-height AO, and desert motif decals.

export const meta = {
    id: 'modular_sandstone_wall_corner',
    name: 'Modular Sandstone Wall Corner',
    pack: 'modular_building_kit',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'tiling_wall', 'corner_bastion'],
    sceneTags: ['sandstone', 'wall', 'corner', 'modular', 'desert', 'fortress', 'architecture'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'golden_sandstone', options: ['golden_sandstone', 'rose_petra', 'weathered_limestone'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wallHeight: { type: 'number', group: 'proportion', default: 3.0, min: 2.6, max: 3.4, step: 0.2 },
        topTrimStyle: { type: 'select', group: 'structure', default: 'crenellated', options: ['crenellated', 'stepped_parapet', 'beveled_coping'] },
        hasCornerBrazier: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Crenellated Desert Bastion', values: { colorway: 'golden_sandstone', accentColor: '', wallHeight: 3.0, topTrimStyle: 'crenellated', hasCornerBrazier: true, nightMode: false } },
        compact_min: { label: 'Low Bare Coping Corner', values: { colorway: 'golden_sandstone', accentColor: '', wallHeight: 2.6, topTrimStyle: 'beveled_coping', hasCornerBrazier: false, nightMode: false } },
        grand_max: { label: 'Tall Rose Fortress Corner', values: { colorway: 'rose_petra', accentColor: '', wallHeight: 3.4, topTrimStyle: 'crenellated', hasCornerBrazier: true, nightMode: false } },
        night_or_state: { label: 'Lit Night Courtyard', values: { colorway: 'golden_sandstone', accentColor: '#FF9E2C', wallHeight: 3.0, topTrimStyle: 'stepped_parapet', hasCornerBrazier: true, nightMode: true } },
        alt_silhouette: { label: 'Limestone Stepped Parapet', values: { colorway: 'weathered_limestone', accentColor: '#00E5FF', wallHeight: 3.2, topTrimStyle: 'stepped_parapet', hasCornerBrazier: false, nightMode: false } }
    },
    relatedAssets: ['modular_sandstone_wall_straight', 'modular_sandstone_arch_gate', 'desert_courtyard_brazier_stand', 'sandstone_obelisk_pillar'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeStrutBetween,
        makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile, makeFaceted,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, markNamedPart,
        addSocket, addCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['golden_sandstone', 'rose_petra', 'weathered_limestone'], 'golden_sandstone');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wallHeight = clamp(options.wallHeight, 2.6, 3.4, 3.0);
    const topTrimStyle = pick(options.topTrimStyle, ['crenellated', 'stepped_parapet', 'beveled_coping'], 'crenellated');
    const hasCornerBrazier = options.hasCornerBrazier !== undefined ? Boolean(options.hasCornerBrazier) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, wallHeight, topTrimStyle, hasCornerBrazier, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: 'modular_2m_kit', sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        golden_sandstone: {
            stone: '#D8B37C', trim: '#B08450', wood: '#7A4E2D',
            bronze: '#B88A44', iron: '#3A3D44', ember: '#FF9E2C', motifBg: '#9B7042', motifInk: '#E8CC99'
        },
        rose_petra: {
            stone: '#C98A72', trim: '#965B47', wood: '#5E3826',
            bronze: '#C89B4F', iron: '#3B373B', ember: '#FF6B3B', motifBg: '#7E4A38', motifInk: '#E5B7A3'
        },
        weathered_limestone: {
            stone: '#CFC8B4', trim: '#9B927E', wood: '#8C7254',
            bronze: '#5D8A7B', iron: '#3C4248', ember: '#00E5FF', motifBg: '#837A67', motifInk: '#ECE6D6'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.golden_sandstone;
    const emberHex = resolveHex(accentColor, pal.ember);

    const L = strictLayout({
        tileSpan: 2.0,
        wallH: wallHeight,
        wallD: 0.36,
        bastionW: 0.46,
        bastionCenter: -0.77,
        armStart: -0.54,
        armLen: 1.54,
        armCenter: 0.23,
        dadoH: 0.44,
        corniceH: 0.20,
        parapetH: 0.24,
        nicheW: 0.72,
        nicheH: 1.18,
        nicheD: 0.088,
        nicheY: 1.44,
        rBeam: 0.036,
        rBowl: 0.14
    });

    const bodyH = L.wallH - L.corniceH;

    const matStone = makeMat('mat_sandstone_main', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.02,
        microTexture: true, microKind: 'stone', weathering: roleProfile.weatheringPreset,
        aoYRange: [0, L.wallH]
    });
    const matTrim = makeMat('mat_sandstone_trim', 'stone_mineral', {
        color: pal.trim, roughness: 0.84, metalness: 0.04,
        microTexture: true, microKind: 'stone', weathering: roleProfile.weatheringPreset,
        aoYRange: [0, L.wallH]
    });
    const matWood = makeMat('mat_cedar_beam', 'wood_natural', {
        color: pal.wood, roughness: 0.74, metalness: 0.02,
        microTexture: true, microKind: 'wood', weathering: 'subtle'
    });
    const matBronze = makeMat('mat_desert_bronze', 'metal_hardware', {
        color: pal.bronze, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
    });
    const matIron = makeMat('mat_wrought_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.85
    });
    const matEmber = makeMat('mat_brazier_ember', 'emissive_core', {
        color: emberHex, roughness: 0.12, metalness: 0.05,
        emissive: emberHex, emissiveIntensity: nightMode ? 1.55 : 0.35,
        dayEmissive: emberHex, dayEmissiveIntensity: 0.35,
        nightEmissive: emberHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const matHieroglyph = makeCanvasDecal('mat_sandstone_hieroglyph', (ctx, w, h) => {
        drawCivilizationMotif(ctx, w, h, 'arid_hieroglyph', {
            bgColor: pal.motifBg, primaryColor: pal.motifInk, accentColor: pal.bronze, transparentBg: false
        });
    }, { size: 256, roughness: 0.86, metalness: 0.02, transparent: false });

    const matSunburst = makeCanvasDecal('mat_sandstone_sunburst', (ctx, w, h) => {
        drawCivilizationMotif(ctx, w, h, 'desert_sunburst', {
            bgColor: pal.motifBg, primaryColor: pal.motifInk, accentColor: pal.bronze, transparentBg: false
        });
    }, { size: 256, roughness: 0.86, metalness: 0.02, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.golden_sandstone;
        const eHex = rHex(applied.accentColor, p.ember);
        if (matByName.mat_sandstone_main) matByName.mat_sandstone_main.color.set(p.stone);
        if (matByName.mat_sandstone_trim) matByName.mat_sandstone_trim.color.set(p.trim);
        if (matByName.mat_cedar_beam) matByName.mat_cedar_beam.color.set(p.wood);
        if (matByName.mat_desert_bronze) matByName.mat_desert_bronze.color.set(p.bronze);
        if (matByName.mat_wrought_iron) matByName.mat_wrought_iron.color.set(p.iron);
        if (matByName.mat_brazier_ember) {
            matByName.mat_brazier_ember.color.set(eHex);
            setDayEmissive(matByName.mat_brazier_ember, eHex, 0.35);
            setNightEmissive(matByName.mat_brazier_ember, eHex, 1.55);
        }
    });

    // ---- 1. Primary Massing: Corner Bastion Pier & Two 2m-Locked Wall Arms ----
    const bastionShaft = markNamedPart(makeMesh(
        'corner_bastion_shaft',
        makeRoundedBox(L.bastionW, bodyH, L.bastionW, 0.012, { segments: 1, smoothness: 2.5, flatAxes: ['x', 'z'] }),
        matStone
    ));
    bastionShaft.position.set(L.bastionCenter, bodyH * 0.5, L.bastionCenter);
    animGroup.add(bastionShaft);

    const eastShaft = markNamedPart(makeMesh(
        'east_wall_shaft',
        makeRoundedBox(L.armLen, bodyH, L.wallD, 0.010, { segments: 1, smoothness: 2.5, flatAxes: ['x'] }),
        matStone
    ));
    eastShaft.position.set(L.armCenter, bodyH * 0.5, L.bastionCenter);
    animGroup.add(eastShaft);

    const southShaft = markNamedPart(makeMesh(
        'south_wall_shaft',
        makeRoundedBox(L.wallD, bodyH, L.armLen, 0.010, { segments: 1, smoothness: 2.5, flatAxes: ['z'] }),
        matStone
    ));
    southShaft.position.set(L.bastionCenter, bodyH * 0.5, L.armCenter);
    animGroup.add(southShaft);

    // ---- 2. Tier 1 Dado Plinths & Stepped Base Moldings (Inset >= 0.004m from ±1.000m) ----
    const bastionDado = markNamedPart(makeMesh(
        'corner_bastion_dado',
        makeRoundedBox(L.bastionW - 0.004, L.dadoH, L.bastionW - 0.004, 0.012, 1, 2.5),
        matTrim
    ));
    bastionDado.position.set(L.bastionCenter + 0.010, L.dadoH * 0.5, L.bastionCenter + 0.010);
    animGroup.add(bastionDado);

    const eastDado = markNamedPart(makeMesh(
        'east_wall_dado',
        makeRoundedBox(L.armLen - 0.012, L.dadoH, L.wallD + 0.044, 0.012, 1, 2.5),
        matTrim
    ));
    eastDado.position.set(L.armCenter, L.dadoH * 0.5, L.bastionCenter);
    animGroup.add(eastDado);

    const eastDadoCap = makeMesh(
        'east_dado_cap',
        bakeConvexEdgeHighlight(makeRoundedBox(L.armLen - 0.020, 0.056, L.wallD + 0.064, 0.010, 1, 2.5)),
        matTrim
    );
    eastDadoCap.position.set(L.armCenter, L.dadoH + 0.028, L.bastionCenter);
    animGroup.add(eastDadoCap);

    const southDado = markNamedPart(makeMesh(
        'south_wall_dado',
        makeRoundedBox(L.wallD + 0.044, L.dadoH, L.armLen - 0.012, 0.012, 1, 2.5),
        matTrim
    ));
    southDado.position.set(L.bastionCenter, L.dadoH * 0.5, L.armCenter);
    animGroup.add(southDado);

    const southDadoCap = makeMesh(
        'south_dado_cap',
        bakeConvexEdgeHighlight(makeRoundedBox(L.wallD + 0.064, 0.056, L.armLen - 0.020, 0.010, 1, 2.5)),
        matTrim
    );
    southDadoCap.position.set(L.bastionCenter, L.dadoH + 0.028, L.armCenter);
    animGroup.add(southDadoCap);

    // ---- 3. Tier 3 Continuous Cornice Belt ----
    const bastionCornice = markNamedPart(makeMesh(
        'corner_bastion_cornice',
        makeRoundedBox(L.bastionW - 0.004, L.corniceH, L.bastionW - 0.004, 0.014, 1, 2.5),
        matTrim
    ));
    bastionCornice.position.set(L.bastionCenter + 0.008, L.wallH - L.corniceH * 0.5, L.bastionCenter + 0.008);
    animGroup.add(bastionCornice);

    const eastCornice = markNamedPart(makeMesh(
        'east_wall_cornice',
        makeRoundedBox(L.armLen, L.corniceH, L.wallD + 0.068, 0.014, { segments: 1, smoothness: 2.5, flatAxes: ['x'] }),
        matTrim
    ));
    eastCornice.position.set(L.armCenter, L.wallH - L.corniceH * 0.5, L.bastionCenter);
    animGroup.add(eastCornice);

    const southCornice = markNamedPart(makeMesh(
        'south_wall_cornice',
        makeRoundedBox(L.wallD + 0.068, L.corniceH, L.armLen, 0.014, { segments: 1, smoothness: 2.5, flatAxes: ['z'] }),
        matTrim
    ));
    southCornice.position.set(L.bastionCenter, L.wallH - L.corniceH * 0.5, L.armCenter);
    animGroup.add(southCornice);

    // ---- 4. Recessed Architectural Niches (Courtyard + Outer Faces) & Motifs ----
    const eastNicheIn = markNamedPart(makeMesh(
        'east_courtyard_niche',
        makeRecessedPanel(L.nicheW, L.nicheH, L.nicheD, 0.085, 0.048, 0.010, { upAxis: '+z' }),
        matTrim
    ));
    eastNicheIn.position.set(L.armCenter + 0.04, L.nicheY, L.bastionCenter + L.wallD * 0.5 + 0.032);
    animGroup.add(eastNicheIn);

    const eastNicheOut = makeMesh(
        'east_outer_niche',
        makeRecessedPanel(L.nicheW * 0.74, L.nicheH * 0.78, L.nicheD * 0.85, 0.070, 0.040, 0.010, { upAxis: '-z' }),
        matTrim
    );
    eastNicheOut.position.set(L.armCenter + 0.04, L.nicheY + 0.14, L.bastionCenter - L.wallD * 0.5 - 0.026);
    animGroup.add(eastNicheOut);

    const southNicheIn = markNamedPart(makeMesh(
        'south_courtyard_niche',
        makeRecessedPanel(L.nicheD, L.nicheH, L.nicheW, 0.085, 0.048, 0.010, { upAxis: '+x' }),
        matTrim
    ));
    southNicheIn.position.set(L.bastionCenter + L.wallD * 0.5 + 0.032, L.nicheY, L.armCenter + 0.04);
    animGroup.add(southNicheIn);

    const southNicheOut = makeMesh(
        'south_outer_niche',
        makeRecessedPanel(L.nicheD * 0.85, L.nicheH * 0.78, L.nicheW * 0.74, 0.070, 0.040, 0.010, { upAxis: '-x' }),
        matTrim
    );
    southNicheOut.position.set(L.bastionCenter - L.wallD * 0.5 - 0.026, L.nicheY + 0.14, L.armCenter + 0.04);
    animGroup.add(southNicheOut);

    // Bronze decorative grilles inside outer defensive niches
    const grilleBarGeo = makeRoundedBox(0.022, L.nicheH * 0.62, 0.022, 0.005, 1, 2.4);
    for (const [gi, off] of [-0.11, 0.11].entries()) {
        const gE = makeMesh(`east_grille_bar_${gi + 1}`, grilleBarGeo, matIron);
        gE.position.set(L.armCenter + 0.04 + off, L.nicheY + 0.14, L.bastionCenter - L.wallD * 0.5 - 0.030);
        animGroup.add(gE);

        const gS = makeMesh(`south_grille_bar_${gi + 1}`, grilleBarGeo, matIron);
        gS.position.set(L.bastionCenter - L.wallD * 0.5 - 0.030, L.nicheY + 0.14, L.armCenter + 0.04 + off);
        animGroup.add(gS);
    }
    grilleBarGeo.dispose();

    // Carved sandstone keystone caps over courtyard niches
    const keystoneShape = [[-0.10, 0.09], [0.10, 0.09], [0.068, -0.09], [-0.068, -0.09]];
    const keystoneGeoZ = bakeConvexEdgeHighlight(makeBeveledExtrude(keystoneShape, 0.095, 0.010, { axis: 'z', cornerRadius: 0.008 }));
    const eastKeystone = markNamedPart(makeMesh('east_niche_keystone', keystoneGeoZ, matTrim));
    eastKeystone.position.set(L.armCenter + 0.04, L.nicheY + L.nicheH * 0.5 + 0.02, L.bastionCenter + L.wallD * 0.5 + 0.042);
    animGroup.add(eastKeystone);
    keystoneGeoZ.dispose();

    const keystoneGeoX = bakeConvexEdgeHighlight(makeBeveledExtrude(keystoneShape, 0.095, 0.010, { axis: 'x', cornerRadius: 0.008 }));
    const southKeystone = markNamedPart(makeMesh('south_niche_keystone', keystoneGeoX, matTrim));
    southKeystone.position.set(L.bastionCenter + L.wallD * 0.5 + 0.042, L.nicheY + L.nicheH * 0.5 + 0.02, L.armCenter + 0.04);
    animGroup.add(southKeystone);
    keystoneGeoX.dispose();

    // Sandstone relief cartouche decals mounted inside the courtyard niches
    mountSurfaceDecal('east_hieroglyph_plaque', eastNicheIn, matHieroglyph, [0.46, 0.86], {
        face: '+z', insideRecess: true, recessDepth: 0.048, surfaceOffset: 0.0045, conformToSurface: 'auto'
    });
    mountSurfaceDecal('south_sunburst_plaque', southNicheIn, matSunburst, [0.46, 0.86], {
        face: '+x', insideRecess: true, recessDepth: 0.048, surfaceOffset: 0.0045, conformToSurface: 'auto'
    });

    // ---- 5. Corner Bastion Quoin Stones, Ashlar Relief & Cedar Toron Beams ----
    const quoinGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18, 0.16, 0.18, 0.010, 1, 2.5));
    for (let qi = 0; qi < 5; qi++) {
        const qy = L.dadoH + 0.24 + qi * ((bodyH - L.dadoH - 0.42) / 4);
        const qMesh = makeMesh(`bastion_quoin_${qi + 1}`, quoinGeo, matTrim);
        qMesh.position.set(-0.902, qy, -0.902);
        qMesh.rotation.y = (rand() - 0.5) * 0.025;
        animGroup.add(qMesh);
    }
    quoinGeo.dispose();

    const ashlarGeoX = makeRoundedBox(0.24, 0.13, 0.022, 0.007, 1, 2.4);
    const eastAshlarCoords = [
        [-0.30, 0.92, L.bastionCenter + L.wallD * 0.5 + 0.006],
        [0.74, 1.98, L.bastionCenter + L.wallD * 0.5 + 0.006],
        [-0.28, 1.88, L.bastionCenter - L.wallD * 0.5 - 0.006],
        [0.72, 0.96, L.bastionCenter - L.wallD * 0.5 - 0.006]
    ];
    for (let i = 0; i < eastAshlarCoords.length; i++) {
        const a = makeMesh(`east_ashlar_${i + 1}`, ashlarGeoX, matTrim);
        a.position.set(eastAshlarCoords[i][0], eastAshlarCoords[i][1], eastAshlarCoords[i][2]);
        a.rotation.z = (rand() - 0.5) * 0.035;
        animGroup.add(a);
    }
    ashlarGeoX.dispose();

    const ashlarGeoZ = makeRoundedBox(0.022, 0.13, 0.24, 0.007, 1, 2.4);
    const southAshlarCoords = [
        [L.bastionCenter + L.wallD * 0.5 + 0.006, 0.98, -0.30],
        [L.bastionCenter + L.wallD * 0.5 + 0.006, 1.96, 0.74],
        [L.bastionCenter - L.wallD * 0.5 - 0.006, 1.82, -0.28],
        [L.bastionCenter - L.wallD * 0.5 - 0.006, 0.90, 0.72]
    ];
    for (let i = 0; i < southAshlarCoords.length; i++) {
        const a = makeMesh(`south_ashlar_${i + 1}`, ashlarGeoZ, matTrim);
        a.position.set(southAshlarCoords[i][0], southAshlarCoords[i][1], southAshlarCoords[i][2]);
        a.rotation.x = (rand() - 0.5) * 0.035;
        animGroup.add(a);
    }
    ashlarGeoZ.dispose();

    // Weathered cedar toron timber beams projecting from upper wall shaft (asymmetric desert craft detail)
    const beamGeo = makeRoundedBox(L.rBeam * 2, L.rBeam * 2, 0.22, 0.010, 1, 2.4);
    const beamY = bodyH - 0.28;
    for (const [bi, bx] of [-0.30, 0.74].entries()) {
        const b = makeMesh(`east_toron_beam_${bi + 1}`, beamGeo, matWood);
        b.position.set(bx, beamY, L.bastionCenter - L.wallD * 0.5 - 0.06);
        b.rotation.z = (rand() - 0.5) * 0.06;
        animGroup.add(b);
    }
    const beamGeoX = makeRoundedBox(0.22, L.rBeam * 2, L.rBeam * 2, 0.010, 1, 2.4);
    for (const [bi, bz] of [-0.30, 0.74].entries()) {
        const b = makeMesh(`south_toron_beam_${bi + 1}`, beamGeoX, matWood);
        b.position.set(L.bastionCenter - L.wallD * 0.5 - 0.06, beamY, bz);
        b.rotation.x = (rand() - 0.5) * 0.06;
        animGroup.add(b);
    }
    beamGeo.dispose();
    beamGeoX.dispose();

    // ---- 6. Structure Variant: Top Trim Style ----
    const capBaseY = L.wallH;
    const bastionCap = markNamedPart(makeMesh(
        'corner_bastion_cap',
        bakeConvexEdgeHighlight(makeRoundedBox(L.bastionW - 0.028, 0.14, L.bastionW - 0.028, 0.014, 1, 2.5)),
        matTrim
    ));
    bastionCap.position.set(L.bastionCenter, capBaseY + 0.062, L.bastionCenter);
    animGroup.add(bastionCap);

    if (topTrimStyle === 'crenellated') {
        const merlonGeoX = bakeConvexEdgeHighlight(makeRoundedBox(0.32, L.parapetH, L.wallD - 0.02, 0.014, 1, 2.5));
        for (const [mi, mx] of [-0.24, 0.24, 0.72].entries()) {
            const m = makeMesh(`east_merlon_${mi + 1}`, merlonGeoX, matStone);
            m.position.set(mx, capBaseY + L.parapetH * 0.5 - 0.01, L.bastionCenter);
            animGroup.add(m);
        }
        merlonGeoX.dispose();

        const merlonGeoZ = bakeConvexEdgeHighlight(makeRoundedBox(L.wallD - 0.02, L.parapetH, 0.32, 0.014, 1, 2.5));
        for (const [mi, mz] of [-0.24, 0.24, 0.72].entries()) {
            const m = makeMesh(`south_merlon_${mi + 1}`, merlonGeoZ, matStone);
            m.position.set(L.bastionCenter, capBaseY + L.parapetH * 0.5 - 0.01, mz);
            animGroup.add(m);
        }
        merlonGeoZ.dispose();

        const finialProfile = [
            [0, 0.0], [0.16, 0.0], [0.15, 0.06], [0.10, 0.12], [0.06, 0.22], [0.02, 0.30], [0, 0.32]
        ];
        const finial = markNamedPart(makeMesh(
            'bastion_finial',
            makeFaceted(makeLatheProfile(finialProfile, 4)),
            matTrim
        ));
        finial.position.set(L.bastionCenter, capBaseY + 0.124, L.bastionCenter);
        finial.rotation.y = Math.PI * 0.25;
        animGroup.add(finial);
    } else if (topTrimStyle === 'stepped_parapet') {
        const eastParapet = markNamedPart(makeMesh(
            'east_stepped_parapet',
            makeRoundedBox(L.armLen - 0.016, L.parapetH * 0.85, L.wallD - 0.04, 0.012, 1, 2.5),
            matStone
        ));
        eastParapet.position.set(L.armCenter, capBaseY + L.parapetH * 0.42 - 0.01, L.bastionCenter);
        animGroup.add(eastParapet);

        const southParapet = markNamedPart(makeMesh(
            'south_stepped_parapet',
            makeRoundedBox(L.wallD - 0.04, L.parapetH * 0.85, L.armLen - 0.016, 0.012, 1, 2.5),
            matStone
        ));
        southParapet.position.set(L.bastionCenter, capBaseY + L.parapetH * 0.42 - 0.01, L.armCenter);
        animGroup.add(southParapet);

        const dentilGeo = makeRoundedBox(0.08, 0.06, 0.06, 0.006, 1, 2.4);
        for (const [di, dPos] of [-0.30, 0.04, 0.38, 0.72].entries()) {
            const dE = makeMesh(`east_dentil_${di + 1}`, dentilGeo, matTrim);
            dE.position.set(dPos, L.wallH - L.corniceH - 0.026, L.bastionCenter + L.wallD * 0.5 + 0.016);
            animGroup.add(dE);

            const dS = makeMesh(`south_dentil_${di + 1}`, dentilGeo, matTrim);
            dS.position.set(L.bastionCenter + L.wallD * 0.5 + 0.016, L.wallH - L.corniceH - 0.026, dPos);
            animGroup.add(dS);
        }
        dentilGeo.dispose();
    } else {
        const eastCoping = markNamedPart(makeMesh(
            'east_beveled_coping',
            bakeConvexEdgeHighlight(makeRoundedBox(L.armLen - 0.012, 0.09, L.wallD + 0.02, 0.018, 2, 2.4)),
            matTrim
        ));
        eastCoping.position.set(L.armCenter, capBaseY + 0.038, L.bastionCenter);
        animGroup.add(eastCoping);

        const southCoping = markNamedPart(makeMesh(
            'south_beveled_coping',
            bakeConvexEdgeHighlight(makeRoundedBox(L.wallD + 0.02, 0.09, L.armLen - 0.012, 0.018, 2, 2.4)),
            matTrim
        ));
        southCoping.position.set(L.bastionCenter, capBaseY + 0.038, L.armCenter);
        animGroup.add(southCoping);

        const scupperGeo = makeRoundedBox(0.075, 0.065, 0.22, 0.010, 1, 2.4);
        const scupperE = makeMesh('east_bronze_scupper', scupperGeo, matBronze);
        scupperE.position.set(0.24, L.wallH - 0.10, L.bastionCenter + L.wallD * 0.5 + 0.08);
        animGroup.add(scupperE);

        const scupperS = makeMesh('south_bronze_scupper', scupperGeo, matBronze);
        scupperS.position.set(L.bastionCenter + L.wallD * 0.5 + 0.08, L.wallH - 0.10, 0.24);
        scupperS.rotation.y = Math.PI * 0.5;
        animGroup.add(scupperS);
        scupperGeo.dispose();
    }

    // ---- 7. Optional Structure Hero Feature: Courtyard Corner Bronze Brazier ----
    if (hasCornerBrazier) {
        const bY = 1.66;
        const wallAnchorX = -0.54;
        const wallAnchorZ = -0.54;
        const bowlX = -0.35;
        const bowlZ = -0.35;

        const backPlate = makeMesh(
            'brazier_backplate',
            bakeConvexEdgeHighlight(makeRoundedBox(0.14, 0.26, 0.036, 0.008, 1, 2.5)),
            matIron
        );
        backPlate.position.set(wallAnchorX + 0.01, bY, wallAnchorZ + 0.01);
        backPlate.rotation.y = Math.PI * 0.25;
        animGroup.add(backPlate);

        makeStrutBetween('brazier_arm_upper', [wallAnchorX, bY + 0.04, wallAnchorZ], [bowlX, bY + 0.04, bowlZ], [0.022, 0.020], matIron, {
            embed: 0.02, parent: animGroup
        });
        makeStrutBetween('brazier_arm_brace', [wallAnchorX, bY - 0.11, wallAnchorZ], [bowlX - 0.02, bY + 0.01, bowlZ - 0.02], [0.016, 0.014], matIron, {
            embed: 0.02, parent: animGroup
        });

        const bowlProfile = [
            [0, 0.0], [0.045, 0.0], [0.055, 0.04], [L.rBowl * 0.82, 0.09],
            [L.rBowl, 0.15], [L.rBowl * 1.06, 0.17], [L.rBowl * 0.88, 0.17], [0, 0.12]
        ];
        const brazierBowl = markNamedPart(makeMesh(
            'corner_brazier_bowl',
            makeLatheProfile(bowlProfile, 12),
            matBronze
        ));
        brazierBowl.position.set(bowlX, bY - 0.02, bowlZ);
        animGroup.add(brazierBowl);

        const emberCore = markNamedPart(makeMesh(
            'corner_brazier_ember',
            makeFaceted(new THREE.OctahedronGeometry(0.088, 1)),
            matEmber,
            false
        ));
        emberCore.position.set(bowlX, bY + 0.15, bowlZ);
        emberCore.scale.set(1.0, 1.28, 1.0);
        animGroup.add(emberCore);
    }

    // ---- 8. Modular 2m Snap Sockets & L-Shaped Analytical Colliders ----
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('front_entry', animGroup, [0, 0, 1.0], [0, 0, 0], { accepts: ['modular_wall', 'prop_small'] });
    addSocket('wall_mount', animGroup, [L.armCenter + 0.04, L.nicheY + 0.68, L.bastionCenter + L.wallD * 0.5 + 0.02], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addCollider({
        name: 'col_east_wall',
        type: 'box',
        parentNode: animGroup,
        center: [0, L.wallH * 0.5, L.bastionCenter],
        halfExtents: [1.0, L.wallH * 0.5, L.bastionW * 0.5],
        layer: 'architecture'
    });
    addCollider({
        name: 'col_south_wall',
        type: 'box',
        parentNode: animGroup,
        center: [L.bastionCenter, L.wallH * 0.5, L.armCenter],
        halfExtents: [L.bastionW * 0.5, L.wallH * 0.5, L.armLen * 0.5],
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