// Asset: wooden_watchtower | Pack: medieval_kingdom | OpenPoly3D V1.0 Recipe
// Tapered medieval timber watchtower diorama with flared roof/battlement toggle,
// asymmetric skinned heraldic banner, signal brazier, ladder, and night lantern glow.

export const meta = {
    id: 'wooden_watchtower',
    name: 'Wooden Watchtower',
    pack: 'medieval_kingdom',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.6, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['building_exterior', 'watch_platform', 'night_beacon', 'equippable_sockets'],
    sceneTags: ['watchtower', 'tower', 'medieval', 'wooden', 'fortification', 'outpost', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'oak_slate', options: ['oak_slate', 'nordic_pine', 'frontier_cedar'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        towerHeight: { type: 'number', group: 'proportion', default: 6.2, min: 4.8, max: 7.6, step: 0.7 },
        roofStyle: { type: 'select', group: 'structure', default: 'flared_pyramid', options: ['flared_pyramid', 'open_battlement'] },
        hasBannerAndBrazier: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Oak Slate Outpost',
            values: { colorway: 'oak_slate', accentColor: '', towerHeight: 6.2, roofStyle: 'flared_pyramid', hasBannerAndBrazier: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Guard Post',
            values: { colorway: 'nordic_pine', accentColor: '', towerHeight: 4.8, roofStyle: 'open_battlement', hasBannerAndBrazier: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Grand Frontier Spire',
            values: { colorway: 'frontier_cedar', accentColor: '', towerHeight: 7.6, roofStyle: 'flared_pyramid', hasBannerAndBrazier: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Night Signal Watch',
            values: { colorway: 'oak_slate', accentColor: '#FF9E2C', towerHeight: 6.9, roofStyle: 'flared_pyramid', hasBannerAndBrazier: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Open Battlement Keep',
            values: { colorway: 'nordic_pine', accentColor: '#FF8A2B', towerHeight: 6.2, roofStyle: 'open_battlement', hasBannerAndBrazier: true, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['medieval_palisade_gate', 'medieval_wooden_cart', 'medieval_guard_barracks', 'medieval_signal_brazier'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        inferWorldTerrainRoleProfile, makeBonePivot,
        makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeLatheProfile,
        makeFlaredRoof, evalFlaredRoofY, makeSmoothBlob, makeSubdividedSheet,
        makeStrutBetween, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        drawCivilizationMotif, bindAutoSkinByAxis, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['oak_slate', 'nordic_pine', 'frontier_cedar'], 'oak_slate');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const towerHeight = clamp(options.towerHeight, 4.8, 7.6, 6.2);
    const roofStyle = pick(options.roofStyle, ['flared_pyramid', 'open_battlement'], 'flared_pyramid');
    const hasBannerAndBrazier = options.hasBannerAndBrazier !== undefined ? Boolean(options.hasBannerAndBrazier) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, towerHeight, roofStyle, hasBannerAndBrazier, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: 'nature_structure', sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        oak_slate: { woodMain: '#9C6B3F', woodDark: '#6B4524', stone: '#767F8B', roof: '#3E526A', cloth: '#C93B4B', glow: '#FF9E2C' },
        nordic_pine: { woodMain: '#B58958', woodDark: '#735130', stone: '#6D767E', roof: '#32594A', cloth: '#2F6FD6', glow: '#FFAE38' },
        frontier_cedar: { woodMain: '#A65D37', woodDark: '#64341C', stone: '#837B70', roof: '#7D3B32', cloth: '#D98E2B', glow: '#FF9224' }
    };
    const pal = PALETTES[colorway] || PALETTES.oak_slate;
    const glowHex = resolveHex(accentColor, pal.glow);

    const legH = towerHeight * 0.56 * S;
    const plinthH = 0.24 * S;
    const baseH = 0.26 * S;
    const baseTopY = plinthH + baseH - 0.03 * S;
    const deckY = baseTopY + legH;
    const deckThick = 0.22 * S;
    const deckTopY = deckY + deckThick * 0.5;
    const parapetH = 0.92 * S;
    const cabinH = 1.62 * S;

    const L = strictLayout({
        S,
        towerH: towerHeight * S,
        plinthW: 3.85 * S, plinthH, plinthD: 3.85 * S,
        baseW: 3.12 * S, baseH, baseD: 3.12 * S,
        baseTopY,
        legH,
        legBotHalf: 1.12 * S,
        legTopHalf: 0.90 * S,
        midY: baseTopY + legH * 0.48,
        deckY, deckThick, deckTopY,
        deckW: 2.68 * S, deckD: 2.68 * S,
        parapetH,
        parapetHalf: 1.24 * S,
        cabinH,
        eavesY: deckTopY + cabinH,
        roofW: 3.46 * S, roofD: 3.46 * S,
        pitchH: 1.48 * S, roofThick: 0.15 * S, roofSag: Math.min(0.12, roleProfile.roofSag || 0.09) * S,
        rPost: 0.125 * S,
        rBrace: 0.068 * S,
        rLadderRail: 0.045 * S,
        rRung: 0.028 * S
    });

    const matWood = makeMat('mat_wt_wood_main', 'wood_natural', { color: pal.woodMain, roughness: 0.74, metalness: 0.02, microKind: 'wood' });
    const matWoodDark = makeMat('mat_wt_wood_dark', 'wood_natural', { color: pal.woodDark, roughness: 0.78, metalness: 0.02, microKind: 'wood' });
    const matStone = makeMat('mat_wt_stone', 'stone_mineral', { color: pal.stone, roughness: 0.88, metalness: 0.02, microKind: 'stone' });
    const matRoof = makeMat('mat_wt_roof', 'primary_surface', { color: pal.roof, roughness: 0.62, metalness: 0.06, microKind: 'roof_tiles' });
    const matIron = makeMat('mat_wt_iron', 'metal_hardware', { color: '#39404A', roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88 });
    const matBrass = makeMat('mat_wt_brass', 'secondary_trim', { color: '#D4A24C', roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90 });
    const matCloth = makeMat('mat_wt_banner_cloth', 'cloth_accent', { color: pal.cloth, roughness: 0.80, metalness: 0.02, microKind: 'cloth_fold', side: THREE.DoubleSide });
    const matGrass = makeMat('mat_wt_foliage', 'primary_surface', { color: '#56A846', roughness: 0.84, metalness: 0.02 });
    const matGlow = makeMat('mat_wt_lantern_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.24,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.24,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.oak_slate;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_wt_wood_main) matByName.mat_wt_wood_main.color.set(p.woodMain);
        if (matByName.mat_wt_wood_dark) matByName.mat_wt_wood_dark.color.set(p.woodDark);
        if (matByName.mat_wt_stone) matByName.mat_wt_stone.color.set(p.stone);
        if (matByName.mat_wt_roof) matByName.mat_wt_roof.color.set(p.roof);
        if (matByName.mat_wt_banner_cloth) matByName.mat_wt_banner_cloth.color.set(p.cloth);
        if (matByName.mat_wt_lantern_glow) {
            matByName.mat_wt_lantern_glow.color.set(g);
            setDayEmissive(matByName.mat_wt_lantern_glow, g, 0.24);
            setNightEmissive(matByName.mat_wt_lantern_glow, g, 1.55);
        }
    });

    // 1. Stepped Stone Plinth & Corner Footing Piers
    const plinthGroup = animGroup;
    const plinth = markNamedPart(makeMesh('watchtower_plinth', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.08 * S, 2, 2.4), matStone));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    plinthGroup.add(plinth);

    const stoneBase = markNamedPart(makeMesh('watchtower_stone_base', makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.06 * S, 2, 2.45, 0.95), matStone));
    stoneBase.position.set(0, L.plinthH + L.baseH * 0.5 - 0.03 * S, 0);
    plinthGroup.add(stoneBase);

    const pierGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.42 * S, 0.48 * S, 0.42 * S, 0.045 * S, 2, 2.5, 0.90));
    const ironBandGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.11 * S, 0.32 * S, 0.02 * S, 1, 2.6));
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const pier = makeMesh(`stone_footing_${tag}`, pierGeo, matStone);
            pier.position.set(sx * L.legBotHalf, L.baseTopY + 0.18 * S, sz * L.legBotHalf);
            animGroup.add(pier);

            const band = makeMesh(`post_base_collar_${tag}`, ironBandGeo, matIron);
            band.position.set(sx * L.legBotHalf, L.baseTopY + 0.44 * S, sz * L.legBotHalf);
            animGroup.add(band);
        }
    }
    pierGeo.dispose();
    ironBandGeo.dispose();

    // 2. Tapered Four-Post Timber Frame, Cross-Bracing & Mid Landing
    const postCorners = [
        { tag: 'l_f', sx: 1, sz: 1 },
        { tag: 'r_f', sx: -1, sz: 1 },
        { tag: 'l_b', sx: 1, sz: -1 },
        { tag: 'r_b', sx: -1, sz: -1 }
    ];
    for (const c of postCorners) {
        makeStrutBetween(
            `tower_leg_post_${c.tag}`,
            [c.sx * L.legBotHalf, L.baseTopY + 0.10 * S, c.sz * L.legBotHalf],
            [c.sx * L.legTopHalf, L.deckY + 0.02 * S, c.sz * L.legTopHalf],
            [L.rPost * 1.12, L.rPost * 0.94],
            matWoodDark,
            { parent: animGroup, embed: 0.04 * S, radialSeg: 8 }
        );
    }

    const midHalf = L.legBotHalf + (L.legTopHalf - L.legBotHalf) * 0.48;
    const midDeck = markNamedPart(makeMesh('watchtower_mid_landing', makeRoundedBox(midHalf * 2.12, 0.14 * S, midHalf * 2.12, 0.03 * S, 2, 2.5), matWood));
    midDeck.position.set(0, L.midY, 0);
    animGroup.add(midDeck);

    // Mid-level perimeter tie beams
    makeStrutBetween('mid_tie_front', [-midHalf, L.midY - 0.06 * S, midHalf], [midHalf, L.midY - 0.06 * S, midHalf], L.rBrace, matWoodDark, { parent: animGroup, embed: 0.03 * S });
    makeStrutBetween('mid_tie_back', [-midHalf, L.midY - 0.06 * S, -midHalf], [midHalf, L.midY - 0.06 * S, -midHalf], L.rBrace, matWoodDark, { parent: animGroup, embed: 0.03 * S });
    makeStrutBetween('mid_tie_left', [midHalf, L.midY - 0.06 * S, -midHalf], [midHalf, L.midY - 0.06 * S, midHalf], L.rBrace, matWoodDark, { parent: animGroup, embed: 0.03 * S });
    makeStrutBetween('mid_tie_right', [-midHalf, L.midY - 0.06 * S, -midHalf], [-midHalf, L.midY - 0.06 * S, midHalf], L.rBrace, matWoodDark, { parent: animGroup, embed: 0.03 * S });

    // Lower & Upper X-bracing on Left, Right, and Back faces (offset 0.022*S to prevent coplanar intersection)
    const braceFaces = [
        { tag: 'back', axis: 'x', fixed: -1, y0: L.baseTopY + 0.34 * S, y1: L.midY - 0.08 * S, h0: L.legBotHalf, h1: midHalf, tier: 'low' },
        { tag: 'left', axis: 'z', fixed: 1, y0: L.baseTopY + 0.34 * S, y1: L.midY - 0.08 * S, h0: L.legBotHalf, h1: midHalf, tier: 'low' },
        { tag: 'right', axis: 'z', fixed: -1, y0: L.baseTopY + 0.34 * S, y1: L.midY - 0.08 * S, h0: L.legBotHalf, h1: midHalf, tier: 'low' },
        { tag: 'back', axis: 'x', fixed: -1, y0: L.midY + 0.06 * S, y1: L.deckY - 0.12 * S, h0: midHalf, h1: L.legTopHalf, tier: 'high' },
        { tag: 'left', axis: 'z', fixed: 1, y0: L.midY + 0.06 * S, y1: L.deckY - 0.12 * S, h0: midHalf, h1: L.legTopHalf, tier: 'high' },
        { tag: 'right', axis: 'z', fixed: -1, y0: L.midY + 0.06 * S, y1: L.deckY - 0.12 * S, h0: midHalf, h1: L.legTopHalf, tier: 'high' }
    ];
    for (const bf of braceFaces) {
        const off = 0.024 * S;
        const pA1 = bf.axis === 'x' ? [-bf.h0, bf.y0, bf.fixed * bf.h0] : [bf.fixed * bf.h0, bf.y0, -bf.h0];
        const pB1 = bf.axis === 'x' ? [bf.h1, bf.y1, bf.fixed * bf.h1] : [bf.fixed * bf.h1, bf.y1, bf.h1];
        const pA2 = bf.axis === 'x' ? [bf.h0, bf.y0, bf.fixed * (bf.h0 + off)] : [bf.fixed * (bf.h0 + off), bf.y0, bf.h0];
        const pB2 = bf.axis === 'x' ? [-bf.h1, bf.y1, bf.fixed * (bf.h1 + off)] : [bf.fixed * (bf.h1 + off), bf.y1, -bf.h1];
        makeStrutBetween(`xbrace_${bf.tier}_${bf.tag}_a`, pA1, pB1, L.rBrace * 0.85, matWood, { parent: animGroup, embed: 0.03 * S });
        makeStrutBetween(`xbrace_${bf.tier}_${bf.tag}_b`, pA2, pB2, L.rBrace * 0.85, matWood, { parent: animGroup, embed: 0.03 * S });
    }

    // 3. Front Access Ladder (Plinth -> Mid Landing -> Watch Deck)
    const ladX = 0.18 * S;
    const ladHalfW = 0.28 * S;
    const ladBotZ = L.legBotHalf + 0.22 * S;
    const ladTopZ = L.deckD * 0.5 + 0.02 * S;
    const ladBotY = L.baseTopY;
    const ladTopY = L.deckTopY + 0.14 * S;
    for (const sx of [-1, 1]) {
        makeStrutBetween(
            `ladder_rail_${sx > 0 ? 'l' : 'r'}`,
            [ladX + sx * ladHalfW, ladBotY, ladBotZ],
            [ladX + sx * ladHalfW, ladTopY, ladTopZ],
            L.rLadderRail, matWoodDark, { parent: animGroup, embed: 0.03 * S }
        );
    }
    const rungCount = Math.max(6, Math.round(L.legH / (0.42 * S)));
    for (let i = 1; i <= rungCount; i++) {
        const t = i / (rungCount + 1);
        const ry = ladBotY + (ladTopY - ladBotY) * t;
        const rz = ladBotZ + (ladTopZ - ladBotZ) * t;
        makeStrutBetween(
            `ladder_rung_${i}`,
            [ladX - ladHalfW, ry, rz],
            [ladX + ladHalfW, ry, rz],
            L.rRung, matWood, { parent: animGroup, embed: 0.02 * S }
        );
    }

    // 4. Overhanging Watch Deck, Knee Braces & Parapet Walls
    const watchDeck = markNamedPart(makeMesh('watchtower_deck_floor', bakeConvexEdgeHighlight(makeRoundedBox(L.deckW, L.deckThick, L.deckD, 0.045 * S, 2, 2.45)), matWood));
    watchDeck.position.set(0, L.deckY, 0);
    animGroup.add(watchDeck);

    // 8 cantilevered knee braces supporting the overhanging deck
    for (const c of postCorners) {
        const py = L.deckY - 0.64 * S;
        const pHalf = L.legBotHalf + (L.legTopHalf - L.legBotHalf) * ((py - L.baseTopY) / L.legH);
        makeStrutBetween(
            `deck_knee_x_${c.tag}`,
            [c.sx * pHalf, py, c.sz * pHalf],
            [c.sx * (L.deckW * 0.45), L.deckY - 0.04 * S, c.sz * L.legTopHalf],
            L.rBrace * 0.9, matWoodDark, { parent: animGroup, embed: 0.03 * S }
        );
        makeStrutBetween(
            `deck_knee_z_${c.tag}`,
            [c.sx * pHalf, py, c.sz * pHalf],
            [c.sx * L.legTopHalf, L.deckY - 0.04 * S, c.sz * (L.deckD * 0.45)],
            L.rBrace * 0.9, matWoodDark, { parent: animGroup, embed: 0.03 * S }
        );
    }

    // Parapet planked walls (slightly flared outward for chunky vinyl silhouette)
    const wallSpan = L.deckW - 0.28 * S;
    const wallThick = 0.16 * S;
    const parapetFront = markNamedPart(makeMesh('parapet_wall_front', makeRoundedBox(wallSpan, L.parapetH, wallThick, 0.03 * S, 2, 2.5, 1.04), matWood));
    parapetFront.position.set(0, L.deckTopY + L.parapetH * 0.5 - 0.02 * S, L.parapetHalf);
    const parapetBack = makeMesh('parapet_wall_back', makeRoundedBox(wallSpan, L.parapetH, wallThick, 0.03 * S, 2, 2.5, 1.04), matWood);
    parapetBack.position.set(0, L.deckTopY + L.parapetH * 0.5 - 0.02 * S, -L.parapetHalf);
    const parapetLeft = makeMesh('parapet_wall_left', makeRoundedBox(wallThick, L.parapetH, wallSpan, 0.03 * S, 2, 2.5, 1.04), matWood);
    parapetLeft.position.set(L.parapetHalf, L.deckTopY + L.parapetH * 0.5 - 0.02 * S, 0);
    const parapetRight = makeMesh('parapet_wall_right', makeRoundedBox(wallThick, L.parapetH, wallSpan, 0.03 * S, 2, 2.5, 1.04), matWood);
    parapetRight.position.set(-L.parapetHalf, L.deckTopY + L.parapetH * 0.5 - 0.02 * S, 0);
    animGroup.add(parapetFront, parapetBack, parapetLeft, parapetRight);

    // Top parapet rail trim & rivets
    const railThick = 0.21 * S;
    const railY = L.deckTopY + L.parapetH + 0.02 * S;
    const railFBGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.deckW - 0.16 * S, 0.11 * S, railThick, 0.025 * S, 1, 2.5));
    const railLRGeo = bakeConvexEdgeHighlight(makeRoundedBox(railThick, 0.11 * S, L.deckD - 0.38 * S, 0.025 * S, 1, 2.5));
    for (const sz of [-1, 1]) {
        const r = makeMesh(`parapet_rail_${sz > 0 ? 'f' : 'b'}`, railFBGeo, matWoodDark);
        r.position.set(0, railY, sz * L.parapetHalf);
        animGroup.add(r);
    }
    for (const sx of [-1, 1]) {
        const r = makeMesh(`parapet_rail_${sx > 0 ? 'l' : 'r'}`, railLRGeo, matWoodDark);
        r.position.set(sx * L.parapetHalf, railY, 0);
        animGroup.add(r);
    }
    railFBGeo.dispose();
    railLRGeo.dispose();

    // Iron shield plaque + 512px medieval heraldry decal on front parapet
    const shieldBack = markNamedPart(makeMesh('watchtower_heraldry_plaque', bakeConvexEdgeHighlight(makeRoundedBox(0.68 * S, 0.72 * S, 0.09 * S, 0.025 * S, 2, 2.45)), matIron));
    shieldBack.position.set(0, L.deckTopY + L.parapetH * 0.52, L.parapetHalf + wallThick * 0.5 + 0.03 * S);
    animGroup.add(shieldBack);

    const heraldryMat = makeCanvasDecal('mat_wt_heraldry_decal', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'medieval_heraldry', {
            bgColor: pal.woodDark,
            primaryColor: '#E6B84C',
            accentColor: pal.cloth
        });
    }, { width: 512, height: 512, roughness: 0.36, metalness: 0.18 });
    mountSurfaceDecal('watchtower_front_crest', shieldBack, heraldryMat, [0.54 * S, 0.58 * S], {
        face: '+z', surfaceOffset: 0.006 * S, parent: animGroup
    });

    // Always-present warm deck lantern so nightMode always reads cleanly
    const postLanternBracketZ = L.parapetHalf + 0.30 * S;
    makeStrutBetween('deck_lantern_arm', [-L.parapetHalf + 0.08 * S, L.midY + 0.42 * S, L.legTopHalf + 0.02 * S], [-L.parapetHalf + 0.08 * S, L.midY + 0.42 * S, postLanternBracketZ], 0.028 * S, matIron, { parent: animGroup, embed: 0.02 * S });
    makeStrutBetween('deck_lantern_chain', [-L.parapetHalf + 0.08 * S, L.midY + 0.42 * S, postLanternBracketZ - 0.05 * S], [-L.parapetHalf + 0.08 * S, L.midY + 0.14 * S, postLanternBracketZ - 0.05 * S], 0.012 * S, matIron, { parent: animGroup, embed: 0.015 * S });
    const lanternCap = makeMesh('mid_lantern_cap', makeRoundedBox(0.24 * S, 0.08 * S, 0.24 * S, 0.02 * S, 1, 2.5), matIron);
    lanternCap.position.set(-L.parapetHalf + 0.08 * S, L.midY + 0.12 * S, postLanternBracketZ - 0.05 * S);
    const lanternCore = makeMesh('mid_lantern_core', makeRoundedBox(0.17 * S, 0.24 * S, 0.17 * S, 0.02 * S, 1, 2.5), matGlow, false);
    lanternCore.position.set(-L.parapetHalf + 0.08 * S, L.midY - 0.02 * S, postLanternBracketZ - 0.05 * S);
    const lanternBase = makeMesh('mid_lantern_base', makeRoundedBox(0.22 * S, 0.07 * S, 0.22 * S, 0.02 * S, 1, 2.5), matIron);
    lanternBase.position.set(-L.parapetHalf + 0.08 * S, L.midY - 0.15 * S, postLanternBracketZ - 0.05 * S);
    animGroup.add(lanternCap, lanternCore, lanternBase);

    // 5. Roof Style Branch: Flared Roof Canopy vs Open Crenellated Battlement
    let roofPeakY = L.deckTopY + L.parapetH + 0.56 * S;
    if (roofStyle === 'flared_pyramid') {
        const cornerPostGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, L.cabinH + 0.08 * S, 0.24 * S, 0.035 * S, 2, 2.5));
        for (const c of postCorners) {
            const cp = makeMesh(`canopy_post_${c.tag}`, cornerPostGeo, matWoodDark);
            cp.position.set(c.sx * L.parapetHalf, L.deckTopY + L.cabinH * 0.5 - 0.02 * S, c.sz * L.parapetHalf);
            animGroup.add(cp);
            makeStrutBetween(
                `eave_brace_x_${c.tag}`,
                [c.sx * L.parapetHalf, L.eavesY - 0.48 * S, c.sz * L.parapetHalf],
                [c.sx * (L.parapetHalf - 0.42 * S), L.eavesY - 0.06 * S, c.sz * L.parapetHalf],
                0.042 * S, matWoodDark, { parent: animGroup, embed: 0.025 * S }
            );
        }
        cornerPostGeo.dispose();

        const roofBaseY = L.eavesY - 0.06 * S;
        const roofMesh = markNamedPart(makeMesh('watchtower_flared_roof', makeFlaredRoof(L.roofW, L.pitchH, L.roofD, L.roofThick, L.roofSag, { ridgeAxis: 'x' }), matRoof));
        roofMesh.position.set(0, roofBaseY, 0);
        animGroup.add(roofMesh);

        const ridgeBeam = makeMesh('watchtower_ridge_beam', bakeConvexEdgeHighlight(makeRoundedBox(L.roofW + 0.14 * S, 0.20 * S, 0.22 * S, 0.04 * S, 2, 2.5)), matWoodDark);
        ridgeBeam.position.set(0, roofBaseY + L.pitchH + 0.05 * S, 0);
        animGroup.add(ridgeBeam);

        // Matching left & right gable infill walls sampled with ridgeAxis 'x'
        const gHalfD = L.parapetHalf;
        const gablePts = [[-gHalfD, -0.02 * S]];
        for (let k = 0; k <= 8; k++) {
            const gz = -gHalfD + (k / 8) * gHalfD * 2;
            const gy = evalFlaredRoofY(L.parapetHalf, gz, L.roofW, L.pitchH, L.roofD, L.roofSag, 'x') + 0.03 * S;
            gablePts.push([gz, gy]);
        }
        gablePts.push([gHalfD, -0.02 * S]);
        const gableGeo = makeBeveledExtrude(gablePts, 0.16 * S, 0.02 * S, { axis: 'x', cornerRadius: 0.02 * S });
        for (const sgn of [-1, 1]) {
            const gb = makeMesh(`watchtower_gable_${sgn > 0 ? 'l' : 'r'}`, gableGeo, matWood);
            gb.position.set(sgn * (L.parapetHalf - 0.04 * S), roofBaseY, 0);
            animGroup.add(gb);
        }
        gableGeo.dispose();

        // Brass roof finial spire
        const finialPts = [
            [0, 0], [0.11 * S, 0], [0.10 * S, 0.08 * S],
            [0.05 * S, 0.14 * S], [0.09 * S, 0.24 * S],
            [0.035 * S, 0.34 * S], [0.02 * S, 0.56 * S], [0, 0.62 * S]
        ];
        const finial = makeMesh('watchtower_roof_finial', makeLatheProfile(finialPts, 10), matBrass);
        finial.position.set(0, roofBaseY + L.pitchH + 0.12 * S, 0);
        animGroup.add(finial);
        roofPeakY = roofBaseY + L.pitchH + 0.74 * S;
    } else {
        // Open Battlement: shorter corner newels + brass caps + 12 crenellated merlons
        const newelGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.26 * S, L.parapetH + 0.28 * S, 0.26 * S, 0.035 * S, 2, 2.5));
        const capGeo = makeRoundedBox(0.32 * S, 0.09 * S, 0.32 * S, 0.025 * S, 1, 2.5);
        for (const c of postCorners) {
            const nw = makeMesh(`battlement_newel_${c.tag}`, newelGeo, matWoodDark);
            nw.position.set(c.sx * L.parapetHalf, L.deckTopY + (L.parapetH + 0.28 * S) * 0.5 - 0.02 * S, c.sz * L.parapetHalf);
            const cap = makeMesh(`battlement_cap_${c.tag}`, capGeo, matBrass);
            cap.position.set(c.sx * L.parapetHalf, L.deckTopY + L.parapetH + 0.28 * S, c.sz * L.parapetHalf);
            animGroup.add(nw, cap);
        }
        newelGeo.dispose();
        capGeo.dispose();

        const merlonGeoFB = bakeConvexEdgeHighlight(makeRoundedBox(0.46 * S, 0.42 * S, 0.20 * S, 0.03 * S, 2, 2.5));
        const merlonGeoLR = bakeConvexEdgeHighlight(makeRoundedBox(0.20 * S, 0.42 * S, 0.46 * S, 0.03 * S, 2, 2.5));
        const merlonY = railY + 0.22 * S;
        for (const sz of [-1, 1]) {
            for (const [mi, mx] of [-0.62 * S, 0, 0.62 * S].entries()) {
                const m = makeMesh(`merlon_${sz > 0 ? 'f' : 'b'}_${mi + 1}`, merlonGeoFB, matWood);
                m.position.set(mx, merlonY, sz * L.parapetHalf);
                animGroup.add(m);
            }
        }
        for (const sx of [-1, 1]) {
            for (const [mi, mz] of [-0.62 * S, 0, 0.62 * S].entries()) {
                const m = makeMesh(`merlon_${sx > 0 ? 'l' : 'r'}_${mi + 1}`, merlonGeoLR, matWood);
                m.position.set(sx * L.parapetHalf, merlonY, mz);
                animGroup.add(m);
            }
        }
        merlonGeoFB.dispose();
        merlonGeoLR.dispose();
        roofPeakY = merlonY + 0.26 * S;
    }

    // 6. Hero Asymmetric Accents: Skinned Heraldic Banner, Corner Signal Brazier & Supply Crates
    if (hasBannerAndBrazier) {
        // A. Asymmetric Heraldic Banner on Right-Front Deck Corner (-X, +Z)
        const bannerPoleY = L.deckTopY + L.parapetH + 0.34 * S;
        const bannerBaseX = -L.parapetHalf;
        const bannerTipX = -L.parapetHalf - 0.92 * S;
        makeStrutBetween('banner_pole_mast', [bannerBaseX, L.deckTopY + L.parapetH * 0.6, L.parapetHalf - 0.06 * S], [bannerTipX, bannerPoleY, L.parapetHalf - 0.06 * S], 0.034 * S, matIron, { parent: animGroup, embed: 0.03 * S });
        const poleFinial = makeMesh('banner_pole_finial', makeSmoothBlob(0.065 * S, { wSeg: 8, hSeg: 6, amp: 0.02 }), matBrass);
        poleFinial.position.set(bannerTipX, bannerPoleY, L.parapetHalf - 0.06 * S);
        animGroup.add(poleFinial);

        const bannerPivot = makeBonePivot('flag_banner_pivot', animGroup, [(bannerBaseX + bannerTipX) * 0.5 - 0.08 * S, bannerPoleY - 0.04 * S, L.parapetHalf - 0.06 * S], {
            role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-24, 24], z: [-18, 18] }
        });
        const bannerGeo = makeSubdividedSheet(0.68 * S, 1.38 * S, 0.018 * S, {
            segX: 5, segY: 8, topWidthRatio: 1.0, bottomWidthRatio: 0.72,
            curveZ: 0.08 * S, pleatAmp: 0.025 * S, pleatCount: 2, centered: false
        });
        const bannerRig = bindAutoSkinByAxis('watchtower_heraldic_banner', bannerGeo, matCloth, {
            boneCount: 3, bonePrefix: 'flag_banner', axis: 'y', invert: true, pinRoot: true, parent: bannerPivot
        });
        if (bannerRig && bannerRig.mesh) {
            bannerRig.mesh.receiveShadow = false;
            markNamedPart(bannerRig.mesh);
        }

        // B. Asymmetric Corner Signal Brazier on Left-Front Deck Corner (+X, +Z)
        const brX = L.parapetHalf - 0.36 * S;
        const brZ = L.parapetHalf - 0.36 * S;
        const brY = L.deckTopY;
        const brazierBowlPts = [
            [0, 0], [0.16 * S, 0], [0.24 * S, 0.08 * S],
            [0.34 * S, 0.24 * S], [0.36 * S, 0.30 * S],
            [0.29 * S, 0.30 * S], [0.22 * S, 0.16 * S], [0, 0.14 * S]
        ];
        const brazierBowl = markNamedPart(makeMesh('watchtower_signal_brazier', makeLatheProfile(brazierBowlPts, 12), matIron));
        brazierBowl.position.set(brX, brY + 0.58 * S, brZ);
        animGroup.add(brazierBowl);

        for (let i = 0; i < 3; i++) {
            const ang = (i / 3) * Math.PI * 2 + 0.4;
            makeStrutBetween(
                `brazier_leg_${i + 1}`,
                [brX + Math.cos(ang) * 0.26 * S, brY, brZ + Math.sin(ang) * 0.26 * S],
                [brX + Math.cos(ang) * 0.18 * S, brY + 0.64 * S, brZ + Math.sin(ang) * 0.18 * S],
                0.026 * S, matIron, { parent: animGroup, embed: 0.02 * S }
            );
        }
        const emberCore = makeMesh('brazier_ember_core', makeSmoothBlob(0.22 * S, { wSeg: 10, hSeg: 8, amp: 0.14, scaleX: 1.0, scaleY: 0.68, scaleZ: 1.0 }), matGlow, false);
        emberCore.position.set(brX, brY + 0.80 * S, brZ);
        animGroup.add(emberCore);

        // C. Grounded Wooden Supply Crates tucked inside plinth front-left corner
        const crateX = 1.18 * S;
        const crateZ = 1.24 * S;
        const crate1 = makeMesh('plinth_supply_crate_1', bakeConvexEdgeHighlight(makeRoundedBox(0.56 * S, 0.52 * S, 0.56 * S, 0.03 * S, 2, 2.5)), matWood);
        crate1.position.set(crateX, L.plinthH + 0.24 * S, crateZ);
        crate1.rotation.y = 0.18;
        const crate2 = makeMesh('plinth_supply_crate_2', bakeConvexEdgeHighlight(makeRoundedBox(0.42 * S, 0.40 * S, 0.42 * S, 0.025 * S, 2, 2.5)), matWoodDark);
        crate2.position.set(crateX - 0.04 * S, L.plinthH + 0.68 * S, crateZ - 0.03 * S);
        crate2.rotation.y = -0.24;
        animGroup.add(crate1, crate2);
    }

    // 7. Grounded Cloud-Puff Diorama Shrubs strictly inside plinth footprint
    const bushGeo = makeSmoothBlob(0.30 * S, { wSeg: 10, hSeg: 8, amp: 0.12, scaleX: 1.22, scaleY: 0.78, scaleZ: 1.12 });
    const shrubCoords = [
        [1, -1.32 * S, 1.28 * S],
        [2, 1.30 * S, -1.26 * S],
        [3, -1.26 * S, -1.28 * S]
    ];
    for (const [bi, bx, bz] of shrubCoords) {
        const bush = makeMesh(`watchtower_shrub_${bi}`, bushGeo, matGrass);
        bush.position.set(bx, L.plinthH + 0.16 * S, bz);
        bush.rotation.y = (rand() - 0.5) * 1.4;
        animGroup.add(bush);
    }
    bushGeo.dispose();

    // 8. Standard Building Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [ladX, L.plinthH, L.plinthD * 0.5 + 0.12 * S], [0, 0, 0], { accepts: ['prop_small'] });
    addSocket('roof_mount', animGroup, [0, roofPeakY + 0.04 * S, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('mount_point_1', animGroup, [0, L.deckTopY + L.parapetH + 0.08 * S, L.parapetHalf], [0, 0, 0], { accepts: ['weapon_ranged', 'prop_small'] });

    addAutoCollider([plinth, stoneBase], { name: 'col_watchtower_plinth', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider([watchDeck, parapetFront, parapetBack, parapetLeft, parapetRight], { name: 'col_watchtower_deck', type: 'box', parentNode: animGroup, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'bottom-only',
        rigMetrics: {}
    });
}