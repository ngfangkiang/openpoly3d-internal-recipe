// Asset: mossy_ruin_slab | Pack: ground_scatter | OpenPoly3D V1.0 Recipe
export const meta = {
    id: 'mossy_ruin_slab',
    name: 'Mossy Ruin Slab',
    pack: 'ground_scatter',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.72, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['ground_scatter', 'stackable_surface', 'night_glow_accents'],
    sceneTags: ['ruin', 'moss', 'slab', 'stone', 'ancient', 'scatter', 'forest', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'forest_granite', options: ['forest_granite', 'jade_temple', 'weathered_sandstone'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        slabWidth: { type: 'number', group: 'proportion', default: 1.05, min: 0.85, max: 1.25, step: 0.1 },
        mossDensity: { type: 'select', group: 'structure', default: 'lush', options: ['sparse', 'lush', 'overgrown'] },
        hasRelicStone: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Forest Granite Slab', values: { colorway: 'forest_granite', accentColor: '', slabWidth: 1.05, mossDensity: 'lush', hasRelicStone: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Minimal Ruin Plinth', values: { colorway: 'forest_granite', accentColor: '', slabWidth: 0.85, mossDensity: 'sparse', hasRelicStone: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Overgrown Shrine Slab', values: { colorway: 'jade_temple', accentColor: '', slabWidth: 1.25, mossDensity: 'overgrown', hasRelicStone: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Bioluminescent Ruin', values: { colorway: 'jade_temple', accentColor: '#00E5FF', slabWidth: 1.05, mossDensity: 'overgrown', hasRelicStone: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Sunbaked Relic Slab', values: { colorway: 'weathered_sandstone', accentColor: '#FF9E2C', slabWidth: 1.15, mossDensity: 'sparse', hasRelicStone: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['ancient_rune_obelisk', 'overgrown_stone_arch', 'mossy_stepping_stones', 'forest_shrine_lantern'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeSmoothBlob, makeLatheProfile, makeTaperedTube, makeFaceted,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        makeFoliageAlphaTexture, makeGroundFoliageClump,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['forest_granite', 'jade_temple', 'weathered_sandstone'], 'forest_granite');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const slabWidth = clamp(options.slabWidth, 0.85, 1.25, 1.05);
    const mossDensity = pick(options.mossDensity, ['sparse', 'lush', 'overgrown'], 'lush');
    const hasRelicStone = options.hasRelicStone !== undefined ? Boolean(options.hasRelicStone) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, slabWidth, mossDensity, hasRelicStone, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        forest_granite: {
            soil: '#5E4B3A', stone: '#7C848E', stoneDark: '#59616B',
            moss: '#4D9A41', mossBright: '#79BD4D', bronze: '#C49A4B', glow: '#4DE8FF'
        },
        jade_temple: {
            soil: '#4A463B', stone: '#6D8078', stoneDark: '#4D5E58',
            moss: '#3B8A4E', mossBright: '#65B562', bronze: '#D4A852', glow: '#00E5FF'
        },
        weathered_sandstone: {
            soil: '#7B6042', stone: '#B9A382', stoneDark: '#8E795D',
            moss: '#629140', mossBright: '#8BB352', bronze: '#C68B46', glow: '#FF9E2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.forest_granite;
    const glowHex = resolveHex(accentColor, pal.glow);

    const plinthW = (slabWidth + 0.28) * S;
    const plinthH = 0.085 * S;
    const plinthD = 1.06 * S;
    const subW = (slabWidth + 0.10) * S;
    const subH = 0.11 * S;
    const subD = 0.90 * S;
    const slabW = slabWidth * S;
    const slabH = 0.16 * S;
    const slabD = 0.80 * S;
    const subTopY = plinthH + subH - 0.015 * S;
    const slabTopY = subTopY + slabH - 0.016 * S;

    const L = strictLayout({
        S,
        plinthW, plinthH, plinthD,
        subW, subH, subD, subTopY,
        slabW, slabH, slabD, slabTopY,
        basinW: slabW * 0.64,
        basinH: 0.056 * S,
        basinD: slabD * 0.62,
        steleW: 0.24 * S,
        steleH: 0.44 * S,
        steleD: 0.14 * S,
        rCrystal: 0.036 * S
    });

    const matSoil = makeMat('mat_ruin_soil', 'stone_mineral', {
        color: pal.soil, roughness: 0.91, metalness: 0.02, microKind: 'stone', aoMode: 'warm'
    });
    const matStone = makeMat('mat_ruin_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.86, metalness: 0.03, microKind: 'stone', weathering: roleProfile.weatheringPreset || 'subtle'
    });
    const matStoneDark = makeMat('mat_ruin_stone_dark', 'secondary_trim', {
        color: pal.stoneDark, roughness: 0.89, metalness: 0.03, microKind: 'stone', weathering: 'subtle'
    });
    const matMoss = makeMat('mat_ruin_moss', 'primary_surface', {
        color: pal.moss, roughness: 0.78, metalness: 0.02, aoMode: 'warm'
    });
    const matMossBright = makeMat('mat_ruin_moss_bright', 'cloth_accent', {
        color: pal.mossBright, roughness: 0.72, metalness: 0.02, aoMode: 'warm'
    });
    const matBronze = makeMat('mat_ruin_bronze', 'metal_hardware', {
        color: pal.bronze, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
    });
    const matGlow = makeMat('mat_ruin_rune_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.18,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const glyphDecalMat = makeCanvasDecal('mat_ruin_glyph_decal', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'arid_hieroglyph', {
            bgColor: pal.stoneDark, primaryColor: pal.bronze, accentColor: glowHex
        });
    }, { width: 512, height: 512, roughness: 0.62, metalness: 0.18 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.forest_granite;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_ruin_soil) matByName.mat_ruin_soil.color.set(p.soil);
        if (matByName.mat_ruin_stone) matByName.mat_ruin_stone.color.set(p.stone);
        if (matByName.mat_ruin_stone_dark) matByName.mat_ruin_stone_dark.color.set(p.stoneDark);
        if (matByName.mat_ruin_moss) matByName.mat_ruin_moss.color.set(p.moss);
        if (matByName.mat_ruin_moss_bright) matByName.mat_ruin_moss_bright.color.set(p.mossBright);
        if (matByName.mat_ruin_bronze) matByName.mat_ruin_bronze.color.set(p.bronze);
        if (matByName.mat_ruin_rune_glow) {
            matByName.mat_ruin_rune_glow.color.set(g);
            setDayEmissive(matByName.mat_ruin_rune_glow, g, 0.18);
            setNightEmissive(matByName.mat_ruin_rune_glow, g, 1.45);
        }
    });

    // Primary massing: grounded earth plinth, stepped under-course, hero chiseled slab, and recessed glyph basin
    const plinth = markNamedPart(makeMesh(
        'ruin_earth_plinth',
        makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.04 * S, 2, 2.35, 0.92),
        matSoil
    ));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const subPlinth = markNamedPart(makeMesh(
        'ruin_sub_plinth',
        bakeConvexEdgeHighlight(makeRoundedBox(L.subW, L.subH, L.subD, 0.032 * S, 2, 2.45, 0.95)),
        matStoneDark
    ));
    subPlinth.position.set(0, L.plinthH - 0.015 * S + L.subH * 0.5, 0);
    animGroup.add(subPlinth);

    const mainSlab = markNamedPart(makeMesh(
        'ruin_main_slab',
        bakeConvexEdgeHighlight(makeRoundedBox(L.slabW, L.slabH, L.slabD, 0.038 * S, 2, 2.4, 0.96)),
        matStone
    ));
    mainSlab.position.set(0, L.subTopY - 0.016 * S + L.slabH * 0.5, 0);
    animGroup.add(mainSlab);

    const basinRecessDepth = 0.028 * S;
    const basinMesh = markNamedPart(makeMesh(
        'ruin_glyph_basin',
        makeRecessedPanel(L.basinW, L.basinH, L.basinD, 0.055 * S, basinRecessDepth, 0.012 * S, { upAxis: '+y' }),
        matStoneDark
    ));
    basinMesh.position.set(0.02 * S, L.slabTopY + L.basinH * 0.5 - 0.012 * S, 0.01 * S);
    animGroup.add(basinMesh);

    mountSurfaceDecal('ruin_glyph_medallion', basinMesh, glyphDecalMat, [L.basinW * 0.72, L.basinD * 0.72], {
        face: '+y', insideRecess: true, recessDepth: basinRecessDepth, surfaceOffset: 0.0045 * S, parent: animGroup
    });

    // Secondary massing: 4 corner kerb blocks, front & rear stone steps, 4 bronze corner clamps, and fallen rubble
    const kerbGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.14 * S, 0.18 * S, 0.026 * S, 2, 2.45, 0.94));
    let kerbIdx = 0;
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            kerbIdx += 1;
            const kerb = makeMesh(`ruin_corner_kerb_${kerbIdx}`, kerbGeo, matStoneDark);
            kerb.position.set(
                sx * (L.slabW * 0.45 + 0.02 * S),
                L.plinthH + 0.055 * S,
                sz * (L.slabD * 0.44 + 0.02 * S)
            );
            kerb.rotation.set((rand() - 0.5) * 0.04, (rand() - 0.5) * 0.08, (rand() - 0.5) * 0.04);
            animGroup.add(kerb);
        }
    }
    kerbGeo.dispose();

    const frontStep = markNamedPart(makeMesh(
        'ruin_step_front',
        bakeConvexEdgeHighlight(makeRoundedBox(L.slabW * 0.46, 0.11 * S, 0.18 * S, 0.024 * S, 2, 2.45, 0.94)),
        matStone
    ));
    frontStep.position.set(0.04 * S, L.plinthH + 0.042 * S, L.slabD * 0.5 + 0.055 * S);
    frontStep.rotation.y = 0.025;
    animGroup.add(frontStep);

    const rearStep = markNamedPart(makeMesh(
        'ruin_step_back',
        bakeConvexEdgeHighlight(makeRoundedBox(L.slabW * 0.38, 0.10 * S, 0.15 * S, 0.022 * S, 2, 2.45, 0.94)),
        matStoneDark
    ));
    rearStep.position.set(-0.06 * S, L.plinthH + 0.036 * S, -(L.slabD * 0.5 + 0.045 * S));
    rearStep.rotation.y = -0.03;
    animGroup.add(rearStep);

    const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.075 * S, 0.024 * S, 0.075 * S, 0.008 * S, 1, 2.5));
    let clampIdx = 0;
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            clampIdx += 1;
            const clampMesh = makeMesh(`ruin_bronze_clamp_${clampIdx}`, clampGeo, matBronze);
            clampMesh.position.set(
                0.02 * S + sx * (L.basinW * 0.45),
                L.slabTopY + L.basinH - 0.010 * S,
                0.01 * S + sz * (L.basinD * 0.45)
            );
            animGroup.add(clampMesh);
        }
    }
    clampGeo.dispose();

    const rubbleGeo1 = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(0.078 * S, { wSeg: 8, hSeg: 6, amp: 0.16, scaleX: 1.25, scaleY: 0.72, scaleZ: 0.95, seed: 11 })));
    const rubble1 = makeMesh('ruin_rubble_1', rubbleGeo1, matStone);
    rubble1.position.set(L.plinthW * 0.36, L.plinthH + 0.032 * S, L.plinthD * 0.35);
    rubble1.rotation.set(0.08, 0.45, -0.06);
    animGroup.add(rubble1);
    rubbleGeo1.dispose();

    const rubbleGeo2 = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(0.068 * S, { wSeg: 8, hSeg: 6, amp: 0.15, scaleX: 1.15, scaleY: 0.68, scaleZ: 1.05, seed: 23 })));
    const rubble2 = makeMesh('ruin_rubble_2', rubbleGeo2, matStoneDark);
    rubble2.position.set(-L.plinthW * 0.37, L.plinthH + 0.028 * S, -L.plinthD * 0.34);
    rubble2.rotation.set(-0.06, -0.52, 0.09);
    animGroup.add(rubble2);
    rubbleGeo2.dispose();

    // Hero asymmetric broken rune stele + glowing crystal core
    let relicStele = null;
    if (hasRelicStone) {
        const steleX = -L.slabW * 0.31;
        const steleZ = -L.slabD * 0.25;
        const collar = makeMesh(
            'ruin_relic_collar',
            bakeConvexEdgeHighlight(makeRoundedBox(L.steleW + 0.08 * S, 0.07 * S, L.steleD + 0.08 * S, 0.02 * S, 2, 2.45, 0.92)),
            matStoneDark
        );
        collar.position.set(steleX, L.slabTopY + 0.022 * S, steleZ);
        collar.rotation.y = 0.28;
        animGroup.add(collar);

        const hw = L.steleW * 0.5;
        const stelePts = [
            [-hw, 0],
            [hw, 0],
            [hw * 0.92, L.steleH * 0.68],
            [hw * 0.36, L.steleH * 0.98],
            [-hw * 0.24, L.steleH * 0.84],
            [-hw * 0.86, L.steleH * 0.92],
            [-hw * 0.96, L.steleH * 0.45]
        ];
        const steleGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(stelePts, L.steleD, 0.018 * S, { axis: 'z', cornerRadius: 0.018 * S, bevelSegments: 2 }));
        relicStele = markNamedPart(makeMesh('ruin_relic_stele', steleGeo, matStone));
        relicStele.position.set(steleX, L.slabTopY + 0.01 * S, steleZ);
        relicStele.rotation.set(0.06, 0.28, 0.09);
        animGroup.add(relicStele);

        const crystalProfile = [
            [0, -0.055 * S],
            [L.rCrystal * 0.72, -0.022 * S],
            [L.rCrystal, 0.008 * S],
            [L.rCrystal * 0.55, 0.048 * S],
            [0, 0.075 * S]
        ];
        const crystalGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile(crystalProfile, 6)));
        const crystal = markNamedPart(makeMesh('ruin_relic_crystal', crystalGeo, matGlow));
        crystal.position.set(steleX + 0.015 * S, L.slabTopY + L.steleH * 0.56, steleZ + L.steleD * 0.50);
        crystal.rotation.set(0.08, 0.28, 0.09);
        animGroup.add(crystal);

        const crownBand = makeMesh(
            'ruin_relic_bronze_band',
            bakeConvexEdgeHighlight(makeRoundedBox(L.steleW * 0.96, 0.032 * S, L.steleD + 0.024 * S, 0.008 * S, 1, 2.5)),
            matBronze
        );
        crownBand.position.set(steleX - 0.018 * S, L.slabTopY + L.steleH * 0.26, steleZ + 0.012 * S);
        crownBand.rotation.set(0.06, 0.28, 0.09);
        animGroup.add(crownBand);

        const shardGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.15 * S, 0.08 * S, 0.12 * S, 0.018 * S, 2, 2.4, 0.88));
        const shard = makeMesh('ruin_relic_shatter_chunk', shardGeo, matStone);
        shard.position.set(L.slabW * 0.34, L.slabTopY + 0.026 * S, -L.slabD * 0.28);
        shard.rotation.set(0.14, -0.62, -0.18);
        animGroup.add(shard);
    }

    // Tertiary massing: layered vinyl moss cushions, creeping vines, fern clumps, and bioluminescent mushrooms
    const mossSpecs = [
        { x: -L.slabW * 0.42, y: L.slabTopY + 0.012 * S, z: L.slabD * 0.34, r: 0.115 * S, sx: 1.35, sy: 0.52, sz: 1.15, bright: false },
        { x: L.slabW * 0.40, y: L.slabTopY + 0.010 * S, z: -L.slabD * 0.32, r: 0.105 * S, sx: 1.25, sy: 0.48, sz: 1.18, bright: true },
        { x: -L.slabW * 0.26, y: L.plinthH + 0.055 * S, z: L.slabD * 0.47, r: 0.098 * S, sx: 1.40, sy: 0.56, sz: 0.95, bright: false },
        { x: L.slabW * 0.34, y: L.plinthH + 0.052 * S, z: L.slabD * 0.44, r: 0.092 * S, sx: 1.22, sy: 0.54, sz: 1.05, bright: true },
        { x: -L.slabW * 0.45, y: L.slabTopY - 0.015 * S, z: -L.slabD * 0.06, r: 0.108 * S, sx: 1.05, sy: 0.58, sz: 1.35, bright: false },
        { x: L.slabW * 0.44, y: L.slabTopY - 0.012 * S, z: L.slabD * 0.14, r: 0.096 * S, sx: 1.12, sy: 0.50, sz: 1.28, bright: false },
        { x: -L.slabW * 0.12, y: L.slabTopY + 0.010 * S, z: -L.slabD * 0.38, r: 0.112 * S, sx: 1.42, sy: 0.46, sz: 1.02, bright: true },
        { x: L.slabW * 0.20, y: L.slabTopY + 0.012 * S, z: L.slabD * 0.36, r: 0.094 * S, sx: 1.30, sy: 0.44, sz: 0.96, bright: false },
        { x: -L.slabW * 0.36, y: L.plinthH + 0.048 * S, z: -L.slabD * 0.46, r: 0.102 * S, sx: 1.32, sy: 0.56, sz: 1.02, bright: true },
        { x: L.slabW * 0.12, y: L.plinthH + 0.046 * S, z: -L.slabD * 0.47, r: 0.096 * S, sx: 1.38, sy: 0.52, sz: 0.94, bright: false },
        { x: 0.0, y: L.slabTopY + 0.008 * S, z: L.slabD * 0.41, r: 0.086 * S, sx: 1.45, sy: 0.42, sz: 0.88, bright: true }
    ];
    const mossCount = mossDensity === 'sparse' ? 4 : (mossDensity === 'lush' ? 7 : mossSpecs.length);
    for (let i = 0; i < mossCount; i++) {
        const m = mossSpecs[i];
        const mGeo = makeSmoothBlob(m.r, { wSeg: 10, hSeg: 8, amp: 0.11, scaleX: m.sx, scaleY: m.sy, scaleZ: m.sz, seed: 31 + i * 7 });
        const mossMesh = makeMesh(`ruin_moss_cushion_${i + 1}`, mGeo, m.bright ? matMossBright : matMoss);
        mossMesh.position.set(m.x, m.y, m.z);
        mossMesh.rotation.y = (rand() - 0.5) * 0.6;
        animGroup.add(mossMesh);
    }

    if (mossDensity !== 'sparse') {
        const vinePaths = [
            [
                [L.slabW * 0.38, L.slabTopY + 0.005 * S, L.slabD * 0.26],
                [L.slabW * 0.49, L.slabTopY - 0.03 * S, L.slabD * 0.34],
                [L.slabW * 0.51, L.subTopY - 0.02 * S, L.slabD * 0.38],
                [L.slabW * 0.48, L.plinthH + 0.015 * S, L.slabD * 0.44]
            ],
            [
                [-L.slabW * 0.36, L.slabTopY + 0.005 * S, -L.slabD * 0.24],
                [-L.slabW * 0.48, L.slabTopY - 0.025 * S, -L.slabD * 0.30],
                [-L.slabW * 0.50, L.subTopY - 0.015 * S, -L.slabD * 0.36],
                [-L.slabW * 0.46, L.plinthH + 0.015 * S, -L.slabD * 0.42]
            ],
            [
                [-L.slabW * 0.28, L.slabTopY + 0.005 * S, L.slabD * 0.36],
                [-L.slabW * 0.32, L.slabTopY - 0.03 * S, L.slabD * 0.49],
                [-L.slabW * 0.28, L.subTopY - 0.02 * S, L.slabD * 0.51],
                [-L.slabW * 0.22, L.plinthH + 0.015 * S, L.slabD * 0.50]
            ],
            [
                [L.slabW * 0.24, L.slabTopY + 0.005 * S, -L.slabD * 0.36],
                [L.slabW * 0.28, L.slabTopY - 0.03 * S, -L.slabD * 0.48],
                [L.slabW * 0.24, L.subTopY - 0.02 * S, -L.slabD * 0.50],
                [L.slabW * 0.18, L.plinthH + 0.015 * S, -L.slabD * 0.49]
            ]
        ];
        const vineCount = mossDensity === 'overgrown' ? 4 : 2;
        for (let v = 0; v < vineCount; v++) {
            const vineGeo = makeTaperedTube(vinePaths[v], [0.018 * S, 0.014 * S, 0.011 * S, 0.006 * S], 10, 6);
            const vine = makeMesh(`ruin_moss_vine_${v + 1}`, vineGeo, v % 2 === 0 ? matMoss : matMossBright);
            animGroup.add(vine);
        }
    }

    if (mossDensity === 'overgrown') {
        const fernTex = makeFoliageAlphaTexture('fern_frond', { size: 256, seed: 77, baseColor: pal.moss, tipColor: pal.mossBright });
        const matFern = makeMat('mat_ruin_fern', 'cloth_accent', {
            color: '#FFFFFF', map: fernTex, alphaTest: 0.35, roughness: 0.70, metalness: 0.02, side: THREE.DoubleSide
        });
        const clumpCoords = [
            [-L.plinthW * 0.38, L.plinthH - 0.006 * S, L.plinthD * 0.28],
            [L.plinthW * 0.39, L.plinthH - 0.006 * S, -L.plinthD * 0.22],
            [-L.plinthW * 0.18, L.plinthH - 0.006 * S, -L.plinthD * 0.40]
        ];
        for (let c = 0; c < clumpCoords.length; c++) {
            const clump = makeGroundFoliageClump(`ruin_fern_clump_${c + 1}`, matFern, {
                blades: 5, width: 0.14 * S, height: 0.16 * S, tiltDeg: 32
            });
            clump.position.set(clumpCoords[c][0], clumpCoords[c][1], clumpCoords[c][2]);
            clump.rotation.y = c * 1.1;
            animGroup.add(clump);
        }
    }

    // Localized bioluminescent mushroom cluster (keeps emissive area <= 10% for nightMode)
    const shroomBaseX = -L.slabW * 0.34;
    const shroomBaseZ = L.slabD * 0.32;
    const shroomDefs = [
        { dx: 0, dz: 0, h: 0.068 * S, rCap: 0.032 * S, tilt: 0.08 },
        { dx: 0.045 * S, dz: 0.028 * S, h: 0.052 * S, rCap: 0.024 * S, tilt: -0.12 },
        { dx: -0.032 * S, dz: 0.042 * S, h: 0.044 * S, rCap: 0.020 * S, tilt: 0.14 }
    ];
    for (let s = 0; s < shroomDefs.length; s++) {
        const sd = shroomDefs[s];
        const stemProfile = [
            [0, 0], [sd.rCap * 0.36, 0], [sd.rCap * 0.28, sd.h * 0.55], [sd.rCap * 0.22, sd.h], [0, sd.h]
        ];
        const capProfile = [
            [0, 0], [sd.rCap * 0.85, 0], [sd.rCap, sd.rCap * 0.28], [sd.rCap * 0.58, sd.rCap * 0.65], [0, sd.rCap * 0.78]
        ];
        const stem = makeMesh(`ruin_shroom_stem_${s + 1}`, makeLatheProfile(stemProfile, 8), matStone);
        stem.position.set(shroomBaseX + sd.dx, L.slabTopY - 0.005 * S, shroomBaseZ + sd.dz);
        stem.rotation.z = sd.tilt;
        const cap = makeMesh(`ruin_shroom_cap_${s + 1}`, makeLatheProfile(capProfile, 10), matGlow);
        cap.position.set(shroomBaseX + sd.dx - Math.sin(sd.tilt) * sd.h * 0.92, L.slabTopY - 0.005 * S + Math.cos(sd.tilt) * sd.h * 0.92, shroomBaseZ + sd.dz);
        cap.rotation.z = sd.tilt;
        animGroup.add(stem, cap);
    }

    addSocket('top_stack', animGroup, [0.02 * S, L.slabTopY + L.basinH - 0.010 * S, 0.01 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup', 'vfx_status'] });
    addSocket('front_entry', animGroup, [0.04 * S, L.plinthH, L.plinthD * 0.5], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addAutoCollider([plinth, subPlinth, mainSlab], { name: 'col_ruin_slab_base', type: 'box', parentNode: animGroup, layer: 'terrain' });
    if (relicStele) {
        addAutoCollider(relicStele, { name: 'col_ruin_relic_stele', type: 'box', parentNode: animGroup, layer: 'architecture' });
    }

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}