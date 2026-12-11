// Asset: modular_brick_wall_corner | Pack: modular_building_kit | OpenPoly3D V1.0 Recipe
// Blueprint: 2.000m grid-locked 90-deg brick corner (Wing A +X/-X, Corner Quoin Pier, Wing B -Z)
// Features: 3-tier facade (dado/alcoves/topTrimStyle), downspout, interior conduit, street plaque & corner lantern

export const meta = {
    id: 'modular_brick_wall_corner',
    name: 'Modular Brick Wall Corner',
    pack: 'modular_building_kit',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    uvLayout: 'tiling',
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'tiling_wall', 'corner_junction'],
    sceneTags: ['modular', 'brick', 'wall', 'corner', 'urban', 'building'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'red_terracotta', options: ['red_terracotta', 'aged_ochre', 'industrial_slate'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wallHeight: { type: 'number', group: 'proportion', default: 3.0, min: 2.6, max: 3.4, step: 0.2 },
        brickReliefRows: { type: 'number', group: 'structure', default: 4, min: 2, max: 6, step: 1 },
        topTrimStyle: { type: 'select', group: 'structure', default: 'cornice', options: ['cornice', 'parapet', 'crenellated'] },
        hasStreetLantern: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Terracotta Street Corner',
            values: { colorway: 'red_terracotta', accentColor: '', wallHeight: 3.0, brickReliefRows: 4, topTrimStyle: 'cornice', hasStreetLantern: true, nightMode: false }
        },
        compact_min: {
            label: 'Low Bare Brick Corner',
            values: { colorway: 'red_terracotta', accentColor: '', wallHeight: 2.6, brickReliefRows: 2, topTrimStyle: 'parapet', hasStreetLantern: false, nightMode: false }
        },
        grand_max: {
            label: 'Tall Ochre Crenellated Corner',
            values: { colorway: 'aged_ochre', accentColor: '', wallHeight: 3.4, brickReliefRows: 6, topTrimStyle: 'crenellated', hasStreetLantern: true, nightMode: false }
        },
        night_or_state: {
            label: 'Lantern-Lit Brick Corner',
            values: { colorway: 'red_terracotta', accentColor: '#FF9E2C', wallHeight: 3.0, brickReliefRows: 5, topTrimStyle: 'cornice', hasStreetLantern: true, nightMode: true }
        },
        alt_silhouette: {
            label: 'Slate Industrial Corner',
            values: { colorway: 'industrial_slate', accentColor: '#00E5FF', wallHeight: 3.2, brickReliefRows: 3, topTrimStyle: 'crenellated', hasStreetLantern: false, nightMode: false }
        }
    },
    relatedAssets: [
        'modular_brick_wall_straight',
        'modular_brick_wall_window',
        'modular_brick_arch_doorway',
        'modular_brick_pillar_end'
    ],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile, makeMat, makeMesh, makeGroup,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['red_terracotta', 'aged_ochre', 'industrial_slate'], 'red_terracotta');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wallHeight = clamp(options.wallHeight, 2.6, 3.4, 3.0);
    const brickReliefRows = clampInt(options.brickReliefRows, 2, 6, 4);
    const topTrimStyle = pick(options.topTrimStyle, ['cornice', 'parapet', 'crenellated'], 'cornice');
    const hasStreetLantern = options.hasStreetLantern !== undefined ? Boolean(options.hasStreetLantern) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, wallHeight, brickReliefRows, topTrimStyle, hasStreetLantern, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        red_terracotta: {
            brick: '#A64B3C',
            brickAlt: '#7E352A',
            trim: '#C8B9A6',
            iron: '#343B44',
            copper: '#B87B4B',
            plaqueBg: '#23384D',
            plaqueInk: '#F5EFE2',
            lantern: '#FF9E2C'
        },
        aged_ochre: {
            brick: '#B88450',
            brickAlt: '#8E6238',
            trim: '#D5C7AE',
            iron: '#3A3E46',
            copper: '#C6944E',
            plaqueBg: '#3D2E22',
            plaqueInk: '#F7EEDB',
            lantern: '#FF9E2C'
        },
        industrial_slate: {
            brick: '#5B626E',
            brickAlt: '#424852',
            trim: '#8A93A0',
            iron: '#2B3038',
            copper: '#8C9AA8',
            plaqueBg: '#1F2933',
            plaqueInk: '#E4F0F6',
            lantern: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.red_terracotta;
    const lanternHex = resolveHex(accentColor, pal.lantern);

    const smooth = clamp(roleProfile.smoothness, 2.2, 2.65, 2.45);
    const trimH = topTrimStyle === 'crenellated' ? 0.16 : (topTrimStyle === 'parapet' ? 0.18 : 0.22);
    const dadoH = 0.44;
    const pierCX = 0.806;
    const pierW = 0.36;
    const pierD = 0.36;
    const pierLeftX = pierCX - pierW * 0.5;
    const wingAW = pierLeftX - (-1.0);
    const wingBL = 1.0 - pierD * 0.5;
    const bodyH = wallHeight - dadoH - trimH;

    const L = strictLayout({
        wallW: 2.0,
        wallH: wallHeight,
        wallD: 0.34,
        dadoH,
        trimH,
        bodyH,
        pierCX,
        pierW,
        pierD,
        pierLeftX,
        wingAW,
        wingACX: -1.0 + wingAW * 0.5,
        wingBL,
        wingBCZ: -1.0 + wingBL * 0.5,
        rPipe: 0.032,
        rLantern: 0.095,
        brickReliefRows,
        hasStreetLantern
    });

    const matBrick = makeMat('mat_brick_primary', 'stone_mineral', {
        color: pal.brick,
        roughness: 0.88,
        metalness: 0.02,
        microKind: 'stone',
        weathering: 'subtle',
        aoYRange: [0, L.wallH]
    });
    const matBrickAlt = makeMat('mat_brick_accent', 'stone_mineral', {
        color: pal.brickAlt,
        roughness: 0.85,
        metalness: 0.03,
        microKind: 'stone',
        weathering: 'subtle',
        aoYRange: [0, L.wallH]
    });
    const matTrim = makeMat('mat_limestone_trim', 'stone_mineral', {
        color: pal.trim,
        roughness: 0.82,
        metalness: 0.03,
        microKind: 'stone',
        weathering: 'subtle',
        aoYRange: [0, L.wallH]
    });
    const matIron = makeMat('mat_iron_hardware', 'metal_hardware', {
        color: pal.iron,
        roughness: 0.32,
        metalness: 0.56,
        hdrMetalness: 0.88
    });
    const matCopper = makeMat('mat_copper_pipe', 'metal_hardware', {
        color: pal.copper,
        roughness: 0.26,
        metalness: 0.58,
        hdrMetalness: 0.90
    });
    const matGlass = makeMat('mat_lantern_glass', 'glass_clear', {
        color: '#D8EEFA',
        roughness: 0.12,
        metalness: 0.12,
        transparent: true,
        opacity: 0.42,
        depthWrite: false
    });
    const matLanternCore = makeMat('mat_lantern_core', 'emissive_core', {
        color: lanternHex,
        roughness: 0.14,
        metalness: 0.05,
        emissive: lanternHex,
        emissiveIntensity: nightMode ? 1.65 : 0.30,
        dayEmissive: lanternHex,
        dayEmissiveIntensity: 0.30,
        nightEmissive: lanternHex,
        nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    const matPlaqueDecal = makeCanvasDecal('mat_street_plaque_decal', (ctx, w, h) => {
        ctx.fillStyle = pal.plaqueBg;
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = pal.plaqueInk;
        ctx.lineWidth = 6;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = pal.plaqueInk;
        ctx.font = 'bold 34px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('BRICK LANE', w * 0.5, h * 0.40, w - 42);
        ctx.font = 'bold 20px monospace';
        ctx.fillText('CORNER · 04', w * 0.5, h * 0.72, w - 48);
    }, { width: 256, height: 128, roughness: 0.42, metalness: 0.08 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.red_terracotta;
        const lHex = rHex(applied.accentColor, p.lantern);
        if (matByName.mat_brick_primary) matByName.mat_brick_primary.color.set(p.brick);
        if (matByName.mat_brick_accent) matByName.mat_brick_accent.color.set(p.brickAlt);
        if (matByName.mat_limestone_trim) matByName.mat_limestone_trim.color.set(p.trim);
        if (matByName.mat_iron_hardware) matByName.mat_iron_hardware.color.set(p.iron);
        if (matByName.mat_copper_pipe) matByName.mat_copper_pipe.color.set(p.copper);
        if (matByName.mat_lantern_core) {
            matByName.mat_lantern_core.color.set(lHex);
            setDayEmissive(matByName.mat_lantern_core, lHex, 0.30);
            setNightEmissive(matByName.mat_lantern_core, lHex, 1.65);
        }
    });

    const wingAGroup = makeGroup('wing_a_group');
    const wingBGroup = makeGroup('wing_b_group');
    animGroup.add(wingAGroup, wingBGroup);

    // 1. Primary Structural Masonry (Wing A flat at x=-1.000, Corner Pier, Wing B flat at z=-1.000)
    const bodyCY = L.dadoH + L.bodyH * 0.5;
    const wingABody = markNamedPart(makeMesh(
        'wall_wing_a_body',
        makeRoundedBox(L.wingAW, L.bodyH, L.wallD, 0.010, { segments: 1, smoothness: smooth, flatAxes: ['x'] }),
        matBrick
    ));
    wingABody.position.set(L.wingACX, bodyCY, 0);
    wingAGroup.add(wingABody);

    const cornerPier = markNamedPart(makeMesh(
        'corner_pier_core',
        makeRoundedBox(L.pierW, L.bodyH, L.pierD, 0.012, { segments: 1, smoothness: smooth }),
        matBrick
    ));
    cornerPier.position.set(L.pierCX, bodyCY, 0);
    wingAGroup.add(cornerPier);

    const wingBBody = markNamedPart(makeMesh(
        'wall_wing_b_body',
        makeRoundedBox(L.wallD, L.bodyH, L.wingBL, 0.010, { segments: 1, smoothness: smooth, flatAxes: ['z'] }),
        matBrick
    ));
    wingBBody.position.set(L.pierCX, bodyCY, L.wingBCZ);
    wingBGroup.add(wingBBody);

    // 2. Dado Plinth Base (continuous world-height AO, zero overlap at corner seam)
    const dadoPierW = 0.384;
    const dadoPierD = 0.384;
    const dadoPierLeftX = L.pierCX - dadoPierW * 0.5;
    const dadoWingAW = dadoPierLeftX - (-1.0);
    const dadoWingBL = 1.0 - dadoPierD * 0.5;

    const cornerDado = markNamedPart(makeMesh(
        'corner_pier_dado',
        bakeConvexEdgeHighlight(makeRoundedBox(dadoPierW, L.dadoH, dadoPierD, 0.012, { segments: 1, smoothness: smooth })),
        matTrim
    ));
    cornerDado.position.set(L.pierCX, L.dadoH * 0.5, 0);
    wingAGroup.add(cornerDado);

    const wingADado = markNamedPart(makeMesh(
        'wall_wing_a_dado',
        makeRoundedBox(dadoWingAW, L.dadoH, L.wallD + 0.032, 0.012, { segments: 1, smoothness: smooth, flatAxes: ['x'] }),
        matTrim
    ));
    wingADado.position.set(-1.0 + dadoWingAW * 0.5, L.dadoH * 0.5, 0);
    wingAGroup.add(wingADado);

    const wingBDado = markNamedPart(makeMesh(
        'wall_wing_b_dado',
        makeRoundedBox(L.wallD + 0.032, L.dadoH, dadoWingBL, 0.012, { segments: 1, smoothness: smooth, flatAxes: ['z'] }),
        matTrim
    ));
    wingBDado.position.set(L.pierCX, L.dadoH * 0.5, -1.0 + dadoWingBL * 0.5);
    wingBGroup.add(wingBDado);

    // 3. Recessed Exterior & Interior Architectural Brick Alcoves + Stone Drip Sills
    const alcoveH = L.bodyH * 0.58;
    const alcoveCY = L.dadoH + L.bodyH * 0.47;

    const wingAAlcove = markNamedPart(makeMesh(
        'wall_wing_a_alcove',
        makeRecessedPanel(1.06, alcoveH, 0.056, 0.075, 0.034, 0.008, { face: '+z' }),
        matBrickAlt
    ));
    wingAAlcove.position.set(L.wingACX - 0.02, alcoveCY, L.wallD * 0.5 + 0.022);
    wingAGroup.add(wingAAlcove);

    const wingASill = makeMesh(
        'wing_a_sill',
        bakeConvexEdgeHighlight(makeRoundedBox(1.12, 0.068, 0.078, 0.008, 1, smooth)),
        matTrim
    );
    wingASill.position.set(L.wingACX - 0.02, alcoveCY - alcoveH * 0.5 - 0.034, L.wallD * 0.5 + 0.032);
    wingAGroup.add(wingASill);

    const wingBAlcove = markNamedPart(makeMesh(
        'wall_wing_b_alcove',
        makeRecessedPanel(0.030, alcoveH, 0.52, 0.065, 0.016, 0.006, { face: '+x' }),
        matBrickAlt
    ));
    wingBAlcove.position.set(L.pierCX + L.wallD * 0.5 + 0.007, alcoveCY, L.wingBCZ - 0.02);
    wingBGroup.add(wingBAlcove);

    const wingBSill = makeMesh(
        'wing_b_sill',
        bakeConvexEdgeHighlight(makeRoundedBox(0.036, 0.064, 0.58, 0.008, 1, smooth)),
        matTrim
    );
    wingBSill.position.set(L.pierCX + L.wallD * 0.5 + 0.004, alcoveCY - alcoveH * 0.5 - 0.032, L.wingBCZ - 0.02);
    wingBGroup.add(wingBSill);

    const wingAInnerPanel = markNamedPart(makeMesh(
        'wall_wing_a_inner_panel',
        makeRecessedPanel(1.08, alcoveH * 0.88, 0.050, 0.070, 0.030, 0.008, { face: '-z' }),
        matBrickAlt
    ));
    wingAInnerPanel.position.set(L.wingACX - 0.04, alcoveCY, -(L.wallD * 0.5 + 0.019));
    wingAGroup.add(wingAInnerPanel);

    const wingBInnerPanel = markNamedPart(makeMesh(
        'wall_wing_b_inner_panel',
        makeRecessedPanel(0.048, alcoveH * 0.88, 0.52, 0.065, 0.028, 0.008, { face: '-x' }),
        matBrickAlt
    ));
    wingBInnerPanel.position.set(L.pierCX - L.wallD * 0.5 - 0.018, alcoveCY, L.wingBCZ - 0.02);
    wingBGroup.add(wingBInnerPanel);

    // 4. Corner Stone Quoins & Deterministic Relief Brick Courses (driven by brickReliefRows)
    const quoinSpanY = L.bodyH - 0.16;
    for (let i = 0; i < L.brickReliefRows; i++) {
        const t = L.brickReliefRows > 1 ? i / (L.brickReliefRows - 1) : 0.5;
        const qY = L.dadoH + 0.12 + t * (quoinSpanY - 0.08);
        const isLong = i % 2 === 0;
        const qW = isLong ? 0.382 : 0.376;
        const qD = isLong ? 0.392 : 0.380;
        const quoin = makeMesh(
            `corner_quoin_${i + 1}`,
            bakeConvexEdgeHighlight(makeRoundedBox(qW, 0.145, qD, 0.010, 1, smooth)),
            matTrim
        );
        quoin.position.set(L.pierCX, qY, 0);
        wingAGroup.add(quoin);
    }

    const reliefGeoA = makeRoundedBox(0.22, 0.085, 0.022, 0.006, 1, smooth);
    const reliefGeoB = makeRoundedBox(0.020, 0.085, 0.20, 0.006, 1, smooth);
    for (let i = 0; i < L.brickReliefRows; i++) {
        const u = (i + 0.5) / L.brickReliefRows;
        const bY = L.dadoH + 0.14 + u * (L.bodyH - 0.28);
        const xOffA = -0.84 + ((i * 0.37 + rand() * 0.08) % 1.24);
        const isFront = i % 2 === 0;
        const rbA = makeMesh(`relief_brick_a_${i + 1}`, reliefGeoA, matBrickAlt);
        rbA.position.set(xOffA, bY, isFront ? L.wallD * 0.5 + 0.006 : -(L.wallD * 0.5 + 0.006));
        wingAGroup.add(rbA);

        const zOffB = -0.84 + ((i * 0.21 + rand() * 0.06) % 0.52);
        const rbB = makeMesh(`relief_brick_b_${i + 1}`, reliefGeoB, matBrickAlt);
        rbB.position.set(L.pierCX + L.wallD * 0.5 + 0.005, bY, zOffB);
        wingBGroup.add(rbB);
    }
    reliefGeoA.dispose();
    reliefGeoB.dispose();

    // 5. Top Trim Architecture (cornice | parapet | crenellated, clamped strictly within x in [-1.000, +0.998])
    const capCY = L.wallH - L.trimH * 0.5;
    const cornerCap = markNamedPart(makeMesh(
        'corner_top_cap',
        bakeConvexEdgeHighlight(makeRoundedBox(dadoPierW, L.trimH, dadoPierD, 0.012, 1, smooth)),
        matTrim
    ));
    cornerCap.position.set(L.pierCX, capCY, 0);
    wingAGroup.add(cornerCap);

    const wingACap = markNamedPart(makeMesh(
        'wing_a_top_cap',
        makeRoundedBox(dadoWingAW, L.trimH, L.wallD + 0.040, 0.012, { segments: 1, smoothness: smooth, flatAxes: ['x'] }),
        matTrim
    ));
    wingACap.position.set(-1.0 + dadoWingAW * 0.5, capCY, 0);
    wingAGroup.add(wingACap);

    const wingBCap = markNamedPart(makeMesh(
        'wing_b_top_cap',
        makeRoundedBox(L.wallD + 0.040, L.trimH, dadoWingBL, 0.012, { segments: 1, smoothness: smooth, flatAxes: ['z'] }),
        matTrim
    ));
    wingBCap.position.set(L.pierCX, capCY, -1.0 + dadoWingBL * 0.5);
    wingBGroup.add(wingBCap);

    if (topTrimStyle === 'cornice') {
        const dentilGeo = makeRoundedBox(0.10, 0.065, 0.042, 0.006, 1, smooth);
        for (let i = 0; i < 5; i++) {
            const dx = -0.82 + i * 0.32;
            const dMesh = makeMesh(`cornice_dentil_a_${i + 1}`, dentilGeo, matTrim);
            dMesh.position.set(dx, L.wallH - L.trimH - 0.032, L.wallD * 0.5 + 0.016);
            wingAGroup.add(dMesh);
        }
        dentilGeo.dispose();

        const cornerCrown = markNamedPart(makeMesh(
            'corner_cap_finial',
            bakeConvexEdgeHighlight(makeRoundedBox(0.28, 0.075, 0.28, 0.014, 1, smooth)),
            matTrim
        ));
        cornerCrown.position.set(L.pierCX, L.wallH + 0.035, 0);
        wingAGroup.add(cornerCrown);
    } else if (topTrimStyle === 'parapet') {
        const curbA = makeMesh(
            'parapet_curb_a',
            makeRoundedBox(dadoWingAW - 0.012, 0.11, 0.24, 0.010, { segments: 1, smoothness: smooth, flatAxes: ['x'] }),
            matBrickAlt
        );
        curbA.position.set(-1.0 + dadoWingAW * 0.5, L.wallH + 0.052, 0);
        const curbB = makeMesh(
            'parapet_curb_b',
            makeRoundedBox(0.24, 0.11, dadoWingBL - 0.012, 0.010, { segments: 1, smoothness: smooth, flatAxes: ['z'] }),
            matBrickAlt
        );
        curbB.position.set(L.pierCX, L.wallH + 0.052, -1.0 + dadoWingBL * 0.5);
        const curbCorner = makeMesh(
            'parapet_curb_corner',
            bakeConvexEdgeHighlight(makeRoundedBox(0.30, 0.14, 0.30, 0.012, 1, smooth)),
            matTrim
        );
        curbCorner.position.set(L.pierCX, L.wallH + 0.068, 0);
        wingAGroup.add(curbA, curbCorner);
        wingBGroup.add(curbB);
    } else {
        const merlonGeoA = bakeConvexEdgeHighlight(makeRoundedBox(0.32, 0.22, 0.28, 0.012, 1, smooth));
        for (const [mi, mx] of [[-0.78, 1], [-0.22, 2], [0.34, 3]].map(([v, idx]) => [idx, v])) {
            const m = makeMesh(`merlon_a_${mi}`, merlonGeoA, matBrickAlt);
            m.position.set(mx, L.wallH + 0.105, 0);
            wingAGroup.add(m);
        }
        merlonGeoA.dispose();

        const merlonCorner = makeMesh(
            'merlon_corner',
            bakeConvexEdgeHighlight(makeRoundedBox(0.32, 0.26, 0.32, 0.014, 1, smooth)),
            matTrim
        );
        merlonCorner.position.set(L.pierCX, L.wallH + 0.125, 0);
        wingAGroup.add(merlonCorner);

        const merlonB = makeMesh(
            'merlon_b_1',
            bakeConvexEdgeHighlight(makeRoundedBox(0.28, 0.22, 0.32, 0.012, 1, smooth)),
            matBrickAlt
        );
        merlonB.position.set(L.pierCX, L.wallH + 0.105, -0.64);
        wingBGroup.add(merlonB);
    }

    // 6. Copper Downspout Pipe (tucked cleanly beside the corner pier on Wing A front)
    const pipeX = L.pierLeftX - 0.075;
    const pipeZ = L.wallD * 0.5 + 0.044;
    const pipeTopY = L.wallH - L.trimH - 0.04;
    const pipeBotY = L.dadoH + 0.08;
    const pipeGeo = makeTaperedTube(
        [[pipeX, pipeTopY, pipeZ], [pipeX, (pipeTopY + pipeBotY) * 0.5, pipeZ], [pipeX, pipeBotY, pipeZ], [pipeX, pipeBotY - 0.09, pipeZ + 0.08]],
        L.rPipe, 14, 10
    );
    const downspout = markNamedPart(makeMesh('copper_downspout', pipeGeo, matCopper));
    wingAGroup.add(downspout);
    pipeGeo.dispose();

    const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11, 0.036, 0.088, 0.006, 1, smooth));
    for (const [ci, cy] of [[1, L.dadoH + 0.45], [2, L.wallH - L.trimH - 0.48]]) {
        const c = makeMesh(`downspout_clamp_${ci}`, clampGeo, matIron);
        c.position.set(pipeX, cy, pipeZ - 0.022);
        wingAGroup.add(c);
    }
    clampGeo.dispose();

    // 7. Interior Back-3/4 Detailing: Iron Utility Conduit & Star Tie-Plates
    const condY = L.dadoH + 0.28;
    const condZA = -(L.wallD * 0.5 + 0.032);
    const condXB = L.pierCX - L.wallD * 0.5 - 0.032;
    const condGeo = makeTaperedTube(
        [[-0.96, condY, condZA], [condXB, condY, condZA], [condXB, condY, -0.96]],
        0.020, 14, 8
    );
    const innerConduit = markNamedPart(makeMesh('interior_iron_conduit', condGeo, matIron));
    animGroup.add(innerConduit);
    condGeo.dispose();

    const junctionBox = makeMesh('interior_junction_box', makeRoundedBox(0.11, 0.13, 0.075, 0.008, 1, smooth), matIron);
    junctionBox.position.set(condXB, condY, condZA);
    animGroup.add(junctionBox);

    const tiePlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14, 0.14, 0.026, 0.006, 1, smooth));
    for (const [ti, tx] of [[1, -0.78], [2, 0.36]]) {
        const tp = makeMesh(`wall_tie_plate_${ti}`, tiePlateGeo, matIron);
        tp.position.set(tx, L.wallH - L.trimH - 0.22, -(L.wallD * 0.5 + 0.010));
        tp.rotation.z = Math.PI * 0.25;
        wingAGroup.add(tp);
    }
    tiePlateGeo.dispose();

    // 8. Enamel Street Corner Plaque (mounted cleanly above Wing A alcove with canvas decal)
    const plaquePlate = markNamedPart(makeMesh(
        'street_plaque_plate',
        makeRoundedBox(0.50, 0.22, 0.024, 0.006, 1, smooth),
        matIron
    ));
    plaquePlate.position.set(L.wingACX - 0.02, L.wallH - L.trimH - 0.22, L.wallD * 0.5 + 0.012);
    wingAGroup.add(plaquePlate);
    mountSurfaceDecal('street_plaque_decal', plaquePlate, matPlaqueDecal, [0.46, 0.19], {
        face: '+z',
        surfaceOffset: 0.0045,
        conformToSurface: 'auto'
    });

    // 9. Optional Wrought-Iron Corner Street Lantern (projects along +Z from corner pier)
    if (L.hasStreetLantern) {
        const lanternY = L.wallH - L.trimH - 0.38;
        const lanternBaseZ = L.pierD * 0.5;
        const lanternTipZ = lanternBaseZ + 0.28;

        const wallPlate = markNamedPart(makeMesh(
            'lantern_wall_plate',
            bakeConvexEdgeHighlight(makeRoundedBox(0.11, 0.24, 0.030, 0.008, 1, smooth)),
            matIron
        ));
        wallPlate.position.set(L.pierCX, lanternY, lanternBaseZ + 0.008);
        wingAGroup.add(wallPlate);

        const armGeo = makeTaperedTube(
            [[L.pierCX, lanternY + 0.06, lanternBaseZ], [L.pierCX, lanternY + 0.10, lanternBaseZ + 0.16], [L.pierCX, lanternY + 0.07, lanternTipZ]],
            0.016, 10, 8
        );
        const lanternArm = makeMesh('lantern_bracket_arm', armGeo, matIron);
        wingAGroup.add(lanternArm);
        armGeo.dispose();

        const scrollGeo = makeTaperedTube(
            [[L.pierCX, lanternY - 0.07, lanternBaseZ], [L.pierCX, lanternY - 0.03, lanternBaseZ + 0.13], [L.pierCX, lanternY + 0.07, lanternTipZ - 0.04]],
            0.012, 10, 8
        );
        const lanternScroll = makeMesh('lantern_bracket_scroll', scrollGeo, matIron);
        wingAGroup.add(lanternScroll);
        scrollGeo.dispose();

        const hoodGeo = makeLatheProfile([
            [0, 0.0], [L.rLantern * 1.15, 0.0], [L.rLantern * 0.92, 0.06],
            [L.rLantern * 0.34, 0.11], [L.rLantern * 0.18, 0.16], [0, 0.19]
        ], 12);
        const lanternHood = markNamedPart(makeMesh('lantern_copper_hood', hoodGeo, matCopper));
        lanternHood.position.set(L.pierCX, lanternY - 0.03, lanternTipZ);
        wingAGroup.add(lanternHood);
        hoodGeo.dispose();

        const glassGeo = makeLatheProfile([
            [0, 0.0], [L.rLantern * 0.62, 0.0], [L.rLantern * 0.88, 0.16], [0, 0.16]
        ], 10);
        const lanternGlass = makeMesh('lantern_glass_shade', glassGeo, matGlass, false);
        lanternGlass.position.set(L.pierCX, lanternY - 0.19, lanternTipZ);
        wingAGroup.add(lanternGlass);
        glassGeo.dispose();

        const coreGeo = makeLatheProfile([
            [0, 0.0], [0.036, 0.02], [0.042, 0.07], [0.022, 0.11], [0, 0.12]
        ], 10);
        const lanternCore = markNamedPart(makeMesh('lantern_emissive_core', coreGeo, matLanternCore, false));
        lanternCore.position.set(L.pierCX, lanternY - 0.17, lanternTipZ);
        wingAGroup.add(lanternCore);
        coreGeo.dispose();

        const lanternBase = makeMesh(
            'lantern_bottom_cap',
            makeRoundedBox(0.11, 0.028, 0.11, 0.006, 1, smooth),
            matIron
        );
        lanternBase.position.set(L.pierCX, lanternY - 0.20, lanternTipZ);
        wingAGroup.add(lanternBase);
    }

    // 10. Modular Snap Sockets & L-Shaped Dual Analytical Colliders
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('wall_mount', animGroup, [L.wingACX - 0.02, alcoveCY, L.wallD * 0.5 + 0.050], [0, 0, 0], { accepts: ['prop_small'] });

    addAutoCollider(wingAGroup, { name: 'col_corner_wing_a', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(wingBGroup, { name: 'col_corner_wing_b', type: 'box', parentNode: animGroup, layer: 'architecture' });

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