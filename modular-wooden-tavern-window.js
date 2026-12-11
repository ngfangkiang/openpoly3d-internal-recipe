// Asset: modular_wooden_tavern_window | Pack: modular_building_kit | OpenPoly3D V1.0 Recipe
// Cozy half-timbered 2m modular tavern wall with recessed leaded-glass window, articulated shutters, flower box, and lantern.

export const meta = {
    id: 'modular_wooden_tavern_window',
    name: 'Modular Wooden Tavern Window',
    pack: 'modular_building_kit',
    archetype: 'modular_2m_kit',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'openable_shutters', 'tiling_wall', 'window_sill_mount'],
    sceneTags: ['tavern', 'window', 'wooden', 'modular', 'medieval', 'half_timber', 'cozy'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'warm_oak_plaster', options: ['warm_oak_plaster', 'dark_walnut_stone', 'sage_cottage'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wallHeight: { type: 'number', group: 'proportion', default: 3.0, min: 2.6, max: 3.4, step: 0.2 },
        hasFlowerBox: { type: 'boolean', group: 'structure', default: true },
        hasLanternBracket: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.7, min: 0.0, max: 1.0, step: 0.1 },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Cozy Tavern Window',
            values: { colorway: 'warm_oak_plaster', accentColor: '', wallHeight: 3.0, hasFlowerBox: true, hasLanternBracket: true, openAmount: 0.7, nightMode: false }
        },
        compact_min: {
            label: 'Low Closed Wall',
            values: { colorway: 'warm_oak_plaster', accentColor: '', wallHeight: 2.6, hasFlowerBox: false, hasLanternBracket: false, openAmount: 0.0, nightMode: false }
        },
        grand_max: {
            label: 'Tall Walnut Facade',
            values: { colorway: 'dark_walnut_stone', accentColor: '', wallHeight: 3.4, hasFlowerBox: true, hasLanternBracket: true, openAmount: 1.0, nightMode: false }
        },
        night_or_state: {
            label: 'Candlelit Tavern Night',
            values: { colorway: 'warm_oak_plaster', accentColor: '#FF9E2C', wallHeight: 3.0, hasFlowerBox: true, hasLanternBracket: false, openAmount: 0.8, nightMode: true }
        },
        alt_silhouette: {
            label: 'Sage Cottage Lantern',
            values: { colorway: 'sage_cottage', accentColor: '#FF7A59', wallHeight: 3.2, hasFlowerBox: false, hasLanternBracket: true, openAmount: 0.4, nightMode: false }
        }
    },
    relatedAssets: ['modular_wooden_tavern_door', 'modular_wooden_tavern_wall', 'modular_wooden_tavern_corner', 'hanging_tavern_signboard'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeSmoothBlob,
        makeLatheProfile, makeStrutBetween, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['warm_oak_plaster', 'dark_walnut_stone', 'sage_cottage'], 'warm_oak_plaster');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wallHeight = clamp(options.wallHeight, 2.6, 3.4, 3.0);
    const hasFlowerBox = options.hasFlowerBox !== undefined ? Boolean(options.hasFlowerBox) : true;
    const hasLanternBracket = options.hasLanternBracket !== undefined ? Boolean(options.hasLanternBracket) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.7);
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, wallHeight, hasFlowerBox, hasLanternBracket, openAmount, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: 'modular_2m_kit', sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        warm_oak_plaster: {
            plaster: '#E8DEC8', stone: '#7C828C', stoneTrim: '#5F6670',
            timber: '#8C5B34', timberDark: '#5E3B20', shutter: '#9C6B3F',
            iron: '#363C45', brass: '#D4A24C', glass: '#E8B86B',
            glow: '#FF9E2C', foliage: '#4B8E44', blossom: '#E05A52', soil: '#4A3626'
        },
        dark_walnut_stone: {
            plaster: '#D4CBB8', stone: '#686F7A', stoneTrim: '#4C525C',
            timber: '#5A3A22', timberDark: '#3E2716', shutter: '#6E4726',
            iron: '#2E333B', brass: '#C99642', glass: '#E6AE5C',
            glow: '#FF9424', foliage: '#3B7A44', blossom: '#D97B38', soil: '#3D2B1E'
        },
        sage_cottage: {
            plaster: '#E3E6D8', stone: '#868C8A', stoneTrim: '#666D6B',
            timber: '#7A5436', timberDark: '#523622', shutter: '#557B62',
            iron: '#3A414A', brass: '#D4A24C', glass: '#EBD08A',
            glow: '#FFB247', foliage: '#4C9148', blossom: '#FF7A59', soil: '#4D3828'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.warm_oak_plaster;
    const glowHex = resolveHex(accentColor, pal.glow);
    const blossomHex = resolveHex(accentColor, pal.blossom);

    const L = strictLayout({
        wallW: 2.0,
        wallH: wallHeight,
        wallD: 0.32,
        dadoH: 0.56,
        dadoCapH: 0.06,
        corniceH: 0.24,
        winW: 0.96,
        winH: 1.08,
        winBotY: 1.04,
        winTopY: 2.12,
        shutterW: 0.465,
        shutterH: 1.04,
        shutterD: 0.042,
        sillW: 1.18,
        sillH: 0.072,
        sillD: 0.48,
        smoothness: roleProfile.smoothness || 2.4
    });

    const matPlaster = makeMat('mat_tavern_plaster', 'primary_surface', {
        color: pal.plaster, roughness: 0.86, metalness: 0.02, aoYRange: [0, L.wallH]
    });
    const matStone = makeMat('mat_tavern_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.89, metalness: 0.02, aoYRange: [0, L.wallH]
    });
    const matStoneTrim = makeMat('mat_tavern_stone_trim', 'stone_mineral', {
        color: pal.stoneTrim, roughness: 0.84, metalness: 0.04, aoYRange: [0, L.wallH]
    });
    const matTimber = makeMat('mat_tavern_timber', 'wood_natural', {
        color: pal.timber, roughness: 0.74, metalness: 0.03, aoYRange: [0, L.wallH]
    });
    const matTimberDark = makeMat('mat_tavern_timber_dark', 'wood_natural', {
        color: pal.timberDark, roughness: 0.76, metalness: 0.03, aoYRange: [0, L.wallH]
    });
    const matShutter = makeMat('mat_tavern_shutter', 'secondary_trim', {
        color: pal.shutter, roughness: 0.70, metalness: 0.04, microKind: 'wood'
    });
    const matIron = makeMat('mat_tavern_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.86
    });
    const matBrass = makeMat('mat_tavern_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.58, hdrMetalness: 0.90
    });
    const matWindowGlass = makeMat('mat_tavern_window_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.14, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.35 : 0.16,
        dayEmissive: pal.glass, dayEmissiveIntensity: 0.16,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });
    const matLanternGlow = makeMat('mat_tavern_lantern_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.32,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.32,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });
    const matFoliage = makeMat('mat_tavern_foliage', 'cloth_accent', {
        color: pal.foliage, roughness: 0.78, metalness: 0.02
    });
    const matBlossom = makeMat('mat_tavern_blossom', 'cloth_accent', {
        color: blossomHex, roughness: 0.56, metalness: 0.04
    });
    const matSoil = makeMat('mat_tavern_soil', 'stone_mineral', {
        color: pal.soil, roughness: 0.91, metalness: 0.01
    });

    const decalCrestMat = makeCanvasDecal('mat_tavern_crest_decal', (ctx, w, h) => {
        drawCivilizationMotif(ctx, w, h, 'medieval_heraldry', {
            bgColor: pal.timberDark, primaryColor: pal.brass, accentColor: pal.plaster, transparentBg: false
        });
        ctx.strokeStyle = pal.brass;
        ctx.lineWidth = 8;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = pal.plaster;
        ctx.font = 'bold 28px serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('TAVERN', w * 0.5, h * 0.84, w * 0.78);
    }, { width: 256, height: 256, roughness: 0.55, metalness: 0.12, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.warm_oak_plaster;
        const gHex = rHex(applied.accentColor, p.glow);
        const bHex = rHex(applied.accentColor, p.blossom);
        if (matByName.mat_tavern_plaster) matByName.mat_tavern_plaster.color.set(p.plaster);
        if (matByName.mat_tavern_stone) matByName.mat_tavern_stone.color.set(p.stone);
        if (matByName.mat_tavern_stone_trim) matByName.mat_tavern_stone_trim.color.set(p.stoneTrim);
        if (matByName.mat_tavern_timber) matByName.mat_tavern_timber.color.set(p.timber);
        if (matByName.mat_tavern_timber_dark) matByName.mat_tavern_timber_dark.color.set(p.timberDark);
        if (matByName.mat_tavern_shutter) matByName.mat_tavern_shutter.color.set(p.shutter);
        if (matByName.mat_tavern_foliage) matByName.mat_tavern_foliage.color.set(p.foliage);
        if (matByName.mat_tavern_blossom) matByName.mat_tavern_blossom.color.set(bHex);
        if (matByName.mat_tavern_window_glass) {
            matByName.mat_tavern_window_glass.color.set(p.glass);
            setDayEmissive(matByName.mat_tavern_window_glass, p.glass, 0.16);
            setNightEmissive(matByName.mat_tavern_window_glass, gHex, 1.35);
        }
        if (matByName.mat_tavern_lantern_glow) {
            matByName.mat_tavern_lantern_glow.color.set(gHex);
            setDayEmissive(matByName.mat_tavern_lantern_glow, gHex, 0.32);
            setNightEmissive(matByName.mat_tavern_lantern_glow, gHex, 1.65);
        }
    });

    // ---- Tier 1: Stone Dado Base & Water-Table Cap (strict 2.000m flat X mating) ----
    const dadoMesh = markNamedPart(makeMesh(
        'wall_stone_dado',
        makeRoundedBox(L.wallW, L.dadoH, L.wallD + 0.036, 0.012, { segments: 1, smoothness: L.smoothness, flatAxes: ['x'] }),
        matStone
    ));
    dadoMesh.position.set(0, L.dadoH * 0.5, 0);
    animGroup.add(dadoMesh);

    const dadoTopY = L.dadoH + L.dadoCapH;
    const dadoCap = markNamedPart(makeMesh(
        'wall_dado_cap',
        bakeConvexEdgeHighlight(makeRoundedBox(L.wallW - 0.016, L.dadoCapH, L.wallD + 0.068, 0.012, 1, L.smoothness)),
        matStoneTrim
    ));
    dadoCap.position.set(0, L.dadoH + L.dadoCapH * 0.5, 0);
    animGroup.add(dadoCap);

    const stoneReliefData = [
        [-0.72, 0.22, 0.184, 0.28, 0.15], [0.68, 0.34, 0.184, 0.26, 0.14],
        [-0.22, 0.18, 0.184, 0.30, 0.13], [0.24, 0.38, -0.184, 0.28, 0.14],
        [-0.64, 0.32, -0.184, 0.24, 0.15]
    ];
    for (let i = 0; i < stoneReliefData.length; i++) {
        const [sx, sy, sz, sw, sh] = stoneReliefData[i];
        const block = makeMesh(`dado_ashlar_${i + 1}`, makeRoundedBox(sw, sh, 0.022, 0.007, 1, 2.4), matStoneTrim);
        block.position.set(sx, sy, sz);
        animGroup.add(block);
    }

    // ---- Tier 2: Half-Timbered Plaster Wall (Non-Overlapping Bays Around Window) ----
    const apronH = L.winBotY - dadoTopY;
    const apronMesh = markNamedPart(makeMesh(
        'wall_plaster_apron',
        makeRoundedBox(L.wallW, apronH, L.wallD, 0.010, { segments: 1, smoothness: L.smoothness, flatAxes: ['x'] }),
        matPlaster
    ));
    apronMesh.position.set(0, dadoTopY + apronH * 0.5, 0);
    animGroup.add(apronMesh);

    const sidePierW = (L.wallW - L.winW) * 0.5;
    const pierGeo = makeRoundedBox(sidePierW, L.winH, L.wallD, 0.010, { segments: 1, smoothness: L.smoothness, flatAxes: ['x'] });
    for (const sgn of [-1, 1]) {
        const tag = sgn < 0 ? 'l' : 'r';
        const pier = markNamedPart(makeMesh(`wall_plaster_pier_${tag}`, pierGeo, matPlaster));
        pier.position.set(sgn * (L.winW * 0.5 + sidePierW * 0.5), L.winBotY + L.winH * 0.5, 0);
        animGroup.add(pier);
    }
    pierGeo.dispose();

    const corniceBotY = L.wallH - L.corniceH;
    const headerH = corniceBotY - L.winTopY;
    const headerMesh = markNamedPart(makeMesh(
        'wall_plaster_header',
        makeRoundedBox(L.wallW, headerH, L.wallD, 0.010, { segments: 1, smoothness: L.smoothness, flatAxes: ['x'] }),
        matPlaster
    ));
    headerMesh.position.set(0, L.winTopY + headerH * 0.5, 0);
    animGroup.add(headerMesh);

    // ---- Half-Timber Framing (Front & Back, strictly inset inside |x| <= 0.985m) ----
    const postH = corniceBotY - dadoTopY;
    const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11, postH, L.wallD + 0.044, 0.012, 1, L.smoothness));
    for (const sgn of [-1, 1]) {
        const tag = sgn < 0 ? 'l' : 'r';
        const post = markNamedPart(makeMesh(`timber_post_${tag}`, postGeo, matTimber));
        post.position.set(sgn * 0.925, dadoTopY + postH * 0.5, 0);
        animGroup.add(post);
    }
    postGeo.dispose();

    const midRail = markNamedPart(makeMesh(
        'timber_mid_rail',
        bakeConvexEdgeHighlight(makeRoundedBox(1.94, 0.088, L.wallD + 0.048, 0.010, 1, L.smoothness)),
        matTimber
    ));
    midRail.position.set(0, dadoTopY + apronH * 0.42, 0);
    animGroup.add(midRail);

    const lintelBeam = markNamedPart(makeMesh(
        'timber_window_lintel',
        bakeConvexEdgeHighlight(makeRoundedBox(1.36, 0.115, L.wallD + 0.062, 0.014, 1, L.smoothness)),
        matTimberDark
    ));
    lintelBeam.position.set(0, L.winTopY + 0.058, 0);
    animGroup.add(lintelBeam);

    for (const zSgn of [-1, 1]) {
        const zTag = zSgn > 0 ? 'f' : 'b';
        const zFace = zSgn * (L.wallD * 0.5 + 0.014);
        for (const xSgn of [-1, 1]) {
            const xTag = xSgn < 0 ? 'l' : 'r';
            const braceTop = makeStrutBetween(
                `timber_brace_top_${zTag}_${xTag}`,
                [xSgn * 0.89, L.winTopY + 0.06, zFace],
                [xSgn * 0.56, corniceBotY - 0.02, zFace],
                [0.036, 0.036], matTimber, { embed: 0.015, radialSeg: 4, parent: animGroup }
            );
            braceTop.rotation.y += 0;
            const braceBot = makeStrutBetween(
                `timber_brace_bot_${zTag}_${xTag}`,
                [xSgn * 0.89, dadoTopY + 0.04, zFace],
                [xSgn * 0.60, L.winBotY - 0.04, zFace],
                [0.032, 0.032], matTimber, { embed: 0.015, radialSeg: 4, parent: animGroup }
            );
            braceBot.rotation.y += 0;
        }
    }

    // ---- Tier 3: Timber Cornice, Eave Cap & Modillion Corbels ----
    const friezeMesh = markNamedPart(makeMesh(
        'wall_timber_frieze',
        makeRoundedBox(L.wallW, 0.14, L.wallD + 0.052, 0.010, { segments: 1, smoothness: L.smoothness, flatAxes: ['x'] }),
        matTimber
    ));
    friezeMesh.position.set(0, corniceBotY + 0.07, 0);
    animGroup.add(friezeMesh);

    const corniceCap = markNamedPart(makeMesh(
        'wall_timber_cornice',
        bakeConvexEdgeHighlight(makeRoundedBox(L.wallW - 0.016, 0.10, L.wallD + 0.148, 0.014, 1, L.smoothness)),
        matTimberDark
    ));
    corniceCap.position.set(0, L.wallH - 0.05, 0);
    animGroup.add(corniceCap);

    const corbelPts = [[0, 0], [0.09, 0], [0.09, -0.05], [0.04, -0.12], [0, -0.12]];
    const corbelGeo = makeBeveledExtrude(corbelPts, 0.068, 0.007, { axis: 'x', cornerRadius: 0.008 });
    for (const [ci, cx] of [-0.76, -0.26, 0.26, 0.76].entries()) {
        const corbF = makeMesh(`cornice_corbel_f_${ci + 1}`, corbelGeo, matTimberDark);
        corbF.position.set(cx, L.wallH - 0.09, L.wallD * 0.5 + 0.015);
        animGroup.add(corbF);
    }
    for (const [ci, cx] of [-0.62, 0.62].entries()) {
        const corbB = makeMesh(`cornice_corbel_b_${ci + 1}`, corbelGeo, matTimberDark);
        corbB.rotation.y = Math.PI;
        corbB.position.set(cx, L.wallH - 0.09, -(L.wallD * 0.5 + 0.015));
        animGroup.add(corbB);
    }
    corbelGeo.dispose();

    // ---- Recessed Window Casing, Leaded Glass, Mullions & Sills ----
    const winCenterY = L.winBotY + L.winH * 0.5;
    const casingMesh = markNamedPart(makeMesh(
        'window_timber_casing',
        makeRecessedPanel(L.winW, L.winH, L.wallD + 0.02, 0.068, 0.20, 0.010, { omitBack: true }),
        matTimberDark
    ));
    casingMesh.position.set(0, winCenterY, 0);
    casingMesh.userData.aoOccluder = false;
    animGroup.add(casingMesh);

    const sillMesh = markNamedPart(makeMesh(
        'window_oak_sill',
        bakeConvexEdgeHighlight(makeRoundedBox(L.sillW, L.sillH, L.sillD, 0.014, 1, L.smoothness)),
        matTimberDark
    ));
    sillMesh.position.set(0, L.winBotY - 0.016, 0.024);
    animGroup.add(sillMesh);

    const glassCore = markNamedPart(makeMesh(
        'window_leaded_glass',
        makeRoundedBox(L.winW - 0.11, L.winH - 0.11, 0.032, 0.004, 1, 2.2),
        matWindowGlass
    ));
    glassCore.position.set(0, winCenterY, 0);
    animGroup.add(glassCore);

    const mullionV = makeMesh('window_mullion_v', makeRoundedBox(0.044, L.winH - 0.09, 0.056, 0.007, 1, 2.4), matTimberDark);
    mullionV.position.set(0, winCenterY, 0);
    animGroup.add(mullionV);

    const mullionH = makeMesh('window_mullion_h', makeRoundedBox(L.winW - 0.09, 0.044, 0.064, 0.007, 1, 2.4), matTimberDark);
    mullionH.position.set(0, winCenterY + 0.06, 0);
    animGroup.add(mullionH);

    const cameGeoV = makeRoundedBox(0.016, L.winH - 0.11, 0.044, 0.003, 1, 2.2);
    for (const [ci, cx] of [-0.21, 0.21].entries()) {
        const came = makeMesh(`window_lead_came_v_${ci + 1}`, cameGeoV, matIron);
        came.position.set(cx, winCenterY, 0);
        animGroup.add(came);
    }
    cameGeoV.dispose();

    const cameGeoH = makeRoundedBox(L.winW - 0.11, 0.016, 0.048, 0.003, 1, 2.2);
    for (const [ci, cy] of [winCenterY - 0.22, winCenterY + 0.30].entries()) {
        const came = makeMesh(`window_lead_came_h_${ci + 1}`, cameGeoH, matIron);
        came.position.set(0, cy, 0);
        animGroup.add(came);
    }
    cameGeoH.dispose();

    // ---- Tavern Crest Plaque & Surface Decal on Upper Header ----
    const crestPlaque = markNamedPart(makeMesh(
        'tavern_crest_plaque',
        bakeConvexEdgeHighlight(makeRoundedBox(0.30, 0.24, 0.036, 0.009, 1, L.smoothness)),
        matTimberDark
    ));
    const crestY = Math.min(corniceBotY - 0.16, L.winTopY + 0.24);
    crestPlaque.position.set(0, crestY, L.wallD * 0.5 + 0.018);
    animGroup.add(crestPlaque);

    mountSurfaceDecal('tavern_crest_decal', crestPlaque, decalCrestMat, [0.24, 0.19], {
        face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: animGroup
    });

    // ---- Articulated Hinged Wooden Shutters (door_l_pivot, door_r_pivot) ----
    const openRad = openAmount * (150 * Math.PI / 180);
    const hingeZ = L.wallD * 0.5 + 0.045;
    const hingeBaseY = L.winBotY + 0.022;
    const strapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.shutterW * 0.84, 0.056, L.shutterD + 0.018, 0.006, 1, 2.6));
    const knuckleGeo = new THREE.CylinderGeometry(0.018, 0.018, 0.072, 8);
    const rRing = 0.034;
    const ringGeo = new THREE.TorusGeometry(rRing, 0.008, 6, 12);
    const studGeo = new THREE.CylinderGeometry(0.010, 0.010, L.shutterD + 0.026, 6);
    studGeo.rotateX(Math.PI * 0.5);

    for (const sgn of [-1, 1]) {
        const tag = sgn < 0 ? 'l' : 'r';
        const isLeft = sgn < 0;
        const pivotX = sgn * (L.winW * 0.5);
        const pivot = markNamedPart(mountPivotAtLocal(`door_${tag}_pivot`, animGroup, [pivotX, hingeBaseY, hingeZ], {
            role: 'door_hinge', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
            limitsDeg: { y: isLeft ? [-155, 0] : [0, 155] }, defaultOpenRatio: openAmount
        }));
        const shutterOff = makeOffsetGroup(pivot, `shutter_${tag}_open_offset`, {
            rot: [0, isLeft ? -openRad : openRad, 0]
        });

        const leafDir = isLeft ? 1 : -1;
        const leafCenterX = leafDir * (L.shutterW * 0.5);

        const leaf = markNamedPart(makeMesh(
            `shutter_leaf_${tag}`,
            makeRoundedBox(L.shutterW, L.shutterH, L.shutterD, 0.010, 2, L.smoothness),
            matShutter
        ));
        leaf.position.set(leafCenterX, L.shutterH * 0.5, 0);
        shutterOff.add(leaf);

        const trimTop = makeMesh(`shutter_rail_top_${tag}`, makeRoundedBox(L.shutterW - 0.03, 0.078, L.shutterD + 0.012, 0.007, 1, 2.4), matTimber);
        trimTop.position.set(leafCenterX, L.shutterH - 0.11, 0);
        const trimBot = makeMesh(`shutter_rail_bot_${tag}`, makeRoundedBox(L.shutterW - 0.03, 0.078, L.shutterD + 0.012, 0.007, 1, 2.4), matTimber);
        trimBot.position.set(leafCenterX, 0.11, 0);
        shutterOff.add(trimTop, trimBot);

        for (const [si, sy] of [[1, 0.24], [2, L.shutterH - 0.24]]) {
            const strap = makeMesh(`shutter_strap_${tag}_${si}`, strapGeo, matIron);
            strap.position.set(leafDir * (L.shutterW * 0.44), sy, 0);
            shutterOff.add(strap);

            const knuckle = makeMesh(`shutter_knuckle_${tag}_${si}`, knuckleGeo, matIron);
            knuckle.position.set(0, sy, -0.008);
            shutterOff.add(knuckle);

            const stud = makeMesh(`shutter_stud_${tag}_${si}`, studGeo, matBrass);
            stud.position.set(leafDir * (L.shutterW * 0.72), sy, 0);
            shutterOff.add(stud);
        }

        const handleRing = makeMesh(`shutter_handle_${tag}`, ringGeo, matBrass);
        handleRing.position.set(leafDir * (L.shutterW * 0.80), L.shutterH * 0.5, L.shutterD * 0.5 + 0.014);
        shutterOff.add(handleRing);
    }
    strapGeo.dispose();
    knuckleGeo.dispose();
    ringGeo.dispose();
    studGeo.dispose();

    // ---- Optional Structure 1: Hanging Wooden Flower Box & Blossoms ----
    if (hasFlowerBox) {
        const boxW = 0.88;
        const boxH = 0.19;
        const boxD = 0.21;
        const boxY = L.winBotY - 0.155;
        const boxZ = L.wallD * 0.5 + 0.125;

        const flowerBox = markNamedPart(makeMesh(
            'window_flower_box',
            bakeConvexEdgeHighlight(makeRoundedBox(boxW, boxH, boxD, 0.014, 1, L.smoothness, 1.12)),
            matTimber
        ));
        flowerBox.position.set(0, boxY, boxZ);
        animGroup.add(flowerBox);

        const soilBed = makeMesh('flower_box_soil', makeRoundedBox(boxW - 0.05, 0.045, boxD - 0.05, 0.008, 1, 2.2), matSoil);
        soilBed.position.set(0, boxY + boxH * 0.5 - 0.012, boxZ);
        animGroup.add(soilBed);

        const bandGeo = makeRoundedBox(0.036, boxH + 0.012, boxD + 0.022, 0.005, 1, 2.6);
        for (const [bi, bx] of [-0.30, 0.30].entries()) {
            const band = makeMesh(`flower_box_band_${bi + 1}`, bandGeo, matIron);
            band.position.set(bx, boxY, boxZ);
            animGroup.add(band);

            const bracket = makeStrutBetween(
                `flower_box_corbel_${bi + 1}`,
                [bx, boxY - 0.14, L.wallD * 0.5 - 0.015],
                [bx, boxY - 0.05, boxZ + 0.04],
                [0.026, 0.022], matTimberDark, { embed: 0.018, radialSeg: 4, parent: animGroup }
            );
            bracket.rotation.y += 0;
        }
        bandGeo.dispose();

        const foliageSpots = [[-0.26, 0.11, 1.05], [0.0, 0.125, 1.18], [0.26, 0.105, 1.02]];
        for (let i = 0; i < foliageSpots.length; i++) {
            const [fx, rFoliage, sx] = foliageSpots[i];
            const bush = makeMesh(
                `flower_foliage_${i + 1}`,
                makeSmoothBlob(rFoliage, { wSeg: 10, hSeg: 8, amp: 0.16, freq: 3.0, scaleX: sx, scaleY: 0.78, scaleZ: 0.88, seed: 31 + i * 7 }),
                matFoliage
            );
            bush.position.set(fx, boxY + boxH * 0.5 + 0.045, boxZ + 0.01);
            animGroup.add(bush);
        }

        const blossomSpots = [[-0.30, 0.08, 0.05], [-0.10, 0.11, 0.06], [0.12, 0.10, 0.04], [0.29, 0.075, 0.055]];
        const blossomGeo = makeSmoothBlob(0.036, { wSeg: 8, hSeg: 6, amp: 0.12, freq: 4.0, seed: 99 });
        for (let i = 0; i < blossomSpots.length; i++) {
            const [bx, by, bz] = blossomSpots[i];
            const bloom = makeMesh(`flower_blossom_${i + 1}`, blossomGeo, matBlossom);
            bloom.position.set(bx, boxY + boxH * 0.5 + by, boxZ + bz);
            animGroup.add(bloom);
        }
        blossomGeo.dispose();
    }

    // ---- Optional Structure 2: Asymmetric Wrought-Iron Hanging Tavern Lantern ----
    if (hasLanternBracket) {
        const lanX = 0.68;
        const lanTopY = Math.min(corniceBotY - 0.08, L.winTopY + 0.44);
        const lanZ = L.wallD * 0.5 + 0.22;

        const backPlate = markNamedPart(makeMesh(
            'lantern_wall_plate',
            bakeConvexEdgeHighlight(makeRoundedBox(0.085, 0.22, 0.028, 0.008, 1, 2.5)),
            matIron
        ));
        backPlate.position.set(lanX, lanTopY - 0.04, L.wallD * 0.5 + 0.012);
        animGroup.add(backPlate);

        makeStrutBetween(
            'lantern_arm_top',
            [lanX, lanTopY + 0.03, L.wallD * 0.5],
            [lanX, lanTopY + 0.03, lanZ + 0.02],
            [0.015, 0.013], matIron, { embed: 0.015, radialSeg: 6, parent: animGroup }
        );
        makeStrutBetween(
            'lantern_arm_brace',
            [lanX, lanTopY - 0.11, L.wallD * 0.5],
            [lanX, lanTopY + 0.02, lanZ - 0.04],
            [0.012, 0.011], matIron, { embed: 0.015, radialSeg: 6, parent: animGroup }
        );

        const capGeo = makeLatheProfile([[0, 0.09], [0.022, 0.08], [0.088, 0.0], [0, 0.0]], 8);
        const lanternCap = markNamedPart(makeMesh('lantern_roof_cap', capGeo, matIron));
        lanternCap.position.set(lanX, lanTopY - 0.085, lanZ);
        animGroup.add(lanternCap);
        capGeo.dispose();

        const lanternCore = markNamedPart(makeMesh(
            'lantern_glow_core',
            makeRoundedBox(0.095, 0.13, 0.095, 0.014, 1, 2.2),
            matLanternGlow,
            false
        ));
        lanternCore.position.set(lanX, lanTopY - 0.15, lanZ);
        animGroup.add(lanternCore);

        const lanternBase = makeMesh(
            'lantern_iron_base',
            makeRoundedBox(0.115, 0.036, 0.115, 0.008, 1, 2.5),
            matIron
        );
        lanternBase.position.set(lanX, lanTopY - 0.228, lanZ);
        animGroup.add(lanternBase);

        const cagePostGeo = makeRoundedBox(0.014, 0.145, 0.014, 0.003, 1, 2.2);
        for (const [pi, [ox, oz]] of [[-0.048, 0.048], [0.048, 0.048], [-0.048, -0.048], [0.048, -0.048]].entries()) {
            const cPost = makeMesh(`lantern_cage_post_${pi + 1}`, cagePostGeo, matIron);
            cPost.position.set(lanX + ox, lanTopY - 0.15, lanZ + oz);
            animGroup.add(cPost);
        }
        cagePostGeo.dispose();
    }

    // ---- Sockets & Analytical Colliders ----
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('window_sill', animGroup, [0, L.winBotY + 0.022, L.wallD * 0.5 + 0.08], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('wall_mount', animGroup, [-0.72, L.winTopY + 0.24, L.wallD * 0.5 + 0.02], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addAutoCollider(animGroup, { name: 'col_tavern_window_wall', type: 'box', parentNode: animGroup, layer: 'architecture' });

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