// Asset: colony_stone_villa | Pack: greco_roman | OpenPoly3D V1.0 Recipe
export const meta = {
    id: 'colony_stone_villa',
    name: 'Colony Stone Villa',
    pack: 'greco_roman',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 4.0, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['building_exterior', 'night_windows', 'equippable_sockets'],
    sceneTags: ['building', 'villa', 'colony', 'stone', 'mediterranean', 'greco_roman', 'house', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'travertine_terracotta', options: ['travertine_terracotta', 'coastal_limestone', 'ochre_estate'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        footprintWidth: { type: 'number', group: 'proportion', default: 5.0, min: 4.2, max: 5.8, step: 0.4 },
        floors: { type: 'number', group: 'structure', default: 2, min: 1, max: 2, step: 1 },
        hasPergolaAndChimney: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Travertine Colony Villa',
            values: { colorway: 'travertine_terracotta', accentColor: '', footprintWidth: 5.0, floors: 2, hasPergolaAndChimney: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Coastal Stone Cottage',
            values: { colorway: 'coastal_limestone', accentColor: '', footprintWidth: 4.2, floors: 1, hasPergolaAndChimney: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Grand Governor Estate',
            values: { colorway: 'ochre_estate', accentColor: '', footprintWidth: 5.8, floors: 2, hasPergolaAndChimney: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Lantern Lit Villa',
            values: { colorway: 'travertine_terracotta', accentColor: '#FF9E2C', footprintWidth: 5.0, floors: 2, hasPergolaAndChimney: true, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Single-Story Courtyard Villa',
            values: { colorway: 'coastal_limestone', accentColor: '#FFAE42', footprintWidth: 5.4, floors: 1, hasPergolaAndChimney: true, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['colony_stone_well', 'mediterranean_olive_grove', 'roman_market_stall', 'colony_watchtower'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeLatheProfile, makeFlaredRoof, evalFlaredRoofY, makeSmoothBlob, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['travertine_terracotta', 'coastal_limestone', 'ochre_estate'], 'travertine_terracotta');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const footprintWidth = clamp(options.footprintWidth, 4.2, 5.8, 5.0);
    const floors = clampInt(options.floors, 1, 2, 2);
    const hasPergolaAndChimney = options.hasPergolaAndChimney !== undefined ? Boolean(options.hasPergolaAndChimney) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, footprintWidth, floors, hasPergolaAndChimney, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        travertine_terracotta: {
            plaster: '#EFE3CF', stone: '#B9AE9A', trimStone: '#D9CEB8',
            roof: '#B85334', timber: '#6D482A', shutter: '#3F6B5B',
            foliage: '#4F8F46', blossom: '#D95B7A', terracotta: '#C66642', glow: '#FF9E2C'
        },
        coastal_limestone: {
            plaster: '#F4F1EA', stone: '#9AA3AB', trimStone: '#D5DCE2',
            roof: '#3B6488', timber: '#63462E', shutter: '#2E5B88',
            foliage: '#4C9252', blossom: '#E3728B', terracotta: '#B86245', glow: '#FFAE42'
        },
        ochre_estate: {
            plaster: '#E8C99B', stone: '#A6957E', trimStone: '#D5C0A0',
            roof: '#9D402C', timber: '#5A3A22', shutter: '#6E352B',
            foliage: '#4D823C', blossom: '#E07A48', terracotta: '#BE5D3A', glow: '#FFB038'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.travertine_terracotta;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        floors,
        hasPergolaAndChimney,
        wallTaper: Math.min(0.94, Math.max(0.91, roleProfile.wallTaper || 0.93)),
        plinthW: (footprintWidth + 2.1) * S,
        plinthH: 0.26 * S,
        plinthD: 5.7 * S,
        terraceH: 0.10 * S,
        wallW: footprintWidth * S,
        wallH: (floors === 2 ? 3.55 : 2.30) * S,
        wallD: 3.55 * S,
        roofW: (footprintWidth + 0.92) * S,
        roofD: 4.45 * S,
        pitchH: (floors === 2 ? 1.48 : 1.38) * S,
        roofThick: 0.17 * S,
        roofSag: 0.08 * S,
        porticoW: 2.15 * S,
        porticoD: 1.02 * S,
        porticoH: 2.02 * S,
        pergolaW: 1.18 * S,
        pergolaD: 2.35 * S,
        pergolaH: 2.12 * S
    });

    const matPlaster = makeMat('mat_villa_plaster', 'primary_surface', { color: pal.plaster, roughness: 0.84, metalness: 0.02, aoMode: 'warm', aoBottom: 0.82 });
    const matStone = makeMat('mat_villa_stone', 'stone_mineral', { color: pal.stone, roughness: 0.88, metalness: 0.02, aoMode: 'warm', aoBottom: 0.78 });
    const matTrimStone = makeMat('mat_villa_trim_stone', 'secondary_trim', { color: pal.trimStone, roughness: 0.82, metalness: 0.02, aoMode: 'warm' });
    const matRoof = makeMat('mat_villa_roof', 'primary_surface', { color: pal.roof, roughness: 0.54, metalness: 0.06, microKind: 'roof_tiles', aoMode: 'warm' });
    const matTimber = makeMat('mat_villa_timber', 'wood_natural', { color: pal.timber, roughness: 0.72, metalness: 0.03 });
    const matShutter = makeMat('mat_villa_shutter', 'cloth_accent', { color: pal.shutter, roughness: 0.66, metalness: 0.03 });
    const matIron = makeMat('mat_villa_iron', 'metal_hardware', { color: '#39404A', roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88 });
    const matBrass = makeMat('mat_villa_brass', 'metal_hardware', { color: '#D4A24C', roughness: 0.24, metalness: 0.58, hdrMetalness: 0.90 });
    const matTerracotta = makeMat('mat_villa_terracotta', 'secondary_trim', { color: pal.terracotta, roughness: 0.62, metalness: 0.04 });
    const matFoliage = makeMat('mat_villa_foliage', 'primary_surface', { color: pal.foliage, roughness: 0.78, metalness: 0.02, aoMode: 'warm', aoBottom: 0.74 });
    const matBlossom = makeMat('mat_villa_blossom', 'cloth_accent', { color: pal.blossom, roughness: 0.64, metalness: 0.02 });
    const matGlow = makeMat('mat_villa_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.18,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.travertine_terracotta;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_villa_plaster) matByName.mat_villa_plaster.color.set(p.plaster);
        if (matByName.mat_villa_stone) matByName.mat_villa_stone.color.set(p.stone);
        if (matByName.mat_villa_trim_stone) matByName.mat_villa_trim_stone.color.set(p.trimStone);
        if (matByName.mat_villa_roof) matByName.mat_villa_roof.color.set(p.roof);
        if (matByName.mat_villa_timber) matByName.mat_villa_timber.color.set(p.timber);
        if (matByName.mat_villa_shutter) matByName.mat_villa_shutter.color.set(p.shutter);
        if (matByName.mat_villa_foliage) matByName.mat_villa_foliage.color.set(p.foliage);
        if (matByName.mat_villa_blossom) matByName.mat_villa_blossom.color.set(p.blossom);
        if (matByName.mat_villa_terracotta) matByName.mat_villa_terracotta.color.set(p.terracotta);
        if (matByName.mat_villa_glow) {
            matByName.mat_villa_glow.color.set(g);
            setDayEmissive(matByName.mat_villa_glow, g, 0.18);
            setNightEmissive(matByName.mat_villa_glow, g, 1.45);
        }
    });

    // 1. Stepped Miniature Plinth & Flagstone Terrace
    const plinth = markNamedPart(makeMesh('villa_plinth', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.08 * S, 2, 2.45), matStone));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const terraceW = L.plinthW - 0.18 * S;
    const terraceD = L.plinthD - 0.18 * S;
    const terrace = markNamedPart(makeMesh('villa_terrace', makeRoundedBox(terraceW, L.terraceH, terraceD, 0.04 * S, 2, 2.5), matTrimStone));
    terrace.position.set(0, L.plinthH + L.terraceH * 0.5 - 0.015 * S, 0);
    animGroup.add(terrace);

    const groundY = L.plinthH + L.terraceH - 0.015 * S;
    const wallBaseY = groundY - 0.02 * S;
    const wallHalfW = L.wallW * 0.5;
    const wallHalfD = L.wallD * 0.5;
    const taperDrop = 1 - L.wallTaper;
    const slopeZ = Math.atan2(wallHalfD * taperDrop, L.wallH);
    const slopeX = Math.atan2(wallHalfW * taperDrop, L.wallH);
    const evalTaperAtY = (y) => 1 - taperDrop * Math.max(0, Math.min(1, (y - wallBaseY) / L.wallH));

    // 2. Main Tapered Limestone Villa Body, Dado, Quoins & Cornice
    const wallMesh = markNamedPart(makeMesh('villa_walls', makeRoundedBox(L.wallW, L.wallH, L.wallD, 0.07 * S, 2, 2.45, L.wallTaper), matPlaster));
    wallMesh.position.set(0, wallBaseY + L.wallH * 0.5, 0);
    animGroup.add(wallMesh);

    const dadoH = 0.62 * S;
    const dado = markNamedPart(makeMesh('villa_stone_dado', makeRoundedBox(L.wallW + 0.14 * S, dadoH, L.wallD + 0.14 * S, 0.05 * S, 2, 2.5, 0.985), matStone));
    dado.position.set(0, wallBaseY + dadoH * 0.5, 0);
    animGroup.add(dado);

    const quoinCount = L.floors === 2 ? 7 : 4;
    const quoinStep = (L.wallH - dadoH - 0.14 * S) / quoinCount;
    const quoinWideGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, quoinStep * 0.84, 0.24 * S, 0.028 * S, 1, 2.5));
    const quoinNarrowGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, quoinStep * 0.84, 0.32 * S, 0.028 * S, 1, 2.5));
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            for (let q = 0; q < quoinCount; q++) {
                const qy = wallBaseY + dadoH + (q + 0.5) * quoinStep;
                const tq = evalTaperAtY(qy);
                const qMesh = makeMesh(`quoin_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}_${q}`, q % 2 === 0 ? quoinWideGeo : quoinNarrowGeo, matTrimStone);
                qMesh.position.set(sx * (wallHalfW * tq - 0.02 * S), qy, sz * (wallHalfD * tq - 0.02 * S));
                animGroup.add(qMesh);
            }
        }
    }
    quoinWideGeo.dispose();
    quoinNarrowGeo.dispose();

    if (L.floors === 2) {
        const beltY = wallBaseY + 1.88 * S;
        const tBelt = evalTaperAtY(beltY);
        const belt = makeMesh('villa_belt_course', bakeConvexEdgeHighlight(makeRoundedBox(L.wallW * tBelt + 0.16 * S, 0.14 * S, L.wallD * tBelt + 0.16 * S, 0.03 * S, 2, 2.5)), matTrimStone);
        belt.position.set(0, beltY, 0);
        animGroup.add(belt);
    }

    const corniceY = wallBaseY + L.wallH - 0.09 * S;
    const cornice = makeMesh('villa_eave_cornice', bakeConvexEdgeHighlight(makeRoundedBox(L.wallW * L.wallTaper + 0.22 * S, 0.16 * S, L.wallD * L.wallTaper + 0.22 * S, 0.035 * S, 2, 2.5)), matTrimStone);
    cornice.position.set(0, corniceY, 0);
    animGroup.add(cornice);

    // 3. Flared Terracotta Roof, Gables, Ridge Beam, Finials & Eave Rafters
    const roofBaseY = wallBaseY + L.wallH - 0.05 * S;
    const roofMesh = markNamedPart(makeMesh('villa_flared_roof', makeFlaredRoof(L.roofW, L.pitchH, L.roofD, L.roofThick, L.roofSag, { ridgeAxis: 'x' }), matRoof));
    roofMesh.position.set(0, roofBaseY, 0);
    animGroup.add(roofMesh);

    const ridgeBeam = markNamedPart(makeMesh('villa_ridge_beam', bakeConvexEdgeHighlight(makeRoundedBox(L.roofW + 0.12 * S, 0.20 * S, 0.24 * S, 0.045 * S, 2, 2.5)), matTerracotta));
    ridgeBeam.position.set(0, roofBaseY + L.pitchH + 0.06 * S, 0);
    animGroup.add(ridgeBeam);

    const finialGeo = makeLatheProfile([
        [0, 0], [0.11 * S, 0], [0.12 * S, 0.06 * S], [0.07 * S, 0.14 * S],
        [0.10 * S, 0.22 * S], [0.05 * S, 0.30 * S], [0, 0.34 * S]
    ], 12);
    for (const sx of [-1, 1]) {
        const fin = makeMesh(`villa_ridge_finial_${sx > 0 ? 'l' : 'r'}`, finialGeo, matTrimStone);
        fin.position.set(sx * (L.roofW * 0.48), roofBaseY + L.pitchH + 0.14 * S, 0);
        animGroup.add(fin);
    }
    finialGeo.dispose();

    const gHalfD = L.wallD * L.wallTaper * 0.49;
    const gablePts = [[-gHalfD, -0.02 * S]];
    for (let k = 0; k <= 8; k++) {
        const gz = -gHalfD + (k / 8) * gHalfD * 2;
        const gy = evalFlaredRoofY(L.wallW * L.wallTaper * 0.48, gz, L.roofW, L.pitchH, L.roofD, L.roofSag, 'x') + 0.04 * S;
        gablePts.push([gz, gy]);
    }
    gablePts.push([gHalfD, -0.02 * S]);
    const gableGeo = makeBeveledExtrude(gablePts, 0.20 * S, 0.024 * S, { axis: 'x', cornerRadius: 0.02 * S });
    for (const sx of [-1, 1]) {
        const gable = makeMesh(`villa_gable_${sx > 0 ? 'l' : 'r'}`, gableGeo, matPlaster);
        gable.position.set(sx * (L.wallW * L.wallTaper * 0.46), roofBaseY, 0);
        animGroup.add(gable);
    }
    gableGeo.dispose();

    const rafterGeo = makeRoundedBox(0.11 * S, 0.10 * S, 0.46 * S, 0.02 * S, 1, 2.5);
    const rafterCount = 6;
    for (const sz of [-1, 1]) {
        for (let r = 0; r < rafterCount; r++) {
            const rx = -L.wallW * 0.42 + (r / (rafterCount - 1)) * (L.wallW * 0.84);
            const raft = makeMesh(`eave_rafter_${sz > 0 ? 'f' : 'b'}_${r}`, rafterGeo, matTimber);
            raft.position.set(rx, roofBaseY - 0.04 * S, sz * (wallHalfD * L.wallTaper + 0.14 * S));
            animGroup.add(raft);
        }
    }
    rafterGeo.dispose();

    // 4. Colonnaded Front Portico, Recessed Entry Door & Heraldic Lintel Plaque (+Z)
    const entryX = -0.28 * S;
    const doorZ = wallHalfD * evalTaperAtY(wallBaseY + 0.90 * S) + 0.05 * S;
    const doorFrame = markNamedPart(makeMesh('villa_front_door', makeRecessedPanel(1.16 * S, 1.76 * S, 0.28 * S, 0.12 * S, 0.18 * S, 0.022 * S), matTrimStone));
    doorFrame.position.set(entryX, wallBaseY + 0.88 * S, doorZ);
    animGroup.add(doorFrame);

    const doorLeaf = makeMesh('villa_door_leaf', makeRoundedBox(0.88 * S, 1.50 * S, 0.08 * S, 0.02 * S, 1, 2.5), matTimber);
    doorLeaf.position.set(entryX, wallBaseY + 0.85 * S, doorZ - 0.02 * S);
    animGroup.add(doorLeaf);

    const ringGeo = makeLatheProfile([[0, 0], [0.055 * S, 0], [0.055 * S, 0.028 * S], [0, 0.028 * S]], 10);
    for (const sgn of [-1, 1]) {
        const knocker = makeMesh(`door_knocker_${sgn > 0 ? 'l' : 'r'}`, ringGeo, matBrass);
        knocker.position.set(entryX + sgn * 0.16 * S, wallBaseY + 0.92 * S, doorZ + 0.03 * S);
        knocker.rotation.x = Math.PI * 0.5;
        animGroup.add(knocker);
    }
    ringGeo.dispose();

    const step1 = makeMesh('villa_entry_step_1', makeRoundedBox(1.88 * S, 0.13 * S, 0.78 * S, 0.03 * S, 2, 2.5), matStone);
    step1.position.set(entryX, groundY + 0.055 * S, wallHalfD + 0.52 * S);
    const step2 = makeMesh('villa_entry_step_2', makeRoundedBox(1.56 * S, 0.12 * S, 0.44 * S, 0.028 * S, 2, 2.5), matTrimStone);
    step2.position.set(entryX, groundY + 0.175 * S, wallHalfD + 0.32 * S);
    animGroup.add(step1, step2);

    const colH = L.porticoH - 0.20 * S;
    const colGeo = makeLatheProfile([
        [0, 0], [0.18 * S, 0], [0.18 * S, 0.10 * S], [0.14 * S, 0.16 * S],
        [0.125 * S, colH * 0.45], [0.108 * S, colH - 0.18 * S],
        [0.155 * S, colH - 0.08 * S], [0.175 * S, colH - 0.02 * S], [0, colH]
    ], 14);
    const colZ = Math.min(terraceD * 0.5 - 0.28 * S, wallHalfD + L.porticoD - 0.14 * S);
    for (const sgn of [-1, 1]) {
        const col = markNamedPart(makeMesh(`portico_column_${sgn > 0 ? 'l' : 'r'}`, colGeo, matTrimStone));
        col.position.set(entryX + sgn * (L.porticoW * 0.40), groundY - 0.02 * S, colZ);
        animGroup.add(col);
    }
    colGeo.dispose();

    const porticoBeam = makeMesh('portico_architrave', bakeConvexEdgeHighlight(makeRoundedBox(L.porticoW, 0.24 * S, L.porticoD + 0.14 * S, 0.035 * S, 2, 2.5)), matTrimStone);
    porticoBeam.position.set(entryX, groundY + L.porticoH - 0.12 * S, wallHalfD + (L.porticoD * 0.5));
    animGroup.add(porticoBeam);

    const porticoRoof = markNamedPart(makeMesh('portico_roof', makeRoundedBox(L.porticoW + 0.24 * S, 0.15 * S, L.porticoD + 0.34 * S, 0.04 * S, 2, 2.4), matRoof));
    porticoRoof.position.set(entryX, groundY + L.porticoH + 0.06 * S, wallHalfD + L.porticoD * 0.52);
    porticoRoof.rotation.x = 0.18;
    animGroup.add(porticoRoof);

    const crestMat = makeCanvasDecal('mat_villa_crest', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'desert_sunburst', { bgColor: pal.trimStone, primaryColor: pal.roof, accentColor: '#D4A24C' });
    }, { width: 512, height: 512, roughness: 0.42, metalness: 0.16, clipCircle: true });
    mountSurfaceDecal('villa_portico_crest', porticoBeam, crestMat, [0.36 * S, 0.36 * S], {
        face: '+z', shape: 'circle', surfaceOffset: 0.008 * S, parent: animGroup
    });

    // 5. Shuttered Windows Across All 4 Elevations + Upper Balcony (2-Story)
    const winFrameGeo = makeRecessedPanel(0.76 * S, 0.90 * S, 0.18 * S, 0.08 * S, 0.10 * S, 0.018 * S);
    const winGlassGeo = makeRoundedBox(0.56 * S, 0.70 * S, 0.04 * S, 0.01 * S, 1, 2.6);
    const sillGeo = makeRoundedBox(0.90 * S, 0.09 * S, 0.24 * S, 0.02 * S, 1, 2.5);
    const shutterGeo = makeRoundedBox(0.28 * S, 0.82 * S, 0.055 * S, 0.015 * S, 1, 2.5);

    const winSpecs = [
        [1, wallHalfW * 0.54, wallBaseY + 1.24 * S, 0, '+z'],
        [2, -wallHalfW * 0.42, wallBaseY + 1.24 * S, Math.PI, '-z'],
        [3, wallHalfW * 0.42, wallBaseY + 1.24 * S, Math.PI, '-z'],
        [4, 0, wallBaseY + 1.24 * S, -Math.PI * 0.5, '-x'],
        [5, -0.35 * S, wallBaseY + 1.24 * S, Math.PI * 0.5, '+x']
    ];
    if (L.floors === 2) {
        winSpecs.push(
            [6, entryX, wallBaseY + 2.68 * S, 0, '+z'],
            [7, wallHalfW * 0.54, wallBaseY + 2.68 * S, 0, '+z'],
            [8, 0, wallBaseY + 2.68 * S, Math.PI, '-z'],
            [9, 0, wallBaseY + 2.68 * S, -Math.PI * 0.5, '-x'],
            [10, 0, wallBaseY + 2.68 * S, Math.PI * 0.5, '+x']
        );
    }

    for (const [wi, uCoord, wy, ry, face] of winSpecs) {
        const tw = evalTaperAtY(wy);
        const isZ = face === '+z' || face === '-z';
        const sgn = (face === '+z' || face === '+x') ? 1 : -1;
        const wx = isZ ? uCoord : sgn * (wallHalfW * tw + 0.025 * S);
        const wz = isZ ? sgn * (wallHalfD * tw + 0.025 * S) : uCoord;
        const tilt = isZ ? -slopeZ : -slopeX;

        const wf = makeMesh(`villa_win_frame_${wi}`, winFrameGeo, matTrimStone);
        wf.position.set(wx, wy, wz);
        wf.rotation.set(0, ry, 0);
        wf.rotateX(tilt);

        const wg = makeMesh(`villa_win_glass_${wi}`, winGlassGeo, matGlow, false);
        wg.position.set(wx + Math.sin(ry) * 0.015 * S, wy, wz + Math.cos(ry) * 0.015 * S);
        wg.rotation.set(0, ry, 0);
        wg.rotateX(tilt);

        const ws = makeMesh(`villa_win_sill_${wi}`, sillGeo, matTrimStone);
        ws.position.set(wx + Math.sin(ry) * 0.04 * S, wy - 0.46 * S, wz + Math.cos(ry) * 0.04 * S);
        ws.rotation.y = ry;
        animGroup.add(wf, wg, ws);

        for (const side of [-1, 1]) {
            const sh = makeMesh(`villa_shutter_${wi}_${side > 0 ? 'l' : 'r'}`, shutterGeo, matShutter);
            const perpX = Math.cos(ry) * side * 0.50 * S;
            const perpZ = -Math.sin(ry) * side * 0.50 * S;
            sh.position.set(wx + perpX + Math.sin(ry) * 0.08 * S, wy, wz + perpZ + Math.cos(ry) * 0.08 * S);
            sh.rotation.y = ry + side * (0.28 + (rand() - 0.5) * 0.08);
            animGroup.add(sh);
        }
    }
    winFrameGeo.dispose();
    winGlassGeo.dispose();
    sillGeo.dispose();
    shutterGeo.dispose();

    if (L.floors === 2) {
        const balcY = groundY + L.porticoH + 0.16 * S;
        const balcW = L.porticoW - 0.14 * S;
        const balcD = 0.68 * S;
        const balcZ = wallHalfD * evalTaperAtY(balcY) + balcD * 0.5 - 0.04 * S;
        const balcSlab = markNamedPart(makeMesh('villa_upper_balcony', makeRoundedBox(balcW, 0.12 * S, balcD, 0.025 * S, 2, 2.5), matTrimStone));
        balcSlab.position.set(entryX, balcY, balcZ);
        animGroup.add(balcSlab);

        const railH = 0.52 * S;
        const railTopF = makeMesh('balcony_rail_front', makeRoundedBox(balcW - 0.06 * S, 0.07 * S, 0.07 * S, 0.015 * S, 1, 2.5), matTrimStone);
        railTopF.position.set(entryX, balcY + railH, balcZ + balcD * 0.5 - 0.06 * S);
        animGroup.add(railTopF);

        const postGeoB = makeRoundedBox(0.08 * S, railH, 0.08 * S, 0.015 * S, 1, 2.5);
        for (let b = 0; b < 5; b++) {
            const bx = entryX - (balcW * 0.44) + (b / 4) * (balcW * 0.88);
            const post = makeMesh(`balcony_baluster_${b}`, postGeoB, matTrimStone);
            post.position.set(bx, balcY + railH * 0.5, balcZ + balcD * 0.5 - 0.06 * S);
            animGroup.add(post);
        }
        for (const sgn of [-1, 1]) {
            const sideRail = makeMesh(`balcony_rail_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.07 * S, 0.07 * S, balcD - 0.08 * S, 0.015 * S, 1, 2.5), matTrimStone);
            sideRail.position.set(entryX + sgn * (balcW * 0.44), balcY + railH, balcZ);
            animGroup.add(sideRail);
        }
        postGeoB.dispose();
    }

    // 6. Hero Asymmetry: Side Timber Pergola with Bougainvillea Vines, Stone Chimney & Courtyard Lantern
    if (L.hasPergolaAndChimney) {
        const chimX = -wallHalfW * 0.58;
        const chimZ = -wallHalfD * 0.34;
        const chimH = L.wallH + L.pitchH + 0.52 * S;
        const chimney = markNamedPart(makeMesh('villa_chimney', makeRoundedBox(0.72 * S, chimH, 0.72 * S, 0.05 * S, 2, 2.5, 0.86), matStone));
        chimney.position.set(chimX, wallBaseY + chimH * 0.5, chimZ);
        const chimCap = makeMesh('villa_chimney_cap', makeRoundedBox(0.88 * S, 0.16 * S, 0.88 * S, 0.04 * S, 2, 2.5), matTrimStone);
        chimCap.position.set(chimX, wallBaseY + chimH + 0.04 * S, chimZ);
        animGroup.add(chimney, chimCap);

        const potGeo = makeLatheProfile([[0, 0], [0.11 * S, 0], [0.10 * S, 0.24 * S], [0.13 * S, 0.28 * S], [0, 0.28 * S]], 10);
        for (const dz of [-0.16 * S, 0.16 * S]) {
            const pot = makeMesh(`chimney_pot_${dz > 0 ? 'f' : 'b'}`, potGeo, matTerracotta);
            pot.position.set(chimX, wallBaseY + chimH + 0.10 * S, chimZ + dz);
            animGroup.add(pot);
        }
        potGeo.dispose();

        const pergOuterX = Math.min(terraceW * 0.5 - 0.22 * S, wallHalfW + L.pergolaW - 0.16 * S);
        const pergWallX = wallHalfW * evalTaperAtY(groundY + L.pergolaH) - 0.08 * S;
        const pergCenterZ = 0.24 * S;
        const pergHalfD = L.pergolaD * 0.46;

        const pPostGeo = makeRoundedBox(0.14 * S, L.pergolaH, 0.14 * S, 0.025 * S, 1, 2.5);
        const pBaseGeo = makeRoundedBox(0.24 * S, 0.32 * S, 0.24 * S, 0.03 * S, 1, 2.5);
        for (const sz of [-1, 1]) {
            const pz = pergCenterZ + sz * pergHalfD;
            const pBase = makeMesh(`pergola_plinth_${sz > 0 ? 'f' : 'b'}`, pBaseGeo, matStone);
            pBase.position.set(pergOuterX, groundY + 0.14 * S, pz);
            const pPost = markNamedPart(makeMesh(`pergola_post_${sz > 0 ? 'f' : 'b'}`, pPostGeo, matTimber));
            pPost.position.set(pergOuterX, groundY + L.pergolaH * 0.5, pz);
            animGroup.add(pBase, pPost);
        }
        pPostGeo.dispose();
        pBaseGeo.dispose();

        const pergBeam = makeMesh('pergola_header_beam', makeRoundedBox(0.16 * S, 0.16 * S, L.pergolaD + 0.24 * S, 0.025 * S, 1, 2.5), matTimber);
        pergBeam.position.set(pergOuterX, groundY + L.pergolaH + 0.02 * S, pergCenterZ);
        animGroup.add(pergBeam);

        const spanX = pergOuterX - pergWallX + 0.22 * S;
        const slatGeo = makeRoundedBox(spanX, 0.10 * S, 0.12 * S, 0.02 * S, 1, 2.5);
        for (let sl = 0; sl < 5; sl++) {
            const sz = pergCenterZ - pergHalfD + (sl / 4) * (pergHalfD * 2);
            const slat = makeMesh(`pergola_rafter_${sl}`, slatGeo, matTimber);
            slat.position.set(pergWallX + spanX * 0.5 - 0.06 * S, groundY + L.pergolaH + 0.12 * S, sz);
            animGroup.add(slat);
        }
        slatGeo.dispose();

        const vineGeo = makeSmoothBlob(0.36 * S, { wSeg: 10, hSeg: 8, amp: 0.14, scaleX: 1.35, scaleY: 0.62, scaleZ: 1.25 });
        const blosGeo = makeSmoothBlob(0.14 * S, { wSeg: 8, hSeg: 6, amp: 0.16, scaleX: 1.1, scaleY: 0.85, scaleZ: 1.1 });
        for (const [vi, vx, vy, vz] of [
            [1, pergOuterX - 0.26 * S, groundY + L.pergolaH + 0.26 * S, pergCenterZ - 0.52 * S],
            [2, pergOuterX - 0.16 * S, groundY + L.pergolaH + 0.30 * S, pergCenterZ + 0.10 * S],
            [3, pergOuterX - 0.30 * S, groundY + L.pergolaH + 0.24 * S, pergCenterZ + 0.62 * S]
        ]) {
            const vine = makeMesh(`pergola_vine_${vi}`, vineGeo, matFoliage);
            vine.position.set(vx, vy, vz);
            vine.rotation.y = (rand() - 0.5) * 0.6;
            const blos = makeMesh(`pergola_blossom_${vi}`, blosGeo, matBlossom);
            blos.position.set(vx + 0.18 * S, vy + 0.08 * S, vz + 0.14 * S);
            animGroup.add(vine, blos);
        }
        vineGeo.dispose();
        blosGeo.dispose();

        const lantX = entryX + L.porticoW * 0.40 + 0.18 * S;
        const lantY = groundY + L.porticoH - 0.36 * S;
        makeStrutBetween('lantern_arm', [entryX + L.porticoW * 0.40, lantY + 0.24 * S, colZ], [lantX + 0.14 * S, lantY + 0.24 * S, colZ], 0.022 * S, matIron, { parent: animGroup, embed: 0.02 * S });
        makeStrutBetween('lantern_chain', [lantX + 0.06 * S, lantY + 0.24 * S, colZ], [lantX + 0.06 * S, lantY + 0.08 * S, colZ], 0.012 * S, matIron, { parent: animGroup, embed: 0.015 * S });
        const lantCap = makeMesh('courtyard_lantern_cap', makeLatheProfile([[0, 0], [0.13 * S, 0], [0.06 * S, 0.09 * S], [0, 0.11 * S]], 8), matIron);
        lantCap.position.set(lantX + 0.06 * S, lantY + 0.02 * S, colZ);
        const lantCore = markNamedPart(makeMesh('courtyard_lantern_glow', makeLatheProfile([[0, 0], [0.08 * S, 0.02 * S], [0.095 * S, 0.16 * S], [0, 0.18 * S]], 8), matGlow, false));
        lantCore.position.set(lantX + 0.06 * S, lantY - 0.15 * S, colZ);
        animGroup.add(lantCap, lantCore);
    }

    // 7. Miniature Diorama Planters, Cypress Shrubs & Rear Garden Bench (Clamped Inside Plinth)
    const urnGeo = makeLatheProfile([
        [0, 0], [0.15 * S, 0], [0.13 * S, 0.06 * S], [0.22 * S, 0.22 * S],
        [0.19 * S, 0.36 * S], [0.22 * S, 0.42 * S], [0, 0.42 * S]
    ], 12);
    const shrubGeo = makeSmoothBlob(0.28 * S, { wSeg: 10, hSeg: 8, amp: 0.12, scaleX: 1.05, scaleY: 1.18, scaleZ: 1.05 });
    const urnPositions = [
        [1, Math.max(-terraceW * 0.5 + 0.34 * S, entryX - L.porticoW * 0.56), Math.min(terraceD * 0.5 - 0.34 * S, colZ + 0.04 * S)],
        [2, Math.min(terraceW * 0.5 - 0.34 * S, wallHalfW * 0.78), Math.min(terraceD * 0.5 - 0.34 * S, wallHalfD + 0.55 * S)],
        [3, Math.max(-terraceW * 0.5 + 0.34 * S, -wallHalfW * 0.72), Math.max(-terraceD * 0.5 + 0.34 * S, -wallHalfD - 0.46 * S)]
    ];
    for (const [ui, ux, uz] of urnPositions) {
        const urn = makeMesh(`terracotta_urn_${ui}`, urnGeo, matTerracotta);
        urn.position.set(ux, groundY - 0.015 * S, uz);
        const shrub = makeMesh(`villa_shrub_${ui}`, shrubGeo, matFoliage);
        shrub.position.set(ux, groundY + 0.56 * S, uz);
        shrub.rotation.y = (rand() - 0.5) * 1.2;
        animGroup.add(urn, shrub);
    }
    urnGeo.dispose();
    shrubGeo.dispose();

    const benchZ = Math.max(-terraceD * 0.5 + 0.32 * S, -wallHalfD - 0.42 * S);
    const benchTop = makeMesh('rear_garden_bench_top', makeRoundedBox(1.24 * S, 0.11 * S, 0.40 * S, 0.025 * S, 2, 2.5), matTrimStone);
    benchTop.position.set(0.32 * S, groundY + 0.36 * S, benchZ);
    const benchLegGeo = makeRoundedBox(0.16 * S, 0.34 * S, 0.32 * S, 0.025 * S, 1, 2.5);
    for (const sx of [-1, 1]) {
        const bLeg = makeMesh(`rear_bench_leg_${sx > 0 ? 'l' : 'r'}`, benchLegGeo, matStone);
        bLeg.position.set(0.32 * S + sx * 0.44 * S, groundY + 0.16 * S, benchZ);
        animGroup.add(bLeg);
    }
    benchLegGeo.dispose();
    animGroup.add(benchTop);

    // 8. Standard Building Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [entryX, groundY, Math.min(terraceD * 0.5 - 0.12 * S, colZ + 0.30 * S)], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('roof_mount', animGroup, [0, roofBaseY + L.pitchH + 0.22 * S, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('wall_mount', animGroup, [wallHalfW * evalTaperAtY(wallBaseY + 1.45 * S) + 0.06 * S, wallBaseY + 1.45 * S, -0.55 * S], [0, Math.PI * 0.5, 0], { accepts: ['prop_small'] });

    addAutoCollider(plinth, { name: 'col_villa_plinth', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(wallMesh, { name: 'col_villa_walls', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(roofMesh, { name: 'col_villa_roof', type: 'box', parentNode: animGroup, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}