// Asset: fortified_wall_corner | Pack: dungeon_module | OpenPoly3D V1.0 Recipe
// Modular 2.0m x 2.0m 90-degree fortified stone rampart corner with bastion tower, recessed arrow slits,
// inner timber walkway, heraldic crest decal, configurable battlements/hoarding, and corner fire brazier.

export const meta = {
    id: 'fortified_wall_corner',
    name: 'Fortified Wall Corner',
    pack: 'dungeon_module',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'tiling_wall', 'rampart_walkway', 'defensive_corner'],
    sceneTags: ['dungeon', 'fortress', 'castle', 'wall', 'corner', 'modular', 'battlement', 'medieval'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'citadel_granite', options: ['citadel_granite', 'sandstone_bastion', 'mossy_keep'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wallHeight: { type: 'number', group: 'proportion', default: 3.0, min: 2.6, max: 3.4, step: 0.2 },
        topTrimStyle: { type: 'select', group: 'structure', default: 'machicolated', options: ['crenellated', 'machicolated', 'timber_hoarding'] },
        hasCornerBrazier: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Citadel Bastion Corner', values: { colorway: 'citadel_granite', accentColor: '', wallHeight: 3.0, topTrimStyle: 'machicolated', hasCornerBrazier: true, nightMode: false } },
        compact_min: { label: 'Low Bare Crenel Corner', values: { colorway: 'citadel_granite', accentColor: '', wallHeight: 2.6, topTrimStyle: 'crenellated', hasCornerBrazier: false, nightMode: false } },
        grand_max: { label: 'Grand Sandstone Bastion', values: { colorway: 'sandstone_bastion', accentColor: '#D4A24C', wallHeight: 3.4, topTrimStyle: 'machicolated', hasCornerBrazier: true, nightMode: false } },
        night_or_state: { label: 'Night Watch Brazier', values: { colorway: 'citadel_granite', accentColor: '#FF9E2C', wallHeight: 3.0, topTrimStyle: 'crenellated', hasCornerBrazier: true, nightMode: true } },
        alt_silhouette: { label: 'Mossy Hoarding Keep', values: { colorway: 'mossy_keep', accentColor: '#3FB950', wallHeight: 3.2, topTrimStyle: 'timber_hoarding', hasCornerBrazier: true, nightMode: false } }
    },
    relatedAssets: ['fortified_wall_straight', 'fortified_gatehouse_arch', 'castle_watchtower_cap', 'medieval_iron_brazier'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeStrutBetween,
        makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile, makeFaceted,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['citadel_granite', 'sandstone_bastion', 'mossy_keep'], 'citadel_granite');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wallHeight = clamp(options.wallHeight, 2.6, 3.4, 3.0);
    const topTrimStyle = pick(options.topTrimStyle, ['crenellated', 'machicolated', 'timber_hoarding'], 'machicolated');
    const hasCornerBrazier = options.hasCornerBrazier !== undefined ? Boolean(options.hasCornerBrazier) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, wallHeight, topTrimStyle, hasCornerBrazier, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: 'modular_2m_kit', sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        citadel_granite: { stone: '#767F8B', trim: '#515965', wood: '#6E4726', darkWood: '#4B2F18', iron: '#353C45', brass: '#D4A24C', banner: '#B83644', flame: '#FF9E2C' },
        sandstone_bastion: { stone: '#C6AA80', trim: '#927856', wood: '#7A512E', darkWood: '#52341B', iron: '#3A3E46', brass: '#D9A84E', banner: '#2F6FD6', flame: '#FF9E2C' },
        mossy_keep: { stone: '#637368', trim: '#46534A', wood: '#5A402A', darkWood: '#3D2A1B', iron: '#2F353C', brass: '#C49A48', banner: '#3B8C5A', flame: '#3FB950' }
    };
    const pal = PALETTES[colorway] || PALETTES.citadel_granite;
    const flameHex = resolveHex(accentColor, pal.flame);
    const bannerHex = resolveHex(accentColor, pal.banner);

    const L = strictLayout({
        tileSpan: 2.0,
        wallH: wallHeight,
        wallD: 0.44,
        bastionC: 0.58,
        bastionCoreW: 0.76,
        bastionPlinthW: 0.84,
        dadoH: 0.46,
        corniceH: 0.20,
        merlonH: 0.52,
        merlonD: 0.20,
        walkwayY: wallHeight - 0.82,
        walkwayW: 0.42,
        wingSpan: 1.20,
        totalH: wallHeight + 0.62,
        smooth: roleProfile.smoothness || 2.5
    });

    const matStone = makeMat('mat_fort_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.02, aoYRange: [0, L.totalH]
    });
    const matTrim = makeMat('mat_fort_trim', 'stone_mineral', {
        color: pal.trim, roughness: 0.84, metalness: 0.04, aoYRange: [0, L.totalH]
    });
    const matWood = makeMat('mat_fort_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.74, metalness: 0.02
    });
    const matDarkWood = makeMat('mat_fort_dark_wood', 'wood_natural', {
        color: pal.darkWood, roughness: 0.78, metalness: 0.02
    });
    const matIron = makeMat('mat_fort_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88
    });
    const matBrass = makeMat('mat_fort_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.58, hdrMetalness: 0.90
    });
    const matBanner = makeMat('mat_fort_banner', 'cloth_accent', {
        color: bannerHex, roughness: 0.76, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matFlame = makeMat('mat_fort_flame', 'emissive_core', {
        color: flameHex, roughness: 0.12, metalness: 0.05,
        emissive: flameHex, emissiveIntensity: nightMode ? 1.65 : 0.35,
        dayEmissive: flameHex, dayEmissiveIntensity: 0.35,
        nightEmissive: flameHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });

    const matCrestDecal = makeCanvasDecal('mat_fort_heraldry_decal', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'medieval_heraldry', {
            bgColor: pal.trim, primaryColor: bannerHex, accentColor: pal.brass, transparentBg: false
        });
    }, { width: 512, height: 512, roughness: 0.62, metalness: 0.18, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.citadel_granite;
        const f = rHex(applied.accentColor, p.flame);
        const b = rHex(applied.accentColor, p.banner);
        if (matByName.mat_fort_stone) matByName.mat_fort_stone.color.set(p.stone);
        if (matByName.mat_fort_trim) matByName.mat_fort_trim.color.set(p.trim);
        if (matByName.mat_fort_wood) matByName.mat_fort_wood.color.set(p.wood);
        if (matByName.mat_fort_dark_wood) matByName.mat_fort_dark_wood.color.set(p.darkWood);
        if (matByName.mat_fort_brass) matByName.mat_fort_brass.color.set(p.brass);
        if (matByName.mat_fort_banner) matByName.mat_fort_banner.color.set(b);
        if (matByName.mat_fort_flame) {
            matByName.mat_fort_flame.color.set(f);
            setDayEmissive(matByName.mat_fort_flame, f, 0.35);
            setNightEmissive(matByName.mat_fort_flame, f, 1.65);
        }
    });

    const shaftH = L.wallH - L.corniceH - L.dadoH;
    const shaftY = L.dadoH + shaftH * 0.5;
    const corniceY = L.wallH - L.corniceH * 0.5;

    // 1. Primary Structure: Corner Bastion Pier (x in [+0.16, +1.000], z in [+0.16, +1.000])
    const bastionPlinth = markNamedPart(makeMesh(
        'bastion_plinth',
        makeRoundedBox(L.bastionPlinthW, L.dadoH, L.bastionPlinthW, 0.014, { segments: 1, smoothness: L.smooth, flatAxes: ['x', 'z'] }),
        matTrim
    ));
    bastionPlinth.position.set(L.bastionC, L.dadoH * 0.5, L.bastionC);
    animGroup.add(bastionPlinth);

    const bastionShaft = markNamedPart(makeMesh(
        'bastion_shaft',
        makeRoundedBox(L.bastionCoreW, shaftH, L.bastionCoreW, 0.018, 2, L.smooth),
        matStone
    ));
    bastionShaft.position.set(L.bastionC, shaftY, L.bastionC);
    animGroup.add(bastionShaft);

    const bastionCornice = markNamedPart(makeMesh(
        'bastion_cornice',
        bakeConvexEdgeHighlight(makeRoundedBox(0.82, L.corniceH, 0.82, 0.016, 2, L.smooth)),
        matTrim
    ));
    bastionCornice.position.set(L.bastionC, corniceY, L.bastionC);
    animGroup.add(bastionCornice);

    // 2. Wing West (-X arm: x in [-1.000, +0.20], flat un-beveled mating face at x = -1.000)
    const wingWestCenterX = -1.0 + L.wingSpan * 0.5;
    const wingWestShaft = markNamedPart(makeMesh(
        'wing_west_shaft',
        makeRoundedBox(L.wingSpan, L.wallH - L.corniceH, L.wallD, 0.012, { segments: 1, smoothness: L.smooth, flatAxes: ['x'] }),
        matStone
    ));
    wingWestShaft.position.set(wingWestCenterX, (L.wallH - L.corniceH) * 0.5, L.bastionC);
    animGroup.add(wingWestShaft);

    const wingWestDadoLen = 1.152;
    const wingWestDado = markNamedPart(makeMesh(
        'wing_west_dado',
        makeRoundedBox(wingWestDadoLen, L.dadoH, L.wallD + 0.06, 0.012, { segments: 1, smoothness: L.smooth, flatAxes: ['x'] }),
        matTrim
    ));
    wingWestDado.position.set(-0.996 + wingWestDadoLen * 0.5, L.dadoH * 0.5, L.bastionC);
    animGroup.add(wingWestDado);

    const wingWestCorniceLen = 1.164;
    const wingWestCornice = markNamedPart(makeMesh(
        'wing_west_cornice',
        makeRoundedBox(wingWestCorniceLen, L.corniceH, L.wallD + 0.08, 0.014, { segments: 1, smoothness: L.smooth, flatAxes: ['x'] }),
        matTrim
    ));
    wingWestCornice.position.set(-0.996 + wingWestCorniceLen * 0.5, corniceY, L.bastionC);
    animGroup.add(wingWestCornice);

    // 3. Wing North (-Z arm: z in [-1.000, +0.20], flat un-beveled mating face at z = -1.000)
    const wingNorthCenterZ = -1.0 + L.wingSpan * 0.5;
    const wingNorthShaft = markNamedPart(makeMesh(
        'wing_north_shaft',
        makeRoundedBox(L.wallD, L.wallH - L.corniceH, L.wingSpan, 0.012, { segments: 1, smoothness: L.smooth, flatAxes: ['z'] }),
        matStone
    ));
    wingNorthShaft.position.set(L.bastionC, (L.wallH - L.corniceH) * 0.5, wingNorthCenterZ);
    animGroup.add(wingNorthShaft);

    const wingNorthDado = markNamedPart(makeMesh(
        'wing_north_dado',
        makeRoundedBox(L.wallD + 0.06, L.dadoH, wingWestDadoLen, 0.012, { segments: 1, smoothness: L.smooth, flatAxes: ['z'] }),
        matTrim
    ));
    wingNorthDado.position.set(L.bastionC, L.dadoH * 0.5, -0.996 + wingWestDadoLen * 0.5);
    animGroup.add(wingNorthDado);

    const wingNorthCornice = markNamedPart(makeMesh(
        'wing_north_cornice',
        makeRoundedBox(L.wallD + 0.08, L.corniceH, wingWestCorniceLen, 0.014, { segments: 1, smoothness: L.smooth, flatAxes: ['z'] }),
        matTrim
    ));
    wingNorthCornice.position.set(L.bastionC, corniceY, -0.996 + wingWestCorniceLen * 0.5);
    animGroup.add(wingNorthCornice);

    // 4. Secondary Architectural Details: Recessed Arrow Slits + Corner Quoin Stones
    const slitWest = markNamedPart(makeMesh(
        'arrow_slit_west',
        makeRecessedPanel(0.32, 0.92, 0.14, 0.07, 0.09, 0.010, { upAxis: '+z' }),
        matTrim
    ));
    slitWest.position.set(-0.42, L.dadoH + shaftH * 0.52, L.bastionC + L.wallD * 0.5 + 0.026);
    animGroup.add(slitWest);

    const slitBarW = makeMesh('arrow_slit_bar_west', makeRoundedBox(0.036, 0.72, 0.036, 0.006, 1, 2.4), matIron);
    slitBarW.position.set(-0.42, L.dadoH + shaftH * 0.52, L.bastionC + L.wallD * 0.5 + 0.048);
    animGroup.add(slitBarW);

    const slitNorth = markNamedPart(makeMesh(
        'arrow_slit_north',
        makeRecessedPanel(0.14, 0.92, 0.32, 0.07, 0.09, 0.010, { upAxis: '+x' }),
        matTrim
    ));
    slitNorth.position.set(L.bastionC + L.wallD * 0.5 + 0.026, L.dadoH + shaftH * 0.52, -0.42);
    animGroup.add(slitNorth);

    const slitBarN = makeMesh('arrow_slit_bar_north', makeRoundedBox(0.036, 0.72, 0.036, 0.006, 1, 2.4), matIron);
    slitBarN.position.set(L.bastionC + L.wallD * 0.5 + 0.048, L.dadoH + shaftH * 0.52, -0.42);
    animGroup.add(slitBarN);

    // Alternating corner quoin blocks on outer corner (+X, +Z) of bastion
    const quoinGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24, 0.17, 0.16, 0.010, 1, 2.5));
    const quoinCount = 5;
    for (let i = 0; i < quoinCount; i++) {
        const qy = L.dadoH + 0.22 + i * ((shaftH - 0.36) / (quoinCount - 1));
        const flip = i % 2 === 0;
        const qMesh = makeMesh(`bastion_quoin_${i + 1}`, quoinGeo, matTrim);
        if (flip) {
            qMesh.position.set(0.86, qy, 0.905);
        } else {
            qMesh.rotation.y = Math.PI * 0.5;
            qMesh.position.set(0.905, qy, 0.86);
        }
        animGroup.add(qMesh);
    }
    quoinGeo.dispose();

    // Anti-tiling protruding ashlar stones (inboard of tile boundaries)
    const ashlarSpecs = [
        [-0.78, L.dadoH + 0.42, L.bastionC + L.wallD * 0.5 + 0.006, 0.22, 0.13, 0.022],
        [-0.08, L.dadoH + 1.18, L.bastionC + L.wallD * 0.5 + 0.006, 0.20, 0.14, 0.022],
        [L.bastionC + L.wallD * 0.5 + 0.006, L.dadoH + 0.58, -0.76, 0.022, 0.13, 0.22],
        [L.bastionC + L.wallD * 0.5 + 0.006, L.dadoH + 1.32, -0.06, 0.022, 0.14, 0.20],
        [-0.64, L.dadoH + 0.86, L.bastionC - L.wallD * 0.5 - 0.006, 0.24, 0.13, 0.022],
        [L.bastionC - L.wallD * 0.5 - 0.006, L.dadoH + 0.94, -0.62, 0.022, 0.13, 0.24]
    ];
    for (let i = 0; i < ashlarSpecs.length; i++) {
        const s = ashlarSpecs[i];
        const a = makeMesh(`wall_ashlar_${i + 1}`, makeRoundedBox(s[3], s[4], s[5], 0.006, 1, 2.4), matTrim);
        a.position.set(s[0], s[1], s[2]);
        animGroup.add(a);
    }

    // Heraldic stone boss + 512px crest decal on outer bastion +Z face
    const shieldBoss = markNamedPart(makeMesh(
        'bastion_crest_boss',
        bakeConvexEdgeHighlight(makeRoundedBox(0.36, 0.44, 0.06, 0.012, 1, 2.6)),
        matTrim
    ));
    shieldBoss.position.set(L.bastionC - 0.04, L.dadoH + shaftH * 0.58, L.bastionC + L.bastionCoreW * 0.5 + 0.022);
    animGroup.add(shieldBoss);
    mountSurfaceDecal('bastion_heraldry_decal', shieldBoss, matCrestDecal, [0.28, 0.34], {
        face: '+z', shape: 'rect', surfaceOffset: 0.0045, conformToSurface: 'auto'
    });

    // Asymmetric drainage gargoyle / iron water spout on bastion +X face
    const spoutPipe = makeMesh('bastion_drain_spout', makeRoundedBox(0.16, 0.075, 0.085, 0.012, 1, 2.5), matIron);
    spoutPipe.position.set(L.bastionC + L.bastionCoreW * 0.5 + 0.065, L.wallH - L.corniceH - 0.14, L.bastionC - 0.08);
    animGroup.add(spoutPipe);

    // 5. Structure-Driven Top Trim: Crenellations / Machicolation Corbels / Timber Hoarding
    const merlonY = L.wallH + L.merlonH * 0.5 - 0.01;
    const capY = L.wallH + L.merlonH + 0.022;

    if (topTrimStyle === 'machicolated') {
        const corbelPts = [[-0.06, 0.14], [0.06, 0.14], [0.06, 0.02], [0.01, -0.14], [-0.06, -0.14]];
        const corbelGeoZ = bakeConvexEdgeHighlight(makeBeveledExtrude(corbelPts, 0.09, 0.008, { axis: 'x', cornerRadius: 0.008 }));
        for (let i = 0; i < 3; i++) {
            const cx = 0.30 + i * 0.28;
            const cz = 0.30 + i * 0.28;
            const cZ = makeMesh(`machicolation_corbel_z_${i + 1}`, corbelGeoZ, matTrim);
            cZ.position.set(cx, L.wallH - L.corniceH - 0.10, L.bastionC + L.bastionCoreW * 0.5 + 0.015);
            animGroup.add(cZ);

            const cX = makeMesh(`machicolation_corbel_x_${i + 1}`, corbelGeoZ, matTrim);
            cX.rotation.y = Math.PI * 0.5;
            cX.position.set(L.bastionC + L.bastionCoreW * 0.5 + 0.015, L.wallH - L.corniceH - 0.10, cz);
            animGroup.add(cX);
        }
        corbelGeoZ.dispose();
    }

    if (topTrimStyle === 'timber_hoarding') {
        const hoardH = 0.72;
        const hoardY = L.wallH + hoardH * 0.5 - 0.01;
        const hoardWest = markNamedPart(makeMesh(
            'timber_hoarding_west',
            makeRoundedBox(1.12, hoardH, 0.14, 0.012, 1, 2.5),
            matWood
        ));
        hoardWest.position.set(-0.42, hoardY, L.bastionC + L.wallD * 0.5 - 0.04);
        animGroup.add(hoardWest);

        const hoardNorth = markNamedPart(makeMesh(
            'timber_hoarding_north',
            makeRoundedBox(0.14, hoardH, 1.12, 0.012, 1, 2.5),
            matWood
        ));
        hoardNorth.position.set(L.bastionC + L.wallD * 0.5 - 0.04, hoardY, -0.42);
        animGroup.add(hoardNorth);

        const hoardBastionZ = makeMesh('timber_hoarding_bastion_z', makeRoundedBox(0.76, hoardH, 0.14, 0.012, 1, 2.5), matWood);
        hoardBastionZ.position.set(L.bastionC, hoardY, 0.90);
        animGroup.add(hoardBastionZ);

        const hoardBastionX = makeMesh('timber_hoarding_bastion_x', makeRoundedBox(0.14, hoardH, 0.62, 0.012, 1, 2.5), matWood);
        hoardBastionX.position.set(0.90, hoardY, L.bastionC - 0.07);
        animGroup.add(hoardBastionX);

        // Timber eaves & knee braces for hoarding
        const eaveWest = makeMesh('hoarding_eave_west', makeRoundedBox(1.16, 0.09, 0.28, 0.010, 1, 2.4), matDarkWood);
        eaveWest.position.set(-0.42, L.wallH + hoardH + 0.02, L.bastionC + L.wallD * 0.5 - 0.02);
        eaveWest.rotation.x = 0.22;
        animGroup.add(eaveWest);

        const eaveNorth = makeMesh('hoarding_eave_north', makeRoundedBox(0.28, 0.09, 1.16, 0.010, 1, 2.4), matDarkWood);
        eaveNorth.position.set(L.bastionC + L.wallD * 0.5 - 0.02, L.wallH + hoardH + 0.02, -0.42);
        eaveNorth.rotation.z = -0.22;
        animGroup.add(eaveNorth);

        const eaveBastion = makeMesh('hoarding_eave_bastion', makeRoundedBox(0.84, 0.09, 0.84, 0.012, 1, 2.4), matDarkWood);
        eaveBastion.position.set(L.bastionC, L.wallH + hoardH + 0.04, L.bastionC);
        animGroup.add(eaveBastion);

        for (const bx of [-0.76, -0.08]) {
            makeStrutBetween(
                `hoarding_brace_w_${bx < -0.5 ? 1 : 2}`,
                [bx, L.wallH - 0.42, L.bastionC + L.wallD * 0.5 - 0.04],
                [bx, L.wallH + 0.04, L.bastionC + L.wallD * 0.5 + 0.05],
                0.032, matDarkWood, { embed: 0.02, parent: animGroup }
            );
        }
        for (const bz of [-0.76, -0.08]) {
            makeStrutBetween(
                `hoarding_brace_n_${bz < -0.5 ? 1 : 2}`,
                [L.bastionC + L.wallD * 0.5 - 0.04, L.wallH - 0.42, bz],
                [L.bastionC + L.wallD * 0.5 + 0.05, L.wallH + 0.04, bz],
                0.032, matDarkWood, { embed: 0.02, parent: animGroup }
            );
        }
    } else {
        // Crenellated stone merlons + beveled caps wrapping the L-corner
        const cornerMerlon = markNamedPart(makeMesh(
            'merlon_corner_hero',
            bakeConvexEdgeHighlight(makeRoundedBox(0.30, L.merlonH, 0.30, 0.014, 1, 2.5)),
            matStone
        ));
        cornerMerlon.position.set(0.81, merlonY, 0.81);
        animGroup.add(cornerMerlon);

        const cornerCap = makeMesh('merlon_cap_corner', bakeConvexEdgeHighlight(makeRoundedBox(0.34, 0.065, 0.34, 0.010, 1, 2.5)), matTrim);
        cornerCap.position.set(0.81, capY, 0.81);
        animGroup.add(cornerCap);

        const merlonPositionsX = [-0.78, -0.18, 0.36];
        for (let i = 0; i < merlonPositionsX.length; i++) {
            const mx = merlonPositionsX[i];
            const mw = i === 2 ? 0.28 : 0.34;
            const mz = i === 2 ? 0.86 : L.bastionC + L.wallD * 0.5 - L.merlonD * 0.5;
            const m = makeMesh(`merlon_west_${i + 1}`, makeRoundedBox(mw, L.merlonH, L.merlonD, 0.012, 1, 2.5), matStone);
            m.position.set(mx, merlonY, mz);
            const c = makeMesh(`merlon_cap_west_${i + 1}`, makeRoundedBox(mw + 0.036, 0.06, L.merlonD + 0.036, 0.008, 1, 2.5), matTrim);
            c.position.set(mx, capY, mz);
            animGroup.add(m, c);
        }

        const merlonPositionsZ = [-0.78, -0.18, 0.36];
        for (let i = 0; i < merlonPositionsZ.length; i++) {
            const mz = merlonPositionsZ[i];
            const md = i === 2 ? 0.28 : 0.34;
            const mx = i === 2 ? 0.86 : L.bastionC + L.wallD * 0.5 - L.merlonD * 0.5;
            const m = makeMesh(`merlon_north_${i + 1}`, makeRoundedBox(L.merlonD, L.merlonH, md, 0.012, 1, 2.5), matStone);
            m.position.set(mx, merlonY, mz);
            const c = makeMesh(`merlon_cap_north_${i + 1}`, makeRoundedBox(L.merlonD + 0.036, 0.06, md + 0.036, 0.008, 1, 2.5), matTrim);
            c.position.set(mx, capY, mz);
            animGroup.add(m, c);
        }
    }

    // 6. Back-3/4 & Top-Down Detail: Inner Courtyard Timber Rampart Walkway + Corbels + Handrails
    const walkWestDeck = markNamedPart(makeMesh(
        'walkway_deck_west',
        makeRoundedBox(1.16, 0.08, L.walkwayW, 0.010, { segments: 1, smoothness: 2.4, flatAxes: ['x'] }),
        matWood
    ));
    walkWestDeck.position.set(-0.40, L.walkwayY, L.bastionC - L.wallD * 0.5 - L.walkwayW * 0.5 + 0.02);
    animGroup.add(walkWestDeck);

    const walkNorthDeck = markNamedPart(makeMesh(
        'walkway_deck_north',
        makeRoundedBox(L.walkwayW, 0.08, 1.56, 0.010, { segments: 1, smoothness: 2.4, flatAxes: ['z'] }),
        matWood
    ));
    walkNorthDeck.position.set(L.bastionC - L.wallD * 0.5 - L.walkwayW * 0.5 + 0.02, L.walkwayY, -0.20);
    animGroup.add(walkNorthDeck);

    // Timber diagonal knee-brace struts supporting the inner walkways
    const innerEdgeZ = L.bastionC - L.wallD * 0.5;
    const innerEdgeX = L.bastionC - L.wallD * 0.5;
    for (const [idx, sx] of [[-0.82], [-0.14]].map((v, k) => [k + 1, v[0]])) {
        makeStrutBetween(
            `walkway_strut_west_${idx}`,
            [sx, L.walkwayY - 0.44, innerEdgeZ + 0.02],
            [sx, L.walkwayY - 0.02, innerEdgeZ - L.walkwayW + 0.08],
            0.034, matDarkWood, { embed: 0.02, parent: animGroup }
        );
        const post = makeMesh(`walkway_post_west_${idx}`, makeRoundedBox(0.065, 0.64, 0.065, 0.008, 1, 2.4), matDarkWood);
        post.position.set(sx, L.walkwayY + 0.34, innerEdgeZ - L.walkwayW + 0.05);
        animGroup.add(post);
    }
    const railWest = makeMesh('walkway_rail_west', makeRoundedBox(1.06, 0.055, 0.065, 0.008, 1, 2.4), matWood);
    railWest.position.set(-0.44, L.walkwayY + 0.66, innerEdgeZ - L.walkwayW + 0.05);
    animGroup.add(railWest);

    for (const [idx, sz] of [[-0.82], [-0.14], [0.24]].map((v, k) => [k + 1, v[0]])) {
        makeStrutBetween(
            `walkway_strut_north_${idx}`,
            [innerEdgeX + 0.02, L.walkwayY - 0.44, sz],
            [innerEdgeX - L.walkwayW + 0.08, L.walkwayY - 0.02, sz],
            0.034, matDarkWood, { embed: 0.02, parent: animGroup }
        );
        const post = makeMesh(`walkway_post_north_${idx}`, makeRoundedBox(0.065, 0.64, 0.065, 0.008, 1, 2.4), matDarkWood);
        post.position.set(innerEdgeX - L.walkwayW + 0.05, L.walkwayY + 0.34, sz);
        animGroup.add(post);
    }
    const railNorth = makeMesh('walkway_rail_north', makeRoundedBox(0.065, 0.055, 1.18, 0.008, 1, 2.4), matWood);
    railNorth.position.set(innerEdgeX - L.walkwayW + 0.05, L.walkwayY + 0.66, -0.28);
    animGroup.add(railNorth);

    // 7. Hero Focal Accent: Asymmetric Hanging Pennant Banner on Wing West
    const bannerRod = makeMesh('banner_iron_rod', makeRoundedBox(0.36, 0.032, 0.032, 0.006, 1, 2.4), matIron);
    bannerRod.position.set(-0.78, L.wallH - L.corniceH - 0.14, L.bastionC + L.wallD * 0.5 + 0.06);
    animGroup.add(bannerRod);

    const bannerPts = [[-0.14, 0.36], [0.14, 0.36], [0.14, -0.24], [0.0, -0.36], [-0.14, -0.24]];
    const bannerMesh = markNamedPart(makeMesh(
        'wall_heraldic_banner',
        makeBeveledExtrude(bannerPts, 0.022, 0.004, { axis: 'z', cornerRadius: 0.008 }),
        matBanner
    ));
    bannerMesh.position.set(-0.78, L.wallH - L.corniceH - 0.50, L.bastionC + L.wallD * 0.5 + 0.06);
    animGroup.add(bannerMesh);

    const bannerTrim = makeMesh('banner_brass_bar', makeRoundedBox(0.30, 0.042, 0.036, 0.006, 1, 2.4), matBrass);
    bannerTrim.position.set(-0.78, L.wallH - L.corniceH - 0.18, L.bastionC + L.wallD * 0.5 + 0.062);
    animGroup.add(bannerTrim);

    // 8. Structure Toggle: Corner Fire Brazier + Inner Courtyard Torch Sconce
    if (hasCornerBrazier) {
        const bx = L.bastionC - 0.06;
        const bz = L.bastionC - 0.06;
        const baseY = L.wallH - 0.01;

        const bowlProfile = [
            [0.0, 0.0], [0.11, 0.0], [0.14, 0.04], [0.22, 0.16],
            [0.24, 0.24], [0.20, 0.24], [0.18, 0.16], [0.0, 0.12]
        ];
        const brazierBowl = markNamedPart(makeMesh(
            'corner_brazier_bowl',
            bakeConvexEdgeHighlight(makeLatheProfile(bowlProfile, 12)),
            matIron
        ));
        brazierBowl.position.set(bx, baseY + 0.18, bz);
        animGroup.add(brazierBowl);

        for (let i = 0; i < 3; i++) {
            const ang = (i * Math.PI * 2) / 3 + 0.4;
            makeStrutBetween(
                `brazier_leg_${i + 1}`,
                [bx + Math.cos(ang) * 0.16, baseY, bz + Math.sin(ang) * 0.16],
                [bx + Math.cos(ang) * 0.11, baseY + 0.24, bz + Math.sin(ang) * 0.11],
                0.022, matIron, { embed: 0.015, parent: animGroup }
            );
        }

        const emberCore = markNamedPart(makeMesh(
            'corner_brazier_flame',
            makeFaceted(new THREE.OctahedronGeometry(0.13, 1)),
            matFlame,
            false
        ));
        emberCore.scale.set(1.0, 1.35, 1.0);
        emberCore.position.set(bx, baseY + 0.42, bz);
        animGroup.add(emberCore);

        // Inner courtyard torch sconce on bastion inner cheek for back_34 lighting
        const sconceBracket = makeMesh('courtyard_sconce_bracket', makeRoundedBox(0.08, 0.16, 0.12, 0.010, 1, 2.5), matIron);
        sconceBracket.position.set(0.18, L.walkwayY + 0.88, 0.24);
        const sconceFlame = makeMesh('courtyard_sconce_flame', makeFaceted(new THREE.OctahedronGeometry(0.052, 0)), matFlame, false);
        sconceFlame.position.set(0.14, L.walkwayY + 1.02, 0.20);
        animGroup.add(sconceBracket, sconceFlame);
    }

    // 9. Sockets & Analytical L-Shaped Colliders
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_corner_z', animGroup, [L.bastionC, 0, -1.0], [0, Math.PI, 0], { accepts: ['modular_wall'] });
    addSocket('top_stack', animGroup, [L.bastionC, L.wallH, L.bastionC], [0, 0, 0], { accepts: ['prop_small', 'vfx_emitter'] });

    addAutoCollider([bastionPlinth, bastionShaft, bastionCornice], { name: 'col_bastion_corner', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider([wingWestShaft, wingWestCornice], { name: 'col_wing_west', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider([wingNorthShaft, wingNorthCornice], { name: 'col_wing_north', type: 'box', parentNode: animGroup, layer: 'architecture' });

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