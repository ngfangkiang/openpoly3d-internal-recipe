// Asset: hex_castle_tile | Pack: hex_strategy_pack | OpenPoly3D V1.0 Recipe
// Pointy-Top +Z Hex Strategy Citadel Tile (1.732m flat-to-flat, y=0 mating plane, -0.40m skirt)
export const meta = {
    id: 'hex_castle_tile',
    name: 'Hex Castle Tile',
    pack: 'hex_strategy_pack',
    archetype: 'hex_tile',
    rigClass: 'static_diorama',
    pivot: 'top-center',
    shading: 'hybrid',
    gridSnap: 1.732,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['hex_grid_tile', 'settlement_citadel'],
    sceneTags: ['hex', 'tile', 'strategy', 'castle', 'citadel', 'fortress', 'medieval', 'settlement'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 35, elevationDeg: 42, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'royal_stone', options: ['royal_stone', 'crimson_citadel', 'frost_bastion'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        elevationLevel: { type: 'number', group: 'proportion', default: 2, min: 1, max: 4, step: 1 },
        towerCount: { type: 'number', group: 'structure', default: 3, min: 2, max: 4, step: 1 },
        hasOuterWallAndPath: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Royal Hilltop Keep', values: { colorway: 'royal_stone', accentColor: '', elevationLevel: 2, towerCount: 3, hasOuterWallAndPath: true, nightMode: false } },
        compact_min: { label: 'Lowland Outpost', values: { colorway: 'royal_stone', accentColor: '', elevationLevel: 1, towerCount: 2, hasOuterWallAndPath: false, nightMode: false } },
        grand_max: { label: 'Crimson Grand Citadel', values: { colorway: 'crimson_citadel', accentColor: '', elevationLevel: 4, towerCount: 4, hasOuterWallAndPath: true, nightMode: false } },
        night_or_state: { label: 'Lantern Watch Bastion', values: { colorway: 'frost_bastion', accentColor: '#FF9E2C', elevationLevel: 3, towerCount: 3, hasOuterWallAndPath: true, nightMode: true } },
        alt_silhouette: { label: 'Fortress Summit Keep', values: { colorway: 'crimson_citadel', accentColor: '#D4A24C', elevationLevel: 3, towerCount: 4, hasOuterWallAndPath: false, nightMode: false } }
    },
    relatedAssets: ['hex_village_tile', 'hex_forest_tile', 'hex_river_bridge_tile', 'hex_watchtower_tile'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clampInt, pick, resolveHex, strictLayout, rand, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeRecessedPanel,
        makeLatheProfile, makeFlaredRoof, makeSubdividedSheet, makeFaceted, makeSmoothBlob,
        makeStrutBetween, bakeConvexEdgeHighlight, makeCanvasDecal, drawCivilizationMotif,
        mountSurfaceDecal, registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['royal_stone', 'crimson_citadel', 'frost_bastion'], 'royal_stone');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const elevationLevel = clampInt(options.elevationLevel, 1, 4, 2);
    const towerCount = clampInt(options.towerCount, 2, 4, 3);
    const hasOuterWallAndPath = options.hasOuterWallAndPath !== undefined ? Boolean(options.hasOuterWallAndPath) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, elevationLevel, towerCount, hasOuterWallAndPath, nightMode });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: 'hex_tile', sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        royal_stone: {
            bedrock: '#4A515C', cap: '#56A846', rock: '#767F8C', stone: '#B9BFC8',
            stoneTrim: '#8A929E', roof: '#2F6FD6', wood: '#7E5430', banner: '#C93B4B',
            foliage: '#2E6F40', metal: '#D4A24C', glow: '#FF9E2C'
        },
        crimson_citadel: {
            bedrock: '#3B363C', cap: '#6A8B42', rock: '#69626A', stone: '#A9A29C',
            stoneTrim: '#78706A', roof: '#9E2B38', wood: '#634023', banner: '#D4A24C',
            foliage: '#3D6B36', metal: '#D4A24C', glow: '#FF8C2A'
        },
        frost_bastion: {
            bedrock: '#475668', cap: '#DCE8F2', rock: '#7A8C9E', stone: '#C6D2DC',
            stoneTrim: '#8A9CAD', roof: '#2D4E7A', wood: '#6E4C34', banner: '#2F6FD6',
            foliage: '#35665F', metal: '#B8C4D0', glow: '#FF9E2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.royal_stone;
    const glowHex = resolveHex(accentColor, pal.glow);

    const tierH = 0.11;
    const topY = (elevationLevel - 1) * tierH;
    const L = strictLayout({
        rHex: 1.0,
        skirtDepth: 0.40,
        tierH,
        topY,
        keepW: 0.30,
        keepH: 0.34,
        keepD: 0.28,
        keepZ: -0.05,
        rWall: 0.36,
        gateZ: 0.34,
        rTower: 0.082,
        rBelfry: 0.068,
        elevationLevel,
        towerCount
    });

    const matBedrock = makeMat('mat_castle_bedrock', 'stone_mineral', {
        color: pal.bedrock, roughness: 0.91, metalness: 0.02, microTexture: true, microKind: 'stone'
    });
    const matCap = makeMat('mat_castle_cap', 'primary_surface', {
        color: pal.cap, roughness: 0.85, metalness: 0.02
    });
    const matRock = makeMat('mat_castle_rock', 'stone_mineral', {
        color: pal.rock, roughness: 0.88, metalness: 0.03, microTexture: true, microKind: 'stone'
    });
    const matStone = makeMat('mat_castle_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.84, metalness: 0.03, microTexture: true, microKind: 'stone',
        weathering: roleProfile.weatheringPreset
    });
    const matTrim = makeMat('mat_castle_trim', 'secondary_trim', {
        color: pal.stoneTrim, roughness: 0.78, metalness: 0.04, microTexture: true, microKind: 'stone'
    });
    const matRoof = makeMat('mat_castle_roof', 'secondary_trim', {
        color: pal.roof, roughness: 0.56, metalness: 0.05, microTexture: true, microKind: 'roof_tiles'
    });
    const matWood = makeMat('mat_castle_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.72, metalness: 0.03, microTexture: true, microKind: 'wood'
    });
    const matBanner = makeMat('mat_castle_banner', 'cloth_accent', {
        color: pal.banner, roughness: 0.74, metalness: 0.02, microTexture: true, microKind: 'cloth_fold',
        side: THREE.DoubleSide
    });
    const matFoliage = makeMat('mat_castle_foliage', 'primary_surface', {
        color: pal.foliage, roughness: 0.82, metalness: 0.02
    });
    const matMetal = makeMat('mat_castle_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88
    });
    const matWindow = makeMat('mat_castle_window', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    const matCrest = makeCanvasDecal('mat_castle_crest', (ctx, w, h) => {
        drawCivilizationMotif(ctx, w, h, 'medieval_heraldry', {
            bgColor: pal.roof,
            primaryColor: pal.banner,
            accentColor: pal.metal
        });
    }, { width: 256, height: 256, roughness: 0.45, metalness: 0.12 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.royal_stone;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_castle_bedrock) matByName.mat_castle_bedrock.color.set(p.bedrock);
        if (matByName.mat_castle_cap) matByName.mat_castle_cap.color.set(p.cap);
        if (matByName.mat_castle_rock) matByName.mat_castle_rock.color.set(p.rock);
        if (matByName.mat_castle_stone) matByName.mat_castle_stone.color.set(p.stone);
        if (matByName.mat_castle_trim) matByName.mat_castle_trim.color.set(p.stoneTrim);
        if (matByName.mat_castle_roof) matByName.mat_castle_roof.color.set(p.roof);
        if (matByName.mat_castle_wood) matByName.mat_castle_wood.color.set(p.wood);
        if (matByName.mat_castle_banner) matByName.mat_castle_banner.color.set(p.banner);
        if (matByName.mat_castle_foliage) matByName.mat_castle_foliage.color.set(p.foliage);
        if (matByName.mat_castle_metal) matByName.mat_castle_metal.color.set(p.metal);
        if (matByName.mat_castle_window) {
            matByName.mat_castle_window.color.set(g);
            setDayEmissive(matByName.mat_castle_window, g, 0.28);
            setNightEmissive(matByName.mat_castle_window, g, 1.55);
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

    const tierRadii = [];
    for (let lv = 1; lv < L.elevationLevel; lv++) {
        tierRadii.push(L.rHex * (0.85 - (lv - 1) * 0.08));
    }

    const evalTerrainYAt = (x, z) => {
        const hexDist = Math.max(Math.abs(x), Math.abs(x) * 0.5 + Math.abs(z) * 0.8660254) / 0.8660254;
        for (let lv = L.elevationLevel - 1; lv >= 1; lv--) {
            if (hexDist <= tierRadii[lv - 1] - 0.035) return lv * L.tierH;
        }
        return 0;
    };

    // 1. Hex Bedrock Skirt (y = 0 to -0.40) + Biome Cap
    const skirtGeo = makeBeveledExtrude(makeHexPts(L.rHex), L.skirtDepth, 0.015, { axis: 'y', bevelSegments: 1 });
    const skirtMesh = markNamedPart(makeMesh('hex_bedrock_skirt', skirtGeo, matBedrock));
    skirtMesh.position.set(0, -L.skirtDepth * 0.5, 0);
    animGroup.add(skirtMesh);
    skirtGeo.dispose();

    const capGeo = makeBeveledExtrude(makeHexPts(L.rHex * 0.992), 0.06, 0.012, { axis: 'y', bevelSegments: 1 });
    const capMesh = markNamedPart(makeMesh('hex_biome_cap', capGeo, matCap));
    capMesh.position.set(0, -0.028, 0);
    animGroup.add(capMesh);
    capGeo.dispose();

    // 2. Stepped Cliff Terraces
    for (let lv = 1; lv < L.elevationLevel; lv++) {
        const rTier = tierRadii[lv - 1];
        const tGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeHexPts(rTier), L.tierH + 0.02, 0.014, { axis: 'y', bevelSegments: 1 }));
        const tMesh = markNamedPart(makeMesh(`hex_terrace_${lv}`, tGeo, lv === L.elevationLevel - 1 ? matCap : matRock));
        tMesh.position.set(0, (lv - 0.5) * L.tierH, 0);
        animGroup.add(tMesh);
        tGeo.dispose();
    }

    // 3. Central Keep (Primary Mass)
    const keepGroup = new THREE.Group();
    keepGroup.name = 'castle_keep_group';
    animGroup.add(keepGroup);

    const plinthGeo = makeRoundedBox(L.keepW + 0.06, 0.075, L.keepD + 0.06, 0.018, { segments: 2, smoothness: 2.3 });
    const plinthMesh = markNamedPart(makeMesh('castle_keep_plinth', plinthGeo, matTrim));
    plinthMesh.position.set(0, L.topY + 0.02, L.keepZ);
    keepGroup.add(plinthMesh);
    plinthGeo.dispose();

    const keepGeo = makeRoundedBox(L.keepW, L.keepH, L.keepD, 0.024, { segments: 2, smoothness: 2.35, taper: 0.94 });
    const keepMesh = markNamedPart(makeMesh('castle_keep_body', keepGeo, matStone));
    keepMesh.position.set(0, L.topY + 0.045 + L.keepH * 0.5, L.keepZ);
    keepGroup.add(keepMesh);
    keepGeo.dispose();

    const keepTopY = L.topY + 0.045 + L.keepH;
    const parapetGeo = makeRoundedBox(L.keepW + 0.042, 0.055, L.keepD + 0.042, 0.014, { segments: 2, smoothness: 2.3 });
    const parapetMesh = markNamedPart(makeMesh('castle_keep_parapet', parapetGeo, matTrim));
    parapetMesh.position.set(0, keepTopY + 0.015, L.keepZ);
    keepGroup.add(parapetMesh);
    parapetGeo.dispose();

    const merlonGeo = makeRoundedBox(0.056, 0.048, 0.056, 0.01, { segments: 2, smoothness: 2.2 });
    const mOffX = L.keepW * 0.5 - 0.008;
    const mOffZ = L.keepD * 0.5 - 0.008;
    const merlonCoords = [[-mOffX, -mOffZ], [mOffX, -mOffZ], [-mOffX, mOffZ], [mOffX, mOffZ]];
    for (const [idx, [mx, mz]] of merlonCoords.entries()) {
        const mMesh = makeMesh(`castle_keep_merlon_${idx + 1}`, merlonGeo, matStone);
        mMesh.position.set(mx, keepTopY + 0.052, L.keepZ + mz);
        keepGroup.add(mMesh);
    }
    merlonGeo.dispose();

    const roofGeo = makeFlaredRoof(L.keepW + 0.075, 0.21, L.keepD + 0.075, 0.028, 0.022, { ridgeAxis: 'x' });
    const roofMesh = markNamedPart(makeMesh('castle_keep_roof', roofGeo, matRoof));
    roofMesh.position.set(0, keepTopY + 0.035, L.keepZ);
    keepGroup.add(roofMesh);
    roofGeo.dispose();

    const ridgeGeo = makeRoundedBox(L.keepW + 0.04, 0.028, 0.032, 0.008, { segments: 2, smoothness: 2.2 });
    const ridgeMesh = makeMesh('castle_keep_ridge', ridgeGeo, matMetal);
    ridgeMesh.position.set(0, keepTopY + 0.242, L.keepZ);
    keepGroup.add(ridgeMesh);
    ridgeGeo.dispose();

    const finialGeo = makeLatheProfile([[0, 0], [0.022, 0.012], [0.010, 0.048], [0.018, 0.068], [0, 0.115]], 10);
    const finialMesh = makeMesh('castle_keep_finial', finialGeo, matMetal);
    finialMesh.position.set(0, keepTopY + 0.245, L.keepZ);
    keepGroup.add(finialMesh);

    // Asymmetric Royal Flagpole & Pennant (+X side of keep roof)
    const poleX = L.keepW * 0.34;
    const poleBaseY = keepTopY + 0.19;
    const poleTopY = keepTopY + 0.42;
    makeStrutBetween('castle_keep_flagpole', [poleX, poleBaseY, L.keepZ], [poleX, poleTopY, L.keepZ], [0.009, 0.007], matMetal, { embed: 0.02, parent: keepGroup });
    const flagGeo = makeSubdividedSheet(0.14, 0.072, 0.007, {
        segX: 6, segY: 3, topWidthRatio: 1.0, bottomWidthRatio: 0.85,
        curveZ: 0.018, pleatAmp: 0.008, pleatCount: 2, centered: false
    });
    const flagMesh = markNamedPart(makeMesh('castle_keep_flag', flagGeo, matBanner));
    flagMesh.position.set(poleX + 0.005, poleTopY - 0.012, L.keepZ);
    flagMesh.rotation.y = 0.28;
    keepGroup.add(flagMesh);
    flagGeo.dispose();

    // Asymmetric Rear-Left Belfry Turret (-X, -Z corner for 360-degree silhouette interest)
    const belfryX = -L.keepW * 0.46;
    const belfryZ = L.keepZ - L.keepD * 0.42;
    const belfryH = L.keepH + 0.15;
    const belfryGeo = makeLatheProfile([
        [0, 0], [L.rBelfry * 1.12, 0], [L.rBelfry * 1.08, 0.05],
        [L.rBelfry, 0.08], [L.rBelfry * 0.94, belfryH - 0.05],
        [L.rBelfry * 1.12, belfryH - 0.03], [L.rBelfry * 1.12, belfryH], [0, belfryH]
    ], 12);
    const belfryMesh = markNamedPart(makeMesh('castle_belfry_body', belfryGeo, matStone));
    belfryMesh.position.set(belfryX, L.topY - 0.01, belfryZ);
    keepGroup.add(belfryMesh);
    belfryGeo.dispose();

    const belfryRoofGeo = makeLatheProfile([
        [0, 0], [L.rBelfry * 1.38, 0], [L.rBelfry * 0.88, 0.06], [L.rBelfry * 0.36, 0.13], [0, 0.185]
    ], 12);
    const belfryRoofMesh = makeMesh('castle_belfry_roof', belfryRoofGeo, matRoof);
    belfryRoofMesh.position.set(belfryX, L.topY + belfryH - 0.015, belfryZ);
    keepGroup.add(belfryRoofMesh);
    belfryRoofGeo.dispose();

    const belfryWinGeo = makeRoundedBox(0.032, 0.058, 0.022, 0.006, { segments: 2, smoothness: 2.2 });
    const belfryWinMesh = makeMesh('castle_belfry_window', belfryWinGeo, matWindow, false);
    belfryWinMesh.position.set(belfryX - L.rBelfry * 0.72, L.topY + belfryH - 0.095, belfryZ - L.rBelfry * 0.56);
    belfryWinMesh.rotation.y = -Math.PI * 0.72;
    keepGroup.add(belfryWinMesh);
    belfryWinGeo.dispose();

    // Keep Windows (Front +Z, Back -Z, Right +X) & Rear Buttresses (-Z for back_34 detail)
    const winFrameGeo = makeRoundedBox(0.062, 0.088, 0.024, 0.008, { segments: 2, smoothness: 2.2 });
    const winPaneGeo = makeRoundedBox(0.040, 0.064, 0.016, 0.005, { segments: 2, smoothness: 2.1 });
    const keepWinSpecs = [
        ['front', 0, L.topY + 0.25, L.keepZ + L.keepD * 0.49, 0],
        ['back', 0.04, L.topY + 0.25, L.keepZ - L.keepD * 0.49, Math.PI],
        ['side', L.keepW * 0.49, L.topY + 0.24, L.keepZ, Math.PI * 0.5]
    ];
    for (const [tag, wx, wy, wz, wry] of keepWinSpecs) {
        const wf = makeMesh(`castle_win_frame_${tag}`, winFrameGeo, matTrim);
        wf.position.set(wx, wy, wz);
        wf.rotation.y = wry;
        const wp = makeMesh(`castle_win_pane_${tag}`, winPaneGeo, matWindow, false);
        wp.position.set(wx + Math.sin(wry) * 0.009, wy, wz + Math.cos(wry) * 0.009);
        wp.rotation.y = wry;
        keepGroup.add(wf, wp);
    }
    winFrameGeo.dispose();
    winPaneGeo.dispose();

    const buttressGeo = makeRoundedBox(0.052, 0.22, 0.068, 0.012, { segments: 2, smoothness: 2.2, taper: 0.72 });
    for (const [idx, bx] of [-0.075, 0.095].entries()) {
        const bMesh = makeMesh(`castle_back_buttress_${idx + 1}`, buttressGeo, matTrim);
        bMesh.position.set(bx, L.topY + 0.11, L.keepZ - L.keepD * 0.51);
        keepGroup.add(bMesh);
    }
    buttressGeo.dispose();

    // 4. Front Gatehouse (+Z) with Recessed Arch Portal, Timber Gate, Crest Decal & Twin Braziers
    const gateW = 0.21;
    const gateH = 0.23;
    const gateD = 0.16;
    const gateGeo = makeRoundedBox(gateW, gateH, gateD, 0.018, { segments: 2, smoothness: 2.3 });
    const gateMesh = markNamedPart(makeMesh('castle_gatehouse_body', gateGeo, matStone));
    gateMesh.position.set(0, L.topY + gateH * 0.5 - 0.01, L.gateZ);
    animGroup.add(gateMesh);
    gateGeo.dispose();

    const gateBayGeo = makeRecessedPanel(0.11, 0.13, 0.036, 0.018, 0.022, 0.006, { upAxis: '+z' });
    const gateBayMesh = makeMesh('castle_gatehouse_arch', gateBayGeo, matTrim);
    gateBayMesh.position.set(0, L.topY + 0.068, L.gateZ + gateD * 0.5 + 0.004);
    animGroup.add(gateBayMesh);
    gateBayGeo.dispose();

    const doorGeo = makeRoundedBox(0.072, 0.094, 0.022, 0.006, { segments: 2, smoothness: 2.2 });
    const doorMesh = markNamedPart(makeMesh('castle_gate_door', doorGeo, matWood));
    doorMesh.position.set(0, L.topY + 0.058, L.gateZ + gateD * 0.5 + 0.002);
    animGroup.add(doorMesh);
    doorGeo.dispose();

    const gateRoofGeo = makeFlaredRoof(gateW + 0.045, 0.105, gateD + 0.045, 0.02, 0.014, { ridgeAxis: 'x' });
    const gateRoofMesh = makeMesh('castle_gate_roof', gateRoofGeo, matRoof);
    gateRoofMesh.position.set(0, L.topY + gateH - 0.015, L.gateZ);
    animGroup.add(gateRoofMesh);
    gateRoofGeo.dispose();

    mountSurfaceDecal('decal_gate_crest', gateMesh, matCrest, [0.064, 0.064], {
        face: '+z', offsetUV: [0, 0.052], surfaceOffset: 0.005, conformToSurface: 'auto', parent: animGroup
    });

    const brazierBowlGeo = makeLatheProfile([[0, 0], [0.014, 0], [0.012, 0.032], [0.026, 0.048], [0.022, 0.054], [0, 0.044]], 8);
    const emberGeo = makeSmoothBlob(0.016, { wSeg: 6, hSeg: 5, amp: 0.12, scaleY: 1.25 });
    for (const [idx, sx] of [-0.088, 0.088].entries()) {
        const bz = L.gateZ + gateD * 0.5 + 0.032;
        const by = evalTerrainYAt(sx, bz);
        const bowl = makeMesh(`castle_brazier_${idx + 1}`, brazierBowlGeo, matMetal);
        bowl.position.set(sx, by - 0.008, bz);
        const ember = makeMesh(`castle_brazier_ember_${idx + 1}`, emberGeo, matWindow, false);
        ember.position.set(sx, by + 0.044, bz);
        animGroup.add(bowl, ember);
    }
    brazierBowlGeo.dispose();
    emberGeo.dispose();

    // 5. Perimeter Watchtowers (controlled by towerCount 2..4) & Curtain Walls
    const TOWER_LAYOUTS = {
        2: [-56, 56],
        3: [-56, 56, 180],
        4: [-52, 52, 134, -134]
    };
    const towerAnglesDeg = TOWER_LAYOUTS[L.towerCount] || TOWER_LAYOUTS[3];
    const towerGeo = makeLatheProfile([
        [0, 0], [L.rTower * 1.12, 0], [L.rTower * 1.06, 0.05],
        [L.rTower, 0.08], [L.rTower * 0.94, 0.24],
        [L.rTower * 1.10, 0.255], [L.rTower * 1.10, 0.285], [0, 0.285]
    ], 12);
    const towerRoofGeo = makeLatheProfile([
        [0, 0], [L.rTower * 1.38, 0], [L.rTower * 0.85, 0.055], [L.rTower * 0.34, 0.115], [0, 0.16]
    ], 12);
    const smallBannerGeo = makeSubdividedSheet(0.075, 0.042, 0.005, {
        segX: 4, segY: 2, topWidthRatio: 1.0, bottomWidthRatio: 0.78, curveZ: 0.01, centered: false
    });

    const ringNodes = [{ x: 0, z: L.gateZ, isGate: true }];
    for (const [idx, deg] of towerAnglesDeg.entries()) {
        const rad = (deg * Math.PI) / 180;
        const tx = Math.sin(rad) * L.rWall;
        const tz = Math.cos(rad) * L.rWall;
        ringNodes.push({ x: tx, z: tz, deg });

        const hScale = 1.0 + (idx % 2) * 0.08;
        const tMesh = markNamedPart(makeMesh(`castle_tower_body_${idx + 1}`, towerGeo, matStone));
        tMesh.position.set(tx, L.topY - 0.015, tz);
        tMesh.scale.set(1, hScale, 1);
        animGroup.add(tMesh);

        const roofY = L.topY - 0.015 + 0.275 * hScale;
        const trMesh = makeMesh(`castle_tower_roof_${idx + 1}`, towerRoofGeo, matRoof);
        trMesh.position.set(tx, roofY, tz);
        animGroup.add(trMesh);

        const tfMesh = makeMesh(`castle_tower_finial_${idx + 1}`, finialGeo, matMetal);
        tfMesh.position.set(tx, roofY + 0.145, tz);
        tfMesh.scale.set(0.65, 0.65, 0.65);
        animGroup.add(tfMesh);

        if (hasOuterWallAndPath && idx < 2) {
            const bFlag = makeMesh(`castle_tower_banner_${idx + 1}`, smallBannerGeo, matBanner);
            bFlag.position.set(tx, roofY + 0.195, tz);
            bFlag.rotation.y = rad + 0.4;
            animGroup.add(bFlag);
        }
    }
    towerGeo.dispose();
    towerRoofGeo.dispose();
    finialGeo.dispose();
    smallBannerGeo.dispose();

    // Sort perimeter nodes by azimuth so curtain walls form a closed polygon ring
    ringNodes.sort((a, b) => Math.atan2(a.x, a.z) - Math.atan2(b.x, b.z));
    for (let i = 0; i < ringNodes.length; i++) {
        const a = ringNodes[i];
        const b = ringNodes[(i + 1) % ringNodes.length];
        const dx = b.x - a.x;
        const dz = b.z - a.z;
        const segLen = Math.hypot(dx, dz);
        if (segLen < 0.08) continue;
        const wallGeo = makeRoundedBox(0.062, 0.165, segLen + 0.02, 0.012, { segments: 2, smoothness: 2.25 });
        const wallMesh = markNamedPart(makeMesh(`castle_curtain_wall_${i + 1}`, wallGeo, matStone));
        wallMesh.position.set((a.x + b.x) * 0.5, L.topY + 0.072, (a.z + b.z) * 0.5);
        wallMesh.rotation.y = Math.atan2(dx, dz);
        animGroup.add(wallMesh);
        wallGeo.dispose();
    }

    // 6. Optional Causeway Path, Pine Groves & Rocky Crags (hasOuterWallAndPath)
    if (hasOuterWallAndPath) {
        const stepGeo = makeRoundedBox(0.11, 0.036, 0.076, 0.01, { segments: 2, smoothness: 2.2 });
        const pathZList = [0.46, 0.54, 0.62, 0.69];
        for (const [idx, pz] of pathZList.entries()) {
            const px = (idx % 2 === 0 ? -1 : 1) * 0.012;
            const py = evalTerrainYAt(px, pz);
            const stMesh = makeMesh(`castle_path_stone_${idx + 1}`, stepGeo, idx % 2 === 0 ? matTrim : matStone);
            stMesh.position.set(px, py + 0.004, pz);
            stMesh.rotation.y = (rand() - 0.5) * 0.16;
            animGroup.add(stMesh);
        }
        stepGeo.dispose();

        const puffGeo = makeSmoothBlob(0.095, { wSeg: 8, hSeg: 6, amp: 0.10, scaleX: 1.0, scaleY: 1.28, scaleZ: 1.0 });
        const trunkGeo = makeLatheProfile([[0, 0], [0.026, 0], [0.020, 0.09], [0, 0.095]], 6);
        const treeCoords = [[-0.50, 0.24], [-0.42, 0.38], [0.50, -0.22], [0.44, 0.34]];
        for (const [idx, [tx, tz]] of treeCoords.entries()) {
            const ty = evalTerrainYAt(tx, tz);
            const trk = makeMesh(`castle_pine_trunk_${idx + 1}`, trunkGeo, matWood);
            trk.position.set(tx, ty - 0.01, tz);
            const can = makeMesh(`castle_pine_canopy_${idx + 1}`, puffGeo, matFoliage);
            can.position.set(tx, ty + 0.125, tz);
            can.scale.setScalar(0.88 + (idx % 2) * 0.18);
            animGroup.add(trk, can);
        }
        puffGeo.dispose();
        trunkGeo.dispose();

        const boulderGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.DodecahedronGeometry(0.082, 0)));
        const boulderCoords = [[-0.54, -0.22], [0.55, 0.12], [-0.18, -0.56], [0.24, -0.54]];
        for (const [idx, [bx, bz]] of boulderCoords.entries()) {
            const by = evalTerrainYAt(bx, bz);
            const bld = makeMesh(`castle_crag_boulder_${idx + 1}`, boulderGeo, idx % 2 === 0 ? matRock : matBedrock);
            bld.position.set(bx, by + 0.022, bz);
            bld.scale.set(1.15, 0.68, 0.92);
            bld.rotation.set((rand() - 0.5) * 0.25, rand() * Math.PI * 2, (rand() - 0.5) * 0.25);
            animGroup.add(bld);
        }
        boulderGeo.dispose();
    }

    // 7. Standard Hex Socket & Analytical Colliders
    addSocket('tile_center', animGroup, [0, L.topY, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addAutoCollider([skirtMesh, capMesh], { name: 'col_hex_base', type: 'box', parentNode: animGroup, layer: 'terrain' });
    addAutoCollider(keepGroup, { name: 'col_castle_keep', type: 'box', parentNode: animGroup, layer: 'architecture' });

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