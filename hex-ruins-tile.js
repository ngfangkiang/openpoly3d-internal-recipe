// Asset: hex_ruins_tile | Pack: hex_strategy_pack | OpenPoly3D V1.0 Recipe
// Pointy-Top +Z 1.732m ancient temple ruins hex tile with stepped terraces, fluted columns, lintel, & runic obelisk.

export const meta = {
    id: 'hex_ruins_tile',
    name: 'Ancient Hex Ruins Tile',
    pack: 'hex_strategy_pack',
    archetype: 'hex_tile',
    rigClass: 'static_diorama',
    pivot: 'top-center',
    shading: 'hybrid',
    gridSnap: 1.732,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['hex_grid_tile', 'settlement_citadel', 'ancient_ruins'],
    sceneTags: ['hex', 'tile', 'strategy', 'ruins', 'ancient', 'temple', 'fantasy'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 35, elevationDeg: 42, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'mossy_temple', options: ['mossy_temple', 'desert_sandstone', 'obsidian_sanctum'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        elevationLevel: { type: 'number', group: 'proportion', default: 2, min: 1, max: 4, step: 1 },
        columnCount: { type: 'number', group: 'structure', default: 4, min: 2, max: 6, step: 1 },
        hasRunicObelisk: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Mossy Temple Ruins', values: { colorway: 'mossy_temple', accentColor: '', elevationLevel: 2, columnCount: 4, hasRunicObelisk: true, nightMode: false } },
        compact_min: { label: 'Lowland Crumbling Dais', values: { colorway: 'mossy_temple', accentColor: '', elevationLevel: 1, columnCount: 2, hasRunicObelisk: false, nightMode: false } },
        grand_max: { label: 'Grand Sandstone Acropolis', values: { colorway: 'desert_sandstone', accentColor: '', elevationLevel: 4, columnCount: 6, hasRunicObelisk: true, nightMode: false } },
        night_or_state: { label: 'Awakened Obsidian Sanctum', values: { colorway: 'obsidian_sanctum', accentColor: '#00E5FF', elevationLevel: 3, columnCount: 5, hasRunicObelisk: true, nightMode: true } },
        alt_silhouette: { label: 'Sunken Desert Colonnade', values: { colorway: 'desert_sandstone', accentColor: '#FF9E2C', elevationLevel: 3, columnCount: 4, hasRunicObelisk: false, nightMode: false } }
    },
    relatedAssets: ['hex_forest_grove_tile', 'hex_mountain_citadel_tile', 'hex_river_crossing_tile', 'hex_arcane_leyline_tile'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clampInt, pick, resolveHex, strictLayout, rand,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeFaceted, makeSmoothBlob,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['mossy_temple', 'desert_sandstone', 'obsidian_sanctum'], 'mossy_temple');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const elevationLevel = clampInt(options.elevationLevel, 1, 4, 2);
    const columnCount = clampInt(options.columnCount, 2, 6, 4);
    const hasRunicObelisk = options.hasRunicObelisk !== undefined ? Boolean(options.hasRunicObelisk) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, elevationLevel, columnCount, hasRunicObelisk, nightMode });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        mossy_temple: {
            bedrock: '#464D56', cap: '#549B47', stone: '#8A9096', trim: '#B9B5A8',
            moss: '#3B7A44', bronze: '#C79647', glow: '#3FE0A5', motif: 'elven_filigree'
        },
        desert_sandstone: {
            bedrock: '#6E553C', cap: '#DFBD82', stone: '#C9A16B', trim: '#E5CFA0',
            moss: '#7D8446', bronze: '#D4A24C', glow: '#FF9E2C', motif: 'desert_sunburst'
        },
        obsidian_sanctum: {
            bedrock: '#292B33', cap: '#404552', stone: '#4E5463', trim: '#7A8396',
            moss: '#2E595E', bronze: '#B8C4D0', glow: '#00E5FF', motif: 'arid_hieroglyph'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.mossy_temple;
    const glowHex = resolveHex(accentColor, pal.glow);

    const tierH = 0.13;
    const terraceTopY = (elevationLevel - 1) * tierH;
    const daisH = 0.048;
    const rDais = elevationLevel >= 4 ? 0.44 : 0.48;
    const topY = terraceTopY + daisH;

    const L = strictLayout({
        R: 1.0,
        skirtDepth: 0.40,
        tierH,
        terraceTopY,
        daisH,
        rDais,
        topY,
        rColRing: elevationLevel >= 4 ? 0.31 : 0.34,
        rCol: 0.042,
        colTallH: 0.36,
        colBrokenH: 0.19,
        rObelisk: 0.068,
        obeliskH: 0.42
    });

    const matBedrock = makeMat('mat_ruin_bedrock', 'stone_mineral', {
        color: pal.bedrock, roughness: 0.90, metalness: 0.02, weathering: roleProfile.weatheringPreset
    });
    const matCap = makeMat('mat_ruin_cap', 'primary_surface', {
        color: pal.cap, roughness: 0.85, metalness: 0.02, weathering: roleProfile.weatheringPreset
    });
    const matStone = makeMat('mat_ruin_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.86, metalness: 0.03,
        microTexture: true, microKind: 'stone', weathering: roleProfile.weatheringPreset
    });
    const matTrim = makeMat('mat_ruin_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.78, metalness: 0.05,
        microTexture: true, microKind: 'stone', weathering: roleProfile.weatheringPreset
    });
    const matMoss = makeMat('mat_ruin_moss', 'primary_surface', {
        color: pal.moss, roughness: 0.83, metalness: 0.02
    });
    const matBronze = makeMat('mat_ruin_bronze', 'metal_hardware', {
        color: pal.bronze, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.86
    });
    const matRune = makeMat('mat_ruin_rune', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.14,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.38,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.38,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const matMosaic = makeCanvasDecal('mat_ruin_mosaic_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        drawCivilizationMotif(ctx, w, h, pal.motif, {
            bgColor: pal.stone, primaryColor: pal.trim, accentColor: glowHex, transparentBg: true
        });
        ctx.strokeStyle = pal.bronze;
        ctx.lineWidth = w * 0.032;
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.44, 0, Math.PI * 2);
        ctx.stroke();
        ctx.strokeStyle = glowHex;
        ctx.lineWidth = w * 0.014;
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.32, 0, Math.PI * 2);
        ctx.stroke();
    }, {
        size: 256, clipCircle: true, roughness: 0.76, metalness: 0.08,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.08,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.42, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.mossy_temple;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_ruin_bedrock) matByName.mat_ruin_bedrock.color.set(p.bedrock);
        if (matByName.mat_ruin_cap) matByName.mat_ruin_cap.color.set(p.cap);
        if (matByName.mat_ruin_stone) matByName.mat_ruin_stone.color.set(p.stone);
        if (matByName.mat_ruin_trim) matByName.mat_ruin_trim.color.set(p.trim);
        if (matByName.mat_ruin_moss) matByName.mat_ruin_moss.color.set(p.moss);
        if (matByName.mat_ruin_bronze) matByName.mat_ruin_bronze.color.set(p.bronze);
        if (matByName.mat_ruin_rune) {
            matByName.mat_ruin_rune.color.set(g);
            setDayEmissive(matByName.mat_ruin_rune, g, 0.38);
            setNightEmissive(matByName.mat_ruin_rune, g, 1.55);
        }
        if (matByName.mat_ruin_mosaic_decal) {
            setDayEmissive(matByName.mat_ruin_mosaic_decal, g, 0.08);
            setNightEmissive(matByName.mat_ruin_mosaic_decal, g, 0.42);
        }
    });

    const makeHexPts = (rad) => {
        const pts = [];
        for (let i = 0; i < 6; i++) {
            const ang = i * (Math.PI / 3) + Math.PI / 6;
            pts.push([Math.cos(ang) * rad, Math.sin(ang) * rad]);
        }
        return pts;
    };

    const makeOctPts = (rad) => {
        const pts = [];
        for (let i = 0; i < 8; i++) {
            const ang = i * (Math.PI / 4) + Math.PI / 8;
            pts.push([Math.cos(ang) * rad, Math.sin(ang) * rad]);
        }
        return pts;
    };

    const skirtGeo = makeBeveledExtrude(makeHexPts(L.R), L.skirtDepth, 0.015, { axis: 'y', bevelSegments: 1 });
    const skirtMesh = markNamedPart(makeMesh('hex_bedrock_skirt', skirtGeo, matBedrock));
    skirtMesh.position.set(0, -L.skirtDepth * 0.5, 0);
    animGroup.add(skirtMesh);
    skirtGeo.dispose();

    const capGeo = makeBeveledExtrude(makeHexPts(L.R * 0.992), 0.06, 0.012, { axis: 'y', bevelSegments: 1 });
    const capMesh = markNamedPart(makeMesh('hex_biome_cap', capGeo, matCap));
    capMesh.position.set(0, -0.028, 0);
    animGroup.add(capMesh);
    capGeo.dispose();

    for (let lv = 1; lv < elevationLevel; lv++) {
        const rTier = L.R * (0.84 - (lv - 1) * 0.10);
        const tGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeHexPts(rTier), L.tierH + 0.02, 0.014, { axis: 'y', bevelSegments: 1 }));
        const tMesh = markNamedPart(makeMesh(`hex_terrace_${lv}`, tGeo, lv === elevationLevel - 1 ? matCap : matStone));
        tMesh.position.set(0, (lv - 0.5) * L.tierH, 0);
        animGroup.add(tMesh);
        tGeo.dispose();
    }

    const daisGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeOctPts(L.rDais), L.daisH + 0.016, 0.01, { axis: 'y', bevelSegments: 2 }));
    const daisMesh = markNamedPart(makeMesh('ruin_temple_dais', daisGeo, matStone));
    daisMesh.position.set(0, L.terraceTopY + L.daisH * 0.5 - 0.008, 0);
    animGroup.add(daisMesh);
    daisGeo.dispose();

    const mosaicDia = L.rDais * 1.18;
    mountSurfaceDecal('ruin_dais_mosaic', daisMesh, matMosaic, [mosaicDia, mosaicDia], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0045
    });

    const step1Geo = makeRoundedBox(0.24, 0.032, 0.09, 0.006, 2);
    const step1 = markNamedPart(makeMesh('ruin_entry_step_upper', step1Geo, matTrim));
    step1.position.set(0, L.terraceTopY + 0.016, L.rDais * 0.90);
    animGroup.add(step1);
    step1Geo.dispose();

    const step2Geo = makeRoundedBox(0.28, 0.022, 0.08, 0.005, 2);
    const step2 = makeMesh('ruin_entry_step_lower', step2Geo, matStone);
    step2.position.set(0, L.terraceTopY + 0.004, L.rDais * 0.90 + 0.072);
    animGroup.add(step2);
    step2Geo.dispose();

    const colBaseGeo = makeLatheProfile([
        [0, 0], [L.rCol * 1.48, 0], [L.rCol * 1.48, 0.022], [L.rCol * 1.24, 0.036],
        [L.rCol * 1.16, 0.048], [0, 0.048]
    ], 10);
    const colTallGeo = makeLatheProfile([
        [0, 0], [L.rCol * 1.04, 0], [L.rCol * 0.98, L.colTallH * 0.45],
        [L.rCol * 0.90, L.colTallH], [0, L.colTallH]
    ], 10);
    const colBrokenGeo = makeLatheProfile([
        [0, 0], [L.rCol * 1.04, 0], [L.rCol * 0.97, L.colBrokenH * 0.65],
        [L.rCol * 0.86, L.colBrokenH], [0, L.colBrokenH]
    ], 10);
    const colCapGeo = makeLatheProfile([
        [0, 0], [L.rCol * 0.94, 0], [L.rCol * 1.38, 0.026],
        [L.rCol * 1.46, 0.048], [0, 0.048]
    ], 10);

    const colAngles = [-2.35, -1.62, -0.78, 2.38, 0.84, 1.56];
    const colPositions = [];

    for (let i = 0; i < columnCount; i++) {
        const ang = colAngles[i % colAngles.length];
        const cx = Math.cos(ang) * L.rColRing;
        const cz = Math.sin(ang) * L.rColRing;
        const isIntact = i < 2 || i === 4;
        colPositions.push({ x: cx, z: cz, isIntact, ang });

        const cBase = markNamedPart(makeMesh(`ruin_col_base_${i + 1}`, colBaseGeo, matTrim));
        cBase.position.set(cx, L.topY - 0.012, cz);
        animGroup.add(cBase);

        const shaftGeo = isIntact ? colTallGeo : colBrokenGeo;
        const cShaft = markNamedPart(makeMesh(`ruin_col_shaft_${i + 1}`, shaftGeo, matStone));
        cShaft.position.set(cx, L.topY + 0.026, cz);
        cShaft.rotation.set((rand() - 0.5) * 0.04, ang, (rand() - 0.5) * 0.04);
        animGroup.add(cShaft);

        if (isIntact) {
            const cCap = makeMesh(`ruin_col_capital_${i + 1}`, colCapGeo, matTrim);
            cCap.position.set(cx, L.topY + 0.026 + L.colTallH - 0.008, cz);
            animGroup.add(cCap);
        }
    }
    colBaseGeo.dispose();
    colTallGeo.dispose();
    colBrokenGeo.dispose();
    colCapGeo.dispose();

    if (colPositions.length >= 2) {
        const pA = colPositions[0];
        const pB = colPositions[1];
        const dx = pB.x - pA.x;
        const dz = pB.z - pA.z;
        const span = Math.hypot(dx, dz) + L.rCol * 3.1;
        const midX = (pA.x + pB.x) * 0.5;
        const midZ = (pA.z + pB.z) * 0.5;
        const yaw = -Math.atan2(dz, dx);
        const lintelY = L.topY + 0.026 + L.colTallH + 0.056;

        const lintelGeo = bakeConvexEdgeHighlight(makeRoundedBox(span, 0.064, 0.115, 0.012, 2));
        const lintelMesh = markNamedPart(makeMesh('ruin_architrave_lintel', lintelGeo, matStone));
        lintelMesh.position.set(midX, lintelY, midZ);
        lintelMesh.rotation.y = yaw;
        animGroup.add(lintelMesh);
        lintelGeo.dispose();

        const corniceGeo = bakeConvexEdgeHighlight(makeRoundedBox(span + 0.032, 0.026, 0.136, 0.007, 2));
        const corniceMesh = makeMesh('ruin_lintel_cornice', corniceGeo, matTrim);
        corniceMesh.position.set(midX, lintelY + 0.040, midZ);
        corniceMesh.rotation.y = yaw;
        animGroup.add(corniceMesh);
        corniceGeo.dispose();
    }

    const wallGeoA = bakeConvexEdgeHighlight(makeRoundedBox(0.26, 0.16, 0.072, 0.012, 2));
    const wallA = markNamedPart(makeMesh('ruin_back_wall_west', wallGeoA, matStone));
    wallA.position.set(-0.22, L.topY + 0.068, -0.28);
    wallA.rotation.y = 0.58;
    animGroup.add(wallA);
    wallGeoA.dispose();

    const wallGeoB = bakeConvexEdgeHighlight(makeRoundedBox(0.22, 0.12, 0.068, 0.011, 2));
    const wallB = markNamedPart(makeMesh('ruin_back_wall_east', wallGeoB, matStone));
    wallB.position.set(0.24, L.topY + 0.048, -0.26);
    wallB.rotation.y = -0.62;
    animGroup.add(wallB);
    wallGeoB.dispose();

    const drumGeo = makeLatheProfile([
        [0, -0.07], [L.rCol * 1.02, -0.07], [L.rCol * 1.02, 0.07], [0, 0.07]
    ], 10);
    const fallenDrum = markNamedPart(makeMesh('ruin_fallen_column_drum', drumGeo, matStone));
    fallenDrum.position.set(0.21, L.topY + L.rCol * 0.78, 0.16);
    fallenDrum.rotation.set(Math.PI * 0.5, 0.35, 0.42);
    animGroup.add(fallenDrum);
    drumGeo.dispose();

    const drumBandGeo = makeLatheProfile([
        [0, -0.012], [L.rCol * 1.08, -0.012], [L.rCol * 1.08, 0.012], [0, 0.012]
    ], 10);
    const drumBand = makeMesh('ruin_fallen_drum_collar', drumBandGeo, matBronze);
    drumBand.position.set(0.21, L.topY + L.rCol * 0.78, 0.16);
    drumBand.rotation.set(Math.PI * 0.5, 0.35, 0.42);
    animGroup.add(drumBand);
    drumBandGeo.dispose();

    if (hasRunicObelisk) {
        const obX = -0.14;
        const obZ = -0.08;

        const obPlinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16, 0.056, 0.16, 0.010, 2));
        const obPlinth = markNamedPart(makeMesh('ruin_obelisk_plinth', obPlinthGeo, matTrim));
        obPlinth.position.set(obX, L.topY + 0.018, obZ);
        obPlinth.rotation.y = 0.28;
        animGroup.add(obPlinth);
        obPlinthGeo.dispose();

        const obShaftGeo = bakeConvexEdgeHighlight(makeFaceted(makeRoundedBox(0.11, L.obeliskH, 0.11, 0.012, { segments: 2, taper: 0.62, taperAnchor: 'bottom' })));
        const obShaft = markNamedPart(makeMesh('ruin_obelisk_shaft', obShaftGeo, matStone));
        obShaft.position.set(obX, L.topY + 0.036 + L.obeliskH * 0.5, obZ);
        obShaft.rotation.set(0.03, 0.28, -0.04);
        animGroup.add(obShaft);
        obShaftGeo.dispose();

        const obBandGeo = makeRoundedBox(0.118, 0.024, 0.118, 0.005, 2);
        const obBand = makeMesh('ruin_obelisk_bronze_band', obBandGeo, matBronze);
        obBand.position.set(obX, L.topY + 0.036 + L.obeliskH * 0.38, obZ);
        obBand.rotation.set(0.03, 0.28, -0.04);
        animGroup.add(obBand);
        obBandGeo.dispose();

        const obCapGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.ConeGeometry(0.054, 0.085, 4)));
        const obCap = markNamedPart(makeMesh('ruin_obelisk_pyramidion', obCapGeo, matTrim));
        obCap.position.set(obX - 0.016, L.topY + 0.036 + L.obeliskH + 0.032, obZ + 0.012);
        obCap.rotation.set(0.03, 0.28 + Math.PI * 0.25, -0.04);
        animGroup.add(obCap);
        obCapGeo.dispose();

        const obRuneGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.036, 0)));
        const obRune = markNamedPart(makeMesh('ruin_obelisk_rune_core', obRuneGeo, matRune, false));
        obRune.position.set(obX - 0.006, L.topY + 0.036 + L.obeliskH * 0.68, obZ + 0.034);
        obRune.scale.set(0.72, 1.55, 0.55);
        obRune.rotation.y = 0.28;
        animGroup.add(obRune);
        obRuneGeo.dispose();

        const brX = 0.18;
        const brZ = -0.09;
        const brazierGeo = makeLatheProfile([
            [0, 0], [0.052, 0], [0.036, 0.032], [0.028, 0.072],
            [0.068, 0.105], [0.074, 0.128], [0.056, 0.128], [0.048, 0.102], [0, 0.096]
        ], 10);
        const brazierMesh = markNamedPart(makeMesh('ruin_bronze_brazier', brazierGeo, matBronze));
        brazierMesh.position.set(brX, L.topY - 0.010, brZ);
        animGroup.add(brazierMesh);
        brazierGeo.dispose();

        const emberGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.038, 0)));
        const emberMesh = markNamedPart(makeMesh('ruin_brazier_ember', emberGeo, matRune, false));
        emberMesh.position.set(brX, L.topY + 0.118, brZ);
        emberMesh.scale.set(1.0, 1.25, 1.0);
        animGroup.add(emberMesh);
        emberGeo.dispose();
    }

    const rubbleGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.DodecahedronGeometry(0.068, 0)));
    const rubbleCoords = [
        [-0.32, 0.14, 1.05, 0.65, 0.90],
        [0.30, -0.14, 0.90, 0.72, 1.10],
        [-0.08, -0.34, 1.12, 0.58, 0.85],
        [0.14, 0.30, 0.82, 0.62, 0.95]
    ];
    for (const [idx, [rx, rz, sx, sy, sz]] of rubbleCoords.entries()) {
        const rMesh = makeMesh(`ruin_rubble_${idx + 1}`, rubbleGeo, idx % 2 === 0 ? matStone : matTrim);
        rMesh.position.set(rx, L.topY + 0.022, rz);
        rMesh.scale.set(sx, sy, sz);
        rMesh.rotation.set((rand() - 0.5) * 0.5, rand() * Math.PI * 2, (rand() - 0.5) * 0.5);
        animGroup.add(rMesh);
    }
    rubbleGeo.dispose();

    const mossGeo = makeSmoothBlob(0.072, { wSeg: 8, hSeg: 6, amp: 0.12, scaleX: 1.15, scaleY: 0.75, scaleZ: 1.0 });
    const mossCoords = [
        [-0.28, -0.22, 1.05],
        [0.29, -0.21, 0.92],
        [-0.34, 0.04, 0.86],
        [0.24, 0.24, 0.88]
    ];
    for (const [idx, [mx, mz, sc]] of mossCoords.entries()) {
        const mMesh = makeMesh(`ruin_moss_clump_${idx + 1}`, mossGeo, matMoss);
        mMesh.position.set(mx, L.topY + 0.025, mz);
        mMesh.scale.setScalar(sc);
        mMesh.rotation.y = rand() * Math.PI * 2;
        animGroup.add(mMesh);
    }
    mossGeo.dispose();

    const edgeRockGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.DodecahedronGeometry(0.074, 0)));
    const edgeAngles = [0.22, 1.28, 2.34, 3.62, 4.95];
    for (const [idx, ea] of edgeAngles.entries()) {
        const er = 0.58 + (idx % 2) * 0.05;
        const ex = Math.cos(ea) * er;
        const ez = Math.sin(ea) * er;
        const eMesh = makeMesh(`ruin_perimeter_stone_${idx + 1}`, edgeRockGeo, idx % 2 === 0 ? matBedrock : matStone);
        eMesh.position.set(ex, 0.012, ez);
        eMesh.scale.set(1.18, 0.52, 0.92);
        eMesh.rotation.y = ea;
        animGroup.add(eMesh);
    }
    edgeRockGeo.dispose();

    addSocket('tile_center', animGroup, [0, L.topY, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addAutoCollider(animGroup, { name: 'col_hex_ruins_tile', type: 'box', parentNode: animGroup, layer: 'terrain' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}