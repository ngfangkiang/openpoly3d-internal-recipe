// Asset: modular_ancient_ruin_corner | Pack: dungeon_module | OpenPoly3D V1.0 Recipe
// 2.0m Grid-Locked L-Corner Ancient Ruin (3-Tier Masonry, Recessed Alcoves, Flagstone Courtyard, Bronze Brazier & Overgrowth)
// Rig: static_diorama | Align: locked | Grid: 2.000m x 2.000m

export const meta = {
    id: 'modular_ancient_ruin_corner',
    name: 'Modular Ancient Ruin Corner',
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
    affordances: ['modular_2m_snap', 'corner_turn', 'tiling_wall'],
    sceneTags: ['ancient', 'ruin', 'corner', 'modular', 'dungeon', 'stone', 'moss', 'fantasy'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: {
            type: 'select',
            group: 'style',
            default: 'mossy_limestone',
            options: ['mossy_limestone', 'desert_sandstone', 'obsidian_crypt']
        },
        accentColor: { type: 'color', group: 'style', default: '' },
        wallHeight: { type: 'number', group: 'proportion', default: 3.0, min: 2.6, max: 3.4, step: 0.2 },
        ruinDecay: {
            type: 'select',
            group: 'structure',
            default: 'weathered',
            options: ['intact', 'weathered', 'crumbled']
        },
        hasOvergrowth: { type: 'boolean', group: 'structure', default: true },
        hasBrazierSconce: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Mossy Ruin Corner',
            values: { colorway: 'mossy_limestone', accentColor: '', wallHeight: 3.0, ruinDecay: 'weathered', hasOvergrowth: true, hasBrazierSconce: true, nightMode: false }
        },
        compact_min: {
            label: 'Low Crumbled Corner',
            values: { colorway: 'mossy_limestone', accentColor: '', wallHeight: 2.6, ruinDecay: 'crumbled', hasOvergrowth: false, hasBrazierSconce: false, nightMode: false }
        },
        grand_max: {
            label: 'Tall Sandstone Bastion',
            values: { colorway: 'desert_sandstone', accentColor: '', wallHeight: 3.4, ruinDecay: 'intact', hasOvergrowth: true, hasBrazierSconce: true, nightMode: false }
        },
        night_or_state: {
            label: 'Lit Crypt Corner',
            values: { colorway: 'obsidian_crypt', accentColor: '#00E5FF', wallHeight: 3.0, ruinDecay: 'weathered', hasOvergrowth: false, hasBrazierSconce: true, nightMode: true }
        },
        alt_silhouette: {
            label: 'Overgrown Desert Ruin',
            values: { colorway: 'desert_sandstone', accentColor: '#FF9E2C', wallHeight: 3.2, ruinDecay: 'crumbled', hasOvergrowth: true, hasBrazierSconce: false, nightMode: false }
        }
    },
    relatedAssets: [
        'golden_dungeon_arch_wall',
        'modular_ancient_ruin_wall',
        'ancient_rune_obelisk_prop',
        'stylized_treasure_chest'
    ],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeStrutBetween,
        makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile,
        makeTaperedTube, makeSmoothBlob, makeFaceted, makeGroundFoliageClump,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['mossy_limestone', 'desert_sandstone', 'obsidian_crypt'], 'mossy_limestone');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wallHeight = clamp(options.wallHeight, 2.6, 3.4, 3.0);
    const ruinDecay = pick(options.ruinDecay, ['intact', 'weathered', 'crumbled'], 'weathered');
    const hasOvergrowth = options.hasOvergrowth !== undefined ? Boolean(options.hasOvergrowth) : true;
    const hasBrazierSconce = options.hasBrazierSconce !== undefined ? Boolean(options.hasBrazierSconce) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, wallHeight, ruinDecay, hasOvergrowth, hasBrazierSconce, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        mossy_limestone: {
            stone: '#7E868C',
            trim: '#5C646B',
            paver: '#6D747A',
            moss: '#4D8B48',
            vine: '#5B4632',
            bronze: '#9E7D47',
            glow: '#FF9E2C',
            motifBg: '#4A5158'
        },
        desert_sandstone: {
            stone: '#C9AD82',
            trim: '#9A7D56',
            paver: '#B3966C',
            moss: '#6A8347',
            vine: '#6E4C2E',
            bronze: '#B88946',
            glow: '#FF9E2C',
            motifBg: '#7E6444'
        },
        obsidian_crypt: {
            stone: '#525A66',
            trim: '#3B424D',
            paver: '#464E59',
            moss: '#3A6B58',
            vine: '#3D3530',
            bronze: '#7E8A99',
            glow: '#00E5FF',
            motifBg: '#2C323B'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.mossy_limestone;
    const glowHex = resolveHex(accentColor, pal.glow);

    const decayTier = ruinDecay === 'intact' ? 0 : (ruinDecay === 'weathered' ? 1 : 2);
    const L = strictLayout({
        tileSpan: 2.0,
        wallH: wallHeight,
        wallD: 0.332,
        bastionW: 0.42,
        dadoH: 0.44,
        corniceH: 0.22,
        wingSpan: 1.58,
        bastionCenter: -0.79,
        wingAxisCenter: -0.83,
        wingRunCenter: 0.21,
        eastTopH: decayTier === 0 ? wallHeight - 0.22 : (decayTier === 1 ? wallHeight * 0.78 : wallHeight * 0.62),
        southTopH: decayTier === 0 ? wallHeight - 0.22 : (decayTier === 1 ? wallHeight * 0.72 : wallHeight * 0.56),
        bastionH: decayTier === 0 ? wallHeight - 0.22 : (decayTier === 1 ? wallHeight * 0.92 : wallHeight * 0.80),
        paverH: 0.048,
        rCol: 0.145,
        rBrazier: 0.095,
        smoothness: roleProfile.smoothness || 2.5
    });

    const matStone = makeMat('mat_ruin_stone', 'stone_mineral', {
        color: pal.stone,
        roughness: 0.88,
        metalness: 0.02,
        microTexture: true,
        microKind: 'stone',
        weathering: 'subtle',
        aoYRange: [0, L.wallH]
    });
    const matTrim = makeMat('mat_ruin_trim', 'stone_mineral', {
        color: pal.trim,
        roughness: 0.84,
        metalness: 0.04,
        microTexture: true,
        microKind: 'stone',
        weathering: 'subtle',
        aoYRange: [0, L.wallH]
    });
    const matPaver = makeMat('mat_ruin_paver', 'stone_mineral', {
        color: pal.paver,
        roughness: 0.90,
        metalness: 0.02,
        microTexture: true,
        microKind: 'stone',
        aoYRange: [0, L.wallH]
    });
    const matMoss = makeMat('mat_ruin_moss', 'cloth_accent', {
        color: pal.moss,
        roughness: 0.80,
        metalness: 0.0,
        microTexture: true,
        microKind: 'cloth_fold'
    });
    const matVine = makeMat('mat_ruin_vine', 'wood_natural', {
        color: pal.vine,
        roughness: 0.76,
        metalness: 0.02,
        microTexture: true,
        microKind: 'bark'
    });
    const matBronze = makeMat('mat_ruin_bronze', 'metal_hardware', {
        color: pal.bronze,
        roughness: 0.30,
        metalness: 0.56,
        hdrMetalness: 0.86,
        microTexture: true,
        microKind: 'metal'
    });
    const matGlow = makeMat('mat_ruin_glow', 'emissive_core', {
        color: glowHex,
        roughness: 0.14,
        metalness: 0.08,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.65 : 0.35,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    const matRuneDecal = makeCanvasDecal('mat_ruin_rune_decal', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, colorway === 'desert_sandstone' ? 'arid_hieroglyph' : 'elven_filigree', {
            bgColor: pal.motifBg,
            primaryColor: pal.bronze,
            accentColor: glowHex,
            transparentBg: false
        });
        ctx2d.strokeStyle = pal.bronze;
        ctx2d.lineWidth = Math.max(4, w * 0.025);
        ctx2d.strokeRect(w * 0.06, h * 0.06, w * 0.88, h * 0.88);
    }, {
        size: 256,
        roughness: 0.72,
        metalness: 0.12,
        transparent: false,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.12,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 0.55,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.mossy_limestone;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_ruin_stone) matByName.mat_ruin_stone.color.set(p.stone);
        if (matByName.mat_ruin_trim) matByName.mat_ruin_trim.color.set(p.trim);
        if (matByName.mat_ruin_paver) matByName.mat_ruin_paver.color.set(p.paver);
        if (matByName.mat_ruin_moss) matByName.mat_ruin_moss.color.set(p.moss);
        if (matByName.mat_ruin_vine) matByName.mat_ruin_vine.color.set(p.vine);
        if (matByName.mat_ruin_bronze) matByName.mat_ruin_bronze.color.set(p.bronze);
        if (matByName.mat_ruin_glow) {
            matByName.mat_ruin_glow.color.set(g);
            setDayEmissive(matByName.mat_ruin_glow, g, 0.35);
            setNightEmissive(matByName.mat_ruin_glow, g, 1.65);
        }
        if (matByName.mat_ruin_rune_decal) {
            setDayEmissive(matByName.mat_ruin_rune_decal, g, 0.12);
            setNightEmissive(matByName.mat_ruin_rune_decal, g, 0.55);
        }
    });

    const eastWingGroup = [];
    const southWingGroup = [];

    // 1. Primary Massing: Corner Bastion Pier (clamped strictly inside [-1.000, -0.580])
    const bastionCore = markNamedPart(makeMesh(
        'corner_bastion_core',
        makeRoundedBox(L.bastionW, L.bastionH, L.bastionW, 0.014, { segments: 2, smoothness: L.smoothness, flatAxes: ['x', 'z'] }),
        matStone
    ));
    bastionCore.position.set(L.bastionCenter, L.bastionH * 0.5, L.bastionCenter);
    animGroup.add(bastionCore);
    eastWingGroup.push(bastionCore);
    southWingGroup.push(bastionCore);

    const bastionDado = markNamedPart(makeMesh(
        'corner_bastion_dado',
        bakeConvexEdgeHighlight(makeRoundedBox(L.bastionW + 0.026, L.dadoH, L.bastionW + 0.026, 0.016, 2, L.smoothness)),
        matTrim
    ));
    bastionDado.position.set(L.bastionCenter + 0.016, L.dadoH * 0.5, L.bastionCenter + 0.016);
    animGroup.add(bastionDado);

    const bastionCap = markNamedPart(makeMesh(
        'corner_bastion_cap',
        bakeConvexEdgeHighlight(makeRoundedBox(L.bastionW + 0.036, L.corniceH, L.bastionW + 0.036, 0.018, 2, L.smoothness)),
        matTrim
    ));
    bastionCap.position.set(L.bastionCenter + 0.022, L.bastionH + L.corniceH * 0.5 - 0.012, L.bastionCenter + 0.022);
    animGroup.add(bastionCap);

    // Recessed rune alcove on inner bastion face (+Z)
    const cornerAlcove = markNamedPart(makeMesh(
        'corner_rune_alcove',
        makeRecessedPanel(0.28, 0.42, 0.10, 0.04, 0.055, 0.010, { upAxis: '+z' }),
        matTrim
    ));
    cornerAlcove.position.set(L.bastionCenter + 0.03, 1.32, -0.555);
    animGroup.add(cornerAlcove);

    mountSurfaceDecal('corner_rune_decal', cornerAlcove, matRuneDecal, [0.18, 0.30], {
        face: '+z',
        insideRecess: true,
        recessDepth: 0.055,
        surfaceOffset: 0.0045
    });

    // 2. Primary Massing: East Wall Wing (x: -0.580 -> +1.000 flat mating end; z centered at -0.83)
    const eastLowerH = Math.min(L.eastTopH, L.wallH * 0.46);
    const eastBase = markNamedPart(makeMesh(
        'east_wall_base',
        makeRoundedBox(L.wingSpan, eastLowerH, L.wallD, 0.012, { segments: 1, smoothness: L.smoothness, flatAxes: ['x'] }),
        matStone
    ));
    eastBase.position.set(L.wingRunCenter, eastLowerH * 0.5, L.wingAxisCenter);
    animGroup.add(eastBase);
    eastWingGroup.push(eastBase);

    const eastDado = markNamedPart(makeMesh(
        'east_wall_dado',
        makeRoundedBox(L.wingSpan - 0.006, L.dadoH - 0.012, L.wallD + 0.042, 0.012, { segments: 1, smoothness: L.smoothness, flatAxes: ['x'] }),
        matTrim
    ));
    eastDado.position.set(L.wingRunCenter - 0.003, (L.dadoH - 0.012) * 0.5, L.wingAxisCenter + 0.016);
    animGroup.add(eastDado);

    const eastUpperSpan = decayTier === 0 ? L.wingSpan : (decayTier === 1 ? L.wingSpan * 0.84 : L.wingSpan * 0.62);
    const eastUpperH = Math.max(0.42, L.eastTopH - eastLowerH);
    const eastUpper = markNamedPart(makeMesh(
        'east_wall_upper',
        makeRoundedBox(eastUpperSpan, eastUpperH, L.wallD - 0.012, 0.012, { segments: 1, smoothness: L.smoothness, flatAxes: ['x'] }),
        matStone
    ));
    eastUpper.position.set(-0.58 + eastUpperSpan * 0.5, eastLowerH + eastUpperH * 0.5 - 0.008, L.wingAxisCenter);
    animGroup.add(eastUpper);
    eastWingGroup.push(eastUpper);

    if (decayTier === 0) {
        const eastCornice = markNamedPart(makeMesh(
            'east_wall_cornice',
            makeRoundedBox(L.wingSpan - 0.004, L.corniceH, L.wallD + 0.056, 0.014, { segments: 1, smoothness: L.smoothness, flatAxes: ['x'] }),
            matTrim
        ));
        eastCornice.position.set(L.wingRunCenter - 0.002, L.wallH - L.corniceH * 0.5, L.wingAxisCenter + 0.012);
        animGroup.add(eastCornice);
    } else {
        const eastStepW = decayTier === 1 ? 0.54 : 0.42;
        const eastStepH = 0.28;
        const eastStep = markNamedPart(makeMesh(
            'east_wall_broken_tier',
            bakeConvexEdgeHighlight(makeRoundedBox(eastStepW, eastStepH, L.wallD - 0.024, 0.012, 1, L.smoothness)),
            matTrim
        ));
        eastStep.position.set(-0.58 + eastStepW * 0.5 + 0.04, L.eastTopH + eastStepH * 0.5 - 0.014, L.wingAxisCenter);
        animGroup.add(eastStep);
    }

    // Recessed courtyard arch niche & exterior back buttress on East Wing
    const eastNiche = markNamedPart(makeMesh(
        'east_wall_niche',
        makeRecessedPanel(0.56, 0.78, 0.11, 0.06, 0.06, 0.010, { upAxis: '+z' }),
        matTrim
    ));
    eastNiche.position.set(0.22, 1.04, L.wingAxisCenter + L.wallD * 0.5 + 0.025);
    animGroup.add(eastNiche);

    const eastButtressH = Math.min(L.eastTopH - 0.12, 1.85);
    const eastButtress = markNamedPart(makeMesh(
        'east_wall_buttress',
        bakeConvexEdgeHighlight(makeRoundedBox(0.22, eastButtressH, 0.06, 0.012, { segments: 1, smoothness: L.smoothness, taper: 0.78 })),
        matTrim
    ));
    eastButtress.position.set(0.22, eastButtressH * 0.5, -0.968);
    animGroup.add(eastButtress);

    // 3. Primary Massing: South Wall Wing (z: -0.580 -> +1.000 flat mating end; x centered at -0.83)
    const southLowerH = Math.min(L.southTopH, L.wallH * 0.44);
    const southBase = markNamedPart(makeMesh(
        'south_wall_base',
        makeRoundedBox(L.wallD, southLowerH, L.wingSpan, 0.012, { segments: 1, smoothness: L.smoothness, flatAxes: ['z'] }),
        matStone
    ));
    southBase.position.set(L.wingAxisCenter, southLowerH * 0.5, L.wingRunCenter);
    animGroup.add(southBase);
    southWingGroup.push(southBase);

    const southDado = markNamedPart(makeMesh(
        'south_wall_dado',
        makeRoundedBox(L.wallD + 0.042, L.dadoH - 0.012, L.wingSpan - 0.006, 0.012, { segments: 1, smoothness: L.smoothness, flatAxes: ['z'] }),
        matTrim
    ));
    southDado.position.set(L.wingAxisCenter + 0.016, (L.dadoH - 0.012) * 0.5, L.wingRunCenter - 0.003);
    animGroup.add(southDado);

    const southUpperSpan = decayTier === 0 ? L.wingSpan : (decayTier === 1 ? L.wingSpan * 0.78 : L.wingSpan * 0.56);
    const southUpperH = Math.max(0.38, L.southTopH - southLowerH);
    const southUpper = markNamedPart(makeMesh(
        'south_wall_upper',
        makeRoundedBox(L.wallD - 0.012, southUpperH, southUpperSpan, 0.012, { segments: 1, smoothness: L.smoothness, flatAxes: ['z'] }),
        matStone
    ));
    southUpper.position.set(L.wingAxisCenter, southLowerH + southUpperH * 0.5 - 0.008, -0.58 + southUpperSpan * 0.5);
    animGroup.add(southUpper);
    southWingGroup.push(southUpper);

    if (decayTier === 0) {
        const southCornice = markNamedPart(makeMesh(
            'south_wall_cornice',
            makeRoundedBox(L.wallD + 0.056, L.corniceH, L.wingSpan - 0.004, 0.014, { segments: 1, smoothness: L.smoothness, flatAxes: ['z'] }),
            matTrim
        ));
        southCornice.position.set(L.wingAxisCenter + 0.012, L.wallH - L.corniceH * 0.5, L.wingRunCenter - 0.002);
        animGroup.add(southCornice);
    } else {
        const southStepD = decayTier === 1 ? 0.50 : 0.38;
        const southStepH = 0.24;
        const southStep = markNamedPart(makeMesh(
            'south_wall_broken_tier',
            bakeConvexEdgeHighlight(makeRoundedBox(L.wallD - 0.024, southStepH, southStepD, 0.012, 1, L.smoothness)),
            matTrim
        ));
        southStep.position.set(L.wingAxisCenter, L.southTopH + southStepH * 0.5 - 0.014, -0.58 + southStepD * 0.5 + 0.04);
        animGroup.add(southStep);
    }

    const southNiche = markNamedPart(makeMesh(
        'south_wall_niche',
        makeRecessedPanel(0.11, 0.72, 0.50, 0.06, 0.06, 0.010, { upAxis: '+x' }),
        matTrim
    ));
    southNiche.position.set(L.wingAxisCenter + L.wallD * 0.5 + 0.025, 0.98, 0.16);
    animGroup.add(southNiche);

    const southButtressH = Math.min(L.southTopH - 0.12, 1.72);
    const southButtress = markNamedPart(makeMesh(
        'south_wall_buttress',
        bakeConvexEdgeHighlight(makeRoundedBox(0.06, southButtressH, 0.22, 0.012, { segments: 1, smoothness: L.smoothness, taper: 0.78 })),
        matTrim
    ));
    southButtress.position.set(-0.968, southButtressH * 0.5, 0.18);
    animGroup.add(southButtress);

    // 4. Secondary Architectural Detail: Courtyard Flagstones & Broken Temple Column Stump
    const paverSpecs = [
        { pos: [-0.22, -0.24], w: 0.56, d: 0.52, rotY: 0.03 },
        { pos: [0.42, -0.22], w: 0.52, d: 0.48, rotY: -0.04 },
        { pos: [-0.24, 0.38], w: 0.50, d: 0.52, rotY: -0.02 },
        { pos: [0.36, 0.34], w: 0.44, d: 0.42, rotY: 0.05 }
    ];
    for (let i = 0; i < paverSpecs.length; i++) {
        const ps = paverSpecs[i];
        const paver = makeMesh(
            `courtyard_paver_${i + 1}`,
            bakeConvexEdgeHighlight(makeRoundedBox(ps.w, L.paverH, ps.d, 0.010, 1, 2.4)),
            matPaver
        );
        paver.position.set(ps.pos[0], L.paverH * 0.5, ps.pos[1]);
        paver.rotation.y = ps.rotY;
        animGroup.add(paver);
    }

    const colPlinth = markNamedPart(makeMesh(
        'broken_column_plinth',
        bakeConvexEdgeHighlight(makeRoundedBox(0.38, 0.14, 0.38, 0.014, 2, 2.5)),
        matTrim
    ));
    colPlinth.position.set(-0.28, 0.07 + L.paverH - 0.012, -0.28);
    animGroup.add(colPlinth);

    const colH = decayTier === 0 ? 1.48 : (decayTier === 1 ? 0.92 : 0.64);
    const colLatheGeo = makeLatheProfile([
        [0, 0],
        [L.rCol * 1.12, 0],
        [L.rCol * 1.12, 0.06],
        [L.rCol * 0.98, 0.11],
        [L.rCol * 0.94, colH * 0.55],
        [L.rCol * 0.88, colH - 0.05],
        [L.rCol * 0.96, colH],
        [0, colH]
    ], 12);
    const colShaft = markNamedPart(makeMesh('broken_column_shaft', colLatheGeo, matStone));
    colShaft.position.set(-0.28, 0.14 + L.paverH - 0.020, -0.28);
    animGroup.add(colShaft);
    colLatheGeo.dispose();

    // 5. Anti-Tiling Protruding Ashlar Stones (front courtyard & outer back faces)
    const ashlarSpecs = [
        { pos: [-0.08, 0.78, -0.662], size: [0.26, 0.13, 0.026] },
        { pos: [0.62, 1.24, -0.662], size: [0.24, 0.14, 0.026] },
        { pos: [-0.14, 1.54, -0.990], size: [0.26, 0.13, 0.018] },
        { pos: [0.58, 0.86, -0.990], size: [0.24, 0.14, 0.018] },
        { pos: [-0.662, 0.84, 0.64], size: [0.026, 0.14, 0.24] },
        { pos: [-0.990, 1.22, -0.18], size: [0.018, 0.13, 0.26] }
    ];
    for (let i = 0; i < ashlarSpecs.length; i++) {
        const as = ashlarSpecs[i];
        const stone = makeMesh(
            `wall_ashlar_${i + 1}`,
            bakeConvexEdgeHighlight(makeRoundedBox(as.size[0], as.size[1], as.size[2], 0.007, 1, 2.5)),
            matTrim
        );
        stone.position.set(as.pos[0], as.pos[1], as.pos[2]);
        animGroup.add(stone);
    }

    // Ancient bronze masonry reinforcement clamps on bastion corners
    const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14, 0.045, 0.028, 0.006, 1, 2.6));
    for (let i = 0; i < 2; i++) {
        const cy = 0.72 + i * 1.18;
        const clampE = makeMesh(`bronze_clamp_e_${i + 1}`, clampGeo, matBronze);
        clampE.position.set(-0.56, cy, -0.65);
        const clampS = makeMesh(`bronze_clamp_s_${i + 1}`, clampGeo, matBronze);
        clampS.position.set(-0.65, cy, -0.56);
        clampS.rotation.y = Math.PI * 0.5;
        animGroup.add(clampE, clampS);
    }
    clampGeo.dispose();

    // Fallen rubble stones seated into the courtyard
    const rubbleCount = decayTier === 0 ? 2 : (decayTier === 1 ? 4 : 6);
    const rubblePos = [
        [0.14, 0.09, -0.44],
        [-0.44, 0.08, 0.16],
        [0.64, 0.08, -0.48],
        [-0.48, 0.09, 0.66],
        [0.08, 0.07, 0.06],
        [0.52, 0.07, 0.14]
    ];
    for (let i = 0; i < rubbleCount; i++) {
        const rp = rubblePos[i];
        const rGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.DodecahedronGeometry(0.085 + (i % 3) * 0.025, 0)));
        const rubble = makeMesh(`rubble_chunk_${i + 1}`, rGeo, i % 2 === 0 ? matStone : matTrim);
        rubble.scale.set(1.25, 0.68, 1.05);
        rubble.position.set(rp[0], rp[1] * 0.72, rp[2]);
        rubble.rotation.set((rand() - 0.5) * 0.35, rand() * Math.PI * 2, (rand() - 0.5) * 0.35);
        animGroup.add(rubble);
        rGeo.dispose();
    }

    // 6. Optional Structure: Ancient Bronze Brazier Sconce & Emissive Core
    if (hasBrazierSconce) {
        const brazierY = Math.min(L.bastionH - 0.35, 1.88);
        const bracketPlate = markNamedPart(makeMesh(
            'brazier_wall_plate',
            bakeConvexEdgeHighlight(makeRoundedBox(0.12, 0.22, 0.036, 0.008, 1, 2.6)),
            matBronze
        ));
        bracketPlate.position.set(-0.57, brazierY, -0.57);
        bracketPlate.rotation.y = Math.PI * 0.25;
        animGroup.add(bracketPlate);

        makeStrutBetween('brazier_support_arm', [-0.57, brazierY - 0.04, -0.57], [-0.43, brazierY + 0.04, -0.43], [0.018, 0.014], matBronze, {
            embed: 0.015,
            parent: animGroup
        });

        const bowlGeo = makeLatheProfile([
            [0, 0],
            [L.rBrazier * 0.42, 0.01],
            [L.rBrazier * 0.92, 0.06],
            [L.rBrazier * 1.15, 0.13],
            [L.rBrazier * 0.96, 0.14],
            [L.rBrazier * 0.72, 0.07],
            [0, 0.06]
        ], 10);
        const bowl = markNamedPart(makeMesh('brazier_bowl', bowlGeo, matBronze));
        bowl.position.set(-0.43, brazierY + 0.02, -0.43);
        animGroup.add(bowl);
        bowlGeo.dispose();

        const emberGeo = makeFaceted(new THREE.OctahedronGeometry(0.064, 0));
        const ember = markNamedPart(makeMesh('brazier_ember_core', emberGeo, matGlow, false));
        ember.position.set(-0.43, brazierY + 0.16, -0.43);
        ember.scale.set(0.92, 1.35, 0.92);
        animGroup.add(ember);
        emberGeo.dispose();

        const capFinial = makeMesh(
            'brazier_rune_ring',
            bakeConvexEdgeHighlight(makeBeveledExtrude([[-0.04, 0], [0, 0.09], [0.04, 0], [0, -0.05]], 0.022, 0.005, { axis: 'z' })),
            matBronze
        );
        capFinial.position.set(-0.56, brazierY + 0.14, -0.56);
        capFinial.rotation.y = Math.PI * 0.25;
        animGroup.add(capFinial);
    }

    // 7. Optional Structure: Moss Cushions, Climbing Ivy Vines & Courtyard Ferns
    if (hasOvergrowth) {
        const mossSpecs = [
            { pos: [-0.74, L.bastionH + L.corniceH - 0.02, -0.74], scale: [0.22, 0.075, 0.22] },
            { pos: [-0.14, L.eastTopH + 0.01, -0.78], scale: [0.28, 0.065, 0.16] },
            { pos: [-0.78, L.southTopH + 0.01, -0.18], scale: [0.16, 0.065, 0.26] },
            { pos: [-0.28, colH + 0.14 + L.paverH - 0.02, -0.28], scale: [0.13, 0.048, 0.13] },
            { pos: [0.58, L.dadoH - 0.01, -0.66], scale: [0.18, 0.055, 0.12] }
        ];
        for (let i = 0; i < mossSpecs.length; i++) {
            const ms = mossSpecs[i];
            const mGeo = makeSmoothBlob(1.0, { wSeg: 10, hSeg: 7, amp: 0.16, freq: 2.2, seed: 100 + i * 17 });
            const moss = makeMesh(`ruin_moss_pad_${i + 1}`, mGeo, matMoss);
            moss.scale.set(ms.scale[0], ms.scale[1], ms.scale[2]);
            moss.position.set(ms.pos[0], ms.pos[1], ms.pos[2]);
            animGroup.add(moss);
            mGeo.dispose();
        }

        const vinePtsE = [
            [-0.46, 0.04, -0.66],
            [-0.36, 0.58, -0.65],
            [-0.22, 1.18, -0.65],
            [-0.08, Math.min(L.eastTopH - 0.12, 1.88), -0.66],
            [0.08, L.eastTopH + 0.02, -0.76]
        ];
        const vineEastGeo = makeTaperedTube(vinePtsE, [0.028, 0.024, 0.020, 0.016, 0.010], 12, 6);
        const vineEast = markNamedPart(makeMesh('ruin_ivy_vine_east', vineEastGeo, matVine));
        animGroup.add(vineEast);
        vineEastGeo.dispose();

        const vinePtsS = [
            [-0.66, 0.04, -0.44],
            [-0.65, 0.54, -0.32],
            [-0.65, 1.12, -0.16],
            [-0.66, Math.min(L.southTopH - 0.08, 1.66), -0.02]
        ];
        const vineSouthGeo = makeTaperedTube(vinePtsS, [0.026, 0.022, 0.017, 0.010], 10, 6);
        const vineSouth = markNamedPart(makeMesh('ruin_ivy_vine_south', vineSouthGeo, matVine));
        animGroup.add(vineSouth);
        vineSouthGeo.dispose();

        const foliageOffsets = [[-0.54, 0.02, -0.52], [0.72, 0.02, -0.60], [-0.60, 0.02, 0.72]];
        for (let i = 0; i < foliageOffsets.length; i++) {
            const fo = foliageOffsets[i];
            const tuft = makeGroundFoliageClump(`courtyard_fern_${i + 1}`, matMoss, {
                blades: 6,
                width: 0.075,
                height: 0.24 + (i % 2) * 0.06,
                tiltDeg: 32
            });
            tuft.position.set(fo[0], fo[1], fo[2]);
            tuft.rotation.y = i * 1.1;
            animGroup.add(tuft);
        }
    }

    // 8. Standard Modular Snap Sockets & L-Shaped Architecture Colliders
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('front_entry', animGroup, [0, 0, 1.0], [0, 0, 0], { accepts: ['modular_wall'] });

    addAutoCollider(eastWingGroup, { name: 'col_ruin_east_wing', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(southWingGroup, { name: 'col_ruin_south_wing', type: 'box', parentNode: animGroup, layer: 'architecture' });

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