// Asset: iron_grate_lavafall | Pack: dungeon_module | OpenPoly3D V1.0 Recipe
// Modular 2m volcanic dungeon culvert wall with forged iron grate, cascading lavafall, and optional catch basin.
// Rig: static_diorama | Grid-locked 2.000m seamless tiling | Shared aoYRange & animated scrolling magma.

export const meta = {
    id: 'iron_grate_lavafall',
    name: 'Iron Grate Lavafall',
    pack: 'dungeon_module',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'lava_hazard', 'tiling_wall', 'emissive_channel'],
    sceneTags: ['dungeon', 'lava', 'lavafall', 'grate', 'iron', 'modular', 'wall', 'volcanic', 'fantasy'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'basalt_magma', options: ['basalt_magma', 'obsidian_forge', 'ashen_crypt'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wallHeight: { type: 'number', group: 'proportion', default: 3.0, min: 2.6, max: 3.4, step: 0.2 },
        grateBars: { type: 'number', group: 'structure', default: 5, min: 3, max: 7, step: 2 },
        hasCatchBasin: { type: 'boolean', group: 'structure', default: true },
        hasWallBraziers: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Basalt Magma Grate',
            values: { colorway: 'basalt_magma', accentColor: '', wallHeight: 3.0, grateBars: 5, hasCatchBasin: true, hasWallBraziers: true, nightMode: false }
        },
        compact_min: {
            label: 'Low Bare Sluice',
            values: { colorway: 'ashen_crypt', accentColor: '', wallHeight: 2.6, grateBars: 3, hasCatchBasin: false, hasWallBraziers: false, nightMode: false }
        },
        grand_max: {
            label: 'Tall Obsidian Foundry',
            values: { colorway: 'obsidian_forge', accentColor: '', wallHeight: 3.4, grateBars: 7, hasCatchBasin: true, hasWallBraziers: true, nightMode: false }
        },
        night_or_state: {
            label: 'Glowing Night Magma',
            values: { colorway: 'basalt_magma', accentColor: '#FF6A00', wallHeight: 3.0, grateBars: 5, hasCatchBasin: true, hasWallBraziers: false, nightMode: true }
        },
        alt_silhouette: {
            label: 'Arcane Cyan Forge',
            values: { colorway: 'obsidian_forge', accentColor: '#00E5FF', wallHeight: 3.2, grateBars: 7, hasCatchBasin: false, hasWallBraziers: true, nightMode: false }
        }
    },
    relatedAssets: ['golden_dungeon_arch_wall', 'dungeon_lava_channel_floor', 'iron_portcullis_gate', 'volcanic_forge_brazier'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile, makeGroup, makeMat, makeMesh,
        makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile,
        makeLoftSurface, makeTaperedTube, makeFaceted, makeSmoothBlob,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        makeVfxAlphaGradient, registerStyleUpdater, registerMaterialEffect,
        markNamedPart, addSocket, addAutoCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['basalt_magma', 'obsidian_forge', 'ashen_crypt'], 'basalt_magma');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wallHeight = clamp(options.wallHeight, 2.6, 3.4, 3.0);
    const grateBars = clampInt(options.grateBars, 3, 7, 5);
    const hasCatchBasin = options.hasCatchBasin !== undefined ? Boolean(options.hasCatchBasin) : true;
    const hasWallBraziers = options.hasWallBraziers !== undefined ? Boolean(options.hasWallBraziers) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, wallHeight, grateBars, hasCatchBasin, hasWallBraziers, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: 'modular_2m_kit',
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        basalt_magma: { stone: '#5B616C', trim: '#3F444E', basalt: '#2D3139', iron: '#343A44', brass: '#C89242', lava: '#FF7B1C', ember: '#FF9E2C' },
        obsidian_forge: { stone: '#454856', trim: '#2E303C', basalt: '#21232C', iron: '#3A424E', brass: '#D4A24C', lava: '#FF5722', ember: '#FF8A3D' },
        ashen_crypt: { stone: '#737882', trim: '#535862', basalt: '#3B3F47', iron: '#30363F', brass: '#B68A4A', lava: '#FF8E2B', ember: '#FFB347' }
    };
    const pal = PALETTES[colorway] || PALETTES.basalt_magma;
    const lavaHex = resolveHex(accentColor, pal.lava);
    const emberHex = resolveHex(accentColor, pal.ember);

    const L = strictLayout({
        wallW: 2.0,
        wallH: wallHeight,
        wallD: 0.36,
        dadoH: 0.42,
        corniceH: 0.22,
        culvertW: 1.04,
        culvertBotY: 0.92,
        culvertH: 1.10,
        culvertTopY: 2.02,
        basinW: 1.32,
        basinD: 0.56,
        basinH: 0.34,
        basinPoolY: 0.24,
        grateBarsCount: grateBars,
        hasCatchBasinFlag: hasCatchBasin ? 1 : 0,
        hasWallBraziersFlag: hasWallBraziers ? 1 : 0
    });

    const lavaTex = makeVfxAlphaGradient('voronoi_caustics', {
        size: 256,
        wrap: 'repeat',
        seed: 42,
        colorRamp: ['#4A1208', '#D83B01', lavaHex, '#FFF0A8']
    });

    const matStone = makeMat('mat_lava_stone', 'stone_mineral', {
        color: pal.stone,
        roughness: 0.88,
        metalness: 0.02,
        aoYRange: [0, L.wallH],
        microTexture: true,
        microKind: 'stone',
        weathering: roleProfile.weatheringPreset
    });
    const matTrim = makeMat('mat_lava_trim', 'stone_mineral', {
        color: pal.trim,
        roughness: 0.84,
        metalness: 0.04,
        aoYRange: [0, L.wallH],
        microTexture: true,
        microKind: 'stone',
        weathering: roleProfile.weatheringPreset
    });
    const matBasalt = makeMat('mat_lava_basalt', 'stone_mineral', {
        color: pal.basalt,
        roughness: 0.82,
        metalness: 0.06,
        microTexture: true,
        microKind: 'stone'
    });
    const matIron = makeMat('mat_lava_iron', 'metal_hardware', {
        color: pal.iron,
        roughness: 0.30,
        metalness: 0.56,
        hdrMetalness: 0.88,
        microTexture: true,
        microKind: 'metal'
    });
    const matBrass = makeMat('mat_lava_brass', 'metal_hardware', {
        color: pal.brass,
        roughness: 0.26,
        metalness: 0.56,
        hdrMetalness: 0.90
    });
    const matLavaCore = makeMat('mat_lava_core', 'emissive_core', {
        color: lavaHex,
        map: lavaTex,
        roughness: 0.16,
        metalness: 0.04,
        emissive: lavaHex,
        emissiveIntensity: nightMode ? 1.45 : 0.62,
        dayEmissive: lavaHex,
        dayEmissiveIntensity: 0.62,
        nightEmissive: lavaHex,
        nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });
    registerMaterialEffect(matLavaCore, {
        scrollUV: [0, -0.45],
        pulseHz: 0.65,
        pulseAmpRange: [0.85, 1.15]
    });

    const matEmber = makeMat('mat_lava_ember', 'emissive_core', {
        color: emberHex,
        roughness: 0.18,
        metalness: 0.05,
        emissive: emberHex,
        emissiveIntensity: nightMode ? 1.35 : 0.45,
        dayEmissive: emberHex,
        dayEmissiveIntensity: 0.45,
        nightEmissive: emberHex,
        nightEmissiveIntensity: 1.35,
        nightUseAccent: true
    });

    const matRunePlaque = makeCanvasDecal('mat_lava_rune_plaque', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#2B3038';
        ctx.fillRect(8, 8, w - 16, h - 16);
        ctx.strokeStyle = '#C89242';
        ctx.lineWidth = 8;
        ctx.strokeRect(14, 14, w - 28, h - 28);
        ctx.strokeStyle = lavaHex;
        ctx.lineWidth = 6;
        ctx.beginPath();
        ctx.moveTo(w * 0.20, h * 0.50);
        ctx.lineTo(w * 0.34, h * 0.28);
        ctx.lineTo(w * 0.50, h * 0.72);
        ctx.lineTo(w * 0.66, h * 0.28);
        ctx.lineTo(w * 0.80, h * 0.50);
        ctx.stroke();
        ctx.fillStyle = '#E8D5B5';
        ctx.font = 'bold 28px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('SLUICE IV', w * 0.5, h * 0.86, w * 0.76);
    }, {
        width: 256,
        height: 128,
        roughness: 0.54,
        metalness: 0.34,
        dayEmissive: lavaHex,
        dayEmissiveIntensity: 0.12,
        nightEmissive: lavaHex,
        nightEmissiveIntensity: 0.65,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.basalt_magma;
        const lv = rHex(applied.accentColor, p.lava);
        const em = rHex(applied.accentColor, p.ember);
        if (matByName.mat_lava_stone) matByName.mat_lava_stone.color.set(p.stone);
        if (matByName.mat_lava_trim) matByName.mat_lava_trim.color.set(p.trim);
        if (matByName.mat_lava_basalt) matByName.mat_lava_basalt.color.set(p.basalt);
        if (matByName.mat_lava_iron) matByName.mat_lava_iron.color.set(p.iron);
        if (matByName.mat_lava_brass) matByName.mat_lava_brass.color.set(p.brass);
        if (matByName.mat_lava_core) {
            matByName.mat_lava_core.color.set(lv);
            setDayEmissive(matByName.mat_lava_core, lv, 0.62);
            setNightEmissive(matByName.mat_lava_core, lv, 1.45);
        }
        if (matByName.mat_lava_ember) {
            matByName.mat_lava_ember.color.set(em);
            setDayEmissive(matByName.mat_lava_ember, em, 0.45);
            setNightEmissive(matByName.mat_lava_ember, em, 1.35);
        }
    });

    const wallGroup = makeGroup('wall_structure');
    animGroup.add(wallGroup);

    const sidePierW = (L.wallW - L.culvertW) * 0.5;
    const pierH = L.wallH - L.corniceH;
    const pierGeo = makeRoundedBox(sidePierW, pierH, L.wallD, 0.012, { segments: 1, smoothness: 2.5, flatAxes: ['x'] });
    const dadoGeo = makeRoundedBox(sidePierW - 0.010, L.dadoH, L.wallD + 0.044, 0.012, 1, 2.5);
    const pilasterGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.13, L.culvertTopY + 0.10, L.wallD + 0.056, 0.014, 1, 2.5));
    const rearButtressGeo = makeRoundedBox(0.14, pierH - 0.16, 0.09, 0.012, 1, 2.5);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const pierX = sgn * (L.wallW * 0.5 - sidePierW * 0.5);

        const pier = markNamedPart(makeMesh(`wall_pier_${tag}`, pierGeo, matStone));
        pier.position.set(pierX, pierH * 0.5, 0);
        wallGroup.add(pier);

        const dado = makeMesh(`wall_dado_${tag}`, dadoGeo, matTrim);
        dado.position.set(pierX, L.dadoH * 0.5, 0);
        wallGroup.add(dado);

        const pilaster = makeMesh(`wall_pilaster_${tag}`, pilasterGeo, matTrim);
        pilaster.position.set(sgn * (L.culvertW * 0.5 + 0.068), (L.culvertTopY + 0.10) * 0.5, 0);
        wallGroup.add(pilaster);

        const buttress = makeMesh(`rear_buttress_${tag}`, rearButtressGeo, matTrim);
        buttress.position.set(sgn * 0.68, (pierH - 0.16) * 0.5, -(L.wallD * 0.5 + 0.036));
        wallGroup.add(buttress);
    }
    pierGeo.dispose();
    dadoGeo.dispose();
    pilasterGeo.dispose();
    rearButtressGeo.dispose();

    const sillMesh = markNamedPart(makeMesh('wall_sill_lower', makeRoundedBox(L.culvertW, L.culvertBotY, L.wallD, 0.010, { segments: 1, smoothness: 2.5, flatAxes: ['x'] }), matStone));
    sillMesh.position.set(0, L.culvertBotY * 0.5, 0);
    wallGroup.add(sillMesh);

    const headerH = L.wallH - L.corniceH - L.culvertTopY;
    const headerMesh = markNamedPart(makeMesh('wall_header', makeRoundedBox(L.culvertW, headerH, L.wallD, 0.010, { segments: 1, smoothness: 2.5, flatAxes: ['x'] }), matStone));
    headerMesh.position.set(0, L.culvertTopY + headerH * 0.5, 0);
    wallGroup.add(headerMesh);

    const cornice = markNamedPart(makeMesh('wall_cornice', makeRoundedBox(L.wallW, L.corniceH, L.wallD + 0.088, 0.016, { segments: 1, smoothness: 2.5, flatAxes: ['x'] }), matTrim));
    cornice.position.set(0, L.wallH - L.corniceH * 0.5, 0);
    wallGroup.add(cornice);

    const keystoneGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([[-0.12, 0.15], [0.12, 0.15], [0.085, -0.14], [-0.085, -0.14]], L.wallD + 0.10, 0.012, { axis: 'z', cornerRadius: 0.012 }));
    const keystone = markNamedPart(makeMesh('wall_arch_keystone', keystoneGeo, matTrim));
    keystone.position.set(0, L.culvertTopY + 0.05, 0);
    wallGroup.add(keystone);
    keystoneGeo.dispose();

    const voussoirGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.38, 0.14, L.wallD + 0.072, 0.012, 1, 2.5));
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const vBlock = makeMesh(`wall_arch_voussoir_${tag}`, voussoirGeo, matTrim);
        vBlock.position.set(sgn * 0.32, L.culvertTopY + 0.03, 0);
        wallGroup.add(vBlock);
    }
    voussoirGeo.dispose();

    const ashlarSpecs = [
        [-0.78, 0.92, L.wallD * 0.5 + 0.008],
        [0.76, 1.38, L.wallD * 0.5 + 0.008],
        [-0.75, 2.18, L.wallD * 0.5 + 0.008],
        [0.77, 0.78, -(L.wallD * 0.5 + 0.008)],
        [-0.76, 1.72, -(L.wallD * 0.5 + 0.008)]
    ];
    const ashlarGeo = makeRoundedBox(0.22, 0.13, 0.026, 0.008, 1, 2.4);
    for (let i = 0; i < ashlarSpecs.length; i++) {
        const a = makeMesh(`wall_ashlar_${i + 1}`, ashlarGeo, matTrim);
        a.position.set(ashlarSpecs[i][0], ashlarSpecs[i][1], ashlarSpecs[i][2]);
        a.rotation.z = (rand() - 0.5) * 0.035;
        wallGroup.add(a);
    }
    ashlarGeo.dispose();

    const culvertRecess = markNamedPart(makeMesh('culvert_recess', makeRecessedPanel(L.culvertW - 0.02, L.culvertH - 0.02, 0.28, 0.055, 0.22, 0.010), matBasalt));
    culvertRecess.position.set(0, L.culvertBotY + L.culvertH * 0.5, -0.02);
    culvertRecess.userData.aoOccluder = false;
    wallGroup.add(culvertRecess);

    const spoutLip = markNamedPart(makeMesh('culvert_spout_lip', bakeConvexEdgeHighlight(makeRoundedBox(L.culvertW + 0.06, 0.11, 0.24, 0.014, 2, 2.4)), matBasalt));
    spoutLip.position.set(0, L.culvertBotY - 0.03, L.wallD * 0.5 + 0.06);
    wallGroup.add(spoutLip);

    const rearHatch = markNamedPart(makeMesh('rear_sluice_hatch', bakeConvexEdgeHighlight(makeRoundedBox(0.84, 0.88, 0.044, 0.010, 1, 2.5)), matIron));
    rearHatch.position.set(0, L.culvertBotY + L.culvertH * 0.5, -(L.wallD * 0.5 + 0.016));
    wallGroup.add(rearHatch);

    const rearCrossbar = makeMesh('rear_hatch_crossbar', makeRoundedBox(0.76, 0.072, 0.036, 0.008, 1, 2.6), matBrass);
    rearCrossbar.position.set(0, L.culvertBotY + L.culvertH * 0.5, -(L.wallD * 0.5 + 0.044));
    wallGroup.add(rearCrossbar);

    const grateGroup = makeGroup('iron_grate_assembly');
    animGroup.add(grateGroup);

    const grateZ = L.wallD * 0.5 - 0.03;
    const frameThick = 0.058;
    const frameDepth = 0.064;
    const frameTop = markNamedPart(makeMesh('grate_frame_top', bakeConvexEdgeHighlight(makeRoundedBox(L.culvertW - 0.02, frameThick, frameDepth, 0.008, 1, 2.6)), matIron));
    frameTop.position.set(0, L.culvertTopY - frameThick * 0.5 - 0.01, grateZ);
    const frameBot = makeMesh('grate_frame_bot', bakeConvexEdgeHighlight(makeRoundedBox(L.culvertW - 0.02, frameThick, frameDepth, 0.008, 1, 2.6)), matIron);
    frameBot.position.set(0, L.culvertBotY + frameThick * 0.5 + 0.01, grateZ);
    grateGroup.add(frameTop, frameBot);

    const sideFrameH = L.culvertH - frameThick * 2 - 0.01;
    const sideFrameGeo = bakeConvexEdgeHighlight(makeRoundedBox(frameThick, sideFrameH, frameDepth, 0.008, 1, 2.6));
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const sf = makeMesh(`grate_frame_${tag}`, sideFrameGeo, matIron);
        sf.position.set(sgn * (L.culvertW * 0.5 - frameThick * 0.5 - 0.01), L.culvertBotY + L.culvertH * 0.5, grateZ);
        grateGroup.add(sf);
    }
    sideFrameGeo.dispose();

    const crossbar = markNamedPart(makeMesh('grate_crossbar', bakeConvexEdgeHighlight(makeRoundedBox(L.culvertW - 0.08, 0.054, 0.036, 0.008, 1, 2.6)), matIron));
    crossbar.position.set(0, L.culvertBotY + L.culvertH * 0.54, grateZ + 0.024);
    grateGroup.add(crossbar);

    const barSpanW = L.culvertW - frameThick * 2 - 0.14;
    const barH = L.culvertH - frameThick * 2 + 0.02;
    const barGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036, barH, 0.036, 0.008, 1, 2.5));
    for (let i = 0; i < L.grateBarsCount; i++) {
        const u = L.grateBarsCount > 1 ? (i / (L.grateBarsCount - 1)) - 0.5 : 0;
        const bar = makeMesh(`grate_bar_${i + 1}`, barGeo, matIron);
        bar.position.set(u * barSpanW, L.culvertBotY + L.culvertH * 0.5, grateZ - 0.006);
        grateGroup.add(bar);
    }
    barGeo.dispose();

    const rivetGeo = new THREE.CylinderGeometry(0.018, 0.018, 0.022, 8);
    rivetGeo.rotateX(Math.PI * 0.5);
    const rivetCoords = [
        [-L.culvertW * 0.5 + 0.06, L.culvertTopY - 0.04, grateZ + 0.032],
        [L.culvertW * 0.5 - 0.06, L.culvertTopY - 0.04, grateZ + 0.032],
        [-L.culvertW * 0.5 + 0.06, L.culvertBotY + 0.04, grateZ + 0.032],
        [L.culvertW * 0.5 - 0.06, L.culvertBotY + 0.04, grateZ + 0.032]
    ];
    for (let i = 0; i < rivetCoords.length; i++) {
        const rv = makeMesh(`grate_rivet_${i + 1}`, rivetGeo, matBrass);
        rv.position.set(rivetCoords[i][0], rivetCoords[i][1], rivetCoords[i][2]);
        grateGroup.add(rv);
    }
    rivetGeo.dispose();

    const lavaGroup = makeGroup('lavafall_assembly');
    animGroup.add(lavaGroup);

    const culvertPool = markNamedPart(makeMesh('lava_culvert_pool', makeRoundedBox(L.culvertW - 0.10, 0.065, 0.36, 0.014, 1, 2.3), matLavaCore, false));
    culvertPool.position.set(0, L.culvertBotY + 0.032, L.wallD * 0.5 - 0.04);
    lavaGroup.add(culvertPool);

    const fallEndY = hasCatchBasin ? L.basinPoolY - 0.02 : 0.03;
    const fallPath = [
        [0, L.culvertBotY + 0.035, L.wallD * 0.5 + 0.05],
        [0, L.culvertBotY - 0.05, L.wallD * 0.5 + 0.17],
        [0, (L.culvertBotY + fallEndY) * 0.52, L.wallD * 0.5 + 0.25],
        [0, fallEndY, L.wallD * 0.5 + 0.29]
    ];
    const fallStations = [
        { t: 0.0, profile: 'rect', scaleX: 0.065, scaleY: 0.66 },
        { t: 0.35, profile: 'rect', scaleX: 0.072, scaleY: 0.58 },
        { t: 0.75, profile: 'rect', scaleX: 0.082, scaleY: 0.64 },
        { t: 1.0, profile: 'rect', scaleX: 0.095, scaleY: 0.74 }
    ];
    const fallGeo = makeLoftSurface(fallPath, fallStations, {
        tubularSeg: 14,
        radialSeg: 10,
        normalHint: [0, 0, 1],
        binormalHint: [1, 0, 0],
        smoothCapNormals: true
    });
    const lavaMain = markNamedPart(makeMesh('lava_fall_main', fallGeo, matLavaCore, false));
    lavaGroup.add(lavaMain);
    fallGeo.dispose();

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const streamPts = [
            [sgn * 0.28, L.culvertBotY + 0.03, L.wallD * 0.5 + 0.04],
            [sgn * 0.31, L.culvertBotY - 0.12, L.wallD * 0.5 + 0.18],
            [sgn * 0.33, (L.culvertBotY + fallEndY) * 0.45, L.wallD * 0.5 + 0.24],
            [sgn * 0.35, fallEndY + 0.02, L.wallD * 0.5 + 0.30]
        ];
        const sGeo = makeTaperedTube(streamPts, [0.045, 0.038, 0.044, 0.062], 12, 8, { profile: 'round' });
        const stream = makeMesh(`lava_stream_${tag}`, sGeo, matEmber, false);
        lavaGroup.add(stream);
        sGeo.dispose();
    }

    let basinGroup = null;
    if (hasCatchBasin) {
        basinGroup = makeGroup('lava_catch_basin');
        animGroup.add(basinGroup);

        const wallThick = 0.12;
        const basinZ = L.wallD * 0.5 + L.basinD * 0.5 - 0.02;

        const basinFloor = makeMesh('basin_floor_slab', makeRoundedBox(L.basinW - 0.04, 0.09, L.basinD - 0.04, 0.012, 1, 2.5), matBasalt);
        basinFloor.position.set(0, 0.045, basinZ);
        basinGroup.add(basinFloor);

        const frontWall = markNamedPart(makeMesh('basin_wall_front', bakeConvexEdgeHighlight(makeRoundedBox(L.basinW, L.basinH, wallThick, 0.014, 2, 2.5)), matTrim));
        frontWall.position.set(0, L.basinH * 0.5, L.wallD * 0.5 + L.basinD - wallThick * 0.5 - 0.02);
        basinGroup.add(frontWall);

        const sideWallGeo = bakeConvexEdgeHighlight(makeRoundedBox(wallThick, L.basinH, L.basinD - wallThick + 0.02, 0.014, 2, 2.5));
        const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.06, L.basinH * 0.72, 0.06, 0.008, 1, 2.6));
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const sw = makeMesh(`basin_wall_${tag}`, sideWallGeo, matTrim);
            sw.position.set(sgn * (L.basinW * 0.5 - wallThick * 0.5), L.basinH * 0.5, L.wallD * 0.5 + (L.basinD - wallThick) * 0.5 - 0.02);
            basinGroup.add(sw);

            const bk = makeMesh(`basin_corner_bracket_${tag}`, bracketGeo, matIron);
            bk.position.set(sgn * (L.basinW * 0.5 - 0.01), L.basinH * 0.5, L.wallD * 0.5 + L.basinD - 0.03);
            basinGroup.add(bk);
        }
        sideWallGeo.dispose();
        bracketGeo.dispose();

        const basinPool = markNamedPart(makeMesh('lava_basin_pool', makeRoundedBox(L.basinW - wallThick * 2 + 0.02, 0.08, L.basinD - wallThick, 0.014, 1, 2.3), matLavaCore, false));
        basinPool.position.set(0, L.basinPoolY, basinZ - 0.04);
        basinGroup.add(basinPool);
    } else {
        const apron = markNamedPart(makeMesh('lava_splash_apron', makeRoundedBox(L.culvertW + 0.14, 0.055, 0.44, 0.018, 1, 2.3), matLavaCore, false));
        apron.position.set(0, 0.028, L.wallD * 0.5 + 0.24);
        lavaGroup.add(apron);
    }

    const slagSpecs = [
        [-0.36, hasCatchBasin ? L.basinPoolY + 0.03 : 0.06, L.wallD * 0.5 + 0.34, 0.085],
        [0.34, hasCatchBasin ? L.basinPoolY + 0.025 : 0.055, L.wallD * 0.5 + 0.28, 0.075],
        [0.02, hasCatchBasin ? L.basinPoolY + 0.03 : 0.06, L.wallD * 0.5 + 0.38, 0.090]
    ];
    for (let i = 0; i < slagSpecs.length; i++) {
        const sg = makeFaceted(makeSmoothBlob(slagSpecs[i][3], { wSeg: 8, hSeg: 6, amp: 0.22, scaleY: 0.58, seed: 100 + i * 17 }));
        const slag = makeMesh(`slag_crust_${i + 1}`, sg, matBasalt);
        slag.position.set(slagSpecs[i][0], slagSpecs[i][1], slagSpecs[i][2]);
        slag.rotation.y = rand() * Math.PI * 2;
        lavaGroup.add(slag);
        sg.dispose();
    }

    if (hasWallBraziers) {
        const bowlGeo = makeLatheProfile([[0, 0], [0.045, 0.01], [0.095, 0.07], [0.115, 0.13], [0.092, 0.135], [0, 0.08]], 10);
        const emberGeo = makeFaceted(new THREE.OctahedronGeometry(0.062, 0));
        const armGeo = makeRoundedBox(0.055, 0.14, 0.15, 0.010, 1, 2.5);
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const bx = sgn * 0.76;
            const by = Math.min(L.wallH - 0.62, 1.88);
            const arm = makeMesh(`brazier_bracket_${tag}`, armGeo, matIron);
            arm.position.set(bx, by, L.wallD * 0.5 + 0.065);
            const bowl = markNamedPart(makeMesh(`brazier_bowl_${tag}`, bowlGeo, matIron));
            bowl.position.set(bx, by + 0.05, L.wallD * 0.5 + 0.13);
            const coals = makeMesh(`brazier_coals_${tag}`, emberGeo, matEmber, false);
            coals.position.set(bx, by + 0.165, L.wallD * 0.5 + 0.13);
            animGroup.add(arm, bowl, coals);
        }
        bowlGeo.dispose();
        emberGeo.dispose();
        armGeo.dispose();
    }

    mountSurfaceDecal('header_rune_plaque', headerMesh, matRunePlaque, [0.46, 0.22], {
        face: '+z',
        surfaceOffset: 0.0045,
        conformToSurface: 'auto',
        offsetUV: [0, 0.06]
    });

    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('lava_splash_fx', animGroup, [0, hasCatchBasin ? L.basinPoolY + 0.04 : 0.08, L.wallD * 0.5 + 0.30], [0, 0, 0], { accepts: ['vfx_impact', 'vfx_status'] });

    addAutoCollider(wallGroup, { name: 'col_wall_main', type: 'box', parentNode: animGroup, layer: 'architecture' });
    if (basinGroup) {
        addAutoCollider(basinGroup, { name: 'col_lava_basin', type: 'box', parentNode: animGroup, layer: 'architecture' });
    }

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