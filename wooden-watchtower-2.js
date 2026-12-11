// Asset: wooden_watchtower | Pack: medieval_kingdom | OpenPoly3D V1.0 Recipe
// Archetype: nature_structure | Rig: static_diorama | Vinyl Chibi Miniature Diorama
export const meta = {
    id: 'wooden_watchtower',
    name: 'Wooden Watchtower',
    pack: 'medieval_kingdom',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.4, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['building_exterior', 'night_windows', 'equippable_sockets'],
    sceneTags: ['watchtower', 'tower', 'wooden', 'medieval', 'outpost', 'fortification', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'oak_pine', options: ['oak_pine', 'nordic_cedar', 'frontier_ironwood'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        towerHeight: { type: 'number', group: 'proportion', default: 4.4, min: 3.6, max: 5.2, step: 0.4 },
        hasRoofAndBanner: { type: 'boolean', group: 'structure', default: true },
        hasLadderAndCrate: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Oak Outpost Tower',
            values: { colorway: 'oak_pine', accentColor: '', towerHeight: 4.4, hasRoofAndBanner: true, hasLadderAndCrate: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Scout Post',
            values: { colorway: 'oak_pine', accentColor: '', towerHeight: 3.6, hasRoofAndBanner: false, hasLadderAndCrate: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Grand Citadel Watch',
            values: { colorway: 'nordic_cedar', accentColor: '', towerHeight: 5.2, hasRoofAndBanner: true, hasLadderAndCrate: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Beacon Night Watch',
            values: { colorway: 'frontier_ironwood', accentColor: '#FF9E2C', towerHeight: 4.4, hasRoofAndBanner: true, hasLadderAndCrate: false, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Open Palisade Lookout',
            values: { colorway: 'nordic_cedar', accentColor: '#E6B84C', towerHeight: 4.8, hasRoofAndBanner: false, hasLadderAndCrate: true, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['timber_palisade_gate', 'medieval_signal_brazier', 'wooden_siege_barricade', 'frontier_guard_tent'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeLatheProfile, makeFlaredRoof, evalFlaredRoofY, makeSmoothBlob,
        makeSubdividedSheet, makeStrutBetween, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        mountPivotAtLocal, bindAutoSkinByAxis, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['oak_pine', 'nordic_cedar', 'frontier_ironwood'], 'oak_pine');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const towerHeight = clamp(options.towerHeight, 3.6, 5.2, 4.4);
    const hasRoofAndBanner = options.hasRoofAndBanner !== undefined ? Boolean(options.hasRoofAndBanner) : true;
    const hasLadderAndCrate = options.hasLadderAndCrate !== undefined ? Boolean(options.hasLadderAndCrate) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, towerHeight, hasRoofAndBanner, hasLadderAndCrate, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        oak_pine: { woodMain: '#9C6B3F', woodDark: '#684323', stone: '#767F8B', roof: '#3E536B', cloth: '#C93B4B', glow: '#FF9E2C' },
        nordic_cedar: { woodMain: '#A8643B', woodDark: '#5D351E', stone: '#6C737E', roof: '#2E6248', cloth: '#2F6FD6', glow: '#FFAE38' },
        frontier_ironwood: { woodMain: '#846347', woodDark: '#4D3624', stone: '#686D76', roof: '#7C323B', cloth: '#D4A24C', glow: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.oak_pine;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        plinthW: 3.6 * S, plinthH: 0.28 * S, plinthD: 3.6 * S,
        footSpread: 1.14 * S, footW: 0.44 * S, footH: 0.34 * S,
        topSpread: 0.96 * S, deckY: towerHeight * S, deckW: 2.56 * S, deckD: 2.56 * S, deckThick: 0.18 * S,
        midY: (0.28 + (towerHeight - 0.28) * 0.48) * S,
        parapetH: 1.08 * S, postW: 0.22 * S, canopyH: 2.08 * S,
        roofW: 3.36 * S, roofD: 3.36 * S, pitchH: 1.48 * S, roofThick: 0.15 * S,
        roofSag: Math.min(0.11, Math.max(0.06, roleProfile.roofSag || 0.09)) * S,
        rLegBot: 0.135 * S, rLegTop: 0.115 * S, rBrace: 0.055 * S,
        hasRoofAndBanner, hasLadderAndCrate
    });

    const matWoodMain = makeMat('mat_tower_wood_main', 'wood_natural', { color: pal.woodMain, roughness: 0.72, metalness: 0.03 });
    const matWoodDark = makeMat('mat_tower_wood_dark', 'wood_natural', { color: pal.woodDark, roughness: 0.78, metalness: 0.03 });
    const matStone = makeMat('mat_tower_stone', 'stone_mineral', { color: pal.stone, roughness: 0.89, metalness: 0.02 });
    const matRoof = makeMat('mat_tower_roof', 'primary_surface', { color: pal.roof, roughness: 0.62, metalness: 0.06, microKind: 'roof_tiles' });
    const matIron = makeMat('mat_tower_iron', 'metal_hardware', { color: '#3A414A', roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88 });
    const matBrass = makeMat('mat_tower_brass', 'metal_hardware', { color: '#D4A24C', roughness: 0.24, metalness: 0.58, hdrMetalness: 0.90 });
    const matCloth = makeMat('mat_tower_cloth', 'cloth_accent', { color: pal.cloth, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold', side: THREE.DoubleSide });
    const matGrass = makeMat('mat_tower_grass', 'primary_surface', { color: '#56A846', roughness: 0.84, metalness: 0.02 });
    const matGlow = makeMat('mat_tower_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.24,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.24, nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.oak_pine;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_tower_wood_main) matByName.mat_tower_wood_main.color.set(p.woodMain);
        if (matByName.mat_tower_wood_dark) matByName.mat_tower_wood_dark.color.set(p.woodDark);
        if (matByName.mat_tower_stone) matByName.mat_tower_stone.color.set(p.stone);
        if (matByName.mat_tower_roof) matByName.mat_tower_roof.color.set(p.roof);
        if (matByName.mat_tower_cloth) matByName.mat_tower_cloth.color.set(p.cloth);
        if (matByName.mat_tower_glow) {
            matByName.mat_tower_glow.color.set(g);
            setDayEmissive(matByName.mat_tower_glow, g, 0.24);
            setNightEmissive(matByName.mat_tower_glow, g, 1.55);
        }
    });

    const plinth = markNamedPart(makeMesh('watchtower_plinth', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.08 * S, 2, 2.45), matStone));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const plinthCurb = makeMesh('watchtower_plinth_curb', makeRoundedBox(L.plinthW + 0.16 * S, L.plinthH * 0.46, L.plinthD + 0.16 * S, 0.06 * S, 2, 2.4), matStone);
    plinthCurb.position.set(0, L.plinthH * 0.23, 0);
    animGroup.add(plinthCurb);

    const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.footW, L.footH, L.footW, 0.05 * S, 2, 2.5, 0.88));
    const collarGeo = makeRoundedBox(L.rLegBot * 2.25, 0.11 * S, L.rLegBot * 2.25, 0.02 * S, 1, 2.5);
    const bodyColNodes = [];
    const corners = [
        ['fl', 1, 1], ['fr', -1, 1], ['bl', 1, -1], ['br', -1, -1]
    ];
    for (const [tag, sx, sz] of corners) {
        const bx = sx * L.footSpread;
        const bz = sz * L.footSpread;
        const tx = sx * L.topSpread;
        const tz = sz * L.topSpread;

        const pier = makeMesh(`footing_pier_${tag}`, footGeo, matStone);
        pier.position.set(bx, L.plinthH + L.footH * 0.5 - 0.03 * S, bz);
        animGroup.add(pier);

        const leg = makeStrutBetween(
            `tower_leg_${tag}`,
            [bx, L.plinthH + L.footH - 0.08 * S, bz],
            [tx, L.deckY - 0.02 * S, tz],
            [L.rLegBot, L.rLegTop],
            matWoodDark,
            { parent: animGroup, embed: 0.04 * S, radialSeg: 8 }
        );
        bodyColNodes.push(leg);

        const collar = makeMesh(`leg_collar_${tag}`, collarGeo, matIron);
        collar.position.set(bx, L.plinthH + L.footH + 0.04 * S, bz);
        animGroup.add(collar);
    }
    footGeo.dispose();
    collarGeo.dispose();

    const interpSpread = (y) => {
        const t = Math.max(0, Math.min(1, (y - (L.plinthH + L.footH)) / Math.max(0.4 * S, L.deckY - (L.plinthH + L.footH))));
        return L.footSpread + (L.topSpread - L.footSpread) * t;
    };

    const yBotTie = L.plinthH + L.footH + 0.32 * S;
    const yMidTie = L.midY;
    const yTopTie = L.deckY - 0.24 * S;

    for (const [tierTag, yVal] of [['low', yBotTie], ['mid', yMidTie]]) {
        const spX = interpSpread(yVal);
        const spZ = interpSpread(yVal + 0.08 * S);
        for (const [sideTag, sz] of [['f', 1], ['b', -1]]) {
            makeStrutBetween(`tie_${tierTag}_${sideTag}`, [-spX, yVal, sz * spX], [spX, yVal, sz * spX], 0.075 * S, matWoodMain, { parent: animGroup, embed: 0.04 * S, radialSeg: 8 });
        }
        for (const [sideTag, sx] of [['l', 1], ['r', -1]]) {
            makeStrutBetween(`tie_${tierTag}_${sideTag}`, [sx * spZ, yVal + 0.08 * S, -spZ], [sx * spZ, yVal + 0.08 * S, spZ], 0.075 * S, matWoodMain, { parent: animGroup, embed: 0.04 * S, radialSeg: 8 });
        }
    }

    const spLow = interpSpread(yBotTie);
    const spMid = interpSpread(yMidTie);
    const spTop = interpSpread(yTopTie);

    const addCrossFace = (prefix, p1, p2, p3, p4, nAxis) => {
        const offA = [nAxis[0] * 0.03 * S, 0, nAxis[2] * 0.03 * S];
        const offB = [-nAxis[0] * 0.03 * S, 0, -nAxis[2] * 0.03 * S];
        makeStrutBetween(`${prefix}_a`, [p1[0] + offA[0], p1[1], p1[2] + offA[2]], [p4[0] + offA[0], p4[1], p4[2] + offA[2]], L.rBrace, matWoodMain, { parent: animGroup, embed: 0.03 * S, radialSeg: 6 });
        makeStrutBetween(`${prefix}_b`, [p2[0] + offB[0], p2[1], p2[2] + offB[2]], [p3[0] + offB[0], p3[1], p3[2] + offB[2]], L.rBrace, matWoodMain, { parent: animGroup, embed: 0.03 * S, radialSeg: 6 });
    };

    addCrossFace('brace_low_f', [-spLow, yBotTie, spLow], [spLow, yBotTie, spLow], [-spMid, yMidTie, spMid], [spMid, yMidTie, spMid], [0, 0, 1]);
    addCrossFace('brace_low_b', [-spLow, yBotTie, -spLow], [spLow, yBotTie, -spLow], [-spMid, yMidTie, -spMid], [spMid, yMidTie, -spMid], [0, 0, -1]);
    addCrossFace('brace_low_l', [spLow, yBotTie + 0.08 * S, -spLow], [spLow, yBotTie + 0.08 * S, spLow], [spMid, yMidTie + 0.08 * S, -spMid], [spMid, yMidTie + 0.08 * S, spMid], [1, 0, 0]);
    addCrossFace('brace_low_r', [-spLow, yBotTie + 0.08 * S, -spLow], [-spLow, yBotTie + 0.08 * S, spLow], [-spMid, yMidTie + 0.08 * S, -spMid], [-spMid, yMidTie + 0.08 * S, spMid], [-1, 0, 0]);

    addCrossFace('brace_up_b', [-spMid, yMidTie, -spMid], [spMid, yMidTie, -spMid], [-spTop, yTopTie, -spTop], [spTop, yTopTie, -spTop], [0, 0, -1]);
    addCrossFace('brace_up_l', [spMid, yMidTie + 0.08 * S, -spMid], [spMid, yMidTie + 0.08 * S, spMid], [spTop, yTopTie + 0.08 * S, -spTop], [spTop, yTopTie + 0.08 * S, spTop], [1, 0, 0]);
    addCrossFace('brace_up_r', [-spMid, yMidTie + 0.08 * S, -spMid], [-spMid, yMidTie + 0.08 * S, spMid], [-spTop, yTopTie + 0.08 * S, -spTop], [-spTop, yTopTie + 0.08 * S, spTop], [-1, 0, 0]);

    const midPlatform = makeMesh('mid_platform_deck', makeRoundedBox(spMid * 2.02, 0.11 * S, spMid * 2.02, 0.025 * S, 2, 2.5), matWoodDark);
    midPlatform.position.set(0, yMidTie + 0.16 * S, 0);
    animGroup.add(midPlatform);

    const deckJoist = markNamedPart(makeMesh('watchtower_deck_frame', bakeConvexEdgeHighlight(makeRoundedBox(L.deckW, L.deckThick, L.deckD, 0.04 * S, 2, 2.5)), matWoodDark));
    deckJoist.position.set(0, L.deckY, 0);
    animGroup.add(deckJoist);
    bodyColNodes.push(deckJoist);

    const plankCount = 5;
    const plankW = (L.deckW - 0.16 * S) / plankCount;
    const plankGeo = makeRoundedBox(plankW - 0.035 * S, 0.065 * S, L.deckD - 0.08 * S, 0.015 * S, 1, 2.5);
    for (let i = 0; i < plankCount; i++) {
        const px = -((plankCount - 1) * 0.5) * plankW + i * plankW;
        const plank = makeMesh(`deck_plank_${i + 1}`, plankGeo, matWoodMain);
        plank.position.set(px, L.deckY + L.deckThick * 0.5 + 0.02 * S, 0);
        plank.rotation.z = (rand() - 0.5) * 0.015;
        animGroup.add(plank);
    }
    plankGeo.dispose();

    const deckTopY = L.deckY + L.deckThick * 0.5 + 0.05 * S;
    const cornerPos = L.deckW * 0.5 - L.postW * 0.55;
    const postH = hasRoofAndBanner ? L.canopyH : L.parapetH + 0.24 * S;
    const cornerPostGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW, postH, L.postW, 0.03 * S, 2, 2.5));
    const bracketGeo = makeRoundedBox(L.postW + 0.06 * S, 0.10 * S, L.postW + 0.06 * S, 0.018 * S, 1, 2.5);
    const finialGeo = makeLatheProfile([[0, 0], [0.10 * S, 0.01 * S], [0.08 * S, 0.10 * S], [0.02 * S, 0.18 * S], [0, 0.20 * S]], 8);

    for (const [tag, sx, sz] of corners) {
        const cPost = makeMesh(`parapet_post_${tag}`, cornerPostGeo, matWoodDark);
        cPost.position.set(sx * cornerPos, deckTopY + postH * 0.5 - 0.04 * S, sz * cornerPos);
        animGroup.add(cPost);

        const brk = makeMesh(`deck_bracket_${tag}`, bracketGeo, matIron);
        brk.position.set(sx * cornerPos, L.deckY, sz * cornerPos);
        animGroup.add(brk);

        makeStrutBetween(
            `deck_knee_brace_${tag}`,
            [sx * (L.topSpread - 0.02 * S), L.deckY - 0.46 * S, sz * (L.topSpread - 0.02 * S)],
            [sx * (cornerPos + 0.02 * S), L.deckY - 0.06 * S, sz * (cornerPos + 0.02 * S)],
            0.052 * S,
            matWoodDark,
            { parent: animGroup, embed: 0.03 * S, radialSeg: 6 }
        );

        if (!hasRoofAndBanner) {
            const cap = makeMesh(`post_finial_${tag}`, finialGeo, matBrass);
            cap.position.set(sx * cornerPos, deckTopY + postH - 0.05 * S, sz * cornerPos);
            animGroup.add(cap);
        }
    }
    cornerPostGeo.dispose();
    bracketGeo.dispose();
    finialGeo.dispose();

    const spanLen = cornerPos * 2 - L.postW + 0.04 * S;
    const skirtH = 0.62 * S;
    const skirtGeo = makeRecessedPanel(spanLen, skirtH, 0.13 * S, 0.07 * S, 0.04 * S, 0.015 * S);
    const railGeo = makeRoundedBox(spanLen, 0.11 * S, 0.14 * S, 0.025 * S, 2, 2.5);
    const balusterGeo = makeRoundedBox(0.085 * S, L.parapetH - skirtH + 0.08 * S, 0.085 * S, 0.016 * S, 1, 2.5);

    const sides = [
        ['f', 0, cornerPos, 0],
        ['b', 0, -cornerPos, Math.PI],
        ['l', cornerPos, 0, Math.PI * 0.5],
        ['r', -cornerPos, 0, -Math.PI * 0.5]
    ];
    for (const [sTag, px, pz, ry] of sides) {
        const skirt = makeMesh(`parapet_wall_${sTag}`, skirtGeo, matWoodMain);
        skirt.position.set(px, deckTopY + skirtH * 0.5 - 0.02 * S, pz);
        skirt.rotation.y = ry;
        animGroup.add(skirt);

        const rail = makeMesh(`parapet_rail_${sTag}`, railGeo, matWoodDark);
        rail.position.set(px, deckTopY + L.parapetH, pz);
        rail.rotation.y = ry;
        animGroup.add(rail);

        for (const [bi, offset] of [-0.46 * S, 0.46 * S].entries()) {
            const bal = makeMesh(`parapet_baluster_${sTag}_${bi + 1}`, balusterGeo, matWoodMain);
            bal.position.set(px + Math.cos(ry) * offset, deckTopY + skirtH + (L.parapetH - skirtH) * 0.5 - 0.02 * S, pz - Math.sin(ry) * offset);
            bal.rotation.y = ry;
            animGroup.add(bal);
        }
    }
    skirtGeo.dispose();
    railGeo.dispose();
    balusterGeo.dispose();

    const crestPlaque = markNamedPart(makeMesh('watchtower_crest_plaque', bakeConvexEdgeHighlight(makeRoundedBox(0.68 * S, 0.68 * S, 0.09 * S, 0.025 * S, 2, 2.5)), matWoodDark));
    crestPlaque.position.set(-0.34 * S, deckTopY + 0.36 * S, cornerPos + 0.09 * S);
    animGroup.add(crestPlaque);

    const heraldryMat = makeCanvasDecal('mat_watchtower_heraldry', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'medieval_heraldry', { bgColor: pal.woodDark, primaryColor: '#E6B84C', accentColor: pal.cloth });
    }, { width: 512, height: 512, roughness: 0.36, metalness: 0.20 });
    mountSurfaceDecal('watchtower_heraldry_decal', crestPlaque, heraldryMat, [0.54 * S, 0.54 * S], { face: '+z', surfaceOffset: 0.008 * S, parent: animGroup });

    const bushGeo = makeSmoothBlob(0.28 * S, { wSeg: 10, hSeg: 8, amp: 0.14, scaleX: 1.2, scaleY: 0.85, scaleZ: 1.1 });
    for (const [bi, bx, bz] of [[1, 1.32 * S, -1.24 * S], [2, -1.30 * S, -1.18 * S]]) {
        const shrub = makeMesh(`tower_shrub_${bi}`, bushGeo, matGrass);
        shrub.position.set(bx, L.plinthH + 0.16 * S, bz);
        animGroup.add(shrub);
    }
    bushGeo.dispose();

    let roofMesh = null;
    const roofBaseY = deckTopY + L.canopyH - 0.10 * S;

    if (hasRoofAndBanner) {
        roofMesh = markNamedPart(makeMesh('watchtower_roof', makeFlaredRoof(L.roofW, L.pitchH, L.roofD, L.roofThick, L.roofSag, { ridgeAxis: 'x' }), matRoof));
        roofMesh.position.set(0, roofBaseY, 0);
        animGroup.add(roofMesh);

        const ridgeBeam = makeMesh('watchtower_ridge_beam', bakeConvexEdgeHighlight(makeRoundedBox(L.roofW + 0.16 * S, 0.20 * S, 0.22 * S, 0.04 * S, 2, 2.5)), matWoodDark);
        ridgeBeam.position.set(0, roofBaseY + L.pitchH + 0.05 * S, 0);
        animGroup.add(ridgeBeam);

        const gHalfD = cornerPos;
        const gablePts = [[-gHalfD, -0.02 * S]];
        for (let k = 0; k <= 8; k++) {
            const gz = -gHalfD + (k / 8) * gHalfD * 2;
            const gy = evalFlaredRoofY(cornerPos, gz, L.roofW, L.pitchH, L.roofD, L.roofSag, 'x') + 0.03 * S;
            gablePts.push([gz, gy]);
        }
        gablePts.push([gHalfD, -0.02 * S]);
        const gableGeo = makeBeveledExtrude(gablePts, 0.14 * S, 0.02 * S, { axis: 'x', cornerRadius: 0.02 * S });
        for (const sgn of [-1, 1]) {
            const gMesh = makeMesh(`watchtower_gable_${sgn > 0 ? 'l' : 'r'}`, gableGeo, matWoodMain);
            gMesh.position.set(sgn * (cornerPos - 0.02 * S), roofBaseY, 0);
            animGroup.add(gMesh);
        }
        gableGeo.dispose();

        const eaveBeamGeo = makeRoundedBox(L.deckW + 0.18 * S, 0.16 * S, 0.16 * S, 0.03 * S, 1, 2.5);
        for (const sz of [-1, 1]) {
            const eb = makeMesh(`roof_eave_beam_${sz > 0 ? 'f' : 'b'}`, eaveBeamGeo, matWoodDark);
            eb.position.set(0, roofBaseY + 0.02 * S, sz * cornerPos);
            animGroup.add(eb);
        }
        eaveBeamGeo.dispose();

        const craneY = roofBaseY - 0.26 * S;
        const craneX = cornerPos + 0.56 * S;
        const craneZ = cornerPos;
        makeStrutBetween('lantern_bracket_arm', [cornerPos, craneY, craneZ], [craneX, craneY, craneZ], 0.032 * S, matIron, { parent: animGroup, embed: 0.04 * S });
        makeStrutBetween('lantern_bracket_brace', [cornerPos, craneY - 0.34 * S, craneZ], [craneX - 0.16 * S, craneY, craneZ], 0.024 * S, matIron, { parent: animGroup, embed: 0.03 * S });
        makeStrutBetween('lantern_chain', [craneX - 0.06 * S, craneY, craneZ], [craneX - 0.06 * S, craneY - 0.26 * S, craneZ], 0.014 * S, matIron, { parent: animGroup, embed: 0.02 * S });

        const lanX = craneX - 0.06 * S;
        const lanY = craneY - 0.44 * S;
        const lanCap = makeMesh('watch_lantern_cap', makeLatheProfile([[0, 0], [0.15 * S, 0.02 * S], [0.06 * S, 0.11 * S], [0, 0.14 * S]], 8), matIron);
        lanCap.position.set(lanX, lanY + 0.12 * S, craneZ);
        const lanBase = makeMesh('watch_lantern_base', makeRoundedBox(0.24 * S, 0.07 * S, 0.24 * S, 0.018 * S, 1, 2.5), matIron);
        lanBase.position.set(lanX, lanY - 0.14 * S, craneZ);
        const lanCore = markNamedPart(makeMesh('watch_lantern_core', makeRoundedBox(0.18 * S, 0.24 * S, 0.18 * S, 0.03 * S, 2, 2.4), matGlow, false));
        lanCore.position.set(lanX, lanY, craneZ);
        animGroup.add(lanCap, lanBase, lanCore);

        const bannerY = deckTopY + 0.06 * S;
        const bannerX = -(cornerPos + 0.14 * S);
        makeStrutBetween('banner_mount_rod', [bannerX, bannerY, -0.38 * S], [bannerX, bannerY, 0.38 * S], 0.028 * S, matWoodDark, { parent: animGroup, embed: 0.03 * S });
        makeStrutBetween('banner_mount_peg_f', [-(cornerPos), bannerY, 0.26 * S], [bannerX, bannerY, 0.26 * S], 0.022 * S, matIron, { parent: animGroup, embed: 0.03 * S });
        makeStrutBetween('banner_mount_peg_b', [-(cornerPos), bannerY, -0.26 * S], [bannerX, bannerY, -0.26 * S], 0.022 * S, matIron, { parent: animGroup, embed: 0.03 * S });

        const flagPivot = mountPivotAtLocal('flag_banner_pivot', animGroup, [bannerX, bannerY, 0], {
            role: 'cloth_banner', kind: 'rigid_pivot', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-15, 15], z: [-22, 22] }
        });
        const bannerGeo = makeSubdividedSheet(0.62 * S, 1.38 * S, 0.016 * S, {
            segX: 4, segY: 8, topWidthRatio: 1.0, bottomWidthRatio: 0.72, curveZ: 0.05 * S, pleatAmp: 0.018 * S, pleatCount: 2, centered: false
        });
        bannerGeo.rotateY(-Math.PI * 0.5);
        const bannerRig = bindAutoSkinByAxis('flag_guild_banner', bannerGeo, matCloth, {
            boneCount: 3, bonePrefix: 'flag', axis: 'y', invert: true, pinRoot: true, parent: flagPivot, ignoreGroundAlign: true
        });
        bannerRig.mesh.receiveShadow = false;
        bannerGeo.dispose();
    }

    if (hasLadderAndCrate) {
        const ladX = 0.44 * S;
        const ladHalfW = 0.26 * S;
        const ladBotZ = 1.46 * S;
        const ladTopZ = cornerPos + 0.14 * S;
        const ladBotY = L.plinthH - 0.02 * S;
        const ladTopY = deckTopY + 0.16 * S;

        for (const [rTag, sx] of [['l', 1], ['r', -1]]) {
            makeStrutBetween(`ladder_rail_${rTag}`, [ladX + sx * ladHalfW, ladBotY, ladBotZ], [ladX + sx * ladHalfW, ladTopY, ladTopZ], 0.038 * S, matWoodMain, { parent: animGroup, embed: 0.03 * S, radialSeg: 8 });
        }
        const rungCount = 8;
        for (let r = 1; r <= rungCount; r++) {
            const t = r / (rungCount + 1);
            const ry = ladBotY + (ladTopY - ladBotY) * t;
            const rz = ladBotZ + (ladTopZ - ladBotZ) * t;
            makeStrutBetween(`ladder_rung_${r}`, [ladX - ladHalfW, ry, rz], [ladX + ladHalfW, ry, rz], 0.024 * S, matWoodDark, { parent: animGroup, embed: 0.02 * S, radialSeg: 6 });
        }

        const crateX = -1.16 * S;
        const crateZ = 1.18 * S;
        const crateSize = 0.56 * S;
        const crate = markNamedPart(makeMesh('supply_crate', makeRecessedPanel(crateSize, crateSize, crateSize, 0.06 * S, 0.035 * S, 0.015 * S), matWoodMain));
        crate.position.set(crateX, L.plinthH + crateSize * 0.5 - 0.02 * S, crateZ);
        crate.rotation.y = 0.22;
        animGroup.add(crate);

        const barrelX = -0.54 * S;
        const barrelZ = 1.26 * S;
        const barrelGeo = makeLatheProfile([
            [0, 0], [0.16 * S, 0.01 * S], [0.21 * S, 0.14 * S], [0.22 * S, 0.32 * S],
            [0.21 * S, 0.50 * S], [0.16 * S, 0.62 * S], [0, 0.63 * S]
        ], 12);
        const barrel = makeMesh('supply_barrel', barrelGeo, matWoodDark);
        barrel.position.set(barrelX, L.plinthH - 0.02 * S, barrelZ);
        animGroup.add(barrel);
        barrelGeo.dispose();

        const hoopGeo = makeLatheProfile([[0.205 * S, 0], [0.226 * S, 0], [0.226 * S, 0.045 * S], [0.205 * S, 0.045 * S], [0.205 * S, 0]], 12);
        for (const [hi, hy] of [0.14 * S, 0.44 * S].entries()) {
            const hoop = makeMesh(`barrel_hoop_${hi + 1}`, hoopGeo, matIron);
            hoop.position.set(barrelX, L.plinthH + hy, barrelZ);
            animGroup.add(hoop);
        }
        hoopGeo.dispose();

        const brazX = 1.24 * S;
        const brazZ = 1.22 * S;
        const brazBase = makeMesh('watch_brazier_base', makeRoundedBox(0.46 * S, 0.32 * S, 0.46 * S, 0.04 * S, 2, 2.5, 0.86), matStone);
        brazBase.position.set(brazX, L.plinthH + 0.14 * S, brazZ);
        const brazBowl = makeMesh('watch_brazier_bowl', makeLatheProfile([
            [0, 0], [0.14 * S, 0.02 * S], [0.24 * S, 0.16 * S], [0.26 * S, 0.24 * S], [0.21 * S, 0.24 * S], [0.16 * S, 0.10 * S], [0, 0.08 * S]
        ], 10), matIron);
        brazBowl.position.set(brazX, L.plinthH + 0.28 * S, brazZ);
        const brazEmbers = makeMesh('watch_brazier_embers', makeSmoothBlob(0.16 * S, { wSeg: 8, hSeg: 6, amp: 0.18, scaleX: 1.0, scaleY: 0.65, scaleZ: 1.0 }), matGlow, false);
        brazEmbers.position.set(brazX, L.plinthH + 0.48 * S, brazZ);
        animGroup.add(brazBase, brazBowl, brazEmbers);
    }

    addSocket('front_entry', animGroup, [0, L.plinthH, L.plinthD * 0.5], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('roof_mount', animGroup, [0, hasRoofAndBanner ? roofBaseY + L.pitchH + 0.16 * S : deckTopY + L.parapetH + 0.12 * S, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('mount_point_1', animGroup, [0, deckTopY, 0], [0, 0, 0], { accepts: ['character_rider', 'prop_small'] });
    addSocket('wall_mount', animGroup, [0.38 * S, deckTopY + 0.38 * S, cornerPos + 0.08 * S], [0, 0, 0], { accepts: ['shield', 'prop_small'] });

    addAutoCollider(plinth, { name: 'col_watchtower_plinth', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(bodyColNodes, { name: 'col_watchtower_shaft', type: 'box', parentNode: animGroup, layer: 'architecture' });
    if (roofMesh) {
        addAutoCollider(roofMesh, { name: 'col_watchtower_roof', type: 'box', parentNode: animGroup, layer: 'architecture' });
    }

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}