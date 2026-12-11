// Asset: modular_stone_wall_corner | Pack: dungeon_module | OpenPoly3D V1.0 Recipe
// Archetype: modular_2m_kit | Rig: static_diorama | 2.000m x 2.000m Grid-Locked 90-Degree L-Corner

export const meta = {
    id: 'modular_stone_wall_corner',
    name: 'Modular Stone Wall Corner',
    pack: 'dungeon_module',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'corner_turn_90', 'tiling_wall'],
    sceneTags: ['dungeon', 'stone', 'wall', 'corner', 'modular', 'medieval', 'fantasy'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'keep_granite', options: ['keep_granite', 'sandstone_citadel', 'mossy_crypt'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wallHeight: { type: 'number', group: 'proportion', default: 3.0, min: 2.6, max: 3.4, step: 0.2 },
        topTrimStyle: { type: 'select', group: 'structure', default: 'battlement', options: ['cornice', 'battlement', 'chamfer_cap'] },
        hasCornerBrazier: { type: 'boolean', group: 'structure', default: true },
        hasButtress: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Fortified Keep Corner',
            values: { colorway: 'keep_granite', accentColor: '', wallHeight: 3.0, topTrimStyle: 'battlement', hasCornerBrazier: true, hasButtress: true, nightMode: false }
        },
        compact_min: {
            label: 'Low Bare Corner',
            values: { colorway: 'keep_granite', accentColor: '', wallHeight: 2.6, topTrimStyle: 'chamfer_cap', hasCornerBrazier: false, hasButtress: false, nightMode: false }
        },
        grand_max: {
            label: 'Tall Citadel Bastion',
            values: { colorway: 'sandstone_citadel', accentColor: '', wallHeight: 3.4, topTrimStyle: 'battlement', hasCornerBrazier: true, hasButtress: true, nightMode: false }
        },
        night_or_state: {
            label: 'Lit Crypt Watch',
            values: { colorway: 'keep_granite', accentColor: '#FF9E2C', wallHeight: 3.0, topTrimStyle: 'cornice', hasCornerBrazier: true, hasButtress: true, nightMode: true }
        },
        alt_silhouette: {
            label: 'Mossy Ruin Corner',
            values: { colorway: 'mossy_crypt', accentColor: '#3FB950', wallHeight: 3.2, topTrimStyle: 'cornice', hasCornerBrazier: false, hasButtress: true, nightMode: false }
        }
    },
    relatedAssets: ['modular_stone_wall_straight', 'modular_stone_wall_arch', 'modular_stone_pillar', 'modular_dungeon_floor_tile'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeStrutBetween, makeRoundedBox, makeRecessedPanel,
        makeBeveledExtrude, makeLatheProfile, makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['keep_granite', 'sandstone_citadel', 'mossy_crypt'], 'keep_granite');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wallHeight = clamp(options.wallHeight, 2.6, 3.4, 3.0);
    const topTrimStyle = pick(options.topTrimStyle, ['cornice', 'battlement', 'chamfer_cap'], 'battlement');
    const hasCornerBrazier = options.hasCornerBrazier !== undefined ? Boolean(options.hasCornerBrazier) : true;
    const hasButtress = options.hasButtress !== undefined ? Boolean(options.hasButtress) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, wallHeight, topTrimStyle, hasCornerBrazier, hasButtress, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: 'modular_2m_kit', sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        keep_granite: { stone: '#767E8A', trim: '#535B67', darkStone: '#454C57', wood: '#7A5230', iron: '#363D47', brass: '#CFA049', flame: '#FF9E2C' },
        sandstone_citadel: { stone: '#C6AA80', trim: '#947A57', darkStone: '#735D41', wood: '#6E4726', iron: '#3B3F47', brass: '#D4A24C', flame: '#FF9E2C' },
        mossy_crypt: { stone: '#617066', trim: '#445249', darkStone: '#354039', wood: '#533C29', iron: '#2F363D', brass: '#B69A54', flame: '#3FB950' }
    };
    const pal = PALETTES[colorway] || PALETTES.keep_granite;
    const flameHex = resolveHex(accentColor, pal.flame);

    const L = strictLayout({
        tileHalf: 1.0,
        wallH: wallHeight,
        wallD: 0.36,
        pierW: 0.42,
        pierCenter: -0.774,
        armLen: 1.564,
        armCenter: 0.218,
        footingH: 0.18,
        dadoH: 0.44,
        corniceH: 0.20,
        bodyH: wallHeight - 0.20,
        merlonH: 0.34,
        alcoveW: 0.78,
        alcoveH: 1.36,
        smooth: roleProfile.smoothness || 2.5
    });

    const matStone = makeMat('mat_corner_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.02, aoYRange: [0, L.wallH], weathering: 'subtle'
    });
    const matTrim = makeMat('mat_corner_trim', 'stone_mineral', {
        color: pal.trim, roughness: 0.84, metalness: 0.04, aoYRange: [0, L.wallH], weathering: 'subtle'
    });
    const matDarkStone = makeMat('mat_corner_dark_stone', 'stone_mineral', {
        color: pal.darkStone, roughness: 0.90, metalness: 0.02, aoYRange: [0, L.wallH]
    });
    const matWood = makeMat('mat_corner_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.74, metalness: 0.02
    });
    const matIron = makeMat('mat_corner_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88
    });
    const matBrass = makeMat('mat_corner_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.58, hdrMetalness: 0.90
    });
    const matFlame = makeMat('mat_corner_flame', 'emissive_core', {
        color: flameHex, roughness: 0.12, metalness: 0.05,
        emissive: flameHex, emissiveIntensity: nightMode ? 1.65 : 0.35,
        dayEmissive: flameHex, dayEmissiveIntensity: 0.35,
        nightEmissive: flameHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });

    const matCrestDecal = makeCanvasDecal('mat_mason_plaque', (ctx, w, h) => {
        drawCivilizationMotif(ctx, w, h, 'medieval_heraldry', {
            bgColor: pal.darkStone, primaryColor: pal.brass, accentColor: pal.trim, transparentBg: true
        });
    }, { size: 256, roughness: 0.62, metalness: 0.08 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.keep_granite;
        const f = rHex(applied.accentColor, p.flame);
        if (matByName.mat_corner_stone) matByName.mat_corner_stone.color.set(p.stone);
        if (matByName.mat_corner_trim) matByName.mat_corner_trim.color.set(p.trim);
        if (matByName.mat_corner_dark_stone) matByName.mat_corner_dark_stone.color.set(p.darkStone);
        if (matByName.mat_corner_wood) matByName.mat_corner_wood.color.set(p.wood);
        if (matByName.mat_corner_iron) matByName.mat_corner_iron.color.set(p.iron);
        if (matByName.mat_corner_brass) matByName.mat_corner_brass.color.set(p.brass);
        if (matByName.mat_corner_flame) {
            matByName.mat_corner_flame.color.set(f);
            setDayEmissive(matByName.mat_corner_flame, f, 0.35);
            setNightEmissive(matByName.mat_corner_flame, f, 1.65);
        }
    });

    // Primary L-shaped structural core (strictly locked to x in [-1.0, +1.0], z in [-1.0, +1.0])
    const cornerFooting = markNamedPart(makeMesh(
        'corner_base_footing',
        makeRoundedBox(0.46, L.footingH, 0.46, 0.012, { segments: 1, smoothness: L.smooth, flatAxes: ['x', 'z'] }),
        matDarkStone
    ));
    cornerFooting.position.set(-0.77, L.footingH * 0.5, -0.77);
    animGroup.add(cornerFooting);

    const cornerPier = markNamedPart(makeMesh(
        'corner_pier_core',
        makeRoundedBox(L.pierW, L.bodyH, L.pierW, 0.014, { segments: 1, smoothness: L.smooth, flatAxes: ['x', 'z'] }),
        matStone
    ));
    cornerPier.position.set(L.pierCenter, L.bodyH * 0.5, L.pierCenter);
    animGroup.add(cornerPier);

    const armXMain = markNamedPart(makeMesh(
        'wall_arm_x_main',
        makeRoundedBox(L.armLen, L.bodyH, L.wallD, 0.012, { segments: 1, smoothness: L.smooth, flatAxes: ['x'] }),
        matStone
    ));
    armXMain.position.set(L.armCenter, L.bodyH * 0.5, L.pierCenter);
    animGroup.add(armXMain);

    const armZMain = markNamedPart(makeMesh(
        'wall_arm_z_main',
        makeRoundedBox(L.wallD, L.bodyH, L.armLen, 0.012, { segments: 1, smoothness: L.smooth, flatAxes: ['z'] }),
        matStone
    ));
    armZMain.position.set(L.pierCenter, L.bodyH * 0.5, L.armCenter);
    animGroup.add(armZMain);

    // Tier 1: Stepped Dado Base Plinths (inset >= 4mm from ±1.000 mating edges)
    const dadoCorner = markNamedPart(makeMesh(
        'corner_dado_plinth',
        bakeConvexEdgeHighlight(makeRoundedBox(0.448, L.dadoH + 0.05, 0.448, 0.012, 1, L.smooth)),
        matTrim
    ));
    dadoCorner.position.set(-0.768, (L.dadoH + 0.05) * 0.5, -0.768);
    animGroup.add(dadoCorner);

    const dadoX = makeMesh(
        'wall_arm_x_dado',
        makeRoundedBox(L.armLen - 0.012, L.dadoH, L.wallD + 0.044, 0.012, 1, L.smooth),
        matTrim
    );
    dadoX.position.set(L.armCenter + 0.002, L.dadoH * 0.5, L.pierCenter);
    animGroup.add(dadoX);

    const dadoZ = makeMesh(
        'wall_arm_z_dado',
        makeRoundedBox(L.wallD + 0.044, L.dadoH, L.armLen - 0.012, 0.012, 1, L.smooth),
        matTrim
    );
    dadoZ.position.set(L.pierCenter, L.dadoH * 0.5, L.armCenter + 0.002);
    animGroup.add(dadoZ);

    // Tier 2: Recessed Inner Alcoves + Exterior Arrow-Slit Embrasures
    const alcoveCenterY = L.dadoH + 0.90;
    const alcoveX = markNamedPart(makeMesh(
        'wall_alcove_x_inner',
        makeRecessedPanel(L.alcoveW, L.alcoveH, 0.072, 0.085, 0.052, 0.010, { face: '+z' }),
        matTrim
    ));
    alcoveX.position.set(0.24, alcoveCenterY, -0.568);
    animGroup.add(alcoveX);

    const alcoveXSill = makeMesh('wall_alcove_x_sill', bakeConvexEdgeHighlight(makeRoundedBox(L.alcoveW + 0.12, 0.08, 0.10, 0.010, 1, L.smooth)), matDarkStone);
    alcoveXSill.position.set(0.24, alcoveCenterY - L.alcoveH * 0.5 - 0.02, -0.562);
    const alcoveXLintel = makeMesh('wall_alcove_x_lintel', bakeConvexEdgeHighlight(makeRoundedBox(L.alcoveW + 0.14, 0.11, 0.105, 0.012, 1, L.smooth)), matDarkStone);
    alcoveXLintel.position.set(0.24, alcoveCenterY + L.alcoveH * 0.5 + 0.03, -0.560);
    animGroup.add(alcoveXSill, alcoveXLintel);

    const alcoveZ = markNamedPart(makeMesh(
        'wall_alcove_z_inner',
        makeRecessedPanel(0.072, L.alcoveH, L.alcoveW, 0.085, 0.052, 0.010, { face: '+x' }),
        matTrim
    ));
    alcoveZ.position.set(-0.568, alcoveCenterY, 0.24);
    animGroup.add(alcoveZ);

    const alcoveZSill = makeMesh('wall_alcove_z_sill', bakeConvexEdgeHighlight(makeRoundedBox(0.10, 0.08, L.alcoveW + 0.12, 0.010, 1, L.smooth)), matDarkStone);
    alcoveZSill.position.set(-0.562, alcoveCenterY - L.alcoveH * 0.5 - 0.02, 0.24);
    const alcoveZLintel = makeMesh('wall_alcove_z_lintel', bakeConvexEdgeHighlight(makeRoundedBox(0.105, 0.11, L.alcoveW + 0.14, 0.012, 1, L.smooth)), matDarkStone);
    alcoveZLintel.position.set(-0.560, alcoveCenterY + L.alcoveH * 0.5 + 0.03, 0.24);
    animGroup.add(alcoveZSill, alcoveZLintel);

    // Exterior arrow-slit embrasures (back_34 architectural depth, strictly inside [-0.996, +0.996])
    const embrasureX = makeMesh('wall_embrasure_x_outer', makeRecessedPanel(0.32, 0.92, 0.052, 0.075, 0.036, 0.008, { face: '-z' }), matDarkStone);
    embrasureX.position.set(0.24, alcoveCenterY + 0.08, -0.968);
    const embrasureZ = makeMesh('wall_embrasure_z_outer', makeRecessedPanel(0.052, 0.92, 0.32, 0.075, 0.036, 0.008, { face: '-x' }), matDarkStone);
    embrasureZ.position.set(-0.968, alcoveCenterY + 0.08, 0.24);
    animGroup.add(embrasureX, embrasureZ);

    // Interlocking exterior corner quoins (protrude from -0.984 to -0.998)
    const quoinCount = 5;
    for (let i = 0; i < quoinCount; i++) {
        const qY = L.dadoH + 0.22 + i * ((L.bodyH - L.dadoH - 0.34) / (quoinCount - 1));
        const longX = i % 2 === 0;
        const qW = longX ? 0.32 : 0.20;
        const qD = longX ? 0.20 : 0.32;
        const qGeo = bakeConvexEdgeHighlight(makeRoundedBox(qW, 0.18, qD, 0.012, 1, L.smooth));
        const qMesh = makeMesh(`corner_quoin_${i + 1}`, qGeo, i % 2 === 0 ? matTrim : matDarkStone);
        qMesh.position.set(-0.998 + qW * 0.5, qY, -0.998 + qD * 0.5);
        animGroup.add(qMesh);
    }

    // Deterministic protruding ashlar masonry stones (inner & outer faces, inboard of ±0.85m)
    const ashlarSpecs = [
        [0.74, 1.08, -0.590, 0.24, 0.13, 0.026],
        [-0.28, 1.72, -0.590, 0.22, 0.14, 0.024],
        [-0.590, 1.18, 0.72, 0.026, 0.13, 0.24],
        [-0.590, 1.84, -0.26, 0.024, 0.14, 0.22],
        [0.68, 1.44, -0.962, 0.26, 0.14, 0.026],
        [-0.962, 1.32, 0.66, 0.026, 0.14, 0.26]
    ];
    for (let i = 0; i < ashlarSpecs.length; i++) {
        const s = ashlarSpecs[i];
        const aMesh = makeMesh(`wall_ashlar_${i + 1}`, makeRoundedBox(s[3], s[4], s[5], 0.008, 1, L.smooth), i % 2 === 0 ? matTrim : matDarkStone);
        aMesh.position.set(s[0], s[1], s[2]);
        aMesh.rotation.z = (rand() - 0.5) * 0.04;
        animGroup.add(aMesh);
    }

    // Warm timber wall ledgers tucked below the inner cornice
    const timberY = L.bodyH - 0.11;
    const beamX = markNamedPart(makeMesh('timber_ledger_x', makeRoundedBox(1.48, 0.095, 0.068, 0.010, 1, L.smooth), matWood));
    beamX.position.set(0.24, timberY, -0.568);
    const beamZ = markNamedPart(makeMesh('timber_ledger_z', makeRoundedBox(0.068, 0.095, 1.48, 0.010, 1, L.smooth), matWood));
    beamZ.position.set(-0.568, timberY, 0.24);
    animGroup.add(beamX, beamZ);

    // Tier 3: Cornice Band + Top Trim Style
    const corniceY = L.bodyH + L.corniceH * 0.5;
    const corniceCorner = markNamedPart(makeMesh(
        'cornice_corner',
        bakeConvexEdgeHighlight(makeRoundedBox(0.456, L.corniceH, 0.456, 0.014, 1, L.smooth)),
        matTrim
    ));
    corniceCorner.position.set(-0.770, corniceY, -0.770);
    const corniceX = markNamedPart(makeMesh(
        'cornice_arm_x',
        makeRoundedBox(1.536, L.corniceH, 0.416, 0.014, { segments: 1, smoothness: L.smooth, flatAxes: ['x'] }),
        matTrim
    ));
    corniceX.position.set(0.228, corniceY, L.pierCenter);
    const corniceZ = markNamedPart(makeMesh(
        'cornice_arm_z',
        makeRoundedBox(0.416, L.corniceH, 1.536, 0.014, { segments: 1, smoothness: L.smooth, flatAxes: ['z'] }),
        matTrim
    ));
    corniceZ.position.set(L.pierCenter, corniceY, 0.228);
    animGroup.add(corniceCorner, corniceX, corniceZ);

    if (topTrimStyle === 'battlement') {
        const merlonBaseY = L.wallH;
        const merlonList = [
            [-0.78, -0.78, 0.41, 0.41],
            [-0.14, -0.84, 0.42, 0.24],
            [0.64, -0.84, 0.44, 0.24],
            [-0.84, -0.14, 0.24, 0.42],
            [-0.84, 0.64, 0.24, 0.44]
        ];
        for (let i = 0; i < merlonList.length; i++) {
            const m = merlonList[i];
            const body = makeMesh(`battlement_merlon_${i + 1}`, bakeConvexEdgeHighlight(makeRoundedBox(m[2], L.merlonH, m[3], 0.014, 1, L.smooth)), matStone);
            body.position.set(m[0], merlonBaseY + L.merlonH * 0.5 - 0.012, m[1]);
            const cap = makeMesh(`battlement_cap_${i + 1}`, bakeConvexEdgeHighlight(makeRoundedBox(m[2] + 0.036, 0.068, m[3] + 0.036, 0.012, 1, L.smooth)), matDarkStone);
            cap.position.set(m[0], merlonBaseY + L.merlonH + 0.018, m[1]);
            animGroup.add(body, cap);
        }
        const curbX = makeMesh('parapet_curb_x', makeRoundedBox(1.50, 0.11, 0.12, 0.010, 1, L.smooth), matDarkStone);
        curbX.position.set(0.24, merlonBaseY + 0.045, -0.64);
        const curbZ = makeMesh('parapet_curb_z', makeRoundedBox(0.12, 0.11, 1.50, 0.010, 1, L.smooth), matDarkStone);
        curbZ.position.set(-0.64, merlonBaseY + 0.045, 0.24);
        animGroup.add(curbX, curbZ);
    } else if (topTrimStyle === 'cornice') {
        const crownY = L.wallH + 0.045;
        const crownCorner = makeMesh('crown_cap_corner', bakeConvexEdgeHighlight(makeRoundedBox(0.43, 0.09, 0.43, 0.012, 1, L.smooth)), matDarkStone);
        crownCorner.position.set(-0.77, crownY, -0.77);
        const crownX = makeMesh('crown_cap_x', makeRoundedBox(1.52, 0.085, 0.39, 0.012, { segments: 1, smoothness: L.smooth, flatAxes: ['x'] }), matDarkStone);
        crownX.position.set(0.228, crownY, L.pierCenter);
        const crownZ = makeMesh('crown_cap_z', makeRoundedBox(0.39, 0.085, 1.52, 0.012, { segments: 1, smoothness: L.smooth, flatAxes: ['z'] }), matDarkStone);
        crownZ.position.set(L.pierCenter, crownY, 0.228);
        animGroup.add(crownCorner, crownX, crownZ);

        const dentilGeo = makeRoundedBox(0.085, 0.075, 0.055, 0.008, 1, L.smooth);
        for (let i = 0; i < 4; i++) {
            const dPos = -0.34 + i * 0.38;
            const dx = makeMesh(`cornice_dentil_x_${i + 1}`, dentilGeo, matDarkStone);
            dx.position.set(dPos, L.bodyH - 0.03, -0.576);
            const dz = makeMesh(`cornice_dentil_z_${i + 1}`, dentilGeo, matDarkStone);
            dz.position.set(-0.576, L.bodyH - 0.03, dPos);
            dz.rotation.y = Math.PI * 0.5;
            animGroup.add(dx, dz);
        }
        dentilGeo.dispose();
    } else {
        const capPts = [[-0.19, 0], [0.19, 0], [0.13, 0.12], [-0.13, 0.12]];
        const capXGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(capPts, 1.50, 0.010, { axis: 'x', cornerRadius: 0.010 }));
        const capX = makeMesh('chamfer_cap_x', capXGeo, matDarkStone);
        capX.position.set(0.23, L.wallH - 0.008, L.pierCenter);
        const capZGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(capPts, 1.50, 0.010, { axis: 'z', cornerRadius: 0.010 }));
        const capZ = makeMesh('chamfer_cap_z', capZGeo, matDarkStone);
        capZ.position.set(L.pierCenter, L.wallH - 0.008, 0.23);
        const capCorner = makeMesh('chamfer_cap_corner', bakeConvexEdgeHighlight(makeRoundedBox(0.42, 0.13, 0.42, 0.020, 1, L.smooth, 0.78)), matDarkStone);
        capCorner.position.set(-0.77, L.wallH + 0.055, -0.77);
        animGroup.add(capX, capZ, capCorner);
        capXGeo.dispose();
        capZGeo.dispose();
    }

    // Optional Interior Corner Diagonal Buttress & Iron Masonry Tie-Plates
    if (hasButtress) {
        const butProfile = [[-0.20, 0], [0.22, 0], [0.12, 0.78], [0.06, 1.48], [-0.20, 1.48]];
        const butGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(butProfile, 0.28, 0.014, { axis: 'x', cornerRadius: 0.014 }));
        const innerButtress = markNamedPart(makeMesh('corner_inner_buttress', butGeo, matTrim));
        innerButtress.position.set(-0.56, 0, -0.56);
        innerButtress.rotation.y = Math.PI * 0.25;
        animGroup.add(innerButtress);
        butGeo.dispose();

        const capButtress = makeMesh('corner_buttress_cap', bakeConvexEdgeHighlight(makeRoundedBox(0.32, 0.08, 0.34, 0.012, 1, L.smooth)), matDarkStone);
        capButtress.position.set(-0.52, 1.48, -0.52);
        capButtress.rotation.y = Math.PI * 0.25;
        animGroup.add(capButtress);

        const tieGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.34, 0.065, 0.026, 0.006, 1, 2.8));
        const boltGeo = new THREE.CylinderGeometry(0.018, 0.018, 0.036, 6);
        boltGeo.rotateX(Math.PI * 0.5);
        for (const [tag, pos, rotY] of [
            ['x', [-0.32, 2.08, -0.588], 0],
            ['z', [-0.588, 2.08, -0.32], Math.PI * 0.5]
        ]) {
            const tie = makeMesh(`iron_tie_strap_${tag}`, tieGeo, matIron);
            tie.position.set(pos[0], pos[1], pos[2]);
            tie.rotation.y = rotY;
            const bolt = makeMesh(`iron_tie_bolt_${tag}`, boltGeo, matBrass);
            bolt.position.set(pos[0], pos[1], pos[2]);
            bolt.rotation.y = rotY;
            animGroup.add(tie, bolt);
        }
        tieGeo.dispose();
        boltGeo.dispose();
    }

    // Optional Corner Iron Brazier Sconce (elevated safely above buttress, localized flame accent)
    if (hasCornerBrazier) {
        const brazierY = 1.88;
        const backPlate = markNamedPart(makeMesh('brazier_wall_plate', bakeConvexEdgeHighlight(makeRoundedBox(0.18, 0.28, 0.034, 0.010, 1, 2.6)), matIron));
        backPlate.position.set(-0.56, brazierY, -0.56);
        backPlate.rotation.y = Math.PI * 0.25;
        animGroup.add(backPlate);

        const armStrut = makeStrutBetween('brazier_arm_strut', [-0.57, brazierY - 0.08, -0.57], [-0.38, brazierY + 0.04, -0.38], [0.022, 0.016], matIron, { embed: 0.02, parent: animGroup });
        const bowlGeo = makeLatheProfile([[0, 0], [0.055, 0.01], [0.115, 0.075], [0.135, 0.145], [0.115, 0.155], [0.092, 0.145], [0.080, 0.085], [0, 0.075]], 10);
        const bowl = markNamedPart(makeMesh('brazier_iron_bowl', bowlGeo, matIron));
        bowl.position.set(-0.37, brazierY + 0.01, -0.37);
        const rimRing = makeMesh('brazier_brass_band', new THREE.TorusGeometry(0.128, 0.013, 6, 12), matBrass);
        rimRing.position.set(-0.37, brazierY + 0.125, -0.37);
        rimRing.rotation.x = Math.PI * 0.5;
        const flameCore = markNamedPart(makeMesh('brazier_flame_core', makeFaceted(new THREE.OctahedronGeometry(0.082, 0)), matFlame, false));
        flameCore.position.set(-0.37, brazierY + 0.21, -0.37);
        flameCore.scale.set(0.88, 1.38, 0.88);
        animGroup.add(bowl, rimRing, flameCore);
        bowlGeo.dispose();
        if (!armStrut.parent) animGroup.add(armStrut);
    }

    // Forged Iron Wall Rings flanking the alcoves
    const plateGeo = makeRoundedBox(0.11, 0.11, 0.026, 0.008, 1, 2.6);
    const ringGeo = new THREE.TorusGeometry(0.052, 0.011, 6, 12);
    for (const [tag, px, pz, rotY] of [
        ['x', 0.78, -0.588, 0],
        ['z', -0.588, 0.78, Math.PI * 0.5]
    ]) {
        const plate = makeMesh(`wall_ring_plate_${tag}`, plateGeo, matIron);
        plate.position.set(px, 1.34, pz);
        plate.rotation.y = rotY;
        const ring = makeMesh(`wall_iron_ring_${tag}`, ringGeo, matIron);
        ring.position.set(px + (rotY ? 0.018 : 0), 1.29, pz + (rotY ? 0 : 0.018));
        ring.rotation.y = rotY;
        animGroup.add(plate, ring);
    }
    plateGeo.dispose();
    ringGeo.dispose();

    // Heraldic Mason Crest Decal on Arm X Alcove Lintel
    mountSurfaceDecal('mason_crest_decal', alcoveXLintel, matCrestDecal, [0.16, 0.09], {
        face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto'
    });

    // Standard Modular 2m Snap Sockets + Corner Arm Snap + Wall Mount
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_front', animGroup, [0, 0, 1.0], [0, 0, 0], { accepts: ['modular_wall'] });
    addSocket('wall_mount', animGroup, [0.24, 1.42, -0.59], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    // Dual L-Shape Analytical Colliders (keeps interior corner courtyard walkable)
    addAutoCollider([cornerPier, armXMain], { name: 'col_wall_arm_x', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider([cornerPier, armZMain], { name: 'col_wall_arm_z', type: 'box', parentNode: animGroup, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}