// Asset: feudal_japanese_pillar | Pack: feudal_japan | OpenPoly3D V1.0 Recipe
// Sculpted Feudal Japanese Shrine Pillar (Hashira) with stepped soseki stone plinth, entasis lacquered shaft, masugumi bracket capital, optional shimenawa rope & hanging washi lantern.

export const meta = {
    id: 'feudal_japanese_pillar',
    name: 'Feudal Japanese Shrine Pillar',
    pack: 'feudal_japan',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.95, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['building_exterior', 'night_windows', 'equippable_sockets'],
    sceneTags: ['pillar', 'shrine', 'japanese', 'feudal', 'temple', 'architecture', 'vinyl_chibi'],
    region: ['east_asia', 'japan'],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'vermilion_shrine', options: ['vermilion_shrine', 'aged_hinoki', 'obsidian_castle'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        pillarHeight: { type: 'number', group: 'proportion', default: 3.4, min: 2.6, max: 4.4, step: 0.3 },
        capStyle: { type: 'select', group: 'structure', default: 'tiled_hip', options: ['tiled_hip', 'stone_finial', 'flat_abacus'] },
        hasLanternAndRope: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Vermilion Shrine Pillar', values: { colorway: 'vermilion_shrine', accentColor: '', pillarHeight: 3.4, capStyle: 'tiled_hip', hasLanternAndRope: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Hinoki Colonnade Post', values: { colorway: 'aged_hinoki', accentColor: '', pillarHeight: 2.6, capStyle: 'flat_abacus', hasLanternAndRope: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Temple Hashira', values: { colorway: 'vermilion_shrine', accentColor: '', pillarHeight: 4.4, capStyle: 'tiled_hip', hasLanternAndRope: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Lantern Lit Castle Pillar', values: { colorway: 'obsidian_castle', accentColor: '#FF9E2C', pillarHeight: 3.7, capStyle: 'stone_finial', hasLanternAndRope: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Sacred Hinoki Monument', values: { colorway: 'aged_hinoki', accentColor: '#FFD166', pillarHeight: 3.4, capStyle: 'stone_finial', hasLanternAndRope: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['feudal_torii_gate', 'feudal_stone_lantern', 'feudal_shrine_pagoda', 'feudal_wooden_bridge'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeLatheProfile, makeFlaredRoof, makeSmoothBlob, makeStrutBetween,
        wrapRibbonOnSurface, bakeConvexEdgeHighlight, makeCanvasDecal,
        mountSurfaceDecal, drawCivilizationMotif, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['vermilion_shrine', 'aged_hinoki', 'obsidian_castle'], 'vermilion_shrine');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const pillarHeight = clamp(options.pillarHeight, 2.6, 4.4, 3.4);
    const capStyle = pick(options.capStyle, ['tiled_hip', 'stone_finial', 'flat_abacus'], 'tiled_hip');
    const hasLanternAndRope = options.hasLanternAndRope !== undefined ? Boolean(options.hasLanternAndRope) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, pillarHeight, capStyle, hasLanternAndRope, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: 'nature_structure', sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        vermilion_shrine: { shaft: '#C23B2B', timber: '#5A3622', stone: '#767E88', roof: '#34404E', bronze: '#2D323A', gold: '#D8A648', rope: '#C9AE7A', glow: '#FF9E2C' },
        aged_hinoki: { shaft: '#A8784A', timber: '#684426', stone: '#7D827E', roof: '#455159', bronze: '#383C42', gold: '#CFA04C', rope: '#D1BA88', glow: '#FFB84D' },
        obsidian_castle: { shaft: '#2F343D', timber: '#443026', stone: '#68707A', roof: '#27313D', bronze: '#262A32', gold: '#E0AE4A', rope: '#C2A876', glow: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.vermilion_shrine;
    const glowHex = resolveHex(accentColor, pal.glow);

    const plinthH = 0.22 * S;
    const baseH = 0.26 * S;
    const baseTopY = plinthH + baseH - 0.02 * S;
    const shaftBotY = baseTopY + 0.06 * S;
    const shaftH = Math.max(1.55 * S, (pillarHeight - 1.12) * S);
    const shaftTopY = shaftBotY + shaftH;
    const nukiY = shaftTopY - 0.42 * S;
    const capitalBaseY = shaftTopY - 0.02 * S;
    const capSeatY = capitalBaseY + 0.44 * S;

    const L = strictLayout({
        S,
        plinthW: 1.38 * S, plinthH, plinthD: 1.38 * S,
        baseW: 0.96 * S, baseH, baseTopY,
        shaftBotY, shaftH, shaftTopY,
        rShaftBot: 0.255 * S, rShaftMid: 0.268 * S, rShaftTop: 0.226 * S,
        nukiY, capitalBaseY, capSeatY,
        ropeY0: shaftBotY + shaftH * 0.56,
        ropeY1: shaftBotY + shaftH * 0.67,
        roofSag: Math.max(0.10, roleProfile.roofSag || 0.13) * S,
        smooth: roleProfile.smoothness || 2.45
    });

    const evalShaftR = (y) => {
        const u = Math.max(0, Math.min(1, (y - L.shaftBotY) / L.shaftH));
        if (u <= 0.35) {
            const t = u / 0.35;
            return L.rShaftBot + (L.rShaftMid - L.rShaftBot) * t;
        }
        const t = (u - 0.35) / 0.65;
        return L.rShaftMid + (L.rShaftTop - L.rShaftMid) * t;
    };

    const matLacquer = makeMat('mat_pillar_lacquer', 'primary_surface', { color: pal.shaft, roughness: 0.44, metalness: 0.05 });
    const matTimber = makeMat('mat_pillar_timber', 'wood_natural', { color: pal.timber, roughness: 0.74, metalness: 0.02 });
    const matStone = makeMat('mat_pillar_stone', 'stone_mineral', { color: pal.stone, roughness: 0.88, metalness: 0.02 });
    const matRoof = makeMat('mat_pillar_roof', 'secondary_trim', { color: pal.roof, roughness: 0.62, metalness: 0.06, microKind: 'roof_tiles' });
    const matBronze = makeMat('mat_pillar_bronze', 'metal_hardware', { color: pal.bronze, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88 });
    const matGold = makeMat('mat_pillar_gold', 'metal_hardware', { color: pal.gold, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.90 });
    const matRope = makeMat('mat_pillar_rope', 'cloth_accent', { color: pal.rope, roughness: 0.86, metalness: 0.01, microKind: 'woven_basket' });
    const matPaper = makeMat('mat_pillar_paper', 'cloth_accent', { color: '#F6F0E4', roughness: 0.82, metalness: 0.01, microKind: 'cloth' });
    const matMoss = makeMat('mat_pillar_moss', 'primary_surface', { color: '#4E8F44', roughness: 0.86, metalness: 0.02 });
    const matGlow = makeMat('mat_pillar_lantern_glow', 'emissive_core', {
        color: '#FFF2D6', roughness: 0.16, metalness: 0.04,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.20,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.20,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.vermilion_shrine;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_pillar_lacquer) matByName.mat_pillar_lacquer.color.set(p.shaft);
        if (matByName.mat_pillar_timber) matByName.mat_pillar_timber.color.set(p.timber);
        if (matByName.mat_pillar_stone) matByName.mat_pillar_stone.color.set(p.stone);
        if (matByName.mat_pillar_roof) matByName.mat_pillar_roof.color.set(p.roof);
        if (matByName.mat_pillar_bronze) matByName.mat_pillar_bronze.color.set(p.bronze);
        if (matByName.mat_pillar_gold) matByName.mat_pillar_gold.color.set(p.gold);
        if (matByName.mat_pillar_rope) matByName.mat_pillar_rope.color.set(p.rope);
        if (matByName.mat_pillar_lantern_glow) {
            setDayEmissive(matByName.mat_pillar_lantern_glow, g, 0.20);
            setNightEmissive(matByName.mat_pillar_lantern_glow, g, 1.45);
        }
    });

    // 1. Stepped Stone Foundation Plinth & Soseki Pedestal
    const plinth = markNamedPart(makeMesh('pillar_plinth', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.06 * S, 2, L.smooth, 0.95), matStone));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const soseki = markNamedPart(makeMesh('pillar_soseki_base', bakeConvexEdgeHighlight(makeRoundedBox(L.baseW, L.baseH, L.baseW, 0.05 * S, 2, L.smooth, 0.90)), matStone));
    soseki.position.set(0, L.plinthH - 0.02 * S + L.baseH * 0.5, 0);
    animGroup.add(soseki);

    const stoneCollarGeo = makeLatheProfile([
        [0, 0], [0.39 * S, 0], [0.39 * S, 0.04 * S], [0.35 * S, 0.10 * S], [0.31 * S, 0.11 * S], [0, 0.11 * S]
    ], 16, null, 35);
    const stoneCollar = makeMesh('pillar_stone_collar', stoneCollarGeo, matStone);
    stoneCollar.position.set(0, L.baseTopY - 0.02 * S, 0);
    animGroup.add(stoneCollar);

    const curbGeo = makeRoundedBox(0.22 * S, 0.10 * S, 0.22 * S, 0.03 * S, 1, 2.5);
    const curbOff = L.plinthW * 0.5 - 0.18 * S;
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const curb = makeMesh(`plinth_corner_stone_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, curbGeo, matStone);
            curb.position.set(sx * curbOff, L.plinthH + 0.03 * S, sz * curbOff);
            animGroup.add(curb);
        }
    }
    curbGeo.dispose();

    const mossGeo = makeSmoothBlob(0.11 * S, { wSeg: 8, hSeg: 6, amp: 0.14, scaleX: 1.3, scaleY: 0.62, scaleZ: 1.15 });
    for (const [mi, mx, mz] of [[1, -0.44 * S, 0.42 * S], [2, 0.46 * S, -0.38 * S], [3, -0.36 * S, -0.46 * S]]) {
        const moss = makeMesh(`plinth_moss_tuft_${mi}`, mossGeo, matMoss);
        moss.position.set(mx, L.plinthH + 0.04 * S, mz);
        animGroup.add(moss);
    }
    mossGeo.dispose();

    // 2. Bronze Nemaki Shoe & Entasis Lacquered Column Shaft
    const shoeGeo = makeLatheProfile([
        [0, 0], [0.315 * S, 0], [0.322 * S, 0.04 * S], [0.300 * S, 0.07 * S],
        [0.292 * S, 0.34 * S], [0.306 * S, 0.37 * S], [0.278 * S, 0.41 * S], [0, 0.41 * S]
    ], 20, null, 35);
    const bronzeShoe = markNamedPart(makeMesh('pillar_nemaki_shoe', shoeGeo, matBronze));
    bronzeShoe.position.set(0, L.baseTopY + 0.05 * S, 0);
    animGroup.add(bronzeShoe);

    const rivetGeo = makeLatheProfile([[0, 0], [0.022 * S, 0], [0.020 * S, 0.014 * S], [0.010 * S, 0.022 * S], [0, 0.024 * S]], 8);
    for (let i = 0; i < 8; i++) {
        const ang = (i / 8) * Math.PI * 2;
        const rShoe = 0.288 * S;
        const rv = makeMesh(`nemaki_rivet_${i + 1}`, rivetGeo, matGold);
        rv.position.set(Math.sin(ang) * rShoe, L.baseTopY + 0.24 * S, Math.cos(ang) * rShoe);
        rv.rotation.set(Math.PI * 0.5, 0, -ang);
        animGroup.add(rv);
    }
    rivetGeo.dispose();

    const shaftPts = [[0, 0], [L.rShaftBot, 0]];
    for (let k = 1; k <= 8; k++) {
        const u = k / 8;
        const yLocal = u * L.shaftH;
        shaftPts.push([evalShaftR(L.shaftBotY + yLocal), yLocal]);
    }
    shaftPts.push([0, L.shaftH]);
    const shaftMesh = markNamedPart(makeMesh('pillar_main_shaft', makeLatheProfile(shaftPts, 24, null, 45), matLacquer));
    shaftMesh.position.set(0, L.shaftBotY, 0);
    animGroup.add(shaftMesh);

    const makeKanaguBand = (name, yCenter, bandH, mat) => {
        const rInner = evalShaftR(yCenter);
        const rOuter = rInner + 0.018 * S;
        const rLip = rOuter + 0.012 * S;
        const bGeo = makeLatheProfile([
            [0, -bandH * 0.5], [rOuter, -bandH * 0.5], [rLip, -bandH * 0.34], [rOuter, -bandH * 0.22],
            [rOuter, bandH * 0.22], [rLip, bandH * 0.34], [rOuter, bandH * 0.5], [0, bandH * 0.5]
        ], 20, null, 35);
        const bMesh = makeMesh(name, bGeo, mat);
        bMesh.position.set(0, yCenter, 0);
        animGroup.add(bMesh);
        return bMesh;
    };
    makeKanaguBand('pillar_band_mid', L.shaftBotY + L.shaftH * 0.42, 0.14 * S, matBronze);
    makeKanaguBand('pillar_band_upper', L.shaftTopY - 0.14 * S, 0.16 * S, matGold);

    // 3. Nuki Tie-Beam Crossbars, Carved Kibana End-Caps & Wadang Medallion
    const nukiX = markNamedPart(makeMesh('pillar_nuki_beam_x', bakeConvexEdgeHighlight(makeRoundedBox(1.22 * S, 0.17 * S, 0.14 * S, 0.025 * S, 2, 2.5)), matLacquer));
    nukiX.position.set(0, L.nukiY, 0);
    const nukiZ = makeMesh('pillar_nuki_beam_z', bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.15 * S, 1.22 * S, 0.022 * S, 2, 2.5)), matLacquer);
    nukiZ.position.set(0, L.nukiY, 0);
    animGroup.add(nukiX, nukiZ);

    const kibanaPts = [
        [0, -0.075 * S], [0.16 * S, -0.065 * S], [0.24 * S, -0.02 * S],
        [0.20 * S, 0.06 * S], [0.09 * S, 0.085 * S], [0, 0.075 * S]
    ];
    const kibanaGeo = makeBeveledExtrude(kibanaPts, 0.11 * S, 0.014 * S, { axis: 'z', cornerRadius: 0.012 * S });
    for (const [ki, kx, kz, ry] of [
        [1, 0.58 * S, 0, 0], [2, -0.58 * S, 0, Math.PI],
        [3, 0, 0.58 * S, -Math.PI * 0.5], [4, 0, -0.58 * S, Math.PI * 0.5]
    ]) {
        const kb = makeMesh(`pillar_kibana_tip_${ki}`, kibanaGeo, matTimber);
        kb.position.set(kx, L.nukiY, kz);
        kb.rotation.y = ry;
        animGroup.add(kb);
    }
    kibanaGeo.dispose();

    const frontBoss = makeMesh('pillar_front_boss', makeRoundedBox(0.26 * S, 0.26 * S, 0.12 * S, 0.03 * S, 2, 2.5), matBronze);
    frontBoss.position.set(0, L.nukiY, evalShaftR(L.nukiY) + 0.03 * S);
    animGroup.add(frontBoss);

    const wadangMat = makeCanvasDecal('mat_pillar_wadang', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'east_asian_wadang', { bgColor: pal.bronze, primaryColor: pal.gold, accentColor: pal.shaft });
    }, { width: 512, height: 512, roughness: 0.28, metalness: 0.36, clipCircle: true });
    mountSurfaceDecal('pillar_front_medallion', frontBoss, wadangMat, [0.20 * S, 0.20 * S], {
        face: '+z', shape: 'circle', surfaceOffset: 0.006 * S, parent: animGroup
    });

    // 4. Masugumi Capital (Daito Bearing Block + Hijiki Cross-Arms + Makito Blocks)
    const daito = markNamedPart(makeMesh('pillar_daito_block', bakeConvexEdgeHighlight(makeRoundedBox(0.56 * S, 0.20 * S, 0.56 * S, 0.03 * S, 2, L.smooth, 1.18)), matTimber));
    daito.position.set(0, L.capitalBaseY + 0.10 * S, 0);
    animGroup.add(daito);

    const hijikiX = makeMesh('pillar_hijiki_arm_x', bakeConvexEdgeHighlight(makeRoundedBox(1.06 * S, 0.15 * S, 0.18 * S, 0.025 * S, 2, 2.5)), matLacquer);
    hijikiX.position.set(0, L.capitalBaseY + 0.26 * S, 0);
    const hijikiZ = makeMesh('pillar_hijiki_arm_z', bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.13 * S, 1.06 * S, 0.022 * S, 2, 2.5)), matLacquer);
    hijikiZ.position.set(0, L.capitalBaseY + 0.26 * S, 0);
    animGroup.add(hijikiX, hijikiZ);

    const makitoGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.22 * S, 0.12 * S, 0.22 * S, 0.024 * S, 2, 2.5, 1.16));
    for (const [mi, mx, mz] of [[1, 0.42 * S, 0], [2, -0.42 * S, 0], [3, 0, 0.42 * S], [4, 0, -0.42 * S]]) {
        const mk = makeMesh(`pillar_makito_${mi}`, makitoGeo, matTimber);
        mk.position.set(mx, L.capitalBaseY + 0.38 * S, mz);
        animGroup.add(mk);
    }
    makitoGeo.dispose();

    // 5. Structural Cap Variants (tiled_hip | stone_finial | flat_abacus)
    let capTopY = L.capSeatY + 0.16 * S;
    if (capStyle === 'tiled_hip') {
        const eaveFrame = makeMesh('pillar_eave_frame', makeRoundedBox(1.12 * S, 0.11 * S, 1.12 * S, 0.03 * S, 2, 2.5), matTimber);
        eaveFrame.position.set(0, L.capSeatY + 0.04 * S, 0);
        animGroup.add(eaveFrame);

        const roofBaseY = L.capSeatY + 0.08 * S;
        const roofMesh = markNamedPart(makeMesh('pillar_tiled_roof', makeFlaredRoof(1.56 * S, 0.56 * S, 1.56 * S, 0.11 * S, L.roofSag, { ridgeAxis: 'x' }), matRoof));
        roofMesh.position.set(0, roofBaseY, 0);
        animGroup.add(roofMesh);

        const ridgeBeam = makeMesh('pillar_roof_ridge', bakeConvexEdgeHighlight(makeRoundedBox(0.92 * S, 0.13 * S, 0.15 * S, 0.03 * S, 2, 2.5)), matRoof);
        ridgeBeam.position.set(0, roofBaseY + 0.58 * S, 0);
        animGroup.add(ridgeBeam);

        const oniGeo = makeRoundedBox(0.11 * S, 0.19 * S, 0.19 * S, 0.025 * S, 2, 2.5, 0.88);
        for (const sgn of [-1, 1]) {
            const oni = makeMesh(`pillar_onigawara_${sgn > 0 ? 'l' : 'r'}`, oniGeo, matGold);
            oni.position.set(sgn * 0.46 * S, roofBaseY + 0.60 * S, 0);
            animGroup.add(oni);
        }
        oniGeo.dispose();

        const hojuGeo = makeLatheProfile([
            [0, 0], [0.11 * S, 0], [0.12 * S, 0.04 * S], [0.075 * S, 0.08 * S],
            [0.105 * S, 0.15 * S], [0.06 * S, 0.24 * S], [0.015 * S, 0.31 * S], [0, 0.33 * S]
        ], 14, null, 35);
        const hoju = markNamedPart(makeMesh('pillar_hoju_finial', hojuGeo, matGold));
        hoju.position.set(0, roofBaseY + 0.63 * S, 0);
        animGroup.add(hoju);
        capTopY = roofBaseY + 0.96 * S;
    } else if (capStyle === 'stone_finial') {
        const slab = markNamedPart(makeMesh('pillar_stone_eave', bakeConvexEdgeHighlight(makeRoundedBox(1.24 * S, 0.14 * S, 1.24 * S, 0.035 * S, 2, L.smooth, 0.88)), matStone));
        slab.position.set(0, L.capSeatY + 0.06 * S, 0);
        const pyramid = makeMesh('pillar_stone_cap', bakeConvexEdgeHighlight(makeRoundedBox(0.92 * S, 0.26 * S, 0.92 * S, 0.04 * S, 2, L.smooth, 0.44)), matStone);
        pyramid.position.set(0, L.capSeatY + 0.24 * S, 0);
        const lotusHojuGeo = makeLatheProfile([
            [0, 0], [0.16 * S, 0], [0.18 * S, 0.05 * S], [0.10 * S, 0.10 * S],
            [0.13 * S, 0.19 * S], [0.07 * S, 0.30 * S], [0.016 * S, 0.38 * S], [0, 0.40 * S]
        ], 16, null, 35);
        const lotusHoju = markNamedPart(makeMesh('pillar_stone_hoju', lotusHojuGeo, matGold));
        lotusHoju.position.set(0, L.capSeatY + 0.35 * S, 0);
        animGroup.add(slab, pyramid, lotusHoju);
        capTopY = L.capSeatY + 0.75 * S;
    } else {
        const abacus = markNamedPart(makeMesh('pillar_flat_abacus', bakeConvexEdgeHighlight(makeRoundedBox(1.16 * S, 0.14 * S, 1.16 * S, 0.03 * S, 2, 2.5)), matTimber));
        abacus.position.set(0, L.capSeatY + 0.06 * S, 0);
        const mortise = makeMesh('pillar_abacus_mortise', makeRecessedPanel(0.68 * S, 0.10 * S, 0.68 * S, 0.10 * S, 0.05 * S, 0.015 * S, { upAxis: '+y' }), matBronze);
        mortise.position.set(0, L.capSeatY + 0.16 * S, 0);
        animGroup.add(abacus, mortise);
        capTopY = L.capSeatY + 0.21 * S;
    }

    // 6. Asymmetric Votive Shrine Plaque (Ema Board) on -X Flank
    const emaY = L.shaftBotY + L.shaftH * 0.46;
    const rAtEma = evalShaftR(emaY);
    makeStrutBetween('ema_bracket_strut', [-(rAtEma - 0.02 * S), emaY, 0], [-(rAtEma + 0.11 * S), emaY, 0], 0.024 * S, matBronze, { parent: animGroup, embed: 0.02 * S });
    const emaBoard = markNamedPart(makeMesh('pillar_votive_plaque', makeRoundedBox(0.06 * S, 0.34 * S, 0.28 * S, 0.014 * S, 2, 2.5), matTimber));
    emaBoard.position.set(-(rAtEma + 0.11 * S), emaY, 0);
    animGroup.add(emaBoard);
    const emaDecalMat = makeCanvasDecal('mat_pillar_ema_decal', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'east_asian_wadang', { bgColor: '#EBD9B7', primaryColor: pal.shaft, accentColor: pal.gold });
    }, { width: 512, height: 512, roughness: 0.54, metalness: 0.08 });
    mountSurfaceDecal('pillar_ema_crest', emaBoard, emaDecalMat, [0.22 * S, 0.26 * S], {
        face: '-x', surfaceOffset: 0.005 * S, parent: animGroup
    });

    // 7. Optional Shimenawa Sacred Rope & Asymmetric Hanging Washi Lantern
    if (hasLanternAndRope) {
        const ropeGeo = wrapRibbonOnSurface((y) => evalShaftR(y), L.ropeY0, L.ropeY1, {
            turns: 2.2, samples: 40, thickness: 0.048 * S, width: 0.062 * S, embed: 0.012 * S, profile: 'round'
        });
        const shimenawa = markNamedPart(makeMesh('pillar_shimenawa_rope', ropeGeo, matRope));
        animGroup.add(shimenawa);

        const shidePts = [
            [-0.028 * S, 0], [0.028 * S, 0], [0.016 * S, -0.07 * S], [0.046 * S, -0.09 * S],
            [0.022 * S, -0.17 * S], [0.048 * S, -0.19 * S], [0.008 * S, -0.27 * S],
            [-0.036 * S, -0.25 * S], [-0.014 * S, -0.17 * S], [-0.044 * S, -0.15 * S],
            [-0.018 * S, -0.07 * S]
        ];
        const shideGeo = makeBeveledExtrude(shidePts, 0.012 * S, 0.003 * S, { axis: 'z', cornerRadius: 0.002 * S });
        const shideY = L.ropeY0 + 0.02 * S;
        const rRopeOut = evalShaftR(shideY) + 0.048 * S;
        for (const [si, ang] of [[1, 0], [2, 0.85], [3, -0.85]]) {
            const shide = makeMesh(`pillar_shide_paper_${si}`, shideGeo, matPaper);
            shide.position.set(Math.sin(ang) * rRopeOut, shideY, Math.cos(ang) * rRopeOut);
            shide.rotation.y = ang;
            animGroup.add(shide);
        }
        shideGeo.dispose();

        // Asymmetric Hanging Lantern on +X Side
        const armY = L.nukiY - 0.06 * S;
        const rAtArm = evalShaftR(armY);
        const lanX = rAtArm + 0.44 * S;
        makeStrutBetween('lantern_arm_top', [rAtArm - 0.03 * S, armY, 0], [lanX + 0.05 * S, armY, 0], 0.024 * S, matBronze, { parent: animGroup, embed: 0.025 * S });
        makeStrutBetween('lantern_arm_brace', [rAtArm - 0.03 * S, armY - 0.28 * S, 0], [lanX - 0.14 * S, armY, 0], 0.018 * S, matBronze, { parent: animGroup, embed: 0.025 * S });
        makeStrutBetween('lantern_chain_rod', [lanX, armY, 0], [lanX, armY - 0.20 * S, 0], 0.012 * S, matBronze, { parent: animGroup, embed: 0.02 * S });

        const lanTopY = armY - 0.20 * S;
        const lanCapGeo = makeLatheProfile([
            [0, 0], [0.16 * S, 0], [0.13 * S, 0.06 * S], [0.04 * S, 0.11 * S], [0, 0.12 * S]
        ], 12, null, 35);
        const lanCap = makeMesh('lantern_roof_cap', lanCapGeo, matBronze);
        lanCap.position.set(lanX, lanTopY - 0.09 * S, 0);
        animGroup.add(lanCap);

        const lanCoreGeo = makeLatheProfile([
            [0, 0], [0.105 * S, 0], [0.132 * S, 0.10 * S], [0.132 * S, 0.22 * S], [0.105 * S, 0.32 * S], [0, 0.32 * S]
        ], 16, null, 45);
        const lanCore = markNamedPart(makeMesh('pillar_hanging_lantern', lanCoreGeo, matGlow, false));
        lanCore.position.set(lanX, lanTopY - 0.40 * S, 0);
        animGroup.add(lanCore);

        const ribGeo = makeRoundedBox(0.022 * S, 0.33 * S, 0.022 * S, 0.005 * S, 1, 2.5);
        for (let r = 0; r < 4; r++) {
            const ra = (r / 4) * Math.PI * 2 + Math.PI * 0.25;
            const rib = makeMesh(`lantern_rib_${r + 1}`, ribGeo, matTimber);
            rib.position.set(lanX + Math.sin(ra) * 0.138 * S, lanTopY - 0.24 * S, Math.cos(ra) * 0.138 * S);
            rib.rotation.y = ra;
            animGroup.add(rib);
        }
        ribGeo.dispose();

        const lanBotGeo = makeLatheProfile([
            [0, 0], [0.025 * S, 0.02 * S], [0.04 * S, 0.08 * S], [0.115 * S, 0.12 * S], [0.125 * S, 0.16 * S], [0, 0.16 * S]
        ], 12, null, 35);
        const lanBot = makeMesh('lantern_bottom_tassel', lanBotGeo, matBronze);
        lanBot.position.set(lanX, lanTopY - 0.54 * S, 0);
        animGroup.add(lanBot);
    }

    // 8. Standard Sockets & Physics Collider
    addSocket('front_entry', animGroup, [0, L.plinthH, L.plinthD * 0.5 + 0.12 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('roof_mount', animGroup, [0, capTopY, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('wall_mount', animGroup, [0, L.nukiY, evalShaftR(L.nukiY) + 0.10 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addAutoCollider(animGroup, { name: 'col_pillar_main', type: 'box', parentNode: animGroup, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}