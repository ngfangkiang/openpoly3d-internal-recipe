// Asset: modular_castle_wall_corner | Pack: dungeon_module | OpenPoly3D V1.0 Recipe
// Archetype: modular_2m_kit | Rig: static_diorama | 2.000m x 2.000m Seamless L-Corner

export const meta = {
    id: 'modular_castle_wall_corner',
    name: 'Modular Castle Wall Corner',
    pack: 'dungeon_module',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: {
        surface: 'floor',
        clearanceRadius: 1.0,
        canStackOnTop: true,
        defaultForwardAxis: '+Z',
        upAxis: '+Y'
    },
    affordances: ['modular_2m_snap', 'tiling_wall', 'corner_bastion', 'parapet_walk'],
    sceneTags: ['castle', 'wall', 'corner', 'modular', 'medieval', 'dungeon', 'bastion', 'fortress'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: {
            type: 'select',
            group: 'style',
            default: 'royal_limestone',
            options: ['royal_limestone', 'obsidian_citadel', 'sandstone_fortress']
        },
        accentColor: { type: 'color', group: 'style', default: '' },
        wallHeight: { type: 'number', group: 'proportion', default: 3.0, min: 2.6, max: 3.4, step: 0.2 },
        topTrimStyle: {
            type: 'select',
            group: 'structure',
            default: 'crenellated',
            options: ['crenellated', 'machicolated', 'hoarding_roof']
        },
        hasTorchAndBanner: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Royal Castle Corner',
            values: {
                colorway: 'royal_limestone',
                accentColor: '',
                wallHeight: 3.0,
                topTrimStyle: 'crenellated',
                hasTorchAndBanner: true,
                nightMode: false
            }
        },
        compact_min: {
            label: 'Low Bare Fort Corner',
            values: {
                colorway: 'royal_limestone',
                accentColor: '',
                wallHeight: 2.6,
                topTrimStyle: 'crenellated',
                hasTorchAndBanner: false,
                nightMode: false
            }
        },
        grand_max: {
            label: 'Tall Citadel Bastion',
            values: {
                colorway: 'obsidian_citadel',
                accentColor: '',
                wallHeight: 3.4,
                topTrimStyle: 'machicolated',
                hasTorchAndBanner: true,
                nightMode: false
            }
        },
        night_or_state: {
            label: 'Night Watch Bastion',
            values: {
                colorway: 'obsidian_citadel',
                accentColor: '#FF9E2C',
                wallHeight: 3.0,
                topTrimStyle: 'machicolated',
                hasTorchAndBanner: true,
                nightMode: true
            }
        },
        alt_silhouette: {
            label: 'Timber Hoarding Keep',
            values: {
                colorway: 'sandstone_fortress',
                accentColor: '#2F6FD6',
                wallHeight: 3.2,
                topTrimStyle: 'hoarding_roof',
                hasTorchAndBanner: true,
                nightMode: false
            }
        }
    },
    relatedAssets: [
        'modular_castle_wall_straight',
        'modular_castle_gatehouse',
        'modular_castle_watchtower',
        'modular_dungeon_floor_tile'
    ],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeStrutBetween,
        makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeFlaredRoof, makeFaceted,
        bakeConvexEdgeHighlight, makeCanvasDecal, drawCivilizationMotif, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['royal_limestone', 'obsidian_citadel', 'sandstone_fortress'], 'royal_limestone');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wallHeight = clamp(options.wallHeight, 2.6, 3.4, 3.0);
    const topTrimStyle = pick(options.topTrimStyle, ['crenellated', 'machicolated', 'hoarding_roof'], 'crenellated');
    const hasTorchAndBanner = options.hasTorchAndBanner !== undefined ? Boolean(options.hasTorchAndBanner) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, wallHeight, topTrimStyle, hasTorchAndBanner, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        royal_limestone: {
            stone: '#7E8691',
            trim: '#5C6470',
            darkStone: '#3B414A',
            wood: '#8A5C36',
            roof: '#8E3A36',
            iron: '#363D47',
            brass: '#D4A24C',
            cloth: '#C93B4B',
            flame: '#FF9E2C'
        },
        obsidian_citadel: {
            stone: '#58606E',
            trim: '#404754',
            darkStone: '#2A2F38',
            wood: '#634128',
            roof: '#38465E',
            iron: '#2E343E',
            brass: '#CFA052',
            cloth: '#2F6FD6',
            flame: '#FF9E2C'
        },
        sandstone_fortress: {
            stone: '#C6AC82',
            trim: '#9A805B',
            darkStone: '#5B4C38',
            wood: '#7D512C',
            roof: '#9E4B32',
            iron: '#3E424A',
            brass: '#D8AB54',
            cloth: '#3B8C5A',
            flame: '#FF9E2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.royal_limestone;
    const flameHex = resolveHex(accentColor, pal.flame);
    const clothHex = resolveHex(accentColor, pal.cloth);

    const dadoH = 0.46;
    const corniceH = 0.22;
    const shaftH = wallHeight - dadoH - corniceH;
    const L = strictLayout({
        wallH: wallHeight,
        dadoH,
        corniceH,
        shaftH,
        bastionC: 0.52,
        bastionPlinthW: 0.96,
        bastionShaftW: 0.80,
        bastionCorniceW: 0.88,
        wingD: 0.44,
        wingDadoD: 0.52,
        wingCorniceD: 0.54,
        walkY: wallHeight - 0.56,
        walkThick: 0.08,
        merlonH: 0.36,
        smooth: roleProfile.smoothness || 2.45
    });

    const matStone = makeMat('mat_wall_stone', 'stone_mineral', {
        color: pal.stone,
        roughness: 0.88,
        metalness: 0.02,
        microKind: 'stone',
        aoYRange: [0, L.wallH + L.merlonH]
    });
    const matTrim = makeMat('mat_wall_trim', 'stone_mineral', {
        color: pal.trim,
        roughness: 0.84,
        metalness: 0.04,
        microKind: 'stone',
        aoYRange: [0, L.wallH + L.merlonH]
    });
    const matDarkStone = makeMat('mat_wall_dark', 'stone_mineral', {
        color: pal.darkStone,
        roughness: 0.90,
        metalness: 0.02,
        microKind: 'stone',
        aoYRange: [0, L.wallH]
    });
    const matWood = makeMat('mat_wall_wood', 'wood_natural', {
        color: pal.wood,
        roughness: 0.74,
        metalness: 0.03,
        microKind: 'wood'
    });
    const matRoof = makeMat('mat_wall_roof', 'secondary_trim', {
        color: pal.roof,
        roughness: 0.62,
        metalness: 0.05,
        microKind: 'roof_tiles'
    });
    const matIron = makeMat('mat_wall_iron', 'metal_hardware', {
        color: pal.iron,
        roughness: 0.30,
        metalness: 0.56,
        hdrMetalness: 0.88,
        microKind: 'metal'
    });
    const matBrass = makeMat('mat_wall_brass', 'metal_hardware', {
        color: pal.brass,
        roughness: 0.25,
        metalness: 0.58,
        hdrMetalness: 0.90
    });
    const matCloth = makeMat('mat_wall_cloth', 'cloth_accent', {
        color: clothHex,
        roughness: 0.78,
        metalness: 0.02,
        microKind: 'cloth_fold'
    });
    const matFlame = makeMat('mat_wall_flame', 'emissive_core', {
        color: flameHex,
        roughness: 0.12,
        metalness: 0.05,
        emissive: flameHex,
        emissiveIntensity: nightMode ? 1.6 : 0.32,
        dayEmissive: flameHex,
        dayEmissiveIntensity: 0.32,
        nightEmissive: flameHex,
        nightEmissiveIntensity: 1.6,
        nightUseAccent: true
    });

    const matBannerDecal = makeCanvasDecal('mat_banner_crest', (ctx, w, h) => {
        drawCivilizationMotif(ctx, w, h, 'medieval_heraldry', {
            bgColor: clothHex,
            primaryColor: pal.brass,
            accentColor: '#FFF6E5',
            transparentBg: true
        });
    }, { width: 256, height: 256, roughness: 0.72, metalness: 0.08 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.royal_limestone;
        const fHex = rHex(applied.accentColor, p.flame);
        const cHex = rHex(applied.accentColor, p.cloth);
        if (matByName.mat_wall_stone) matByName.mat_wall_stone.color.set(p.stone);
        if (matByName.mat_wall_trim) matByName.mat_wall_trim.color.set(p.trim);
        if (matByName.mat_wall_dark) matByName.mat_wall_dark.color.set(p.darkStone);
        if (matByName.mat_wall_wood) matByName.mat_wall_wood.color.set(p.wood);
        if (matByName.mat_wall_roof) matByName.mat_wall_roof.color.set(p.roof);
        if (matByName.mat_wall_cloth) matByName.mat_wall_cloth.color.set(cHex);
        if (matByName.mat_wall_flame) {
            matByName.mat_wall_flame.color.set(fHex);
            setDayEmissive(matByName.mat_wall_flame, fHex, 0.32);
            setNightEmissive(matByName.mat_wall_flame, fHex, 1.6);
        }
    });

    const bastionGroup = [];
    const westWingGroup = [];
    const northWingGroup = [];

    // 1. Corner Bastion Core (Outer Corner at +X, +Z; Plinth touches +1.000m on X & Z)
    const bastionPlinth = markNamedPart(makeMesh(
        'bastion_plinth',
        makeRoundedBox(L.bastionPlinthW, L.dadoH, L.bastionPlinthW, 0.016, 1, L.smooth, 0.96),
        matTrim
    ));
    bastionPlinth.position.set(L.bastionC, L.dadoH * 0.5, L.bastionC);
    animGroup.add(bastionPlinth);
    bastionGroup.push(bastionPlinth);

    const bastionShaft = markNamedPart(makeMesh(
        'bastion_shaft',
        makeRoundedBox(L.bastionShaftW, L.shaftH, L.bastionShaftW, 0.016, 1, L.smooth),
        matStone
    ));
    bastionShaft.position.set(L.bastionC, L.dadoH + L.shaftH * 0.5, L.bastionC);
    animGroup.add(bastionShaft);
    bastionGroup.push(bastionShaft);

    const bastionCornice = markNamedPart(makeMesh(
        'bastion_cornice',
        bakeConvexEdgeHighlight(makeRoundedBox(L.bastionCorniceW, L.corniceH, L.bastionCorniceW, 0.016, 1, L.smooth)),
        matTrim
    ));
    bastionCornice.position.set(L.bastionC, L.wallH - L.corniceH * 0.5, L.bastionC);
    animGroup.add(bastionCornice);
    bastionGroup.push(bastionCornice);

    const bastionDeck = makeMesh(
        'bastion_deck',
        makeRoundedBox(L.bastionShaftW - 0.04, 0.036, L.bastionShaftW - 0.04, 0.008, 1, L.smooth),
        matDarkStone
    );
    bastionDeck.position.set(L.bastionC, L.wallH + 0.018, L.bastionC);
    animGroup.add(bastionDeck);

    // Alternating corner quoin stones on outer +X/+Z bastion arris
    const quoinCount = 6;
    const quoinStepY = (L.shaftH - 0.16) / quoinCount;
    for (let i = 0; i < quoinCount; i++) {
        const isWideX = i % 2 === 0;
        const qw = isWideX ? 0.24 : 0.16;
        const qd = isWideX ? 0.16 : 0.24;
        const qMesh = makeMesh(
            `bastion_quoin_${i + 1}`,
            bakeConvexEdgeHighlight(makeRoundedBox(qw, quoinStepY * 0.72, qd, 0.010, 1, L.smooth)),
            matTrim
        );
        const qy = L.dadoH + 0.10 + (i + 0.5) * quoinStepY;
        qMesh.position.set(L.bastionC + L.bastionShaftW * 0.5 - qw * 0.5 + 0.024, qy, L.bastionC + L.bastionShaftW * 0.5 - qd * 0.5 + 0.024);
        animGroup.add(qMesh);
    }

    // 2. West Curtain Wall Wing (x in [-1.000, +0.12], flat mating face at x = -1.000)
    const westDado = makeMesh(
        'wall_west_dado',
        makeRoundedBox(1.04, L.dadoH - 0.014, L.wingDadoD, 0.012, { segments: 1, smoothness: L.smooth, flatAxes: ['x'] }),
        matTrim
    );
    westDado.position.set(-0.48, (L.dadoH - 0.014) * 0.5, L.bastionC);
    animGroup.add(westDado);
    westWingGroup.push(westDado);

    const westShaft = markNamedPart(makeMesh(
        'wall_west_shaft',
        makeRoundedBox(1.12, L.shaftH, L.wingD, 0.012, { segments: 1, smoothness: L.smooth, flatAxes: ['x'] }),
        matStone
    ));
    westShaft.position.set(-0.44, L.dadoH + L.shaftH * 0.5, L.bastionC);
    animGroup.add(westShaft);
    westWingGroup.push(westShaft);

    const westCornice = markNamedPart(makeMesh(
        'wall_west_cornice',
        makeRoundedBox(1.08, L.corniceH - 0.014, L.wingCorniceD, 0.014, { segments: 1, smoothness: L.smooth, flatAxes: ['x'] }),
        matTrim
    ));
    westCornice.position.set(-0.46, L.wallH - L.corniceH + (L.corniceH - 0.014) * 0.5, L.bastionC);
    animGroup.add(westCornice);
    westWingGroup.push(westCornice);

    // 3. North Curtain Wall Wing (z in [-1.000, +0.12], flat mating face at z = -1.000)
    const northDado = makeMesh(
        'wall_north_dado',
        makeRoundedBox(L.wingDadoD, L.dadoH - 0.014, 1.04, 0.012, { segments: 1, smoothness: L.smooth, flatAxes: ['z'] }),
        matTrim
    );
    northDado.position.set(L.bastionC, (L.dadoH - 0.014) * 0.5, -0.48);
    animGroup.add(northDado);
    northWingGroup.push(northDado);

    const northShaft = markNamedPart(makeMesh(
        'wall_north_shaft',
        makeRoundedBox(L.wingD, L.shaftH, 1.12, 0.012, { segments: 1, smoothness: L.smooth, flatAxes: ['z'] }),
        matStone
    ));
    northShaft.position.set(L.bastionC, L.dadoH + L.shaftH * 0.5, -0.44);
    animGroup.add(northShaft);
    northWingGroup.push(northShaft);

    const northCornice = markNamedPart(makeMesh(
        'wall_north_cornice',
        makeRoundedBox(L.wingCorniceD, L.corniceH - 0.014, 1.08, 0.014, { segments: 1, smoothness: L.smooth, flatAxes: ['z'] }),
        matTrim
    ));
    northCornice.position.set(L.bastionC, L.wallH - L.corniceH + (L.corniceH - 0.014) * 0.5, -0.46);
    animGroup.add(northCornice);
    northWingGroup.push(northCornice);

    // 4. Recessed Exterior Arrow Slits (proud recess back planes, zero Z-fighting)
    const slitY = L.dadoH + L.shaftH * 0.54;
    const westSlitFrame = markNamedPart(makeMesh(
        'arrow_slit_west',
        makeRecessedPanel(0.32, 0.76, 0.08, 0.065, 0.048, 0.008, { upAxis: '+z' }),
        matTrim
    ));
    westSlitFrame.position.set(-0.46, slitY, L.bastionC + L.wingD * 0.5 + 0.024);
    animGroup.add(westSlitFrame);

    const westSlitVoid = makeMesh('arrow_slit_west_void', makeRoundedBox(0.065, 0.56, 0.014, 0.004, 1, 2.2), matDarkStone);
    westSlitVoid.position.set(-0.46, slitY, L.bastionC + L.wingD * 0.5 + 0.025);
    animGroup.add(westSlitVoid);

    const northSlitFrame = markNamedPart(makeMesh(
        'arrow_slit_north',
        makeRecessedPanel(0.08, 0.76, 0.32, 0.065, 0.048, 0.008, { upAxis: '+x' }),
        matTrim
    ));
    northSlitFrame.position.set(L.bastionC + L.wingD * 0.5 + 0.024, slitY, -0.46);
    animGroup.add(northSlitFrame);

    const northSlitVoid = makeMesh('arrow_slit_north_void', makeRoundedBox(0.014, 0.56, 0.065, 0.004, 1, 2.2), matDarkStone);
    northSlitVoid.position.set(L.bastionC + L.wingD * 0.5 + 0.025, slitY, -0.46);
    animGroup.add(northSlitVoid);

    // Bastion east-side recessed loophole
    const bastionSlitFrame = markNamedPart(makeMesh(
        'arrow_slit_bastion',
        makeRecessedPanel(0.07, 0.68, 0.28, 0.055, 0.042, 0.008, { upAxis: '+x' }),
        matTrim
    ));
    bastionSlitFrame.position.set(L.bastionC + L.bastionShaftW * 0.5 + 0.020, slitY + 0.04, L.bastionC);
    animGroup.add(bastionSlitFrame);

    const bastionSlitVoid = makeMesh('arrow_slit_bastion_void', makeRoundedBox(0.014, 0.48, 0.055, 0.004, 1, 2.2), matDarkStone);
    bastionSlitVoid.position.set(L.bastionC + L.bastionShaftW * 0.5 + 0.020, slitY + 0.04, L.bastionC);
    animGroup.add(bastionSlitVoid);

    // 5. Anti-Tiling Ashlar Accent Blocks (strictly inboard of x/z = ±0.85m)
    const ashlarSpecs = [
        { p: [-0.76, L.dadoH + 0.42, L.bastionC + L.wingD * 0.5 + 0.012], s: [0.22, 0.14, 0.026] },
        { p: [-0.16, L.dadoH + 1.48, L.bastionC + L.wingD * 0.5 + 0.012], s: [0.24, 0.14, 0.026] },
        { p: [L.bastionC + L.wingD * 0.5 + 0.012, L.dadoH + 0.55, -0.74], s: [0.026, 0.14, 0.22] },
        { p: [L.bastionC + L.wingD * 0.5 + 0.012, L.dadoH + 1.56, -0.18], s: [0.026, 0.14, 0.24] },
        { p: [-0.62, L.dadoH + 0.92, L.bastionC - L.wingD * 0.5 - 0.012], s: [0.26, 0.15, 0.026] },
        { p: [L.bastionC - L.wingD * 0.5 - 0.012, L.dadoH + 0.88, -0.60], s: [0.026, 0.15, 0.26] }
    ];
    for (let i = 0; i < ashlarSpecs.length; i++) {
        const sp = ashlarSpecs[i];
        const blk = makeMesh(`wall_ashlar_${i + 1}`, makeRoundedBox(sp.s[0], sp.s[1], sp.s[2], 0.008, 1, 2.5), matTrim);
        blk.position.set(sp.p[0], sp.p[1], sp.p[2]);
        animGroup.add(blk);
    }

    // 6. Interior Courtyard Parapet Wall-Walk (Allure), Corbel Struts, Railings & Access Ladder
    const walkWest = markNamedPart(makeMesh(
        'wall_walk_west',
        makeRoundedBox(1.00, L.walkThick, 0.34, 0.010, { segments: 1, smoothness: 2.4, flatAxes: ['x'] }),
        matWood
    ));
    walkWest.position.set(-0.50, L.walkY, 0.15);
    animGroup.add(walkWest);

    const walkNorth = markNamedPart(makeMesh(
        'wall_walk_north',
        makeRoundedBox(0.34, L.walkThick, 1.00, 0.010, { segments: 1, smoothness: 2.4, flatAxes: ['z'] }),
        matWood
    ));
    walkNorth.position.set(0.15, L.walkY, -0.50);
    animGroup.add(walkNorth);

    const walkCorner = markNamedPart(makeMesh(
        'wall_walk_corner',
        makeRoundedBox(0.36, L.walkThick + 0.016, 0.36, 0.010, 1, 2.4),
        matWood
    ));
    walkCorner.position.set(0.16, L.walkY + 0.008, 0.16);
    animGroup.add(walkCorner);

    // Timber diagonal support struts under wall-walk
    const strutPairs = [
        [[-0.82, L.walkY - 0.42, 0.31], [-0.82, L.walkY - 0.02, 0.03]],
        [[-0.24, L.walkY - 0.42, 0.31], [-0.24, L.walkY - 0.02, 0.03]],
        [[0.31, L.walkY - 0.42, -0.82], [0.03, L.walkY - 0.02, -0.82]],
        [[0.31, L.walkY - 0.42, -0.24], [0.03, L.walkY - 0.02, -0.24]]
    ];
    for (let i = 0; i < strutPairs.length; i++) {
        makeStrutBetween(`walk_strut_${i + 1}`, strutPairs[i][0], strutPairs[i][1], 0.034, matWood, { embed: 0.02, parent: animGroup });
    }

    // Interior parapet safety railing
    const railH = 0.56;
    const postPositions = [[-0.92, 0.02], [-0.36, 0.02], [0.02, 0.02], [0.02, -0.92]];
    for (let i = 0; i < postPositions.length; i++) {
        const post = makeMesh(`railing_post_${i + 1}`, makeRoundedBox(0.055, railH, 0.055, 0.008, 1, 2.4), matWood);
        post.position.set(postPositions[i][0], L.walkY + L.walkThick * 0.5 + railH * 0.5 - 0.01, postPositions[i][1]);
        animGroup.add(post);
    }
    const railBarWest = makeMesh('railing_bar_west', makeRoundedBox(0.96, 0.048, 0.052, 0.008, 1, 2.4), matWood);
    railBarWest.position.set(-0.46, L.walkY + L.walkThick * 0.5 + railH - 0.05, 0.02);
    animGroup.add(railBarWest);

    const railBarNorth = makeMesh('railing_bar_north', makeRoundedBox(0.052, 0.048, 0.36, 0.008, 1, 2.4), matWood);
    railBarNorth.position.set(0.02, L.walkY + L.walkThick * 0.5 + railH - 0.05, -0.76);
    animGroup.add(railBarNorth);

    // Interior wooden access ladder leaning onto North wall-walk
    const ladTopY = L.walkY + 0.08;
    const ladZ1 = -0.54;
    const ladZ2 = -0.24;
    makeStrutBetween('ladder_rail_l', [-0.26, 0.0, ladZ1], [0.04, ladTopY, ladZ1], 0.024, matWood, { embed: 0.01, parent: animGroup });
    makeStrutBetween('ladder_rail_r', [-0.26, 0.0, ladZ2], [0.04, ladTopY, ladZ2], 0.024, matWood, { embed: 0.01, parent: animGroup });
    const rungCount = 6;
    for (let i = 0; i < rungCount; i++) {
        const t = (i + 0.65) / (rungCount + 0.3);
        const rx = -0.26 + (0.04 - -0.26) * t;
        const ry = ladTopY * t;
        makeStrutBetween(`ladder_rung_${i + 1}`, [rx, ry, ladZ1], [rx, ry, ladZ2], 0.016, matWood, { embed: 0.015, parent: animGroup });
    }

    // 7. Battlements / Top Trim Styles (strictly inside x/z in [-0.996, +0.996])
    const addMerlon = (name, x, z, w, d) => {
        const mBody = makeMesh(name, makeRoundedBox(w, L.merlonH, d, 0.012, 1, L.smooth), matStone);
        mBody.position.set(x, L.wallH + L.merlonH * 0.5 - 0.01, z);
        const mCap = makeMesh(`${name}_cap`, bakeConvexEdgeHighlight(makeRoundedBox(w + 0.04, 0.068, d + 0.04, 0.010, 1, L.smooth)), matTrim);
        mCap.position.set(x, L.wallH + L.merlonH + 0.02, z);
        animGroup.add(mBody, mCap);
    };

    if (topTrimStyle === 'crenellated' || topTrimStyle === 'machicolated') {
        const zOuterWing = L.bastionC + L.wingCorniceD * 0.5 - 0.11;
        const xOuterWing = L.bastionC + L.wingCorniceD * 0.5 - 0.11;
        addMerlon('merlon_west_1', -0.76, zOuterWing, 0.34, 0.18);
        addMerlon('merlon_west_2', -0.22, zOuterWing, 0.34, 0.18);
        addMerlon('merlon_north_1', xOuterWing, -0.76, 0.18, 0.34);
        addMerlon('merlon_north_2', xOuterWing, -0.22, 0.18, 0.34);

        const bOut = L.bastionC + L.bastionCorniceW * 0.5 - 0.11;
        addMerlon('merlon_bastion_corner', bOut, bOut, 0.24, 0.24);
        addMerlon('merlon_bastion_z', L.bastionC - 0.14, bOut, 0.28, 0.20);
        addMerlon('merlon_bastion_x', bOut, L.bastionC - 0.14, 0.20, 0.28);
    }

    if (topTrimStyle === 'machicolated') {
        const corbelGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
            [[-0.045, 0.14], [0.045, 0.14], [0.045, -0.02], [-0.015, -0.14], [-0.045, -0.14]],
            0.10, 0.008, { axis: 'x', cornerRadius: 0.008 }
        ));
        const corbelY = L.wallH - L.corniceH - 0.11;
        for (const [ci, cx] of [-0.78, -0.46, -0.14].entries()) {
            const c = makeMesh(`corbel_west_${ci + 1}`, corbelGeo, matTrim);
            c.position.set(cx, corbelY, L.bastionC + L.wingD * 0.5 + 0.032);
            animGroup.add(c);
        }
        for (const [ci, cz] of [-0.78, -0.46, -0.14].entries()) {
            const c = makeMesh(`corbel_north_${ci + 1}`, corbelGeo, matTrim);
            c.rotation.y = Math.PI * 0.5;
            c.position.set(L.bastionC + L.wingD * 0.5 + 0.032, corbelY, cz);
            animGroup.add(c);
        }
        for (const [ci, offset] of [-0.22, 0.18].entries()) {
            const cZ = makeMesh(`corbel_bastion_z_${ci + 1}`, corbelGeo, matTrim);
            cZ.position.set(L.bastionC + offset, corbelY, L.bastionC + L.bastionShaftW * 0.5 + 0.032);
            const cX = makeMesh(`corbel_bastion_x_${ci + 1}`, corbelGeo, matTrim);
            cX.rotation.y = Math.PI * 0.5;
            cX.position.set(L.bastionC + L.bastionShaftW * 0.5 + 0.032, corbelY, L.bastionC + offset);
            animGroup.add(cZ, cX);
        }
        corbelGeo.dispose();

        const finial = markNamedPart(makeMesh('bastion_corner_finial', makeFaceted(new THREE.OctahedronGeometry(0.085, 0)), matBrass));
        finial.position.set(L.bastionC + L.bastionCorniceW * 0.5 - 0.11, L.wallH + L.merlonH + 0.12, L.bastionC + L.bastionCorniceW * 0.5 - 0.11);
        animGroup.add(finial);
    }

    if (topTrimStyle === 'hoarding_roof') {
        const postH = 0.72;
        const postOff = 0.32;
        const pCoords = [
            [L.bastionC - postOff, L.bastionC - postOff],
            [L.bastionC + postOff, L.bastionC - postOff],
            [L.bastionC - postOff, L.bastionC + postOff],
            [L.bastionC + postOff, L.bastionC + postOff]
        ];
        for (let i = 0; i < pCoords.length; i++) {
            const p = makeMesh(`hoarding_post_${i + 1}`, makeRoundedBox(0.085, postH, 0.085, 0.010, 1, 2.4), matWood);
            p.position.set(pCoords[i][0], L.wallH + postH * 0.5 - 0.01, pCoords[i][1]);
            animGroup.add(p);
        }

        const roofMesh = markNamedPart(makeMesh(
            'bastion_hoarding_roof',
            makeFlaredRoof(0.92, 0.52, 0.92, 0.048, 0.06, { ridgeAxis: 'x' }),
            matRoof
        ));
        roofMesh.position.set(L.bastionC, L.wallH + postH - 0.04, L.bastionC);
        animGroup.add(roofMesh);

        const ridgeBeam = makeMesh('hoarding_ridge_beam', makeRoundedBox(0.90, 0.065, 0.075, 0.010, 1, 2.4), matWood);
        ridgeBeam.position.set(L.bastionC, L.wallH + postH + 0.48, L.bastionC);
        animGroup.add(ridgeBeam);

        const spireBase = makeMesh('hoarding_spire_finial', makeFaceted(new THREE.OctahedronGeometry(0.08, 0)), matBrass);
        spireBase.scale.set(0.85, 1.5, 0.85);
        spireBase.position.set(L.bastionC, L.wallH + postH + 0.58, L.bastionC);
        animGroup.add(spireBase);

        // Timber hoarding parapet shutters along both wings
        const hoardWest = markNamedPart(makeMesh('hoarding_shutter_west', makeRoundedBox(0.98, 0.44, 0.14, 0.012, 1, 2.4), matWood));
        hoardWest.position.set(-0.48, L.wallH + 0.21, L.bastionC + L.wingCorniceD * 0.5 - 0.10);
        const hoardNorth = markNamedPart(makeMesh('hoarding_shutter_north', makeRoundedBox(0.14, 0.44, 0.98, 0.012, 1, 2.4), matWood));
        hoardNorth.position.set(L.bastionC + L.wingCorniceD * 0.5 - 0.10, L.wallH + 0.21, -0.48);
        animGroup.add(hoardWest, hoardNorth);
    }

    // 8. Hero Focal Accents: Wrought-Iron Torch Sconces & Heraldic Castle Banner (Strictly inside ±0.996m)
    if (hasTorchAndBanner) {
        const sconceY = L.dadoH + L.shaftH * 0.64;
        const sconceConfigs = [
            { tag: 'west', pos: [-0.82, sconceY, L.bastionC + L.wingD * 0.5 + 0.055], rotY: 0 },
            { tag: 'north', pos: [L.bastionC + L.wingD * 0.5 + 0.055, sconceY, -0.82], rotY: Math.PI * 0.5 }
        ];
        for (const sc of sconceConfigs) {
            const plate = makeMesh(`sconce_plate_${sc.tag}`, makeRoundedBox(0.09, 0.22, 0.026, 0.008, 1, 2.5), matIron);
            plate.rotation.y = sc.rotY;
            plate.position.set(sc.pos[0] - Math.sin(sc.rotY) * 0.045, sc.pos[1], sc.pos[2] - Math.cos(sc.rotY) * 0.045);

            const cup = makeMesh(`sconce_cup_${sc.tag}`, makeRoundedBox(0.085, 0.11, 0.085, 0.014, 1, 2.5, 1.25), matIron);
            cup.position.set(sc.pos[0], sc.pos[1] + 0.04, sc.pos[2]);

            const flame = markNamedPart(makeMesh(`sconce_flame_${sc.tag}`, makeFaceted(new THREE.OctahedronGeometry(0.058, 0)), matFlame, false));
            flame.scale.set(0.85, 1.38, 0.85);
            flame.position.set(sc.pos[0], sc.pos[1] + 0.155, sc.pos[2]);
            animGroup.add(plate, cup, flame);
        }

        // Heraldic Banner on Bastion +Z face (strictly inside z <= 0.968)
        const bannerZ = L.bastionC + L.bastionShaftW * 0.5 + 0.032;
        const bannerY = L.dadoH + L.shaftH * 0.56;
        const bannerRod = makeMesh('banner_crossbar', makeRoundedBox(0.46, 0.034, 0.034, 0.010, 1, 2.5), matIron);
        bannerRod.position.set(L.bastionC, bannerY + 0.34, bannerZ);
        animGroup.add(bannerRod);

        for (const sgn of [-1, 1]) {
            const tip = makeMesh(`banner_finial_${sgn > 0 ? 'l' : 'r'}`, makeFaceted(new THREE.OctahedronGeometry(0.028, 0)), matBrass);
            tip.position.set(L.bastionC + sgn * 0.24, bannerY + 0.34, bannerZ);
            animGroup.add(tip);
        }

        const bannerPts = [[-0.17, 0.33], [0.17, 0.33], [0.17, -0.18], [0.0, -0.34], [-0.17, -0.18]];
        const bannerGeo = makeBeveledExtrude(bannerPts, 0.020, 0.004, { axis: 'z', cornerRadius: 0.008 });
        const bannerMesh = markNamedPart(makeMesh('bastion_heraldic_banner', bannerGeo, matCloth));
        bannerMesh.position.set(L.bastionC, bannerY, bannerZ);
        animGroup.add(bannerMesh);
        bannerGeo.dispose();

        mountSurfaceDecal('banner_crest_decal', bannerMesh, matBannerDecal, [0.26, 0.26], {
            face: '+z',
            surfaceOffset: 0.0045,
            offsetUV: [0, 0.04],
            conformToSurface: 'auto'
        });
    }

    // 9. Standard 2m Modular Snap Sockets & Tight L-Shaped Architectural Colliders
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_back', animGroup, [0, 0, -1.0], [0, Math.PI, 0], { accepts: ['modular_wall'] });
    addSocket('roof_mount', animGroup, [L.bastionC, L.wallH + 0.04, L.bastionC], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addAutoCollider(bastionGroup, { name: 'col_corner_bastion', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(westWingGroup, { name: 'col_wall_west', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(northWingGroup, { name: 'col_wall_north', type: 'box', parentNode: animGroup, layer: 'architecture' });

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