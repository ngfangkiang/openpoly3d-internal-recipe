// Asset: isometric_roof_tile | Pack: modular_building_kit | OpenPoly3D V1.0 Recipe
// 2m x 2m grid-locked stylized isometric pitched roof tile with overlapping shingle courses,
// exposed timber rafters, gutters, optional recessed dormer window, and asymmetric brick chimney.

export const meta = {
    id: 'isometric_roof_tile',
    name: 'Isometric Roof Tile',
    pack: 'modular_building_kit',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'tiling_roof', 'isometric_building_kit'],
    sceneTags: ['isometric', 'roof', 'tile', 'modular', 'building', 'architecture', 'stylized'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 35, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'terracotta_village', options: ['terracotta_village', 'slate_manor', 'emerald_pagoda', 'copper_atelier'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        roofPitch: { type: 'number', group: 'proportion', default: 0.72, min: 0.48, max: 0.96, step: 0.12 },
        shingleRows: { type: 'number', group: 'structure', default: 4, min: 3, max: 5, step: 1 },
        roofFeature: { type: 'select', group: 'structure', default: 'dormer_chimney', options: ['clean_slope', 'dormer_window', 'brick_chimney', 'dormer_chimney'] },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Village Terracotta Hero', values: { colorway: 'terracotta_village', accentColor: '', roofPitch: 0.72, shingleRows: 4, roofFeature: 'dormer_chimney', nightMode: false } },
        compact_min: { label: 'Low Slate Clean Slope', values: { colorway: 'slate_manor', accentColor: '', roofPitch: 0.48, shingleRows: 3, roofFeature: 'clean_slope', nightMode: false } },
        grand_max: { label: 'Steep Copper Atelier', values: { colorway: 'copper_atelier', accentColor: '', roofPitch: 0.96, shingleRows: 5, roofFeature: 'dormer_chimney', nightMode: false } },
        night_or_state: { label: 'Warm Lantern Night', values: { colorway: 'terracotta_village', accentColor: '#FF9E2C', roofPitch: 0.72, shingleRows: 4, roofFeature: 'dormer_window', nightMode: true } },
        alt_silhouette: { label: 'Emerald Chimney Roof', values: { colorway: 'emerald_pagoda', accentColor: '#FFD166', roofPitch: 0.84, shingleRows: 5, roofFeature: 'brick_chimney', nightMode: false } }
    },
    relatedAssets: ['isometric_roof_corner_tile', 'isometric_roof_ridge_cap', 'isometric_timber_wall_tile', 'isometric_dormer_window_module'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile, makeMat, makeMesh, makeCanvasDecal, mountSurfaceDecal,
        makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeFlaredRoof, evalFlaredRoofY,
        makeLatheProfile, makeFaceted, bakeConvexEdgeHighlight, registerStyleUpdater,
        markNamedPart, addSocket, addCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['terracotta_village', 'slate_manor', 'emerald_pagoda', 'copper_atelier'], 'terracotta_village');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const roofPitch = clamp(options.roofPitch, 0.48, 0.96, 0.72);
    const shingleRows = clampInt(options.shingleRows, 3, 5, 4);
    const roofFeature = pick(options.roofFeature, ['clean_slope', 'dormer_window', 'brick_chimney', 'dormer_chimney'], 'dormer_chimney');
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, roofPitch, shingleRows, roofFeature, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        terracotta_village: { tile: '#C45B3B', tileAlt: '#AD4A2E', ridge: '#D9724E', wood: '#8B5E3C', woodDark: '#5E3D24', stone: '#8B867E', metal: '#4B525C', glassDay: '#5C8EA8', glow: '#FF9E2C' },
        slate_manor: { tile: '#536070', tileAlt: '#434F5E', ridge: '#6A788A', wood: '#6B492D', woodDark: '#47301E', stone: '#7C828C', metal: '#3C434D', glassDay: '#6C98B2', glow: '#FFB347' },
        emerald_pagoda: { tile: '#2F7D63', tileAlt: '#24634E', ridge: '#D4A24C', wood: '#7A462B', woodDark: '#4F2B1A', stone: '#8D897F', metal: '#C89B4B', glassDay: '#74A9B8', glow: '#FFD166' },
        copper_atelier: { tile: '#4E8C7C', tileAlt: '#3F7366', ridge: '#B86E42', wood: '#7D5434', woodDark: '#523620', stone: '#767B82', metal: '#B86E42', glassDay: '#79B4C9', glow: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.terracotta_village;
    const glowHex = resolveHex(accentColor, pal.glow);
    const hasDormer = roofFeature === 'dormer_window' || roofFeature === 'dormer_chimney';
    const hasChimney = roofFeature === 'brick_chimney' || roofFeature === 'dormer_chimney';

    const L = strictLayout({
        tileW: 2.0,
        tileD: 2.0,
        baseH: 0.16,
        roofPitch,
        roofDeckD: 1.94,
        roofDeckThick: 0.085,
        roofSag: 0.028,
        shingleRows,
        slopeRun: 0.97,
        slopeAngle: Math.atan2(roofPitch, 0.97),
        slopeLen: Math.hypot(roofPitch, 0.97),
        peakY: 0.16 + roofPitch,
        totalH: 0.16 + roofPitch + (hasChimney ? 0.36 : 0.14),
        dormerX: hasChimney ? 0.24 : 0.0,
        chimneyX: -0.52,
        chimneyZ: -0.26,
        smoothness: clamp(roleProfile.smoothness, 2.2, 2.6, 2.45)
    });

    const matTile = makeMat('mat_roof_tile_primary', 'primary_surface', {
        color: pal.tile, roughness: 0.72, metalness: 0.04, microTexture: true, microKind: 'roof_tiles', aoYRange: [0, L.totalH]
    });
    const matTileAlt = makeMat('mat_roof_tile_alt', 'secondary_trim', {
        color: pal.tileAlt, roughness: 0.76, metalness: 0.04, microTexture: true, microKind: 'roof_tiles', aoYRange: [0, L.totalH]
    });
    const matRidge = makeMat('mat_roof_ridge', 'secondary_trim', {
        color: pal.ridge, roughness: 0.66, metalness: 0.06, microTexture: true, microKind: 'roof_tiles', aoYRange: [0, L.totalH]
    });
    const matWood = makeMat('mat_roof_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.74, metalness: 0.02, microTexture: true, microKind: 'wood', aoYRange: [0, L.totalH]
    });
    const matWoodDark = makeMat('mat_roof_wood_dark', 'wood_natural', {
        color: pal.woodDark, roughness: 0.78, metalness: 0.02, microTexture: true, microKind: 'wood', aoYRange: [0, L.totalH]
    });
    const matStone = makeMat('mat_roof_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.02, microTexture: true, microKind: 'stone', aoYRange: [0, L.totalH]
    });
    const matMetal = makeMat('mat_roof_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88, microTexture: true, microKind: 'metal'
    });
    const matGlass = makeMat('mat_roof_glass', 'glass_clear', {
        color: pal.glassDay, roughness: 0.12, metalness: 0.14,
        emissive: nightMode ? glowHex : pal.glassDay, emissiveIntensity: nightMode ? 1.30 : 0.10,
        dayEmissive: pal.glassDay, dayEmissiveIntensity: 0.10,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.30, nightUseAccent: true
    });
    const matGlow = makeMat('mat_roof_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });

    const crestDecalMat = makeCanvasDecal('mat_roof_crest_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#3B281B';
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.44, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = w * 0.055;
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.39, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = '#F6E7C8';
        ctx.font = `700 ${Math.round(w * 0.28)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('02', w * 0.5, h * 0.52, w * 0.62);
    }, { size: 256, clipCircle: true, roughness: 0.45, metalness: 0.28 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.terracotta_village;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_roof_tile_primary) matByName.mat_roof_tile_primary.color.set(p.tile);
        if (matByName.mat_roof_tile_alt) matByName.mat_roof_tile_alt.color.set(p.tileAlt);
        if (matByName.mat_roof_ridge) matByName.mat_roof_ridge.color.set(p.ridge);
        if (matByName.mat_roof_wood) matByName.mat_roof_wood.color.set(p.wood);
        if (matByName.mat_roof_wood_dark) matByName.mat_roof_wood_dark.color.set(p.woodDark);
        if (matByName.mat_roof_stone) matByName.mat_roof_stone.color.set(p.stone);
        if (matByName.mat_roof_metal) matByName.mat_roof_metal.color.set(p.metal);
        if (matByName.mat_roof_glass) {
            matByName.mat_roof_glass.color.set(p.glassDay);
            setDayEmissive(matByName.mat_roof_glass, p.glassDay, 0.10);
            setNightEmissive(matByName.mat_roof_glass, g, 1.30);
        }
        if (matByName.mat_roof_glow) {
            matByName.mat_roof_glow.color.set(g);
            setDayEmissive(matByName.mat_roof_glow, g, 0.28);
            setNightEmissive(matByName.mat_roof_glow, g, 1.65);
        }
    });

    const evalRoofTopY = (x, z) => L.baseH - 0.01 + evalFlaredRoofY(x, z, L.tileW, L.roofPitch, L.roofDeckD, L.roofSag, 'x');

    // 1. Base 2.000m Grid-Locked Timber Cornice Plinth & Inner Gable Core
    const basePlinth = markNamedPart(makeMesh(
        'roof_base_plinth',
        makeRoundedBox(L.tileW, L.baseH, 1.84, 0.012, { segments: 1, smoothness: L.smoothness, flatAxes: ['x'] }),
        matWoodDark
    ));
    basePlinth.position.set(0, L.baseH * 0.5, 0);
    animGroup.add(basePlinth);

    const gablePts = [[-0.90, 0], [0.90, 0], [0, L.roofPitch - 0.03]];
    const gableGeo = makeBeveledExtrude(gablePts, L.tileW - 0.016, 0.008, { axis: 'x', cornerRadius: 0.01 });
    const gableCore = markNamedPart(makeMesh('roof_gable_core', gableGeo, matStone));
    gableCore.position.set(0, L.baseH - 0.015, 0);
    animGroup.add(gableCore);
    gableGeo.dispose();

    // 2. Primary Flared Roof Deck (exact 2.000m X span)
    const roofDeck = markNamedPart(makeMesh(
        'roof_deck_main',
        makeFlaredRoof(L.tileW, L.roofPitch, L.roofDeckD, L.roofDeckThick, L.roofSag, { ridgeAxis: 'x' }),
        matTileAlt
    ));
    roofDeck.position.set(0, L.baseH - 0.01, 0);
    animGroup.add(roofDeck);

    // 3. Eave Fascia Boards, Carved Rafter Tails, & Half-Round Rain Gutters (Front & Back)
    const fasciaGeo = makeRoundedBox(L.tileW, 0.105, 0.048, 0.008, { segments: 1, smoothness: L.smoothness, flatAxes: ['x'] });
    const gutterGeo = makeRoundedBox(L.tileW, 0.052, 0.048, 0.014, { segments: 1, smoothness: 2.2, flatAxes: ['x'] });
    const rafterGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.072, 0.068, 0.14, 0.012, 1, 2.4));
    const bracketGeo = makeRoundedBox(0.034, 0.056, 0.072, 0.008, 1, 2.5);

    for (const zSgn of [1, -1]) {
        const zTag = zSgn > 0 ? 'f' : 'b';
        const fascia = markNamedPart(makeMesh(`roof_fascia_${zTag}`, fasciaGeo, matWood));
        fascia.position.set(0, L.baseH - 0.015, zSgn * 0.935);
        animGroup.add(fascia);

        const gutter = markNamedPart(makeMesh(`roof_gutter_${zTag}`, gutterGeo, matMetal));
        gutter.position.set(0, L.baseH - 0.032, zSgn * 0.972);
        animGroup.add(gutter);

        const rafterXs = [-0.78, -0.39, 0.0, 0.39, 0.78];
        for (let i = 0; i < rafterXs.length; i++) {
            const rMesh = makeMesh(`roof_rafter_${zTag}_${i + 1}`, rafterGeo, matWood);
            rMesh.position.set(rafterXs[i], L.baseH - 0.062, zSgn * 0.905);
            animGroup.add(rMesh);
        }

        const bracketXs = [-0.66, 0.0, 0.66];
        for (let i = 0; i < bracketXs.length; i++) {
            const bMesh = makeMesh(`roof_gutter_bracket_${zTag}_${i + 1}`, bracketGeo, matMetal);
            bMesh.position.set(bracketXs[i], L.baseH - 0.038, zSgn * 0.962);
            animGroup.add(bMesh);
        }
    }
    fasciaGeo.dispose();
    gutterGeo.dispose();
    rafterGeo.dispose();
    bracketGeo.dispose();

    // 4. Sculpted Overlapping Shingle Courses (Front & Back)
    const courseSpanZ = 0.84;
    const courseStepZ = courseSpanZ / L.shingleRows;
    const shingleLen = (L.slopeLen / L.shingleRows) * 1.16;
    const colsPerRow = 5;
    const usableW = 1.94;
    const shingleW = (usableW / colsPerRow) - 0.014;
    const shingleGeo = bakeConvexEdgeHighlight(makeRoundedBox(shingleW, 0.036, shingleLen, 0.010, 1, 2.35));

    for (const zSgn of [1, -1]) {
        const zTag = zSgn > 0 ? 'f' : 'b';
        for (let r = 0; r < L.shingleRows; r++) {
            const zMid = zSgn * (0.12 + (r + 0.5) * courseStepZ);
            const zIn = zSgn * Math.max(0.02, Math.abs(zMid) - 0.05);
            const zOut = zSgn * Math.min(L.roofDeckD * 0.5, Math.abs(zMid) + 0.05);
            const yMid = evalRoofTopY(0, zMid);
            const localPitch = Math.atan2(evalRoofTopY(0, zIn) - evalRoofTopY(0, zOut), Math.abs(zOut - zIn));
            const stagger = (r % 2 === 1) ? 0.045 : -0.045;

            for (let c = 0; c < colsPerRow; c++) {
                const rawX = -usableW * 0.5 + (c + 0.5) * (usableW / colsPerRow) + stagger * 0.45;
                const sx = clamp(rawX, -0.97 + shingleW * 0.5, 0.97 - shingleW * 0.5, rawX);
                const matUse = ((r + c) % 3 === 0) ? matTileAlt : matTile;
                const tile = makeMesh(`shingle_${zTag}_r${r + 1}_c${c + 1}`, shingleGeo, matUse);
                const jitterPitch = (rand() - 0.5) * 0.055;
                const jitterRoll = (rand() - 0.5) * 0.045;
                tile.position.set(sx, yMid + 0.012 + (L.shingleRows - 1 - r) * 0.002, zMid);
                tile.rotation.set(zSgn * (localPitch - 0.05) + jitterPitch, 0, jitterRoll);
                animGroup.add(tile);
            }
        }
    }
    shingleGeo.dispose();

    // 5. Continuous Ridge Spine & Sculpted Ridge Cap Tiles
    const ridgeY = evalRoofTopY(0, 0);
    const ridgeBeam = markNamedPart(makeMesh(
        'roof_ridge_beam',
        makeRoundedBox(L.tileW, 0.076, 0.11, 0.014, { segments: 1, smoothness: 2.3, flatAxes: ['x'] }),
        matRidge
    ));
    ridgeBeam.position.set(0, ridgeY + 0.018, 0);
    animGroup.add(ridgeBeam);

    const ridgeCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.28, 0.064, 0.145, 0.018, 2, 2.25));
    const ridgeCapXs = [-0.80, -0.48, -0.16, 0.16, 0.48, 0.80];
    for (let i = 0; i < ridgeCapXs.length; i++) {
        const cap = makeMesh(`roof_ridge_cap_${i + 1}`, ridgeCapGeo, i % 2 === 0 ? matRidge : matTile);
        cap.position.set(ridgeCapXs[i], ridgeY + 0.048, 0);
        cap.rotation.z = (rand() - 0.5) * 0.03;
        animGroup.add(cap);
    }
    ridgeCapGeo.dispose();

    // 6. Back-Slope Attic Louver Vent (Ensures rich back_34 & top_down detail in all presets)
    const ventX = 0.48;
    const ventZ = -0.48;
    const ventBaseY = evalRoofTopY(ventX, ventZ);
    const ventBody = markNamedPart(makeMesh('roof_attic_vent_body', makeRoundedBox(0.32, 0.22, 0.28, 0.014, 1, 2.4), matWood));
    ventBody.position.set(ventX, ventBaseY + 0.02, ventZ);
    animGroup.add(ventBody);

    const ventHood = makeMesh('roof_attic_vent_hood', bakeConvexEdgeHighlight(makeRoundedBox(0.38, 0.052, 0.34, 0.014, 1, 2.3)), matMetal);
    ventHood.position.set(ventX, ventBaseY + 0.135, ventZ - 0.01);
    ventHood.rotation.x = -0.22;
    animGroup.add(ventHood);

    const louverGeo = makeRoundedBox(0.22, 0.024, 0.04, 0.006, 1, 2.5);
    for (let i = 0; i < 3; i++) {
        const lv = makeMesh(`roof_vent_louver_${i + 1}`, louverGeo, matWoodDark);
        lv.position.set(ventX, ventBaseY + 0.015 + i * 0.038, ventZ - 0.135);
        lv.rotation.x = 0.35;
        animGroup.add(lv);
    }
    louverGeo.dispose();

    // 7. Optional Cozy Recessed Dormer Window (+Z Front Slope)
    if (hasDormer) {
        const dX = L.dormerX;
        const dZ = 0.44;
        const dW = 0.54;
        const dH = 0.40;
        const dD = 0.48;
        const dFloorY = evalRoofTopY(dX, dZ + 0.18) - 0.04;

        const dormerBody = markNamedPart(makeMesh('dormer_housing', makeRoundedBox(dW, dH, dD, 0.014, 1, 2.45), matStone));
        dormerBody.position.set(dX, dFloorY + dH * 0.5, dZ - 0.06);
        animGroup.add(dormerBody);

        const dormerFrame = markNamedPart(makeMesh(
            'dormer_window_frame',
            makeRecessedPanel(dW * 0.78, dH * 0.74, 0.08, 0.045, 0.048, 0.008),
            matWood
        ));
        dormerFrame.position.set(dX, dFloorY + dH * 0.52, dZ + dD * 0.5 - 0.055);
        animGroup.add(dormerFrame);

        const dormerGlass = markNamedPart(makeMesh(
            'dormer_window_glass',
            makeRoundedBox(dW * 0.60, dH * 0.54, 0.024, 0.004, 1, 2.5),
            matGlass,
            false
        ));
        dormerGlass.position.set(dX, dFloorY + dH * 0.52, dZ + dD * 0.5 - 0.052);
        animGroup.add(dormerGlass);

        const mullionV = makeMesh('dormer_mullion_v', makeRoundedBox(0.024, dH * 0.58, 0.026, 0.004, 1, 2.5), matWoodDark);
        mullionV.position.set(dX, dFloorY + dH * 0.52, dZ + dD * 0.5 - 0.032);
        const mullionH = makeMesh('dormer_mullion_h', makeRoundedBox(dW * 0.62, 0.024, 0.026, 0.004, 1, 2.5), matWoodDark);
        mullionH.position.set(dX, dFloorY + dH * 0.52, dZ + dD * 0.5 - 0.024);
        animGroup.add(mullionV, mullionH);

        const dormerSill = makeMesh('dormer_window_sill', bakeConvexEdgeHighlight(makeRoundedBox(dW * 0.88, 0.048, 0.11, 0.010, 1, 2.4)), matWood);
        dormerSill.position.set(dX, dFloorY + 0.06, dZ + dD * 0.5 - 0.03);
        animGroup.add(dormerSill);

        const dormerRoof = markNamedPart(makeMesh(
            'dormer_mini_roof',
            makeFlaredRoof(dW + 0.14, 0.22, dD + 0.16, 0.052, 0.012, { ridgeAxis: 'z' }),
            matRidge
        ));
        dormerRoof.position.set(dX, dFloorY + dH - 0.01, dZ - 0.04);
        animGroup.add(dormerRoof);

        const dormerCap = makeMesh('dormer_ridge_cap', makeRoundedBox(0.082, 0.044, dD + 0.18, 0.012, 1, 2.3), matTile);
        dormerCap.position.set(dX, dFloorY + dH + 0.21, dZ - 0.04);
        animGroup.add(dormerCap);

        const lanternHook = makeMesh('dormer_lantern_bracket', makeRoundedBox(0.026, 0.032, 0.09, 0.006, 1, 2.5), matMetal);
        lanternHook.position.set(dX + dW * 0.38, dFloorY + dH * 0.78, dZ + dD * 0.5 - 0.02);
        const lanternCore = makeMesh('dormer_lantern_core', makeFaceted(new THREE.OctahedronGeometry(0.036, 0)), matGlow, false);
        lanternCore.position.set(dX + dW * 0.38, dFloorY + dH * 0.78 - 0.048, dZ + dD * 0.5 + 0.015);
        animGroup.add(lanternHook, lanternCore);

        mountSurfaceDecal('decal_dormer_crest', dormerSill, crestDecalMat, [0.09, 0.09], {
            face: '+z', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto'
        });
    } else {
        const plaque = markNamedPart(makeMesh('roof_fascia_plaque', makeRoundedBox(0.18, 0.12, 0.026, 0.008, 1, 2.4), matWoodDark));
        plaque.position.set(0, L.baseH - 0.015, 0.962);
        animGroup.add(plaque);
        mountSurfaceDecal('decal_fascia_crest', plaque, crestDecalMat, [0.095, 0.095], {
            face: '+z', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto'
        });
    }

    // 8. Optional Asymmetric Stone & Brick Chimney (Rear-Left Quadrant)
    if (hasChimney) {
        const cX = L.chimneyX;
        const cZ = L.chimneyZ;
        const cW = 0.36;
        const cD = 0.36;
        const cBotY = L.baseH + 0.04;
        const cTopY = L.peakY + 0.24;
        const cH = cTopY - cBotY;
        const roofAtChimY = evalRoofTopY(cX, cZ);

        const flashing = makeMesh('chimney_flashing_collar', makeRoundedBox(cW + 0.08, 0.06, cD + 0.08, 0.012, 1, 2.4), matMetal);
        flashing.position.set(cX, roofAtChimY + 0.01, cZ);
        animGroup.add(flashing);

        const stack = markNamedPart(makeMesh('chimney_stack', makeRoundedBox(cW, cH, cD, 0.016, 2, 2.45), matStone));
        stack.position.set(cX, cBotY + cH * 0.5, cZ);
        animGroup.add(stack);

        const brickGeo = makeRoundedBox(0.14, 0.068, 0.026, 0.006, 1, 2.5);
        const brickSpecs = [
            [cX + 0.06, cTopY - 0.24, cZ + cD * 0.5 + 0.008, 0],
            [cX - 0.07, cTopY - 0.14, cZ - cD * 0.5 - 0.008, 0],
            [cX - cW * 0.5 - 0.008, cTopY - 0.20, cZ + 0.05, Math.PI * 0.5]
        ];
        for (let i = 0; i < brickSpecs.length; i++) {
            const b = makeMesh(`chimney_ashlar_${i + 1}`, brickGeo, matTileAlt);
            b.position.set(brickSpecs[i][0], brickSpecs[i][1], brickSpecs[i][2]);
            b.rotation.y = brickSpecs[i][3];
            animGroup.add(b);
        }
        brickGeo.dispose();

        const ironBand = makeMesh('chimney_iron_band', makeRoundedBox(cW + 0.028, 0.042, cD + 0.028, 0.008, 1, 2.6), matMetal);
        ironBand.position.set(cX, cTopY - 0.10, cZ);
        animGroup.add(ironBand);

        const crownCap = markNamedPart(makeMesh('chimney_crown_cap', bakeConvexEdgeHighlight(makeRoundedBox(cW + 0.09, 0.074, cD + 0.09, 0.014, 1, 2.4)), matStone));
        crownCap.position.set(cX, cTopY + 0.032, cZ);
        animGroup.add(crownCap);

        const flueGeo = makeLatheProfile([
            [0.0, 0.0], [0.088, 0.0], [0.094, 0.025], [0.076, 0.09], [0.088, 0.115], [0.078, 0.13], [0.056, 0.13], [0.052, 0.04], [0.0, 0.04]
        ], 10);
        const fluePot = markNamedPart(makeMesh('chimney_flue_pot', flueGeo, matRidge));
        fluePot.position.set(cX, cTopY + 0.062, cZ);
        animGroup.add(fluePot);
        flueGeo.dispose();

        addCollider({
            name: 'col_roof_chimney', type: 'box', parentNode: animGroup,
            center: [cX, cBotY + (cH + 0.14) * 0.5, cZ],
            halfExtents: [cW * 0.55, (cH + 0.14) * 0.5, cD * 0.55],
            layer: 'architecture'
        });
    }

    // 9. Modular 2m Snap Sockets & OBB Colliders
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_roof', 'modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_roof', 'modular_wall'] });
    addSocket('roof_mount', animGroup, [0, ridgeY + 0.08, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addCollider({
        name: 'col_roof_base', type: 'box', parentNode: animGroup,
        center: [0, L.baseH * 0.5, 0], halfExtents: [1.0, L.baseH * 0.5, 0.98],
        layer: 'architecture'
    });
    for (const zSgn of [1, -1]) {
        addCollider({
            name: zSgn > 0 ? 'col_roof_slope_f' : 'col_roof_slope_b',
            type: 'box', parentNode: animGroup,
            center: [0, L.baseH + L.roofPitch * 0.5, zSgn * L.slopeRun * 0.5],
            rot: [zSgn * L.slopeAngle, 0, 0],
            halfExtents: [1.0, 0.07, L.slopeLen * 0.52],
            layer: 'architecture'
        });
    }

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}