// Asset: modular_stone_wall_corner | Pack: dungeon_module | OpenPoly3D V1.0 Recipe
// Archetype: modular_2m_kit (2.000m x 2.000m L-corner, static_diorama, locked grid)
// Structure: Corner bastion pier with quoins + Back X-wing arched alcove + Left Z-wing embrasure + 3 top trims + optional corner brazier sconce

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
    affordances: ['modular_2m_snap', 'tiling_wall', 'corner_bastion', 'wall_mount'],
    sceneTags: ['dungeon', 'stone', 'wall', 'corner', 'modular', 'medieval', 'castle', 'architecture'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'crypt_slate', options: ['crypt_slate', 'sandstone_keep', 'mossy_ruin'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wallHeight: { type: 'number', group: 'proportion', default: 3.0, min: 2.6, max: 3.4, step: 0.2 },
        brickRows: { type: 'integer', group: 'proportion', default: 4, min: 3, max: 6, step: 1 },
        topTrimStyle: { type: 'select', group: 'structure', default: 'crenellated', options: ['crenellated', 'coping_flat', 'iron_spiked'] },
        hasCornerSconce: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Crypt Bastion Corner',
            values: { colorway: 'crypt_slate', accentColor: '', wallHeight: 3.0, brickRows: 4, topTrimStyle: 'crenellated', hasCornerSconce: true, nightMode: false }
        },
        compact_min: {
            label: 'Low Bare Stone Corner',
            values: { colorway: 'crypt_slate', accentColor: '', wallHeight: 2.6, brickRows: 3, topTrimStyle: 'coping_flat', hasCornerSconce: false, nightMode: false }
        },
        grand_max: {
            label: 'Tall Sandstone Keep Corner',
            values: { colorway: 'sandstone_keep', accentColor: '', wallHeight: 3.4, brickRows: 6, topTrimStyle: 'crenellated', hasCornerSconce: true, nightMode: false }
        },
        night_or_state: {
            label: 'Lit Iron-Spiked Night',
            values: { colorway: 'crypt_slate', accentColor: '#FF9E2C', wallHeight: 3.0, brickRows: 5, topTrimStyle: 'iron_spiked', hasCornerSconce: true, nightMode: true }
        },
        alt_silhouette: {
            label: 'Mossy Ruin Spiked Corner',
            values: { colorway: 'mossy_ruin', accentColor: '#3FB950', wallHeight: 3.2, brickRows: 4, topTrimStyle: 'iron_spiked', hasCornerSconce: false, nightMode: false }
        }
    },
    relatedAssets: ['modular_stone_wall_straight', 'modular_stone_arch_gate', 'modular_dungeon_floor_tile', 'dungeon_iron_brazier'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile, makeMat, makeMesh, makeStrutBetween,
        makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile, makeFaceted,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['crypt_slate', 'sandstone_keep', 'mossy_ruin'], 'crypt_slate');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wallHeight = clamp(options.wallHeight, 2.6, 3.4, 3.0);
    const brickRows = clampInt(options.brickRows, 3, 6, 4);
    const topTrimStyle = pick(options.topTrimStyle, ['crenellated', 'coping_flat', 'iron_spiked'], 'crenellated');
    const hasCornerSconce = options.hasCornerSconce !== undefined ? Boolean(options.hasCornerSconce) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, wallHeight, brickRows, topTrimStyle, hasCornerSconce, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: 'modular_2m_kit',
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        crypt_slate: { stone: '#767E8A', trim: '#545C68', darkStone: '#434A54', iron: '#353B45', brass: '#C89B48', flame: '#FF9E2C', crestBg: '#3D444F' },
        sandstone_keep: { stone: '#C2A67D', trim: '#967B56', darkStone: '#735D40', iron: '#3A3E46', brass: '#D4A24C', flame: '#FF9E2C', crestBg: '#6B553A' },
        mossy_ruin: { stone: '#68756C', trim: '#4B5950', darkStone: '#38453D', iron: '#2F363D', brass: '#B6944C', flame: '#3FB950', crestBg: '#324037' }
    };
    const pal = PALETTES[colorway] || PALETTES.crypt_slate;
    const flameHex = resolveHex(accentColor, pal.flame);
    const smooth = clamp(roleProfile.smoothness, 2.2, 2.65, 2.45);
    const bevelSeg = clampInt(roleProfile.bevelSegments, 1, 2, 2);

    const L = strictLayout({
        gridSize: 2.0,
        wallH: wallHeight,
        wallD: 0.34,
        dadoH: 0.44,
        corniceH: 0.22,
        pierW: 0.44,
        pierShaftW: 0.40,
        pierCapW: 0.432,
        pierCenter: -0.78,
        wingLen: 1.56,
        wingCenter: 0.22,
        wingAxisCenter: -0.81,
        dadoD: 0.376,
        corniceD: 0.372,
        merlonH: 0.34,
        aoMaxY: wallHeight + 0.38
    });

    const shaftH = L.wallH - L.dadoH - L.corniceH;
    const shaftMidY = L.dadoH + shaftH * 0.5;
    const corniceMidY = L.wallH - L.corniceH * 0.5;

    const matStone = makeMat('mat_corner_stone', 'stone_mineral', {
        color: pal.stone,
        roughness: 0.88,
        metalness: 0.02,
        weathering: roleProfile.weatheringPreset || 'subtle',
        aoYRange: [0, L.aoMaxY]
    });
    const matTrim = makeMat('mat_corner_trim', 'stone_mineral', {
        color: pal.trim,
        roughness: 0.84,
        metalness: 0.04,
        weathering: roleProfile.weatheringPreset || 'subtle',
        aoYRange: [0, L.aoMaxY]
    });
    const matDarkStone = makeMat('mat_corner_recess', 'stone_mineral', {
        color: pal.darkStone,
        roughness: 0.90,
        metalness: 0.02,
        aoYRange: [0, L.aoMaxY]
    });
    const matIron = makeMat('mat_corner_iron', 'metal_hardware', {
        color: pal.iron,
        roughness: 0.30,
        metalness: 0.56,
        hdrMetalness: 0.88
    });
    const matBrass = makeMat('mat_corner_brass', 'metal_hardware', {
        color: pal.brass,
        roughness: 0.26,
        metalness: 0.58,
        hdrMetalness: 0.90
    });
    const matFlame = makeMat('mat_corner_flame', 'emissive_core', {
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

    const matCrestDecal = makeCanvasDecal('mat_corner_crest_decal', (ctx, w, h) => {
        drawCivilizationMotif(ctx, w, h, 'medieval_heraldry', {
            bgColor: pal.crestBg,
            primaryColor: pal.brass,
            accentColor: pal.stone,
            transparentBg: true
        });
    }, { size: 256, roughness: 0.72, metalness: 0.12, alphaTest: 0.35, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.crypt_slate;
        const f = rHex(applied.accentColor, p.flame);
        if (matByName.mat_corner_stone) matByName.mat_corner_stone.color.set(p.stone);
        if (matByName.mat_corner_trim) matByName.mat_corner_trim.color.set(p.trim);
        if (matByName.mat_corner_recess) matByName.mat_corner_recess.color.set(p.darkStone);
        if (matByName.mat_corner_iron) matByName.mat_corner_iron.color.set(p.iron);
        if (matByName.mat_corner_brass) matByName.mat_corner_brass.color.set(p.brass);
        if (matByName.mat_corner_flame) {
            matByName.mat_corner_flame.color.set(f);
            setDayEmissive(matByName.mat_corner_flame, f, 0.32);
            setNightEmissive(matByName.mat_corner_flame, f, 1.6);
        }
    });

    // 1. Primary Structure: Corner Bastion Pier (exact [-1.000, -0.560] in X and Z)
    const pierPlinth = markNamedPart(makeMesh(
        'corner_pier_plinth',
        makeRoundedBox(L.pierW, L.dadoH, L.pierW, 0.014, { segments: 1, smoothness: smooth, flatAxes: ['x', 'z'] }),
        matTrim
    ));
    pierPlinth.position.set(L.pierCenter, L.dadoH * 0.5, L.pierCenter);
    animGroup.add(pierPlinth);

    const pierShaft = markNamedPart(makeMesh(
        'corner_pier_shaft',
        bakeConvexEdgeHighlight(makeRoundedBox(L.pierShaftW, shaftH, L.pierShaftW, 0.016, bevelSeg, smooth)),
        matStone
    ));
    pierShaft.position.set(L.pierCenter, shaftMidY, L.pierCenter);
    animGroup.add(pierShaft);

    const pierCapital = markNamedPart(makeMesh(
        'corner_pier_capital',
        bakeConvexEdgeHighlight(makeRoundedBox(L.pierCapW, L.corniceH, L.pierCapW, 0.016, bevelSeg, smooth)),
        matTrim
    ));
    pierCapital.position.set(L.pierCenter, corniceMidY, L.pierCenter);
    animGroup.add(pierCapital);

    // 2. Primary Structure: Back Wall Wing (+X from corner pier to exact x = +1.000)
    const backDado = markNamedPart(makeMesh(
        'back_wing_dado',
        makeRoundedBox(L.wingLen, L.dadoH, L.dadoD, 0.012, { segments: 1, smoothness: smooth, flatAxes: ['x'] }),
        matTrim
    ));
    backDado.position.set(L.wingCenter, L.dadoH * 0.5, L.wingAxisCenter);
    animGroup.add(backDado);

    const backShaft = markNamedPart(makeMesh(
        'back_wing_shaft',
        makeRoundedBox(L.wingLen, shaftH, L.wallD, 0.010, { segments: 1, smoothness: smooth, flatAxes: ['x'] }),
        matStone
    ));
    backShaft.position.set(L.wingCenter, shaftMidY, L.wingAxisCenter);
    animGroup.add(backShaft);

    const backCornice = markNamedPart(makeMesh(
        'back_wing_cornice',
        makeRoundedBox(L.wingLen, L.corniceH, L.corniceD, 0.014, { segments: 1, smoothness: smooth, flatAxes: ['x'] }),
        matTrim
    ));
    backCornice.position.set(L.wingCenter, corniceMidY, L.wingAxisCenter);
    animGroup.add(backCornice);

    // 3. Primary Structure: Left Wall Wing (+Z from corner pier to exact z = +1.000)
    const leftDado = markNamedPart(makeMesh(
        'left_wing_dado',
        makeRoundedBox(L.dadoD, L.dadoH, L.wingLen, 0.012, { segments: 1, smoothness: smooth, flatAxes: ['z'] }),
        matTrim
    ));
    leftDado.position.set(L.wingAxisCenter, L.dadoH * 0.5, L.wingCenter);
    animGroup.add(leftDado);

    const leftShaft = markNamedPart(makeMesh(
        'left_wing_shaft',
        makeRoundedBox(L.wallD, shaftH, L.wingLen, 0.010, { segments: 1, smoothness: smooth, flatAxes: ['z'] }),
        matStone
    ));
    leftShaft.position.set(L.wingAxisCenter, shaftMidY, L.wingCenter);
    animGroup.add(leftShaft);

    const leftCornice = markNamedPart(makeMesh(
        'left_wing_cornice',
        makeRoundedBox(L.corniceD, L.corniceH, L.wingLen, 0.014, { segments: 1, smoothness: smooth, flatAxes: ['z'] }),
        matTrim
    ));
    leftCornice.position.set(L.wingAxisCenter, corniceMidY, L.wingCenter);
    animGroup.add(leftCornice);

    // 4. Secondary Architectural Features: Back Wing Recessed Arched Alcove + Heraldic Crest
    const alcoveH = Math.min(1.52, shaftH - 0.36);
    const alcoveY = L.dadoH + 0.18 + alcoveH * 0.5;
    const alcoveInnerZ = L.wingAxisCenter + L.wallD * 0.5;
    const backAlcove = markNamedPart(makeMesh(
        'back_wing_alcove',
        makeRecessedPanel(0.76, alcoveH, 0.09, 0.095, 0.064, 0.010, { face: '+z' }),
        matDarkStone
    ));
    backAlcove.position.set(L.wingCenter, alcoveY, alcoveInnerZ + 0.045);
    animGroup.add(backAlcove);

    const alcoveSill = makeMesh(
        'back_alcove_sill',
        bakeConvexEdgeHighlight(makeRoundedBox(0.84, 0.075, 0.13, 0.012, 1, smooth)),
        matTrim
    );
    alcoveSill.position.set(L.wingCenter, alcoveY - alcoveH * 0.5 - 0.038, alcoveInnerZ + 0.055);
    animGroup.add(alcoveSill);

    const keystoneGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        [[-0.095, 0.11], [0.095, 0.11], [0.065, -0.09], [-0.065, -0.09]],
        0.125,
        0.010,
        { axis: 'z', cornerRadius: 0.010 }
    ));
    const alcoveKeystone = markNamedPart(makeMesh('back_alcove_keystone', keystoneGeo, matTrim));
    alcoveKeystone.position.set(L.wingCenter, alcoveY + alcoveH * 0.5 + 0.02, alcoveInnerZ + 0.055);
    animGroup.add(alcoveKeystone);
    keystoneGeo.dispose();

    const crestPlaque = makeMesh(
        'back_alcove_plaque',
        makeRoundedBox(0.36, 0.42, 0.028, 0.008, 1, 2.5),
        matTrim
    );
    crestPlaque.position.set(L.wingCenter, alcoveY + 0.06, alcoveInnerZ + 0.036);
    animGroup.add(crestPlaque);
    mountSurfaceDecal('back_alcove_crest', crestPlaque, matCrestDecal, [0.30, 0.34], {
        face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto'
    });

    // 5. Secondary Architectural Features: Left Wing Recessed Iron-Barred Embrasure
    const embrasureH = Math.min(1.26, shaftH - 0.48);
    const embrasureY = L.dadoH + 0.32 + embrasureH * 0.5;
    const leftInnerX = L.wingAxisCenter + L.wallD * 0.5;
    const leftEmbrasure = markNamedPart(makeMesh(
        'left_wing_embrasure',
        makeRecessedPanel(0.09, embrasureH, 0.62, 0.09, 0.064, 0.010, { face: '+x' }),
        matDarkStone
    ));
    leftEmbrasure.position.set(leftInnerX + 0.045, embrasureY, L.wingCenter);
    animGroup.add(leftEmbrasure);

    const embLintel = makeMesh(
        'left_embrasure_lintel',
        bakeConvexEdgeHighlight(makeRoundedBox(0.13, 0.10, 0.72, 0.012, 1, smooth)),
        matTrim
    );
    embLintel.position.set(leftInnerX + 0.055, embrasureY + embrasureH * 0.5 + 0.05, L.wingCenter);
    animGroup.add(embLintel);

    const embSill = makeMesh(
        'left_embrasure_sill',
        bakeConvexEdgeHighlight(makeRoundedBox(0.13, 0.075, 0.70, 0.012, 1, smooth)),
        matTrim
    );
    embSill.position.set(leftInnerX + 0.055, embrasureY - embrasureH * 0.5 - 0.038, L.wingCenter);
    animGroup.add(embSill);

    const barGeo = new THREE.CylinderGeometry(0.014, 0.014, embrasureH - 0.14, 8);
    for (const [bi, bz] of [[1, -0.14], [2, 0.0], [3, 0.14]]) {
        const bar = makeMesh(`left_embrasure_bar_${bi}`, barGeo, matIron);
        bar.position.set(leftInnerX + 0.058, embrasureY, L.wingCenter + bz);
        animGroup.add(bar);
    }
    barGeo.dispose();

    const crossBar = makeMesh('left_embrasure_crossbar', makeRoundedBox(0.024, 0.028, 0.46, 0.004, 1, 2.5), matIron);
    crossBar.position.set(leftInnerX + 0.062, embrasureY, L.wingCenter);
    animGroup.add(crossBar);

    // 6. Inner Elbow Pilaster & Exterior Buttress Ribs (Back-3/4 + Courtyard Silhouette)
    const elbowCol = markNamedPart(makeMesh(
        'inner_elbow_pilaster',
        bakeConvexEdgeHighlight(makeRoundedBox(0.16, shaftH + 0.04, 0.16, 0.022, 1, smooth)),
        matTrim
    ));
    elbowCol.position.set(-0.58, shaftMidY, -0.58);
    elbowCol.rotation.y = Math.PI * 0.25;
    animGroup.add(elbowCol);

    const elbowBandGeo = makeRoundedBox(0.185, 0.055, 0.185, 0.012, 1, 2.5);
    for (const [ri, ry] of [[1, L.dadoH + 0.22], [2, L.wallH - L.corniceH - 0.22]]) {
        const band = makeMesh(`inner_elbow_band_${ri}`, elbowBandGeo, matIron);
        band.position.set(-0.58, ry, -0.58);
        band.rotation.y = Math.PI * 0.25;
        animGroup.add(band);
    }
    elbowBandGeo.dispose();

    const buttressH = shaftH * 0.62;
    const buttressGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18, buttressH, 0.036, 0.008, { segments: 1, smoothness: 2.5, taper: 0.72 }));
    const backButtress = makeMesh('exterior_buttress_back', buttressGeo, matTrim);
    backButtress.position.set(L.wingCenter, L.dadoH + buttressH * 0.5, L.wingAxisCenter - L.wallD * 0.5 - 0.012);
    animGroup.add(backButtress);

    const leftButtress = makeMesh('exterior_buttress_left', buttressGeo, matTrim);
    leftButtress.position.set(L.wingAxisCenter - L.wallD * 0.5 - 0.012, L.dadoH + buttressH * 0.5, L.wingCenter);
    leftButtress.rotation.y = Math.PI * 0.5;
    animGroup.add(leftButtress);
    buttressGeo.dispose();

    // 7. Outer Corner Quoin Stones (Strictly inside [-0.996, +0.996] for Zero Overhang)
    const quoinCount = Math.max(4, brickRows);
    const quoinStepY = shaftH / (quoinCount + 0.6);
    const quoinGeoX = bakeConvexEdgeHighlight(makeRoundedBox(0.22, quoinStepY * 0.62, 0.022, 0.006, 1, 2.5));
    const quoinGeoZ = bakeConvexEdgeHighlight(makeRoundedBox(0.022, quoinStepY * 0.62, 0.22, 0.006, 1, 2.5));
    for (let qi = 0; qi < quoinCount; qi++) {
        const qy = L.dadoH + quoinStepY * (qi + 0.8);
        const altShift = (qi % 2 === 0) ? 0.03 : -0.03;
        const qBack = makeMesh(`corner_quoin_back_${qi + 1}`, quoinGeoX, matTrim);
        qBack.position.set(L.pierCenter + altShift, qy, L.pierCenter - L.pierShaftW * 0.5 - 0.006);
        animGroup.add(qBack);

        const qLeft = makeMesh(`corner_quoin_left_${qi + 1}`, quoinGeoZ, matTrim);
        qLeft.position.set(L.pierCenter - L.pierShaftW * 0.5 - 0.006, qy, L.pierCenter - altShift);
        animGroup.add(qLeft);
    }
    quoinGeoX.dispose();
    quoinGeoZ.dispose();

    // 8. Deterministic Anti-Tiling Ashlar Stone Relief (Driven by brickRows + seed, inboard of mating seams)
    const ashlarGeoX = makeRoundedBox(0.26, 0.13, 0.022, 0.007, 1, 2.4);
    const ashlarGeoZ = makeRoundedBox(0.022, 0.13, 0.26, 0.007, 1, 2.4);
    const rowSpan = shaftH - 0.26;
    for (let r = 0; r < brickRows; r++) {
        const ry = L.dadoH + 0.16 + (rowSpan * (r + 0.5)) / brickRows;
        const microTilt = (rand() - 0.5) * 0.04;
        const isEven = r % 2 === 0;

        const bxIn = isEven ? -0.34 : 0.72;
        const aBackIn = makeMesh(`ashlar_back_in_${r + 1}`, ashlarGeoX, matTrim);
        aBackIn.position.set(bxIn, ry, L.wingAxisCenter + L.wallD * 0.5 + 0.006);
        aBackIn.rotation.z = microTilt;
        animGroup.add(aBackIn);

        const bxOut = isEven ? 0.58 : -0.22;
        const aBackOut = makeMesh(`ashlar_back_out_${r + 1}`, ashlarGeoX, matTrim);
        aBackOut.position.set(bxOut, ry, L.wingAxisCenter - L.wallD * 0.5 - 0.006);
        aBackOut.rotation.z = -microTilt;
        animGroup.add(aBackOut);

        const lzIn = isEven ? 0.74 : -0.32;
        const aLeftIn = makeMesh(`ashlar_left_in_${r + 1}`, ashlarGeoZ, matTrim);
        aLeftIn.position.set(L.wingAxisCenter + L.wallD * 0.5 + 0.006, ry, lzIn);
        aLeftIn.rotation.x = microTilt;
        animGroup.add(aLeftIn);

        const lzOut = isEven ? -0.20 : 0.58;
        const aLeftOut = makeMesh(`ashlar_left_out_${r + 1}`, ashlarGeoZ, matTrim);
        aLeftOut.position.set(L.wingAxisCenter - L.wallD * 0.5 - 0.006, ry, lzOut);
        aLeftOut.rotation.x = -microTilt;
        animGroup.add(aLeftOut);
    }
    ashlarGeoX.dispose();
    ashlarGeoZ.dispose();

    // 9. Structure Knob: Top Trim Style (crenellated | coping_flat | iron_spiked)
    if (topTrimStyle === 'crenellated') {
        const pierMerlon = markNamedPart(makeMesh(
            'battlement_pier_merlon',
            bakeConvexEdgeHighlight(makeRoundedBox(0.38, L.merlonH, 0.38, 0.014, 1, smooth)),
            matStone
        ));
        pierMerlon.position.set(L.pierCenter, L.wallH + L.merlonH * 0.5, L.pierCenter);
        animGroup.add(pierMerlon);

        const pierMerlonCap = makeMesh(
            'battlement_pier_cap',
            bakeConvexEdgeHighlight(makeRoundedBox(0.41, 0.065, 0.41, 0.012, 1, smooth)),
            matTrim
        );
        pierMerlonCap.position.set(L.pierCenter, L.wallH + L.merlonH + 0.032, L.pierCenter);
        animGroup.add(pierMerlonCap);

        const merlonGeoX = bakeConvexEdgeHighlight(makeRoundedBox(0.44, L.merlonH, 0.28, 0.012, 1, smooth));
        const merlonCapX = bakeConvexEdgeHighlight(makeRoundedBox(0.48, 0.055, 0.32, 0.010, 1, smooth));
        for (const [mi, mx] of [[1, -0.14], [2, 0.56]]) {
            const m = makeMesh(`battlement_back_merlon_${mi}`, merlonGeoX, matStone);
            m.position.set(mx, L.wallH + L.merlonH * 0.5, L.wingAxisCenter);
            const c = makeMesh(`battlement_back_cap_${mi}`, merlonCapX, matTrim);
            c.position.set(mx, L.wallH + L.merlonH + 0.027, L.wingAxisCenter);
            animGroup.add(m, c);
        }
        merlonGeoX.dispose();
        merlonCapX.dispose();

        const merlonGeoZ = bakeConvexEdgeHighlight(makeRoundedBox(0.28, L.merlonH, 0.44, 0.012, 1, smooth));
        const merlonCapZ = bakeConvexEdgeHighlight(makeRoundedBox(0.32, 0.055, 0.48, 0.010, 1, smooth));
        for (const [mi, mz] of [[1, -0.14], [2, 0.56]]) {
            const m = makeMesh(`battlement_left_merlon_${mi}`, merlonGeoZ, matStone);
            m.position.set(L.wingAxisCenter, L.wallH + L.merlonH * 0.5, mz);
            const c = makeMesh(`battlement_left_cap_${mi}`, merlonCapZ, matTrim);
            c.position.set(L.wingAxisCenter, L.wallH + L.merlonH + 0.027, mz);
            animGroup.add(m, c);
        }
        merlonGeoZ.dispose();
        merlonCapZ.dispose();
    } else if (topTrimStyle === 'coping_flat') {
        const finialGeo = makeLatheProfile([[0, 0], [0.18, 0], [0.16, 0.06], [0.06, 0.20], [0, 0.26]], 4);
        const pierFinial = markNamedPart(makeMesh('coping_pier_finial', makeFaceted(finialGeo), matTrim));
        pierFinial.position.set(L.pierCenter, L.wallH, L.pierCenter);
        pierFinial.rotation.y = Math.PI * 0.25;
        animGroup.add(pierFinial);
        finialGeo.dispose();

        const backCoping = markNamedPart(makeMesh(
            'coping_back_slab',
            makeRoundedBox(L.wingLen - 0.012, 0.11, 0.31, 0.014, { segments: 1, smoothness: smooth, taper: 0.78 }),
            matTrim
        ));
        backCoping.position.set(L.wingCenter, L.wallH + 0.055, L.wingAxisCenter);
        animGroup.add(backCoping);

        const leftCoping = markNamedPart(makeMesh(
            'coping_left_slab',
            makeRoundedBox(0.31, 0.11, L.wingLen - 0.012, 0.014, { segments: 1, smoothness: smooth, taper: 0.78 }),
            matTrim
        ));
        leftCoping.position.set(L.wingAxisCenter, L.wallH + 0.055, L.wingCenter);
        animGroup.add(leftCoping);
    } else {
        const pierOrbBase = markNamedPart(makeMesh(
            'spiked_pier_cap',
            bakeConvexEdgeHighlight(makeRoundedBox(0.34, 0.09, 0.34, 0.012, 1, smooth)),
            matIron
        ));
        pierOrbBase.position.set(L.pierCenter, L.wallH + 0.045, L.pierCenter);
        animGroup.add(pierOrbBase);

        const pierSpikeGeo = makeLatheProfile([[0, 0], [0.045, 0], [0.025, 0.14], [0, 0.32]], 6);
        const pierSpike = makeMesh('spiked_pier_finial', makeFaceted(pierSpikeGeo), matIron);
        pierSpike.position.set(L.pierCenter, L.wallH + 0.08, L.pierCenter);
        animGroup.add(pierSpike);
        pierSpikeGeo.dispose();

        const backRail = markNamedPart(makeMesh('spiked_rail_back', makeRoundedBox(L.wingLen - 0.02, 0.048, 0.056, 0.008, 1, 2.5), matIron));
        backRail.position.set(L.wingCenter, L.wallH + 0.04, L.wingAxisCenter);
        animGroup.add(backRail);

        const leftRail = markNamedPart(makeMesh('spiked_rail_left', makeRoundedBox(0.056, 0.048, L.wingLen - 0.02, 0.008, 1, 2.5), matIron));
        leftRail.position.set(L.wingAxisCenter, L.wallH + 0.04, L.wingCenter);
        animGroup.add(leftRail);

        const spikeGeo = makeLatheProfile([[0, 0], [0.022, 0], [0.014, 0.14], [0, 0.25]], 6);
        const spikePositions = [-0.36, -0.08, 0.20, 0.48, 0.76];
        for (let si = 0; si < spikePositions.length; si++) {
            const sb = makeMesh(`spiked_pike_back_${si + 1}`, spikeGeo, matIron);
            sb.position.set(spikePositions[si], L.wallH + 0.055, L.wingAxisCenter);
            const sl = makeMesh(`spiked_pike_left_${si + 1}`, spikeGeo, matIron);
            sl.position.set(L.wingAxisCenter, L.wallH + 0.055, spikePositions[si]);
            animGroup.add(sb, sl);
        }
        spikeGeo.dispose();
    }

    // 10. Structure Knob: Corner Brazier Torch Sconce (Inner Elbow Focal Accent)
    if (hasCornerSconce) {
        const sconceY = Math.min(L.wallH - L.corniceH - 0.46, 1.92);
        const sconcePlate = markNamedPart(makeMesh(
            'sconce_wall_plate',
            bakeConvexEdgeHighlight(makeRoundedBox(0.14, 0.24, 0.036, 0.010, 1, 2.5)),
            matIron
        ));
        sconcePlate.position.set(-0.51, sconceY, -0.51);
        sconcePlate.rotation.y = Math.PI * 0.25;
        animGroup.add(sconcePlate);

        const armPtA = [-0.52, sconceY - 0.05, -0.52];
        const armPtB = [-0.34, sconceY + 0.06, -0.34];
        makeStrutBetween('sconce_support_arm', armPtA, armPtB, [0.020, 0.016], matIron, { embed: 0.02, radialSeg: 8, parent: animGroup });

        const bracePtA = [-0.52, sconceY - 0.14, -0.52];
        const bracePtB = [-0.40, sconceY + 0.01, -0.40];
        makeStrutBetween('sconce_lower_brace', bracePtA, bracePtB, [0.014, 0.012], matIron, { embed: 0.02, radialSeg: 6, parent: animGroup });

        const cupGeo = makeLatheProfile([[0, 0], [0.055, 0.01], [0.095, 0.09], [0.108, 0.14], [0.088, 0.14], [0.072, 0.04], [0, 0.03]], 10);
        const brazierCup = markNamedPart(makeMesh('sconce_brazier_cup', cupGeo, matIron));
        brazierCup.position.set(-0.34, sconceY + 0.04, -0.34);
        animGroup.add(brazierCup);
        cupGeo.dispose();

        const rimGeo = new THREE.TorusGeometry(0.102, 0.012, 6, 12);
        const brazierRim = makeMesh('sconce_brass_rim', rimGeo, matBrass);
        brazierRim.position.set(-0.34, sconceY + 0.175, -0.34);
        brazierRim.rotation.x = Math.PI * 0.5;
        animGroup.add(brazierRim);
        rimGeo.dispose();

        const flameCore = markNamedPart(makeMesh(
            'sconce_flame_core',
            makeFaceted(new THREE.OctahedronGeometry(0.068, 0)),
            matFlame,
            false
        ));
        flameCore.position.set(-0.34, sconceY + 0.24, -0.34);
        flameCore.scale.set(0.85, 1.35, 0.85);
        animGroup.add(flameCore);
    }

    // 11. Sockets & L-Shaped Analytical Colliders
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('wall_mount', animGroup, [L.wingCenter, alcoveY, alcoveInnerZ + 0.08], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addAutoCollider([pierPlinth, pierShaft, pierCapital, backDado, backShaft, backCornice], {
        name: 'col_wall_back_wing', type: 'box', parentNode: animGroup, layer: 'architecture'
    });
    addAutoCollider([leftDado, leftShaft, leftCornice], {
        name: 'col_wall_left_wing', type: 'box', parentNode: animGroup, layer: 'architecture'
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