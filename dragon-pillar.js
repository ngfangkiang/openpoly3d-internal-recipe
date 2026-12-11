// Asset: dragon_pillar | Pack: ancient_china | OpenPoly3D V1.0 Recipe
// Imperial Huabiao carved dragon temple pillar with Sumeru plinth, coiling Panlong relief, and lotus crown.

export const meta = {
    id: 'dragon_pillar',
    name: 'Imperial Dragon Pillar',
    pack: 'ancient_china',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.85, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['building_exterior', 'night_windows', 'equippable_sockets'],
    sceneTags: ['pillar', 'dragon', 'huabiao', 'ancient_china', 'temple', 'monument', 'vinyl_chibi'],
    region: ['east_asia'],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'imperial_marble', options: ['imperial_marble', 'cinnabar_lacquer', 'jade_celadon'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        pillarHeight: { type: 'number', group: 'proportion', default: 5.2, min: 4.0, max: 6.4, step: 0.4 },
        hasCloudWingsAndLanterns: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Imperial Marble Huabiao', values: { colorway: 'imperial_marble', accentColor: '', pillarHeight: 5.2, hasCloudWingsAndLanterns: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Jade Column', values: { colorway: 'jade_celadon', accentColor: '', pillarHeight: 4.0, hasCloudWingsAndLanterns: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Palace Monolith', values: { colorway: 'cinnabar_lacquer', accentColor: '', pillarHeight: 6.4, hasCloudWingsAndLanterns: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Lantern Lit Shrine Pillar', values: { colorway: 'cinnabar_lacquer', accentColor: '#FF9E2C', pillarHeight: 5.6, hasCloudWingsAndLanterns: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Bare Celadon Obelisk', values: { colorway: 'jade_celadon', accentColor: '#00E5FF', pillarHeight: 5.2, hasCloudWingsAndLanterns: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['imperial_palace_gate', 'guardian_stone_lion', 'pagoda_lantern_post', 'bronze_incense_cauldron'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeLatheProfile, makeFlaredRoof, makeTaperedTube, makeCreatureHeadLoft,
        wrapRibbonOnSurface, makeSmoothBlob, makeStrutBetween, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['imperial_marble', 'cinnabar_lacquer', 'jade_celadon'], 'imperial_marble');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const pillarHeight = clamp(options.pillarHeight, 4.0, 6.4, 5.2);
    const hasCloudWingsAndLanterns = options.hasCloudWingsAndLanterns !== undefined ? Boolean(options.hasCloudWingsAndLanterns) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, pillarHeight, hasCloudWingsAndLanterns, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        imperial_marble: { stone: '#DCE0E6', column: '#F2ECE0', dragon: '#D4A24C', roof: '#C98A2E', timber: '#6E3A26', brass: '#D9A84E', glow: '#FF9E2C' },
        cinnabar_lacquer: { stone: '#C9CDD4', column: '#A83232', dragon: '#E0B24C', roof: '#D49A2A', timber: '#4E241C', brass: '#E2B659', glow: '#FF9E2C' },
        jade_celadon: { stone: '#7C8886', column: '#5D9B84', dragon: '#CBB26A', roof: '#2E6A58', timber: '#4B3A2C', brass: '#CCA052', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.imperial_marble;
    const glowHex = resolveHex(accentColor, pal.glow);

    const totalH = pillarHeight * S;
    const plinthBaseH = 0.24 * S;
    const waistH = 0.56 * S;
    const plinthTopH = 0.20 * S;
    const plinthTotalH = plinthBaseH + waistH + plinthTopH - 0.04 * S;
    const lotusH = 0.36 * S;
    const capitalH = 0.52 * S;
    const roofPitchH = 0.54 * S;
    const finialH = 0.42 * S;
    const shaftH = Math.max(1.8 * S, totalH - plinthTotalH - lotusH - capitalH - roofPitchH - finialH);

    const L = strictLayout({
        S,
        hasCloudWingsAndLanterns,
        plinthW: 2.36 * S, plinthD: 2.36 * S, plinthBaseH,
        waistW: 1.72 * S, waistD: 1.72 * S, waistH,
        plinthTopW: 2.02 * S, plinthTopD: 2.02 * S, plinthTopH,
        plinthTotalH,
        lotusY0: plinthTotalH - 0.02 * S,
        lotusH,
        shaftY0: plinthTotalH + lotusH - 0.04 * S,
        shaftH,
        rShaftBot: 0.42 * S,
        rShaftTop: 0.34 * S,
        dragonY0: plinthTotalH + lotusH + 0.16 * S,
        dragonY1: plinthTotalH + lotusH + shaftH - 0.44 * S,
        rDragon: 0.115 * S,
        capitalY0: plinthTotalH + lotusH + shaftH - 0.08 * S,
        capitalH,
        cloudPlateR: 0.72 * S,
        roofW: 1.56 * S, roofD: 1.56 * S, roofPitchH, roofThick: 0.12 * S,
        roofSag: Math.max(0.08, roleProfile.roofSag || 0.12) * S,
        finialH,
        finialTopY: plinthTotalH + lotusH + shaftH + capitalH + roofPitchH + finialH - 0.14 * S,
        wingSpanHalf: 1.24 * S,
        wingY: plinthTotalH + lotusH + shaftH - 0.36 * S,
        rPearl: 0.11 * S
    });

    const evalShaftR = (y) => {
        const u = clamp((y - L.shaftY0) / L.shaftH, 0, 1, 0.5);
        return L.rShaftBot + (L.rShaftTop - L.rShaftBot) * u + Math.sin(u * Math.PI) * 0.018 * S;
    };

    const matStone = makeMat('mat_pillar_stone', 'stone_mineral', { color: pal.stone, roughness: 0.88, metalness: 0.02, microKind: 'stone' });
    const matColumn = makeMat('mat_pillar_column', 'primary_surface', { color: pal.column, roughness: 0.56, metalness: 0.04, microKind: 'stone' });
    const matDragon = makeMat('mat_pillar_dragon', 'secondary_trim', { color: pal.dragon, roughness: 0.36, metalness: 0.24, microKind: 'scales' });
    const matBrass = makeMat('mat_pillar_brass', 'metal_hardware', { color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88 });
    const matRoof = makeMat('mat_pillar_roof', 'primary_surface', { color: pal.roof, roughness: 0.46, metalness: 0.08, microKind: 'roof_tiles' });
    const matTimber = makeMat('mat_pillar_timber', 'wood_natural', { color: pal.timber, roughness: 0.72, metalness: 0.02, microKind: 'wood' });
    const matGlass = makeMat('mat_pillar_glass', 'glass_clear', { color: '#C8ECFF', roughness: 0.12, metalness: 0.12, transparent: true, opacity: 0.54, depthWrite: false, side: THREE.FrontSide });
    const matGlow = makeMat('mat_pillar_glow', 'emissive_core', {
        color: glowHex, roughness: 0.16, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.24,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.24,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const medallionMat = makeCanvasDecal('mat_pillar_wadang', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'east_asian_wadang', { bgColor: pal.timber, primaryColor: pal.brass, accentColor: pal.column });
    }, { width: 512, height: 512, roughness: 0.38, metalness: 0.18, clipCircle: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.imperial_marble;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_pillar_stone) matByName.mat_pillar_stone.color.set(p.stone);
        if (matByName.mat_pillar_column) matByName.mat_pillar_column.color.set(p.column);
        if (matByName.mat_pillar_dragon) matByName.mat_pillar_dragon.color.set(p.dragon);
        if (matByName.mat_pillar_brass) matByName.mat_pillar_brass.color.set(p.brass);
        if (matByName.mat_pillar_roof) matByName.mat_pillar_roof.color.set(p.roof);
        if (matByName.mat_pillar_timber) matByName.mat_pillar_timber.color.set(p.timber);
        if (matByName.mat_pillar_glow) {
            matByName.mat_pillar_glow.color.set(g);
            setDayEmissive(matByName.mat_pillar_glow, g, 0.24);
            setNightEmissive(matByName.mat_pillar_glow, g, 1.55);
        }
    });

    const plinthGroup = markNamedPart(new THREE.Group());
    plinthGroup.name = 'sumeru_plinth';
    animGroup.add(plinthGroup);

    const plinthBase = markNamedPart(makeMesh('plinth_base_slab', bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthBaseH, L.plinthD, 0.06 * S, 2, 2.45)), matStone));
    plinthBase.position.set(0, L.plinthBaseH * 0.5, 0);
    plinthGroup.add(plinthBase);

    const frontStep = makeMesh('plinth_front_step', bakeConvexEdgeHighlight(makeRoundedBox(1.16 * S, 0.16 * S, 0.42 * S, 0.04 * S, 2, 2.45)), matStone);
    frontStep.position.set(0, 0.08 * S, L.plinthD * 0.5 + 0.16 * S);
    plinthGroup.add(frontStep);

    const waistY = L.plinthBaseH - 0.02 * S;
    const plinthWaist = markNamedPart(makeMesh('plinth_sumeru_waist', makeRoundedBox(L.waistW, L.waistH, L.waistD, 0.05 * S, 2, 2.5, 0.96), matStone));
    plinthWaist.position.set(0, waistY + L.waistH * 0.5, 0);
    plinthGroup.add(plinthWaist);

    const panelW = L.waistW * 0.58;
    const panelH = L.waistH * 0.72;
    const panelD = 0.12 * S;
    const panelFront = makeMesh('plinth_panel_front', makeRecessedPanel(panelW, panelH, panelD, 0.055 * S, 0.065 * S, 0.015 * S, { upAxis: '+z' }), matTimber);
    panelFront.position.set(0, waistY + L.waistH * 0.5, L.waistD * 0.5 + 0.03 * S);
    const panelBack = makeMesh('plinth_panel_back', makeRecessedPanel(panelW, panelH, panelD, 0.055 * S, 0.065 * S, 0.015 * S, { upAxis: '-z' }), matTimber);
    panelBack.position.set(0, waistY + L.waistH * 0.5, -(L.waistD * 0.5 + 0.03 * S));
    const panelLeft = makeMesh('plinth_panel_left', makeRecessedPanel(panelD, panelH, panelW, 0.055 * S, 0.065 * S, 0.015 * S, { upAxis: '+x' }), matTimber);
    panelLeft.position.set(L.waistW * 0.5 + 0.03 * S, waistY + L.waistH * 0.5, 0);
    const panelRight = makeMesh('plinth_panel_right', makeRecessedPanel(panelD, panelH, panelW, 0.055 * S, 0.065 * S, 0.015 * S, { upAxis: '-x' }), matTimber);
    panelRight.position.set(-(L.waistW * 0.5 + 0.03 * S), waistY + L.waistH * 0.5, 0);
    plinthGroup.add(panelFront, panelBack, panelLeft, panelRight);

    mountSurfaceDecal('plinth_medallion_front', panelFront, medallionMat, [panelH * 0.72, panelH * 0.72], { face: '+z', shape: 'circle', insideRecess: true, recessDepth: 0.065 * S, surfaceOffset: 0.005 * S, parent: plinthGroup });
    mountSurfaceDecal('plinth_medallion_back', panelBack, medallionMat, [panelH * 0.72, panelH * 0.72], { face: '-z', shape: 'circle', insideRecess: true, recessDepth: 0.065 * S, surfaceOffset: 0.005 * S, parent: plinthGroup });

    const plinthTop = markNamedPart(makeMesh('plinth_upper_cornice', bakeConvexEdgeHighlight(makeRoundedBox(L.plinthTopW, L.plinthTopH, L.plinthTopD, 0.05 * S, 2, 2.45)), matStone));
    plinthTop.position.set(0, L.plinthTotalH - L.plinthTopH * 0.5, 0);
    plinthGroup.add(plinthTop);

    const postOffset = L.plinthW * 0.5 - 0.18 * S;
    const postH = 0.52 * S;
    const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, postH, 0.18 * S, 0.03 * S, 2, 2.5));
    const postCapGeo = makeLatheProfile([[0, 0], [0.095 * S, 0.02 * S], [0.11 * S, 0.07 * S], [0.07 * S, 0.14 * S], [0, 0.18 * S]], 12);
    for (const [tag, sx, sz] of [['fl', 1, 1], ['fr', -1, 1], ['bl', 1, -1], ['br', -1, -1]]) {
        const post = makeMesh(`balustrade_post_${tag}`, postGeo, matStone);
        post.position.set(sx * postOffset, L.plinthBaseH + postH * 0.5 - 0.02 * S, sz * postOffset);
        const cap = makeMesh(`balustrade_cap_${tag}`, postCapGeo, matBrass);
        cap.position.set(sx * postOffset, L.plinthBaseH + postH - 0.03 * S, sz * postOffset);
        plinthGroup.add(post, cap);
    }
    postGeo.dispose();
    postCapGeo.dispose();

    const railSpan = postOffset * 2 - 0.14 * S;
    const railXGeo = makeRoundedBox(railSpan, 0.11 * S, 0.10 * S, 0.025 * S, 1, 2.5);
    const railZGeo = makeRoundedBox(0.10 * S, 0.11 * S, railSpan, 0.025 * S, 1, 2.5);
    const railY = L.plinthBaseH + 0.30 * S;
    for (const sz of [-1, 1]) {
        const rx = makeMesh(`balustrade_rail_${sz > 0 ? 'f' : 'b'}`, railXGeo, matStone);
        rx.position.set(0, railY, sz * postOffset);
        plinthGroup.add(rx);
    }
    for (const sx of [-1, 1]) {
        const rz = makeMesh(`balustrade_rail_${sx > 0 ? 'l' : 'r'}`, railZGeo, matStone);
        rz.position.set(sx * postOffset, railY + 0.015 * S, 0);
        plinthGroup.add(rz);
    }
    railXGeo.dispose();
    railZGeo.dispose();

    const lotusGeo = makeLatheProfile([
        [0, 0],
        [0.64 * S, 0],
        [0.66 * S, 0.07 * S],
        [0.54 * S, 0.14 * S],
        [0.60 * S, 0.24 * S],
        [0.52 * S, 0.32 * S],
        [0.45 * S, L.lotusH],
        [0, L.lotusH]
    ], 16, null, 28);
    const lotusBase = markNamedPart(makeMesh('pillar_lotus_base', lotusGeo, matStone));
    lotusBase.position.set(0, L.lotusY0, 0);
    animGroup.add(lotusBase);

    const shaftProfile = [[0, 0], [L.rShaftBot, 0]];
    for (let i = 1; i <= 10; i++) {
        const u = i / 10;
        const y = u * L.shaftH;
        const r = L.rShaftBot + (L.rShaftTop - L.rShaftBot) * u + Math.sin(u * Math.PI) * 0.018 * S;
        shaftProfile.push([r, y]);
    }
    shaftProfile.push([0, L.shaftH]);
    const shaftMesh = markNamedPart(makeMesh('pillar_main_shaft', makeLatheProfile(shaftProfile, 18, null, 35), matColumn));
    shaftMesh.position.set(0, L.shaftY0, 0);
    animGroup.add(shaftMesh);

    const collarFracs = [0.06, 0.50, 0.92];
    for (let ci = 0; ci < collarFracs.length; ci++) {
        const cy = L.shaftY0 + L.shaftH * collarFracs[ci];
        const rC = evalShaftR(cy);
        const collarGeo = makeLatheProfile([
            [0, -0.055 * S],
            [rC + 0.01 * S, -0.055 * S],
            [rC + 0.052 * S, -0.025 * S],
            [rC + 0.062 * S, 0],
            [rC + 0.052 * S, 0.025 * S],
            [rC + 0.01 * S, 0.055 * S],
            [0, 0.055 * S]
        ], 18, null, 25);
        const collar = makeMesh(`pillar_brass_collar_${ci + 1}`, collarGeo, matBrass);
        collar.position.set(0, cy, 0);
        animGroup.add(collar);
    }

    const dragonBodyGeo = wrapRibbonOnSurface(evalShaftR, L.dragonY0, L.dragonY1, {
        turns: 1.75,
        samples: 44,
        thickness: L.rDragon * 1.85,
        width: L.rDragon * 2.05,
        embed: 0.032 * S,
        startDeg: 35,
        profile: 'round'
    });
    const dragonBody = markNamedPart(makeMesh('dragon_coiled_body', dragonBodyGeo, matDragon));
    animGroup.add(dragonBody);

    const ridgeFinGeo = makeSmoothBlob(0.068 * S, { wSeg: 8, hSeg: 6, amp: 0.14, scaleX: 0.55, scaleY: 1.45, scaleZ: 1.15 });
    for (let fi = 0; fi < 10; fi++) {
        const u = (fi + 0.5) / 10;
        const fy = L.dragonY0 + u * (L.dragonY1 - L.dragonY0);
        const ang = (35 + u * 1.75 * 360) * Math.PI / 180;
        const rOut = evalShaftR(fy) + L.rDragon * 1.55;
        const fin = makeMesh(`dragon_dorsal_fin_${fi + 1}`, ridgeFinGeo, matBrass);
        fin.position.set(Math.cos(ang) * rOut, fy + 0.04 * S, Math.sin(ang) * rOut);
        fin.rotation.set(0, -ang + Math.PI * 0.5, 0.25);
        animGroup.add(fin);
    }
    ridgeFinGeo.dispose();

    const rTop = evalShaftR(L.dragonY1);
    const headBasePos = [0.14 * S, L.dragonY1 + 0.12 * S, rTop + 0.34 * S];
    const dragonNeckGeo = makeTaperedTube([
        [0.08 * S, L.dragonY1 - 0.12 * S, rTop - 0.10 * S],
        [0.14 * S, L.dragonY1 - 0.02 * S, rTop + 0.12 * S],
        [0.16 * S, L.dragonY1 + 0.08 * S, rTop + 0.24 * S],
        headBasePos
    ], [L.rDragon * 0.96, L.rDragon * 0.88, L.rDragon * 0.80, L.rDragon * 0.74], 14, 10, { profile: 'round' });
    const dragonNeck = makeMesh('dragon_upper_neck', dragonNeckGeo, matDragon);
    animGroup.add(dragonNeck);

    const headSpec = {
        headProfile: 'draconic',
        headLen: 0.44 * S,
        craniumW: 0.24 * S,
        craniumH: 0.22 * S,
        snoutW: 0.16 * S,
        snoutH: 0.14 * S,
        snoutDrop: 0.03 * S,
        browRidge: 0.18,
        tubularSeg: 14,
        radialSeg: 12
    };
    const dragonHeadGroup = markNamedPart(new THREE.Group());
    dragonHeadGroup.name = 'dragon_head_assembly';
    dragonHeadGroup.position.set(headBasePos[0], headBasePos[1], headBasePos[2]);
    dragonHeadGroup.rotation.set(0.14, -0.22, 0.06);
    animGroup.add(dragonHeadGroup);

    const dragonHeadMesh = makeMesh('dragon_sculpted_head', makeCreatureHeadLoft(headSpec), matDragon);
    dragonHeadGroup.add(dragonHeadMesh);

    const eyeGeo = makeSmoothBlob(0.032 * S, { wSeg: 8, hSeg: 6, amp: 0.02 });
    for (const sgn of [-1, 1]) {
        const eye = makeMesh(`dragon_eye_${sgn > 0 ? 'l' : 'r'}`, eyeGeo, matGlow, false);
        eye.position.set(sgn * 0.095 * S, 0.055 * S, 0.16 * S);
        dragonHeadGroup.add(eye);

        const hornGeo = makeTaperedTube([
            [sgn * 0.075 * S, 0.08 * S, 0.02 * S],
            [sgn * 0.14 * S, 0.18 * S, -0.08 * S],
            [sgn * 0.19 * S, 0.28 * S, -0.18 * S]
        ], [0.034 * S, 0.022 * S, 0.008 * S], 10, 8);
        dragonHeadGroup.add(makeMesh(`dragon_horn_${sgn > 0 ? 'l' : 'r'}`, hornGeo, matBrass));

        const whiskerGeo = makeTaperedTube([
            [sgn * 0.075 * S, -0.01 * S, 0.28 * S],
            [sgn * 0.19 * S, -0.05 * S, 0.24 * S],
            [sgn * 0.26 * S, -0.13 * S, 0.14 * S]
        ], [0.016 * S, 0.011 * S, 0.005 * S], 10, 6);
        dragonHeadGroup.add(makeMesh(`dragon_whisker_${sgn > 0 ? 'l' : 'r'}`, whiskerGeo, matBrass));
    }
    eyeGeo.dispose();

    const clawGeo = makeRoundedBox(0.11 * S, 0.08 * S, 0.15 * S, 0.022 * S, 1, 2.4);
    for (const [ci, cyFrac, cAngDeg] of [[1, 0.26, 75], [2, 0.44, -55], [3, 0.66, 130], [4, 0.80, -15]]) {
        const cy = L.dragonY0 + cyFrac * (L.dragonY1 - L.dragonY0);
        const cAng = cAngDeg * Math.PI / 180;
        const rClaw = evalShaftR(cy) + 0.05 * S;
        const claw = makeMesh(`dragon_claw_${ci}`, clawGeo, matBrass);
        claw.position.set(Math.cos(cAng) * rClaw, cy, Math.sin(cAng) * rClaw);
        claw.rotation.set(0.2, -cAng + Math.PI * 0.5, 0);
        animGroup.add(claw);
    }
    clawGeo.dispose();

    const pearlPos = [-0.08 * S, L.dragonY1 + 0.02 * S, rTop + 0.66 * S];
    makeStrutBetween('pearl_cloud_bracket', [-0.04 * S, L.dragonY1 - 0.18 * S, rTop - 0.06 * S], pearlPos, [0.036 * S, 0.024 * S], matBrass, { parent: animGroup, embed: 0.03 * S });
    const pearlCore = markNamedPart(makeMesh('flaming_pearl_core', makeSmoothBlob(L.rPearl * 0.78, { wSeg: 12, hSeg: 10, amp: 0.02 }), matGlow, false));
    pearlCore.position.set(pearlPos[0], pearlPos[1], pearlPos[2]);
    const pearlGlass = makeMesh('flaming_pearl_shell', makeSmoothBlob(L.rPearl, { wSeg: 12, hSeg: 10, amp: 0.03 }), matGlass, false);
    pearlGlass.position.set(pearlPos[0], pearlPos[1], pearlPos[2]);
    animGroup.add(pearlCore, pearlGlass);

    const capitalGeo = makeLatheProfile([
        [0, 0],
        [L.rShaftTop + 0.02 * S, 0],
        [L.rShaftTop + 0.14 * S, 0.10 * S],
        [L.rShaftTop + 0.24 * S, 0.24 * S],
        [L.cloudPlateR, 0.36 * S],
        [L.cloudPlateR + 0.04 * S, 0.44 * S],
        [L.cloudPlateR - 0.04 * S, L.capitalH],
        [0, L.capitalH]
    ], 18, null, 26);
    const capitalMesh = markNamedPart(makeMesh('pillar_cloud_capital', capitalGeo, matStone));
    capitalMesh.position.set(0, L.capitalY0, 0);
    animGroup.add(capitalMesh);

    const roofBaseY = L.capitalY0 + L.capitalH - 0.06 * S;
    const crownRoof = markNamedPart(makeMesh('pillar_crown_eaves', makeFlaredRoof(L.roofW, L.roofPitchH, L.roofD, L.roofThick, L.roofSag, { ridgeAxis: 'x' }), matRoof));
    crownRoof.position.set(0, roofBaseY, 0);
    animGroup.add(crownRoof);

    const ridgeCap = makeMesh('pillar_crown_ridge', bakeConvexEdgeHighlight(makeRoundedBox(L.roofW + 0.10 * S, 0.14 * S, 0.18 * S, 0.03 * S, 2, 2.5)), matBrass);
    ridgeCap.position.set(0, roofBaseY + L.roofPitchH + 0.03 * S, 0);
    animGroup.add(ridgeCap);

    const finialGeo = makeLatheProfile([
        [0, 0],
        [0.18 * S, 0],
        [0.21 * S, 0.08 * S],
        [0.13 * S, 0.16 * S],
        [0.16 * S, 0.25 * S],
        [0.07 * S, 0.34 * S],
        [0, L.finialH]
    ], 14, null, 28);
    const finial = markNamedPart(makeMesh('pillar_lotus_finial', finialGeo, matBrass));
    finial.position.set(0, roofBaseY + L.roofPitchH + 0.06 * S, 0);
    animGroup.add(finial);

    const brazierX = -0.68 * S;
    const brazierZ = 0.68 * S;
    const brazierY = L.plinthTotalH - 0.015 * S;
    const brazierGeo = makeLatheProfile([
        [0, 0],
        [0.18 * S, 0],
        [0.14 * S, 0.10 * S],
        [0.24 * S, 0.22 * S],
        [0.26 * S, 0.30 * S],
        [0.20 * S, 0.32 * S],
        [0, 0.26 * S]
    ], 14, null, 28);
    const brazier = markNamedPart(makeMesh('plinth_incense_brazier', brazierGeo, matBrass));
    brazier.position.set(brazierX, brazierY, brazierZ);
    const emberMesh = makeMesh('plinth_brazier_embers', makeSmoothBlob(0.14 * S, { wSeg: 10, hSeg: 8, amp: 0.12, scaleY: 0.45 }), matGlow, false);
    emberMesh.position.set(brazierX, brazierY + 0.29 * S, brazierZ);
    animGroup.add(brazier, emberMesh);

    if (L.hasCloudWingsAndLanterns) {
        const wingPts = [
            [-L.wingSpanHalf, -0.14 * S],
            [-L.wingSpanHalf + 0.12 * S, 0.16 * S],
            [-L.wingSpanHalf * 0.58, 0.24 * S],
            [-L.wingSpanHalf * 0.28, 0.16 * S],
            [L.wingSpanHalf * 0.28, 0.16 * S],
            [L.wingSpanHalf * 0.58, 0.24 * S],
            [L.wingSpanHalf - 0.12 * S, 0.16 * S],
            [L.wingSpanHalf, -0.14 * S],
            [L.wingSpanHalf * 0.72, -0.22 * S],
            [L.wingSpanHalf * 0.36, -0.13 * S],
            [-L.wingSpanHalf * 0.36, -0.13 * S],
            [-L.wingSpanHalf * 0.72, -0.22 * S]
        ];
        const cloudWing = markNamedPart(makeMesh('huabiao_cloud_wings', makeBeveledExtrude(wingPts, 0.15 * S, 0.025 * S, { axis: 'z', cornerRadius: 0.04 * S }), matStone));
        cloudWing.position.set(0, L.wingY, 0);
        animGroup.add(cloudWing);

        const lanternFrameGeo = makeRoundedBox(0.26 * S, 0.34 * S, 0.26 * S, 0.04 * S, 2, 2.4);
        const lanternCoreGeo = makeRoundedBox(0.18 * S, 0.24 * S, 0.18 * S, 0.03 * S, 1, 2.5);
        const lanternCapGeo = makeLatheProfile([[0, 0], [0.20 * S, 0], [0.16 * S, 0.07 * S], [0, 0.12 * S]], 12);
        for (const sgn of [-1, 1]) {
            const lx = sgn * (L.wingSpanHalf - 0.24 * S);
            const lyTop = L.wingY - 0.14 * S;
            const lyBot = lyTop - 0.42 * S;
            makeStrutBetween(`lantern_chain_${sgn > 0 ? 'l' : 'r'}`, [lx, lyTop, 0], [lx, lyBot + 0.16 * S, 0], 0.016 * S, matBrass, { parent: animGroup, embed: 0.02 * S });
            const lFrame = makeMesh(`hanging_lantern_frame_${sgn > 0 ? 'l' : 'r'}`, lanternFrameGeo, matTimber);
            lFrame.position.set(lx, lyBot, 0);
            const lCore = makeMesh(`hanging_lantern_glow_${sgn > 0 ? 'l' : 'r'}`, lanternCoreGeo, matGlow, false);
            lCore.position.set(lx, lyBot, 0);
            const lCap = makeMesh(`hanging_lantern_cap_${sgn > 0 ? 'l' : 'r'}`, lanternCapGeo, matBrass);
            lCap.position.set(lx, lyBot + 0.16 * S, 0);
            animGroup.add(lFrame, lCore, lCap);
        }
        lanternFrameGeo.dispose();
        lanternCoreGeo.dispose();
        lanternCapGeo.dispose();

        const steleMesh = makeMesh('plinth_offering_stele', bakeConvexEdgeHighlight(makeRoundedBox(0.28 * S, 0.56 * S, 0.14 * S, 0.03 * S, 2, 2.5, 0.92)), matStone);
        steleMesh.position.set(0.66 * S, L.plinthTotalH + 0.26 * S, -0.66 * S);
        steleMesh.rotation.y = -0.35;
        animGroup.add(steleMesh);
    }

    addSocket('front_entry', animGroup, [0, L.plinthTotalH, L.plinthD * 0.5 + 0.16 * S], [0, 0, 0], { accepts: ['character_npc', 'prop_small'] });
    addSocket('roof_mount', animGroup, [0, L.finialTopY, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addAutoCollider(plinthGroup, { name: 'col_dragon_pillar_plinth', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider([shaftMesh, capitalMesh, crownRoof, finial], { name: 'col_dragon_pillar_column', type: 'box', parentNode: animGroup, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}