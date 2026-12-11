// Asset: modular_sandstone_wall_window | Pack: modular_building_kit | OpenPoly3D V1.0 Recipe
// 2m seamless sandstone window wall with recessed timber sash, hinged wooden shutters, carved lintel motif & optional brass lantern/planter.

export const meta = {
    id: 'modular_sandstone_wall_window',
    name: 'Modular Sandstone Wall Window',
    pack: 'modular_building_kit',
    archetype: 'modular_2m_kit',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'openable_shutters', 'tiling_wall', 'window_sill_mount'],
    sceneTags: ['sandstone', 'wall', 'window', 'modular', 'desert', 'shutters', 'architecture'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'desert_sandstone', options: ['desert_sandstone', 'ochre_citadel', 'weathered_limestone'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wallHeight: { type: 'number', group: 'proportion', default: 3.0, min: 2.6, max: 3.4, step: 0.2 },
        topTrimStyle: { type: 'select', group: 'structure', default: 'dentil_cornice', options: ['dentil_cornice', 'stepped_parapet', 'flat_coping'] },
        hasLanternAndBox: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.6, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Sandstone Window Hero',
            values: { colorway: 'desert_sandstone', accentColor: '', wallHeight: 3.0, topTrimStyle: 'dentil_cornice', hasLanternAndBox: true, openAmount: 0.6, nightMode: false }
        },
        compact_min: {
            label: 'Low Closed Courtyard Wall',
            values: { colorway: 'desert_sandstone', accentColor: '', wallHeight: 2.6, topTrimStyle: 'flat_coping', hasLanternAndBox: false, openAmount: 0.0, nightMode: false }
        },
        grand_max: {
            label: 'Tall Parapet Citadel Wall',
            values: { colorway: 'ochre_citadel', accentColor: '', wallHeight: 3.4, topTrimStyle: 'stepped_parapet', hasLanternAndBox: true, openAmount: 0.8, nightMode: false }
        },
        night_or_state: {
            label: 'Lit Desert Dusk Window',
            values: { colorway: 'desert_sandstone', accentColor: '#FF9E2C', wallHeight: 3.0, topTrimStyle: 'stepped_parapet', hasLanternAndBox: true, openAmount: 0.8, nightMode: true }
        },
        alt_silhouette: {
            label: 'Limestone Arch Window',
            values: { colorway: 'weathered_limestone', accentColor: '#00E5FF', wallHeight: 3.2, topTrimStyle: 'dentil_cornice', hasLanternAndBox: false, openAmount: 0.4, nightMode: false }
        }
    },
    relatedAssets: [
        'modular_sandstone_wall_plain',
        'modular_sandstone_arch_doorway',
        'modular_sandstone_corner_pillar',
        'modular_sandstone_balcony_wall'
    ],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile,
        makeFaceted, makeSmoothBlob, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['desert_sandstone', 'ochre_citadel', 'weathered_limestone'], 'desert_sandstone');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wallHeight = clamp(options.wallHeight, 2.6, 3.4, 3.0);
    const topTrimStyle = pick(options.topTrimStyle, ['dentil_cornice', 'stepped_parapet', 'flat_coping'], 'dentil_cornice');
    const hasLanternAndBox = options.hasLanternAndBox !== undefined ? Boolean(options.hasLanternAndBox) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.6);
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, wallHeight, topTrimStyle, hasLanternAndBox, openAmount, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        desert_sandstone: {
            stone: '#D8B888',
            trim: '#B48B5B',
            ashlar: '#C7A373',
            wood: '#7A4E2D',
            woodDark: '#57361E',
            brass: '#C99A49',
            iron: '#3A3F47',
            glass: '#7AC2D8',
            clay: '#B85D3B',
            plant: '#4E8A52',
            glow: '#FF9E2C'
        },
        ochre_citadel: {
            stone: '#CE9E66',
            trim: '#9E6E3E',
            ashlar: '#BE8C55',
            wood: '#693E22',
            woodDark: '#492A16',
            brass: '#D8A94E',
            iron: '#333840',
            glass: '#72B9CF',
            clay: '#A94F32',
            plant: '#467E4A',
            glow: '#FF9E2C'
        },
        weathered_limestone: {
            stone: '#CFC7B4',
            trim: '#9E9684',
            ashlar: '#BCB4A1',
            wood: '#6B523B',
            woodDark: '#4C3928',
            brass: '#B89B62',
            iron: '#3E454E',
            glass: '#89CEDE',
            clay: '#A86246',
            plant: '#568B5C',
            glow: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.desert_sandstone;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        wallW: 2.0,
        wallH: wallHeight,
        wallD: 0.34,
        dadoH: 0.44,
        corniceH: 0.22,
        winW: 0.96,
        winH: clamp(wallHeight * 0.40, 1.04, 1.32, 1.18),
        winBotY: clamp(wallHeight * 0.34, 0.92, 1.12, 1.02),
        shutterThick: 0.044,
        smooth: roleProfile.smoothness || 2.5
    });

    const bodyH = L.wallH - L.corniceH;
    const winTopY = L.winBotY + L.winH;
    const sidePierW = (L.wallW - L.winW) * 0.5;
    const headerH = bodyH - winTopY;

    const matStone = makeMat('mat_sandstone_wall', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.02, aoYRange: [0, L.wallH]
    });
    const matTrim = makeMat('mat_sandstone_trim', 'stone_mineral', {
        color: pal.trim, roughness: 0.84, metalness: 0.04, aoYRange: [0, L.wallH]
    });
    const matAshlar = makeMat('mat_sandstone_ashlar', 'stone_mineral', {
        color: pal.ashlar, roughness: 0.86, metalness: 0.02, aoYRange: [0, L.wallH]
    });
    const matWood = makeMat('mat_shutter_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.72, metalness: 0.03
    });
    const matWoodDark = makeMat('mat_sash_wood', 'wood_natural', {
        color: pal.woodDark, roughness: 0.76, metalness: 0.02
    });
    const matBrass = makeMat('mat_hardware_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
    });
    const matIron = makeMat('mat_hardware_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.84
    });
    const matGlass = makeMat('mat_window_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.12, metalness: 0.16,
        transparent: true, opacity: 0.78, side: THREE.FrontSide, depthWrite: false,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.15 : 0.08,
        dayEmissive: pal.glass, dayEmissiveIntensity: 0.08,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
    });
    const matClay = makeMat('mat_planter_clay', 'stone_mineral', {
        color: pal.clay, roughness: 0.82, metalness: 0.02
    });
    const matPlant = makeMat('mat_succulent_leaf', 'cloth_accent', {
        color: pal.plant, roughness: 0.74, metalness: 0.02, microTexture: true, microKind: 'bark'
    });
    const matFlame = makeMat('mat_lantern_core', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.32,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.32,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });

    const friezeDecalMat = makeCanvasDecal('mat_frieze_motif', (ctx, w, h) => {
        drawCivilizationMotif(ctx, w, h, 'arid_hieroglyph', {
            bgColor: pal.trim,
            primaryColor: pal.stone,
            accentColor: pal.brass,
            transparentBg: true
        });
    }, { width: 512, height: 128, roughness: 0.82, metalness: 0.05 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.desert_sandstone;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_sandstone_wall) matByName.mat_sandstone_wall.color.set(p.stone);
        if (matByName.mat_sandstone_trim) matByName.mat_sandstone_trim.color.set(p.trim);
        if (matByName.mat_sandstone_ashlar) matByName.mat_sandstone_ashlar.color.set(p.ashlar);
        if (matByName.mat_shutter_wood) matByName.mat_shutter_wood.color.set(p.wood);
        if (matByName.mat_sash_wood) matByName.mat_sash_wood.color.set(p.woodDark);
        if (matByName.mat_hardware_brass) matByName.mat_hardware_brass.color.set(p.brass);
        if (matByName.mat_hardware_iron) matByName.mat_hardware_iron.color.set(p.iron);
        if (matByName.mat_planter_clay) matByName.mat_planter_clay.color.set(p.clay);
        if (matByName.mat_succulent_leaf) matByName.mat_succulent_leaf.color.set(p.plant);
        if (matByName.mat_window_glass) {
            matByName.mat_window_glass.color.set(p.glass);
            setDayEmissive(matByName.mat_window_glass, p.glass, 0.08);
            setNightEmissive(matByName.mat_window_glass, g, 1.15);
        }
        if (matByName.mat_lantern_core) {
            matByName.mat_lantern_core.color.set(g);
            setDayEmissive(matByName.mat_lantern_core, g, 0.32);
            setNightEmissive(matByName.mat_lantern_core, g, 1.65);
        }
    });

    // 1. Primary 2.000m Seamless Wall Structure (Zero Overlap, Flat X Mating Faces)
    const pierGeo = makeRoundedBox(sidePierW, bodyH, L.wallD, 0.010, { segments: 1, smoothness: L.smooth, flatAxes: ['x'] });
    for (const sgn of [-1, 1]) {
        const tag = sgn < 0 ? 'r' : 'l';
        const pier = markNamedPart(makeMesh(`wall_pier_${tag}`, pierGeo, matStone));
        pier.position.set(sgn * (L.wallW * 0.5 - sidePierW * 0.5), bodyH * 0.5, 0);
        animGroup.add(pier);
    }
    pierGeo.dispose();

    const apron = markNamedPart(makeMesh(
        'wall_window_apron',
        makeRoundedBox(L.winW, L.winBotY, L.wallD, 0.010, { segments: 1, smoothness: L.smooth, flatAxes: ['x'] }),
        matStone
    ));
    apron.position.set(0, L.winBotY * 0.5, 0);
    animGroup.add(apron);

    const header = markNamedPart(makeMesh(
        'wall_window_header',
        makeRoundedBox(L.winW, headerH, L.wallD, 0.010, { segments: 1, smoothness: L.smooth, flatAxes: ['x'] }),
        matStone
    ));
    header.position.set(0, winTopY + headerH * 0.5, 0);
    animGroup.add(header);

    const corniceCore = markNamedPart(makeMesh(
        'wall_cornice_core',
        makeRoundedBox(L.wallW, L.corniceH, L.wallD, 0.010, { segments: 1, smoothness: L.smooth, flatAxes: ['x'] }),
        matTrim
    ));
    corniceCore.position.set(0, bodyH + L.corniceH * 0.5, 0);
    animGroup.add(corniceCore);

    // 2. Three-Tier Trim: Dado Base, String Course & Cornice Cap (Inset |x| <= 0.996m)
    const dadoBase = markNamedPart(makeMesh(
        'wall_dado_course',
        makeRoundedBox(L.wallW - 0.008, L.dadoH, L.wallD + 0.044, 0.014, 2, L.smooth),
        matTrim
    ));
    dadoBase.position.set(0, L.dadoH * 0.5, 0);
    animGroup.add(dadoBase);

    const dadoCap = makeMesh(
        'wall_dado_cap',
        bakeConvexEdgeHighlight(makeRoundedBox(L.wallW - 0.012, 0.056, L.wallD + 0.068, 0.012, 2, L.smooth)),
        matAshlar
    );
    dadoCap.position.set(0, L.dadoH + 0.022, 0);
    animGroup.add(dadoCap);

    const corniceLip = markNamedPart(makeMesh(
        'wall_cornice_lip',
        bakeConvexEdgeHighlight(makeRoundedBox(L.wallW - 0.008, 0.082, L.wallD + 0.088, 0.014, 2, L.smooth)),
        matTrim
    ));
    corniceLip.position.set(0, L.wallH - 0.044, 0);
    animGroup.add(corniceLip);

    if (topTrimStyle === 'dentil_cornice') {
        const dentilGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11, 0.072, L.wallD + 0.052, 0.010, 1, L.smooth));
        for (let i = 0; i < 7; i++) {
            const dx = -0.84 + i * 0.28;
            const dentil = makeMesh(`cornice_dentil_${i + 1}`, dentilGeo, matAshlar);
            dentil.position.set(dx, bodyH + 0.055, 0);
            animGroup.add(dentil);
        }
        dentilGeo.dispose();
    } else if (topTrimStyle === 'stepped_parapet') {
        const merlonGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.46, 0.22, L.wallD + 0.028, 0.014, 2, L.smooth));
        const capGeo = makeRoundedBox(0.50, 0.052, L.wallD + 0.056, 0.010, 1, L.smooth);
        for (const [idx, mx] of [-0.66, 0, 0.66].entries()) {
            const merlon = makeMesh(`parapet_merlon_${idx + 1}`, merlonGeo, matStone);
            merlon.position.set(mx, L.wallH + 0.095, 0);
            const cap = makeMesh(`parapet_cap_${idx + 1}`, capGeo, matTrim);
            cap.position.set(mx, L.wallH + 0.215, 0);
            animGroup.add(merlon, cap);
        }
        merlonGeo.dispose();
        capGeo.dispose();
    } else {
        const coping = makeMesh(
            'wall_flat_coping',
            bakeConvexEdgeHighlight(makeRoundedBox(L.wallW - 0.010, 0.056, L.wallD + 0.064, 0.012, 2, L.smooth)),
            matAshlar
        );
        coping.position.set(0, L.wallH + 0.020, 0);
        animGroup.add(coping);
    }

    // 3. Recessed Window Bay, Stone Surround, Lintel, Keystone & Timber Sash
    const windowRecess = markNamedPart(makeMesh(
        'window_stone_recess',
        makeRecessedPanel(L.winW - 0.016, L.winH - 0.016, L.wallD - 0.016, 0.056, 0.22, 0.008, { omitBack: true }),
        matTrim
    ));
    windowRecess.position.set(0, L.winBotY + L.winH * 0.5, 0);
    windowRecess.userData.aoOccluder = false;
    animGroup.add(windowRecess);

    const jambGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088, L.winH + 0.06, L.wallD + 0.052, 0.012, 2, L.smooth));
    for (const sgn of [-1, 1]) {
        const tag = sgn < 0 ? 'r' : 'l';
        const jamb = makeMesh(`window_jamb_${tag}`, jambGeo, matTrim);
        jamb.position.set(sgn * (L.winW * 0.5 + 0.036), L.winBotY + L.winH * 0.5, 0);
        animGroup.add(jamb);
    }
    jambGeo.dispose();

    const winSill = markNamedPart(makeMesh(
        'window_stone_sill',
        bakeConvexEdgeHighlight(makeRoundedBox(L.winW + 0.24, 0.092, L.wallD + 0.16, 0.014, 2, L.smooth)),
        matTrim
    ));
    winSill.position.set(0, L.winBotY - 0.018, 0.018);
    animGroup.add(winSill);

    const corbelPts = [[-0.06, 0.06], [0.06, 0.06], [0.04, -0.08], [-0.04, -0.08]];
    const corbelGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(corbelPts, 0.11, 0.010, { axis: 'z', cornerRadius: 0.010 }));
    for (const sgn of [-1, 1]) {
        const tag = sgn < 0 ? 'r' : 'l';
        const corbel = makeMesh(`window_corbel_${tag}`, corbelGeo, matAshlar);
        corbel.position.set(sgn * (L.winW * 0.42), L.winBotY - 0.112, L.wallD * 0.5 + 0.025);
        animGroup.add(corbel);
    }
    corbelGeo.dispose();

    const lintel = markNamedPart(makeMesh(
        'window_stone_lintel',
        bakeConvexEdgeHighlight(makeRoundedBox(L.winW + 0.22, 0.145, L.wallD + 0.072, 0.014, 2, L.smooth)),
        matTrim
    ));
    lintel.position.set(0, winTopY + 0.068, 0);
    animGroup.add(lintel);

    mountSurfaceDecal('window_frieze_decal', lintel, friezeDecalMat, [L.winW * 0.72, 0.105], {
        face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto'
    });

    const keystonePts = [[-0.095, 0.105], [0.095, 0.105], [0.068, -0.095], [-0.068, -0.095]];
    const keystoneGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(keystonePts, L.wallD + 0.096, 0.012, { axis: 'z', cornerRadius: 0.010 }));
    const keystone = markNamedPart(makeMesh('window_arch_keystone', keystoneGeo, matAshlar));
    keystone.position.set(0, winTopY + 0.072, 0);
    animGroup.add(keystone);
    keystoneGeo.dispose();

    // Recessed Timber Sash, Stepped Mullions & Glass Pane
    const sashW = L.winW - 0.12;
    const sashH = L.winH - 0.11;
    const sashCenterY = L.winBotY + L.winH * 0.5;
    const sashZ = -0.024;

    const sashHBarGeo = makeRoundedBox(sashW, 0.046, 0.056, 0.008, 1, L.smooth);
    for (const [idx, sy] of [L.winBotY + 0.068, winTopY - 0.068].entries()) {
        const bar = makeMesh(`window_sash_hbar_${idx + 1}`, sashHBarGeo, matWoodDark);
        bar.position.set(0, sy, sashZ);
        animGroup.add(bar);
    }
    sashHBarGeo.dispose();

    const sashVBarGeo = makeRoundedBox(0.046, sashH - 0.072, 0.056, 0.008, 1, L.smooth);
    for (const sgn of [-1, 1]) {
        const bar = makeMesh(`window_sash_vbar_${sgn < 0 ? 'r' : 'l'}`, sashVBarGeo, matWoodDark);
        bar.position.set(sgn * (sashW * 0.5 - 0.023), sashCenterY, sashZ);
        animGroup.add(bar);
    }
    sashVBarGeo.dispose();

    const mullionV = makeMesh('window_mullion_v', makeRoundedBox(0.036, sashH - 0.06, 0.042, 0.006, 1, L.smooth), matWood);
    mullionV.position.set(0, sashCenterY, sashZ + 0.006);
    animGroup.add(mullionV);

    const mullionH = makeMesh('window_mullion_h', makeRoundedBox(sashW - 0.06, 0.036, 0.030, 0.006, 1, L.smooth), matWood);
    mullionH.position.set(0, sashCenterY + sashH * 0.12, sashZ - 0.006);
    animGroup.add(mullionH);

    const glassPane = markNamedPart(makeMesh(
        'window_glass_pane',
        makeRoundedBox(sashW - 0.07, sashH - 0.07, 0.014, 0.002, 1, 2.0),
        matGlass,
        false
    ));
    glassPane.position.set(0, sashCenterY, sashZ - 0.016);
    animGroup.add(glassPane);

    // 4. Twin Articulated Hinged Wooden Shutters (door_l_pivot & door_r_pivot)
    const leafW = L.winW * 0.5 - 0.018;
    const leafH = L.winH - 0.024;
    const hingeZ = L.wallD * 0.5 + 0.022;
    const louverGeo = makeRoundedBox(leafW - 0.092, 0.042, 0.026, 0.006, 1, L.smooth);
    const strapGeo = bakeConvexEdgeHighlight(makeRoundedBox(leafW * 0.72, 0.044, L.shutterThick + 0.016, 0.006, 1, 2.8));
    const rRing = 0.034;
    const ringGeo = new THREE.TorusGeometry(rRing, 0.007, 6, 12);

    const shutterConfigs = [
        { name: 'door_l_pivot', tag: 'l', hingeX: -L.winW * 0.5 + 0.006, leafDir: 1, lim: [-115, 0], openSign: -1 },
        { name: 'door_r_pivot', tag: 'r', hingeX: L.winW * 0.5 - 0.006, leafDir: -1, lim: [0, 115], openSign: 1 }
    ];

    for (const cfg of shutterConfigs) {
        const sPivot = markNamedPart(mountPivotAtLocal(cfg.name, animGroup, [cfg.hingeX, L.winBotY + 0.012, hingeZ], {
            role: 'door_hinge', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
            limitsDeg: { y: cfg.lim }, defaultOpenRatio: openAmount
        }));
        const sOff = makeOffsetGroup(sPivot, `shutter_${cfg.tag}_open_offset`, {
            rot: [0, cfg.openSign * openAmount * 1.92, 0]
        });

        const leaf = markNamedPart(makeMesh(
            `shutter_leaf_${cfg.tag}`,
            makeRoundedBox(leafW, leafH, L.shutterThick, 0.010, 2, L.smooth),
            matWood
        ));
        leaf.position.set(cfg.leafDir * (leafW * 0.5), leafH * 0.5, 0);
        sOff.add(leaf);

        for (let li = 0; li < 4; li++) {
            const ly = leafH * (0.24 + li * 0.175);
            const louver = makeMesh(`shutter_louver_${cfg.tag}_${li + 1}`, louverGeo, matWoodDark);
            louver.position.set(cfg.leafDir * (leafW * 0.5), ly, L.shutterThick * 0.42);
            louver.rotation.x = 0.32;
            sOff.add(louver);
        }

        for (const [si, sy] of [leafH * 0.16, leafH * 0.84].entries()) {
            const strap = makeMesh(`shutter_strap_${cfg.tag}_${si + 1}`, strapGeo, matIron);
            strap.position.set(cfg.leafDir * (leafW * 0.38), sy, 0);
            sOff.add(strap);
        }

        const pullRing = makeMesh(`shutter_ring_${cfg.tag}`, ringGeo, matBrass);
        pullRing.position.set(cfg.leafDir * (leafW * 0.80), leafH * 0.5, L.shutterThick * 0.5 + 0.014);
        sOff.add(pullRing);
    }
    louverGeo.dispose();
    strapGeo.dispose();
    ringGeo.dispose();

    // 5. Anti-Tiling Ashlar Stone Reliefs (Front +Z and Back -Z, Inboard |x| <= 0.84m)
    const ashlarSpecs = [
        [-0.76, L.dadoH + 0.42, L.wallD * 0.5 + 0.008, 0.24, 0.13],
        [0.74, L.dadoH + 0.96, L.wallD * 0.5 + 0.008, 0.22, 0.12],
        [-0.72, winTopY - 0.14, L.wallD * 0.5 + 0.008, 0.26, 0.13],
        [0.75, L.dadoH + 0.36, -L.wallD * 0.5 - 0.008, 0.25, 0.13],
        [-0.74, L.dadoH + 1.08, -L.wallD * 0.5 - 0.008, 0.23, 0.12],
        [0.72, winTopY - 0.18, -L.wallD * 0.5 - 0.008, 0.24, 0.13]
    ];
    for (let i = 0; i < ashlarSpecs.length; i++) {
        const [ax, ay, az, aw, ah] = ashlarSpecs[i];
        const block = makeMesh(`wall_ashlar_${i + 1}`, makeRoundedBox(aw, ah, 0.022, 0.006, 1, L.smooth), matAshlar);
        block.position.set(ax, ay, az);
        animGroup.add(block);
    }

    // 6. Optional Hero Focal Accents: Brass Wall Lantern & Terracotta Sill Planter
    if (hasLanternAndBox) {
        const lanX = 0.76;
        const lanY = winTopY - 0.18;
        const lanZ = L.wallD * 0.5 + 0.13;

        const backplate = makeMesh('lantern_backplate', bakeConvexEdgeHighlight(makeRoundedBox(0.088, 0.20, 0.028, 0.008, 1, L.smooth)), matIron);
        backplate.position.set(lanX, lanY + 0.04, L.wallD * 0.5 + 0.010);
        animGroup.add(backplate);

        const arm = makeMesh('lantern_bracket_arm', makeRoundedBox(0.032, 0.032, 0.16, 0.006, 1, L.smooth), matIron);
        arm.position.set(lanX, lanY + 0.11, L.wallD * 0.5 + 0.08);
        animGroup.add(arm);

        const capGeo = makeLatheProfile([[0, 0.075], [0.035, 0.06], [0.082, 0.01], [0.082, 0], [0, 0]], 8);
        const lanternCap = markNamedPart(makeMesh('lantern_brass_cap', capGeo, matBrass));
        lanternCap.position.set(lanX, lanY + 0.035, lanZ);
        animGroup.add(lanternCap);
        capGeo.dispose();

        const coreGeo = makeFaceted(new THREE.OctahedronGeometry(0.056, 0));
        const lanternCore = markNamedPart(makeMesh('lantern_glow_core', coreGeo, matFlame, false));
        lanternCore.position.set(lanX, lanY - 0.022, lanZ);
        animGroup.add(lanternCore);

        const lanternBase = makeMesh('lantern_brass_base', makeRoundedBox(0.105, 0.036, 0.105, 0.008, 1, L.smooth), matBrass);
        lanternBase.position.set(lanX, lanY - 0.082, lanZ);
        animGroup.add(lanternBase);

        // Terracotta Planter Box seated on protruding front window sill
        const boxW = 0.56;
        const boxH = 0.135;
        const boxD = 0.135;
        const sillTopY = L.winBotY + 0.028;
        const planterZ = L.wallD * 0.5 + 0.044;

        const planter = markNamedPart(makeMesh(
            'sill_planter_box',
            makeRecessedPanel(boxW, boxH, boxD, 0.022, 0.05, 0.008, { upAxis: '+y' }),
            matClay
        ));
        planter.position.set(-0.08, sillTopY + boxH * 0.5 - 0.008, planterZ);
        animGroup.add(planter);

        const plantOffsets = [[-0.22, 0.068], [-0.08, 0.082], [0.06, 0.064]];
        for (let pi = 0; pi < plantOffsets.length; pi++) {
            const [px, pr] = plantOffsets[pi];
            const bush = makeMesh(
                `sill_succulent_${pi + 1}`,
                makeSmoothBlob(pr, { wSeg: 8, hSeg: 6, amp: 0.22, freq: 3.2, scaleY: 0.82, seed: pi + 17 }),
                matPlant
            );
            bush.position.set(px, sillTopY + boxH + pr * 0.42 - 0.018, planterZ);
            animGroup.add(bush);
        }
    }

    // 7. Modular Snap Sockets & Analytical Collider
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('window_sill', animGroup, [0, L.winBotY + 0.032, L.wallD * 0.5 + 0.05], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('wall_mount', animGroup, [-0.76, winTopY - 0.18, L.wallD * 0.5 + 0.012], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addAutoCollider(animGroup, { name: 'col_wall_main', type: 'box', parentNode: animGroup, layer: 'architecture' });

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